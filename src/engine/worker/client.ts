import type { BakeResult, Recipe } from '../types';
import type { StepProgress } from './engine.worker';
import { WorkerChannel, WorkerStoppedError, type WorkerCall, type WorkerLike } from './channel';

export type { WorkerCall } from './channel';

export const WORKER_THRESHOLD = 64 * 1024;

/*
 * The worker reports each step as it starts, with the step's own budget. If no
 * result or next step arrives within that budget, the step is stuck in
 * synchronous code that no timer inside the worker can interrupt, so the
 * worker is terminated. The grace covers the time messages take to arrive.
 */
export const WATCHDOG_GRACE_MS = 500;

function engineWorker(): WorkerLike | null {
  if (typeof location !== 'undefined' && location.protocol === 'file:') return null;
  if (typeof Worker === 'undefined') return null;
  return new Worker(new URL('./engine.worker.ts', import.meta.url), { type: 'module' });
}

function failed(stepIndex: number, message: string, started: number, completed: string[]): BakeResult {
  return {
    completedOperations: completed,
    output: '',
    outputType: 'text',
    byteLength: 0,
    durationMs: performance.now() - started,
    error: { stepIndex, message },
  };
}

/*
 * Bakes and analysis (detect, auto-decode, analyse, inspect, hints) each get a
 * worker of their own. A worker handles one request at a time, so with one
 * shared worker the analysis of a large input waited behind a slow bake, and
 * stopping that bake meant restarting the worker the analysis was queued on.
 * The analysis worker is only started once an input is large enough to need it.
 */
export function createEngineClient(create: () => WorkerLike | null) {
  const bakes = new WorkerChannel(create);
  const analysis = new WorkerChannel(create);

  /** Analysis requests: large inputs go to the worker, and run here if it cannot. */
  async function offload<T>(input: string, request: WorkerCall, local: () => Promise<T>): Promise<T> {
    if (input.length < WORKER_THRESHOLD) return local();
    const call = analysis.call<T>(request);
    if (!call) return local();
    try {
      return await call.result;
    } catch {
      return local();
    }
  }

  /*
   * Bakes run in the worker whatever the input size, since a small input can
   * still reach a slow operation. Only when no worker can exist (the offline
   * single-file build) does the recipe run on this thread. A bake that times
   * out or stops the worker is never run again here: that would freeze the tab.
   */
  function bake(input: string, recipe: Recipe, local: () => Promise<BakeResult>): Promise<BakeResult> {
    const started = performance.now();
    const completed: string[] = [];
    let current: StepProgress | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    return new Promise<BakeResult>((resolve) => {
      let settled = false;
      const finish = (result: BakeResult) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(result);
      };

      const call = bakes.call<BakeResult>({ kind: 'bake', input, recipe }, (progress) => {
        if (current) {
          const at = completed.indexOf(current.opId);
          if (at !== -1) completed.splice(at, 1);
          completed.push(current.opId);
        }
        current = progress;
        clearTimeout(timer);
        timer = setTimeout(() => {
          bakes.cancel(call!.id);
          finish(
            failed(
              progress.stepIndex,
              `${progress.name} took longer than ${progress.budgetMs}ms.`,
              started,
              completed,
            ),
          );
        }, progress.budgetMs + WATCHDOG_GRACE_MS);
      });

      if (!call) {
        settled = true;
        resolve(local());
        return;
      }

      call.result.then(finish, (error: unknown) => {
        const message =
          error instanceof WorkerStoppedError || !(error instanceof Error)
            ? 'The engine worker stopped before the recipe finished.'
            : error.message;
        finish(failed(current?.stepIndex ?? 0, message, started, completed));
      });
    });
  }

  return { offload, bake, active: () => bakes.active() || analysis.active() };
}

const client = createEngineClient(engineWorker);

export const offload = client.offload;
export const bakeInWorker = client.bake;
export const workerActive = client.active;

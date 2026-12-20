import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bake } from '../core/bake';
import { createEngineClient, WATCHDOG_GRACE_MS, WORKER_THRESHOLD } from '../worker/client';
import type { WorkerLike } from '../worker/channel';
import type { StepProgress, WorkerRequest, WorkerResponse } from '../worker/engine.worker';
import type { BakeResult, Recipe } from '../types';

/*
 * Stands in for the engine worker. Nothing runs by itself: the test decides
 * which messages the worker sends back, and when.
 */
class FakeWorker implements WorkerLike {
  readonly received: WorkerRequest[] = [];
  terminated = false;
  private readonly listeners: { message: Array<(event: MessageEvent<WorkerResponse>) => void>; error: Array<() => void> } = {
    message: [],
    error: [],
  };

  postMessage(message: WorkerRequest): void {
    this.received.push(message);
  }

  terminate(): void {
    this.terminated = true;
  }

  addEventListener(type: 'message', listener: (event: MessageEvent<WorkerResponse>) => void): void;
  addEventListener(type: 'error', listener: () => void): void;
  addEventListener(type: 'message' | 'error', listener: ((event: MessageEvent<WorkerResponse>) => void) | (() => void)): void {
    if (type === 'message') this.listeners.message.push(listener as (event: MessageEvent<WorkerResponse>) => void);
    else this.listeners.error.push(listener as () => void);
  }

  send(response: WorkerResponse): void {
    for (const listener of this.listeners.message) listener({ data: response } as MessageEvent<WorkerResponse>);
  }

  crash(): void {
    for (const listener of this.listeners.error) listener();
  }

  request(kind: WorkerRequest['kind']): WorkerRequest {
    const found = this.received.find((message) => message.kind === kind);
    if (!found) throw new Error(`no ${kind} request was posted`);
    return found;
  }
}

function setup() {
  const workers: FakeWorker[] = [];
  const client = createEngineClient(() => {
    const worker = new FakeWorker();
    workers.push(worker);
    return worker;
  });
  return { client, workers };
}

const recipe: Recipe = { id: 'test', name: 'test', steps: [] };

function done(output: string): BakeResult {
  return { completedOperations: [], output, outputType: 'text', byteLength: output.length, durationMs: 1 };
}

function step(stepIndex: number, budgetMs = 5000, name = 'To Base62', opId = 'to-base62'): StepProgress {
  return { stepIndex, opId, name, budgetMs };
}

const neverLocal = () => Promise.reject(new Error('must not run on the main thread'));

describe('engine worker client', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('terminates the worker when a step overruns its budget, and reports it like before', async () => {
    const { client, workers } = setup();
    const local = vi.fn(neverLocal);
    const pending = client.bake('a', recipe, local);
    const id = workers[0]!.request('bake').id;

    workers[0]!.send({ id, progress: step(0, 5000, 'From Hex', 'from-hex') });
    workers[0]!.send({ id, progress: step(1) });
    await vi.advanceTimersByTimeAsync(5000 + WATCHDOG_GRACE_MS);

    const result = await pending;
    expect(workers[0]!.terminated).toBe(true);
    expect(result.error).toEqual({ stepIndex: 1, message: 'To Base62 took longer than 5000ms.' });
    expect(result.completedOperations).toEqual(['from-hex']);
    expect(result.output).toBe('');
    expect(local).not.toHaveBeenCalled();
  });

  it('gives each step its own budget, not the default one', async () => {
    const { client, workers } = setup();
    const pending = client.bake('a', recipe, neverLocal);
    const id = workers[0]!.request('bake').id;

    workers[0]!.send({ id, progress: step(0, 60000, 'Argon2', 'argon2') });
    await vi.advanceTimersByTimeAsync(30000);
    expect(workers[0]!.terminated).toBe(false);

    workers[0]!.send({ id, ok: true, result: done('hash') });
    expect((await pending).output).toBe('hash');
    await vi.advanceTimersByTimeAsync(60000);
    expect(workers[0]!.terminated).toBe(false);
  });

  it('restarts the timer at each step, so a long recipe of quick steps is not stopped', async () => {
    const { client, workers } = setup();
    const pending = client.bake('a', recipe, neverLocal);
    const id = workers[0]!.request('bake').id;

    for (let i = 0; i < 5; i++) {
      workers[0]!.send({ id, progress: step(i) });
      await vi.advanceTimersByTimeAsync(4000);
    }
    workers[0]!.send({ id, ok: true, result: done('ok') });

    expect((await pending).error).toBeUndefined();
    expect(workers[0]!.terminated).toBe(false);
  });

  it('runs the next bake on a fresh worker after a timeout', async () => {
    const { client, workers } = setup();
    const first = client.bake('a', recipe, neverLocal);
    workers[0]!.send({ id: workers[0]!.request('bake').id, progress: step(0) });
    await vi.advanceTimersByTimeAsync(5000 + WATCHDOG_GRACE_MS);
    expect((await first).error).toBeDefined();

    const second = client.bake('b', recipe, neverLocal);
    expect(workers).toHaveLength(2);
    workers[1]!.send({ id: workers[1]!.request('bake').id, ok: true, result: done('fine') });
    expect((await second).output).toBe('fine');
  });

  it('moves a bake queued behind the stopped one to the new worker instead of dropping it', async () => {
    const { client, workers } = setup();
    const stuck = client.bake('a', recipe, neverLocal);
    const queued = client.bake('b', recipe, neverLocal);
    const [first, second] = workers[0]!.received;

    workers[0]!.send({ id: first!.id, progress: step(0) });
    await vi.advanceTimersByTimeAsync(5000 + WATCHDOG_GRACE_MS);
    expect((await stuck).error).toBeDefined();

    expect(workers[1]!.received).toEqual([second]);
    workers[1]!.send({ id: second!.id, ok: true, result: done('next') });
    expect((await queued).output).toBe('next');
  });

  it('answers analysis requests while a bake is stuck, on a worker of their own', async () => {
    const { client, workers } = setup();
    const large = 'x'.repeat(WORKER_THRESHOLD);
    const stuck = client.bake('a', recipe, neverLocal);
    const local = vi.fn(neverLocal);
    const detected = client.offload(large, { kind: 'detect', input: large }, local);

    const [bakeWorker, analysisWorker] = workers;
    expect(bakeWorker!.received.map((message) => message.kind)).toEqual(['bake']);
    expect(analysisWorker!.received.map((message) => message.kind)).toEqual(['detect']);

    bakeWorker!.send({ id: bakeWorker!.request('bake').id, progress: step(0) });
    await vi.advanceTimersByTimeAsync(1000);
    analysisWorker!.send({ id: analysisWorker!.request('detect').id, ok: true, result: ['base64'] });
    expect(await detected).toEqual(['base64']);

    await vi.advanceTimersByTimeAsync(4000 + WATCHDOG_GRACE_MS);
    expect((await stuck).error).toBeDefined();
    expect(bakeWorker!.terminated).toBe(true);
    expect(analysisWorker!.terminated).toBe(false);
    expect(local).not.toHaveBeenCalled();
  });

  it('keeps an analysis request waiting when the bake worker is stopped', async () => {
    const { client, workers } = setup();
    const large = 'x'.repeat(WORKER_THRESHOLD);
    const stuck = client.bake('a', recipe, neverLocal);
    const analysed = client.offload(large, { kind: 'analyse', input: large }, neverLocal);
    const [bakeWorker, analysisWorker] = workers;

    bakeWorker!.send({ id: bakeWorker!.request('bake').id, progress: step(0) });
    await vi.advanceTimersByTimeAsync(5000 + WATCHDOG_GRACE_MS);
    await stuck;

    expect(workers).toHaveLength(2);
    analysisWorker!.send({ id: analysisWorker!.request('analyse').id, ok: true, result: 'report' });
    expect(await analysed).toBe('report');
  });

  it('ignores a late answer from the terminated worker', async () => {
    const { client, workers } = setup();
    const first = client.bake('a', recipe, neverLocal);
    const id = workers[0]!.request('bake').id;
    workers[0]!.send({ id, progress: step(0) });
    await vi.advanceTimersByTimeAsync(5000 + WATCHDOG_GRACE_MS);

    workers[0]!.send({ id, ok: true, result: done('too late') });
    expect((await first).error?.message).toBe('To Base62 took longer than 5000ms.');
  });

  it('sends small bakes to the worker too, so a slow step on a short input cannot freeze the page', async () => {
    const { client, workers } = setup();
    const local = vi.fn(neverLocal);
    const pending = client.bake('tiny', recipe, local);
    workers[0]!.send({ id: workers[0]!.request('bake').id, ok: true, result: done('out') });
    expect((await pending).output).toBe('out');
    expect(local).not.toHaveBeenCalled();
  });

  it('reports a crashed worker as an error instead of running the bake on the page', async () => {
    const { client, workers } = setup();
    const local = vi.fn(neverLocal);
    const pending = client.bake('a', recipe, local);
    workers[0]!.send({ id: workers[0]!.request('bake').id, progress: step(2) });
    workers[0]!.crash();

    const result = await pending;
    expect(result.error).toEqual({
      stepIndex: 2,
      message: 'The engine worker stopped before the recipe finished.',
    });
    expect(local).not.toHaveBeenCalled();
  });

  it('runs on the page where no worker can exist, as the offline build does today', async () => {
    const client = createEngineClient(() => null);
    expect(await client.bake('a', recipe, () => Promise.resolve(done('local')))).toEqual(done('local'));
    expect(client.active()).toBe(false);
  });
});

describe('bake step reports', () => {
  it('reports each operation as it starts, with its index and budget', async () => {
    const seen: StepProgress[] = [];
    const steps = ['to-hex', 'from-hex'].map((opId, i) => ({ uid: `s${i}`, opId, args: [], disabled: false }));
    await bake('hi', { id: 't', name: 't', steps }, { onStep: (progress) => seen.push(progress) });
    expect(seen.map(({ stepIndex, opId, budgetMs }) => [stepIndex, opId, budgetMs])).toEqual([
      [0, 'to-hex', 5000],
      [1, 'from-hex', 5000],
    ]);
  });
});

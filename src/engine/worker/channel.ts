import type { StepProgress, WorkerRequest, WorkerResponse } from './engine.worker';


type Unposted<T> = T extends unknown ? Omit<T, 'id'> : never;
export type WorkerCall = Unposted<WorkerRequest>;

/** The part of `Worker` the channel uses, so tests can stand in for it. */
export interface WorkerLike {
  postMessage(message: WorkerRequest): void;
  terminate(): void;
  addEventListener(type: 'message', listener: (event: MessageEvent<WorkerResponse>) => void): void;
  addEventListener(type: 'error', listener: () => void): void;
}

export class WorkerStoppedError extends Error {
  constructor() {
    super('The engine worker stopped.');
    this.name = 'WorkerStoppedError';
  }
}

interface Waiting {
  message: WorkerRequest;
  resolve: (value: unknown) => void;
  reject: (reason: Error) => void;
  onProgress?: (progress: StepProgress) => void;
}

/*
 * One engine worker and the requests waiting on it.
 *
 * Synchronous work in a worker can only be stopped by terminating the worker,
 * and that would drop every other request queued on it. `cancel` therefore
 * starts a fresh worker and posts the other requests to it again, so nothing
 * unrelated is lost and no promise is left waiting forever.
 */
export class WorkerChannel {
  private worker: WorkerLike | null = null;
  private broken = false;
  private nextId = 1;
  private readonly pending = new Map<number, Waiting>();

  constructor(private readonly create: () => WorkerLike | null) {}

  active(): boolean {
    return this.worker !== null && !this.broken;
  }

  /** Posts a request, or returns null when no worker can run here. */
  call<T>(
    request: WorkerCall,
    onProgress?: (progress: StepProgress) => void,
  ): { id: number; result: Promise<T> } | null {
    const worker = this.ensure();
    if (!worker) return null;

    const id = this.nextId++;
    const message = { ...request, id } as WorkerRequest;
    const result = new Promise<T>((resolve, reject) => {
      this.pending.set(id, {
        message,
        resolve: (value) => resolve(value as T),
        reject,
        onProgress,
      });
    });
    worker.postMessage(message);
    return { id, result };
  }

  /** Stops the request `id` by replacing the worker; the others move to the new one. */
  cancel(id: number): void {
    this.pending.delete(id);
    this.worker?.terminate();
    this.worker = null;

    if (this.pending.size === 0) return;
    const worker = this.ensure();
    if (!worker) {
      this.failAll();
      return;
    }
    for (const waiting of this.pending.values()) worker.postMessage(waiting.message);
  }

  private ensure(): WorkerLike | null {
    if (this.broken) return null;
    if (this.worker) return this.worker;

    let worker: WorkerLike | null;
    try {
      worker = this.create();
    } catch {
      worker = null;
    }
    if (!worker) {
      this.broken = true;
      return null;
    }

    const created = worker;
    created.addEventListener('message', (event) => this.receive(created, event.data));
    created.addEventListener('error', () => {
      if (created !== this.worker) return;
      this.broken = true;
      this.worker = null;
      this.failAll();
    });
    this.worker = created;
    return created;
  }

  private receive(from: WorkerLike, response: WorkerResponse): void {
    // A terminated worker can still have a message in flight.
    if (from !== this.worker) return;
    const waiting = this.pending.get(response.id);
    if (!waiting) return;

    if ('progress' in response) {
      waiting.onProgress?.(response.progress);
      return;
    }
    this.pending.delete(response.id);
    if (response.ok) waiting.resolve(response.result);
    else waiting.reject(new Error(response.error));
  }

  private failAll(): void {
    const waiting = [...this.pending.values()];
    this.pending.clear();
    for (const entry of waiting) entry.reject(new WorkerStoppedError());
  }
}

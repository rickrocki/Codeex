'use strict';

const { sessionSignal } = require('../../shared/session-signal.js');

// Share the existing AIHub SSE/mux transport. Each listener can be cancelled
// independently. Slow consumers resynchronize through history instead of
// buffering an unbounded number of token deltas on the DSH main process.
class Streams {
  constructor() {
    this.sinks = new Set();
  }

  async *listen(sessionId, signal) {
    if (signal.aborted) return;
    const queue = [];
    let wake;
    let done = false;
    const sink = {
      sessionId,
      close() { done = true; wake?.(); },
      push(frame) {
        if (queue.length >= 512) return sink.close();
        queue.push(frame);
        wake?.();
      },
    };
    this.sinks.add(sink);
    const initial = this.queueSnapshot?.(sessionId);
    if (initial?.length) sink.push({ payload: { type: 'session/queue', sessionId, items: initial } });
    signal.addEventListener('abort', sink.close, { once: true });
    try {
      while (!done) {
        if (!queue.length) await new Promise(resolve => { wake = resolve; });
        wake = null;
        if (!done && queue.length) yield queue.shift();
      }
    } finally {
      this.sinks.delete(sink);
      signal.removeEventListener('abort', sink.close);
    }
  }

  publish(sessionId, event) {
    if (event.seq != null) sessionSignal.bump(sessionId, event.seq);
    for (const sink of this.sinks) {
      if (sink.sessionId === sessionId) {
        sink.push({ payload: { type: 'session/event', sessionId, event } });
      }
    }
  }

  queue(sessionId, items) {
    for (const sink of this.sinks) {
      if (sink.sessionId === sessionId) sink.push({ payload: { type: 'session/queue', sessionId, items } });
    }
  }

  close(sessionId) {
    for (const sink of this.sinks) {
      if (sessionId && sink.sessionId !== sessionId) continue;
      sink.close();
      this.sinks.delete(sink);
    }
  }
}

module.exports = { Streams };

'use strict';

// One foreground selection per navigator. Start I/O from the press handler,
// before the drawer transition, chat mount, head request and disk hydration.
const current = new WeakMap();
const selected = new WeakMap();
const limit = 40;
function cancel(owner) {
  const job = selected.get(owner);
  if (!job) return;
  selected.delete(owner);
  if (current.get(job.api) === job) current.delete(job.api);
  clearTimeout(job.timeout);
  job.control.abort();
}
function begin(owner, api, id, cache) {
  cancel(owner);
  if (!api?.session || !id || !api.messages || !cache) return;
  const session = api.session;
  // A Codex turn includes lifecycle events as well as visible text. Keep the
  // opening slice small, while Harness may have many consecutive tool events.
  const pageSize = id.startsWith('codex-') ? 12 : limit;
  const generation = cache.conversationCacheGeneration(session,id);
  if (cache.loadConversationSnapshot(session,id)?.items?.length) return;
  const control = new AbortController();
  const job = { api, id, session, generation, control, cache };
  selected.set(owner,job);
  current.set(api,job);
  job.timeout = setTimeout(() => {
    if (selected.get(owner) === job) cancel(owner);
  }, 12000);
  job.timeout.unref?.();
  function eligible() {
    return current.get(api) === job && api.session === session && !control.signal.aborted &&
      cache.isConversationCacheGenerationCurrent(session,id,generation);
  }
  function preload(page) {
    if (!eligible() || !page?.items?.length || page.resyncRequired || page.stale) return;
    // The regular writer drops pending rows, media bytes and invalidated IDs.
    // A late result must never replace content already published by a stream.
    if (!cache.loadConversationSnapshot(session,id)?.items?.length) {
      cache.saveConversationSnapshot(session,id,{
        items:page.items.slice(-limit), hasMore:!!page.hasMore || page.items.length > limit,
      });
    }
  }
  let release;
  job.ready = new Promise(resolve => { release = resolve; });
  // A slow route cannot hold navigation, nor can it promote the wrong chat.
  const deadline = setTimeout(release,700);
  job.ready.then(() => clearTimeout(deadline));
  control.signal.addEventListener('abort', () => release(), {once:true});
  job.disk = Promise.resolve().then(()=>cache.loadConversationWindow(session,id,limit))
    .then(page=>{ preload(page); return eligible() ? page : null; }).catch(()=>null);
  job.network = Promise.resolve().then(()=>eligible() ? api.messages(id,undefined,pageSize,
    undefined,undefined,undefined,undefined,undefined,undefined,control.signal) : null)
    .then(page=>{ preload(page); return eligible() ? page : null; }).catch(()=>null);
  const ready = () => {
    if (!eligible()) return release();
    const saved = cache.loadConversationSnapshot(session,id);
    release(saved?.items);
  };
  job.disk.then(page => { if (page?.items?.length) ready(); });
  job.network.then(ready);
  return job;
}

function takeWindow(api, id, cache, requested) {
  const job = current.get(api);
  if (!job || job.id !== id || job.session !== api.session || job.control.signal.aborted ||
      !cache.isConversationCacheGenerationCurrent(job.session,id,job.generation)) {
    return cache.loadConversationWindow(api.session,id,requested);
  }
  // Do not wait on the network with an empty screen. A cache miss continues
  // through the normal history loader, sharing the pending first read.
  return job.disk;
}

async function firstPage(api,args) {
  const [id,before,,after,address,fresh,,,,signal] = args;
  const read = () => api.messages(...args);
  const job = current.get(api);
  if (!job || before != null || after != null || address || fresh || job.id !== id || job.session !== api.session || job.control.signal.aborted ||
      job.consumed || !job.cache.isConversationCacheGenerationCurrent(job.session,id,job.generation)) return read();
  job.consumed = true;
  const page = await job.network;
  if (signal?.aborted || job.control.signal.aborted) throw Object.assign(new Error('Aborted'),{name:'AbortError'});
  return current.get(api) === job && job.cache.isConversationCacheGenerationCurrent(job.session,id,job.generation) &&
    page?.ok && !page.stale && !page.resyncRequired && Array.isArray(page.items) ? page : read();
}

module.exports = { begin, cancel, takeWindow, firstPage };

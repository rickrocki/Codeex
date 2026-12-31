'use strict';

// Prepare a replacement with the same paired headers. Never replay a write or
// retire the old socket while it still owns an unacknowledged request.
function stageRoute(api, modules, route, onReady) {
  const mux = api.muxManager;
  const old = mux.connection;
  const {MuxConnection, muxUrlFromBase} = modules(1756);
  const url = muxUrlFromBase(route.url);
  const opts = mux.opts;
  const candidate = new MuxConnection({
    urls:[url], headers:opts.headersProvider(), wsFactory:opts.wsFactory,
    connectTimeoutMs:opts.connectTimeoutMs, rttMs:() => opts.rttMs?.(route.url),
    onDead:base => { if (mux.connection === candidate) opts.onDead?.(base); },
  });
  let finished = false;
  const timeout = setTimeout(cancel, 6000);
  function cancel() {
    if (finished) return;
    finished = true;
    clearTimeout(timeout);
    candidate.close();
  }
  candidate.onVerifiedPong = () => {
    if (finished || !candidate.isOpen || mux.connection !== old || mux.disposed || !mux.retained ||
        !mux.allowed() || api.session.credentialRevokedAt || api.routeCandidates()[0]?.url !== route.url ||
        mux.requests || old.client?.pending?.size) return cancel();
    finished = true;
    clearTimeout(timeout);
    candidate.onClose(() => {
      if (mux.connection !== candidate) return;
      mux.conn = null;
      mux.coolDown();
      opts.onStateChange?.(false);
    });
    mux.conn = candidate;
    mux.wake(false);
    onReady(candidate);
    old.close();
  };
  candidate.connect().then(() => {
    if (!finished && candidate.isOpen) candidate.pingNow();
  }).catch(cancel);
  return cancel;
}

module.exports = {stageRoute};

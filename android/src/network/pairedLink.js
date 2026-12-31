'use strict';

const {stageRoute} = require('./transport/stageRoute');
const recovery = require('./deviceRecovery');
const links = new WeakMap();
const EMPTY = {phase:'connecting'};
const noop = () => {};
const idle = {subscribe:() => noop, snapshot:() => EMPTY};
const FRESH = 15000;
const RETRY = 3000;

function createLink(api, modules) {
  const mux = api.muxManager;
  const listeners = new Set();
  const chats = new Map();
  let state = EMPTY, running = false, foreground = false, epoch = 0;
  let store, network, stop, timer, cancelSwitch, probing, proof;
  let permissionDenied = false;
  let misses = 0, nextProbe = 0, nextSwitch = 0, lastRepair = 0;
  const writable = () => !Array.isArray(api.session.permissions) ||
    (api.session.permissions.includes('view') && api.session.permissions.includes('input'));
  const valid = () => running && foreground && !mux.disposed &&
    !api.session.credentialRevokedAt && network.isNetworkOnline();

  function publish() {
    const paused = store.isSuspended();
    const receiving = [...chats.values()].every(chat => chat.ready);
    const fresh = proof && Date.now() < proof.until && proof.instance === api.session.instanceId;
    const phase = api.session.credentialRevokedAt ? 'revoked' :
      !network.isNetworkOnline() ? 'network' :
      permissionDenied || !writable() ? 'readonly' :
      fresh && valid() && !paused && receiving ? 'ready' :
      !fresh && misses >= 2 ? 'offline' :
      paused || misses || proof || chats.size ? 'recovering' : 'connecting';
    const channel = phase === 'ready' ? proof.channel : undefined;
    if (phase === state.phase && channel === state.channel) return;
    state = {phase, channel};
    for (const listener of listeners) listener();
  }

  function repair() {
    if (!valid() || !proof || Date.now() >= proof.until) return;
    if (store.isSuspended()) store.resume();
    const now = Date.now();
    if (now - lastRepair < 6000) return;
    for (const chat of chats.values()) {
      if (chat.ready || now < chat.retryAt) continue;
      lastRepair = now;
      modules(1535).requestStreamReconnect(modules(1457).sessionDeviceId(api.session), chat.id);
    }
  }

  function confirm(channel) {
    if (!valid() || !['lan','relay'].includes(channel)) return;
    const now = Date.now();
    proof = {channel, until:now + FRESH, instance:api.session.instanceId};
    misses = 0;
    nextProbe = now + 10000;
    repair();
    publish();
  }

  function pong(socket) {
    if (!valid() || socket !== mux.connection || !socket.isOpen) return;
    const route = api.routeCandidates().find(item => item.url === socket.base);
    if (!route) return;
    confirm(route.channel);
  }

  function attach(socket) {
    const round = epoch;
    socket.pendingPings.clear();
    socket.onVerifiedPong = current => {
      if (round === epoch) pong(current);
    };
    socket.pingNow?.();
  }

  function change(open) {
    if (!running) return;
    if (open && mux.connection && valid()) {
      attach(mux.connection);
    } else {
      proof = null;
      nextProbe = 0;
      publish();
      schedule(250);
    }
  }

  function switchRoute() {
    if (!valid() || !mux.isOpen || Date.now() < nextSwitch || mux.requests) return;
    const route = api.routeCandidates()[0];
    if (!route || route.url === mux.base) return;
    nextSwitch = Date.now() + 6500;
    cancelSwitch?.();
    cancelSwitch = stageRoute(api, modules, route, socket => {
      socket.onVerifiedPong = pong;
      pong(socket);
    });
  }

  // A sealed status round trip is the fallback for networks blocking WebSocket.
  // No cached catalog or public relay health response can promote this state.
  async function probe(round) {
    const controller = new AbortController();
    probing = controller;
    const before = proof;
    const instance = api.session.instanceId;
    try {
      const result = await recovery.bounded(() => api.status({signal:controller.signal,
        suppressCloudflareFallback:true}), 4500, controller);
      if (round !== epoch || !valid() || instance !== api.session.instanceId || before !== proof) return;
      if (!result || result.stale || result.ok !== true || result.instanceId !== instance) throw Error('unverified');
      confirm(api.session.connectionChannel);
    } catch (error) {
      if (round !== epoch || !valid() || before !== proof) return;
      if ([401,403].includes(error?.status) || /^(auth|e2ee-|device-)/.test(error?.code || '')) proof = null;
      misses++;
      nextProbe = Date.now() + RETRY;
      recovery.recover(api, misses);
      publish();
    } finally {
      if (probing === controller) probing = null;
    }
  }

  function schedule(delay) {
    clearTimeout(timer);
    if (valid()) timer = setTimeout(tick, delay);
  }

  function tick() {
    if (!valid()) return publish();
    const now = Date.now();
    if (!mux.isOpen && !mux.connectPromise && mux.allowed()) mux.ensureConnected();
    if (mux.isOpen) {
      api.autoRoute.prepare();
      switchRoute();
    }
    if (!probing && now >= nextProbe && (!proof || !mux.isOpen || now >= proof.until - 1000)) {
      probe(epoch);
    }
    repair();
    publish();
    schedule(1000);
  }

  function restart() {
    epoch++;
    cancelSwitch?.();
    probing?.abort();
    probing = proof = null;
    nextProbe = nextSwitch = misses = lastRepair = 0;
    clearTimeout(timer);
    publish();
    if (!valid()) return;
    api.autoRoute.prepare();
    if (mux.isOpen) attach(mux.connection);
    else api.muxWarm();
    nextProbe = Date.now() + 1200;
    schedule(250);
  }

  function start() {
    running = true;
    network = modules(1219);
    store = modules(2156).getSessionStore(api);
    const {AppState} = modules(2);
    foreground = !AppState.currentState || AppState.currentState === 'active';
    const release = api.muxRetain();
    mux.opts.onStateChange = change;
    mux.switchRoute = switchRoute;
    const unnetwork = network.subscribeNetworkChange(restart);
    const unsuspend = store.subscribeSuspend(() => {
      publish();
      if (store.isSuspended() && valid()) {
        proof = null;
        nextProbe = 0;
        mux.connection?.pingNow?.();
        schedule(50);
      }
    });
    const unroute = api.watchRoutes(() => schedule(50));
    const app = AppState.addEventListener('change', value => {
      foreground = value === 'active';
      restart();
    });
    stop = () => {
      running = false;
      epoch++;
      clearTimeout(timer);
      cancelSwitch?.();
      probing?.abort();
      probing = proof = null;
      app.remove();
      unroute();
      unsuspend();
      unnetwork();
      delete mux.opts.onStateChange;
      delete mux.switchRoute;
      release();
      state = EMPTY;
    };
    restart();
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      if (!running) start();
      return () => { listeners.delete(listener); if (!listeners.size && running) stop(); };
    },
    snapshot:() => state,
    chat(id, stream, blocked) {
      const current = {id, ready:!blocked && stream === 'connected',
        retryAt:Date.now() + (stream === 'connecting' ? 6000 : 0)};
      chats.set(id, current);
      if (running) { publish(); if (!current.ready) schedule(100); }
      return () => {
        if (chats.get(id) === current) chats.delete(id);
        if (running) publish();
      };
    },
    generation:() => epoch,
    sent(ok, round = epoch, error) {
      if (round !== epoch) return;
      if (!valid()) return;
      if (ok) {
        permissionDenied = false;
        confirm(api.session.connectionChannel);
      } else {
        if ([401,403].includes(error?.status || error?.details?.status)) permissionDenied = true;
        proof = null;
        nextProbe = 0;
        publish();
        schedule(50);
      }
    },
  };
}

function useLink(React, modules, api, id, stream, blocked) {
  let link = idle;
  if (api?.muxManager && api.session?.instanceId) {
    if (!links.has(api)) links.set(api, createLink(api, modules));
    link = links.get(api);
  }
  const snapshot = React.useSyncExternalStore(link.subscribe, link.snapshot);
  React.useLayoutEffect(() => {
    if (id && link !== idle) return link.chat(id, stream, blocked);
  }, [link, id, stream, blocked]);
  return snapshot;
}

function trackDelivery(api, request, receipt = false) {
  const link = links.get(api);
  const round = link?.generation();
  if (link) request.then(result => {
    if (receipt ? result?.delivered : result?.accepted) link.sent(true, round);
  }, error => link.sent(false, round, error)).catch(noop);
  return request;
}

module.exports = {createLink, useLink, trackDelivery};

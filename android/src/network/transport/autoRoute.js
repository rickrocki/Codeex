// Each paired computer has its own transport. Keep the choice in memory for
// the current network only, even when the last session was restored from disk.
const RETRY_LAN_MS = 15000;

function first(routes, route) {
  if (!route || routes[0] === route) return routes;
  return [route, ...routes.filter(item => item !== route)];
}

function createAutoRoute(api, { network, isLocal, canProbe, probeLan, connectionInfo, warmupMs }) {
  const automatic = () => !api.s.channelMode || api.s.channelMode === 'auto';
  const local = route => isLocal(route.channel, route.url);
  const cellular = () => automatic() && network().isCellularNetwork();
  let epoch = 0;
  let selected = null;
  let race = null;
  let checking = null;
  let managed = false;
  let cachedAddress;
  let retryAt = 0;
  let release;

  function reset() {
    epoch++;
    release?.();
    selected = race = checking = null;
    managed = false;
    cachedAddress = undefined;
    retryAt = 0;
    api.lanWarmupStarted = false;
  }

  function order(routes) {
    if (!automatic()) return routes;
    if (cellular()) {
      const remote = routes.filter(route => !local(route));
      return first(remote, remote.find(route => route.channel === 'relay' &&
        !api.ledger.isSuspended(route.channel, route.url)));
    }
    if (!selected || api.ledger.isSuspended(selected.channel, selected.url)) return routes;
    if (!local(selected) && (!managed || !routes.some(local))) return routes;
    const choice = routes.find(route => route.url === selected.url && route.channel === selected.channel);
    return first(routes, choice);
  }

  function prefer(route) {
    if (!automatic()) return true;
    if (local(route)) {
      if (cellular()) return false;
      api.writesAvoidLanUntil = 0;
      selected = route;
      retryAt = 0;
    } else {
      // A fallback read may succeed while the next LAN request is healthy.
      // Keep the existing preference until the channel ledger suspends it.
      if (!cellular() && selected && local(selected) &&
          !api.ledger.isSuspended(selected.channel, selected.url) &&
          api.routeCandidates().some(item => item.url === selected.url)) return false;
      if (!selected || local(selected)) retryAt = Date.now() + RETRY_LAN_MS;
      selected = route;
    }
    return true;
  }

  function failed(route) {
    if (selected?.url !== route.url || !api.ledger.isSuspended(route.channel, route.url)) return;
    selected = null;
    retryAt = Date.now() + RETRY_LAN_MS;
  }

  // New calls can use the preferred path immediately. Leave an in-flight
  // stream on its original socket and rotate that socket only when idle.
  function busy() {
    const mux = api.muxManager;
    const client = mux.connection?.client;
    return automatic() && mux.isOpen &&
      Boolean(mux.requests || client?.pending?.size || client?.streams?.size);
  }

  function bypassMux() {
    const mux = api.muxManager;
    if (!automatic() || !mux.isOpen || !mux.base) return false;
    const target = api.routeCandidates()[0];
    if (!target || target.url === mux.base) return false;
    if (!cellular() && (!selected || target.url !== selected.url)) return false;
    if (mux.switchRoute) {
      mux.switchRoute();
      return true;
    }
    if (!busy()) {
      mux.wake(true);
      if (mux.retained) mux.ensureConnected();
    }
    return true;
  }

  // A relay /health reply only identifies the edge. A sealed connection-info
  // reply identifies the paired computer, including when both routes are up.
  async function reachesHost(session, route) {
    const result = await connectionInfo(session, route.url);
    return result.identity === 'ok' && result.instanceId === session.instanceId;
  }

  function prepare() {
    if (!automatic() || !api.s.instanceId || api.s.credentialRevokedAt || cellular()) return;
    const address = api.s.lanBaseUrl;
    if (managed && cachedAddress !== address) reset();
    if (race) return race;
    if (checking || Date.now() < retryAt) return;
    const url = address?.replace(/\/+$/, '');
    if (localSelection()) {
      if (!api.ledger.isSuspended('lan', selected.url) &&
          url === selected.url) return;
      selected = null;
    }
    const routes = api.routeCandidates();
    const lan = routes.find(route => route.url === url && local(route));
    const relay = routes.find(route => route.channel === 'relay');
    if (!lan || !relay) return;

    const session = api.s;
    const generation = epoch;
    const valid = () => epoch === generation && automatic() && !cellular() &&
      session.instanceId === api.s.instanceId && !api.s.credentialRevokedAt;
    const available = route => valid() && (!local(route) || address === api.s.lanBaseUrl) &&
      !api.ledger.isSuspended(route.channel, route.url) &&
      api.routeCandidates().some(item => item.channel === route.channel && item.url === route.url);
    const initial = !managed;
    managed = true;
    cachedAddress = address;
    api.lanWarmupStarted = true;
    api.lastLanDiscoveryAt = Date.now();
    retryAt = api.lastLanDiscoveryAt + RETRY_LAN_MS;

    // Only read-only probes run in parallel. The caller sends its original
    // request once, using the existing retry and verified-write machinery.
    if (initial) {
      race = new Promise(resolve => {
        release = () => {
          clearTimeout(timer);
          release = race = null;
          resolve();
        };
        const timer = setTimeout(release, warmupMs);
      });
    }
    const finish = release;
    const adopt = route => {
      if (!available(route)) return;
      if (api.s.baseUrl !== route.url) api.s.connectionLatencyMs = undefined;
      api.publishRoute(route, Date.now(), true);
      if (finish && release === finish) finish();
    };
    const direct = async () => {
      if (!await canProbe() || !available(lan)) return;
      if (!await probeLan(session, lan.url) || !available(lan)) return;
      if (!initial || selected?.channel === 'relay') {
        if (!await reachesHost(session, lan)) return;
      }
      adopt(lan);
    };
    const remote = async () => {
      if (await reachesHost(session, relay) && valid() && !selected) adopt(relay);
    };
    const probes = [direct()];
    if (initial) probes.push(remote());
    checking = Promise.allSettled(probes).then(() => {
      if (generation !== epoch) return;
      checking = null;
      if (finish && release === finish) finish();
    });
    if (initial) return race;
  }

  function discover() {
    if (cellular()) return Promise.resolve(false);
    // The existing discovery also searches for a moved computer. Let it run
    // on its next scheduled round if the cached address did not answer.
    if (automatic() && managed && !checking && !localSelection() &&
        Date.now() >= retryAt) {
      retryAt = Date.now() + RETRY_LAN_MS;
      return;
    }
    const ready = prepare();
    if (!automatic() || !managed) return;
    if (ready) return ready.then(localSelection);
    return Promise.resolve(localSelection());
  }

  function localSelection() {
    return Boolean(selected && local(selected));
  }

  return { reset, prepare, discover, order, prefer, failed, cellular, busy, bypassMux };
}

module.exports = {createAutoRoute};

const {candidates} = require('./pilotRoutes');
module.exports = () => function networkChecks(global, load, importDefault, importAll, module, exports, deps) {
  const {probeRoundTripDetail} = load(deps[0]);
  const {fetchConnectionInfo} = load(deps[1]);
  exports.testDeviceRoutes = async function testDeviceRoutes(api, translate, options = {}) {
    const session = api.session;
    const targets = candidates({...session, channelMode:'auto'});
    const routes = await Promise.all(targets.map(async ({channel:route, url}) => {
      const entry = {route, url, state:'unreachable'};
      try {
        const probe = await probeRoundTripDetail(url, {channel:route, instanceId:session.instanceId});
        if (probe.ok && !probe.foreign) {
          entry.ms = probe.minMs;
          entry.state = probe.verified ? 'reachable' : 'unverified';
          // A relay can answer health requests while the desktop is offline.
          if (route === 'relay') {
            entry.state = 'unverified';
            const host = await fetchConnectionInfo(session, url);
            if (host?.identity === 'ok' && host.instanceId === session.instanceId) entry.state = 'reachable';
          }
        }
      } catch { /* A failed diagnostic never changes the live route. */ }
      options.onRoute?.(entry);
      return entry;
    }));
    const deviceReachable = routes.some(item => item.state === 'reachable');
    options.onDevice?.(deviceReachable);
    return {routes, deviceReachable, hint:null};
  };
};

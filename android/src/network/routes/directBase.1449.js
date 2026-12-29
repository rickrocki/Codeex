// Retired transports may be referenced by restored device records. They
// provide no routes, start no workers and never load a native bridge.
const {clean} = require('./pilotRoutes');
module.exports = () => function directBase(global, requireModule, importDefault, importAll, module, exports) {
  const none = () => undefined;
  const no = () => false;
  const empty = () => [];
  const idle = async () => undefined;
  Object.assign(exports, {
    urlDialBase: clean, dialBaseForUrl: async url => clean(url),
    visibleCustomRoutes: empty, customRouteDialBase: none, forwardOriginOf: none,
    parseTcpTarget: none, parseUrlTarget: none, parseHttpForwardTarget: none,
    canUseTcpForward: no, tcpChannelBase: none, rebuildTcpForwards: async () => {},
    startTcpForward: idle, canUseP2P: no, p2pRouteReady: no, p2pAddressKnown: no,
    p2pMonitorFields: none, p2pPath: none, newP2PKeyPair: idle, startP2PTunnel: idle,
    tunnelMonitorFields: none, tunnelBaseUrl: none,
    mqttServesText: no, mqttRescueCandidate: none,
  });
};

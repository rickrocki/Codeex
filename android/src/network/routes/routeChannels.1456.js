// Metro 1456 · routeChannels
module.exports = function(H) {
  // F1457
  function make1457(env) {
    return H.capture(function module1456(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ROUTE_CHANNELS = void 0;
      const value2 = [];
      const value3 = {channel: "lan", backoffThreshold: 2, budget: "lan"};
      value2[0] = value3;
      const value4 = {channel: "ipv6", backoffThreshold: 2, budget: "lan"};
      value2[1] = value4;
      const value5 = {channel: "relay", backoffThreshold: 2, budget: "lan"};
      value2[2] = value5;
      const value6 = {channel: "tunnel", backoffThreshold: 1, budget: "tunnel"};
      value2[3] = value6;
      const value7 = {channel: "p2p", backoffThreshold: 1, budget: "tunnel"};
      value2[4] = value7;
      const value8 = {channel: "tcp", backoffThreshold: 2, budget: "tunnel"};
      value2[5] = value8;
      const value9 = {channel: "cloudflare", backoffThreshold: 1, budget: "tunnel"};
      value2[6] = value9;
      exports.ROUTE_CHANNELS = value2;
      return void 0;
    }, env);
  }

  return make1457(void 0);
};

// Metro 1733 · DEFAULT_DEMO_STATE
module.exports = function(H) {
  // F1734
  function make1734(env) {
    return H.capture(function module1733(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_DEMO_STATE = void 0;
      exports.DEMO_ACCOUNT = void 0;
      exports.DEMO_ROUTE = void 0;
      exports.DEMO_SERVER = void 0;
      exports.DEMO_TRAFFIC = void 0;
      const value2 = {accountId: "1198 6520 4471", balance: 86.4};
      exports.DEMO_ACCOUNT = value2;
      const value3 = {regionId: "cn-chengdu", scope: "cn", ip: "47.108.23.16", ports: null, createdAt: "2026-12-18", billing: "usage"};
      const value4 = [51887];
      value3.ports = value4;
      exports.DEMO_SERVER = value3;
      const get_ip = value3.ip;
      const get_ports = value3.ports;
      const value5 = get_ports[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value6 = Reflect.apply(get_concat, "http://", [get_ip, ":", value5]);
      exports.DEMO_ROUTE = value6;
      const value7 = {usedBytes: 20293720473.6, quotaBytes: 21474836480.0};
      exports.DEMO_TRAFFIC = value7;
      const value8 = {stage: "intro", step: 0};
      exports.DEFAULT_DEMO_STATE = value8;
      return void 0;
    }, env);
  }

  return make1734(void 0);
};

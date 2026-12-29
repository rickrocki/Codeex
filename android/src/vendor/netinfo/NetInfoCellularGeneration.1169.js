// Metro 1169 · NetInfoCellularGeneration
module.exports = function(H) {
  // F1170
  function make1170(env) {
    return H.capture(function module1169(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NetInfoCellularGeneration = void 0;
      exports.NetInfoStateType = void 0;
      const value2 = {};
      value2.unknown = "unknown";
      value2.none = "none";
      value2.cellular = "cellular";
      value2.wifi = "wifi";
      value2.bluetooth = "bluetooth";
      value2.ethernet = "ethernet";
      value2.wimax = "wimax";
      value2.vpn = "vpn";
      value2.other = "other";
      exports.NetInfoStateType = value2;
      const value3 = {};
      value3["2g"] = "2g";
      value3["3g"] = "3g";
      value3["4g"] = "4g";
      value3["5g"] = "5g";
      exports.NetInfoCellularGeneration = value3;
      return void 0;
    }, env);
  }

  return make1170(void 0);
};

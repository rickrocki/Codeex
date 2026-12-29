// Metro 1077 · ink
module.exports = function(H) {
  // F1078
  function make1078(env) {
    return H.capture(function module1077(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ink = void 0;
      const value2 = {shadow: "#000000", onDark: "#ffffff", refChipBg: "#6187d838", switchOff: "#858b94", switchOn: "#66bb6a", switchKnob: "#ffffff"};
      exports.ink = value2;
      return void 0;
    }, env);
  }

  return make1078(void 0);
};

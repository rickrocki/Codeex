// Metro 54 · RCTView
module.exports = function(H) {
  // F55
  function make55(env) {
    return H.capture(function module54(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Commands = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      const get_get = value4.get;
      const value8 = make3340(void 0);
      const value9 = Reflect.apply(get_get, value4, ["RCTView", value8]);
      const get_default3 = value7.default;
      const value10 = {supportedCommands: null};
      const value11 = ["focus", "blur", "hotspotUpdate", "setPressed"];
      value10.supportedCommands = value11;
      const value12 = get_default3(value10);
      exports.Commands = value12;
      exports.default = value9;
      return void 0;
    }, env);
  }

  // F3340
  function make3340(env) {
    return H.capture(function fn3340() {
      return {uiViewClassName: "RCTView"};
    }, env);
  }

  return make55(void 0);
};

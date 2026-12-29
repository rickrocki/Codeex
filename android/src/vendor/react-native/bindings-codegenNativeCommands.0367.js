// Metro 367 · bindings-codegenNativeCommands
module.exports = function(H) {
  // F368
  function make368(env) {
    return H.capture(function module367(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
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
      Reflect.apply(get_default2, imported3, [imported4]);
      const get_default3 = value4.default;
      const value7 = {supportedCommands: null};
      const value8 = ["flashScrollIndicators", "scrollTo", "scrollToEnd", "zoomToRect"];
      value7.supportedCommands = value8;
      const value9 = get_default3(value7);
      exports.default = value9;
      return void 0;
    }, env);
  }

  return make368(void 0);
};

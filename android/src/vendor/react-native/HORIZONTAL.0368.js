// Metro 368 · HORIZONTAL
module.exports = function(H) {
  // F369
  function make369(env) {
    return H.capture(function module368(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HORIZONTAL = void 0;
      exports.VERTICAL = void 0;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_createContext = value4.createContext;
      const value5 = get_createContext(null);
      exports.default = value5;
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value6 = {horizontal: true};
      const value7 = Reflect.apply(get_freeze, global_Object2, [value6]);
      exports.HORIZONTAL = value7;
      const global_Object3 = H.globalValue("Object");
      const get_freeze2 = global_Object3.freeze;
      const value8 = {horizontal: false};
      const value9 = Reflect.apply(get_freeze2, global_Object3, [value8]);
      exports.VERTICAL = value9;
      return void 0;
    }, env);
  }

  return make369(void 0);
};

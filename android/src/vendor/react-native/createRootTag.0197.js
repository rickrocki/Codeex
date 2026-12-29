// Metro 197 · createRootTag
module.exports = function(H) {
  // F198
  function make198(env) {
    return H.capture(function module197(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RootTagContext = void 0;
      exports.createRootTag = make4449(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const get_createContext = value4.createContext;
      const value5 = get_createContext(0);
      exports.RootTagContext = value5;
      return void 0;
    }, env);
  }

  // F4449 · createRootTag
  function make4449(env) {
    return H.capture(function createRootTag(arg1) {
      return arg1;
    }, env);
  }

  return make198(void 0);
};

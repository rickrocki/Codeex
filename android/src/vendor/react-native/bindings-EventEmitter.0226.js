// Metro 226 · bindings-EventEmitter
module.exports = function(H) {
  // F227
  function make227(env) {
    return H.capture(function module226(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_default2 = value4.default;
      const value5 = Reflect.construct(get_default2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      exports.default = value6;
      return void 0;
    }, env);
  }

  return make227(void 0);
};

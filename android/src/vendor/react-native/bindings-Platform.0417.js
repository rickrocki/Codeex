// Metro 417 · bindings-Platform
module.exports = function(H) {
  // F418
  function make418(env) {
    return H.capture(function module417(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      Reflect.apply(get_default3, imported5, [imported6]);
      const get_default4 = value6.default;
      exports.default = get_default4;
      return void 0;
    }, env);
  }

  return make418(void 0);
};

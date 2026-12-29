// Metro 427 · bindings-VirtualizedList
module.exports = function(H) {
  // F428
  function make428(env) {
    return H.capture(function module427(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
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
      const get_VirtualizedSectionList = get_default3.VirtualizedSectionList;
      exports.default = get_VirtualizedSectionList;
      return void 0;
    }, env);
  }

  return make428(void 0);
};

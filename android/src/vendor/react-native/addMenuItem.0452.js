// Metro 452 · addMenuItem
module.exports = function(H) {
  // F453
  function make453(env) {
    return H.capture(function module452(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      Reflect.apply(get_default2, imported3, [imported4]);
      const value6 = dependencies[0];
      const imported5 = metroRequire(value6);
      const get_default3 = imported5.default;
      const value7 = dependencies[3];
      const imported6 = metroRequire(value7);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value8 = {addMenuItem: null, reload: null, onFastRefresh: null};
      value8.addMenuItem = make5474(void 0);
      value8.reload = make5475(void 0);
      value8.onFastRefresh = make5476(void 0);
      exports.default = value8;
      return void 0;
    }, env);
  }

  // F5474 · addMenuItem
  function make5474(env) {
    return H.capture(function addMenuItem(arg1, arg2) {
      return void 0;
    }, env);
  }

  // F5475 · reload
  function make5475(env) {
    return H.capture(function reload(arg1) {
      return void 0;
    }, env);
  }

  // F5476 · onFastRefresh
  function make5476(env) {
    return H.capture(function onFastRefresh() {
      return void 0;
    }, env);
  }

  return make453(void 0);
};

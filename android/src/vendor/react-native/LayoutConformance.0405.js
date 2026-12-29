// Metro 405 · LayoutConformance
module.exports = function(H) {
  // F406
  function make406(env) {
    return H.capture(function module405(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5398(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[0] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      scope[1] = imported7;
      const get_default4 = value4.default;
      const get_create = get_default4.create;
      const value11 = {container: null};
      const value12 = {display: "contents"};
      value11.container = value12;
      const value13 = Reflect.apply(get_create, get_default4, [value11]);
      scope[2] = value13;
      return void 0;
    }, env);
  }

  // F5398 · LayoutConformance
  function make5398(env) {
    return H.capture(function LayoutConformance(arg1) {
      const value = env[1];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const get_default = value2.default;
      const value3 = {};
      H.spread(value3, arg1);
      const value4 = env[2];
      const get_container = value4.container;
      H.own(value3, "style", get_container);
      return get_jsx(get_default, value3);
    }, env);
  }

  return make406(void 0);
};

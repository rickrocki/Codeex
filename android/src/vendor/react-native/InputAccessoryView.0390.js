// Metro 390 · InputAccessoryView
module.exports = function(H) {
  // F391
  function make391(env) {
    return H.capture(function module390(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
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
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value9 = dependencies[0];
      const imported7 = metroRequire(value9);
      const get_default4 = imported7.default;
      const value10 = dependencies[4];
      const imported8 = metroRequire(value10);
      const value11 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[0] = value11;
      const value12 = dependencies[0];
      const imported9 = metroRequire(value12);
      const get_default5 = imported9.default;
      const value13 = dependencies[5];
      const imported10 = metroRequire(value13);
      Reflect.apply(get_default5, imported9, [imported10]);
      const value14 = dependencies[6];
      const imported11 = metroRequire(value14);
      const get_default6 = imported11.default;
      const value15 = dependencies[7];
      const imported12 = metroRequire(value15);
      Reflect.apply(get_default6, imported11, [imported12]);
      const value16 = dependencies[8];
      metroRequire(value16);
      const get_default7 = value6.default;
      const get_create = get_default7.create;
      const value17 = {container: null, safeAreaView: null};
      const value18 = {position: "absolute"};
      value17.container = value18;
      const value19 = {flex: 1};
      value17.safeAreaView = value19;
      Reflect.apply(get_create, get_default7, [value17]);
      exports.default = make5359(scope);
      return void 0;
    }, env);
  }

  // F5359 · InputAccessoryView
  function make5359(env) {
    return H.capture(function InputAccessoryView(arg1) {
      const value = env[0];
      const get_default = value.default;
      const value2 = get_default();
      value2.width;
      return null;
    }, env);
  }

  return make391(void 0);
};

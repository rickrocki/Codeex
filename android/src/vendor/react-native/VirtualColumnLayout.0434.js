// Metro 434 · VirtualColumnLayout
module.exports = function(H) {
  // F435
  function make435(env) {
    return H.capture(function module434(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      scope[0] = imported5;
      const value8 = dependencies[5];
      const imported6 = metroRequire(value8);
      const get_createVirtualCollectionView = imported6.createVirtualCollectionView;
      const get_default3 = value4.default;
      const fn_VirtualColumnLayout = make5455(scope);
      const value9 = get_createVirtualCollectionView(fn_VirtualColumnLayout, get_default3);
      exports.default = value9;
      return void 0;
    }, env);
  }

  // F5455 · VirtualColumnLayout
  function make5455(env) {
    return H.capture(function VirtualColumnLayout(arg1) {
      const get_children = arg1.children;
      const get_spacer = arg1.spacer;
      const value = env[0];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const value3 = [];
      value3[0] = get_children;
      value3[1] = get_spacer;
      value2.children = value3;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  return make435(void 0);
};

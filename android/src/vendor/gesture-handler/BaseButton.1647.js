// Metro 1647 · BaseButton
module.exports = function(H) {
  // F1648
  function make1648(env) {
    return H.capture(function module1647(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make11652(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "BaseButton", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11653(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "BorderlessButton", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11654(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "FlatList", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make11655(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "Pressable", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make11656(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "PureNativeButton", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make11657(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "RawButton", value7]);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make11658(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "RectButton", value8]);
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make11659(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "RefreshControl", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make11660(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "ScrollView", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make11661(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "Switch", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make11662(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "TextInput", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make11663(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "Touchable", value13]);
      const value14 = dependencies[3];
      const imported = metroRequire(value14);
      const get_default = imported.default;
      const value15 = dependencies[4];
      const imported2 = metroRequire(value15);
      const value16 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value16;
      return void 0;
    }, env);
  }

  // F11652 · get
  function make11652(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.BaseButton;
    }, env);
  }

  // F11653 · get
  function make11653(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.BorderlessButton;
    }, env);
  }

  // F11654 · get
  function make11654(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.FlatList;
    }, env);
  }

  // F11655 · get
  function make11655(env) {
    return H.capture(function get() {
      const value = env[2];
      return value.default;
    }, env);
  }

  // F11656 · get
  function make11656(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.PureNativeButton;
    }, env);
  }

  // F11657 · get
  function make11657(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.RawButton;
    }, env);
  }

  // F11658 · get
  function make11658(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.RectButton;
    }, env);
  }

  // F11659 · get
  function make11659(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.RefreshControl;
    }, env);
  }

  // F11660 · get
  function make11660(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.ScrollView;
    }, env);
  }

  // F11661 · get
  function make11661(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.Switch;
    }, env);
  }

  // F11662 · get
  function make11662(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.TextInput;
    }, env);
  }

  // F11663 · get
  function make11663(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.Touchable;
    }, env);
  }

  return make1648(void 0);
};

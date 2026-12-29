// Metro 1630 · TouchableHighlight
module.exports = function(H) {
  // F1631
  function make1631(env) {
    return H.capture(function module1630(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make11579(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "TouchableHighlight", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make11580(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "TouchableNativeFeedback", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make11581(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "TouchableOpacity", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make11582(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "TouchableWithoutFeedback", value5]);
      const value6 = dependencies[0];
      const imported = metroRequire(value6);
      const get_default = imported.default;
      const value7 = dependencies[1];
      const imported2 = metroRequire(value7);
      const value8 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value8;
      const value9 = dependencies[0];
      const imported3 = metroRequire(value9);
      const get_default2 = imported3.default;
      const value10 = dependencies[2];
      const imported4 = metroRequire(value10);
      const value11 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value11;
      const value12 = dependencies[0];
      const imported5 = metroRequire(value12);
      const get_default3 = imported5.default;
      const value13 = dependencies[3];
      const imported6 = metroRequire(value13);
      const value14 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value14;
      const value15 = dependencies[0];
      const imported7 = metroRequire(value15);
      const get_default4 = imported7.default;
      const value16 = dependencies[4];
      const imported8 = metroRequire(value16);
      const value17 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value17;
      return void 0;
    }, env);
  }

  // F11579 · get
  function make11579(env) {
    return H.capture(function get() {
      const value = env[0];
      return value.default;
    }, env);
  }

  // F11580 · get
  function make11580(env) {
    return H.capture(function get() {
      const value = env[1];
      return value.default;
    }, env);
  }

  // F11581 · get
  function make11581(env) {
    return H.capture(function get() {
      const value = env[2];
      return value.default;
    }, env);
  }

  // F11582 · get
  function make11582(env) {
    return H.capture(function get() {
      const value = env[3];
      return value.default;
    }, env);
  }

  return make1631(void 0);
};

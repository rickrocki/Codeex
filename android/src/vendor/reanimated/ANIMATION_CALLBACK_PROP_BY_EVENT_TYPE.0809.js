// Metro 809 · ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE
module.exports = function(H) {
  // F810
  function make810(env) {
    return H.capture(function module809(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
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
      value2.get = make7085(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7086(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "CSS_EVENT_MASK", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make7087(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make7088(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "cssCallbacksRegistry", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make7089(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "getAnimationEventMaskFromProps", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make7090(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "getTransitionEventMaskFromProps", value7]);
      const value8 = dependencies[2];
      const imported = metroRequire(value8);
      const get_default = imported.default;
      const value9 = dependencies[3];
      const imported2 = metroRequire(value9);
      const value10 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value10;
      return void 0;
    }, env);
  }

  // F7085 · get
  function make7085(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE;
    }, env);
  }

  // F7086 · get
  function make7086(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.CSS_EVENT_MASK;
    }, env);
  }

  // F7087 · get
  function make7087(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE;
    }, env);
  }

  // F7088 · get
  function make7088(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[2];
      return value.default;
    }, env);
  }

  // F7089 · get
  function make7089(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getAnimationEventMaskFromProps;
    }, env);
  }

  // F7090 · get
  function make7090(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getTransitionEventMaskFromProps;
    }, env);
  }

  return make810(void 0);
};

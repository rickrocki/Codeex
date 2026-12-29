// Metro 910 · dispatchCommand
module.exports = function(H) {
  // F911
  function make911(env) {
    return H.capture(function module910(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7416(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "dispatchCommand", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7417(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "getRelativeCoords", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make7418(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "measure", value4]);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make7419(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "scrollTo", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make7420(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "setGestureState", value6]);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make7421(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "setNativeProps", value7]);
      return void 0;
    }, env);
  }

  // F7416 · get
  function make7416(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.dispatchCommand;
    }, env);
  }

  // F7417 · get
  function make7417(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.getRelativeCoords;
    }, env);
  }

  // F7418 · get
  function make7418(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.measure;
    }, env);
  }

  // F7419 · get
  function make7419(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.scrollTo;
    }, env);
  }

  // F7420 · get
  function make7420(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.setGestureState;
    }, env);
  }

  // F7421 · get
  function make7421(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.setNativeProps;
    }, env);
  }

  return make911(void 0);
};

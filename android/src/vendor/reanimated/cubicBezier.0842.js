// Metro 842 · cubicBezier
module.exports = function(H) {
  // F843
  function make843(env) {
    return H.capture(function module842(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      value2.get = make7215(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "CubicBezierEasing", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7216(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "LinearEasing", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make7217(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "StepsEasing", value4]);
      exports.cubicBezier = make7212(scope);
      exports.linear = make7214(scope);
      exports.steps = make7213(scope);
      return void 0;
    }, env);
  }

  // F7212 · cubicBezier
  function make7212(env) {
    return H.capture(function cubicBezier(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_CubicBezierEasing = value4.CubicBezierEasing;
      const value5 = Reflect.construct(get_CubicBezierEasing, [arg1, arg2, arg3, arg4]);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F7213 · steps
  function make7213(env) {
    return H.capture(function steps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "jump-end";
      }
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.StepsEasing;
      r2 = void 0;
      r7 = r2;
      r6 = r3;
      r5 = r4;
      r1 = Reflect.construct(r1, [r6, r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F7214 · linear
  function make7214(env) {
    return H.capture(function linear() {
      "use strict";
      const value = H.rest(arguments, 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_LinearEasing = value5.LinearEasing;
      const value6 = Reflect.construct(get_LinearEasing, [value]);
      return H.isObject(value6) ? value6 : void 0;
    }, env);
  }

  // F7215 · get
  function make7215(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.CubicBezierEasing;
    }, env);
  }

  // F7216 · get
  function make7216(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.LinearEasing;
    }, env);
  }

  // F7217 · get
  function make7217(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.StepsEasing;
    }, env);
  }

  return make843(void 0);
};

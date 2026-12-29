// Metro 306 · step0
module.exports = function(H) {
  // F307
  function make307(env) {
    return H.capture(function module306(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {step0: null, step1: null, linear: null, ease: null, quad: null, cubic: null, poly: null, sin: null, circle: null, exp: null, elastic: null, back: null, bounce: null, bezier: null, in: null, out: null, inOut: null};
      value2.step0 = make4941(void 0);
      value2.step1 = make4942(void 0);
      value2.linear = make4943(void 0);
      value2.ease = make4944(scope);
      value2.quad = make4945(void 0);
      value2.cubic = make4946(void 0);
      value2.poly = make4947(void 0);
      value2.sin = make4948(void 0);
      value2.circle = make4949(void 0);
      value2.exp = make4950(void 0);
      value2.elastic = make4951(void 0);
      value2.back = make4952(void 0);
      value2.bounce = make4953(void 0);
      value2.bezier = make4954(scope);
      value2.in = make4955(void 0);
      value2.out = make4956(void 0);
      value2.inOut = make4957(void 0);
      scope[3] = value2;
      exports.default = value2;
      return void 0;
    }, env);
  }

  // F4941 · step0
  function make4941(env) {
    return H.capture(function step0(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r0 = 0;
      r3 = arg1;
      r2 = r3 > r0;
      if (r2) {
        r0 = 1;
      }
      return r0;
    }, env);
  }

  // F4942 · step1
  function make4942(env) {
    return H.capture(function step1(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = 1;
      r3 = arg1;
      r2 = r3 >= r1;
      r0 = 0;
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F4943 · linear
  function make4943(env) {
    return H.capture(function linear(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  // F4944 · ease
  function make4944(env) {
    return H.capture(function ease(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r5 = r6[2];
      if (!(r5)) {
        r7 = r6[3];
        r4 = r7.bezier;
        r0 = 1;
        r10 = 0;
        r11 = 0.42;
        r12 = r7;
        r9 = r0;
        r8 = r0;
        r4 = Reflect.apply(r4, r12, [r11, r10, r9, r8]);
        r6[2] = r4;
        r5 = r4;
      }
      r4 = arg1;
      r3 = void 0;
      r4 = Reflect.apply(r5, r3, [r4]);
      return r4;
    }, env);
  }

  // F4945 · quad
  function make4945(env) {
    return H.capture(function quad(arg1) {
      "use strict";
      return arg1 * arg1;
    }, env);
  }

  // F4946 · cubic
  function make4946(env) {
    return H.capture(function cubic(arg1) {
      "use strict";
      const value = arg1 * arg1;
      return value * arg1;
    }, env);
  }

  // F4947 · poly
  function make4947(env) {
    return H.capture(function poly(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      return make19660(scope);
    }, env);
  }

  // F4948 · sin
  function make4948(env) {
    return H.capture(function sin(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_cos = global_Math.cos;
      const global_Math2 = H.globalValue("Math");
      const get_PI = global_Math2.PI;
      const value = arg1 * get_PI;
      const value2 = value / 2;
      const value3 = Reflect.apply(get_cos, global_Math, [value2]);
      return 1 - value3;
    }, env);
  }

  // F4949 · circle
  function make4949(env) {
    return H.capture(function circle(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_sqrt = global_Math.sqrt;
      const value = arg1 * arg1;
      const value2 = 1 - value;
      const value3 = Reflect.apply(get_sqrt, global_Math, [value2]);
      return 1 - value3;
    }, env);
  }

  // F4950 · exp
  function make4950(env) {
    return H.capture(function exp(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_pow = global_Math.pow;
      const value = arg1 - 1;
      const value2 = 10 * value;
      return Reflect.apply(get_pow, global_Math, [2, value2]);
    }, env);
  }

  // F4951 · elastic
  function make4951(env) {
    return H.capture(function elastic() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = 1;
      }
      r2 = H.scope(env);
      r2[0] = r1;
      r3 = globalThis;
      r3 = H.globalValue("Math");
      r3 = r3.PI;
      r3 = r4 * r3;
      r2[0] = r3;
      r2 = make19661(r2);
      return r2;
    }, env);
  }

  // F4952 · back
  function make4952(env) {
    return H.capture(function back() {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arguments[0];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = 1.70158;
      }
      r2 = H.scope(env);
      r2[0] = r3;
      r2 = make19662(r2);
      return r2;
    }, env);
  }

  // F4953 · bounce
  function make4953(env) {
    return H.capture(function bounce(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = 0.36363636363636365;
      if (!(r3 < r0)) {
        r0 = 0.7272727272727273;
        if (!(r3 < r0)) {
          r0 = 0.9090909090909091;
          if (!(r3 < r0)) {
            r0 = 0.9545454545454546;
            r1 = r3 - r0;
            r2 = 0.984375;
            r0 = 7.5625;
            r0 = r0 * r1;
            r0 = r0 * r1;
            r0 = r0 + r2;
            return r0;
          }
          r0 = 0.8181818181818182;
          r1 = r3 - r0;
          r2 = 0.9375;
          r0 = 7.5625;
          r0 = r0 * r1;
          r0 = r0 * r1;
          r0 = r0 + r2;
          return r0;
        }
        r0 = 0.5454545454545454;
        r1 = r3 - r0;
        r2 = 0.75;
        r0 = 7.5625;
        r0 = r0 * r1;
        r0 = r0 * r1;
        r0 = r0 + r2;
        return r0;
      }
      r0 = 7.5625;
      r0 = r0 * r3;
      r0 = r0 * r3;
      return r0;
    }, env);
  }

  // F4954 · bezier
  function make4954(env) {
    return H.capture(function bezier(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_default = value4.default;
      return get_default(arg1, arg2, arg3, arg4);
    }, env);
  }

  // F4955 · in
  function make4955(env) {
    return H.capture(function fn4955(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  // F4956 · out
  function make4956(env) {
    return H.capture(function out(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      return make19663(scope);
    }, env);
  }

  // F4957 · inOut
  function make4957(env) {
    return H.capture(function inOut(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      return make19664(scope);
    }, env);
  }

  // F19660
  function make19660(env) {
    return H.capture(function fn19660(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_pow = global_Math.pow;
      const value = env[0];
      return Reflect.apply(get_pow, global_Math, [arg1, value]);
    }, env);
  }

  // F19661
  function make19661(env) {
    return H.capture(function fn19661(arg1) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_pow = global_Math.pow;
      const global_Math2 = H.globalValue("Math");
      const get_cos = global_Math2.cos;
      const global_Math3 = H.globalValue("Math");
      const get_PI = global_Math3.PI;
      const value = arg1 * get_PI;
      const value2 = value / 2;
      const value3 = Reflect.apply(get_cos, global_Math2, [value2]);
      const value4 = Reflect.apply(get_pow, global_Math, [value3, 3]);
      const global_Math4 = H.globalValue("Math");
      const get_cos2 = global_Math4.cos;
      const value5 = env[0];
      const value6 = arg1 * value5;
      const value7 = Reflect.apply(get_cos2, global_Math4, [value6]);
      const value8 = value4 * value7;
      return 1 - value8;
    }, env);
  }

  // F19662
  function make19662(env) {
    return H.capture(function fn19662(arg1) {
      "use strict";
      const value = arg1 * arg1;
      const value2 = env[0];
      const value3 = value2 + 1;
      const value4 = value3 * arg1;
      const value5 = value4 - value2;
      return value * value5;
    }, env);
  }

  // F19663
  function make19663(env) {
    return H.capture(function fn19663(arg1) {
      "use strict";
      const value = env[0];
      const value2 = 1 - arg1;
      const value3 = value(value2);
      return 1 - value3;
    }, env);
  }

  // F19664
  function make19664(env) {
    return H.capture(function fn19664(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r5 = arg1;
      r0 = 0.5;
      if (!(r5 < r0)) {
        r6 = r4[0];
        r1 = 1;
        r2 = r1 - r5;
        r3 = void 0;
        r0 = 2;
        r2 = r2 * r0;
        r6 = Reflect.apply(r6, r3, [r2]);
        r0 = r6 / r0;
        r0 = r1 - r0;
        return r0;
      }
      r4 = r4[0];
      r0 = 2;
      r1 = r5 * r0;
      r3 = void 0;
      r4 = Reflect.apply(r4, r3, [r1]);
      r0 = r4 / r0;
      return r0;
    }, env);
  }

  return make307(void 0);
};

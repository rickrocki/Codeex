// Metro 844 · LinearEasing
module.exports = function(H) {
  // F845
  function make845(env) {
    return H.capture(function module844(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.ERROR_MESSAGES = r0;
      r2.LinearEasing = r0;
      r2.WARN_MESSAGES = r0;
      r1 = {invalidPointsCount: null, invalidInputProgressValue: null};
      r4 = make7222(r0);
      r1.invalidPointsCount = r4;
      r4 = make7223(r0);
      r1.invalidInputProgressValue = r4;
      r2.ERROR_MESSAGES = r1;
      r3[2] = r1;
      r1 = {inputProgressLessThanPrecedingPoint: null};
      r4 = make7224(r0);
      r1.inputProgressLessThanPrecedingPoint = r4;
      r2.WARN_MESSAGES = r1;
      r3[3] = r1;
      r1 = make7225(r3);
      r3[4] = r1;
      r1 = make7226(r0);
      r3[5] = r1;
      r3[6] = r0;
      r1 = make7227(r3); r4 = r1.prototype;
      r6 = r4;
      r5 = "toString";
      r4 = make7228(r3);
      H.own(r6, r5, r4, false);
      r5 = "normalize";
      r4 = make7229(r3);
      H.own(r6, r5, r4, false);
      r5 = "canonicalize";
      r4 = make7230(r3);
      H.own(r6, r5, r4, false);
      r3[6] = r1;
      r3 = "linear";
      H.own(r1, "easingName", r3);
      r2.LinearEasing = r1;
      return r0;
    }, env);
  }

  // F7222 · invalidPointsCount
  function make7222(env) {
    return H.capture(function invalidPointsCount() {
      "use strict";
      return "Invalid linear easing points count. There should be at least two points";
    }, env);
  }

  // F7223 · invalidInputProgressValue
  function make7223(env) {
    return H.capture(function invalidInputProgressValue(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid input progress ", [arg1, " value, it should be a percentage between 0% and 100%"]);
    }, env);
  }

  // F7224 · inputProgressLessThanPrecedingPoint
  function make7224(env) {
    return H.capture(function inputProgressLessThanPrecedingPoint(arg1, arg2) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Linear easing point x value ", [arg1, " is less than value of the preceding control point ", arg2, ". Value will be overridden by ", arg2]);
    }, env);
  }

  // F7225 · parsePercentage
  function make7225(env) {
    return H.capture(function parsePercentage(arg1) {
      "use strict";
    }, env);
  }

  // F7226 · extrapolate
  function make7226(env) {
    return H.capture(function extrapolate(arg1, arg2, arg3) {
      "use strict";
    }, env);
  }

  // F7227 · LinearEasing
  function make7227(env) {
    return H.capture(function LinearEasing(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = new.target;
      r2 = r2.prototype;
      r5 = arg1;
      r3 = r5.length;
      r0 = 2;
      if (!(r3 < r0)) {
        r2 = H.objectOf(r2);
        r4 = r5.map;
        r1 = void 0;
        r3 = make20870(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
        r2.points = r3;
        return r2;
      }
      r3 = env;
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r5 = r3[2];
      r3 = r5.invalidPointsCount;
      r5 = Reflect.apply(r3, r5, []);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "[Reanimated] ";
      r6 = Reflect.apply(r3, r2, [r5]);
      r3 = void 0;
      r7 = r3;
      r2 = Reflect.construct(r4, [r6]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F7228 · toString
  function make7228(env) {
    return H.capture(function toString() {
      "use strict";
      const value = env[6];
      const get_easingName = value.easingName;
      const get_points = this.points;
      const get_map = get_points.map;
      const value2 = make20871(void 0);
      const value3 = Reflect.apply(get_map, get_points, [value2]);
      const get_join = value3.join;
      const value4 = Reflect.apply(get_join, value3, [", "]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_easingName, "(", value4, ")"]);
    }, env);
  }

  // F7229 · normalize
  function make7229(env) {
    return H.capture(function normalize() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = this;
      r4 = env;
      r2 = r3.canonicalize;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3[0];
      r2 = r2.x;
      r1 = 0;
      if (!(!(r2 > r1))) {
        r5 = r3.unshift;
        r6 = r4[5];
        r7 = r3[0];
        r2 = r3[1];
        if (!(typeof r6 === "function")) {
          r10 = "Trying to call a non-function";
          r6 = H.invalid(r10);
        }
        r8 = r7.x;
        r6 = r2.x;
        if (!(r8 === r6)) {
          r8 = r2.y;
          r6 = r7.y;
          r8 = r8 - r6;
          r9 = r2.x;
          r6 = r7.x;
          r6 = r9 - r6;
          r8 = r8 / r6;
          r6 = r7.y;
          r9 = r7.x;
          r0 = r1 - r9;
          r0 = r8 * r0;
          r6 = r6 + r0;
        } else {
          r8 = r7.x;
          if (!(r1 <= r8)) {
            r2 = r2.y;
          } else {
            r2 = r7.y;
          }
          r6 = r2;
        }
        r2 = {x: 0, y: null};
        r2.y = r6;
        r2 = Reflect.apply(r5, r3, [r2]);
      }
      r2 = r3.length;
      r1 = 1;
      r0 = r2 - r1;
      r2 = r3[r0];
      r2 = r2.x;
      if (!(!(r2 < r1))) {
        r5 = r3.push;
        r6 = r4[5];
        r2 = r3.length;
        r0 = 2;
        r0 = r2 - r0;
        r7 = r3[r0];
        r2 = r3.length;
        r0 = r2 - r1;
        r2 = r3[r0];
        if (!(typeof r6 === "function")) {
          r10 = "Trying to call a non-function";
          r6 = H.invalid(r10);
        }
        r8 = r7.x;
        r6 = r2.x;
        if (!(r8 === r6)) {
          r8 = r2.y;
          r6 = r7.y;
          r8 = r8 - r6;
          r9 = r2.x;
          r6 = r7.x;
          r6 = r9 - r6;
          r8 = r8 / r6;
          r6 = r7.y;
          r9 = r7.x;
          r0 = r1 - r9;
          r0 = r8 * r0;
          r6 = r6 + r0;
        } else {
          r8 = r7.x;
          if (!(r1 <= r8)) {
            r2 = r2.y;
          } else {
            r2 = r7.y;
          }
          r6 = r2;
        }
        r2 = {x: 1, y: null};
        r2.y = r6;
        r2 = Reflect.apply(r5, r3, [r2]);
      }
      r2 = {name: null, points: null};
      r4 = r4[6];
      r4 = r4.easingName;
      r2.name = r4;
      r2.points = r3;
      return r2;
    }, env);
  }

  // F7230 · canonicalize
  function make7230(env) {
    return H.capture(function canonicalize() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r14 = this;
            r16 = r14.points;
            r15 = r16.flatMap;
            r14 = make20872(r17);
            r14 = Reflect.apply(r15, r16, [r14]);
            r15 = r14[0];
            r15 = r15.x;
            r12 = void 0;
            if (!(r15 === r12)) { block = 55; continue; }
            r15 = r14[0];
            r6 = 0;
            r15.x = r6;
          case 55:
            r15 = r14.length;
            r4 = 1;
            r6 = r15 - r4;
            r15 = r14[r6];
            r15 = r15.x;
            if (!(r15 === r12)) { block = 99; continue; }
            r15 = r14.length;
            r6 = r15 - r4;
            r15 = r14[r6];
            r15.x = r4;
          case 99:
            r15 = r14.length;
            r5 = 0;
            r13 = r5 < r15;
            r16 = -Infinity;
            r6 = 0;
            if (!r13) { block = 233; continue; }
          case 125:
            r15 = r14[r6];
            r23 = r15.x;
            r9 = r6;
            r15 = r16;
            r18 = r15;
            if (r23 === r12) { block = 217; continue; }
            r18 = r23;
            if (!(r18 < r15)) { block = 217; continue; }
            r20 = r17[0];
            r19 = r17[1];
            r19 = r19[1];
            r19 = Reflect.apply(r20, r12, [r19]);
            r21 = r19.logger;
            r20 = r21.warn;
            r22 = r17[3];
            r19 = r22.inputProgressLessThanPrecedingPoint;
            r19 = Reflect.apply(r19, r22, [r23, r15]);
            r19 = Reflect.apply(r20, r21, [r19]);
            r19 = r14[r9];
            r19.x = r15;
            r18 = r15;
          case 217:
            r6 = r9 + r4;
            r15 = r14.length;
            r16 = r18;
            if (r6 < r15) { block = 125; continue; }
          case 233:
            r15 = r14[0];
            r16 = r15.x;
            r15 = r14.length;
            r13 = r4 < r15;
            r9 = r4;
            r6 = 0;
            if (!r13) { block = 386; continue; }
          case 262:
            r15 = r14[r9];
            r19 = r15.x;
            r11 = r9;
            r10 = r6;
            r15 = r16;
            if (r19 === r12) { block = 360; continue; }
            r17 = r19;
            r3 = 0;
            if (!(r3 < r10)) { block = 367; continue; }
            r18 = r19 - r15;
            r7 = r11 - r10;
            r8 = r10 + r4;
            r0 = 0;
            r3 = 0;
            r17 = r19;
            if (!(r5 < r10)) { block = 367; continue; }
          case 316:
            r1 = r7 + r0;
            r21 = r14[r1];
            r1 = r0 + r4;
            r2 = r18 * r1;
            r2 = r2 / r8;
            r20 = r15 + r2;
            r21.x = r20;
            r3 = 0;
            r17 = r19;
            r0 = r1;
            if (r0 < r10) { block = 316; continue; }
            block = 367; continue;
          case 360:
            r3 = r10 + r4;
            r17 = r15;
          case 367:
            r9 = r11 + r4;
            r15 = r14.length;
            r6 = r3;
            r16 = r17;
            if (r9 < r15) { block = 262; continue; }
          case 386:
            return r14;
        }
      }
    }, env);
  }

  // F20870
  function make20870(env) {
    return H.capture(function fn20870(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r3 = Reflect.apply(r1, r3, [r2]);
      r1 = r2;
      if (r3) {
        r3 = r2.length;
        r0 = 1;
        r1 = r2;
        if (!(!(r3 === r0))) {
          r1 = r2[0];
        }
      }
      return r1;
    }, env);
  }

  // F20871
  function make20871(env) {
    return H.capture(function fn20871(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r3 = Reflect.apply(r1, r3, [r5]);
      r1 = r5;
      if (r3) {
        r4 = r5.map;
        r0 = void 0;
        r3 = make30992(r0);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.join;
        r3 = ", ";
        r5 = Reflect.apply(r4, r5, [r3]);
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = "]";
        r2 = "[";
        r1 = Reflect.apply(r4, r2, [r5, r3]);
      }
      return r1;
    }, env);
  }

  // F20872
  function make20872(env) {
    return H.capture(function fn20872(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r4 = arg1;
      r2[0] = r4;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r3 = {y: null};
        r3.y = r4;
        r1 = [];
        r1[0] = r3;
      } else {
        r3 = r4.slice;
        r0 = 1;
        r4 = Reflect.apply(r3, r4, [r0]);
        r3 = r4.map;
        r2 = make30993(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F30992
  function make30992(env) {
    return H.capture(function fn30992(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = r3;
      if (!(!(typeof r0 === "string"))) {
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "\"";
        r0 = Reflect.apply(r2, r1, [r3, r1]);
      }
      return r0;
    }, env);
  }

  // F30993
  function make30993(env) {
    return H.capture(function fn30993(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r2 = r3[4];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r6 = arg1;
      r5 = r6;
      if (!(typeof r5 === "number")) {
        r4 = r3[0];
        r2 = r3[1];
        r2 = r2[0];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r4 = r2.PERCENTAGE_REGEX;
        r2 = r4.test;
        r2 = Reflect.apply(r2, r4, [r6]);
        r5 = void 0;
        if (r2) {
          r2 = globalThis;
          r2 = H.globalValue("parseFloat");
          r2 = Reflect.apply(r2, r1, [r6]);
          r0 = 100;
          r5 = r2 / r0;
        }
      }
      r1 = void 0;
      if (!(r5 === r1)) {
        r0 = 0;
        if (!(r5 < r0)) {
          r0 = 1;
          if (!(r5 > r0)) {
            r4 = env;
            r2 = {x: null, y: null};
            r2.x = r5;
            r4 = r4[0];
            r4 = r4[0];
            r2.y = r4;
            return r2;
          }
        }
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r5 = r3[2];
      r3 = r5.invalidInputProgressValue;
      r5 = Reflect.apply(r3, r5, [r6]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "[Reanimated] ";
      r7 = Reflect.apply(r3, r2, [r5]);
      r3 = void 0;
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  return make845(void 0);
};

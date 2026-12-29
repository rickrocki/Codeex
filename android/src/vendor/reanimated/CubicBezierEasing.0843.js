// Metro 843 · CubicBezierEasing
module.exports = function(H) {
  // F844
  function make844(env) {
    return H.capture(function module843(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r2 = exports;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.CubicBezierEasing = r0;
      r2.ERROR_MESSAGES = r0;
      r1 = {invalidCoordinate: null};
      r4 = make7218(r0);
      r1.invalidCoordinate = r4;
      r2.ERROR_MESSAGES = r1;
      r3[0] = r1;
      r3[1] = r0;
      r1 = make7219(r3); r4 = r1.prototype;
      r6 = r4;
      r5 = "toString";
      r4 = make7220(r3);
      H.own(r6, r5, r4, false);
      r5 = "normalize";
      r4 = make7221(r3);
      H.own(r6, r5, r4, false);
      r3[1] = r1;
      r3 = "cubicBezier";
      H.own(r1, "easingName", r3);
      r2.CubicBezierEasing = r1;
      return r0;
    }, env);
  }

  // F7218 · invalidCoordinate
  function make7218(env) {
    return H.capture(function invalidCoordinate(arg1, arg2) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid ", [arg1, " coordinate for cubic bezier easing point, it should be a number between 0 and 1, received ", arg2]);
    }, env);
  }

  // F7219 · CubicBezierEasing
  function make7219(env) {
    return H.capture(function CubicBezierEasing(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = new.target;
      r2 = r2.prototype;
      r7 = arg1;
      r0 = 0;
      if (!(r7 < r0)) {
        r1 = 1;
        if (!(r7 > r1)) {
          r9 = arg3;
          if (!(r9 < r0)) {
            if (!(r9 > r1)) {
              r2 = H.objectOf(r2);
              r5 = arg2;
              r4 = arg4;
              r2.x1 = r7;
              r2.y1 = r5;
              r2.x2 = r9;
              r2.y2 = r4;
              return r2;
            }
          }
          r2 = globalThis;
          r5 = H.globalValue("Error");
          r8 = r3[0];
          r6 = r8.invalidCoordinate;
          r4 = "x2";
          r6 = Reflect.apply(r6, r8, [r4, r9]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r2 = "[Reanimated] ";
          r11 = Reflect.apply(r4, r2, [r6]);
          r4 = void 0;
          r12 = r4;
          r2 = Reflect.construct(r5, [r11]);
          r2 = H.isObject(r2) ? r2 : r4;
          throw r2;
        }
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3[0];
      r5 = r6.invalidCoordinate;
      r3 = "x1";
      r5 = Reflect.apply(r5, r6, [r3, r7]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "[Reanimated] ";
      r11 = Reflect.apply(r3, r2, [r5]);
      r3 = void 0;
      r12 = r3;
      r2 = Reflect.construct(r4, [r11]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F7220 · toString
  function make7220(env) {
    return H.capture(function toString() {
      "use strict";
      const value = env[1];
      const get_easingName = value.easingName;
      const get_x1 = this.x1;
      const get_y1 = this.y1;
      const get_x2 = this.x2;
      const get_y2 = this.y2;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_easingName, "(", get_x1, ", ", get_y1, ", ", get_x2, ", ", get_y2, ")"]);
    }, env);
  }

  // F7221 · normalize
  function make7221(env) {
    return H.capture(function normalize() {
      "use strict";
      const value = {name: null, x1: null, y1: null, x2: null, y2: null};
      const value2 = env[1];
      const get_easingName = value2.easingName;
      value.name = get_easingName;
      const get_x1 = this.x1;
      value.x1 = get_x1;
      const get_y1 = this.y1;
      value.y1 = get_y1;
      const get_x2 = this.x2;
      value.x2 = get_x2;
      const get_y2 = this.y2;
      value.y2 = get_y2;
      return value;
    }, env);
  }

  return make844(void 0);
};

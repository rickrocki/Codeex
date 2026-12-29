// Metro 845 · StepsEasing
module.exports = function(H) {
  // F846
  function make846(env) {
    return H.capture(function module845(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.ERROR_MESSAGES = r0;
      r2.StepsEasing = r0;
      r1 = {invalidStepsNumber: null};
      r4 = make7231(r0);
      r1.invalidStepsNumber = r4;
      r2.ERROR_MESSAGES = r1;
      r3[0] = r1;
      r3[1] = r0;
      r1 = make7232(r3); r4 = r1.prototype;
      r6 = r4;
      r5 = "toString";
      r4 = make7233(r3);
      H.own(r6, r5, r4, false);
      r5 = "normalize";
      r4 = make7234(r0);
      H.own(r6, r5, r4, false);
      r5 = "jumpNone";
      r4 = make7235(r0);
      H.own(r6, r5, r4, false);
      r5 = "jumpStart";
      r4 = make7236(r0);
      H.own(r6, r5, r4, false);
      r5 = "jumpEnd";
      r4 = make7237(r0);
      H.own(r6, r5, r4, false);
      r5 = "jumpBoth";
      r4 = make7238(r0);
      H.own(r6, r5, r4, false);
      r5 = "withName";
      r4 = make7239(r3);
      H.own(r6, r5, r4, false);
      r3[1] = r1;
      r3 = "steps";
      H.own(r1, "easingName", r3);
      r2.StepsEasing = r1;
      return r0;
    }, env);
  }

  // F7231 · invalidStepsNumber
  function make7231(env) {
    return H.capture(function invalidStepsNumber(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Steps easing function accepts only positive integers as numbers of steps, ", [arg1, " isn't a one"]);
    }, env);
  }

  // F7232 · StepsEasing
  function make7232(env) {
    return H.capture(function StepsEasing(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = new.target;
      r3 = r3.prototype;
      r4 = arguments[1];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r4 = "jump-end";
      }
      r7 = arg1;
      r1 = 0;
      if (!(r7 <= r1)) {
        r0 = 1;
        r0 = r7 % r0;
        if (!(!(r0 === r1))) {
          r3 = H.objectOf(r3);
          r3.stepsNumber = r7;
          r3.modifier = r4;
          return r3;
        }
      }
      r4 = env;
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r6 = r4[0];
      r4 = r6.invalidStepsNumber;
      r6 = Reflect.apply(r4, r6, [r7]);
      r3 = H.globalValue("HermesInternal");
      r4 = r3.concat;
      r3 = "[Reanimated] ";
      r8 = Reflect.apply(r4, r3, [r6]);
      r4 = void 0;
      r9 = r4;
      r3 = Reflect.construct(r5, [r8]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F7233 · toString
  function make7233(env) {
    return H.capture(function toString() {
      "use strict";
      const value = env[1];
      const get_easingName = value.easingName;
      const get_stepsNumber = this.stepsNumber;
      const get_modifier = this.modifier;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_easingName, "(", get_stepsNumber, ", ", get_modifier, ")"]);
    }, env);
  }

  // F7234 · normalize
  function make7234(env) {
    return H.capture(function normalize() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = this;
      r3 = r2.modifier;
      r1 = "jump-start";
      if (!(r1 === r3)) {
        r1 = "start";
        if (!(r1 === r3)) {
          r1 = "jump-end";
          if (!(r1 === r3)) {
            r1 = "end";
            if (!(r1 === r3)) {
              r1 = "jump-both";
              if (!(r1 === r3)) {
                r1 = "jump-none";
                if (!(!(r1 === r3))) {
                }
                r1 = r2.stepsNumber;
                r0 = 1;
                if (!(r1 === r0)) {
                  r1 = r2.jumpNone;
                  r1 = Reflect.apply(r1, r2, []);
                  return r1;
                }
                r1 = "linear";
                return r1;
              }
              r1 = r2.jumpBoth;
              r1 = Reflect.apply(r1, r2, []);
              return r1;
            }
          }
          r1 = r2.jumpEnd;
          r1 = Reflect.apply(r1, r2, []);
          return r1;
        }
      }
      r1 = r2.jumpStart;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F7235 · jumpNone
  function make7235(env) {
    return H.capture(function jumpNone() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = this;
            r6 = [];
            r5 = r7.stepsNumber;
            r2 = 1;
            r3 = r5 - r2;
            r5 = r7.stepsNumber;
            r0 = 0;
            r4 = r0 < r5;
            if (!r4) { block = 87; continue; }
          case 35:
            r8 = r6.push;
            r5 = {x: null, y: null};
            r9 = r7.stepsNumber;
            r1 = r0 / r9;
            r5.x = r1;
            r1 = r0 / r3;
            r5.y = r1;
            r5 = Reflect.apply(r8, r6, [r5]);
            r0 = r0 + r2;
            r5 = r7.stepsNumber;
            if (r0 < r5) { block = 35; continue; }
          case 87:
            r5 = r7.withName;
            r5 = Reflect.apply(r5, r7, [r6]);
            return r5;
        }
      }
    }, env);
  }

  // F7236 · jumpStart
  function make7236(env) {
    return H.capture(function jumpStart() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = this;
            r6 = [];
            r5 = r7.stepsNumber;
            r0 = 0;
            r4 = r0 < r5;
            r2 = 1;
            if (!r4) { block = 86; continue; }
          case 25:
            r8 = r6.push;
            r5 = {x: null, y: null};
            r9 = r7.stepsNumber;
            r1 = r0 / r9;
            r5.x = r1;
            r1 = r0 + r2;
            r9 = r7.stepsNumber;
            r3 = r1 / r9;
            r5.y = r3;
            r5 = Reflect.apply(r8, r6, [r5]);
            r5 = r7.stepsNumber;
            r0 = r1;
            if (r0 < r5) { block = 25; continue; }
          case 86:
            r5 = r7.withName;
            r5 = Reflect.apply(r5, r7, [r6]);
            return r5;
        }
      }
    }, env);
  }

  // F7237 · jumpEnd
  function make7237(env) {
    return H.capture(function jumpEnd() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r5 = [];
            r4 = r6.stepsNumber;
            r0 = 0;
            r3 = r0 < r4;
            r2 = 1;
            if (!r3) { block = 83; continue; }
          case 25:
            r7 = r5.push;
            r4 = {x: null, y: null};
            r8 = r6.stepsNumber;
            r1 = r0 / r8;
            r4.x = r1;
            r8 = r6.stepsNumber;
            r1 = r0 / r8;
            r4.y = r1;
            r4 = Reflect.apply(r7, r5, [r4]);
            r0 = r0 + r2;
            r4 = r6.stepsNumber;
            if (r0 < r4) { block = 25; continue; }
          case 83:
            r7 = r5.push;
            r4 = {x: 1, y: 1};
            r4 = Reflect.apply(r7, r5, [r4]);
            r4 = r6.withName;
            r4 = Reflect.apply(r4, r6, [r5]);
            return r4;
        }
      }
    }, env);
  }

  // F7238 · jumpBoth
  function make7238(env) {
    return H.capture(function jumpBoth() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = this;
            r6 = [];
            r5 = r7.stepsNumber;
            r2 = 1;
            r8 = r5 + r2;
            r5 = r7.stepsNumber;
            r0 = 0;
            r4 = r0 < r5;
            if (!r4) { block = 90; continue; }
          case 35:
            r9 = r6.push;
            r5 = {x: null, y: null};
            r10 = r7.stepsNumber;
            r1 = r0 / r10;
            r5.x = r1;
            r1 = r0 + r2;
            r3 = r1 / r8;
            r5.y = r3;
            r5 = Reflect.apply(r9, r6, [r5]);
            r5 = r7.stepsNumber;
            r0 = r1;
            if (r0 < r5) { block = 35; continue; }
          case 90:
            r8 = r6.push;
            r5 = {x: 1, y: 1};
            r5 = Reflect.apply(r8, r6, [r5]);
            r5 = r7.withName;
            r5 = Reflect.apply(r5, r7, [r6]);
            return r5;
        }
      }
    }, env);
  }

  // F7239 · withName
  function make7239(env) {
    return H.capture(function withName(arg1) {
      "use strict";
      const value = {name: null, points: null};
      const value2 = env[1];
      const get_easingName = value2.easingName;
      value.name = get_easingName;
      value.points = arg1;
      return value;
    }, env);
  }

  return make846(void 0);
};

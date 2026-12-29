// Metro 828 · getAnimationSettingsUpdates
module.exports = function(H) {
  // F829
  function make829(env) {
    return H.capture(function module828(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERROR_MESSAGES = void 0;
      exports.getAnimationSettingsUpdates = make7150(scope);
      exports.normalizeDirection = make7145(scope);
      exports.normalizeFillMode = make7147(scope);
      exports.normalizeIterationCount = make7146(scope);
      exports.normalizePlayState = make7148(scope);
      exports.normalizeSingleCSSAnimationSettings = make7149(scope);
      const value2 = {invalidAnimationDirection: null, invalidIterationCount: null, negativeIterationCount: null, invalidFillMode: null, invalidPlayState: null};
      value2.invalidAnimationDirection = make7151(void 0);
      value2.invalidIterationCount = make7152(void 0);
      value2.negativeIterationCount = make7153(void 0);
      value2.invalidFillMode = make7154(void 0);
      value2.invalidPlayState = make7155(void 0);
      exports.ERROR_MESSAGES = value2;
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F7145 · normalizeDirection
  function make7145(env) {
    return H.capture(function normalizeDirection() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arguments[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = "normal";
      }
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.VALID_ANIMATION_DIRECTIONS;
      r2 = r4.has;
      r2 = Reflect.apply(r2, r4, [r1]);
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r5 = r3[2];
        r3 = r5.invalidAnimationDirection;
        r5 = Reflect.apply(r3, r5, [r1]);
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "[Reanimated] ";
        r6 = Reflect.apply(r3, r2, [r5]);
        r3 = void 0;
        r7 = r3;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F7146 · normalizeIterationCount
  function make7146(env) {
    return H.capture(function normalizeIterationCount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[0];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = 1;
      }
      r2 = "infinite";
      if (!(r6 === r2)) {
        r0 = Infinity;
        if (!(r6 === r0)) {
          r3 = env;
          r4 = r3[0];
          r2 = r3[1];
          r2 = r2[1];
          r2 = Reflect.apply(r4, r1, [r2]);
          r2 = r2.isNumber;
          r2 = Reflect.apply(r2, r1, [r6]);
          if (!(r2)) {
            r2 = globalThis;
            r5 = H.globalValue("Error");
            r7 = r3[2];
            r4 = r7.invalidIterationCount;
            r7 = Reflect.apply(r4, r7, [r6]);
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r2 = "[Reanimated] ";
            r8 = Reflect.apply(r4, r2, [r7]);
            r4 = void 0;
            r9 = r4;
            r2 = Reflect.construct(r5, [r8]);
            r2 = H.isObject(r2) ? r2 : r4;
            throw r2;
          }
          r0 = 0;
          if (!(r6 < r0)) {
            return r6;
          }
          r2 = globalThis;
          r4 = H.globalValue("Error");
          r5 = r3[2];
          r3 = r5.negativeIterationCount;
          r5 = Reflect.apply(r3, r5, [r6]);
          r2 = H.globalValue("HermesInternal");
          r3 = r2.concat;
          r2 = "[Reanimated] ";
          r8 = Reflect.apply(r3, r2, [r5]);
          r3 = void 0;
          r9 = r3;
          r2 = Reflect.construct(r4, [r8]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
      }
      r0 = -1;
      return r0;
    }, env);
  }

  // F7147 · normalizeFillMode
  function make7147(env) {
    return H.capture(function normalizeFillMode() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arguments[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = "none";
      }
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.VALID_FILL_MODES;
      r2 = r4.has;
      r2 = Reflect.apply(r2, r4, [r1]);
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r5 = r3[2];
        r3 = r5.invalidFillMode;
        r5 = Reflect.apply(r3, r5, [r1]);
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "[Reanimated] ";
        r6 = Reflect.apply(r3, r2, [r5]);
        r3 = void 0;
        r7 = r3;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F7148 · normalizePlayState
  function make7148(env) {
    return H.capture(function normalizePlayState() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arguments[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = "running";
      }
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.VALID_PLAY_STATES;
      r2 = r4.has;
      r2 = Reflect.apply(r2, r4, [r1]);
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r5 = r3[2];
        r3 = r5.invalidPlayState;
        r5 = Reflect.apply(r3, r5, [r1]);
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "[Reanimated] ";
        r6 = Reflect.apply(r3, r2, [r5]);
        r3 = void 0;
        r7 = r3;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F7149 · normalizeSingleCSSAnimationSettings
  function make7149(env) {
    return H.capture(function normalizeSingleCSSAnimationSettings(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r6 = env;
      r3 = arg1;
      r13 = r3.animationDuration;
      r12 = r3.animationTimingFunction;
      r11 = r3.animationDelay;
      r15 = r3.animationIterationCount;
      r9 = r3.animationDirection;
      r8 = r3.animationFillMode;
      r4 = r3.animationPlayState;
      r3 = {duration: null, timingFunction: null, delay: null, iterationCount: null, direction: null, fillMode: null, playState: null};
      r7 = r6[0];
      r5 = r6[1];
      r10 = r5[2];
      r2 = void 0;
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.normalizeDuration;
      r10 = Reflect.apply(r10, r2, [r13]);
      r3.duration = r10;
      r10 = r5[2];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.normalizeTimingFunction;
      r10 = Reflect.apply(r10, r2, [r12]);
      r3.timingFunction = r10;
      r10 = r5[2];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.normalizeDelay;
      r10 = Reflect.apply(r10, r2, [r11]);
      r3.delay = r10;
      if (!(!(r15 === r2))) {
        r15 = 1;
      }
      r0 = -1;
      r11 = "infinite";
      r10 = r0;
      if (!(r15 === r11)) {
        r1 = Infinity;
        r10 = r0;
        if (!(r15 === r1)) {
          r11 = r5[1];
          r11 = Reflect.apply(r7, r2, [r11]);
          r11 = r11.isNumber;
          r11 = Reflect.apply(r11, r2, [r15]);
          if (!(r11)) {
            r11 = globalThis;
            r13 = H.globalValue("Error");
            r14 = r6[2];
            r12 = r14.invalidIterationCount;
            r14 = Reflect.apply(r12, r14, [r15]);
            r11 = H.globalValue("HermesInternal");
            r12 = r11.concat;
            r11 = "[Reanimated] ";
            r16 = Reflect.apply(r12, r11, [r14]);
            r12 = void 0;
            r17 = r12;
            r11 = Reflect.construct(r13, [r16]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          }
          r1 = 0;
          r10 = r15;
          if (!(!(r10 < r1))) {
            r11 = globalThis;
            r13 = H.globalValue("Error");
            r14 = r6[2];
            r12 = r14.negativeIterationCount;
            r14 = Reflect.apply(r12, r14, [r15]);
            r11 = H.globalValue("HermesInternal");
            r12 = r11.concat;
            r11 = "[Reanimated] ";
            r16 = Reflect.apply(r12, r11, [r14]);
            r12 = void 0;
            r17 = r12;
            r11 = Reflect.construct(r13, [r16]);
            r11 = H.isObject(r11) ? r11 : r12;
            throw r11;
          }
        }
      }
      r3.iterationCount = r10;
      if (!(!(r9 === r2))) {
        r9 = "normal";
      }
      r10 = r5[0];
      r10 = Reflect.apply(r7, r2, [r10]);
      r11 = r10.VALID_ANIMATION_DIRECTIONS;
      r10 = r11.has;
      r10 = Reflect.apply(r10, r11, [r9]);
      if (!(r10)) {
        r10 = globalThis;
        r12 = H.globalValue("Error");
        r13 = r6[2];
        r11 = r13.invalidAnimationDirection;
        r13 = Reflect.apply(r11, r13, [r9]);
        r10 = H.globalValue("HermesInternal");
        r11 = r10.concat;
        r10 = "[Reanimated] ";
        r16 = Reflect.apply(r11, r10, [r13]);
        r11 = void 0;
        r17 = r11;
        r10 = Reflect.construct(r12, [r16]);
        r10 = H.isObject(r10) ? r10 : r11;
        throw r10;
      }
      r3.direction = r9;
      if (!(!(r8 === r2))) {
        r8 = "none";
      }
      r9 = r5[0];
      r9 = Reflect.apply(r7, r2, [r9]);
      r10 = r9.VALID_FILL_MODES;
      r9 = r10.has;
      r9 = Reflect.apply(r9, r10, [r8]);
      if (!(r9)) {
        r9 = globalThis;
        r11 = H.globalValue("Error");
        r12 = r6[2];
        r10 = r12.invalidFillMode;
        r12 = Reflect.apply(r10, r12, [r8]);
        r9 = H.globalValue("HermesInternal");
        r10 = r9.concat;
        r9 = "[Reanimated] ";
        r16 = Reflect.apply(r10, r9, [r12]);
        r10 = void 0;
        r17 = r10;
        r9 = Reflect.construct(r11, [r16]);
        r9 = H.isObject(r9) ? r9 : r10;
        throw r9;
      }
      r3.fillMode = r8;
      if (!(!(r4 === r2))) {
        r4 = "running";
      }
      r5 = r5[0];
      r5 = Reflect.apply(r7, r2, [r5]);
      r7 = r5.VALID_PLAY_STATES;
      r5 = r7.has;
      r5 = Reflect.apply(r5, r7, [r4]);
      if (!(r5)) {
        r5 = globalThis;
        r7 = H.globalValue("Error");
        r8 = r6[2];
        r6 = r8.invalidPlayState;
        r8 = Reflect.apply(r6, r8, [r4]);
        r5 = H.globalValue("HermesInternal");
        r6 = r5.concat;
        r5 = "[Reanimated] ";
        r16 = Reflect.apply(r6, r5, [r8]);
        r6 = void 0;
        r17 = r6;
        r5 = Reflect.construct(r7, [r16]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r3.playState = r4;
      return r3;
    }, env);
  }

  // F7150 · getAnimationSettingsUpdates
  function make7150(env) {
    return H.capture(function getAnimationSettingsUpdates(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = arg2;
            r1 = {};
            r5 = r3.duration;
            r4 = r2.duration;
            if (r5 === r4) { block = 33; continue; }
            r4 = r2.duration;
            r1.duration = r4;
          case 33:
            r5 = r3.timingFunction;
            r4 = r2.timingFunction;
            if (r5 === r4) { block = 124; continue; }
            r4 = r3.timingFunction;
            if (!(typeof r4 === "object")) { block = 112; continue; }
            r4 = env;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[3];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r6 = r4.deepEqual;
            r5 = r3.timingFunction;
            r4 = r2.timingFunction;
            r4 = Reflect.apply(r6, r0, [r5, r4]);
            if (r4) { block = 124; continue; }
          case 112:
            r4 = r2.timingFunction;
            r1.timingFunction = r4;
          case 124:
            r5 = r3.delay;
            r4 = r2.delay;
            if (r5 === r4) { block = 152; continue; }
            r4 = r2.delay;
            r1.delay = r4;
          case 152:
            r5 = r3.iterationCount;
            r4 = r2.iterationCount;
            if (r5 === r4) { block = 180; continue; }
            r4 = r2.iterationCount;
            r1.iterationCount = r4;
          case 180:
            r5 = r3.direction;
            r4 = r2.direction;
            if (r5 === r4) { block = 208; continue; }
            r4 = r2.direction;
            r1.direction = r4;
          case 208:
            r5 = r3.fillMode;
            r4 = r2.fillMode;
            if (r5 === r4) { block = 236; continue; }
            r4 = r2.fillMode;
            r1.fillMode = r4;
          case 236:
            r4 = r3.playState;
            r3 = r2.playState;
            if (r4 === r3) { block = 264; continue; }
            r2 = r2.playState;
            r1.playState = r2;
          case 264:
            return r1;
        }
      }
    }, env);
  }

  // F7151 · invalidAnimationDirection
  function make7151(env) {
    return H.capture(function invalidAnimationDirection(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid animation direction \"", [arg1, "\"."]);
    }, env);
  }

  // F7152 · invalidIterationCount
  function make7152(env) {
    return H.capture(function invalidIterationCount(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid iteration count \"", [arg1, "\". Expected a number or \"infinite\"."]);
    }, env);
  }

  // F7153 · negativeIterationCount
  function make7153(env) {
    return H.capture(function negativeIterationCount(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Iteration count cannot be negative, received \"", [arg1, "\"."]);
    }, env);
  }

  // F7154 · invalidFillMode
  function make7154(env) {
    return H.capture(function invalidFillMode(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid fill mode \"", [arg1, "\"."]);
    }, env);
  }

  // F7155 · invalidPlayState
  function make7155(env) {
    return H.capture(function invalidPlayState(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid play state \"", [arg1, "\"."]);
    }, env);
  }

  return make829(void 0);
};

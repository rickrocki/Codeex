// Metro 835 · normalizeTimeUnit
module.exports = function(H) {
  // F836
  function make836(env) {
    return H.capture(function module835(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.normalizeTimeUnit = make7187(scope);
      exports.offsetOf = void 0;
      exports.parseSingleTransitionShorthand = make7186(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make7188(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "splitByComma", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make7189(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "splitByWhitespace", value3]);
      exports.offsetOf = make7190(scope);
      return void 0;
    }, env);
  }

  // F7186 · parseSingleTransitionShorthand
  function make7186(env) {
    return H.capture(function parseSingleTransitionShorthand(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r7 = arg1;
              r6 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = {};
              r2 = r10[0];
              r12 = r2;
              r1 = r10[1];
              r11 = r1;
              r1 = r1[0];
              r1 = Reflect.apply(r2, r6, [r1]);
              r1 = r1.splitByWhitespace;
              r1 = Reflect.apply(r1, r6, [r7]);
              r5 = r1;
              r2 = H.begin(r5);
              r4 = "all";
              r3 = "allow-discrete";
              r1 = "normal";
            case 68:
              handler = -1;
              r13 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r6) { block = 371; continue; }
              handler = 364;
              r9 = r13;
              if (r13 === r4) { block = 353; continue; }
              r13 = r9;
              if (r13 === r1) { block = 339; continue; }
              r13 = r9;
              if (r13 === r3) { block = 339; continue; }
              r14 = r10[0];
              r12 = r14;
              r13 = r10[1];
              r11 = r13;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r6, [r13]);
              r14 = r13.isTimeUnit;
              r13 = r9;
              r13 = Reflect.apply(r14, r6, [r13]);
              if (!r13) { block = 184; continue; }
              r8 = r9;
              r13 = r0.transitionDuration;
              if (r13 === r6) { block = 325; continue; }
              r13 = r0.transitionDelay;
              if (r13 === r6) { block = 311; continue; }
            case 184:
              handler = 364;
              r13 = r0.transitionTimingFunction;
              if (!(r13 === r6)) { block = 226; continue; }
              r14 = r12;
              r13 = r11;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r6, [r13]);
              r14 = r13.smellsLikeTimingFunction;
              r13 = r9;
              r13 = Reflect.apply(r14, r6, [r13]);
              if (r13) { block = 297; continue; }
            case 226:
              handler = 364;
              r13 = r0.transitionProperty;
              if (r13 === r6) { block = 283; continue; }
              r13 = globalThis;
              r15 = H.globalValue("Error");
              r13 = H.globalValue("HermesInternal");
              r14 = r13.concat;
              r13 = "[Reanimated] Invalid transition shorthand: ";
              r16 = Reflect.apply(r14, r13, [r7]);
              r14 = void 0;
              r17 = r14;
              r13 = Reflect.construct(r15, [r16]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 283:
              handler = 364;
              r13 = r9;
              r0.transitionProperty = r13;
              block = 68; continue;
            case 297:
              handler = 364;
              r13 = r9;
              r0.transitionTimingFunction = r13;
              block = 68; continue;
            case 311:
              handler = 364;
              r13 = r8;
              r0.transitionDelay = r13;
              block = 68; continue;
            case 325:
              handler = 364;
              r13 = r8;
              r0.transitionDuration = r13;
              block = 68; continue;
            case 339:
              handler = 364;
              r13 = r9;
              r0.transitionBehavior = r13;
              block = 68; continue;
            case 353:
              handler = 364;
              r0.transitionProperty = r4;
              block = 68; continue;
            case 364:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 371:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F7187 · normalizeTimeUnit
  function make7187(env) {
    return H.capture(function normalizeTimeUnit(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      if (!(typeof r4 === "number")) {
        r3 = env;
        r5 = r3[0];
        r3 = r3[1];
        r6 = r3[1];
        r1 = void 0;
        r6 = Reflect.apply(r5, r1, [r6]);
        r7 = r6.MILLISECONDS_REGEX;
        r6 = r7.test;
        r6 = Reflect.apply(r6, r7, [r4]);
        if (!(r6)) {
          r3 = r3[1];
          r3 = Reflect.apply(r5, r1, [r3]);
          r5 = r3.SECONDS_REGEX;
          r3 = r5.test;
          r3 = Reflect.apply(r3, r5, [r4]);
          if (!(r3)) {
            r2 = null;
            return r2;
          }
          r3 = globalThis;
          r3 = H.globalValue("parseFloat");
          r3 = Reflect.apply(r3, r1, [r4]);
          r0 = 1000;
          r0 = r3 * r0;
          return r0;
        }
        r3 = globalThis;
        r3 = H.globalValue("parseFloat");
        r3 = Reflect.apply(r3, r1, [r4]);
        return r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r3 = r5.isFinite;
      r5 = Reflect.apply(r3, r5, [r4]);
      r3 = null;
      if (r5) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F7188 · get
  function make7188(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.splitByComma;
    }, env);
  }

  // F7189 · get
  function make7189(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.splitByWhitespace;
    }, env);
  }

  // F7190 · offsetOf
  function make7190(env) {
    return H.capture(function offsetOf(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r3 = "from";
      if (!(r6 === r3)) {
        r3 = "to";
        if (!(r6 === r3)) {
          r3 = globalThis;
          r4 = H.globalValue("isNaN");
          r0 = +r6;
          r2 = void 0;
          r4 = Reflect.apply(r4, r2, [r0]);
          if (!(r4)) {
            r0 = +r6;
            return r0;
          }
          r4 = env;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[1];
          r4 = Reflect.apply(r5, r2, [r4]);
          r8 = r4.PERCENTAGE_REGEX;
          r7 = r8.test;
          r4 = H.globalValue("HermesInternal");
          r4 = r4.concat;
          r5 = "";
          r4 = Reflect.apply(r4, r5, [r6]);
          r4 = Reflect.apply(r7, r8, [r4]);
          r1 = null;
          if (r4) {
            r4 = H.globalValue("parseFloat");
            r3 = H.globalValue("HermesInternal");
            r3 = r3.concat;
            r3 = Reflect.apply(r3, r5, [r6]);
            r3 = Reflect.apply(r4, r2, [r3]);
            r0 = 100;
            r1 = r3 / r0;
          }
          return r1;
        }
        r0 = 1;
        return r0;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  return make836(void 0);
};

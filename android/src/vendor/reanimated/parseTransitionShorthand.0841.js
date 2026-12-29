// Metro 841 · parseTransitionShorthand
module.exports = function(H) {
  // F842
  function make842(env) {
    return H.capture(function module841(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make7209(scope);
      scope[4] = make7210(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createEmptyTransitionConfig = void 0;
      exports.parseTransitionShorthand = make7208(scope);
      const fn_createEmptyTransitionConfig = make7211(void 0);
      scope[2] = fn_createEmptyTransitionConfig;
      exports.createEmptyTransitionConfig = fn_createEmptyTransitionConfig;
      return void 0;
    }, env);
  }

  // F7208 · parseTransitionShorthand
  function make7208(env) {
    return H.capture(function parseTransitionShorthand(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.splitByComma;
      r2 = arg1;
      r4 = Reflect.apply(r3, r0, [r2]);
      r3 = r4.reduce;
      r2 = r1[2];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = make20867(r1);
      r1 = {transitionProperty: null, transitionDuration: null, transitionTimingFunction: null, transitionDelay: null, transitionBehavior: null};
      r5 = [];
      r1.transitionProperty = r5;
      r5 = [];
      r1.transitionDuration = r5;
      r5 = [];
      r1.transitionTimingFunction = r5;
      r5 = [];
      r1.transitionDelay = r5;
      r5 = [];
      r1.transitionBehavior = r5;
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      return r1;
    }, env);
  }

  // F7209 · asControlPoint
  function make7209(env) {
    return H.capture(function asControlPoint(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r5 = H.begin(r7);
              r0 = r7;
              step = H.next(r5); if (step) { r0 = step.value; } else { r5 = r0 = void 0; };
              r1 = r5;
              r4 = void 0;
              r6 = r1 === r4;
              r3 = void 0;
              if (r6) { block = 30; continue; }
              r3 = r0;
            case 30:
              handler = -1;
              r2 = [];
              r1 = 1;
              r0 = 0;
              if (r6) { block = 82; continue; }
            case 42:
              handler = -1;
              r6 = r7;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r6 = r5;
              r6 = r6 === r4;
              r8 = r0;
              if (r6) { block = 82; continue; }
              handler = 72;
              r2[r8] = r9;
              handler = -1;
              r0 = r8 + r1;
              block = 42; continue;
            case 72:
              handler = -1;
              r0 = caught;
              if (r6) { block = 80; continue; }
              H.close(r5, true);
            case 80:
              handler = -1;
              throw r0;
            case 82:
              handler = -1;
              if (!r3) { block = 186; continue; }
              r0 = globalThis;
              r6 = H.globalValue("isNaN");
              r5 = H.globalValue("Number");
              r5 = Reflect.apply(r5, r4, [r3]);
              r5 = Reflect.apply(r6, r4, [r5]);
              if (r5) { block = 186; continue; }
              r5 = env;
              r6 = r2.every;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[1];
              r5 = Reflect.apply(r7, r4, [r5]);
              r5 = r5.isPercentage;
              r5 = Reflect.apply(r6, r2, [r5]);
              if (!r5) { block = 186; continue; }
              r0 = H.globalValue("Number");
              r3 = Reflect.apply(r0, r4, [r3]);
              r0 = [];
              r0[0] = r3;
              r12 = r0;
              r11 = r2;
              r10 = r1;
              r1 = H.append(r12, r11, r10);
              return r0;
            case 186:
              handler = -1;
              r0 = null;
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

  // F7210 · parseTimingFunction
  function make7210(env) {
    return H.capture(function parseTimingFunction(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r5 = H.scope(env);
            r0 = arg1;
            r5[0] = r0;
            r3 = r1[0];
            r1 = r1[1];
            r2 = r1[0];
            r4 = void 0;
            r2 = Reflect.apply(r3, r4, [r2]);
            r2 = r2.isPredefinedTimingFunction;
            r2 = Reflect.apply(r2, r4, [r0]);
            if (r2) { block = 598; continue; }
            r6 = new RegExp("^(.+)\\((.+)\\)$", "");
            r2 = r6.test;
            r2 = Reflect.apply(r2, r6, [r0]);
            if (r2) { block = 123; continue; }
            r2 = globalThis;
            r8 = H.globalValue("Error");
            r2 = H.globalValue("HermesInternal");
            r7 = r2.concat;
            r2 = "[Reanimated] Unsupported timing function: ";
            r13 = Reflect.apply(r7, r2, [r0]);
            r7 = void 0;
            r14 = r7;
            r2 = Reflect.construct(r8, [r13]);
            r2 = H.isObject(r2) ? r2 : r7;
            throw r2;
          case 123:
            r2 = r0.match;
            r6 = Reflect.apply(r2, r0, [r6]);
            r9 = r6;
            r2 = H.begin(r9);
            r6 = r9;
            step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
            r6 = r2;
            r6 = r6 === r4;
            r8 = void 0;
            if (r6) { block = 187; continue; }
            r7 = r9;
            step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
            r7 = r2;
            r7 = r7 === r4;
            r8 = void 0;
            r6 = r7;
            if (r7) { block = 187; continue; }
            r8 = r10;
            r6 = r7;
          case 187:
            r7 = void 0;
            if (r6) { block = 217; continue; }
            step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
            r9 = r2;
            r9 = r9 === r4;
            r7 = void 0;
            r6 = r9;
            if (r9) { block = 217; continue; }
            r7 = r10;
            r6 = r9;
          case 217:
            if (r6) { block = 226; continue; }
            r6 = r2;
            H.close(r6, false);
          case 226:
            r6 = r1[0];
            r6 = Reflect.apply(r3, r4, [r6]);
            r6 = r6.splitByComma;
            r7 = Reflect.apply(r6, r4, [r7]);
            r6 = "cubic-bezier";
            if (r6 === r8) { block = 435; continue; }
            r6 = "linear";
            if (r6 === r8) { block = 378; continue; }
            r6 = "steps";
            if (!(r6 === r8)) { block = 499; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r7[0];
            r9 = Reflect.apply(r9, r4, [r8]);
            r8 = r7[1];
            r6 = H.globalValue("isNaN");
            r6 = Reflect.apply(r6, r4, [r9]);
            if (r6) { block = 499; continue; }
            r6 = 0;
            if (!(r9 > r6)) { block = 499; continue; }
            if (r8 === r4) { block = 355; continue; }
            r6 = r1[0];
            r6 = Reflect.apply(r3, r4, [r6]);
            r6 = r6.isStepsModifier;
            r6 = Reflect.apply(r6, r4, [r8]);
            if (!r6) { block = 499; continue; }
          case 355:
            r6 = r1[2];
            r6 = Reflect.apply(r3, r4, [r6]);
            r6 = r6.steps;
            r6 = Reflect.apply(r6, r4, [r9, r8]);
            return r6;
          case 378:
            r6 = r7.map;
            r5 = make20869(r5);
            r12 = Reflect.apply(r6, r7, [r5]);
            r5 = r1[2];
            r5 = Reflect.apply(r3, r4, [r5]);
            r6 = r5.linear;
            r5 = [];
            r11 = 0;
            r13 = r5;
            r8 = H.append(r13, r12, r11);
            r13 = r6;
            r12 = r5;
            r11 = void 0;
            r5 = Reflect.apply(r13, r11, r12);
            return r5;
          case 435:
            r6 = r7.map;
            r5 = globalThis;
            r5 = H.globalValue("Number");
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r1[0];
            r5 = Reflect.apply(r3, r4, [r5]);
            r7 = r5.isArrayOfLength;
            r5 = 4;
            r5 = Reflect.apply(r7, r4, [r6, r5]);
            if (!r5) { block = 499; continue; }
            r7 = r6.every;
            r5 = make20868(r4);
            r5 = Reflect.apply(r7, r6, [r5]);
            if (r5) { block = 546; continue; }
          case 499:
            r5 = globalThis;
            r8 = H.globalValue("Error");
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "[Reanimated] Invalid timing function: ";
            r13 = Reflect.apply(r7, r5, [r0]);
            r7 = void 0;
            r14 = r7;
            r5 = Reflect.construct(r8, [r13]);
            r5 = H.isObject(r5) ? r5 : r7;
            throw r5;
          case 546:
            r1 = r1[2];
            r1 = Reflect.apply(r3, r4, [r1]);
            r3 = r1.cubicBezier;
            r1 = [];
            r11 = 0;
            r13 = r1;
            r12 = r6;
            r5 = H.append(r13, r12, r11);
            r13 = r3;
            r12 = r1;
            r11 = void 0;
            r1 = Reflect.apply(r13, r11, r12);
            return r1;
            r1 = caught;
            H.close(r2, true);
            throw r1;
          case 598:
            return r0;
        }
      }
    }, env);
  }

  // F7211 · createEmptyTransitionConfig
  function make7211(env) {
    return H.capture(function createEmptyTransitionConfig() {
      "use strict";
      const value = {transitionProperty: null, transitionDuration: null, transitionTimingFunction: null, transitionDelay: null, transitionBehavior: null};
      const value2 = [];
      value.transitionProperty = value2;
      const value3 = [];
      value.transitionDuration = value3;
      const value4 = [];
      value.transitionTimingFunction = value4;
      const value5 = [];
      value.transitionDelay = value5;
      const value6 = [];
      value.transitionBehavior = value6;
      return value;
    }, env);
  }

  // F20867
  function make20867(env) {
    return H.capture(function fn20867(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = env;
      r3 = arg1;
      r9 = r8[0];
      r5 = r8[1];
      r4 = r5[0];
      r1 = void 0;
      r4 = Reflect.apply(r9, r1, [r4]);
      r6 = r4.parseSingleTransitionShorthand;
      r4 = arg2;
      r4 = Reflect.apply(r6, r1, [r4]);
      r7 = r3.transitionProperty;
      r6 = r7.push;
      r5 = r5[1];
      r5 = Reflect.apply(r9, r1, [r5]);
      r9 = r5.camelizeKebabCase;
      r5 = r4.transitionProperty;
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = "all";
      }
      r5 = Reflect.apply(r9, r1, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r7 = r3.transitionDuration;
      r6 = r7.push;
      r5 = r4.transitionDuration;
      r5 = Reflect.apply(r6, r7, [r5]);
      r7 = r3.transitionTimingFunction;
      r6 = r7.push;
      r9 = r4.transitionTimingFunction;
      r5 = void 0;
      if (r9) {
        r9 = r8[4];
        r8 = r4.transitionTimingFunction;
        r0 = 0;
        r5 = Reflect.apply(r9, r0, [r8]);
      }
      r5 = Reflect.apply(r6, r7, [r5]);
      r7 = r3.transitionDelay;
      r6 = r7.push;
      r5 = r4.transitionDelay;
      r5 = Reflect.apply(r6, r7, [r5]);
      r6 = r3.transitionBehavior;
      r5 = r6.push;
      r4 = r4.transitionBehavior;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r3;
    }, env);
  }

  // F20868
  function make20868(env) {
    return H.capture(function fn20868(arg1) {
      "use strict";
      const global_isNaN = H.globalValue("isNaN");
      const value = global_isNaN(arg1);
      return !value;
    }, env);
  }

  // F20869
  function make20869(env) {
    return H.capture(function fn20869(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = arg1;
      r2 = env.p;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[0];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.splitByWhitespace;
      r3 = Reflect.apply(r3, r1, [r9]);
      r2 = r2[3];
      r0 = 0;
      r2 = Reflect.apply(r2, r0, [r3]);
      if (!(r2)) {
        r4 = env;
        r3 = globalThis;
        r5 = H.globalValue("Error");
        r11 = r4[0];
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r10 = " timing function";
        r12 = " in ";
        r14 = "[Reanimated] Invalid control point: ";
        r13 = r9;
        r13 = Reflect.apply(r7, r14, [r13, r12, r11, r10]);
        r4 = void 0;
        r14 = r4;
        r3 = Reflect.construct(r5, [r13]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      return r2;
    }, env);
  }

  return make842(void 0);
};

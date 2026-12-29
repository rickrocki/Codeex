// Metro 840 · normalizeCSSTransitionProperties
module.exports = function(H) {
  // F841
  function make841(env) {
    return H.capture(function module840(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make7204(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERROR_MESSAGES = void 0;
      exports.normalizeCSSTransitionProperties = make7205(scope);
      const value2 = {invalidTransitionProperty: null};
      value2.invalidTransitionProperty = make7206(void 0);
      exports.ERROR_MESSAGES = value2;
      scope[2] = value2;
      scope[4] = make7207(scope);
      return void 0;
    }, env);
  }

  // F7204 · getExpandedConfigProperties
  function make7204(env) {
    return H.capture(function getExpandedConfigProperties(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r7 = arg1;
              r3 = void 0;
              r5 = void 0;
              r4 = void 0;
              r0 = r7.transition;
              r2 = r6[0];
              r1 = r6[1];
              r1 = r1[0];
              r1 = Reflect.apply(r2, r3, [r1]);
              if (r0) { block = 50; continue; }
              r0 = r1.createEmptyTransitionConfig;
              r0 = Reflect.apply(r0, r3, []);
              block = 67; continue;
            case 50:
              handler = -1;
              r2 = r1.parseTransitionShorthand;
              r1 = r7.transition;
              r0 = Reflect.apply(r2, r3, [r1]);
            case 67:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r7 = Reflect.apply(r1, r2, [r7]);
              r1 = r7;
              r2 = H.begin(r1);
            case 91:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 222; continue; }
              handler = 215;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r3;
              r9 = void 0;
              if (r8) { block = 133; continue; }
              r9 = r11;
            case 133:
              handler = 215;
              r5 = r9;
              r9 = void 0;
              if (r8) { block = 166; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r3;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 166; continue; }
              r9 = r11;
              r8 = r10;
            case 166:
              handler = 215;
              r4 = r9;
              if (r8) { block = 175; continue; }
              H.close(r7, false);
            case 175:
              handler = 215;
              r8 = r5;
              r9 = r6[0];
              r7 = r6[1];
              r7 = r7[1];
              r7 = Reflect.apply(r9, r3, [r7]);
              r9 = r7.convertPropertyToArray;
              r7 = r4;
              r7 = Reflect.apply(r9, r3, [r7]);
              r0[r8] = r7;
              block = 91; continue;
            case 215:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 222:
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

  // F7205 · normalizeCSSTransitionProperties
  function make7205(env) {
    return H.capture(function normalizeCSSTransitionProperties(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r12 = r11[3];
            r4 = 0;
            r10 = arg1;
            r10 = Reflect.apply(r12, r4, [r10]);
            r12 = r11[4];
            if (typeof r12 === "function") { block = 39; continue; }
            r30 = "Trying to call a non-function";
            r12 = H.invalid(r30);
          case 39:
            r13 = H.scope(null);
            r14 = r10.transitionProperty;
            r30 = {};
            r9 = null;
            r28 = Object.setPrototypeOf({transitionProperty: 0}, r9);
            r29 = r10;
            r16 = H.spread(r30, r29, r28);
            r5 = void 0;
            r13[0] = r5;
            r12 = r14.length;
            if (r12) { block = 122; continue; }
            r12 = globalThis;
            r15 = H.globalValue("Object");
            r12 = r15.values;
            r16 = Reflect.apply(r12, r15, [r16]);
            r15 = r16.some;
            r12 = make20866(r5);
            r12 = Reflect.apply(r15, r16, [r12]);
            block = 162; continue;
          case 122:
            r16 = r14[0];
            r15 = "none";
            r6 = r16 === r15;
            r13[0] = r6;
            r15 = r14.some;
            r13 = make20865(r13);
            r13 = Reflect.apply(r15, r14, [r13]);
            if (r13) { block = 575; continue; }
            r12 = !r6;
          case 162:
            if (r12) { block = 167; continue; }
            return r9;
          case 167:
            r20 = r10.transitionProperty;
            r19 = r10.transitionDuration;
            r18 = r10.transitionTimingFunction;
            r17 = r10.transitionDelay;
            r16 = r10.transitionBehavior;
            r12 = globalThis;
            r10 = H.globalValue("Set");
            r13 = void 0;
            r31 = r13;
            r10 = Reflect.construct(r10, []);
            r12 = H.globalValue("Set");
            r15 = void 0;
            r31 = r15;
            r12 = Reflect.construct(r12, []);
            r15 = H.isObject(r12) ? r12 : r15;
            r12 = r20.length;
            if (r12) { block = 259; continue; }
            r21 = r20.push;
            r12 = "all";
            r12 = Reflect.apply(r21, r20, [r12]);
          case 259:
            r12 = {};
            r13 = H.isObject(r10) ? r10 : r13;
            r10 = r20.length;
            r3 = 1;
            r1 = r10 - r3;
            r10 = "all";
            r6 = false;
            if (!(r4 <= r1)) { block = 530; continue; }
          case 290:
            r22 = r20[r1];
            r21 = r15.has;
            r21 = Reflect.apply(r21, r15, [r22]);
            r2 = r1;
            if (r21) { block = 517; continue; }
            r21 = r15.add;
            r21 = Reflect.apply(r21, r15, [r22]);
            r23 = r11[0];
            r21 = r11[1];
            r24 = r21[2];
            r24 = Reflect.apply(r23, r5, [r24]);
            r25 = r24.normalizeDuration;
            r24 = r19.length;
            r0 = r2 % r24;
            r24 = r19[r0];
            r26 = Reflect.apply(r25, r5, [r24]);
            r24 = r21[2];
            r24 = Reflect.apply(r23, r5, [r24]);
            r25 = r24.normalizeDelay;
            r24 = r17.length;
            r0 = r2 % r24;
            r24 = r17[r0];
            r24 = Reflect.apply(r25, r5, [r24]);
            r25 = r26 + r24;
            if (r25 <= r4) { block = 517; continue; }
            r25 = r21[2];
            r25 = Reflect.apply(r23, r5, [r25]);
            r27 = r25.normalizeTimingFunction;
            r25 = r18.length;
            r0 = r2 % r25;
            r25 = r18[r0];
            r25 = Reflect.apply(r27, r5, [r25]);
            r21 = r21[3];
            r21 = Reflect.apply(r23, r5, [r21]);
            r23 = r21.normalizeTransitionBehavior;
            r21 = r16.length;
            r0 = r2 % r21;
            r21 = r16[r0];
            r23 = Reflect.apply(r23, r5, [r21]);
            r21 = {duration: null, timingFunction: null, delay: null, allowDiscrete: null};
            r21.duration = r26;
            r21.timingFunction = r25;
            r21.delay = r24;
            r21.allowDiscrete = r23;
            r12[r22] = r21;
            r6 = true;
            if (r22 === r10) { block = 530; continue; }
            r21 = r13.add;
            r21 = Reflect.apply(r21, r13, [r22]);
          case 517:
            r1 = r2 - r3;
            r6 = false;
            if (r4 <= r1) { block = 290; continue; }
          case 530:
            if (r6) { block = 559; continue; }
            r10 = r13.size;
            if (r10) { block = 543; continue; }
            return r9;
          case 543:
            r10 = {specificProperties: null, settings: null};
            r10.specificProperties = r13;
            r10.settings = r12;
            return r10;
          case 559:
            r10 = {specificProperties: void 0, settings: null};
            r10.settings = r12;
            return r10;
          case 575:
            r10 = globalThis;
            r12 = H.globalValue("Error");
            r13 = r11[2];
            r11 = r13.invalidTransitionProperty;
            r13 = Reflect.apply(r11, r13, [r14]);
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r10 = "[Reanimated] ";
            r30 = Reflect.apply(r11, r10, [r13]);
            r11 = void 0;
            r31 = r11;
            r10 = Reflect.construct(r12, [r30]);
            r10 = H.isObject(r10) ? r10 : r11;
            throw r10;
        }
      }
    }, env);
  }

  // F7206 · invalidTransitionProperty
  function make7206(env) {
    return H.capture(function invalidTransitionProperty(arg1) {
      "use strict";
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid transition property \"", [value, "\""]);
    }, env);
  }

  // F7207 · hasTransition
  function make7207(env) {
    return H.capture(function hasTransition(arg1) {
      "use strict";
    }, env);
  }

  // F20865
  function make20865(env) {
    return H.capture(function fn20865(arg1) {
      "use strict";
      const value = env[0];
      const value2 = arg1 === "none";
      return value2 !== value;
    }, env);
  }

  // F20866
  function make20866(env) {
    return H.capture(function fn20866(arg1) {
      "use strict";
      return arg1.length;
    }, env);
  }

  return make841(void 0);
};

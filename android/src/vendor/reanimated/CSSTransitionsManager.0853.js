// Metro 853 · CSSTransitionsManager
module.exports = function(H) {
  // F854
  function make854(env) {
    return H.capture(function module853(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.default = r0;
      r1 = make7285(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "update";
      r4 = make7286(r3);
      H.own(r5, r6, r4, false);
      r6 = "unmountCleanup";
      r4 = make7287(r0);
      H.own(r5, r6, r4, false);
      r6 = "detach";
      r4 = make7288(r3);
      H.own(r5, r6, r4, false);
      r4 = "processTransitionConfig";
      r3 = make7289(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7285 · CSSTransitionsManager
  function make7285(env) {
    return H.capture(function CSSTransitionsManager(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({prevProps: null, propsWithTransitions: null, hasTransition: false, appliedEventMask: 0}, get_prototype);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.propsWithTransitions = value3;
      value.viewTag = arg2;
      value.shadowNodeWrapper = arg1;
      return value;
    }, env);
  }

  // F7286 · update
  function make7286(env) {
    return H.capture(function update(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[2];
            r1 = void 0;
            if (!(r7 === r1)) { block = 11; continue; }
            r7 = 0;
          case 11:
            r4 = env;
            r5 = arg1;
            r9 = r5;
            if (!r9) { block = 51; continue; }
            r6 = r4[0];
            r3 = r4[1];
            r3 = r3[0];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.normalizeCSSTransitionProperties;
            r9 = Reflect.apply(r3, r1, [r5]);
          case 51:
            r5 = arg2;
            r2 = null;
            r8 = r5;
            if (!(r5 == r2)) { block = 65; continue; }
            r8 = {};
          case 65:
            r3 = this;
            r6 = r3.prevProps;
            if (!(r5 == r2)) { block = 80; continue; }
            r5 = null;
          case 80:
            r3.prevProps = r5;
            if (!r6) { block = 92; continue; }
            if (r9) { block = 119; continue; }
          case 92:
            r5 = r3.hasTransition;
            if (r5) { block = 105; continue; }
            r2 = false;
            return r2;
          case 105:
            r5 = r3.detach;
            r5 = Reflect.apply(r5, r3, []);
            r2 = true;
            return r2;
          case 119:
            r5 = r3.processTransitionConfig;
            r6 = Reflect.apply(r5, r3, [r6, r8, r9]);
            r5 = globalThis;
            r8 = H.globalValue("Object");
            r5 = r8.keys;
            r5 = Reflect.apply(r5, r8, [r6]);
            r5 = r5.length;
            if (r5) { block = 223; continue; }
            r5 = r3.hasTransition;
            if (!r5) { block = 273; continue; }
            r5 = r3.appliedEventMask;
            if (r7 === r5) { block = 273; continue; }
            r3.appliedEventMask = r7;
            r8 = r4[0];
            r5 = r4[1];
            r5 = r5[1];
            r5 = Reflect.apply(r8, r1, [r5]);
            r9 = r5.runCSSTransition;
            r8 = r3.shadowNodeWrapper;
            r5 = {};
            r5 = Reflect.apply(r9, r1, [r8, r5, r7]);
            block = 273; continue;
          case 223:
            r3.appliedEventMask = r7;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[1];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.runCSSTransition;
            r4 = r3.shadowNodeWrapper;
            r4 = Reflect.apply(r5, r1, [r4, r6, r7]);
            r1 = true;
            r3.hasTransition = r1;
          case 273:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F7287 · unmountCleanup
  function make7287(env) {
    return H.capture(function unmountCleanup() {
      "use strict";
      return void 0;
    }, env);
  }

  // F7288 · detach
  function make7288(env) {
    return H.capture(function detach() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_unregisterCSSTransition = value4.unregisterCSSTransition;
      const get_viewTag = this.viewTag;
      get_unregisterCSSTransition(get_viewTag);
      const get_propsWithTransitions = this.propsWithTransitions;
      const get_clear = get_propsWithTransitions.clear;
      Reflect.apply(get_clear, get_propsWithTransitions, []);
      this.hasTransition = false;
      this.appliedEventMask = 0;
      return void 0;
    }, env);
  }

  // F7289 · processTransitionConfig
  function make7289(env) {
    return H.capture(function processTransitionConfig(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = this;
              r14 = env;
              r2 = H.scope(null);
              r2[6] = r11;
              r1 = arg1;
              r2[1] = r1;
              r9 = arg2;
              r2[2] = r9;
              r3 = arg3;
              r2[3] = r3;
              r5 = void 0;
              r10 = void 0;
              r0 = {};
              r2[4] = r0;
              r3 = r3.specificProperties;
              r2[5] = r3;
              r8 = make20882(r2);
              r3 = make20883(r2);
              r2[0] = r3;
              r7 = make20884(r2);
              r12 = r9;
              r6 = 0;
              r13 = H.keys(r12); r4 = 0; r3 = r13 && r13.length;
              if (r13 === void 0) { block = 156; continue; }
            case 89:
              handler = -1;
              r2 = r13[r4++];
              if (r2 === void 0) { block = 156; continue; }
              r15 = r2;
              r16 = Reflect.apply(r8, r6, [r15]);
              if (!r16) { block = 89; continue; }
              r17 = r14[0];
              r16 = r14[1];
              r16 = r16[2];
              r16 = Reflect.apply(r17, r5, [r16]);
              r18 = r16.deepEqual;
              r17 = r9[r15];
              r16 = r1[r15];
              r16 = Reflect.apply(r18, r5, [r17, r16]);
              if (r16) { block = 89; continue; }
              r15 = Reflect.apply(r7, r6, [r15]);
              block = 89; continue;
            case 156:
              handler = -1;
              r2 = r11.propsWithTransitions;
              r4 = r2;
              r3 = H.begin(r4);
              r2 = null;
            case 170:
              handler = -1;
              r12 = r4;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r13 = r3;
              if (r13 === r5) { block = 227; continue; }
              handler = 220;
              r10 = r12;
              r12 = Reflect.apply(r8, r6, [r12]);
              if (r12) { block = 218; continue; }
              r14 = r10;
              r0[r14] = r2;
              r13 = r11.propsWithTransitions;
              r12 = r13.delete;
              r12 = Reflect.apply(r12, r13, [r14]);
            case 218:
              handler = 220;
              block = 170; continue;
            case 220:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 227:
              handler = -1;
              r4 = r1;
              r5 = H.keys(r4); r3 = 0; r2 = r5 && r5.length;
              if (r5 === void 0) { block = 272; continue; }
            case 238:
              handler = -1;
              r1 = r5[r3++];
              if (r1 === void 0) { block = 272; continue; }
              r10 = r1;
              r11 = Reflect.apply(r8, r6, [r10]);
              if (!r11) { block = 238; continue; }
              r11 = r10 in r9;
              if (r11) { block = 238; continue; }
              r10 = Reflect.apply(r7, r6, [r10]);
              block = 238; continue;
            case 272:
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

  // F20882 · isAllowedProperty
  function make20882(env) {
    return H.capture(function isAllowedProperty(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[5];
      r0 = !r3;
      if (r3) {
        r2 = arg1;
        r1 = r3.has;
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F20883 · getPropertySettings
  function make20883(env) {
    return H.capture(function getPropertySettings(arg1) {
      "use strict";
    }, env);
  }

  // F20884 · triggerTransition
  function make20884(env) {
    return H.capture(function triggerTransition(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = r1[4];
      r2 = r1[0];
      if (!(typeof r2 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r3 = arg1;
      r2 = r1[3];
      r5 = r2.settings;
      r5 = r5[r3];
      r0 = null;
      if (!(!(r5 == r0))) {
        r2 = r2.settings;
        r5 = r2.all;
      }
      r2 = {};
      r8 = r2;
      r7 = r5;
      r5 = H.spread(r8, r7);
      r5 = r1[1];
      r6 = r5[r3];
      r5 = [];
      r5[0] = r6;
      r6 = r1[2];
      r6 = r6[r3];
      r5[1] = r6;
      H.own(r2, "value", r5);
      r4[r3] = r2;
      r1 = r1[6];
      r2 = r1.propsWithTransitions;
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  return make854(void 0);
};

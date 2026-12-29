// Metro 852 · CSSPseudoStylesManager
module.exports = function(H) {
  // F853
  function make853(env) {
    return H.capture(function module852(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = make7277(r3);
      r3[2] = r1;
      r0 = void 0;
      r1 = make7278(r0);
      r3[3] = r1;
      r1 = make7279(r0);
      r3[4] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r2.default = r0;
      r1 = make7280(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "update";
      r4 = make7281(r3);
      H.own(r5, r6, r4, false);
      r6 = "unmountCleanup";
      r4 = make7282(r0);
      H.own(r5, r6, r4, false);
      r6 = "detach";
      r4 = make7283(r3);
      H.own(r5, r6, r4, false);
      r4 = "buildPseudoStyleEntry";
      r3 = make7284(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7277 · hasRemovedNativeSelector
  function make7277(env) {
    return H.capture(function hasRemovedNativeSelector(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      if (!(r4)) {
        r0 = false;
        return r0;
      }
      r7 = arg2;
      r2 = globalThis;
      r6 = H.globalValue("Set");
      if (!(r7)) {
        r3 = void 0;
        r9 = r3;
        r1 = Reflect.construct(r6, []);
        r3 = H.isObject(r1) ? r1 : r3;
      } else {
        r5 = H.globalValue("Object");
        r1 = r5.keys;
        r8 = Reflect.apply(r1, r5, [r7]);
        r5 = void 0;
        r9 = r5;
        r1 = Reflect.construct(r6, [r8]);
        r3 = H.isObject(r1) ? r1 : r5;
      }
      r1 = H.scope(env);
      r1[0] = r3;
      r3 = H.globalValue("Object");
      r2 = r3.keys;
      r3 = Reflect.apply(r2, r3, [r4]);
      r2 = r3.some;
      r1 = make20881(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F7278 · nullifyUndefinedValues
  function make7278(env) {
    return H.capture(function nullifyUndefinedValues(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r5 = r7;
            r2 = null;
            r3 = void 0;
            r6 = H.keys(r5); r0 = 0; r1 = r6 && r6.length;
            if (r6 === void 0) { block = 44; continue; }
          case 18:
            r4 = r6[r0++];
            if (r4 === void 0) { block = 44; continue; }
            r8 = r4;
            r9 = r7[r8];
            if (!(r9 === r3)) { block = 18; continue; }
            r7[r8] = r2;
            block = 18; continue;
          case 44:
            return r3;
        }
      }
    }, env);
  }

  // F7279 · getPropertyTransitionSettings
  function make7279(env) {
    return H.capture(function getPropertyTransitionSettings(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg2;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = arg1;
      r1 = r2.specificProperties;
      if (r1) {
        r4 = r2.specificProperties;
        r1 = r4.has;
        r1 = Reflect.apply(r1, r4, [r3]);
        if (!(r1)) {
          r0 = null;
          return r0;
        }
      }
      r1 = r2.settings;
      r1 = r1[r3];
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = r2.settings;
        r1 = r2.all;
      }
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F7280 · CSSPseudoStylesManager
  function make7280(env) {
    return H.capture(function CSSPseudoStylesManager(arg1, arg2, arg3, arg4) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({prevPseudoStylesBySelector: null, prevTransitionProperties: null, isRegistered: false}, get_prototype);
      value.shadowNodeWrapper = arg1;
      value.viewTag = arg2;
      value.propsBuilder = arg3;
      value.componentName = arg4;
      return value;
    }, env);
  }

  // F7281 · update
  function make7281(env) {
    return H.capture(function update(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r1 = env;
              r10 = arg1;
              r5 = arg2;
              r0 = void 0;
              r18 = void 0;
              r17 = void 0;
              r15 = void 0;
              r14 = void 0;
              r6 = r1[0];
              r7 = r6;
              r3 = r1[1];
              r4 = r3;
              r3 = r3[0];
              r3 = Reflect.apply(r6, r0, [r3]);
              r6 = r3.deepEqual;
              r3 = r2.prevPseudoStylesBySelector;
              r3 = Reflect.apply(r6, r0, [r10, r3]);
              if (!r3) { block = 105; continue; }
              r6 = r7;
              r3 = r4;
              r3 = r3[0];
              r3 = Reflect.apply(r6, r0, [r3]);
              r6 = r3.deepEqual;
              r3 = r2.prevTransitionProperties;
              r3 = Reflect.apply(r6, r0, [r5, r3]);
              if (r3) { block = 770; continue; }
            case 105:
              handler = -1;
              r6 = r1[2];
              r3 = r2.prevPseudoStylesBySelector;
              r8 = 0;
              r3 = Reflect.apply(r6, r8, [r3, r10]);
              r2.prevPseudoStylesBySelector = r10;
              r2.prevTransitionProperties = r5;
              r6 = r2.isRegistered;
              if (r10) { block = 159; continue; }
              if (!r6) { block = 157; continue; }
              r9 = r2.detach;
              r9 = Reflect.apply(r9, r2, []);
            case 157:
              handler = -1;
              return r0;
            case 159:
              handler = -1;
              if (!r6) { block = 175; continue; }
              if (!r3) { block = 175; continue; }
              r3 = r2.detach;
              r3 = Reflect.apply(r3, r2, []);
            case 175:
              handler = -1;
              r13 = null;
              if (!r5) { block = 206; continue; }
              r6 = r7;
              r3 = r4;
              r3 = r3[1];
              r3 = Reflect.apply(r6, r0, [r3]);
              r3 = r3.normalizeCSSTransitionProperties;
              r13 = Reflect.apply(r3, r0, [r5]);
            case 206:
              handler = -1;
              r11 = {};
              r3 = globalThis;
              r6 = H.globalValue("Object");
              r5 = r6.entries;
              r9 = Reflect.apply(r5, r6, [r10]);
              r5 = r9;
              r6 = H.begin(r5);
            case 232:
              handler = -1;
              r9 = r5;
              step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
              r9 = r6;
              if (r9 === r0) { block = 423; continue; }
              handler = 416;
              r20 = r12;
              r9 = H.begin(r20);
              r12 = r20;
              step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
              r12 = r9;
              r16 = r12 === r0;
              r12 = void 0;
              if (r16) { block = 277; continue; }
              r12 = r19;
            case 277:
              handler = 416;
              r18 = r12;
              r19 = void 0;
              r12 = r16;
              if (r16) { block = 313; continue; }
              step = H.next(r9); if (step) { r21 = step.value; } else { r9 = r21 = void 0; };
              r20 = r9;
              r20 = r20 === r0;
              r19 = void 0;
              r12 = r20;
              if (r20) { block = 313; continue; }
              r19 = r21;
              r12 = r20;
            case 313:
              handler = 399;
              r17 = r19.defaultStyle;
              handler = 416;
              if (r12) { block = 328; continue; }
              r19 = r9;
              H.close(r19, false);
            case 328:
              handler = 416;
              r20 = r1[0];
              r7 = r20;
              r19 = r1[1];
              r4 = r19;
              r19 = r19[2];
              r19 = Reflect.apply(r20, r0, [r19]);
              r21 = r19.NATIVE_PSEUDO_SELECTORS;
              r20 = r21.has;
              r19 = r18;
              r19 = Reflect.apply(r20, r21, [r19]);
              if (!r19) { block = 394; continue; }
              r21 = H.globalValue("Object");
              r20 = r21.assign;
              r19 = r17;
              r19 = Reflect.apply(r20, r21, [r11, r19]);
            case 394:
              handler = 416;
              block = 232; continue;
            case 399:
              handler = 416;
              r5 = caught;
              block = 408; continue;
              r5 = caught;
              r12 = r16;
            case 408:
              handler = 416;
              if (r12) { block = 414; continue; }
              H.close(r9, true);
            case 414:
              handler = 416;
              throw r5;
            case 416:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 423:
              handler = -1;
              r9 = r2.propsBuilder;
              r6 = r9.build;
              r5 = {includeUnprocessed: true};
              r6 = Reflect.apply(r6, r9, [r11, r5]);
              r5 = r1[3];
              r5 = Reflect.apply(r5, r8, [r6]);
              r5 = [];
              r9 = H.globalValue("Object");
              r3 = r9.entries;
              r10 = Reflect.apply(r3, r9, [r10]);
              r3 = r10;
              r9 = H.begin(r3);
            case 486:
              handler = -1;
              r10 = r3;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r10 = r9;
              if (r10 === r0) { block = 696; continue; }
              handler = 689;
              r17 = r11;
              r10 = H.begin(r17);
              r11 = r17;
              step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
              r11 = r10;
              r12 = r11 === r0;
              r11 = void 0;
              if (r12) { block = 531; continue; }
              r11 = r16;
            case 531:
              handler = 689;
              r15 = r11;
              r16 = void 0;
              r11 = r12;
              if (r12) { block = 567; continue; }
              step = H.next(r10); if (step) { r18 = step.value; } else { r10 = r18 = void 0; };
              r17 = r10;
              r17 = r17 === r0;
              r16 = void 0;
              r11 = r17;
              if (r17) { block = 567; continue; }
              r16 = r18;
              r11 = r17;
            case 567:
              handler = 672;
              r14 = r16.selectorStyle;
              handler = 689;
              if (r11) { block = 582; continue; }
              r16 = r10;
              H.close(r16, false);
            case 582:
              handler = 689;
              r17 = r1[0];
              r7 = r17;
              r16 = r1[1];
              r4 = r16;
              r16 = r16[2];
              r16 = Reflect.apply(r17, r0, [r16]);
              r18 = r16.NATIVE_PSEUDO_SELECTORS;
              r17 = r18.has;
              r16 = r15;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 632; continue; }
              block = 486; continue;
            case 632:
              handler = 689;
              r17 = r5.push;
              r19 = r2.buildPseudoStyleEntry;
              r25 = r15;
              r24 = r14;
              r26 = r2;
              r23 = r6;
              r22 = r13;
              r16 = Reflect.apply(r19, r26, [r25, r24, r23, r22]);
              r16 = Reflect.apply(r17, r5, [r16]);
              block = 486; continue;
            case 672:
              handler = 689;
              r3 = caught;
              block = 681; continue;
              r3 = caught;
              r11 = r12;
            case 681:
              handler = 689;
              if (r11) { block = 687; continue; }
              H.close(r10, true);
            case 687:
              handler = 689;
              throw r3;
            case 689:
              handler = -1;
              r3 = caught;
              H.close(r9, true);
              throw r3;
            case 696:
              handler = -1;
              r3 = r5.length;
              if (!(r3 > r8)) { block = 768; continue; }
              r3 = r1[0];
              r7 = r3;
              r1 = r1[1];
              r4 = r1;
              r1 = r1[3];
              r1 = Reflect.apply(r3, r0, [r1]);
              r4 = r1.registerPseudoStyles;
              r3 = r2.shadowNodeWrapper;
              r1 = {defaultStyle: null, selectors: null};
              r1.defaultStyle = r6;
              r1.selectors = r5;
              r1 = Reflect.apply(r4, r0, [r3, r1]);
              r1 = true;
              r2.isRegistered = r1;
            case 768:
              handler = -1;
              return r0;
            case 770:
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

  // F7282 · unmountCleanup
  function make7282(env) {
    return H.capture(function unmountCleanup() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = this;
      r2 = r1.isRegistered;
      if (r2) {
        r2 = r1.detach;
        r2 = Reflect.apply(r2, r1, []);
      }
      r0 = null;
      r1.prevPseudoStylesBySelector = r0;
      r1.prevTransitionProperties = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7283 · detach
  function make7283(env) {
    return H.capture(function detach() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_unregisterPseudoStyles = value4.unregisterPseudoStyles;
      const get_viewTag = this.viewTag;
      get_unregisterPseudoStyles(get_viewTag);
      this.isRegistered = false;
      return void 0;
    }, env);
  }

  // F7284 · buildPseudoStyleEntry
  function make7284(env) {
    return H.capture(function buildPseudoStyleEntry(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r10 = arg3;
              r9 = arg4;
              r8 = void 0;
              r11 = void 0;
              r0 = this;
              r3 = r0.propsBuilder;
              r2 = r3.build;
              r1 = {includeUnprocessed: true};
              r0 = arg2;
              r2 = Reflect.apply(r2, r3, [r0, r1]);
              r0 = r12[3];
              r7 = 0;
              r0 = Reflect.apply(r0, r7, [r2]);
              r1 = {};
              r0 = globalThis;
              r3 = H.globalValue("Object");
              r0 = r3.keys;
              r0 = Reflect.apply(r0, r3, [r2]);
              r6 = r0;
              r3 = H.begin(r6);
              r4 = null;
              r0 = "ease";
            case 90:
              handler = -1;
              r13 = r6;
              step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
              r13 = r3;
              if (r13 === r8) { block = 279; continue; }
              handler = 272;
              r13 = r12[4];
              r16 = Reflect.apply(r13, r7, [r14, r9]);
              r11 = r16;
              r13 = {value: null, duration: null, delay: null, timingFunction: null, allowDiscrete: null};
              r17 = r10[r14];
              r15 = [];
              r15[0] = r17;
              r17 = r2[r14];
              r15[1] = r17;
              r13.value = r15;
              r17 = r16 == r4;
              r15 = void 0;
              if (r17) { block = 168; continue; }
              r15 = r16.duration;
            case 168:
              handler = 272;
              if (!(r15 == r4)) { block = 174; continue; }
              r15 = 0;
            case 174:
              handler = 272;
              r13.duration = r15;
              r16 = r11;
              r17 = r16 == r4;
              r15 = void 0;
              if (r17) { block = 196; continue; }
              r15 = r16.delay;
            case 196:
              handler = 272;
              if (!(r15 == r4)) { block = 202; continue; }
              r15 = 0;
            case 202:
              handler = 272;
              r13.delay = r15;
              r16 = r11;
              r17 = r16 == r4;
              r15 = void 0;
              if (r17) { block = 224; continue; }
              r15 = r16.timingFunction;
            case 224:
              handler = 272;
              if (!(r15 == r4)) { block = 231; continue; }
              r15 = r0;
            case 231:
              handler = 272;
              r13.timingFunction = r15;
              r16 = r11;
              r17 = r16 == r4;
              r15 = void 0;
              if (r17) { block = 253; continue; }
              r15 = r16.allowDiscrete;
            case 253:
              handler = 272;
              if (!(r15 == r4)) { block = 259; continue; }
              r15 = false;
            case 259:
              handler = 272;
              r13.allowDiscrete = r15;
              r1[r14] = r13;
              block = 90; continue;
            case 272:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 279:
              handler = -1;
              r3 = arg1;
              r0 = {selector: null, selectorStyle: null, transition: null};
              r0.selector = r3;
              r0.selectorStyle = r2;
              r0.transition = r1;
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

  // F20881
  function make20881(env) {
    return H.capture(function fn20881(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.NATIVE_PSEUDO_SELECTORS;
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r4]);
      if (r1) {
        r2 = env;
        r3 = r2[0];
        r2 = r3.has;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  return make853(void 0);
};

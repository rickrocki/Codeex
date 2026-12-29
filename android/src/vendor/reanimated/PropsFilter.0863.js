// Metro 863 · PropsFilter
module.exports = function(H) {
  // F864
  function make864(env) {
    return H.capture(function module863(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r0 = void 0;
      r1 = make7325(r0);
      r3[2] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r2.PropsFilter = r0;
      r1 = make7326(r0); r4 = r1.prototype;
      r5 = r4;
      r4 = "filterNonAnimatedProps";
      r3 = make7327(r3);
      H.own(r5, r4, r3, false);
      r2.PropsFilter = r1;
      return r0;
    }, env);
  }

  // F7325 · dummyListener
  function make7325(env) {
    return H.capture(function dummyListener() {
      "use strict";
      return void 0;
    }, env);
  }

  // F7326 · PropsFilter
  function make7326(env) {
    return H.capture(function PropsFilter() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({_initialPropsMap: null}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value._initialPropsMap = value3;
      return value;
    }, env);
  }

  // F7327 · filterNonAnimatedProps
  function make7327(env) {
    return H.capture(function filterNonAnimatedProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r9 = H.scope(env);
            r16 = arg1;
            r9[0] = r16;
            r6 = this;
            r9[1] = r6;
            r8 = r16.props;
            r6 = {};
            r9[2] = r6;
            r3 = false;
            r9[3] = r3;
            r14 = r8;
            r3 = void 0;
            r5 = null;
            r2 = 0;
            r12 = "workletEventHandler";
            r11 = "animatedProps";
            r10 = "style";
            r15 = H.keys(r14); r0 = 0; r1 = r15 && r15.length;
            if (r15 === void 0) { block = 355; continue; }
          case 69:
            r13 = r15[r0++];
            if (r13 === void 0) { block = 355; continue; }
            r18 = r13;
            r17 = H.scope(r9);
            r19 = r8[r18];
            r17[0] = r19;
            if (r18 === r10) { block = 290; continue; }
            if (r18 === r11) { block = 69; continue; }
            r21 = r7[0];
            r20 = r7[1];
            r22 = r20[0];
            r22 = Reflect.apply(r21, r3, [r22]);
            r22 = r22.has;
            r22 = Reflect.apply(r22, r3, [r12, r19]);
            if (!r22) { block = 169; continue; }
            r23 = r19.workletEventHandler;
            r22 = r20[3];
            r22 = Reflect.apply(r21, r3, [r22]);
            r22 = r22.WorkletEventHandler;
            r4 = r23 instanceof r22;
            if (r4) { block = 224; continue; }
          case 169:
            r20 = r20[4];
            r20 = Reflect.apply(r21, r3, [r20]);
            r20 = r20.isSharedValue;
            r20 = Reflect.apply(r20, r3, [r19]);
            if (r20) { block = 198; continue; }
            r6[r18] = r19;
            block = 69; continue;
          case 198:
            r20 = r16._isFirstRender;
            if (!r20) { block = 69; continue; }
            r20 = r19.value;
            r6[r18] = r20;
            block = 69; continue;
          case 224:
            r20 = r19.workletEventHandler;
            r20 = r20.eventNames;
            r20 = r20.length;
            if (r20 > r2) { block = 258; continue; }
            r20 = r7[2];
            r6[r18] = r20;
            block = 69; continue;
          case 258:
            r19 = r19.workletEventHandler;
            r20 = r19.eventNames;
            r19 = r20.forEach;
            r17 = make31001(r17);
            r17 = Reflect.apply(r19, r20, [r17]);
            block = 69; continue;
          case 290:
            r19 = r8.style;
            r20 = r7[0];
            r17 = r7[1];
            r17 = r17[0];
            r17 = Reflect.apply(r20, r3, [r17]);
            r17 = r17.flattenArray;
            if (!(r19 == r5)) { block = 326; continue; }
            r19 = [];
          case 326:
            r20 = Reflect.apply(r17, r3, [r19]);
            r19 = r20.map;
            r17 = make31000(r9);
            r17 = Reflect.apply(r19, r20, [r17]);
            r6[r18] = r17;
            block = 69; continue;
          case 355:
            r10 = r8.animatedProps;
            if (!r10) { block = 407; continue; }
            r11 = r7[0];
            r8 = r7[1];
            r8 = r8[0];
            r8 = Reflect.apply(r11, r3, [r8]);
            r8 = r8.flattenArray;
            r11 = Reflect.apply(r8, r3, [r10]);
            r10 = r11.forEach;
            r8 = make20902(r9);
            r8 = Reflect.apply(r10, r11, [r8]);
          case 407:
            r8 = r7[0];
            r7 = r7[1];
            r10 = r7[6];
            r10 = Reflect.apply(r8, r3, [r10]);
            r10 = r10.svgHitTestResponder;
            if (!r10) { block = 470; continue; }
            r5 = r9[3];
            if (!r5) { block = 470; continue; }
            r9 = r6.onStartShouldSetResponder;
            if (r9) { block = 470; continue; }
            r7 = r7[6];
            r7 = Reflect.apply(r8, r3, [r7]);
            r7 = r7.svgHitTestResponder;
            r6.onStartShouldSetResponder = r7;
          case 470:
            return r6;
        }
      }
    }, env);
  }

  // F20902
  function make20902(env) {
    return H.capture(function fn20902(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (r4) { block = 10; continue; }
            r2 = void 0;
            return r2;
          case 10:
            r8 = env;
            r5 = r4.viewDescriptors;
            if (!r5) { block = 34; continue; }
            r5 = r4.initial;
            if (r5) { block = 166; continue; }
          case 34:
            r7 = r4;
            r3 = true;
            r2 = void 0;
            r5 = env.p;
            r9 = H.keys(r7); r0 = 0; r1 = r9 && r9.length;
            if (r9 === void 0) { block = 214; continue; }
          case 55:
            r6 = r9[r0++];
            if (r6 === void 0) { block = 214; continue; }
            r12 = r6;
            r13 = r5[0];
            r11 = r5[1];
            r10 = r11[5];
            r10 = Reflect.apply(r13, r2, [r10]);
            r10 = r10.isCSSConfigProp;
            r10 = Reflect.apply(r10, r2, [r12]);
            if (r10) { block = 55; continue; }
            r10 = r4[r12];
            r11 = r11[5];
            r11 = Reflect.apply(r13, r2, [r11]);
            r11 = r11.isPseudoSelectorValue;
            r11 = Reflect.apply(r11, r2, [r10]);
            if (r11) { block = 138; continue; }
            r11 = r8[2];
            r11[r12] = r10;
            block = 55; continue;
          case 138:
            r8[3] = r3;
            r11 = r10.default;
            if (r11 === r2) { block = 55; continue; }
            r11 = r8[2];
            r10 = r10.default;
            r11[r12] = r10;
            block = 55; continue;
          case 166:
            r4 = r4.initial;
            r7 = r4.value;
            r5 = r7;
            r6 = H.keys(r5); r0 = 0; r1 = r6 && r6.length;
            if (r6 === void 0) { block = 214; continue; }
          case 188:
            r4 = r6[r0++];
            if (r4 === void 0) { block = 214; continue; }
            r11 = r4;
            r10 = r8[2];
            r9 = r7[r11];
            r10[r11] = r9;
            block = 188; continue;
          case 214:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F31000
  function make31000(env) {
    return H.capture(function fn31000(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r1 = null;
      r2 = r5 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.viewDescriptors;
      }
      r3 = env;
      if (!(r4)) {
        r4 = env.p;
        r7 = r4[0];
        r6 = r4[1];
        r6 = r6[2];
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6.hasInlineStyles;
        r6 = Reflect.apply(r6, r0, [r5]);
        if (!(r6)) {
          return r5;
        }
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[2];
        r4 = Reflect.apply(r6, r0, [r4]);
        r6 = r4.getInlineStyle;
        r4 = r3[0];
        r4 = r4._isFirstRender;
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        return r4;
      }
      r4 = r3[0];
      r4 = r4._isFirstRender;
      if (r4) {
        r4 = r3[1];
        r7 = r4._initialPropsMap;
        r6 = r7.set;
        r4 = {};
        r8 = r5.initial;
        r10 = r8.value;
        r11 = r4;
        r8 = H.spread(r11, r10);
        r8 = env.p;
        r9 = r8[0];
        r8 = r8[1];
        r8 = r8[1];
        r8 = Reflect.apply(r9, r0, [r8]);
        r9 = r8.initialUpdaterRun;
        r8 = r5.initial;
        r8 = r8.updater;
        r10 = Reflect.apply(r9, r0, [r8]);
        r11 = r4;
        r8 = H.spread(r11, r10);
        r4 = Reflect.apply(r6, r7, [r5, r4]);
      }
      r3 = r3[1];
      r4 = r3._initialPropsMap;
      r3 = r4.get;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(!(r3 == r1))) {
        r3 = {};
      }
      return r3;
    }, env);
  }

  // F31001
  function make31001(env) {
    return H.capture(function fn31001(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r1 = env.p;
      r2 = r1[2];
      r1 = env.p.p;
      r5 = r1[0];
      r4 = r1[1];
      r4 = r4[0];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r7 = r4.has;
      r4 = env;
      r4 = r4[0];
      r6 = r4.workletEventHandler;
      r5 = "listeners";
      r5 = Reflect.apply(r7, r0, [r5, r6]);
      if (!(r5)) {
        r1 = r1[2];
      } else {
        r4 = r4.workletEventHandler;
        r4 = r4.listeners;
        r1 = r4[r3];
      }
      r2[r3] = r1;
      return r0;
    }, env);
  }

  return make864(void 0);
};

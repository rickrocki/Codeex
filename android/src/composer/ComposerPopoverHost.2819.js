// Metro 2819 · ComposerPopoverHost
module.exports = function(H) {
  // F2820
  function make2820(env) {
    return H.capture(function module2819(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make18415(void 0);
      scope[10] = make18417(void 0);
      scope[11] = make18419(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ComposerFanOverlay = make18418(scope);
      exports.ComposerOverlay = make18416(scope);
      exports.ComposerPopover = make18414(scope);
      exports.default = make18420(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      scope[6] = 8;
      scope[7] = make18421(void 0);
      const get_createContext = value4.createContext;
      const value10 = get_createContext(null);
      scope[8] = value10;
      const value11 = {code: "(function ComposerPopoverHostTsx1(){let[hasFrame,enter]=this.__closure;return hasFrame?{opacity:enter.value,transform:[{translateY:(1-enter.value)*8},{scale:0.94+enter.value*0.06}]}:{opacity:0};})"};
      scope[12] = value11;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {layer: null, dismiss: null, panel: null, waiting: null};
      const value13 = {};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_absoluteFill = get_StyleSheet2.absoluteFill;
      H.spread(value13, get_absoluteFill);
      H.own(value13, "zIndex", 15);
      value12.layer = value13;
      const value14 = {position: "absolute", top: 0, left: 0, right: 0};
      value12.dismiss = value14;
      const value15 = {position: "absolute", borderRadius: 12, borderCurve: "continuous", borderWidth: null, elevation: 20, shadowColor: null, shadowOpacity: 0.3, shadowRadius: 16, shadowOffset: null, transformOrigin: "left bottom"};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet3.hairlineWidth;
      value15.borderWidth = get_hairlineWidth;
      const value16 = dependencies[11];
      const imported7 = metroRequire(value16);
      const get_ink = imported7.ink;
      const get_shadow = get_ink.shadow;
      value15.shadowColor = get_shadow;
      const value17 = {width: 0, height: 8};
      value15.shadowOffset = value17;
      value12.panel = value15;
      const value18 = {left: 22, right: 22, bottom: 0};
      value12.waiting = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[13] = value19;
      return void 0;
    }, env);
  }

  // F18414 · ComposerPopover
  function make18414(env) {
    return H.capture(function ComposerPopover(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = H.scope(env);
            r10 = arg1;
            r5[0] = r10;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[5];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 7;
            r7 = Reflect.apply(r2, r1, [r0]);
            r2 = r3[2];
            r4 = r2.useContext;
            r3 = r3[8];
            r8 = Reflect.apply(r4, r1, [r3]);
            r5[1] = r8;
            if (r8) { block = 102; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Error");
            r4 = void 0;
            r12 = "ComposerPopover requires ComposerPopoverHost";
            r13 = r4;
            r3 = Reflect.construct(r6, [r12]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 102:
            r3 = r7[0];
            if (!(r3 === r10)) { block = 128; continue; }
            r3 = r7[1];
            if (!(r3 === r8)) { block = 128; continue; }
            r6 = r7[2];
            r4 = r7[3];
            block = 178; continue;
          case 128:
            r3 = make29217(r5);
            r9 = [];
            r9[0] = r8;
            r9[1] = r10;
            r0 = 0;
            r7[r0] = r10;
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r3;
            r0 = 3;
            r7[r0] = r9;
            r4 = r9;
            r6 = r3;
          case 178:
            r3 = r2.useLayoutEffect;
            r3 = Reflect.apply(r3, r1, [r6, r4]);
            r3 = r7[4];
            if (!(r3 === r8)) { block = 208; continue; }
            r4 = r7[5];
            r3 = r7[6];
            block = 248; continue;
          case 208:
            r5 = make29218(r5);
            r6 = [];
            r6[0] = r8;
            r0 = 4;
            r7[r0] = r8;
            r0 = 5;
            r7[r0] = r5;
            r0 = 6;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 248:
            r2 = r2.useLayoutEffect;
            r2 = Reflect.apply(r2, r1, [r4, r3]);
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F18415 · _temp
  function make18415(env) {
    return H.capture(function _temp(arg1) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "popover", null);
      return value;
    }, env);
  }

  // F18416 · ComposerOverlay
  function make18416(env) {
    return H.capture(function ComposerOverlay(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = H.scope(env);
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[5];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 7;
            r7 = Reflect.apply(r2, r1, [r0]);
            r2 = arg1;
            r10 = r2.children;
            r5[0] = r10;
            r2 = r3[2];
            r4 = r2.useContext;
            r3 = r3[8];
            r8 = Reflect.apply(r4, r1, [r3]);
            r5[1] = r8;
            if (r8) { block = 107; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Error");
            r4 = void 0;
            r12 = "ComposerOverlay requires ComposerPopoverHost";
            r13 = r4;
            r3 = Reflect.construct(r6, [r12]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 107:
            r3 = r7[0];
            if (!(r3 === r10)) { block = 133; continue; }
            r3 = r7[1];
            if (!(r3 === r8)) { block = 133; continue; }
            r6 = r7[2];
            r4 = r7[3];
            block = 183; continue;
          case 133:
            r3 = make29219(r5);
            r9 = [];
            r9[0] = r8;
            r9[1] = r10;
            r0 = 0;
            r7[r0] = r10;
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r3;
            r0 = 3;
            r7[r0] = r9;
            r4 = r9;
            r6 = r3;
          case 183:
            r3 = r2.useLayoutEffect;
            r3 = Reflect.apply(r3, r1, [r6, r4]);
            r3 = r7[4];
            if (!(r3 === r8)) { block = 213; continue; }
            r4 = r7[5];
            r3 = r7[6];
            block = 253; continue;
          case 213:
            r5 = make29220(r5);
            r6 = [];
            r6[0] = r8;
            r0 = 4;
            r7[r0] = r8;
            r0 = 5;
            r7[r0] = r5;
            r0 = 6;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 253:
            r2 = r2.useLayoutEffect;
            r2 = Reflect.apply(r2, r1, [r4, r3]);
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F18417 · _temp2
  function make18417(env) {
    return H.capture(function _temp2(arg1) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "overlay", null);
      return value;
    }, env);
  }

  // F18418 · ComposerFanOverlay
  function make18418(env) {
    return H.capture(function ComposerFanOverlay(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = H.scope(env);
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[5];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 7;
            r7 = Reflect.apply(r2, r1, [r0]);
            r2 = arg1;
            r10 = r2.children;
            r5[0] = r10;
            r2 = r3[2];
            r4 = r2.useContext;
            r3 = r3[8];
            r8 = Reflect.apply(r4, r1, [r3]);
            r5[1] = r8;
            if (r8) { block = 107; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Error");
            r4 = void 0;
            r12 = "ComposerFanOverlay requires ComposerPopoverHost";
            r13 = r4;
            r3 = Reflect.construct(r6, [r12]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 107:
            r3 = r7[0];
            if (!(r3 === r10)) { block = 133; continue; }
            r3 = r7[1];
            if (!(r3 === r8)) { block = 133; continue; }
            r6 = r7[2];
            r4 = r7[3];
            block = 183; continue;
          case 133:
            r3 = make29221(r5);
            r9 = [];
            r9[0] = r8;
            r9[1] = r10;
            r0 = 0;
            r7[r0] = r10;
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r3;
            r0 = 3;
            r7[r0] = r9;
            r4 = r9;
            r6 = r3;
          case 183:
            r3 = r2.useLayoutEffect;
            r3 = Reflect.apply(r3, r1, [r6, r4]);
            r3 = r7[4];
            if (!(r3 === r8)) { block = 213; continue; }
            r4 = r7[5];
            r3 = r7[6];
            block = 253; continue;
          case 213:
            r5 = make29222(r5);
            r6 = [];
            r6[0] = r8;
            r0 = 4;
            r7[r0] = r8;
            r0 = 5;
            r7[r0] = r5;
            r0 = 6;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 253:
            r2 = r2.useLayoutEffect;
            r2 = Reflect.apply(r2, r1, [r4, r3]);
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F18419 · _temp3
  function make18419(env) {
    return H.capture(function _temp3(arg1) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "fan", null);
      return value;
    }, env);
  }

  // F18420 · ComposerPopoverHost
  function make18420(env) {
    return H.capture(function ComposerPopoverHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r25 = r6[0];
            r13 = r6[1];
            r7 = r13[5];
            r1 = void 0;
            r7 = Reflect.apply(r25, r1, [r7]);
            r7 = r7.c;
            r0 = 32;
            r7 = Reflect.apply(r7, r1, [r0]);
            r11 = r5.children;
            r16 = r5.topInset;
            r8 = r7[0];
            r27 = globalThis;
            r10 = H.globalValue("Symbol");
            r9 = r10.for;
            r5 = "react.memo_cache_sentinel";
            r5 = Reflect.apply(r9, r10, [r5]);
            if (r8 === r5) { block = 85; continue; }
            r9 = r7[0];
            block = 104; continue;
          case 85:
            r5 = {popover: null, overlay: null, fan: null};
            r0 = 0;
            r7[r0] = r5;
            r9 = r5;
          case 104:
            r5 = r6[2];
            r8 = r5.useState;
            r8 = Reflect.apply(r8, r1, [r9]);
            r10 = r8;
            r9 = H.begin(r10);
            r8 = r10;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r8 = r9;
            r3 = r8 === r1;
            r8 = void 0;
            if (r3) { block = 146; continue; }
            r8 = r12;
          case 146:
            r14 = void 0;
            if (r3) { block = 176; continue; }
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r12 = r9;
            r2 = r12 === r1;
            r14 = void 0;
            r3 = r2;
            if (r2) { block = 176; continue; }
            r14 = r10;
            r3 = r2;
          case 176:
            if (r3) { block = 182; continue; }
            H.close(r9, false);
          case 182:
            r18 = r8.popover;
            r9 = r8.overlay;
            r10 = r8.fan;
            r3 = null;
            r2 = r18 == r3;
            r23 = void 0;
            if (r2) { block = 217; continue; }
            r23 = r18.open;
          case 217:
            if (!(r23 == r3)) { block = 223; continue; }
            r23 = false;
          case 223:
            r26 = H.scope(env);
            r26[0] = r23;
            r8 = r13[6];
            r8 = Reflect.apply(r25, r1, [r8]);
            r15 = r8.useComposerPopoverHeight;
            r2 = r18 == r3;
            r12 = void 0;
            if (r2) { block = 260; continue; }
            r12 = r18.anchor;
          case 260:
            r2 = r18 == r3;
            r8 = void 0;
            if (r2) { block = 275; continue; }
            r8 = r18.attachAnchor;
          case 275:
            r38 = void 0;
            r37 = r23;
            r36 = r12;
            r35 = r8;
            r34 = r16;
            r8 = Reflect.apply(r15, r38, [r37, r36, r35, r34]);
            r16 = r8.layerRef;
            r15 = r8.onLayerLayout;
            r20 = r8.frame;
            r12 = r8.ready;
            r2 = r18 == r3;
            r24 = void 0;
            if (r2) { block = 332; continue; }
            r24 = r18.onClose;
          case 332:
            r26[1] = r24;
            r8 = r13[7];
            r8 = Reflect.apply(r25, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r8 = r8.colors;
            r17 = r13[8];
            r17 = Reflect.apply(r25, r1, [r17]);
            r17 = r17.useReduceMotionPreference;
            r31 = Reflect.apply(r17, r1, []);
            r26[2] = r31;
            r22 = r6[4];
            r17 = r22.useSharedValue;
            r0 = 1;
            r21 = Reflect.apply(r17, r1, [r0]);
            r26[3] = r21;
            r17 = r5.useRef;
            r2 = false;
            r17 = Reflect.apply(r17, r1, [r2]);
            r26[4] = r17;
            r2 = r20 !== r3;
            r17 = r23;
            if (!r17) { block = 432; continue; }
            r17 = r2;
          case 432:
            r26[5] = r17;
            r19 = r7[1];
            if (!(r19 === r21)) { block = 470; continue; }
            r19 = r7[2];
            if (!(r19 === r31)) { block = 470; continue; }
            r19 = r7[3];
            if (!(r19 === r17)) { block = 470; continue; }
            r29 = r7[4];
            r28 = r7[5];
            block = 529; continue;
          case 470:
            r19 = make29223(r26);
            r30 = [];
            r30[0] = r17;
            r30[1] = r31;
            r30[2] = r21;
            r7[r0] = r21;
            r0 = 2;
            r7[r0] = r31;
            r0 = 3;
            r7[r0] = r17;
            r0 = 4;
            r7[r0] = r19;
            r0 = 5;
            r7[r0] = r30;
            r28 = r30;
            r29 = r19;
          case 529:
            r19 = r5.useEffect;
            r19 = Reflect.apply(r19, r1, [r29, r28]);
            r4 = r18 == r3;
            r30 = void 0;
            if (r4) { block = 555; continue; }
            r30 = r18.contentWidth;
          case 555:
            if (!(r30 == r3)) { block = 561; continue; }
            r30 = 0;
          case 561:
            r0 = 0;
            r19 = 0;
            if (!r20) { block = 601; continue; }
            r29 = H.globalValue("Math");
            r28 = r29.min;
            if (r30 > r0) { block = 589; continue; }
            r30 = r20.maxWidth;
          case 589:
            r27 = r20.maxWidth;
            r19 = Reflect.apply(r28, r29, [r30, r27]);
          case 601:
            r27 = r22.useAnimatedStyle;
            r29 = r6[12];
            r28 = [];
            r28[0] = r29;
            r28[1] = r2;
            r28[2] = r21;
            r21 = H.scope(null);
            r21[0] = r1;
            r21[1] = r1;
            r32 = r28;
            r29 = H.begin(r32);
            r28 = r32;
            step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
            r28 = r29;
            r2 = r28 === r1;
            r28 = void 0;
            if (r2) { block = 669; continue; }
            r28 = r30;
          case 669:
            r31 = void 0;
            if (r2) { block = 702; continue; }
            r30 = r32;
            step = H.next(r29); if (step) { r30 = step.value; } else { r29 = r30 = void 0; };
            r33 = r29;
            r4 = r33 === r1;
            r31 = void 0;
            r2 = r4;
            if (r4) { block = 702; continue; }
            r31 = r30;
            r2 = r4;
          case 702:
            r21[0] = r31;
            r30 = void 0;
            if (r2) { block = 736; continue; }
            step = H.next(r29); if (step) { r32 = step.value; } else { r29 = r32 = void 0; };
            r33 = r29;
            r4 = r33 === r1;
            r30 = void 0;
            r2 = r4;
            if (r4) { block = 736; continue; }
            r30 = r32;
            r2 = r4;
          case 736:
            r21[1] = r30;
            if (r2) { block = 746; continue; }
            H.close(r29, false);
          case 746:
            r21 = make35181(r21);
            r29 = [];
            r29[0] = r31;
            r29[1] = r30;
            r21.__closure = r29;
            r0 = 2432820981037.0;
            r21.__workletHash = r0;
            r21.__initData = r28;
            r21 = Reflect.apply(r27, r1, [r21]);
            r13 = r13[10];
            r13 = Reflect.apply(r25, r1, [r13]);
            r25 = r13.useInnerOverlayBack;
            r13 = r24;
            if (!(r13 == r3)) { block = 822; continue; }
            r13 = r6[7];
          case 822:
            r13 = Reflect.apply(r25, r1, [r23, r13]);
            r13 = r7[6];
            if (!(r13 === r24)) { block = 854; continue; }
            r13 = r7[7];
            if (!(r13 === r23)) { block = 854; continue; }
            r25 = r7[8];
            r13 = r7[9];
            block = 905; continue;
          case 854:
            r26 = make29224(r26);
            r27 = [];
            r27[0] = r23;
            r27[1] = r24;
            r0 = 6;
            r7[r0] = r24;
            r0 = 7;
            r7[r0] = r23;
            r0 = 8;
            r7[r0] = r26;
            r0 = 9;
            r7[r0] = r27;
            r13 = r27;
            r25 = r26;
          case 905:
            r5 = r5.useEffect;
            r5 = Reflect.apply(r5, r1, [r25, r13]);
            r5 = r7[10];
            if (!(r5 === r24)) { block = 957; continue; }
            r5 = r7[11];
            if (!(r5 === r20)) { block = 957; continue; }
            r5 = r7[12];
            if (!(r5 === r23)) { block = 957; continue; }
            r5 = r7[13];
            if (!(r5 === r12)) { block = 957; continue; }
            r13 = r7[14];
            block = 1090; continue;
          case 957:
            r5 = null;
            if (!r23) { block = 1052; continue; }
            r5 = null;
            if (!r12) { block = 1052; continue; }
            r5 = null;
            if (!r20) { block = 1052; continue; }
            r25 = r6[5];
            r27 = r25.jsx;
            r25 = r6[3];
            r26 = r25.Pressable;
            r25 = {style: null, onPress: null, accessibilityElementsHidden: true, importantForAccessibility: "no"};
            r28 = r6[13];
            r29 = r28.dismiss;
            r28 = [];
            r28[0] = r29;
            r29 = {height: null};
            r30 = r20.anchorTop;
            r29.height = r30;
            r28[1] = r29;
            r25.style = r28;
            r25.onPress = r24;
            r5 = Reflect.apply(r27, r1, [r26, r25]);
          case 1052:
            r0 = 10;
            r7[r0] = r24;
            r0 = 11;
            r7[r0] = r20;
            r0 = 12;
            r7[r0] = r23;
            r0 = 13;
            r7[r0] = r12;
            r0 = 14;
            r7[r0] = r5;
            r13 = r5;
          case 1090:
            r5 = r7[15];
            if (!(r5 === r21)) { block = 1147; continue; }
            r5 = r7[16];
            if (!(r5 === r20)) { block = 1147; continue; }
            r5 = r7[17];
            if (!(r5 === r19)) { block = 1147; continue; }
            r5 = r7[18];
            if (!(r5 === r18)) { block = 1147; continue; }
            r5 = r7[19];
            if (!(r5 === r17)) { block = 1147; continue; }
            r5 = r7[20];
            if (!(r5 === r8)) { block = 1147; continue; }
            r12 = r7[21];
            block = 1411; continue;
          case 1147:
            r5 = null;
            if (!r18) { block = 1359; continue; }
            r23 = r6[5];
            r24 = r23.jsx;
            r22 = r22.default;
            r23 = r22.View;
            r25 = "none";
            if (!r17) { block = 1187; continue; }
            r25 = "box-none";
          case 1187:
            r22 = {pointerEvents: null, style: null, children: null};
            r22.pointerEvents = r25;
            r26 = r6[13];
            r27 = r26.panel;
            r25 = [];
            r25[0] = r27;
            r27 = {backgroundColor: null, borderColor: null};
            r28 = r8.menuBg;
            r27.backgroundColor = r28;
            r28 = r8.border;
            r27.borderColor = r28;
            r25[1] = r27;
            if (r20) { block = 1259; continue; }
            r26 = r26.waiting;
            block = 1302; continue;
          case 1259:
            r27 = {left: null, width: null, bottom: null};
            r28 = r20.left;
            r27.left = r28;
            r27.width = r19;
            r28 = r20.bottom;
            r2 = r6[6];
            r28 = r28 + r2;
            r27.bottom = r28;
            r26 = r27;
          case 1302:
            r25[2] = r26;
            r25[3] = r21;
            r22.style = r25;
            r26 = r18.children;
            r2 = r20 == r3;
            r25 = void 0;
            if (r2) { block = 1334; continue; }
            r25 = r20.maxHeight;
          case 1334:
            if (!(r25 == r3)) { block = 1344; continue; }
            r25 = 360;
          case 1344:
            r25 = Reflect.apply(r26, r18, [r25]);
            r22.children = r25;
            r5 = Reflect.apply(r24, r1, [r23, r22]);
          case 1359:
            r0 = 15;
            r7[r0] = r21;
            r0 = 16;
            r7[r0] = r20;
            r0 = 17;
            r7[r0] = r19;
            r0 = 18;
            r7[r0] = r18;
            r0 = 19;
            r7[r0] = r17;
            r0 = 20;
            r7[r0] = r8;
            r0 = 21;
            r7[r0] = r5;
            r12 = r5;
          case 1411:
            r5 = r7[22];
            if (!(r5 === r16)) { block = 1449; continue; }
            r5 = r7[23];
            if (!(r5 === r15)) { block = 1449; continue; }
            r5 = r7[24];
            if (!(r5 === r13)) { block = 1449; continue; }
            r5 = r7[25];
            if (!(r5 === r12)) { block = 1449; continue; }
            r8 = r7[26];
            block = 1559; continue;
          case 1449:
            r5 = r6[5];
            r18 = r5.jsxs;
            r5 = r6[3];
            r17 = r5.View;
            r5 = {ref: null, collapsable: false, style: null, pointerEvents: "box-none", onLayout: null, children: null};
            r5.ref = r16;
            r19 = r6[13];
            r19 = r19.layer;
            r5.style = r19;
            r5.onLayout = r15;
            r19 = [];
            r19[0] = r13;
            r19[1] = r12;
            r5.children = r19;
            r5 = Reflect.apply(r18, r1, [r17, r5]);
            r0 = 22;
            r7[r0] = r16;
            r0 = 23;
            r7[r0] = r15;
            r0 = 24;
            r7[r0] = r13;
            r0 = 25;
            r7[r0] = r12;
            r0 = 26;
            r7[r0] = r5;
            r8 = r5;
          case 1559:
            r5 = r7[27];
            if (!(r5 === r11)) { block = 1597; continue; }
            r5 = r7[28];
            if (!(r5 === r10)) { block = 1597; continue; }
            r5 = r7[29];
            if (!(r5 === r9)) { block = 1597; continue; }
            r5 = r7[30];
            if (!(r5 === r8)) { block = 1597; continue; }
            r5 = r7[31];
            block = 1694; continue;
          case 1597:
            r12 = r6[5];
            r13 = r12.jsxs;
            r6 = r6[8];
            r12 = r6.Provider;
            r6 = {value: null, children: null};
            r6.value = r14;
            r14 = [];
            r14[0] = r11;
            r14[1] = r8;
            r14[2] = r9;
            r14[3] = r10;
            r6.children = r14;
            r6 = Reflect.apply(r13, r1, [r12, r6]);
            r0 = 27;
            r7[r0] = r11;
            r0 = 28;
            r7[r0] = r10;
            r0 = 29;
            r7[r0] = r9;
            r0 = 30;
            r7[r0] = r8;
            r0 = 31;
            r7[r0] = r6;
            r5 = r6;
          case 1694:
            return r5;
        }
      }
    }, env);
  }

  // F18421 · noop
  function make18421(env) {
    return H.capture(function noop() {
      return void 0;
    }, env);
  }

  // F29217 · t0
  function make29217(env) {
    return H.capture(function t0() {
      const value = env[1];
      const value2 = make35175(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F29218 · t2
  function make29218(env) {
    return H.capture(function t2() {
      return make35176(env);
    }, env);
  }

  // F29219 · t1
  function make29219(env) {
    return H.capture(function t1() {
      const value = env[1];
      const value2 = make35177(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F29220 · t3
  function make29220(env) {
    return H.capture(function t3() {
      return make35178(env);
    }, env);
  }

  // F29221 · t1
  function make29221(env) {
    return H.capture(function t1() {
      const value = env[1];
      const value2 = make35179(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F29222 · t3
  function make29222(env) {
    return H.capture(function t3() {
      return make35180(env);
    }, env);
  }

  // F29223 · t3
  function make29223(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = r3[5];
      r5 = r4;
      if (r5) {
        r6 = r3[4];
        r6 = r6.current;
        r5 = !r6;
      }
      r6 = r3[4];
      r6.current = r4;
      r6 = r3[2];
      r2 = false;
      if (!(!(r6 === r2))) {
        if (r5) {
          r5 = r3[3];
          r0 = 0;
          r5.value = r0;
        }
        r6 = r3[3];
        r5 = env.p;
        r7 = r5[4];
        r7 = r7.withSpring;
        r0 = 0;
        if (r4) {
          r0 = 1;
        }
        r8 = r5[0];
        r5 = r5[1];
        r5 = r5[9];
        r2 = void 0;
        r5 = Reflect.apply(r8, r2, [r5]);
        r5 = r5.SPRING;
        r5 = r5.panel;
        r5 = Reflect.apply(r7, r2, [r0, r5]);
        r6.value = r5;
        return r2;
      }
      r3 = r3[3];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F29224 · t5
  function make29224(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[0];
            if (!r1) { block = 17; continue; }
            r1 = r2[1];
            if (r1) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r1 = H.scope(env);
            r3 = env.p;
            r3 = r3[3];
            r5 = r3.BackHandler;
            r4 = r5.addEventListener;
            r3 = "hardwareBackPress";
            r2 = make35182(r2);
            r2 = Reflect.apply(r4, r5, [r3, r2]);
            r1[0] = r2;
            r1 = make35183(r1);
            return r1;
        }
      }
    }, env);
  }

  // F35175
  function make35175(env) {
    return H.capture(function fn35175(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "popover", value2);
      return value;
    }, env);
  }

  // F35176
  function make35176(env) {
    return H.capture(function fn35176() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[9];
      return value(value2);
    }, env);
  }

  // F35177
  function make35177(env) {
    return H.capture(function fn35177(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "overlay", value2);
      return value;
    }, env);
  }

  // F35178
  function make35178(env) {
    return H.capture(function fn35178() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[10];
      return value(value2);
    }, env);
  }

  // F35179
  function make35179(env) {
    return H.capture(function fn35179(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "fan", value2);
      return value;
    }, env);
  }

  // F35180
  function make35180(env) {
    return H.capture(function fn35180() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[11];
      return value(value2);
    }, env);
  }

  // F35181 · ComposerPopoverHostTsx1
  function make35181(env) {
    return H.capture(function ComposerPopoverHostTsx1() {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r2 = r4[0];
      if (!(r2)) {
        r2 = {opacity: 0};
      } else {
        r3 = {opacity: null, transform: null};
        r6 = r4[1];
        r4 = r6.value;
        r3.opacity = r4;
        r5 = {translateY: null};
        r4 = r6.value;
        r0 = 1;
        r1 = r0 - r4;
        r0 = 8;
        r0 = r1 * r0;
        r5.translateY = r0;
        r4 = [];
        r4[0] = r5;
        r5 = {scale: null};
        r6 = r6.value;
        r0 = 0.06;
        r1 = r6 * r0;
        r0 = 0.94;
        r0 = r0 + r1;
        r5.scale = r0;
        r4[1] = r5;
        r3.transform = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F35182
  function make35182(env) {
    return H.capture(function fn35182() {
      const value = env[1];
      value();
      return true;
    }, env);
  }

  // F35183
  function make35183(env) {
    return H.capture(function fn35183() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make2820(void 0);
};

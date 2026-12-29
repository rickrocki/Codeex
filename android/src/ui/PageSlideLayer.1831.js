// Metro 1831 · PageSlideLayer
module.exports = function(H) {
  // F1832
  function make1832(env) {
    return H.capture(function module1831(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make12701(void 0);
      scope[8] = make12702(void 0);
      scope[9] = make12703(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PageSlideLayer = make12700(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const get_createContext = value4.createContext;
      const value10 = get_createContext(null);
      scope[5] = value10;
      const value11 = {code: "(function PageSlideLayerTsx1(){let[swipe,token]=this.__closure;if(swipe.owner.value!==token){return{opacity:1,transform:[{translateX:0}]};}if(swipe.fade.value>0.5){return{opacity:1-swipe.progress.value,transform:[{translateX:0}]};}return{opacity:1,transform:[{translateX:swipe.x.value}]};})"};
      scope[6] = value11;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {layer: null};
      const value13 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 5};
      value12.layer = value13;
      const value14 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[10] = value14;
      return void 0;
    }, env);
  }

  // F12700 · PageSlideLayer
  function make12700(env) {
    return H.capture(function PageSlideLayer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r6 = arg1;
            r13 = r10[0];
            r12 = r10[1];
            r5 = r12[5];
            r2 = void 0;
            r5 = Reflect.apply(r13, r2, [r5]);
            r5 = r5.c;
            r0 = 28;
            r7 = Reflect.apply(r5, r2, [r0]);
            r19 = r6.onBack;
            r5 = r6.enabled;
            r18 = r6.children;
            r25 = true;
            if (r5 === r2) { block = 63; continue; }
            r25 = r5;
          case 63:
            r16 = r10[2];
            r6 = r16.useState;
            r5 = r10[9];
            r8 = Reflect.apply(r6, r2, [r5]);
            r6 = r8;
            r5 = H.begin(r6);
            step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
            r8 = r5;
            r3 = r8 === r2;
            r8 = void 0;
            if (r3) { block = 106; continue; }
            r8 = r6;
          case 106:
            r21 = H.scope(env);
            r21[0] = r8;
            if (r3) { block = 119; continue; }
            H.close(r5, false);
          case 119:
            r5 = r12[6];
            r5 = Reflect.apply(r13, r2, [r5]);
            r5 = r5.usePageVisible;
            r11 = Reflect.apply(r5, r2, []);
            r5 = r16.useState;
            r0 = 0;
            r6 = Reflect.apply(r5, r2, [r0]);
            r14 = r6;
            r5 = H.begin(r14);
            r6 = r14;
            step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
            r9 = r5;
            r3 = r9 === r2;
            r9 = void 0;
            if (r3) { block = 178; continue; }
            r9 = r6;
          case 178:
            r6 = void 0;
            if (r3) { block = 208; continue; }
            step = H.next(r5); if (step) { r14 = step.value; } else { r5 = r14 = void 0; };
            r15 = r5;
            r4 = r15 === r2;
            r6 = void 0;
            r3 = r4;
            if (r4) { block = 208; continue; }
            r6 = r14;
            r3 = r4;
          case 208:
            r21[1] = r6;
            if (r3) { block = 218; continue; }
            H.close(r5, false);
          case 218:
            r5 = r16.useContext;
            r6 = r10[5];
            r24 = Reflect.apply(r5, r2, [r6]);
            r21[2] = r24;
            r15 = r7[0];
            r5 = globalThis;
            r20 = H.globalValue("Symbol");
            r14 = r20.for;
            r17 = "react.memo_cache_sentinel";
            r14 = Reflect.apply(r14, r20, [r17]);
            if (r15 === r14) { block = 273; continue; }
            r23 = r7[0];
            block = 299; continue;
          case 273:
            r14 = r12[7];
            r14 = Reflect.apply(r13, r2, [r14]);
            r14 = r14.edgeSwipeState;
            r14 = Reflect.apply(r14, r2, []);
            r7[r0] = r14;
            r23 = r14;
          case 299:
            r21[3] = r23;
            r14 = r7[1];
            if (!(r14 === r24)) { block = 321; continue; }
            r20 = r7[2];
            r15 = r7[3];
            block = 361; continue;
          case 321:
            r14 = make23919(r21);
            r22 = [];
            r22[0] = r24;
            r1 = 1;
            r7[r1] = r24;
            r1 = 2;
            r7[r1] = r14;
            r1 = 3;
            r7[r1] = r22;
            r15 = r22;
            r20 = r14;
          case 361:
            r14 = r16.useEffect;
            r14 = Reflect.apply(r14, r2, [r20, r15]);
            r14 = r7[4];
            r15 = H.globalValue("Symbol");
            r5 = r15.for;
            r5 = Reflect.apply(r5, r15, [r17]);
            if (r14 === r5) { block = 402; continue; }
            r15 = r7[4];
            block = 417; continue;
          case 402:
            r5 = make23920(r21);
            r1 = 4;
            r7[r1] = r5;
            r15 = r5;
          case 417:
            r5 = r7[5];
            if (!(r5 === r8)) { block = 431; continue; }
            r17 = r7[6];
            block = 458; continue;
          case 431:
            r5 = {slide: true, token: null};
            r5.token = r8;
            r1 = 5;
            r7[r1] = r8;
            r1 = 6;
            r7[r1] = r5;
            r17 = r5;
          case 458:
            r5 = r12[8];
            r5 = Reflect.apply(r13, r2, [r5]);
            r14 = r5.useEdgeBackGesture;
            r5 = void 0;
            if (!r25) { block = 487; continue; }
            r5 = void 0;
            if (!(r9 === r0)) { block = 487; continue; }
            r5 = r19;
          case 487:
            r14 = Reflect.apply(r14, r2, [r5, r17]);
            r5 = r10[3];
            r19 = r5.useAnimatedStyle;
            r17 = r10[6];
            r20 = [];
            r20[0] = r17;
            r20[1] = r23;
            r20[2] = r8;
            r17 = H.scope(null);
            r17[0] = r2;
            r17[1] = r2;
            r27 = r20;
            r22 = H.begin(r27);
            r20 = r27;
            step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
            r20 = r22;
            r3 = r20 === r2;
            r20 = void 0;
            if (r3) { block = 565; continue; }
            r20 = r24;
          case 565:
            r26 = void 0;
            if (r3) { block = 598; continue; }
            r24 = r27;
            step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
            r28 = r22;
            r4 = r28 === r2;
            r26 = void 0;
            r3 = r4;
            if (r4) { block = 598; continue; }
            r26 = r24;
            r3 = r4;
          case 598:
            r17[0] = r26;
            r24 = void 0;
            if (r3) { block = 632; continue; }
            step = H.next(r22); if (step) { r27 = step.value; } else { r22 = r27 = void 0; };
            r28 = r22;
            r4 = r28 === r2;
            r24 = void 0;
            r3 = r4;
            if (r4) { block = 632; continue; }
            r24 = r27;
            r3 = r4;
          case 632:
            r17[1] = r24;
            if (r3) { block = 642; continue; }
            H.close(r22, false);
          case 642:
            r17 = make32428(r17);
            r22 = [];
            r22[0] = r26;
            r22[1] = r24;
            r17.__closure = r22;
            r1 = 13174148427546.0;
            r17.__workletHash = r1;
            r17.__initData = r20;
            r19 = Reflect.apply(r19, r2, [r17]);
            if (!r25) { block = 699; continue; }
            r25 = r9 === r0;
          case 699:
            r21[4] = r25;
            r17 = r7[7];
            if (!(r17 === r25)) { block = 729; continue; }
            r17 = r7[8];
            if (!(r17 === r8)) { block = 729; continue; }
            r22 = r7[9];
            r20 = r7[10];
            block = 780; continue;
          case 729:
            r17 = make23921(r21);
            r24 = [];
            r24[0] = r25;
            r24[1] = r8;
            r1 = 7;
            r7[r1] = r25;
            r1 = 8;
            r7[r1] = r8;
            r1 = 9;
            r7[r1] = r17;
            r1 = 10;
            r7[r1] = r24;
            r20 = r24;
            r22 = r17;
          case 780:
            r17 = r16.useEffect;
            r17 = Reflect.apply(r17, r2, [r22, r20]);
            r17 = r7[11];
            if (!(r17 === r8)) { block = 809; continue; }
            r20 = r7[12];
            r17 = r7[13];
            block = 853; continue;
          case 809:
            r22 = make23922(r21);
            r21 = [];
            r21[0] = r23;
            r21[1] = r8;
            r1 = 11;
            r7[r1] = r8;
            r1 = 12;
            r7[r1] = r21;
            r1 = 13;
            r7[r1] = r22;
            r17 = r22;
            r20 = r21;
          case 853:
            r16 = r16.useEffect;
            r16 = Reflect.apply(r16, r2, [r17, r20]);
            r16 = r7[14];
            if (!(r16 === r19)) { block = 878; continue; }
            r16 = r7[15];
            block = 917; continue;
          case 878:
            r17 = r10[10];
            r20 = r17.layer;
            r17 = [];
            r17[0] = r20;
            r17[1] = r19;
            r1 = 14;
            r7[r1] = r19;
            r1 = 15;
            r7[r1] = r17;
            r16 = r17;
          case 917:
            r17 = r11;
            if (!r17) { block = 927; continue; }
            r17 = r9 === r0;
          case 927:
            r9 = r7[16];
            if (!(r9 === r18)) { block = 949; continue; }
            r9 = r7[17];
            if (!(r9 === r17)) { block = 949; continue; }
            r9 = r7[18];
            block = 1017; continue;
          case 949:
            r11 = r10[4];
            r20 = r11.jsx;
            r11 = r12[6];
            r11 = Reflect.apply(r13, r2, [r11]);
            r19 = r11.PageVisibleProvider;
            r11 = {visible: null, children: null};
            r11.visible = r17;
            r11.children = r18;
            r11 = Reflect.apply(r20, r2, [r19, r11]);
            r0 = 16;
            r7[r0] = r18;
            r0 = 17;
            r7[r0] = r17;
            r0 = 18;
            r7[r0] = r11;
            r9 = r11;
          case 1017:
            r11 = r7[19];
            if (!(r11 === r16)) { block = 1039; continue; }
            r11 = r7[20];
            if (!(r11 === r9)) { block = 1039; continue; }
            r11 = r7[21];
            block = 1102; continue;
          case 1039:
            r17 = r10[4];
            r18 = r17.jsx;
            r5 = r5.default;
            r17 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r16;
            r5.children = r9;
            r5 = Reflect.apply(r18, r2, [r17, r5]);
            r0 = 19;
            r7[r0] = r16;
            r0 = 20;
            r7[r0] = r9;
            r0 = 21;
            r7[r0] = r5;
            r11 = r5;
          case 1102:
            r5 = r7[22];
            if (!(r5 === r14)) { block = 1124; continue; }
            r5 = r7[23];
            if (!(r5 === r11)) { block = 1124; continue; }
            r9 = r7[24];
            block = 1192; continue;
          case 1124:
            r5 = r10[4];
            r17 = r5.jsx;
            r5 = r12[10];
            r5 = Reflect.apply(r13, r2, [r5]);
            r16 = r5.GestureDetector;
            r5 = {gesture: null, children: null};
            r5.gesture = r14;
            r5.children = r11;
            r5 = Reflect.apply(r17, r2, [r16, r5]);
            r0 = 22;
            r7[r0] = r14;
            r0 = 23;
            r7[r0] = r11;
            r0 = 24;
            r7[r0] = r5;
            r9 = r5;
          case 1192:
            r5 = r7[25];
            if (!(r5 === r9)) { block = 1214; continue; }
            r5 = r7[26];
            if (!(r5 === r8)) { block = 1214; continue; }
            r5 = r7[27];
            block = 1319; continue;
          case 1214:
            r14 = r10[4];
            r11 = r14.jsx;
            r10 = r6.Provider;
            r6 = {value: null, children: null};
            r6.value = r15;
            r14 = r14.jsx;
            r12 = r12[7];
            r12 = Reflect.apply(r13, r2, [r12]);
            r12 = r12.FadeSurfaceContext;
            r13 = r12.Provider;
            r12 = {value: null, children: null};
            r12.value = r8;
            r12.children = r9;
            r12 = Reflect.apply(r14, r2, [r13, r12]);
            r6.children = r12;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r0 = 25;
            r7[r0] = r9;
            r0 = 26;
            r7[r0] = r8;
            r0 = 27;
            r7[r0] = r6;
            r5 = r6;
          case 1319:
            return r5;
        }
      }
    }, env);
  }

  // F12701 · _temp3
  function make12701(env) {
    return H.capture(function _temp3(arg1) {
      return arg1 - 1;
    }, env);
  }

  // F12702 · _temp2
  function make12702(env) {
    return H.capture(function _temp2(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F12703 · _temp
  function make12703(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_nextInnerSwipeToken = value4.nextInnerSwipeToken;
      return get_nextInnerSwipeToken();
    }, env);
  }

  // F23919 · t3
  function make23919(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[2];
      r0 = void 0;
      r1 = void 0;
      if (r2) {
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F23920 · t5
  function make23920(env) {
    return H.capture(function t5() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[8];
      value(value2);
      return make32427(env);
    }, env);
  }

  // F23921 · t7
  function make23921(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r1 = r4[4];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r2 = env.p;
      r1 = H.scope(r2);
      r3 = r2[0];
      r2 = r2[1];
      r5 = r2[9];
      r5 = Reflect.apply(r3, r0, [r5]);
      r5 = r5.registerBackSurface;
      r4 = r4[0];
      r4 = Reflect.apply(r5, r0, [r4]);
      r1[0] = r4;
      r2 = r2[9];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.refreshSystemBack;
      r2 = Reflect.apply(r2, r0, []);
      r1 = make32429(r1);
      return r1;
    }, env);
  }

  // F23922 · t9
  function make23922(env) {
    return H.capture(function t9() {
      return make32430(env);
    }, env);
  }

  // F32427
  function make32427(env) {
    return H.capture(function fn32427() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[7];
      return value(value2);
    }, env);
  }

  // F32428 · PageSlideLayerTsx1
  function make32428(env) {
    return H.capture(function PageSlideLayerTsx1() {
      var r0, r1, r2, r3, r4;
      r1 = env;
      r2 = r1[0];
      r3 = r2.owner;
      r3 = r3.value;
      r1 = r1[1];
      if (!(!(r3 === r1))) {
        r1 = r2.fade;
        r1 = r1.value;
        r0 = 0.5;
        if (!(r1 > r0)) {
          r1 = {opacity: 1, transform: null};
          r4 = {translateX: null};
          r3 = r2.x;
          r3 = r3.value;
          r4.translateX = r3;
          r3 = [];
          r3[0] = r4;
          r1.transform = r3;
          return r1;
        }
        r1 = {opacity: null, transform: null};
        r2 = r2.progress;
        r2 = r2.value;
        r0 = 1;
        r0 = r0 - r2;
        r1.opacity = r0;
        r2 = [];
        r3 = {translateX: 0};
        r2[0] = r3;
        r1.transform = r2;
        return r1;
      }
      r1 = {opacity: 1, transform: null};
      r2 = [];
      r3 = {translateX: 0};
      r2[0] = r3;
      r1.transform = r2;
      return r1;
    }, env);
  }

  // F32429
  function make32429(env) {
    return H.capture(function fn32429() {
      const value = env[0];
      value();
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[9];
      const value5 = value2(value4);
      const get_refreshSystemBack = value5.refreshSystemBack;
      get_refreshSystemBack();
      return void 0;
    }, env);
  }

  // F32430
  function make32430(env) {
    return H.capture(function fn32430() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[3];
      r4 = r2.owner;
      r4 = r4.value;
      r3 = r3[0];
      if (!(!(r4 === r3))) {
        r4 = r2.owner;
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[7];
        r1 = void 0;
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.EDGE_SWIPE_IDLE;
        r4.value = r3;
        r3 = r2.x;
        r0 = 0;
        r3.value = r0;
        r3 = r2.progress;
        r3.value = r0;
        r2 = r2.fade;
        r2.value = r0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1832(void 0);
};

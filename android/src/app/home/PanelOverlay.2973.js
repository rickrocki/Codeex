// Metro 2973 · PanelOverlay
module.exports = function(H) {
  // F2974
  function make2974(env) {
    return H.capture(function module2973(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make19034(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PanelOverlay = make19033(scope);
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
      const value10 = {code: "(function PanelOverlayTsx1(){let[swipe,token]=this.__closure;if(swipe.owner.value!==token){return{opacity:1,transform:[{translateX:0}]};}if(swipe.fade.value>0.5){return{opacity:1-swipe.progress.value,transform:[{translateX:0}]};}return{opacity:1,transform:[{translateX:swipe.x.value}]};})"};
      scope[5] = value10;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value11 = {layer: null};
      const value12 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 60};
      value11.layer = value12;
      const value13 = Reflect.apply(get_create, get_StyleSheet, [value11]);
      scope[7] = value13;
      return void 0;
    }, env);
  }

  // F19033 · PanelOverlay
  function make19033(env) {
    return H.capture(function PanelOverlay(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = r10[0];
            r5 = r10[1];
            r4 = r5[5];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.c;
            r0 = 15;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = arg1;
            r12 = r4.children;
            r8 = r10[2];
            r7 = r8.useState;
            r4 = r10[6];
            r11 = Reflect.apply(r7, r1, [r4]);
            r7 = r11;
            r4 = H.begin(r7);
            step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
            r7 = r4;
            r2 = r7 === r1;
            r7 = void 0;
            if (r2) { block = 86; continue; }
            r7 = r11;
          case 86:
            r15 = H.scope(env);
            r15[0] = r7;
            if (r2) { block = 99; continue; }
            H.close(r4, false);
          case 99:
            r11 = r6[0];
            r4 = globalThis;
            r14 = H.globalValue("Symbol");
            r13 = r14.for;
            r4 = "react.memo_cache_sentinel";
            r4 = Reflect.apply(r13, r14, [r4]);
            if (r11 === r4) { block = 135; continue; }
            r17 = r6[0];
            block = 163; continue;
          case 135:
            r4 = r5[6];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.edgeSwipeState;
            r4 = Reflect.apply(r4, r1, []);
            r0 = 0;
            r6[r0] = r4;
            r17 = r4;
          case 163:
            r15[1] = r17;
            r4 = r10[3];
            r13 = r4.useAnimatedStyle;
            r11 = r10[5];
            r14 = [];
            r14[0] = r11;
            r14[1] = r17;
            r14[2] = r7;
            r11 = H.scope(null);
            r11[0] = r1;
            r11[1] = r1;
            r20 = r14;
            r16 = H.begin(r20);
            r14 = r20;
            step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
            r14 = r16;
            r2 = r14 === r1;
            r14 = void 0;
            if (r2) { block = 239; continue; }
            r14 = r18;
          case 239:
            r19 = void 0;
            if (r2) { block = 272; continue; }
            r18 = r20;
            step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
            r21 = r16;
            r3 = r21 === r1;
            r19 = void 0;
            r2 = r3;
            if (r3) { block = 272; continue; }
            r19 = r18;
            r2 = r3;
          case 272:
            r11[0] = r19;
            r18 = void 0;
            if (r2) { block = 306; continue; }
            step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
            r21 = r16;
            r3 = r21 === r1;
            r18 = void 0;
            r2 = r3;
            if (r3) { block = 306; continue; }
            r18 = r20;
            r2 = r3;
          case 306:
            r11[1] = r18;
            if (r2) { block = 316; continue; }
            H.close(r16, false);
          case 316:
            r11 = make35642(r11);
            r16 = [];
            r16[0] = r19;
            r16[1] = r18;
            r11.__closure = r16;
            r0 = 5115727287281.0;
            r11.__workletHash = r0;
            r11.__initData = r14;
            r13 = Reflect.apply(r13, r1, [r11]);
            r11 = r6[1];
            if (!(r11 === r7)) { block = 384; continue; }
            r14 = r6[2];
            r11 = r6[3];
            block = 428; continue;
          case 384:
            r15 = make29960(r15);
            r16 = [];
            r16[0] = r17;
            r16[1] = r7;
            r0 = 1;
            r6[r0] = r7;
            r0 = 2;
            r6[r0] = r15;
            r0 = 3;
            r6[r0] = r16;
            r11 = r16;
            r14 = r15;
          case 428:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r1, [r14, r11]);
            if (r12 === r1) { block = 778; continue; }
            r8 = r6[4];
            if (!(r8 === r13)) { block = 460; continue; }
            r8 = r6[5];
            block = 499; continue;
          case 460:
            r11 = r10[7];
            r14 = r11.layer;
            r11 = [];
            r11[0] = r14;
            r11[1] = r13;
            r0 = 4;
            r6[r0] = r13;
            r0 = 5;
            r6[r0] = r11;
            r8 = r11;
          case 499:
            r11 = r6[6];
            if (!(r11 === r12)) { block = 521; continue; }
            r11 = r6[7];
            if (!(r11 === r8)) { block = 521; continue; }
            r11 = r6[8];
            block = 584; continue;
          case 521:
            r13 = r10[4];
            r14 = r13.jsx;
            r4 = r4.default;
            r13 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r8;
            r4.children = r12;
            r4 = Reflect.apply(r14, r1, [r13, r4]);
            r0 = 6;
            r6[r0] = r12;
            r0 = 7;
            r6[r0] = r8;
            r0 = 8;
            r6[r0] = r4;
            r11 = r4;
          case 584:
            r4 = r6[9];
            if (!(r4 === r11)) { block = 606; continue; }
            r4 = r6[10];
            if (!(r4 === r7)) { block = 606; continue; }
            r8 = r6[11];
            block = 680; continue;
          case 606:
            r4 = r10[4];
            r13 = r4.jsx;
            r4 = r5[6];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.FadeSurfaceContext;
            r12 = r4.Provider;
            r4 = {value: null, children: null};
            r4.value = r7;
            r4.children = r11;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 9;
            r6[r0] = r11;
            r0 = 10;
            r6[r0] = r7;
            r0 = 11;
            r6[r0] = r4;
            r8 = r4;
          case 680:
            r4 = r6[12];
            if (!(r4 === r8)) { block = 702; continue; }
            r4 = r6[13];
            if (!(r4 === r7)) { block = 702; continue; }
            r4 = r6[14];
            block = 776; continue;
          case 702:
            r10 = r10[4];
            r10 = r10.jsx;
            r5 = r5[6];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.EdgeBackSurfaceContext;
            r9 = r5.Provider;
            r5 = {value: null, children: null};
            r5.value = r7;
            r5.children = r8;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 12;
            r6[r0] = r8;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r5;
            r4 = r5;
          case 776:
            return r4;
          case 778:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F19034 · _temp
  function make19034(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_nextInnerSwipeToken = value4.nextInnerSwipeToken;
      return get_nextInnerSwipeToken();
    }, env);
  }

  // F29960 · t2
  function make29960(env) {
    return H.capture(function t2() {
      return make35643(env);
    }, env);
  }

  // F35642 · PanelOverlayTsx1
  function make35642(env) {
    return H.capture(function PanelOverlayTsx1() {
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

  // F35643
  function make35643(env) {
    return H.capture(function fn35643() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[1];
      r4 = r2.owner;
      r4 = r4.value;
      r3 = r3[0];
      if (!(!(r4 === r3))) {
        r4 = r2.owner;
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[6];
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

  return make2974(void 0);
};

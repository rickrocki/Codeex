// Metro 2339 · ShellPage
module.exports = function(H) {
  // F2340
  function make2340(env) {
    return H.capture(function module2339(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_ShellPage = make16299(scope);
      scope[7] = fn_ShellPage;
      scope[8] = make16301(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ShellOverlay = make16300(scope);
      exports.ShellPage = fn_ShellPage;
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {overlay: null};
      const value14 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 40};
      value13.overlay = value14;
      const value15 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[9] = value15;
      return void 0;
    }, env);
  }

  // F16299 · ShellPage
  function make16299(env) {
    return H.capture(function ShellPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r16 = r3[0];
            r2 = r3[1];
            r4 = r2[7];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r5.title;
            r11 = r5.left;
            r13 = r5.center;
            r9 = r5.right;
            r15 = r5.actions;
            r10 = r5.onBack;
            r12 = r5.children;
            r7 = r5.cardShadow;
            r6 = r5.bare;
            r5 = false;
            if (r7 === r1) { block = 97; continue; }
            r5 = r7;
          case 97:
            r14 = false;
            if (r6 === r1) { block = 106; continue; }
            r14 = r6;
          case 106:
            r6 = r2[8];
            r6 = Reflect.apply(r16, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r17 = r6.colors;
            r7 = r4[0];
            r6 = r17.sidebarBackground;
            if (!(r7 === r6)) { block = 149; continue; }
            r7 = r4[1];
            block = 214; continue;
          case 149:
            r6 = r3[3];
            r6 = r6.StyleSheet;
            r18 = r6.absoluteFill;
            r6 = [];
            r6[0] = r18;
            r18 = {backgroundColor: null};
            r19 = r17.sidebarBackground;
            r18.backgroundColor = r19;
            r6[1] = r18;
            r17 = r17.sidebarBackground;
            r0 = 0;
            r4[r0] = r17;
            r0 = 1;
            r4[r0] = r6;
            r7 = r6;
          case 214:
            r6 = r4[2];
            if (!(r6 === r5)) { block = 228; continue; }
            r6 = r4[3];
            block = 285; continue;
          case 228:
            r17 = r3[6];
            r17 = r17.jsx;
            r2 = r2[9];
            r2 = Reflect.apply(r16, r1, [r2]);
            r16 = r2.PageCard;
            r2 = {shadow: null};
            r2.shadow = r5;
            r2 = Reflect.apply(r17, r1, [r16, r2]);
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r6 = r2;
          case 285:
            r2 = r4[4];
            if (!(r2 === r15)) { block = 358; continue; }
            r2 = r4[5];
            if (!(r2 === r14)) { block = 358; continue; }
            r2 = r4[6];
            if (!(r2 === r13)) { block = 358; continue; }
            r2 = r4[7];
            if (!(r2 === r12)) { block = 358; continue; }
            r2 = r4[8];
            if (!(r2 === r11)) { block = 358; continue; }
            r2 = r4[9];
            if (!(r2 === r10)) { block = 358; continue; }
            r2 = r4[10];
            if (!(r2 === r9)) { block = 358; continue; }
            r2 = r4[11];
            if (!(r2 === r8)) { block = 358; continue; }
            r5 = r4[12];
            block = 486; continue;
          case 358:
            r2 = r3[6];
            r17 = r2.jsx;
            r2 = r3[5];
            r16 = r2.default;
            r2 = {bare: null, title: null, left: null, onBack: null, center: null, right: null, actions: null, children: null};
            r2.bare = r14;
            r2.title = r8;
            r2.left = r11;
            r2.onBack = r10;
            r2.center = r13;
            r2.right = r9;
            r2.actions = r15;
            r2.children = r12;
            r2 = Reflect.apply(r17, r1, [r16, r2]);
            r0 = 4;
            r4[r0] = r15;
            r0 = 5;
            r4[r0] = r14;
            r0 = 6;
            r4[r0] = r13;
            r0 = 7;
            r4[r0] = r12;
            r0 = 8;
            r4[r0] = r11;
            r0 = 9;
            r4[r0] = r10;
            r0 = 10;
            r4[r0] = r9;
            r0 = 11;
            r4[r0] = r8;
            r0 = 12;
            r4[r0] = r2;
            r5 = r2;
          case 486:
            r2 = r4[13];
            if (!(r2 === r7)) { block = 516; continue; }
            r2 = r4[14];
            if (!(r2 === r6)) { block = 516; continue; }
            r2 = r4[15];
            if (!(r2 === r5)) { block = 516; continue; }
            r2 = r4[16];
            block = 597; continue;
          case 516:
            r8 = r3[6];
            r9 = r8.jsxs;
            r3 = r3[3];
            r8 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r7;
            r10 = [];
            r10[0] = r6;
            r10[1] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 13;
            r4[r0] = r7;
            r0 = 14;
            r4[r0] = r6;
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r3;
            r2 = r3;
          case 597:
            return r2;
        }
      }
    }, env);
  }

  // F16300 · ShellOverlay
  function make16300(env) {
    return H.capture(function ShellOverlay(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r15 = H.scope(env);
            r12 = arg1;
            r7 = r4[0];
            r6 = r4[1];
            r3 = r6[7];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.c;
            r0 = 20;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = r12.visible;
            r15[0] = r3;
            r8 = r12.title;
            r11 = r12.left;
            r13 = r12.center;
            r9 = r12.right;
            r14 = r12.actions;
            r10 = r12.onBack;
            r12 = r12.children;
            r6 = r6[10];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.useEdgeSwipeAwayStyle;
            r6 = Reflect.apply(r6, r1, []);
            r7 = r5[0];
            if (!(r7 === r3)) { block = 125; continue; }
            r18 = r5[1];
            r17 = r5[2];
            block = 164; continue;
          case 125:
            r7 = make26807(r15);
            r16 = [];
            r16[0] = r3;
            r0 = 0;
            r5[r0] = r3;
            r0 = 1;
            r5[r0] = r7;
            r0 = 2;
            r5[r0] = r16;
            r17 = r16;
            r18 = r7;
          case 164:
            r7 = r4[2];
            r16 = r7.useEffect;
            r16 = Reflect.apply(r16, r1, [r18, r17]);
            r16 = r5[3];
            if (!(r16 === r3)) { block = 197; continue; }
            r17 = r5[4];
            r16 = r5[5];
            block = 237; continue;
          case 197:
            r15 = make26808(r15);
            r18 = [];
            r18[0] = r3;
            r0 = 3;
            r5[r0] = r3;
            r0 = 4;
            r5[r0] = r15;
            r0 = 5;
            r5[r0] = r18;
            r16 = r18;
            r17 = r15;
          case 237:
            r15 = r7.useEffect;
            r15 = Reflect.apply(r15, r1, [r17, r16]);
            r16 = r5[6];
            r15 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r15 = "react.memo_cache_sentinel";
            r15 = Reflect.apply(r17, r18, [r15]);
            if (r16 === r15) { block = 284; continue; }
            r16 = r5[6];
            block = 298; continue;
          case 284:
            r15 = [];
            r0 = 6;
            r5[r0] = r15;
            r16 = r15;
          case 298:
            r15 = r7.useEffect;
            r7 = r4[8];
            r7 = Reflect.apply(r15, r1, [r7, r16]);
            if (r3) { block = 320; continue; }
            r2 = null;
            return r2;
          case 320:
            r3 = r5[7];
            if (!(r3 === r6)) { block = 334; continue; }
            r7 = r5[8];
            block = 373; continue;
          case 334:
            r3 = r4[9];
            r15 = r3.overlay;
            r3 = [];
            r3[0] = r15;
            r3[1] = r6;
            r0 = 7;
            r5[r0] = r6;
            r0 = 8;
            r5[r0] = r3;
            r7 = r3;
          case 373:
            r3 = r5[9];
            if (!(r3 === r14)) { block = 435; continue; }
            r3 = r5[10];
            if (!(r3 === r13)) { block = 435; continue; }
            r3 = r5[11];
            if (!(r3 === r12)) { block = 435; continue; }
            r3 = r5[12];
            if (!(r3 === r11)) { block = 435; continue; }
            r3 = r5[13];
            if (!(r3 === r10)) { block = 435; continue; }
            r3 = r5[14];
            if (!(r3 === r9)) { block = 435; continue; }
            r3 = r5[15];
            if (!(r3 === r8)) { block = 435; continue; }
            r6 = r5[16];
            block = 551; continue;
          case 435:
            r3 = r4[6];
            r16 = r3.jsx;
            r15 = r4[7];
            r3 = {cardShadow: false, title: null, left: null, onBack: null, center: null, right: null, actions: null, children: null};
            r3.title = r8;
            r3.left = r11;
            r3.onBack = r10;
            r3.center = r13;
            r3.right = r9;
            r3.actions = r14;
            r3.children = r12;
            r3 = Reflect.apply(r16, r1, [r15, r3]);
            r0 = 9;
            r5[r0] = r14;
            r0 = 10;
            r5[r0] = r13;
            r0 = 11;
            r5[r0] = r12;
            r0 = 12;
            r5[r0] = r11;
            r0 = 13;
            r5[r0] = r10;
            r0 = 14;
            r5[r0] = r9;
            r0 = 15;
            r5[r0] = r8;
            r0 = 16;
            r5[r0] = r3;
            r6 = r3;
          case 551:
            r3 = r5[17];
            if (!(r3 === r7)) { block = 573; continue; }
            r3 = r5[18];
            if (!(r3 === r6)) { block = 573; continue; }
            r3 = r5[19];
            block = 640; continue;
          case 573:
            r8 = r4[6];
            r9 = r8.jsx;
            r4 = r4[4];
            r4 = r4.default;
            r8 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 17;
            r5[r0] = r7;
            r0 = 18;
            r5[r0] = r6;
            r0 = 19;
            r5[r0] = r4;
            r3 = r4;
          case 640:
            return r3;
        }
      }
    }, env);
  }

  // F16301 · _temp
  function make16301(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      return value4.resetOverlaySwipe;
    }, env);
  }

  // F26807 · t1
  function make26807(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r1 = r1[0];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r2 = env.p;
      r1 = H.scope(r2);
      r3 = r2[0];
      r2 = r2[1];
      r4 = r2[11];
      r4 = Reflect.apply(r3, r0, [r4]);
      r5 = r4.registerBackSurface;
      r4 = r2[10];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.EDGE_SWIPE_OVERLAY;
      r4 = Reflect.apply(r5, r0, [r4]);
      r1[0] = r4;
      r2 = r2[11];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.refreshSystemBack;
      r2 = Reflect.apply(r2, r0, []);
      r1 = make33916(r1);
      return r1;
    }, env);
  }

  // F26808 · t3
  function make26808(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[0];
      if (!(r1)) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[10];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.resetOverlaySwipe;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33916
  function make33916(env) {
    return H.capture(function fn33916() {
      const value = env[0];
      value();
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_refreshSystemBack = value5.refreshSystemBack;
      get_refreshSystemBack();
      return void 0;
    }, env);
  }

  return make2340(void 0);
};

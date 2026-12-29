// Metro 1278 · useScreenTransition
module.exports = function(H) {
  // F1279
  function make1279(env) {
    return H.capture(function module1278(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make9797(scope);
      scope[10] = make9798(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ScreenLayer = make9796(scope);
      exports.useScreenTransition = make9795(scope);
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
      const get_createContext = value4.createContext;
      const value10 = get_createContext(null);
      scope[6] = value10;
      scope[7] = false;
      const value11 = {code: "(function ScreenLayerTsx1(){let[swipe,token,revealV,shell,activeV,progress,direction]=this.__closure;const owned=swipe.owner.value===token;const fading=owned&&swipe.fade.value>0.5;const dragX=owned&&!fading?swipe.x.value:0;const revealOn=revealV.value>0.5&&swipe.owner.value>=0;const revealAlpha=revealOn?swipe.fade.value>0.5?1:swipe.progress.value:0;if(shell){return{opacity:activeV.value>0.5?fading?1-swipe.progress.value:1:revealAlpha,transform:[{translateX:dragX}]};}const missing=1-progress.value;return{opacity:activeV.value>0.5?progress.value*(fading?1-swipe.progress.value:1):revealAlpha,transform:[{translateX:missing*26*direction+dragX},{translateY:missing*10},{scale:1-missing*0.012}]};})"};
      scope[8] = value11;
      return void 0;
    }, env);
  }

  // F9795 · useScreenTransition
  function make9795(env) {
    return H.capture(function useScreenTransition() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[6];
      return get_useContext(value2);
    }, env);
  }

  // F9796 · ScreenLayer
  function make9796(env) {
    return H.capture(function ScreenLayer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r25 = H.scope(env);
            r11 = arg1;
            r14 = r8[0];
            r7 = r8[1];
            r9 = r7[5];
            r5 = void 0;
            r9 = Reflect.apply(r14, r5, [r9]);
            r9 = r9.c;
            r0 = 42;
            r9 = Reflect.apply(r9, r5, [r0]);
            r19 = r11.active;
            r25[0] = r19;
            r16 = r11.direction;
            r27 = r11.enabled;
            r25[1] = r27;
            r20 = r11.backgroundColor;
            r13 = r11.shell;
            r30 = r11.reveal;
            r25[2] = r30;
            r10 = r11.backTarget;
            r18 = r11.children;
            r29 = true;
            if (r10 === r5) { block = 107; continue; }
            r29 = r10;
          case 107:
            r25[3] = r29;
            r17 = r8[2];
            r11 = r17.useState;
            r10 = r8[10];
            r12 = Reflect.apply(r11, r5, [r10]);
            r10 = r12;
            r11 = H.begin(r10);
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r10 = r11;
            r4 = r10 === r5;
            r10 = void 0;
            if (r4) { block = 154; continue; }
            r10 = r12;
          case 154:
            if (r4) { block = 160; continue; }
            H.close(r11, false);
          case 160:
            r23 = r19;
            if (!r19) { block = 169; continue; }
            r23 = !r10;
          case 169:
            if (!r23) { block = 175; continue; }
            r23 = r27;
          case 175:
            r11 = r8[4];
            r10 = r11.useSharedValue;
            r0 = 0;
            r1 = 0;
            if (r23) { block = 202; continue; }
            r2 = 0;
            if (!r19) { block = 199; continue; }
            r2 = 1;
          case 199:
            r1 = r2;
          case 202:
            r15 = Reflect.apply(r10, r5, [r1]);
            r25[4] = r15;
            r10 = r11.useSharedValue;
            r1 = 0;
            if (!r19) { block = 224; continue; }
            r1 = 1;
          case 224:
            r10 = Reflect.apply(r10, r5, [r1]);
            r25[5] = r10;
            r12 = r11.useSharedValue;
            r1 = 0;
            if (!r30) { block = 246; continue; }
            r1 = 1;
          case 246:
            r22 = Reflect.apply(r12, r5, [r1]);
            r25[6] = r22;
            r21 = r17.useRef;
            r12 = r19;
            if (!r12) { block = 269; continue; }
            r12 = !r23;
          case 269:
            r12 = Reflect.apply(r21, r5, [r12]);
            r25[7] = r12;
            r21 = r17.useState;
            r12 = r8[9];
            r23 = Reflect.apply(r21, r5, [r12]);
            r12 = r23;
            r21 = H.begin(r12);
            step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
            r12 = r21;
            r4 = r12 === r5;
            r12 = void 0;
            if (r4) { block = 317; continue; }
            r12 = r23;
          case 317:
            r25[8] = r12;
            if (r4) { block = 327; continue; }
            H.close(r21, false);
          case 327:
            r21 = r7[6];
            r21 = Reflect.apply(r14, r5, [r21]);
            r21 = r21.edgeSwipeState;
            r23 = Reflect.apply(r21, r5, []);
            r21 = r9[0];
            if (!(r21 === r19)) { block = 372; continue; }
            r21 = r9[1];
            if (!(r21 === r10)) { block = 372; continue; }
            r26 = r9[2];
            r24 = r9[3];
            block = 420; continue;
          case 372:
            r21 = make22190(r25);
            r28 = [];
            r28[0] = r19;
            r28[1] = r10;
            r9[r0] = r19;
            r0 = 1;
            r9[r0] = r10;
            r0 = 2;
            r9[r0] = r21;
            r0 = 3;
            r9[r0] = r28;
            r24 = r28;
            r26 = r21;
          case 420:
            r21 = r17.useEffect;
            r21 = Reflect.apply(r21, r5, [r26, r24]);
            r21 = r9[4];
            if (!(r21 === r30)) { block = 457; continue; }
            r21 = r9[5];
            if (!(r21 === r22)) { block = 457; continue; }
            r26 = r9[6];
            r24 = r9[7];
            block = 508; continue;
          case 457:
            r21 = make22191(r25);
            r28 = [];
            r28[0] = r30;
            r28[1] = r22;
            r0 = 4;
            r9[r0] = r30;
            r0 = 5;
            r9[r0] = r22;
            r0 = 6;
            r9[r0] = r21;
            r0 = 7;
            r9[r0] = r28;
            r24 = r28;
            r26 = r21;
          case 508:
            r21 = r17.useEffect;
            r21 = Reflect.apply(r21, r5, [r26, r24]);
            r21 = r9[8];
            if (!(r21 === r19)) { block = 553; continue; }
            r21 = r9[9];
            if (!(r21 === r29)) { block = 553; continue; }
            r21 = r9[10];
            if (!(r21 === r12)) { block = 553; continue; }
            r26 = r9[11];
            r24 = r9[12];
            block = 615; continue;
          case 553:
            r21 = make22192(r25);
            r28 = [];
            r28[0] = r19;
            r28[1] = r29;
            r28[2] = r12;
            r0 = 8;
            r9[r0] = r19;
            r0 = 9;
            r9[r0] = r29;
            r0 = 10;
            r9[r0] = r12;
            r0 = 11;
            r9[r0] = r21;
            r0 = 12;
            r9[r0] = r28;
            r24 = r28;
            r26 = r21;
          case 615:
            r21 = r17.useEffect;
            r21 = Reflect.apply(r21, r5, [r26, r24]);
            r21 = r9[13];
            if (!(r21 === r19)) { block = 660; continue; }
            r21 = r9[14];
            if (!(r21 === r27)) { block = 660; continue; }
            r21 = r9[15];
            if (!(r21 === r15)) { block = 660; continue; }
            r24 = r9[16];
            r21 = r9[17];
            block = 722; continue;
          case 660:
            r25 = make22193(r25);
            r26 = [];
            r26[0] = r19;
            r26[1] = r27;
            r26[2] = r15;
            r0 = 13;
            r9[r0] = r19;
            r0 = 14;
            r9[r0] = r27;
            r0 = 15;
            r9[r0] = r15;
            r0 = 16;
            r9[r0] = r25;
            r0 = 17;
            r9[r0] = r26;
            r21 = r26;
            r24 = r25;
          case 722:
            r17 = r17.useEffect;
            r17 = Reflect.apply(r17, r5, [r24, r21]);
            r17 = r11.useAnimatedStyle;
            r24 = r8[8];
            r21 = [];
            r21[0] = r24;
            r21[1] = r23;
            r21[2] = r12;
            r21[3] = r22;
            r21[4] = r13;
            r21[5] = r10;
            r21[6] = r15;
            r21[7] = r16;
            r10 = H.scope(null);
            r10[0] = r5;
            r10[1] = r5;
            r10[2] = r5;
            r10[3] = r5;
            r10[4] = r5;
            r10[5] = r5;
            r10[6] = r5;
            r30 = r21;
            r22 = H.begin(r30);
            r21 = r30;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r21 = r22;
            r4 = r21 === r5;
            r21 = void 0;
            if (r4) { block = 841; continue; }
            r21 = r23;
          case 841:
            r29 = void 0;
            if (r4) { block = 874; continue; }
            r23 = r30;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r24 = r22;
            r6 = r24 === r5;
            r29 = void 0;
            r4 = r6;
            if (r6) { block = 874; continue; }
            r29 = r23;
            r4 = r6;
          case 874:
            r10[0] = r29;
            r28 = void 0;
            if (r4) { block = 911; continue; }
            r23 = r30;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r24 = r22;
            r6 = r24 === r5;
            r28 = void 0;
            r4 = r6;
            if (r6) { block = 911; continue; }
            r28 = r23;
            r4 = r6;
          case 911:
            r10[1] = r28;
            r27 = void 0;
            if (r4) { block = 948; continue; }
            r23 = r30;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r24 = r22;
            r6 = r24 === r5;
            r27 = void 0;
            r4 = r6;
            if (r6) { block = 948; continue; }
            r27 = r23;
            r4 = r6;
          case 948:
            r10[2] = r27;
            r26 = void 0;
            if (r4) { block = 985; continue; }
            r23 = r30;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r24 = r22;
            r6 = r24 === r5;
            r26 = void 0;
            r4 = r6;
            if (r6) { block = 985; continue; }
            r26 = r23;
            r4 = r6;
          case 985:
            r10[3] = r26;
            r25 = void 0;
            if (r4) { block = 1022; continue; }
            r23 = r30;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r24 = r22;
            r6 = r24 === r5;
            r25 = void 0;
            r4 = r6;
            if (r6) { block = 1022; continue; }
            r25 = r23;
            r4 = r6;
          case 1022:
            r10[4] = r25;
            r24 = void 0;
            if (r4) { block = 1059; continue; }
            r23 = r30;
            step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
            r31 = r22;
            r6 = r31 === r5;
            r24 = void 0;
            r4 = r6;
            if (r6) { block = 1059; continue; }
            r24 = r23;
            r4 = r6;
          case 1059:
            r10[5] = r24;
            r23 = void 0;
            if (r4) { block = 1093; continue; }
            step = H.next(r22); if (step) { r30 = step.value; } else { r22 = r30 = void 0; };
            r31 = r22;
            r6 = r31 === r5;
            r23 = void 0;
            r4 = r6;
            if (r6) { block = 1093; continue; }
            r23 = r30;
            r4 = r6;
          case 1093:
            r10[6] = r23;
            if (r4) { block = 1103; continue; }
            H.close(r22, false);
          case 1103:
            r10 = make31557(r10);
            r22 = [];
            r22[0] = r29;
            r22[1] = r28;
            r22[2] = r27;
            r22[3] = r26;
            r22[4] = r25;
            r22[5] = r24;
            r22[6] = r23;
            r10.__closure = r22;
            r0 = 17322000511346.0;
            r10.__workletHash = r0;
            r10.__initData = r21;
            r21 = Reflect.apply(r17, r5, [r10]);
            r10 = r9[18];
            if (!(r10 === r19)) { block = 1214; continue; }
            r10 = r9[19];
            if (!(r10 === r21)) { block = 1214; continue; }
            r10 = r9[20];
            if (!(r10 === r20)) { block = 1214; continue; }
            r10 = r9[21];
            if (!(r10 === r13)) { block = 1214; continue; }
            r17 = r9[22];
            block = 1344; continue;
          case 1214:
            r10 = r8[3];
            r10 = r10.StyleSheet;
            r10 = r10.absoluteFill;
            r22 = [];
            r22[0] = r10;
            if (r13) { block = 1276; continue; }
            r0 = 1;
            if (!r19) { block = 1249; continue; }
            r0 = 2;
          case 1249:
            r10 = {zIndex: null, backgroundColor: null};
            r10.zIndex = r0;
            r10.backgroundColor = r20;
            r22[1] = r10;
            r22[2] = r21;
            r10 = r22;
            block = 1306; continue;
          case 1276:
            r0 = 1;
            if (!r19) { block = 1285; continue; }
            r0 = 2;
          case 1285:
            r23 = {zIndex: null};
            r23.zIndex = r0;
            r22[1] = r23;
            r22[2] = r21;
            r10 = r22;
          case 1306:
            r0 = 18;
            r9[r0] = r19;
            r0 = 19;
            r9[r0] = r21;
            r0 = 20;
            r9[r0] = r20;
            r0 = 21;
            r9[r0] = r13;
            r0 = 22;
            r9[r0] = r10;
            r17 = r10;
          case 1344:
            r10 = r9[23];
            if (!(r10 === r16)) { block = 1366; continue; }
            r10 = r9[24];
            if (!(r10 === r15)) { block = 1366; continue; }
            r10 = r9[25];
            block = 1404; continue;
          case 1366:
            r13 = {progress: null, direction: null};
            r13.progress = r15;
            r13.direction = r16;
            r0 = 23;
            r9[r0] = r16;
            r0 = 24;
            r9[r0] = r15;
            r0 = 25;
            r9[r0] = r13;
            r10 = r13;
          case 1404:
            r16 = "none";
            if (!r19) { block = 1415; continue; }
            r16 = "auto";
          case 1415:
            r13 = r9[26];
            if (!(r13 === r19)) { block = 1437; continue; }
            r13 = r9[27];
            if (!(r13 === r18)) { block = 1437; continue; }
            r13 = r9[28];
            block = 1505; continue;
          case 1437:
            r15 = r8[5];
            r21 = r15.jsx;
            r15 = r7[9];
            r15 = Reflect.apply(r14, r5, [r15]);
            r20 = r15.PageVisibleProvider;
            r15 = {visible: null, children: null};
            r15.visible = r19;
            r15.children = r18;
            r15 = Reflect.apply(r21, r5, [r20, r15]);
            r0 = 26;
            r9[r0] = r19;
            r0 = 27;
            r9[r0] = r18;
            r0 = 28;
            r9[r0] = r15;
            r13 = r15;
          case 1505:
            r15 = r9[29];
            if (!(r15 === r17)) { block = 1535; continue; }
            r15 = r9[30];
            if (!(r15 === r16)) { block = 1535; continue; }
            r15 = r9[31];
            if (!(r15 === r13)) { block = 1535; continue; }
            r15 = r9[32];
            block = 1613; continue;
          case 1535:
            r18 = r8[5];
            r19 = r18.jsx;
            r11 = r11.default;
            r18 = r11.View;
            r11 = {pointerEvents: null, style: null, children: null};
            r11.pointerEvents = r16;
            r11.style = r17;
            r11.children = r13;
            r11 = Reflect.apply(r19, r5, [r18, r11]);
            r0 = 29;
            r9[r0] = r17;
            r0 = 30;
            r9[r0] = r16;
            r0 = 31;
            r9[r0] = r13;
            r0 = 32;
            r9[r0] = r11;
            r15 = r11;
          case 1613:
            r11 = r9[33];
            if (!(r11 === r15)) { block = 1635; continue; }
            r11 = r9[34];
            if (!(r11 === r12)) { block = 1635; continue; }
            r13 = r9[35];
            block = 1709; continue;
          case 1635:
            r11 = r8[5];
            r17 = r11.jsx;
            r11 = r7[6];
            r11 = Reflect.apply(r14, r5, [r11]);
            r11 = r11.FadeSurfaceContext;
            r16 = r11.Provider;
            r11 = {value: null, children: null};
            r11.value = r12;
            r11.children = r15;
            r11 = Reflect.apply(r17, r5, [r16, r11]);
            r0 = 33;
            r9[r0] = r15;
            r0 = 34;
            r9[r0] = r12;
            r0 = 35;
            r9[r0] = r11;
            r13 = r11;
          case 1709:
            r11 = r9[36];
            if (!(r11 === r13)) { block = 1731; continue; }
            r11 = r9[37];
            if (!(r11 === r12)) { block = 1731; continue; }
            r11 = r9[38];
            block = 1805; continue;
          case 1731:
            r15 = r8[5];
            r15 = r15.jsx;
            r7 = r7[6];
            r7 = Reflect.apply(r14, r5, [r7]);
            r7 = r7.EdgeBackSurfaceContext;
            r14 = r7.Provider;
            r7 = {value: null, children: null};
            r7.value = r12;
            r7.children = r13;
            r7 = Reflect.apply(r15, r5, [r14, r7]);
            r0 = 36;
            r9[r0] = r13;
            r0 = 37;
            r9[r0] = r12;
            r0 = 38;
            r9[r0] = r7;
            r11 = r7;
          case 1805:
            r7 = r9[39];
            if (!(r7 === r11)) { block = 1827; continue; }
            r7 = r9[40];
            if (!(r7 === r10)) { block = 1827; continue; }
            r7 = r9[41];
            block = 1890; continue;
          case 1827:
            r12 = r8[5];
            r13 = r12.jsx;
            r8 = r8[6];
            r12 = r8.Provider;
            r8 = {value: null, children: null};
            r8.value = r10;
            r8.children = r11;
            r8 = Reflect.apply(r13, r5, [r12, r8]);
            r0 = 39;
            r9[r0] = r11;
            r0 = 40;
            r9[r0] = r10;
            r0 = 41;
            r9[r0] = r8;
            r7 = r8;
          case 1890:
            return r7;
        }
      }
    }, env);
  }

  // F9797 · _temp2
  function make9797(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_nextEdgeSwipeToken = value4.nextEdgeSwipeToken;
      return get_nextEdgeSwipeToken();
    }, env);
  }

  // F9798 · _temp
  function make9798(env) {
    return H.capture(function _temp() {
      const value = env[7];
      env[7] = true;
      return !value;
    }, env);
  }

  // F22190 · t2
  function make22190(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r3 = r4[5];
      r4 = r4[0];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F22191 · t4
  function make22191(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r3 = r4[6];
      r4 = r4[2];
      r0 = 0;
      if (r4) {
        r0 = 1;
      }
      r3.value = r0;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F22192 · t6
  function make22192(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r1 = r4[0];
            if (!r1) { block = 17; continue; }
            r1 = r4[3];
            if (r1) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r2 = env.p;
            r1 = H.scope(r2);
            r3 = r2[0];
            r2 = r2[1];
            r5 = r2[7];
            r0 = void 0;
            r5 = Reflect.apply(r3, r0, [r5]);
            r5 = r5.registerBackSurface;
            r4 = r4[8];
            r4 = Reflect.apply(r5, r0, [r4]);
            r1[0] = r4;
            r2 = r2[7];
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.refreshSystemBack;
            r2 = Reflect.apply(r2, r0, []);
            r1 = make31556(r1);
            return r1;
        }
      }
    }, env);
  }

  // F22193 · t8
  function make22193(env) {
    return H.capture(function t8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = r3[0];
      if (!(r4)) {
        r4 = r3[7];
        r1 = false;
        r4.current = r1;
        r4 = r3[4];
        r0 = 0;
        r4.value = r0;
        r1 = void 0;
        return r1;
      }
      r7 = env.p;
      r8 = r7[0];
      r5 = r7[1];
      r4 = r5[6];
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.consumeSwipePop;
      r6 = Reflect.apply(r4, r1, []);
      r4 = r3[7];
      r9 = r4.current;
      if (!(r9)) {
        r9 = r3[1];
        if (r9) {
          if (!(r6)) {
            r2 = true;
            r4.current = r2;
            r6 = r3[4];
            r7 = r7[4];
            r7 = r7.withSpring;
            r5 = r5[8];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.SPRING;
            r5 = r5.page;
            r0 = 1;
            r5 = Reflect.apply(r7, r1, [r0, r5]);
            r6.value = r5;
            return r1;
          }
        }
      }
      r2 = true;
      r4.current = r2;
      r3 = r3[4];
      r0 = 1;
      r3.value = r0;
      return r1;
    }, env);
  }

  // F31556
  function make31556(env) {
    return H.capture(function fn31556() {
      const value = env[0];
      value();
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[7];
      const value5 = value2(value4);
      const get_refreshSystemBack = value5.refreshSystemBack;
      get_refreshSystemBack();
      return void 0;
    }, env);
  }

  // F31557 · ScreenLayerTsx1
  function make31557(env) {
    return H.capture(function ScreenLayerTsx1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r12 = env;
      r11 = r12[0];
      r8 = r11.owner;
      r9 = r8.value;
      r8 = r12[1];
      r5 = r9 === r8;
      r6 = r5;
      if (r6) {
        r8 = r11.fade;
        r8 = r8.value;
        r1 = 0.5;
        r6 = r8 > r1;
      }
      r10 = 0;
      r9 = 0;
      if (r5) {
        r9 = 0;
        if (!(r6)) {
          r8 = r11.x;
          r9 = r8.value;
        }
      }
      r8 = r12[2];
      r8 = r8.value;
      r1 = 0.5;
      r5 = r8 > r1;
      if (r5) {
        r8 = r11.owner;
        r8 = r8.value;
        r5 = r8 >= r10;
      }
      r10 = 0;
      if (r5) {
        r8 = r11.fade;
        r8 = r8.value;
        r5 = r8 > r1;
        r8 = 1;
        if (!(r5)) {
          r13 = r11.progress;
          r8 = r13.value;
        }
        r10 = r8;
      }
      r13 = r12[3];
      r8 = {opacity: null, transform: null};
      if (!(r13)) {
        r14 = r12[5];
        r13 = r14.value;
        r2 = 1;
        r3 = r2 - r13;
        r13 = r12[4];
        r15 = r13.value;
        r13 = r10;
        if (!(!(r15 > r1))) {
          r14 = r14.value;
          r0 = r2;
          if (r6) {
            r15 = r11.progress;
            r15 = r15.value;
            r0 = r2 - r15;
          }
          r13 = r14 * r0;
        }
        r8.opacity = r13;
        r14 = {translateX: null};
        r13 = r12[6];
        r0 = 26;
        r0 = r3 * r0;
        r0 = r0 * r13;
        r13 = r0 + r9;
        r14.translateX = r13;
        r13 = [];
        r13[0] = r14;
        r14 = {translateY: null};
        r0 = 10;
        r0 = r3 * r0;
        r14.translateY = r0;
        r13[1] = r14;
        r14 = {scale: null};
        r0 = 0.012;
        r0 = r3 * r0;
        r0 = r2 - r0;
        r14.scale = r0;
        r13[2] = r14;
        r8.transform = r13;
        return r8;
      }
      r12 = r12[4];
      r12 = r12.value;
      if (!(!(r12 > r1))) {
        r0 = 1;
        r1 = r0;
        if (r6) {
          r11 = r11.progress;
          r11 = r11.value;
          r1 = r0 - r11;
        }
        r10 = r1;
      }
      r8.opacity = r10;
      r10 = {translateX: null};
      r10.translateX = r9;
      r9 = [];
      r9[0] = r10;
      r8.transform = r9;
      return r8;
    }, env);
  }

  return make1279(void 0);
};

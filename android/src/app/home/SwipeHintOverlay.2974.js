// Metro 2974 · SwipeHintOverlay
module.exports = function(H) {
  // F2975
  function make2975(env) {
    return H.capture(function module2974(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SWIPE_HINT_TOTAL_MS = void 0;
      exports.SwipeHintOverlay = make19035(scope);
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[8] = 2;
      scope[9] = 280;
      scope[10] = 340;
      scope[11] = 2600;
      exports.SWIPE_HINT_TOTAL_MS = 5820;
      scope[12] = 5820;
      scope[13] = 72;
      const value16 = {code: "(function SwipeHintOverlayTsx1(){let[enter]=this.__closure;return{opacity:enter.value};})"};
      scope[14] = value16;
      const value17 = {code: "(function SwipeHintOverlayTsx2(){let[enter,interpolate,phase,Extrapolation]=this.__closure;return{opacity:enter.value*interpolate(phase.value,[0,0.3,0.42,0.5],[0,1,1,0],Extrapolation.CLAMP)*0.9};})"};
      scope[15] = value17;
      const value18 = {code: "(function SwipeHintOverlayTsx3(){let[enter,interpolate,phase,Extrapolation]=this.__closure;return{opacity:enter.value*interpolate(phase.value,[0.5,0.8,0.92,1],[0,1,1,0],Extrapolation.CLAMP)*0.9};})"};
      scope[16] = value18;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {root: null, edge: null, edgeLeft: null, edgeRight: null, caption: null};
      const value20 = {alignItems: "center", justifyContent: "center"};
      value19.root = value20;
      const value21 = {position: "absolute", top: 0, bottom: 0};
      value19.edge = value21;
      const value22 = {left: 0};
      value19.edgeLeft = value22;
      const value23 = {right: 0};
      value19.edgeRight = value23;
      const value24 = {position: "absolute", bottom: "16%", fontSize: 14, fontWeight: "600"};
      value19.caption = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[17] = value25;
      return void 0;
    }, env);
  }

  // F19035 · SwipeHintOverlay
  function make19035(env) {
    return H.capture(function SwipeHintOverlay(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r7 = H.scope(env);
            r5 = r11[0];
            r4 = r11[1];
            r6 = r4[8];
            r2 = void 0;
            r6 = Reflect.apply(r5, r2, [r6]);
            r6 = r6.c;
            r0 = 45;
            r6 = Reflect.apply(r6, r2, [r0]);
            r8 = arg1;
            r17 = r8.onDone;
            r7[0] = r17;
            r8 = r4[9];
            r8 = Reflect.apply(r5, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r12 = r8.colors;
            r4 = r4[10];
            r4 = Reflect.apply(r5, r2, [r4]);
            r4 = r4.useT;
            r9 = Reflect.apply(r4, r2, []);
            r4 = r11[3];
            r5 = r4.useWindowDimensions;
            r5 = Reflect.apply(r5, r2, []);
            r16 = r5.height;
            r5 = r11[4];
            r8 = r5.useSharedValue;
            r0 = 0;
            r8 = Reflect.apply(r8, r2, [r0]);
            r7[1] = r8;
            r10 = r5.useSharedValue;
            r15 = Reflect.apply(r10, r2, [r0]);
            r7[2] = r15;
            r10 = r6[0];
            if (!(r10 === r15)) { block = 179; continue; }
            r10 = r6[1];
            if (!(r10 === r17)) { block = 179; continue; }
            r10 = r6[2];
            if (!(r10 === r8)) { block = 179; continue; }
            r13 = r6[3];
            r10 = r6[4];
            block = 238; continue;
          case 179:
            r7 = make29961(r7);
            r14 = [];
            r14[0] = r15;
            r14[1] = r17;
            r14[2] = r8;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r17;
            r0 = 2;
            r6[r0] = r8;
            r0 = 3;
            r6[r0] = r7;
            r0 = 4;
            r6[r0] = r14;
            r10 = r14;
            r13 = r7;
          case 238:
            r7 = r11[2];
            r7 = r7.useEffect;
            r7 = Reflect.apply(r7, r2, [r13, r10]);
            r10 = r5.useAnimatedStyle;
            r7 = r11[14];
            r13 = [];
            r13[0] = r7;
            r13[1] = r15;
            r7 = H.scope(null);
            r7[0] = r2;
            r18 = r13;
            r14 = H.begin(r18);
            r13 = r18;
            step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
            r13 = r14;
            r1 = r13 === r2;
            r13 = void 0;
            if (r1) { block = 313; continue; }
            r13 = r17;
          case 313:
            r17 = void 0;
            if (r1) { block = 343; continue; }
            step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
            r19 = r14;
            r3 = r19 === r2;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 343; continue; }
            r17 = r18;
            r1 = r3;
          case 343:
            r7[0] = r17;
            if (r1) { block = 353; continue; }
            H.close(r14, false);
          case 353:
            r7 = make35645(r7);
            r14 = [];
            r14[0] = r17;
            r7.__closure = r14;
            r0 = 5327611961729.0;
            r7.__workletHash = r0;
            r7.__initData = r13;
            r13 = Reflect.apply(r10, r2, [r7]);
            r10 = r5.useAnimatedStyle;
            r7 = r11[15];
            r14 = [];
            r14[0] = r7;
            r14[1] = r15;
            r7 = r5.interpolate;
            r14[2] = r7;
            r14[3] = r8;
            r7 = r5.Extrapolation;
            r14[4] = r7;
            r7 = H.scope(null);
            r7[0] = r2;
            r7[1] = r2;
            r7[2] = r2;
            r7[3] = r2;
            r22 = r14;
            r17 = H.begin(r22);
            r14 = r22;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r14 = r17;
            r1 = r14 === r2;
            r14 = void 0;
            if (r1) { block = 495; continue; }
            r14 = r18;
          case 495:
            r21 = void 0;
            if (r1) { block = 528; continue; }
            r18 = r22;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r3 = r19 === r2;
            r21 = void 0;
            r1 = r3;
            if (r3) { block = 528; continue; }
            r21 = r18;
            r1 = r3;
          case 528:
            r7[0] = r21;
            r20 = void 0;
            if (r1) { block = 565; continue; }
            r18 = r22;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r3 = r19 === r2;
            r20 = void 0;
            r1 = r3;
            if (r3) { block = 565; continue; }
            r20 = r18;
            r1 = r3;
          case 565:
            r7[1] = r20;
            r19 = void 0;
            if (r1) { block = 602; continue; }
            r18 = r22;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r23 = r17;
            r3 = r23 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 602; continue; }
            r19 = r18;
            r1 = r3;
          case 602:
            r7[2] = r19;
            r18 = void 0;
            if (r1) { block = 636; continue; }
            step = H.next(r17); if (step) { r22 = step.value; } else { r17 = r22 = void 0; };
            r23 = r17;
            r3 = r23 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 636; continue; }
            r18 = r22;
            r1 = r3;
          case 636:
            r7[3] = r18;
            if (r1) { block = 646; continue; }
            H.close(r17, false);
          case 646:
            r7 = make35646(r7);
            r17 = [];
            r17[0] = r21;
            r17[1] = r20;
            r17[2] = r19;
            r17[3] = r18;
            r7.__closure = r17;
            r0 = 1939672215506.0;
            r7.__workletHash = r0;
            r7.__initData = r14;
            r7 = Reflect.apply(r10, r2, [r7]);
            r10 = r5.useAnimatedStyle;
            r17 = r11[16];
            r14 = [];
            r14[0] = r17;
            r14[1] = r15;
            r15 = r5.interpolate;
            r14[2] = r15;
            r14[3] = r8;
            r8 = r5.Extrapolation;
            r14[4] = r8;
            r8 = H.scope(null);
            r8[0] = r2;
            r8[1] = r2;
            r8[2] = r2;
            r8[3] = r2;
            r21 = r14;
            r15 = H.begin(r21);
            r14 = r21;
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r14 = r15;
            r1 = r14 === r2;
            r14 = void 0;
            if (r1) { block = 800; continue; }
            r14 = r17;
          case 800:
            r20 = void 0;
            if (r1) { block = 833; continue; }
            r17 = r21;
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r3 = r18 === r2;
            r20 = void 0;
            r1 = r3;
            if (r3) { block = 833; continue; }
            r20 = r17;
            r1 = r3;
          case 833:
            r8[0] = r20;
            r19 = void 0;
            if (r1) { block = 870; continue; }
            r17 = r21;
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r3 = r18 === r2;
            r19 = void 0;
            r1 = r3;
            if (r3) { block = 870; continue; }
            r19 = r17;
            r1 = r3;
          case 870:
            r8[1] = r19;
            r18 = void 0;
            if (r1) { block = 907; continue; }
            r17 = r21;
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r22 = r15;
            r3 = r22 === r2;
            r18 = void 0;
            r1 = r3;
            if (r3) { block = 907; continue; }
            r18 = r17;
            r1 = r3;
          case 907:
            r8[2] = r18;
            r17 = void 0;
            if (r1) { block = 941; continue; }
            step = H.next(r15); if (step) { r21 = step.value; } else { r15 = r21 = void 0; };
            r22 = r15;
            r3 = r22 === r2;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 941; continue; }
            r17 = r21;
            r1 = r3;
          case 941:
            r8[3] = r17;
            if (r1) { block = 951; continue; }
            H.close(r15, false);
          case 951:
            r8 = make35647(r8);
            r15 = [];
            r15[0] = r20;
            r15[1] = r19;
            r15[2] = r18;
            r15[3] = r17;
            r8.__closure = r15;
            r0 = 10302743661524.0;
            r8.__workletHash = r0;
            r8.__initData = r14;
            r10 = Reflect.apply(r10, r2, [r8]);
            r8 = r6[5];
            if (!(r8 === r13)) { block = 1023; continue; }
            r8 = r6[6];
            block = 1077; continue;
          case 1023:
            r4 = r4.StyleSheet;
            r14 = r4.absoluteFill;
            r4 = [];
            r4[0] = r14;
            r14 = r11[17];
            r14 = r14.root;
            r4[1] = r14;
            r4[2] = r13;
            r0 = 5;
            r6[r0] = r13;
            r0 = 6;
            r6[r0] = r4;
            r8 = r4;
          case 1077:
            r4 = r6[7];
            if (!(r4 === r7)) { block = 1091; continue; }
            r14 = r6[8];
            block = 1140; continue;
          case 1091:
            r13 = r11[17];
            r15 = r13.edge;
            r4 = [];
            r4[0] = r15;
            r13 = r13.edgeLeft;
            r4[1] = r13;
            r4[2] = r7;
            r0 = 7;
            r6[r0] = r7;
            r0 = 8;
            r6[r0] = r4;
            r14 = r4;
          case 1140:
            r7 = r6[9];
            r4 = r12.accent;
            if (!(r7 === r4)) { block = 1162; continue; }
            r15 = r6[10];
            block = 1334; continue;
          case 1162:
            r22 = r11[7];
            r13 = r22.jsx;
            r21 = r11[5];
            r7 = r21.Defs;
            r4 = {children: null};
            r19 = r22.jsxs;
            r18 = r21.LinearGradient;
            r17 = {id: "dshSwipeShadeLeft", x1: "0", y1: "0", x2: "1", y2: "0", children: null};
            r24 = r22.jsx;
            r23 = r21.Stop;
            r20 = {offset: "0", stopColor: null, stopOpacity: "0.42"};
            r25 = r12.accent;
            r20.stopColor = r25;
            r23 = Reflect.apply(r24, r2, [r23, r20]);
            r20 = [];
            r20[0] = r23;
            r23 = r22.jsx;
            r22 = r21.Stop;
            r21 = {offset: "1", stopColor: null, stopOpacity: "0"};
            r24 = r12.accent;
            r21.stopColor = r24;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r20[1] = r21;
            r17.children = r20;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r4.children = r17;
            r4 = Reflect.apply(r13, r2, [r7, r4]);
            r7 = r12.accent;
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r4;
            r15 = r4;
          case 1334:
            r4 = r6[11];
            if (!(r4 === r16)) { block = 1348; continue; }
            r7 = r6[12];
            block = 1412; continue;
          case 1348:
            r4 = r11[7];
            r17 = r4.jsx;
            r4 = r11[5];
            r13 = r4.Rect;
            r4 = {x: 0, y: 0, width: null, height: null, fill: "url(#dshSwipeShadeLeft)"};
            r1 = r11[13];
            r4.width = r1;
            r4.height = r16;
            r4 = Reflect.apply(r17, r2, [r13, r4]);
            r0 = 11;
            r6[r0] = r16;
            r0 = 12;
            r6[r0] = r4;
            r7 = r4;
          case 1412:
            r4 = r6[13];
            if (!(r4 === r16)) { block = 1442; continue; }
            r4 = r6[14];
            if (!(r4 === r15)) { block = 1442; continue; }
            r4 = r6[15];
            if (!(r4 === r7)) { block = 1442; continue; }
            r13 = r6[16];
            block = 1535; continue;
          case 1442:
            r4 = r11[7];
            r18 = r4.jsxs;
            r4 = r11[5];
            r17 = r4.default;
            r4 = {width: null, height: null, children: null};
            r1 = r11[13];
            r4.width = r1;
            r4.height = r16;
            r19 = [];
            r19[0] = r15;
            r19[1] = r7;
            r4.children = r19;
            r4 = Reflect.apply(r18, r2, [r17, r4]);
            r0 = 13;
            r6[r0] = r16;
            r0 = 14;
            r6[r0] = r15;
            r0 = 15;
            r6[r0] = r7;
            r0 = 16;
            r6[r0] = r4;
            r13 = r4;
          case 1535:
            r4 = r6[17];
            if (!(r4 === r14)) { block = 1557; continue; }
            r4 = r6[18];
            if (!(r4 === r13)) { block = 1557; continue; }
            r7 = r6[19];
            block = 1620; continue;
          case 1557:
            r4 = r11[7];
            r17 = r4.jsx;
            r4 = r5.default;
            r15 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r14;
            r4.children = r13;
            r4 = Reflect.apply(r17, r2, [r15, r4]);
            r0 = 17;
            r6[r0] = r14;
            r0 = 18;
            r6[r0] = r13;
            r0 = 19;
            r6[r0] = r4;
            r7 = r4;
          case 1620:
            r4 = r6[20];
            if (!(r4 === r10)) { block = 1634; continue; }
            r13 = r6[21];
            block = 1683; continue;
          case 1634:
            r14 = r11[17];
            r15 = r14.edge;
            r4 = [];
            r4[0] = r15;
            r14 = r14.edgeRight;
            r4[1] = r14;
            r4[2] = r10;
            r0 = 20;
            r6[r0] = r10;
            r0 = 21;
            r6[r0] = r4;
            r13 = r4;
          case 1683:
            r10 = r6[22];
            r4 = r12.accent;
            if (!(r10 === r4)) { block = 1705; continue; }
            r15 = r6[23];
            block = 1877; continue;
          case 1705:
            r22 = r11[7];
            r14 = r22.jsx;
            r21 = r11[5];
            r10 = r21.Defs;
            r4 = {children: null};
            r19 = r22.jsxs;
            r18 = r21.LinearGradient;
            r17 = {id: "dshSwipeShadeRight", x1: "1", y1: "0", x2: "0", y2: "0", children: null};
            r24 = r22.jsx;
            r23 = r21.Stop;
            r20 = {offset: "0", stopColor: null, stopOpacity: "0.42"};
            r25 = r12.accent;
            r20.stopColor = r25;
            r23 = Reflect.apply(r24, r2, [r23, r20]);
            r20 = [];
            r20[0] = r23;
            r23 = r22.jsx;
            r22 = r21.Stop;
            r21 = {offset: "1", stopColor: null, stopOpacity: "0"};
            r24 = r12.accent;
            r21.stopColor = r24;
            r21 = Reflect.apply(r23, r2, [r22, r21]);
            r20[1] = r21;
            r17.children = r20;
            r17 = Reflect.apply(r19, r2, [r18, r17]);
            r4.children = r17;
            r4 = Reflect.apply(r14, r2, [r10, r4]);
            r10 = r12.accent;
            r0 = 22;
            r6[r0] = r10;
            r0 = 23;
            r6[r0] = r4;
            r15 = r4;
          case 1877:
            r4 = r6[24];
            if (!(r4 === r16)) { block = 1891; continue; }
            r10 = r6[25];
            block = 1955; continue;
          case 1891:
            r4 = r11[7];
            r17 = r4.jsx;
            r4 = r11[5];
            r14 = r4.Rect;
            r4 = {x: 0, y: 0, width: null, height: null, fill: "url(#dshSwipeShadeRight)"};
            r1 = r11[13];
            r4.width = r1;
            r4.height = r16;
            r4 = Reflect.apply(r17, r2, [r14, r4]);
            r0 = 24;
            r6[r0] = r16;
            r0 = 25;
            r6[r0] = r4;
            r10 = r4;
          case 1955:
            r4 = r6[26];
            if (!(r4 === r16)) { block = 1985; continue; }
            r4 = r6[27];
            if (!(r4 === r15)) { block = 1985; continue; }
            r4 = r6[28];
            if (!(r4 === r10)) { block = 1985; continue; }
            r14 = r6[29];
            block = 2078; continue;
          case 1985:
            r4 = r11[7];
            r18 = r4.jsxs;
            r4 = r11[5];
            r17 = r4.default;
            r4 = {width: null, height: null, children: null};
            r1 = r11[13];
            r4.width = r1;
            r4.height = r16;
            r19 = [];
            r19[0] = r15;
            r19[1] = r10;
            r4.children = r19;
            r4 = Reflect.apply(r18, r2, [r17, r4]);
            r0 = 26;
            r6[r0] = r16;
            r0 = 27;
            r6[r0] = r15;
            r0 = 28;
            r6[r0] = r10;
            r0 = 29;
            r6[r0] = r4;
            r14 = r4;
          case 2078:
            r4 = r6[30];
            if (!(r4 === r14)) { block = 2100; continue; }
            r4 = r6[31];
            if (!(r4 === r13)) { block = 2100; continue; }
            r10 = r6[32];
            block = 2163; continue;
          case 2100:
            r4 = r11[7];
            r16 = r4.jsx;
            r4 = r5.default;
            r15 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r13;
            r4.children = r14;
            r4 = Reflect.apply(r16, r2, [r15, r4]);
            r0 = 30;
            r6[r0] = r14;
            r0 = 31;
            r6[r0] = r13;
            r0 = 32;
            r6[r0] = r4;
            r10 = r4;
          case 2163:
            r13 = r6[33];
            r4 = r12.text;
            if (!(r13 === r4)) { block = 2182; continue; }
            r13 = r6[34];
            block = 2241; continue;
          case 2182:
            r4 = r11[17];
            r14 = r4.caption;
            r4 = [];
            r4[0] = r14;
            r14 = {color: null};
            r15 = r12.text;
            r14.color = r15;
            r4[1] = r14;
            r12 = r12.text;
            r0 = 33;
            r6[r0] = r12;
            r0 = 34;
            r6[r0] = r4;
            r13 = r4;
          case 2241:
            r4 = r6[35];
            if (!(r4 === r9)) { block = 2255; continue; }
            r12 = r6[36];
            block = 2281; continue;
          case 2255:
            r4 = "misc.swipeHint.openDrawer";
            r4 = Reflect.apply(r9, r2, [r4]);
            r0 = 35;
            r6[r0] = r9;
            r0 = 36;
            r6[r0] = r4;
            r12 = r4;
          case 2281:
            r4 = r6[37];
            if (!(r4 === r13)) { block = 2303; continue; }
            r4 = r6[38];
            if (!(r4 === r12)) { block = 2303; continue; }
            r9 = r6[39];
            block = 2365; continue;
          case 2303:
            r4 = r11[7];
            r15 = r4.jsx;
            r4 = r11[6];
            r14 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r13;
            r4.children = r12;
            r4 = Reflect.apply(r15, r2, [r14, r4]);
            r0 = 37;
            r6[r0] = r13;
            r0 = 38;
            r6[r0] = r12;
            r0 = 39;
            r6[r0] = r4;
            r9 = r4;
          case 2365:
            r4 = r6[40];
            if (!(r4 === r10)) { block = 2403; continue; }
            r4 = r6[41];
            if (!(r4 === r9)) { block = 2403; continue; }
            r4 = r6[42];
            if (!(r4 === r8)) { block = 2403; continue; }
            r4 = r6[43];
            if (!(r4 === r7)) { block = 2403; continue; }
            r4 = r6[44];
            block = 2500; continue;
          case 2403:
            r11 = r11[7];
            r12 = r11.jsxs;
            r5 = r5.default;
            r11 = r5.View;
            r5 = {style: null, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null};
            r5.style = r8;
            r13 = [];
            r13[0] = r7;
            r13[1] = r10;
            r13[2] = r9;
            r5.children = r13;
            r5 = Reflect.apply(r12, r2, [r11, r5]);
            r0 = 40;
            r6[r0] = r10;
            r0 = 41;
            r6[r0] = r9;
            r0 = 42;
            r6[r0] = r8;
            r0 = 43;
            r6[r0] = r7;
            r0 = 44;
            r6[r0] = r5;
            r4 = r5;
          case 2500:
            return r4;
        }
      }
    }, env);
  }

  // F29961 · t1
  function make29961(env) {
    return H.capture(function t1() {
      const scope = H.scope(env);
      const value = env[2];
      const get_p = env.p;
      const value2 = get_p[4];
      const get_withSequence = value2.withSequence;
      const get_withTiming = value2.withTiming;
      const value3 = {duration: null, easing: null};
      const value4 = get_p[9];
      value3.duration = value4;
      const get_Easing = value2.Easing;
      const get_out = get_Easing.out;
      const get_Easing2 = value2.Easing;
      const get_quad = get_Easing2.quad;
      const value5 = Reflect.apply(get_out, get_Easing, [get_quad]);
      value3.easing = value5;
      const value6 = get_withTiming(1, value3);
      const get_withDelay = value2.withDelay;
      const get_withTiming2 = value2.withTiming;
      const value7 = {duration: null, easing: null};
      const value8 = get_p[10];
      value7.duration = value8;
      const get_Easing3 = value2.Easing;
      const get_in = get_Easing3.in;
      const get_Easing4 = value2.Easing;
      const get_quad2 = get_Easing4.quad;
      const value9 = Reflect.apply(get_in, get_Easing3, [get_quad2]);
      value7.easing = value9;
      const value10 = get_withTiming2(0, value7);
      const value11 = get_withDelay(5200, value10);
      const value12 = get_withSequence(value6, value11);
      value.value = value12;
      const value13 = env[1];
      const get_withRepeat = value2.withRepeat;
      const get_withTiming3 = value2.withTiming;
      const value14 = {duration: null, easing: null};
      const value15 = get_p[11];
      value14.duration = value15;
      const get_Easing5 = value2.Easing;
      const get_linear = get_Easing5.linear;
      value14.easing = get_linear;
      const value16 = get_withTiming3(1, value14);
      const value17 = get_p[8];
      const value18 = get_withRepeat(value16, value17, false);
      value13.value = value18;
      const global_setTimeout = H.globalValue("setTimeout");
      const value19 = env[0];
      const value20 = get_p[12];
      const value21 = global_setTimeout(value19, value20);
      scope[0] = value21;
      return make35644(scope);
    }, env);
  }

  // F35644
  function make35644(env) {
    return H.capture(function fn35644() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      global_clearTimeout(value);
      const value2 = env.p.p;
      const value3 = value2[4];
      const get_cancelAnimation = value3.cancelAnimation;
      const get_p = env.p;
      const value4 = get_p[1];
      get_cancelAnimation(value4);
      const get_cancelAnimation2 = value3.cancelAnimation;
      const value5 = get_p[2];
      get_cancelAnimation2(value5);
      return void 0;
    }, env);
  }

  // F35645 · SwipeHintOverlayTsx1
  function make35645(env) {
    return H.capture(function SwipeHintOverlayTsx1() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      return value;
    }, env);
  }

  // F35646 · SwipeHintOverlayTsx2
  function make35646(env) {
    return H.capture(function SwipeHintOverlayTsx2() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const value4 = env[2];
      const get_value2 = value4.value;
      const value5 = env[3];
      const get_CLAMP = value5.CLAMP;
      const value6 = [0, 1, 1, 0];
      const value7 = [0, 0.3, 0.42, 0.5];
      const value8 = value3(get_value2, value7, value6, get_CLAMP);
      const value9 = get_value * value8;
      const get_9 = 0.9;
      const value10 = value9 * get_9;
      value.opacity = value10;
      return value;
    }, env);
  }

  // F35647 · SwipeHintOverlayTsx3
  function make35647(env) {
    return H.capture(function SwipeHintOverlayTsx3() {
      const value = {opacity: null};
      const value2 = env[0];
      const get_value = value2.value;
      const value3 = env[1];
      const value4 = env[2];
      const get_value2 = value4.value;
      const value5 = env[3];
      const get_CLAMP = value5.CLAMP;
      const value6 = [0, 1, 1, 0];
      const value7 = [0.5, 0.8, 0.92, 1];
      const value8 = value3(get_value2, value7, value6, get_CLAMP);
      const value9 = get_value * value8;
      const get_9 = 0.9;
      const value10 = value9 * get_9;
      value.opacity = value10;
      return value;
    }, env);
  }

  return make2975(void 0);
};

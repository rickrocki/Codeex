// Metro 2367 · StatusSlot
module.exports = function(H) {
  // F2368
  function make2368(env) {
    return H.capture(function module2367(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make16410(scope);
      scope[11] = make16411(scope);
      const fn_StatusSlot = make16412(scope);
      scope[12] = fn_StatusSlot;
      const fn_StatusGlyph = make16413(scope);
      scope[13] = fn_StatusGlyph;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.StatusGlyph = fn_StatusGlyph;
      exports.StatusSlot = fn_StatusSlot;
      exports.statusLegendLabelOf = make16414(void 0);
      exports.statusSlotRendererFor = make16415(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_default = imported3.default;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported3, [imported4]);
      scope[4] = value6;
      const value7 = dependencies[2];
      const imported5 = metroRequire(value7);
      const get_default2 = imported5.default;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default2, imported5, [imported6]);
      scope[5] = value9;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      scope[6] = imported7;
      scope[7] = 1500;
      const value11 = [];
      const value12 = {radius: 9.5, arc: 12, phase: 0, speed: 1, opacity: 0.28};
      value11[0] = value12;
      const value13 = {radius: 6.5, arc: 10, phase: 120, speed: 2, opacity: 0.55};
      value11[1] = value13;
      const value14 = {radius: 3.5, arc: 7, phase: 240, speed: 3, opacity: 0.9};
      value11[2] = value14;
      scope[8] = value11;
      const value15 = {code: "(function DrawerStatusSlotTsx1(){let[progress,speed,phase]=this.__closure;return{transform:[{rotate:progress.value*360*speed+phase+\"deg\"}]};})"};
      scope[9] = value15;
      const global_Map = H.globalValue("Map");
      const value16 = Reflect.construct(global_Map, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[14] = value17;
      const get_StyleSheet = imported2.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value18 = {statusSlot: null, completedDot: null, attentionDot: null, errorDot: null};
      const value19 = {width: 16, height: 20, alignItems: "center", justifyContent: "center"};
      value18.statusSlot = value19;
      const value20 = {width: 8, height: 8, borderRadius: 4};
      value18.completedDot = value20;
      const value21 = {width: 8, height: 8, borderRadius: 4};
      value18.attentionDot = value21;
      const value22 = {width: 8, height: 8, borderRadius: 4};
      value18.errorDot = value22;
      const value23 = Reflect.apply(get_create, get_StyleSheet, [value18]);
      scope[15] = value23;
      return void 0;
    }, env);
  }

  // F16410 · CascadeRing
  function make16410(env) {
    return H.capture(function CascadeRing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r7 = arg1;
            r8 = r11[0];
            r6 = r11[1];
            r6 = r6[6];
            r4 = void 0;
            r6 = Reflect.apply(r8, r4, [r6]);
            r6 = r6.c;
            r0 = 16;
            r8 = Reflect.apply(r6, r4, [r0]);
            r14 = r7.radius;
            r12 = r7.arc;
            r6 = r7.phase;
            r17 = r7.speed;
            r15 = r7.opacity;
            r13 = r7.size;
            r16 = r7.color;
            r18 = r7.progress;
            r7 = r11[5];
            r9 = r7.useAnimatedStyle;
            r19 = r11[9];
            r10 = [];
            r10[0] = r19;
            r10[1] = r18;
            r10[2] = r17;
            r10[3] = r6;
            r6 = H.scope(null);
            r6[0] = r4;
            r6[1] = r4;
            r6[2] = r4;
            r21 = r10;
            r17 = H.begin(r21);
            r10 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r10 = r17;
            r3 = r10 === r4;
            r10 = void 0;
            if (r3) { block = 162; continue; }
            r10 = r18;
          case 162:
            r20 = void 0;
            if (r3) { block = 195; continue; }
            r18 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r5 = r19 === r4;
            r20 = void 0;
            r3 = r5;
            if (r5) { block = 195; continue; }
            r20 = r18;
            r3 = r5;
          case 195:
            r6[0] = r20;
            r19 = void 0;
            if (r3) { block = 232; continue; }
            r18 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r22 = r17;
            r5 = r22 === r4;
            r19 = void 0;
            r3 = r5;
            if (r5) { block = 232; continue; }
            r19 = r18;
            r3 = r5;
          case 232:
            r6[1] = r19;
            r18 = void 0;
            if (r3) { block = 266; continue; }
            step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
            r22 = r17;
            r5 = r22 === r4;
            r18 = void 0;
            r3 = r5;
            if (r5) { block = 266; continue; }
            r18 = r21;
            r3 = r5;
          case 266:
            r6[2] = r18;
            if (r3) { block = 276; continue; }
            H.close(r17, false);
          case 276:
            r6 = make33968(r6);
            r17 = [];
            r17[0] = r20;
            r17[1] = r19;
            r17[2] = r18;
            r6.__closure = r17;
            r0 = 9352993581594.0;
            r6.__workletHash = r0;
            r6.__initData = r10;
            r9 = Reflect.apply(r9, r4, [r6]);
            r6 = globalThis;
            r6 = H.globalValue("Math");
            r6 = r6.PI;
            r0 = 2;
            r1 = r0 * r6;
            r1 = r1 * r14;
            r6 = r8[0];
            if (!(r6 === r9)) { block = 369; continue; }
            r10 = r8[1];
            block = 412; continue;
          case 369:
            r6 = r11[3];
            r6 = r6.StyleSheet;
            r17 = r6.absoluteFill;
            r6 = [];
            r6[0] = r17;
            r6[1] = r9;
            r2 = 0;
            r8[r2] = r9;
            r2 = 1;
            r8[r2] = r6;
            r10 = r6;
          case 412:
            r6 = r8[2];
            if (!(r6 === r12)) { block = 434; continue; }
            r6 = r8[3];
            if (!(r6 === r1)) { block = 434; continue; }
            r9 = r8[4];
            block = 467; continue;
          case 434:
            r6 = [];
            r6[0] = r12;
            r6[1] = r1;
            r8[r0] = r12;
            r0 = 3;
            r8[r0] = r1;
            r0 = 4;
            r8[r0] = r6;
            r9 = r6;
          case 467:
            r6 = r8[5];
            if (!(r6 === r16)) { block = 505; continue; }
            r6 = r8[6];
            if (!(r6 === r15)) { block = 505; continue; }
            r6 = r8[7];
            if (!(r6 === r14)) { block = 505; continue; }
            r6 = r8[8];
            if (!(r6 === r9)) { block = 505; continue; }
            r12 = r8[9];
            block = 594; continue;
          case 505:
            r6 = r11[6];
            r18 = r6.jsx;
            r6 = r11[4];
            r17 = r6.Circle;
            r6 = {cx: 12, cy: 12, r: null, fill: "none", stroke: null, strokeWidth: 2, strokeLinecap: "round", strokeDasharray: null, opacity: null};
            r6.r = r14;
            r6.stroke = r16;
            r6.strokeDasharray = r9;
            r6.opacity = r15;
            r6 = Reflect.apply(r18, r4, [r17, r6]);
            r0 = 5;
            r8[r0] = r16;
            r0 = 6;
            r8[r0] = r15;
            r0 = 7;
            r8[r0] = r14;
            r0 = 8;
            r8[r0] = r9;
            r0 = 9;
            r8[r0] = r6;
            r12 = r6;
          case 594:
            r6 = r8[10];
            if (!(r6 === r13)) { block = 616; continue; }
            r6 = r8[11];
            if (!(r6 === r12)) { block = 616; continue; }
            r9 = r8[12];
            block = 686; continue;
          case 616:
            r6 = r11[6];
            r15 = r6.jsx;
            r6 = r11[4];
            r14 = r6.default;
            r6 = {width: null, height: null, viewBox: "0 0 24 24", fill: "none", children: null};
            r6.width = r13;
            r6.height = r13;
            r6.children = r12;
            r6 = Reflect.apply(r15, r4, [r14, r6]);
            r0 = 10;
            r8[r0] = r13;
            r0 = 11;
            r8[r0] = r12;
            r0 = 12;
            r8[r0] = r6;
            r9 = r6;
          case 686:
            r6 = r8[13];
            if (!(r6 === r10)) { block = 708; continue; }
            r6 = r8[14];
            if (!(r6 === r9)) { block = 708; continue; }
            r6 = r8[15];
            block = 771; continue;
          case 708:
            r11 = r11[6];
            r12 = r11.jsx;
            r7 = r7.default;
            r11 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r10;
            r7.children = r9;
            r7 = Reflect.apply(r12, r4, [r11, r7]);
            r0 = 13;
            r8[r0] = r10;
            r0 = 14;
            r8[r0] = r9;
            r0 = 15;
            r8[r0] = r7;
            r6 = r7;
          case 771:
            return r6;
        }
      }
    }, env);
  }

  // F16411 · CascadeSpinner
  function make16411(env) {
    return H.capture(function CascadeSpinner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r7 = arg1;
            r6 = r3[0];
            r5 = r3[1];
            r4 = r5[6];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 14;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r7.size;
            r9 = r7.color;
            r2[0] = r9;
            r7 = r0;
            if (r8 === r1) { block = 65; continue; }
            r7 = r8;
          case 65:
            r2[1] = r7;
            r8 = r5[7];
            r8 = Reflect.apply(r6, r1, [r8]);
            r8 = r8.useReduceMotionPreference;
            r12 = Reflect.apply(r8, r1, []);
            r2[2] = r12;
            r5 = r5[8];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.usePageVisible;
            r13 = Reflect.apply(r5, r1, []);
            r2[3] = r13;
            r5 = r3[5];
            r5 = r5.useSharedValue;
            r0 = 0;
            r8 = Reflect.apply(r5, r1, [r0]);
            r2[4] = r8;
            r5 = r4[0];
            if (!(r5 === r13)) { block = 169; continue; }
            r5 = r4[1];
            if (!(r5 === r8)) { block = 169; continue; }
            r5 = r4[2];
            if (!(r5 === r12)) { block = 169; continue; }
            r10 = r4[3];
            r6 = r4[4];
            block = 228; continue;
          case 169:
            r5 = make26946(r2);
            r11 = [];
            r11[0] = r13;
            r11[1] = r12;
            r11[2] = r8;
            r4[r0] = r13;
            r0 = 1;
            r4[r0] = r8;
            r0 = 2;
            r4[r0] = r12;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r11;
            r6 = r11;
            r10 = r5;
          case 228:
            r5 = r3[2];
            r5 = r5.useEffect;
            r5 = Reflect.apply(r5, r1, [r10, r6]);
            r5 = r4[5];
            if (!(r5 === r7)) { block = 257; continue; }
            r6 = r4[6];
            block = 288; continue;
          case 257:
            r5 = {width: null, height: null};
            r5.width = r7;
            r5.height = r7;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r5;
            r6 = r5;
          case 288:
            r5 = r4[7];
            if (!(r5 === r9)) { block = 318; continue; }
            r5 = r4[8];
            if (!(r5 === r8)) { block = 318; continue; }
            r5 = r4[9];
            if (!(r5 === r7)) { block = 318; continue; }
            r5 = r4[10];
            block = 368; continue;
          case 318:
            r11 = r3[8];
            r10 = r11.map;
            r2 = make26947(r2);
            r2 = Reflect.apply(r10, r11, [r2]);
            r0 = 7;
            r4[r0] = r9;
            r0 = 8;
            r4[r0] = r8;
            r0 = 9;
            r4[r0] = r7;
            r0 = 10;
            r4[r0] = r2;
            r5 = r2;
          case 368:
            r2 = r4[11];
            if (!(r2 === r6)) { block = 390; continue; }
            r2 = r4[12];
            if (!(r2 === r5)) { block = 390; continue; }
            r2 = r4[13];
            block = 452; continue;
          case 390:
            r7 = r3[6];
            r8 = r7.jsx;
            r3 = r3[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 11;
            r4[r0] = r6;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r3;
            r2 = r3;
          case 452:
            return r2;
        }
      }
    }, env);
  }

  // F16412 · StatusSlot
  function make16412(env) {
    return H.capture(function StatusSlot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r3 = arg1;
            r13 = r10[0];
            r2 = r10[1];
            r4 = r2[6];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 25;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r3.running;
            r19 = r3.pendingInteraction;
            r21 = r3.completed;
            r20 = r3.lastTurnError;
            r18 = r3.scheduled;
            r6 = r3.ongoingColor;
            r7 = r3.runningOnly;
            r14 = r3.clockColor;
            r3 = false;
            if (r7 === r1) { block = 96; continue; }
            r3 = r7;
          case 96:
            r7 = r2[9];
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.useT;
            r17 = Reflect.apply(r7, r1, []);
            if (r3) { block = 723; continue; }
            r3 = r4[3];
            if (!(r3 === r21)) { block = 189; continue; }
            r3 = r4[4];
            if (!(r3 === r20)) { block = 189; continue; }
            r3 = r4[5];
            if (!(r3 === r19)) { block = 189; continue; }
            r3 = r4[6];
            if (!(r3 === r5)) { block = 189; continue; }
            r3 = r4[7];
            if (!(r3 === r18)) { block = 189; continue; }
            r3 = r4[8];
            if (!(r3 === r17)) { block = 189; continue; }
            r11 = r4[9];
            r12 = r4[10];
            r9 = r4[11];
            r8 = r4[12];
            block = 416; continue;
          case 189:
            r3 = r2[11];
            r3 = Reflect.apply(r13, r1, [r3]);
            r7 = r3.sessionStatusKind;
            r3 = {running: null, pendingInteraction: null, completed: null, lastTurnError: null, scheduled: null};
            r3.running = r5;
            r3.pendingInteraction = r19;
            r3.completed = r21;
            r3.lastTurnError = r20;
            r3.scheduled = r18;
            r7 = Reflect.apply(r7, r1, [r3]);
            r3 = r10[3];
            r3 = r3.View;
            r15 = r10[15];
            r15 = r15.statusSlot;
            r16 = "error";
            if (r7 === r16) { block = 325; continue; }
            r16 = "attention";
            if (r7 === r16) { block = 314; continue; }
            r16 = "running";
            if (r7 === r16) { block = 303; continue; }
            r22 = "clock";
            r16 = void 0;
            if (!(r7 === r22)) { block = 334; continue; }
            r22 = "drawer.status.scheduled";
            r16 = Reflect.apply(r17, r1, [r22]);
            block = 334; continue;
          case 303:
            r22 = "drawer.attention.status.running";
            r16 = Reflect.apply(r17, r1, [r22]);
            block = 334; continue;
          case 314:
            r22 = "drawer.status.pendingInteraction";
            r16 = Reflect.apply(r17, r1, [r22]);
            block = 334; continue;
          case 325:
            r22 = "drawer.status.lastTurnError";
            r16 = Reflect.apply(r17, r1, [r22]);
          case 334:
            r0 = 3;
            r4[r0] = r21;
            r0 = 4;
            r4[r0] = r20;
            r0 = 5;
            r4[r0] = r19;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r18;
            r0 = 8;
            r4[r0] = r17;
            r0 = 9;
            r4[r0] = r3;
            r0 = 10;
            r4[r0] = r7;
            r0 = 11;
            r4[r0] = r15;
            r0 = 12;
            r4[r0] = r16;
            r8 = r16;
            r9 = r15;
            r12 = r7;
            r11 = r3;
          case 416:
            r3 = r4[13];
            if (!(r3 === r14)) { block = 446; continue; }
            r3 = r4[14];
            if (!(r3 === r12)) { block = 446; continue; }
            r3 = r4[15];
            if (!(r3 === r6)) { block = 446; continue; }
            r3 = r4[16];
            block = 518; continue;
          case 446:
            r7 = r10[6];
            r16 = r7.jsx;
            r15 = r10[13];
            r7 = {kind: null, color: null, clockColor: null};
            r7.kind = r12;
            r7.color = r6;
            r7.clockColor = r14;
            r7 = Reflect.apply(r16, r1, [r15, r7]);
            r0 = 13;
            r4[r0] = r14;
            r0 = 14;
            r4[r0] = r12;
            r0 = 15;
            r4[r0] = r6;
            r0 = 16;
            r4[r0] = r7;
            r3 = r7;
          case 518:
            r7 = r4[17];
            if (!(r7 === r12)) { block = 540; continue; }
            r7 = r4[18];
            if (!(r7 === r3)) { block = 540; continue; }
            r7 = r4[19];
            block = 608; continue;
          case 540:
            r14 = r10[6];
            r14 = r14.jsx;
            r2 = r2[10];
            r2 = Reflect.apply(r13, r1, [r2]);
            r13 = r2.SpringSwap;
            r2 = {token: null, children: null};
            r2.token = r12;
            r2.children = r3;
            r2 = Reflect.apply(r14, r1, [r13, r2]);
            r0 = 17;
            r4[r0] = r12;
            r0 = 18;
            r4[r0] = r3;
            r0 = 19;
            r4[r0] = r2;
            r7 = r2;
          case 608:
            r2 = r4[20];
            if (!(r2 === r11)) { block = 646; continue; }
            r2 = r4[21];
            if (!(r2 === r9)) { block = 646; continue; }
            r2 = r4[22];
            if (!(r2 === r8)) { block = 646; continue; }
            r2 = r4[23];
            if (!(r2 === r7)) { block = 646; continue; }
            r2 = r4[24];
            block = 721; continue;
          case 646:
            r3 = r10[6];
            r12 = r3.jsx;
            r3 = {style: null, accessibilityLabel: null, children: null};
            r3.style = r9;
            r3.accessibilityLabel = r8;
            r3.children = r7;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 20;
            r4[r0] = r11;
            r0 = 21;
            r4[r0] = r9;
            r0 = 22;
            r4[r0] = r8;
            r0 = 23;
            r4[r0] = r7;
            r0 = 24;
            r4[r0] = r3;
            r2 = r3;
          case 721:
            return r2;
          case 723:
            r2 = r4[0];
            if (!(r2 === r6)) { block = 745; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 745; continue; }
            r2 = r4[2];
            block = 846; continue;
          case 745:
            r3 = null;
            if (!r5) { block = 823; continue; }
            r11 = r10[6];
            r9 = r11.jsx;
            r7 = r10[3];
            r8 = r7.View;
            r7 = {style: null, children: null};
            r12 = r10[15];
            r12 = r12.statusSlot;
            r7.style = r12;
            r12 = r11.jsx;
            r11 = r10[11];
            r10 = {color: null};
            r10.color = r6;
            r10 = Reflect.apply(r12, r1, [r11, r10]);
            r7.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r7]);
          case 823:
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 846:
            return r2;
        }
      }
    }, env);
  }

  // F16413 · StatusGlyph
  function make16413(env) {
    return H.capture(function StatusGlyph(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r3 = arg1;
      r10 = r4[0];
      r7 = r4[1];
      r5 = r7[6];
      r1 = void 0;
      r5 = Reflect.apply(r10, r1, [r5]);
      r5 = r5.c;
      r0 = 10;
      r5 = Reflect.apply(r5, r1, [r0]);
      r11 = r3.kind;
      r6 = r3.color;
      r9 = r3.clockColor;
      r3 = r7[12];
      r3 = Reflect.apply(r10, r1, [r3]);
      r3 = r3.useTheme;
      r3 = Reflect.apply(r3, r1, []);
      r8 = r3.colors;
      r3 = "running";
      if (!(r3 === r11)) {
        r3 = "error";
        if (!(r3 === r11)) {
          r3 = "attention";
          if (!(r3 === r11)) {
            r3 = "completed";
            if (!(r3 === r11)) {
              r3 = "clock";
              if (!(r3 === r11)) {
                r3 = "empty";
                if (!(r3 === r11)) {
                  return r1;
                }
                r2 = null;
                return r2;
              }
              r2 = null;
              if (!(!(r9 == r2))) {
                r9 = r6;
              }
              r3 = r5[8];
              if (!(!(r3 === r9))) {
                r3 = r5[9];
              } else {
                r11 = r4[6];
                r11 = r11.jsx;
                r7 = r7[13];
                r7 = Reflect.apply(r10, r1, [r7]);
                r10 = r7.IconClockOutline16;
                r7 = {size: 14, color: null};
                r7.color = r9;
                r7 = Reflect.apply(r11, r1, [r10, r7]);
                r0 = 8;
                r5[r0] = r9;
                r0 = 9;
                r5[r0] = r7;
                r3 = r7;
              }
              return r3;
            }
            r7 = r5[6];
            r3 = r8.success;
            if (!(!(r7 === r3))) {
              r3 = r5[7];
            } else {
              r7 = r4[6];
              r10 = r7.jsx;
              r7 = r4[3];
              r9 = r7.View;
              r7 = {style: null};
              r11 = r4[15];
              r12 = r11.completedDot;
              r11 = [];
              r11[0] = r12;
              r12 = {backgroundColor: null};
              r13 = r8.success;
              r12.backgroundColor = r13;
              r11[1] = r12;
              r7.style = r11;
              r7 = Reflect.apply(r10, r1, [r9, r7]);
              r9 = r8.success;
              r0 = 6;
              r5[r0] = r9;
              r0 = 7;
              r5[r0] = r7;
              r3 = r7;
            }
            return r3;
          }
          r7 = r5[4];
          r3 = r8.attention;
          if (!(!(r7 === r3))) {
            r3 = r5[5];
          } else {
            r7 = r4[6];
            r10 = r7.jsx;
            r7 = r4[3];
            r9 = r7.View;
            r7 = {style: null};
            r11 = r4[15];
            r12 = r11.attentionDot;
            r11 = [];
            r11[0] = r12;
            r12 = {backgroundColor: null};
            r13 = r8.attention;
            r12.backgroundColor = r13;
            r11[1] = r12;
            r7.style = r11;
            r7 = Reflect.apply(r10, r1, [r9, r7]);
            r9 = r8.attention;
            r0 = 4;
            r5[r0] = r9;
            r0 = 5;
            r5[r0] = r7;
            r3 = r7;
          }
          return r3;
        }
        r7 = r5[2];
        r3 = r8.error;
        if (!(!(r7 === r3))) {
          r3 = r5[3];
        } else {
          r7 = r4[6];
          r10 = r7.jsx;
          r7 = r4[3];
          r9 = r7.View;
          r7 = {style: null};
          r11 = r4[15];
          r12 = r11.errorDot;
          r11 = [];
          r11[0] = r12;
          r12 = {backgroundColor: null};
          r13 = r8.error;
          r12.backgroundColor = r13;
          r11[1] = r12;
          r7.style = r11;
          r7 = Reflect.apply(r10, r1, [r9, r7]);
          r8 = r8.error;
          r0 = 2;
          r5[r0] = r8;
          r0 = 3;
          r5[r0] = r7;
          r3 = r7;
        }
        return r3;
      }
      r3 = r5[0];
      if (!(!(r3 === r6))) {
        r3 = r5[1];
      } else {
        r7 = r4[6];
        r8 = r7.jsx;
        r7 = r4[11];
        r4 = {color: null};
        r4.color = r6;
        r4 = Reflect.apply(r8, r1, [r7, r4]);
        r0 = 0;
        r5[r0] = r6;
        r0 = 1;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F16414 · statusLegendLabelOf
  function make16414(env) {
    return H.capture(function statusLegendLabelOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r1 = "error";
            if (r4 === r1) { block = 79; continue; }
            r1 = "attention";
            if (r4 === r1) { block = 66; continue; }
            r1 = "running";
            if (r4 === r1) { block = 53; continue; }
            r0 = void 0;
            r2 = "clock";
            r1 = void 0;
            if (!(r4 === r2)) { block = 90; continue; }
            r2 = "drawer.status.scheduled";
            r1 = Reflect.apply(r3, r0, [r2]);
            block = 90; continue;
          case 53:
            r2 = "drawer.attention.status.running";
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2]);
            block = 90; continue;
          case 66:
            r2 = "drawer.status.pendingInteraction";
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2]);
            block = 90; continue;
          case 79:
            r2 = "drawer.status.lastTurnError";
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2]);
          case 90:
            r0 = null;
            if (!(r1 == r0)) { block = 107; continue; }
            r2 = "drawer.attention.status.completed";
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2]);
          case 107:
            return r1;
        }
      }
    }, env);
  }

  // F16415 · statusSlotRendererFor
  function make16415(env) {
    return H.capture(function statusSlotRendererFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r4 = arg1;
      r1[0] = r4;
      r0 = env;
      r3 = r0[14];
      r0 = r3.get;
      r0 = Reflect.apply(r0, r3, [r4]);
      if (!(r0)) {
        r1 = make26948(r1);
        r2 = r3.set;
        r2 = Reflect.apply(r2, r3, [r4, r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F26946 · t2
  function make26946(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[2];
      r1 = false;
      if (!(!(r3 === r1))) {
        r3 = r2[3];
        if (r3) {
          r4 = r2[4];
          r0 = 0;
          r4.value = r0;
          r7 = env.p;
          r3 = r7[5];
          r5 = r3.withRepeat;
          r3 = r7[5];
          r6 = r3.withTiming;
          r3 = {duration: null, easing: null};
          r1 = r7[7];
          r3.duration = r1;
          r7 = r7[5];
          r7 = r7.Easing;
          r7 = r7.linear;
          r3.easing = r7;
          r0 = 1;
          r1 = void 0;
          r3 = Reflect.apply(r6, r1, [r0, r3]);
          r0 = -1;
          r3 = Reflect.apply(r5, r1, [r3, r0]);
          r4.value = r3;
          r3 = make33969(r2);
          return r3;
        }
      }
      r3 = env.p;
      r3 = r3[5];
      r3 = r3.cancelAnimation;
      r2 = r2[4];
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r2]);
      r0 = 0;
      r2.value = r0;
      return r1;
    }, env);
  }

  // F26947
  function make26947(env) {
    return H.capture(function fn26947(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[10];
      const value3 = {};
      H.spread(value3, arg1);
      const value4 = env[1];
      H.own(value3, "size", value4);
      const value5 = env[0];
      H.own(value3, "color", value5);
      const value6 = env[4];
      H.own(value3, "progress", value6);
      const get_radius = arg1.radius;
      return get_jsx(value2, value3, get_radius);
    }, env);
  }

  // F26948 · renderer
  function make26948(env) {
    return H.capture(function renderer(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[12];
      const value3 = {};
      H.spread(value3, arg1);
      const value4 = env[0];
      H.own(value3, "ongoingColor", value4);
      return get_jsx(value2, value3);
    }, env);
  }

  // F33968 · DrawerStatusSlotTsx1
  function make33968(env) {
    return H.capture(function DrawerStatusSlotTsx1() {
      const value = {transform: null};
      const value2 = {rotate: null};
      const value3 = env[0];
      const get_value = value3.value;
      const value4 = get_value * 360;
      const value5 = env[1];
      const value6 = value4 * value5;
      const value7 = env[2];
      const value8 = value6 + value7;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "", [value8, "deg"]);
      value2.rotate = value9;
      const value10 = [];
      value10[0] = value2;
      value.transform = value10;
      return value;
    }, env);
  }

  // F33969
  function make33969(env) {
    return H.capture(function fn33969() {
      const get_p = env.p;
      const value = get_p[5];
      const get_cancelAnimation = value.cancelAnimation;
      const value2 = env[4];
      get_cancelAnimation(value2);
      return void 0;
    }, env);
  }

  return make2368(void 0);
};

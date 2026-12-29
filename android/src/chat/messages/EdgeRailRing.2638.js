// Metro 2638 · EdgeRailRing
module.exports = function(H) {
  // F2639
  function make2639(env) {
    return H.capture(function module2638(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EdgeRailRing = make17757(scope);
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
      scope[6] = imported8;
      const get_default4 = value11.default;
      const get_createAnimatedComponent = get_default4.createAnimatedComponent;
      const get_Circle = value8.Circle;
      const value13 = Reflect.apply(get_createAnimatedComponent, get_default4, [get_Circle]);
      scope[7] = value13;
      scope[8] = 320;
      const value14 = {code: "(function EdgeRailRingTsx1(){let[circumference,filled]=this.__closure;const length=circumference*filled.value;return{strokeDasharray:[length,circumference-length],strokeDashoffset:0};})"};
      scope[9] = value14;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {center: null};
      const value16 = {alignItems: "center", justifyContent: "center"};
      value15.center = value16;
      const value17 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[10] = value17;
      return void 0;
    }, env);
  }

  // F17757 · EdgeRailRing
  function make17757(env) {
    return H.capture(function EdgeRailRing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r13 = arg1;
            r11 = r9[0];
            r8 = r9[1];
            r10 = r8[6];
            r5 = void 0;
            r10 = Reflect.apply(r11, r5, [r10]);
            r10 = r10.c;
            r0 = 32;
            r10 = Reflect.apply(r10, r5, [r0]);
            r12 = r13.progress;
            r18 = r13.color;
            r16 = r13.size;
            r17 = r13.strokeWidth;
            r14 = r13.children;
            if (!(r16 === r5)) { block = 83; continue; }
            r13 = r8[7];
            r13 = Reflect.apply(r11, r5, [r13]);
            r16 = r13.EDGE_RAIL_RING_SIZE;
          case 83:
            if (!(r17 === r5)) { block = 102; continue; }
            r13 = r8[7];
            r13 = Reflect.apply(r11, r5, [r13]);
            r17 = r13.EDGE_RAIL_RING_STROKE;
          case 102:
            r8 = r8[8];
            r8 = Reflect.apply(r11, r5, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r5, []);
            r15 = r8.colors;
            r8 = r16 - r17;
            r0 = 2;
            r4 = r8 / r0;
            r8 = globalThis;
            r11 = H.globalValue("Math");
            r11 = r11.PI;
            r1 = r0 * r11;
            r11 = r10[0];
            if (!(r11 === r12)) { block = 168; continue; }
            r20 = r10[1];
            block = 242; continue;
          case 168:
            r13 = H.globalValue("Number");
            r11 = r13.isFinite;
            r13 = Reflect.apply(r11, r13, [r12]);
            r2 = 0;
            r11 = 0;
            if (!r13) { block = 228; continue; }
            r21 = H.globalValue("Math");
            r19 = r21.min;
            r22 = H.globalValue("Math");
            r13 = r22.max;
            r13 = Reflect.apply(r13, r22, [r2, r12]);
            r3 = 1;
            r11 = Reflect.apply(r19, r21, [r3, r13]);
          case 228:
            r10[r2] = r12;
            r2 = 1;
            r10[r2] = r11;
            r20 = r11;
          case 242:
            r13 = H.scope(env);
            r13[0] = r20;
            r12 = r9[5];
            r11 = r12.useSharedValue;
            r11 = Reflect.apply(r11, r5, [r20]);
            r13[1] = r11;
            r19 = r10[2];
            r22 = r20;
            if (!(r19 === r22)) { block = 296; continue; }
            r19 = r10[3];
            if (!(r19 === r11)) { block = 296; continue; }
            r20 = r10[4];
            r19 = r10[5];
            block = 344; continue;
          case 296:
            r13 = make28197(r13);
            r21 = [];
            r21[0] = r22;
            r21[1] = r11;
            r10[r0] = r22;
            r2 = 3;
            r10[r2] = r11;
            r2 = 4;
            r10[r2] = r13;
            r2 = 5;
            r10[r2] = r21;
            r19 = r21;
            r20 = r13;
          case 344:
            r1 = r1 * r4;
            r13 = r9[2];
            r13 = r13.useEffect;
            r13 = Reflect.apply(r13, r5, [r20, r19]);
            r12 = r12.useAnimatedProps;
            r19 = r9[9];
            r13 = [];
            r13[0] = r19;
            r13[1] = r1;
            r13[2] = r11;
            r11 = H.scope(null);
            r11[0] = r5;
            r11[1] = r5;
            r22 = r13;
            r19 = H.begin(r22);
            r13 = r22;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r13 = r19;
            r6 = r13 === r5;
            r13 = void 0;
            if (r6) { block = 431; continue; }
            r13 = r20;
          case 431:
            r21 = void 0;
            if (r6) { block = 464; continue; }
            r20 = r22;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r23 = r19;
            r7 = r23 === r5;
            r21 = void 0;
            r6 = r7;
            if (r7) { block = 464; continue; }
            r21 = r20;
            r6 = r7;
          case 464:
            r11[0] = r21;
            r20 = void 0;
            if (r6) { block = 498; continue; }
            step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
            r23 = r19;
            r7 = r23 === r5;
            r20 = void 0;
            r6 = r7;
            if (r7) { block = 498; continue; }
            r20 = r22;
            r6 = r7;
          case 498:
            r11[1] = r20;
            if (r6) { block = 508; continue; }
            H.close(r19, false);
          case 508:
            r11 = make34674(r11);
            r19 = [];
            r19[0] = r21;
            r19[1] = r20;
            r11.__closure = r19;
            r1 = 13088480797525.0;
            r11.__workletHash = r1;
            r11.__initData = r13;
            r19 = Reflect.apply(r12, r5, [r11]);
            r11 = r10[6];
            if (!(r11 === r16)) { block = 572; continue; }
            r11 = r10[7];
            block = 603; continue;
          case 572:
            r12 = {width: null, height: null};
            r12.width = r16;
            r12.height = r16;
            r1 = 6;
            r10[r1] = r16;
            r1 = 7;
            r10[r1] = r12;
            r11 = r12;
          case 603:
            r3 = r16 / r0;
            r2 = r16 / r0;
            r13 = r10[8];
            r12 = r15.edgeRailBorder;
            if (!(r13 === r12)) { block = 663; continue; }
            r12 = r10[9];
            if (!(r12 === r4)) { block = 663; continue; }
            r12 = r10[10];
            if (!(r12 === r17)) { block = 663; continue; }
            r12 = r10[11];
            if (!(r12 === r3)) { block = 663; continue; }
            r12 = r10[12];
            if (!(r12 === r2)) { block = 663; continue; }
            r12 = r10[13];
            block = 775; continue;
          case 663:
            r13 = r9[6];
            r21 = r13.jsx;
            r13 = r9[4];
            r20 = r13.Circle;
            r13 = {cx: null, cy: null, r: null, fill: "none", stroke: null, strokeWidth: null};
            r13.cx = r3;
            r13.cy = r2;
            r13.r = r4;
            r22 = r15.edgeRailBorder;
            r13.stroke = r22;
            r13.strokeWidth = r17;
            r13 = Reflect.apply(r21, r5, [r20, r13]);
            r15 = r15.edgeRailBorder;
            r1 = 8;
            r10[r1] = r15;
            r1 = 9;
            r10[r1] = r4;
            r1 = 10;
            r10[r1] = r17;
            r1 = 11;
            r10[r1] = r3;
            r1 = 12;
            r10[r1] = r2;
            r1 = 13;
            r10[r1] = r13;
            r12 = r13;
          case 775:
            r2 = r16 / r0;
            r1 = r16 / r0;
            r27 = r16 / r0;
            r25 = r16 / r0;
            r8 = H.globalValue("HermesInternal");
            r20 = r8.concat;
            r24 = ")";
            r26 = " ";
            r28 = "rotate(-90 ";
            r13 = Reflect.apply(r20, r28, [r27, r26, r25, r24]);
            r8 = r10[14];
            if (!(r8 === r19)) { block = 884; continue; }
            r8 = r10[15];
            if (!(r8 === r18)) { block = 884; continue; }
            r8 = r10[16];
            if (!(r8 === r4)) { block = 884; continue; }
            r8 = r10[17];
            if (!(r8 === r17)) { block = 884; continue; }
            r8 = r10[18];
            if (!(r8 === r2)) { block = 884; continue; }
            r8 = r10[19];
            if (!(r8 === r1)) { block = 884; continue; }
            r8 = r10[20];
            if (!(r8 === r13)) { block = 884; continue; }
            r15 = r10[21];
            block = 1000; continue;
          case 884:
            r8 = r9[6];
            r21 = r8.jsx;
            r20 = r9[7];
            r8 = {cx: null, cy: null, r: null, fill: "none", stroke: null, strokeWidth: null, strokeLinecap: "round", transform: null, animatedProps: null};
            r8.cx = r2;
            r8.cy = r1;
            r8.r = r4;
            r8.stroke = r18;
            r8.strokeWidth = r17;
            r8.transform = r13;
            r8.animatedProps = r19;
            r8 = Reflect.apply(r21, r5, [r20, r8]);
            r0 = 14;
            r10[r0] = r19;
            r0 = 15;
            r10[r0] = r18;
            r0 = 16;
            r10[r0] = r4;
            r0 = 17;
            r10[r0] = r17;
            r0 = 18;
            r10[r0] = r2;
            r0 = 19;
            r10[r0] = r1;
            r0 = 20;
            r10[r0] = r13;
            r0 = 21;
            r10[r0] = r8;
            r15 = r8;
          case 1000:
            r8 = r10[22];
            if (!(r8 === r16)) { block = 1030; continue; }
            r8 = r10[23];
            if (!(r8 === r15)) { block = 1030; continue; }
            r8 = r10[24];
            if (!(r8 === r12)) { block = 1030; continue; }
            r13 = r10[25];
            block = 1119; continue;
          case 1030:
            r8 = r9[6];
            r18 = r8.jsxs;
            r8 = r9[4];
            r17 = r8.default;
            r8 = {width: null, height: null, children: null};
            r8.width = r16;
            r8.height = r16;
            r19 = [];
            r19[0] = r12;
            r19[1] = r15;
            r8.children = r19;
            r8 = Reflect.apply(r18, r5, [r17, r8]);
            r0 = 22;
            r10[r0] = r16;
            r0 = 23;
            r10[r0] = r15;
            r0 = 24;
            r10[r0] = r12;
            r0 = 25;
            r10[r0] = r8;
            r13 = r8;
          case 1119:
            r8 = r10[26];
            if (!(r8 === r14)) { block = 1133; continue; }
            r12 = r10[27];
            block = 1230; continue;
          case 1133:
            r8 = null;
            if (!r14) { block = 1213; continue; }
            r15 = r9[6];
            r17 = r15.jsx;
            r18 = r9[3];
            r16 = r18.View;
            r15 = {pointerEvents: "none", style: null, children: null};
            r18 = r18.StyleSheet;
            r19 = r18.absoluteFill;
            r18 = [];
            r18[0] = r19;
            r19 = r9[10];
            r19 = r19.center;
            r18[1] = r19;
            r15.style = r18;
            r15.children = r14;
            r8 = Reflect.apply(r17, r5, [r16, r15]);
          case 1213:
            r0 = 26;
            r10[r0] = r14;
            r0 = 27;
            r10[r0] = r8;
            r12 = r8;
          case 1230:
            r8 = r10[28];
            if (!(r8 === r13)) { block = 1260; continue; }
            r8 = r10[29];
            if (!(r8 === r12)) { block = 1260; continue; }
            r8 = r10[30];
            if (!(r8 === r11)) { block = 1260; continue; }
            r8 = r10[31];
            block = 1341; continue;
          case 1260:
            r14 = r9[6];
            r15 = r14.jsxs;
            r9 = r9[3];
            r14 = r9.View;
            r9 = {style: null, children: null};
            r9.style = r11;
            r16 = [];
            r16[0] = r13;
            r16[1] = r12;
            r9.children = r16;
            r9 = Reflect.apply(r15, r5, [r14, r9]);
            r0 = 28;
            r10[r0] = r13;
            r0 = 29;
            r10[r0] = r12;
            r0 = 30;
            r10[r0] = r11;
            r0 = 31;
            r10[r0] = r9;
            r8 = r9;
          case 1341:
            return r8;
        }
      }
    }, env);
  }

  // F28197 · t4
  function make28197(env) {
    return H.capture(function t4() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[5];
      const get_withTiming = value2.withTiming;
      const value3 = env[0];
      const value4 = {duration: null};
      const value5 = get_p[8];
      value4.duration = value5;
      const value6 = get_withTiming(value3, value4);
      value.value = value6;
      return void 0;
    }, env);
  }

  // F34674 · EdgeRailRingTsx1
  function make34674(env) {
    return H.capture(function EdgeRailRingTsx1() {
      const value = env[0];
      const value2 = env[1];
      const get_value = value2.value;
      const value3 = value * get_value;
      const value4 = {strokeDasharray: null, strokeDashoffset: 0};
      const value5 = [];
      value5[0] = value3;
      const value6 = value - value3;
      value5[1] = value6;
      value4.strokeDasharray = value5;
      return value4;
    }, env);
  }

  return make2639(void 0);
};

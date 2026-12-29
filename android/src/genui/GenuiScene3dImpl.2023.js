// Metro 2023 · GenuiScene3dImpl
module.exports = function(H) {
  // F2024
  function make2024(env) {
    return H.capture(function module2023(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isSceneShape = make14318(scope);
      scope[14] = fn_isSceneShape;
      const fn_isSceneHexColor = make14319(void 0);
      scope[15] = fn_isSceneHexColor;
      const fn_shadeHexColor = make14320(void 0);
      scope[16] = fn_shadeHexColor;
      scope[17] = make14321(void 0);
      const fn_estimateShapeFaces = make14322(void 0);
      scope[18] = fn_estimateShapeFaces;
      const fn_estimateSceneFaces = make14323(scope);
      scope[19] = fn_estimateSceneFaces;
      scope[20] = make14325(scope);
      const fn_generateGeometry = make14326(scope);
      scope[21] = fn_generateGeometry;
      scope[22] = make14327(void 0);
      const fn_buildSceneGeometry = make14328(scope);
      scope[23] = fn_buildSceneGeometry;
      const fn_projectPoint = make14330(scope);
      scope[24] = fn_projectPoint;
      scope[25] = make14331(void 0);
      scope[26] = make14332(scope);
      const fn_projectSceneFaces = make14333(scope);
      scope[27] = fn_projectSceneFaces;
      scope[28] = make14334(scope);
      scope[29] = make14335(scope);
      scope[30] = make14336(scope);
      const fn_readSceneMeshes = make14337(scope);
      scope[31] = fn_readSceneMeshes;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiScene3d = void 0;
      exports.SCENE_FACE_BUDGET = void 0;
      exports.SCENE_HEIGHT = void 0;
      exports.buildSceneGeometry = fn_buildSceneGeometry;
      exports.estimateSceneFaces = fn_estimateSceneFaces;
      exports.estimateShapeFaces = fn_estimateShapeFaces;
      exports.generateGeometry = fn_generateGeometry;
      exports.isSceneHexColor = fn_isSceneHexColor;
      exports.isSceneShape = fn_isSceneShape;
      exports.orientPoint = make14329(void 0);
      exports.projectPoint = fn_projectPoint;
      exports.projectSceneFaces = fn_projectSceneFaces;
      exports.readSceneAmbient = make14339(scope);
      exports.readSceneBackground = make14338(scope);
      exports.readSceneMeshes = fn_readSceneMeshes;
      exports.selectSceneDetail = make14324(scope);
      exports.shadeHexColor = fn_shadeHexColor;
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
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      exports.SCENE_FACE_BUDGET = 400;
      scope[7] = 400;
      exports.SCENE_HEIGHT = 240;
      scope[8] = 240;
      const global_Math = H.globalValue("Math");
      const get_PI = global_Math.PI;
      const value13 = 50 * get_PI;
      const value14 = value13 / 180;
      scope[9] = value14;
      const get_5 = 5.5;
      scope[10] = get_5;
      const get_2 = 0.2;
      scope[11] = get_2;
      const value15 = [0.45, 0.78, 0.5];
      scope[12] = value15;
      const global_Set = H.globalValue("Set");
      const value16 = ["box", "sphere", "cone", "cylinder", "torus"];
      const value17 = Reflect.construct(global_Set, [value16]);
      const value18 = H.isObject(value17) ? value17 : void 0;
      scope[13] = value18;
      const get_7 = 0.7;
      scope[32] = get_7;
      const value19 = -0.45;
      scope[33] = value19;
      const get_35 = 1.35;
      scope[34] = get_35;
      const get_45 = 0.45;
      scope[35] = get_45;
      const get_52 = 3.5;
      scope[36] = get_52;
      const get_memo = value4.memo;
      const fn_GenuiScene3dImpl = make14340(scope);
      const value20 = get_memo(fn_GenuiScene3dImpl);
      exports.GenuiScene3d = value20;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {wrap: null, title: null, stage: null, hint: null};
      const value22 = {rowGap: 6};
      value21.wrap = value22;
      const value23 = {fontSize: 14, fontWeight: "600"};
      value21.title = value23;
      const value24 = {height: 240, borderWidth: null, borderRadius: 12, borderCurve: "continuous", overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value24.borderWidth = get_hairlineWidth;
      value21.stage = value24;
      const value25 = {fontSize: 12};
      value21.hint = value25;
      const value26 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[37] = value26;
      return void 0;
    }, env);
  }

  // F14318 · isSceneShape
  function make14318(env) {
    return H.capture(function isSceneShape(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[13];
        r1 = r2.has;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F14319 · isSceneHexColor
  function make14319(env) {
    return H.capture(function isSceneHexColor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = typeof r5 === "string";
            if (!(typeof r5 === "string")) { block = 266; continue; }
            r4 = r5.trim;
            r7 = Reflect.apply(r4, r5, []);
            r5 = new RegExp("^#([0-9a-f])([0-9a-f])([0-9a-f])$", "i");
            r4 = r5.exec;
            r6 = Reflect.apply(r4, r5, [r7]);
            r3 = null;
            if (!(r6 === r3)) { block = 164; continue; }
            r5 = new RegExp("^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$", "i");
            r4 = r5.exec;
            r7 = Reflect.apply(r4, r5, [r7]);
            r4 = null;
            if (r7 === r4) { block = 262; continue; }
            r8 = globalThis;
            r9 = H.globalValue("parseInt");
            r5 = r7[1];
            r0 = 16;
            r2 = void 0;
            r9 = Reflect.apply(r9, r2, [r5, r0]);
            r5 = [];
            r5[0] = r9;
            r10 = H.globalValue("parseInt");
            r9 = r7[2];
            r9 = Reflect.apply(r10, r2, [r9, r0]);
            r5[1] = r9;
            r8 = H.globalValue("parseInt");
            r7 = r7[3];
            r7 = Reflect.apply(r8, r2, [r7, r0]);
            r5[2] = r7;
            r4 = r5;
            block = 262; continue;
          case 164:
            r7 = globalThis;
            r8 = H.globalValue("parseInt");
            r9 = r6[1];
            r5 = r6[1];
            r5 = r9 + r5;
            r0 = 16;
            r2 = void 0;
            r8 = Reflect.apply(r8, r2, [r5, r0]);
            r5 = [];
            r5[0] = r8;
            r9 = H.globalValue("parseInt");
            r10 = r6[2];
            r8 = r6[2];
            r8 = r10 + r8;
            r8 = Reflect.apply(r9, r2, [r8, r0]);
            r5[1] = r8;
            r7 = H.globalValue("parseInt");
            r8 = r6[3];
            r6 = r6[3];
            r6 = r8 + r6;
            r6 = Reflect.apply(r7, r2, [r6, r0]);
            r5[2] = r6;
            r4 = r5;
          case 262:
            r1 = r4 !== r3;
          case 266:
            return r1;
        }
      }
    }, env);
  }

  // F14320 · shadeHexColor
  function make14320(env) {
    return H.capture(function shadeHexColor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r14 = r13.trim;
            r17 = Reflect.apply(r14, r13, []);
            r15 = new RegExp("^#([0-9a-f])([0-9a-f])([0-9a-f])$", "i");
            r14 = r15.exec;
            r16 = Reflect.apply(r14, r15, [r17]);
            r10 = null;
            if (!(r16 === r10)) { block = 151; continue; }
            r15 = new RegExp("^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$", "i");
            r14 = r15.exec;
            r17 = Reflect.apply(r14, r15, [r17]);
            r15 = null;
            if (r17 === r15) { block = 249; continue; }
            r18 = globalThis;
            r19 = H.globalValue("parseInt");
            r14 = r17[1];
            r4 = 16;
            r11 = void 0;
            r19 = Reflect.apply(r19, r11, [r14, r4]);
            r14 = [];
            r14[0] = r19;
            r20 = H.globalValue("parseInt");
            r19 = r17[2];
            r19 = Reflect.apply(r20, r11, [r19, r4]);
            r14[1] = r19;
            r18 = H.globalValue("parseInt");
            r17 = r17[3];
            r17 = Reflect.apply(r18, r11, [r17, r4]);
            r14[2] = r17;
            r15 = r14;
            block = 249; continue;
          case 151:
            r17 = globalThis;
            r18 = H.globalValue("parseInt");
            r19 = r16[1];
            r14 = r16[1];
            r14 = r19 + r14;
            r4 = 16;
            r11 = void 0;
            r18 = Reflect.apply(r18, r11, [r14, r4]);
            r14 = [];
            r14[0] = r18;
            r19 = H.globalValue("parseInt");
            r20 = r16[2];
            r18 = r16[2];
            r18 = r20 + r18;
            r18 = Reflect.apply(r19, r11, [r18, r4]);
            r14[1] = r18;
            r17 = H.globalValue("parseInt");
            r18 = r16[3];
            r16 = r16[3];
            r16 = r18 + r16;
            r16 = Reflect.apply(r17, r11, [r16, r4]);
            r14[2] = r16;
            r15 = r14;
          case 249:
            if (r15 === r10) { block = 1239; continue; }
            r16 = arg2;
            r14 = globalThis;
            r18 = H.globalValue("Number");
            r17 = r18.isFinite;
            r17 = Reflect.apply(r17, r18, [r16]);
            r6 = 1;
            r18 = r6;
            if (!r17) { block = 289; continue; }
            r18 = r16;
          case 289:
            r17 = r15[0];
            r16 = r15[1];
            r15 = r15[2];
            r8 = 255;
            r1 = r17 / r8;
            r5 = r16 / r8;
            r0 = r15 / r8;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r17 = Reflect.apply(r15, r16, [r1, r5, r0]);
            r16 = H.globalValue("Math");
            r15 = r16.min;
            r19 = Reflect.apply(r15, r16, [r1, r5, r0]);
            r15 = r17 + r19;
            r4 = 2;
            r3 = r15 / r4;
            if (r17 === r19) { block = 495; continue; }
            r15 = r17 - r19;
            r2 = 0.5;
            if (r2 < r3) { block = 398; continue; }
            r16 = r17 + r19;
            r16 = r15 / r16;
            block = 410; continue;
          case 398:
            r2 = r4 - r17;
            r2 = r2 - r19;
            r16 = r15 / r2;
          case 410:
            if (r17 === r1) { block = 449; continue; }
            if (r17 === r5) { block = 435; continue; }
            r2 = r1 - r5;
            r7 = r2 / r15;
            r2 = 4;
            r2 = r7 + r2;
            block = 470; continue;
          case 435:
            r1 = r0 - r1;
            r1 = r1 / r15;
            r2 = r1 + r4;
            block = 470; continue;
          case 449:
            r1 = r5 - r0;
            r7 = r1 / r15;
            r1 = 0;
            if (!(r5 < r0)) { block = 466; continue; }
            r1 = 6;
          case 466:
            r2 = r7 + r1;
          case 470:
            r15 = [];
            r1 = 6;
            r1 = r2 / r1;
            r15[0] = r1;
            r15[1] = r16;
            r15[2] = r3;
            block = 512; continue;
          case 495:
            r16 = [0, 0];
            r16[2] = r3;
            r15 = r16;
          case 512:
            r20 = r15;
            r19 = H.begin(r20);
            r15 = r20;
            step = H.next(r19); if (step) { r15 = step.value; } else { r19 = r15 = void 0; };
            r16 = r19;
            r12 = void 0;
            r10 = r16 === r12;
            r17 = void 0;
            if (r10) { block = 542; continue; }
            r17 = r15;
          case 542:
            r16 = void 0;
            if (r10) { block = 575; continue; }
            r15 = r20;
            step = H.next(r19); if (step) { r15 = step.value; } else { r19 = r15 = void 0; };
            r21 = r19;
            r11 = r21 === r12;
            r16 = void 0;
            r10 = r11;
            if (r11) { block = 575; continue; }
            r16 = r15;
            r10 = r11;
          case 575:
            r15 = void 0;
            if (r10) { block = 605; continue; }
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r21 = r19;
            r11 = r21 === r12;
            r15 = void 0;
            r10 = r11;
            if (r11) { block = 605; continue; }
            r15 = r20;
            r10 = r11;
          case 605:
            if (r10) { block = 611; continue; }
            H.close(r19, false);
          case 611:
            r18 = r15 * r18;
            r15 = 0.04;
            if (r18 < r15) { block = 649; continue; }
            r3 = 0.97;
            if (!(r18 > r3)) { block = 646; continue; }
            r18 = r3;
          case 646:
            r15 = r18;
          case 649:
            r20 = 0;
            r21 = r15;
            r22 = r21;
            r18 = r22;
            if (r16 === r20) { block = 1030; continue; }
            r3 = 0.5;
            if (r15 < r3) { block = 695; continue; }
            r23 = r15 + r16;
            r19 = r15 * r16;
            r19 = r23 - r19;
            block = 703; continue;
          case 695:
            r16 = r6 + r16;
            r19 = r15 * r16;
          case 703:
            r1 = r4 * r15;
            r1 = r1 - r19;
            r2 = 0.3333333333333333;
            r16 = r17 + r2;
            r15 = r16;
            if (!(r15 < r20)) { block = 736; continue; }
            r15 = r16 + r6;
          case 736:
            r16 = r15;
            if (!(r16 > r6)) { block = 747; continue; }
            r16 = r15 - r6;
          case 747:
            r7 = 0.16666666666666666;
            if (r16 < r7) { block = 810; continue; }
            r15 = r19;
            if (r16 < r3) { block = 829; continue; }
            r0 = 0.6666666666666666;
            r15 = r1;
            if (!(r16 < r0)) { block = 829; continue; }
            r9 = r19 - r1;
            r5 = 6;
            r0 = r0 - r16;
            r0 = r9 * r0;
            r0 = r0 * r5;
            r15 = r1 + r0;
            block = 829; continue;
          case 810:
            r5 = r19 - r1;
            r0 = 6;
            r0 = r5 * r0;
            r0 = r0 * r16;
            r15 = r1 + r0;
          case 829:
            r16 = r17;
            if (!(r16 < r20)) { block = 840; continue; }
            r16 = r17 + r6;
          case 840:
            r23 = r16;
            if (!(r23 > r6)) { block = 851; continue; }
            r23 = r16 - r6;
          case 851:
            if (r23 < r7) { block = 904; continue; }
            r16 = r19;
            if (r23 < r3) { block = 923; continue; }
            r0 = 0.6666666666666666;
            r16 = r1;
            if (!(r23 < r0)) { block = 923; continue; }
            r9 = r19 - r1;
            r0 = r0 - r23;
            r5 = 6;
            r0 = r9 * r0;
            r0 = r0 * r5;
            r16 = r1 + r0;
            block = 923; continue;
          case 904:
            r5 = r19 - r1;
            r0 = 6;
            r0 = r5 * r0;
            r0 = r0 * r23;
            r16 = r1 + r0;
          case 923:
            r2 = r17 - r2;
            r0 = r2;
            if (!(r0 < r20)) { block = 938; continue; }
            r0 = r2 + r6;
          case 938:
            r2 = r0;
            if (!(r6 < r2)) { block = 949; continue; }
            r2 = r0 - r6;
          case 949:
            if (r2 < r7) { block = 1002; continue; }
            r17 = r19;
            if (r2 < r3) { block = 1021; continue; }
            r3 = 0.6666666666666666;
            r17 = r1;
            if (!(r2 < r3)) { block = 1021; continue; }
            r0 = r19 - r1;
            r7 = 6;
            r3 = r3 - r2;
            r3 = r0 * r3;
            r3 = r3 * r7;
            r17 = r1 + r3;
            block = 1021; continue;
          case 1002:
            r7 = r19 - r1;
            r3 = 6;
            r3 = r7 * r3;
            r3 = r3 * r2;
            r17 = r1 + r3;
          case 1021:
            r21 = r17;
            r22 = r16;
            r18 = r15;
          case 1030:
            r16 = H.globalValue("Math");
            r15 = r16.round;
            r17 = 0;
            if (r18 < r20) { block = 1057; continue; }
            if (!(r18 > r6)) { block = 1054; continue; }
            r18 = r6;
          case 1054:
            r17 = r18;
          case 1057:
            r3 = r17 * r8;
            r16 = Reflect.apply(r15, r16, [r3]);
            r15 = r16.toString;
            r3 = 16;
            r16 = Reflect.apply(r15, r16, [r3]);
            r15 = r16.padStart;
            r19 = "0";
            r18 = Reflect.apply(r15, r16, [r4, r19]);
            r16 = H.globalValue("Math");
            r15 = r16.round;
            r17 = 0;
            if (r22 < r20) { block = 1124; continue; }
            if (!(r22 > r6)) { block = 1121; continue; }
            r22 = r6;
          case 1121:
            r17 = r22;
          case 1124:
            r1 = r17 * r8;
            r16 = Reflect.apply(r15, r16, [r1]);
            r15 = r16.toString;
            r16 = Reflect.apply(r15, r16, [r3]);
            r15 = r16.padStart;
            r17 = Reflect.apply(r15, r16, [r4, r19]);
            r16 = H.globalValue("Math");
            r15 = r16.round;
            r20 = 0;
            if (r21 < r20) { block = 1182; continue; }
            if (!(r21 > r6)) { block = 1179; continue; }
            r21 = r6;
          case 1179:
            r20 = r21;
          case 1182:
            r8 = r20 * r8;
            r16 = Reflect.apply(r15, r16, [r8]);
            r15 = r16.toString;
            r16 = Reflect.apply(r15, r16, [r3]);
            r15 = r16.padStart;
            r16 = Reflect.apply(r15, r16, [r4, r19]);
            r14 = H.globalValue("HermesInternal");
            r15 = r14.concat;
            r14 = "#";
            r14 = Reflect.apply(r15, r14, [r18, r17, r16]);
            return r14;
          case 1239:
            return r13;
        }
      }
    }, env);
  }

  // F14321 · deriveDetail
  function make14321(env) {
    return H.capture(function deriveDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = arg1;
      r11 = 0;
      r5 = r6 < r11;
      if (!(r5)) {
        r0 = 1;
        if (!(!(r6 > r0))) {
          r6 = r0;
        }
        r11 = r6;
      }
      r6 = {sphereLat: null, sphereLon: null, coneSeg: null, cylinderSeg: null, torusRing: null, torusTube: null};
      r7 = globalThis;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r12 = H.globalValue("Math");
      r8 = r12.round;
      r2 = 12;
      r0 = r2 * r11;
      r8 = Reflect.apply(r8, r12, [r0]);
      r0 = 4;
      r8 = Reflect.apply(r9, r10, [r0, r8]);
      r6.sphereLat = r8;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r12 = H.globalValue("Math");
      r8 = r12.round;
      r1 = 16;
      r0 = r1 * r11;
      r8 = Reflect.apply(r8, r12, [r0]);
      r3 = 6;
      r8 = Reflect.apply(r9, r10, [r3, r8]);
      r6.sphereLon = r8;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r12 = H.globalValue("Math");
      r8 = r12.round;
      r0 = r1 * r11;
      r8 = Reflect.apply(r8, r12, [r0]);
      r0 = 5;
      r8 = Reflect.apply(r9, r10, [r0, r8]);
      r6.coneSeg = r8;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r12 = H.globalValue("Math");
      r8 = r12.round;
      r4 = r1 * r11;
      r8 = Reflect.apply(r8, r12, [r4]);
      r8 = Reflect.apply(r9, r10, [r0, r8]);
      r6.cylinderSeg = r8;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r12 = H.globalValue("Math");
      r8 = r12.round;
      r2 = r2 * r11;
      r8 = Reflect.apply(r8, r12, [r2]);
      r8 = Reflect.apply(r9, r10, [r3, r8]);
      r6.torusRing = r8;
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r10 = H.globalValue("Math");
      r7 = r10.round;
      r1 = r1 * r11;
      r7 = Reflect.apply(r7, r10, [r1]);
      r7 = Reflect.apply(r8, r9, [r0, r7]);
      r6.torusTube = r7;
      return r6;
    }, env);
  }

  // F14322 · estimateShapeFaces
  function make14322(env) {
    return H.capture(function estimateShapeFaces(arg1, arg2) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = "box";
      if (!(r1 === r3)) {
        r1 = arg2;
        r2 = "sphere";
        if (!(r2 === r3)) {
          r2 = "cone";
          if (!(r2 === r3)) {
            r2 = "cylinder";
            if (!(r2 === r3)) {
              r2 = "torus";
              if (!(r2 === r3)) {
                r0 = 0;
                return r0;
              }
              r3 = r1.torusRing;
              r2 = r1.torusTube;
              r2 = r3 * r2;
              r0 = 2;
              r0 = r2 * r0;
              return r0;
            }
            r2 = r1.cylinderSeg;
            r0 = 4;
            r0 = r2 * r0;
            return r0;
          }
          r2 = r1.coneSeg;
          r0 = 2;
          r0 = r2 * r0;
          return r0;
        }
        r2 = r1.sphereLat;
        r1 = r1.sphereLon;
        r1 = r2 * r1;
        r0 = 2;
        r0 = r1 * r0;
        return r0;
      }
      r0 = 12;
      return r0;
    }, env);
  }

  // F14323 · estimateSceneFaces
  function make14323(env) {
    return H.capture(function estimateSceneFaces(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r4 = arg2;
              r0 = 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 16:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 56; continue; }
              handler = 49;
              r7 = r0;
              r6 = r5[18];
              r6 = Reflect.apply(r6, r1, [r8, r4]);
              r0 = r7 + r6;
              block = 16; continue;
            case 49:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 56:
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

  // F14324 · selectSceneDetail
  function make14324(env) {
    return H.capture(function selectSceneDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r7 = r9[17];
            r4 = 0.3;
            r5 = void 0;
            r7 = Reflect.apply(r7, r5, [r4]);
            r0 = 1;
            r2 = 0.05;
            r4 = 0.29999999899999996;
          case 50:
            r7 = r9[17];
            r7 = Reflect.apply(r7, r5, [r0]);
            r10 = r9[19];
            r3 = Reflect.apply(r10, r5, [r8, r7]);
            r6 = r9[7];
            r1 = r0;
            if (r3 <= r6) { block = 90; continue; }
            r0 = r1 - r2;
            if (r4 <= r0) { block = 50; continue; }
            return r7;
          case 90:
            return r7;
        }
      }
    }, env);
  }

  // F14325 · shapeDimensions
  function make14325(env) {
    return H.capture(function shapeDimensions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = arg2;
      r8 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.isArray;
      r4 = Reflect.apply(r4, r5, [r6]);
      r5 = r6;
      if (!(r4)) {
        r2 = void 0;
        if (!(r6 === r2)) {
          r4 = [];
          r4[0] = r6;
        } else {
          r4 = [];
        }
        r5 = r4;
      }
      r4 = env;
      r9 = r4[0];
      r6 = r4[1];
      r4 = r6[7];
      r2 = void 0;
      r4 = Reflect.apply(r9, r2, [r4]);
      r7 = r4.asNumber;
      r4 = r5[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r0 = 1;
      r7 = r0;
      if (!(r4 === r2)) {
        r11 = H.globalValue("Number");
        r10 = r11.isFinite;
        r10 = Reflect.apply(r10, r11, [r4]);
        r7 = r0;
        if (r10) {
          r1 = 0;
          r3 = r4 > r1;
          r7 = r0;
          if (r3) {
            r7 = r4;
          }
        }
      }
      r11 = arg1;
      r4 = r6[7];
      r4 = Reflect.apply(r9, r2, [r4]);
      r10 = r4.asNumber;
      r4 = r5[1];
      r4 = Reflect.apply(r10, r2, [r4]);
      r10 = "box";
      r3 = r11 === r10;
      r12 = r7;
      if (!(r3)) {
        r0 = 2;
        r12 = r7 * r0;
      }
      r10 = r12;
      if (!(r4 === r2)) {
        r14 = H.globalValue("Number");
        r13 = r14.isFinite;
        r13 = Reflect.apply(r13, r14, [r4]);
        r10 = r12;
        if (r13) {
          r0 = 0;
          r10 = r12;
          if (!(!(r4 > r0))) {
            r10 = r4;
          }
        }
      }
      if (!(r3)) {
        r4 = "torus";
        if (!(r11 === r4)) {
          r4 = [];
          r4[0] = r7;
          r4[1] = r10;
          r0 = 0;
          r4[2] = r0;
          return r4;
        }
        r4 = [];
        r4[0] = r7;
        r11 = r6[7];
        r11 = Reflect.apply(r9, r2, [r11]);
        r12 = r11.asNumber;
        r11 = r5[1];
        r12 = Reflect.apply(r12, r2, [r11]);
        r0 = 0.4;
        r1 = r7 * r0;
        r11 = r1;
        if (!(r12 === r2)) {
          r14 = H.globalValue("Number");
          r13 = r14.isFinite;
          r13 = Reflect.apply(r13, r14, [r12]);
          r11 = r1;
          if (r13) {
            r0 = 0;
            r11 = r1;
            if (!(!(r12 > r0))) {
              r11 = r12;
            }
          }
        }
        r4[1] = r11;
        r0 = 0;
        r4[2] = r0;
        return r4;
      }
      r4 = [];
      r4[0] = r7;
      r4[1] = r10;
      r6 = r6[7];
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = r6.asNumber;
      r5 = r5[2];
      r6 = Reflect.apply(r6, r2, [r5]);
      r5 = r7;
      if (!(r6 === r2)) {
        r9 = H.globalValue("Number");
        r8 = r9.isFinite;
        r8 = Reflect.apply(r8, r9, [r6]);
        r5 = r7;
        if (r8) {
          r0 = 0;
          r5 = r7;
          if (!(!(r6 > r0))) {
            r5 = r6;
          }
        }
      }
      r4[2] = r5;
      return r4;
    }, env);
  }

  // F14326 · generateGeometry
  function make14326(env) {
    return H.capture(function generateGeometry(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r17 = arg1;
            r15 = arg2;
            r14 = "box";
            if (r14 === r17) { block = 1847; continue; }
            r16 = arg3;
            r18 = "sphere";
            if (r18 === r17) { block = 1453; continue; }
            r19 = "cone";
            if (r19 === r17) { block = 1091; continue; }
            r20 = "cylinder";
            if (r20 === r17) { block = 537; continue; }
            r21 = "torus";
            if (r21 === r17) { block = 96; continue; }
            r17 = {vertices: null, faces: null};
            r22 = [];
            r17.vertices = r22;
            r22 = [];
            r17.faces = r22;
            return r17;
          case 96:
            r17 = r13[20];
            r11 = void 0;
            r21 = Reflect.apply(r17, r11, [r21, r15]);
            r22 = r21;
            r17 = H.begin(r22);
            r21 = r22;
            step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
            r23 = r17;
            r10 = r23 === r11;
            r25 = void 0;
            if (r10) { block = 136; continue; }
            r25 = r21;
          case 136:
            r21 = void 0;
            if (r10) { block = 166; continue; }
            step = H.next(r17); if (step) { r22 = step.value; } else { r17 = r22 = void 0; };
            r23 = r17;
            r12 = r23 === r11;
            r21 = void 0;
            r10 = r12;
            if (r12) { block = 166; continue; }
            r21 = r22;
            r10 = r12;
          case 166:
            if (r10) { block = 172; continue; }
            H.close(r17, false);
          case 172:
            r24 = r16.torusRing;
            r23 = r16.torusTube;
            r22 = [];
            r9 = 0;
            r10 = r9 <= r24;
            r3 = 1;
            r17 = globalThis;
            r5 = 2;
            r6 = 0;
            if (!r10) { block = 409; continue; }
          case 210:
            r1 = r6 / r24;
            r26 = H.globalValue("Math");
            r26 = r26.PI;
            r1 = r1 * r26;
            r2 = r1 * r5;
            r10 = r9 <= r23;
            r1 = r6;
            r0 = 0;
            if (!r10) { block = 398; continue; }
          case 249:
            r4 = r0 / r23;
            r26 = H.globalValue("Math");
            r26 = r26.PI;
            r4 = r4 * r26;
            r4 = r4 * r5;
            r27 = H.globalValue("Math");
            r26 = r27.cos;
            r26 = Reflect.apply(r26, r27, [r4]);
            r26 = r21 * r26;
            r29 = r25 + r26;
            r27 = r22.push;
            r28 = H.globalValue("Math");
            r26 = r28.cos;
            r26 = Reflect.apply(r26, r28, [r2]);
            r28 = r26 * r29;
            r26 = [];
            r26[0] = r28;
            r30 = H.globalValue("Math");
            r28 = r30.sin;
            r28 = Reflect.apply(r28, r30, [r4]);
            r28 = r21 * r28;
            r26[1] = r28;
            r30 = H.globalValue("Math");
            r28 = r30.sin;
            r28 = Reflect.apply(r28, r30, [r2]);
            r28 = r28 * r29;
            r26[2] = r28;
            r26 = Reflect.apply(r27, r22, [r26]);
            r0 = r0 + r3;
            if (r0 <= r23) { block = 249; continue; }
          case 398:
            r6 = r1 + r3;
            if (r6 <= r24) { block = 210; continue; }
          case 409:
            r21 = [];
            r17 = r23 + r3;
            r10 = r9 < r24;
            r6 = 0;
            if (!r10) { block = 521; continue; }
          case 426:
            r10 = r9 < r23;
            r2 = r6 * r17;
            r5 = r6 + r3;
            r0 = r5 * r17;
            r1 = 0;
            if (!r10) { block = 514; continue; }
          case 447:
            r7 = r2 + r1;
            r8 = r0 + r1;
            r4 = r8 + r3;
            r27 = r21.push;
            r26 = [];
            r26[0] = r7;
            r26[1] = r4;
            r26[2] = r8;
            r25 = [];
            r25[0] = r7;
            r7 = r7 + r3;
            r25[1] = r7;
            r25[2] = r4;
            r25 = Reflect.apply(r27, r21, [r26, r25]);
            r1 = r1 + r3;
            if (r1 < r23) { block = 447; continue; }
          case 514:
            r6 = r5;
            if (r6 < r24) { block = 426; continue; }
          case 521:
            r17 = {vertices: null, faces: null};
            r17.vertices = r22;
            r17.faces = r21;
            return r17;
          case 537:
            r17 = r13[20];
            r11 = void 0;
            r20 = Reflect.apply(r17, r11, [r20, r15]);
            r21 = r20;
            r17 = H.begin(r21);
            r20 = r21;
            step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
            r22 = r17;
            r10 = r22 === r11;
            r22 = void 0;
            if (r10) { block = 577; continue; }
            r22 = r20;
          case 577:
            r20 = void 0;
            if (r10) { block = 607; continue; }
            step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
            r23 = r17;
            r12 = r23 === r11;
            r20 = void 0;
            r10 = r12;
            if (r12) { block = 607; continue; }
            r20 = r21;
            r10 = r12;
          case 607:
            if (r10) { block = 613; continue; }
            H.close(r17, false);
          case 613:
            r17 = r16.cylinderSeg;
            r9 = 2;
            r0 = r20 / r9;
            r20 = [0];
            r20[1] = r0;
            r3 = 0;
            r20[2] = r3;
            r21 = [];
            r21[0] = r20;
            r1 = -r0;
            r20 = [0];
            r20[1] = r1;
            r20[2] = r3;
            r21[1] = r20;
            r10 = r3 < r17;
            r20 = globalThis;
            r6 = 1;
            r5 = 0;
            if (!r10) { block = 793; continue; }
          case 693:
            r2 = r5 / r17;
            r23 = H.globalValue("Math");
            r23 = r23.PI;
            r2 = r2 * r23;
            r2 = r2 * r9;
            r24 = r21.push;
            r25 = H.globalValue("Math");
            r23 = r25.cos;
            r23 = Reflect.apply(r23, r25, [r2]);
            r25 = r23 * r22;
            r23 = [];
            r23[0] = r25;
            r23[1] = r0;
            r26 = H.globalValue("Math");
            r25 = r26.sin;
            r25 = Reflect.apply(r25, r26, [r2]);
            r25 = r25 * r22;
            r23[2] = r25;
            r23 = Reflect.apply(r24, r21, [r23]);
            r5 = r5 + r6;
            if (r5 < r17) { block = 693; continue; }
          case 793:
            r10 = r3 < r17;
            r5 = 0;
            if (!r10) { block = 902; continue; }
          case 802:
            r0 = r5 / r17;
            r23 = H.globalValue("Math");
            r23 = r23.PI;
            r0 = r0 * r23;
            r0 = r0 * r9;
            r24 = r21.push;
            r25 = H.globalValue("Math");
            r23 = r25.cos;
            r23 = Reflect.apply(r23, r25, [r0]);
            r25 = r23 * r22;
            r23 = [];
            r23[0] = r25;
            r23[1] = r1;
            r26 = H.globalValue("Math");
            r25 = r26.sin;
            r25 = Reflect.apply(r25, r26, [r0]);
            r25 = r25 * r22;
            r23[2] = r25;
            r23 = Reflect.apply(r24, r21, [r23]);
            r5 = r5 + r6;
            if (r5 < r17) { block = 802; continue; }
          case 902:
            r20 = [];
            r10 = r3 < r17;
            r3 = 0;
            if (!r10) { block = 1075; continue; }
          case 918:
            r5 = r3 + r6;
            r1 = r5 % r17;
            r0 = r9 + r3;
            r2 = r9 + r1;
            r22 = r9 + r17;
            r26 = r22 + r1;
            r25 = r9 + r17;
            r24 = r20.push;
            r23 = [];
            r23[0] = r0;
            r23[1] = r2;
            r23[2] = r26;
            r22 = [];
            r22[0] = r0;
            r22[1] = r26;
            r25 = r25 + r3;
            r22[2] = r25;
            r22 = Reflect.apply(r24, r20, [r23, r22]);
            r23 = r20.push;
            r22 = [0];
            r22[1] = r2;
            r22[2] = r0;
            r22 = Reflect.apply(r23, r20, [r22]);
            r23 = r20.push;
            r24 = r9 + r17;
            r22 = [1];
            r24 = r24 + r3;
            r22[1] = r24;
            r24 = r9 + r17;
            r24 = r24 + r1;
            r22[2] = r24;
            r22 = Reflect.apply(r23, r20, [r22]);
            r3 = r5;
            if (r3 < r17) { block = 918; continue; }
          case 1075:
            r17 = {vertices: null, faces: null};
            r17.vertices = r21;
            r17.faces = r20;
            return r17;
          case 1091:
            r17 = r13[20];
            r11 = void 0;
            r19 = Reflect.apply(r17, r11, [r19, r15]);
            r20 = r19;
            r17 = H.begin(r20);
            r19 = r20;
            step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
            r21 = r17;
            r10 = r21 === r11;
            r21 = void 0;
            if (r10) { block = 1131; continue; }
            r21 = r19;
          case 1131:
            r19 = void 0;
            if (r10) { block = 1161; continue; }
            step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
            r22 = r17;
            r12 = r22 === r11;
            r19 = void 0;
            r10 = r12;
            if (r12) { block = 1161; continue; }
            r19 = r20;
            r10 = r12;
          case 1161:
            if (r10) { block = 1167; continue; }
            H.close(r17, false);
          case 1167:
            r17 = r16.coneSeg;
            r5 = 2;
            r6 = r19 / r5;
            r19 = [0];
            r19[1] = r6;
            r9 = 0;
            r19[2] = r9;
            r20 = [];
            r20[0] = r19;
            r1 = -r6;
            r19 = [0];
            r19[1] = r1;
            r19[2] = r9;
            r20[1] = r19;
            r10 = r9 < r17;
            r19 = globalThis;
            r3 = 1;
            r6 = 0;
            if (!r10) { block = 1347; continue; }
          case 1247:
            r0 = r6 / r17;
            r22 = H.globalValue("Math");
            r22 = r22.PI;
            r0 = r0 * r22;
            r0 = r0 * r5;
            r23 = r20.push;
            r24 = H.globalValue("Math");
            r22 = r24.cos;
            r22 = Reflect.apply(r22, r24, [r0]);
            r24 = r22 * r21;
            r22 = [];
            r22[0] = r24;
            r22[1] = r1;
            r25 = H.globalValue("Math");
            r24 = r25.sin;
            r24 = Reflect.apply(r24, r25, [r0]);
            r24 = r24 * r21;
            r22[2] = r24;
            r22 = Reflect.apply(r23, r20, [r22]);
            r6 = r6 + r3;
            if (r6 < r17) { block = 1247; continue; }
          case 1347:
            r19 = [];
            r10 = r9 < r17;
            r6 = 0;
            if (!r10) { block = 1437; continue; }
          case 1360:
            r2 = r5 + r6;
            r1 = r6 + r3;
            r0 = r1 % r17;
            r0 = r5 + r0;
            r22 = r19.push;
            r21 = [];
            r21[0] = r2;
            r21[1] = r9;
            r21[2] = r0;
            r21 = Reflect.apply(r22, r19, [r21]);
            r22 = r19.push;
            r21 = [1];
            r21[1] = r2;
            r21[2] = r0;
            r21 = Reflect.apply(r22, r19, [r21]);
            r6 = r1;
            if (r6 < r17) { block = 1360; continue; }
          case 1437:
            r17 = {vertices: null, faces: null};
            r17.vertices = r20;
            r17.faces = r19;
            return r17;
          case 1453:
            r17 = r13[20];
            r12 = void 0;
            r19 = Reflect.apply(r17, r12, [r18, r15]);
            r17 = r19;
            r18 = H.begin(r17);
            step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
            r17 = r18;
            r10 = r17 === r12;
            r17 = void 0;
            if (r10) { block = 1490; continue; }
            r17 = r19;
          case 1490:
            if (r10) { block = 1496; continue; }
            H.close(r18, false);
          case 1496:
            r20 = r16.sphereLat;
            r19 = r16.sphereLon;
            r18 = [];
            r9 = 0;
            r10 = r9 <= r20;
            r3 = 1;
            r16 = globalThis;
            r5 = 2;
            r6 = 0;
            if (!r10) { block = 1723; continue; }
          case 1534:
            r1 = r6 / r20;
            r21 = H.globalValue("Math");
            r21 = r21.PI;
            r1 = r1 * r21;
            r22 = H.globalValue("Math");
            r21 = r22.sin;
            r22 = Reflect.apply(r21, r22, [r1]);
            r23 = H.globalValue("Math");
            r21 = r23.cos;
            r21 = Reflect.apply(r21, r23, [r1]);
            r21 = r21 * r17;
            r10 = r9 <= r19;
            r1 = r6;
            r0 = 0;
            if (!r10) { block = 1712; continue; }
          case 1604:
            r2 = r0 / r19;
            r23 = H.globalValue("Math");
            r23 = r23.PI;
            r2 = r2 * r23;
            r2 = r2 * r5;
            r24 = r18.push;
            r25 = H.globalValue("Math");
            r23 = r25.cos;
            r23 = Reflect.apply(r23, r25, [r2]);
            r23 = r23 * r22;
            r25 = r23 * r17;
            r23 = [];
            r23[0] = r25;
            r23[1] = r21;
            r26 = H.globalValue("Math");
            r25 = r26.sin;
            r25 = Reflect.apply(r25, r26, [r2]);
            r25 = r25 * r22;
            r25 = r25 * r17;
            r23[2] = r25;
            r23 = Reflect.apply(r24, r18, [r23]);
            r0 = r0 + r3;
            if (r0 <= r19) { block = 1604; continue; }
          case 1712:
            r6 = r1 + r3;
            if (r6 <= r20) { block = 1534; continue; }
          case 1723:
            r17 = [];
            r16 = r19 + r3;
            r10 = r9 < r20;
            r6 = 0;
            if (!r10) { block = 1831; continue; }
          case 1740:
            r10 = r9 < r19;
            r0 = r6 * r16;
            r5 = r6;
            r1 = 0;
            if (!r10) { block = 1823; continue; }
          case 1756:
            r2 = r0 + r1;
            r21 = r2 + r16;
            r24 = r21 + r3;
            r23 = r17.push;
            r22 = [];
            r22[0] = r2;
            r22[1] = r24;
            r22[2] = r21;
            r21 = [];
            r21[0] = r2;
            r2 = r2 + r3;
            r21[1] = r2;
            r21[2] = r24;
            r21 = Reflect.apply(r23, r17, [r22, r21]);
            r1 = r1 + r3;
            if (r1 < r19) { block = 1756; continue; }
          case 1823:
            r6 = r5 + r3;
            if (r6 < r20) { block = 1740; continue; }
          case 1831:
            r16 = {vertices: null, faces: null};
            r16.vertices = r18;
            r16.faces = r17;
            return r16;
          case 1847:
            r13 = r13[20];
            r11 = void 0;
            r13 = Reflect.apply(r13, r11, [r14, r15]);
            r17 = r13;
            r16 = H.begin(r17);
            r13 = r17;
            step = H.next(r16); if (step) { r13 = step.value; } else { r16 = r13 = void 0; };
            r14 = r16;
            r10 = r14 === r11;
            r15 = void 0;
            if (r10) { block = 1887; continue; }
            r15 = r13;
          case 1887:
            r14 = void 0;
            if (r10) { block = 1920; continue; }
            r13 = r17;
            step = H.next(r16); if (step) { r13 = step.value; } else { r16 = r13 = void 0; };
            r18 = r16;
            r12 = r18 === r11;
            r14 = void 0;
            r10 = r12;
            if (r12) { block = 1920; continue; }
            r14 = r13;
            r10 = r12;
          case 1920:
            r13 = void 0;
            if (r10) { block = 1950; continue; }
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r12 = r18 === r11;
            r13 = void 0;
            r10 = r12;
            if (r12) { block = 1950; continue; }
            r13 = r17;
            r10 = r12;
          case 1950:
            if (r10) { block = 1956; continue; }
            H.close(r16, false);
          case 1956:
            r6 = 2;
            r5 = r15 / r6;
            r3 = r14 / r6;
            r6 = r13 / r6;
            r9 = -r5;
            r13 = [];
            r13[0] = r9;
            r1 = -r3;
            r13[1] = r1;
            r0 = -r6;
            r13[2] = r0;
            r15 = [];
            r15[0] = r13;
            r13 = [];
            r13[0] = r5;
            r13[1] = r1;
            r13[2] = r0;
            r15[1] = r13;
            r13 = [];
            r13[0] = r5;
            r13[1] = r3;
            r13[2] = r0;
            r15[2] = r13;
            r13 = [];
            r13[0] = r9;
            r13[1] = r3;
            r13[2] = r0;
            r15[3] = r13;
            r13 = [];
            r13[0] = r9;
            r13[1] = r1;
            r13[2] = r6;
            r15[4] = r13;
            r13 = [];
            r13[0] = r5;
            r13[1] = r1;
            r13[2] = r6;
            r15[5] = r13;
            r13 = [];
            r13[0] = r5;
            r13[1] = r3;
            r13[2] = r6;
            r15[6] = r13;
            r13 = [];
            r13[0] = r9;
            r13[1] = r3;
            r13[2] = r6;
            r15[7] = r13;
            r14 = [];
            r13 = [0, 2, 1];
            r14[0] = r13;
            r13 = [0, 3, 2];
            r14[1] = r13;
            r13 = [4, 5, 6];
            r14[2] = r13;
            r13 = [4, 6, 7];
            r14[3] = r13;
            r13 = [0, 1, 5];
            r14[4] = r13;
            r13 = [0, 5, 4];
            r14[5] = r13;
            r13 = [3, 6, 2];
            r14[6] = r13;
            r13 = [3, 7, 6];
            r14[7] = r13;
            r13 = [0, 4, 7];
            r14[8] = r13;
            r13 = [0, 7, 3];
            r14[9] = r13;
            r13 = [1, 2, 6];
            r14[10] = r13;
            r13 = [1, 6, 5];
            r14[11] = r13;
            r13 = {vertices: null, faces: null};
            r13.vertices = r15;
            r13.faces = r14;
            return r13;
        }
      }
    }, env);
  }

  // F14327 · applyMeshTransform
  function make14327(env) {
    return H.capture(function applyMeshTransform(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r3 = arg1;
      r4 = arg2;
      r6 = r3[0];
      r5 = r4.scale;
      r5 = r5[0];
      r5 = r6 * r5;
      r6 = [];
      r6[0] = r5;
      r7 = r3[1];
      r5 = r4.scale;
      r5 = r5[1];
      r5 = r7 * r5;
      r6[1] = r5;
      r5 = r3[2];
      r3 = r4.scale;
      r3 = r3[2];
      r3 = r5 * r3;
      r6[2] = r3;
      r7 = r4.rotation;
      r5 = r6;
      r3 = H.begin(r5);
      r6 = r5;
      step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r8;
      }
      r11 = void 0;
      if (!(r0)) {
        r8 = r5;
        step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
        r9 = r3;
        r2 = r9 === r1;
        r11 = void 0;
        r0 = r2;
        if (!(r2)) {
          r11 = r8;
          r0 = r2;
        }
      }
      r9 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r8 = r3;
        r2 = r8 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r5 = r7;
      r3 = H.begin(r5);
      r7 = r5;
      step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
      r8 = r3;
      r0 = r8 === r1;
      r13 = void 0;
      if (!(r0)) {
        r13 = r7;
      }
      r12 = void 0;
      if (!(r0)) {
        r7 = r5;
        step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
        r8 = r3;
        r2 = r8 === r1;
        r12 = void 0;
        r0 = r2;
        if (!(r2)) {
          r12 = r7;
          r0 = r2;
        }
      }
      r10 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r10 = void 0;
        r0 = r2;
        if (!(r2)) {
          r10 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r5 = globalThis;
      r7 = H.globalValue("Math");
      r3 = r7.cos;
      r3 = Reflect.apply(r3, r7, [r13]);
      r8 = H.globalValue("Math");
      r7 = r8.sin;
      r7 = Reflect.apply(r7, r8, [r13]);
      r13 = r11 * r3;
      r8 = r9 * r7;
      r8 = r13 - r8;
      r7 = r11 * r7;
      r3 = r9 * r3;
      r7 = r7 + r3;
      r9 = H.globalValue("Math");
      r3 = r9.cos;
      r3 = Reflect.apply(r3, r9, [r12]);
      r11 = H.globalValue("Math");
      r9 = r11.sin;
      r11 = Reflect.apply(r9, r11, [r12]);
      r12 = r6 * r3;
      r9 = r7 * r11;
      r9 = r12 + r9;
      r6 = -r6;
      r6 = r6 * r11;
      r3 = r7 * r3;
      r3 = r6 + r3;
      r7 = H.globalValue("Math");
      r6 = r7.cos;
      r6 = Reflect.apply(r6, r7, [r10]);
      r7 = H.globalValue("Math");
      r5 = r7.sin;
      r7 = Reflect.apply(r5, r7, [r10]);
      r10 = r9 * r6;
      r5 = r8 * r7;
      r10 = r10 - r5;
      r5 = [];
      r5[0] = r10;
      r7 = r9 * r7;
      r6 = r8 * r6;
      r6 = r7 + r6;
      r5[1] = r6;
      r5[2] = r3;
      r6 = r5[0];
      r3 = r4.position;
      r3 = r3[0];
      r6 = r6 + r3;
      r3 = [];
      r3[0] = r6;
      r7 = r5[1];
      r6 = r4.position;
      r6 = r6[1];
      r6 = r7 + r6;
      r3[1] = r6;
      r5 = r5[2];
      r4 = r4.position;
      r4 = r4[2];
      r4 = r5 + r4;
      r3[2] = r4;
      return r3;
    }, env);
  }

  // F14328 · buildSceneGeometry
  function make14328(env) {
    return H.capture(function buildSceneGeometry(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r5 = arg2;
              r4 = arg3;
              r3 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = [];
              r1 = arg1;
              r2 = H.begin(r1);
            case 33:
              handler = -1;
              r13 = r1;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r3) { block = 378; continue; }
              handler = 371;
              r11 = r13;
              r16 = r12[21];
              r15 = r13.shape;
              r14 = r13.size;
              r10 = Reflect.apply(r16, r3, [r15, r14, r5]);
              r14 = r12[15];
              r13 = r13.color;
              r14 = Reflect.apply(r14, r3, [r13]);
              r13 = r4;
              if (!r14) { block = 103; continue; }
              r14 = r11;
              r13 = r14.color;
            case 103:
              handler = 371;
              r9 = r13;
              r13 = r10;
              r15 = r13.faces;
              r13 = r15;
              r14 = H.begin(r13);
            case 121:
              handler = 371;
              r15 = r13;
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r15 = r14;
              if (r15 === r3) { block = 366; continue; }
              handler = 359;
              r18 = r16;
              r15 = H.begin(r18);
              r16 = r18;
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r16 = r15;
              r16 = r16 === r3;
              r17 = void 0;
              if (r16) { block = 166; continue; }
              r17 = r19;
            case 166:
              handler = 359;
              r8 = r17;
              r17 = void 0;
              if (r16) { block = 202; continue; }
              r19 = r18;
              step = H.next(r15); if (step) { r20 = step.value; } else { r15 = r20 = void 0; };
              r19 = r15;
              r19 = r19 === r3;
              r17 = void 0;
              r16 = r19;
              if (r19) { block = 202; continue; }
              r17 = r20;
              r16 = r19;
            case 202:
              handler = 359;
              r7 = r17;
              r17 = void 0;
              if (r16) { block = 235; continue; }
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r18 = r15;
              r18 = r18 === r3;
              r17 = void 0;
              r16 = r18;
              if (r18) { block = 235; continue; }
              r17 = r19;
              r16 = r18;
            case 235:
              handler = 359;
              r6 = r17;
              if (r16) { block = 244; continue; }
              H.close(r15, false);
            case 244:
              handler = 359;
              r16 = r0.push;
              r15 = {points: null, color: null};
              r20 = r12[22];
              r18 = r10;
              r19 = r18.vertices;
              r17 = r8;
              r17 = r19[r17];
              r19 = r11;
              r21 = Reflect.apply(r20, r3, [r17, r19]);
              r17 = [];
              r17[0] = r21;
              r22 = r18.vertices;
              r21 = r7;
              r21 = r22[r21];
              r21 = Reflect.apply(r20, r3, [r21, r19]);
              r17[1] = r21;
              r21 = r18.vertices;
              r18 = r6;
              r18 = r21[r18];
              r18 = Reflect.apply(r20, r3, [r18, r19]);
              r17[2] = r18;
              r15.points = r17;
              r17 = r9;
              r15.color = r17;
              r15 = Reflect.apply(r16, r0, [r15]);
              block = 121; continue;
            case 359:
              handler = 371;
              r13 = caught;
              H.close(r14, true);
              throw r13;
            case 366:
              handler = 371;
              block = 33; continue;
            case 371:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 378:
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

  // F14329 · orientPoint
  function make14329(env) {
    return H.capture(function orientPoint(arg1, arg2, arg3) {
      const global_Math = H.globalValue("Math");
      const get_cos = global_Math.cos;
      const value = Reflect.apply(get_cos, global_Math, [arg2]);
      const global_Math2 = H.globalValue("Math");
      const get_sin = global_Math2.sin;
      const value2 = Reflect.apply(get_sin, global_Math2, [arg2]);
      const value3 = arg1[0];
      const value4 = value3 * value;
      const value5 = arg1[2];
      const value6 = value5 * value2;
      const value7 = value4 + value6;
      const value8 = arg1[0];
      const value9 = -value8;
      const value10 = value9 * value2;
      const value11 = arg1[2];
      const value12 = value11 * value;
      const value13 = value10 + value12;
      const global_Math3 = H.globalValue("Math");
      const get_cos2 = global_Math3.cos;
      const value14 = Reflect.apply(get_cos2, global_Math3, [arg3]);
      const global_Math4 = H.globalValue("Math");
      const get_sin2 = global_Math4.sin;
      const value15 = Reflect.apply(get_sin2, global_Math4, [arg3]);
      const value16 = arg1[1];
      const value17 = value16 * value14;
      const value18 = value13 * value15;
      const value19 = value17 - value18;
      const value20 = arg1[1];
      const value21 = value20 * value15;
      const value22 = value13 * value14;
      const value23 = value21 + value22;
      const value24 = [];
      value24[0] = value7;
      value24[1] = value19;
      value24[2] = value23;
      return value24;
    }, env);
  }

  // F14330 · projectPoint
  function make14330(env) {
    return H.capture(function projectPoint(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r10 = arg2;
            r12 = r10.yaw;
            r15 = r10.pitch;
            r8 = globalThis;
            r11 = H.globalValue("Math");
            r7 = r11.cos;
            r13 = Reflect.apply(r7, r11, [r12]);
            r11 = H.globalValue("Math");
            r7 = r11.sin;
            r11 = Reflect.apply(r7, r11, [r12]);
            r7 = r9[0];
            r12 = r7 * r13;
            r7 = r9[2];
            r7 = r7 * r11;
            r12 = r12 + r7;
            r7 = r9[0];
            r7 = -r7;
            r11 = r7 * r11;
            r7 = r9[2];
            r7 = r7 * r13;
            r13 = r11 + r7;
            r11 = H.globalValue("Math");
            r7 = r11.cos;
            r7 = Reflect.apply(r7, r11, [r15]);
            r14 = H.globalValue("Math");
            r11 = r14.sin;
            r14 = Reflect.apply(r11, r14, [r15]);
            r11 = r9[1];
            r15 = r11 * r7;
            r11 = r13 * r14;
            r11 = r15 - r11;
            r9 = r9[1];
            r9 = r9 * r14;
            r7 = r13 * r7;
            r9 = r9 + r7;
            r7 = [];
            r7[0] = r12;
            r7[1] = r11;
            r7[2] = r9;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r9 = r10.zoom;
            r11 = Reflect.apply(r11, r12, [r9]);
            r9 = 1;
            r12 = r9;
            if (!r11) { block = 216; continue; }
            r12 = r10.zoom;
          case 216:
            r11 = 0.3;
            r5 = r12 < r11;
            if (r5) { block = 246; continue; }
            r0 = 5;
            if (!(r12 > r0)) { block = 243; continue; }
            r12 = r0;
          case 243:
            r11 = r12;
          case 246:
            r13 = env;
            r5 = r13[10];
            r0 = r5 / r11;
            r11 = r7[2];
            r0 = r0 - r11;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r0]);
            if (!r11) { block = 295; continue; }
            r6 = r13[11];
            r5 = r0;
            if (r5 > r6) { block = 299; continue; }
          case 295:
            r5 = r13[11];
          case 299:
            r12 = r10.height;
            r6 = r12 < r9;
            r11 = r9;
            if (r6) { block = 330; continue; }
            r0 = 4000;
            if (!(r12 > r0)) { block = 327; continue; }
            r12 = r0;
          case 327:
            r11 = r12;
          case 330:
            r2 = 2;
            r0 = r11 / r2;
            r12 = H.globalValue("Math");
            r11 = r12.tan;
            r6 = r13[9];
            r1 = r6 / r2;
            r11 = Reflect.apply(r11, r12, [r1]);
            r0 = r0 / r11;
            r12 = r10.width;
            r6 = r12 < r9;
            r11 = r9;
            if (r6) { block = 397; continue; }
            r1 = 4000;
            if (!(r12 > r1)) { block = 394; continue; }
            r12 = r1;
          case 394:
            r11 = r12;
          case 397:
            r4 = r11 / r2;
            r11 = r7[0];
            r1 = r11 * r0;
            r10 = r10.height;
            r6 = r10 < r9;
            if (r6) { block = 437; continue; }
            r3 = 4000;
            if (!(r10 > r3)) { block = 434; continue; }
            r10 = r3;
          case 434:
            r9 = r10;
          case 437:
            r1 = r1 / r5;
            r3 = r4 + r1;
            r4 = r9 / r2;
            r7 = r7[1];
            r2 = r7 * r0;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r3]);
            r1 = 0;
            if (!r7) { block = 481; continue; }
            r1 = r3;
          case 481:
            r2 = r2 / r5;
            r2 = r4 - r2;
            r7 = {x: null, y: null, depth: null};
            r7.x = r1;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r2]);
            r0 = 0;
            if (!r8) { block = 527; continue; }
            r0 = r2;
          case 527:
            r7.y = r0;
            r7.depth = r5;
            return r7;
        }
      }
    }, env);
  }

  // F14331 · faceNormal
  function make14331(env) {
    return H.capture(function faceNormal(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r1 = arg2;
      r3 = arg3;
      r5 = r1[0];
      r4 = r2[0];
      r5 = r5 - r4;
      r4 = [];
      r4[0] = r5;
      r6 = r1[1];
      r5 = r2[1];
      r5 = r6 - r5;
      r4[1] = r5;
      r5 = r1[2];
      r1 = r2[2];
      r1 = r5 - r1;
      r4[2] = r1;
      r5 = r3[0];
      r1 = r2[0];
      r5 = r5 - r1;
      r1 = [];
      r1[0] = r5;
      r6 = r3[1];
      r5 = r2[1];
      r5 = r6 - r5;
      r1[1] = r5;
      r3 = r3[2];
      r2 = r2[2];
      r2 = r3 - r2;
      r1[2] = r2;
      r3 = r4[1];
      r2 = r1[2];
      r3 = r3 * r2;
      r5 = r4[2];
      r2 = r1[1];
      r2 = r5 * r2;
      r2 = r3 - r2;
      r5 = r4[2];
      r3 = r1[0];
      r5 = r5 * r3;
      r6 = r4[0];
      r3 = r1[2];
      r3 = r6 * r3;
      r5 = r5 - r3;
      r6 = r4[0];
      r3 = r1[1];
      r3 = r6 * r3;
      r4 = r4[1];
      r1 = r1[0];
      r1 = r4 * r1;
      r4 = r3 - r1;
      r1 = globalThis;
      r3 = H.globalValue("Math");
      r1 = r3.hypot;
      r3 = Reflect.apply(r1, r3, [r2, r5, r4]);
      r0 = 1e-09;
      if (!(r3 > r0)) {
        r1 = [0, 0, 1];
      } else {
        r6 = r2 / r3;
        r2 = [];
        r2[0] = r6;
        r5 = r5 / r3;
        r2[1] = r5;
        r3 = r4 / r3;
        r2[2] = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F14332 · faceBrightness
  function make14332(env) {
    return H.capture(function faceBrightness(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arg2;
      r5 = globalThis;
      r7 = H.globalValue("Number");
      r4 = r7.isFinite;
      r7 = Reflect.apply(r4, r7, [r6]);
      r4 = 0.8;
      if (r7) {
        r4 = r6;
      }
      r0 = 2;
      r2 = r4 / r0;
      r0 = 0;
      r1 = 0;
      if (!(r2 < r1)) {
        r3 = 1;
        if (!(!(r3 < r2))) {
          r2 = r3;
        }
        r1 = r2;
      }
      r4 = env;
      r8 = arg1;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r9 = r8[0];
      r4 = r4[12];
      r7 = r4[0];
      r9 = r9 * r7;
      r10 = r8[1];
      r7 = r4[1];
      r7 = r10 * r7;
      r7 = r9 + r7;
      r8 = r8[2];
      r4 = r4[2];
      r4 = r8 * r4;
      r4 = r7 + r4;
      r4 = Reflect.apply(r5, r6, [r0, r4]);
      r0 = 0.5;
      r2 = r0 * r1;
      r0 = 0.9;
      r0 = r0 - r2;
      r1 = r0 * r4;
      r0 = 0.3;
      r0 = r0 + r2;
      r1 = r0 + r1;
      r0 = 0.2;
      if (!(r1 < r0)) {
        r2 = 1.25;
        if (!(!(r2 < r1))) {
          r1 = r2;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F14333 · projectSceneFaces
  function make14333(env) {
    return H.capture(function projectSceneFaces(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r6 = H.scope(env);
              r5 = arg2;
              r6[0] = r5;
              r1 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = [];
              r4 = arg1;
              r3 = H.begin(r4);
              r2 = 3;
            case 34:
              handler = -1;
              r11 = r4;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r12 = r3;
              if (r12 === r1) { block = 380; continue; }
              handler = 373;
              r9 = r11;
              r14 = r11.points;
              r13 = r14.map;
              r12 = make25085(r6);
              r12 = Reflect.apply(r13, r14, [r12]);
              r15 = r10[25];
              r14 = r12[0];
              r13 = r12[1];
              r12 = r12[2];
              r8 = Reflect.apply(r15, r1, [r14, r13, r12]);
              r13 = r11.points;
              r12 = r13.map;
              r11 = make25086(r6);
              r13 = Reflect.apply(r12, r13, [r11]);
              r7 = r13;
              r12 = r13.some;
              r11 = make25087(r1);
              r11 = Reflect.apply(r12, r13, [r11]);
              if (r11) { block = 368; continue; }
              r16 = r7;
              r11 = r16[0];
              r12 = r11.depth;
              r11 = r16[1];
              r11 = r11.depth;
              r12 = r12 + r11;
              r11 = r16[2];
              r11 = r11.depth;
              r11 = r12 + r11;
              r13 = r11 / r2;
              r12 = r0.push;
              r11 = {points: null, fill: null, depth: null};
              r14 = r16[0];
              r14 = r14.x;
              r15 = [];
              r15[0] = r14;
              r14 = r16[0];
              r14 = r14.y;
              r15[1] = r14;
              r14 = [];
              r14[0] = r15;
              r15 = r16[1];
              r17 = r15.x;
              r15 = [];
              r15[0] = r17;
              r17 = r16[1];
              r17 = r17.y;
              r15[1] = r17;
              r14[1] = r15;
              r15 = r16[2];
              r17 = r15.x;
              r15 = [];
              r15[0] = r17;
              r16 = r16[2];
              r16 = r16.y;
              r15[1] = r16;
              r14[2] = r15;
              r11.points = r14;
              r16 = r10[16];
              r14 = r9;
              r15 = r14.color;
              r18 = r10[26];
              r17 = r8;
              r14 = r5.ambient;
              r14 = Reflect.apply(r18, r1, [r17, r14]);
              r14 = Reflect.apply(r16, r1, [r15, r14]);
              r11.fill = r14;
              r11.depth = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
              block = 34; continue;
            case 368:
              handler = 373;
              block = 34; continue;
            case 373:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 380:
              handler = -1;
              r2 = r0.sort;
              r1 = make25088(r1);
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F14334 · readVec3
  function make14334(env) {
    return H.capture(function readVec3(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = arg2;
      r6 = r3[0];
      r5 = r3[1];
      r3 = r5[7];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r4 = r3.asArray;
      r3 = arg1;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.length;
      r0 = 3;
      if (!(r4 < r0)) {
        r4 = r5[7];
        r4 = Reflect.apply(r6, r1, [r4]);
        r7 = r4.asNumber;
        r4 = r3[0];
        r7 = Reflect.apply(r7, r1, [r4]);
        r4 = [];
        r4[0] = r7;
        r7 = r5[7];
        r7 = Reflect.apply(r6, r1, [r7]);
        r8 = r7.asNumber;
        r7 = r3[1];
        r7 = Reflect.apply(r8, r1, [r7]);
        r4[1] = r7;
        r5 = r5[7];
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.asNumber;
        r3 = r3[2];
        r3 = Reflect.apply(r5, r1, [r3]);
        r4[2] = r3;
        r5 = r4.some;
        r3 = make25089(r1);
        r3 = Reflect.apply(r5, r4, [r3]);
        if (!(r3)) {
          r5 = r4[0];
          r3 = [];
          r3[0] = r5;
          r5 = r4[1];
          r3[1] = r5;
          r4 = r4[2];
          r3[2] = r4;
          return r3;
        }
        return r2;
      }
      return r2;
    }, env);
  }

  // F14335 · readScale
  function make14335(env) {
    return H.capture(function readScale(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r4 = arg1;
      r8 = r2[0];
      r7 = r2[1];
      r2 = r7[7];
      r1 = void 0;
      r2 = Reflect.apply(r8, r1, [r2]);
      r2 = r2.asNumber;
      r2 = Reflect.apply(r2, r1, [r4]);
      if (!(!(r2 === r1))) {
        r6 = [1, 1, 1];
        r3 = r7[7];
        r3 = Reflect.apply(r8, r1, [r3]);
        r3 = r3.asArray;
        r3 = Reflect.apply(r3, r1, [r4]);
        r4 = r3.length;
        r0 = 3;
        r5 = r6;
        if (!(r4 < r0)) {
          r4 = r7[7];
          r4 = Reflect.apply(r8, r1, [r4]);
          r9 = r4.asNumber;
          r4 = r3[0];
          r9 = Reflect.apply(r9, r1, [r4]);
          r4 = [];
          r4[0] = r9;
          r9 = r7[7];
          r9 = Reflect.apply(r8, r1, [r9]);
          r10 = r9.asNumber;
          r9 = r3[1];
          r9 = Reflect.apply(r10, r1, [r9]);
          r4[1] = r9;
          r7 = r7[7];
          r7 = Reflect.apply(r8, r1, [r7]);
          r7 = r7.asNumber;
          r3 = r3[2];
          r3 = Reflect.apply(r7, r1, [r3]);
          r4[2] = r3;
          r7 = r4.some;
          r3 = make25089(r1);
          r3 = Reflect.apply(r7, r4, [r3]);
          r5 = r6;
          if (!(r3)) {
            r6 = r4[0];
            r3 = [];
            r3[0] = r6;
            r6 = r4[1];
            r3[1] = r6;
            r4 = r4[2];
            r3[2] = r4;
            r5 = r3;
          }
        }
        r3 = r5[0];
        r4 = 1;
        r0 = 0;
        r6 = r4;
        if (!(r3 === r0)) {
          r6 = r5[0];
        }
        r3 = [];
        r3[0] = r6;
        r7 = r5[1];
        r6 = r4;
        if (!(r7 === r0)) {
          r6 = r5[1];
        }
        r3[1] = r6;
        r6 = r5[2];
        if (!(r6 === r0)) {
          r4 = r5[2];
        }
        r3[2] = r4;
        return r3;
      }
      r3 = 1;
      r0 = 0;
      if (!(r2 === r0)) {
        r3 = r2;
      }
      r2 = [];
      r2[0] = r3;
      r2[1] = r3;
      r2[2] = r3;
      return r2;
    }, env);
  }

  // F14336 · readSize
  function make14336(env) {
    return H.capture(function readSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r6 = arg1;
      r7 = r3[0];
      r5 = r3[1];
      r4 = r5[7];
      r1 = void 0;
      r4 = Reflect.apply(r7, r1, [r4]);
      r4 = r4.asNumber;
      r4 = Reflect.apply(r4, r1, [r6]);
      if (!(!(r4 === r1))) {
        r5 = r5[7];
        r5 = Reflect.apply(r7, r1, [r5]);
        r5 = r5.asArray;
        r6 = Reflect.apply(r5, r1, [r6]);
        r5 = r6.length;
        r0 = 0;
        if (!(r5 === r0)) {
          r5 = r6.map;
          r3 = make25090(r3);
          r3 = Reflect.apply(r5, r6, [r3]);
          r6 = r3.some;
          r5 = make25091(r1);
          r5 = Reflect.apply(r6, r3, [r5]);
          if (!(r5)) {
            return r3;
          }
          return r1;
        }
        return r1;
      }
      r0 = 0;
      r2 = r4 > r0;
      r3 = void 0;
      if (r2) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = void 0;
        if (r5) {
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  // F14337 · readSceneMeshes
  function make14337(env) {
    return H.capture(function readSceneMeshes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r6 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = r11[0];
              r13 = r1;
              r0 = r11[1];
              r12 = r0;
              r0 = r0[7];
              r0 = Reflect.apply(r1, r6, [r0]);
              r1 = r0.asArray;
              r0 = arg1;
              r0 = r0.props;
              r0 = r0.meshes;
              r1 = Reflect.apply(r1, r6, [r0]);
              r0 = [];
              r5 = r1;
              r2 = H.begin(r5);
              r4 = null;
              r3 = globalThis;
              r1 = 5;
            case 78:
              handler = -1;
              r14 = r5;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r15 = r2;
              if (r15 === r6) { block = 443; continue; }
              handler = 436;
              r10 = r14;
              r14 = r0.length;
              if (r14 >= r1) { block = 428; continue; }
              r14 = r10;
              if (r14 === r4) { block = 423; continue; }
              r14 = r10;
              if (!(typeof r14 === "object")) { block = 423; continue; }
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r10;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 423; continue; }
              r14 = r10;
              r9 = r14;
              r16 = r11[0];
              r13 = r16;
              r15 = r11[1];
              r12 = r15;
              r15 = r15[7];
              r15 = Reflect.apply(r16, r6, [r15]);
              r15 = r15.asString;
              r14 = r14.shape;
              r16 = Reflect.apply(r15, r6, [r14]);
              r14 = r16 == r4;
              r15 = void 0;
              if (r14) { block = 219; continue; }
              r14 = r16.toLowerCase;
              r15 = Reflect.apply(r14, r16, []);
            case 219:
              handler = 436;
              r8 = r15;
              r14 = r11[14];
              r14 = Reflect.apply(r14, r6, [r15]);
              if (r14) { block = 239; continue; }
              block = 78; continue;
            case 239:
              handler = 436;
              r15 = r13;
              r14 = r12;
              r14 = r14[7];
              r14 = Reflect.apply(r15, r6, [r14]);
              r15 = r14.asString;
              r14 = r9;
              r14 = r14.color;
              r17 = Reflect.apply(r15, r6, [r14]);
              r7 = r17;
              r15 = r0.push;
              r14 = {shape: null, color: null, size: null, position: null, rotation: null, scale: null};
              r16 = r8;
              r14.shape = r16;
              r16 = r11[15];
              r17 = Reflect.apply(r16, r6, [r17]);
              r16 = void 0;
              if (!r17) { block = 314; continue; }
              r16 = r7;
            case 314:
              handler = 436;
              r14.color = r16;
              r18 = r11[30];
              r16 = r9;
              r17 = r16.size;
              r17 = Reflect.apply(r18, r6, [r17]);
              r14.size = r17;
              r19 = r11[28];
              r18 = r16.position;
              r17 = [0, 0, 0];
              r17 = Reflect.apply(r19, r6, [r18, r17]);
              r14.position = r17;
              r18 = r16.rotation;
              r17 = [0, 0, 0];
              r17 = Reflect.apply(r19, r6, [r18, r17]);
              r14.rotation = r17;
              r17 = r11[29];
              r16 = r16.scale;
              r16 = Reflect.apply(r17, r6, [r16]);
              r14.scale = r16;
              r14 = Reflect.apply(r15, r0, [r14]);
              block = 78; continue;
            case 423:
              handler = 436;
              block = 78; continue;
            case 428:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 443; continue;
            case 436:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 443:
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

  // F14338 · readSceneBackground
  function make14338(env) {
    return H.capture(function readSceneBackground(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[7];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.asString;
      r3 = arg1;
      r3 = r3.props;
      r3 = r3.background;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[15];
      r1 = Reflect.apply(r2, r0, [r3]);
      r2 = void 0;
      if (r1) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F14339 · readSceneAmbient
  function make14339(env) {
    return H.capture(function readSceneAmbient(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[7];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.asNumber;
      r2 = arg1;
      r2 = r2.props;
      r2 = r2.ambient;
      r3 = Reflect.apply(r3, r1, [r2]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0.8;
      }
      r2 = 0;
      r1 = r3 < r2;
      if (!(r1)) {
        r0 = 2;
        if (!(!(r3 > r0))) {
          r3 = r0;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F14340 · GenuiScene3dImpl
  function make14340(env) {
    return H.capture(function GenuiScene3dImpl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, step;
      r9 = env;
      r8 = H.scope(env);
      r5 = arg1;
      r11 = r5.node;
      r8[0] = r11;
      r2 = void 0;
      r8[1] = r2;
      r8[2] = r2;
      r8[3] = r2;
      r8[4] = r2;
      r8[5] = r2;
      r8[6] = r2;
      r8[7] = r2;
      r8[8] = r2;
      r8[9] = r2;
      r8[10] = r2;
      r8[11] = r2;
      r8[12] = r2;
      r8[13] = r2;
      r8[14] = r2;
      r8[15] = r2;
      r8[16] = r2;
      r17 = r9[0];
      r12 = r9[1];
      r5 = r12[8];
      r5 = Reflect.apply(r17, r2, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r2, []);
      r15 = r5.colors;
      r8[1] = r15;
      r5 = r12[9];
      r5 = Reflect.apply(r17, r2, [r5]);
      r5 = r5.useT;
      r13 = Reflect.apply(r5, r2, []);
      r5 = r12[10];
      r5 = Reflect.apply(r17, r2, [r5]);
      r5 = r5.useSettledMeasured;
      r1 = 0;
      r5 = Reflect.apply(r5, r2, [r1]);
      r8[2] = r5;
      r19 = r5.value;
      r8[3] = r19;
      r7 = r9[2];
      r5 = r7.useState;
      r3 = r9[32];
      r6 = Reflect.apply(r5, r2, [r3]);
      r10 = r6;
      r5 = H.begin(r10);
      r6 = r10;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r14 = r5;
      r3 = r14 === r2;
      r18 = void 0;
      if (!(r3)) {
        r18 = r6;
      }
      r8[4] = r18;
      r6 = void 0;
      if (!(r3)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r14 = r5;
        r4 = r14 === r2;
        r6 = void 0;
        r3 = r4;
        if (!(r4)) {
          r6 = r10;
          r3 = r4;
        }
      }
      r8[5] = r6;
      if (!(r3)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r3 = r9[33];
      r6 = Reflect.apply(r5, r2, [r3]);
      r10 = r6;
      r5 = H.begin(r10);
      r6 = r10;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r14 = r5;
      r3 = r14 === r2;
      r16 = void 0;
      if (!(r3)) {
        r16 = r6;
      }
      r8[6] = r16;
      r6 = void 0;
      if (!(r3)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r14 = r5;
        r4 = r14 === r2;
        r6 = void 0;
        r3 = r4;
        if (!(r4)) {
          r6 = r10;
          r3 = r4;
        }
      }
      r8[7] = r6;
      if (!(r3)) {
        H.close(r5, false);
      }
      r5 = r7.useState;
      r0 = 1;
      r6 = Reflect.apply(r5, r2, [r0]);
      r10 = r6;
      r5 = H.begin(r10);
      r6 = r10;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r14 = r5;
      r3 = r14 === r2;
      r14 = void 0;
      if (!(r3)) {
        r14 = r6;
      }
      r8[8] = r14;
      r6 = void 0;
      if (!(r3)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r20 = r5;
        r4 = r20 === r2;
        r6 = void 0;
        r3 = r4;
        if (!(r4)) {
          r6 = r10;
          r3 = r4;
        }
      }
      r8[9] = r6;
      if (!(r3)) {
        H.close(r5, false);
      }
      r10 = r7.useMemo;
      r6 = [];
      r6[0] = r11;
      r5 = make25092(r8);
      r5 = Reflect.apply(r10, r2, [r5, r6]);
      r8[10] = r5;
      r20 = r7.useMemo;
      r10 = [];
      r10[0] = r5;
      r6 = make25093(r8);
      r6 = Reflect.apply(r20, r2, [r6, r10]);
      r8[11] = r6;
      r20 = r7.useMemo;
      r10 = [];
      r10[0] = r5;
      r10[1] = r6;
      r6 = r15.accent;
      r10[2] = r6;
      r6 = make25094(r8);
      r6 = Reflect.apply(r20, r2, [r6, r10]);
      r8[12] = r6;
      r10 = r12[7];
      r10 = Reflect.apply(r17, r2, [r10]);
      r20 = r10.asString;
      r10 = r11.props;
      r10 = r10.background;
      r10 = Reflect.apply(r20, r2, [r10]);
      r20 = r9[15];
      r3 = Reflect.apply(r20, r2, [r10]);
      r21 = void 0;
      if (r3) {
        r21 = r10;
      }
      r10 = r12[7];
      r10 = Reflect.apply(r17, r2, [r10]);
      r20 = r10.asNumber;
      r10 = r11.props;
      r10 = r10.ambient;
      r20 = Reflect.apply(r20, r2, [r10]);
      r3 = null;
      if (!(!(r20 == r3))) {
        r20 = 0.8;
      }
      r4 = r20 < r1;
      r10 = 0;
      if (!(r4)) {
        r0 = 2;
        if (!(!(r20 > r0))) {
          r20 = r0;
        }
        r10 = r20;
      }
      r8[13] = r10;
      r12 = r12[7];
      r12 = Reflect.apply(r17, r2, [r12]);
      r12 = r12.asString;
      r11 = r11.props;
      r11 = r11.title;
      r23 = Reflect.apply(r12, r2, [r11]);
      r11 = r7.useRef;
      r11 = Reflect.apply(r11, r2, [r14]);
      r8[14] = r11;
      r11.current = r14;
      r12 = r7.useRef;
      r11 = {lastX: 0, lastY: 0, pinchDistance: 0, zoomAtPinch: 1};
      r11 = Reflect.apply(r12, r2, [r11]);
      r8[15] = r11;
      r17 = r7.useMemo;
      r12 = [];
      r11 = make25095(r8);
      r17 = Reflect.apply(r17, r2, [r11, r12]);
      r12 = r7.useMemo;
      r11 = [];
      r11[0] = r19;
      r11[1] = r18;
      r11[2] = r16;
      r11[3] = r14;
      r11[4] = r10;
      r10 = make25096(r8);
      r20 = Reflect.apply(r12, r2, [r10, r11]);
      r8[16] = r20;
      r10 = r7.useMemo;
      r7 = [];
      r7[0] = r6;
      r7[1] = r20;
      r6 = make25097(r8);
      r22 = Reflect.apply(r10, r2, [r6, r7]);
      r5 = r5.length;
      if (!(r5 === r1)) {
        r10 = r9[6];
        r7 = r10.jsxs;
        r11 = r9[3];
        r6 = r11.View;
        r5 = {style: null, children: null};
        r12 = r9[37];
        r14 = r12.wrap;
        r5.style = r14;
        r14 = null;
        if (r23) {
          r19 = r10.jsx;
          r16 = r9[5];
          r18 = r16.default;
          r16 = {style: null, children: null};
          r25 = r12.title;
          r24 = [];
          r24[0] = r25;
          r25 = {color: null};
          r26 = r15.text;
          r25.color = r26;
          r24[1] = r25;
          r16.style = r24;
          r16.children = r23;
          r14 = Reflect.apply(r19, r2, [r18, r16]);
        }
        r18 = make25098(r8);
        r8 = [];
        r8[0] = r14;
        r16 = r10.jsx;
        r14 = r11.View;
        r11 = {onLayout: null, style: null};
        r11.onLayout = r18;
        r19 = r12.stage;
        r18 = [];
        r18[0] = r19;
        if (!(!(r21 == r3))) {
          r21 = "transparent";
        }
        r19 = {backgroundColor: null, borderColor: null};
        r19.backgroundColor = r21;
        r21 = r15.border;
        r19.borderColor = r21;
        r18[1] = r19;
        r11.style = r18;
        r28 = r17.panHandlers;
        r29 = r11;
        r17 = H.spread(r29, r28);
        r19 = r10.jsx;
        r17 = r9[4];
        r18 = r17.default;
        r17 = {width: "100%", height: null, viewBox: null, children: null};
        r4 = r9[8];
        r17.height = r4;
        r24 = r20.width;
        r20 = globalThis;
        r20 = H.globalValue("HermesInternal");
        r23 = r20.concat;
        r21 = " ";
        r20 = "0 0 ";
        r20 = Reflect.apply(r23, r20, [r24, r21, r4]);
        r17.viewBox = r20;
        r21 = r22.map;
        r20 = make25099(r9);
        r20 = Reflect.apply(r21, r22, [r20]);
        r17.children = r20;
        r17 = Reflect.apply(r19, r2, [r18, r17]);
        H.own(r11, "children", r17);
        r11 = Reflect.apply(r16, r2, [r14, r11]);
        r8[1] = r11;
        r11 = r10.jsx;
        r9 = r9[5];
        r10 = r9.default;
        r9 = {style: null, children: null};
        r14 = r12.hint;
        r12 = [];
        r12[0] = r14;
        r14 = {color: null};
        r15 = r15.textMuted;
        r14.color = r15;
        r12[1] = r14;
        r9.style = r12;
        r12 = "genui.scene3dHint";
        r12 = Reflect.apply(r13, r2, [r12]);
        r9.children = r12;
        r9 = Reflect.apply(r11, r2, [r10, r9]);
        r8[2] = r9;
        r5.children = r8;
        r5 = Reflect.apply(r7, r2, [r6, r5]);
        return r5;
      }
      return r3;
    }, env);
  }

  // F25085
  function make25085(env) {
    return H.capture(function fn25085(arg1) {
      const value = env[0];
      const get_yaw = value.yaw;
      const get_pitch = value.pitch;
      const global_Math = H.globalValue("Math");
      const get_cos = global_Math.cos;
      const value2 = Reflect.apply(get_cos, global_Math, [get_yaw]);
      const global_Math2 = H.globalValue("Math");
      const get_sin = global_Math2.sin;
      const value3 = Reflect.apply(get_sin, global_Math2, [get_yaw]);
      const value4 = arg1[0];
      const value5 = value4 * value2;
      const value6 = arg1[2];
      const value7 = value6 * value3;
      const value8 = value5 + value7;
      const value9 = arg1[0];
      const value10 = -value9;
      const value11 = value10 * value3;
      const value12 = arg1[2];
      const value13 = value12 * value2;
      const value14 = value11 + value13;
      const global_Math3 = H.globalValue("Math");
      const get_cos2 = global_Math3.cos;
      const value15 = Reflect.apply(get_cos2, global_Math3, [get_pitch]);
      const global_Math4 = H.globalValue("Math");
      const get_sin2 = global_Math4.sin;
      const value16 = Reflect.apply(get_sin2, global_Math4, [get_pitch]);
      const value17 = arg1[1];
      const value18 = value17 * value15;
      const value19 = value14 * value16;
      const value20 = value18 - value19;
      const value21 = arg1[1];
      const value22 = value21 * value16;
      const value23 = value14 * value15;
      const value24 = value22 + value23;
      const value25 = [];
      value25[0] = value8;
      value25[1] = value20;
      value25[2] = value24;
      return value25;
    }, env);
  }

  // F25086
  function make25086(env) {
    return H.capture(function fn25086(arg1) {
      const get_p = env.p;
      const value = get_p[24];
      const value2 = env[0];
      return value(arg1, value2);
    }, env);
  }

  // F25087
  function make25087(env) {
    return H.capture(function fn25087(arg1) {
      const get_depth = arg1.depth;
      const get_200000001 = 0.200000001;
      return get_depth <= get_200000001;
    }, env);
  }

  // F25088
  function make25088(env) {
    return H.capture(function fn25088(arg1, arg2) {
      const get_depth = arg2.depth;
      const get_depth2 = arg1.depth;
      return get_depth - get_depth2;
    }, env);
  }

  // F25089
  function make25089(env) {
    return H.capture(function fn25089(arg1) {
      return arg1 === void 0;
    }, env);
  }

  // F25090
  function make25090(env) {
    return H.capture(function fn25090(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_asNumber = value4.asNumber;
      return get_asNumber(arg1);
    }, env);
  }

  // F25091
  function make25091(env) {
    return H.capture(function fn25091(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = void 0;
      r1 = r3 === r1;
      if (!(r1)) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r3]);
        r1 = !r4;
      }
      if (!(r1)) {
        r0 = 0;
        r1 = r3 <= r0;
      }
      return r1;
    }, env);
  }

  // F25092
  function make25092(env) {
    return H.capture(function fn25092() {
      const get_p = env.p;
      const value = get_p[31];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F25093
  function make25093(env) {
    return H.capture(function fn25093() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env.p;
            r7 = env;
            r10 = r7[10];
            r8 = r10.map;
            r5 = void 0;
            r7 = make32989(r5);
            r8 = Reflect.apply(r8, r10, [r7]);
            r7 = r9[17];
            r4 = 0.3;
            r7 = Reflect.apply(r7, r5, [r4]);
            r0 = 1;
            r2 = 0.05;
            r4 = 0.29999999899999996;
          case 69:
            r7 = r9[17];
            r7 = Reflect.apply(r7, r5, [r0]);
            r10 = r9[19];
            r3 = Reflect.apply(r10, r5, [r8, r7]);
            r6 = r9[7];
            r1 = r0;
            if (r3 <= r6) { block = 107; continue; }
            r0 = r1 - r2;
            if (r4 <= r0) { block = 69; continue; }
          case 107:
            return r7;
        }
      }
    }, env);
  }

  // F25094
  function make25094(env) {
    return H.capture(function fn25094() {
      const get_p = env.p;
      const value = get_p[23];
      const value2 = env[10];
      const value3 = env[11];
      const value4 = env[1];
      const get_accent = value4.accent;
      return value(value2, value3, get_accent);
    }, env);
  }

  // F25095
  function make25095(env) {
    return H.capture(function fn25095() {
      const get_p = env.p;
      const value = get_p[3];
      const get_PanResponder = value.PanResponder;
      const get_create = get_PanResponder.create;
      const value2 = {onStartShouldSetPanResponder: null, onMoveShouldSetPanResponder: null, onPanResponderTerminationRequest: null, onPanResponderGrant: null, onPanResponderMove: null, onPanResponderRelease: null, onPanResponderTerminate: null};
      value2.onStartShouldSetPanResponder = make32990(void 0);
      value2.onMoveShouldSetPanResponder = make32991(void 0);
      value2.onPanResponderTerminationRequest = make32992(void 0);
      value2.onPanResponderGrant = make32993(env);
      value2.onPanResponderMove = make32994(env);
      value2.onPanResponderRelease = make32995(env);
      value2.onPanResponderTerminate = make32996(env);
      return Reflect.apply(get_create, get_PanResponder, [value2]);
    }, env);
  }

  // F25096
  function make25096(env) {
    return H.capture(function fn25096() {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r2 = r3[3];
      r0 = 0;
      r1 = r2 > r0;
      r4 = 320;
      if (r1) {
        r4 = r2;
      }
      r2 = {width: null, height: null, yaw: null, pitch: null, zoom: null, ambient: null};
      r2.width = r4;
      r4 = env.p;
      r1 = r4[8];
      r2.height = r1;
      r4 = r3[4];
      r2.yaw = r4;
      r4 = r3[6];
      r2.pitch = r4;
      r4 = r3[8];
      r2.zoom = r4;
      r3 = r3[13];
      r2.ambient = r3;
      return r2;
    }, env);
  }

  // F25097
  function make25097(env) {
    return H.capture(function fn25097() {
      const get_p = env.p;
      const value = get_p[27];
      const value2 = env[12];
      const value3 = env[16];
      return value(value2, value3);
    }, env);
  }

  // F25098 · handleLayout
  function make25098(env) {
    return H.capture(function handleLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.round;
      r2 = arg1;
      r2 = r2.nativeEvent;
      r2 = r2.layout;
      r2 = r2.width;
      r4 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      if (!(!(r4 > r0))) {
        r2 = env;
        r3 = r2[2];
        r2 = r3.report;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25099
  function make25099(env) {
    return H.capture(function fn25099(arg1, arg2) {
      const get_points = arg1.points;
      const get_map = get_points.map;
      const value = make32997(void 0);
      const value2 = Reflect.apply(get_map, get_points, [value]);
      const get_join = value2.join;
      const value3 = Reflect.apply(get_join, value2, [" "]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "", [value3]);
      const value5 = env[6];
      const get_jsx = value5.jsx;
      const value6 = env[4];
      const get_Polygon = value6.Polygon;
      const value7 = {points: null, fill: null, stroke: null, strokeWidth: 0.5};
      value7.points = value4;
      const get_fill = arg1.fill;
      value7.fill = get_fill;
      const get_fill2 = arg1.fill;
      value7.stroke = get_fill2;
      return get_jsx(get_Polygon, value7, arg2);
    }, env);
  }

  // F32989
  function make32989(env) {
    return H.capture(function fn32989(arg1) {
      return arg1.shape;
    }, env);
  }

  // F32990 · onStartShouldSetPanResponder
  function make32990(env) {
    return H.capture(function onStartShouldSetPanResponder() {
      return false;
    }, env);
  }

  // F32991 · onMoveShouldSetPanResponder
  function make32991(env) {
    return H.capture(function onMoveShouldSetPanResponder(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r3 = r3.nativeEvent;
      r3 = r3.touches;
      r3 = r3.length;
      r0 = 2;
      r1 = r3 >= r0;
      if (!(r1)) {
        r3 = arg2;
        r5 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.abs;
        r4 = r3.dx;
        r4 = Reflect.apply(r6, r7, [r4]);
        r6 = H.globalValue("Math");
        r5 = r6.abs;
        r3 = r3.dy;
        r3 = Reflect.apply(r5, r6, [r3]);
        r1 = r4 > r3;
      }
      return r1;
    }, env);
  }

  // F32992 · onPanResponderTerminationRequest
  function make32992(env) {
    return H.capture(function onPanResponderTerminationRequest() {
      return true;
    }, env);
  }

  // F32993 · onPanResponderGrant
  function make32993(env) {
    return H.capture(function onPanResponderGrant(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r5 = arg1;
      r5 = r5.nativeEvent;
      r8 = r5.touches;
      r5 = r4[15];
      r7 = r5.current;
      r9 = r8[0];
      r1 = null;
      r3 = r9 == r1;
      r2 = void 0;
      r6 = void 0;
      if (!(r3)) {
        r6 = r9.pageX;
      }
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r7.lastX = r6;
      r7 = r5.current;
      r9 = r8[0];
      r3 = r9 == r1;
      r6 = void 0;
      if (!(r3)) {
        r6 = r9.pageY;
      }
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r7.lastY = r6;
      r7 = r5.current;
      r6 = r8.length;
      r0 = 2;
      r1 = r6 < r0;
      r6 = 0;
      if (!(r1)) {
        r9 = globalThis;
        r11 = H.globalValue("Math");
        r10 = r11.hypot;
        r9 = r8[0];
        r12 = r9.pageX;
        r9 = r8[1];
        r9 = r9.pageX;
        r9 = r12 - r9;
        r12 = r8[0];
        r12 = r12.pageY;
        r8 = r8[1];
        r8 = r8.pageY;
        r8 = r12 - r8;
        r6 = Reflect.apply(r10, r11, [r9, r8]);
      }
      r7.pinchDistance = r6;
      r5 = r5.current;
      r4 = r4[14];
      r4 = r4.current;
      r5.zoomAtPinch = r4;
      return r2;
    }, env);
  }

  // F32994 · onPanResponderMove
  function make32994(env) {
    return H.capture(function onPanResponderMove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r9 = env.p;
      r4 = arg1;
      r4 = r4.nativeEvent;
      r4 = r4.touches;
      r5 = r4.length;
      r0 = 2;
      if (!(r5 >= r0)) {
        r5 = r4[0];
        r2 = void 0;
        if (!(r5 === r2)) {
          r6 = r3[15];
          r7 = r6.current;
          r7 = r7.pinchDistance;
          r1 = 0;
          if (!(r7 > r1)) {
            r7 = H.scope(r9);
            r10 = r5.pageX;
            r8 = r6.current;
            r8 = r8.lastX;
            r8 = r10 - r8;
            r7[0] = r8;
            r10 = r5.pageY;
            r8 = r6.current;
            r8 = r8.lastY;
            r8 = r10 - r8;
            r7[1] = r8;
            r10 = r6.current;
            r8 = r5.pageX;
            r10.lastX = r8;
            r10 = r6.current;
            r8 = r5.pageY;
            r10.lastY = r8;
            r10 = r3[5];
            r8 = make37058(r7);
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = r3[7];
            r7 = make37059(r7);
            r7 = Reflect.apply(r8, r2, [r7]);
            return r2;
          }
          r7 = r6.current;
          r7.pinchDistance = r1;
          r8 = r6.current;
          r7 = r5.pageX;
          r8.lastX = r7;
          r6 = r6.current;
          r5 = r5.pageY;
          r6.lastY = r5;
          return r2;
        }
        return r2;
      }
      r5 = r4.length;
      r2 = r5 < r0;
      r0 = 0;
      r6 = 0;
      if (!(r2)) {
        r5 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.hypot;
        r5 = r4[0];
        r10 = r5.pageX;
        r5 = r4[1];
        r5 = r5.pageX;
        r5 = r10 - r5;
        r10 = r4[0];
        r10 = r10.pageY;
        r4 = r4[1];
        r4 = r4.pageY;
        r4 = r10 - r4;
        r6 = Reflect.apply(r7, r8, [r5, r4]);
      }
      r4 = r3[15];
      r5 = r4.current;
      r5 = r5.pinchDistance;
      if (!(r5 <= r0)) {
        r5 = r4.current;
        r5 = r5.zoomAtPinch;
        r7 = r5 * r6;
        r5 = r4.current;
        r5 = r5.pinchDistance;
        r8 = r7 / r5;
        r7 = r3[9];
        r5 = r9[35];
        r2 = r9[36];
        if (!(r8 < r5)) {
          if (!(!(r8 > r2))) {
            r8 = r2;
          }
          r5 = r8;
        }
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r5]);
        return r2;
      }
      r5 = r4.current;
      r5.pinchDistance = r6;
      r4 = r4.current;
      r3 = r3[14];
      r3 = r3.current;
      r4.zoomAtPinch = r3;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F32995 · onPanResponderRelease
  function make32995(env) {
    return H.capture(function onPanResponderRelease() {
      const value = env[15];
      const get_current = value.current;
      get_current.pinchDistance = 0;
      return void 0;
    }, env);
  }

  // F32996 · onPanResponderTerminate
  function make32996(env) {
    return H.capture(function onPanResponderTerminate() {
      const value = env[15];
      const get_current = value.current;
      get_current.pinchDistance = 0;
      return void 0;
    }, env);
  }

  // F32997
  function make32997(env) {
    return H.capture(function fn32997(arg1) {
      const value = arg1[0];
      const get_toFixed = value.toFixed;
      const value2 = Reflect.apply(get_toFixed, value, [2]);
      const value3 = arg1[1];
      const get_toFixed2 = value3.toFixed;
      const value4 = Reflect.apply(get_toFixed2, value3, [2]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value2, ",", value4]);
    }, env);
  }

  // F37058
  function make37058(env) {
    return H.capture(function fn37058(arg1) {
      const value = env[0];
      const get_012 = 0.012;
      const value2 = value * get_012;
      return arg1 + value2;
    }, env);
  }

  // F37059
  function make37059(env) {
    return H.capture(function fn37059(arg1) {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[1];
      r0 = 0.012;
      r0 = r2 * r0;
      r2 = arg1;
      r3 = r2 + r0;
      r2 = env.p;
      r1 = r2[34];
      r2 = -1.35;
      if (!(r3 < r2)) {
        if (!(!(r3 > r1))) {
          r3 = r1;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  return make2024(void 0);
};

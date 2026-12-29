// Metro 2014 · GenuiDiagram
module.exports = function(H) {
  // F2015
  function make2015(env) {
    return H.capture(function module2014(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[20] = make14233(void 0);
      scope[21] = make14234(void 0);
      const fn_parseDiagramData = make14236(scope);
      scope[22] = fn_parseDiagramData;
      const fn_orthogonalRoutePoints = make14239(void 0);
      scope[23] = fn_orthogonalRoutePoints;
      const fn_buildOrthogonalPath = make14240(scope);
      scope[24] = fn_buildOrthogonalPath;
      scope[25] = make14241(void 0);
      scope[26] = make14242(scope);
      scope[27] = make14244(void 0);
      scope[28] = make14245(scope);
      scope[29] = make14246(void 0);
      scope[30] = make14247(void 0);
      scope[31] = make14248(void 0);
      scope[32] = make14249(void 0);
      scope[33] = make14250(scope);
      scope[34] = make14251(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.COORDINATE_DIAGRAM_KINDS = void 0;
      exports.DIAGRAM_MAX_EDGES = void 0;
      exports.DIAGRAM_MAX_NODES = void 0;
      exports.GenuiDiagram = make14252(scope);
      exports.buildOrthogonalPath = fn_buildOrthogonalPath;
      exports.fitDiagramScale = make14238(scope);
      exports.isCoordinateDiagramKind = make14235(scope);
      exports.measureDiagramBounds = make14237(void 0);
      exports.orthogonalRoutePoints = fn_orthogonalRoutePoints;
      exports.parseDiagramData = fn_parseDiagramData;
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
      exports.DIAGRAM_MAX_NODES = 40;
      scope[7] = 40;
      exports.DIAGRAM_MAX_EDGES = 60;
      scope[8] = 60;
      scope[9] = 12;
      scope[10] = 8;
      scope[11] = 13;
      scope[12] = 10;
      scope[13] = 9;
      scope[14] = 11;
      scope[15] = 8;
      const get_85 = 0.85;
      scope[16] = get_85;
      scope[17] = 1;
      const global_Set = H.globalValue("Set");
      const value13 = ["architecture", "it-state", "high-level", "process", "medallion", "data-flow", "dp-integration"];
      const value14 = Reflect.construct(global_Set, [value13]);
      const value15 = H.isObject(value14) ? value14 : void 0;
      exports.COORDINATE_DIAGRAM_KINDS = value15;
      scope[18] = value15;
      const global_Set2 = H.globalValue("Set");
      const value16 = ["focal", "backend", "store", "external", "input", "optional", "security"];
      const value17 = Reflect.construct(global_Set2, [value16]);
      const value18 = H.isObject(value17) ? value17 : void 0;
      scope[19] = value18;
      const get_memo = value4.memo;
      const fn_GenuiDiagramInner = make14243(scope);
      const value19 = get_memo(fn_GenuiDiagramInner);
      scope[35] = value19;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {wrap: null, title: null, note: null, empty: null, emptyText: null, fallback: null, fallbackText: null, listLine: null, relationLine: null};
      const value21 = {rowGap: 6};
      value20.wrap = value21;
      const value22 = {fontSize: 14, fontWeight: "600"};
      value20.title = value22;
      const value23 = {fontSize: 11};
      value20.note = value23;
      const value24 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 12, paddingVertical: 10};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value24.borderWidth = get_hairlineWidth;
      value20.empty = value24;
      const value25 = {fontSize: 12, lineHeight: 17};
      value20.emptyText = value25;
      const value26 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 12, paddingVertical: 10, rowGap: 4};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value26.borderWidth = get_hairlineWidth2;
      value20.fallback = value26;
      const value27 = {fontSize: 12, lineHeight: 17};
      value20.fallbackText = value27;
      const value28 = {fontSize: 12, lineHeight: 17, fontWeight: "600"};
      value20.listLine = value28;
      const value29 = {fontSize: 12, lineHeight: 17};
      value20.relationLine = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[36] = value30;
      return void 0;
    }, env);
  }

  // F14233 · isPlainRecord
  function make14233(env) {
    return H.capture(function isPlainRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F14234 · clamp
  function make14234(env) {
    return H.capture(function clamp(arg1, arg2, arg3) {
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const global_Math2 = H.globalValue("Math");
      const get_max = global_Math2.max;
      const value = Reflect.apply(get_max, global_Math2, [arg2, arg1]);
      return Reflect.apply(get_min, global_Math, [arg3, value]);
    }, env);
  }

  // F14235 · isCoordinateDiagramKind
  function make14235(env) {
    return H.capture(function isCoordinateDiagramKind(arg1) {
      const value = env[18];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F14236 · parseDiagramData
  function make14236(env) {
    return H.capture(function parseDiagramData(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r2 = arg1;
              r10 = void 0;
              r1 = void 0;
              r35 = void 0;
              r34 = void 0;
              r33 = void 0;
              r32 = void 0;
              r31 = void 0;
              r30 = void 0;
              r29 = void 0;
              r28 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r3 = r14[0];
              r16 = r3;
              r0 = r14[1];
              r15 = r0;
              r0 = r0[7];
              r0 = Reflect.apply(r3, r10, [r0]);
              r3 = r0.asString;
              r0 = r2.kind;
              r3 = Reflect.apply(r3, r10, [r0]);
              r9 = null;
              if (!(r3 == r9)) { block = 80; continue; }
              r3 = "";
            case 80:
              handler = -1;
              r0 = r3.trim;
              r3 = Reflect.apply(r0, r3, []);
              r0 = r3.toLowerCase;
              r5 = Reflect.apply(r0, r3, []);
              r6 = r16;
              r3 = r15;
              r0 = r3[7];
              r0 = Reflect.apply(r6, r10, [r0]);
              r4 = r0.asString;
              r0 = r2.title;
              r4 = Reflect.apply(r4, r10, [r0]);
              r0 = r3[7];
              r0 = Reflect.apply(r6, r10, [r0]);
              r7 = r0.asArray;
              r0 = r2.nodes;
              r0 = Reflect.apply(r7, r10, [r0]);
              r3 = r3[7];
              r3 = Reflect.apply(r6, r10, [r3]);
              r3 = r3.asArray;
              r2 = r2.edges;
              r17 = Reflect.apply(r3, r10, [r2]);
              r3 = [];
              r27 = globalThis;
              r2 = H.globalValue("Set");
              r6 = void 0;
              r45 = r6;
              r2 = Reflect.construct(r2, []);
              r8 = H.isObject(r2) ? r2 : r6;
              r26 = 0;
              r1 = 0;
              r25 = r0;
              r2 = H.begin(r25);
              r7 = 1;
              r24 = 240;
              r23 = 28;
              r22 = 480;
              r21 = 40;
              r20 = 48;
              r19 = 20000;
              r18 = 160;
              r6 = "external";
              r0 = "";
            case 257:
              handler = -1;
              r36 = r25;
              step = H.next(r2); if (step) { r36 = step.value; } else { r2 = r36 = void 0; };
              r37 = r2;
              if (r37 === r10) { block = 1016; continue; }
              handler = 1009;
              r35 = r36;
              r37 = r3.length;
              r36 = r14[7];
              if (r37 >= r36) { block = 997; continue; }
              r37 = r14[20];
              r36 = r35;
              r36 = Reflect.apply(r37, r10, [r36]);
              if (r36) { block = 317; continue; }
              r36 = r1;
              r1 = r36 + r7;
              block = 257; continue;
            case 317:
              handler = 1009;
              r37 = r14[0];
              r16 = r37;
              r36 = r14[1];
              r15 = r36;
              r36 = r36[7];
              r36 = Reflect.apply(r37, r10, [r36]);
              r37 = r36.asString;
              r36 = r35;
              r36 = r36.id;
              r38 = Reflect.apply(r37, r10, [r36]);
              r37 = r38 == r9;
              r36 = void 0;
              if (r37) { block = 376; continue; }
              r37 = r38.trim;
              r36 = Reflect.apply(r37, r38, []);
            case 376:
              handler = 1009;
              r34 = r36;
              if (!r36) { block = 985; continue; }
              r37 = r8.has;
              r36 = r34;
              r36 = Reflect.apply(r37, r8, [r36]);
              if (r36) { block = 985; continue; }
              r37 = r16;
              r36 = r15;
              r36 = r36[7];
              r36 = Reflect.apply(r37, r10, [r36]);
              r37 = r36.asString;
              r36 = r35;
              r36 = r36.type;
              r37 = Reflect.apply(r37, r10, [r36]);
              if (!(r37 == r9)) { block = 444; continue; }
              r37 = r0;
            case 444:
              handler = 1009;
              r36 = r37.trim;
              r37 = Reflect.apply(r36, r37, []);
              r36 = r37.toLowerCase;
              r38 = Reflect.apply(r36, r37, []);
              r33 = r38;
              r37 = r14[19];
              r36 = r37.has;
              r37 = Reflect.apply(r36, r37, [r38]);
              r36 = r6;
              if (!r37) { block = 488; continue; }
              r36 = r33;
            case 488:
              handler = 1009;
              r32 = r36;
              r40 = r16;
              r39 = r15;
              r36 = r39[7];
              r36 = Reflect.apply(r40, r10, [r36]);
              r37 = r36.asNumber;
              r38 = r35;
              r36 = r38.x;
              r31 = Reflect.apply(r37, r10, [r36]);
              r36 = r39[7];
              r36 = Reflect.apply(r40, r10, [r36]);
              r37 = r36.asNumber;
              r36 = r38.y;
              r30 = Reflect.apply(r37, r10, [r36]);
              r36 = r39[7];
              r36 = Reflect.apply(r40, r10, [r36]);
              r37 = r36.asNumber;
              r36 = r38.w;
              r29 = Reflect.apply(r37, r10, [r36]);
              r36 = r39[7];
              r36 = Reflect.apply(r40, r10, [r36]);
              r37 = r36.asNumber;
              r36 = r38.h;
              r28 = Reflect.apply(r37, r10, [r36]);
              r37 = r3.push;
              r36 = {id: null, label: null, type: null, x: null, y: null, w: null, h: null, sub: null, tag: null};
              r41 = r34;
              r36.id = r41;
              r39 = r39[7];
              r39 = Reflect.apply(r40, r10, [r39]);
              r39 = r39.asString;
              r38 = r38.label;
              r40 = Reflect.apply(r39, r10, [r38]);
              r39 = r40 == r9;
              r38 = void 0;
              if (r39) { block = 666; continue; }
              r39 = r40.trim;
              r38 = Reflect.apply(r39, r40, []);
            case 666:
              handler = 1009;
              if (r38) { block = 672; continue; }
              r38 = r34;
            case 672:
              handler = 1009;
              r36.label = r38;
              r38 = r32;
              r36.type = r38;
              r39 = r14[21];
              r41 = H.globalValue("Number");
              r40 = r41.isFinite;
              r38 = r31;
              r40 = Reflect.apply(r40, r41, [r38]);
              r38 = 0;
              if (!r40) { block = 714; continue; }
              r38 = r31;
            case 714:
              handler = 1009;
              r38 = Reflect.apply(r39, r10, [r38, r26, r19]);
              r36.x = r38;
              r41 = H.globalValue("Number");
              r40 = r41.isFinite;
              r38 = r30;
              r40 = Reflect.apply(r40, r41, [r38]);
              r38 = 0;
              if (!r40) { block = 752; continue; }
              r38 = r30;
            case 752:
              handler = 1009;
              r38 = Reflect.apply(r39, r10, [r38, r26, r19]);
              r36.y = r38;
              r41 = H.globalValue("Number");
              r40 = r41.isFinite;
              r38 = r29;
              r40 = Reflect.apply(r40, r41, [r38]);
              r38 = r18;
              if (!r40) { block = 791; continue; }
              r38 = r29;
            case 791:
              handler = 1009;
              r38 = Reflect.apply(r39, r10, [r38, r21, r22]);
              r36.w = r38;
              r41 = H.globalValue("Number");
              r40 = r41.isFinite;
              r38 = r28;
              r40 = Reflect.apply(r40, r41, [r38]);
              r38 = r20;
              if (!r40) { block = 830; continue; }
              r38 = r28;
            case 830:
              handler = 1009;
              r38 = Reflect.apply(r39, r10, [r38, r23, r24]);
              r36.h = r38;
              r39 = r16;
              r38 = r15;
              r38 = r38[7];
              r38 = Reflect.apply(r39, r10, [r38]);
              r39 = r38.asString;
              r38 = r35;
              r38 = r38.sub;
              r40 = Reflect.apply(r39, r10, [r38]);
              r39 = r40 == r9;
              r38 = void 0;
              if (r39) { block = 893; continue; }
              r39 = r40.trim;
              r38 = Reflect.apply(r39, r40, []);
            case 893:
              handler = 1009;
              if (r38) { block = 898; continue; }
              r38 = void 0;
            case 898:
              handler = 1009;
              r36.sub = r38;
              r39 = r16;
              r38 = r15;
              r38 = r38[7];
              r38 = Reflect.apply(r39, r10, [r38]);
              r39 = r38.asString;
              r38 = r35;
              r38 = r38.tag;
              r40 = Reflect.apply(r39, r10, [r38]);
              r39 = r40 == r9;
              r38 = void 0;
              if (r39) { block = 953; continue; }
              r39 = r40.trim;
              r38 = Reflect.apply(r39, r40, []);
            case 953:
              handler = 1009;
              if (r38) { block = 958; continue; }
              r38 = void 0;
            case 958:
              handler = 1009;
              r36.tag = r38;
              r36 = Reflect.apply(r37, r3, [r36]);
              r37 = r8.add;
              r36 = r34;
              r36 = Reflect.apply(r37, r8, [r36]);
              block = 257; continue;
            case 985:
              handler = 1009;
              r36 = r1;
              r1 = r36 + r7;
              block = 257; continue;
            case 997:
              handler = 1009;
              r36 = r1;
              r1 = r36 + r7;
              block = 257; continue;
            case 1009:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 1016:
              handler = -1;
              r2 = [];
              r0 = r17;
              r6 = H.begin(r0);
            case 1026:
              handler = -1;
              r17 = r0;
              step = H.next(r6); if (step) { r17 = step.value; } else { r6 = r17 = void 0; };
              r18 = r6;
              if (r18 === r10) { block = 1446; continue; }
              handler = 1439;
              r13 = r17;
              r18 = r2.length;
              r17 = r14[8];
              if (r18 >= r17) { block = 1427; continue; }
              r18 = r14[20];
              r17 = r13;
              r17 = Reflect.apply(r18, r10, [r17]);
              if (r17) { block = 1086; continue; }
              r17 = r1;
              r1 = r17 + r7;
              block = 1026; continue;
            case 1086:
              handler = 1439;
              r18 = r14[0];
              r16 = r18;
              r17 = r14[1];
              r15 = r17;
              r17 = r17[7];
              r17 = Reflect.apply(r18, r10, [r17]);
              r18 = r17.asString;
              r17 = r13;
              r17 = r17.from;
              r19 = Reflect.apply(r18, r10, [r17]);
              r18 = r19 == r9;
              r17 = void 0;
              if (r18) { block = 1145; continue; }
              r18 = r19.trim;
              r17 = Reflect.apply(r18, r19, []);
            case 1145:
              handler = 1439;
              r12 = r17;
              r18 = r16;
              r17 = r15;
              r17 = r17[7];
              r17 = Reflect.apply(r18, r10, [r17]);
              r18 = r17.asString;
              r17 = r13;
              r17 = r17.to;
              r19 = Reflect.apply(r18, r10, [r17]);
              r18 = r19 == r9;
              r17 = void 0;
              if (r18) { block = 1200; continue; }
              r18 = r19.trim;
              r17 = Reflect.apply(r18, r19, []);
            case 1200:
              handler = 1439;
              r11 = r17;
              r17 = r12;
              if (!r17) { block = 1247; continue; }
              r17 = r11;
              if (!r17) { block = 1247; continue; }
              r18 = r8.has;
              r17 = r12;
              r17 = Reflect.apply(r18, r8, [r17]);
              if (!r17) { block = 1247; continue; }
              r18 = r8.has;
              r17 = r11;
              r17 = Reflect.apply(r18, r8, [r17]);
              if (r17) { block = 1259; continue; }
            case 1247:
              handler = 1439;
              r17 = r1;
              r1 = r17 + r7;
              block = 1026; continue;
            case 1259:
              handler = 1439;
              r18 = r2.push;
              r17 = {from: null, to: null, label: null, kind: null};
              r19 = r12;
              r17.from = r19;
              r19 = r11;
              r17.to = r19;
              r20 = r16;
              r19 = r15;
              r19 = r19[7];
              r19 = Reflect.apply(r20, r10, [r19]);
              r20 = r19.asString;
              r19 = r13;
              r19 = r19.label;
              r21 = Reflect.apply(r20, r10, [r19]);
              r20 = r21 == r9;
              r19 = void 0;
              if (r20) { block = 1339; continue; }
              r20 = r21.trim;
              r19 = Reflect.apply(r20, r21, []);
            case 1339:
              handler = 1439;
              if (r19) { block = 1344; continue; }
              r19 = void 0;
            case 1344:
              handler = 1439;
              r17.label = r19;
              r20 = r16;
              r19 = r15;
              r19 = r19[7];
              r19 = Reflect.apply(r20, r10, [r19]);
              r20 = r19.asString;
              r19 = r13;
              r19 = r19.kind;
              r21 = Reflect.apply(r20, r10, [r19]);
              r20 = r21 == r9;
              r19 = void 0;
              if (r20) { block = 1408; continue; }
              r20 = r21.trim;
              r21 = Reflect.apply(r20, r21, []);
              r20 = r21.toLowerCase;
              r19 = Reflect.apply(r20, r21, []);
            case 1408:
              handler = 1439;
              if (r19) { block = 1413; continue; }
              r19 = void 0;
            case 1413:
              handler = 1439;
              r17.kind = r19;
              r17 = Reflect.apply(r18, r2, [r17]);
              block = 1026; continue;
            case 1427:
              handler = 1439;
              r17 = r1;
              r1 = r17 + r7;
              block = 1026; continue;
            case 1439:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 1446:
              handler = -1;
              r0 = {kind: null, title: null, nodes: null, edges: null, dropped: null};
              r0.kind = r5;
              r0.title = r4;
              r0.nodes = r3;
              r0.edges = r2;
              r0.dropped = r1;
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

  // F14237 · measureDiagramBounds
  function make14237(env) {
    return H.capture(function measureDiagramBounds(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arg1;
      r3 = r8.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.max;
        r7 = r8.map;
        r2 = void 0;
        r4 = make25006(r2);
        r10 = Reflect.apply(r7, r8, [r4]);
        r4 = [];
        r11 = r4;
        r9 = 0;
        r1 = H.append(r11, r10, r9);
        r11 = r5;
        r10 = r4;
        r9 = r6;
        r5 = Reflect.apply(r11, r9, r10);
        r6 = H.globalValue("Math");
        r4 = r6.max;
        r7 = r8.map;
        r3 = make25007(r2);
        r10 = Reflect.apply(r7, r8, [r3]);
        r3 = [];
        r11 = r3;
        r9 = 0;
        r0 = H.append(r11, r10, r9);
        r11 = r4;
        r10 = r3;
        r9 = r6;
        r4 = Reflect.apply(r11, r9, r10);
        r3 = {width: null, height: null};
        r0 = 24;
        r5 = r5 + r0;
        r3.width = r5;
        r4 = r4 + r0;
        r3.height = r4;
        return r3;
      }
      r3 = {width: 24, height: 24};
      return r3;
    }, env);
  }

  // F14238 · fitDiagramScale
  function make14238(env) {
    return H.capture(function fitDiagramScale(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r5 = Reflect.apply(r5, r7, [r6]);
            if (!r5) { block = 49; continue; }
            r5 = arg2;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r5]);
            if (r7) { block = 55; continue; }
          case 49:
            r1 = r3[17];
            return r1;
          case 55:
            r0 = 0;
            if (r6 <= r0) { block = 113; continue; }
            if (r5 <= r0) { block = 113; continue; }
            r8 = r5 / r6;
            r2 = r3[16];
            r1 = r3[17];
            r6 = H.globalValue("Math");
            r5 = r6.min;
            r7 = H.globalValue("Math");
            r4 = r7.max;
            r4 = Reflect.apply(r4, r7, [r2, r8]);
            r4 = Reflect.apply(r5, r6, [r1, r4]);
            return r4;
          case 113:
            r1 = r3[17];
            return r1;
        }
      }
    }, env);
  }

  // F14239 · orthogonalRoutePoints
  function make14239(env) {
    return H.capture(function orthogonalRoutePoints(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = H.scope(env);
      r9 = arg1;
      r7 = arg2;
      r5 = r9.x;
      r6 = r9.w;
      r1 = 2;
      r0 = r6 / r1;
      r10 = r5 + r0;
      r5 = r9.y;
      r6 = r9.h;
      r0 = r6 / r1;
      r8 = r5 + r0;
      r5 = r7.x;
      r6 = r7.w;
      r0 = r6 / r1;
      r6 = r5 + r0;
      r5 = r7.y;
      r11 = r7.h;
      r0 = r11 / r1;
      r5 = r5 + r0;
      r3 = r6 - r10;
      r2 = r5 - r8;
      r11 = globalThis;
      r13 = H.globalValue("Math");
      r12 = r13.abs;
      r12 = Reflect.apply(r12, r13, [r3]);
      r13 = H.globalValue("Math");
      r11 = r13.abs;
      r11 = Reflect.apply(r11, r13, [r2]);
      if (!(r12 >= r11)) {
        r0 = 0;
        r12 = {x: null, y: null};
        r12.x = r10;
        if (!(r0 <= r2)) {
          r10 = r9.y;
        } else {
          r13 = r9.y;
          r11 = r9.h;
          r10 = r13 + r11;
        }
        r12.y = r10;
        r10 = {x: null, y: null};
        r10.x = r6;
        if (!(r0 <= r2)) {
          r11 = r7.y;
          r6 = r7.h;
          r6 = r11 + r6;
        } else {
          r6 = r7.y;
        }
        r10.y = r6;
        r11 = r12.y;
        r6 = r10.y;
        r6 = r11 + r6;
        r0 = r6 / r1;
        r6 = [];
        r6[0] = r12;
        r11 = {x: null, y: null};
        r12 = r12.x;
        r11.x = r12;
        r11.y = r0;
        r6[1] = r11;
        r11 = {x: null, y: null};
        r12 = r10.x;
        r11.x = r12;
        r11.y = r0;
        r6[2] = r11;
        r6[3] = r10;
        r4[0] = r6;
      } else {
        r0 = 0;
        if (!(r0 <= r3)) {
          r10 = r9.x;
        } else {
          r11 = r9.x;
          r9 = r9.w;
          r10 = r11 + r9;
        }
        r9 = {x: null, y: null};
        r9.x = r10;
        r9.y = r8;
        if (!(r0 <= r3)) {
          r10 = r7.x;
          r8 = r7.w;
          r8 = r10 + r8;
        } else {
          r8 = r7.x;
        }
        r7 = {x: null, y: null};
        r7.x = r8;
        r7.y = r5;
        r8 = r9.x;
        r5 = r7.x;
        r5 = r8 + r5;
        r1 = r5 / r1;
        r5 = [];
        r5[0] = r9;
        r8 = {x: null, y: null};
        r8.x = r1;
        r9 = r9.y;
        r8.y = r9;
        r5[1] = r8;
        r8 = {x: null, y: null};
        r8.x = r1;
        r9 = r7.y;
        r8.y = r9;
        r5[2] = r8;
        r5[3] = r7;
        r4[0] = r5;
        r6 = r5;
      }
      r5 = r6.filter;
      r4 = make25008(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      return r4;
    }, env);
  }

  // F14240 · buildOrthogonalPath
  function make14240(env) {
    return H.capture(function buildOrthogonalPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = H.scope(null);
            r10 = arg1;
            r8[0] = r10;
            r15 = arguments[1];
            r7 = void 0;
            if (!(r15 === r7)) { block = 29; continue; }
            r9 = env;
            r15 = r9[15];
          case 29:
            r9 = r10.filter;
            r8 = make25009(r8);
            r8 = Reflect.apply(r9, r10, [r8]);
            r9 = r8.length;
            r4 = 2;
            if (r9 < r4) { block = 799; continue; }
            r9 = r8.length;
            if (r9 === r4) { block = 722; continue; }
            r9 = r8[0];
            r13 = r9.x;
            r9 = r8[0];
            r12 = r9.y;
            r9 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r14 = " ";
            r10 = "M ";
            r10 = Reflect.apply(r11, r10, [r13, r14, r12]);
            r11 = r8.length;
            r2 = 1;
            r1 = r11 - r2;
            r12 = " Q ";
            r13 = " L ";
            r6 = 0.001;
            r11 = r10;
            r10 = r11;
            r0 = r2;
            if (!(r0 < r1)) { block = 675; continue; }
          case 169:
            r1 = r0 - r2;
            r18 = r8[r1];
            r16 = r8[r0];
            r3 = r0 + r2;
            r21 = r8[r3];
            r22 = H.globalValue("Math");
            r20 = r22.hypot;
            r19 = r16.x;
            r17 = r18.x;
            r19 = r19 - r17;
            r23 = r16.y;
            r17 = r18.y;
            r17 = r23 - r17;
            r22 = Reflect.apply(r20, r22, [r19, r17]);
            r23 = H.globalValue("Math");
            r20 = r23.hypot;
            r19 = r21.x;
            r17 = r16.x;
            r19 = r19 - r17;
            r24 = r21.y;
            r17 = r16.y;
            r17 = r24 - r17;
            r20 = Reflect.apply(r20, r23, [r19, r17]);
            r19 = H.globalValue("Math");
            r17 = r19.min;
            r5 = r22 / r4;
            r1 = r20 / r4;
            r20 = Reflect.apply(r17, r19, [r15, r5, r1]);
            r23 = H.globalValue("Math");
            r22 = r23.hypot;
            r19 = r16.x;
            r17 = r18.x;
            r19 = r19 - r17;
            r24 = r16.y;
            r17 = r18.y;
            r17 = r24 - r17;
            r22 = Reflect.apply(r22, r23, [r19, r17]);
            r17 = r11;
            if (r22 < r6) { block = 412; continue; }
            r19 = {x: null, y: null};
            r24 = r16.x;
            r23 = r18.x;
            r23 = r24 - r23;
            r23 = r23 / r22;
            r19.x = r23;
            r23 = r16.y;
            r18 = r18.y;
            r18 = r23 - r18;
            r18 = r18 / r22;
            r19.y = r18;
            block = 422; continue;
          case 412:
            r19 = {x: 0, y: 0};
          case 422:
            r24 = H.globalValue("Math");
            r23 = r24.hypot;
            r22 = r21.x;
            r18 = r16.x;
            r22 = r22 - r18;
            r25 = r21.y;
            r18 = r16.y;
            r18 = r25 - r18;
            r22 = Reflect.apply(r23, r24, [r22, r18]);
            if (r22 < r6) { block = 524; continue; }
            r18 = {x: null, y: null};
            r24 = r21.x;
            r23 = r16.x;
            r23 = r24 - r23;
            r23 = r23 / r22;
            r18.x = r23;
            r23 = r21.y;
            r21 = r16.y;
            r21 = r23 - r21;
            r21 = r21 / r22;
            r18.y = r21;
            block = 534; continue;
          case 524:
            r18 = {x: 0, y: 0};
          case 534:
            r22 = r16.x;
            r21 = r19.x;
            r21 = r21 * r20;
            r36 = r22 - r21;
            r21 = r16.y;
            r19 = r19.y;
            r19 = r19 * r20;
            r34 = r21 - r19;
            r21 = r16.x;
            r19 = r18.x;
            r19 = r19 * r20;
            r28 = r21 + r19;
            r19 = r16.y;
            r18 = r18.y;
            r18 = r18 * r20;
            r26 = r19 + r18;
            r32 = r16.x;
            r30 = r16.y;
            r16 = H.globalValue("HermesInternal");
            r16 = r16.concat;
            r37 = r13;
            r35 = r14;
            r33 = r12;
            r31 = r14;
            r29 = r14;
            r27 = r14;
            r16 = Reflect.apply(r16, r37, [r36, r35, r34, r33, r32, r31, r30, r29, r28, r27, r26]);
            r11 = r17 + r16;
            r17 = r8.length;
            r1 = r17 - r2;
            r10 = r11;
            r0 = r3;
            if (r0 < r1) { block = 169; continue; }
          case 675:
            r11 = r8.length;
            r2 = r11 - r2;
            r11 = r8[r2];
            r12 = r11.x;
            r11 = r11.y;
            r9 = H.globalValue("HermesInternal");
            r9 = r9.concat;
            r9 = Reflect.apply(r9, r13, [r12, r14, r11]);
            r9 = r10 + r9;
            return r9;
          case 722:
            r9 = r8[0];
            r36 = r9.x;
            r9 = r8[0];
            r34 = r9.y;
            r9 = r8[1];
            r32 = r9.x;
            r8 = r8[1];
            r30 = r8.y;
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r11 = r8.concat;
            r10 = " ";
            r33 = " L ";
            r37 = "M ";
            r35 = r10;
            r31 = r10;
            r8 = Reflect.apply(r11, r37, [r36, r35, r34, r33, r32, r31, r30]);
            return r8;
          case 799:
            r8 = "";
            return r8;
        }
      }
    }, env);
  }

  // F14241 · nodePalette
  function make14241(env) {
    return H.capture(function nodePalette(arg1, arg2) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = arg2;
      r0 = "focal";
      if (!(r0 === r2)) {
        r0 = "backend";
        if (!(r0 === r2)) {
          r0 = "store";
          if (!(r0 === r2)) {
            r0 = "input";
            if (!(r0 === r2)) {
              r0 = "security";
              if (!(r0 === r2)) {
                r0 = "optional";
                if (!(r0 === r2)) {
                  r0 = {fill: null, stroke: null, text: null, sub: null, tag: null};
                  r2 = r1.sunkenBg;
                  r0.fill = r2;
                  r2 = r1.textMuted;
                  r0.stroke = r2;
                  r2 = r1.textSecondary;
                  r0.text = r2;
                  r2 = r1.textMuted;
                  r0.sub = r2;
                  r2 = r1.textMuted;
                  r0.tag = r2;
                  return r0;
                }
                r0 = {fill: null, stroke: null, text: null, sub: null, tag: null};
                r2 = r1.cardBg;
                r0.fill = r2;
                r2 = r1.textMuted;
                r0.stroke = r2;
                r2 = r1.textSecondary;
                r0.text = r2;
                r2 = r1.textMuted;
                r0.sub = r2;
                r2 = r1.textMuted;
                r0.tag = r2;
                return r0;
              }
              r0 = {fill: null, stroke: null, text: null, sub: null, tag: null};
              r2 = r1.errorBg;
              r0.fill = r2;
              r2 = r1.danger;
              r0.stroke = r2;
              r2 = r1.text;
              r0.text = r2;
              r2 = r1.textSecondary;
              r0.sub = r2;
              r2 = r1.danger;
              r0.tag = r2;
              return r0;
            }
            r0 = {fill: null, stroke: null, text: null, sub: null, tag: null};
            r2 = r1.innerBlockBg;
            r0.fill = r2;
            r2 = r1.badgeText;
            r0.stroke = r2;
            r2 = r1.text;
            r0.text = r2;
            r2 = r1.textSecondary;
            r0.sub = r2;
            r2 = r1.badgeText;
            r0.tag = r2;
            return r0;
          }
          r0 = {fill: null, stroke: null, text: null, sub: null, tag: null};
          r2 = r1.successBannerBg;
          r0.fill = r2;
          r2 = r1.success;
          r0.stroke = r2;
          r2 = r1.text;
          r0.text = r2;
          r2 = r1.textSecondary;
          r0.sub = r2;
          r2 = r1.success;
          r0.tag = r2;
          return r0;
        }
        r0 = {fill: null, stroke: null, text: null, sub: null, tag: null};
        r2 = r1.badgeBg;
        r0.fill = r2;
        r2 = r1.primary;
        r0.stroke = r2;
        r2 = r1.text;
        r0.text = r2;
        r2 = r1.textSecondary;
        r0.sub = r2;
        r2 = r1.badgeText;
        r0.tag = r2;
        return r0;
      }
      r0 = {fill: null, stroke: null, text: null, sub: null, tag: null};
      r2 = r1.accent;
      r0.fill = r2;
      r2 = r1.accent;
      r0.stroke = r2;
      r2 = r1.background;
      r0.text = r2;
      r2 = r1.background;
      r0.sub = r2;
      r1 = r1.background;
      r0.tag = r1;
      return r0;
    }, env);
  }

  // F14242 · DiagramTitle
  function make14242(env) {
    return H.capture(function DiagramTitle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = r4[0];
            r3 = r4[1];
            r5 = r3[8];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.c;
            r0 = 5;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = arg1;
            r6 = r6.title;
            r3 = r3[9];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r8 = r3.colors;
            if (r6) { block = 73; continue; }
            r2 = null;
            return r2;
          case 73:
            r7 = r5[0];
            r3 = r8.text;
            if (!(r7 === r3)) { block = 92; continue; }
            r7 = r5[1];
            block = 149; continue;
          case 92:
            r3 = r4[36];
            r9 = r3.title;
            r3 = [];
            r3[0] = r9;
            r9 = {color: null};
            r10 = r8.text;
            r9.color = r10;
            r3[1] = r9;
            r8 = r8.text;
            r0 = 0;
            r5[r0] = r8;
            r0 = 1;
            r5[r0] = r3;
            r7 = r3;
          case 149:
            r3 = r5[2];
            if (!(r3 === r7)) { block = 171; continue; }
            r3 = r5[3];
            if (!(r3 === r6)) { block = 171; continue; }
            r3 = r5[4];
            block = 233; continue;
          case 171:
            r8 = r4[6];
            r9 = r8.jsx;
            r4 = r4[5];
            r8 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 2;
            r5[r0] = r7;
            r0 = 3;
            r5[r0] = r6;
            r0 = 4;
            r5[r0] = r4;
            r3 = r4;
          case 233:
            return r3;
        }
      }
    }, env);
  }

  // F14243 · GenuiDiagramInner
  function make14243(env) {
    return H.capture(function GenuiDiagramInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r35 = H.scope(env);
            r9 = r12[0];
            r5 = r12[1];
            r6 = r5[8];
            r2 = void 0;
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.c;
            r1 = 85;
            r7 = Reflect.apply(r6, r2, [r1]);
            r6 = arg1;
            r13 = r6.node;
            r6 = r5[10];
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.useT;
            r6 = Reflect.apply(r6, r2, []);
            r8 = r5[9];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r8 = r8.colors;
            r35[0] = r8;
            r11 = r7[0];
            r10 = r13.props;
            if (!(r11 === r10)) { block = 110; continue; }
            r10 = r7[1];
            block = 145; continue;
          case 110:
            r14 = r12[22];
            r11 = r13.props;
            r11 = Reflect.apply(r14, r2, [r11]);
            r13 = r13.props;
            r1 = 0;
            r7[r1] = r13;
            r1 = 1;
            r7[r1] = r11;
            r10 = r11;
          case 145:
            r11 = r5[11];
            r11 = Reflect.apply(r9, r2, [r11]);
            r11 = r11.useSettledMeasured;
            r1 = 0;
            r14 = Reflect.apply(r11, r2, [r1]);
            r35[1] = r14;
            r11 = r14.value;
            r13 = r7[2];
            if (!(r13 === r14)) { block = 190; continue; }
            r28 = r7[3];
            block = 212; continue;
          case 190:
            r13 = make25010(r35);
            r0 = 2;
            r7[r0] = r14;
            r0 = 3;
            r7[r0] = r13;
            r28 = r13;
          case 212:
            r13 = r10.nodes;
            r13 = r13.length;
            if (r13 === r1) { block = 2187; continue; }
            r15 = r10.kind;
            r14 = r12[18];
            r13 = r14.has;
            r13 = Reflect.apply(r13, r14, [r15]);
            if (r13) { block = 449; continue; }
            r5 = r5[12];
            r5 = Reflect.apply(r9, r2, [r5]);
            r9 = r5.supportsRuleLayout;
            r5 = r10.kind;
            r5 = Reflect.apply(r9, r2, [r5]);
            if (r5) { block = 345; continue; }
            r5 = r7[26];
            if (!(r5 === r10)) { block = 297; continue; }
            r5 = r7[27];
            block = 343; continue;
          case 297:
            r9 = r12[6];
            r14 = r9.jsx;
            r13 = r12[33];
            r9 = {data: null};
            r9.data = r10;
            r9 = Reflect.apply(r14, r2, [r13, r9]);
            r0 = 26;
            r7[r0] = r10;
            r0 = 27;
            r7[r0] = r9;
            r5 = r9;
          case 343:
            return r5;
          case 345:
            r5 = r7[22];
            if (!(r5 === r10)) { block = 375; continue; }
            r5 = r7[23];
            if (!(r5 === r28)) { block = 375; continue; }
            r5 = r7[24];
            if (!(r5 === r11)) { block = 375; continue; }
            r5 = r7[25];
            block = 447; continue;
          case 375:
            r9 = r12[6];
            r14 = r9.jsx;
            r13 = r12[28];
            r9 = {data: null, viewportWidth: null, onLayout: null};
            r9.data = r10;
            r9.viewportWidth = r11;
            r9.onLayout = r28;
            r9 = Reflect.apply(r14, r2, [r13, r9]);
            r0 = 22;
            r7[r0] = r10;
            r0 = 23;
            r7[r0] = r28;
            r0 = 24;
            r7[r0] = r11;
            r0 = 25;
            r7[r0] = r9;
            r5 = r9;
          case 447:
            return r5;
          case 449:
            r9 = r7[28];
            r5 = r10.nodes;
            if (!(r9 === r5)) { block = 484; continue; }
            r5 = r7[29];
            if (!(r5 === r11)) { block = 484; continue; }
            r37 = r7[30];
            r36 = r7[31];
            block = 796; continue;
          case 484:
            r16 = r10.nodes;
            r5 = r16.length;
            if (r5 === r1) { block = 635; continue; }
            r5 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r15 = r16.map;
            r9 = make25006(r2);
            r42 = Reflect.apply(r15, r16, [r9]);
            r9 = [];
            r43 = r9;
            r41 = 0;
            r0 = H.append(r43, r42, r41);
            r43 = r13;
            r42 = r9;
            r41 = r14;
            r13 = Reflect.apply(r43, r41, r42);
            r14 = H.globalValue("Math");
            r9 = r14.max;
            r15 = r16.map;
            r5 = make25007(r2);
            r42 = Reflect.apply(r15, r16, [r5]);
            r5 = [];
            r43 = r5;
            r41 = 0;
            r0 = H.append(r43, r42, r41);
            r43 = r9;
            r42 = r5;
            r41 = r14;
            r9 = Reflect.apply(r43, r41, r42);
            r5 = {width: null, height: null};
            r0 = 24;
            r13 = r13 + r0;
            r5.width = r13;
            r9 = r9 + r0;
            r5.height = r9;
            block = 645; continue;
          case 635:
            r5 = {width: 24, height: 24};
          case 645:
            r14 = r5.width;
            r13 = globalThis;
            r15 = H.globalValue("Number");
            r9 = r15.isFinite;
            r9 = Reflect.apply(r9, r15, [r14]);
            if (!r9) { block = 690; continue; }
            r15 = H.globalValue("Number");
            r9 = r15.isFinite;
            r9 = Reflect.apply(r9, r15, [r11]);
            if (r9) { block = 696; continue; }
          case 690:
            r9 = r12[17];
            block = 756; continue;
          case 696:
            if (r14 <= r1) { block = 752; continue; }
            if (r11 <= r1) { block = 752; continue; }
            r17 = r11 / r14;
            r4 = r12[16];
            r3 = r12[17];
            r15 = H.globalValue("Math");
            r14 = r15.min;
            r16 = H.globalValue("Math");
            r13 = r16.max;
            r13 = Reflect.apply(r13, r16, [r4, r17]);
            r9 = Reflect.apply(r14, r15, [r3, r13]);
            block = 756; continue;
          case 752:
            r9 = r12[17];
          case 756:
            r13 = r10.nodes;
            r0 = 28;
            r7[r0] = r13;
            r0 = 29;
            r7[r0] = r11;
            r0 = 30;
            r7[r0] = r5;
            r0 = 31;
            r7[r0] = r9;
            r36 = r9;
            r37 = r5;
          case 796:
            r9 = r7[32];
            r5 = r37.height;
            if (!(r9 === r5)) { block = 954; continue; }
            r9 = r7[33];
            r5 = r37.width;
            if (!(r9 === r5)) { block = 954; continue; }
            r5 = r7[34];
            if (!(r5 === r8)) { block = 954; continue; }
            r9 = r7[35];
            r5 = r10.edges;
            if (!(r9 === r5)) { block = 954; continue; }
            r9 = r7[36];
            r5 = r10.nodes;
            if (!(r9 === r5)) { block = 954; continue; }
            r9 = r7[37];
            r5 = r10.title;
            if (!(r9 === r5)) { block = 954; continue; }
            r5 = r7[38];
            if (!(r5 === r28)) { block = 954; continue; }
            r5 = r7[39];
            if (!(r5 === r36)) { block = 954; continue; }
            r25 = r7[40];
            r19 = r7[41];
            r17 = r7[42];
            r18 = r7[43];
            r11 = r7[44];
            r16 = r7[45];
            r15 = r7[46];
            r14 = r7[47];
            r24 = r7[48];
            r23 = r7[49];
            r22 = r7[50];
            r21 = r7[51];
            r20 = r7[52];
            r13 = r7[53];
            block = 1543; continue;
          case 954:
            r32 = globalThis;
            r26 = H.globalValue("Map");
            r27 = r10.nodes;
            r9 = r27.map;
            r5 = r12[27];
            r43 = Reflect.apply(r9, r27, [r5]);
            r9 = void 0;
            r44 = r9;
            r5 = Reflect.construct(r26, [r43]);
            r5 = H.isObject(r5) ? r5 : r9;
            r35[2] = r5;
            r5 = r12[3];
            r26 = r5.View;
            r9 = r12[36];
            r27 = r9.wrap;
            r29 = r7[54];
            r9 = r10.title;
            if (!(r29 === r9)) { block = 1039; continue; }
            r29 = r7[55];
            block = 1095; continue;
          case 1039:
            r9 = r12[6];
            r31 = r9.jsx;
            r30 = r12[26];
            r9 = {title: null};
            r33 = r10.title;
            r9.title = r33;
            r9 = Reflect.apply(r31, r2, [r30, r9]);
            r30 = r10.title;
            r0 = 54;
            r7[r0] = r30;
            r0 = 55;
            r7[r0] = r9;
            r29 = r9;
          case 1095:
            r9 = r5.ScrollView;
            r5 = r12[4];
            r5 = r5.default;
            r30 = r37.width;
            r30 = r30 * r36;
            r31 = r37.height;
            r31 = r31 * r36;
            r39 = r37.width;
            r38 = r37.height;
            r32 = H.globalValue("HermesInternal");
            r34 = r32.concat;
            r33 = " ";
            r32 = "0 0 ";
            r32 = Reflect.apply(r34, r32, [r39, r33, r38]);
            r38 = r10.edges;
            r34 = r38.map;
            r33 = make25011(r35);
            r33 = Reflect.apply(r34, r38, [r33]);
            r34 = r7[56];
            if (!(r34 === r8)) { block = 1215; continue; }
            r38 = r7[57];
            r34 = r10.nodes;
            if (!(r38 === r34)) { block = 1215; continue; }
            r34 = r7[58];
            block = 1297; continue;
          case 1215:
            r38 = r7[59];
            if (!(r38 === r8)) { block = 1229; continue; }
            r40 = r7[60];
            block = 1251; continue;
          case 1229:
            r38 = make25012(r35);
            r0 = 59;
            r7[r0] = r8;
            r0 = 60;
            r7[r0] = r38;
            r40 = r38;
          case 1251:
            r39 = r10.nodes;
            r38 = r39.map;
            r38 = Reflect.apply(r38, r39, [r40]);
            r0 = 56;
            r7[r0] = r8;
            r39 = r10.nodes;
            r0 = 57;
            r7[r0] = r39;
            r0 = 58;
            r7[r0] = r38;
            r34 = r38;
          case 1297:
            r39 = r10.edges;
            r38 = r39.map;
            r35 = make25013(r35);
            r35 = Reflect.apply(r38, r39, [r35]);
            r38 = r37.height;
            r0 = 32;
            r7[r0] = r38;
            r37 = r37.width;
            r0 = 33;
            r7[r0] = r37;
            r0 = 34;
            r7[r0] = r8;
            r37 = r10.edges;
            r0 = 35;
            r7[r0] = r37;
            r37 = r10.nodes;
            r0 = 36;
            r7[r0] = r37;
            r37 = r10.title;
            r0 = 37;
            r7[r0] = r37;
            r0 = 38;
            r7[r0] = r28;
            r0 = 39;
            r7[r0] = r36;
            r0 = 40;
            r7[r0] = r5;
            r0 = 41;
            r7[r0] = r9;
            r0 = 42;
            r7[r0] = r26;
            r0 = 43;
            r3 = true;
            r7[r0] = r3;
            r0 = 44;
            r4 = false;
            r7[r0] = r4;
            r0 = 45;
            r7[r0] = r27;
            r0 = 46;
            r7[r0] = r28;
            r0 = 47;
            r7[r0] = r29;
            r0 = 48;
            r7[r0] = r30;
            r0 = 49;
            r7[r0] = r31;
            r0 = 50;
            r7[r0] = r32;
            r0 = 51;
            r7[r0] = r33;
            r0 = 52;
            r7[r0] = r34;
            r0 = 53;
            r7[r0] = r35;
            r20 = r34;
            r13 = r35;
            r21 = r33;
            r22 = r32;
            r23 = r31;
            r24 = r30;
            r14 = r29;
            r15 = r28;
            r16 = r27;
            r11 = false;
            r18 = true;
            r17 = r26;
            r19 = r9;
            r25 = r5;
          case 1543:
            r5 = r7[61];
            if (!(r5 === r25)) { block = 1605; continue; }
            r5 = r7[62];
            if (!(r5 === r24)) { block = 1605; continue; }
            r5 = r7[63];
            if (!(r5 === r23)) { block = 1605; continue; }
            r5 = r7[64];
            if (!(r5 === r22)) { block = 1605; continue; }
            r5 = r7[65];
            if (!(r5 === r21)) { block = 1605; continue; }
            r5 = r7[66];
            if (!(r5 === r20)) { block = 1605; continue; }
            r5 = r7[67];
            if (!(r5 === r13)) { block = 1605; continue; }
            r9 = r7[68];
            block = 1721; continue;
          case 1605:
            r5 = r12[6];
            r26 = r5.jsxs;
            r5 = {width: null, height: null, viewBox: null, children: null};
            r5.width = r24;
            r5.height = r23;
            r5.viewBox = r22;
            r27 = [];
            r27[0] = r21;
            r27[1] = r20;
            r27[2] = r13;
            r5.children = r27;
            r5 = Reflect.apply(r26, r2, [r25, r5]);
            r0 = 61;
            r7[r0] = r25;
            r0 = 62;
            r7[r0] = r24;
            r0 = 63;
            r7[r0] = r23;
            r0 = 64;
            r7[r0] = r22;
            r0 = 65;
            r7[r0] = r21;
            r0 = 66;
            r7[r0] = r20;
            r0 = 67;
            r7[r0] = r13;
            r0 = 68;
            r7[r0] = r5;
            r9 = r5;
          case 1721:
            r5 = r7[69];
            if (!(r5 === r19)) { block = 1759; continue; }
            r5 = r7[70];
            if (!(r5 === r18)) { block = 1759; continue; }
            r5 = r7[71];
            if (!(r5 === r11)) { block = 1759; continue; }
            r5 = r7[72];
            if (!(r5 === r9)) { block = 1759; continue; }
            r13 = r7[73];
            block = 1834; continue;
          case 1759:
            r5 = r12[6];
            r20 = r5.jsx;
            r5 = {horizontal: null, showsHorizontalScrollIndicator: null, children: null};
            r5.horizontal = r18;
            r5.showsHorizontalScrollIndicator = r11;
            r5.children = r9;
            r5 = Reflect.apply(r20, r2, [r19, r5]);
            r0 = 69;
            r7[r0] = r19;
            r0 = 70;
            r7[r0] = r18;
            r0 = 71;
            r7[r0] = r11;
            r0 = 72;
            r7[r0] = r9;
            r0 = 73;
            r7[r0] = r5;
            r13 = r5;
          case 1834:
            r5 = r7[74];
            if (!(r5 === r8)) { block = 1873; continue; }
            r9 = r7[75];
            r5 = r10.dropped;
            if (!(r9 === r5)) { block = 1873; continue; }
            r5 = r7[76];
            if (!(r5 === r6)) { block = 1873; continue; }
            r11 = r7[77];
            block = 2026; continue;
          case 1873:
            r5 = r10.dropped;
            r3 = r5 > r1;
            r5 = null;
            if (!r3) { block = 1989; continue; }
            r9 = r12[6];
            r19 = r9.jsx;
            r9 = r12[5];
            r18 = r9.default;
            r9 = {style: null, children: null};
            r20 = r12[36];
            r21 = r20.note;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r8.textMuted;
            r21.color = r22;
            r20[1] = r21;
            r9.style = r20;
            r21 = {count: null};
            r20 = r10.dropped;
            r21.count = r20;
            r20 = "genui.dropped";
            r20 = Reflect.apply(r6, r2, [r20, r21]);
            r9.children = r20;
            r5 = Reflect.apply(r19, r2, [r18, r9]);
          case 1989:
            r1 = 74;
            r7[r1] = r8;
            r9 = r10.dropped;
            r1 = 75;
            r7[r1] = r9;
            r1 = 76;
            r7[r1] = r6;
            r1 = 77;
            r7[r1] = r5;
            r11 = r5;
          case 2026:
            r5 = r7[78];
            if (!(r5 === r17)) { block = 2080; continue; }
            r5 = r7[79];
            if (!(r5 === r16)) { block = 2080; continue; }
            r5 = r7[80];
            if (!(r5 === r15)) { block = 2080; continue; }
            r5 = r7[81];
            if (!(r5 === r14)) { block = 2080; continue; }
            r5 = r7[82];
            if (!(r5 === r13)) { block = 2080; continue; }
            r5 = r7[83];
            if (!(r5 === r11)) { block = 2080; continue; }
            r5 = r7[84];
            block = 2185; continue;
          case 2080:
            r9 = r12[6];
            r18 = r9.jsxs;
            r9 = {style: null, onLayout: null, children: null};
            r9.style = r16;
            r9.onLayout = r15;
            r19 = [];
            r19[0] = r14;
            r19[1] = r13;
            r19[2] = r11;
            r9.children = r19;
            r9 = Reflect.apply(r18, r2, [r17, r9]);
            r1 = 78;
            r7[r1] = r17;
            r1 = 79;
            r7[r1] = r16;
            r1 = 80;
            r7[r1] = r15;
            r1 = 81;
            r7[r1] = r14;
            r1 = 82;
            r7[r1] = r13;
            r1 = 83;
            r7[r1] = r11;
            r1 = 84;
            r7[r1] = r9;
            r5 = r9;
          case 2185:
            return r5;
          case 2187:
            r9 = r7[4];
            r5 = r10.title;
            if (!(r9 === r5)) { block = 2206; continue; }
            r9 = r7[5];
            block = 2262; continue;
          case 2206:
            r5 = r12[6];
            r13 = r5.jsx;
            r11 = r12[26];
            r5 = {title: null};
            r14 = r10.title;
            r5.title = r14;
            r5 = Reflect.apply(r13, r2, [r11, r5]);
            r10 = r10.title;
            r1 = 4;
            r7[r1] = r10;
            r1 = 5;
            r7[r1] = r5;
            r9 = r5;
          case 2262:
            r10 = r7[6];
            r5 = r8.border;
            if (!(r10 === r5)) { block = 2295; continue; }
            r10 = r7[7];
            r5 = r8.sunkenBg;
            if (!(r10 === r5)) { block = 2295; continue; }
            r10 = r7[8];
            block = 2377; continue;
          case 2295:
            r5 = r12[36];
            r11 = r5.empty;
            r5 = [];
            r5[0] = r11;
            r11 = {borderColor: null, backgroundColor: null};
            r13 = r8.border;
            r11.borderColor = r13;
            r13 = r8.sunkenBg;
            r11.backgroundColor = r13;
            r5[1] = r11;
            r11 = r8.border;
            r1 = 6;
            r7[r1] = r11;
            r11 = r8.sunkenBg;
            r1 = 7;
            r7[r1] = r11;
            r1 = 8;
            r7[r1] = r5;
            r10 = r5;
          case 2377:
            r11 = r7[9];
            r5 = r8.textMuted;
            if (!(r11 === r5)) { block = 2396; continue; }
            r11 = r7[10];
            block = 2455; continue;
          case 2396:
            r5 = r12[36];
            r13 = r5.emptyText;
            r5 = [];
            r5[0] = r13;
            r13 = {color: null};
            r14 = r8.textMuted;
            r13.color = r14;
            r5[1] = r13;
            r8 = r8.textMuted;
            r1 = 9;
            r7[r1] = r8;
            r1 = 10;
            r7[r1] = r5;
            r11 = r5;
          case 2455:
            r5 = r7[11];
            if (!(r5 === r6)) { block = 2469; continue; }
            r8 = r7[12];
            block = 2495; continue;
          case 2469:
            r5 = "genui.diagramEmpty";
            r5 = Reflect.apply(r6, r2, [r5]);
            r1 = 11;
            r7[r1] = r6;
            r1 = 12;
            r7[r1] = r5;
            r8 = r5;
          case 2495:
            r5 = r7[13];
            if (!(r5 === r11)) { block = 2517; continue; }
            r5 = r7[14];
            if (!(r5 === r8)) { block = 2517; continue; }
            r6 = r7[15];
            block = 2579; continue;
          case 2517:
            r5 = r12[6];
            r14 = r5.jsx;
            r5 = r12[5];
            r13 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r11;
            r5.children = r8;
            r5 = Reflect.apply(r14, r2, [r13, r5]);
            r1 = 13;
            r7[r1] = r11;
            r1 = 14;
            r7[r1] = r8;
            r1 = 15;
            r7[r1] = r5;
            r6 = r5;
          case 2579:
            r5 = r7[16];
            if (!(r5 === r10)) { block = 2601; continue; }
            r5 = r7[17];
            if (!(r5 === r6)) { block = 2601; continue; }
            r8 = r7[18];
            block = 2663; continue;
          case 2601:
            r5 = r12[6];
            r13 = r5.jsx;
            r5 = r12[3];
            r11 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r10;
            r5.children = r6;
            r5 = Reflect.apply(r13, r2, [r11, r5]);
            r1 = 16;
            r7[r1] = r10;
            r1 = 17;
            r7[r1] = r6;
            r1 = 18;
            r7[r1] = r5;
            r8 = r5;
          case 2663:
            r5 = r7[19];
            if (!(r5 === r9)) { block = 2685; continue; }
            r5 = r7[20];
            if (!(r5 === r8)) { block = 2685; continue; }
            r5 = r7[21];
            block = 2769; continue;
          case 2685:
            r6 = r12[6];
            r11 = r6.jsxs;
            r6 = r12[3];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r12 = r12[36];
            r12 = r12.wrap;
            r6.style = r12;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r6.children = r12;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r1 = 19;
            r7[r1] = r9;
            r1 = 20;
            r7[r1] = r8;
            r1 = 21;
            r7[r1] = r6;
            r5 = r6;
          case 2769:
            return r5;
        }
      }
    }, env);
  }

  // F14244 · _temp
  function make14244(env) {
    return H.capture(function _temp(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F14245 · RuleDiagramView
  function make14245(env) {
    return H.capture(function RuleDiagramView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r26 = H.scope(env);
            r9 = arg1;
            r13 = r17[0];
            r6 = r17[1];
            r7 = r6[8];
            r3 = void 0;
            r7 = Reflect.apply(r13, r3, [r7]);
            r7 = r7.c;
            r0 = 19;
            r8 = Reflect.apply(r7, r3, [r0]);
            r11 = r9.data;
            r7 = r9.viewportWidth;
            r9 = r9.onLayout;
            r10 = r6[9];
            r10 = Reflect.apply(r13, r3, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r3, []);
            r12 = r10.colors;
            r26[0] = r12;
            r14 = r8[0];
            r10 = r11.edges;
            if (!(r14 === r10)) { block = 139; continue; }
            r14 = r8[1];
            r10 = r11.kind;
            if (!(r14 === r10)) { block = 139; continue; }
            r14 = r8[2];
            r10 = r11.nodes;
            if (!(r14 === r10)) { block = 139; continue; }
            r10 = r8[3];
            if (!(r10 === r7)) { block = 139; continue; }
            r10 = r8[4];
            block = 234; continue;
          case 139:
            r6 = r6[12];
            r6 = Reflect.apply(r13, r3, [r6]);
            r15 = r6.layoutRuleDiagram;
            r42 = r11.kind;
            r41 = r11.nodes;
            r40 = r11.edges;
            r43 = void 0;
            r39 = r7;
            r6 = Reflect.apply(r15, r43, [r42, r41, r40, r39]);
            r13 = r11.edges;
            r0 = 0;
            r8[r0] = r13;
            r13 = r11.kind;
            r0 = 1;
            r8[r0] = r13;
            r13 = r11.nodes;
            r0 = 2;
            r8[r0] = r13;
            r0 = 3;
            r8[r0] = r7;
            r0 = 4;
            r8[r0] = r6;
            r10 = r6;
          case 234:
            r6 = r8[5];
            if (!(r6 === r12)) { block = 321; continue; }
            r7 = r8[6];
            r6 = r11.edges;
            if (!(r7 === r6)) { block = 321; continue; }
            r7 = r8[7];
            r6 = r11.kind;
            if (!(r7 === r6)) { block = 321; continue; }
            r7 = r8[8];
            r6 = r11.nodes;
            if (!(r7 === r6)) { block = 321; continue; }
            r7 = r8[9];
            r6 = r11.title;
            if (!(r7 === r6)) { block = 321; continue; }
            r6 = r8[10];
            if (!(r6 === r10)) { block = 321; continue; }
            r6 = r8[11];
            if (!(r6 === r9)) { block = 321; continue; }
            r6 = r8[12];
            block = 1344; continue;
          case 321:
            r30 = globalThis;
            r14 = H.globalValue("Map");
            r15 = r11.nodes;
            r13 = r15.map;
            r7 = r17[32];
            r42 = Reflect.apply(r13, r15, [r7]);
            r13 = void 0;
            r43 = r13;
            r7 = Reflect.construct(r14, [r42]);
            r7 = H.isObject(r7) ? r7 : r13;
            r26[1] = r7;
            r13 = r8[13];
            r27 = null;
            r4 = r10 == r27;
            r7 = void 0;
            if (r4) { block = 389; continue; }
            r7 = r10.boxes;
          case 389:
            if (!(r13 === r7)) { block = 399; continue; }
            r7 = r8[14];
            block = 489; continue;
          case 399:
            r14 = H.globalValue("Map");
            r4 = r10 == r27;
            r16 = void 0;
            if (r4) { block = 420; continue; }
            r16 = r10.boxes;
          case 420:
            if (!(r16 == r27)) { block = 428; continue; }
            r16 = [];
          case 428:
            r15 = r16.map;
            r13 = r17[31];
            r42 = Reflect.apply(r15, r16, [r13]);
            r15 = void 0;
            r43 = r15;
            r13 = Reflect.construct(r14, [r42]);
            r4 = r10 == r27;
            r14 = void 0;
            if (r4) { block = 468; continue; }
            r14 = r10.boxes;
          case 468:
            r13 = H.isObject(r13) ? r13 : r15;
            r0 = 13;
            r8[r0] = r14;
            r0 = 14;
            r8[r0] = r13;
            r7 = r13;
          case 489:
            r26[2] = r7;
            r13 = r11.kind;
            r7 = "tree";
            r4 = r13 === r7;
            if (r4) { block = 524; continue; }
            r13 = r11.kind;
            r7 = "org-chart";
            r4 = r13 === r7;
          case 524:
            r7 = r8[15];
            if (!(r7 === r10)) { block = 538; continue; }
            r16 = r8[16];
            block = 626; continue;
          case 538:
            r13 = [];
            if (r10) { block = 550; continue; }
            r7 = r13;
            block = 609; continue;
          case 550:
            r18 = r10.boxes;
            r15 = r18.map;
            r14 = r17[30];
            r41 = Reflect.apply(r15, r18, [r14]);
            r40 = 0;
            r42 = r13;
            r40 = H.append(r42, r41, r40);
            r18 = r10.circles;
            r15 = r18.map;
            r14 = r17[29];
            r41 = Reflect.apply(r15, r18, [r14]);
            r42 = r13;
            r0 = H.append(r42, r41, r40);
            r7 = r13;
          case 609:
            r0 = 15;
            r8[r0] = r10;
            r0 = 16;
            r8[r0] = r7;
            r16 = r7;
          case 626:
            r7 = r16.length;
            r1 = 0;
            r5 = r7 > r1;
            r7 = 0;
            if (!r5) { block = 682; continue; }
            r15 = H.globalValue("Math");
            r14 = r15.min;
            r13 = [];
            r42 = r13;
            r41 = r16;
            r40 = 0;
            r0 = H.append(r42, r41, r40);
            r42 = r14;
            r41 = r13;
            r40 = r15;
            r7 = Reflect.apply(r42, r40, r41);
          case 682:
            r5 = r7 < r1;
            r0 = 0;
            if (!r5) { block = 701; continue; }
            r7 = -r7;
            r2 = 1;
            r0 = r7 + r2;
          case 701:
            r31 = 0;
            if (!r10) { block = 715; continue; }
            r7 = r10.height;
            r31 = r7 + r0;
          case 715:
            r13 = r8[17];
            r7 = r11.title;
            if (!(r13 === r7)) { block = 734; continue; }
            r19 = r8[18];
            block = 790; continue;
          case 734:
            r7 = r17[6];
            r14 = r7.jsx;
            r13 = r17[26];
            r7 = {title: null};
            r15 = r11.title;
            r7.title = r15;
            r7 = Reflect.apply(r14, r3, [r13, r7]);
            r13 = r11.title;
            r1 = 17;
            r8[r1] = r13;
            r1 = 18;
            r8[r1] = r7;
            r19 = r7;
          case 790:
            r18 = r17[6];
            r14 = r18.jsxs;
            r16 = r17[3];
            r13 = r16.View;
            r7 = {style: null, onLayout: null, children: null};
            r20 = r17[36];
            r15 = r20.wrap;
            r7.style = r15;
            r7.onLayout = r9;
            r15 = [];
            r15[0] = r19;
            if (r10 === r27) { block = 1177; continue; }
            r21 = r18.jsx;
            r19 = r16.ScrollView;
            r24 = r18.jsxs;
            r25 = r17[4];
            r23 = r25.default;
            r22 = {width: null, height: null, viewBox: null, children: null};
            r16 = r10.width;
            r22.width = r16;
            r22.height = r31;
            r40 = r10.width;
            r16 = H.globalValue("HermesInternal");
            r28 = r16.concat;
            r35 = " ";
            r43 = "0 ";
            r42 = -r0;
            r41 = r35;
            r39 = r35;
            r38 = r31;
            r16 = Reflect.apply(r28, r43, [r42, r41, r40, r39, r38]);
            r22.viewBox = r16;
            r28 = r10.axisY;
            r16 = null;
            if (r28 === r3) { block = 1057; continue; }
            r29 = r18.jsx;
            r28 = r25.Path;
            r25 = {d: null, stroke: null, strokeWidth: 1.4, fill: "none"};
            r5 = r17[9];
            r40 = r10.axisY;
            r31 = r10.width;
            r38 = r31 - r5;
            r36 = r10.axisY;
            r30 = H.globalValue("HermesInternal");
            r32 = r30.concat;
            r39 = " L ";
            r43 = "M ";
            r42 = r5;
            r41 = r35;
            r37 = r35;
            r30 = Reflect.apply(r32, r43, [r42, r41, r40, r39, r38, r37, r36]);
            r25.d = r30;
            r30 = r12.border;
            r25.stroke = r30;
            r16 = Reflect.apply(r29, r3, [r28, r25]);
          case 1057:
            r25 = [];
            r25[0] = r16;
            r27 = null;
            if (!r4) { block = 1091; continue; }
            r29 = r11.edges;
            r28 = r29.map;
            r16 = make25014(r26);
            r27 = Reflect.apply(r28, r29, [r16]);
          case 1091:
            r16 = {horizontal: true, showsHorizontalScrollIndicator: false, children: null};
            r25[1] = r27;
            r29 = r10.boxes;
            r28 = r29.map;
            r27 = make25015(r26);
            r27 = Reflect.apply(r28, r29, [r27]);
            r25[2] = r27;
            r28 = r10.circles;
            r27 = r28.map;
            r26 = make25016(r26);
            r26 = Reflect.apply(r27, r28, [r26]);
            r25[3] = r26;
            r22.children = r25;
            r22 = Reflect.apply(r24, r3, [r23, r22]);
            r16.children = r22;
            r16 = Reflect.apply(r21, r3, [r19, r16]);
            block = 1249; continue;
          case 1177:
            r19 = r18.jsx;
            r17 = r17[5];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r21 = r20.note;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r12.textMuted;
            r21.color = r22;
            r20[1] = r21;
            r17.style = r20;
            r20 = r11.kind;
            r17.children = r20;
            r16 = Reflect.apply(r19, r3, [r18, r17]);
          case 1249:
            r15[1] = r16;
            r7.children = r15;
            r7 = Reflect.apply(r14, r3, [r13, r7]);
            r0 = 5;
            r8[r0] = r12;
            r12 = r11.edges;
            r0 = 6;
            r8[r0] = r12;
            r12 = r11.kind;
            r0 = 7;
            r8[r0] = r12;
            r12 = r11.nodes;
            r0 = 8;
            r8[r0] = r12;
            r11 = r11.title;
            r0 = 9;
            r8[r0] = r11;
            r0 = 10;
            r8[r0] = r10;
            r0 = 11;
            r8[r0] = r9;
            r0 = 12;
            r8[r0] = r7;
            r6 = r7;
          case 1344:
            return r6;
        }
      }
    }, env);
  }

  // F14246 · _temp5
  function make14246(env) {
    return H.capture(function _temp5(arg1) {
      const get_cy = arg1.cy;
      const get_r = arg1.r;
      return get_cy - get_r;
    }, env);
  }

  // F14247 · _temp4
  function make14247(env) {
    return H.capture(function _temp4(arg1) {
      return arg1.y;
    }, env);
  }

  // F14248 · _temp3
  function make14248(env) {
    return H.capture(function _temp3(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F14249 · _temp2
  function make14249(env) {
    return H.capture(function _temp2(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F14250 · UnsupportedDiagram
  function make14250(env) {
    return H.capture(function UnsupportedDiagram(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r3 = H.scope(env);
            r6 = r10[0];
            r4 = r10[1];
            r5 = r4[8];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 40;
            r5 = Reflect.apply(r5, r1, [r0]);
            r7 = arg1;
            r13 = r7.data;
            r7 = r4[10];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.useT;
            r7 = Reflect.apply(r7, r1, []);
            r4 = r4[9];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r14 = r4.colors;
            r3[0] = r14;
            r6 = r5[0];
            r4 = r13.nodes;
            if (!(r6 === r4)) { block = 111; continue; }
            r12 = r5[1];
            block = 176; continue;
          case 111:
            r4 = globalThis;
            r8 = H.globalValue("Map");
            r9 = r13.nodes;
            r6 = r9.map;
            r4 = r10[34];
            r22 = Reflect.apply(r6, r9, [r4]);
            r6 = void 0;
            r23 = r6;
            r4 = Reflect.construct(r8, [r22]);
            r4 = H.isObject(r4) ? r4 : r6;
            r6 = r13.nodes;
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r4;
            r12 = r4;
          case 176:
            r3[1] = r12;
            r6 = r5[2];
            r4 = r13.title;
            if (!(r6 === r4)) { block = 199; continue; }
            r6 = r5[3];
            block = 255; continue;
          case 199:
            r4 = r10[6];
            r9 = r4.jsx;
            r8 = r10[26];
            r4 = {title: null};
            r11 = r13.title;
            r4.title = r11;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r8 = r13.title;
            r0 = 2;
            r5[r0] = r8;
            r0 = 3;
            r5[r0] = r4;
            r6 = r4;
          case 255:
            r8 = r5[4];
            r4 = r14.border;
            if (!(r8 === r4)) { block = 288; continue; }
            r8 = r5[5];
            r4 = r14.sunkenBg;
            if (!(r8 === r4)) { block = 288; continue; }
            r11 = r5[6];
            block = 370; continue;
          case 288:
            r4 = r10[36];
            r8 = r4.fallback;
            r4 = [];
            r4[0] = r8;
            r8 = {borderColor: null, backgroundColor: null};
            r9 = r14.border;
            r8.borderColor = r9;
            r9 = r14.sunkenBg;
            r8.backgroundColor = r9;
            r4[1] = r8;
            r8 = r14.border;
            r0 = 4;
            r5[r0] = r8;
            r8 = r14.sunkenBg;
            r0 = 5;
            r5[r0] = r8;
            r0 = 6;
            r5[r0] = r4;
            r11 = r4;
          case 370:
            r8 = r5[7];
            r4 = r14.textSecondary;
            if (!(r8 === r4)) { block = 389; continue; }
            r15 = r5[8];
            block = 448; continue;
          case 389:
            r4 = r10[36];
            r8 = r4.fallbackText;
            r4 = [];
            r4[0] = r8;
            r8 = {color: null};
            r9 = r14.textSecondary;
            r8.color = r9;
            r4[1] = r8;
            r8 = r14.textSecondary;
            r0 = 7;
            r5[r0] = r8;
            r0 = 8;
            r5[r0] = r4;
            r15 = r4;
          case 448:
            r9 = r13.kind;
            if (r9) { block = 460; continue; }
            r9 = "diagram";
          case 460:
            r4 = r5[9];
            if (!(r4 === r7)) { block = 482; continue; }
            r4 = r5[10];
            if (!(r4 === r9)) { block = 482; continue; }
            r8 = r5[11];
            block = 526; continue;
          case 482:
            r16 = {type: null};
            r16.type = r9;
            r4 = "genui.unsupported";
            r4 = Reflect.apply(r7, r1, [r4, r16]);
            r0 = 9;
            r5[r0] = r7;
            r0 = 10;
            r5[r0] = r9;
            r0 = 11;
            r5[r0] = r4;
            r8 = r4;
          case 526:
            r4 = r5[12];
            if (!(r4 === r15)) { block = 548; continue; }
            r4 = r5[13];
            if (!(r4 === r8)) { block = 548; continue; }
            r9 = r5[14];
            block = 610; continue;
          case 548:
            r4 = r10[6];
            r17 = r4.jsx;
            r4 = r10[5];
            r16 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r15;
            r4.children = r8;
            r4 = Reflect.apply(r17, r1, [r16, r4]);
            r0 = 12;
            r5[r0] = r15;
            r0 = 13;
            r5[r0] = r8;
            r0 = 14;
            r5[r0] = r4;
            r9 = r4;
          case 610:
            r8 = r5[15];
            r4 = r14.text;
            if (!(r8 === r4)) { block = 643; continue; }
            r8 = r5[16];
            r4 = r13.nodes;
            if (!(r8 === r4)) { block = 643; continue; }
            r8 = r5[17];
            block = 740; continue;
          case 643:
            r15 = r5[18];
            r4 = r14.text;
            if (!(r15 === r4)) { block = 662; continue; }
            r16 = r5[19];
            block = 689; continue;
          case 662:
            r4 = make25017(r3);
            r15 = r14.text;
            r0 = 18;
            r5[r0] = r15;
            r0 = 19;
            r5[r0] = r4;
            r16 = r4;
          case 689:
            r15 = r13.nodes;
            r4 = r15.map;
            r4 = Reflect.apply(r4, r15, [r16]);
            r15 = r14.text;
            r0 = 15;
            r5[r0] = r15;
            r15 = r13.nodes;
            r0 = 16;
            r5[r0] = r15;
            r0 = 17;
            r5[r0] = r4;
            r8 = r4;
          case 740:
            r15 = r5[20];
            r4 = r14.textSecondary;
            if (!(r15 === r4)) { block = 781; continue; }
            r15 = r5[21];
            r4 = r13.edges;
            if (!(r15 === r4)) { block = 781; continue; }
            r4 = r5[22];
            if (!(r4 === r12)) { block = 781; continue; }
            r4 = r5[23];
            block = 900; continue;
          case 781:
            r16 = r5[24];
            r15 = r14.textSecondary;
            if (!(r16 === r15)) { block = 808; continue; }
            r15 = r5[25];
            if (!(r15 === r12)) { block = 808; continue; }
            r16 = r5[26];
            block = 842; continue;
          case 808:
            r3 = make25018(r3);
            r15 = r14.textSecondary;
            r0 = 24;
            r5[r0] = r15;
            r0 = 25;
            r5[r0] = r12;
            r0 = 26;
            r5[r0] = r3;
            r16 = r3;
          case 842:
            r15 = r13.edges;
            r3 = r15.map;
            r3 = Reflect.apply(r3, r15, [r16]);
            r15 = r14.textSecondary;
            r0 = 20;
            r5[r0] = r15;
            r15 = r13.edges;
            r0 = 21;
            r5[r0] = r15;
            r0 = 22;
            r5[r0] = r12;
            r0 = 23;
            r5[r0] = r3;
            r4 = r3;
          case 900:
            r12 = r5[27];
            r3 = r14.textMuted;
            if (!(r12 === r3)) { block = 944; continue; }
            r12 = r5[28];
            r3 = r13.dropped;
            if (!(r12 === r3)) { block = 944; continue; }
            r3 = r5[29];
            if (!(r3 === r7)) { block = 944; continue; }
            r12 = r5[30];
            block = 1104; continue;
          case 944:
            r3 = r13.dropped;
            r0 = 0;
            r2 = r3 > r0;
            r3 = null;
            if (!r2) { block = 1062; continue; }
            r15 = r10[6];
            r17 = r15.jsx;
            r15 = r10[5];
            r16 = r15.default;
            r15 = {style: null, children: null};
            r18 = r10[36];
            r19 = r18.note;
            r18 = [];
            r18[0] = r19;
            r19 = {color: null};
            r20 = r14.textMuted;
            r19.color = r20;
            r18[1] = r19;
            r15.style = r18;
            r19 = {count: null};
            r18 = r13.dropped;
            r19.count = r18;
            r18 = "genui.dropped";
            r18 = Reflect.apply(r7, r1, [r18, r19]);
            r15.children = r18;
            r3 = Reflect.apply(r17, r1, [r16, r15]);
          case 1062:
            r14 = r14.textMuted;
            r0 = 27;
            r5[r0] = r14;
            r13 = r13.dropped;
            r0 = 28;
            r5[r0] = r13;
            r0 = 29;
            r5[r0] = r7;
            r0 = 30;
            r5[r0] = r3;
            r12 = r3;
          case 1104:
            r3 = r5[31];
            if (!(r3 === r12)) { block = 1150; continue; }
            r3 = r5[32];
            if (!(r3 === r11)) { block = 1150; continue; }
            r3 = r5[33];
            if (!(r3 === r9)) { block = 1150; continue; }
            r3 = r5[34];
            if (!(r3 === r8)) { block = 1150; continue; }
            r3 = r5[35];
            if (!(r3 === r4)) { block = 1150; continue; }
            r7 = r5[36];
            block = 1253; continue;
          case 1150:
            r3 = r10[6];
            r14 = r3.jsxs;
            r3 = r10[3];
            r13 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r11;
            r15 = [];
            r15[0] = r9;
            r15[1] = r8;
            r15[2] = r4;
            r15[3] = r12;
            r3.children = r15;
            r3 = Reflect.apply(r14, r1, [r13, r3]);
            r0 = 31;
            r5[r0] = r12;
            r0 = 32;
            r5[r0] = r11;
            r0 = 33;
            r5[r0] = r9;
            r0 = 34;
            r5[r0] = r8;
            r0 = 35;
            r5[r0] = r4;
            r0 = 36;
            r5[r0] = r3;
            r7 = r3;
          case 1253:
            r3 = r5[37];
            if (!(r3 === r7)) { block = 1275; continue; }
            r3 = r5[38];
            if (!(r3 === r6)) { block = 1275; continue; }
            r3 = r5[39];
            block = 1359; continue;
          case 1275:
            r4 = r10[6];
            r9 = r4.jsxs;
            r4 = r10[3];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r10 = r10[36];
            r10 = r10.wrap;
            r4.style = r10;
            r10 = [];
            r10[0] = r6;
            r10[1] = r7;
            r4.children = r10;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 37;
            r5[r0] = r7;
            r0 = 38;
            r5[r0] = r6;
            r0 = 39;
            r5[r0] = r4;
            r3 = r4;
          case 1359:
            return r3;
        }
      }
    }, env);
  }

  // F14251 · _temp6
  function make14251(env) {
    return H.capture(function _temp6(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F14252 · GenuiDiagram
  function make14252(env) {
    return H.capture(function GenuiDiagram(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[8];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r5 = r2.node;
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r6 = r3[6];
        r7 = r6.jsx;
        r6 = r3[35];
        r3 = {node: null};
        r3.node = r5;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F25006
  function make25006(env) {
    return H.capture(function fn25006(arg1) {
      const get_x = arg1.x;
      const get_w = arg1.w;
      return get_x + get_w;
    }, env);
  }

  // F25007
  function make25007(env) {
    return H.capture(function fn25007(arg1) {
      const get_y = arg1.y;
      const get_h = arg1.h;
      return get_y + get_h;
    }, env);
  }

  // F25008
  function make25008(env) {
    return H.capture(function fn25008(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg2;
      r0 = 0;
      r1 = r5 === r0;
      if (!(r1)) {
        r4 = env;
        r7 = arg1;
        r4 = r4[0];
        r0 = 1;
        r0 = r5 - r0;
        r4 = r4[r0];
        r5 = globalThis;
        r9 = H.globalValue("Math");
        r8 = r9.abs;
        r10 = r7.x;
        r6 = r4.x;
        r6 = r10 - r6;
        r6 = Reflect.apply(r8, r9, [r6]);
        r0 = 0.01;
        r2 = r6 < r0;
        if (r2) {
          r6 = H.globalValue("Math");
          r5 = r6.abs;
          r7 = r7.y;
          r4 = r4.y;
          r4 = r7 - r4;
          r4 = Reflect.apply(r5, r6, [r4]);
          r2 = r4 < r0;
        }
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F25009
  function make25009(env) {
    return H.capture(function fn25009(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg2;
      r0 = 0;
      r1 = r5 === r0;
      if (!(r1)) {
        r4 = env;
        r7 = arg1;
        r4 = r4[0];
        r0 = 1;
        r0 = r5 - r0;
        r4 = r4[r0];
        r5 = globalThis;
        r9 = H.globalValue("Math");
        r8 = r9.abs;
        r10 = r7.x;
        r6 = r4.x;
        r6 = r10 - r6;
        r6 = Reflect.apply(r8, r9, [r6]);
        r0 = 0.01;
        r2 = r6 < r0;
        if (r2) {
          r6 = H.globalValue("Math");
          r5 = r6.abs;
          r7 = r7.y;
          r4 = r4.y;
          r4 = r7 - r4;
          r4 = Reflect.apply(r5, r6, [r4]);
          r2 = r4 < r0;
        }
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F25010 · t2
  function make25010(env) {
    return H.capture(function t2(arg1) {
      const value = env[1];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      Reflect.apply(get_report, value, [get_width]);
      return void 0;
    }, env);
  }

  // F25011
  function make25011(env) {
    return H.capture(function fn25011(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r9 = r4[2];
            r7 = r9.get;
            r6 = r5.from;
            r7 = Reflect.apply(r7, r9, [r6]);
            r8 = r9.get;
            r6 = r5.to;
            r6 = Reflect.apply(r8, r9, [r6]);
            if (!r7) { block = 47; continue; }
            if (r6) { block = 51; continue; }
          case 47:
            r2 = null;
            return r2;
          case 51:
            r8 = {x: null, y: null, w: null, h: null};
            r9 = r7.x;
            r13 = env.p;
            r2 = r13[9];
            r9 = r9 + r2;
            r8.x = r9;
            r9 = r7.y;
            r9 = r9 + r2;
            r8.y = r9;
            r9 = r7.w;
            r8.w = r9;
            r7 = r7.h;
            r8.h = r7;
            r7 = {x: null, y: null, w: null, h: null};
            r9 = r6.x;
            r9 = r9 + r2;
            r7.x = r9;
            r9 = r6.y;
            r9 = r9 + r2;
            r7.y = r9;
            r9 = r6.w;
            r7.w = r9;
            r6 = r6.h;
            r7.h = r6;
            r6 = r13[23];
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, [r8, r7]);
            r7 = r13[24];
            r17 = Reflect.apply(r7, r2, [r6]);
            r7 = r6.length;
            r0 = 1;
            r1 = r7 - r0;
            r15 = r6[r1];
            r7 = r6.length;
            r14 = r15;
            if (!(r7 > r0)) { block = 235; continue; }
            r7 = r6.length;
            r0 = 2;
            r0 = r7 - r0;
            r14 = r6[r0];
          case 235:
            r7 = r5.kind;
            r3 = null;
            if (!(r7 == r3)) { block = 250; continue; }
            r7 = "";
          case 250:
            r6 = r7.split;
            r5 = new RegExp("[\\s,]+", "");
            r8 = Reflect.apply(r6, r7, [r5]);
            r6 = r8.includes;
            r5 = "dashed";
            r5 = Reflect.apply(r6, r8, [r5]);
            r7 = r8.includes;
            r6 = "accent";
            r9 = Reflect.apply(r7, r8, [r6]);
            r4 = r4[0];
            if (r9) { block = 316; continue; }
            r12 = r4.textMuted;
            block = 321; continue;
          case 316:
            r12 = r4.accent;
          case 321:
            r10 = r13[6];
            r7 = r10.jsxs;
            r4 = r13[2];
            r4 = r4.default;
            r6 = r4.Fragment;
            r16 = r10.jsx;
            r8 = r13[4];
            r11 = r8.Path;
            r4 = {d: null, stroke: null, strokeWidth: null, strokeDasharray: null, fill: "none"};
            r4.d = r17;
            r4.stroke = r12;
            r0 = 1.4;
            if (!r9) { block = 399; continue; }
            r0 = 1.8;
          case 399:
            r4.strokeWidth = r0;
            r17 = void 0;
            if (!r5) { block = 414; continue; }
            r17 = "6 4";
          case 414:
            r9 = arg2;
            r5 = {children: null};
            r4.strokeDasharray = r17;
            r11 = Reflect.apply(r16, r2, [r11, r4]);
            r4 = [];
            r4[0] = r11;
            r11 = r10.jsx;
            r10 = r8.Polygon;
            r8 = {points: null, fill: null};
            r16 = r13[0];
            r13 = r13[1];
            r13 = r13[13];
            r13 = Reflect.apply(r16, r2, [r13]);
            r13 = r13.arrowPoints;
            r13 = Reflect.apply(r13, r2, [r14, r15]);
            r8.points = r13;
            r8.fill = r12;
            r8 = Reflect.apply(r11, r2, [r10, r8]);
            r4[1] = r8;
            r5.children = r4;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r4 = "edge-";
            r4 = Reflect.apply(r8, r4, [r9]);
            r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F25012 · _t0
  function make25012(env) {
    return H.capture(function _t0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      r8 = arg1;
      r19 = env.p;
      r11 = r19[25];
      r9 = env;
      r10 = r9[0];
      r9 = r8.type;
      r5 = void 0;
      r17 = Reflect.apply(r11, r5, [r10, r9]);
      r9 = r8.x;
      r6 = r19[9];
      r21 = r9 + r6;
      r9 = r8.y;
      r18 = r9 + r6;
      r9 = r8.h;
      r1 = 2;
      r3 = r9 / r1;
      r9 = r8.sub;
      r6 = !r9;
      r10 = r19[0];
      r9 = r19[1];
      r11 = r9[13];
      r11 = Reflect.apply(r10, r5, [r11]);
      r12 = r11.fitLabel;
      r11 = r8.label;
      r13 = r8.w;
      r0 = 14;
      r2 = r13 - r0;
      r22 = Reflect.apply(r12, r5, [r11, r2]);
      r11 = r8.sub;
      r16 = "";
      r24 = r16;
      if (r11) {
        r11 = r9[13];
        r11 = Reflect.apply(r10, r5, [r11]);
        r12 = r11.fitLabel;
        r11 = r8.sub;
        r13 = r8.w;
        r0 = r13 - r0;
        r7 = r19[12];
        r24 = Reflect.apply(r12, r5, [r11, r0, r7]);
      }
      r11 = r8.tag;
      if (r11) {
        r9 = r9[13];
        r9 = Reflect.apply(r10, r5, [r9]);
        r11 = r9.fitLabel;
        r10 = r8.tag;
        r9 = globalThis;
        r12 = H.globalValue("Math");
        r9 = r12.max;
        r13 = r8.w;
        r2 = r13 / r1;
        r0 = 24;
        r9 = Reflect.apply(r9, r12, [r0, r2]);
        r7 = r19[13];
        r16 = Reflect.apply(r11, r5, [r10, r9, r7]);
      }
      r14 = r19[6];
      r11 = r14.jsxs;
      r9 = r19[2];
      r9 = r9.default;
      r10 = r9.Fragment;
      r15 = r14.jsx;
      r9 = r19[4];
      r13 = r9.Rect;
      r12 = {x: null, y: null, width: null, height: null, rx: null, fill: null, stroke: null, strokeWidth: null};
      r12.x = r21;
      r12.y = r18;
      r20 = r8.w;
      r12.width = r20;
      r20 = r8.h;
      r12.height = r20;
      r7 = r19[10];
      r12.rx = r7;
      r20 = r17.fill;
      r12.fill = r20;
      r20 = r17.stroke;
      r12.stroke = r20;
      r23 = r8.type;
      r0 = 1.2;
      r20 = "focal";
      if (!(!(r23 === r20))) {
        r0 = r1;
      }
      r6 = !r6;
      r12.strokeWidth = r0;
      r13 = Reflect.apply(r15, r5, [r13, r12]);
      r12 = [];
      r12[0] = r13;
      r20 = r14.jsx;
      r15 = r9.Text;
      r13 = {x: null, y: null, fill: null, fontSize: null, fontWeight: "600", textAnchor: "middle", children: null};
      r23 = r8.w;
      r0 = r23 / r1;
      r23 = r21 + r0;
      r13.x = r23;
      r0 = 4;
      r2 = r0;
      if (r6) {
        r2 = -3;
      }
      r25 = r18 + r3;
      r23 = r25 + r2;
      r13.y = r23;
      r23 = r17.text;
      r13.fill = r23;
      r7 = r19[11];
      r13.fontSize = r7;
      r13.children = r22;
      r13 = Reflect.apply(r20, r5, [r15, r13]);
      r12[1] = r13;
      r15 = null;
      if (r6) {
        r23 = r14.jsx;
        r22 = r9.Text;
        r20 = {x: null, y: null, fill: null, fontSize: null, textAnchor: "middle", children: null};
        r26 = r8.w;
        r1 = r26 / r1;
        r26 = r21 + r1;
        r20.x = r26;
        r1 = 12;
        r25 = r25 + r1;
        r20.y = r25;
        r25 = r17.sub;
        r20.fill = r25;
        r6 = r19[12];
        r20.fontSize = r6;
        r20.children = r24;
        r15 = Reflect.apply(r23, r5, [r22, r20]);
      }
      r12[2] = r15;
      r13 = null;
      if (r16) {
        r15 = r14.jsx;
        r14 = r9.Text;
        r9 = {x: null, y: null, fill: null, fontSize: null, textAnchor: "end", children: null};
        r20 = r8.w;
        r20 = r21 + r20;
        r1 = 6;
        r1 = r20 - r1;
        r9.x = r1;
        r6 = r19[13];
        r18 = r18 + r6;
        r18 = r18 + r0;
        r9.y = r18;
        r17 = r17.tag;
        r9.fill = r17;
        r9.fontSize = r6;
        r9.children = r16;
        r13 = Reflect.apply(r15, r5, [r14, r9]);
      }
      r9 = {children: null};
      r12[3] = r13;
      r9.children = r12;
      r8 = r8.id;
      r8 = Reflect.apply(r11, r5, [r10, r9, r8]);
      return r8;
    }, env);
  }

  // F25013
  function make25013(env) {
    return H.capture(function fn25013(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = r3.label;
            if (r4) { block = 15; continue; }
            r1 = null;
            return r1;
          case 15:
            r11 = env;
            r7 = r11[2];
            r5 = r7.get;
            r4 = r3.from;
            r5 = Reflect.apply(r5, r7, [r4]);
            r6 = r7.get;
            r4 = r3.to;
            r4 = Reflect.apply(r6, r7, [r4]);
            if (!r5) { block = 59; continue; }
            if (r4) { block = 63; continue; }
          case 59:
            r1 = null;
            return r1;
          case 63:
            r8 = {x: null, y: null, w: null, h: null};
            r6 = r5.x;
            r10 = env.p;
            r1 = r10[9];
            r6 = r6 + r1;
            r8.x = r6;
            r6 = r5.y;
            r6 = r6 + r1;
            r8.y = r6;
            r6 = r5.w;
            r8.w = r6;
            r5 = r5.h;
            r8.h = r5;
            r6 = {x: null, y: null, w: null, h: null};
            r5 = r4.x;
            r5 = r5 + r1;
            r6.x = r5;
            r5 = r4.y;
            r5 = r5 + r1;
            r6.y = r5;
            r5 = r4.w;
            r6.w = r5;
            r4 = r4.h;
            r6.h = r4;
            r9 = r10[0];
            r7 = r10[1];
            r4 = r7[13];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r5 = r4.polylineMidpoint;
            r4 = r10[23];
            r4 = Reflect.apply(r4, r1, [r8, r6]);
            r12 = Reflect.apply(r5, r1, [r4]);
            if (r12) { block = 229; continue; }
            r2 = null;
            return r2;
          case 229:
            r8 = arg2;
            r4 = r10[6];
            r6 = r4.jsx;
            r4 = r10[4];
            r5 = r4.Text;
            r4 = {x: null, y: null, fill: null, fontSize: null, textAnchor: "middle", children: null};
            r13 = r12.x;
            r4.x = r13;
            r12 = r12.y;
            r0 = 5;
            r0 = r12 - r0;
            r4.y = r0;
            r11 = r11[0];
            r11 = r11.textSecondary;
            r4.fill = r11;
            r2 = r10[14];
            r4.fontSize = r2;
            r7 = r7[13];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.fitLabel;
            r3 = r3.label;
            r0 = 160;
            r3 = Reflect.apply(r7, r1, [r3, r0, r2]);
            r4.children = r3;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r7 = r3.concat;
            r3 = "edge-label-";
            r3 = Reflect.apply(r7, r3, [r8]);
            r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F25014
  function make25014(env) {
    return H.capture(function fn25014(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r3 = arg1;
            r6 = r7[2];
            r5 = r6.get;
            r4 = r3.from;
            r4 = Reflect.apply(r5, r6, [r4]);
            r5 = r6.get;
            r3 = r3.to;
            r3 = Reflect.apply(r5, r6, [r3]);
            if (!r4) { block = 47; continue; }
            if (r3) { block = 51; continue; }
          case 47:
            r2 = null;
            return r2;
          case 51:
            r8 = arg2;
            r5 = r4.x;
            r6 = r4.w;
            r0 = 2;
            r1 = r6 / r0;
            r17 = r5 + r1;
            r5 = r4.y;
            r4 = r4.h;
            r16 = r5 + r4;
            r4 = r3.x;
            r5 = r3.w;
            r1 = r5 / r0;
            r15 = r4 + r1;
            r14 = r3.y;
            r3 = r16 + r14;
            r0 = r3 / r0;
            r3 = env.p;
            r4 = r3[6];
            r6 = r4.jsx;
            r3 = r3[4];
            r5 = r3.Path;
            r4 = {d: null, stroke: null, strokeWidth: 1.3, fill: "none"};
            r3 = globalThis;
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = " ";
            r11 = ", ";
            r29 = " C ";
            r33 = "M ";
            r32 = r17;
            r31 = r12;
            r30 = r16;
            r28 = r17;
            r27 = r12;
            r26 = r0;
            r25 = r11;
            r24 = r15;
            r23 = r12;
            r22 = r0;
            r21 = r11;
            r20 = r15;
            r19 = r12;
            r18 = r14;
            r9 = Reflect.apply(r13, r33, [r32, r31, r30, r29, r28, r27, r26, r25, r24, r23, r22, r21, r20, r19, r18]);
            r4.d = r9;
            r7 = r7[0];
            r7 = r7.textMuted;
            r4.stroke = r7;
            r3 = H.globalValue("HermesInternal");
            r7 = r3.concat;
            r3 = "rule-edge-";
            r3 = Reflect.apply(r7, r3, [r8]);
            r2 = void 0;
            r3 = Reflect.apply(r6, r2, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F25015
  function make25015(env) {
    return H.capture(function fn25015(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r7 = env;
      r5 = arg1;
      r9 = r7[1];
      r8 = r9.get;
      r6 = r5.id;
      r6 = Reflect.apply(r8, r9, [r6]);
      r13 = env.p;
      r9 = r13[25];
      r8 = r7[0];
      r3 = null;
      r4 = r6 == r3;
      r2 = void 0;
      r7 = void 0;
      if (!(r4)) {
        r7 = r6.type;
      }
      if (!(!(r7 == r3))) {
        r7 = "backend";
      }
      r14 = Reflect.apply(r9, r2, [r8, r7]);
      r11 = r13[6];
      r8 = r11.jsxs;
      r7 = r13[2];
      r7 = r7.default;
      r7 = r7.Fragment;
      r15 = r11.jsx;
      r10 = r13[4];
      r12 = r10.Rect;
      r9 = {x: null, y: null, width: null, height: null, rx: 8, fill: null, stroke: null};
      r16 = r5.x;
      r9.x = r16;
      r16 = r5.y;
      r9.y = r16;
      r16 = r5.w;
      r9.width = r16;
      r16 = r5.h;
      r9.height = r16;
      r16 = r14.fill;
      r9.fill = r16;
      r16 = r14.stroke;
      r9.stroke = r16;
      r12 = Reflect.apply(r15, r2, [r12, r9]);
      r9 = [];
      r9[0] = r12;
      r12 = r11.jsx;
      r11 = r10.Text;
      r10 = {x: null, y: null, fill: null, fontSize: 12, textAnchor: "middle", children: null};
      r15 = r5.x;
      r16 = r5.w;
      r0 = 2;
      r1 = r16 / r0;
      r15 = r15 + r1;
      r10.x = r15;
      r15 = r5.y;
      r16 = r5.h;
      r0 = r16 / r0;
      r15 = r15 + r0;
      r0 = 4;
      r15 = r15 + r0;
      r10.y = r15;
      r14 = r14.text;
      r10.fill = r14;
      r14 = r13[0];
      r13 = r13[1];
      r13 = r13[13];
      r13 = Reflect.apply(r14, r2, [r13]);
      r14 = r13.fitLabel;
      r4 = r6 == r3;
      r13 = void 0;
      if (!(r4)) {
        r13 = r6.label;
      }
      if (!(!(r13 == r3))) {
        r13 = r5.id;
      }
      r6 = {children: null};
      r15 = r5.w;
      r0 = 14;
      r0 = r15 - r0;
      r13 = Reflect.apply(r14, r2, [r13, r0]);
      r10.children = r13;
      r10 = Reflect.apply(r12, r2, [r11, r10]);
      r9[1] = r10;
      r6.children = r9;
      r10 = r5.id;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r5 = "rule-box-";
      r5 = Reflect.apply(r9, r5, [r10]);
      r5 = Reflect.apply(r8, r2, [r7, r6, r5]);
      return r5;
    }, env);
  }

  // F25016
  function make25016(env) {
    return H.capture(function fn25016(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r4 = arg1;
      r8 = r6[1];
      r7 = r8.get;
      r5 = r4.id;
      r5 = Reflect.apply(r7, r8, [r5]);
      r12 = env.p;
      r8 = r12[25];
      r7 = r6[0];
      r2 = null;
      r3 = r5 == r2;
      r1 = void 0;
      r6 = void 0;
      if (!(r3)) {
        r6 = r5.type;
      }
      if (!(!(r6 == r2))) {
        r6 = "backend";
      }
      r13 = Reflect.apply(r8, r1, [r7, r6]);
      r10 = r12[6];
      r7 = r10.jsxs;
      r6 = r12[2];
      r6 = r6.default;
      r6 = r6.Fragment;
      r14 = r10.jsx;
      r9 = r12[4];
      r11 = r9.Circle;
      r8 = {cx: null, cy: null, r: null, fill: null, stroke: null, opacity: 0.72};
      r15 = r4.cx;
      r8.cx = r15;
      r15 = r4.cy;
      r8.cy = r15;
      r15 = r4.r;
      r8.r = r15;
      r15 = r13.fill;
      r8.fill = r15;
      r15 = r13.stroke;
      r8.stroke = r15;
      r11 = Reflect.apply(r14, r1, [r11, r8]);
      r8 = [];
      r8[0] = r11;
      r11 = r10.jsx;
      r10 = r9.Text;
      r9 = {x: null, y: null, fill: null, fontSize: 12, textAnchor: "middle", children: null};
      r14 = r4.cx;
      r9.x = r14;
      r14 = r4.cy;
      r0 = 4;
      r14 = r14 + r0;
      r9.y = r14;
      r13 = r13.text;
      r9.fill = r13;
      r13 = r12[0];
      r12 = r12[1];
      r12 = r12[13];
      r12 = Reflect.apply(r13, r1, [r12]);
      r13 = r12.fitLabel;
      r3 = r5 == r2;
      r12 = void 0;
      if (!(r3)) {
        r12 = r5.label;
      }
      if (!(!(r12 == r2))) {
        r12 = r4.id;
      }
      r5 = {children: null};
      r14 = r4.r;
      r0 = 1.6;
      r0 = r14 * r0;
      r12 = Reflect.apply(r13, r1, [r12, r0]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r8[1] = r9;
      r5.children = r8;
      r9 = r4.id;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r4 = "rule-circle-";
      r4 = Reflect.apply(r8, r4, [r9]);
      r4 = Reflect.apply(r7, r1, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F25017 · _t1
  function make25017(env) {
    return H.capture(function _t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = arg1;
      r5 = env.p;
      r2 = r5[6];
      r4 = r2.jsxs;
      r2 = r5[5];
      r3 = r2.default;
      r2 = {style: null, children: null};
      r5 = r5[36];
      r6 = r5.listLine;
      r5 = [];
      r5[0] = r6;
      r6 = {color: null};
      r7 = env;
      r7 = r7[0];
      r7 = r7.text;
      r6.color = r7;
      r5[1] = r6;
      r2.style = r5;
      r5 = r1.tag;
      r6 = "";
      r7 = r6;
      if (r5) {
        r9 = r1.tag;
        r5 = globalThis;
        r5 = H.globalValue("HermesInternal");
        r8 = r5.concat;
        r5 = " · ";
        r7 = Reflect.apply(r8, r6, [r9, r5]);
      }
      r5 = [];
      r5[0] = r7;
      r7 = r1.label;
      r5[1] = r7;
      r7 = r1.sub;
      if (r7) {
        r9 = r1.sub;
        r7 = globalThis;
        r7 = H.globalValue("HermesInternal");
        r8 = r7.concat;
        r7 = " · ";
        r6 = Reflect.apply(r8, r7, [r9]);
      }
      r5[2] = r6;
      r2.children = r5;
      r6 = r1.id;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "node-";
      r1 = Reflect.apply(r5, r1, [r6]);
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F25018 · _t10
  function make25018(env) {
    return H.capture(function _t10(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r1 = arg1;
            r4 = r9[1];
            r3 = r4.get;
            r2 = r1.from;
            r6 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.get;
            r2 = r1.to;
            r5 = Reflect.apply(r3, r4, [r2]);
            if (!r6) { block = 47; continue; }
            if (r5) { block = 51; continue; }
          case 47:
            r0 = null;
            return r0;
          case 51:
            r7 = env.p;
            r2 = r7[6];
            r4 = r2.jsx;
            r2 = r7[5];
            r3 = r2.default;
            r2 = {style: null, children: null};
            r7 = r7[36];
            r8 = r7.relationLine;
            r7 = [];
            r7[0] = r8;
            r8 = {color: null};
            r9 = r9[0];
            r9 = r9.textSecondary;
            r8.color = r9;
            r7[1] = r8;
            r2.style = r7;
            r11 = r6.label;
            r10 = r5.label;
            r5 = r1.label;
            r9 = "";
            r8 = r9;
            if (!r5) { block = 175; continue; }
            r6 = r1.label;
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r1 = " · ";
            r8 = Reflect.apply(r5, r1, [r6]);
          case 175:
            r6 = arg2;
            r1 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r14 = " → ";
            r16 = r9;
            r15 = r11;
            r13 = r10;
            r12 = r8;
            r5 = Reflect.apply(r7, r16, [r15, r14, r13, r12]);
            r2.children = r5;
            r1 = H.globalValue("HermesInternal");
            r5 = r1.concat;
            r1 = "edge-";
            r1 = Reflect.apply(r5, r1, [r6]);
            r0 = void 0;
            r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  return make2015(void 0);
};

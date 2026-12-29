// Metro 2183 · clampOffsetRatio
module.exports = function(H) {
  // F2184
  function make2184(env) {
    return H.capture(function module2183(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_clampOffsetRatio = make15374(scope);
      scope[3] = fn_clampOffsetRatio;
      scope[5] = make15375(scope);
      scope[6] = make15377(scope);
      scope[7] = make15379(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_OFFSET_RATIO = void 0;
      exports.EDGE_RAIL_PREFS_KEY = void 0;
      exports.clampOffsetRatio = fn_clampOffsetRatio;
      exports.loadEdgeRailPrefs = make15376(scope);
      exports.saveEdgeRailPrefs = make15378(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const get_5 = 0.5;
      exports.DEFAULT_OFFSET_RATIO = get_5;
      scope[2] = get_5;
      exports.EDGE_RAIL_PREFS_KEY = "dsh.edgeRail.prefs.v1";
      scope[4] = "dsh.edgeRail.prefs.v1";
      return void 0;
    }, env);
  }

  // F15374 · clampOffsetRatio
  function make15374(env) {
    return H.capture(function clampOffsetRatio(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      if (!(!(typeof r6 === "number"))) {
        r2 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isFinite;
        r3 = Reflect.apply(r3, r4, [r6]);
        if (r3) {
          r4 = H.globalValue("Math");
          r3 = r4.min;
          r5 = H.globalValue("Math");
          r2 = r5.max;
          r0 = 0;
          r2 = Reflect.apply(r2, r5, [r0, r6]);
          r0 = 1;
          r2 = Reflect.apply(r3, r4, [r0, r2]);
          return r2;
        }
      }
      r2 = env;
      r1 = r2[2];
      return r1;
    }, env);
  }

  // F15375 · parsePrefs
  function make15375(env) {
    return H.capture(function parsePrefs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r9 = void 0;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = void 0;
              r1 = void 0;
              r3 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              handler = 922;
              r12 = arg1;
              r4 = globalThis;
              r11 = H.globalValue("JSON");
              r10 = r11.parse;
              r10 = Reflect.apply(r10, r11, [r12]);
              r9 = r10;
              if (!r10) { block = 918; continue; }
              r10 = r9;
              if (!(typeof r10 === "object")) { block = 918; continue; }
              r12 = H.globalValue("Array");
              r11 = r12.isArray;
              r10 = r9;
              r10 = Reflect.apply(r11, r12, [r10]);
              if (r10) { block = 918; continue; }
              r10 = r9;
              r0 = r10;
              r9 = r10.visible;
              r8 = r9;
              r7 = r10.expanded;
              r6 = r10.edge;
              r2 = r10.offsetRatio;
              r1 = r10.itemIds;
              if (!(typeof r9 === "boolean")) { block = 914; continue; }
              r9 = r7;
              if (!(typeof r9 === "boolean")) { block = 914; continue; }
              r10 = r6;
              r9 = "right";
              if (r10 === r9) { block = 172; continue; }
              r10 = r6;
              r9 = "left";
              if (!(r10 === r9)) { block = 910; continue; }
            case 172:
              handler = 922;
              r11 = H.globalValue("Array");
              r10 = r11.isArray;
              r9 = r1;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (!r9) { block = 216; continue; }
              r11 = r1;
              r10 = r11.every;
              r9 = make25950(r5);
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 220; continue; }
            case 216:
              handler = -1;
              r9 = null;
              return r9;
            case 220:
              handler = 922;
              r9 = r0;
              r9 = r9.pinnedItems;
              if (!r9) { block = 833; continue; }
              r9 = r0;
              r9 = r9.pinnedItems;
              if (!(typeof r9 === "object")) { block = 833; continue; }
              r11 = H.globalValue("Array");
              r10 = r11.isArray;
              r9 = r0;
              r9 = r9.pinnedItems;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 833; continue; }
              r3 = {};
              r9 = H.globalValue("Object");
              r4 = r9.entries;
              r0 = r0.pinnedItems;
              r0 = Reflect.apply(r4, r9, [r0]);
              r16 = r0;
              r4 = H.begin(r16);
              r15 = "entry";
              r14 = "progress";
              r13 = "token";
              r12 = "quick";
              r11 = "settings";
              r10 = "pages";
              r9 = "extension";
              r0 = null;
            case 345:
              handler = 922;
              r20 = r16;
              step = H.next(r4); if (step) { r21 = step.value; } else { r4 = r21 = void 0; };
              r20 = r4;
              if (r20 === r5) { block = 833; continue; }
              handler = 826;
              r23 = r21;
              r20 = H.begin(r23);
              r21 = r23;
              step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
              r21 = r20;
              r21 = r21 === r5;
              r22 = void 0;
              if (r21) { block = 390; continue; }
              r22 = r24;
            case 390:
              handler = 826;
              r19 = r22;
              r22 = void 0;
              if (r21) { block = 423; continue; }
              step = H.next(r20); if (step) { r24 = step.value; } else { r20 = r24 = void 0; };
              r23 = r20;
              r23 = r23 === r5;
              r22 = void 0;
              r21 = r23;
              if (r23) { block = 423; continue; }
              r22 = r24;
              r21 = r23;
            case 423:
              handler = 826;
              r18 = r22;
              if (r21) { block = 432; continue; }
              H.close(r20, false);
            case 432:
              handler = 826;
              r20 = r18;
              if (!r20) { block = 821; continue; }
              r20 = r18;
              if (!(typeof r20 === "object")) { block = 821; continue; }
              r20 = r18;
              r17 = r20;
              r20 = r20.id;
              if (!(typeof r20 === "string")) { block = 816; continue; }
              r20 = r17;
              r21 = r20.id;
              r20 = r19;
              if (!(r21 === r20)) { block = 816; continue; }
              r20 = r17;
              r20 = r20.labelKey;
              if (!(typeof r20 === "string")) { block = 816; continue; }
              r20 = r17;
              r20 = r20.kind;
              if (!(r20 === r15)) { block = 811; continue; }
              r22 = r3;
              r21 = r19;
              r20 = {id: null, labelKey: null};
              r20.id = r21;
              r23 = r17;
              r24 = r23.labelKey;
              r20.labelKey = r24;
              r23 = r23.label;
              if (typeof r23 === "string") { block = 567; continue; }
              r23 = {};
              block = 588; continue;
            case 567:
              handler = 826;
              r24 = {label: null};
              r25 = r17;
              r25 = r25.label;
              r24.label = r25;
              r23 = r24;
            case 588:
              handler = 826;
              r27 = r20;
              r26 = r23;
              r23 = H.spread(r27, r26);
              r23 = r17;
              r23 = r23.iconUri;
              if (typeof r23 === "string") { block = 632; continue; }
              r23 = r17;
              r23 = r23.iconUri;
              if (r23 === r0) { block = 632; continue; }
              r23 = {};
              block = 654; continue;
            case 632:
              handler = 826;
              r24 = {iconUri: null};
              r25 = r17;
              r25 = r25.iconUri;
              r24.iconUri = r25;
              r23 = r24;
            case 654:
              handler = 826;
              r27 = r20;
              r26 = r23;
              r23 = H.spread(r27, r26);
              r23 = r17;
              r24 = r23.icon;
              r23 = r9;
              if (!(typeof r24 === "string")) { block = 691; continue; }
              r24 = r17;
              r23 = r24.icon;
            case 691:
              handler = 826;
              H.own(r20, "icon", r23);
              r23 = r17;
              r23 = r23.group;
              if (r23 === r10) { block = 740; continue; }
              r23 = r17;
              r23 = r23.group;
              if (r23 === r11) { block = 740; continue; }
              r23 = r17;
              r23 = r23.group;
              if (r23 === r12) { block = 740; continue; }
              r23 = {};
              block = 762; continue;
            case 740:
              handler = 826;
              r24 = {group: null};
              r25 = r17;
              r25 = r25.group;
              r24.group = r25;
              r23 = r24;
            case 762:
              handler = 826;
              r27 = r20;
              r26 = r23;
              r23 = H.spread(r27, r26);
              r23 = r17;
              r24 = r23.tone;
              r23 = r13;
              if (!(r24 === r14)) { block = 790; continue; }
              r23 = r14;
            case 790:
              handler = 826;
              H.own(r20, "tone", r23);
              H.own(r20, "kind", r15);
              r22[r21] = r20;
              block = 345; continue;
            case 811:
              handler = 826;
              block = 345; continue;
            case 816:
              handler = 826;
              block = 345; continue;
            case 821:
              handler = 826;
              block = 345; continue;
            case 826:
              handler = 922;
              r0 = caught;
              H.close(r4, true);
              throw r0;
            case 833:
              handler = 922;
              r4 = env;
              r0 = {visible: null, expanded: null, edge: null, offsetRatio: null, itemIds: null};
              r0.visible = r8;
              r0.expanded = r7;
              r0.edge = r6;
              r4 = r4[3];
              r2 = Reflect.apply(r4, r5, [r2]);
              r0.offsetRatio = r2;
              r0.itemIds = r1;
              r1 = r3;
              if (r1) { block = 885; continue; }
              r1 = {};
              block = 898; continue;
            case 885:
              handler = 922;
              r2 = {pinnedItems: null};
              r2.pinnedItems = r3;
              r1 = r2;
            case 898:
              handler = 922;
              r27 = r0;
              r26 = r1;
              r1 = H.spread(r27, r26);
              handler = -1;
              return r0;
            case 910:
              handler = -1;
              r0 = null;
              return r0;
            case 914:
              handler = -1;
              r0 = null;
              return r0;
            case 918:
              handler = -1;
              r0 = null;
              return r0;
            case 922:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F15376 · loadEdgeRailPrefs
  function make15376(env) {
    return H.capture(function loadEdgeRailPrefs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F15377 · _loadEdgeRailPrefs
  function make15377(env) {
    return H.capture(function _loadEdgeRailPrefs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make25951(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F15378 · saveEdgeRailPrefs
  function make15378(env) {
    return H.capture(function saveEdgeRailPrefs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F15379 · _saveEdgeRailPrefs
  function make15379(env) {
    return H.capture(function _saveEdgeRailPrefs() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make25952(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F25950
  function make25950(env) {
    return H.capture(function fn25950(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F25951
  function make25951(env) {
    return H.capture(function fn25951() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make33466(scope));
    }, env);
  }

  // F25952
  function make25952(env) {
    return H.capture(function fn25952(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33467(scope));
    }, env);
  }

  // F33466 · ?anon_0_
  function make33466(env) {
    return H.capture(function fn33466() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 355; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              if (r6 === r7) { block = 321; continue; }
            case 49:
              handler = 293;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 184; continue; }
              if (r5 === r6) { block = 165; continue; }
              if (r3 === r5) { block = 156; continue; }
              if (r3 === r4) { block = 133; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = r6[0];
              r12 = null;
              if (!r13) { block = 110; continue; }
              r13 = r1[1];
              r13 = r13[5];
              r6 = r6[0];
              r12 = Reflect.apply(r13, r9, [r6]);
            case 110:
              handler = 293;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 133:
              handler = 293;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 156:
              handler = 293;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 165:
              handler = 293;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 184:
              handler = 293;
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 265; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r1[2] = r5;
              r6 = r10[1];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[4];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 265:
              handler = 293;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 284:
              handler = 293;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 293:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 312; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 312:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 321:
              handler = -1;
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 341; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 341:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 353:
              handler = -1;
              throw r0;
            case 355:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33467 · ?anon_0_
  function make33467(env) {
    return H.capture(function fn33467(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 311; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 277; continue; }
            case 49:
              handler = 249;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[3] = r10;
              block = 118; continue;
            case 82:
              handler = 249;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 114:
              handler = 249;
              r1[3] = r10;
            case 118:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 249;
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 221; continue; }
              r15 = r1[0];
              r1[3] = r5;
              r6 = r9[1];
              r13 = r6.default;
              r12 = r13.setItem;
              r11 = r9[4];
              r14 = H.globalValue("JSON");
              r6 = r14.stringify;
              r6 = Reflect.apply(r6, r14, [r15]);
              r11 = Reflect.apply(r12, r13, [r11, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 221:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 240:
              handler = 249;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 249:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 268; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 268:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 277:
              handler = -1;
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 297; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 297:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 309:
              handler = -1;
              throw r0;
            case 311:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2184(void 0);
};

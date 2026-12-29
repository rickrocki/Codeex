// Metro 2755 · useDrawerChrome
module.exports = function(H) {
  // F2756
  function make2756(env) {
    return H.capture(function module2755(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make18203(scope);
      scope[9] = make18204(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DRAWER_BODY_SEARCH_DELAY_MS = void 0;
      exports.DRAWER_SEARCH_CLOSE_MS = void 0;
      exports.DRAWER_SEARCH_EXPAND_MS = void 0;
      exports.DRAWER_SEARCH_FADE_MS = void 0;
      exports.DRAWER_SEARCH_FOCUS_DELAY_MS = void 0;
      exports.DRAWER_TITLE_SEARCH_DELAY_MS = void 0;
      exports.useDrawerChrome = make18205(scope);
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
      scope[4] = imported4;
      scope[5] = "dsh.mobile.workspace.view.v1";
      scope[6] = "{{SECRET_k7px3qbn}}";
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[7] = value8;
      exports.DRAWER_SEARCH_FADE_MS = 130;
      scope[10] = 130;
      exports.DRAWER_SEARCH_EXPAND_MS = 220;
      scope[11] = 220;
      exports.DRAWER_SEARCH_FOCUS_DELAY_MS = 100;
      exports.DRAWER_SEARCH_CLOSE_MS = 190;
      scope[12] = 190;
      exports.DRAWER_BODY_SEARCH_DELAY_MS = 220;
      scope[13] = 220;
      exports.DRAWER_TITLE_SEARCH_DELAY_MS = 130;
      scope[14] = 130;
      const value9 = {kind: "all"};
      scope[15] = value9;
      return void 0;
    }, env);
  }

  // F18203 · arrangeByGroupMode
  function make18203(env) {
    return H.capture(function arrangeByGroupMode(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r4 = "workspace-tree";
      r2 = arg2;
      r1 = r3;
      if (!(!(r2 === r4))) {
        r2 = env;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[4];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.nestDrawerGroups;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F18204 · withSnippet
  function make18204(env) {
    return H.capture(function withSnippet(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = arg2;
      r1 = r2.get;
      r0 = r3.session;
      r0 = r0.sessionId;
      r2 = Reflect.apply(r1, r2, [r0]);
      r0 = r3;
      if (r2) {
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r3 = r2.snippet;
        H.own(r1, "snippet", r3);
        r2 = r2.count;
        H.own(r1, "matchCount", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F18205 · useDrawerChrome
  function make18205(env) {
    return H.capture(function useDrawerChrome(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, step;
      r6 = env;
      r7 = H.scope(env);
      r17 = arg1;
      r7[0] = r17;
      r12 = arg2;
      r7[1] = r12;
      r14 = arg3;
      r7[2] = r14;
      r20 = r6[4];
      r8 = r20.useState;
      r36 = "idle";
      r1 = void 0;
      r9 = Reflect.apply(r8, r1, [r36]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r3 = r11 === r1;
      r37 = void 0;
      if (!(r3)) {
        r37 = r9;
      }
      r7[3] = r37;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r2 = r11 === r1;
        r9 = void 0;
        r3 = r2;
        if (!(r2)) {
          r9 = r10;
          r3 = r2;
        }
      }
      r7[4] = r9;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r20.useState;
      r31 = "";
      r10 = Reflect.apply(r8, r1, [r31]);
      r9 = r10;
      r8 = H.begin(r9);
      r10 = r9;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r11 = r8;
      r3 = r11 === r1;
      r32 = void 0;
      if (!(r3)) {
        r32 = r10;
      }
      r15 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r2 = r10 === r1;
        r15 = void 0;
        r3 = r2;
        if (!(r2)) {
          r15 = r9;
          r3 = r2;
        }
      }
      r7[5] = r15;
      if (!(r3)) {
        H.close(r8, false);
      }
      r9 = r20.useState;
      r8 = r6[15];
      r9 = Reflect.apply(r9, r1, [r8]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r3 = r11 === r1;
      r29 = void 0;
      if (!(r3)) {
        r29 = r9;
      }
      r7[6] = r29;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r2 = r11 === r1;
        r9 = void 0;
        r3 = r2;
        if (!(r2)) {
          r9 = r10;
          r3 = r2;
        }
      }
      r7[7] = r9;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r20.useState;
      r3 = false;
      r9 = Reflect.apply(r8, r1, [r3]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r2 = r11 === r1;
      r28 = void 0;
      if (!(r2)) {
        r28 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r4 = r11 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r7[8] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r20.useState;
      r0 = 0;
      r9 = Reflect.apply(r8, r1, [r0]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r2 = r11 === r1;
      r27 = void 0;
      if (!(r2)) {
        r27 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r4 = r11 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r7[9] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r9 = r20.useState;
      r8 = "manual";
      r9 = Reflect.apply(r9, r1, [r8]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r2 = r11 === r1;
      r24 = void 0;
      if (!(r2)) {
        r24 = r9;
      }
      r7[10] = r24;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r4 = r11 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r7[11] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r9 = r20.useState;
      r8 = "workspace";
      r9 = Reflect.apply(r9, r1, [r8]);
      r10 = r9;
      r8 = H.begin(r10);
      r9 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r11 = r8;
      r2 = r11 === r1;
      r23 = void 0;
      if (!(r2)) {
        r23 = r9;
      }
      r7[12] = r23;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r4 = r11 === r1;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r10;
          r2 = r4;
        }
      }
      r7[13] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r11 = r6[0];
      r10 = r6[1];
      r8 = r10[5];
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = r8.useSessionUseTimes;
      r9 = Reflect.apply(r8, r1, []);
      r7[14] = r9;
      r8 = r10[6];
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = r8.useWorkspacePins;
      r22 = Reflect.apply(r8, r1, []);
      r7[15] = r22;
      r8 = r10[7];
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = r8.useDrawerLocalOrder;
      r13 = Reflect.apply(r8, r1, []);
      r7[16] = r13;
      r8 = r20.useState;
      r2 = null;
      r16 = Reflect.apply(r8, r1, [r2]);
      r18 = r16;
      r8 = H.begin(r18);
      r16 = r18;
      step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
      r19 = r8;
      r4 = r19 === r1;
      r19 = void 0;
      if (!(r4)) {
        r19 = r16;
      }
      r16 = void 0;
      if (!(r4)) {
        step = H.next(r8); if (step) { r18 = step.value; } else { r8 = r18 = void 0; };
        r21 = r8;
        r5 = r21 === r1;
        r16 = void 0;
        r4 = r5;
        if (!(r5)) {
          r16 = r18;
          r4 = r5;
        }
      }
      r7[17] = r16;
      if (!(r4)) {
        H.close(r8, false);
      }
      r16 = r20.useRef;
      r8 = r6[3];
      r8 = r8.Animated;
      r8 = r8.Value;
      r18 = void 0;
      r41 = 1;
      r42 = r18;
      r8 = Reflect.construct(r8, [r41]);
      r8 = H.isObject(r8) ? r8 : r18;
      r8 = Reflect.apply(r16, r1, [r8]);
      r35 = r8.current;
      r7[18] = r35;
      r8 = r20.useRef;
      r34 = Reflect.apply(r8, r1, [r2]);
      r7[19] = r34;
      r16 = r20.useRef;
      r8 = [];
      r8 = Reflect.apply(r16, r1, [r8]);
      r7[20] = r8;
      r8 = r20.useRef;
      r8 = Reflect.apply(r8, r1, [r36]);
      r7[21] = r8;
      r18 = r20.useEffect;
      r16 = [];
      r16[0] = r37;
      r8 = make28861(r7);
      r8 = Reflect.apply(r18, r1, [r8, r16]);
      r8 = r20.useRef;
      r8 = Reflect.apply(r8, r1, [r3]);
      r7[22] = r8;
      r8 = r20.useRef;
      r8 = Reflect.apply(r8, r1, [r3]);
      r7[23] = r8;
      r18 = r20.useCallback;
      r16 = [];
      r8 = make28862(r7);
      r8 = Reflect.apply(r18, r1, [r8, r16]);
      r7[24] = r8;
      r21 = r20.useEffect;
      r18 = [];
      r18[0] = r8;
      r16 = make28863(r7);
      r16 = Reflect.apply(r21, r1, [r16, r18]);
      r21 = r20.useEffect;
      r18 = [];
      r16 = make28864(r7);
      r16 = Reflect.apply(r21, r1, [r16, r18]);
      r21 = r20.useEffect;
      r18 = [];
      r18[0] = r24;
      r16 = make28865(r7);
      r16 = Reflect.apply(r21, r1, [r16, r18]);
      r21 = r20.useEffect;
      r18 = [];
      r18[0] = r23;
      r16 = make28866(r7);
      r16 = Reflect.apply(r21, r1, [r16, r18]);
      r18 = r20.useEffect;
      r16 = [];
      r16[0] = r14;
      r14 = make28867(r7);
      r14 = Reflect.apply(r18, r1, [r14, r16]);
      r18 = r20.useEffect;
      r16 = [];
      r16[0] = r37;
      r16[1] = r35;
      r14 = make28868(r7);
      r14 = Reflect.apply(r18, r1, [r14, r16]);
      r18 = r20.useEffect;
      r16 = [];
      r16[0] = r12;
      r16[1] = r8;
      r14 = make28869(r7);
      r14 = Reflect.apply(r18, r1, [r14, r16]);
      r18 = r20.useMemo;
      r16 = [];
      r16[0] = r17;
      r16[1] = r24;
      r16[2] = r22;
      r16[3] = r13;
      r16[4] = r23;
      r14 = make28870(r7);
      r26 = Reflect.apply(r18, r1, [r14, r16]);
      r7[25] = r26;
      r18 = r20.useMemo;
      r16 = [];
      r16[0] = r26;
      r16[1] = r29;
      r14 = make28871(r7);
      r18 = Reflect.apply(r18, r1, [r14, r16]);
      r7[26] = r18;
      r16 = r20.useMemo;
      r14 = [];
      r14[0] = r17;
      r14[1] = r24;
      r14[2] = r22;
      r14[3] = r13;
      r14[4] = r23;
      r13 = make28872(r7);
      r21 = Reflect.apply(r16, r1, [r13, r14]);
      r13 = r32.trim;
      r30 = Reflect.apply(r13, r32, []);
      r7[27] = r30;
      r13 = r10[10];
      r13 = Reflect.apply(r11, r1, [r13]);
      r13 = r13.useSessionTags;
      r13 = Reflect.apply(r13, r1, []);
      r7[28] = r13;
      r10 = r10[11];
      r10 = Reflect.apply(r11, r1, [r10]);
      r10 = r10.tagQueryOf;
      r14 = Reflect.apply(r10, r1, [r30]);
      r7[29] = r14;
      r10 = r20.useState;
      r10 = Reflect.apply(r10, r1, [r31]);
      r17 = r10;
      r11 = H.begin(r17);
      r10 = r17;
      step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
      r10 = r11;
      r3 = r10 === r1;
      r10 = void 0;
      if (!(r3)) {
        r10 = r16;
      }
      r16 = void 0;
      if (!(r3)) {
        step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
        r25 = r11;
        r2 = r25 === r1;
        r16 = void 0;
        r3 = r2;
        if (!(r2)) {
          r16 = r17;
          r3 = r2;
        }
      }
      r7[30] = r16;
      if (!(r3)) {
        H.close(r11, false);
      }
      r17 = r20.useEffect;
      r16 = [];
      r16[0] = r30;
      r11 = make28873(r7);
      r11 = Reflect.apply(r17, r1, [r11, r16]);
      r17 = r20.useState;
      r11 = {query: "", hits: null};
      r16 = r6[7];
      r11.hits = r16;
      r11 = Reflect.apply(r17, r1, [r11]);
      r33 = r11;
      r17 = H.begin(r33);
      r11 = r33;
      step = H.next(r17); if (step) { r25 = step.value; } else { r17 = r25 = void 0; };
      r11 = r17;
      r3 = r11 === r1;
      r11 = void 0;
      if (!(r3)) {
        r11 = r25;
      }
      r25 = void 0;
      if (!(r3)) {
        step = H.next(r17); if (step) { r33 = step.value; } else { r17 = r33 = void 0; };
        r38 = r17;
        r2 = r38 === r1;
        r25 = void 0;
        r3 = r2;
        if (!(r2)) {
          r25 = r33;
          r3 = r2;
        }
      }
      r7[31] = r25;
      if (!(r3)) {
        H.close(r17, false);
      }
      r17 = r11.query;
      if (!(!(r17 === r30))) {
        r16 = r11.hits;
      }
      r7[32] = r16;
      r25 = r20.useEffect;
      r17 = [];
      r17[0] = r30;
      r17[1] = r14;
      r11 = make28874(r7);
      r11 = Reflect.apply(r25, r1, [r11, r17]);
      r17 = r31;
      if (r30) {
        if (!(r10)) {
          r10 = r30;
        }
        r17 = r10;
      }
      r7[33] = r17;
      r11 = r20.useMemo;
      r10 = [];
      r10[0] = r26;
      r10[1] = r18;
      r10[2] = r17;
      r10[3] = r16;
      r10[4] = r14;
      r10[5] = r13;
      r10[6] = r23;
      r10[7] = r12;
      r10[8] = r9;
      r9 = make28875(r7);
      r25 = Reflect.apply(r11, r1, [r9, r10]);
      r11 = r20.useCallback;
      r10 = [];
      r10[0] = r8;
      r9 = make28876(r7);
      r17 = Reflect.apply(r11, r1, [r9, r10]);
      r7[34] = r17;
      r11 = r20.useCallback;
      r10 = [];
      r9 = make28877(r7);
      r16 = Reflect.apply(r11, r1, [r9, r10]);
      r11 = r20.useCallback;
      r10 = [];
      r9 = make28878(r7);
      r14 = Reflect.apply(r11, r1, [r9, r10]);
      r11 = r20.useCallback;
      r10 = [];
      r9 = make28879(r7);
      r13 = Reflect.apply(r11, r1, [r9, r10]);
      r7[35] = r13;
      r11 = r20.useCallback;
      r10 = [];
      r10[0] = r13;
      r9 = make28880(r7);
      r12 = Reflect.apply(r11, r1, [r9, r10]);
      r11 = r20.useCallback;
      r10 = [];
      r9 = make28881(r7);
      r11 = Reflect.apply(r11, r1, [r9, r10]);
      r18 = r20.useCallback;
      r10 = [];
      r10[0] = r17;
      r9 = make28882(r7);
      r9 = Reflect.apply(r18, r1, [r9, r10]);
      r7[36] = r9;
      r33 = r20.useEffect;
      r18 = [];
      r18[0] = r9;
      r10 = make28883(r7);
      r10 = Reflect.apply(r33, r1, [r10, r18]);
      r18 = r20.useEffect;
      r10 = [];
      r10[0] = r9;
      r9 = make28884(r1);
      r9 = Reflect.apply(r18, r1, [r9, r10]);
      r18 = r20.useCallback;
      r10 = [];
      r9 = make28885(r7);
      r33 = Reflect.apply(r18, r1, [r9, r10]);
      r18 = r20.useCallback;
      r10 = [];
      r10[0] = r8;
      r9 = make28886(r7);
      r18 = Reflect.apply(r18, r1, [r9, r10]);
      r10 = r20.useCallback;
      r9 = [];
      r9[0] = r8;
      r8 = make28887(r7);
      r10 = Reflect.apply(r10, r1, [r8, r9]);
      r38 = r20.useCallback;
      r9 = [];
      r8 = make28888(r7);
      r9 = Reflect.apply(r38, r1, [r8, r9]);
      r39 = r20.useCallback;
      r38 = [];
      r8 = make28889(r7);
      r8 = Reflect.apply(r39, r1, [r8, r38]);
      r39 = r20.useCallback;
      r38 = [];
      r7 = make28890(r7);
      r7 = Reflect.apply(r39, r1, [r7, r38]);
      r38 = r20.useCallback;
      r20 = [];
      r6 = make28891(r6);
      r20 = Reflect.apply(r38, r1, [r6, r20]);
      r6 = {searchPhase: null, idleHeader: null, headerOpacity: null, searchAnchor: null, noteSearchAnchor: null, query: null, searching: null, searchScope: null, searchFilterOpen: null, refocusTick: null, groups: null, flatItems: null, orderBy: null, groupMode: null, workspacePins: null, groupsByDevice: null, toggleWorkspacePin: null, viewOptionsPoint: null, openSearch: null, closeSearch: null, submitSearch: null, setQuery: null, openSearchFilter: null, closeSearchFilter: null, pickSearchScope: null, clearSearchScope: null, openViewOptions: null, closeViewOptions: null, pickOrderBy: null, pickGroupMode: null};
      r6.searchPhase = r37;
      r1 = r37 === r36;
      if (!(r1)) {
        r36 = "fading";
        r1 = r37 === r36;
      }
      r6.idleHeader = r1;
      r6.headerOpacity = r35;
      r34 = r34.current;
      r6.searchAnchor = r34;
      r6.noteSearchAnchor = r33;
      r6.query = r32;
      r1 = r30 !== r31;
      r6.searching = r1;
      r6.searchScope = r29;
      r6.searchFilterOpen = r28;
      r6.refocusTick = r27;
      r6.groups = r26;
      r6.flatItems = r25;
      r6.orderBy = r24;
      r6.groupMode = r23;
      r6.workspacePins = r22;
      r6.groupsByDevice = r21;
      r6.toggleWorkspacePin = r20;
      r6.viewOptionsPoint = r19;
      r6.openSearch = r18;
      r6.closeSearch = r17;
      r6.submitSearch = r16;
      r6.setQuery = r15;
      r6.openSearchFilter = r14;
      r6.closeSearchFilter = r13;
      r6.pickSearchScope = r12;
      r6.clearSearchScope = r11;
      r6.openViewOptions = r10;
      r6.closeViewOptions = r9;
      r6.pickOrderBy = r8;
      r6.pickGroupMode = r7;
      return r6;
    }, env);
  }

  // F28861
  function make28861(env) {
    return H.capture(function fn28861() {
      const value = env[21];
      const value2 = env[3];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F28862
  function make28862(env) {
    return H.capture(function fn28862() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[20];
              r0 = r0.current;
              r4 = r0;
              r3 = H.begin(r4);
              r2 = globalThis;
              r0 = void 0;
            case 22:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 56; continue; }
              handler = 49;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 22; continue;
            case 49:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 56:
              handler = -1;
              r2 = r1[20];
              r1 = [];
              r2.current = r1;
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

  // F28863
  function make28863(env) {
    return H.capture(function fn28863() {
      return env[24];
    }, env);
  }

  // F28864
  function make28864(env) {
    return H.capture(function fn28864() {
      const scope = H.scope(env);
      scope[0] = false;
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = get_p[5];
      const value3 = Reflect.apply(get_getItem, get_default, [value2]);
      const value4 = [];
      value4[0] = value3;
      const get_default2 = value.default;
      const get_getItem2 = get_default2.getItem;
      const value5 = get_p[6];
      const value6 = Reflect.apply(get_getItem2, get_default2, [value5]);
      value4[1] = value6;
      const value7 = get_p[0];
      const value8 = get_p[1];
      const value9 = value8[5];
      const value10 = value7(value9);
      const get_hydrateSessionUseTimes = value10.hydrateSessionUseTimes;
      const value11 = get_hydrateSessionUseTimes();
      value4[2] = value11;
      const value12 = value8[7];
      const value13 = value7(value12);
      const get_hydrateDrawerLocalOrder = value13.hydrateDrawerLocalOrder;
      const value14 = get_hydrateDrawerLocalOrder();
      value4[3] = value14;
      const value15 = Reflect.apply(get_all, global_Promise, [value4]);
      const get_then = value15.then;
      const value16 = make35056(scope);
      const value17 = Reflect.apply(get_then, value15, [value16]);
      const get_catch = value17.catch;
      const value18 = make35057(env);
      Reflect.apply(get_catch, value17, [value18]);
      return make35058(scope);
    }, env);
  }

  // F28865
  function make28865(env) {
    return H.capture(function fn28865() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = env;
      r1 = r7[23];
      r1 = r1.current;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = env.p;
      r2 = r1[2];
      r4 = r2.default;
      r3 = r4.setItem;
      r2 = r1[5];
      r1 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r1 = {orderBy: null};
      r7 = r7[10];
      r1.orderBy = r7;
      r1 = Reflect.apply(r5, r6, [r1]);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28866
  function make28866(env) {
    return H.capture(function fn28866() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = env;
      r1 = r7[23];
      r1 = r1.current;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = env.p;
      r2 = r1[2];
      r4 = r2.default;
      r3 = r4.setItem;
      r2 = r1[6];
      r1 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r1 = {mode: null};
      r7 = r7[12];
      r1.mode = r7;
      r1 = Reflect.apply(r5, r6, [r1]);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28867
  function make28867(env) {
    return H.capture(function fn28867() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[2];
      if (r2) {
        r1 = env.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.noteSessionUse;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28868
  function make28868(env) {
    return H.capture(function fn28868() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[3];
            r2 = "fading";
            if (r3 === r2) { block = 124; continue; }
            r2 = "idle";
            if (!(r3 === r2)) { block = 221; continue; }
            r6 = env.p;
            r2 = r6[3];
            r5 = r2.Animated;
            r4 = r5.spring;
            r3 = r1[18];
            r2 = {toValue: 1};
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[8];
            r0 = void 0;
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.SPRING;
            r8 = r6.page;
            r9 = r2;
            r6 = H.spread(r9, r8);
            r0 = true;
            H.own(r2, "useNativeDriver", r0);
            r3 = Reflect.apply(r4, r5, [r3, r2]);
            r2 = r3.start;
            r2 = Reflect.apply(r2, r3, []);
            block = 221; continue;
          case 124:
            r5 = env.p;
            r2 = r5[3];
            r4 = r2.Animated;
            r3 = r4.timing;
            r2 = r1[18];
            r1 = {toValue: 0, duration: null, easing: null, useNativeDriver: true};
            r0 = r5[10];
            r1.duration = r0;
            r6 = r5[3];
            r7 = r6.Easing;
            r6 = r7.out;
            r5 = r5[3];
            r5 = r5.Easing;
            r5 = r5.quad;
            r5 = Reflect.apply(r6, r7, [r5]);
            r1.easing = r5;
            r2 = Reflect.apply(r3, r4, [r2, r1]);
            r1 = r2.start;
            r1 = Reflect.apply(r1, r2, []);
          case 221:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F28869
  function make28869(env) {
    return H.capture(function fn28869() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[1];
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r3 = r2[24];
      r3 = Reflect.apply(r3, r0, []);
      r3 = env.p;
      r4 = r3[3];
      r5 = r4.Keyboard;
      r4 = r5.dismiss;
      r4 = Reflect.apply(r4, r5, []);
      r5 = r2[4];
      r4 = "idle";
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r2[5];
      r4 = "";
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r2[7];
      r3 = r3[15];
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[8];
      r1 = false;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F28870
  function make28870(env) {
    return H.capture(function fn28870() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r3 = r2[9];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r8 = r3.orderDrawerGroups;
      r12 = r1[0];
      r11 = r1[10];
      r10 = r1[15];
      r9 = r1[16];
      r13 = void 0;
      r3 = Reflect.apply(r8, r13, [r12, r11, r10, r9]);
      r6 = r1[12];
      r5 = "workspace-tree";
      r1 = r3;
      if (!(!(r6 === r5))) {
        r2 = r2[4];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.nestDrawerGroups;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F28871
  function make28871(env) {
    return H.capture(function fn28871() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_scopeDrawerGroups = value4.scopeDrawerGroups;
      const value5 = env[25];
      const value6 = env[6];
      return get_scopeDrawerGroups(value5, value6);
    }, env);
  }

  // F28872
  function make28872(env) {
    return H.capture(function fn28872() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r4 = void 0;
              r8 = void 0;
              r3 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r20 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r9 = r7[0];
              r1 = r9;
              r2 = H.begin(r1);
            case 46:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r4) { block = 151; continue; }
              handler = 144;
              r8 = r9;
              r9 = r9.deviceId;
              if (r9) { block = 73; continue; }
              block = 46; continue;
            case 73:
              handler = 144;
              r10 = r0.get;
              r9 = r8;
              r9 = r9.deviceId;
              r9 = Reflect.apply(r10, r0, [r9]);
              r3 = r9;
              if (r9) { block = 126; continue; }
              r11 = r0.set;
              r12 = r8;
              r10 = r12.deviceId;
              r9 = [];
              r9[0] = r12;
              r9 = Reflect.apply(r11, r0, [r10, r9]);
              block = 142; continue;
            case 126:
              handler = 144;
              r11 = r3;
              r10 = r11.push;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
            case 142:
              handler = 144;
              block = 46; continue;
            case 144:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 151:
              handler = -1;
              r3 = r0;
              r2 = H.begin(r3);
              r1 = env.p;
            case 160:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 331; continue; }
              handler = 324;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r4;
              r10 = void 0;
              if (r9) { block = 205; continue; }
              r10 = r12;
            case 205:
              handler = 324;
              r6 = r10;
              r10 = void 0;
              if (r9) { block = 238; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r4;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 238; continue; }
              r10 = r12;
              r9 = r11;
            case 238:
              handler = 324;
              r5 = r10;
              if (r9) { block = 247; continue; }
              H.close(r8, false);
            case 247:
              handler = 324;
              r10 = r0.set;
              r9 = r6;
              r12 = r1[8];
              r11 = r1[0];
              r8 = r1[1];
              r8 = r8[9];
              r8 = Reflect.apply(r11, r4, [r8]);
              r15 = r8.orderDrawerGroups;
              r19 = r5;
              r18 = r7[10];
              r17 = r7[15];
              r16 = r7[16];
              r20 = void 0;
              r11 = Reflect.apply(r15, r20, [r19, r18, r17, r16]);
              r8 = r7[12];
              r8 = Reflect.apply(r12, r4, [r11, r8]);
              r8 = Reflect.apply(r10, r0, [r9, r8]);
              block = 160; continue;
            case 324:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 331:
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

  // F28873
  function make28873(env) {
    return H.capture(function fn28873() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[27];
      if (!(r2)) {
        r4 = r3[30];
        r2 = "";
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        return r0;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[14];
      r0 = void 0;
      r3 = make35059(r3);
      r3 = Reflect.apply(r4, r0, [r3, r1]);
      r2[0] = r3;
      r2 = make35060(r2);
      return r2;
    }, env);
  }

  // F28874
  function make28874(env) {
    return H.capture(function fn28874() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[29];
      if (!(r3)) {
        r3 = r2[27];
        r5 = r3.length;
        r4 = env.p;
        r6 = r4[0];
        r3 = r4[1];
        r3 = r3[12];
        r1 = void 0;
        r3 = Reflect.apply(r6, r1, [r3]);
        r3 = r3.MIN_BODY_QUERY_LENGTH;
        if (!(r5 < r3)) {
          r3 = H.scope(env);
          r0 = false;
          r3[0] = r0;
          r5 = globalThis;
          r5 = H.globalValue("setTimeout");
          r0 = r4[13];
          r4 = make35061(r3);
          r4 = Reflect.apply(r5, r1, [r4, r0]);
          r3[1] = r4;
          r3 = make35062(r3);
          return r3;
        }
      }
      r3 = r2[31];
      r2 = {query: "", hits: null};
      r4 = env.p;
      r4 = r4[7];
      r2.hits = r4;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F28875
  function make28875(env) {
    return H.capture(function fn28875() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = void 0;
              r8 = void 0;
              r3 = r0[29];
              if (r3) { block = 341; continue; }
              r2 = r0[33];
              if (r2) { block = 117; continue; }
              r5 = r0[12];
              r1 = "sessions";
              if (!(r5 === r1)) { block = 113; continue; }
              r1 = r0[1];
              if (r1) { block = 113; continue; }
              r1 = env.p;
              r6 = r1[0];
              r5 = r1[1];
              r5 = r5[9];
              r5 = Reflect.apply(r6, r4, [r5]);
              r6 = r5.orderFlatSessionsByUse;
              r5 = r1[0];
              r1 = r1[1];
              r1 = r1[9];
              r1 = Reflect.apply(r5, r4, [r1]);
              r5 = r1.flattenDrawerSessions;
              r1 = r0[25];
              r5 = Reflect.apply(r5, r4, [r1]);
              r1 = r0[14];
              r1 = Reflect.apply(r6, r4, [r5, r1]);
              return r1;
            case 113:
              handler = -1;
              r1 = null;
              return r1;
            case 117:
              handler = -1;
              r7 = env.p;
              r5 = r7[0];
              r1 = r7[1];
              r1 = r1[9];
              r1 = Reflect.apply(r5, r4, [r1]);
              r1 = r1.searchDrawerSessions;
              r5 = r0[26];
              r6 = Reflect.apply(r1, r4, [r5, r2]);
              r2 = r6.map;
              r1 = make35063(r0);
              r1 = Reflect.apply(r2, r6, [r1]);
              r2 = globalThis;
              r9 = H.globalValue("Set");
              r6 = r1.map;
              r2 = make35064(r4);
              r15 = Reflect.apply(r6, r1, [r2]);
              r6 = void 0;
              r16 = r6;
              r2 = Reflect.construct(r9, [r15]);
              r6 = H.isObject(r2) ? r2 : r6;
              r9 = r7[0];
              r2 = r7[1];
              r2 = r2[9];
              r2 = Reflect.apply(r9, r4, [r2]);
              r2 = r2.flattenDrawerSessions;
              r9 = Reflect.apply(r2, r4, [r5]);
              r2 = r9;
              r5 = H.begin(r2);
            case 240:
              handler = -1;
              r9 = r2;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r4) { block = 339; continue; }
              handler = 332;
              r8 = r9;
              r10 = r6.has;
              r9 = r9.key;
              r9 = Reflect.apply(r10, r6, [r9]);
              if (r9) { block = 330; continue; }
              r12 = r0[32];
              r10 = r12.has;
              r9 = r8;
              r9 = r9.session;
              r9 = r9.sessionId;
              r9 = Reflect.apply(r10, r12, [r9]);
              if (!r9) { block = 330; continue; }
              r10 = r1.push;
              r11 = r7[9];
              r9 = r8;
              r9 = Reflect.apply(r11, r4, [r9, r12]);
              r9 = Reflect.apply(r10, r1, [r9]);
              block = 240; continue;
            case 330:
              handler = 332;
              block = 240; continue;
            case 332:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 339:
              handler = -1;
              return r1;
            case 341:
              handler = -1;
              r1 = env.p;
              r5 = r1[0];
              r2 = r1[1];
              r2 = r2[9];
              r2 = Reflect.apply(r5, r4, [r2]);
              r2 = r2.filterDrawerByTag;
              r5 = r1[0];
              r1 = r1[1];
              r1 = r1[9];
              r1 = Reflect.apply(r5, r4, [r1]);
              r5 = r1.flattenDrawerSessions;
              r1 = r0[26];
              r1 = Reflect.apply(r5, r4, [r1]);
              r0 = r0[28];
              r0 = Reflect.apply(r2, r4, [r1, r0, r3]);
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

  // F28876
  function make28876(env) {
    return H.capture(function fn28876() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[21];
      r5 = r3.current;
      r4 = "idle";
      if (!(r5 === r4)) {
        r3 = r3.current;
        r4 = "closing";
        if (!(r3 === r4)) {
          r3 = r2[24];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, []);
          r6 = env.p;
          r3 = r6[3];
          r5 = r3.Keyboard;
          r3 = r5.dismiss;
          r3 = Reflect.apply(r3, r5, []);
          r3 = r2[4];
          r3 = Reflect.apply(r3, r0, [r4]);
          r3 = r2[8];
          r1 = false;
          r3 = Reflect.apply(r3, r0, [r1]);
          r3 = r2[22];
          r3.current = r1;
          r3 = r2[20];
          r4 = r3.current;
          r3 = r4.push;
          r5 = globalThis;
          r5 = H.globalValue("setTimeout");
          r1 = r6[12];
          r2 = make35065(r2);
          r2 = Reflect.apply(r5, r0, [r2, r1]);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28877
  function make28877(env) {
    return H.capture(function fn28877() {
      const value = env[22];
      value.current = true;
      const get_p = env.p;
      const value2 = get_p[3];
      const get_Keyboard = value2.Keyboard;
      const get_dismiss = get_Keyboard.dismiss;
      Reflect.apply(get_dismiss, get_Keyboard, []);
      return void 0;
    }, env);
  }

  // F28878
  function make28878(env) {
    return H.capture(function fn28878() {
      const value = env[22];
      value.current = true;
      const get_p = env.p;
      const value2 = get_p[3];
      const get_Keyboard = value2.Keyboard;
      const get_dismiss = get_Keyboard.dismiss;
      Reflect.apply(get_dismiss, get_Keyboard, []);
      const value3 = env[8];
      value3(true);
      return void 0;
    }, env);
  }

  // F28879
  function make28879(env) {
    return H.capture(function fn28879() {
      const value = env[22];
      value.current = false;
      const value2 = env[8];
      value2(false);
      const value3 = env[9];
      const value4 = make35066(void 0);
      value3(value4);
      return void 0;
    }, env);
  }

  // F28880
  function make28880(env) {
    return H.capture(function fn28880(arg1) {
      const value = env[7];
      value(arg1);
      const value2 = env[35];
      value2();
      return void 0;
    }, env);
  }

  // F28881
  function make28881(env) {
    return H.capture(function fn28881() {
      const value = env[7];
      const get_p = env.p;
      const value2 = get_p[15];
      return value(value2);
    }, env);
  }

  // F28882
  function make28882(env) {
    return H.capture(function fn28882() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[22];
      r3 = r1.current;
      if (!(r3)) {
        r3 = r2[21];
        r4 = r3.current;
        r3 = "open";
        if (!(!(r4 === r3))) {
          r2 = r2[34];
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = false;
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28883
  function make28883(env) {
    return H.capture(function fn28883() {
      const scope = H.scope(null);
      const get_p = env.p;
      const value = get_p[3];
      const get_Keyboard = value.Keyboard;
      const get_addListener = get_Keyboard.addListener;
      const value2 = env[36];
      const value3 = Reflect.apply(get_addListener, get_Keyboard, ["keyboardDidHide", value2]);
      scope[0] = value3;
      return make35067(scope);
    }, env);
  }

  // F28884
  function make28884(env) {
    return H.capture(function fn28884() {
      return void 0;
    }, env);
  }

  // F28885
  function make28885(env) {
    return H.capture(function fn28885(arg1) {
      const value = env[19];
      value.current = arg1;
      return void 0;
    }, env);
  }

  // F28886
  function make28886(env) {
    return H.capture(function fn28886() {
      const value = env[24];
      value();
      const value2 = env[17];
      value2(null);
      const value3 = env[4];
      const value4 = make35068(void 0);
      value3(value4);
      const value5 = env[20];
      const get_current = value5.current;
      const get_push = get_current.push;
      const global_setTimeout = H.globalValue("setTimeout");
      const get_p = env.p;
      const value6 = get_p[10];
      const value7 = make35069(env);
      const value8 = global_setTimeout(value7, value6);
      Reflect.apply(get_push, get_current, [value8]);
      const get_current2 = value5.current;
      const get_push2 = get_current2.push;
      const global_setTimeout2 = H.globalValue("setTimeout");
      const value9 = get_p[11];
      const value10 = value6 + value9;
      const value11 = make35070(env);
      const value12 = global_setTimeout2(value11, value10);
      Reflect.apply(get_push2, get_current2, [value12]);
      return void 0;
    }, env);
  }

  // F28887
  function make28887(env) {
    return H.capture(function fn28887(arg1) {
      const value = env[24];
      value();
      const value2 = env[4];
      value2("idle");
      const value3 = env[5];
      value3("");
      const value4 = env[17];
      value4(arg1);
      return void 0;
    }, env);
  }

  // F28888
  function make28888(env) {
    return H.capture(function fn28888() {
      const value = env[17];
      return value(null);
    }, env);
  }

  // F28889
  function make28889(env) {
    return H.capture(function fn28889(arg1) {
      const value = env[11];
      value(arg1);
      const value2 = env[17];
      value2(null);
      return void 0;
    }, env);
  }

  // F28890
  function make28890(env) {
    return H.capture(function fn28890(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = "sessions";
      if (!(!(r4 === r2))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[14];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.exitDrawerSelection;
        r2 = Reflect.apply(r2, r0, []);
      }
      r2 = env;
      r3 = r2[13];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4]);
      r2 = r2[17];
      r1 = null;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F28891
  function make28891(env) {
    return H.capture(function fn28891(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = arg1;
      r3 = r1[0];
      r1 = r1[1];
      r4 = r1[9];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r5 = r4.workspacePinKey;
      r4 = r2.deviceId;
      r2 = r2.workspaceId;
      r2 = Reflect.apply(r5, r0, [r4, r2]);
      if (!(r2)) {
        return r0;
      }
      r1 = r1[15];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.toggleWorkspacePin;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F35056
  function make35056(env) {
    return H.capture(function fn35056(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r1 = H.begin(r3);
              r0 = r3;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r2 = r1;
              r0 = void 0;
              r2 = r2 === r0;
              r6 = void 0;
              if (r2) { block = 30; continue; }
              r6 = r4;
            case 30:
              handler = -1;
              r4 = void 0;
              if (r2) { block = 60; continue; }
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r3 = r1;
              r3 = r3 === r0;
              r4 = void 0;
              r2 = r3;
              if (r3) { block = 60; continue; }
              r4 = r5;
              r2 = r3;
            case 60:
              handler = -1;
              if (r2) { block = 66; continue; }
              H.close(r1, false);
            case 66:
              handler = -1;
              r3 = env;
              r2 = void 0;
              r1 = void 0;
              r3 = r3[0];
              if (r3) { block = 269; continue; }
              if (!r6) { block = 160; continue; }
              handler = 158;
              r3 = globalThis;
              r5 = H.globalValue("JSON");
              r3 = r5.parse;
              r3 = Reflect.apply(r3, r5, [r6]);
              r2 = r3;
              r5 = r3.orderBy;
              r3 = "manual";
              if (r5 === r3) { block = 138; continue; }
              r3 = r2;
              r5 = r3.orderBy;
              r3 = "updated";
              if (!(r5 === r3)) { block = 156; continue; }
            case 138:
              handler = 158;
              r3 = env.p;
              r3 = r3[11];
              r2 = r2.orderBy;
              r2 = Reflect.apply(r3, r0, [r2]);
            case 156:
              handler = 158;
              block = 160; continue;
            case 158:
              handler = -1;
              r2 = caught;
            case 160:
              handler = -1;
              if (!r4) { block = 252; continue; }
              handler = 250;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r2 = Reflect.apply(r2, r3, [r4]);
              r1 = r2;
              r3 = r2.mode;
              r2 = "workspace";
              if (r3 === r2) { block = 231; continue; }
              r2 = r1;
              r3 = r2.mode;
              r2 = "workspace-tree";
              if (r3 === r2) { block = 231; continue; }
              r2 = r1;
              r3 = r2.mode;
              r2 = "sessions";
              if (!(r3 === r2)) { block = 248; continue; }
            case 231:
              handler = 250;
              r2 = env.p;
              r2 = r2[13];
              r1 = r1.mode;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 248:
              handler = 250;
              block = 252; continue;
            case 250:
              handler = -1;
              r1 = caught;
            case 252:
              handler = -1;
              r1 = env.p;
              r2 = r1[23];
              r1 = true;
              r2.current = r1;
              return r0;
            case 269:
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

  // F35057
  function make35057(env) {
    return H.capture(function fn35057() {
      const value = env[23];
      value.current = true;
      return void 0;
    }, env);
  }

  // F35058
  function make35058(env) {
    return H.capture(function fn35058() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F35059
  function make35059(env) {
    return H.capture(function fn35059() {
      const value = env[30];
      const value2 = env[27];
      return value(value2);
    }, env);
  }

  // F35060
  function make35060(env) {
    return H.capture(function fn35060() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F35061
  function make35061(env) {
    return H.capture(function fn35061() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[12];
      const value5 = value2(value4);
      const get_searchCachedBodies = value5.searchCachedBodies;
      const get_p = env.p;
      const value6 = get_p[27];
      const value7 = get_searchCachedBodies(value6);
      const get_then = value7.then;
      const value8 = make37842(env);
      const value9 = Reflect.apply(get_then, value7, [value8]);
      const get_catch = value9.catch;
      const value10 = make37843(env);
      Reflect.apply(get_catch, value9, [value10]);
      return void 0;
    }, env);
  }

  // F35062
  function make35062(env) {
    return H.capture(function fn35062() {
      env[0] = true;
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[1];
      global_clearTimeout(value);
      return void 0;
    }, env);
  }

  // F35063
  function make35063(env) {
    return H.capture(function fn35063(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = env;
      r2 = r0[32];
      r1 = r2.get;
      r0 = r3.session;
      r0 = r0.sessionId;
      r2 = Reflect.apply(r1, r2, [r0]);
      r0 = r3;
      if (r2) {
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r3 = r2.snippet;
        H.own(r1, "snippet", r3);
        r2 = r2.count;
        H.own(r1, "matchCount", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F35064
  function make35064(env) {
    return H.capture(function fn35064(arg1) {
      return arg1.key;
    }, env);
  }

  // F35065
  function make35065(env) {
    return H.capture(function fn35065() {
      const value = env[4];
      value("idle");
      const value2 = env[5];
      value2("");
      const value3 = env[7];
      const get_p = env.p;
      const value4 = get_p[15];
      value3(value4);
      return void 0;
    }, env);
  }

  // F35066
  function make35066(env) {
    return H.capture(function fn35066(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F35067
  function make35067(env) {
    return H.capture(function fn35067() {
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F35068
  function make35068(env) {
    return H.capture(function fn35068(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r3 = "fading";
      r2 = "idle";
      r0 = r3;
      if (!(r1 === r2)) {
        r2 = "closing";
        r0 = r3;
        if (!(r1 === r2)) {
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F35069
  function make35069(env) {
    return H.capture(function fn35069() {
      const value = env[4];
      return value("expanding");
    }, env);
  }

  // F35070
  function make35070(env) {
    return H.capture(function fn35070() {
      const value = env[4];
      return value("open");
    }, env);
  }

  // F37842
  function make37842(env) {
    return H.capture(function fn37842(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r3 = arg1;
        r4 = env.p;
        r2 = r4[31];
        r1 = {query: null, hits: null};
        r4 = r4[27];
        r1.query = r4;
        r1.hits = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37843
  function make37843(env) {
    return H.capture(function fn37843() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r3 = env.p;
        r2 = r3[31];
        r1 = {query: null, hits: null};
        r3 = r3[27];
        r1.query = r3;
        r3 = env.p.p;
        r3 = r3[7];
        r1.hits = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2756(void 0);
};

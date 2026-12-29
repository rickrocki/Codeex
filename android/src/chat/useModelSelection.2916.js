// Metro 2916 · useModelSelection
module.exports = function(H) {
  // F2917
  function make2917(env) {
    return H.capture(function module2916(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make18766(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useModelSelection = make18767(scope);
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
      scope[4] = 86400000;
      scope[6] = 400;
      scope[7] = 1000;
      scope[8] = 4000;
      return void 0;
    }, env);
  }

  // F18766 · isCacheFresh
  function make18766(env) {
    return H.capture(function isCacheFresh(arg1) {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const value2 = value - arg1;
      const value3 = env[4];
      return value2 < value3;
    }, env);
  }

  // F18767 · useModelSelection
  function make18767(env) {
    return H.capture(function useModelSelection(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, step;
      r6 = H.scope(env);
      r44 = arg1;
      r6[0] = r44;
      r41 = arg2;
      r6[1] = r41;
      r9 = arg3;
      r6[2] = r9;
      r48 = arguments[3];
      r1 = void 0;
      if (!(!(r48 === r1))) {
        r48 = "";
      }
      r7 = env;
      r6[3] = r48;
      r6[4] = r1;
      r6[5] = r1;
      r6[6] = r1;
      r6[7] = r1;
      r6[8] = r1;
      r6[9] = r1;
      r6[10] = r1;
      r6[11] = r1;
      r6[12] = r1;
      r6[13] = r1;
      r6[14] = r1;
      r6[15] = r1;
      r6[16] = r1;
      r6[17] = r1;
      r6[18] = r1;
      r6[19] = r1;
      r6[20] = r1;
      r6[21] = r1;
      r6[22] = r1;
      r6[23] = r1;
      r6[24] = r1;
      r6[25] = r1;
      r6[26] = r1;
      r6[27] = r1;
      r6[28] = r1;
      r6[29] = r1;
      r6[30] = r1;
      r6[31] = r1;
      r6[32] = r1;
      r6[33] = r1;
      r6[34] = r1;
      r6[35] = r1;
      r6[36] = r1;
      r6[37] = r1;
      r6[38] = r1;
      r6[39] = r1;
      r6[40] = r1;
      r6[41] = r1;
      r6[42] = r1;
      r6[43] = r1;
      r6[44] = r1;
      r6[45] = r1;
      r6[46] = r1;
      r6[47] = r1;
      r6[48] = r1;
      r6[49] = r1;
      r6[50] = r1;
      r28 = r7[0];
      r25 = r7[1];
      r8 = r25[3];
      r8 = Reflect.apply(r28, r1, [r8]);
      r8 = r8.useT;
      r27 = Reflect.apply(r8, r1, []);
      r6[4] = r27;
      r8 = r25[4];
      r8 = Reflect.apply(r28, r1, [r8]);
      r10 = r8.modelCatalogMemoryKey;
      r8 = r44.session;
      r14 = Reflect.apply(r10, r1, [r8]);
      r6[5] = r14;
      r8 = r25[4];
      r8 = Reflect.apply(r28, r1, [r8]);
      r11 = r8.modelSessionMemoryKey;
      r10 = r44.session;
      r8 = r41;
      if (!(r8)) {
        r8 = r48;
      }
      r43 = Reflect.apply(r11, r1, [r10, r8]);
      r6[6] = r43;
      r40 = r7[3];
      r8 = r40.useRef;
      r0 = 0;
      r8 = Reflect.apply(r8, r1, [r0]);
      r6[7] = r8;
      r8 = r40.useRef;
      r5 = null;
      r8 = Reflect.apply(r8, r1, [r5]);
      r6[8] = r8;
      r8 = r40.useRef;
      r8 = Reflect.apply(r8, r1, [r5]);
      r6[9] = r8;
      r8 = r40.useRef;
      r8 = Reflect.apply(r8, r1, [r43]);
      r6[10] = r8;
      r8 = r40.useRef;
      r8 = Reflect.apply(r8, r1, [r43]);
      r6[11] = r8;
      r8.current = r43;
      r8 = r40.useRef;
      r3 = true;
      r8 = Reflect.apply(r8, r1, [r3]);
      r6[12] = r8;
      r11 = r40.useEffect;
      r10 = [];
      r8 = make29627(r6);
      r8 = Reflect.apply(r11, r1, [r8, r10]);
      r8 = r40.useRef;
      r8 = Reflect.apply(r8, r1, [r5]);
      r10 = r40.useRef;
      r10 = Reflect.apply(r10, r1, [r5]);
      r6[13] = r10;
      r10 = r40.useRef;
      r10 = Reflect.apply(r10, r1, [r0]);
      r6[14] = r10;
      r11 = r8.current;
      r2 = r11 == r5;
      r10 = void 0;
      if (!(r2)) {
        r10 = r11.sessionId;
      }
      if (!(r10 === r41)) {
        r10 = {sessionId: null, value: null};
        r10.sessionId = r41;
        r11 = r25[5];
        r11 = Reflect.apply(r28, r1, [r11]);
        r11 = r11.takeNewSessionCacheHint;
        r11 = Reflect.apply(r11, r1, [r41]);
        r10.value = r11;
        r8.current = r10;
      }
      r10 = "";
      r46 = r41 === r10;
      if (!(r46)) {
        r8 = r8.current;
        r46 = r8.value;
      }
      r6[15] = r46;
      r8 = r25[4];
      r8 = Reflect.apply(r28, r1, [r8]);
      r11 = r8.getModelCatalogCache;
      r8 = r44.session;
      r13 = Reflect.apply(r11, r1, [r8]);
      r11 = void 0;
      if (!(r41)) {
        r8 = r25[4];
        r8 = Reflect.apply(r28, r1, [r8]);
        r12 = r8.peekPendingNewSessionModel;
        r8 = r44.session;
        r11 = Reflect.apply(r12, r1, [r8, r48]);
      }
      if (!(!(r11 == r5))) {
        r8 = r25[6];
        r8 = Reflect.apply(r28, r1, [r8]);
        r12 = r8.appModelDefault;
        r8 = r44.session;
        r11 = Reflect.apply(r12, r1, [r8]);
      }
      if (!(!(r11 == r5))) {
        r8 = void 0;
        if (r46) {
          r2 = r13 == r5;
          r12 = void 0;
          if (!(r2)) {
            r12 = r13.current;
          }
          r8 = r12;
        }
        r11 = r8;
      }
      r12 = void 0;
      if (r46) {
        r12 = void 0;
        if (r11) {
          r8 = {selection: null, groups: null, routableProviders: null, vendors: null, savedAt: null};
          r8.selection = r11;
          r2 = r13 == r5;
          r11 = void 0;
          if (!(r2)) {
            r11 = r13.groups;
          }
          if (!(!(r11 == r5))) {
            r11 = [];
          }
          r8.groups = r11;
          r2 = r13 == r5;
          r11 = void 0;
          if (!(r2)) {
            r11 = r13.routableProviders;
          }
          r8.routableProviders = r11;
          r2 = r13 == r5;
          r11 = void 0;
          if (!(r2)) {
            r11 = r13.vendors;
          }
          r8.vendors = r11;
          r2 = r13 == r5;
          r11 = void 0;
          if (!(r2)) {
            r11 = r13.savedAt;
          }
          if (!(!(r11 == r5))) {
            r11 = 0;
          }
          r8.savedAt = r11;
          r12 = r8;
        }
      }
      r8 = r25[4];
      r8 = Reflect.apply(r28, r1, [r8]);
      r11 = r8.isModelSessionArchived;
      r8 = r44.session;
      r8 = Reflect.apply(r11, r1, [r8, r41]);
      r11 = void 0;
      if (!(r8)) {
        r8 = r25[4];
        r8 = Reflect.apply(r28, r1, [r8]);
        r8 = r8.getModelSelectionMemoryCache;
        r8 = Reflect.apply(r8, r1, [r43]);
        if (!(!(r8 == r5))) {
          r8 = r12;
        }
        r11 = r8;
      }
      r6[16] = r11;
      r8 = r40.useState;
      r2 = !r11;
      r12 = Reflect.apply(r8, r1, [r2]);
      r13 = r12;
      r8 = H.begin(r13);
      r12 = r13;
      step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
      r15 = r8;
      r2 = r15 === r1;
      r18 = void 0;
      if (!(r2)) {
        r18 = r12;
      }
      r6[17] = r18;
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r15 = r8;
        r4 = r15 === r1;
        r12 = void 0;
        r2 = r4;
        if (!(r4)) {
          r12 = r13;
          r2 = r4;
        }
      }
      r6[18] = r12;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r40.useState;
      r2 = null;
      if (r11) {
        r2 = true;
      }
      r11 = Reflect.apply(r8, r1, [r2]);
      r12 = r11;
      r8 = H.begin(r12);
      r11 = r12;
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r13 = r8;
      r2 = r13 === r1;
      r35 = void 0;
      if (!(r2)) {
        r35 = r11;
      }
      r11 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
        r13 = r8;
        r3 = r13 === r1;
        r11 = void 0;
        r2 = r3;
        if (!(r3)) {
          r11 = r12;
          r2 = r3;
        }
      }
      r6[19] = r11;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r40.useState;
      r11 = Reflect.apply(r8, r1, [r10]);
      r10 = r11;
      r8 = H.begin(r10);
      r11 = r10;
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r34 = void 0;
      if (!(r2)) {
        r34 = r11;
      }
      r33 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r1;
        r33 = void 0;
        r2 = r3;
        if (!(r3)) {
          r33 = r10;
          r2 = r3;
        }
      }
      r6[20] = r33;
      if (!(r2)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = make29628(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r39 = void 0;
      if (!(r2)) {
        r39 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r6[21] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = make29629(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r16 = void 0;
      if (!(r2)) {
        r16 = r10;
      }
      r6[22] = r16;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r6[23] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = make29630(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r15 = void 0;
      if (!(r2)) {
        r15 = r10;
      }
      r6[24] = r15;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r6[25] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = make29631(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r6[26] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = make29632(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r49 = void 0;
      if (!(r2)) {
        r49 = r10;
      }
      r6[27] = r49;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r6[28] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r40.useState;
      r2 = false;
      r11 = Reflect.apply(r8, r1, [r2]);
      r10 = r11;
      r8 = H.begin(r10);
      r11 = r10;
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r12 = r8;
      r3 = r12 === r1;
      r32 = void 0;
      if (!(r3)) {
        r32 = r11;
      }
      r6[29] = r32;
      r31 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r4 = r11 === r1;
        r31 = void 0;
        r3 = r4;
        if (!(r4)) {
          r31 = r10;
          r3 = r4;
        }
      }
      r6[30] = r31;
      if (!(r3)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = "root";
      r11 = Reflect.apply(r10, r1, [r8]);
      r10 = r11;
      r8 = H.begin(r10);
      r11 = r10;
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r12 = r8;
      r3 = r12 === r1;
      r30 = void 0;
      if (!(r3)) {
        r30 = r11;
      }
      r29 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r4 = r11 === r1;
        r29 = void 0;
        r3 = r4;
        if (!(r4)) {
          r29 = r10;
          r3 = r4;
        }
      }
      r6[31] = r29;
      if (!(r3)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = [];
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r3 = r12 === r1;
      r26 = void 0;
      if (!(r3)) {
        r26 = r10;
      }
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r4 = r12 === r1;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r6[32] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = make29633(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r3 = r12 === r1;
      r24 = void 0;
      if (!(r3)) {
        r24 = r10;
      }
      r6[33] = r24;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r4 = r12 === r1;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r6[34] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r40.useRef;
      r8 = Reflect.apply(r8, r1, [r24]);
      r6[35] = r8;
      r8.current = r24;
      r10 = r40.useState;
      r8 = make29634(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r3 = r12 === r1;
      r23 = void 0;
      if (!(r3)) {
        r23 = r10;
      }
      r6[36] = r23;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r4 = r12 === r1;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r6[37] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r10 = r40.useState;
      r8 = make29635(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r3 = r12 === r1;
      r47 = void 0;
      if (!(r3)) {
        r47 = r10;
      }
      r6[38] = r47;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r4 = r12 === r1;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r6[39] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r25[7];
      r8 = Reflect.apply(r28, r1, [r8]);
      r10 = r8.useModelVisibility;
      r8 = r44.session;
      r20 = Reflect.apply(r10, r1, [r8]);
      r6[40] = r20;
      r11 = r40.useMemo;
      r10 = [];
      r10[0] = r24;
      r10[1] = r47;
      r8 = make29636(r6);
      r21 = Reflect.apply(r11, r1, [r8, r10]);
      r6[41] = r21;
      r11 = r40.useMemo;
      r10 = [];
      r10[0] = r21;
      r10[1] = r20;
      r8 = make29637(r6);
      r22 = Reflect.apply(r11, r1, [r8, r10]);
      r11 = r40.useCallback;
      r8 = r44.session;
      r10 = [];
      r10[0] = r8;
      r10[1] = r21;
      r8 = r20.disabledProviders;
      r10[2] = r8;
      r8 = make29638(r6);
      r19 = Reflect.apply(r11, r1, [r8, r10]);
      r8 = r40.useState;
      r10 = Reflect.apply(r8, r1, [r2]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r12 = r8;
      r2 = r12 === r1;
      r17 = void 0;
      if (!(r2)) {
        r17 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r6[42] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r11 = r40.useCallback;
      r10 = [];
      r10[0] = r44;
      r8 = make29639(r6);
      r50 = Reflect.apply(r11, r1, [r8, r10]);
      r6[43] = r50;
      r11 = r40.useEffect;
      r10 = [];
      r10[0] = r44;
      r10[1] = r43;
      r10[2] = r48;
      r10[3] = r41;
      r10[4] = r27;
      r8 = make29640(r6);
      r8 = Reflect.apply(r11, r1, [r8, r10]);
      r11 = r40.useCallback;
      r10 = [];
      r10[0] = r44;
      r10[1] = r43;
      r10[2] = r24;
      r10[3] = r41;
      r8 = make29641(r6);
      r11 = Reflect.apply(r11, r1, [r8, r10]);
      r12 = r40.useEffect;
      r10 = [];
      r10[0] = r44;
      r10[1] = r46;
      r10[2] = r14;
      r10[3] = r43;
      r10[4] = r48;
      r10[5] = r41;
      r8 = make29642(r6);
      r8 = Reflect.apply(r12, r1, [r8, r10]);
      r12 = r40.useEffect;
      r10 = [];
      r10[0] = r44;
      r8 = make29643(r6);
      r8 = Reflect.apply(r12, r1, [r8, r10]);
      r12 = r40.useCallback;
      r7 = r7[2];
      r10 = r7.default;
      r8 = make29644(r6);
      r10 = Reflect.apply(r10, r1, [r8]);
      r8 = [];
      r8[0] = r44;
      r8[1] = r46;
      r8[2] = r14;
      r8[3] = r43;
      r8[4] = r50;
      r8[5] = r9;
      r8[6] = r41;
      r8[7] = r27;
      r12 = Reflect.apply(r12, r1, [r10, r8]);
      r6[44] = r12;
      r14 = r40.useCallback;
      r10 = [];
      r8 = make29645(r6);
      r42 = Reflect.apply(r14, r1, [r8, r10]);
      r6[45] = r42;
      r14 = r40.useEffect;
      r10 = [];
      r10[0] = r44;
      r10[1] = r42;
      r10[2] = r48;
      r10[3] = r41;
      r8 = make29646(r6);
      r8 = Reflect.apply(r14, r1, [r8, r10]);
      r14 = r40.useEffect;
      r10 = [];
      r10[0] = r41;
      r8 = make29647(r6);
      r8 = Reflect.apply(r14, r1, [r8, r10]);
      r10 = r24.find;
      r8 = make29648(r6);
      r8 = Reflect.apply(r10, r24, [r8]);
      r2 = r8 == r5;
      r14 = void 0;
      if (!(r2)) {
        r36 = r8.models;
        r10 = r36.find;
        r8 = make29649(r6);
        r8 = Reflect.apply(r10, r36, [r8]);
        r2 = r8 == r5;
        r14 = void 0;
        if (!(r2)) {
          r14 = r8.vendor;
        }
      }
      r37 = r49;
      if (!(!(r37 == r5))) {
        r2 = r13 == r5;
        r8 = void 0;
        if (!(r2)) {
          r8 = r13.defaultEffort;
        }
        r37 = r8;
      }
      r6[46] = r37;
      r2 = r13 === r1;
      r38 = void 0;
      if (!(r2)) {
        if (!(r37 === r1)) {
          r36 = r13.efforts;
          if (!(!(r36 == r5))) {
            r36 = [];
          }
          r10 = r36.find;
          r8 = make29650(r6);
          r10 = Reflect.apply(r10, r36, [r8]);
          r3 = r10 == r5;
          r8 = void 0;
          if (!(r3)) {
            r8 = r10.name;
          }
          if (!(!(r8 == r5))) {
            r8 = r37;
          }
        } else {
          r10 = "host.choice.default";
          r8 = Reflect.apply(r27, r1, [r10]);
        }
        r38 = r8;
      }
      if (!(r2)) {
        r8 = r25[12];
        r8 = Reflect.apply(r28, r1, [r8]);
        r10 = r8.orderEffortsByStrength;
        r8 = r13.defaultEffort;
        if (!(r8 === r1)) {
          r36 = [];
        } else {
          r45 = {key: "provider-default", effort: void 0, label: null};
          r8 = "host.choice.default";
          r8 = Reflect.apply(r27, r1, [r8]);
          r45.label = r8;
          r8 = [];
          r8[0] = r45;
          r36 = r8;
        }
        r8 = [];
        r54 = r8;
        r53 = r36;
        r52 = 0;
        r0 = H.append(r54, r53, r52);
        r51 = r13.efforts;
        if (!(!(r51 == r5))) {
          r51 = [];
        }
        r45 = r51.map;
        r36 = make29651(r1);
        r53 = Reflect.apply(r45, r51, [r36]);
        r54 = r8;
        r52 = r0;
        r0 = H.append(r54, r53, r52);
        r36 = Reflect.apply(r10, r1, [r8]);
      } else {
        r36 = [];
      }
      r8 = r40.useRef;
      r8 = Reflect.apply(r8, r1, [r5]);
      r6[47] = r8;
      r45 = r40.useCallback;
      r8 = H.scope(r6);
      r8[0] = r1;
      r51 = r7.default;
      r10 = make35419(r8);
      r10 = Reflect.apply(r51, r1, [r10]);
      r8[0] = r10;
      r10 = [];
      r10[0] = r44;
      r10[1] = r42;
      r10[2] = r43;
      r10[3] = r48;
      r10[4] = r50;
      r10[5] = r9;
      r10[6] = r41;
      r10[7] = r27;
      r8 = make35420(r8);
      r8 = Reflect.apply(r45, r1, [r8, r10]);
      r6[48] = r8;
      r50 = r40.useEffect;
      r45 = [];
      r45[0] = r12;
      r45[1] = r32;
      r45[2] = r8;
      r45[3] = r41;
      r10 = make29652(r6);
      r10 = Reflect.apply(r50, r1, [r10, r45]);
      r50 = r40.useEffect;
      r45 = [];
      r45[0] = r44;
      r45[1] = r18;
      r45[2] = r48;
      r45[3] = r9;
      r45[4] = r8;
      r45[5] = r41;
      r10 = make29653(r6);
      r10 = Reflect.apply(r50, r1, [r10, r45]);
      r45 = r40.useEffect;
      r10 = [];
      r10[0] = r15;
      r10[1] = r16;
      r10[2] = r46;
      r10[3] = r12;
      r10[4] = r43;
      r10[5] = r18;
      r10[6] = r9;
      r10[7] = r41;
      r9 = make29654(r6);
      r9 = Reflect.apply(r45, r1, [r9, r10]);
      r10 = r40.useCallback;
      r9 = [];
      r9[0] = r44;
      r9[1] = r42;
      r9[2] = r49;
      r9[3] = r15;
      r9[4] = r16;
      r9[5] = r12;
      r9[6] = r43;
      r9[7] = r8;
      r9[8] = r41;
      r8 = make29655(r6);
      r10 = Reflect.apply(r10, r1, [r8, r9]);
      r9 = r40.useRef;
      r8 = globalThis;
      r42 = H.globalValue("Promise");
      r8 = r42.resolve;
      r8 = Reflect.apply(r8, r42, []);
      r8 = Reflect.apply(r9, r1, [r8]);
      r6[49] = r8;
      r42 = r40.useCallback;
      r9 = [];
      r8 = make29656(r6);
      r42 = Reflect.apply(r42, r1, [r8, r9]);
      r6[50] = r42;
      r45 = r40.useCallback;
      r8 = H.scope(r6);
      r8[0] = r1;
      r46 = r7.default;
      r9 = make35424(r8);
      r9 = Reflect.apply(r46, r1, [r9]);
      r8[0] = r9;
      r9 = [];
      r9[0] = r44;
      r9[1] = r11;
      r9[2] = r49;
      r9[3] = r15;
      r9[4] = r16;
      r9[5] = r13;
      r9[6] = r43;
      r9[7] = r24;
      r9[8] = r39;
      r9[9] = r23;
      r9[10] = r26;
      r9[11] = r48;
      r9[12] = r42;
      r9[13] = r47;
      r9[14] = r41;
      r9[15] = r27;
      r8 = make35425(r8);
      r9 = Reflect.apply(r45, r1, [r8, r9]);
      r46 = r40.useCallback;
      r8 = H.scope(r6);
      r8[0] = r1;
      r50 = r7.default;
      r45 = make35426(r8);
      r45 = Reflect.apply(r50, r1, [r45]);
      r8[0] = r45;
      r45 = [];
      r45[0] = r44;
      r45[1] = r11;
      r45[2] = r49;
      r45[3] = r15;
      r45[4] = r16;
      r45[5] = r43;
      r45[6] = r24;
      r45[7] = r23;
      r45[8] = r48;
      r45[9] = r42;
      r45[10] = r47;
      r45[11] = r41;
      r45[12] = r27;
      r8 = make35427(r8);
      r8 = Reflect.apply(r46, r1, [r8, r45]);
      r40 = r40.useCallback;
      r6 = H.scope(r6);
      r6[0] = r1;
      r45 = r7.default;
      r7 = make35428(r6);
      r7 = Reflect.apply(r45, r1, [r7]);
      r6[0] = r7;
      r7 = [];
      r7[0] = r44;
      r7[1] = r16;
      r7[2] = r43;
      r7[3] = r42;
      r7[4] = r41;
      r7[5] = r27;
      r6 = make35429(r6);
      r7 = Reflect.apply(r40, r1, [r6, r7]);
      r6 = {modelLabel: null, effortLabel: null, effectiveEffort: null, effortChoices: null, modelRoutable: null, modelError: null, setModelError: null, modelOpen: null, setModelOpen: null, modelPane: null, setModelPane: null, optionRows: null, modelGroups: null, modelVendors: null, visibleModelGroups: null, routableModelGroups: null, modelVisibility: null, toggleModelHidden: null, modelHydrating: null, modelLoading: null, currentProviderId: null, currentModelId: null, currentVendor: null, currentReasoning: null, loadModels: null, applyHostedSelection: null, openModelPicker: null, pickModel: null, pickEffort: null, pickOption: null};
      r6.modelLabel = r39;
      r6.effortLabel = r38;
      r6.effectiveEffort = r37;
      r6.effortChoices = r36;
      r6.modelRoutable = r35;
      r6.modelError = r34;
      r6.setModelError = r33;
      r6.modelOpen = r32;
      r6.setModelOpen = r31;
      r6.modelPane = r30;
      r6.setModelPane = r29;
      r25 = r25[16];
      r25 = Reflect.apply(r28, r1, [r25]);
      r25 = r25.modelOptionRowsText;
      r25 = Reflect.apply(r25, r1, [r26, r27]);
      r6.optionRows = r25;
      r6.modelGroups = r24;
      r6.modelVendors = r23;
      r6.visibleModelGroups = r22;
      r6.routableModelGroups = r21;
      r6.modelVisibility = r20;
      r6.toggleModelHidden = r19;
      r6.modelHydrating = r18;
      r6.modelLoading = r17;
      r6.currentProviderId = r16;
      r6.currentModelId = r15;
      r6.currentVendor = r14;
      r6.currentReasoning = r13;
      r6.loadModels = r12;
      r6.applyHostedSelection = r11;
      r6.openModelPicker = r10;
      r6.pickModel = r9;
      r6.pickEffort = r8;
      r6.pickOption = r7;
      return r6;
    }, env);
  }

  // F29627
  function make29627(env) {
    return H.capture(function fn29627() {
      const value = env[12];
      value.current = true;
      return make35400(env);
    }, env);
  }

  // F29628
  function make29628(env) {
    return H.capture(function fn29628() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r6 = r3[16];
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.selection;
      }
      r5 = H.scope(null);
      r5[0] = r4;
      if (!(r4)) {
        r7 = r3[4];
        r3 = "misc.model.choose";
        r3 = Reflect.apply(r7, r0, [r3]);
        return r3;
      }
      r2 = r6 == r1;
      r3 = void 0;
      if (!(r2)) {
        r8 = r6.groups;
        r7 = r8.find;
        r6 = make35401(r5);
        r6 = Reflect.apply(r7, r8, [r6]);
        r2 = r6 == r1;
        r3 = void 0;
        if (!(r2)) {
          r7 = r6.models;
          r6 = r7.find;
          r5 = make35402(r5);
          r5 = Reflect.apply(r6, r7, [r5]);
          r1 = r5 == r1;
          r3 = void 0;
          if (!(r1)) {
            r3 = r5.name;
          }
        }
      }
      if (!(r3)) {
        r3 = r4.model;
      }
      return r3;
    }, env);
  }

  // F29629
  function make29629(env) {
    return H.capture(function fn29629() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[16];
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r2.selection;
        r1 = r2.provider;
      }
      if (!(r1)) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F29630
  function make29630(env) {
    return H.capture(function fn29630() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[16];
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r2.selection;
        r1 = r2.model;
      }
      if (!(r1)) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F29631
  function make29631(env) {
    return H.capture(function fn29631() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r6 = r3[16];
      r1 = null;
      r2 = r6 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.selection;
      }
      r5 = H.scope(null);
      r5[0] = r4;
      r3 = void 0;
      if (r4) {
        r2 = r6 == r1;
        r4 = void 0;
        if (!(r2)) {
          r8 = r6.groups;
          r7 = r8.find;
          r6 = make35403(r5);
          r6 = Reflect.apply(r7, r8, [r6]);
          r2 = r6 == r1;
          r4 = void 0;
          if (!(r2)) {
            r7 = r6.models;
            r6 = r7.find;
            r5 = make35404(r5);
            r5 = Reflect.apply(r6, r7, [r5]);
            r1 = r5 == r1;
            r4 = void 0;
            if (!(r1)) {
              r4 = r5.reasoning;
            }
          }
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F29632
  function make29632(env) {
    return H.capture(function fn29632() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[16];
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = r2.selection;
        r1 = r2.reasoningEffort;
      }
      return r1;
    }, env);
  }

  // F29633
  function make29633(env) {
    return H.capture(function fn29633() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[16];
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.groups;
      }
      if (!(r1)) {
        r1 = [];
      }
      return r1;
    }, env);
  }

  // F29634
  function make29634(env) {
    return H.capture(function fn29634() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[16];
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.vendors;
      }
      return r1;
    }, env);
  }

  // F29635
  function make29635(env) {
    return H.capture(function fn29635() {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[16];
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.routableProviders;
      }
      return r1;
    }, env);
  }

  // F29636
  function make29636(env) {
    return H.capture(function fn29636() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_visibleModelGroups = value4.visibleModelGroups;
      const value5 = env[33];
      const value6 = env[38];
      return get_visibleModelGroups(value5, value6);
    }, env);
  }

  // F29637
  function make29637(env) {
    return H.capture(function fn29637() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_filterModelGroupsByVisibility = value4.filterModelGroupsByVisibility;
      const value5 = env[41];
      const value6 = env[40];
      return get_filterModelGroupsByVisibility(value5, value6);
    }, env);
  }

  // F29638
  function make29638(env) {
    return H.capture(function fn29638(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = H.scope(null);
              r5 = arg1;
              r2[0] = r5;
              r4 = arg2;
              r3 = arg3;
              r0 = void 0;
              r9 = void 0;
              if (r3) { block = 240; continue; }
              r6 = r1[40];
              r7 = r6.disabledProviders;
              r6 = r7.includes;
              r6 = Reflect.apply(r6, r7, [r5]);
              if (!r6) { block = 240; continue; }
              r8 = env.p;
              r7 = r8[0];
              r6 = r8[1];
              r6 = r6[9];
              r6 = Reflect.apply(r7, r0, [r6]);
              r10 = r6.setProviderDisabled;
              r6 = r1[0];
              r7 = r6.session;
              r6 = false;
              r6 = Reflect.apply(r10, r0, [r7, r5, r6]);
              r7 = r1[41];
              r6 = r7.find;
              r2 = make35405(r2);
              r7 = Reflect.apply(r6, r7, [r2]);
              r6 = null;
              r10 = r7 == r6;
              r2 = void 0;
              if (r10) { block = 138; continue; }
              r2 = r7.models;
            case 138:
              handler = -1;
              if (!(r2 == r6)) { block = 146; continue; }
              r2 = [];
            case 146:
              handler = -1;
              r7 = r2;
              r6 = H.begin(r7);
            case 152:
              handler = -1;
              r10 = r7;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r0) { block = 238; continue; }
              handler = 231;
              r9 = r10;
              r10 = r10.id;
              if (r10 === r4) { block = 229; continue; }
              r11 = r8[0];
              r10 = r8[1];
              r10 = r10[9];
              r10 = Reflect.apply(r11, r0, [r10]);
              r12 = r10.setModelDisabled;
              r10 = r1[0];
              r16 = r10.session;
              r10 = r9;
              r14 = r10.id;
              r17 = void 0;
              r15 = r5;
              r13 = true;
              r10 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
            case 229:
              handler = 231;
              block = 152; continue;
            case 231:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 238:
              handler = -1;
              return r0;
            case 240:
              handler = -1;
              r2 = env.p;
              r6 = r2[0];
              r2 = r2[1];
              r2 = r2[9];
              r2 = Reflect.apply(r6, r0, [r2]);
              r2 = r2.setModelDisabled;
              r1 = r1[0];
              r16 = r1.session;
              r17 = void 0;
              r15 = r5;
              r14 = r4;
              r13 = r3;
              r1 = Reflect.apply(r2, r17, [r16, r15, r14, r13]);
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

  // F29639
  function make29639(env) {
    return H.capture(function fn29639(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env.p;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[6];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r5 = r1.appModelDefault;
      r1 = env;
      r1 = r1[0];
      r4 = r1.session;
      r7 = Reflect.apply(r5, r0, [r4]);
      if (r7) {
        r6 = arg1;
        r5 = arg2;
        r4 = r2[8];
        r4 = Reflect.apply(r3, r0, [r4]);
        r4 = r4.rememberedDefaultMissing;
        r4 = Reflect.apply(r4, r0, [r7, r6, r5]);
        if (r4) {
          r2 = r2[6];
          r2 = Reflect.apply(r3, r0, [r2]);
          r2 = r2.clearAppModelDefault;
          r1 = r1.session;
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      return r0;
    }, env);
  }

  // F29640
  function make29640(env) {
    return H.capture(function fn29640() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r6 = r4[10];
      r7 = r6.current;
      r5 = r4[6];
      if (!(r7 === r5)) {
        r6.current = r5;
        r6 = r4[7];
        r5 = r6.current;
        r0 = 1;
        r5 = r5 + r0;
        r6.current = r5;
        r5 = r4[8];
        r2 = null;
        r5.current = r2;
        r5 = r4[9];
        r5.current = r2;
        r5 = r4[42];
        r3 = false;
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r3]);
        r5 = r4[20];
        r9 = "";
        r5 = Reflect.apply(r5, r1, [r9]);
        r5 = r4[1];
        if (!(r5)) {
          r5 = env.p;
          r8 = r5[0];
          r7 = r5[1];
          r5 = r7[4];
          r5 = Reflect.apply(r8, r1, [r5]);
          r10 = r5.getModelCatalogCache;
          r6 = r4[0];
          r5 = r6.session;
          r5 = Reflect.apply(r10, r1, [r5]);
          r10 = r7[4];
          r10 = Reflect.apply(r8, r1, [r10]);
          r12 = r10.peekPendingNewSessionModel;
          r11 = r6.session;
          r10 = r4[3];
          r10 = Reflect.apply(r12, r1, [r11, r10]);
          if (!(!(r10 == r2))) {
            r7 = r7[6];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.appModelDefault;
            r6 = r6.session;
            r10 = Reflect.apply(r7, r1, [r6]);
          }
          if (!(!(r10 == r2))) {
            r3 = r5 == r2;
            r6 = void 0;
            if (!(r3)) {
              r6 = r5.current;
            }
            r10 = r6;
          }
          r6 = H.scope(null);
          r6[0] = r10;
          r8 = r4[23];
          r3 = r10 == r2;
          r7 = void 0;
          if (!(r3)) {
            r7 = r10.provider;
          }
          if (!(!(r7 == r2))) {
            r7 = r9;
          }
          r7 = Reflect.apply(r8, r1, [r7]);
          r8 = r4[25];
          r3 = r10 == r2;
          r7 = void 0;
          if (!(r3)) {
            r7 = r10.model;
          }
          if (!(!(r7 == r2))) {
            r7 = r9;
          }
          r7 = Reflect.apply(r8, r1, [r7]);
          r8 = r4[28];
          r3 = r10 == r2;
          r7 = void 0;
          if (!(r3)) {
            r7 = r10.reasoningEffort;
          }
          r7 = Reflect.apply(r8, r1, [r7]);
          r8 = r4[34];
          r3 = r5 == r2;
          r7 = void 0;
          if (!(r3)) {
            r7 = r5.groups;
          }
          if (!(!(r7 == r2))) {
            r7 = [];
          }
          r7 = Reflect.apply(r8, r1, [r7]);
          r8 = r4[37];
          r3 = r5 == r2;
          r7 = void 0;
          if (!(r3)) {
            r7 = r5.vendors;
          }
          r7 = Reflect.apply(r8, r1, [r7]);
          r8 = r4[39];
          r3 = r5 == r2;
          r7 = void 0;
          if (!(r3)) {
            r7 = r5.routableProviders;
          }
          r7 = Reflect.apply(r8, r1, [r7]);
          r3 = r5 == r2;
          r8 = void 0;
          if (!(r3)) {
            r11 = r5.groups;
            r9 = r11.find;
            r7 = make35406(r6);
            r7 = Reflect.apply(r9, r11, [r7]);
            r3 = r7 == r2;
            r8 = void 0;
            if (!(r3)) {
              r9 = r7.models;
              r7 = r9.find;
              r6 = make35407(r6);
              r8 = Reflect.apply(r7, r9, [r6]);
            }
          }
          r7 = r4[21];
          r3 = r8 == r2;
          r6 = void 0;
          if (!(r3)) {
            r6 = r8.name;
          }
          if (!(!(r6 == r2))) {
            r3 = r10 == r2;
            r9 = void 0;
            if (!(r3)) {
              r9 = r10.model;
            }
            r6 = r9;
          }
          if (!(!(r6 == r2))) {
            r10 = r4[4];
            r9 = "misc.model.choose";
            r6 = Reflect.apply(r10, r1, [r9]);
          }
          r6 = Reflect.apply(r7, r1, [r6]);
          r7 = r4[26];
          r3 = r8 == r2;
          r6 = void 0;
          if (!(r3)) {
            r6 = r8.reasoning;
          }
          r6 = Reflect.apply(r7, r1, [r6]);
          r6 = r4[19];
          r6 = Reflect.apply(r6, r1, [r2]);
          r4 = r4[18];
          r2 = !r5;
          r4 = Reflect.apply(r4, r1, [r2]);
        }
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29641
  function make29641(env) {
    return H.capture(function fn29641(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(null);
            r8 = arg1;
            r5[0] = r8;
            r10 = arguments[1];
            r1 = void 0;
            if (!(r10 === r1)) { block = 24; continue; }
            r10 = false;
          case 24:
            if (!r8) { block = 43; continue; }
            r4 = r8.provider;
            if (!r4) { block = 43; continue; }
            r4 = r8.model;
            if (r4) { block = 45; continue; }
          case 43:
            return r1;
          case 45:
            r4 = env;
            r9 = r4[8];
            r6 = r9.current;
            if (r10) { block = 109; continue; }
            if (!r6) { block = 109; continue; }
            r11 = r6.provider;
            r7 = r8.provider;
            if (!(r11 === r7)) { block = 107; continue; }
            r11 = r6.model;
            r7 = r8.model;
            if (!(r11 === r7)) { block = 107; continue; }
            r7 = r6.reasoningEffort;
            r6 = r8.reasoningEffort;
            if (r7 === r6) { block = 109; continue; }
          case 107:
            return r1;
          case 109:
            r6 = env.p;
            r7 = r6[0];
            r6 = r6[1];
            r11 = r6[4];
            r11 = Reflect.apply(r7, r1, [r11]);
            r12 = r11.getModelSelectionMemoryCache;
            r11 = r4[6];
            r14 = Reflect.apply(r12, r1, [r11]);
            if (r10) { block = 230; continue; }
            r2 = null;
            r2 = r14 == r2;
            r10 = void 0;
            if (r2) { block = 163; continue; }
            r10 = r14.pending;
          case 163:
            if (!r10) { block = 230; continue; }
            r10 = r14.selection;
            r12 = r10.provider;
            r10 = r8.provider;
            if (!(r12 === r10)) { block = 228; continue; }
            r10 = r14.selection;
            r12 = r10.model;
            r10 = r8.model;
            if (!(r12 === r10)) { block = 228; continue; }
            r10 = r14.selection;
            r12 = r10.reasoningEffort;
            r10 = r8.reasoningEffort;
            if (r12 === r10) { block = 230; continue; }
          case 228:
            return r1;
          case 230:
            r2 = null;
            r9.current = r2;
            r9 = r4[9];
            r9.current = r8;
            r10 = r4[7];
            r9 = r10.current;
            r0 = 1;
            r9 = r9 + r0;
            r10.current = r9;
            if (!r14) { block = 460; continue; }
            r9 = r6[4];
            r9 = Reflect.apply(r7, r1, [r9]);
            r10 = r9.setModelSelectionMemoryCache;
            r9 = {};
            r19 = r9;
            r18 = r14;
            r12 = H.spread(r19, r18);
            H.own(r9, "selection", r8);
            r3 = false;
            H.own(r9, "pending", r3);
            r9 = Reflect.apply(r10, r1, [r11, r9]);
            r9 = r14.pending;
            if (!r9) { block = 460; continue; }
            r13 = r4[1];
            if (!r13) { block = 460; continue; }
            r9 = r6[4];
            r9 = Reflect.apply(r7, r1, [r9]);
            r12 = r9.saveModelCache;
            r9 = r4[0];
            r11 = r9.session;
            r10 = {groups: null, current: null, routableProviders: null, vendors: null, savedAt: null, pending: false};
            r15 = r14.groups;
            r10.groups = r15;
            r10.current = r8;
            r15 = r14.routableProviders;
            r10.routableProviders = r15;
            r15 = r14.vendors;
            r10.vendors = r15;
            r14 = r14.savedAt;
            r10.savedAt = r14;
            r14 = r6[4];
            r14 = Reflect.apply(r7, r1, [r14]);
            r14 = r14.modelSessionGeneration;
            r9 = r9.session;
            r16 = Reflect.apply(r14, r1, [r9, r13]);
            r20 = void 0;
            r19 = r11;
            r18 = r13;
            r17 = r10;
            r9 = Reflect.apply(r12, r20, [r19, r18, r17, r16]);
          case 460:
            r9 = r4[33];
            r10 = r9.length;
            r0 = 0;
            if (r10 > r0) { block = 530; continue; }
            r6 = r6[4];
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.getModelCatalogCache;
            r6 = r4[0];
            r6 = r6.session;
            r7 = Reflect.apply(r7, r1, [r6]);
            r3 = r7 == r2;
            r6 = void 0;
            if (r3) { block = 519; continue; }
            r6 = r7.groups;
          case 519:
            if (!(r6 == r2)) { block = 527; continue; }
            r6 = [];
          case 527:
            r9 = r6;
          case 530:
            r7 = r4[23];
            r6 = r8.provider;
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r4[25];
            r6 = r8.model;
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r4[28];
            r6 = r8.reasoningEffort;
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r9.find;
            r6 = make35408(r5);
            r6 = Reflect.apply(r7, r9, [r6]);
            r3 = r6 == r2;
            r7 = void 0;
            if (r3) { block = 618; continue; }
            r9 = r6.models;
            r6 = r9.find;
            r5 = make35409(r5);
            r7 = Reflect.apply(r6, r9, [r5]);
          case 618:
            r6 = r4[21];
            r3 = r7 == r2;
            r5 = void 0;
            if (r3) { block = 636; continue; }
            r5 = r7.name;
          case 636:
            if (r5) { block = 644; continue; }
            r5 = r8.model;
          case 644:
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r4[26];
            r2 = r7 == r2;
            r5 = void 0;
            if (r2) { block = 668; continue; }
            r5 = r7.reasoning;
          case 668:
            r5 = Reflect.apply(r6, r1, [r5]);
            r4 = r4[18];
            r2 = false;
            r4 = Reflect.apply(r4, r1, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F29642
  function make29642(env) {
    return H.capture(function fn29642() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = env;
      r3 = H.scope(env);
      r2 = false;
      r3[0] = r2;
      r5 = env.p;
      r9 = r5[0];
      r8 = r5[1];
      r5 = r8[4];
      r0 = void 0;
      r5 = Reflect.apply(r9, r0, [r5]);
      r6 = r5.modelSessionGeneration;
      r7 = r4[0];
      r5 = r7.session;
      r11 = r4[1];
      r5 = Reflect.apply(r6, r0, [r5, r11]);
      r3[1] = r5;
      r5 = r4[7];
      r5 = r5.current;
      r3[2] = r5;
      r6 = make35410(r3);
      r3[3] = r6;
      r5 = r8[4];
      r5 = Reflect.apply(r9, r0, [r5]);
      r5 = r5.getModelSelectionMemoryCache;
      r12 = r4[6];
      r10 = Reflect.apply(r5, r0, [r12]);
      if (r10) {
        r5 = {};
        r15 = r5;
        r14 = r10;
        r13 = H.spread(r15, r14);
        r10 = r10.selection;
        H.own(r5, "current", r10);
        r1 = Reflect.apply(r6, r0, [r5]);
      }
      r5 = r4[15];
      if (r5) {
        r5 = r8[4];
        r5 = Reflect.apply(r9, r0, [r5]);
        r10 = r5.getModelCatalogCache;
        r5 = r7.session;
        r5 = Reflect.apply(r10, r0, [r5]);
        if (r5) {
          r10 = r8[4];
          r10 = Reflect.apply(r9, r0, [r10]);
          r10 = r10.getModelSelectionMemoryCache;
          r10 = Reflect.apply(r10, r0, [r12]);
          if (!(r10)) {
            r1 = Reflect.apply(r6, r0, [r5]);
            r4 = r4[18];
            r4 = Reflect.apply(r4, r0, [r2]);
          }
        }
      }
      r4 = globalThis;
      r6 = H.globalValue("Promise");
      r5 = r6.all;
      r4 = r8[4];
      r4 = Reflect.apply(r9, r0, [r4]);
      r10 = r4.loadModelCache;
      r4 = r7.session;
      r10 = Reflect.apply(r10, r0, [r4, r11]);
      r4 = [];
      r4[0] = r10;
      r10 = r8[4];
      r10 = Reflect.apply(r9, r0, [r10]);
      r11 = r10.loadModelCatalogCache;
      r10 = r7.session;
      r10 = Reflect.apply(r11, r0, [r10]);
      r4[1] = r10;
      r8 = r8[6];
      r8 = Reflect.apply(r9, r0, [r8]);
      r8 = r8.loadAppModelDefault;
      r7 = r7.session;
      r7 = Reflect.apply(r8, r0, [r7]);
      r4[2] = r7;
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.then;
      r4 = make35411(r3);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.finally;
      r4 = make35412(r3);
      r4 = Reflect.apply(r5, r6, [r4]);
      r3 = make35413(r3);
      return r3;
    }, env);
  }

  // F29643
  function make29643(env) {
    return H.capture(function fn29643() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_hydrateModelEffortPrefs = value4.hydrateModelEffortPrefs;
      const value5 = env[0];
      const get_session = value5.session;
      get_hydrateModelEffortPrefs(get_session);
      return void 0;
    }, env);
  }

  // F29644
  function make29644(env) {
    return H.capture(function fn29644() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      const value3 = arguments[2];
      scope[2] = value3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value4 = H.generator(make35414(scope));
      const get_next = value4.next;
      Reflect.apply(get_next, value4, []);
      return value4;
    }, env);
  }

  // F29645
  function make29645(env) {
    return H.capture(function fn29645(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(null);
      r7 = arg1;
      r3[0] = r7;
      r6 = r7.groups;
      r5 = r6.find;
      r4 = make35415(r3);
      r4 = Reflect.apply(r5, r6, [r4]);
      r1 = null;
      r2 = r4 == r1;
      r0 = void 0;
      r6 = void 0;
      if (!(r2)) {
        r5 = r4.models;
        r4 = r5.find;
        r3 = make35416(r3);
        r6 = Reflect.apply(r4, r5, [r3]);
      }
      r3 = env;
      r5 = r3[34];
      r4 = r7.groups;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r3[37];
      r4 = r7.vendors;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r3[39];
      r4 = r7.routableProviders;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r3[23];
      r4 = r7.current;
      r4 = r4.provider;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r3[25];
      r4 = r7.current;
      r4 = r4.model;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r3[28];
      r4 = r7.current;
      r4 = r4.reasoningEffort;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r3[21];
      r2 = r6 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.name;
      }
      if (!(r4)) {
        r7 = r7.current;
        r4 = r7.model;
      }
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r3[26];
      r1 = r6 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r6.reasoning;
      }
      r4 = Reflect.apply(r5, r0, [r4]);
      r3 = r3[19];
      r1 = true;
      r3 = Reflect.apply(r3, r0, [r1]);
      return r0;
    }, env);
  }

  // F29646
  function make29646(env) {
    return H.capture(function fn29646() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[1];
      r0 = void 0;
      if (!(r2)) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[6];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.subscribeAppModelDefault;
        r2 = r1[0];
        r2 = r2.session;
        r1 = make35417(r1);
        r1 = Reflect.apply(r3, r0, [r2, r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F29647
  function make29647(env) {
    return H.capture(function fn29647() {
      return make35418(env);
    }, env);
  }

  // F29648
  function make29648(env) {
    return H.capture(function fn29648(arg1) {
      const get_id = arg1.id;
      const value = env[22];
      return get_id === value;
    }, env);
  }

  // F29649
  function make29649(env) {
    return H.capture(function fn29649(arg1) {
      const get_id = arg1.id;
      const value = env[24];
      return get_id === value;
    }, env);
  }

  // F29650
  function make29650(env) {
    return H.capture(function fn29650(arg1) {
      const get_id = arg1.id;
      const value = env[46];
      return get_id === value;
    }, env);
  }

  // F29651
  function make29651(env) {
    return H.capture(function fn29651(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = {key: null, effort: null, label: null};
      r4 = r3.id;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "effort:";
      r1 = Reflect.apply(r2, r1, [r4]);
      r0.key = r1;
      r1 = r3.id;
      r0.effort = r1;
      r1 = r3.name;
      r0.label = r1;
      r1 = r3.description;
      if (!(r1)) {
        r1 = {};
      } else {
        r2 = {description: null};
        r3 = r3.description;
        r2.description = r3;
        r1 = r2;
      }
      r6 = r0;
      r5 = r1;
      r1 = H.spread(r6, r5);
      return r0;
    }, env);
  }

  // F29652
  function make29652(env) {
    return H.capture(function fn29652() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_subscribeCatalogChanged = value4.subscribeCatalogChanged;
      const value5 = make35421(env);
      return get_subscribeCatalogChanged(value5);
    }, env);
  }

  // F29653
  function make29653(env) {
    return H.capture(function fn29653() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      if (!(r3)) {
        r3 = r2[2];
        if (!(r3)) {
          r3 = r2[17];
          r0 = void 0;
          if (!(r3)) {
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[4];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.getModelCatalogCache;
            r3 = r2[0];
            r3 = r3.session;
            r3 = Reflect.apply(r4, r0, [r3]);
            if (!(r3)) {
              r2 = r2[48];
              r1 = true;
              r2 = Reflect.apply(r2, r0, [r1]);
              return r0;
            }
            return r0;
          }
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29654
  function make29654(env) {
    return H.capture(function fn29654() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[1];
            if (!r3) { block = 110; continue; }
            r3 = r2[15];
            if (r3) { block = 110; continue; }
            r3 = r2[2];
            if (r3) { block = 110; continue; }
            r3 = r2[17];
            if (r3) { block = 106; continue; }
            r3 = r2[22];
            if (!r3) { block = 45; continue; }
            r3 = r2[24];
            if (r3) { block = 102; continue; }
          case 45:
            r3 = env.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[4];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.getModelSelectionMemoryCache;
            r3 = r2[6];
            r3 = Reflect.apply(r4, r0, [r3]);
            if (r3) { block = 100; continue; }
            r2 = r2[44];
            r1 = true;
            r2 = Reflect.apply(r2, r0, [r1, r1, r1]);
            return r0;
          case 100:
            return r0;
          case 102:
            r0 = void 0;
            return r0;
          case 106:
            r0 = void 0;
            return r0;
          case 110:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29655
  function make29655(env) {
    return H.capture(function fn29655() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r5 = env;
      r7 = r5[31];
      r6 = "root";
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r5[30];
      r3 = true;
      r6 = Reflect.apply(r6, r1, [r3]);
      r6 = env.p;
      r8 = r6[0];
      r7 = r6[1];
      r6 = r7[4];
      r6 = Reflect.apply(r8, r1, [r6]);
      r9 = r6.getModelSelectionMemoryCache;
      r6 = r5[6];
      r6 = Reflect.apply(r9, r1, [r6]);
      r2 = null;
      r9 = r6;
      if (!(!(r9 == r2))) {
        r7 = r7[4];
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = r7.getModelCatalogCache;
        r7 = r5[0];
        r7 = r7.session;
        r9 = Reflect.apply(r8, r1, [r7]);
      }
      r4 = r9 == r2;
      r10 = void 0;
      if (!(r4)) {
        r10 = r9.groups;
      }
      if (!(!(r10 == r2))) {
        r10 = [];
      }
      if (!(r6)) {
        r12 = r5[22];
        r8 = void 0;
        if (r12) {
          r11 = r5[24];
          r8 = void 0;
          if (r11) {
            r7 = {provider: null, model: null};
            r7.provider = r12;
            r7.model = r11;
            r13 = r5[27];
            if (!(r13)) {
              r11 = {};
            } else {
              r12 = {reasoningEffort: null};
              r12.reasoningEffort = r13;
              r11 = r12;
            }
            r15 = r7;
            r14 = r11;
            r11 = H.spread(r15, r14);
            r8 = r7;
          }
        }
      } else {
        r8 = r6.selection;
      }
      r6 = r10.length;
      r0 = 0;
      if (!(!(r6 > r0))) {
        if (r8) {
          r7 = r5[45];
          r6 = {groups: null, current: null, vendors: null, routableProviders: null};
          r6.groups = r10;
          r6.current = r8;
          r4 = r9 == r2;
          r8 = void 0;
          if (!(r4)) {
            r8 = r9.vendors;
          }
          r6.vendors = r8;
          r2 = r9 == r2;
          r8 = void 0;
          if (!(r2)) {
            r8 = r9.routableProviders;
          }
          r6.routableProviders = r8;
          r6 = Reflect.apply(r7, r1, [r6]);
        }
      }
      r6 = r5[1];
      if (!(r6)) {
        r6 = r5[48];
        r6 = Reflect.apply(r6, r1, [r3]);
      } else {
        r5 = r5[44];
        r5 = Reflect.apply(r5, r1, [r3, r3]);
      }
      return r1;
    }, env);
  }

  // F29656
  function make29656(env) {
    return H.capture(function fn29656(arg1) {
      const value = env[49];
      const get_current = value.current;
      const get_catch = get_current.catch;
      const value2 = make35422(void 0);
      const value3 = Reflect.apply(get_catch, get_current, [value2]);
      const get_then = value3.then;
      const value4 = Reflect.apply(get_then, value3, [arg1]);
      const get_catch2 = value4.catch;
      const value5 = make35423(void 0);
      const value6 = Reflect.apply(get_catch2, value4, [value5]);
      value.current = value6;
      return value4;
    }, env);
  }

  // F35400
  function make35400(env) {
    return H.capture(function fn35400() {
      const value = env[12];
      value.current = false;
      return void 0;
    }, env);
  }

  // F35401
  function make35401(env) {
    return H.capture(function fn35401(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_provider = value.provider;
      return get_id === get_provider;
    }, env);
  }

  // F35402
  function make35402(env) {
    return H.capture(function fn35402(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  // F35403
  function make35403(env) {
    return H.capture(function fn35403(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_provider = value.provider;
      return get_id === get_provider;
    }, env);
  }

  // F35404
  function make35404(env) {
    return H.capture(function fn35404(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  // F35405
  function make35405(env) {
    return H.capture(function fn35405(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F35406
  function make35406(env) {
    return H.capture(function fn35406(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.id;
      r1 = env;
      r3 = r1[0];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r3.provider;
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F35407
  function make35407(env) {
    return H.capture(function fn35407(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.id;
      r1 = env;
      r3 = r1[0];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r3.model;
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F35408
  function make35408(env) {
    return H.capture(function fn35408(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_provider = value.provider;
      return get_id === get_provider;
    }, env);
  }

  // F35409
  function make35409(env) {
    return H.capture(function fn35409(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  // F35410 · applyCached
  function make35410(env) {
    return H.capture(function applyCached(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(null);
      r6 = arg1;
      r4[0] = r6;
      r3 = env;
      r7 = r3[2];
      r3 = env.p;
      r5 = r3[7];
      r5 = r5.current;
      if (!(!(r7 === r5))) {
        r5 = r3[9];
        r5 = r5.current;
        if (!(r5)) {
          r5 = r3[1];
          r0 = void 0;
          r7 = void 0;
          if (!(r5)) {
            r5 = env.p.p;
            r8 = r5[0];
            r5 = r5[1];
            r5 = r5[4];
            r5 = Reflect.apply(r8, r0, [r5]);
            r9 = r5.peekPendingNewSessionModel;
            r5 = r3[0];
            r8 = r5.session;
            r5 = r3[3];
            r7 = Reflect.apply(r9, r0, [r8, r5]);
          }
          r5 = r3[15];
          if (!(r5)) {
            r5 = r6.current;
          } else {
            r1 = null;
            if (!(!(r7 == r1))) {
              r8 = env.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r0, [r8]);
              r9 = r8.appModelDefault;
              r8 = r3[0];
              r8 = r8.session;
              r7 = Reflect.apply(r9, r0, [r8]);
            }
            if (!(!(r7 == r1))) {
              r7 = r6.current;
            }
            r5 = r7;
          }
          if (!(r5)) {
            r8 = r3[34];
            r7 = r6.groups;
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r3[37];
            r7 = r6.vendors;
            r7 = Reflect.apply(r8, r0, [r7]);
            r8 = r3[39];
            r7 = r6.routableProviders;
            r7 = Reflect.apply(r8, r0, [r7]);
            return r0;
          }
          r7 = {};
          r11 = r7;
          r10 = r6;
          r6 = H.spread(r11, r10);
          H.own(r7, "current", r5);
          r4[0] = r7;
          r8 = r7.groups;
          r6 = r8.find;
          r5 = make37924(r4);
          r5 = Reflect.apply(r6, r8, [r5]);
          r1 = null;
          r2 = r5 == r1;
          r6 = void 0;
          if (!(r2)) {
            r8 = r5.models;
            r5 = r8.find;
            r4 = make37925(r4);
            r6 = Reflect.apply(r5, r8, [r4]);
          }
          r5 = r3[34];
          r4 = r7.groups;
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r3[37];
          r4 = r7.vendors;
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r3[39];
          r4 = r7.routableProviders;
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r3[23];
          r4 = r7.current;
          r4 = r4.provider;
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r3[25];
          r4 = r7.current;
          r4 = r4.model;
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r3[28];
          r4 = r7.current;
          r4 = r4.reasoningEffort;
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r3[21];
          r2 = r6 == r1;
          r4 = void 0;
          if (!(r2)) {
            r4 = r6.name;
          }
          if (!(r4)) {
            r7 = r7.current;
            r4 = r7.model;
          }
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r3[26];
          r1 = r6 == r1;
          r4 = void 0;
          if (!(r1)) {
            r4 = r6.reasoning;
          }
          r4 = Reflect.apply(r5, r0, [r4]);
          r3 = r3[19];
          r1 = true;
          r3 = Reflect.apply(r3, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35411
  function make35411(env) {
    return H.capture(function fn35411(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r4 = r3;
      r0 = void 0;
      r1 = r4 === r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r6;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r0;
        r13 = void 0;
        r1 = r2;
        if (!(r2)) {
          r13 = r5;
          r1 = r2;
        }
      }
      if (!(r1)) {
        H.close(r3, false);
      }
      r3 = env;
      r1 = r3[0];
      if (!(r1)) {
        r6 = r3[2];
        r10 = env.p;
        r5 = r10[7];
        r5 = r5.current;
        if (!(!(r6 === r5))) {
          r5 = r10[9];
          r5 = r5.current;
          if (!(r5)) {
            r5 = env.p.p;
            r6 = r5[0];
            r5 = r5[1];
            r7 = r5[4];
            r7 = Reflect.apply(r6, r0, [r7]);
            r12 = r7.isModelSessionGenerationCurrent;
            r8 = r10[0];
            r11 = r8.session;
            r9 = r10[1];
            r7 = r3[1];
            r7 = Reflect.apply(r12, r0, [r11, r9, r7]);
            if (r7) {
              r7 = r5[4];
              r7 = Reflect.apply(r6, r0, [r7]);
              r12 = r7.peekPendingNewSessionModel;
              r11 = r8.session;
              r7 = r10[3];
              r15 = Reflect.apply(r12, r0, [r11, r7]);
              r7 = null;
              if (!(!(r15 == r7))) {
                r11 = r5[6];
                r11 = Reflect.apply(r6, r0, [r11]);
                r11 = r11.appModelDefault;
                r8 = r8.session;
                r15 = Reflect.apply(r11, r0, [r8]);
              }
              if (!(!(r15 == r7))) {
                r11 = r10[15];
                r8 = void 0;
                if (r11) {
                  r1 = r13 == r7;
                  r11 = void 0;
                  if (!(r1)) {
                    r11 = r13.current;
                  }
                  r8 = r11;
                }
                r15 = r8;
              }
              r8 = r10[15];
              if (r8) {
                if (!(r13)) {
                  r7 = null;
                  if (r15) {
                    r11 = {groups: null, current: null, savedAt: 0};
                    r12 = [];
                    r11.groups = r12;
                    r11.current = r15;
                    r7 = r11;
                  }
                } else {
                  r11 = {};
                  r18 = r11;
                  r17 = r13;
                  r12 = H.spread(r18, r17);
                  if (!(r15)) {
                    r12 = {};
                  } else {
                    r14 = {current: null};
                    r14.current = r15;
                    r12 = r14;
                  }
                  r18 = r11;
                  r17 = r12;
                  r12 = H.spread(r18, r17);
                  r7 = r11;
                }
                r4 = r7;
              }
              if (r4) {
                r7 = r5[4];
                r7 = Reflect.apply(r6, r0, [r7]);
                r11 = r7.getModelSelectionMemoryCache;
                r7 = r10[6];
                r11 = Reflect.apply(r11, r0, [r7]);
                if (!(r11)) {
                  if (r13) {
                    r11 = r5[4];
                    r11 = Reflect.apply(r6, r0, [r11]);
                    r12 = r11.setModelCatalogMemoryCache;
                    r11 = r10[5];
                    r10 = {selection: null, groups: null, routableProviders: null, vendors: null, savedAt: null};
                    r14 = r13.current;
                    r10.selection = r14;
                    r14 = r13.groups;
                    r10.groups = r14;
                    r14 = r13.routableProviders;
                    r10.routableProviders = r14;
                    r14 = r13.vendors;
                    r10.vendors = r14;
                    r13 = r13.savedAt;
                    r10.savedAt = r13;
                    r10 = Reflect.apply(r12, r0, [r11, r10]);
                  }
                  if (r9) {
                    if (!(r8)) {
                      r5 = r5[4];
                      r5 = Reflect.apply(r6, r0, [r5]);
                      r6 = r5.setModelSelectionMemoryCache;
                      r5 = {selection: null, groups: null, routableProviders: null, vendors: null, savedAt: null};
                      r8 = r4.current;
                      r5.selection = r8;
                      r8 = r4.groups;
                      r5.groups = r8;
                      r8 = r4.routableProviders;
                      r5.routableProviders = r8;
                      r8 = r4.vendors;
                      r5.vendors = r8;
                      r8 = r4.savedAt;
                      r5.savedAt = r8;
                      r8 = r4.pending;
                      if (!(!(r8 === r0))) {
                        r8 = {};
                      } else {
                        r9 = {pending: null};
                        r10 = r4.pending;
                        r9.pending = r10;
                        r8 = r9;
                      }
                      r18 = r5;
                      r17 = r8;
                      r8 = H.spread(r18, r17);
                      r5 = Reflect.apply(r6, r0, [r7, r5]);
                    }
                  }
                  r3 = r3[3];
                  r1 = Reflect.apply(r3, r0, [r4]);
                  return r0;
                }
              }
              return r0;
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F35412
  function make35412(env) {
    return H.capture(function fn35412() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r2 = env.p;
        r2 = r2[18];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35413
  function make35413(env) {
    return H.capture(function fn35413() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F35414 · ?anon_0_
  function make35414(env) {
    return H.capture(function fn35414() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1783; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r9 = true;
              r8 = env.p;
              if (r13 === r7) { block = 1749; continue; }
            case 51:
              handler = 1714;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 1548; continue; }
              if (r5 === r13) { block = 801; continue; }
              if (r4 === r13) { block = 576; continue; }
              if (r3 === r5) { block = 567; continue; }
              if (r3 === r4) { block = 332; continue; }
              r1[6] = r12;
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r16 = r14.modelRefreshInFlight;
              r15 = r16.get;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[10];
              if (!(r14 === r13)) { block = 207; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.modelRefreshInFlight;
              r14 = r15.delete;
              r13 = r13[3];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 207:
              handler = 1714;
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r16 = r14.modelFreshRefreshInFlight;
              r15 = r16.get;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[10];
              if (!(r14 === r13)) { block = 313; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.modelFreshRefreshInFlight;
              r14 = r15.delete;
              r13 = r13[3];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 313:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 332:
              handler = 1714;
              r1[6] = r12;
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r16 = r14.modelRefreshInFlight;
              r15 = r16.get;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[10];
              if (!(r14 === r13)) { block = 442; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.modelRefreshInFlight;
              r14 = r15.delete;
              r13 = r13[3];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 442:
              handler = 1714;
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r16 = r14.modelFreshRefreshInFlight;
              r15 = r16.get;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[10];
              if (!(r14 === r13)) { block = 548; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.modelFreshRefreshInFlight;
              r14 = r15.delete;
              r13 = r13[3];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 548:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 567:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 576:
              handler = 1714;
              r14 = r1[3];
              r15 = r1[4];
              r13 = r1[5];
              r6 = r13;
              r1[6] = r12;
              r15 = r15.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[4];
              r15 = Reflect.apply(r16, r11, [r15]);
              r17 = r15.modelRefreshInFlight;
              r16 = r17.get;
              r15 = r14[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14[10];
              if (!(r15 === r14)) { block = 693; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[4];
              r15 = Reflect.apply(r16, r11, [r15]);
              r16 = r15.modelRefreshInFlight;
              r15 = r16.delete;
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 693:
              handler = 1714;
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[4];
              r15 = Reflect.apply(r16, r11, [r15]);
              r17 = r15.modelFreshRefreshInFlight;
              r16 = r17.get;
              r15 = r14[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14[10];
              if (!(r15 === r14)) { block = 799; continue; }
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[4];
              r15 = Reflect.apply(r16, r11, [r15]);
              r16 = r15.modelFreshRefreshInFlight;
              r15 = r16.delete;
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
            case 799:
              handler = 1714;
              throw r13;
            case 801:
              handler = 1714;
              if (r3 === r5) { block = 1539; continue; }
              if (r3 === r4) { block = 1520; continue; }
              r13 = r1[4];
              r14 = r13[2];
              if (r14) { block = 1501; continue; }
              r14 = r13[1];
              if (!r14) { block = 1482; continue; }
              r14 = r13.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.isModelSessionArchived;
              r14 = r13[0];
              r14 = r14.session;
              r13 = r13[1];
              r13 = Reflect.apply(r15, r11, [r14, r13]);
              if (r13) { block = 1482; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r15 = r14[6];
              r13[3] = r15;
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.getModelSelectionMemoryCache;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r11, [r14]);
              r13[4] = r14;
              r13 = r13[0];
              if (r13) { block = 1014; continue; }
              r13 = r1[3];
              r14 = r13[4];
              if (!r14) { block = 1014; continue; }
              r14 = r1[4];
              r14 = r14.p;
              r14 = r14[5];
              r13 = r13[4];
              r13 = r13.savedAt;
              r13 = Reflect.apply(r14, r11, [r13]);
              if (!r13) { block = 1014; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 1014:
              handler = 1714;
              r13 = r1[3];
              r15 = r13[0];
              r14 = r1[4];
              r14 = r14.p;
              r16 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r16, r11, [r14]);
              if (r15) { block = 1108; continue; }
              r17 = r14.modelRefreshInFlight;
              r16 = r17.get;
              r15 = r13[3];
              r15 = Reflect.apply(r16, r17, [r15]);
              r13[6] = r15;
              r15 = r13[6];
              if (!r15) { block = 1142; continue; }
              r15 = r1[3];
              r16 = r15[6];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 1108:
              handler = 1714;
              r16 = r14.modelFreshRefreshInFlight;
              r15 = r16.get;
              r14 = r13[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13[5] = r14;
              r13 = r13[5];
              if (r13) { block = 1455; continue; }
            case 1142:
              handler = 1714;
              r13 = r1[3];
              r15 = r1[4];
              r14 = r15.p;
              r17 = r14[0];
              r16 = r14[1];
              r16 = r16[4];
              r16 = Reflect.apply(r17, r11, [r16]);
              r18 = r16.modelSessionGeneration;
              r16 = r15[0];
              r17 = r16.session;
              r16 = r15[1];
              r16 = Reflect.apply(r18, r11, [r17, r16]);
              r13[7] = r16;
              r17 = r14[0];
              r16 = r14[1];
              r16 = r16[4];
              r16 = Reflect.apply(r17, r11, [r16]);
              r17 = r16.modelCatalogGeneration;
              r16 = r15[0];
              r16 = r16.session;
              r16 = Reflect.apply(r17, r11, [r16]);
              r13[8] = r16;
              r17 = r14[0];
              r16 = r14[1];
              r16 = r16[4];
              r16 = Reflect.apply(r17, r11, [r16]);
              r17 = r16.beginModelRequest;
              r16 = r13[3];
              r16 = Reflect.apply(r17, r11, [r16]);
              r13[9] = r16;
              r15 = r15[42];
              r15 = Reflect.apply(r15, r11, [r9]);
              r15 = r14[2];
              r16 = r15.default;
              r15 = make37926(r13);
              r15 = Reflect.apply(r16, r11, [r15]);
              r15 = Reflect.apply(r15, r11, []);
              r13[10] = r15;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r17 = r14.modelRefreshInFlight;
              r16 = r17.set;
              r15 = r13[3];
              r14 = r13[10];
              r14 = Reflect.apply(r16, r17, [r15, r14]);
              r13 = r13[0];
              if (!r13) { block = 1416; continue; }
              r13 = r1[3];
              r14 = r1[4];
              r14 = r14.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r11, [r14]);
              r16 = r14.modelFreshRefreshInFlight;
              r15 = r16.set;
              r14 = r13[3];
              r13 = r13[10];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
            case 1416:
              handler = 1714;
              r13 = r1[3];
              r1[6] = r5;
              r14 = r13[10];
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 1455:
              handler = 1714;
              r13 = r1[3];
              r14 = r13[5];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 1482:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 1501:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 1520:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 1539:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1548:
              handler = 1714;
              if (r3 === r5) { block = 1705; continue; }
              if (r3 === r4) { block = 1686; continue; }
              r1[4] = r8;
              r13 = H.scope(r8);
              r1[3] = r13;
              r13[0] = r11;
              r13[1] = r11;
              r13[2] = r11;
              r14 = r1[0];
              if (!(r14 === r11)) { block = 1599; continue; }
              r14 = false;
            case 1599:
              handler = 1714;
              r13[0] = r14;
              r14 = r1[1];
              if (!(r14 === r11)) { block = 1613; continue; }
              r14 = true;
            case 1613:
              handler = 1714;
              r13[1] = r14;
              r14 = r1[2];
              if (!(r14 === r11)) { block = 1627; continue; }
              r14 = false;
            case 1627:
              handler = 1714;
              r13[2] = r14;
              r13[3] = r11;
              r13[4] = r11;
              r13[5] = r11;
              r13[6] = r11;
              r13[7] = r11;
              r13[8] = r11;
              r13[9] = r11;
              r13[10] = r11;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r13 = {value: void 0, done: false};
              return r13;
            case 1686:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 1705:
              handler = 1714;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1714:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 1740; continue; }
              r1[7] = r4;
              block = 51; continue;
            case 1740:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1749:
              handler = -1;
              if (r3 === r5) { block = 1781; continue; }
              if (r3 === r4) { block = 1769; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1769:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1781:
              handler = -1;
              throw r0;
            case 1783:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35415
  function make35415(env) {
    return H.capture(function fn35415(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_current = value.current;
      const get_provider = get_current.provider;
      return get_id === get_provider;
    }, env);
  }

  // F35416
  function make35416(env) {
    return H.capture(function fn35416(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_current = value.current;
      const get_model = get_current.model;
      return get_id === get_model;
    }, env);
  }

  // F35417
  function make35417(env) {
    return H.capture(function fn35417() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = env.p;
      r8 = r5[0];
      r7 = r5[1];
      r5 = r7[4];
      r1 = void 0;
      r5 = Reflect.apply(r8, r1, [r5]);
      r10 = r5.peekPendingNewSessionModel;
      r5 = r4[0];
      r9 = r5.session;
      r6 = r4[3];
      r6 = Reflect.apply(r10, r1, [r9, r6]);
      if (!(r6)) {
        r6 = r7[6];
        r6 = Reflect.apply(r8, r1, [r6]);
        r9 = r6.appModelDefault;
        r6 = r5.session;
        r6 = Reflect.apply(r9, r1, [r6]);
        if (!(r6)) {
          return r1;
        }
        r10 = r4[7];
        r9 = r10.current;
        r0 = 1;
        r9 = r9 + r0;
        r10.current = r9;
        r7 = r7[4];
        r7 = Reflect.apply(r8, r1, [r7]);
        r7 = r7.getModelCatalogCache;
        r5 = r5.session;
        r7 = Reflect.apply(r7, r1, [r5]);
        r5 = r4[45];
        r4 = r4[35];
        r8 = r4.current;
        r8 = r8.length;
        r0 = 0;
        if (!(r8 > r0)) {
          r2 = null;
          r3 = r7 == r2;
          r8 = void 0;
          if (!(r3)) {
            r8 = r7.groups;
          }
          if (!(!(r8 == r2))) {
            r8 = [];
          }
        } else {
          r8 = r4.current;
        }
        r4 = {groups: null, current: null, vendors: null, routableProviders: null};
        r4.groups = r8;
        r4.current = r6;
        r2 = null;
        r3 = r7 == r2;
        r6 = void 0;
        if (!(r3)) {
          r6 = r7.vendors;
        }
        r4.vendors = r6;
        r2 = r7 == r2;
        r6 = void 0;
        if (!(r2)) {
          r6 = r7.routableProviders;
        }
        r4.routableProviders = r6;
        r4 = Reflect.apply(r5, r1, [r4]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F35418
  function make35418(env) {
    return H.capture(function fn35418() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[13];
      r2 = r1.current;
      if (r2) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1.current;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = null;
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35419
  function make35419(env) {
    return H.capture(function fn35419(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37927(scope));
    }, env);
  }

  // F35420
  function make35420(env) {
    return H.capture(function fn35420(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F35421
  function make35421(env) {
    return H.capture(function fn35421(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.includes;
            r2 = "models";
            r2 = Reflect.apply(r3, r4, [r2]);
            if (!r2) { block = 30; continue; }
            r2 = env;
            r3 = r2[29];
            if (r3) { block = 34; continue; }
          case 30:
            r1 = void 0;
            return r1;
          case 34:
            r3 = r2[1];
            if (r3) { block = 56; continue; }
            r3 = r2[48];
            r0 = true;
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r0]);
            block = 71; continue;
          case 56:
            r2 = r2[44];
            r0 = true;
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r0, r0, r0]);
          case 71:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F35422
  function make35422(env) {
    return H.capture(function fn35422() {
      return void 0;
    }, env);
  }

  // F35423
  function make35423(env) {
    return H.capture(function fn35423() {
      return void 0;
    }, env);
  }

  // F35424
  function make35424(env) {
    return H.capture(function fn35424(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make37928(scope));
    }, env);
  }

  // F35425
  function make35425(env) {
    return H.capture(function fn35425(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F35426
  function make35426(env) {
    return H.capture(function fn35426(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[6] = 0;
      scope[7] = 0;
      const value2 = H.generator(make37929(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F35427
  function make35427(env) {
    return H.capture(function fn35427(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F35428
  function make35428(env) {
    return H.capture(function fn35428(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37930(scope));
    }, env);
  }

  // F35429
  function make35429(env) {
    return H.capture(function fn35429(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F37924
  function make37924(env) {
    return H.capture(function fn37924(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_current = value.current;
      const get_provider = get_current.provider;
      return get_id === get_provider;
    }, env);
  }

  // F37925
  function make37925(env) {
    return H.capture(function fn37925(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_current = value.current;
      const get_model = get_current.model;
      return get_id === get_model;
    }, env);
  }

  // F37926
  function make37926(env) {
    return H.capture(function fn37926() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38765(scope));
    }, env);
  }

  // F37927 · ?anon_0_
  function make37927(env) {
    return H.capture(function fn37927(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 798; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = null;
              r12 = globalThis;
              r11 = ":";
              r10 = "";
              r9 = env.p;
              r8 = r9.p;
              if (r16 === r7) { block = 764; continue; }
            case 65:
              handler = 729;
              r2 = r4;
              r1[6] = r4;
              r16 = r1[5];
              if (r15 === r16) { block = 355; continue; }
              if (r5 === r16) { block = 280; continue; }
              if (r3 === r5) { block = 271; continue; }
              if (r3 === r4) { block = 186; continue; }
              r1[4] = r15;
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[47];
              r16 = r16.current;
              r18 = r16 == r13;
              r17 = void 0;
              if (r18) { block = 137; continue; }
              r17 = r16.promise;
            case 137:
              handler = 729;
              r16 = r1[1];
              r16 = r16[4];
              if (!(r17 === r16)) { block = 167; continue; }
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[47];
              r16.current = r13;
            case 167:
              handler = 729;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 186:
              handler = 729;
              r1[4] = r15;
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[47];
              r16 = r16.current;
              r18 = r16 == r13;
              r17 = void 0;
              if (r18) { block = 222; continue; }
              r17 = r16.promise;
            case 222:
              handler = 729;
              r16 = r1[1];
              r16 = r16[4];
              if (!(r17 === r16)) { block = 252; continue; }
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[47];
              r16.current = r13;
            case 252:
              handler = 729;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 271:
              handler = 729;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 280:
              handler = 729;
              r17 = r1[2];
              r16 = r1[3];
              r6 = r16;
              r1[4] = r15;
              r17 = r17.p;
              r17 = r17[47];
              r17 = r17.current;
              r19 = r17 == r13;
              r18 = void 0;
              if (r19) { block = 323; continue; }
              r18 = r17.promise;
            case 323:
              handler = 729;
              r17 = r1[1];
              r17 = r17[4];
              if (!(r18 === r17)) { block = 353; continue; }
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[47];
              r17.current = r13;
            case 353:
              handler = 729;
              throw r16;
            case 355:
              handler = 729;
              if (r3 === r5) { block = 720; continue; }
              if (r3 === r4) { block = 701; continue; }
              r1[2] = r9;
              r16 = H.scope(r8);
              r1[1] = r16;
              r17 = r1[0];
              r16[0] = r17;
              r16[1] = r14;
              r16[2] = r14;
              r16[3] = r14;
              r16[4] = r14;
              r17 = r8[2];
              if (r17) { block = 682; continue; }
              r17 = r9.p.p;
              r21 = r17[0];
              r20 = r17[1];
              r18 = r20[4];
              r18 = Reflect.apply(r21, r14, [r18]);
              r22 = r18.modelCatalogGeneration;
              r18 = r8[0];
              r19 = r18.session;
              r23 = Reflect.apply(r22, r14, [r19]);
              r16[1] = r23;
              r22 = r8[6];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r10, [r22, r11, r23]);
              r22 = r8[47];
              r23 = r22.current;
              r24 = r23 == r13;
              r22 = void 0;
              if (r24) { block = 508; continue; }
              r22 = r23.key;
            case 508:
              handler = 729;
              if (r22 === r19) { block = 648; continue; }
              r22 = r8[7];
              r22 = r22.current;
              r16[2] = r22;
              r20 = r20[4];
              r20 = Reflect.apply(r21, r14, [r20]);
              r21 = r20.modelSessionGeneration;
              r20 = r18.session;
              r18 = r8[1];
              r18 = Reflect.apply(r21, r14, [r20, r18]);
              r16[3] = r18;
              r16[4] = r13;
              r17 = r17[2];
              r18 = r17.default;
              r17 = make38766(r16);
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = Reflect.apply(r17, r14, []);
              r16[4] = r17;
              r18 = r8[47];
              r16 = {key: null, promise: null};
              r16.key = r19;
              r16.promise = r17;
              r18.current = r16;
              r1[4] = r5;
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 648:
              handler = 729;
              r16 = r8[47];
              r16 = r16.current;
              r17 = r16.promise;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 682:
              handler = 729;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 701:
              handler = 729;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 720:
              handler = 729;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 729:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[3] = r16;
              r16 = r1[4];
              if (r15 === r16) { block = 755; continue; }
              r1[5] = r5;
              block = 65; continue;
            case 755:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 764:
              handler = -1;
              if (r3 === r5) { block = 796; continue; }
              if (r3 === r4) { block = 784; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 784:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 796:
              handler = -1;
              throw r0;
            case 798:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37928 · ?anon_0_
  function make37928(env) {
    return H.capture(function fn37928(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1664; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1627; continue; }
              handler = 1616;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 1415; continue; }
              r10 = 1;
              if (r3 === r10) { block = 1406; continue; }
              if (r3 === r4) { block = 1387; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r7 = r7.p;
              r8 = r7[33];
              r7 = r8.find;
              r5 = make38767(r5);
              r9 = Reflect.apply(r7, r8, [r5]);
              r7 = null;
              r5 = r9 == r7;
              r11 = void 0;
              r8 = void 0;
              if (r5) { block = 145; continue; }
              r5 = r1[3];
              r12 = r9.models;
              r9 = r12.find;
              r5 = make38768(r5);
              r8 = Reflect.apply(r9, r12, [r5]);
            case 145:
              handler = 1616;
              r5 = r1[3];
              r9 = r1[4];
              r5[3] = r8;
              r8 = r9.p.p;
              r13 = r8[0];
              r12 = r8[1];
              r12 = r12[10];
              r12 = Reflect.apply(r13, r11, [r12]);
              r14 = r12.getPreferredModelEffort;
              r9 = r9.p;
              r9 = r9[0];
              r13 = r9.session;
              r12 = r5[0];
              r9 = r5[1];
              r9 = Reflect.apply(r14, r11, [r13, r12, r9]);
              r5[4] = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[14];
              r8 = Reflect.apply(r9, r11, [r8]);
              r12 = r8.effortForModelSwitch;
              r9 = r5[4];
              r5 = r5[3];
              r13 = r5 == r7;
              r8 = void 0;
              if (r13) { block = 262; continue; }
              r8 = r5.reasoning;
            case 262:
              handler = 1616;
              r5 = r1[3];
              r8 = Reflect.apply(r12, r11, [r9, r8]);
              r5[5] = r8;
              r5 = r5[5];
              r5 = r5.forget;
              if (!r5) { block = 352; continue; }
              r5 = r1[3];
              r8 = r1[4];
              r9 = r8.p.p;
              r12 = r9[0];
              r9 = r9[1];
              r9 = r9[10];
              r9 = Reflect.apply(r12, r11, [r9]);
              r12 = r9.forgetModelEffort;
              r8 = r8.p;
              r8 = r8[0];
              r9 = r8.session;
              r8 = r5[0];
              r5 = r5[1];
              r5 = Reflect.apply(r12, r11, [r9, r8, r5]);
            case 352:
              handler = 1616;
              r8 = r1[3];
              r5 = r1[4];
              r9 = r8[0];
              r5 = r5.p;
              r8 = r5[22];
              if (r9 === r8) { block = 389; continue; }
              r8 = r5[32];
              r5 = [];
              r5 = Reflect.apply(r8, r11, [r5]);
            case 389:
              handler = 1616;
              r5 = r1[4];
              r8 = r5.p;
              r9 = r8[1];
              r5 = r1[3];
              if (r9) { block = 714; continue; }
              r12 = {provider: null, model: null};
              r9 = r5[0];
              r12.provider = r9;
              r9 = r5[1];
              r12.model = r9;
              r9 = r5[5];
              r9 = r9.effort;
              if (r9) { block = 450; continue; }
              r14 = {};
              block = 477; continue;
            case 450:
              handler = 1616;
              r13 = r1[3];
              r9 = {reasoningEffort: null};
              r13 = r13[5];
              r13 = r13.effort;
              r9.reasoningEffort = r13;
              r14 = r9;
            case 477:
              handler = 1616;
              r9 = r1[3];
              r13 = r1[4];
              r20 = r12;
              r19 = r14;
              r14 = H.spread(r20, r19);
              r9[6] = r12;
              r12 = r13.p;
              r15 = r12[7];
              r14 = r15.current;
              r14 = r14 + r10;
              r15.current = r14;
              r13 = r13.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r11, [r13]);
              r16 = r13.setPendingNewSessionModel;
              r13 = r12[0];
              r15 = r13.session;
              r14 = r12[3];
              r13 = r9[6];
              r13 = Reflect.apply(r16, r11, [r15, r14, r13]);
              r14 = r12[23];
              r13 = r9[0];
              r13 = Reflect.apply(r14, r11, [r13]);
              r14 = r12[25];
              r13 = r9[1];
              r13 = Reflect.apply(r14, r11, [r13]);
              r14 = r12[28];
              r13 = r9[5];
              r13 = r13.effort;
              r13 = Reflect.apply(r14, r11, [r13]);
              r14 = r12[26];
              r9 = r9[3];
              r12 = r9 == r7;
              r13 = void 0;
              if (r12) { block = 641; continue; }
              r13 = r9.reasoning;
            case 641:
              handler = 1616;
              r12 = r1[3];
              r9 = r1[4];
              r13 = Reflect.apply(r14, r11, [r13]);
              r9 = r9.p;
              r13 = r9[21];
              r12 = r12[2];
              r12 = Reflect.apply(r13, r11, [r12]);
              r13 = r9[19];
              r12 = true;
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r9[20];
              r9 = "";
              r9 = Reflect.apply(r12, r11, [r9]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 714:
              handler = 1616;
              r12 = r8[23];
              r9 = r5[0];
              r9 = Reflect.apply(r12, r11, [r9]);
              r12 = r8[25];
              r9 = r5[1];
              r9 = Reflect.apply(r12, r11, [r9]);
              r12 = r8[28];
              r9 = r5[5];
              r9 = r9.effort;
              r9 = Reflect.apply(r12, r11, [r9]);
              r9 = r8[26];
              r5 = r5[3];
              r7 = r5 == r7;
              r8 = void 0;
              if (r7) { block = 782; continue; }
              r8 = r5.reasoning;
            case 782:
              handler = 1616;
              r5 = r1[3];
              r7 = r1[4];
              r8 = Reflect.apply(r9, r11, [r8]);
              r7 = r7.p;
              r9 = r7[21];
              r8 = r5[2];
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r7[20];
              r8 = "";
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r7[7];
              r8 = r9.current;
              r8 = r8 + r10;
              r9.current = r8;
              r9 = r7[8];
              r8 = {provider: null, model: null};
              r7 = r5[0];
              r8.provider = r7;
              r7 = r5[1];
              r8.model = r7;
              r5 = r5[5];
              r5 = r5.effort;
              if (r5) { block = 887; continue; }
              r10 = {};
              block = 914; continue;
            case 887:
              handler = 1616;
              r7 = r1[3];
              r5 = {reasoningEffort: null};
              r7 = r7[5];
              r7 = r7.effort;
              r5.reasoningEffort = r7;
              r10 = r5;
            case 914:
              handler = 1616;
              r5 = r1[3];
              r7 = r1[4];
              r20 = r8;
              r19 = r10;
              r10 = H.spread(r20, r19);
              r9.current = r8;
              r8 = r7.p.p;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.beginModelRequest;
              r7 = r7.p;
              r9 = r7[6];
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r8.modelSessionGeneration;
              r8 = r7[0];
              r8 = r8.session;
              r7 = r7[1];
              r7 = Reflect.apply(r9, r11, [r8, r7]);
              r5[7] = r7;
              r7 = {provider: null, model: null};
              r8 = r5[0];
              r7.provider = r8;
              r8 = r5[1];
              r7.model = r8;
              r5 = r5[5];
              r5 = r5.effort;
              if (r5) { block = 1063; continue; }
              r9 = {};
              block = 1090; continue;
            case 1063:
              handler = 1616;
              r8 = r1[3];
              r5 = {reasoningEffort: null};
              r8 = r8[5];
              r8 = r8.effort;
              r5.reasoningEffort = r8;
              r9 = r5;
            case 1090:
              handler = 1616;
              r5 = r1[3];
              r8 = r1[4];
              r20 = r7;
              r19 = r9;
              r9 = H.spread(r20, r19);
              r5[8] = r7;
              r7 = globalThis;
              r9 = H.globalValue("Date");
              r7 = r9.now;
              r7 = Reflect.apply(r7, r9, []);
              r5[9] = r7;
              r7 = r8.p.p;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.setModelSelectionMemoryCache;
              r14 = r8.p;
              r9 = r14[6];
              r8 = {selection: null, groups: null, routableProviders: null, vendors: null, savedAt: null, pending: true};
              r12 = r5[8];
              r8.selection = r12;
              r12 = r14[33];
              r8.groups = r12;
              r13 = r14[38];
              r8.routableProviders = r13;
              r12 = r14[36];
              r8.vendors = r12;
              r15 = r5[9];
              r8.savedAt = r15;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.rememberAppModelDefault;
              r8 = r14[0];
              r9 = r8.session;
              r8 = r5[8];
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r9 = r14[19];
              r8 = true;
              r8 = Reflect.apply(r9, r11, [r8]);
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r8, r11, [r7]);
              r10 = r7.saveModelCache;
              r7 = r14[0];
              r20 = r7.session;
              r19 = r14[1];
              r7 = {groups: null, current: null, routableProviders: null, vendors: null, savedAt: null, pending: true};
              r14 = r14[33];
              r7.groups = r14;
              r14 = r5[8];
              r7.current = r14;
              r7.routableProviders = r13;
              r7.vendors = r12;
              r12 = r5[9];
              r7.savedAt = r12;
              r17 = r5[7];
              r21 = void 0;
              r18 = r7;
              r5 = Reflect.apply(r10, r21, [r20, r19, r18, r17]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1387:
              handler = 1616;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1406:
              handler = 1616;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1415:
              handler = 1616;
              r5 = 1;
              if (r3 === r5) { block = 1607; continue; }
              if (r3 === r4) { block = 1588; continue; }
              r8 = env.p;
              r1[4] = r8;
              r7 = H.scope(null);
              r1[3] = r7;
              r9 = r1[0];
              r7[0] = r9;
              r9 = r1[1];
              r7[1] = r9;
              r9 = r1[2];
              r7[2] = r9;
              r9 = void 0;
              r7[3] = r9;
              r7[4] = r9;
              r7[5] = r9;
              r7[6] = r9;
              r7[7] = r9;
              r7[8] = r9;
              r7[9] = r9;
              r7 = r8.p;
              r11 = r7[31];
              r10 = "root";
              r10 = Reflect.apply(r11, r9, [r10]);
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.hydrateModelEffortPrefs;
              r7 = r7[0];
              r7 = r7.session;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1588:
              handler = 1616;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1607:
              handler = 1616;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 1616:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 1627:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1662; continue; }
              if (r3 === r4) { block = 1650; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1650:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1662:
              handler = -1;
              throw r0;
            case 1664:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37929 · ?anon_0_
  function make37929(env) {
    return H.capture(function fn37929(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1311; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1274; continue; }
              handler = 1263;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 1140; continue; }
              r12 = 1;
              if (r3 === r12) { block = 1131; continue; }
              if (r3 === r4) { block = 1112; continue; }
              r5 = r1[4];
              r5 = r5[1];
              if (r5) { block = 121; continue; }
              r5 = r1[5];
              r5 = r5.p;
              r9 = r5[30];
              r7 = false;
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r5[31];
              r5 = "root";
              r5 = Reflect.apply(r7, r8, [r5]);
            case 121:
              handler = 1263;
              r7 = r1[4];
              r5 = r1[5];
              r5 = r5.p;
              r8 = r5[28];
              r7 = r7[0];
              r11 = void 0;
              r7 = Reflect.apply(r8, r11, [r7]);
              r5 = r5[1];
              if (r5) { block = 473; continue; }
              r5 = r1[5];
              r5 = r5.p;
              r8 = r5[20];
              r7 = "";
              r7 = Reflect.apply(r8, r11, [r7]);
              r5 = r5[22];
              if (!r5) { block = 454; continue; }
              r8 = r1[5];
              r7 = r8.p;
              r5 = r7[24];
              if (!r5) { block = 454; continue; }
              r5 = r1[4];
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r9, r11, [r8]);
              r14 = r8.rememberModelEffort;
              r8 = r7[0];
              r13 = r8.session;
              r10 = r7[22];
              r9 = r7[24];
              r7 = r5[0];
              r1[3] = r7;
              r5 = null;
              if (!(r7 == r5)) { block = 273; continue; }
              r1[3] = r5;
            case 273:
              handler = 1263;
              r5 = r1[4];
              r8 = r1[5];
              r17 = r1[3];
              r21 = void 0;
              r20 = r13;
              r19 = r10;
              r18 = r9;
              r7 = Reflect.apply(r14, r21, [r20, r19, r18, r17]);
              r7 = {provider: null, model: null};
              r8 = r8.p;
              r9 = r8[22];
              r7.provider = r9;
              r8 = r8[24];
              r7.model = r8;
              r5 = r5[0];
              if (r5) { block = 337; continue; }
              r9 = {};
              block = 358; continue;
            case 337:
              handler = 1263;
              r8 = r1[4];
              r5 = {reasoningEffort: null};
              r8 = r8[0];
              r5.reasoningEffort = r8;
              r9 = r5;
            case 358:
              handler = 1263;
              r5 = r1[4];
              r8 = r1[5];
              r20 = r7;
              r19 = r9;
              r9 = H.spread(r20, r19);
              r5[2] = r7;
              r7 = r8.p;
              r10 = r7[7];
              r9 = r10.current;
              r9 = r9 + r12;
              r10.current = r9;
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r8.setPendingNewSessionModel;
              r8 = r7[0];
              r8 = r8.session;
              r7 = r7[3];
              r5 = r5[2];
              r5 = Reflect.apply(r9, r11, [r8, r7, r5]);
            case 454:
              handler = 1263;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 473:
              handler = 1263;
              r5 = r1[4];
              r8 = r1[5];
              r7 = r8.p;
              r10 = r7[7];
              r9 = r10.current;
              r9 = r9 + r12;
              r10.current = r9;
              r8 = r8.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r9, r11, [r8]);
              r13 = r8.rememberModelEffort;
              r8 = r7[0];
              r12 = r8.session;
              r10 = r7[22];
              r9 = r7[24];
              r7 = r5[0];
              r1[2] = r7;
              r5 = null;
              if (!(r7 == r5)) { block = 566; continue; }
              r1[2] = r5;
            case 566:
              handler = 1263;
              r5 = r1[4];
              r7 = r1[5];
              r17 = r1[2];
              r21 = void 0;
              r20 = r12;
              r19 = r10;
              r18 = r9;
              r8 = Reflect.apply(r13, r21, [r20, r19, r18, r17]);
              r7 = r7.p;
              r9 = r7[8];
              r8 = {provider: null, model: null};
              r10 = r7[22];
              r8.provider = r10;
              r7 = r7[24];
              r8.model = r7;
              r5 = r5[0];
              if (r5) { block = 634; continue; }
              r10 = {};
              block = 655; continue;
            case 634:
              handler = 1263;
              r7 = r1[4];
              r5 = {reasoningEffort: null};
              r7 = r7[0];
              r5.reasoningEffort = r7;
              r10 = r5;
            case 655:
              handler = 1263;
              r5 = r1[4];
              r7 = r1[5];
              r20 = r8;
              r19 = r10;
              r10 = H.spread(r20, r19);
              r9.current = r8;
              r8 = r7.p.p;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.beginModelRequest;
              r7 = r7.p;
              r9 = r7[6];
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.modelSessionGeneration;
              r8 = r7[0];
              r9 = r8.session;
              r8 = r7[1];
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r5[3] = r8;
              r8 = {provider: null, model: null};
              r9 = r7[22];
              r8.provider = r9;
              r7 = r7[24];
              r8.model = r7;
              r5 = r5[0];
              if (r5) { block = 798; continue; }
              r9 = {};
              block = 819; continue;
            case 798:
              handler = 1263;
              r7 = r1[4];
              r5 = {reasoningEffort: null};
              r7 = r7[0];
              r5.reasoningEffort = r7;
              r9 = r5;
            case 819:
              handler = 1263;
              r5 = r1[4];
              r7 = r1[5];
              r20 = r8;
              r19 = r9;
              r9 = H.spread(r20, r19);
              r5[4] = r8;
              r8 = globalThis;
              r9 = H.globalValue("Date");
              r8 = r9.now;
              r8 = Reflect.apply(r8, r9, []);
              r5[5] = r8;
              r8 = r7.p.p;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r11, [r9]);
              r15 = r9.setModelSelectionMemoryCache;
              r7 = r7.p;
              r10 = r7[6];
              r9 = {selection: null, groups: null, routableProviders: null, vendors: null, savedAt: null, pending: true};
              r12 = r5[4];
              r9.selection = r12;
              r14 = r7[33];
              r9.groups = r14;
              r13 = r7[38];
              r9.routableProviders = r13;
              r12 = r7[36];
              r9.vendors = r12;
              r16 = r5[5];
              r9.savedAt = r16;
              r9 = Reflect.apply(r15, r11, [r10, r9]);
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[6];
              r9 = Reflect.apply(r10, r11, [r9]);
              r15 = r9.rememberAppModelDefault;
              r9 = r7[0];
              r10 = r9.session;
              r9 = r5[4];
              r9 = Reflect.apply(r15, r11, [r10, r9]);
              r10 = r7[19];
              r9 = true;
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.saveModelCache;
              r8 = r7[0];
              r20 = r8.session;
              r19 = r7[1];
              r7 = {groups: null, current: null, routableProviders: null, vendors: null, savedAt: null, pending: true};
              r7.groups = r14;
              r14 = r5[4];
              r7.current = r14;
              r7.routableProviders = r13;
              r7.vendors = r12;
              r12 = r5[5];
              r7.savedAt = r12;
              r17 = r5[3];
              r21 = void 0;
              r18 = r7;
              r5 = Reflect.apply(r10, r21, [r20, r19, r18, r17]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 1112:
              handler = 1263;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1131:
              handler = 1263;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1140:
              handler = 1263;
              r5 = 1;
              if (r3 === r5) { block = 1254; continue; }
              if (r3 === r4) { block = 1235; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 1192; continue; }
              r9 = false;
            case 1192:
              handler = 1263;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1235:
              handler = 1263;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1254:
              handler = 1263;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1263:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 1274:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1309; continue; }
              if (r3 === r4) { block = 1297; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1297:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1309:
              handler = -1;
              throw r0;
            case 1311:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37930 · ?anon_0_
  function make37930(env) {
    return H.capture(function fn37930(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1229; continue; }
              r0 = arg2;
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = "";
              r12 = true;
              r11 = env.p;
              r10 = r11.p;
              r9 = false;
              r8 = "root";
              if (r16 === r7) { block = 1195; continue; }
            case 65:
              handler = 1147;
              r2 = r4;
              r1[7] = r4;
              r16 = r1[6];
              if (r15 === r16) { block = 841; continue; }
              if (r5 === r16) { block = 755; continue; }
              if (r4 === r16) { block = 443; continue; }
              if (r3 === r5) { block = 434; continue; }
              if (r3 === r4) { block = 338; continue; }
              r16 = r1[2];
              r17 = r1[3];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r19 = r18.isModelSessionGenerationCurrent;
              r17 = r17.p;
              r18 = r17[0];
              r18 = r18.session;
              r17 = r17[1];
              r16 = r16[3];
              r16 = Reflect.apply(r19, r14, [r18, r17, r16]);
              if (!r16) { block = 233; continue; }
              r16 = r1[2];
              r17 = r1[3];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.isCurrentModelRequest;
              r17 = r17.p;
              r17 = r17[6];
              r16 = r16[4];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
              if (r16) { block = 329; continue; }
            case 233:
              handler = 1147;
              r1[5] = r15;
              r16 = r1[2];
              r17 = r1[3];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.isCurrentModelRequest;
              r17 = r17.p;
              r17 = r17[6];
              r16 = r16[4];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
              if (!r16) { block = 310; continue; }
              r16 = r1[3];
              r16 = r16.p;
              r16 = r16[42];
              r16 = Reflect.apply(r16, r14, [r9]);
            case 310:
              handler = 1147;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 329:
              handler = 1147;
              r1[5] = r5;
              block = 659; continue;
            case 338:
              handler = 1147;
              r1[5] = r15;
              r16 = r1[2];
              r17 = r1[3];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.isCurrentModelRequest;
              r17 = r17.p;
              r17 = r17[6];
              r16 = r16[4];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
              if (!r16) { block = 415; continue; }
              r16 = r1[3];
              r16 = r16.p;
              r16 = r16[42];
              r16 = Reflect.apply(r16, r14, [r9]);
            case 415:
              handler = 1147;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 434:
              handler = 1147;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 443:
              handler = 1147;
              r16 = r1[2];
              r17 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r5;
              r16[5] = r18;
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r19 = r18.isModelSessionGenerationCurrent;
              r17 = r17.p;
              r18 = r17[0];
              r18 = r18.session;
              r17 = r17[1];
              r16 = r16[3];
              r16 = Reflect.apply(r19, r14, [r18, r17, r16]);
              if (!r16) { block = 659; continue; }
              r16 = r1[2];
              r17 = r1[3];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.isCurrentModelRequest;
              r17 = r17.p;
              r17 = r17[6];
              r16 = r16[4];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
              if (!r16) { block = 659; continue; }
              r18 = r1[2];
              r19 = r1[3];
              r16 = r19.p;
              r20 = r16[32];
              r17 = make38771(r18);
              r17 = Reflect.apply(r20, r14, [r17]);
              r17 = r16[20];
              r19 = r19.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[15];
              r19 = Reflect.apply(r20, r14, [r19]);
              r19 = r19.errMsg;
              r18 = r18[5];
              r16 = r16[4];
              r16 = Reflect.apply(r19, r14, [r18, r16]);
              r16 = Reflect.apply(r17, r14, [r16]);
            case 659:
              handler = 1147;
              r1[5] = r15;
              r16 = r1[2];
              r17 = r1[3];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.isCurrentModelRequest;
              r17 = r17.p;
              r17 = r17[6];
              r16 = r16[4];
              r16 = Reflect.apply(r18, r14, [r17, r16]);
              if (!r16) { block = 736; continue; }
              r16 = r1[3];
              r16 = r16.p;
              r16 = r16[42];
              r16 = Reflect.apply(r16, r14, [r9]);
            case 736:
              handler = 1147;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 755:
              handler = 1147;
              r17 = r1[2];
              r18 = r1[3];
              r16 = r1[4];
              r6 = r16;
              r1[5] = r15;
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r14, [r19]);
              r19 = r19.isCurrentModelRequest;
              r18 = r18.p;
              r18 = r18[6];
              r17 = r17[4];
              r17 = Reflect.apply(r19, r14, [r18, r17]);
              if (!r17) { block = 839; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[42];
              r17 = Reflect.apply(r17, r14, [r9]);
            case 839:
              handler = 1147;
              throw r16;
            case 841:
              handler = 1147;
              if (r3 === r5) { block = 1138; continue; }
              if (r3 === r4) { block = 1119; continue; }
              r1[3] = r11;
              r16 = H.scope(r10);
              r1[2] = r16;
              r17 = r1[0];
              r16[0] = r17;
              r19 = r1[1];
              r16[1] = r19;
              r16[2] = r14;
              r16[3] = r14;
              r16[4] = r14;
              r18 = r10[30];
              r18 = Reflect.apply(r18, r14, [r9]);
              r18 = r10[31];
              r18 = Reflect.apply(r18, r14, [r8]);
              r18 = r17.value;
              if (r18 === r19) { block = 1100; continue; }
              r17 = r17.value;
              r16[2] = r17;
              r18 = r10[32];
              r17 = make38769(r16);
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r10[20];
              r17 = Reflect.apply(r17, r14, [r13]);
              r17 = r10[42];
              r17 = Reflect.apply(r17, r14, [r12]);
              r17 = r11.p.p;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r14, [r18]);
              r20 = r18.modelSessionGeneration;
              r18 = r10[0];
              r19 = r18.session;
              r18 = r10[1];
              r18 = Reflect.apply(r20, r14, [r19, r18]);
              r16[3] = r18;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.beginModelRequest;
              r17 = r10[6];
              r17 = Reflect.apply(r18, r14, [r17]);
              r16[4] = r17;
              r1[5] = r4;
              r17 = r10[50];
              r16 = make38770(r16);
              r17 = Reflect.apply(r17, r14, [r16]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1100:
              handler = 1147;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1119:
              handler = 1147;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1138:
              handler = 1147;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1147:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[5];
              if (r15 === r16) { block = 1186; continue; }
              if (r5 === r16) { block = 1177; continue; }
              r1[6] = r4;
              block = 65; continue;
            case 1177:
              handler = -1;
              r1[6] = r5;
              block = 65; continue;
            case 1186:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1195:
              handler = -1;
              if (r3 === r5) { block = 1227; continue; }
              if (r3 === r4) { block = 1215; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1215:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1227:
              handler = -1;
              throw r0;
            case 1229:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38765 · ?anon_0_
  function make38765(env) {
    return H.capture(function fn38765() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 5372; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 0;
              r22 = 4;
              r21 = void 0;
              r20 = false;
              r19 = globalThis;
              r18 = 8;
              r17 = true;
              r16 = null;
              r15 = "";
              r14 = "misc.model.choose";
              r13 = "misc.model.loadFailed";
              r12 = env.p;
              r11 = "misc.model.loadFailedRetry";
              r10 = 5;
              r9 = "misc.model.badResponse";
              r8 = "invalid-model-response";
              if (r24 === r7) { block = 5338; continue; }
            case 92:
              handler = 5277;
              r2 = r4;
              r1[8] = r4;
              r24 = r1[7];
              if (r23 === r24) { block = 1965; continue; }
              if (r5 === r24) { block = 1876; continue; }
              if (r4 === r24) { block = 1403; continue; }
              if (r7 === r24) { block = 1006; continue; }
              if (r22 === r24) { block = 254; continue; }
              if (r3 === r5) { block = 245; continue; }
              if (!(r3 === r4)) { block = 1311; continue; }
              r1[6] = r23;
              r24 = r1[3];
              r24 = r24[0];
              if (r24) { block = 226; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 226; continue; }
              r24 = r1[4];
              r24 = r24.p;
              r24 = r24[42];
              r24 = Reflect.apply(r24, r21, [r20]);
            case 226:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 245:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 254:
              handler = 5277;
              if (r3 === r5) { block = 997; continue; }
              if (r3 === r4) { block = 898; continue; }
              r25 = r1[3];
              r24 = r1[4];
              r25[4] = r0;
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r27 = r25.isModelSessionGenerationCurrent;
              r25 = r24.p;
              r26 = r25[0];
              r26 = r26.session;
              r25 = r25[1];
              r24 = r24[7];
              r24 = Reflect.apply(r27, r21, [r26, r25, r24]);
              if (!r24) { block = 443; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isModelCatalogGenerationCurrent;
              r25 = r24.p;
              r25 = r25[0];
              r25 = r25.session;
              r24 = r24[8];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 443; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (r24) { block = 542; continue; }
            case 443:
              handler = 5277;
              r1[6] = r23;
              r24 = r1[3];
              r24 = r24[0];
              if (r24) { block = 523; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 523; continue; }
              r24 = r1[4];
              r24 = r24.p;
              r24 = r24[42];
              r24 = Reflect.apply(r24, r21, [r20]);
            case 523:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 542:
              handler = 5277;
              r24 = r1[3];
              r25 = r24[4];
              if (!r25) { block = 834; continue; }
              r25 = r24[4];
              if (!(typeof r25 === "object")) { block = 834; continue; }
              r26 = H.globalValue("Array");
              r25 = r26.isArray;
              r24 = r24[4];
              r24 = r24.groups;
              r24 = Reflect.apply(r25, r26, [r24]);
              if (!r24) { block = 834; continue; }
              r24 = r1[3];
              r25 = r24[4];
              r25 = r25.current;
              r24[5] = r25;
              r24 = r24[5];
              if (r24 == r16) { block = 731; continue; }
              r24 = r1[3];
              r24 = r24[5];
              r24 = r24.provider;
              if (!(typeof r24 === "string")) { block = 667; continue; }
              r24 = r1[3];
              r24 = r24[5];
              r24 = r24.model;
              if (typeof r24 === "string") { block = 749; continue; }
            case 667:
              handler = 5277;
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[5];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.ApiError;
              r24 = r24.p;
              r24 = r24[4];
              r33 = Reflect.apply(r24, r21, [r9]);
              r25 = void 0;
              r35 = r25;
              r34 = r8;
              r24 = Reflect.construct(r26, [r34, r33]);
              r24 = H.isObject(r24) ? r24 : r25;
              throw r24;
            case 731:
              handler = 5277;
              r24 = r1[3];
              r24 = r24[4];
              r24 = r24.routable;
              if (!(r24 === r20)) { block = 770; continue; }
            case 749:
              handler = 5277;
              r24 = r1[3];
              r25 = r24[4];
              r24[1] = r25;
              r1[6] = r4;
              block = 2104; continue;
            case 770:
              handler = 5277;
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[5];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.ApiError;
              r25 = r25.p;
              r25 = r25[4];
              r33 = Reflect.apply(r25, r21, [r9]);
              r26 = void 0;
              r35 = r26;
              r34 = r8;
              r25 = Reflect.construct(r27, [r34, r33]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 834:
              handler = 5277;
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[5];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.ApiError;
              r25 = r25.p;
              r25 = r25[4];
              r33 = Reflect.apply(r25, r21, [r9]);
              r26 = void 0;
              r35 = r26;
              r34 = r8;
              r25 = Reflect.construct(r27, [r34, r33]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 898:
              handler = 5277;
              r1[6] = r23;
              r25 = r1[3];
              r25 = r25[0];
              if (r25) { block = 978; continue; }
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.isCurrentModelRequest;
              r26 = r25[3];
              r25 = r25[9];
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              if (!r25) { block = 978; continue; }
              r25 = r1[4];
              r25 = r25.p;
              r25 = r25[42];
              r25 = Reflect.apply(r25, r21, [r20]);
            case 978:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 997:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1006:
              handler = 5277;
              r27 = r1[3];
              r25 = r1[4];
              r26 = r1[5];
              r6 = r26;
              r1[6] = r4;
              r27[23] = r26;
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r28 = r26.isModelSessionGenerationCurrent;
              r26 = r25.p;
              r27 = r26[0];
              r27 = r27.session;
              r26 = r26[1];
              r25 = r25[7];
              r25 = Reflect.apply(r28, r21, [r27, r26, r25]);
              if (!r25) { block = 1192; continue; }
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.isModelCatalogGenerationCurrent;
              r26 = r25.p;
              r26 = r26[0];
              r26 = r26.session;
              r25 = r25[8];
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              if (!r25) { block = 1192; continue; }
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.isCurrentModelRequest;
              r26 = r25[3];
              r25 = r25[9];
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              if (r25) { block = 1291; continue; }
            case 1192:
              handler = 5277;
              r1[6] = r23;
              r25 = r1[3];
              r25 = r25[0];
              if (r25) { block = 1272; continue; }
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.isCurrentModelRequest;
              r26 = r25[3];
              r25 = r25[9];
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              if (!r25) { block = 1272; continue; }
              r25 = r1[4];
              r25 = r25.p;
              r25 = r25[42];
              r25 = Reflect.apply(r25, r21, [r20]);
            case 1272:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1291:
              handler = 5277;
              r25 = r1[3];
              r26 = r25[23];
              r25[2] = r26;
              r26 = r25[3];
              if (r26 === r23) { block = 1346; continue; }
            case 1311:
              handler = 5277;
              r27 = r1[3];
              r26 = r27[3];
              r26 = r26 + r5;
              r27[3] = r26;
              r26 = r27[3];
              r24 = r27;
              if (r26 < r4) { block = 4905; continue; }
              block = 2104; continue;
            case 1346:
              handler = 5277;
              r27 = H.globalValue("Promise");
              r26 = void 0;
              r25 = r25.p.p.p;
              r34 = make39141(r25);
              r35 = r26;
              r25 = Reflect.construct(r27, [r34]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r26 = H.isObject(r25) ? r25 : r26;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1403:
              handler = 5277;
              r27 = r1[3];
              r25 = r1[4];
              r26 = r1[5];
              r6 = r26;
              r1[6] = r5;
              r27[24] = r26;
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r28 = r26.isModelSessionGenerationCurrent;
              r26 = r25.p;
              r27 = r26[0];
              r27 = r27.session;
              r26 = r26[1];
              r25 = r25[7];
              r25 = Reflect.apply(r28, r21, [r27, r26, r25]);
              if (!r25) { block = 1589; continue; }
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.isModelCatalogGenerationCurrent;
              r26 = r25.p;
              r26 = r26[0];
              r26 = r26.session;
              r25 = r25[8];
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              if (!r25) { block = 1589; continue; }
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.isCurrentModelRequest;
              r26 = r25[3];
              r25 = r25[9];
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              if (r25) { block = 1688; continue; }
            case 1589:
              handler = 5277;
              r1[6] = r23;
              r25 = r1[3];
              r25 = r25[0];
              if (r25) { block = 1669; continue; }
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.isCurrentModelRequest;
              r26 = r25[3];
              r25 = r25[9];
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              if (!r25) { block = 1669; continue; }
              r25 = r1[4];
              r25 = r25.p;
              r25 = r25[42];
              r25 = Reflect.apply(r25, r21, [r20]);
            case 1669:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1688:
              handler = 5277;
              r25 = r1[3];
              r26 = r1[4];
              r27 = r26.p.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[4];
              r27 = Reflect.apply(r28, r21, [r27]);
              r27 = r27.getModelSelectionMemoryCache;
              r26 = r26[3];
              r26 = Reflect.apply(r27, r21, [r26]);
              r25[22] = r26;
              r25 = r25[22];
              if (r25) { block = 1760; continue; }
              r25 = r1[4];
              r25 = r25.p;
              r25 = r25[19];
              r25 = Reflect.apply(r25, r21, [r16]);
            case 1760:
              handler = 5277;
              r27 = r1[4];
              r25 = r27[2];
              if (r25) { block = 4536; continue; }
              r26 = r27.p;
              r25 = r26[15];
              if (!r25) { block = 1799; continue; }
              r25 = r1[3];
              r25 = r25[22];
              if (r25) { block = 4536; continue; }
            case 1799:
              handler = 5277;
              r25 = r1[3];
              r26 = r26[20];
              r27 = r27.p.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[11];
              r27 = Reflect.apply(r28, r21, [r27]);
              r27 = r27.subagentDeliveryError;
              r25 = r25[24];
              r27 = Reflect.apply(r27, r21, [r25]);
              r25 = r15;
              if (r27) { block = 1866; continue; }
              r27 = r1[4];
              r27 = r27.p;
              r27 = r27[4];
              r25 = Reflect.apply(r27, r21, [r11]);
            case 1866:
              handler = 5277;
              r25 = Reflect.apply(r26, r21, [r25]);
              block = 4536; continue;
            case 1876:
              handler = 5277;
              r26 = r1[3];
              r25 = r1[5];
              r6 = r25;
              r1[6] = r23;
              r26 = r26[0];
              if (r26) { block = 1963; continue; }
              r26 = r1[4];
              r27 = r26.p.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[4];
              r27 = Reflect.apply(r28, r21, [r27]);
              r28 = r27.isCurrentModelRequest;
              r27 = r26[3];
              r26 = r26[9];
              r26 = Reflect.apply(r28, r21, [r27, r26]);
              if (!r26) { block = 1963; continue; }
              r26 = r1[4];
              r26 = r26.p;
              r26 = r26[42];
              r26 = Reflect.apply(r26, r21, [r20]);
            case 1963:
              handler = 5277;
              throw r25;
            case 1965:
              handler = 5277;
              if (r3 === r5) { block = 5268; continue; }
              if (r3 === r4) { block = 5249; continue; }
              r1[4] = r12;
              r26 = H.scope(r12);
              r1[3] = r26;
              r26[1] = r21;
              r26[2] = r21;
              r26[4] = r21;
              r26[5] = r21;
              r26[6] = r21;
              r26[7] = r21;
              r26[8] = r21;
              r26[9] = r21;
              r26[10] = r21;
              r26[11] = r21;
              r26[12] = r21;
              r26[13] = r21;
              r26[14] = r21;
              r26[15] = r21;
              r26[16] = r21;
              r26[17] = r21;
              r26[18] = r21;
              r26[19] = r21;
              r26[20] = r21;
              r26[21] = r21;
              r26[22] = r21;
              r26[0] = r20;
              r1[6] = r4;
              r26[3] = r23;
              r25 = r26[3];
              r24 = r26;
              if (r25 < r4) { block = 4905; continue; }
            case 2104:
              handler = 5277;
              r25 = r24[1];
              if (r25) { block = 2178; continue; }
              r25 = r24[2];
              r24 = H.globalValue("Error");
              r24 = r25 instanceof r24;
              if (r24) { block = 2168; continue; }
              r24 = r1[4];
              r26 = H.globalValue("Error");
              r24 = r24.p;
              r24 = r24[4];
              r34 = Reflect.apply(r24, r21, [r13]);
              r25 = void 0;
              r35 = r25;
              r24 = Reflect.construct(r26, [r34]);
              r24 = H.isObject(r24) ? r24 : r25;
              block = 2176; continue;
            case 2168:
              handler = 5277;
              r25 = r1[3];
              r24 = r25[2];
            case 2176:
              handler = 5277;
              throw r24;
            case 2178:
              handler = 5277;
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r27 = r25.isModelSessionGenerationCurrent;
              r25 = r24.p;
              r26 = r25[0];
              r26 = r26.session;
              r25 = r25[1];
              r24 = r24[7];
              r24 = Reflect.apply(r27, r21, [r26, r25, r24]);
              if (!r24) { block = 2345; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isModelCatalogGenerationCurrent;
              r25 = r24.p;
              r25 = r25[0];
              r25 = r25.session;
              r24 = r24[8];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 2345; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (r24) { block = 2444; continue; }
            case 2345:
              handler = 5277;
              r1[6] = r23;
              r24 = r1[3];
              r24 = r24[0];
              if (r24) { block = 2425; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 2425; continue; }
              r24 = r1[4];
              r24 = r24.p;
              r24 = r24[42];
              r24 = Reflect.apply(r24, r21, [r20]);
            case 2425:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 2444:
              handler = 5277;
              r24 = r1[3];
              r24 = r24[1];
              r24 = r24.pending;
              if (r24 === r17) { block = 4635; continue; }
              r24 = r1[3];
              r25 = r1[4];
              r25 = r25.p;
              r25 = r25[14];
              r25.current = r23;
              r25 = r24[1];
              r25 = r25.groups;
              r24[7] = r25;
              r24 = r24[1];
              r24 = r24.current;
              r1[0] = r24;
              if (!(r24 == r16)) { block = 2521; continue; }
              r1[0] = r21;
            case 2521:
              handler = 5277;
              r24 = r1[3];
              r25 = r1[4];
              r26 = r1[0];
              r24[8] = r26;
              r26 = r24[1];
              r26 = r26.routableProviders;
              r24[9] = r26;
              r26 = r24[1];
              r26 = r26.vendors;
              r24[10] = r26;
              r25 = r25.p;
              r28 = r25[43];
              r27 = r24[7];
              r26 = r24[9];
              r26 = Reflect.apply(r28, r21, [r27, r26]);
              r25 = r25[8];
              r25 = r25.current;
              r24[11] = r25;
              r24 = r24[8];
              if (!r24) { block = 2747; continue; }
              r24 = r1[3];
              r24 = r24[11];
              r26 = r24 == r16;
              r25 = void 0;
              if (r26) { block = 2632; continue; }
              r25 = r24.provider;
            case 2632:
              handler = 5277;
              r24 = r1[3];
              r24 = r24[8];
              r24 = r24.provider;
              if (!(r25 === r24)) { block = 2747; continue; }
              r24 = r1[3];
              r24 = r24[11];
              r26 = r24 == r16;
              r25 = void 0;
              if (r26) { block = 2671; continue; }
              r25 = r24.model;
            case 2671:
              handler = 5277;
              r24 = r1[3];
              r24 = r24[8];
              r24 = r24.model;
              if (!(r25 === r24)) { block = 2747; continue; }
              r24 = r1[3];
              r24 = r24[11];
              r26 = r24 == r16;
              r25 = void 0;
              if (r26) { block = 2711; continue; }
              r25 = r24.reasoningEffort;
            case 2711:
              handler = 5277;
              r24 = r1[3];
              r24 = r24[8];
              r24 = r24.reasoningEffort;
              if (!(r25 === r24)) { block = 2747; continue; }
              r24 = r1[4];
              r24 = r24.p;
              r24 = r24[8];
              r24.current = r16;
            case 2747:
              handler = 5277;
              r24 = r1[3];
              r25 = r1[4];
              r26 = r25.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.getModelSelectionMemoryCache;
              r25 = r25[3];
              r25 = Reflect.apply(r26, r21, [r25]);
              r24[12] = r25;
              r25 = r24[12];
              r26 = r25 == r16;
              r24 = void 0;
              if (r26) { block = 2813; continue; }
              r24 = r25.pending;
            case 2813:
              handler = 5277;
              r25 = void 0;
              if (!r24) { block = 2832; continue; }
              r24 = r1[3];
              r24 = r24[12];
              r25 = r24.selection;
            case 2832:
              handler = 5277;
              r26 = r1[3];
              r24 = r1[4];
              r26[13] = r25;
              r25 = make39143(r26);
              r26[14] = r25;
              r24 = r24.p;
              r24 = r24[8];
              r24 = r24.current;
              r1[2] = r24;
              if (!(r24 == r16)) { block = 2886; continue; }
              r24 = r1[3];
              r24 = r24[13];
              r1[2] = r24;
            case 2886:
              handler = 5277;
              r24 = r1[2];
              r1[1] = r24;
              if (!(r24 == r16)) { block = 2910; continue; }
              r24 = r1[3];
              r24 = r24[8];
              r1[1] = r24;
            case 2910:
              handler = 5277;
              r24 = r1[3];
              r25 = r1[1];
              r24[15] = r25;
              r26 = H.globalValue("Boolean");
              r25 = r24[15];
              if (!r25) { block = 2955; continue; }
              r24 = r1[3];
              r27 = r24[14];
              r24 = r24[15];
              r24 = Reflect.apply(r27, r21, [r24]);
              r25 = !r24;
            case 2955:
              handler = 5277;
              r24 = r1[3];
              r25 = Reflect.apply(r26, r21, [r25]);
              r24[16] = r25;
              r24 = r24[15];
              r26 = false;
              if (!r24) { block = 3119; continue; }
              r24 = r1[3];
              r25 = r24[8];
              r24 = !r25;
              if (!r25) { block = 3020; continue; }
              r25 = r1[3];
              r27 = r25[15];
              r27 = r27.provider;
              r25 = r25[8];
              r25 = r25.provider;
              r24 = r27 !== r25;
            case 3020:
              handler = 5277;
              if (r24) { block = 3049; continue; }
              r25 = r1[3];
              r27 = r25[15];
              r27 = r27.model;
              r25 = r25[8];
              r25 = r25.model;
              r24 = r27 !== r25;
            case 3049:
              handler = 5277;
              if (r24) { block = 3116; continue; }
              r25 = r1[3];
              r25 = r25[1];
              r25 = r25.routable;
              r25 = r25 !== r20;
              if (!r25) { block = 3113; continue; }
              r27 = r1[3];
              r28 = H.globalValue("Boolean");
              r27 = r27[8];
              r27 = r27.provider;
              if (!r27) { block = 3108; continue; }
              r29 = r1[3];
              r29 = r29[8];
              r27 = r29.model;
            case 3108:
              handler = 5277;
              r25 = Reflect.apply(r28, r21, [r27]);
            case 3113:
              handler = 5277;
              r24 = r25;
            case 3116:
              handler = 5277;
              r26 = r24;
            case 3119:
              handler = 5277;
              r24 = r1[3];
              r25 = r1[4];
              r24[17] = r26;
              r25 = r25.p;
              r25 = r25[20];
              r25 = Reflect.apply(r25, r21, [r15]);
              r24 = r24[15];
              if (!r24) { block = 3184; continue; }
              r24 = r1[3];
              r25 = r24[8];
              if (!r25) { block = 3184; continue; }
              r25 = r24[15];
              r25 = r25.provider;
              r24 = r24[8];
              r24 = r24.provider;
              if (r25 === r24) { block = 3207; continue; }
            case 3184:
              handler = 5277;
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[32];
              r24 = [];
              r24 = Reflect.apply(r25, r21, [r24]);
              block = 3277; continue;
            case 3207:
              handler = 5277;
              r24 = r1[3];
              r25 = r1[4];
              r25 = r25.p;
              r25 = r25[32];
              r27 = H.globalValue("Array");
              r26 = r27.isArray;
              r24 = r24[1];
              r24 = r24.options;
              r24 = Reflect.apply(r26, r27, [r24]);
              if (r24) { block = 3258; continue; }
              r24 = [];
              block = 3272; continue;
            case 3258:
              handler = 5277;
              r26 = r1[3];
              r26 = r26[1];
              r24 = r26.options;
            case 3272:
              handler = 5277;
              r24 = Reflect.apply(r25, r21, [r24]);
            case 3277:
              handler = 5277;
              r25 = r1[4];
              r24 = r25[1];
              if (!r24) { block = 3348; continue; }
              r24 = r1[3];
              r25 = r25.p;
              r27 = r25[19];
              r26 = r24[17];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r25[34];
              r26 = r24[7];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r25[37];
              r26 = r24[10];
              r26 = Reflect.apply(r27, r21, [r26]);
              r25 = r25[39];
              r24 = r24[9];
              r24 = Reflect.apply(r25, r21, [r24]);
            case 3348:
              handler = 5277;
              r24 = r1[3];
              r24 = r24[1];
              r24 = r24.defaultModel;
              r25 = void 0;
              if (!r24) { block = 3429; continue; }
              r24 = r1[3];
              r24 = r24[1];
              r24 = r24.defaultModel;
              r24 = r24.provider;
              r25 = void 0;
              if (!r24) { block = 3429; continue; }
              r24 = r1[3];
              r24 = r24[1];
              r24 = r24.defaultModel;
              r24 = r24.model;
              r25 = void 0;
              if (!r24) { block = 3429; continue; }
              r24 = r1[3];
              r24 = r24[1];
              r25 = r24.defaultModel;
            case 3429:
              handler = 5277;
              r24 = r1[3];
              r24[18] = r25;
              r25 = r24[18];
              if (!r25) { block = 3707; continue; }
              r26 = H.globalValue("Date");
              r25 = r26.now;
              r25 = Reflect.apply(r25, r26, []);
              r24[19] = r25;
              r24 = r24[9];
              if (r24 === r21) { block = 3504; continue; }
              r24 = r1[3];
              r26 = r24[9];
              r25 = r26.includes;
              r24 = r24[18];
              r24 = r24.provider;
              r24 = Reflect.apply(r25, r26, [r24]);
              if (!r24) { block = 3603; continue; }
            case 3504:
              handler = 5277;
              r27 = r1[3];
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.setModelCatalogMemoryCache;
              r24 = r24.p;
              r25 = r24[5];
              r24 = {selection: null, groups: null, routableProviders: null, vendors: null, savedAt: null};
              r28 = r27[18];
              r24.selection = r28;
              r28 = r27[7];
              r24.groups = r28;
              r28 = r27[9];
              r24.routableProviders = r28;
              r28 = r27[10];
              r24.vendors = r28;
              r27 = r27[19];
              r24.savedAt = r27;
              r24 = Reflect.apply(r26, r21, [r25, r24]);
            case 3603:
              handler = 5277;
              r27 = r1[3];
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.saveModelCatalogCache;
              r24 = r24.p;
              r24 = r24[0];
              r25 = r24.session;
              r24 = {groups: null, current: null, routableProviders: null, vendors: null, savedAt: null};
              r28 = r27[7];
              r24.groups = r28;
              r28 = r27[18];
              r24.current = r28;
              r28 = r27[9];
              r24.routableProviders = r28;
              r28 = r27[10];
              r24.vendors = r28;
              r27 = r27[19];
              r24.savedAt = r27;
              r24 = Reflect.apply(r26, r21, [r25, r24]);
            case 3707:
              handler = 5277;
              r24 = r1[3];
              r25 = r24[15];
              if (r25) { block = 3903; continue; }
              r25 = r1[4];
              r26 = r25.p;
              r28 = r26[7];
              r27 = r28.current;
              r27 = r27 + r5;
              r28.current = r27;
              r27 = r25.p.p;
              r29 = r27[0];
              r28 = r27[1];
              r28 = r28[4];
              r28 = Reflect.apply(r29, r21, [r28]);
              r29 = r28.deleteModelSelectionMemoryCache;
              r28 = r25[3];
              r28 = Reflect.apply(r29, r21, [r28]);
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[4];
              r27 = Reflect.apply(r28, r21, [r27]);
              r28 = r27.removeModelSelectionCache;
              r27 = r26[0];
              r27 = r27.session;
              r26 = r26[1];
              r26 = Reflect.apply(r28, r21, [r27, r26]);
              r25 = r25[1];
              if (!r25) { block = 4532; continue; }
              r25 = r1[4];
              r25 = r25.p;
              r26 = r25[23];
              r26 = Reflect.apply(r26, r21, [r15]);
              r26 = r25[25];
              r26 = Reflect.apply(r26, r21, [r15]);
              r26 = r25[28];
              r26 = Reflect.apply(r26, r21, [r21]);
              r26 = r25[26];
              r26 = Reflect.apply(r26, r21, [r21]);
              r26 = r25[21];
              r25 = r25[4];
              r25 = Reflect.apply(r25, r21, [r14]);
              r25 = Reflect.apply(r26, r21, [r25]);
              block = 4532; continue;
            case 3903:
              handler = 5277;
              r25 = r24[8];
              if (!r25) { block = 3932; continue; }
              r25 = r1[4];
              r25 = r25.p;
              r25 = r25[9];
              r24 = r24[8];
              r25.current = r24;
            case 3932:
              handler = 5277;
              r24 = r1[3];
              r25 = r1[4];
              r25 = r25.p;
              r26 = r25[7];
              r25 = r26.current;
              r25 = r25 + r5;
              r26.current = r25;
              r26 = H.globalValue("Date");
              r25 = r26.now;
              r25 = Reflect.apply(r25, r26, []);
              r24[20] = r25;
              r24 = r24[17];
              if (r24) { block = 4077; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r27 = r25[0];
              r26 = r25[1];
              r26 = r26[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.deleteModelSelectionMemoryCache;
              r26 = r24[3];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.removeModelSelectionCache;
              r24 = r24.p;
              r25 = r24[0];
              r25 = r25.session;
              r24 = r24[1];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              block = 4180; continue;
            case 4077:
              handler = 5277;
              r27 = r1[3];
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.setModelSelectionMemoryCache;
              r25 = r24[3];
              r24 = {selection: null, groups: null, routableProviders: null, vendors: null, savedAt: null, pending: null};
              r28 = r27[15];
              r24.selection = r28;
              r28 = r27[7];
              r24.groups = r28;
              r28 = r27[9];
              r24.routableProviders = r28;
              r28 = r27[10];
              r24.vendors = r28;
              r28 = r27[20];
              r24.savedAt = r28;
              r27 = r27[16];
              r24.pending = r27;
              r24 = Reflect.apply(r26, r21, [r25, r24]);
            case 4180:
              handler = 5277;
              r25 = r1[4];
              r24 = r25[1];
              if (!r24) { block = 4402; continue; }
              r24 = r1[3];
              r25 = r25.p;
              r27 = r25[23];
              r26 = r24[15];
              r26 = r26.provider;
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r25[25];
              r26 = r24[15];
              r26 = r26.model;
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r25[28];
              r25 = r24[15];
              r25 = r25.reasoningEffort;
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r24[7];
              r25 = r26.find;
              r24 = make39144(r24);
              r25 = Reflect.apply(r25, r26, [r24]);
              r24 = r25 == r16;
              r26 = void 0;
              if (r24) { block = 4310; continue; }
              r24 = r1[3];
              r27 = r25.models;
              r25 = r27.find;
              r24 = make39145(r24);
              r26 = Reflect.apply(r25, r27, [r24]);
            case 4310:
              handler = 5277;
              r24 = r1[3];
              r25 = r1[4];
              r24[21] = r26;
              r25 = r25.p;
              r27 = r25[21];
              r25 = r24[21];
              if (r25) { block = 4348; continue; }
              r25 = r24[15];
              r26 = r25.model;
              block = 4357; continue;
            case 4348:
              handler = 5277;
              r24 = r24[21];
              r26 = r24.name;
            case 4357:
              handler = 5277;
              r24 = r1[3];
              r25 = r1[4];
              r26 = Reflect.apply(r27, r21, [r26]);
              r25 = r25.p;
              r25 = r25[26];
              r26 = r24[21];
              r27 = r26 == r16;
              r24 = void 0;
              if (r27) { block = 4397; continue; }
              r24 = r26.reasoning;
            case 4397:
              handler = 5277;
              r24 = Reflect.apply(r25, r21, [r24]);
            case 4402:
              handler = 5277;
              r29 = r1[3];
              r24 = r29[17];
              if (!r24) { block = 4532; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r28 = r25.saveModelCache;
              r25 = r24.p;
              r26 = r25[0];
              r34 = r26.session;
              r33 = r25[1];
              r25 = {groups: null, current: null, routableProviders: null, vendors: null, savedAt: null, pending: null};
              r30 = r29[7];
              r25.groups = r30;
              r30 = r29[15];
              r25.current = r30;
              r30 = r29[9];
              r25.routableProviders = r30;
              r30 = r29[10];
              r25.vendors = r30;
              r30 = r29[20];
              r25.savedAt = r30;
              r29 = r29[16];
              r25.pending = r29;
              r31 = r24[7];
              r35 = void 0;
              r32 = r25;
              r24 = Reflect.apply(r28, r35, [r34, r33, r32, r31]);
            case 4532:
              handler = 5277;
              r1[6] = r5;
            case 4536:
              handler = 5277;
              r1[6] = r23;
              r24 = r1[3];
              r24 = r24[0];
              if (r24) { block = 4616; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 4616; continue; }
              r24 = r1[4];
              r24 = r24.p;
              r24 = r24[42];
              r24 = Reflect.apply(r24, r21, [r20]);
            case 4616:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 4635:
              handler = 5277;
              r25 = r1[3];
              r24 = r1[4];
              r25[0] = r17;
              r24 = r24.p;
              r24 = r24[13];
              r24 = r24.current;
              if (r24) { block = 4806; continue; }
              r24 = r1[3];
              r25 = r1[4];
              r29 = H.globalValue("Math");
              r28 = r29.min;
              r26 = r25.p.p;
              r27 = r26[8];
              r30 = r26[7];
              r25 = r25.p;
              r26 = r25[14];
              r33 = r26.current;
              r34 = r4;
              r26 = r34 ** r33;
              r26 = r30 * r26;
              r26 = Reflect.apply(r28, r29, [r27, r26]);
              r24[6] = r26;
              r27 = r25[14];
              r29 = H.globalValue("Math");
              r28 = r29.min;
              r26 = r25[14];
              r26 = r26.current;
              r26 = r26 + r5;
              r26 = Reflect.apply(r28, r29, [r26, r18]);
              r27.current = r26;
              r25 = r25[13];
              r27 = H.globalValue("setTimeout");
              r26 = r24[6];
              r24 = r24.p;
              r24 = make39142(r24);
              r24 = Reflect.apply(r27, r21, [r24, r26]);
              r25.current = r24;
            case 4806:
              handler = 5277;
              r1[6] = r23;
              r24 = r1[3];
              r24 = r24[0];
              if (r24) { block = 4886; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 4886; continue; }
              r24 = r1[4];
              r24 = r24.p;
              r24 = r24[42];
              r24 = Reflect.apply(r24, r21, [r20]);
            case 4886:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 4905:
              handler = 5277;
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r27 = r25.isModelSessionGenerationCurrent;
              r25 = r24.p;
              r26 = r25[0];
              r26 = r26.session;
              r25 = r25[1];
              r24 = r24[7];
              r24 = Reflect.apply(r27, r21, [r26, r25, r24]);
              if (!r24) { block = 5072; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isModelCatalogGenerationCurrent;
              r25 = r24.p;
              r25 = r25[0];
              r25 = r25.session;
              r24 = r24[8];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 5072; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (r24) { block = 5171; continue; }
            case 5072:
              handler = 5277;
              r1[6] = r23;
              r24 = r1[3];
              r24 = r24[0];
              if (r24) { block = 5152; continue; }
              r24 = r1[4];
              r25 = r24.p.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[4];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.isCurrentModelRequest;
              r25 = r24[3];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              if (!r24) { block = 5152; continue; }
              r24 = r1[4];
              r24 = r24.p;
              r24 = r24[42];
              r24 = Reflect.apply(r24, r21, [r20]);
            case 5152:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 5171:
              handler = 5277;
              r24 = r1[4];
              r1[6] = r7;
              r25 = r24.p;
              r27 = r25[0];
              r26 = r27.models;
              r25 = r25[1];
              r28 = r24[0];
              r24 = void 0;
              if (!r28) { block = 5216; continue; }
              r24 = {fresh: true};
            case 5216:
              handler = 5277;
              r25 = Reflect.apply(r26, r27, [r25, r24]);
              r1[7] = r22;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 5249:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 5268:
              handler = 5277;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 5277:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[5] = r24;
              r24 = r1[6];
              if (r23 === r24) { block = 5329; continue; }
              if (r5 === r24) { block = 5320; continue; }
              if (r4 === r24) { block = 5311; continue; }
              r1[7] = r7;
              block = 92; continue;
            case 5311:
              handler = -1;
              r1[7] = r4;
              block = 92; continue;
            case 5320:
              handler = -1;
              r1[7] = r5;
              block = 92; continue;
            case 5329:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 5338:
              handler = -1;
              if (r3 === r5) { block = 5370; continue; }
              if (r3 === r4) { block = 5358; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 5358:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 5370:
              handler = -1;
              throw r0;
            case 5372:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r34 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r34);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38766
  function make38766(env) {
    return H.capture(function fn38766() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make39146(scope));
    }, env);
  }

  // F38767
  function make38767(env) {
    return H.capture(function fn38767(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F38768
  function make38768(env) {
    return H.capture(function fn38768(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F38769
  function make38769(env) {
    return H.capture(function fn38769(arg1) {
      const get_map = arg1.map;
      const value = make39147(env);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F38770
  function make38770(env) {
    return H.capture(function fn38770() {
      const get_p = env.p;
      const value = get_p[0];
      const get_setModelOption = value.setModelOption;
      const value2 = get_p[1];
      const value3 = get_p[22];
      const value4 = env[0];
      const get_id = value4.id;
      const value5 = env[1];
      return Reflect.apply(get_setModelOption, value, [value2, value3, get_id, value5]);
    }, env);
  }

  // F38771
  function make38771(env) {
    return H.capture(function fn38771(arg1) {
      const get_map = arg1.map;
      const value = make39148(env);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F39141
  function make39141(env) {
    return H.capture(function fn39141(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[6];
      return global_setTimeout(arg1, value);
    }, env);
  }

  // F39142
  function make39142(env) {
    return H.capture(function fn39142() {
      const get_p = env.p;
      const value = get_p[13];
      value.current = null;
      const value2 = get_p[44];
      const value3 = env[1];
      value2(true, value3);
      return void 0;
    }, env);
  }

  // F39143 · sameAsHost
  function make39143(env) {
    return H.capture(function sameAsHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r4;
      if (r1) {
        r1 = r3[8];
      }
      if (r1) {
        r6 = r4.provider;
        r5 = r3[8];
        r5 = r5.provider;
        r1 = r6 === r5;
      }
      if (r1) {
        r6 = r4.model;
        r5 = r3[8];
        r5 = r5.model;
        r1 = r6 === r5;
      }
      if (r1) {
        r4 = r4.reasoningEffort;
        r3 = r3[8];
        r3 = r3.reasoningEffort;
        r1 = r4 === r3;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F39144
  function make39144(env) {
    return H.capture(function fn39144(arg1) {
      const get_id = arg1.id;
      const value = env[15];
      const get_provider = value.provider;
      return get_id === get_provider;
    }, env);
  }

  // F39145
  function make39145(env) {
    return H.capture(function fn39145(arg1) {
      const get_id = arg1.id;
      const value = env[15];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  // F39146 · ?anon_0_
  function make39146(env) {
    return H.capture(function fn39146() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 3071; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = r16.p;
              r13 = true;
              r12 = "";
              r11 = false;
              r10 = null;
              r9 = "misc.model.loadFailedRetry";
              r8 = globalThis;
              if (r18 === r7) { block = 3037; continue; }
            case 69:
              handler = 2989;
              r2 = r4;
              r1[8] = r4;
              r18 = r1[7];
              if (r17 === r18) { block = 2830; continue; }
              if (r5 === r18) { block = 2706; continue; }
              if (r4 === r18) { block = 2382; continue; }
              if (r3 === r5) { block = 2373; continue; }
              if (r3 === r4) { block = 2239; continue; }
              r19 = r1[3];
              r18 = r1[4];
              r19[0] = r0;
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r15, [r19]);
              r21 = r19.isModelSessionGenerationCurrent;
              r19 = r18.p;
              r20 = r19[0];
              r20 = r20.session;
              r19 = r19[1];
              r18 = r18[3];
              r18 = Reflect.apply(r21, r15, [r20, r19, r18]);
              if (!r18) { block = 2105; continue; }
              r18 = r1[4];
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.isModelCatalogGenerationCurrent;
              r19 = r18.p;
              r19 = r19[0];
              r19 = r19.session;
              r18 = r18[1];
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              if (!r18) { block = 2105; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[12];
              r18 = r18.current;
              if (!r18) { block = 2105; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r19 = r18[11];
              r19 = r19.current;
              r18 = r18[6];
              if (!(r19 === r18)) { block = 2105; continue; }
              r18 = r1[4];
              r19 = r18[2];
              r18 = r18.p;
              r18 = r18[7];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 2105; continue; }
              r18 = r1[3];
              r19 = r18[0];
              if (!r19) { block = 2105; continue; }
              r20 = H.globalValue("Array");
              r19 = r20.isArray;
              r18 = r18[0];
              r18 = r18.groups;
              r18 = Reflect.apply(r19, r20, [r18]);
              if (!r18) { block = 2105; continue; }
              r18 = r1[3];
              r18 = r18[0];
              r18 = r18.pending;
              if (r18 === r13) { block = 2105; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r19 = r19.p;
              r21 = r19[43];
              r19 = r18[0];
              r20 = r19.groups;
              r19 = r18[0];
              r19 = r19.routableProviders;
              r19 = Reflect.apply(r21, r15, [r20, r19]);
              r18 = r18[0];
              r18 = r18.defaultModel;
              r20 = void 0;
              if (!r18) { block = 512; continue; }
              r18 = r1[3];
              r18 = r18[0];
              r18 = r18.defaultModel;
              r18 = r18.provider;
              r20 = void 0;
              if (!r18) { block = 512; continue; }
              r18 = r1[3];
              r18 = r18[0];
              r18 = r18.defaultModel;
              r18 = r18.model;
              r20 = void 0;
              if (!r18) { block = 512; continue; }
              r18 = r1[3];
              r18 = r18[0];
              r20 = r18.defaultModel;
            case 512:
              handler = 2989;
              r19 = r1[3];
              r18 = r1[4];
              r19[1] = r20;
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.peekPendingNewSessionModel;
              r18 = r18.p;
              r19 = r18[0];
              r19 = r19.session;
              r18 = r18[3];
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              r1[0] = r18;
              if (!(r18 == r10)) { block = 635; continue; }
              r18 = r1[4];
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[6];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.appModelDefault;
              r18 = r18.p;
              r18 = r18[0];
              r18 = r18.session;
              r18 = Reflect.apply(r19, r15, [r18]);
              r1[0] = r18;
            case 635:
              handler = 2989;
              r18 = r1[3];
              r19 = r1[0];
              r18[2] = r19;
              r18 = r18[2];
              r1[1] = r18;
              if (!(r18 == r10)) { block = 671; continue; }
              r18 = r1[3];
              r18 = r18[1];
              r1[1] = r18;
            case 671:
              handler = 2989;
              r18 = r1[3];
              r19 = r1[1];
              r18[3] = r19;
              r19 = r18[0];
              r19 = r19.current;
              r18[4] = r19;
              r18 = r18[1];
              r1[2] = r18;
              if (!(r18 == r10)) { block = 720; continue; }
              r18 = r1[3];
              r18 = r18[2];
              r1[2] = r18;
            case 720:
              handler = 2989;
              r21 = r1[3];
              r18 = r1[2];
              r21[5] = r18;
              r18 = r21[5];
              if (!r18) { block = 849; continue; }
              r18 = r1[4];
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.saveModelCatalogCache;
              r18 = r18.p;
              r18 = r18[0];
              r19 = r18.session;
              r18 = {groups: null, current: null, vendors: null, routableProviders: null};
              r22 = r21[0];
              r22 = r22.groups;
              r18.groups = r22;
              r22 = r21[5];
              r18.current = r22;
              r22 = r21[0];
              r22 = r22.vendors;
              r18.vendors = r22;
              r21 = r21[0];
              r21 = r21.routableProviders;
              r18.routableProviders = r21;
              r18 = Reflect.apply(r20, r15, [r19, r18]);
            case 849:
              handler = 2989;
              r18 = r1[3];
              r19 = r1[4];
              r20 = r19[0];
              r18[6] = r20;
              r20 = r18[6];
              if (!r20) { block = 1069; continue; }
              r19 = r19.p;
              r21 = r19[34];
              r20 = r18[0];
              r20 = r20.groups;
              r20 = Reflect.apply(r21, r15, [r20]);
              r21 = r19[37];
              r20 = r18[0];
              r20 = r20.vendors;
              r20 = Reflect.apply(r21, r15, [r20]);
              r20 = r19[39];
              r19 = r18[0];
              r19 = r19.routableProviders;
              r19 = Reflect.apply(r20, r15, [r19]);
              r18 = r18[4];
              if (!r18) { block = 976; continue; }
              r18 = r1[3];
              r19 = r18[3];
              if (!r19) { block = 976; continue; }
              r19 = r18[3];
              r19 = r19.provider;
              r18 = r18[4];
              r18 = r18.provider;
              if (r19 === r18) { block = 999; continue; }
            case 976:
              handler = 2989;
              r18 = r1[4];
              r18 = r18.p;
              r19 = r18[32];
              r18 = [];
              r18 = Reflect.apply(r19, r15, [r18]);
              block = 1069; continue;
            case 999:
              handler = 2989;
              r18 = r1[3];
              r19 = r1[4];
              r19 = r19.p;
              r19 = r19[32];
              r21 = H.globalValue("Array");
              r20 = r21.isArray;
              r18 = r18[0];
              r18 = r18.options;
              r18 = Reflect.apply(r20, r21, [r18]);
              if (r18) { block = 1050; continue; }
              r18 = [];
              block = 1064; continue;
            case 1050:
              handler = 2989;
              r20 = r1[3];
              r20 = r20[0];
              r18 = r20.options;
            case 1064:
              handler = 2989;
              r18 = Reflect.apply(r19, r15, [r18]);
            case 1069:
              handler = 2989;
              r18 = r1[3];
              r19 = r1[4];
              r20 = r19.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r15, [r20]);
              r21 = r20.peekPendingNewSessionModel;
              r19 = r19.p;
              r20 = r19[0];
              r20 = r20.session;
              r19 = r19[3];
              r19 = Reflect.apply(r21, r15, [r20, r19]);
              r18[7] = r19;
              r18 = r18[7];
              if (!r18) { block = 1226; continue; }
              r20 = r1[3];
              r18 = r20[6];
              if (!r18) { block = 1226; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r19 = r18[45];
              r18 = {groups: null, current: null, vendors: null, routableProviders: null};
              r21 = r20[0];
              r21 = r21.groups;
              r18.groups = r21;
              r21 = r20[7];
              r18.current = r21;
              r21 = r20[0];
              r21 = r21.vendors;
              r18.vendors = r21;
              r20 = r20[0];
              r20 = r20.routableProviders;
              r18.routableProviders = r20;
              r18 = Reflect.apply(r19, r15, [r18]);
            case 1226:
              handler = 2989;
              r18 = r1[3];
              r19 = r18[7];
              if (r19) { block = 1657; continue; }
              r19 = r18[2];
              if (!r19) { block = 1657; continue; }
              r19 = r1[4];
              r19 = r19.p;
              r20 = r19[7];
              r19 = r20.current;
              r19 = r19 + r5;
              r20.current = r19;
              r20 = r18[6];
              r21 = r1[3];
              r19 = r1[4];
              r19 = r19.p;
              if (r20) { block = 1514; continue; }
              r22 = r19[23];
              r20 = r21[2];
              r20 = r20.provider;
              r20 = Reflect.apply(r22, r15, [r20]);
              r22 = r19[25];
              r20 = r21[2];
              r20 = r20.model;
              r20 = Reflect.apply(r22, r15, [r20]);
              r22 = r19[28];
              r20 = r21[2];
              r20 = r20.reasoningEffort;
              r20 = Reflect.apply(r22, r15, [r20]);
              r20 = r21[0];
              r23 = r20.groups;
              r22 = r23.find;
              r20 = make39265(r21);
              r22 = Reflect.apply(r22, r23, [r20]);
              r20 = r22 == r10;
              r23 = void 0;
              if (r20) { block = 1413; continue; }
              r20 = r1[3];
              r24 = r22.models;
              r22 = r24.find;
              r20 = make39266(r20);
              r23 = Reflect.apply(r22, r24, [r20]);
            case 1413:
              handler = 2989;
              r20 = r1[3];
              r22 = r1[4];
              r20[8] = r23;
              r22 = r22.p;
              r24 = r22[21];
              r20 = r20[8];
              r22 = r20 == r10;
              r23 = void 0;
              if (r22) { block = 1451; continue; }
              r23 = r20.name;
            case 1451:
              handler = 2989;
              if (r23) { block = 1467; continue; }
              r20 = r1[3];
              r20 = r20[2];
              r23 = r20.model;
            case 1467:
              handler = 2989;
              r20 = r1[3];
              r22 = r1[4];
              r23 = Reflect.apply(r24, r15, [r23]);
              r22 = r22.p;
              r22 = r22[26];
              r23 = r20[8];
              r24 = r23 == r10;
              r20 = void 0;
              if (r24) { block = 1507; continue; }
              r20 = r23.reasoning;
            case 1507:
              handler = 2989;
              r20 = Reflect.apply(r22, r15, [r20]);
              block = 1583; continue;
            case 1514:
              handler = 2989;
              r20 = r19[45];
              r19 = {groups: null, current: null, vendors: null, routableProviders: null};
              r22 = r21[0];
              r22 = r22.groups;
              r19.groups = r22;
              r22 = r21[2];
              r19.current = r22;
              r22 = r21[0];
              r22 = r22.vendors;
              r19.vendors = r22;
              r21 = r21[0];
              r21 = r21.routableProviders;
              r19.routableProviders = r21;
              r19 = Reflect.apply(r20, r15, [r19]);
            case 1583:
              handler = 2989;
              r19 = r1[3];
              r20 = r1[4];
              r20 = r20.p;
              r20 = r20[19];
              r19 = r19[0];
              r21 = r19.routableProviders;
              r19 = null;
              if (!r21) { block = 1647; continue; }
              r21 = r1[3];
              r22 = r21[0];
              r23 = r22.routableProviders;
              r22 = r23.includes;
              r21 = r21[2];
              r21 = r21.provider;
              r19 = Reflect.apply(r22, r23, [r21]);
            case 1647:
              handler = 2989;
              r19 = Reflect.apply(r20, r15, [r19]);
              block = 2079; continue;
            case 1657:
              handler = 2989;
              r19 = r18[7];
              if (r19) { block = 2079; continue; }
              r19 = r18[1];
              if (!r19) { block = 2079; continue; }
              r19 = r1[4];
              r19 = r19.p;
              r20 = r19[7];
              r19 = r20.current;
              r19 = r19 + r5;
              r20.current = r19;
              r19 = r18[6];
              r20 = r1[3];
              r18 = r1[4];
              r18 = r18.p;
              if (r19) { block = 1941; continue; }
              r21 = r18[23];
              r19 = r20[1];
              r19 = r19.provider;
              r19 = Reflect.apply(r21, r15, [r19]);
              r21 = r18[25];
              r19 = r20[1];
              r19 = r19.model;
              r19 = Reflect.apply(r21, r15, [r19]);
              r21 = r18[28];
              r19 = r20[1];
              r19 = r19.reasoningEffort;
              r19 = Reflect.apply(r21, r15, [r19]);
              r19 = r20[0];
              r22 = r19.groups;
              r21 = r22.find;
              r19 = make39267(r20);
              r21 = Reflect.apply(r21, r22, [r19]);
              r19 = r21 == r10;
              r22 = void 0;
              if (r19) { block = 1840; continue; }
              r19 = r1[3];
              r23 = r21.models;
              r21 = r23.find;
              r19 = make39268(r19);
              r22 = Reflect.apply(r21, r23, [r19]);
            case 1840:
              handler = 2989;
              r19 = r1[3];
              r21 = r1[4];
              r19[9] = r22;
              r21 = r21.p;
              r23 = r21[21];
              r19 = r19[9];
              r21 = r19 == r10;
              r22 = void 0;
              if (r21) { block = 1878; continue; }
              r22 = r19.name;
            case 1878:
              handler = 2989;
              if (r22) { block = 1894; continue; }
              r19 = r1[3];
              r19 = r19[1];
              r22 = r19.model;
            case 1894:
              handler = 2989;
              r19 = r1[3];
              r21 = r1[4];
              r22 = Reflect.apply(r23, r15, [r22]);
              r21 = r21.p;
              r21 = r21[26];
              r22 = r19[9];
              r23 = r22 == r10;
              r19 = void 0;
              if (r23) { block = 1934; continue; }
              r19 = r22.reasoning;
            case 1934:
              handler = 2989;
              r19 = Reflect.apply(r21, r15, [r19]);
              block = 2010; continue;
            case 1941:
              handler = 2989;
              r19 = r18[45];
              r18 = {groups: null, current: null, vendors: null, routableProviders: null};
              r21 = r20[0];
              r21 = r21.groups;
              r18.groups = r21;
              r21 = r20[1];
              r18.current = r21;
              r21 = r20[0];
              r21 = r21.vendors;
              r18.vendors = r21;
              r20 = r20[0];
              r20 = r20.routableProviders;
              r18.routableProviders = r20;
              r18 = Reflect.apply(r19, r15, [r18]);
            case 2010:
              handler = 2989;
              r18 = r1[3];
              r19 = r1[4];
              r19 = r19.p;
              r19 = r19[19];
              r18 = r18[0];
              r20 = r18.routableProviders;
              r18 = null;
              if (!r20) { block = 2074; continue; }
              r20 = r1[3];
              r21 = r20[0];
              r22 = r21.routableProviders;
              r21 = r22.includes;
              r20 = r20[1];
              r20 = r20.provider;
              r18 = Reflect.apply(r21, r22, [r20]);
            case 2074:
              handler = 2989;
              r18 = Reflect.apply(r19, r15, [r18]);
            case 2079:
              handler = 2989;
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[20];
              r18 = Reflect.apply(r18, r15, [r12]);
              r1[6] = r5;
              block = 2572; continue;
            case 2105:
              handler = 2989;
              r1[6] = r17;
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[12];
              r18 = r18.current;
              if (!r18) { block = 2220; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r19 = r18[11];
              r19 = r19.current;
              r18 = r18[6];
              if (!(r19 === r18)) { block = 2220; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[47];
              r18 = r18.current;
              r19 = r18 == r10;
              r20 = void 0;
              if (r19) { block = 2186; continue; }
              r20 = r18.promise;
            case 2186:
              handler = 2989;
              r18 = r1[4];
              r19 = r18[4];
              if (!(r20 === r19)) { block = 2220; continue; }
              r18 = r18.p;
              r19 = r18[42];
              r19 = Reflect.apply(r19, r15, [r11]);
              r18 = r18[18];
              r18 = Reflect.apply(r18, r15, [r11]);
            case 2220:
              handler = 2989;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 2239:
              handler = 2989;
              r1[6] = r17;
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[12];
              r18 = r18.current;
              if (!r18) { block = 2354; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r19 = r18[11];
              r19 = r19.current;
              r18 = r18[6];
              if (!(r19 === r18)) { block = 2354; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[47];
              r18 = r18.current;
              r19 = r18 == r10;
              r20 = void 0;
              if (r19) { block = 2320; continue; }
              r20 = r18.promise;
            case 2320:
              handler = 2989;
              r18 = r1[4];
              r19 = r18[4];
              if (!(r20 === r19)) { block = 2354; continue; }
              r18 = r18.p;
              r19 = r18[42];
              r19 = Reflect.apply(r19, r15, [r11]);
              r18 = r18[18];
              r18 = Reflect.apply(r18, r15, [r11]);
            case 2354:
              handler = 2989;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 2373:
              handler = 2989;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2382:
              handler = 2989;
              r18 = r1[4];
              r1[6] = r5;
              r18 = r18.p;
              r18 = r18[12];
              r18 = r18.current;
              if (!r18) { block = 2572; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r19 = r18[11];
              r19 = r19.current;
              r18 = r18[6];
              if (!(r19 === r18)) { block = 2572; continue; }
              r18 = r1[4];
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.isModelCatalogGenerationCurrent;
              r19 = r18.p;
              r19 = r19[0];
              r19 = r19.session;
              r18 = r18[1];
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              if (!r18) { block = 2572; continue; }
              r18 = r1[4];
              r19 = r18.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.getModelCatalogCache;
              r18 = r18.p;
              r18 = r18[0];
              r18 = r18.session;
              r18 = Reflect.apply(r19, r15, [r18]);
              if (r18) { block = 2572; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r19 = r18[20];
              r18 = r18[4];
              r18 = Reflect.apply(r18, r15, [r9]);
              r18 = Reflect.apply(r19, r15, [r18]);
            case 2572:
              handler = 2989;
              r1[6] = r17;
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[12];
              r18 = r18.current;
              if (!r18) { block = 2687; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r19 = r18[11];
              r19 = r19.current;
              r18 = r18[6];
              if (!(r19 === r18)) { block = 2687; continue; }
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[47];
              r18 = r18.current;
              r19 = r18 == r10;
              r20 = void 0;
              if (r19) { block = 2653; continue; }
              r20 = r18.promise;
            case 2653:
              handler = 2989;
              r18 = r1[4];
              r19 = r18[4];
              if (!(r20 === r19)) { block = 2687; continue; }
              r18 = r18.p;
              r19 = r18[42];
              r19 = Reflect.apply(r19, r15, [r11]);
              r18 = r18[18];
              r18 = Reflect.apply(r18, r15, [r11]);
            case 2687:
              handler = 2989;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 2706:
              handler = 2989;
              r19 = r1[4];
              r18 = r1[5];
              r6 = r18;
              r1[6] = r17;
              r19 = r19.p;
              r19 = r19[12];
              r19 = r19.current;
              if (!r19) { block = 2828; continue; }
              r19 = r1[4];
              r19 = r19.p;
              r20 = r19[11];
              r20 = r20.current;
              r19 = r19[6];
              if (!(r20 === r19)) { block = 2828; continue; }
              r19 = r1[4];
              r19 = r19.p;
              r19 = r19[47];
              r19 = r19.current;
              r20 = r19 == r10;
              r21 = void 0;
              if (r20) { block = 2794; continue; }
              r21 = r19.promise;
            case 2794:
              handler = 2989;
              r19 = r1[4];
              r20 = r19[4];
              if (!(r21 === r20)) { block = 2828; continue; }
              r19 = r19.p;
              r20 = r19[42];
              r20 = Reflect.apply(r20, r15, [r11]);
              r19 = r19[18];
              r19 = Reflect.apply(r19, r15, [r11]);
            case 2828:
              handler = 2989;
              throw r18;
            case 2830:
              handler = 2989;
              if (r3 === r5) { block = 2980; continue; }
              if (r3 === r4) { block = 2961; continue; }
              r1[4] = r16;
              r18 = H.scope(null);
              r1[3] = r18;
              r18[0] = r15;
              r18[1] = r15;
              r18[2] = r15;
              r18[3] = r15;
              r18[4] = r15;
              r18[5] = r15;
              r18[6] = r15;
              r18[7] = r15;
              r18[8] = r15;
              r18[9] = r15;
              r18 = r14[42];
              r18 = Reflect.apply(r18, r15, [r13]);
              r1[6] = r4;
              r20 = r14[0];
              r19 = r20.models;
              r18 = {fresh: true};
              r19 = Reflect.apply(r19, r20, [r12, r18]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 2961:
              handler = 2989;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 2980:
              handler = 2989;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2989:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[5] = r18;
              r18 = r1[6];
              if (r17 === r18) { block = 3028; continue; }
              if (r5 === r18) { block = 3019; continue; }
              r1[7] = r4;
              block = 69; continue;
            case 3019:
              handler = -1;
              r1[7] = r5;
              block = 69; continue;
            case 3028:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 3037:
              handler = -1;
              if (r3 === r5) { block = 3069; continue; }
              if (r3 === r4) { block = 3057; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3057:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3069:
              handler = -1;
              throw r0;
            case 3071:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39147
  function make39147(env) {
    return H.capture(function fn39147(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r0 = r2[0];
      r1 = r0.id;
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[1];
        H.own(r1, "value", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F39148
  function make39148(env) {
    return H.capture(function fn39148(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.id;
      r0 = r2[0];
      r1 = r0.id;
      r0 = r3;
      if (!(!(r4 === r1))) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[2];
        H.own(r1, "value", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F39265
  function make39265(env) {
    return H.capture(function fn39265(arg1) {
      const get_id = arg1.id;
      const value = env[2];
      const get_provider = value.provider;
      return get_id === get_provider;
    }, env);
  }

  // F39266
  function make39266(env) {
    return H.capture(function fn39266(arg1) {
      const get_id = arg1.id;
      const value = env[2];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  // F39267
  function make39267(env) {
    return H.capture(function fn39267(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      const get_provider = value.provider;
      return get_id === get_provider;
    }, env);
  }

  // F39268
  function make39268(env) {
    return H.capture(function fn39268(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  return make2917(void 0);
};

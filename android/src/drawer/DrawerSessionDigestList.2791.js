// Metro 2791 · DrawerSessionDigestList
module.exports = function(H) {
  // F2792
  function make2792(env) {
    return H.capture(function module2791(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerSessionDigestList = make18326(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {list: null, empty: null, note: null, batch: null, batchText: null};
      const value14 = {paddingBottom: 4};
      value13.list = value14;
      const value15 = {fontSize: 13, lineHeight: 20, textAlign: "center", marginTop: 12, marginBottom: 8};
      value13.empty = value15;
      const value16 = {fontSize: 11, lineHeight: 16, textAlign: "center", paddingHorizontal: 16, marginTop: 4, marginBottom: 8};
      value13.note = value16;
      const value17 = {marginHorizontal: 12, marginBottom: 6, paddingVertical: 8, borderRadius: 10, alignItems: "center"};
      value13.batch = value17;
      const value18 = {fontSize: 12, fontWeight: "600"};
      value13.batchText = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value19;
      return void 0;
    }, env);
  }

  // F18326 · DrawerSessionDigestList
  function make18326(env) {
    return H.capture(function DrawerSessionDigestList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r21 = H.scope(env);
              r0 = arg1;
              r25 = r0.items;
              r21[0] = r25;
              r1 = r0.activeSessionId;
              r21[1] = r1;
              r11 = r0.palette;
              r21[2] = r11;
              r1 = r0.colors;
              r21[3] = r1;
              r13 = r0.emptyText;
              r8 = r0.footnote;
              r1 = r0.deviceNames;
              r21[4] = r1;
              r17 = void 0;
              r17 = void 0;
              r17 = void 0;
              r3 = void 0;
              if (!(r17 === r3)) { block = 80; continue; }
              r17 = false;
            case 80:
              handler = -1;
              r9 = env;
              r4 = r0.onOpen;
              r21[5] = r4;
              r14 = r0.onOpenMenu;
              r21[6] = r14;
              r12 = void 0;
              r12 = void 0;
              r12 = void 0;
              r21[7] = r12;
              r5 = r0.onTogglePin;
              r21[8] = r5;
              r15 = r0.deviceRows;
              r21[9] = r15;
              r21[10] = r3;
              r21[11] = r3;
              r21[12] = r3;
              r21[13] = r3;
              r21[14] = r3;
              r21[15] = r3;
              r21[16] = r3;
              r21[17] = r3;
              r21[18] = r3;
              r21[19] = r3;
              r21[20] = r3;
              r1 = r9[0];
              r0 = r9[1];
              r2 = r0[6];
              r2 = Reflect.apply(r1, r3, [r2]);
              r2 = r2.useT;
              r27 = Reflect.apply(r2, r3, []);
              r21[10] = r27;
              r2 = r9[2];
              r7 = r2.default;
              r6 = r7.useRef;
              r6 = Reflect.apply(r6, r7, [r14]);
              r21[11] = r6;
              r7 = r2.default;
              r6 = r7.useRef;
              r6 = Reflect.apply(r6, r7, [r12]);
              r21[12] = r6;
              r7 = r2.default;
              r6 = r7.useRef;
              r6 = Reflect.apply(r6, r7, [r5]);
              r21[13] = r6;
              r10 = r2.default;
              r7 = r10.useEffect;
              r6 = [];
              r6[0] = r14;
              r6[1] = r12;
              r6[2] = r5;
              r5 = make29032(r21);
              r5 = Reflect.apply(r7, r10, [r5, r6]);
              r10 = r2.default;
              r7 = r10.useCallback;
              r6 = [];
              r5 = make29033(r21);
              r5 = Reflect.apply(r7, r10, [r5, r6]);
              r21[14] = r5;
              r10 = r2.default;
              r7 = r10.useCallback;
              r6 = [];
              r5 = make29034(r21);
              r5 = Reflect.apply(r7, r10, [r5, r6]);
              r21[15] = r5;
              r10 = r2.default;
              r7 = r10.useCallback;
              r6 = [];
              r5 = make29035(r21);
              r5 = Reflect.apply(r7, r10, [r5, r6]);
              r21[16] = r5;
              r5 = r0[7];
              r5 = Reflect.apply(r1, r3, [r5]);
              r6 = r5.useMeasuredRowHeight;
              r5 = "digest";
              r7 = Reflect.apply(r6, r3, [r5]);
              r5 = r0[8];
              r5 = Reflect.apply(r1, r3, [r5]);
              r5 = r5.useDrawerListPrefix;
              r6 = Reflect.apply(r5, r3, []);
              r10 = r2.default;
              r5 = r10.useState;
              r14 = 0;
              r5 = Reflect.apply(r5, r10, [r14]);
              r18 = r5;
              r10 = H.begin(r18);
              r5 = r18;
              step = H.next(r10); if (step) { r16 = step.value; } else { r10 = r16 = void 0; };
              r5 = r10;
              r12 = r5 === r3;
              r5 = void 0;
              if (r12) { block = 480; continue; }
              r5 = r16;
            case 480:
              handler = -1;
              r16 = void 0;
              if (r12) { block = 510; continue; }
              step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
              r18 = r10;
              r18 = r18 === r3;
              r16 = void 0;
              r12 = r18;
              if (r18) { block = 510; continue; }
              r16 = r19;
              r12 = r18;
            case 510:
              handler = -1;
              r21[17] = r16;
              if (r12) { block = 520; continue; }
              H.close(r10, false);
            case 520:
              handler = -1;
              r18 = r2.default;
              r16 = r18.useEffect;
              r12 = [];
              r12[0] = r15;
              r10 = make29036(r21);
              r10 = Reflect.apply(r16, r18, [r10, r12]);
              r0 = r0[9];
              r0 = Reflect.apply(r1, r3, [r0]);
              r1 = r0.useDrawerWindow;
              r0 = {count: null, rowHeight: null, topOffset: null, enabled: true};
              r10 = r25.length;
              r0.count = r10;
              r0.rowHeight = r7;
              r5 = r6 + r5;
              r0.topOffset = r5;
              r1 = Reflect.apply(r1, r3, [r0]);
              r0 = null;
              if (!r15) { block = 648; continue; }
              r6 = r9[6];
              r12 = r6.jsx;
              r6 = r9[3];
              r10 = r6.View;
              r6 = {onLayout: null, children: null};
              r16 = make29037(r21);
              r6.onLayout = r16;
              r6.children = r15;
              r0 = Reflect.apply(r12, r3, [r10, r6]);
            case 648:
              handler = -1;
              r6 = r1.start;
              r22 = r6 * r7;
              r10 = r25.length;
              r6 = r1.end;
              r6 = r10 - r6;
              r18 = r6 * r7;
              r7 = r2.default;
              r6 = r7.useRef;
              r6 = Reflect.apply(r6, r7, [r4]);
              r21[18] = r6;
              r10 = r2.default;
              r7 = r10.useEffect;
              r6 = [];
              r6[0] = r4;
              r4 = make29038(r21);
              r4 = Reflect.apply(r7, r10, [r4, r6]);
              r7 = r2.default;
              r6 = r7.useRef;
              r4 = globalThis;
              r4 = H.globalValue("Map");
              r10 = void 0;
              r32 = r10;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r10;
              r4 = Reflect.apply(r6, r7, [r4]);
              r21[19] = r4;
              r7 = r2.default;
              r6 = r7.useEffect;
              r4 = [];
              r4[0] = r25;
              r2 = make29039(r21);
              r2 = Reflect.apply(r6, r7, [r2, r4]);
              r2 = make29040(r21);
              r21[20] = r2;
              r2 = r25.length;
              if (r2 === r14) { block = 1310; continue; }
              r4 = make29041(r21);
              r7 = [];
              r6 = r25.slice;
              r2 = r1.start;
              r1 = r1.end;
              r6 = Reflect.apply(r6, r25, [r2, r1]);
              r1 = r6;
              r2 = H.begin(r1);
            case 851:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r10 = r2;
              if (r10 === r3) { block = 889; continue; }
              handler = 882;
              r10 = r7.push;
              r6 = Reflect.apply(r4, r3, [r6]);
              r6 = Reflect.apply(r10, r7, [r6]);
              block = 851; continue;
            case 882:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 889:
              handler = -1;
              r10 = r9[6];
              r4 = r10.jsxs;
              r12 = r9[3];
              r2 = r12.View;
              r1 = {style: null, children: null};
              r15 = r9[7];
              r6 = r15.list;
              r1.style = r6;
              r6 = [];
              r6[0] = r0;
              r16 = null;
              if (!r17) { block = 1121; continue; }
              r19 = r25.length;
              r17 = 1;
              r17 = r19 > r17;
              r16 = null;
              if (!r17) { block = 1121; continue; }
              r20 = r10.jsx;
              r17 = r9[4];
              r19 = r17.default;
              r17 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
              r23 = make29042(r21);
              r17.style = r23;
              r21 = make29043(r21);
              r17.onPress = r21;
              r21 = "drawer.batch.archiveTitle";
              r21 = Reflect.apply(r27, r3, [r21]);
              r17.accessibilityLabel = r21;
              r24 = r10.jsx;
              r21 = r9[5];
              r23 = r21.default;
              r21 = {style: null, children: null};
              r28 = r15.batchText;
              r26 = [];
              r26[0] = r28;
              r28 = {color: null};
              r29 = r11.secondary;
              r28.color = r29;
              r26[1] = r28;
              r21.style = r26;
              r26 = {count: null};
              r25 = r25.length;
              r26.count = r25;
              r25 = "drawer.batch.archiveAll";
              r25 = Reflect.apply(r27, r3, [r25, r26]);
              r21.children = r25;
              r21 = Reflect.apply(r24, r3, [r23, r21]);
              r17.children = r21;
              r16 = Reflect.apply(r20, r3, [r19, r17]);
            case 1121:
              handler = -1;
              r6[1] = r16;
              r16 = null;
              if (!(r22 > r14)) { block = 1167; continue; }
              r20 = r10.jsx;
              r19 = r12.View;
              r17 = {style: null};
              r21 = {height: null};
              r21.height = r22;
              r17.style = r21;
              r16 = Reflect.apply(r20, r3, [r19, r17]);
            case 1167:
              handler = -1;
              r6[2] = r16;
              r6[3] = r7;
              r7 = null;
              if (!(r18 > r14)) { block = 1217; continue; }
              r16 = r10.jsx;
              r14 = r12.View;
              r12 = {style: null};
              r17 = {height: null};
              r17.height = r18;
              r12.style = r17;
              r7 = Reflect.apply(r16, r3, [r14, r12]);
            case 1217:
              handler = -1;
              r6[4] = r7;
              r7 = null;
              if (!r8) { block = 1294; continue; }
              r14 = r10.jsx;
              r10 = r9[5];
              r12 = r10.default;
              r10 = {style: null, children: null};
              r16 = r15.note;
              r15 = [];
              r15[0] = r16;
              r16 = {color: null};
              r17 = r11.tertiary;
              r16.color = r17;
              r15[1] = r16;
              r10.style = r15;
              r10.children = r8;
              r7 = Reflect.apply(r14, r3, [r12, r10]);
            case 1294:
              handler = -1;
              r6[5] = r7;
              r1.children = r6;
              r1 = Reflect.apply(r4, r3, [r2, r1]);
              return r1;
            case 1310:
              handler = -1;
              r6 = r9[6];
              r2 = r6.jsxs;
              r1 = r6.Fragment;
              r4 = [];
              r4[0] = r0;
              r12 = r6.jsx;
              r0 = r9[5];
              r10 = r0.default;
              r7 = {style: null, children: null};
              r9 = r9[7];
              r15 = r9.empty;
              r14 = [];
              r14[0] = r15;
              r15 = {color: null};
              r16 = r11.tertiary;
              r15.color = r16;
              r14[1] = r15;
              r7.style = r14;
              r7.children = r13;
              r7 = Reflect.apply(r12, r3, [r10, r7]);
              r4[1] = r7;
              r5 = null;
              if (!r8) { block = 1477; continue; }
              r7 = r6.jsx;
              r6 = r0.default;
              r0 = {style: null, children: null};
              r10 = r9.note;
              r9 = [];
              r9[0] = r10;
              r10 = {color: null};
              r11 = r11.tertiary;
              r10.color = r11;
              r9[1] = r10;
              r0.style = r9;
              r0.children = r8;
              r5 = Reflect.apply(r7, r3, [r6, r0]);
            case 1477:
              handler = -1;
              r0 = {children: null};
              r4[2] = r5;
              r0.children = r4;
              r0 = Reflect.apply(r2, r3, [r1, r0]);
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

  // F29032
  function make29032(env) {
    return H.capture(function fn29032() {
      const value = env[11];
      const value2 = env[6];
      value.current = value2;
      const value3 = env[12];
      const value4 = env[7];
      value3.current = value4;
      const value5 = env[13];
      const value6 = env[8];
      value5.current = value6;
      return void 0;
    }, env);
  }

  // F29033
  function make29033(env) {
    return H.capture(function fn29033(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r5 = r1[11];
      r4 = r5.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg1;
        r2 = arg2;
        r1 = Reflect.apply(r4, r5, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F29034
  function make29034(env) {
    return H.capture(function fn29034(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[12];
      r3 = r4.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = arg1;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F29035
  function make29035(env) {
    return H.capture(function fn29035(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[13];
      r3 = r4.current;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = arg1;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F29036
  function make29036(env) {
    return H.capture(function fn29036() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[9];
      if (!(r3)) {
        r2 = r2[17];
        r0 = 0;
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29037 · onLayout
  function make29037(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[17];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      return value(get_height);
    }, env);
  }

  // F29038
  function make29038(env) {
    return H.capture(function fn29038() {
      const value = env[18];
      const value2 = env[5];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F29039
  function make29039(env) {
    return H.capture(function fn29039() {
      const value = env[19];
      const get_current = value.current;
      const get_clear = get_current.clear;
      Reflect.apply(get_clear, get_current, []);
      return void 0;
    }, env);
  }

  // F29040 · callbacksFor
  function make29040(env) {
    return H.capture(function callbacksFor(arg1) {
    }, env);
  }

  // F29041 · renderRow
  function make29041(env) {
    return H.capture(function renderRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r8 = env;
      r3 = r8[20];
      if (!(typeof r3 === "function")) {
        r18 = "Trying to call a non-function";
        r3 = H.invalid(r18);
      }
      r3 = arg1;
      r5 = r8[19];
      r7 = r5.current;
      r6 = r7.get;
      r4 = r3.key;
      r4 = Reflect.apply(r6, r7, [r4]);
      if (!(r4)) {
        r6 = H.scope(env);
        r11 = {current: null};
        r11.current = r3;
        r6[0] = r11;
        r7 = {onPress: null};
        r6 = make35115(r6);
        r7.onPress = r6;
        r10 = r5.current;
        r9 = r10.set;
        r6 = r3.key;
        r5 = {itemRef: null, callbacks: null};
        r5.itemRef = r11;
        r5.callbacks = r7;
        r5 = Reflect.apply(r9, r10, [r6, r5]);
      } else {
        r5 = r4.itemRef;
        r5.current = r3;
        r7 = r4.callbacks;
      }
      r5 = r3.workspace;
      if (!(r5)) {
        r6 = r8[10];
        r4 = "sessions.ungrouped";
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r4]);
      }
      r6 = r8[4];
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r10 = r6.get;
        r9 = r3.deviceId;
        if (!(!(r9 == r1))) {
          r9 = "";
        }
        r4 = Reflect.apply(r10, r6, [r9]);
      }
      if (!(r4)) {
        r4 = r3.deviceId;
      }
      if (!(r6)) {
        r9 = r3.snippet;
        if (!(r9)) {
          r9 = r5;
        }
      } else {
        r6 = [];
        r6[0] = r5;
        r6[1] = r4;
        r4 = r3.snippet;
        r6[2] = r4;
        r5 = r6.filter;
        r4 = globalThis;
        r4 = H.globalValue("Boolean");
        r6 = Reflect.apply(r5, r6, [r4]);
        r5 = r6.join;
        r4 = " · ";
        r9 = Reflect.apply(r5, r6, [r4]);
      }
      r4 = env.p;
      r5 = r4[6];
      r6 = r5.jsx;
      r13 = r4[0];
      r12 = r4[1];
      r4 = r12[10];
      r4 = Reflect.apply(r13, r0, [r4]);
      r5 = r4.DrawerSessionRow;
      r4 = {session: null, subline: null, accessibilityLabel: null, palette: null, colors: null, selected: null, onPress: null, onOpenMenu: null, onArchiveSession: null, onTogglePin: null};
      r10 = r3.session;
      r4.session = r10;
      r4.deviceId = r3.deviceId;
      r4.subline = r9;
      r11 = r8[10];
      r10 = {title: null, workspace: null};
      r12 = r12[11];
      r12 = Reflect.apply(r13, r0, [r12]);
      r14 = r12.sessionDisplayName;
      r13 = r3.session;
      r12 = {newSession: null, untitled: null};
      r15 = "sessions.newSession";
      r15 = Reflect.apply(r11, r0, [r15]);
      r12.newSession = r15;
      r15 = "sessions.untitled";
      r15 = Reflect.apply(r11, r0, [r15]);
      r12.untitled = r15;
      r12 = Reflect.apply(r14, r0, [r13, r12]);
      r10.title = r12;
      r10.workspace = r9;
      r9 = "drawer.digest.a11y";
      r9 = Reflect.apply(r11, r0, [r9, r10]);
      r4.accessibilityLabel = r9;
      r9 = r8[2];
      r4.palette = r9;
      r9 = r8[3];
      r4.colors = r9;
      r9 = r3.session;
      r10 = r9.sessionId;
      r9 = r8[1];
      r1 = r10 === r9;
      r4.selected = r1;
      r7 = r7.onPress;
      r4.onPress = r7;
      r9 = r8[6];
      r7 = void 0;
      if (r9) {
        r7 = r8[14];
      }
      r4.onOpenMenu = r7;
      r9 = r8[7];
      r7 = void 0;
      if (r9) {
        r7 = r8[15];
      }
      r4.onArchiveSession = r7;
      r9 = r8[8];
      r7 = void 0;
      if (r9) {
        r7 = r8[16];
      }
      r4.onTogglePin = r7;
      r3 = r3.key;
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F29042 · style
  function make29042(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[7];
      r2 = r0.batch;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[2];
        r3 = r3.hover;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F29043 · onPress
  function make29043(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_runArchiveMany = value4.runArchiveMany;
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value5 = env[0];
      const value6 = make35116(void 0);
      const value7 = Reflect.apply(get_from, global_Array, [value5, value6]);
      return get_runArchiveMany(value7);
    }, env);
  }

  // F35115 · onPress
  function make35115(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[18];
      const get_current = value.current;
      const value2 = env[0];
      const get_current2 = value2.current;
      return Reflect.apply(get_current, value, [get_current2]);
    }, env);
  }

  // F35116
  function make35116(env) {
    return H.capture(function fn35116(arg1) {
      return arg1.session;
    }, env);
  }

  return make2792(void 0);
};

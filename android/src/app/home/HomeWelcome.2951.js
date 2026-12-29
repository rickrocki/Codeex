// Metro 2951 · HomeWelcome
module.exports = function(H) {
  // F2952
  function make2952(env) {
    return H.capture(function module2951(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18987(scope);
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
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[5] = imported8;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const get_default5 = value11.default;
      const value13 = Reflect.apply(get_memo, get_default4, [get_default5]);
      scope[6] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {body: null, hero: null, errorCard: null};
      const value15 = {flex: 1};
      value14.body = value15;
      const value16 = {flex: 1};
      value14.hero = value16;
      const value17 = {paddingHorizontal: 12};
      value14.errorCard = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[7] = value18;
      return void 0;
    }, env);
  }

  // F18987 · HomeWelcome
  function make18987(env) {
    return H.capture(function HomeWelcome(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      r22 = H.scope(null);
      r6 = arg1;
      r16 = r6.active;
      r27 = r6.error;
      r22[0] = r27;
      r5 = r6.onRetry;
      r22[1] = r5;
      r15 = r6.composer;
      r5 = r6.heroMetrics;
      r23 = r6.topBarHeight;
      r1 = void 0;
      if (!(!(r23 === r1))) {
        r23 = 0;
      }
      r9 = env;
      r22[2] = r1;
      r22[3] = r1;
      r19 = r9[0];
      r18 = r9[1];
      r6 = r18[7];
      r6 = Reflect.apply(r19, r1, [r6]);
      r6 = r6.useT;
      r29 = Reflect.apply(r6, r1, []);
      r7 = r5.pageHeight;
      r22[2] = r7;
      r14 = r5.composerHeight;
      r13 = r5.composerLift;
      r12 = r5.headerHeight;
      r5 = r18[8];
      r5 = Reflect.apply(r19, r1, [r5]);
      r6 = r5.useHeroLift;
      r5 = {pageHeight: null, composerHeight: null, composerLift: null, headerHeight: null};
      r5.pageHeight = r7;
      r5.composerHeight = r14;
      r5.composerLift = r13;
      r5.headerHeight = r12;
      r21 = Reflect.apply(r6, r1, [r5]);
      r6 = r9[2];
      const [dockHeight, setDockHeight] = r6.useState(150);
      r5 = r6.useState;
      r3 = null;
      r5 = Reflect.apply(r5, r1, [r3]);
      r10 = r5;
      r7 = H.begin(r10);
      r5 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r5 = r7;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r4 = r11 === r1;
        r8 = void 0;
        r2 = r4;
        if (!(r4)) {
          r8 = r10;
          r2 = r4;
        }
      }
      r22[3] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r8 = r6.useEffect;
      r7 = [];
      r7[0] = r27;
      r6 = make29813(r22);
      r6 = Reflect.apply(r8, r1, [r6, r7]);
      r20 = r16;
      if (r20) {
        r6 = globalThis;
        r6 = H.globalValue("Boolean");
        r20 = Reflect.apply(r6, r1, [r27]);
      }
      if (r20) {
        r20 = r27 !== r5;
      }
      r10 = r9[5];
      r7 = r10.jsxs;
      r5 = r9[3];
      r6 = r5.View;
      r5 = {style: null, pointerEvents: null, onLayout: null, children: null};
      r11 = r9[7];
      r8 = r11.body;
      r5.style = r8;
      r8 = "none";
      if (r16) {
        r8 = "box-none";
      }
      r5.pointerEvents = r8;
      r8 = make29815(r22);
      r5.onLayout = r8;
      r17 = r10.jsx;
      r8 = r18[9];
      r8 = Reflect.apply(r19, r1, [r8]);
      r16 = r8.BottomMenuModal;
      r8 = {visible: null, onCancel: null, children: null};
      r8.visible = r20;
      r20 = make29816(r22);
      r8.onCancel = r20;
      r20 = null;
      if (r27) {
        r26 = make29814(r22);
        r25 = r10.jsx;
        r22 = r18[10];
        r22 = Reflect.apply(r19, r1, [r22]);
        r24 = r22.FailureView;
        r22 = {size: "block", source: "sessions.list", title: null, message: null, actions: null, style: null};
        r28 = "misc.errorState.heading";
        r28 = Reflect.apply(r29, r1, [r28]);
        r22.title = r28;
        r22.message = r27;
        r27 = {label: null, onPress: null};
        r28 = "common.retry";
        r28 = Reflect.apply(r29, r1, [r28]);
        r27.label = r28;
        r27.onPress = r26;
        r26 = [];
        r26[0] = r27;
        r22.actions = r26;
        r26 = r11.errorCard;
        r22.style = r26;
        r20 = Reflect.apply(r25, r1, [r24, r22]);
      }
      r8.children = r20;
      r16 = Reflect.apply(r17, r1, [r16, r8]);
      r8 = [];
      r8[0] = r16;
      r17 = r10.jsx;
      r16 = r9[4];
      r16 = r16.default;
      r16 = r16.View;
      r11 = r11.hero;
      r20 = [];
      r20[0] = r11;
      r22 = null;
      if (r23) {
        r11 = {marginTop: null};
        r11.marginTop = r23;
        r22 = r11;
      }
      r11 = {style: null, pointerEvents: "none", children: null};
      r20[1] = r22;
      r20[2] = r21;
      r11.style = r20;
      r20 = r10.jsx;
      r18 = r18[11];
      r18 = Reflect.apply(r19, r1, [r18]);
      r19 = r18.ChatHero;
      r18 = {};
      r18 = Reflect.apply(r20, r1, [r19, r18]);
      r11.children = r18;
      r11 = Reflect.apply(r17, r1, [r16, r11]);
      r8[1] = arg1.board
        ? H.pilot.codeexSessionHome(arg1.board, r23, dockHeight, r11)
        : r11;
      r11 = r10.jsx;
      r10 = r9[6];
      r9 = {};
      r31 = r9;
      r30 = r15;
      r15 = H.spread(r31, r30);
      H.own(r9, "heightShared", r14);
      if (arg1.board) H.own(r9, "onHomeHeight", setDockHeight);
      H.own(r9, "liftShared", r13);
      H.own(r9, "cardTopShared", r12);
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r8[2] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F29813
  function make29813(env) {
    return H.capture(function fn29813() {
      const value = env[3];
      value(null);
      return void 0;
    }, env);
  }

  // F29814 · retry
  function make29814(env) {
    return H.capture(function retry() {
      const value = env[3];
      value(null);
      const value2 = env[1];
      return value2();
    }, env);
  }

  // F29815 · onLayout
  function make29815(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[2];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      value.value = get_height;
      return void 0;
    }, env);
  }

  // F29816 · onCancel
  function make29816(env) {
    return H.capture(function onCancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[3];
      r1 = r1[0];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make2952(void 0);
};

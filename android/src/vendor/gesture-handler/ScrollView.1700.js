// Metro 1700 · ScrollView
module.exports = function(H) {
  // F1701
  function make1701(env) {
    return H.capture(function module1700(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FlatList = void 0;
      exports.RefreshControl = void 0;
      exports.ScrollView = void 0;
      exports.Switch = void 0;
      exports.TextInput = void 0;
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const get_default3 = value8.default;
      const get_RefreshControl = imported3.RefreshControl;
      const value10 = dependencies[6];
      const imported7 = metroRequire(value10);
      const get_GestureDetectorType = imported7.GestureDetectorType;
      const get_Virtual = get_GestureDetectorType.Virtual;
      const value11 = {disallowInterruption: true, shouldCancelWhenOutside: false};
      const value12 = get_default3(get_RefreshControl, value11, get_Virtual, false);
      exports.RefreshControl = value12;
      const get_default4 = value8.default;
      const get_ScrollView = imported3.ScrollView;
      const value13 = dependencies[6];
      const imported8 = metroRequire(value13);
      const get_GestureDetectorType2 = imported8.GestureDetectorType;
      const get_Intercepting = get_GestureDetectorType2.Intercepting;
      const value14 = {disallowInterruption: true, shouldCancelWhenOutside: false};
      const value15 = get_default4(get_ScrollView, value14, get_Intercepting);
      scope[5] = value15;
      const fn_ScrollView = make11771(scope);
      scope[6] = fn_ScrollView;
      exports.ScrollView = fn_ScrollView;
      const get_default5 = value8.default;
      const get_Switch = imported3.Switch;
      const value16 = {shouldCancelWhenOutside: false, shouldActivateOnStart: true, disallowInterruption: true};
      const value17 = get_default5(get_Switch, value16);
      exports.Switch = value17;
      const get_default6 = value8.default;
      const get_TextInput = imported3.TextInput;
      const value18 = get_default6(get_TextInput);
      exports.TextInput = value18;
      const fn_FlatList = make11772(scope);
      exports.FlatList = fn_FlatList;
      const value19 = dependencies[10];
      const imported9 = metroRequire(value19);
      const get_registerNativeWrappers = imported9.registerNativeWrappers;
      const value20 = {ScrollView: null, FlatList: null, Switch: null, TextInput: null, RefreshControl: null};
      value20.ScrollView = fn_ScrollView;
      value20.FlatList = fn_FlatList;
      value20.Switch = value17;
      value20.TextInput = value18;
      value20.RefreshControl = value12;
      get_registerNativeWrappers(value20);
      return void 0;
    }, env);
  }

  // F11771 · ScrollView
  function make11771(env) {
    return H.capture(function ScrollView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r6 = env;
      r10 = H.scope(env);
      r12 = arg1;
      r9 = r12.children;
      r14 = r12.refreshControl;
      r3 = r12.onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER;
      r10[0] = r3;
      r17 = r12.keyboardShouldPersistTaps;
      r20 = {};
      r0 = null;
      r18 = Object.setPrototypeOf({children: 0, refreshControl: 0, onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER: 0, keyboardShouldPersistTaps: 0}, r0);
      r19 = r12;
      r13 = H.spread(r20, r19, r18);
      r11 = r6[2];
      r3 = r11.useState;
      r1 = void 0;
      r4 = Reflect.apply(r3, r1, [r0]);
      r5 = r4;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r7 = r3;
      r0 = r7 === r1;
      r16 = void 0;
      if (!(r0)) {
        r16 = r4;
      }
      r10[1] = r16;
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      r10[2] = r4;
      if (!(r0)) {
        H.close(r3, false);
      }
      r7 = r6[4];
      r5 = r7.jsx;
      r4 = r6[0];
      r3 = r6[1];
      r3 = r3[8];
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.ScrollViewResponderProvider;
      r3 = {keyboardShouldPersistTaps: null, disableScrollViewPanResponder: null, children: null};
      r3.keyboardShouldPersistTaps = r17;
      r8 = r13.disableScrollViewPanResponder;
      r3.disableScrollViewPanResponder = r8;
      r8 = r7.jsx;
      r7 = r6[5];
      r6 = {};
      r20 = r6;
      r19 = r13;
      r15 = H.spread(r20, r19);
      r12 = r12.ref;
      H.own(r6, "ref", r12);
      H.own(r6, "keyboardShouldPersistTaps", r17);
      r15 = "handled";
      r12 = true;
      if (!(r17 === r15)) {
        r12 = r13.disableScrollViewPanResponder;
      }
      r10 = make23308(r10);
      H.own(r6, "disableScrollViewPanResponder", r12);
      H.own(r6, "onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER", r10);
      r10 = void 0;
      if (r14) {
        r13 = r11.default;
        r12 = r13.cloneElement;
        if (!(r16)) {
          r11 = {};
        } else {
          r15 = {block: null};
          r15.block = r16;
          r11 = r15;
        }
        r10 = Reflect.apply(r12, r13, [r14, r11]);
      }
      H.own(r6, "refreshControl", r10);
      H.own(r6, "children", r9);
      r6 = Reflect.apply(r8, r1, [r7, r6]);
      r3.children = r6;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F11772 · FlatList
  function make11772(env) {
    return H.capture(function FlatList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r4 = H.scope(env);
              r6 = arg1;
              r3 = void 0;
              r11 = void 0;
              r9 = void 0;
              r8 = r6.refreshControl;
              r7 = r6.ref;
              r0 = r6.onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER;
              r4[0] = r0;
              r19 = {};
              r1 = null;
              r17 = Object.setPrototypeOf({refreshControl: 0, ref: 0, onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER: 0}, r1);
              r18 = r6;
              r12 = H.spread(r19, r18, r17);
              r0 = r5[2];
              r0 = r0.useState;
              r1 = Reflect.apply(r0, r3, [r1]);
              r6 = r1;
              r0 = H.begin(r6);
              r1 = r6;
              step = H.next(r0); if (step) { r2 = step.value; } else { r0 = r2 = void 0; };
              r1 = r0;
              r1 = r1 === r3;
              r10 = void 0;
              if (r1) { block = 100; continue; }
              r10 = r2;
            case 100:
              handler = -1;
              r4[1] = r10;
              r2 = void 0;
              if (r1) { block = 134; continue; }
              step = H.next(r0); if (step) { r13 = step.value; } else { r0 = r13 = void 0; };
              r6 = r0;
              r6 = r6 === r3;
              r2 = void 0;
              r1 = r6;
              if (r6) { block = 134; continue; }
              r2 = r13;
              r1 = r6;
            case 134:
              handler = -1;
              r4[2] = r2;
              if (r1) { block = 144; continue; }
              H.close(r0, false);
            case 144:
              handler = -1;
              r0 = make23309(r4);
              r4[3] = r0;
              r6 = {};
              r2 = {};
              r4[4] = r2;
              r0 = globalThis;
              r1 = H.globalValue("Object");
              r0 = r1.entries;
              r12 = Reflect.apply(r0, r1, [r12]);
              r0 = r12;
              r1 = H.begin(r0);
            case 185:
              handler = -1;
              r12 = r0;
              step = H.next(r1); if (step) { r13 = step.value; } else { r1 = r13 = void 0; };
              r12 = r1;
              if (r12 === r3) { block = 339; continue; }
              handler = 332;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r3;
              r14 = void 0;
              if (r13) { block = 230; continue; }
              r14 = r16;
            case 230:
              handler = 332;
              r11 = r14;
              r14 = void 0;
              if (r13) { block = 263; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r3;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 263; continue; }
              r14 = r16;
              r13 = r15;
            case 263:
              handler = 332;
              r9 = r14;
              if (r13) { block = 272; continue; }
              H.close(r12, false);
            case 272:
              handler = 332;
              r13 = r5[0];
              r12 = r5[1];
              r12 = r12[9];
              r12 = Reflect.apply(r13, r3, [r12]);
              r14 = r12.NativeWrapperProps;
              r13 = r14.has;
              r12 = r11;
              r14 = Reflect.apply(r13, r14, [r12]);
              r13 = r11;
              r12 = r9;
              if (r14) { block = 323; continue; }
              r6[r13] = r12;
              block = 327; continue;
            case 323:
              handler = 332;
              r2[r13] = r12;
            case 327:
              handler = 332;
              block = 185; continue;
            case 332:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 339:
              handler = -1;
              r0 = r5[4];
              r2 = r0.jsx;
              r0 = r5[3];
              r1 = r0.FlatList;
              r0 = {ref: null};
              r0.ref = r7;
              r19 = r0;
              r18 = r6;
              r6 = H.spread(r19, r18);
              r4 = make23310(r4);
              H.own(r0, "renderScrollComponent", r4);
              r4 = void 0;
              if (!r8) { block = 435; continue; }
              r5 = r5[2];
              r7 = r5.default;
              r6 = r7.cloneElement;
              if (r10) { block = 416; continue; }
              r5 = {};
              block = 429; continue;
            case 416:
              handler = -1;
              r9 = {block: null};
              r9.block = r10;
              r5 = r9;
            case 429:
              handler = -1;
              r4 = Reflect.apply(r6, r7, [r8, r5]);
            case 435:
              handler = -1;
              H.own(r0, "refreshControl", r4);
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

  // F23308 · updateGesture
  function make23308(env) {
    return H.capture(function updateGesture(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_ghQueueMicrotask = value4.ghQueueMicrotask;
      const value5 = make32056(scope);
      get_ghQueueMicrotask(value5);
      return void 0;
    }, env);
  }

  // F23309 · updateGesture
  function make23309(env) {
    return H.capture(function updateGesture(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_ghQueueMicrotask = value4.ghQueueMicrotask;
      const value5 = make32057(scope);
      get_ghQueueMicrotask(value5);
      return void 0;
    }, env);
  }

  // F23310 · renderScrollComponent
  function make23310(env) {
    return H.capture(function renderScrollComponent(arg1) {
      const get_p = env.p;
      const value = get_p[4];
      const get_jsx = value.jsx;
      const value2 = get_p[6];
      const value3 = {onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER: null};
      const value4 = env[3];
      value3.onGestureUpdate_CAN_CAUSE_INFINITE_RERENDER = value4;
      H.spread(value3, arg1);
      const value5 = env[4];
      H.spread(value3, value5);
      return get_jsx(value2, value3);
    }, env);
  }

  // F32056
  function make32056(env) {
    return H.capture(function fn32056() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = env.p;
            r4 = r2[1];
            if (!r4) { block = 33; continue; }
            r5 = r4.handlerTag;
            r4 = r3[0];
            r4 = r4.handlerTag;
            if (r5 === r4) { block = 63; continue; }
          case 33:
            r4 = r2[2];
            r3 = r3[0];
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r3]);
            r2 = r2[0];
            r1 = null;
            if (r2 == r1) { block = 63; continue; }
            r2 = Reflect.apply(r2, r0, [r3]);
          case 63:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F32057
  function make32057(env) {
    return H.capture(function fn32057() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = env.p;
            r4 = r2[1];
            if (!r4) { block = 33; continue; }
            r5 = r4.handlerTag;
            r4 = r3[0];
            r4 = r4.handlerTag;
            if (r5 === r4) { block = 63; continue; }
          case 33:
            r4 = r2[2];
            r3 = r3[0];
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r3]);
            r2 = r2[0];
            r1 = null;
            if (r2 == r1) { block = 63; continue; }
            r2 = Reflect.apply(r2, r0, [r3]);
          case 63:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make1701(void 0);
};

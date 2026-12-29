// Metro 1602 · LegacyScrollView
module.exports = function(H) {
  // F1603
  function make1603(env) {
    return H.capture(function module1602(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LegacyDrawerLayoutAndroid = void 0;
      exports.LegacyFlatList = void 0;
      exports.LegacyRefreshControl = void 0;
      exports.LegacyScrollView = void 0;
      exports.LegacySwitch = void 0;
      exports.LegacyTextInput = void 0;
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
      const value10 = {disallowInterruption: true, shouldCancelWhenOutside: false};
      const value11 = get_default3(get_RefreshControl, value10);
      exports.LegacyRefreshControl = value11;
      const get_default4 = value8.default;
      const get_ScrollView = imported3.ScrollView;
      const value12 = {disallowInterruption: true, shouldCancelWhenOutside: false};
      const value13 = get_default4(get_ScrollView, value12);
      scope[5] = value13;
      const fn_LegacyScrollView = make11535(scope);
      scope[6] = fn_LegacyScrollView;
      exports.LegacyScrollView = fn_LegacyScrollView;
      const get_default5 = value8.default;
      const get_Switch = imported3.Switch;
      const value14 = {shouldCancelWhenOutside: false, shouldActivateOnStart: true, disallowInterruption: true};
      const value15 = get_default5(get_Switch, value14);
      exports.LegacySwitch = value15;
      const get_default6 = value8.default;
      const get_TextInput = imported3.TextInput;
      const value16 = get_default6(get_TextInput);
      exports.LegacyTextInput = value16;
      const fn_LazyDrawerLayoutAndroid = make11536(scope);
      fn_LazyDrawerLayoutAndroid.displayName = "DrawerLayoutAndroid";
      const get_default7 = value8.default;
      const value17 = {disallowInterruption: true};
      const value18 = get_default7(fn_LazyDrawerLayoutAndroid, value17);
      exports.LegacyDrawerLayoutAndroid = value18;
      exports.LegacyFlatList = make11537(scope);
      return void 0;
    }, env);
  }

  // F11535 · LegacyScrollView
  function make11535(env) {
    return H.capture(function LegacyScrollView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r5 = arg1;
      r10 = r6[2];
      r3 = r10.useRef;
      r2 = null;
      r11 = Reflect.apply(r3, r10, [r2]);
      r9 = r5.refreshControl;
      r7 = r5.waitFor;
      r8 = r5.ref;
      r15 = {};
      r13 = Object.setPrototypeOf({refreshControl: 0, waitFor: 0, ref: 0}, r2);
      r14 = r5;
      r14 = H.spread(r15, r14, r13);
      r3 = r6[4];
      r5 = r3.jsx;
      r4 = r6[5];
      r3 = {};
      r15 = r3;
      r12 = H.spread(r15, r14);
      H.own(r3, "ref", r8);
      r8 = r6[0];
      r6 = r6[1];
      r6 = r6[6];
      r1 = void 0;
      r6 = Reflect.apply(r8, r1, [r6]);
      r6 = r6.toArray;
      if (!(!(r7 == r2))) {
        r7 = [];
      }
      r14 = Reflect.apply(r6, r1, [r7]);
      r6 = [];
      r13 = 0;
      r15 = r6;
      r0 = H.append(r15, r14, r13);
      H.own(r6, r0, r11, true);
      H.own(r3, "waitFor", r6);
      r6 = void 0;
      if (r9) {
        r8 = r10.cloneElement;
        r7 = {ref: null};
        r7.ref = r11;
        r6 = Reflect.apply(r8, r10, [r9, r7]);
      }
      H.own(r3, "refreshControl", r6);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F11536 · LazyDrawerLayoutAndroid
  function make11536(env) {
    return H.capture(function LazyDrawerLayoutAndroid(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[7];
      if (!(r2)) {
        r3 = r1[0];
        r2 = r1[1];
        r2 = r2[7];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.DrawerLayoutAndroid;
        r1[7] = r2;
      }
      r5 = arg1;
      r2 = r1[4];
      r3 = r2.jsx;
      r2 = r1[7];
      r1 = {};
      r6 = r1;
      r4 = H.spread(r6, r5);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F11537 · LegacyFlatList
  function make11537(env) {
    return H.capture(function LegacyFlatList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r4 = H.scope(env);
              r2 = arg1;
              r3 = void 0;
              r10 = void 0;
              r7 = void 0;
              r6 = r5[2];
              r1 = r6.useRef;
              r0 = null;
              r9 = Reflect.apply(r1, r6, [r0]);
              r4[0] = r9;
              r1 = r2.waitFor;
              r4[1] = r1;
              r8 = r2.refreshControl;
              r18 = {};
              r16 = Object.setPrototypeOf({waitFor: 0, refreshControl: 0}, r0);
              r17 = r2;
              r11 = H.spread(r18, r17, r16);
              r6 = {};
              r2 = {};
              r4[2] = r2;
              r0 = globalThis;
              r1 = H.globalValue("Object");
              r0 = r1.entries;
              r11 = Reflect.apply(r0, r1, [r11]);
              r0 = r11;
              r1 = H.begin(r0);
            case 103:
              handler = -1;
              r11 = r0;
              step = H.next(r1); if (step) { r12 = step.value; } else { r1 = r12 = void 0; };
              r11 = r1;
              if (r11 === r3) { block = 257; continue; }
              handler = 250;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r3;
              r13 = void 0;
              if (r12) { block = 148; continue; }
              r13 = r15;
            case 148:
              handler = 250;
              r10 = r13;
              r13 = void 0;
              if (r12) { block = 181; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r3;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 181; continue; }
              r13 = r15;
              r12 = r14;
            case 181:
              handler = 250;
              r7 = r13;
              if (r12) { block = 190; continue; }
              H.close(r11, false);
            case 190:
              handler = 250;
              r12 = r5[0];
              r11 = r5[1];
              r11 = r11[8];
              r11 = Reflect.apply(r12, r3, [r11]);
              r13 = r11.nativeViewProps;
              r12 = r13.includes;
              r11 = r10;
              r13 = Reflect.apply(r12, r13, [r11]);
              r12 = r10;
              r11 = r7;
              if (r13) { block = 241; continue; }
              r6[r12] = r11;
              block = 245; continue;
            case 241:
              handler = 250;
              r2[r12] = r11;
            case 245:
              handler = 250;
              block = 103; continue;
            case 250:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 257:
              handler = -1;
              r0 = r5[4];
              r2 = r0.jsx;
              r0 = r5[3];
              r1 = r0.FlatList;
              r0 = {};
              r18 = r0;
              r17 = r6;
              r6 = H.spread(r18, r17);
              r4 = make23154(r4);
              H.own(r0, "renderScrollComponent", r4);
              r4 = void 0;
              if (!r8) { block = 330; continue; }
              r7 = r5[2];
              r6 = r7.cloneElement;
              r5 = {ref: null};
              r5.ref = r9;
              r4 = Reflect.apply(r6, r7, [r8, r5]);
            case 330:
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

  // F23154 · renderScrollComponent
  function make23154(env) {
    return H.capture(function renderScrollComponent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r6 = env.p;
      r3 = r6[4];
      r5 = r3.jsx;
      r4 = r6[6];
      r3 = {};
      r11 = arg1;
      r12 = r3;
      r8 = H.spread(r12, r11);
      r11 = r7[2];
      r12 = r3;
      r8 = H.spread(r12, r11);
      r8 = r6[0];
      r6 = r6[1];
      r6 = r6[6];
      r1 = void 0;
      r6 = Reflect.apply(r8, r1, [r6]);
      r8 = r6.toArray;
      r6 = r7[1];
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = [];
      }
      r11 = Reflect.apply(r8, r1, [r6]);
      r6 = [];
      r10 = 0;
      r12 = r6;
      r0 = H.append(r12, r11, r10);
      r7 = r7[0];
      H.own(r6, r0, r7, true);
      H.own(r3, "waitFor", r6);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  return make1603(void 0);
};

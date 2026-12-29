// Metro 433 · createVirtualCollectionView
module.exports = function(H) {
  // F434
  function make434(env) {
    return H.capture(function module433(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make5454(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createVirtualCollectionView = make5453(scope);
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
      scope[2] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      scope[3] = imported5;
      return void 0;
    }, env);
  }

  // F5453 · createVirtualCollectionView
  function make5453(env) {
    return H.capture(function createVirtualCollectionView(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_initial = arg2.initial;
      scope[1] = get_initial;
      const get_next = arg2.next;
      scope[2] = get_next;
      scope[3] = void 0;
      scope[4] = make19899(scope);
      const value = {SpacerView: null};
      const get_spacerStyle = get_initial.spacerStyle;
      const scope2 = H.scope(env);
      scope2[0] = get_spacerStyle;
      const value2 = env[2];
      const get_forwardRef = value2.forwardRef;
      const fn_SpacerView_withRef = make30581(scope2);
      const value3 = Reflect.apply(get_forwardRef, value2, [fn_SpacerView_withRef]);
      value.SpacerView = value3;
      scope[3] = value;
      return make19898(scope);
    }, env);
  }

  // F5454 · defaultItemToKey
  function make5454(env) {
    return H.capture(function defaultItemToKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = arg1;
      r0 = r0.key;
      if (!(!(typeof r0 === "string"))) {
        return r0;
      }
      r1 = globalThis;
      r2 = H.globalValue("TypeError");
      r1 = void 0;
      r3 = "Expected 'id' of item to be a string, got: ";
      r0 = typeof r0;
      r4 = r3 + r0;
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F19898 · VirtualCollectionView
  function make19898(env) {
    return H.capture(function VirtualCollectionView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r5 = H.scope(env);
      r7 = arg1;
      r16 = r7.children;
      r5[0] = r16;
      r9 = r7.items;
      r5[1] = r9;
      r15 = r7.itemToKey;
      r1 = void 0;
      if (!(!(r15 === r1))) {
        r3 = env.p;
        r15 = r3[4];
      }
      r5[2] = r15;
      r11 = r7.removeClippedSubviews;
      if (!(!(r11 === r1))) {
        r11 = false;
      }
      r3 = env;
      r5[3] = r11;
      r10 = r7.testID;
      r5[4] = r10;
      r21 = {};
      r0 = null;
      r19 = Object.setPrototypeOf({children: 0, items: 0, itemToKey: 0, removeClippedSubviews: 0, testID: 0}, r0);
      r20 = r7;
      r8 = H.spread(r21, r20, r19);
      r5[5] = r1;
      r5[6] = r1;
      r5[7] = r1;
      r4 = env.p;
      r7 = r4[1];
      r13 = r7.useState;
      r6 = globalThis;
      r17 = H.globalValue("Math");
      r14 = r17.ceil;
      r12 = r3[1];
      r12 = r12.itemCount;
      r12 = Reflect.apply(r14, r17, [r12]);
      r13 = Reflect.apply(r13, r1, [r12]);
      r17 = r13;
      r12 = H.begin(r17);
      r13 = r17;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r14 = r12;
      r0 = r14 === r1;
      r14 = void 0;
      if (!(r0)) {
        r14 = r13;
      }
      r13 = void 0;
      if (!(r0)) {
        step = H.next(r12); if (step) { r17 = step.value; } else { r12 = r17 = void 0; };
        r18 = r12;
        r2 = r18 === r1;
        r13 = void 0;
        r0 = r2;
        if (!(r2)) {
          r13 = r17;
          r0 = r2;
        }
      }
      r5[5] = r13;
      if (!(r0)) {
        H.close(r12, false);
      }
      r13 = r7.useCallback;
      r12 = [];
      r12[0] = r16;
      r12[1] = r15;
      r12[2] = r11;
      r11 = make30578(r5);
      r15 = Reflect.apply(r13, r1, [r11, r12]);
      r11 = H.scope(r4);
      r11[0] = r15;
      r13 = r7.useMemo;
      r12 = [];
      r12[0] = r15;
      r11 = make19900(r11);
      r11 = Reflect.apply(r13, r1, [r11, r12]);
      r5[6] = r11;
      r13 = H.globalValue("Math");
      r12 = r13.min;
      r11 = r9.size;
      r11 = Reflect.apply(r12, r13, [r14, r11]);
      r14 = H.globalValue("Array");
      r13 = r14.from;
      r12 = {length: null};
      r12.length = r11;
      r6 = make30579(r5);
      r6 = Reflect.apply(r13, r14, [r12, r6]);
      r9 = r9.size;
      r11 = r9 - r11;
      r5[7] = r11;
      r9 = r7.useMemo;
      r7 = [];
      r7[0] = r11;
      r7[1] = r10;
      r5 = make30580(r5);
      r7 = Reflect.apply(r9, r1, [r5, r7]);
      r4 = r4[3];
      r5 = r4.jsx;
      r4 = r3[0];
      r3 = {};
      r21 = r3;
      r20 = r8;
      r8 = H.spread(r21, r20);
      H.own(r3, "spacer", r7);
      H.own(r3, "children", r6);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F19899 · VirtualCollectionSpacer
  function make19899(env) {
    return H.capture(function VirtualCollectionSpacer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = H.scope(env);
              r1 = arg1;
              r7 = r1.nativeID;
              r8 = r1.virtualItemCount;
              r6[0] = r8;
              r1 = r1.onRenderMoreItems;
              r6[1] = r1;
              r3 = void 0;
              r0 = void 0;
              r6[2] = r3;
              r4 = env.p;
              r1 = r4[1];
              r2 = r1.useState;
              r1 = env;
              r1 = r1[3];
              r2 = Reflect.apply(r2, r3, [r1]);
              r10 = r2;
              r1 = H.begin(r10);
              r2 = r10;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r2 = r1;
              r2 = r2 === r3;
              r5 = void 0;
              if (r2) { block = 92; continue; }
              r5 = r9;
            case 92:
              handler = 191;
              r0 = r5.SpacerView;
              handler = -1;
              r9 = void 0;
              r5 = r2;
              if (r2) { block = 131; continue; }
              step = H.next(r1); if (step) { r11 = step.value; } else { r1 = r11 = void 0; };
              r10 = r1;
              r10 = r10 === r3;
              r9 = void 0;
              r5 = r10;
              if (r10) { block = 131; continue; }
              r9 = r11;
              r5 = r10;
            case 131:
              handler = -1;
              r6[2] = r9;
              if (r5) { block = 144; continue; }
              r5 = r1;
              H.close(r5, false);
            case 144:
              handler = -1;
              r4 = r4[3];
              r5 = r4.jsx;
              r4 = r0;
              r0 = {itemCount: null, nativeID: null, onModeChange: null};
              r0.itemCount = r8;
              r0.nativeID = r7;
              r6 = make30582(r6);
              r0.onModeChange = r6;
              r0 = Reflect.apply(r5, r3, [r4, r0]);
              return r0;
            case 191:
              handler = -1;
              r0 = caught;
              block = 199; continue;
              r0 = caught;
              r2 = void 0;
            case 199:
              handler = -1;
              if (r2) { block = 205; continue; }
              H.close(r1, true);
            case 205:
              handler = -1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F19900
  function make19900(env) {
    return H.capture(function fn19900() {
      const value = env[0];
      const scope = H.scope(null);
      scope[0] = value;
      const global_WeakMap = H.globalValue("WeakMap");
      const value2 = Reflect.construct(global_WeakMap, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      return make19901(scope);
    }, env);
  }

  // F19901
  function make19901(env) {
    return H.capture(function fn19901(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = arg1;
      r4 = r2[1];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r5]);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F30578
  function make30578(env) {
    return H.capture(function fn30578(arg1) {
      const value = env[2];
      const value2 = value(arg1);
      const value3 = env.p.p;
      const value4 = value3[3];
      const get_jsx = value4.jsx;
      const value5 = value3[0];
      const get_default = value5.default;
      const value6 = {nativeID: null, removeClippedSubviews: null, children: null};
      value6.nativeID = value2;
      const value7 = env[3];
      value6.removeClippedSubviews = value7;
      const value8 = env[0];
      const value9 = value8(arg1, value2);
      value6.children = value9;
      return get_jsx(get_default, value6, value2);
    }, env);
  }

  // F30579
  function make30579(env) {
    return H.capture(function fn30579(arg1, arg2) {
      const value = env[6];
      const value2 = env[1];
      const get_at = value2.at;
      const value3 = Reflect.apply(get_at, value2, [arg2]);
      return value(value3);
    }, env);
  }

  // F30580
  function make30580(env) {
    return H.capture(function fn30580() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = env;
      r7 = r6[7];
      r1 = null;
      r0 = 0;
      r2 = null;
      if (!(r7 === r0)) {
        r3 = env.p.p;
        r3 = r3[3];
        r5 = r3.jsx;
        r3 = env.p;
        r4 = r3[4];
        r11 = r6[4];
        if (!(!(r11 == r1))) {
          r11 = "";
        }
        r3 = {nativeID: null, virtualItemCount: null, onRenderMoreItems: null};
        r8 = globalThis;
        r8 = H.globalValue("HermesInternal");
        r10 = r8.concat;
        r9 = ":Spacer";
        r8 = "";
        r8 = Reflect.apply(r10, r8, [r11, r9]);
        r3.nativeID = r8;
        r3.virtualItemCount = r7;
        r6 = make35936(r6);
        r3.onRenderMoreItems = r6;
        r1 = void 0;
        r2 = Reflect.apply(r5, r1, [r4, r3]);
      }
      return r2;
    }, env);
  }

  // F30581 · SpacerView_withRef
  function make30581(env) {
    return H.capture(function SpacerView_withRef(arg1, arg2) {
      const scope = H.scope(env);
      const get_itemCount = arg1.itemCount;
      scope[0] = get_itemCount;
      const value = {};
      const value2 = Object.setPrototypeOf({itemCount: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const get_p = env.p;
      const value4 = get_p[1];
      const get_useMemo = value4.useMemo;
      const value5 = [];
      value5[0] = get_itemCount;
      const value6 = make35937(scope);
      const value7 = get_useMemo(value6, value5);
      const value8 = get_p[3];
      const get_jsx = value8.jsx;
      const value9 = {ref: null};
      value9.ref = arg2;
      H.spread(value9, value3);
      return get_jsx(value7, value9);
    }, env);
  }

  // F30582 · handleModeChange
  function make30582(env) {
    return H.capture(function handleModeChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r2 = r3.mode;
      r1 = env.p.p;
      r1 = r1[0];
      r1 = r1.VirtualViewMode;
      r1 = r1.Hidden;
      if (!(r2 === r1)) {
        r1 = env;
        r4 = env.p;
        r2 = r4[2];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
        r7 = r2.itemCount;
        r6 = r2.spacerStyle;
        r3 = r1[2];
        r2 = {SpacerView: null};
        r5 = r4.p;
        r4 = H.scope(r5);
        r4[0] = r6;
        r6 = r5[2];
        r5 = r6.forwardRef;
        r4 = make30581(r4);
        r4 = Reflect.apply(r5, r6, [r4]);
        r2.SpacerView = r4;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r1[1];
        r3 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r6 = H.globalValue("Math");
        r3 = r6.ceil;
        r3 = Reflect.apply(r3, r6, [r7]);
        r1 = r1[0];
        r1 = Reflect.apply(r4, r5, [r3, r1]);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35936 · onRenderMoreItems
  function make35936(env) {
    return H.capture(function onRenderMoreItems(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[5];
      const value2 = make38055(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F35937
  function make35937(env) {
    return H.capture(function fn35937() {
      const value = env.p.p;
      const value2 = value[0];
      const get_createHiddenVirtualView = value2.createHiddenVirtualView;
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = env[0];
      const value5 = value3(value4);
      return get_createHiddenVirtualView(value5);
    }, env);
  }

  // F38055
  function make38055(env) {
    return H.capture(function fn38055(arg1) {
      const value = env[0];
      return arg1 + value;
    }, env);
  }

  return make434(void 0);
};

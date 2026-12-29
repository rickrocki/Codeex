// Metro 391 · SafeAreaView_withRef
module.exports = function(H) {
  // F392
  function make392(env) {
    return H.capture(function module391(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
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
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[3] = imported7;
      const get_forwardRef = value10.forwardRef;
      const fn_SafeAreaView_withRef = make5360(scope);
      const value12 = Reflect.apply(get_forwardRef, value10, [fn_SafeAreaView_withRef]);
      exports.default = value12;
      return void 0;
    }, env);
  }

  // F5360 · SafeAreaView_withRef
  function make5360(env) {
    return H.capture(function SafeAreaView_withRef(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r6 = arg1;
      r0 = null;
      if (!(r6 == r0)) {
        r3 = env;
        r4 = H.scope(env);
        r1 = void 0;
        r16 = {};
        r15 = r6;
        r14 = void 0;
        r9 = H.spread(r16, r15, r14);
        r4[0] = r1;
        r4[1] = r1;
        r4[2] = r1;
        r8 = r9.style;
        r6 = r9.experimental_onSafeAreaInsetsChange;
        r4[0] = r6;
        r16 = {};
        r14 = Object.setPrototypeOf({style: 0, experimental_onSafeAreaInsetsChange: 0}, r0);
        r15 = r9;
        r10 = H.spread(r16, r15, r14);
        r5 = r3[2];
        r7 = r5.useState;
        r9 = Reflect.apply(r7, r1, [r0]);
        r12 = r9;
        r7 = H.begin(r12);
        r9 = r12;
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r11 = r7;
        r0 = r11 === r1;
        r11 = void 0;
        if (!(r0)) {
          r11 = r9;
        }
        r4[1] = r11;
        r9 = void 0;
        if (!(r0)) {
          step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
          r13 = r7;
          r2 = r13 === r1;
          r9 = void 0;
          r0 = r2;
          if (!(r2)) {
            r9 = r12;
            r0 = r2;
          }
        }
        r4[2] = r9;
        if (!(r0)) {
          H.close(r7, false);
        }
        r9 = arg2;
        r12 = r5.useCallback;
        r7 = [];
        r7[0] = r6;
        r6 = make19848(r4);
        r6 = Reflect.apply(r12, r1, [r6, r7]);
        r7 = r5.useMemo;
        r5 = [];
        r5[0] = r11;
        r4 = make19849(r4);
        r7 = Reflect.apply(r7, r1, [r4, r5]);
        r4 = r3[3];
        r5 = r4.jsx;
        r3 = r3[0];
        r4 = r3.default;
        r3 = {};
        r16 = r3;
        r15 = r10;
        r10 = H.spread(r16, r15);
        H.own(r3, "ref", r9);
        H.own(r3, "experimental_onSafeAreaInsetsChange", r6);
        r6 = [];
        r6[0] = r8;
        r6[1] = r7;
        H.own(r3, "style", r6);
        r3 = Reflect.apply(r5, r1, [r4, r3]);
        return r3;
      }
      r16 = "Cannot destructure 'undefined' or 'null'.";
      r3 = H.invalid(r16);
    }, env);
  }

  // F19848
  function make19848(env) {
    return H.capture(function fn19848(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r5 = r2[2];
      r4 = r3.nativeEvent;
      r4 = r4.insets;
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r2 = r2[0];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F19849
  function make19849(env) {
    return H.capture(function fn19849() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[1];
      r0 = null;
      if (!(r3 == r0)) {
        r1 = env.p;
        r1 = r1[1];
        r2 = r1.default;
        r1 = r2.getConstants;
        r1 = Reflect.apply(r1, r2, []);
        r2 = r1.isRTL;
        r1 = r1.doLeftAndRightSwapInRTL;
        if (r2) {
          r2 = r1;
        }
        r1 = {paddingTop: null, paddingRight: null, paddingBottom: null, paddingLeft: null};
        r4 = r3.top;
        r1.paddingTop = r4;
        if (!(r2)) {
          r4 = r3.right;
        } else {
          r4 = r3.left;
        }
        r1.paddingRight = r4;
        r4 = r3.bottom;
        r1.paddingBottom = r4;
        if (!(r2)) {
          r2 = r3.left;
        } else {
          r2 = r3.right;
        }
        r1.paddingLeft = r2;
        return r1;
      }
      return r0;
    }, env);
  }

  return make392(void 0);
};

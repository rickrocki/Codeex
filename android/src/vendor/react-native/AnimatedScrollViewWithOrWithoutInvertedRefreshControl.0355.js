// Metro 355 · AnimatedScrollViewWithOrWithoutInvertedRefreshControl
module.exports = function(H) {
  // F356
  function make356(env) {
    return H.capture(function module355(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value13;
      const value14 = dependencies[0];
      const imported9 = metroRequire(value14);
      const get_default5 = imported9.default;
      const value15 = dependencies[5];
      const imported10 = metroRequire(value15);
      Reflect.apply(get_default5, imported9, [imported10]);
      const value16 = dependencies[0];
      const imported11 = metroRequire(value16);
      const get_default6 = imported11.default;
      const value17 = dependencies[6];
      const imported12 = metroRequire(value17);
      const value18 = Reflect.apply(get_default6, imported11, [imported12]);
      scope[4] = value18;
      const value19 = dependencies[0];
      const imported13 = metroRequire(value19);
      const get_default7 = imported13.default;
      const value20 = dependencies[7];
      const imported14 = metroRequire(value20);
      const value21 = Reflect.apply(get_default7, imported13, [imported14]);
      const value22 = dependencies[0];
      const imported15 = metroRequire(value22);
      const get_default8 = imported15.default;
      const value23 = dependencies[8];
      const imported16 = metroRequire(value23);
      const value24 = Reflect.apply(get_default8, imported15, [imported16]);
      scope[5] = value24;
      const value25 = dependencies[9];
      const imported17 = metroRequire(value25);
      const get_default9 = imported17.default;
      const value26 = dependencies[10];
      const imported18 = metroRequire(value26);
      const value27 = Reflect.apply(get_default9, imported17, [imported18]);
      scope[6] = value27;
      const value28 = dependencies[11];
      const imported19 = metroRequire(value28);
      scope[7] = imported19;
      scope[8] = make5269(scope);
      const get_default10 = value21.default;
      const get_default11 = value4.default;
      const value29 = get_default10(get_default11);
      scope[9] = value29;
      exports.default = make5268(scope);
      return void 0;
    }, env);
  }

  // F5268 · AnimatedScrollViewWithOrWithoutInvertedRefreshControl
  function make5268(env) {
    return H.capture(function AnimatedScrollViewWithOrWithoutInvertedRefreshControl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = arg1;
            r5 = r4.ref;
            r10 = {};
            r0 = null;
            r8 = Object.setPrototypeOf({ref: 0}, r0);
            r9 = r4;
            r4 = H.spread(r10, r9, r8);
            r2 = r4.refreshControl;
            if (r2 == r0) { block = 52; continue; }
            r2 = r4.style;
            if (!(r2 == r0)) { block = 101; continue; }
          case 52:
            r2 = r1[7];
            r6 = r2.jsx;
            r3 = r1[9];
            r2 = {scrollEventThrottle: 0.0001};
            r10 = r2;
            r9 = r4;
            r7 = H.spread(r10, r9);
            H.own(r2, "ref", r5);
            r0 = void 0;
            r2 = Reflect.apply(r6, r0, [r3, r2]);
            return r2;
          case 101:
            r2 = r1[7];
            r3 = r2.jsx;
            r2 = r1[8];
            r1 = {scrollEventThrottle: 0.0001};
            r10 = r1;
            r9 = r4;
            r6 = H.spread(r10, r9);
            H.own(r1, "ref", r5);
            r4 = r4.refreshControl;
            H.own(r1, "refreshControl", r4);
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F5269 · AnimatedScrollViewWithInvertedRefreshControl
  function make5269(env) {
    return H.capture(function AnimatedScrollViewWithInvertedRefreshControl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r8 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r5 = r7.ref;
      r16 = {};
      r1 = null;
      r14 = Object.setPrototypeOf({ref: 0}, r1);
      r15 = r7;
      r7 = H.spread(r16, r15, r14);
      r3[0] = r7;
      r9 = r8[6];
      r6 = r9.useMemo;
      r4 = [];
      r4[0] = r7;
      r1 = void 0;
      r3 = make19778(r3);
      r3 = Reflect.apply(r6, r1, [r3, r4]);
      r10 = r3.intermediatePropsForRefreshControl;
      r4 = r3.intermediatePropsForScrollView;
      r3 = r8[5];
      r6 = r3.default;
      r6 = Reflect.apply(r6, r1, [r10]);
      r12 = r6;
      r10 = H.begin(r12);
      r6 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r6 = r10;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r11;
      }
      r11 = void 0;
      if (!(r0)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r2 = r13 === r1;
        r11 = void 0;
        r0 = r2;
        if (!(r2)) {
          r11 = r12;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r10, false);
      }
      r10 = r9.cloneElement;
      r9 = r7.refreshControl;
      r7 = {};
      r16 = r7;
      r15 = r6;
      r12 = H.spread(r16, r15);
      H.own(r7, "ref", r11);
      r9 = Reflect.apply(r10, r1, [r9, r7]);
      r3 = r3.default;
      r4 = Reflect.apply(r3, r1, [r4]);
      r10 = r4;
      r3 = H.begin(r10);
      r4 = r10;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r7 = r3;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
        r11 = r3;
        r2 = r11 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r10;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = r8[4];
      r3 = r3.default;
      r10 = Reflect.apply(r3, r1, [r4, r5]);
      r3 = r8[7];
      r5 = r3.jsx;
      r3 = r8[0];
      r4 = r3.default;
      r3 = {};
      r16 = r3;
      r15 = r7;
      r11 = H.spread(r16, r15);
      H.own(r3, "ref", r10);
      H.own(r3, "refreshControl", r9);
      r8 = r8[3];
      r9 = r8.default;
      r8 = r9.compose;
      r7 = r7.style;
      r6 = r6.style;
      r6 = Reflect.apply(r8, r9, [r7, r6]);
      H.own(r3, "style", r6);
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      return r3;
    }, env);
  }

  // F19778
  function make19778(env) {
    return H.capture(function fn19778() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = get_p[1];
      const get_default2 = value2.default;
      const value3 = env[0];
      const get_style = value3.style;
      const value4 = get_default2(get_style);
      const value5 = get_default(value4);
      const get_outer = value5.outer;
      const get_inner = value5.inner;
      const value6 = {intermediatePropsForRefreshControl: null, intermediatePropsForScrollView: null};
      const value7 = {style: null};
      value7.style = get_outer;
      value6.intermediatePropsForRefreshControl = value7;
      const value8 = {};
      H.spread(value8, value3);
      H.own(value8, "style", get_inner);
      value6.intermediatePropsForScrollView = value8;
      return value6;
    }, env);
  }

  return make356(void 0);
};

// Metro 369 · ScrollViewStickyHeader
module.exports = function(H) {
  // F370
  function make370(env) {
    return H.capture(function module369(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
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
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value10 = dependencies[0];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[4];
      const imported8 = metroRequire(value11);
      const value12 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[3] = value12;
      const value13 = dependencies[5];
      const imported9 = metroRequire(value13);
      const get_default5 = imported9.default;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      const value15 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[4] = value15;
      scope[5] = value15;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      scope[6] = imported11;
      const get_default6 = value7.default;
      const get_create = get_default6.create;
      const value17 = {fill: null, header: null};
      const value18 = {flex: 1};
      value17.fill = value18;
      const value19 = {zIndex: 10};
      value17.header = value19;
      const value20 = Reflect.apply(get_create, get_default6, [value17]);
      scope[7] = value20;
      exports.default = make5302(scope);
      return void 0;
    }, env);
  }

  // F5302 · ScrollViewStickyHeader
  function make5302(env) {
    return H.capture(function ScrollViewStickyHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      r12 = env;
      r6 = H.scope(env);
      r9 = arg1;
      r13 = r9.ref;
      r28 = {};
      r5 = null;
      r26 = Object.setPrototypeOf({ref: 0}, r5);
      r27 = r9;
      r16 = H.spread(r28, r27, r26);
      r6[0] = r16;
      r2 = void 0;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r6[5] = r2;
      r6[6] = r2;
      r6[7] = r2;
      r6[8] = r2;
      r6[9] = r2;
      r6[10] = r2;
      r6[11] = r2;
      r6[12] = r2;
      r6[13] = r2;
      r6[14] = r2;
      r6[15] = r2;
      r6[16] = r2;
      r6[17] = r2;
      r6[18] = r2;
      r6[19] = r2;
      r6[20] = r2;
      r6[21] = r2;
      r18 = r16.inverted;
      r6[1] = r18;
      r20 = r16.scrollViewHeight;
      r6[2] = r20;
      r8 = r16.hiddenOnScroll;
      r6[3] = r8;
      r19 = r16.scrollAnimatedValue;
      r6[4] = r19;
      r10 = r16.nextHeaderLayoutY;
      r9 = r12[4];
      r7 = r9.useState;
      r3 = false;
      r11 = Reflect.apply(r7, r2, [r3]);
      r14 = r11;
      r7 = H.begin(r14);
      r11 = r14;
      step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
      r15 = r7;
      r1 = r15 === r2;
      r23 = void 0;
      if (!(r1)) {
        r23 = r11;
      }
      r6[5] = r23;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
        r15 = r7;
        r4 = r15 === r2;
        r11 = void 0;
        r1 = r4;
        if (!(r4)) {
          r11 = r14;
          r1 = r4;
        }
      }
      r6[6] = r11;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r9.useState;
      r0 = 0;
      r11 = Reflect.apply(r7, r2, [r0]);
      r14 = r11;
      r7 = H.begin(r14);
      r11 = r14;
      step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
      r15 = r7;
      r1 = r15 === r2;
      r21 = void 0;
      if (!(r1)) {
        r21 = r11;
      }
      r6[7] = r21;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
        r15 = r7;
        r4 = r15 === r2;
        r11 = void 0;
        r1 = r4;
        if (!(r4)) {
          r11 = r14;
          r1 = r4;
        }
      }
      r6[8] = r11;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r9.useState;
      r11 = Reflect.apply(r7, r2, [r0]);
      r14 = r11;
      r7 = H.begin(r14);
      r11 = r14;
      step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
      r15 = r7;
      r1 = r15 === r2;
      r22 = void 0;
      if (!(r1)) {
        r22 = r11;
      }
      r6[9] = r22;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
        r15 = r7;
        r4 = r15 === r2;
        r11 = void 0;
        r1 = r4;
        if (!(r4)) {
          r11 = r14;
          r1 = r4;
        }
      }
      r6[10] = r11;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r9.useState;
      r11 = Reflect.apply(r7, r2, [r5]);
      r15 = r11;
      r7 = H.begin(r15);
      r11 = r15;
      step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
      r14 = r7;
      r1 = r14 === r2;
      r14 = void 0;
      if (!(r1)) {
        r14 = r11;
      }
      r6[11] = r14;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r17 = r7;
        r4 = r17 === r2;
        r11 = void 0;
        r1 = r4;
        if (!(r4)) {
          r11 = r15;
          r1 = r4;
        }
      }
      r6[12] = r11;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r9.useState;
      r10 = Reflect.apply(r7, r2, [r10]);
      r11 = r10;
      r7 = H.begin(r11);
      r10 = r11;
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r15 = r7;
      r1 = r15 === r2;
      r24 = void 0;
      if (!(r1)) {
        r24 = r10;
      }
      r6[13] = r24;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r15 = r7;
        r4 = r15 === r2;
        r10 = void 0;
        r1 = r4;
        if (!(r4)) {
          r10 = r11;
          r1 = r4;
        }
      }
      r6[14] = r10;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r9.useState;
      r7 = Reflect.apply(r7, r2, [r3]);
      r15 = r7;
      r10 = H.begin(r15);
      r7 = r15;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r7 = r10;
      r3 = r7 === r2;
      r7 = void 0;
      if (!(r3)) {
        r7 = r11;
      }
      r6[15] = r7;
      r11 = void 0;
      if (!(r3)) {
        step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
        r17 = r10;
        r1 = r17 === r2;
        r11 = void 0;
        r3 = r1;
        if (!(r1)) {
          r11 = r15;
          r3 = r1;
        }
      }
      r6[16] = r11;
      if (!(r3)) {
        H.close(r10, false);
      }
      r15 = r9.useCallback;
      r11 = [];
      r10 = make19827(r6);
      r11 = Reflect.apply(r15, r2, [r10, r11]);
      r10 = r12[3];
      r10 = r10.default;
      r13 = Reflect.apply(r10, r2, [r11, r13]);
      r11 = r9.useMemo;
      r10 = [];
      r10[0] = r19;
      r10[1] = r22;
      r10[2] = r21;
      r10[3] = r8;
      r8 = make19828(r6);
      r17 = Reflect.apply(r11, r2, [r8, r10]);
      r6[17] = r17;
      r10 = r9.useState;
      r8 = make19829(r6);
      r10 = Reflect.apply(r10, r2, [r8]);
      r11 = r10;
      r8 = H.begin(r11);
      r10 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r15 = r8;
      r3 = r15 === r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r10;
      }
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r25 = r8;
        r1 = r25 === r2;
        r10 = void 0;
        r3 = r1;
        if (!(r1)) {
          r10 = r11;
          r3 = r1;
        }
      }
      r6[18] = r10;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r9.useRef;
      r3 = true;
      r8 = Reflect.apply(r8, r2, [r3]);
      r6[19] = r8;
      r8 = r9.useRef;
      r8 = Reflect.apply(r8, r2, [r5]);
      r6[20] = r8;
      r11 = r9.useEffect;
      r10 = [];
      r10[0] = r14;
      r8 = make19830(r6);
      r8 = Reflect.apply(r11, r2, [r8, r10]);
      r11 = r9.useCallback;
      r10 = [];
      r8 = make19831(r6);
      r8 = Reflect.apply(r11, r2, [r8, r10]);
      r6[21] = r8;
      r11 = r9.useEffect;
      r10 = [];
      r10[0] = r24;
      r10[1] = r23;
      r10[2] = r22;
      r10[3] = r21;
      r10[4] = r20;
      r10[5] = r19;
      r10[6] = r18;
      r10[7] = r17;
      r10[8] = r8;
      r10[9] = r7;
      r8 = make19832(r6);
      r8 = Reflect.apply(r11, r2, [r8, r10]);
      r8 = r12[5];
      r11 = r8.Children;
      r10 = r11.only;
      r8 = r16.children;
      r11 = Reflect.apply(r10, r11, [r8]);
      r10 = null;
      if (r7) {
        r3 = r14 != r5;
        r10 = null;
        if (r3) {
          r7 = {style: null};
          r8 = {transform: null};
          r17 = {translateY: null};
          r17.translateY = r14;
          r14 = [];
          r14[0] = r17;
          r8.transform = r14;
          r7.style = r8;
          r10 = r7;
        }
      }
      r14 = make19833(r6);
      r6 = r12[6];
      r8 = r6.jsx;
      r6 = r12[2];
      r6 = r6.default;
      r7 = r6.View;
      r6 = {collapsable: false, nativeID: null, onLayout: null, ref: null, style: null, passthroughAnimatedPropExplicitValues: null, children: null};
      r16 = r16.nativeID;
      r6.nativeID = r16;
      r6.onLayout = r14;
      r6.ref = r13;
      r13 = r11.props;
      r14 = r13.style;
      r13 = [];
      r13[0] = r14;
      r12 = r12[7];
      r14 = r12.header;
      r13[1] = r14;
      r14 = {transform: null};
      r16 = {translateY: null};
      r16.translateY = r15;
      r15 = [];
      r15[0] = r16;
      r14.transform = r15;
      r13[2] = r14;
      r6.style = r13;
      r6.passthroughAnimatedPropExplicitValues = r10;
      r10 = r9.cloneElement;
      r9 = {onLayout: void 0, style: null};
      r12 = r12.fill;
      r9.style = r12;
      r9 = Reflect.apply(r10, r2, [r11, r9]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F19827
  function make19827(env) {
    return H.capture(function fn19827(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = null;
      if (!(r3 == r0)) {
        r1 = env;
        r2 = r1[14];
        r3.setNextHeaderY = r2;
        r2 = r1[16];
        r1 = env.p;
        r4 = r1[0];
        r1 = r1[1];
        r1 = r1[8];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = r1.isPublicInstance;
        r1 = Reflect.apply(r1, r0, [r3]);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19828
  function make19828(env) {
    return H.capture(function fn19828() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = r3[3];
      r1 = true;
      r2 = null;
      if (!(!(r4 === r1))) {
        r4 = env.p;
        r4 = r4[2];
        r6 = r4.default;
        r5 = r6.diffClamp;
        r8 = r3[4];
        r7 = r8.interpolate;
        r4 = {extrapolateLeft: "clamp", inputRange: null, outputRange: null};
        r10 = r3[7];
        r9 = [];
        r9[0] = r10;
        r0 = 1;
        r10 = r10 + r0;
        r9[1] = r10;
        r4.inputRange = r9;
        r9 = [0, 1];
        r4.outputRange = r9;
        r8 = Reflect.apply(r7, r8, [r4]);
        r7 = r8.interpolate;
        r4 = {inputRange: null, outputRange: null};
        r9 = [0, 1];
        r4.inputRange = r9;
        r9 = [0, -1];
        r4.outputRange = r9;
        r4 = Reflect.apply(r7, r8, [r4]);
        r3 = r3[9];
        r3 = -r3;
        r0 = 0;
        r2 = Reflect.apply(r5, r6, [r4, r3, r0]);
      }
      return r2;
    }, env);
  }

  // F19829
  function make19829(env) {
    return H.capture(function fn19829() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = r1[4];
      r3 = r4.interpolate;
      r2 = {inputRange: null, outputRange: null};
      r5 = [-1, 0];
      r2.inputRange = r5;
      r5 = [0, 0];
      r2.outputRange = r5;
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r1[17];
      r0 = null;
      if (!(!(r3 == r0))) {
        return r4;
      }
      r1 = env.p;
      r1 = r1[2];
      r2 = r1.default;
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      return r1;
    }, env);
  }

  // F19830
  function make19830(env) {
    return H.capture(function fn19830() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[11];
      r0 = 0;
      if (!(r3 === r0)) {
        r1 = null;
        if (!(r3 == r1)) {
          r2 = r2[19];
          r1 = false;
          r2.current = r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19831
  function make19831(env) {
    return H.capture(function fn19831(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = H.scope(env);
      r4 = arg1;
      r4 = r4.value;
      r2[0] = r4;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r4 = r3[19];
        r5 = r4.current;
        if (!(r5)) {
          r1 = true;
          r4.current = r1;
          r1 = void 0;
          return r1;
        }
      }
      r3 = r3[20];
      r4 = r3.current;
      r1 = null;
      if (!(r4 == r1)) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r0 = 15;
      r1 = void 0;
      r2 = make30557(r2);
      r2 = Reflect.apply(r4, r1, [r2, r0]);
      r3.current = r2;
      return r1;
    }, env);
  }

  // F19832
  function make19832(env) {
    return H.capture(function fn19832() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r10 = [-1, 0];
            r9 = [0, 0];
            r4 = r5[5];
            if (!r4) { block = 304; continue; }
            r4 = r5[1];
            r3 = true;
            if (r4 === r3) { block = 167; continue; }
            r4 = r10.push;
            r8 = r5[7];
            r4 = Reflect.apply(r4, r10, [r8]);
            r4 = r9.push;
            r0 = 0;
            r4 = Reflect.apply(r4, r9, [r0]);
            r6 = r5[13];
            if (r6) { block = 81; continue; }
            r6 = 0;
          case 81:
            r4 = r5[9];
            r4 = r6 - r4;
            if (r4 >= r8) { block = 125; continue; }
            r7 = r10.push;
            r0 = 1;
            r6 = r8 + r0;
            r6 = Reflect.apply(r7, r10, [r6]);
            r6 = r9.push;
            r6 = Reflect.apply(r6, r9, [r0]);
            block = 304; continue;
          case 125:
            r6 = r10.push;
            r0 = 1;
            r0 = r4 + r0;
            r6 = Reflect.apply(r6, r10, [r4, r0]);
            r7 = r9.push;
            r6 = r4 - r8;
            r4 = r4 - r8;
            r4 = Reflect.apply(r7, r9, [r6, r4]);
            block = 304; continue;
          case 167:
            r6 = r5[2];
            r3 = null;
            if (r6 == r3) { block = 304; continue; }
            r4 = r5[7];
            r7 = r5[9];
            r4 = r4 + r7;
            r8 = r4 - r6;
            r1 = 0;
            if (!(r8 > r1)) { block = 304; continue; }
            r4 = r10.push;
            r4 = Reflect.apply(r4, r10, [r8]);
            r4 = r9.push;
            r4 = Reflect.apply(r4, r9, [r1]);
            r4 = r10.push;
            r0 = 1;
            r2 = r8 + r0;
            r4 = Reflect.apply(r4, r10, [r2]);
            r4 = r9.push;
            r4 = Reflect.apply(r4, r9, [r0]);
            r4 = r5[13];
            if (r4) { block = 258; continue; }
            r4 = 0;
          case 258:
            r4 = r4 - r7;
            r4 = r4 - r6;
            if (!(r4 > r8)) { block = 304; continue; }
            r6 = r10.push;
            r0 = r4 + r0;
            r6 = Reflect.apply(r6, r10, [r4, r0]);
            r7 = r9.push;
            r6 = r4 - r8;
            r4 = r4 - r8;
            r4 = Reflect.apply(r7, r9, [r6, r4]);
          case 304:
            r4 = H.scope(env);
            r8 = r5[4];
            r7 = r8.interpolate;
            r6 = {inputRange: null, outputRange: null};
            r6.inputRange = r10;
            r6.outputRange = r9;
            r10 = Reflect.apply(r7, r8, [r6]);
            r4[0] = r10;
            r9 = r5[17];
            r3 = null;
            r6 = r10;
            if (r9 == r3) { block = 383; continue; }
            r7 = env.p;
            r7 = r7[2];
            r8 = r7.default;
            r7 = r8.add;
            r7 = Reflect.apply(r7, r8, [r10, r9]);
            r4[0] = r7;
            r6 = r7;
          case 383:
            r7 = r5[15];
            if (!r7) { block = 409; continue; }
            r8 = r6.addListener;
            r7 = r5[21];
            r7 = Reflect.apply(r8, r6, [r7]);
            r4[1] = r7;
          case 409:
            r5 = r5[18];
            r3 = void 0;
            r5 = Reflect.apply(r5, r3, [r6]);
            r4 = make30558(r4);
            return r4;
        }
      }
    }, env);
  }

  // F19833 · _onLayout
  function make19833(env) {
    return H.capture(function _onLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = arg1;
      r5 = r2[8];
      r3 = r4.nativeEvent;
      r3 = r3.layout;
      r3 = r3.y;
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r5 = r2[10];
      r3 = r4.nativeEvent;
      r3 = r3.layout;
      r3 = r3.height;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r2[6];
      r1 = true;
      r3 = Reflect.apply(r3, r0, [r1]);
      r2 = r2[0];
      r3 = r2.onLayout;
      r3 = Reflect.apply(r3, r2, [r4]);
      r3 = env.p;
      r3 = r3[5];
      r5 = r3.Children;
      r3 = r5.only;
      r2 = r2.children;
      r2 = Reflect.apply(r3, r5, [r2]);
      r3 = r2.props;
      r3 = r3.onLayout;
      if (r3) {
        r3 = r2.props;
        r2 = r3.onLayout;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r0;
    }, env);
  }

  // F30557
  function make30557(env) {
    return H.capture(function fn30557() {
      const get_p = env.p;
      const value = get_p[12];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F30558
  function make30558(env) {
    return H.capture(function fn30558() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      if (r3) {
        r2 = r1[0];
        r1 = r2.removeListener;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r1 = env.p;
      r1 = r1[20];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1.current;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make370(void 0);
};

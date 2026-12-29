// Metro 1010 · extract
module.exports = function(H) {
  // F1011
  function make1011(env) {
    return H.capture(function module1010(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_extractProps = make7881(scope);
      scope[8] = fn_extractProps;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = fn_extractProps;
      exports.extract = make7882(scope);
      exports.propsAndStyles = make7880(void 0);
      exports.withoutXY = make7883(scope);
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
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[5] = value13;
      const value14 = dependencies[0];
      const imported9 = metroRequire(value14);
      const get_default5 = imported9.default;
      const value15 = dependencies[5];
      const imported10 = metroRequire(value15);
      const value16 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[6] = value16;
      const value17 = {evenodd: 0, nonzero: 1};
      scope[7] = value17;
      return void 0;
    }, env);
  }

  // F7880 · propsAndStyles
  function make7880(env) {
    return H.capture(function propsAndStyles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg1;
      r7 = r3.style;
      r1 = r3;
      if (r7) {
        r2 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r5 = Reflect.apply(r4, r5, [r7]);
        r4 = r7;
        if (r5) {
          r6 = H.globalValue("Object");
          r5 = r6.assign;
          r2 = [];
          r8 = {};
          r2[0] = r8;
          r9 = 1;
          r11 = r2;
          r10 = r7;
          r0 = H.append(r11, r10, r9);
          r11 = r5;
          r10 = r2;
          r9 = r6;
          r4 = Reflect.apply(r11, r9, r10);
        }
        r2 = {};
        r11 = r2;
        r10 = r4;
        r4 = H.spread(r11, r10);
        r11 = r2;
        r10 = r3;
        r3 = H.spread(r11, r10);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F7881 · extractProps
  function make7881(env) {
    return H.capture(function extractProps(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r21 = arg1;
      r14 = r21.id;
      r16 = r21.opacity;
      r13 = r21.onLayout;
      r10 = r21.clipPath;
      r8 = r21.clipRule;
      r20 = r21.display;
      r9 = r21.mask;
      r7 = r21.filter;
      r4 = r21.marker;
      r19 = r21.markerStart;
      r2 = void 0;
      if (!(!(r19 === r2))) {
        r19 = r4;
      }
      r18 = r21.markerMid;
      if (!(!(r18 === r2))) {
        r18 = r4;
      }
      r17 = r21.markerEnd;
      if (!(!(r17 === r2))) {
        r17 = r4;
      }
      r5 = env;
      r23 = arg2;
      r12 = r21.testID;
      r11 = r21.accessibilityLabel;
      r6 = r21.accessible;
      r4 = {};
      r15 = [];
      r22 = r5[5];
      r22 = r22.default;
      r22 = Reflect.apply(r22, r2, [r4, r21, r23]);
      r22 = r5[2];
      r22 = r22.default;
      r22 = Reflect.apply(r22, r2, [r4, r21, r15]);
      r22 = r5[3];
      r22 = r22.default;
      r22 = Reflect.apply(r22, r2, [r4, r21, r15]);
      r22 = r21.color;
      if (r22) {
        r22 = r21.color;
        r4.color = r22;
      }
      r22 = r15.length;
      if (r22) {
        r4.propList = r15;
      }
      r15 = r5[4];
      r15 = r15.default;
      r15 = Reflect.apply(r15, r2, [r21]);
      r3 = null;
      if (!(r15 === r3)) {
        r4.matrix = r15;
      }
      if (!(r16 == r3)) {
        r15 = r5[6];
        r15 = r15.default;
        r15 = Reflect.apply(r15, r2, [r16]);
        r4.opacity = r15;
      }
      if (!(r20 == r3)) {
        r16 = "none";
        r15 = void 0;
        if (!(!(r20 === r16))) {
          r15 = r16;
        }
        r4.display = r15;
      }
      if (r13) {
        r4.onSvgLayout = r13;
      }
      if (r19) {
        r13 = void 0;
        if (r19) {
          r16 = r19.match;
          r20 = r5[0];
          r15 = r5[1];
          r15 = r15[6];
          r15 = Reflect.apply(r20, r2, [r15]);
          r15 = r15.idPattern;
          r16 = Reflect.apply(r16, r19, [r15]);
          r15 = void 0;
          if (r16) {
            r15 = r16[1];
          }
          r13 = r15;
        }
        r4.markerStart = r13;
      }
      if (r18) {
        r13 = void 0;
        if (r18) {
          r16 = r18.match;
          r19 = r5[0];
          r15 = r5[1];
          r15 = r15[6];
          r15 = Reflect.apply(r19, r2, [r15]);
          r15 = r15.idPattern;
          r16 = Reflect.apply(r16, r18, [r15]);
          r15 = void 0;
          if (r16) {
            r15 = r16[1];
          }
          r13 = r15;
        }
        r4.markerMid = r13;
      }
      if (r17) {
        r13 = void 0;
        if (r17) {
          r16 = r17.match;
          r18 = r5[0];
          r15 = r5[1];
          r15 = r15[6];
          r15 = Reflect.apply(r18, r2, [r15]);
          r15 = r15.idPattern;
          r16 = Reflect.apply(r16, r17, [r15]);
          r15 = void 0;
          if (r16) {
            r15 = r16[1];
          }
          r13 = r15;
        }
        r4.markerEnd = r13;
      }
      if (r14) {
        r13 = globalThis;
        r13 = H.globalValue("String");
        r13 = Reflect.apply(r13, r2, [r14]);
        r4.name = r13;
      }
      if (r12) {
        r4.testID = r12;
      }
      if (r11) {
        r4.accessibilityLabel = r11;
      }
      if (r6) {
        r4.accessible = r6;
      }
      if (r8) {
        r6 = r5[7];
        r6 = r6[r8];
        r0 = 1;
        r1 = 0;
        if (!(!(r6 === r1))) {
          r0 = 0;
        }
        r4.clipRule = r0;
      }
      if (r10) {
        r8 = r10.match;
        r11 = r5[0];
        r6 = r5[1];
        r6 = r6[6];
        r6 = Reflect.apply(r11, r2, [r6]);
        r6 = r6.idPattern;
        r6 = Reflect.apply(r8, r10, [r6]);
        if (r6) {
          r6 = r6[1];
          r4.clipPath = r6;
        }
      }
      if (r9) {
        r8 = r9.match;
        r10 = r5[0];
        r6 = r5[1];
        r6 = r6[6];
        r6 = Reflect.apply(r10, r2, [r6]);
        r6 = r6.idPattern;
        r6 = Reflect.apply(r8, r9, [r6]);
        if (r6) {
          r6 = r6[1];
          r4.mask = r6;
        }
      }
      if (r7) {
        r6 = r7.match;
        r8 = r5[0];
        r5 = r5[1];
        r5 = r5[6];
        r5 = Reflect.apply(r8, r2, [r5]);
        r5 = r5.idPattern;
        r5 = Reflect.apply(r6, r7, [r5]);
        if (r5) {
          r5 = r5[1];
          r4.filter = r5;
        }
      }
      return r4;
    }, env);
  }

  // F7882 · extract
  function make7882(env) {
    return H.capture(function extract(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg2;
      r2 = env;
      r4 = r2[8];
      r9 = r5.style;
      r3 = r5;
      if (r9) {
        r2 = globalThis;
        r7 = H.globalValue("Array");
        r6 = r7.isArray;
        r7 = Reflect.apply(r6, r7, [r9]);
        r6 = r9;
        if (r7) {
          r8 = H.globalValue("Object");
          r7 = r8.assign;
          r2 = [];
          r10 = {};
          r2[0] = r10;
          r11 = 1;
          r13 = r2;
          r12 = r9;
          r0 = H.append(r13, r12, r11);
          r13 = r7;
          r12 = r2;
          r11 = r8;
          r6 = Reflect.apply(r13, r11, r12);
        }
        r2 = {};
        r13 = r2;
        r12 = r6;
        r6 = H.spread(r13, r12);
        r13 = r2;
        r12 = r5;
        r5 = H.spread(r13, r12);
        r3 = r2;
      }
      r2 = arg1;
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F7883 · withoutXY
  function make7883(env) {
    return H.capture(function withoutXY(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = arg2;
      r2 = env;
      r4 = r2[8];
      r9 = r3.style;
      r5 = r3;
      if (r9) {
        r2 = globalThis;
        r7 = H.globalValue("Array");
        r6 = r7.isArray;
        r7 = Reflect.apply(r6, r7, [r9]);
        r6 = r9;
        if (r7) {
          r8 = H.globalValue("Object");
          r7 = r8.assign;
          r2 = [];
          r10 = {};
          r2[0] = r10;
          r11 = 1;
          r13 = r2;
          r12 = r9;
          r0 = H.append(r13, r12, r11);
          r13 = r7;
          r12 = r2;
          r11 = r8;
          r6 = Reflect.apply(r13, r11, r12);
        }
        r2 = {};
        r13 = r2;
        r12 = r6;
        r6 = H.spread(r13, r12);
        r13 = r2;
        r12 = r3;
        r3 = H.spread(r13, r12);
        r5 = r2;
      }
      r3 = arg1;
      r2 = {};
      r13 = r2;
      r12 = r5;
      r5 = H.spread(r13, r12);
      r1 = null;
      H.own(r2, "x", r1);
      H.own(r2, "y", r1);
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2, r3]);
      return r2;
    }, env);
  }

  return make1011(void 0);
};

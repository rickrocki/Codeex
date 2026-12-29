// Metro 1030 · extractGradient
module.exports = function(H) {
  // F1031
  function make1031(env) {
    return H.capture(function module1030(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7931(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      scope[1] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[2] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value11;
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value14;
      const value15 = new RegExp("^([+-]?\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)(%?)$", "");
      scope[6] = value15;
      scope[7] = make7932(void 0);
      return void 0;
    }, env);
  }

  // F7931 · extractGradient
  function make7931(env) {
    return H.capture(function extractGradient(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = H.scope(env);
            r15 = arg1;
            r13 = arg2;
            r12[0] = r13;
            r20 = r15.id;
            r22 = r15.children;
            r14 = r15.gradientTransform;
            r16 = r15.transform;
            r19 = r15.gradientUnits;
            if (r20) { block = 47; continue; }
            r10 = null;
            return r10;
          case 47:
            r13 = env;
            if (r22) { block = 59; continue; }
            r17 = [];
            block = 85; continue;
          case 59:
            r18 = r13[0];
            r21 = r18.Children;
            r18 = r21.map;
            r12 = make21140(r12);
            r17 = Reflect.apply(r18, r21, [r22, r12]);
          case 85:
            r21 = [];
            r22 = r17.length;
            r3 = 0;
            r11 = r3 < r22;
            r4 = 1;
            r18 = globalThis;
            r10 = void 0;
            r6 = 255;
            r7 = 16777215;
            r8 = 24;
            r9 = 100;
            r12 = "#000";
            r0 = 0;
            if (!r11) { block = 463; continue; }
          case 136:
            r23 = r17[r0];
            r23 = r23.props;
            r26 = r23.style;
            r25 = r23.offset;
            r5 = r0;
            if (!(r25 === r10)) { block = 176; continue; }
            r24 = r26;
            if (!r26) { block = 173; continue; }
            r24 = r26.offset;
          case 173:
            r25 = r24;
          case 176:
            r24 = r23.stopColor;
            if (!(r24 === r10)) { block = 207; continue; }
            r27 = r26;
            if (!r26) { block = 198; continue; }
            r27 = r26.stopColor;
          case 198:
            if (r27) { block = 204; continue; }
            r27 = r12;
          case 204:
            r24 = r27;
          case 207:
            r28 = r23.stopOpacity;
            if (!(r28 === r10)) { block = 232; continue; }
            r23 = r26;
            if (!r23) { block = 229; continue; }
            r23 = r26.stopOpacity;
          case 229:
            r28 = r23;
          case 232:
            if (r25) { block = 237; continue; }
            r25 = 0;
          case 237:
            r27 = r25;
            if (typeof r27 === "number") { block = 341; continue; }
            if (!(typeof r25 === "object")) { block = 270; continue; }
            r23 = r25.__getAnimatedValue;
            if (typeof r23 === "function") { block = 331; continue; }
          case 270:
            r26 = typeof r25 === "string";
            if (!(typeof r25 === "string")) { block = 298; continue; }
            r29 = r25.match;
            r23 = r13[6];
            r26 = Reflect.apply(r29, r25, [r23]);
          case 298:
            r27 = 0;
            if (!r26) { block = 341; continue; }
            r23 = r26[2];
            r26 = r26[1];
            r2 = +r26;
            if (r23) { block = 322; continue; }
            r1 = r2;
            block = 326; continue;
          case 322:
            r1 = r2 / r9;
          case 326:
            r27 = r1;
            block = 341; continue;
          case 331:
            r23 = r25.__getAnimatedValue;
            r27 = Reflect.apply(r23, r25, []);
          case 341:
            r26 = r24;
            if (!r26) { block = 362; continue; }
            r23 = r13[2];
            r23 = r23.processColor;
            r26 = Reflect.apply(r23, r10, [r24]);
          case 362:
            if (!(typeof r26 === "number")) { block = 452; continue; }
            r23 = H.globalValue("isNaN");
            r23 = Reflect.apply(r23, r10, [r27]);
            if (r23) { block = 452; continue; }
            r24 = H.globalValue("Math");
            r23 = r24.round;
            r25 = r13[3];
            r25 = r25.default;
            r25 = Reflect.apply(r25, r10, [r28]);
            r1 = r25 * r6;
            r25 = Reflect.apply(r23, r24, [r1]);
            r24 = r21.push;
            r23 = [];
            r23[0] = r27;
            r2 = r26 & r7;
            r1 = r25 << r8;
            r1 = r2 | r1;
            r23[1] = r1;
            r23 = Reflect.apply(r24, r21, [r23]);
          case 452:
            r0 = r5 + r4;
            if (r0 < r22) { block = 136; continue; }
          case 463:
            r18 = r21.sort;
            r12 = r13[7];
            r12 = Reflect.apply(r18, r21, [r12]);
            r18 = [];
            r12 = r21.length;
            r11 = r3 < r12;
            r0 = 0;
            if (!r11) { block = 526; continue; }
          case 495:
            r22 = r21[r0];
            r24 = r18.push;
            r23 = r22[0];
            r22 = r22[1];
            r22 = Reflect.apply(r24, r18, [r23, r22]);
            r0 = r0 + r4;
            if (r0 < r12) { block = 495; continue; }
          case 526:
            r12 = {name: null, gradient: null, children: null, gradientUnits: null, gradientTransform: null};
            r12.name = r20;
            r12.gradient = r18;
            r12.children = r17;
            r17 = r19;
            if (!r17) { block = 567; continue; }
            r18 = r13[5];
            r18 = r18.default;
            r17 = r18[r19];
          case 567:
            if (r17) { block = 572; continue; }
            r17 = 0;
          case 572:
            r12.gradientUnits = r17;
            r13 = r13[4];
            r13 = r13.default;
            if (r14) { block = 591; continue; }
            r14 = r16;
          case 591:
            if (r14) { block = 597; continue; }
            r14 = r15;
          case 597:
            r13 = Reflect.apply(r13, r10, [r14]);
            r12.gradientTransform = r13;
            return r12;
        }
      }
    }, env);
  }

  // F7932 · offsetComparator
  function make7932(env) {
    return H.capture(function offsetComparator(arg1, arg2) {
      const value = arg1[0];
      const value2 = arg2[0];
      return value - value2;
    }, env);
  }

  // F21140
  function make21140(env) {
    return H.capture(function fn21140(arg1) {
      const get_p = env.p;
      const value = get_p[1];
      const get_cloneElement = value.cloneElement;
      const value2 = {parent: null};
      const value3 = env[0];
      value2.parent = value3;
      return Reflect.apply(get_cloneElement, value, [arg1, value2]);
    }, env);
  }

  return make1031(void 0);
};

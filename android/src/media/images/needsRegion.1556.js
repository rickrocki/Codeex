// Metro 1556 · needsRegion
module.exports = function(H) {
  // F1557
  function make1557(env) {
    return H.capture(function module1556(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.needsRegion = make11316(void 0);
      exports.regionOutputSide = make11318(void 0);
      exports.visibleSourceRect = make11317(void 0);
      return void 0;
    }, env);
  }

  // F11316 · needsRegion
  function make11316(env) {
    return H.capture(function needsRegion(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg3;
      r6 = r4.scale;
      r0 = 0;
      r5 = 0;
      if (!(!(typeof r6 === "number"))) {
        r7 = globalThis;
        r8 = H.globalValue("Number");
        r7 = r8.isFinite;
        r7 = Reflect.apply(r7, r8, [r6]);
        r5 = 0;
        if (r7) {
          r2 = r6 > r0;
          r5 = 0;
          if (r2) {
            r5 = r6;
          }
        }
      }
      if (!(r5)) {
        r5 = 1;
      }
      r6 = r4.baseScale;
      r4 = 0;
      if (!(!(typeof r6 === "number"))) {
        r7 = globalThis;
        r8 = H.globalValue("Number");
        r7 = r8.isFinite;
        r7 = Reflect.apply(r7, r8, [r6]);
        r4 = 0;
        if (r7) {
          r2 = r6 > r0;
          r4 = 0;
          if (r2) {
            r4 = r6;
          }
        }
      }
      if (!(r4)) {
        r4 = 1;
      }
      r0 = 1.01;
      r2 = r5 > r0;
      if (!(r2)) {
        r2 = r4 > r0;
      }
      return r2;
    }, env);
  }

  // F11317 · visibleSourceRect
  function make11317(env) {
    return H.capture(function visibleSourceRect(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r6 = r5.width;
            r1 = 0;
            r10 = 0;
            if (!(typeof r6 === "number")) { block = 55; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r10 = 0;
            if (!r7) { block = 55; continue; }
            r4 = r6 > r1;
            r10 = 0;
            if (!r4) { block = 55; continue; }
            r10 = r6;
          case 55:
            r6 = r5.height;
            r5 = 0;
            if (!(typeof r6 === "number")) { block = 105; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r5 = 0;
            if (!r7) { block = 105; continue; }
            r4 = r6 > r1;
            r5 = 0;
            if (!r4) { block = 105; continue; }
            r5 = r6;
          case 105:
            r6 = arg2;
            r7 = r6.width;
            r17 = 0;
            if (!(typeof r7 === "number")) { block = 158; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r7]);
            r17 = 0;
            if (!r8) { block = 158; continue; }
            r4 = r7 > r1;
            r17 = 0;
            if (!r4) { block = 158; continue; }
            r17 = r7;
          case 158:
            r6 = r6.height;
            r14 = 0;
            if (!(typeof r6 === "number")) { block = 208; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r14 = 0;
            if (!r7) { block = 208; continue; }
            r4 = r6 > r1;
            r14 = 0;
            if (!r4) { block = 208; continue; }
            r14 = r6;
          case 208:
            if (r10 <= r1) { block = 1170; continue; }
            if (r5 <= r1) { block = 1170; continue; }
            if (r17 <= r1) { block = 1170; continue; }
            if (r14 <= r1) { block = 1170; continue; }
            r11 = arg3;
            r6 = r11.scale;
            r9 = 0;
            if (!(typeof r6 === "number")) { block = 290; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isFinite;
            r7 = Reflect.apply(r7, r8, [r6]);
            r9 = 0;
            if (!r7) { block = 290; continue; }
            r4 = r6 > r1;
            r9 = 0;
            if (!r4) { block = 290; continue; }
            r9 = r6;
          case 290:
            if (r9) { block = 296; continue; }
            r9 = 1;
          case 296:
            r6 = r11.baseScale;
            r7 = 0;
            if (!(typeof r6 === "number")) { block = 347; continue; }
            r8 = globalThis;
            r12 = H.globalValue("Number");
            r8 = r12.isFinite;
            r8 = Reflect.apply(r8, r12, [r6]);
            r7 = 0;
            if (!r8) { block = 347; continue; }
            r4 = r6 > r1;
            r7 = 0;
            if (!r4) { block = 347; continue; }
            r7 = r6;
          case 347:
            if (r7) { block = 353; continue; }
            r7 = 1;
          case 353:
            r6 = globalThis;
            r12 = H.globalValue("Math");
            r8 = r12.max;
            r7 = r9 * r7;
            r2 = 1e-06;
            r12 = Reflect.apply(r8, r12, [r2, r7]);
            r13 = H.globalValue("Number");
            r8 = r13.isFinite;
            r7 = r11.offsetX;
            r7 = Reflect.apply(r8, r13, [r7]);
            r16 = 0;
            if (!r7) { block = 419; continue; }
            r16 = r11.offsetX;
          case 419:
            r13 = H.globalValue("Number");
            r8 = r13.isFinite;
            r7 = r11.offsetY;
            r7 = Reflect.apply(r8, r13, [r7]);
            r8 = 0;
            if (!r7) { block = 452; continue; }
            r8 = r11.offsetY;
          case 452:
            r15 = H.globalValue("Number");
            r13 = r15.isFinite;
            r7 = r11.scrollY;
            r13 = Reflect.apply(r13, r15, [r7]);
            r7 = 0;
            if (!r13) { block = 485; continue; }
            r7 = r11.scrollY;
          case 485:
            r7 = r7 * r9;
            r13 = r8 + r7;
            r11 = H.globalValue("Math");
            r9 = r11.min;
            r8 = r17 / r10;
            r7 = r14 / r5;
            r8 = Reflect.apply(r9, r11, [r8, r7]);
            if (!(r8 > r1)) { block = 541; continue; }
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r8]);
            if (r7) { block = 545; continue; }
          case 541:
            r4 = null;
            return r4;
          case 545:
            r15 = r10 * r8;
            r11 = r5 * r8;
            r7 = {x: null, y: null};
            r2 = 2;
            r0 = r17 / r2;
            r0 = r1 - r0;
            r0 = r0 - r16;
            r3 = r0 / r12;
            r0 = r15 / r2;
            r0 = r3 + r0;
            r0 = r0 / r8;
            r7.x = r0;
            r0 = r14 / r2;
            r0 = r1 - r0;
            r0 = r0 - r13;
            r3 = r0 / r12;
            r0 = r11 / r2;
            r0 = r3 + r0;
            r0 = r0 / r8;
            r7.y = r0;
            r9 = [];
            r9[0] = r7;
            r7 = {x: null, y: null};
            r0 = r17 / r2;
            r0 = r17 - r0;
            r0 = r0 - r16;
            r3 = r0 / r12;
            r0 = r15 / r2;
            r0 = r3 + r0;
            r0 = r0 / r8;
            r7.x = r0;
            r0 = r14 / r2;
            r0 = r1 - r0;
            r0 = r0 - r13;
            r3 = r0 / r12;
            r0 = r11 / r2;
            r0 = r3 + r0;
            r0 = r0 / r8;
            r7.y = r0;
            r9[1] = r7;
            r7 = {x: null, y: null};
            r0 = r17 / r2;
            r0 = r1 - r0;
            r0 = r0 - r16;
            r3 = r0 / r12;
            r0 = r15 / r2;
            r0 = r3 + r0;
            r0 = r0 / r8;
            r7.x = r0;
            r0 = r14 / r2;
            r0 = r14 - r0;
            r0 = r0 - r13;
            r3 = r0 / r12;
            r0 = r11 / r2;
            r0 = r3 + r0;
            r0 = r0 / r8;
            r7.y = r0;
            r9[2] = r7;
            r7 = {x: null, y: null};
            r0 = r17 / r2;
            r0 = r17 - r0;
            r0 = r0 - r16;
            r3 = r0 / r12;
            r0 = r15 / r2;
            r0 = r3 + r0;
            r0 = r0 / r8;
            r7.x = r0;
            r0 = r14 / r2;
            r0 = r14 - r0;
            r0 = r0 - r13;
            r0 = r0 / r12;
            r2 = r11 / r2;
            r2 = r0 + r2;
            r2 = r2 / r8;
            r7.y = r2;
            r9[3] = r7;
            r8 = r9.map;
            r4 = void 0;
            r7 = make23105(r4);
            r16 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.map;
            r7 = make23106(r4);
            r15 = Reflect.apply(r8, r9, [r7]);
            r9 = H.globalValue("Math");
            r8 = r9.floor;
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r7 = [];
            r20 = r7;
            r19 = r16;
            r18 = 0;
            r2 = H.append(r20, r19, r18);
            r20 = r11;
            r19 = r7;
            r18 = r12;
            r7 = Reflect.apply(r20, r18, r19);
            r9 = Reflect.apply(r8, r9, [r7]);
            r11 = H.globalValue("Math");
            r8 = r11.floor;
            r13 = H.globalValue("Math");
            r12 = r13.min;
            r7 = [];
            r20 = r7;
            r19 = r15;
            r18 = 0;
            r2 = H.append(r20, r19, r18);
            r20 = r12;
            r19 = r7;
            r18 = r13;
            r7 = Reflect.apply(r20, r18, r19);
            r7 = Reflect.apply(r8, r11, [r7]);
            r12 = H.globalValue("Math");
            r11 = r12.ceil;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r8 = [];
            r20 = r8;
            r19 = r16;
            r18 = 0;
            r2 = H.append(r20, r19, r18);
            r20 = r13;
            r19 = r8;
            r18 = r14;
            r8 = Reflect.apply(r20, r18, r19);
            r8 = Reflect.apply(r11, r12, [r8]);
            r12 = H.globalValue("Math");
            r11 = r12.ceil;
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r6 = [];
            r20 = r6;
            r19 = r15;
            r18 = 0;
            r2 = H.append(r20, r19, r18);
            r20 = r13;
            r19 = r6;
            r18 = r14;
            r6 = Reflect.apply(r20, r18, r19);
            r6 = Reflect.apply(r11, r12, [r6]);
            if (r9 < r1) { block = 1166; continue; }
            if (r7 < r1) { block = 1166; continue; }
            if (r8 > r10) { block = 1166; continue; }
            if (r6 > r5) { block = 1166; continue; }
            r5 = {x: null, y: null, width: null, height: null};
            r5.x = r9;
            r5.y = r7;
            r8 = r8 - r9;
            r5.width = r8;
            r6 = r6 - r7;
            r5.height = r6;
            return r5;
          case 1166:
            r4 = null;
            return r4;
          case 1170:
            r4 = null;
            return r4;
        }
      }
    }, env);
  }

  // F11318 · regionOutputSide
  function make11318(env) {
    return H.capture(function regionOutputSide(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arg2;
      r3 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r4]);
      r1 = 1;
      r9 = r1;
      if (r5) {
        r0 = 0;
        r2 = r4 > r0;
        r9 = r1;
        if (r2) {
          r9 = r4;
        }
      }
      r4 = arg1;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r8 = r4.width;
      r0 = 0;
      r5 = 0;
      if (!(!(typeof r8 === "number"))) {
        r11 = H.globalValue("Number");
        r10 = r11.isFinite;
        r10 = Reflect.apply(r10, r11, [r8]);
        r5 = 0;
        if (r10) {
          r2 = r8 > r0;
          r5 = 0;
          if (r2) {
            r5 = r8;
          }
        }
      }
      r8 = r4.height;
      r4 = 0;
      if (!(!(typeof r8 === "number"))) {
        r11 = H.globalValue("Number");
        r10 = r11.isFinite;
        r10 = Reflect.apply(r10, r11, [r8]);
        r4 = 0;
        if (r10) {
          r2 = r8 > r0;
          r4 = 0;
          if (r2) {
            r4 = r8;
          }
        }
      }
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      if (!(r4)) {
        r4 = r1;
      }
      r6 = H.globalValue("Math");
      r5 = r6.round;
      r8 = H.globalValue("Math");
      r7 = r8.min;
      r4 = r4 * r9;
      r0 = 4096;
      r4 = Reflect.apply(r7, r8, [r0, r4]);
      r7 = Reflect.apply(r5, r6, [r4]);
      r5 = H.globalValue("Math");
      r4 = r5.min;
      r6 = H.globalValue("Math");
      r3 = r6.max;
      r3 = Reflect.apply(r3, r6, [r1, r7]);
      r3 = Reflect.apply(r4, r5, [r0, r3]);
      return r3;
    }, env);
  }

  // F23105
  function make23105(env) {
    return H.capture(function fn23105(arg1) {
      return arg1.x;
    }, env);
  }

  // F23106
  function make23106(env) {
    return H.capture(function fn23106(arg1) {
      return arg1.y;
    }, env);
  }

  return make1557(void 0);
};

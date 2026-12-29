// Metro 1841 · alignDown
module.exports = function(H) {
  // F1842
  function make1842(env) {
    return H.capture(function module1841(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PROGRESSIVE_CHUNK_BYTES = void 0;
      exports.PROGRESSIVE_SEGMENT_BYTES = void 0;
      exports.alignDown = make12804(scope);
      exports.alignUp = make12805(scope);
      exports.contiguousReady = make12809(void 0);
      exports.mergeReady = make12808(void 0);
      exports.missingRanges = make12813(scope);
      exports.nextWindow = make12812(scope);
      exports.readyBytes = make12810(void 0);
      exports.readyCovers = make12811(void 0);
      exports.segmentOf = make12806(scope);
      exports.segmentsOf = make12807(scope);
      exports.PROGRESSIVE_CHUNK_BYTES = 65536;
      scope[0] = 65536;
      exports.PROGRESSIVE_SEGMENT_BYTES = 2097152;
      scope[1] = 2097152;
      return void 0;
    }, env);
  }

  // F12804 · alignDown
  function make12804(env) {
    return H.capture(function alignDown(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_floor = global_Math2.floor;
      const value = env[0];
      const value2 = arg1 / value;
      const value3 = Reflect.apply(get_floor, global_Math2, [value2]);
      const value4 = value3 * value;
      return Reflect.apply(get_max, global_Math, [0, value4]);
    }, env);
  }

  // F12805 · alignUp
  function make12805(env) {
    return H.capture(function alignUp(arg1) {
      const global_Math = H.globalValue("Math");
      const get_ceil = global_Math.ceil;
      const value = env[0];
      const value2 = arg1 / value;
      const value3 = Reflect.apply(get_ceil, global_Math, [value2]);
      return value3 * value;
    }, env);
  }

  // F12806 · segmentOf
  function make12806(env) {
    return H.capture(function segmentOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[2];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r1 = env;
        r6 = r1[1];
      }
      r2 = arg1;
      r5 = arg2;
      r1 = {start: null, end: null};
      r1.start = r2;
      r3 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.min;
      r2 = r2 + r6;
      r2 = Reflect.apply(r3, r4, [r2, r5]);
      r1.end = r2;
      return r1;
    }, env);
  }

  // F12807 · segmentsOf
  function make12807(env) {
    return H.capture(function segmentsOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arguments[3];
            r3 = void 0;
            if (!(r9 === r3)) { block = 16; continue; }
            r9 = r10[1];
          case 16:
            r8 = arg3;
            r1 = 0;
            if (!(r8 > r1)) { block = 35; continue; }
            r12 = arg1;
            r13 = arg2;
            if (r13 > r12) { block = 41; continue; }
          case 35:
            r4 = [];
            return r4;
          case 41:
            r7 = globalThis;
            r5 = H.globalValue("Math");
            r4 = r5.max;
            r11 = H.globalValue("Math");
            r6 = r11.floor;
            r2 = r10[0];
            r0 = r12 / r2;
            r6 = Reflect.apply(r6, r11, [r0]);
            r0 = r6 * r2;
            r5 = Reflect.apply(r4, r5, [r1, r0]);
            r11 = H.globalValue("Math");
            r6 = r11.min;
            r12 = H.globalValue("Math");
            r4 = r12.max;
            r4 = Reflect.apply(r4, r12, [r5, r13]);
            r6 = Reflect.apply(r6, r11, [r8, r4]);
            r4 = [];
            if (!(r5 < r6)) { block = 197; continue; }
          case 130:
            r13 = r4.push;
            r11 = r5;
            r14 = r9;
            if (!(r14 === r3)) { block = 149; continue; }
            r14 = r10[1];
          case 149:
            r12 = {start: null, end: null};
            r12.start = r11;
            r16 = H.globalValue("Math");
            r15 = r16.min;
            r14 = r11 + r14;
            r14 = Reflect.apply(r15, r16, [r14, r8]);
            r12.end = r14;
            r12 = Reflect.apply(r13, r4, [r12]);
            r5 = r11 + r9;
            if (r5 < r6) { block = 130; continue; }
          case 197:
            return r4;
        }
      }
    }, env);
  }

  // F12808 · mergeReady
  function make12808(env) {
    return H.capture(function mergeReady(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = [];
              r3 = [];
              r13 = 0;
              r14 = arg1;
              r15 = r3;
              r2 = H.append(r15, r14, r13);
              r1 = arg2;
              H.own(r3, r2, r1, true);
              r2 = r3.sort;
              r1 = make24018(r5);
              r1 = Reflect.apply(r2, r3, [r1]);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = globalThis;
              r1 = 1;
            case 60:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 210; continue; }
              handler = 203;
              r7 = r8;
              r8 = r0.length;
              r8 = r8 - r1;
              r8 = r0[r8];
              r6 = r8;
              if (r8 === r5) { block = 120; continue; }
              r8 = r7;
              r9 = r8.start;
              r8 = r6;
              r8 = r8.end;
              if (r9 <= r8) { block = 159; continue; }
            case 120:
              handler = 203;
              r9 = r0.push;
              r8 = {start: null, end: null};
              r10 = r7;
              r11 = r10.start;
              r8.start = r11;
              r10 = r10.end;
              r8.end = r10;
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 198; continue;
            case 159:
              handler = 203;
              r9 = r6;
              r12 = H.globalValue("Math");
              r11 = r12.max;
              r10 = r9.end;
              r8 = r7;
              r8 = r8.end;
              r8 = Reflect.apply(r11, r12, [r10, r8]);
              r9.end = r8;
            case 198:
              handler = 203;
              block = 60; continue;
            case 203:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 210:
              handler = -1;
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

  // F12809 · contiguousReady
  function make12809(env) {
    return H.capture(function contiguousReady(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r4 = void 0;
              r0 = 0;
              r1 = arg1;
              r2 = H.begin(r1);
            case 12:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 81; continue; }
              handler = 74;
              r4 = r5;
              r6 = r5.start;
              r5 = r0;
              if (r6 > r5) { block = 66; continue; }
              r5 = r4;
              r6 = r5.end;
              r5 = r0;
              if (!(r6 > r5)) { block = 64; continue; }
              r5 = r4;
              r0 = r5.end;
            case 64:
              handler = 74;
              block = 12; continue;
            case 66:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 81; continue;
            case 74:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 81:
              handler = -1;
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

  // F12810 · readyBytes
  function make12810(env) {
    return H.capture(function readyBytes(arg1) {
      const get_reduce = arg1.reduce;
      const value = make24019(void 0);
      return Reflect.apply(get_reduce, arg1, [value, 0]);
    }, env);
  }

  // F12811 · readyCovers
  function make12811(env) {
    return H.capture(function readyCovers(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      const get_some = arg1.some;
      const value = make24020(scope);
      return Reflect.apply(get_some, arg1, [value]);
    }, env);
  }

  // F12812 · nextWindow
  function make12812(env) {
    return H.capture(function nextWindow(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = arguments[3];
            r0 = void 0;
            if (!(r6 === r0)) { block = 19; continue; }
            r2 = env;
            r6 = r2[1];
          case 19:
            r5 = H.scope(null);
            r4 = arg2;
            r3 = arg3;
            r5[0] = r4;
            r2 = globalThis;
            if (!(r4 < r3)) { block = 175; continue; }
          case 44:
            r9 = r7.find;
            r8 = make24021(r5);
            r8 = Reflect.apply(r9, r7, [r8]);
            r11 = r4;
            if (!(r8 === r0)) { block = 133; continue; }
            r10 = r7.reduce;
            r9 = make24022(r5);
            r13 = Reflect.apply(r10, r7, [r9, r3]);
            r12 = H.globalValue("Math");
            r10 = r12.min;
            r9 = r11 + r6;
            r12 = Reflect.apply(r10, r12, [r3, r13, r9]);
            r1 = r12 > r11;
            r9 = null;
            if (!r1) { block = 131; continue; }
            r10 = {start: null, end: null};
            r10.start = r11;
            r10.end = r12;
            r9 = r10;
          case 131:
            return r9;
          case 133:
            r9 = r8.end;
            if (r9 >= r3) { block = 179; continue; }
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r8 = r8.end;
            r8 = Reflect.apply(r9, r10, [r11, r8]);
            r5[0] = r8;
            r4 = r8;
            if (r4 < r3) { block = 44; continue; }
          case 175:
            r0 = null;
            return r0;
          case 179:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F12813 · missingRanges
  function make12813(env) {
    return H.capture(function missingRanges(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arguments[3];
            r2 = void 0;
            if (!(r9 === r2)) { block = 16; continue; }
            r9 = r10[1];
          case 16:
            r3 = r9 !== r2;
            r12 = r9;
            if (r3) { block = 30; continue; }
            r12 = r10[1];
          case 30:
            r8 = arg1;
            r11 = arg2;
            r7 = arg3;
            r4 = H.scope(null);
            r4[0] = r11;
            r1 = r11 < r7;
            r0 = null;
            r6 = globalThis;
            r5 = null;
            if (!r1) { block = 212; continue; }
          case 65:
            r14 = r8.find;
            r13 = make24021(r4);
            r13 = Reflect.apply(r14, r8, [r13]);
            r16 = r11;
            if (!(r13 === r2)) { block = 157; continue; }
            r15 = r8.reduce;
            r14 = make24022(r4);
            r18 = Reflect.apply(r15, r8, [r14, r7]);
            r17 = H.globalValue("Math");
            r15 = r17.min;
            r14 = r16 + r12;
            r17 = Reflect.apply(r15, r17, [r7, r18, r14]);
            r1 = r17 > r16;
            r14 = null;
            if (!r1) { block = 152; continue; }
            r15 = {start: null, end: null};
            r15.start = r16;
            r15.end = r17;
            r14 = r15;
          case 152:
            r5 = r14;
            block = 212; continue;
          case 157:
            r14 = r13.end;
            r1 = r14 >= r7;
            r5 = null;
            if (r1) { block = 212; continue; }
            r15 = H.globalValue("Math");
            r14 = r15.max;
            r13 = r13.end;
            r13 = Reflect.apply(r14, r15, [r16, r13]);
            r4[0] = r13;
            r1 = r13 < r7;
            r11 = r13;
            r5 = null;
            if (r1) { block = 65; continue; }
          case 212:
            r4 = [];
            if (r5 === r0) { block = 427; continue; }
          case 223:
            r11 = r4.push;
            r11 = Reflect.apply(r11, r4, [r5]);
            r14 = r5.end;
            r13 = r9;
            if (r3) { block = 248; continue; }
            r13 = r10[1];
          case 248:
            r12 = H.scope(null);
            r12[0] = r14;
            r1 = r14 < r7;
            r11 = null;
            if (!r1) { block = 417; continue; }
          case 270:
            r16 = r8.find;
            r15 = make24021(r12);
            r15 = Reflect.apply(r16, r8, [r15]);
            r18 = r14;
            if (!(r15 === r2)) { block = 362; continue; }
            r17 = r8.reduce;
            r16 = make24022(r12);
            r20 = Reflect.apply(r17, r8, [r16, r7]);
            r19 = H.globalValue("Math");
            r17 = r19.min;
            r16 = r18 + r13;
            r19 = Reflect.apply(r17, r19, [r7, r20, r16]);
            r1 = r19 > r18;
            r16 = null;
            if (!r1) { block = 357; continue; }
            r17 = {start: null, end: null};
            r17.start = r18;
            r17.end = r19;
            r16 = r17;
          case 357:
            r11 = r16;
            block = 417; continue;
          case 362:
            r16 = r15.end;
            r1 = r16 >= r7;
            r11 = null;
            if (r1) { block = 417; continue; }
            r17 = H.globalValue("Math");
            r16 = r17.max;
            r15 = r15.end;
            r15 = Reflect.apply(r16, r17, [r18, r15]);
            r12[0] = r15;
            r1 = r15 < r7;
            r14 = r15;
            r11 = null;
            if (r1) { block = 270; continue; }
          case 417:
            r5 = r11;
            if (!(r5 === r0)) { block = 223; continue; }
          case 427:
            return r4;
        }
      }
    }, env);
  }

  // F24018
  function make24018(env) {
    return H.capture(function fn24018(arg1, arg2) {
      const get_start = arg1.start;
      const get_start2 = arg2.start;
      return get_start - get_start2;
    }, env);
  }

  // F24019
  function make24019(env) {
    return H.capture(function fn24019(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_end = arg2.end;
      const get_start = arg2.start;
      const value = get_end - get_start;
      const value2 = Reflect.apply(get_max, global_Math, [0, value]);
      return arg1 + value2;
    }, env);
  }

  // F24020
  function make24020(env) {
    return H.capture(function fn24020(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.start;
      r4 = r2[0];
      r0 = r5 <= r4;
      if (r0) {
        r3 = r3.end;
        r2 = r2[1];
        r0 = r3 >= r2;
      }
      return r0;
    }, env);
  }

  // F24021
  function make24021(env) {
    return H.capture(function fn24021(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.start;
      r3 = env;
      r3 = r3[0];
      r0 = r4 <= r3;
      if (r0) {
        r2 = r2.end;
        r0 = r2 > r3;
      }
      return r0;
    }, env);
  }

  // F24022
  function make24022(env) {
    return H.capture(function fn24022(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r1 = arg2;
      r4 = r1.start;
      r0 = env;
      r2 = r0[0];
      r0 = r3;
      if (!(!(r4 > r2))) {
        r2 = r1.start;
        r0 = r3;
        if (!(!(r2 < r0))) {
          r0 = r1.start;
        }
      }
      return r0;
    }, env);
  }

  return make1842(void 0);
};

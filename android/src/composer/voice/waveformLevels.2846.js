// Metro 2846 · waveformLevels
module.exports = function(H) {
  // F2847
  function make2847(env) {
    return H.capture(function module2846(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.waveformLevels = make18508(scope);
      const get_012 = 0.012;
      scope[0] = get_012;
      return void 0;
    }, env);
  }

  // F18508 · waveformLevels
  function make18508(env) {
    return H.capture(function waveformLevels(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arguments[1];
            r9 = void 0;
            if (!(r13 === r9)) { block = 12; continue; }
            r13 = 28;
          case 12:
            r12 = arg1;
            r16 = globalThis;
            r17 = H.globalValue("Array");
            r15 = r17.from;
            r14 = {length: null};
            r18 = H.globalValue("Math");
            r11 = r18.max;
            r7 = 0;
            r11 = Reflect.apply(r11, r18, [r7, r13]);
            r14.length = r11;
            r11 = make29325(r9);
            r11 = Reflect.apply(r15, r17, [r14, r11]);
            r15 = r13;
            if (!r12) { block = 506; continue; }
            r13 = r12.byteLength;
            r5 = 4;
            if (r13 < r5) { block = 506; continue; }
            if (r15 <= r7) { block = 506; continue; }
            r14 = H.globalValue("Math");
            r13 = r14.floor;
            r17 = r12.byteLength;
            r2 = 2;
            r5 = r17 / r2;
            r14 = Reflect.apply(r13, r14, [r5]);
            if (r14 < r15) { block = 504; continue; }
            r18 = H.globalValue("DataView");
            r28 = r12.buffer;
            r27 = r12.byteOffset;
            r26 = r14 * r2;
            r13 = void 0;
            r29 = r13;
            r12 = Reflect.construct(r18, [r28, r27, r26]);
            r13 = H.isObject(r12) ? r12 : r13;
            r10 = r7 < r14;
            r9 = true;
            r8 = 32768;
            r1 = 1;
            r3 = 0;
            r6 = 0;
            r5 = 0;
            if (!r10) { block = 236; continue; }
          case 197:
            r12 = r13.getInt16;
            r4 = r3 * r2;
            r12 = Reflect.apply(r12, r13, [r4, r9]);
            r4 = r12 / r8;
            r4 = r4 * r4;
            r6 = r6 + r4;
            r3 = r3 + r1;
            r5 = r6;
            if (r3 < r14) { block = 197; continue; }
          case 236:
            r17 = env;
            r18 = H.globalValue("Math");
            r12 = r18.sqrt;
            r5 = r5 / r14;
            r12 = Reflect.apply(r12, r18, [r5]);
            r10 = r17[0];
            if (r12 < r10) { block = 502; continue; }
            r12 = r14 / r15;
            r10 = r7 < r15;
            r6 = 0.6;
            r5 = 0;
            if (!r10) { block = 500; continue; }
          case 297:
            r18 = H.globalValue("Math");
            r17 = r18.floor;
            r3 = r5 * r12;
            r17 = Reflect.apply(r17, r18, [r3]);
            r21 = H.globalValue("Math");
            r20 = r21.max;
            r19 = r17 + r1;
            r22 = H.globalValue("Math");
            r18 = r22.floor;
            r3 = r5 + r1;
            r4 = r3 * r12;
            r18 = Reflect.apply(r18, r22, [r4]);
            r20 = Reflect.apply(r20, r21, [r19, r18]);
            r10 = r17 < r20;
            r4 = r5;
            r19 = 0;
            if (!r10) { block = 461; continue; }
            r10 = r17 < r14;
            r18 = r17;
            r17 = 0;
            r19 = 0;
            if (!r10) { block = 461; continue; }
          case 388:
            r23 = H.globalValue("Math");
            r22 = r23.max;
            r25 = H.globalValue("Math");
            r24 = r25.abs;
            r21 = r13.getInt16;
            r0 = r18 * r2;
            r21 = Reflect.apply(r21, r13, [r0, r9]);
            r21 = Reflect.apply(r24, r25, [r21]);
            r22 = Reflect.apply(r22, r23, [r17, r21]);
            r21 = r18 + r1;
            r19 = r22;
            if (!(r21 < r20)) { block = 461; continue; }
            r17 = r22;
            r19 = r17;
            r18 = r21;
            if (r18 < r14) { block = 388; continue; }
          case 461:
            r18 = H.globalValue("Math");
            r17 = r18.min;
            r0 = r19 / r8;
            r0 = r0 / r6;
            r17 = Reflect.apply(r17, r18, [r1, r0]);
            r11[r4] = r17;
            r5 = r3;
            if (r5 < r15) { block = 297; continue; }
          case 500:
            return r11;
          case 502:
            return r11;
          case 504:
            return r11;
          case 506:
            return r11;
        }
      }
    }, env);
  }

  // F29325
  function make29325(env) {
    return H.capture(function fn29325() {
      return 0;
    }, env);
  }

  return make2847(void 0);
};

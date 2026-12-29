// Metro 2654 · downloadMeterLabel
module.exports = function(H) {
  // F2655
  function make2655(env) {
    return H.capture(function module2654(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.downloadMeterLabel = make17814(void 0);
      exports.percentLabelOf = make17812(void 0);
      exports.percentOf = make17810(void 0);
      exports.progressWidthOf = make17811(void 0);
      exports.receivedText = make17813(void 0);
      return void 0;
    }, env);
  }

  // F17810 · percentOf
  function make17810(env) {
    return H.capture(function percentOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r2 = r6.total;
      if (r2) {
        r2 = r6.total;
        r0 = 0;
        if (!(r2 <= r0)) {
          r2 = globalThis;
          r4 = H.globalValue("Math");
          r3 = r4.min;
          r5 = H.globalValue("Math");
          r2 = r5.floor;
          r7 = r6.loaded;
          r6 = r6.total;
          r6 = r7 / r6;
          r0 = 100;
          r1 = r6 * r0;
          r2 = Reflect.apply(r2, r5, [r1]);
          r2 = Reflect.apply(r3, r4, [r0, r2]);
          return r2;
        }
      }
      r0 = -1;
      return r0;
    }, env);
  }

  // F17811 · progressWidthOf
  function make17811(env) {
    return H.capture(function progressWidthOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arg1;
      r3 = r8.total;
      r0 = -1;
      r4 = r0;
      if (r3) {
        r3 = r8.total;
        r1 = 0;
        r2 = r3 <= r1;
        r4 = r0;
        if (!(r2)) {
          r3 = globalThis;
          r6 = H.globalValue("Math");
          r5 = r6.min;
          r7 = H.globalValue("Math");
          r3 = r7.floor;
          r9 = r8.loaded;
          r8 = r8.total;
          r8 = r9 / r8;
          r0 = 100;
          r1 = r8 * r0;
          r3 = Reflect.apply(r3, r7, [r1]);
          r4 = Reflect.apply(r5, r6, [r0, r3]);
        }
      }
      r0 = 0;
      r2 = r4 < r0;
      r3 = 30;
      if (!(r2)) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F17812 · percentLabelOf
  function make17812(env) {
    return H.capture(function percentLabelOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arg1;
      r3 = r8.total;
      r0 = -1;
      r6 = r0;
      if (r3) {
        r3 = r8.total;
        r1 = 0;
        r2 = r3 <= r1;
        r6 = r0;
        if (!(r2)) {
          r3 = globalThis;
          r5 = H.globalValue("Math");
          r4 = r5.min;
          r7 = H.globalValue("Math");
          r3 = r7.floor;
          r9 = r8.loaded;
          r8 = r8.total;
          r8 = r9 / r8;
          r0 = 100;
          r1 = r8 * r0;
          r3 = Reflect.apply(r3, r7, [r1]);
          r6 = Reflect.apply(r4, r5, [r0, r3]);
        }
      }
      r0 = 0;
      if (!(r6 < r0)) {
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = "%";
        r3 = "";
        r3 = Reflect.apply(r5, r3, [r6, r4]);
      } else {
        r5 = arg2;
        r4 = "chat.tail.downloading";
        r2 = void 0;
        r3 = Reflect.apply(r5, r2, [r4]);
      }
      return r3;
    }, env);
  }

  // F17813 · receivedText
  function make17813(env) {
    return H.capture(function receivedText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r8 = arg1;
      r0 = 1024;
      if (!(r8 < r0)) {
        r1 = 1048576;
        if (!(r8 < r1)) {
          r2 = r8 / r1;
          r3 = r2.toFixed;
          r1 = 1;
          r6 = Reflect.apply(r3, r2, [r1]);
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = " MB";
          r3 = "";
          r3 = Reflect.apply(r5, r3, [r6, r4]);
          return r3;
        }
        r3 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.round;
        r0 = r8 / r0;
        r6 = Reflect.apply(r4, r5, [r0]);
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = " KB";
        r3 = "";
        r3 = Reflect.apply(r5, r3, [r6, r4]);
        return r3;
      }
      r3 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r7 = H.globalValue("Math");
      r4 = r7.floor;
      r4 = Reflect.apply(r4, r7, [r8]);
      r0 = 0;
      r6 = Reflect.apply(r5, r6, [r0, r4]);
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = " B";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r6, r4]);
      return r3;
    }, env);
  }

  // F17814 · downloadMeterLabel
  function make17814(env) {
    return H.capture(function downloadMeterLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r6 = arg2;
            r7 = r5.waiting;
            if (r7) { block = 401; continue; }
            r7 = r5.total;
            r1 = -1;
            r9 = r1;
            if (!r7) { block = 109; continue; }
            r7 = r5.total;
            r0 = 0;
            r4 = r7 <= r0;
            r9 = r1;
            if (r4) { block = 109; continue; }
            r7 = globalThis;
            r10 = H.globalValue("Math");
            r8 = r10.min;
            r11 = H.globalValue("Math");
            r7 = r11.floor;
            r13 = r5.loaded;
            r12 = r5.total;
            r12 = r13 / r12;
            r1 = 100;
            r0 = r12 * r1;
            r7 = Reflect.apply(r7, r11, [r0]);
            r9 = Reflect.apply(r8, r10, [r1, r7]);
          case 109:
            r1 = 0;
            if (r9 >= r1) { block = 370; continue; }
            r7 = r5.loaded;
            if (r7 > r1) { block = 141; continue; }
            r7 = "chat.tail.downloading";
            r4 = void 0;
            r7 = Reflect.apply(r6, r4, [r7]);
            return r7;
          case 141:
            r7 = "chat.tail.downloading";
            r4 = void 0;
            r11 = Reflect.apply(r6, r4, [r7]);
            r14 = r5.loaded;
            r0 = 1024;
            if (r14 < r0) { block = 278; continue; }
            r2 = 1048576;
            if (r14 < r2) { block = 227; continue; }
            r3 = r14 / r2;
            r5 = r3.toFixed;
            r2 = 1;
            r10 = Reflect.apply(r5, r3, [r2]);
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = " MB";
            r5 = "";
            r10 = Reflect.apply(r8, r5, [r10, r7]);
            block = 340; continue;
          case 227:
            r5 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.round;
            r0 = r14 / r0;
            r12 = Reflect.apply(r7, r8, [r0]);
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = " KB";
            r5 = "";
            r10 = Reflect.apply(r8, r5, [r12, r7]);
            block = 340; continue;
          case 278:
            r5 = globalThis;
            r12 = H.globalValue("Math");
            r8 = r12.max;
            r13 = H.globalValue("Math");
            r7 = r13.floor;
            r7 = Reflect.apply(r7, r13, [r14]);
            r12 = Reflect.apply(r8, r12, [r1, r7]);
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = " B";
            r5 = "";
            r10 = Reflect.apply(r8, r5, [r12, r7]);
          case 340:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = " · ";
            r5 = "";
            r5 = Reflect.apply(r8, r5, [r11, r7, r10]);
            return r5;
          case 370:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = "%";
            r5 = "";
            r5 = Reflect.apply(r8, r5, [r9, r7]);
            return r5;
          case 401:
            r5 = "misc.files.waitingNetwork";
            r4 = void 0;
            r5 = Reflect.apply(r6, r4, [r5]);
            return r5;
        }
      }
    }, env);
  }

  return make2655(void 0);
};

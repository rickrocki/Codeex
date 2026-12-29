// Metro 1819 · createDeviceRowProjection
module.exports = function(H) {
  // F1820
  function make1820(env) {
    return H.capture(function module1819(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createDeviceRowProjection = make12665(env);
      exports.patchDeviceSnapshot = make12666(void 0);
      exports.reuseRows = make12664(void 0);
      return void 0;
    }, env);
  }

  // F12664 · reuseRows
  function make12664(env) {
    return H.capture(function reuseRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r1 = arg1;
      r3 = arg2;
      r2[0] = r3;
      r0 = r3;
      if (r1) {
        r5 = r1.length;
        r4 = r3.length;
        r0 = r3;
        if (!(!(r5 === r4))) {
          r4 = r1.every;
          r2 = make23859(r2);
          r2 = Reflect.apply(r4, r1, [r2]);
          r0 = r3;
          if (r2) {
            r0 = r1;
          }
        }
      }
      return r0;
    }, env);
  }

  // F12665 · createDeviceRowProjection
  function make12665(env) {
    return H.capture(function createDeviceRowProjection() {
      const scope = H.scope(env);
      return make23860(scope);
    }, env);
  }

  // F12666 · patchDeviceSnapshot
  function make12666(env) {
    return H.capture(function patchDeviceSnapshot(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = arg2;
      r4 = r1[r3];
      r0 = void 0;
      r2 = arg3;
      r4 = Reflect.apply(r2, r0, [r4]);
      r2 = r1[r3];
      if (!(r4 === r2)) {
        r2 = {};
        r7 = r2;
        r6 = r1;
        r5 = H.spread(r7, r6);
        if (!(r4 === r0)) {
          r2[r3] = r4;
        } else {
          r0 = delete r2[r3];
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F23859
  function make23859(env) {
    return H.capture(function fn23859(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F23860
  function make23860(env) {
    return H.capture(function fn23860(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = H.scope(env);
            r4 = arg1;
            r6 = arg2;
            r8 = arg3;
            r5[0] = r8;
            r7 = r3[0];
            if (!(r7 === r4)) { block = 45; continue; }
            r2 = r3[1];
            if (!(r2 === r6)) { block = 45; continue; }
            r2 = r3[2];
            if (r2) { block = 263; continue; }
          case 45:
            r9 = r3[2];
            if (!r9) { block = 99; continue; }
            if (!r7) { block = 99; continue; }
            r9 = r3[1];
            if (!(r9 === r6)) { block = 99; continue; }
            r9 = r7.length;
            r7 = r4.length;
            if (!(r9 === r7)) { block = 99; continue; }
            r9 = r4.every;
            r7 = make32406(r3);
            r7 = Reflect.apply(r9, r4, [r7]);
            if (r7) { block = 253; continue; }
          case 99:
            r7 = r3[2];
            r1 = void 0;
            r0 = r7 !== r1;
            if (!r0) { block = 120; continue; }
            r7 = r3[0];
            r0 = r7 !== r1;
          case 120:
            if (!r0) { block = 131; continue; }
            r7 = r3[1];
            r0 = r7 === r6;
          case 131:
            if (!r0) { block = 152; continue; }
            r7 = r3[0];
            r9 = r7.length;
            r7 = r4.length;
            r0 = r9 === r7;
          case 152:
            r7 = r4.map;
            if (r0) { block = 167; continue; }
            r9 = Reflect.apply(r7, r4, [r8]);
            block = 177; continue;
          case 167:
            r5 = make32407(r5);
            r9 = Reflect.apply(r7, r4, [r5]);
          case 177:
            r7 = r3[2];
            r8 = H.scope(null);
            r8[0] = r9;
            r5 = r9;
            if (!r7) { block = 239; continue; }
            r11 = r7.length;
            r10 = r9.length;
            r5 = r9;
            if (!(r11 === r10)) { block = 239; continue; }
            r10 = r7.every;
            r8 = make23859(r8);
            r8 = Reflect.apply(r10, r7, [r8]);
            r5 = r9;
            if (!r8) { block = 239; continue; }
            r5 = r7;
          case 239:
            r3[0] = r4;
            r3[1] = r6;
            r3[2] = r5;
            return r5;
          case 253:
            r3[0] = r4;
            r3 = r3[2];
            return r3;
          case 263:
            return r2;
        }
      }
    }, env);
  }

  // F32406
  function make32406(env) {
    return H.capture(function fn32406(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return value2 === arg1;
    }, env);
  }

  // F32407
  function make32407(env) {
    return H.capture(function fn32407(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r3 = arg2;
      r2 = env.p;
      r1 = r2[0];
      r1 = r1[r3];
      if (!(r1 === r4)) {
        r1 = env;
        r1 = r1[0];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r4]);
      } else {
        r2 = r2[2];
        r1 = r2[r3];
      }
      return r1;
    }, env);
  }

  return make1820(void 0);
};

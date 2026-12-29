// Metro 2351 · rowHeightOf
module.exports = function(H) {
  // F2352
  function make2352(env) {
    return H.capture(function module2351(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.rowHeightOf = make16360(scope);
      exports.rowIndexAt = make16364(void 0);
      exports.rowOffsets = make16362(void 0);
      exports.rowsTotalHeight = make16363(void 0);
      exports.withRowHeight = make16361(void 0);
      const value2 = {group: 34, session: 32, digest: 38, device: 44, overflow: 28};
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F16360 · rowHeightOf
  function make16360(env) {
    return H.capture(function rowHeightOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r1 = arg2;
            r1 = r1[r3];
            if (!(typeof r1 === "number")) { block = 45; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Number");
            r2 = r4.isFinite;
            r2 = Reflect.apply(r2, r4, [r1]);
            if (!r2) { block = 45; continue; }
            r0 = 0;
            if (r1 > r0) { block = 56; continue; }
          case 45:
            r2 = env;
            r2 = r2[0];
            r1 = r2[r3];
          case 56:
            return r1;
        }
      }
    }, env);
  }

  // F16361 · withRowHeight
  function make16361(env) {
    return H.capture(function withRowHeight(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r8 = arg3;
            r4 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r8]);
            if (!r5) { block = 128; continue; }
            r0 = 0;
            if (r8 <= r0) { block = 128; continue; }
            r5 = arg2;
            r7 = H.globalValue("Math");
            r6 = r7.round;
            r0 = 100;
            r1 = r8 * r0;
            r6 = Reflect.apply(r6, r7, [r1]);
            r0 = r6 / r0;
            r7 = r3[r5];
            r2 = void 0;
            if (r7 === r2) { block = 107; continue; }
            r6 = H.globalValue("Math");
            r4 = r6.abs;
            r1 = r7 - r0;
            r4 = Reflect.apply(r4, r6, [r1]);
            r1 = 0.5;
            if (r4 < r1) { block = 126; continue; }
          case 107:
            r4 = {};
            r10 = r4;
            r9 = r3;
            r6 = H.spread(r10, r9);
            H.own(r4, r5, r0, true);
            return r4;
          case 126:
            return r3;
          case 128:
            return r3;
        }
      }
    }, env);
  }

  // F16362 · rowOffsets
  function make16362(env) {
    return H.capture(function rowOffsets(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = arg2;
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r11 = r9.length;
            r6 = void 0;
            r12 = r6;
            r5 = Reflect.construct(r7, [r11]);
            r5 = H.isObject(r5) ? r5 : r6;
            r6 = r9.length;
            r2 = 0;
            r4 = r2 < r6;
            r3 = void 0;
            r1 = 1;
            r0 = 0;
            r7 = 0;
            if (!r4) { block = 87; continue; }
          case 57:
            r5[r0] = r7;
            r6 = r9[r0];
            r6 = Reflect.apply(r8, r3, [r6]);
            r7 = r7 + r6;
            r0 = r0 + r1;
            r6 = r9.length;
            if (r0 < r6) { block = 57; continue; }
          case 87:
            return r5;
        }
      }
    }, env);
  }

  // F16363 · rowsTotalHeight
  function make16363(env) {
    return H.capture(function rowsTotalHeight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = arg2;
            r5 = r9.length;
            r2 = 0;
            r4 = r2 < r5;
            r3 = void 0;
            r1 = 1;
            r0 = 0;
            r7 = 0;
            r5 = 0;
            if (!r4) { block = 60; continue; }
          case 31:
            r6 = r9[r0];
            r6 = Reflect.apply(r8, r3, [r6]);
            r7 = r7 + r6;
            r0 = r0 + r1;
            r6 = r9.length;
            r5 = r7;
            if (r0 < r6) { block = 31; continue; }
          case 60:
            return r5;
        }
      }
    }, env);
  }

  // F16364 · rowIndexAt
  function make16364(env) {
    return H.capture(function rowIndexAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r6 = r10.length;
            r4 = 0;
            if (r6 === r4) { block = 115; continue; }
            r9 = arg2;
            if (r9 > r4) { block = 23; continue; }
            return r4;
          case 23:
            r6 = r10.length;
            r2 = 1;
            r1 = r6 - r2;
            r8 = globalThis;
            r3 = 2;
            r7 = 0;
            r6 = 0;
            if (!(r6 < r1)) { block = 113; continue; }
          case 48:
            r12 = H.globalValue("Math");
            r11 = r12.floor;
            r13 = r7 + r1;
            r13 = r13 + r2;
            r0 = r13 / r3;
            r13 = Reflect.apply(r11, r12, [r0]);
            r14 = r10[r13];
            r0 = r1;
            r12 = r7;
            r11 = r13;
            if (r14 <= r9) { block = 100; continue; }
            r0 = r13 - r2;
            r11 = r12;
          case 100:
            r1 = r0;
            r7 = r11;
            r6 = r7;
            if (r6 < r1) { block = 48; continue; }
          case 113:
            return r6;
          case 115:
            return r4;
        }
      }
    }, env);
  }

  return make2352(void 0);
};

// Metro 1130 · compareVersions
module.exports = function(H) {
  // F1131
  function make1131(env) {
    return H.capture(function module1130(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_compareVersions = make8369(void 0);
      scope[0] = fn_compareVersions;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.compareVersions = fn_compareVersions;
      exports.isNewer = make8371(scope);
      exports.parseBuildNumber = make8370(void 0);
      exports.parseVersion = make8368(void 0);
      return void 0;
    }, env);
  }

  // F8368 · parseVersion
  function make8368(env) {
    return H.capture(function parseVersion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = new RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-rc\\.([0-9]+))?$", "");
      r4 = r5.exec;
      r6 = globalThis;
      r7 = H.globalValue("String");
      r1 = void 0;
      r3 = arg1;
      r7 = Reflect.apply(r7, r1, [r3]);
      r3 = r7.trim;
      r3 = Reflect.apply(r3, r7, []);
      r5 = Reflect.apply(r4, r5, [r3]);
      if (!(r5)) {
        r2 = null;
        return r2;
      }
      r3 = r5[4];
      if (!(r3)) {
        r4 = [];
      } else {
        r7 = H.globalValue("Number");
        r3 = r5[4];
        r7 = Reflect.apply(r7, r1, [r3]);
        r3 = [];
        r3[0] = r7;
        r4 = r3;
      }
      r7 = H.globalValue("Number");
      r3 = r5[1];
      r7 = Reflect.apply(r7, r1, [r3]);
      r3 = [];
      r3[0] = r7;
      r8 = H.globalValue("Number");
      r7 = r5[2];
      r7 = Reflect.apply(r8, r1, [r7]);
      r3[1] = r7;
      r6 = H.globalValue("Number");
      r5 = r5[3];
      r5 = Reflect.apply(r6, r1, [r5]);
      r3[2] = r5;
      r9 = 3;
      r11 = r3;
      r10 = r4;
      r0 = H.append(r11, r10, r9);
      return r3;
    }, env);
  }

  // F8369 · compareVersions
  function make8369(env) {
    return H.capture(function compareVersions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = new RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-rc\\.([0-9]+))?$", "");
            r9 = r10.exec;
            r13 = globalThis;
            r11 = H.globalValue("String");
            r6 = void 0;
            r8 = arg1;
            r11 = Reflect.apply(r11, r6, [r8]);
            r8 = r11.trim;
            r8 = Reflect.apply(r8, r11, []);
            r12 = Reflect.apply(r9, r10, [r8]);
            r9 = null;
            if (!r12) { block = 172; continue; }
            r10 = r12[4];
            if (r10) { block = 69; continue; }
            r11 = [];
            block = 95; continue;
          case 69:
            r14 = H.globalValue("Number");
            r10 = r12[4];
            r14 = Reflect.apply(r14, r6, [r10]);
            r10 = [];
            r10[0] = r14;
            r11 = r10;
          case 95:
            r14 = H.globalValue("Number");
            r10 = r12[1];
            r14 = Reflect.apply(r14, r6, [r10]);
            r10 = [];
            r10[0] = r14;
            r15 = H.globalValue("Number");
            r14 = r12[2];
            r14 = Reflect.apply(r15, r6, [r14]);
            r10[1] = r14;
            r14 = H.globalValue("Number");
            r12 = r12[3];
            r12 = Reflect.apply(r14, r6, [r12]);
            r10[2] = r12;
            r17 = 3;
            r19 = r10;
            r18 = r11;
            r2 = H.append(r19, r18, r17);
            r9 = r10;
          case 172:
            r14 = arg2;
            r12 = new RegExp("^(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-rc\\.([0-9]+))?$", "");
            r11 = r12.exec;
            r10 = H.globalValue("String");
            r14 = Reflect.apply(r10, r6, [r14]);
            r10 = r14.trim;
            r10 = Reflect.apply(r10, r14, []);
            r12 = Reflect.apply(r11, r12, [r10]);
            r8 = null;
            if (!r12) { block = 340; continue; }
            r10 = r12[4];
            if (r10) { block = 237; continue; }
            r11 = [];
            block = 263; continue;
          case 237:
            r14 = H.globalValue("Number");
            r10 = r12[4];
            r14 = Reflect.apply(r14, r6, [r10]);
            r10 = [];
            r10[0] = r14;
            r11 = r10;
          case 263:
            r14 = H.globalValue("Number");
            r10 = r12[1];
            r14 = Reflect.apply(r14, r6, [r10]);
            r10 = [];
            r10[0] = r14;
            r15 = H.globalValue("Number");
            r14 = r12[2];
            r14 = Reflect.apply(r15, r6, [r14]);
            r10[1] = r14;
            r14 = H.globalValue("Number");
            r12 = r12[3];
            r12 = Reflect.apply(r14, r6, [r12]);
            r10[2] = r12;
            r17 = 3;
            r19 = r10;
            r18 = r11;
            r2 = H.append(r19, r18, r17);
            r8 = r10;
          case 340:
            if (!r9) { block = 356; continue; }
            r4 = 0;
            r3 = 1;
            r1 = 3;
            r0 = 0;
            if (r8) { block = 368; continue; }
          case 356:
            r2 = NaN;
            return r2;
          case 368:
            r11 = r9[r0];
            r10 = r8[r0];
            r2 = r0;
            if (!(r11 === r10)) { block = 617; continue; }
            r0 = r2 + r3;
            if (r0 < r1) { block = 368; continue; }
            r10 = r9.slice;
            r10 = Reflect.apply(r10, r9, [r1]);
            r11 = r8.slice;
            r11 = Reflect.apply(r11, r8, [r1]);
            r12 = r10.length;
            if (r12 === r4) { block = 578; continue; }
            r12 = r11.length;
            if (r12 === r4) { block = 578; continue; }
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r14 = r10.length;
            r12 = r11.length;
            r12 = Reflect.apply(r15, r16, [r14, r12]);
            r7 = r4 < r12;
            r0 = 0;
            if (!r7) { block = 540; continue; }
          case 474:
            r12 = r10[r0];
            r1 = r0;
            if (r12 === r6) { block = 570; continue; }
            r12 = r11[r1];
            if (r12 === r6) { block = 568; continue; }
            r14 = r10[r1];
            r12 = r11[r1];
            if (!(r14 === r12)) { block = 542; continue; }
            r0 = r1 + r3;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r14 = r10.length;
            r12 = r11.length;
            r12 = Reflect.apply(r15, r16, [r14, r12]);
            if (r0 < r12) { block = 474; continue; }
          case 540:
            return r4;
          case 542:
            r13 = r10[r1];
            r12 = r11[r1];
            r6 = r13 > r12;
            r1 = -1;
            if (!r6) { block = 566; continue; }
            r1 = r3;
          case 566:
            return r1;
          case 568:
            return r3;
          case 570:
            r1 = -1;
            return r1;
          case 578:
            r12 = r10.length;
            r11 = r11.length;
            r1 = 0;
            if (r12 === r11) { block = 615; continue; }
            r10 = r10.length;
            r0 = -1;
            if (!(r10 === r4)) { block = 612; continue; }
            r0 = r3;
          case 612:
            r1 = r0;
          case 615:
            return r1;
          case 617:
            r9 = r9[r2];
            r8 = r8[r2];
            r6 = r9 > r8;
            r2 = -1;
            if (!r6) { block = 641; continue; }
            r2 = r3;
          case 641:
            return r2;
        }
      }
    }, env);
  }

  // F8370 · parseBuildNumber
  function make8370(env) {
    return H.capture(function parseBuildNumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!(typeof r2 === "number")) { block = 39; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isSafeInteger;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (!r3) { block = 39; continue; }
            r0 = 0;
            if (r2 >= r0) { block = 95; continue; }
          case 39:
            if (!(typeof r2 === "string")) { block = 74; continue; }
            r4 = new RegExp("^(0|[1-9]\\d*)$", "");
            r3 = r4.test;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 78; continue; }
          case 74:
            r1 = null;
            return r1;
          case 78:
            r3 = globalThis;
            r3 = H.globalValue("Number");
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r2]);
            return r3;
          case 95:
            return r2;
        }
      }
    }, env);
  }

  // F8371 · isNewer
  function make8371(env) {
    return H.capture(function isNewer(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r6 = r4[0];
      r2 = void 0;
      r5 = arg2;
      r4 = arg1;
      r0 = Reflect.apply(r6, r2, [r4, r5]);
      r4 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isNaN;
      r4 = Reflect.apply(r4, r5, [r0]);
      r2 = false;
      if (!(r4)) {
        r1 = 0;
        r2 = r0 > r1;
      }
      return r2;
    }, env);
  }

  return make1131(void 0);
};

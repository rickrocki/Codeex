// Metro 2407 · useInstallReport
module.exports = function(H) {
  // F2408
  function make2408(env) {
    return H.capture(function module2407(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make16620(scope);
      scope[4] = make16621(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useInstallReport = make16619(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16619 · useInstallReport
  function make16619(env) {
    return H.capture(function useInstallReport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 1;
      r5 = Reflect.apply(r3, r1, [r0]);
      r4 = r5[0];
      r3 = globalThis;
      r7 = H.globalValue("Symbol");
      r6 = r7.for;
      r3 = "react.memo_cache_sentinel";
      r3 = Reflect.apply(r6, r7, [r3]);
      if (!(r4 === r3)) {
        r4 = r5[0];
      } else {
        r3 = [];
        r0 = 0;
        r5[r0] = r3;
        r4 = r3;
      }
      r3 = r2[2];
      r3 = r3.useEffect;
      r2 = r2[3];
      r2 = Reflect.apply(r3, r1, [r2, r4]);
      return r1;
    }, env);
  }

  // F16620 · _temp2
  function make16620(env) {
    return H.capture(function _temp2() {
      const scope = H.scope(env);
      scope[0] = false;
      scope[1] = null;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      scope[2] = value;
      scope[3] = make27186(scope);
      const global_setTimeout = H.globalValue("setTimeout");
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[4];
      const value5 = value2(value4);
      const get_INSTALL_REPORT_STARTUP_DELAY_MS = value5.INSTALL_REPORT_STARTUP_DELAY_MS;
      const value6 = make27187(scope);
      const value7 = global_setTimeout(value6, get_INSTALL_REPORT_STARTUP_DELAY_MS);
      scope[4] = value7;
      const value8 = value3[3];
      const value9 = value2(value8);
      const get_onStartupSettled = value9.onStartupSettled;
      const value10 = make27188(scope);
      const value11 = get_onStartupSettled(value10);
      scope[5] = value11;
      const value12 = value3[5];
      const value13 = value2(value12);
      const get_onAppResume = value13.onAppResume;
      const value14 = env[4];
      const value15 = get_onAppResume(value14);
      scope[6] = value15;
      return make27189(scope);
    }, env);
  }

  // F16621 · _temp
  function make16621(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_reportInstallIfDue = value4.reportInstallIfDue;
      get_reportInstallIfDue();
      return void 0;
    }, env);
  }

  // F27186 · report
  function make27186(env) {
    return H.capture(function report() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[0];
      r0 = void 0;
      if (!(r1)) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.reportInstallIfDue;
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F27187
  function make27187(env) {
    return H.capture(function fn27187() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r4 = r2[3];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.startupWindowClosed;
      r4 = Reflect.apply(r4, r0, []);
      if (!(r4)) {
        return r0;
      }
      r4 = env;
      r5 = r4[3];
      if (!(typeof r5 === "function")) {
        r6 = "Trying to call a non-function";
        r5 = H.invalid(r6);
      }
      r1 = r4[0];
      if (!(r1)) {
        r2 = r2[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.reportInstallIfDue;
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F27188
  function make27188(env) {
    return H.capture(function fn27188() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = env.p;
            r7 = r3[0];
            r5 = r3[1];
            r3 = r5[4];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r8 = r3.INSTALL_REPORT_STARTUP_DELAY_MS;
            r3 = globalThis;
            r9 = H.globalValue("Date");
            r6 = r9.now;
            r9 = Reflect.apply(r6, r9, []);
            r6 = r4[2];
            r6 = r9 - r6;
            r6 = r8 - r6;
            r0 = 0;
            if (r6 > r0) { block = 116; continue; }
            r8 = r4[3];
            if (typeof r8 === "function") { block = 88; continue; }
            r11 = "Trying to call a non-function";
            r8 = H.invalid(r11);
          case 88:
            r2 = r4[0];
            if (r2) { block = 136; continue; }
            r5 = r5[2];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.reportInstallIfDue;
            r5 = Reflect.apply(r5, r1, []);
            block = 136; continue;
          case 116:
            r5 = H.globalValue("setTimeout");
            r3 = r4[3];
            r3 = Reflect.apply(r5, r1, [r3, r6]);
            r4[1] = r3;
          case 136:
            return r1;
        }
      }
    }, env);
  }

  // F27189
  function make27189(env) {
    return H.capture(function fn27189() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r0 = true;
      r2[0] = r0;
      r3 = globalThis;
      r5 = H.globalValue("clearTimeout");
      r4 = r2[4];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r2[1];
      r1 = null;
      if (!(r4 === r1)) {
        r4 = H.globalValue("clearTimeout");
        r3 = r2[1];
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r3 = r2[5];
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[6];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  return make2408(void 0);
};

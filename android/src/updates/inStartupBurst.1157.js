// Metro 1157 · inStartupBurst
module.exports = function(H) {
  // F1158
  function make1158(env) {
    return H.capture(function module1157(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[6] = make8851(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.STARTUP_BURST_MS = void 0;
      exports.STARTUP_WINDOW_MS = void 0;
      exports.inStartupBurst = make8855(scope);
      exports.inStartupWindow = make8853(scope);
      exports.markStartupSettled = make8852(scope);
      exports.onStartupSettled = make8856(scope);
      exports.startupWindowClosed = make8854(scope);
      exports.whenStartupSettled = make8857(scope);
      exports.STARTUP_WINDOW_MS = 6000;
      scope[0] = 6000;
      exports.STARTUP_BURST_MS = 6000;
      scope[1] = 6000;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      scope[2] = value2;
      scope[3] = false;
      scope[4] = null;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[5] = value4;
      return void 0;
    }, env);
  }

  // F8851 · settle
  function make8851(env) {
    return H.capture(function settle() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r3 = void 0;
              r2 = r1[3];
              if (r2) { block = 126; continue; }
              r2 = true;
              r1[3] = r2;
              r4 = r1[4];
              r2 = null;
              if (r4 === r2) { block = 51; continue; }
              r4 = globalThis;
              r5 = H.globalValue("clearTimeout");
              r4 = r1[4];
              r4 = Reflect.apply(r5, r0, [r4]);
              r1[4] = r2;
            case 51:
              handler = -1;
              r2 = r1[5];
              r4 = [];
              r6 = 0;
              r8 = r4;
              r7 = r2;
              r1 = H.append(r8, r7, r6);
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              r1 = r4;
              r2 = H.begin(r1);
            case 87:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 124; continue; }
              handler = 117;
              r3 = r4;
              handler = 113;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 115; continue;
            case 113:
              handler = 117;
              r4 = caught;
            case 115:
              handler = 117;
              block = 87; continue;
            case 117:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 124:
              handler = -1;
              return r0;
            case 126:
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

  // F8852 · markStartupSettled
  function make8852(env) {
    return H.capture(function markStartupSettled() {
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  // F8853 · inStartupWindow
  function make8853(env) {
    return H.capture(function inStartupWindow() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r4 = Reflect.apply(r2, r3, []);
      }
      r3 = env;
      r1 = r3[3];
      r0 = !r1;
      if (!(r1)) {
        r2 = r3[2];
        r2 = r4 - r2;
        r1 = r3[0];
        r0 = r2 < r1;
      }
      return r0;
    }, env);
  }

  // F8854 · startupWindowClosed
  function make8854(env) {
    return H.capture(function startupWindowClosed() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r4 = Reflect.apply(r2, r3, []);
      }
      r3 = env;
      r0 = r3[3];
      if (!(r0)) {
        r2 = r3[2];
        r2 = r4 - r2;
        r1 = r3[0];
        r0 = r2 >= r1;
      }
      return r0;
    }, env);
  }

  // F8855 · inStartupBurst
  function make8855(env) {
    return H.capture(function inStartupBurst() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = globalThis;
        r2 = H.globalValue("Date");
        r1 = r2.now;
        r3 = Reflect.apply(r1, r2, []);
      }
      r2 = env;
      r1 = r2[2];
      r1 = r3 - r1;
      r0 = r2[1];
      r0 = r1 < r0;
      return r0;
    }, env);
  }

  // F8856 · onStartupSettled
  function make8856(env) {
    return H.capture(function onStartupSettled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = env;
      r5 = H.scope(env);
      r4 = arg1;
      r5[0] = r4;
      r11 = globalThis;
      r8 = H.globalValue("Date");
      r6 = r8.now;
      r8 = Reflect.apply(r6, r8, []);
      r2 = r7[3];
      if (!(r2)) {
        r6 = r7[2];
        r6 = r8 - r6;
        r3 = r7[0];
        r2 = r6 >= r3;
      }
      if (!(r2)) {
        r8 = r7[5];
        r6 = r8.add;
        r6 = Reflect.apply(r6, r8, [r4]);
        r6 = r7[4];
        r2 = null;
        if (!(!(r6 === r2))) {
          r9 = H.globalValue("setTimeout");
          r8 = r7[6];
          r10 = H.globalValue("Math");
          r6 = r10.max;
          r12 = r7[2];
          r2 = r7[0];
          r12 = r12 + r2;
          r13 = H.globalValue("Date");
          r11 = r13.now;
          r11 = Reflect.apply(r11, r13, []);
          r0 = r12 - r11;
          r1 = 0;
          r6 = Reflect.apply(r6, r10, [r1, r0]);
          r2 = void 0;
          r6 = Reflect.apply(r9, r2, [r8, r6]);
          r7[4] = r6;
        }
        r5 = make21618(r5);
        return r5;
      }
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, []);
      r4 = make21617(r2);
      return r4;
    }, env);
  }

  // F8857 · whenStartupSettled
  function make8857(env) {
    return H.capture(function whenStartupSettled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = globalThis;
      r5 = H.globalValue("Date");
      r4 = r5.now;
      r5 = Reflect.apply(r4, r5, []);
      r0 = r2[3];
      if (!(r0)) {
        r4 = r2[2];
        r4 = r5 - r4;
        r1 = r2[0];
        r0 = r4 >= r1;
      }
      r3 = H.globalValue("Promise");
      if (!(r0)) {
        r4 = void 0;
        r6 = make21619(r2);
        r7 = r4;
        r2 = Reflect.construct(r3, [r6]);
        r2 = H.isObject(r2) ? r2 : r4;
        return r2;
      }
      r2 = r3.resolve;
      r2 = Reflect.apply(r2, r3, []);
      return r2;
    }, env);
  }

  // F21617
  function make21617(env) {
    return H.capture(function fn21617() {
      return void 0;
    }, env);
  }

  // F21618
  function make21618(env) {
    return H.capture(function fn21618() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F21619
  function make21619(env) {
    return H.capture(function fn21619(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r10 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r5 = Reflect.apply(r4, r5, []);
            r2 = r6[3];
            if (r2) { block = 43; continue; }
            r4 = r6[2];
            r4 = r5 - r4;
            r3 = r6[0];
            r2 = r4 >= r3;
          case 43:
            r4 = arg1;
            if (r2) { block = 147; continue; }
            r7 = r6[5];
            r5 = r7.add;
            r5 = Reflect.apply(r5, r7, [r4]);
            r5 = r6[4];
            r2 = null;
            if (!(r5 === r2)) { block = 153; continue; }
            r8 = H.globalValue("setTimeout");
            r7 = r6[6];
            r9 = H.globalValue("Math");
            r5 = r9.max;
            r11 = r6[2];
            r2 = r6[0];
            r11 = r11 + r2;
            r12 = H.globalValue("Date");
            r10 = r12.now;
            r10 = Reflect.apply(r10, r12, []);
            r0 = r11 - r10;
            r1 = 0;
            r5 = Reflect.apply(r5, r9, [r1, r0]);
            r2 = void 0;
            r5 = Reflect.apply(r8, r2, [r7, r5]);
            r6[4] = r5;
            block = 153; continue;
          case 147:
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, []);
          case 153:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  return make1158(void 0);
};

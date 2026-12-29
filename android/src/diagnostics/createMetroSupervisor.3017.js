// Metro 3017 · createMetroSupervisor
module.exports = function(H) {
  // F3018
  function make3018(env) {
    return H.capture(function module3017(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.IDLE_RETRY_MS = void 0;
      exports.RECOVER_RETRY_MS = void 0;
      exports.RELOAD_LIMIT = void 0;
      exports.RELOAD_WINDOW_MS = void 0;
      exports.SUPERVISOR_HEARTBEAT = void 0;
      exports.SUPERVISOR_URL = void 0;
      exports.createMetroSupervisor = make19205(scope);
      exports.createReloadBudget = make19206(scope);
      exports.startDevMetroSupervisor = make19207(scope);
      exports.stopDevMetroSupervisor = make19208(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[3];
      metroRequire(value7);
      exports.SUPERVISOR_URL = "ws://localhost:8081/hot";
      exports.IDLE_RETRY_MS = 15000;
      scope[1] = 15000;
      exports.RECOVER_RETRY_MS = 3000;
      scope[2] = 3000;
      exports.RELOAD_WINDOW_MS = 600000;
      scope[3] = 600000;
      exports.RELOAD_LIMIT = 3;
      scope[4] = 3;
      exports.SUPERVISOR_HEARTBEAT = "{\"type\":\"heartbeat\"}";
      scope[5] = "{\"type\":\"heartbeat\"}";
      scope[6] = null;
      return void 0;
    }, env);
  }

  // F19205 · createMetroSupervisor
  function make19205(env) {
    return H.capture(function createMetroSupervisor(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r4 = r2.schedule;
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = void 0;
        r4 = make30357(r0);
      }
      r3[1] = r4;
      r5 = r2.cancel;
      if (!(!(r5 == r1))) {
        r0 = void 0;
        r5 = make30358(r0);
      }
      r4 = env;
      r3[2] = r5;
      r5 = r2.idleRetryMs;
      if (!(!(r5 == r1))) {
        r5 = r4[1];
      }
      r3[3] = r5;
      r2 = r2.recoverRetryMs;
      if (!(!(r2 == r1))) {
        r2 = r4[2];
      }
      r3[4] = r2;
      r2 = "idle";
      r3[5] = r2;
      r3[6] = r1;
      r3[7] = r1;
      r2 = make30359(r3);
      r3[8] = r2;
      r2 = make30360(r3);
      r3[9] = r2;
      r2 = make30361(r3);
      r3[10] = r2;
      r2 = make30362(r3);
      r3[11] = r2;
      r2 = make30363(r3);
      r3[12] = r2;
      r2 = {start: null, stop: null};
      r4 = make30364(r3);
      r2.start = r4;
      r3 = make30365(r3);
      r2.stop = r3;
      return r2;
    }, env);
  }

  // F19206 · createReloadBudget
  function make19206(env) {
    return H.capture(function createReloadBudget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r4 = arg1;
      r2[0] = r4;
      r5 = r4.now;
      r0 = null;
      if (!(!(r5 == r0))) {
        r1 = void 0;
        r5 = make30366(r1);
      }
      r3 = env;
      r2[1] = r5;
      r5 = r4.windowMs;
      if (!(!(r5 == r0))) {
        r5 = r3[3];
      }
      r2[2] = r5;
      r4 = r4.limit;
      if (!(!(r4 == r0))) {
        r4 = r3[4];
      }
      r2[3] = r4;
      r2 = H.scope(r2);
      r0 = void 0;
      r2[0] = r0;
      r3 = r3[0];
      r4 = r3.default;
      r3 = make35861(r2);
      r3 = Reflect.apply(r4, r0, [r3]);
      r2[0] = r3;
      r2 = make35860(r2);
      return r2;
    }, env);
  }

  // F19207 · startDevMetroSupervisor
  function make19207(env) {
    return H.capture(function startDevMetroSupervisor() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[6];
      r0 = void 0;
      if (!(r1)) {
        r2 = make30368(r0);
        return r2;
      }
      r2 = make30367(r0);
      return r2;
    }, env);
  }

  // F19208 · stopDevMetroSupervisor
  function make19208(env) {
    return H.capture(function stopDevMetroSupervisor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[6];
      if (!(r0)) {
        r1 = false;
        return r1;
      }
      r3 = r0.stop;
      r3 = Reflect.apply(r3, r0, []);
      r0 = null;
      r2[6] = r0;
      r0 = true;
      return r0;
    }, env);
  }

  // F30357
  function make30357(env) {
    return H.capture(function fn30357(arg1, arg2) {
      const global_setTimeout = H.globalValue("setTimeout");
      return global_setTimeout(arg1, arg2);
    }, env);
  }

  // F30358
  function make30358(env) {
    return H.capture(function fn30358(arg1) {
      const global_clearTimeout = H.globalValue("clearTimeout");
      return global_clearTimeout(arg1);
    }, env);
  }

  // F30359 · teardown
  function make30359(env) {
    return H.capture(function teardown() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r4 = r2[7];
              r0 = null;
              if (r4 === r0) { block = 28; continue; }
              r3 = r2[2];
              r1 = void 0;
              r1 = Reflect.apply(r3, r1, [r4]);
              r2[7] = r0;
            case 28:
              handler = -1;
              r1 = r2[6];
              r2[6] = r0;
              if (!r1) { block = 71; continue; }
              r1.onopen = r0;
              r1.onclose = r0;
              r1.onerror = r0;
              handler = 69;
              r0 = r1.close;
              r0 = Reflect.apply(r0, r1, []);
              block = 71; continue;
            case 69:
              handler = -1;
              r0 = caught;
            case 71:
              handler = -1;
              r0 = void 0;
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

  // F30360 · retryLater
  function make30360(env) {
    return H.capture(function retryLater(arg1) {
    }, env);
  }

  // F30361 · onDropped
  function make30361(env) {
    return H.capture(function onDropped(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[5];
      r1 = "done";
      if (!(r3 === r1)) {
        r1 = "stopped";
        if (!(r3 === r1)) {
          r1 = "idle";
          if (!(r3 === r1)) {
            r1 = "recovering";
            if (!(r3 === r1)) {
              r2[5] = r1;
              r1 = r2[9];
              r4 = r2[4];
              if (!(typeof r1 === "function")) {
                r6 = "Trying to call a non-function";
                r1 = H.invalid(r6);
              }
              r3 = r2[1];
              r0 = void 0;
              r1 = make35854(r2);
              r1 = Reflect.apply(r3, r0, [r1, r4]);
              r2[7] = r1;
              return r0;
            }
            r1 = r2[9];
            r4 = r2[4];
            if (!(typeof r1 === "function")) {
              r6 = "Trying to call a non-function";
              r1 = H.invalid(r6);
            }
            r3 = r2[1];
            r0 = void 0;
            r1 = make35854(r2);
            r1 = Reflect.apply(r3, r0, [r1, r4]);
            r2[7] = r1;
            return r0;
          }
          r1 = r2[9];
          r4 = r2[3];
          if (!(typeof r1 === "function")) {
            r6 = "Trying to call a non-function";
            r1 = H.invalid(r6);
          }
          r3 = r2[1];
          r0 = void 0;
          r1 = make35854(r2);
          r1 = Reflect.apply(r3, r0, [r1, r4]);
          r2[7] = r1;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30362 · onOpened
  function make30362(env) {
    return H.capture(function onOpened() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[5];
      r1 = "idle";
      if (!(r3 === r1)) {
        r1 = "recovering";
        if (!(!(r3 === r1))) {
          r1 = "done";
          r2[5] = r1;
          r1 = env.p;
          r1 = r1[0];
          r3 = r1.default;
          r0 = void 0;
          r1 = make35855(r2);
          r1 = Reflect.apply(r3, r0, [r1]);
          r1 = Reflect.apply(r1, r0, []);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r1 = "watching";
      r2[5] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30363 · dial
  function make30363(env) {
    return H.capture(function dial() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r3 = void 0;
              r4 = r1[5];
              r2 = "stopped";
              if (r4 === r2) { block = 171; continue; }
              r2 = "done";
              if (r4 === r2) { block = 171; continue; }
              r2 = r1[8];
              r2 = Reflect.apply(r2, r0, []);
              handler = 123;
              r2 = H.scope(env);
              r5 = r1[0];
              r4 = r5.open;
              r4 = Reflect.apply(r4, r5, []);
              r3 = r4;
              r2[0] = r4;
              handler = -1;
              r1[6] = r3;
              r4 = false;
              r2[1] = r4;
              r2[2] = r4;
              r4 = make35856(r2);
              r3.onopen = r4;
              r4 = make35857(r2);
              r2[3] = r4;
              r4 = make35858(r2);
              r3.onerror = r4;
              r2 = make35859(r2);
              r3.onclose = r2;
              return r0;
            case 123:
              handler = -1;
              r4 = caught;
              r2 = r1[10];
              r1 = globalThis;
              r3 = H.globalValue("String");
              r1 = null;
              r5 = r4 == r1;
              r1 = void 0;
              if (r5) { block = 153; continue; }
              r1 = r4.message;
            case 153:
              handler = -1;
              if (r1) { block = 159; continue; }
              r1 = r4;
            case 159:
              handler = -1;
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 171:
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

  // F30364 · start
  function make30364(env) {
    return H.capture(function start() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r4 = r2[5];
      r3 = "idle";
      if (!(!(r4 === r3))) {
        r2 = r2[12];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30365 · stop
  function make30365(env) {
    return H.capture(function stop() {
      env[5] = "stopped";
      const value = env[8];
      value();
      return void 0;
    }, env);
  }

  // F30366
  function make30366(env) {
    return H.capture(function fn30366() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      return Reflect.apply(get_now, global_Date, []);
    }, env);
  }

  // F30367
  function make30367(env) {
    return H.capture(function fn30367() {
      return void 0;
    }, env);
  }

  // F30368
  function make30368(env) {
    return H.capture(function fn30368() {
      return void 0;
    }, env);
  }

  // F35854
  function make35854(env) {
    return H.capture(function fn35854() {
      env[7] = null;
      const value = env[12];
      value();
      return void 0;
    }, env);
  }

  // F35855
  function make35855(env) {
    return H.capture(function fn35855() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38041(scope));
    }, env);
  }

  // F35856
  function make35856(env) {
    return H.capture(function fn35856() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = r2[2];
              if (r0) { block = 65; continue; }
              r0 = env.p;
              r1 = r0[6];
              r3 = r2[0];
              if (!(r1 === r3)) { block = 65; continue; }
              r1 = true;
              r2[1] = r1;
              handler = 51;
              r2 = r3.send;
              r1 = env.p.p;
              r1 = r1[5];
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 53; continue;
            case 51:
              handler = -1;
              r1 = caught;
            case 53:
              handler = -1;
              r1 = r0[11];
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 65:
              handler = -1;
              r0 = void 0;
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

  // F35857 · fail
  function make35857(env) {
    return H.capture(function fail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r0 = r3[2];
            if (r0) { block = 295; continue; }
            r2 = env.p;
            r4 = r2[6];
            r1 = r3[0];
            if (!(r4 === r1)) { block = 295; continue; }
            r0 = true;
            r3[2] = r0;
            r1 = r2[10];
            r0 = r3[1];
            if (!r0) { block = 80; continue; }
            r6 = arg1;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = "（连上过，随后断开）";
            r3 = "";
            r3 = Reflect.apply(r5, r3, [r6, r4]);
          case 80:
            if (typeof r1 === "function") { block = 98; continue; }
            r8 = "Trying to call a non-function";
            r1 = H.invalid(r8);
          case 98:
            r3 = r2[5];
            r1 = "done";
            if (r3 === r1) { block = 291; continue; }
            r1 = "stopped";
            if (r3 === r1) { block = 291; continue; }
            r1 = "idle";
            if (r3 === r1) { block = 244; continue; }
            r1 = "recovering";
            if (r3 === r1) { block = 195; continue; }
            r2[5] = r1;
            r1 = r2[9];
            r4 = r2[4];
            if (typeof r1 === "function") { block = 172; continue; }
            r8 = "Trying to call a non-function";
            r1 = H.invalid(r8);
          case 172:
            r3 = r2[1];
            r0 = void 0;
            r1 = make35854(r2);
            r1 = Reflect.apply(r3, r0, [r1, r4]);
            r2[7] = r1;
            block = 291; continue;
          case 195:
            r1 = r2[9];
            r4 = r2[4];
            if (typeof r1 === "function") { block = 221; continue; }
            r8 = "Trying to call a non-function";
            r1 = H.invalid(r8);
          case 221:
            r3 = r2[1];
            r0 = void 0;
            r1 = make35854(r2);
            r1 = Reflect.apply(r3, r0, [r1, r4]);
            r2[7] = r1;
            block = 291; continue;
          case 244:
            r1 = r2[9];
            r4 = r2[3];
            if (typeof r1 === "function") { block = 270; continue; }
            r8 = "Trying to call a non-function";
            r1 = H.invalid(r8);
          case 270:
            r3 = r2[1];
            r0 = void 0;
            r1 = make35854(r2);
            r1 = Reflect.apply(r3, r0, [r1, r4]);
            r2[7] = r1;
          case 291:
            r0 = void 0;
            return r0;
          case 295:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F35858
  function make35858(env) {
    return H.capture(function fn35858() {
      const value = env[3];
      value("连接出错");
      return void 0;
    }, env);
  }

  // F35859
  function make35859(env) {
    return H.capture(function fn35859() {
      const value = env[3];
      value("连接关闭");
      return void 0;
    }, env);
  }

  // F35860 · claim
  function make35860(env) {
    return H.capture(function claim() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F35861
  function make35861(env) {
    return H.capture(function fn35861() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38042(scope));
    }, env);
  }

  // F38041 · ?anon_0_
  function make38041(env) {
    return H.capture(function fn38041() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 354; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 317; continue; }
              handler = 306;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 186; continue; }
              r5 = 1;
              if (r3 === r5) { block = 177; continue; }
              if (r3 === r4) { block = 158; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r7 = r5[0];
              r5 = r1[1];
              r9 = r5[8];
              r8 = void 0;
              r8 = Reflect.apply(r9, r8, []);
              if (r7) { block = 118; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 118:
              handler = 306;
              r8 = r5[0];
              r7 = r8.reload;
              r5 = "开发版 Metro 通道断开后已恢复";
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 158:
              handler = 306;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 177:
              handler = 306;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 186:
              handler = 306;
              r5 = 1;
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 278; continue; }
              r8 = env.p;
              r1[1] = r8;
              r9 = H.scope(null);
              r1[0] = r9;
              r7 = void 0;
              r9[0] = r7;
              r9 = r8[0];
              r8 = r9.claimReload;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.catch;
              r7 = make38810(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 278:
              handler = 306;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 297:
              handler = 306;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 306:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 317:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 352; continue; }
              if (r3 === r4) { block = 340; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 340:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 352:
              handler = -1;
              throw r0;
            case 354:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38042 · ?anon_0_
  function make38042(env) {
    return H.capture(function fn38042() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 720; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = void 0;
              r9 = globalThis;
              r8 = 4;
              if (r14 === r7) { block = 686; continue; }
            case 58:
              handler = 638;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 499; continue; }
              if (r5 === r14) { block = 308; continue; }
              if (r4 === r14) { block = 160; continue; }
              if (r7 === r14) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 105; continue; }
              r1[3] = r13;
              block = 145; continue;
            case 105:
              handler = 638;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 128:
              handler = 638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 137:
              handler = 638;
              r6 = r1[2];
              r1[3] = r13;
            case 145:
              handler = 638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: true, done: true};
              return r14;
            case 160:
              handler = 638;
              if (r3 === r5) { block = 299; continue; }
              if (r3 === r4) { block = 276; continue; }
              r14 = r1[0];
              r14[2] = r0;
              r15 = r14[2];
              if (r15) { block = 192; continue; }
              r15 = [];
              block = 212; continue;
            case 192:
              handler = 638;
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r14 = r14[2];
              r15 = Reflect.apply(r16, r17, [r14]);
            case 212:
              handler = 638;
              r14 = r1[0];
              r14[3] = r15;
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              if (!r14) { block = 270; continue; }
              r15 = r1[0];
              r17 = r15[3];
              r16 = r17.filter;
              r14 = make38811(r10);
              r14 = Reflect.apply(r16, r17, [r14]);
              r15[1] = r14;
            case 270:
              handler = 638;
              r1[3] = r13;
              block = 328; continue;
            case 276:
              handler = 638;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 299:
              handler = 638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 308:
              handler = 638;
              r15 = r1[0];
              r6 = r1[2];
              r1[3] = r13;
              r14 = [];
              r15[1] = r14;
            case 328:
              handler = 638;
              r15 = r1[0];
              r14 = r1[1];
              r18 = r15[1];
              r17 = r18.filter;
              r16 = make38812(r15);
              r16 = Reflect.apply(r17, r18, [r16]);
              r15[4] = r16;
              r15 = r15[4];
              r15 = r15.length;
              r14 = r14.p;
              r14 = r14[3];
              if (r15 >= r14) { block = 480; continue; }
              r14 = r1[0];
              r16 = r14[4];
              r15 = r16.push;
              r14 = r14[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r14 = r1[0];
              r15 = r1[1];
              r1[3] = r4;
              r15 = r15.p;
              r16 = r15[0];
              r15 = r16.write;
              r18 = H.globalValue("JSON");
              r17 = r18.stringify;
              r14 = r14[4];
              r14 = Reflect.apply(r17, r18, [r14]);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 480:
              handler = 638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 499:
              handler = 638;
              if (r3 === r5) { block = 629; continue; }
              if (r3 === r4) { block = 610; continue; }
              r1[1] = r12;
              r15 = H.scope(r11);
              r1[0] = r15;
              r15[0] = r10;
              r15[1] = r10;
              r15[2] = r10;
              r15[3] = r10;
              r15[4] = r10;
              r14 = r11[1];
              r14 = Reflect.apply(r14, r10, []);
              r15[0] = r14;
              r14 = [];
              r15[1] = r14;
              r1[3] = r5;
              r15 = r11[0];
              r14 = r15.read;
              r15 = Reflect.apply(r14, r15, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 610:
              handler = 638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 629:
              handler = 638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 638:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 677; continue; }
              if (r5 === r14) { block = 668; continue; }
              r1[4] = r7;
              block = 58; continue;
            case 668:
              handler = -1;
              r1[4] = r5;
              block = 58; continue;
            case 677:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 686:
              handler = -1;
              if (r3 === r5) { block = 718; continue; }
              if (r3 === r4) { block = 706; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 706:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 718:
              handler = -1;
              throw r0;
            case 720:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38810
  function make38810(env) {
    return H.capture(function fn38810() {
      return false;
    }, env);
  }

  // F38811
  function make38811(env) {
    return H.capture(function fn38811(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "number";
      if (!(!(typeof r3 === "number"))) {
        r1 = globalThis;
        r2 = H.globalValue("Number");
        r1 = r2.isFinite;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F38812
  function make38812(env) {
    return H.capture(function fn38812(arg1) {
      const value = env[0];
      const value2 = value - arg1;
      const get_p = env.p;
      const value3 = get_p[2];
      return value2 < value3;
    }, env);
  }

  return make3018(void 0);
};

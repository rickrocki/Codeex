// Metro 604 · errorGuard
module.exports = function(H) {
  // F605
  function make605(env) {
    return H.capture(function module604(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_reportError = make5814(scope);
      scope[4] = fn_reportError;
      scope[5] = make5815(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearError = make5813(scope);
      exports.getLatestError = make5812(scope);
      exports.installErrorGuard = make5817(scope);
      exports.reportError = fn_reportError;
      exports.subscribeErrors = make5816(scope);
      scope[2] = null;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[3] = value3;
      scope[6] = false;
      return void 0;
    }, env);
  }

  // F5812 · getLatestError
  function make5812(env) {
    return H.capture(function getLatestError() {
      return env[2];
    }, env);
  }

  // F5813 · clearError
  function make5813(env) {
    return H.capture(function clearError() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r4 = void 0;
              r2 = null;
              r1[2] = r2;
              r1 = r1[3];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = globalThis;
            case 25:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 92; continue; }
              handler = 85;
              r4 = r5;
              handler = 81;
              r6 = r4;
              r5 = {at: null, message: ""};
              r8 = H.globalValue("Date");
              r7 = r8.now;
              r7 = Reflect.apply(r7, r8, []);
              r5.at = r7;
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 83; continue;
            case 81:
              handler = 85;
              r5 = caught;
            case 83:
              handler = 85;
              block = 25; continue;
            case 85:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 92:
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

  // F5814 · reportError
  function make5814(env) {
    return H.capture(function reportError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arguments[1];
              r0 = void 0;
              if (!(r5 === r0)) { block = 11; continue; }
              r5 = false;
            case 11:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r4 = void 0;
              r2 = r1[5];
              r3 = Reflect.apply(r2, r0, [r3, r5]);
              r2 = r3.message;
              if (r2) { block = 39; continue; }
              return r0;
            case 39:
              handler = -1;
              r1[2] = r3;
              r6 = r1[0];
              r2 = r1[1];
              r2 = r2[0];
              r2 = Reflect.apply(r6, r0, [r2]);
              r2 = r2.noteDiagnosticError;
              r2 = Reflect.apply(r2, r0, [r3, r5]);
              r5 = r1[3];
              r1 = r5;
              r2 = H.begin(r1);
            case 82:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 120; continue; }
              handler = 113;
              r4 = r5;
              handler = 109;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, [r3]);
              block = 111; continue;
            case 109:
              handler = 113;
              r5 = caught;
            case 111:
              handler = 113;
              block = 82; continue;
            case 113:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 120:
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

  // F5815 · normalize
  function make5815(env) {
    return H.capture(function normalize(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r3 = globalThis;
      r1 = H.globalValue("Error");
      r0 = r5 instanceof r1;
      r4 = r5;
      if (!(r0)) {
        r6 = H.globalValue("Error");
        r1 = H.globalValue("String");
        r0 = void 0;
        r8 = Reflect.apply(r1, r0, [r5]);
        r2 = void 0;
        r9 = r2;
        r1 = Reflect.construct(r6, [r8]);
        r4 = H.isObject(r1) ? r1 : r2;
      }
      r1 = {at: null, message: null};
      r6 = H.globalValue("Date");
      r2 = r6.now;
      r2 = Reflect.apply(r2, r6, []);
      r1.at = r2;
      r2 = r4.message;
      if (!(r2)) {
        r3 = H.globalValue("String");
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r5]);
      }
      r1.message = r2;
      r2 = r4.stack;
      if (!(r2)) {
        r3 = {};
      } else {
        r2 = {stack: null};
        r4 = r4.stack;
        r2.stack = r4;
        r3 = r2;
      }
      r2 = arg2;
      r8 = r1;
      r7 = r3;
      r3 = H.spread(r8, r7);
      H.own(r1, "fatal", r2);
      return r1;
    }, env);
  }

  // F5816 · subscribeErrors
  function make5816(env) {
    return H.capture(function subscribeErrors(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make20258(scope);
    }, env);
  }

  // F5817 · installErrorGuard
  function make5817(env) {
    return H.capture(function installErrorGuard() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              if (r0) { block = 104; continue; }
              r0 = H.scope(env);
              r2 = true;
              r1[6] = r2;
              r2 = globalThis;
              r2 = H.globalValue("globalThis");
              r4 = r2.ErrorUtils;
              r0[0] = r4;
              r3 = [];
              r0[1] = r3;
              if (!r4) { block = 97; continue; }
              r2 = r4.setGlobalHandler;
              if (!(typeof r2 === "function")) { block = 97; continue; }
              handler = 95;
              r2 = r4.setGlobalHandler;
              r1 = make20260(r1);
              r1 = Reflect.apply(r2, r4, [r1]);
              r2 = r3.push;
              r1 = make20261(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              block = 97; continue;
            case 95:
              handler = -1;
              r1 = caught;
            case 97:
              handler = -1;
              r0 = make20262(r0);
              return r0;
            case 104:
              handler = -1;
              r0 = void 0;
              r0 = make20259(r0);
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

  // F20258
  function make20258(env) {
    return H.capture(function fn20258() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F20259
  function make20259(env) {
    return H.capture(function fn20259() {
      return void 0;
    }, env);
  }

  // F20260
  function make20260(env) {
    return H.capture(function fn20260(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[1];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r6 = r4.recordCrash;
            r4 = globalThis;
            r5 = H.globalValue("Error");
            r0 = r3 instanceof r5;
            if (r0) { block = 59; continue; }
            r5 = H.globalValue("String");
            r7 = Reflect.apply(r5, r1, [r3]);
            block = 81; continue;
          case 59:
            r5 = r3.message;
            if (r5) { block = 78; continue; }
            r8 = H.globalValue("String");
            r5 = Reflect.apply(r8, r1, [r3]);
          case 78:
            r7 = r5;
          case 81:
            r5 = {kind: "uncaught", message: null};
            r5.message = r7;
            r4 = H.globalValue("Error");
            r0 = r3 instanceof r4;
            if (!r0) { block = 122; continue; }
            r4 = r3.stack;
            if (typeof r4 === "string") { block = 126; continue; }
          case 122:
            r7 = {};
            block = 145; continue;
          case 126:
            r4 = {stack: null};
            r8 = r3.stack;
            r4.stack = r8;
            r7 = r4;
          case 145:
            r4 = arg2;
            r10 = r5;
            r9 = r7;
            r7 = H.spread(r10, r9);
            r5 = Reflect.apply(r6, r1, [r5]);
            r2 = r2[4];
            r0 = true;
            r0 = r4 === r0;
            r0 = Reflect.apply(r2, r1, [r3, r0]);
            return r1;
        }
      }
    }, env);
  }

  // F20261
  function make20261(env) {
    return H.capture(function fn20261() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 27;
              r0 = env;
              r2 = r0[0];
              r1 = r2.setGlobalHandler;
              r0 = void 0;
              r0 = make30803(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              block = 29; continue;
            case 27:
              handler = -1;
              r0 = caught;
            case 29:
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

  // F20262
  function make20262(env) {
    return H.capture(function fn20262() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = false;
              r0 = env.p;
              r0[6] = r1;
              r0 = env;
              r0 = r0[1];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 24:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 51; continue; }
              handler = 44;
              r3 = Reflect.apply(r3, r0, []);
              block = 24; continue;
            case 44:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 51:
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

  // F30803
  function make30803(env) {
    return H.capture(function fn30803(arg1) {
      throw arg1;
    }, env);
  }

  return make605(void 0);
};

// Metro 2296 · useDevToolsData
module.exports = function(H) {
  // F2297
  function make2297(env) {
    return H.capture(function module2296(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make16127(scope);
      scope[12] = make16128(scope);
      scope[13] = make16129(scope);
      scope[14] = make16130(scope);
      const fn_subscribeDevToolsData = make16131(scope);
      scope[15] = fn_subscribeDevToolsData;
      const fn_getDevToolsData = make16132(scope);
      scope[16] = fn_getDevToolsData;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearDevToolsData = make16134(scope);
      exports.getDevToolsData = fn_getDevToolsData;
      exports.resetDevToolsData = make16135(scope);
      exports.subscribeDevToolsData = fn_subscribeDevToolsData;
      exports.useDevToolsData = make16133(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 500;
      scope[4] = 200;
      const value3 = {logs: null, network: null, errors: null, storage: null, evaluation: null, element: null, elementAt: 0, env: null, cache: null, pageReady: false, docAt: 0};
      const value4 = [];
      value3.logs = value4;
      const value5 = [];
      value3.network = value5;
      const value6 = [];
      value3.errors = value6;
      scope[5] = value3;
      scope[6] = value3;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[7] = value8;
      const global_Set2 = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[8] = value10;
      const global_Set3 = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set3, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[9] = value12;
      const global_Set4 = H.globalValue("Set");
      const value13 = Reflect.construct(global_Set4, []);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[10] = value14;
      const value15 = dependencies[1];
      const imported2 = metroRequire(value15);
      const get_subscribeDevTools = imported2.subscribeDevTools;
      const value16 = make16136(scope);
      get_subscribeDevTools(value16);
      const value17 = dependencies[1];
      const imported3 = metroRequire(value17);
      const get_subscribeDevToolsTarget = imported3.subscribeDevToolsTarget;
      const value18 = make16137(scope);
      get_subscribeDevToolsTarget(value18);
      return void 0;
    }, env);
  }

  // F16127 · emit
  function make16127(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = env;
              r0 = r0[7];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 33:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 60; continue; }
              handler = 53;
              r3 = Reflect.apply(r3, r0, []);
              block = 33; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F16128 · recordLogs
  function make16128(env) {
    return H.capture(function recordLogs(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r2 = arg1;
              r3 = arg2;
              r4 = void 0;
              r7 = void 0;
              r0 = arg3;
              if (r0) { block = 181; continue; }
              r1 = r2.logs;
              r0 = r1.slice;
              r1 = Reflect.apply(r0, r1, []);
              r0 = r3;
              r6 = H.begin(r0);
            case 43:
              handler = -1;
              r8 = r0;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r4) { block = 125; continue; }
              handler = 118;
              r7 = r8;
              r10 = r5[8];
              r9 = r10.has;
              r8 = r8.id;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 116; continue; }
              r11 = r5[8];
              r10 = r11.add;
              r9 = r7;
              r8 = r9.id;
              r8 = Reflect.apply(r10, r11, [r8]);
              r8 = r1.push;
              r8 = Reflect.apply(r8, r1, [r9]);
              block = 43; continue;
            case 116:
              handler = 118;
              block = 43; continue;
            case 118:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 125:
              handler = -1;
              r0 = r1.length;
              r6 = r5[3];
              if (!(r0 > r6)) { block = 161; continue; }
              r7 = r1.splice;
              r0 = r1.length;
              r6 = r0 - r6;
              r0 = 0;
              r0 = Reflect.apply(r7, r1, [r0, r6]);
            case 161:
              handler = -1;
              r0 = {};
              r13 = r0;
              r12 = r2;
              r6 = H.spread(r13, r12);
              H.own(r0, "logs", r1);
              return r0;
            case 181:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r14 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r5[8] = r0;
              r1 = r3.slice;
              r0 = -500;
              r1 = Reflect.apply(r1, r3, [r0]);
              r0 = r1;
              r3 = H.begin(r0);
            case 230:
              handler = -1;
              r6 = r0;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r4) { block = 272; continue; }
              handler = 265;
              r8 = r5[8];
              r7 = r8.add;
              r6 = r6.id;
              r6 = Reflect.apply(r7, r8, [r6]);
              block = 230; continue;
            case 265:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 272:
              handler = -1;
              r0 = {};
              r13 = r0;
              r12 = r2;
              r2 = H.spread(r13, r12);
              H.own(r0, "logs", r1);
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

  // F16129 · recordNetwork
  function make16129(env) {
    return H.capture(function recordNetwork(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r2 = arg1;
              r3 = arg2;
              r4 = void 0;
              r7 = void 0;
              r0 = arg3;
              if (r0) { block = 181; continue; }
              r1 = r2.network;
              r0 = r1.slice;
              r1 = Reflect.apply(r0, r1, []);
              r0 = r3;
              r6 = H.begin(r0);
            case 43:
              handler = -1;
              r8 = r0;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r4) { block = 125; continue; }
              handler = 118;
              r7 = r8;
              r10 = r5[9];
              r9 = r10.has;
              r8 = r8.id;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 116; continue; }
              r11 = r5[9];
              r10 = r11.add;
              r9 = r7;
              r8 = r9.id;
              r8 = Reflect.apply(r10, r11, [r8]);
              r8 = r1.push;
              r8 = Reflect.apply(r8, r1, [r9]);
              block = 43; continue;
            case 116:
              handler = 118;
              block = 43; continue;
            case 118:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 125:
              handler = -1;
              r0 = r1.length;
              r6 = r5[4];
              if (!(r0 > r6)) { block = 161; continue; }
              r7 = r1.splice;
              r0 = r1.length;
              r6 = r0 - r6;
              r0 = 0;
              r0 = Reflect.apply(r7, r1, [r0, r6]);
            case 161:
              handler = -1;
              r0 = {};
              r13 = r0;
              r12 = r2;
              r6 = H.spread(r13, r12);
              H.own(r0, "network", r1);
              return r0;
            case 181:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r14 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r5[9] = r0;
              r1 = r3.slice;
              r0 = -200;
              r1 = Reflect.apply(r1, r3, [r0]);
              r0 = r1;
              r3 = H.begin(r0);
            case 230:
              handler = -1;
              r6 = r0;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r4) { block = 272; continue; }
              handler = 265;
              r8 = r5[9];
              r7 = r8.add;
              r6 = r6.id;
              r6 = Reflect.apply(r7, r8, [r6]);
              block = 230; continue;
            case 265:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 272:
              handler = -1;
              r0 = {};
              r13 = r0;
              r12 = r2;
              r2 = H.spread(r13, r12);
              H.own(r0, "network", r1);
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

  // F16130 · recordErrors
  function make16130(env) {
    return H.capture(function recordErrors(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r2 = arg1;
              r3 = arg2;
              r4 = void 0;
              r7 = void 0;
              r0 = arg3;
              if (r0) { block = 181; continue; }
              r1 = r2.errors;
              r0 = r1.slice;
              r1 = Reflect.apply(r0, r1, []);
              r0 = r3;
              r6 = H.begin(r0);
            case 43:
              handler = -1;
              r8 = r0;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r4) { block = 125; continue; }
              handler = 118;
              r7 = r8;
              r10 = r5[10];
              r9 = r10.has;
              r8 = r8.id;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 116; continue; }
              r11 = r5[10];
              r10 = r11.add;
              r9 = r7;
              r8 = r9.id;
              r8 = Reflect.apply(r10, r11, [r8]);
              r8 = r1.push;
              r8 = Reflect.apply(r8, r1, [r9]);
              block = 43; continue;
            case 116:
              handler = 118;
              block = 43; continue;
            case 118:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 125:
              handler = -1;
              r0 = r1.length;
              r6 = r5[3];
              if (!(r0 > r6)) { block = 161; continue; }
              r7 = r1.splice;
              r0 = r1.length;
              r6 = r0 - r6;
              r0 = 0;
              r0 = Reflect.apply(r7, r1, [r0, r6]);
            case 161:
              handler = -1;
              r0 = {};
              r13 = r0;
              r12 = r2;
              r6 = H.spread(r13, r12);
              H.own(r0, "errors", r1);
              return r0;
            case 181:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r14 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r5[10] = r0;
              r1 = r3.slice;
              r0 = -500;
              r1 = Reflect.apply(r1, r3, [r0]);
              r0 = r1;
              r3 = H.begin(r0);
            case 230:
              handler = -1;
              r6 = r0;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r4) { block = 272; continue; }
              handler = 265;
              r8 = r5[10];
              r7 = r8.add;
              r6 = r6.id;
              r6 = Reflect.apply(r7, r8, [r6]);
              block = 230; continue;
            case 265:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 272:
              handler = -1;
              r0 = {};
              r13 = r0;
              r12 = r2;
              r2 = H.spread(r13, r12);
              H.own(r0, "errors", r1);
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

  // F16131 · subscribeDevToolsData
  function make16131(env) {
    return H.capture(function subscribeDevToolsData(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[7];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26596(scope);
    }, env);
  }

  // F16132 · getDevToolsData
  function make16132(env) {
    return H.capture(function getDevToolsData() {
      return env[6];
    }, env);
  }

  // F16133 · useDevToolsData
  function make16133(env) {
    return H.capture(function useDevToolsData() {
      const value = env[2];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[15];
      const value3 = env[16];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F16134 · clearDevToolsData
  function make16134(env) {
    return H.capture(function clearDevToolsData(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arg1;
      r3 = "logs";
      if (!(r4 === r3)) {
        r3 = "network";
        if (!(r4 === r3)) {
          r3 = {};
          r6 = r2[6];
          r7 = r3;
          r4 = H.spread(r7, r6);
          r0 = null;
          H.own(r3, "storage", r0);
          r2[6] = r3;
          r3 = r2[11];
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, []);
          return r0;
        }
        r3 = globalThis;
        r3 = H.globalValue("Set");
        r4 = void 0;
        r8 = r4;
        r3 = Reflect.construct(r3, []);
        r3 = H.isObject(r3) ? r3 : r4;
        r2[9] = r3;
        r3 = {};
        r6 = r2[6];
        r7 = r3;
        r4 = H.spread(r7, r6);
        r4 = [];
        H.own(r3, "network", r4);
        r2[6] = r3;
        r3 = r2[11];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, []);
        return r0;
      }
      r3 = globalThis;
      r4 = H.globalValue("Set");
      r5 = void 0;
      r8 = r5;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r5;
      r2[8] = r4;
      r3 = H.globalValue("Set");
      r4 = void 0;
      r8 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      r2[10] = r3;
      r3 = {};
      r6 = r2[6];
      r7 = r3;
      r4 = H.spread(r7, r6);
      r4 = [];
      H.own(r3, "logs", r4);
      r4 = [];
      H.own(r3, "errors", r4);
      r2[6] = r3;
      r2 = r2[11];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F16135 · resetDevToolsData
  function make16135(env) {
    return H.capture(function resetDevToolsData() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      const value2 = H.isObject(value) ? value : void 0;
      env[8] = value2;
      const global_Set2 = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set2, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      env[9] = value4;
      const global_Set3 = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set3, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      env[10] = value6;
      const value7 = env[5];
      env[6] = value7;
      const value8 = env[11];
      value8();
      return void 0;
    }, env);
  }

  // F16136
  function make16136(env) {
    return H.capture(function fn16136(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = null;
            if (r4 === r1) { block = 17; continue; }
            if (typeof r4 === "object") { block = 19; continue; }
          case 17:
            r4 = null;
          case 19:
            if (r4 === r1) { block = 1143; continue; }
            r3 = env;
            r6 = r3[0];
            r5 = r3[1];
            r5 = r5[1];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.getDevToolsSnapshot;
            r5 = Reflect.apply(r5, r2, []);
            r6 = r5.registered;
            if (r6) { block = 69; continue; }
            return r2;
          case 69:
            r6 = r4.tabId;
            if (r6 === r2) { block = 98; continue; }
            r6 = r4.tabId;
            r5 = r5.tabId;
            if (!(r6 === r5)) { block = 1141; continue; }
          case 98:
            r8 = r3[6];
            r9 = r4.payload;
            r5 = r4.event;
            r4 = r8;
            switch (r5) {
              case "doc": block = 1005; break;
              case "console": block = 941; break;
              case "error": block = 874; break;
              case "network": block = 807; break;
              case "dump": block = 627; break;
              case "storage": block = 584; break;
              case "eval": block = 541; break;
              case "element": block = 475; break;
              case "env": block = 432; break;
              case "cache": block = 389; break;
              case "cleared": block = 135; break;
              default: block = 1127;
            }
            continue;
          case 135:
            r10 = "";
            r6 = r10;
            if (r9 === r1) { block = 182; continue; }
            r6 = r10;
            if (!(typeof r9 === "object")) { block = 182; continue; }
            r5 = globalThis;
            r7 = H.globalValue("String");
            r5 = r9.target;
            if (!(r5 == r1)) { block = 177; continue; }
            r5 = r10;
          case 177:
            r6 = Reflect.apply(r7, r2, [r5]);
          case 182:
            r5 = "logs";
            if (r6 === r5) { block = 297; continue; }
            r5 = "network";
            if (r6 === r5) { block = 240; continue; }
            r5 = "site";
            r4 = r8;
            if (!(r6 === r5)) { block = 1127; continue; }
            r5 = {};
            r15 = r5;
            r14 = r8;
            r6 = H.spread(r15, r14);
            H.own(r5, "storage", r1);
            r4 = r5;
            block = 1127; continue;
          case 240:
            r5 = globalThis;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r16 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r3[9] = r5;
            r5 = {};
            r15 = r5;
            r14 = r8;
            r6 = H.spread(r15, r14);
            r6 = [];
            H.own(r5, "network", r6);
            r4 = r5;
            block = 1127; continue;
          case 297:
            r5 = globalThis;
            r6 = H.globalValue("Set");
            r7 = void 0;
            r16 = r7;
            r6 = Reflect.construct(r6, []);
            r6 = H.isObject(r6) ? r6 : r7;
            r3[8] = r6;
            r5 = H.globalValue("Set");
            r6 = void 0;
            r16 = r6;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r6;
            r3[10] = r5;
            r5 = {};
            r15 = r5;
            r14 = r8;
            r6 = H.spread(r15, r14);
            r6 = [];
            H.own(r5, "logs", r6);
            r6 = [];
            H.own(r5, "errors", r6);
            r4 = r5;
            block = 1127; continue;
          case 389:
            r5 = {};
            r15 = r5;
            r14 = r8;
            r6 = H.spread(r15, r14);
            r6 = r9;
            if (!(r9 == r1)) { block = 410; continue; }
            r6 = null;
          case 410:
            H.own(r5, "cache", r6);
            r0 = true;
            H.own(r5, "pageReady", r0);
            r4 = r5;
            block = 1127; continue;
          case 432:
            r5 = {};
            r15 = r5;
            r14 = r8;
            r6 = H.spread(r15, r14);
            r6 = r9;
            if (!(r9 == r1)) { block = 453; continue; }
            r6 = null;
          case 453:
            H.own(r5, "env", r6);
            r0 = true;
            H.own(r5, "pageReady", r0);
            r4 = r5;
            block = 1127; continue;
          case 475:
            r5 = {};
            r15 = r5;
            r14 = r8;
            r6 = H.spread(r15, r14);
            r6 = r9;
            if (!(r9 == r1)) { block = 496; continue; }
            r6 = null;
          case 496:
            H.own(r5, "element", r6);
            r6 = globalThis;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            H.own(r5, "elementAt", r6);
            r0 = true;
            H.own(r5, "pageReady", r0);
            r4 = r5;
            block = 1127; continue;
          case 541:
            r5 = {};
            r15 = r5;
            r14 = r8;
            r6 = H.spread(r15, r14);
            r6 = r9;
            if (!(r9 == r1)) { block = 562; continue; }
            r6 = null;
          case 562:
            H.own(r5, "evaluation", r6);
            r0 = true;
            H.own(r5, "pageReady", r0);
            r4 = r5;
            block = 1127; continue;
          case 584:
            r5 = {};
            r15 = r5;
            r14 = r8;
            r6 = H.spread(r15, r14);
            r6 = r9;
            if (!(r9 == r1)) { block = 605; continue; }
            r6 = null;
          case 605:
            H.own(r5, "storage", r6);
            r0 = true;
            H.own(r5, "pageReady", r0);
            r4 = r5;
            block = 1127; continue;
          case 627:
            r5 = r9;
            if (!(r5 == r1)) { block = 636; continue; }
            r5 = {};
          case 636:
            r7 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r6 = r5.logs;
            r6 = Reflect.apply(r10, r11, [r6]);
            if (r6) { block = 669; continue; }
            r6 = [];
            block = 675; continue;
          case 669:
            r6 = r5.logs;
          case 675:
            r12 = H.globalValue("Array");
            r11 = r12.isArray;
            r10 = r5.network;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 706; continue; }
            r10 = [];
            block = 712; continue;
          case 706:
            r10 = r5.network;
          case 712:
            r12 = H.globalValue("Array");
            r11 = r12.isArray;
            r7 = r5.errors;
            r7 = Reflect.apply(r11, r12, [r7]);
            if (r7) { block = 743; continue; }
            r7 = [];
            block = 749; continue;
          case 743:
            r7 = r5.errors;
          case 749:
            r5 = r3[12];
            r0 = true;
            r6 = Reflect.apply(r5, r2, [r8, r6, r0]);
            r5 = r3[13];
            r6 = Reflect.apply(r5, r2, [r6, r10, r0]);
            r5 = r3[14];
            r14 = Reflect.apply(r5, r2, [r6, r7, r0]);
            r5 = {};
            r15 = r5;
            r6 = H.spread(r15, r14);
            H.own(r5, "pageReady", r0);
            r4 = r5;
            block = 1127; continue;
          case 807:
            r4 = r8;
            if (r9 === r1) { block = 1127; continue; }
            r4 = r8;
            if (!(typeof r9 === "object")) { block = 1127; continue; }
            r5 = {};
            r7 = r3[13];
            r6 = [];
            r6[0] = r9;
            r0 = false;
            r14 = Reflect.apply(r7, r2, [r8, r6, r0]);
            r15 = r5;
            r6 = H.spread(r15, r14);
            r0 = true;
            H.own(r5, "pageReady", r0);
            r4 = r5;
            block = 1127; continue;
          case 874:
            r4 = r8;
            if (r9 === r1) { block = 1127; continue; }
            r4 = r8;
            if (!(typeof r9 === "object")) { block = 1127; continue; }
            r5 = {};
            r7 = r3[14];
            r6 = [];
            r6[0] = r9;
            r0 = false;
            r14 = Reflect.apply(r7, r2, [r8, r6, r0]);
            r15 = r5;
            r6 = H.spread(r15, r14);
            r0 = true;
            H.own(r5, "pageReady", r0);
            r4 = r5;
            block = 1127; continue;
          case 941:
            r4 = r8;
            if (r9 === r1) { block = 1127; continue; }
            r4 = r8;
            if (!(typeof r9 === "object")) { block = 1127; continue; }
            r5 = {};
            r7 = r3[12];
            r6 = [];
            r6[0] = r9;
            r1 = false;
            r14 = Reflect.apply(r7, r2, [r8, r6, r1]);
            r15 = r5;
            r6 = H.spread(r15, r14);
            r1 = true;
            H.own(r5, "pageReady", r1);
            r4 = r5;
            block = 1127; continue;
          case 1005:
            r6 = globalThis;
            r5 = H.globalValue("Set");
            r7 = void 0;
            r16 = r7;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r7;
            r3[8] = r5;
            r5 = H.globalValue("Set");
            r7 = void 0;
            r16 = r7;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r7;
            r3[9] = r5;
            r5 = H.globalValue("Set");
            r7 = void 0;
            r16 = r7;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r7;
            r3[10] = r5;
            r5 = {};
            r14 = r3[5];
            r15 = r5;
            r7 = H.spread(r15, r14);
            r1 = true;
            H.own(r5, "pageReady", r1);
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            H.own(r5, "docAt", r6);
            r4 = r5;
          case 1127:
            r3[6] = r4;
            r3 = r3[11];
            r1 = Reflect.apply(r3, r2, []);
            return r2;
          case 1141:
            return r2;
          case 1143:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F16137
  function make16137(env) {
    return H.capture(function fn16137() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      const value2 = H.isObject(value) ? value : void 0;
      env[8] = value2;
      const global_Set2 = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set2, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      env[9] = value4;
      const global_Set3 = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set3, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      env[10] = value6;
      const value7 = env[5];
      env[6] = value7;
      const value8 = env[11];
      value8();
      return void 0;
    }, env);
  }

  // F26596
  function make26596(env) {
    return H.capture(function fn26596() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2297(void 0);
};

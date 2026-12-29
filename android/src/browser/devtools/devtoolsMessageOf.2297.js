// Metro 2297 · devtoolsMessageOf
module.exports = function(H) {
  // F2298
  function make2298(env) {
    return H.capture(function module2297(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_devtoolsMessageOf = make16138(scope);
      scope[4] = fn_devtoolsMessageOf;
      scope[11] = make16139(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEVTOOLS_KIND = void 0;
      exports.devtoolsBootScript = make16148(scope);
      exports.devtoolsCancelPickScript = make16159(scope);
      exports.devtoolsClearCacheScript = make16155(scope);
      exports.devtoolsClearLogsScript = make16150(scope);
      exports.devtoolsClearNetworkScript = make16151(scope);
      exports.devtoolsClearSiteDataScript = make16154(scope);
      exports.devtoolsDumpScript = make16149(scope);
      exports.devtoolsEnvScript = make16157(scope);
      exports.devtoolsEvaluateScript = make16156(scope);
      exports.devtoolsMessageOf = fn_devtoolsMessageOf;
      exports.devtoolsPickScript = make16158(scope);
      exports.devtoolsRemoveStorageScript = make16153(scope);
      exports.devtoolsStorageScript = make16152(scope);
      exports.dispatchDevToolsMessage = make16146(scope);
      exports.getDevToolsSnapshot = make16145(scope);
      exports.registerDevToolsTarget = make16140(scope);
      exports.sendDevToolsCommand = make16142(scope);
      exports.setDevToolsPanelVisible = make16147(scope);
      exports.subscribeDevTools = make16143(scope);
      exports.subscribeDevToolsTarget = make16144(scope);
      exports.unregisterDevToolsTarget = make16141(scope);
      exports.DEVTOOLS_KIND = "dsh-devtools";
      scope[2] = "dsh-devtools";
      const value2 = ["doc", "console", "network", "error", "dump", "storage", "eval", "element", "env", "cache", "cleared"];
      scope[3] = value2;
      scope[5] = false;
      scope[6] = false;
      scope[7] = null;
      const value3 = {registered: false, tabId: null};
      scope[8] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[9] = value5;
      const global_Set2 = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set2, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[10] = value7;
      return void 0;
    }, env);
  }

  // F16138 · devtoolsMessageOf
  function make16138(env) {
    return H.capture(function devtoolsMessageOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r5 = void 0;
              r2 = void 0;
              if (!(typeof r3 === "string")) { block = 183; continue; }
              r1 = r3.length;
              r0 = 0;
              if (r1 === r0) { block = 183; continue; }
              handler = 177;
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r2 = Reflect.apply(r0, r1, [r3]);
              handler = -1;
              r1 = r2;
              r0 = null;
              if (r1 === r0) { block = 175; continue; }
              r1 = r2;
              if (!(typeof r1 === "object")) { block = 175; continue; }
              r1 = env;
              r3 = r2;
              r4 = r3.kind;
              r2 = r1[2];
              if (!(r4 === r2)) { block = 173; continue; }
              r4 = r3.event;
              if (!(typeof r4 === "string")) { block = 171; continue; }
              r6 = r1[3];
              r4 = r6.includes;
              r1 = r3.event;
              r1 = Reflect.apply(r4, r6, [r1]);
              if (!r1) { block = 171; continue; }
              r1 = {kind: null, event: null, payload: null};
              r1.kind = r2;
              r2 = r3.event;
              r1.event = r2;
              r4 = r3.payload;
              r2 = null;
              if (r4 === r5) { block = 165; continue; }
              r2 = r3.payload;
            case 165:
              handler = -1;
              r1.payload = r2;
              return r1;
            case 171:
              handler = -1;
              return r0;
            case 173:
              handler = -1;
              return r0;
            case 175:
              handler = -1;
              return r0;
            case 177:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 183:
              handler = -1;
              r0 = null;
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

  // F16139 · syncTarget
  function make16139(env) {
    return H.capture(function syncTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = {registered: null, tabId: null};
              r3 = r0[7];
              r2 = null;
              r4 = r3 !== r2;
              r1.registered = r4;
              if (r3 === r2) { block = 33; continue; }
              r2 = r3.tabId;
            case 33:
              handler = -1;
              r1.tabId = r2;
              r0[8] = r1;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = r0[10];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 71:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 98; continue; }
              handler = 91;
              r3 = Reflect.apply(r3, r0, []);
              block = 71; continue;
            case 91:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 98:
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

  // F16140 · registerDevToolsTarget
  function make16140(env) {
    return H.capture(function registerDevToolsTarget(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r3 = r2[7];
            r0 = null;
            if (r3 === r0) { block = 26; continue; }
            r3 = r3.tabId;
            if (r3 === r5) { block = 32; continue; }
          case 26:
            r0 = false;
            r2[6] = r0;
          case 32:
            r4 = arg2;
            r3 = {tabId: null, send: null};
            r3.tabId = r5;
            r3.send = r4;
            r2[7] = r3;
            r2 = r2[11];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, []);
            return r0;
        }
      }
    }, env);
  }

  // F16141 · unregisterDevToolsTarget
  function make16141(env) {
    return H.capture(function unregisterDevToolsTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[7];
      r0 = null;
      if (!(r3 === r0)) {
        r4 = arg1;
        r3 = r3.tabId;
        if (!(!(r3 === r4))) {
          r2[7] = r0;
          r2 = r2[11];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, []);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16142 · sendDevToolsCommand
  function make16142(env) {
    return H.capture(function sendDevToolsCommand(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[7];
              r1 = null;
              if (r2 === r1) { block = 41; continue; }
              handler = 35;
              r2 = arg1;
              r1 = r0[7];
              r0 = r1.send;
              r0 = Reflect.apply(r0, r1, [r2]);
              handler = -1;
              r0 = true;
              return r0;
            case 35:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 41:
              handler = -1;
              r0 = false;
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

  // F16143 · subscribeDevTools
  function make16143(env) {
    return H.capture(function subscribeDevTools(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[9];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26597(scope);
    }, env);
  }

  // F16144 · subscribeDevToolsTarget
  function make16144(env) {
    return H.capture(function subscribeDevToolsTarget(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[10];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26598(scope);
    }, env);
  }

  // F16145 · getDevToolsSnapshot
  function make16145(env) {
    return H.capture(function getDevToolsSnapshot() {
      return env[8];
    }, env);
  }

  // F16146 · dispatchDevToolsMessage
  function make16146(env) {
    return H.capture(function dispatchDevToolsMessage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[4];
              r3 = void 0;
              r1 = arg1;
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = null;
              if (r2 === r1) { block = 116; continue; }
              r4 = r2.event;
              r1 = "doc";
              if (!(r4 === r1)) { block = 43; continue; }
              r1 = false;
              r0[6] = r1;
            case 43:
              handler = -1;
              r1 = arg2;
              if (r1 === r3) { block = 56; continue; }
              r2.tabId = r1;
            case 56:
              handler = -1;
              r1 = globalThis;
              r4 = H.globalValue("Array");
              r1 = r4.from;
              r0 = r0[9];
              r4 = Reflect.apply(r1, r4, [r0]);
              r0 = r4;
              r1 = H.begin(r0);
            case 84:
              handler = -1;
              r4 = r0;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r3) { block = 112; continue; }
              handler = 105;
              r4 = Reflect.apply(r4, r3, [r2]);
              block = 84; continue;
            case 105:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 112:
              handler = -1;
              r0 = true;
              return r0;
            case 116:
              handler = -1;
              r0 = false;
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

  // F16147 · setDevToolsPanelVisible
  function make16147(env) {
    return H.capture(function setDevToolsPanelVisible(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = arg1;
      r0 = !r2;
      r0 = !r0;
      r1[5] = r0;
      if (!(r2)) {
        r0 = false;
        r1[6] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16148 · devtoolsBootScript
  function make16148(env) {
    return H.capture(function devtoolsBootScript() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_devtoolsScopedScript = value4.devtoolsScopedScript;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_DEVTOOLS_PAGE_SCRIPT = value6.DEVTOOLS_PAGE_SCRIPT;
      const value7 = get_devtoolsScopedScript(get_DEVTOOLS_PAGE_SCRIPT);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value7, "\ntrue;"]);
    }, env);
  }

  // F16149 · devtoolsDumpScript
  function make16149(env) {
    return H.capture(function devtoolsDumpScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.dump();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16150 · devtoolsClearLogsScript
  function make16150(env) {
    return H.capture(function devtoolsClearLogsScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.clearLogs();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16151 · devtoolsClearNetworkScript
  function make16151(env) {
    return H.capture(function devtoolsClearNetworkScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.clearNetwork();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16152 · devtoolsStorageScript
  function make16152(env) {
    return H.capture(function devtoolsStorageScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.storage();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16153 · devtoolsRemoveStorageScript
  function make16153(env) {
    return H.capture(function devtoolsRemoveStorageScript(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r5 = H.globalValue("JSON");
      r4 = r5.stringify;
      r1 = arg1;
      r8 = Reflect.apply(r4, r5, [r1]);
      r5 = H.globalValue("JSON");
      r4 = r5.stringify;
      r1 = arg2;
      r10 = Reflect.apply(r4, r5, [r1]);
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r9 = ");";
      r11 = ",";
      r13 = "d.removeStorage(";
      r12 = r8;
      r7 = Reflect.apply(r6, r13, [r12, r11, r10, r9]);
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r6 = "}catch(e){return false}return true;})();true;";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r7, r6]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r7;
          r9 = r6;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16154 · devtoolsClearSiteDataScript
  function make16154(env) {
    return H.capture(function devtoolsClearSiteDataScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.clearSiteData();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16155 · devtoolsClearCacheScript
  function make16155(env) {
    return H.capture(function devtoolsClearCacheScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.clearCache();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16156 · devtoolsEvaluateScript
  function make16156(env) {
    return H.capture(function devtoolsEvaluateScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r5 = H.globalValue("JSON");
      r4 = r5.stringify;
      r1 = arg1;
      r6 = Reflect.apply(r4, r5, [r1]);
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = ");";
      r1 = "d.evaluate(";
      r7 = Reflect.apply(r5, r1, [r6, r4]);
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r6 = "}catch(e){return false}return true;})();true;";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r7, r6]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r7;
          r9 = r6;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16157 · devtoolsEnvScript
  function make16157(env) {
    return H.capture(function devtoolsEnvScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.env();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16158 · devtoolsPickScript
  function make16158(env) {
    return H.capture(function devtoolsPickScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.pick();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F16159 · devtoolsCancelPickScript
  function make16159(env) {
    return H.capture(function devtoolsCancelPickScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "}catch(e){return false}return true;})();true;";
      r6 = "d.cancelPick();";
      r1 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d)return false;try{";
      r4 = Reflect.apply(r4, r1, [r6, r7]);
      r0 = r3[5];
      r1 = r4;
      if (r0) {
        r0 = r3[6];
        r1 = r4;
        if (!(r0)) {
          r0 = true;
          r3[6] = r0;
          r5 = r3[0];
          r3 = r3[1];
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.devtoolsScopedScript;
          r3 = r3[1];
          r3 = Reflect.apply(r5, r0, [r3]);
          r3 = r3.DEVTOOLS_PAGE_SCRIPT;
          r8 = Reflect.apply(r4, r0, [r3]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "\ntrue;";
          r3 = "";
          r12 = Reflect.apply(r5, r3, [r8, r4]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r11 = "d=window.__DSH_DEVTOOLS__;}if(!d)return false;try{";
          r13 = "(function(){var d=window.__DSH_DEVTOOLS__;if(!d){";
          r10 = r6;
          r9 = r7;
          r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
        }
      }
      return r1;
    }, env);
  }

  // F26597
  function make26597(env) {
    return H.capture(function fn26597() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26598
  function make26598(env) {
    return H.capture(function fn26598() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2298(void 0);
};

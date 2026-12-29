// Metro 1784 · normalizePluginEntry
module.exports = function(H) {
  // F1785
  function make1785(env) {
    return H.capture(function module1784(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_normalizePluginEntry = make12349(scope);
      scope[6] = fn_normalizePluginEntry;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PLUGIN_PHASES = void 0;
      exports.normalizePluginEntry = fn_normalizePluginEntry;
      exports.normalizePluginList = make12350(scope);
      exports.pluginDotTone = make12347(scope);
      exports.pluginPhaseText = make12346(scope);
      exports.pluginRowSummary = make12348(scope);
      exports.pluginShortName = make12344(void 0);
      exports.pluginStatusText = make12345(scope);
      exports.sourcePluginText = void 0;
      const fn_sourcePluginText = make12351(scope);
      scope[2] = fn_sourcePluginText;
      exports.sourcePluginText = fn_sourcePluginText;
      const value2 = ["failed", "pending", "active", "loading", "unloading"];
      exports.PLUGIN_PHASES = value2;
      scope[3] = value2;
      const value3 = {active: "devices.plugins.phaseActive", loading: "devices.plugins.phaseLoading", pending: "devices.plugins.phasePending", unloading: "devices.plugins.phaseUnloading", failed: "devices.plugins.phaseFailed"};
      scope[4] = value3;
      const value4 = {active: "ok", loading: "warn", pending: "warn", unloading: "warn", failed: "bad"};
      scope[5] = value4;
      return void 0;
    }, env);
  }

  // F12344 · pluginShortName
  function make12344(env) {
    return H.capture(function pluginShortName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = "";
            r4 = r2;
            if (!(typeof r5 === "string")) { block = 27; continue; }
            r3 = r5.trim;
            r4 = Reflect.apply(r3, r5, []);
          case 27:
            if (r4) { block = 32; continue; }
            return r2;
          case 32:
            r3 = r4.startsWith;
            r2 = "@";
            r2 = Reflect.apply(r3, r4, [r2]);
            if (!r2) { block = 87; continue; }
            r3 = r4.indexOf;
            r2 = "/";
            r2 = Reflect.apply(r3, r4, [r2]);
            r0 = 0;
            if (!(r2 > r0)) { block = 87; continue; }
            r3 = r4.length;
            r0 = 1;
            r1 = r3 - r0;
            if (r2 < r1) { block = 89; continue; }
          case 87:
            return r4;
          case 89:
            r3 = r4.slice;
            r2 = r2 + r0;
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F12345 · pluginStatusText
  function make12345(env) {
    return H.capture(function pluginStatusText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r1 = arg1;
      r3 = r1.enabled;
      r1 = "devices.plugins.disabled";
      if (r3) {
        r1 = "devices.plugins.enabled";
      }
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12346 · pluginPhaseText
  function make12346(env) {
    return H.capture(function pluginPhaseText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r3[2];
      }
      r2 = arg1;
      r5 = r2.enabled;
      if (!(r5)) {
        r1 = null;
        return r1;
      }
      r5 = r2.fiberPhase;
      if (!(r5)) {
        r2 = "devices.plugins.phaseUnmounted";
        r2 = Reflect.apply(r4, r0, [r2]);
        return r2;
      }
      r2 = void 0;
      if (r5) {
        r3 = r3[4];
        r2 = r3[r5];
      }
      if (!(r2 === r0)) {
        r2 = Reflect.apply(r4, r0, [r2]);
      } else {
        r3 = "devices.plugins.phaseUnknown";
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F12347 · pluginDotTone
  function make12347(env) {
    return H.capture(function pluginDotTone(arg1) {
      var r0, r1;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            r1 = r0.enabled;
            if (!r1) { block = 20; continue; }
            r1 = r0.fiberPhase;
            if (r1) { block = 26; continue; }
          case 20:
            r1 = "idle";
            return r1;
          case 26:
            r1 = env;
            r1 = r1[5];
            r0 = r0.fiberPhase;
            r0 = r1[r0];
            if (r0) { block = 50; continue; }
            r0 = "idle";
          case 50:
            return r0;
        }
      }
    }, env);
  }

  // F12348 · pluginRowSummary
  function make12348(env) {
    return H.capture(function pluginRowSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r5[2];
      }
      r1 = r6 !== r0;
      r4 = r6;
      if (!(r1)) {
        r4 = r5[2];
      }
      r2 = arg1;
      r7 = r2.enabled;
      r3 = "devices.plugins.disabled";
      if (r7) {
        r3 = "devices.plugins.enabled";
      }
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = [];
      r4[0] = r3;
      if (!(r1)) {
        r6 = r5[2];
      }
      r7 = r2.enabled;
      r3 = null;
      if (r7) {
        r7 = r2.fiberPhase;
        if (!(r7)) {
          r2 = "devices.plugins.phaseUnmounted";
          r3 = Reflect.apply(r6, r0, [r2]);
        } else {
          r2 = void 0;
          if (r7) {
            r5 = r5[4];
            r2 = r5[r7];
          }
          if (!(r2 === r0)) {
            r2 = Reflect.apply(r6, r0, [r2]);
          } else {
            r5 = "devices.plugins.phaseUnknown";
            r2 = Reflect.apply(r6, r0, [r5]);
          }
          r3 = r2;
        }
      }
      if (r3) {
        r2 = r4.push;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r3 = r4.join;
      r2 = " · ";
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F12349 · normalizePluginEntry
  function make12349(env) {
    return H.capture(function normalizePluginEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 172; continue; }
            if (!(typeof r2 === "object")) { block = 172; continue; }
            r1 = r2.entryId;
            r3 = "";
            r4 = r3;
            if (!(typeof r1 === "string")) { block = 53; continue; }
            r5 = r2.entryId;
            r1 = r5.trim;
            r4 = Reflect.apply(r1, r5, []);
          case 53:
            r1 = r2.moduleName;
            if (!(typeof r1 === "string")) { block = 82; continue; }
            r5 = r2.moduleName;
            r1 = r5.trim;
            r3 = Reflect.apply(r1, r5, []);
          case 82:
            if (!r4) { block = 88; continue; }
            if (r3) { block = 92; continue; }
          case 88:
            r0 = null;
            return r0;
          case 92:
            r1 = {entryId: null, moduleName: null, enabled: null, fiberPhase: null};
            r1.entryId = r4;
            r1.moduleName = r3;
            r3 = r2.enabled;
            r0 = true;
            r0 = r3 === r0;
            r1.enabled = r0;
            r3 = r2.fiberPhase;
            r2 = null;
            if (!(typeof r3 === "string")) { block = 166; continue; }
            r4 = env;
            r5 = r4[3];
            r4 = r5.includes;
            r4 = Reflect.apply(r4, r5, [r3]);
            r2 = null;
            if (!r4) { block = 166; continue; }
            r2 = r3;
          case 166:
            r1.fiberPhase = r2;
            return r1;
          case 172:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F12350 · normalizePluginList
  function make12350(env) {
    return H.capture(function normalizePluginList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r6 = arg1;
              r3 = void 0;
              r4 = void 0;
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r1 = Reflect.apply(r0, r1, [r6]);
              r0 = [];
              if (r1) { block = 37; continue; }
              return r0;
            case 37:
              handler = -1;
              r1 = r6;
              r2 = H.begin(r1);
            case 43:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 94; continue; }
              handler = 87;
              r6 = r5[6];
              r6 = Reflect.apply(r6, r3, [r7]);
              r4 = r6;
              if (!r6) { block = 85; continue; }
              r7 = r0.push;
              r6 = r4;
              r6 = Reflect.apply(r7, r0, [r6]);
            case 85:
              handler = 87;
              block = 43; continue;
            case 87:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 94:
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

  // F12351 · sourcePluginText
  function make12351(env) {
    return H.capture(function sourcePluginText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make1785(void 0);
};

// Metro 1867 · pluginCheckDue
module.exports = function(H) {
  // F1868
  function make1868(env) {
    return H.capture(function module1867(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PLUGIN_CHECK_MIN_INTERVAL_MS = void 0;
      exports.pluginCheckDue = make13001(scope);
      exports.pluginReconnectDelayMs = make12998(scope);
      exports.pluginSourceLabel = make13002(scope);
      exports.pluginUpdateAllowed = make12999(void 0);
      exports.pluginUpdateBadge = make13003(void 0);
      exports.pluginUpdateCheckable = make13000(void 0);
      exports.pluginUpdateOutcome = make12997(scope);
      scope[2] = make13004(scope);
      const value2 = [2000, 3000, 5000, 8000];
      scope[3] = value2;
      exports.PLUGIN_CHECK_MIN_INTERVAL_MS = 1800000;
      scope[4] = 1800000;
      return void 0;
    }, env);
  }

  // F12997 · pluginUpdateOutcome
  function make12997(env) {
    return H.capture(function pluginUpdateOutcome(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[2];
            r1 = void 0;
            if (!(r6 === r1)) { block = 16; continue; }
            r3 = env;
            r6 = r3[2];
          case 16:
            r3 = arg2;
            r7 = r3.appliedAt;
            r0 = null;
            if (!(r7 == r0)) { block = 33; continue; }
            r7 = null;
          case 33:
            r4 = arg1;
            r2 = r4 == r0;
            r5 = void 0;
            if (r2) { block = 51; continue; }
            r5 = r4.appliedAt;
          case 51:
            if (!(r5 == r0)) { block = 57; continue; }
            r5 = null;
          case 57:
            if (r7 === r5) { block = 195; continue; }
            r2 = r4 == r0;
            r5 = void 0;
            if (r2) { block = 79; continue; }
            r5 = r4.runningVersion;
          case 79:
            if (!(r5 == r0)) { block = 85; continue; }
            r5 = null;
          case 85:
            r4 = r3.runningVersion;
            if (!(r4 == r0)) { block = 97; continue; }
            r4 = null;
          case 97:
            if (!r4) { block = 104; continue; }
            if (!(r4 === r5)) { block = 179; continue; }
          case 104:
            r5 = r3.lastApply;
            r2 = r5 == r0;
            r3 = void 0;
            if (r2) { block = 125; continue; }
            r3 = r5.failure;
          case 125:
            if (!(r3 == r0)) { block = 131; continue; }
            r3 = null;
          case 131:
            if (r3) { block = 146; continue; }
            r5 = {kind: "unchanged"};
            return r5;
          case 146:
            r5 = r3.message;
            if (r5) { block = 163; continue; }
            r3 = "svc.plugin.updateFailed";
            r5 = Reflect.apply(r6, r1, [r3]);
          case 163:
            r3 = {kind: "failed", message: null};
            r3.message = r5;
            return r3;
          case 179:
            r3 = {kind: "updated", version: null};
            r3.version = r4;
            return r3;
          case 195:
            r3 = {kind: "pending"};
            return r3;
        }
      }
    }, env);
  }

  // F12998 · pluginReconnectDelayMs
  function make12998(env) {
    return H.capture(function pluginReconnectDelayMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Number");
      r3 = r5.isFinite;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (r3) {
        r0 = 0;
        if (!(r4 <= r0)) {
          r6 = H.globalValue("Math");
          r5 = r6.min;
          r3 = H.globalValue("Math");
          r2 = r3.floor;
          r4 = Reflect.apply(r2, r3, [r4]);
          r2 = r1[3];
          r3 = r2.length;
          r3 = Reflect.apply(r5, r6, [r4, r3]);
          r0 = 1;
          r0 = r3 - r0;
          r2 = r2[r0];
          return r2;
        }
      }
      r1 = r1[3];
      r1 = r1[0];
      return r1;
    }, env);
  }

  // F12999 · pluginUpdateAllowed
  function make12999(env) {
    return H.capture(function pluginUpdateAllowed(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r3 = arg2;
      r0 = null;
      r0 = r3 === r0;
      if (!(r0)) {
        r2 = "npm";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F13000 · pluginUpdateCheckable
  function make13000(env) {
    return H.capture(function pluginUpdateCheckable(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = null;
      r0 = r3 === r0;
      if (!(r0)) {
        r2 = "npm";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F13001 · pluginCheckDue
  function make13001(env) {
    return H.capture(function pluginCheckDue(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r3 = arguments[2];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r2 = env;
        r3 = r2[4];
      }
      r4 = arg1;
      r0 = 0;
      if (!(r4 > r0)) {
        r1 = true;
        return r1;
      }
      r2 = arg2;
      r2 = r2 - r4;
      r1 = r2 >= r3;
      return r1;
    }, env);
  }

  // F13002 · pluginSourceLabel
  function make13002(env) {
    return H.capture(function pluginSourceLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r2 = env;
        r3 = r2[2];
      }
      r2 = arg1;
      r4 = "npm";
      if (!(r4 === r2)) {
        r4 = "linked";
        if (!(r4 === r2)) {
          r4 = "file";
          if (!(r4 === r2)) {
            r4 = "workspace";
            if (!(r4 === r2)) {
              r1 = null;
              if (!(r1 === r2)) {
                return r2;
              }
              r2 = "svc.plugin.srcUnknown";
              r2 = Reflect.apply(r3, r0, [r2]);
              return r2;
            }
            r2 = "svc.plugin.srcWorkspace";
            r2 = Reflect.apply(r3, r0, [r2]);
            return r2;
          }
          r2 = "svc.plugin.srcFile";
          r2 = Reflect.apply(r3, r0, [r2]);
          return r2;
        }
        r2 = "svc.plugin.srcLinked";
        r2 = Reflect.apply(r3, r0, [r2]);
        return r2;
      }
      r2 = "svc.plugin.srcNpm";
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F13003 · pluginUpdateBadge
  function make13003(env) {
    return H.capture(function pluginUpdateBadge(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.isArray;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = H.globalValue("Set");
      r2 = r4.filter;
      r0 = void 0;
      r1 = make24138(r0);
      r6 = Reflect.apply(r2, r4, [r1]);
      r2 = void 0;
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r5 = H.isObject(r1) ? r1 : r2;
      r2 = r5.has;
      r1 = "security";
      r2 = Reflect.apply(r2, r5, [r1]);
      if (!(r2)) {
        r3 = r5.has;
        r2 = "feature";
        r3 = Reflect.apply(r3, r5, [r2]);
        if (!(r3)) {
          r4 = r5.has;
          r3 = "fix";
          r4 = Reflect.apply(r4, r5, [r3]);
          if (!(r4)) {
            r0 = null;
            return r0;
          }
          return r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F13004 · sourcePluginText
  function make13004(env) {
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

  // F24138
  function make24138(env) {
    return H.capture(function fn24138(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  return make1868(void 0);
};

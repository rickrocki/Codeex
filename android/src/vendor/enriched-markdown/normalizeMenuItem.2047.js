// Metro 2047 · normalizeMenuItem
module.exports = function(H) {
  // F2048
  function make2048(env) {
    return H.capture(function module2047(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.normalizeLegacyBooleanMenuItem = void 0;
      exports.normalizeMenuItem = void 0;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      scope[1] = make14444(scope);
      const fn_normalizeMenuItem = make14445(void 0);
      scope[2] = fn_normalizeMenuItem;
      exports.normalizeMenuItem = fn_normalizeMenuItem;
      exports.normalizeLegacyBooleanMenuItem = make14446(scope);
      return void 0;
    }, env);
  }

  // F14444 · warnOnce
  function make14444(env) {
    return H.capture(function warnOnce(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F14445 · normalizeMenuItem
  function make14445(env) {
    return H.capture(function normalizeMenuItem(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r3 = arg2;
            r2 = arg3;
            r0 = void 0;
            if (r5 === r0) { block = 89; continue; }
            if (!(typeof r5 === "object")) { block = 29; continue; }
            r0 = null;
            if (!(r5 === r0)) { block = 31; continue; }
          case 29:
            r5 = {};
          case 31:
            r1 = r5.enabled;
            r4 = r3;
            if (!(typeof r1 === "boolean")) { block = 52; continue; }
            r4 = r5.enabled;
          case 52:
            r1 = {enabled: null, label: null};
            r1.enabled = r4;
            r6 = r5.label;
            r4 = r2;
            if (!(typeof r6 === "string")) { block = 83; continue; }
            r4 = r5.label;
          case 83:
            r1.label = r4;
            return r1;
          case 89:
            r1 = {enabled: null, label: null};
            r1.enabled = r3;
            r1.label = r2;
            return r1;
        }
      }
    }, env);
  }

  // F14446 · normalizeLegacyBooleanMenuItem
  function make14446(env) {
    return H.capture(function normalizeLegacyBooleanMenuItem(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            r2 = arg5;
            if (typeof r3 === "boolean") { block = 144; continue; }
            r4 = r1[2];
            if (typeof r4 === "function") { block = 39; continue; }
            r16 = "Trying to call a non-function";
            r4 = H.invalid(r16);
          case 39:
            r6 = arg4;
            r0 = void 0;
            if (r3 === r0) { block = 125; continue; }
            if (!(typeof r3 === "object")) { block = 65; continue; }
            r0 = null;
            r7 = r3;
            if (!(r7 === r0)) { block = 67; continue; }
          case 65:
            r7 = {};
          case 67:
            r4 = r7.enabled;
            r5 = r6;
            if (!(typeof r4 === "boolean")) { block = 88; continue; }
            r5 = r7.enabled;
          case 88:
            r4 = {enabled: null, label: null};
            r4.enabled = r5;
            r8 = r7.label;
            r5 = r2;
            if (!(typeof r8 === "string")) { block = 119; continue; }
            r5 = r7.label;
          case 119:
            r4.label = r5;
            block = 142; continue;
          case 125:
            r5 = {enabled: null, label: null};
            r5.enabled = r6;
            r5.label = r2;
            r4 = r5;
          case 142:
            return r4;
          case 144:
            r12 = arg2;
            r11 = arg3;
            r4 = r1[1];
            r6 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r10 = ".";
            r5 = "";
            r5 = Reflect.apply(r7, r5, [r12, r10, r11]);
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r13 = " as a boolean is ";
            r17 = "[react-native-enriched-markdown] ";
            r16 = r12;
            r15 = r10;
            r14 = r11;
            r7 = Reflect.apply(r9, r17, [r16, r15, r14, r13]);
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = " }. The boolean form will be removed in 0.8.";
            r6 = "deprecated; use { enabled: ";
            r6 = Reflect.apply(r9, r6, [r3, r8]);
            r6 = r7 + r6;
            if (typeof r4 === "function") { block = 271; continue; }
            r16 = "Trying to call a non-function";
            r4 = H.invalid(r16);
          case 271:
            r4 = r1[0];
            r1 = r4.has;
            r1 = Reflect.apply(r1, r4, [r5]);
            if (r1) { block = 298; continue; }
            r1 = r4.add;
            r1 = Reflect.apply(r1, r4, [r5]);
          case 298:
            r1 = {enabled: null, label: null};
            r1.enabled = r3;
            r1.label = r2;
            return r1;
        }
      }
    }, env);
  }

  return make2048(void 0);
};

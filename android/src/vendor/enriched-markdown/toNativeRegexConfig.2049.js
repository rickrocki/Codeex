// Metro 2049 · toNativeRegexConfig
module.exports = function(H) {
  // F2050
  function make2050(env) {
    return H.capture(function module2049(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isLinkRecognitionEqual = void 0;
      exports.toNativeLinkRecognition = void 0;
      exports.toNativeRegexConfig = void 0;
      exports.toNativeTextLinkRegexConfig = void 0;
      const value2 = {pattern: "", caseInsensitive: false, dotAll: false, isDisabled: true, isDefault: false};
      scope[2] = value2;
      const value3 = {pattern: "", caseInsensitive: false, dotAll: false, isDisabled: false, isDefault: true};
      scope[3] = value3;
      const fn_toNativeRegexConfig = make14449(scope);
      scope[4] = fn_toNativeRegexConfig;
      exports.toNativeRegexConfig = fn_toNativeRegexConfig;
      const fn_toNativeTextLinkRegexConfig = make14450(scope);
      scope[5] = fn_toNativeTextLinkRegexConfig;
      exports.toNativeTextLinkRegexConfig = fn_toNativeTextLinkRegexConfig;
      exports.toNativeLinkRecognition = make14451(scope);
      scope[6] = make14452(void 0);
      exports.isLinkRecognitionEqual = make14453(scope);
      return void 0;
    }, env);
  }

  // F14449 · toNativeRegexConfig
  function make14449(env) {
    return H.capture(function toNativeRegexConfig(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r0 = null;
            if (r4 === r0) { block = 210; continue; }
            r1 = void 0;
            if (r4 === r1) { block = 204; continue; }
            r5 = r4.source;
            r6 = r5.includes;
            r3 = "(?<=";
            r3 = Reflect.apply(r6, r5, [r3]);
            if (r3) { block = 64; continue; }
            r7 = r5.includes;
            r6 = "(?<!";
            r3 = Reflect.apply(r7, r5, [r6]);
          case 64:
            if (!r3) { block = 139; continue; }
            r6 = r5.match;
            r3 = new RegExp("\\(\\?<[=!](.*?)\\)", "");
            r3 = Reflect.apply(r6, r5, [r3]);
            r0 = r3 == r0;
            r7 = void 0;
            if (r0) { block = 105; continue; }
            r7 = r3[1];
          case 105:
            if (r7) { block = 112; continue; }
            r7 = "";
          case 112:
            r6 = new RegExp("[*+{]", "");
            r3 = r6.test;
            r3 = Reflect.apply(r3, r6, [r7]);
            if (r3) { block = 175; continue; }
          case 139:
            r3 = {pattern: null, caseInsensitive: null, dotAll: null, isDisabled: false, isDefault: false};
            r3.pattern = r5;
            r5 = r4.ignoreCase;
            r3.caseInsensitive = r5;
            r4 = r4.dotAll;
            r3.dotAll = r4;
            return r3;
          case 175:
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[0];
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.isDev;
            r3 = r2[3];
            return r3;
          case 204:
            r3 = r2[3];
            return r3;
          case 210:
            r2 = r2[2];
            return r2;
        }
      }
    }, env);
  }

  // F14450 · toNativeTextLinkRegexConfig
  function make14450(env) {
    return H.capture(function toNativeTextLinkRegexConfig(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r2 = r3[4];
            r0 = null;
            if (!(r4 == r0)) { block = 18; continue; }
            r4 = null;
          case 18:
            if (typeof r2 === "function") { block = 36; continue; }
            r8 = "Trying to call a non-function";
            r2 = H.invalid(r8);
          case 36:
            if (r4 === r0) { block = 238; continue; }
            r1 = void 0;
            if (r4 === r1) { block = 232; continue; }
            r5 = r4.source;
            r6 = r5.includes;
            r2 = "(?<=";
            r2 = Reflect.apply(r6, r5, [r2]);
            if (r2) { block = 92; continue; }
            r7 = r5.includes;
            r6 = "(?<!";
            r2 = Reflect.apply(r7, r5, [r6]);
          case 92:
            if (!r2) { block = 167; continue; }
            r6 = r5.match;
            r2 = new RegExp("\\(\\?<[=!](.*?)\\)", "");
            r2 = Reflect.apply(r6, r5, [r2]);
            r0 = r2 == r0;
            r7 = void 0;
            if (r0) { block = 133; continue; }
            r7 = r2[1];
          case 133:
            if (r7) { block = 140; continue; }
            r7 = "";
          case 140:
            r6 = new RegExp("[*+{]", "");
            r2 = r6.test;
            r2 = Reflect.apply(r2, r6, [r7]);
            if (r2) { block = 203; continue; }
          case 167:
            r2 = {pattern: null, caseInsensitive: null, dotAll: null, isDisabled: false, isDefault: false};
            r2.pattern = r5;
            r5 = r4.ignoreCase;
            r2.caseInsensitive = r5;
            r4 = r4.dotAll;
            r2.dotAll = r4;
            block = 242; continue;
          case 203:
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[0];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.isDev;
            r2 = r3[3];
            block = 242; continue;
          case 232:
            r2 = r3[3];
            block = 242; continue;
          case 238:
            r2 = r3[2];
          case 242:
            r4 = r2.isDefault;
            if (!r4) { block = 255; continue; }
            r2 = r3[2];
          case 255:
            return r2;
        }
      }
    }, env);
  }

  // F14451 · toNativeLinkRecognition
  function make14451(env) {
    return H.capture(function toNativeLinkRecognition(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r3 = env;
      r5 = r3[5];
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r6.text;
      }
      r3 = {text: null, inlineCode: null};
      r4 = Reflect.apply(r5, r0, [r4]);
      r3.text = r4;
      r1 = r6 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r6.inlineCode;
      }
      r4 = Reflect.apply(r5, r0, [r4]);
      r3.inlineCode = r4;
      return r3;
    }, env);
  }

  // F14452 · isNativeRegexEqual
  function make14452(env) {
    return H.capture(function isNativeRegexEqual(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F14453 · isLinkRecognitionEqual
  function make14453(env) {
    return H.capture(function isLinkRecognitionEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r4 = arg1;
      r3 = arg2;
      r1 = void 0;
      r1 = r4 !== r1;
      if (r1) {
        r8 = r5[6];
        r7 = r4.text;
        r6 = r3.text;
        if (!(typeof r8 === "function")) {
          r10 = "Trying to call a non-function";
          r8 = H.invalid(r10);
        }
        r9 = r7.pattern;
        r8 = r6.pattern;
        r0 = r9 === r8;
        if (r0) {
          r9 = r7.caseInsensitive;
          r8 = r6.caseInsensitive;
          r0 = r9 === r8;
        }
        if (r0) {
          r9 = r7.dotAll;
          r8 = r6.dotAll;
          r0 = r9 === r8;
        }
        if (r0) {
          r9 = r7.isDisabled;
          r8 = r6.isDisabled;
          r0 = r9 === r8;
        }
        if (r0) {
          r7 = r7.isDefault;
          r6 = r6.isDefault;
          r0 = r7 === r6;
        }
        r1 = r0;
      }
      if (r1) {
        r5 = r5[6];
        r4 = r4.inlineCode;
        r3 = r3.inlineCode;
        if (!(typeof r5 === "function")) {
          r10 = "Trying to call a non-function";
          r5 = H.invalid(r10);
        }
        r6 = r4.pattern;
        r5 = r3.pattern;
        r0 = r6 === r5;
        if (r0) {
          r6 = r4.caseInsensitive;
          r5 = r3.caseInsensitive;
          r0 = r6 === r5;
        }
        if (r0) {
          r6 = r4.dotAll;
          r5 = r3.dotAll;
          r0 = r6 === r5;
        }
        if (r0) {
          r6 = r4.isDisabled;
          r5 = r3.isDisabled;
          r0 = r6 === r5;
        }
        if (r0) {
          r4 = r4.isDefault;
          r3 = r3.isDefault;
          r0 = r4 === r3;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  return make2050(void 0);
};

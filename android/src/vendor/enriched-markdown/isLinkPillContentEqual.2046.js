// Metro 2046 · isLinkPillContentEqual
module.exports = function(H) {
  // F2047
  function make2047(env) {
    return H.capture(function module2046(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make14438(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isLinkPillContentEqual = make14443(void 0);
      exports.normalizeLinkPatternEntries = make14439(scope);
      exports.normalizeLinkPillContent = make14442(scope);
      exports.normalizeLinkPillStyle = make14441(void 0);
      exports.normalizeLinkVariantEntries = make14440(scope);
      const value2 = new RegExp("\\(\\?<[=!]", "");
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F14438 · warnAboutUnsafePattern
  function make14438(env) {
    return H.capture(function warnAboutUnsafePattern(arg1, arg2) {
      "use strict";
      const value = env[2];
      const get_test = value.test;
      Reflect.apply(get_test, value, [arg2]);
      return void 0;
    }, env);
  }

  // F14439 · normalizeLinkPatternEntries
  function make14439(env) {
    return H.capture(function normalizeLinkPatternEntries(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r4 = arg1;
      r2 = arg2;
      r1[0] = r2;
      r2 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.entries;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = {};
      }
      r4 = Reflect.apply(r2, r3, [r4]);
      r3 = r4.sort;
      r0 = void 0;
      r2 = make25178(r0);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.filter;
      r1 = make25179(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F14440 · normalizeLinkVariantEntries
  function make14440(env) {
    return H.capture(function normalizeLinkVariantEntries(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = H.scope(env);
      r2 = "[MarkdownStyle] linkVariants";
      r1[0] = r2;
      r2 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.entries;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = {};
      }
      r4 = Reflect.apply(r2, r3, [r4]);
      r3 = r4.sort;
      r0 = void 0;
      r2 = make25178(r0);
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.filter;
      r1 = make25179(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F14441 · normalizeLinkPillStyle
  function make14441(env) {
    return H.capture(function normalizeLinkPillStyle(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = r3.pill;
            r2 = typeof r4 === "object";
            if (!(typeof r4 === "object")) { block = 34; continue; }
            r4 = r3.pill;
            r1 = null;
            r2 = r4 !== r1;
          case 34:
            r4 = r3.pill;
            if (!(typeof r4 === "object")) { block = 60; continue; }
            r4 = r3.pill;
            r1 = null;
            if (!(r4 === r1)) { block = 64; continue; }
          case 60:
            r4 = {};
            block = 70; continue;
          case 64:
            r4 = r3.pill;
          case 70:
            r3 = r3.pill;
            r1 = true;
            r1 = r3 === r1;
            if (r1) { block = 88; continue; }
            r1 = r2;
          case 88:
            r3 = {enabled: null, borderColor: null, label: null, iconUri: null, iconTintColor: null, borderRadius: null, paddingHorizontal: null, paddingVertical: null, lineHeight: null, borderWidth: null, maxWidth: null};
            r3.enabled = r1;
            r5 = r4.borderColor;
            r1 = null;
            if (!(r5 == r1)) { block = 117; continue; }
            r5 = "transparent";
          case 117:
            r3.borderColor = r5;
            r5 = r4.label;
            if (!(r5 == r1)) { block = 134; continue; }
            r5 = "";
          case 134:
            r3.label = r5;
            r5 = r4.iconUri;
            if (!(r5 == r1)) { block = 152; continue; }
            r5 = "";
          case 152:
            r3.iconUri = r5;
            r5 = r4.iconTintColor;
            r3.iconTintColor = r5;
            r8 = r4.borderRadius;
            r0 = 8;
            r1 = void 0;
            r5 = r0;
            if (r8 === r1) { block = 226; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r8]);
            r5 = r0;
            if (!r7) { block = 226; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r0 = 0;
            r5 = Reflect.apply(r6, r7, [r0, r8]);
          case 226:
            r3.borderRadius = r5;
            r8 = r4.paddingHorizontal;
            r0 = 6;
            r5 = r0;
            if (r8 === r1) { block = 288; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r8]);
            r5 = r0;
            if (!r7) { block = 288; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r0 = 0;
            r5 = Reflect.apply(r6, r7, [r0, r8]);
          case 288:
            r3.paddingHorizontal = r5;
            r8 = r4.paddingVertical;
            r0 = 2;
            r5 = r0;
            if (r8 === r1) { block = 350; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r8]);
            r5 = r0;
            if (!r7) { block = 350; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r0 = 0;
            r5 = Reflect.apply(r6, r7, [r0, r8]);
          case 350:
            r3.paddingVertical = r5;
            r8 = r4.lineHeight;
            r0 = 0;
            r5 = 0;
            if (r8 === r1) { block = 407; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r8]);
            r5 = 0;
            if (!r7) { block = 407; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r5 = Reflect.apply(r6, r7, [r0, r8]);
          case 407:
            r3.lineHeight = r5;
            r8 = r4.borderWidth;
            r5 = 0;
            if (r8 === r1) { block = 462; continue; }
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r8]);
            r5 = 0;
            if (!r7) { block = 462; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r5 = Reflect.apply(r6, r7, [r0, r8]);
          case 462:
            r3.borderWidth = r5;
            r7 = r4.maxWidth;
            r4 = 0;
            if (r7 === r1) { block = 518; continue; }
            r5 = globalThis;
            r8 = H.globalValue("Number");
            r6 = r8.isFinite;
            r6 = Reflect.apply(r6, r8, [r7]);
            r4 = 0;
            if (!r6) { block = 518; continue; }
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r4 = Reflect.apply(r5, r6, [r0, r7]);
          case 518:
            r3.maxWidth = r4;
            return r3;
        }
      }
    }, env);
  }

  // F14442 · normalizeLinkPillContent
  function make14442(env) {
    return H.capture(function normalizeLinkPillContent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r2 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.entries;
      r3 = Reflect.apply(r2, r3, [r4]);
      r2 = r3.map;
      r1 = make25180(r1);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.sort;
      r0 = void 0;
      r1 = make25181(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F14443 · isLinkPillContentEqual
  function make14443(env) {
    return H.capture(function isLinkPillContentEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r3 = arg1;
      r2 = arg2;
      r1[0] = r2;
      if (!(r3 === r2)) {
        if (r3) {
          if (r2) {
            r4 = r3.length;
            r2 = r2.length;
            if (!(!(r4 === r2))) {
              r2 = r3.every;
              r1 = make25182(r1);
              r1 = Reflect.apply(r2, r3, [r1]);
              return r1;
            }
          }
        }
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F25178
  function make25178(env) {
    return H.capture(function fn25178(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, step;
      r1 = arg1;
      r3 = H.begin(r1);
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r1 = r3;
      r2 = void 0;
      r0 = r1 === r2;
      r1 = void 0;
      if (!(r0)) {
        r1 = r4;
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r4 = arg2;
      r3 = H.begin(r4);
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r0 = r5 === r2;
      r2 = void 0;
      if (!(r0)) {
        r2 = r4;
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r2 = r2.length;
      r1 = r1.length;
      r1 = r2 - r1;
      return r1;
    }, env);
  }

  // F25179
  function make25179(env) {
    return H.capture(function fn25179(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = H.begin(r1);
              step = H.next(r0); if (step) { r4 = step.value; } else { r0 = r4 = void 0; };
              r1 = r0;
              r2 = void 0;
              r1 = r1 === r2;
              r3 = void 0;
              if (r1) { block = 27; continue; }
              r3 = r4;
            case 27:
              handler = -1;
              if (r1) { block = 33; continue; }
              H.close(r0, false);
            case 33:
              handler = 91;
              r0 = globalThis;
              r0 = H.globalValue("RegExp");
              r0 = Reflect.apply(r0, r2, [r3]);
              handler = -1;
              r0 = env.p;
              r4 = r0[0];
              r1 = r0[1];
              r1 = r1[0];
              r1 = Reflect.apply(r4, r2, [r1]);
              r1 = r1.isDev;
              if (!r1) { block = 87; continue; }
              r1 = r0[3];
              r0 = 0;
              r0 = Reflect.apply(r1, r0, [r0, r3]);
            case 87:
              handler = -1;
              r0 = true;
              return r0;
            case 91:
              handler = -1;
              r0 = caught;
              r0 = env.p;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[0];
              r0 = Reflect.apply(r1, r2, [r0]);
              r0 = r0.isDev;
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

  // F25180
  function make25180(env) {
    return H.capture(function fn25180(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r5 = void 0;
              r7 = void 0;
              r4 = void 0;
              r9 = arg1;
              r1 = H.begin(r9);
              r0 = r9;
              step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
              r2 = r1;
              r3 = r2 === r6;
              r8 = void 0;
              if (r3) { block = 36; continue; }
              r8 = r0;
            case 36:
              handler = -1;
              r0 = void 0;
              r2 = r3;
              if (r3) { block = 69; continue; }
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r9 = r1;
              r9 = r9 === r6;
              r0 = void 0;
              r2 = r9;
              if (r9) { block = 69; continue; }
              r0 = r10;
              r2 = r9;
            case 69:
              handler = 175;
              r5 = r0.label;
              r7 = r0.iconUri;
              r4 = r0.iconTintColor;
              handler = -1;
              if (r2) { block = 95; continue; }
              r0 = r1;
              H.close(r0, false);
            case 95:
              handler = -1;
              r0 = {url: null, label: null, iconUri: null, iconTintColor: null};
              r0.url = r8;
              r8 = r5;
              r5 = null;
              if (!(r8 == r5)) { block = 122; continue; }
              r8 = "";
            case 122:
              handler = -1;
              r0.label = r8;
              if (!(r7 == r5)) { block = 134; continue; }
              r7 = "";
            case 134:
              handler = -1;
              r5 = env;
              r0.iconUri = r7;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[1];
              r5 = Reflect.apply(r7, r6, [r5]);
              r5 = r5.normalizeColor;
              r4 = Reflect.apply(r5, r6, [r4]);
              r0.iconTintColor = r4;
              return r0;
            case 175:
              handler = -1;
              r0 = caught;
              block = 184; continue;
              r0 = caught;
              r2 = r3;
            case 184:
              handler = -1;
              if (r2) { block = 190; continue; }
              H.close(r1, true);
            case 190:
              handler = -1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F25181
  function make25181(env) {
    return H.capture(function fn25181(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = arg2;
      r7 = r5.url;
      r6 = r4.url;
      r3 = r7 < r6;
      r0 = -1;
      if (!(r3)) {
        r5 = r5.url;
        r4 = r4.url;
        r3 = r5 > r4;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F25182
  function make25182(env) {
    return H.capture(function fn25182(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r4 = r2[0];
      r2 = arg2;
      r2 = r4[r2];
      r5 = r3.url;
      r4 = r2.url;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.label;
        r4 = r2.label;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.iconUri;
        r4 = r2.iconUri;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.iconTintColor;
        r2 = r2.iconTintColor;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2047(void 0);
};

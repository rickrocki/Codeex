// Metro 2423 · parseWindowPayload
module.exports = function(H) {
  // F2424
  function make2424(env) {
    return H.capture(function module2423(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.WINDOW_NAME_LIMIT = void 0;
      exports.parseWindowPayload = make16747(scope);
      exports.parseWindowPreference = make16743(void 0);
      exports.payloadOfRequest = make16748(scope);
      exports.windowLogoOfManifest = make16746(scope);
      exports.windowNameOfManifest = make16745(scope);
      exports.windowOfManifest = make16744(scope);
      exports.WINDOW_NAME_LIMIT = 24;
      scope[0] = 24;
      const value2 = new RegExp("^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$", "");
      scope[1] = value2;
      scope[2] = make16749(void 0);
      return void 0;
    }, env);
  }

  // F16743 · parseWindowPreference
  function make16743(env) {
    return H.capture(function parseWindowPreference(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r1 = true;
      if (!(r3 === r1)) {
        if (!(!(typeof r3 === "string"))) {
          r2 = r3.trim;
          r3 = Reflect.apply(r2, r3, []);
          r2 = r3.toLowerCase;
          r3 = Reflect.apply(r2, r3, []);
          r2 = "true";
          r0 = r3 === r2;
          return r0;
        }
        r0 = false;
        return r0;
      }
      return r1;
    }, env);
  }

  // F16744 · windowOfManifest
  function make16744(env) {
    return H.capture(function windowOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[2];
      if (!(typeof r2 === "function")) {
        r5 = "Trying to call a non-function";
        r2 = H.invalid(r5);
      }
      r2 = arg1;
      r0 = typeof r2 === "object";
      if (!(!(typeof r2 === "object"))) {
        r1 = null;
        r0 = r2 !== r1;
      }
      if (r0) {
        r3 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.isArray;
        r3 = Reflect.apply(r3, r4, [r2]);
        r0 = !r3;
      }
      if (!(r0)) {
        r0 = false;
        return r0;
      }
      r3 = r2.window;
      r0 = true;
      if (!(r3 === r0)) {
        r0 = false;
        if (!(!(typeof r3 === "string"))) {
          r2 = r3.trim;
          r3 = Reflect.apply(r2, r3, []);
          r2 = r3.toLowerCase;
          r3 = Reflect.apply(r2, r3, []);
          r2 = "true";
          r0 = r3 === r2;
        }
      }
      return r0;
    }, env);
  }

  // F16745 · windowNameOfManifest
  function make16745(env) {
    return H.capture(function windowNameOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r3 = r6[2];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r3 = arg1;
      r1 = typeof r3 === "object";
      if (!(!(typeof r3 === "object"))) {
        r2 = null;
        r1 = r3 !== r2;
      }
      if (r1) {
        r4 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r4 = Reflect.apply(r4, r5, [r3]);
        r1 = !r4;
      }
      if (!(r1)) {
        r1 = null;
        return r1;
      }
      r4 = r3.windowName;
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r5 = Reflect.apply(r3, r4, []);
        r4 = "";
        r3 = null;
        if (!(r5 === r4)) {
          r4 = r5.slice;
          r1 = r6[0];
          r0 = 0;
          r3 = Reflect.apply(r4, r5, [r0, r1]);
        }
        return r3;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F16746 · windowLogoOfManifest
  function make16746(env) {
    return H.capture(function windowLogoOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = arg1;
      r0 = typeof r3 === "object";
      if (!(!(typeof r3 === "object"))) {
        r1 = null;
        r0 = r3 !== r1;
      }
      if (r0) {
        r4 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r4 = Reflect.apply(r4, r5, [r3]);
        r0 = !r4;
      }
      if (!(r0)) {
        r0 = null;
        return r0;
      }
      r4 = r3.windowLogo;
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r4 = r2[1];
        r2 = r4.test;
        r4 = Reflect.apply(r2, r4, [r3]);
        r2 = null;
        if (r4) {
          r2 = r3;
        }
        return r2;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F16747 · parseWindowPayload
  function make16747(env) {
    return H.capture(function parseWindowPayload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r3 = r6[2];
      if (!(typeof r3 === "function")) {
        r12 = "Trying to call a non-function";
        r3 = H.invalid(r12);
      }
      r4 = arg1;
      r2 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r2 = r4 !== r1;
      }
      if (r2) {
        r3 = globalThis;
        r5 = H.globalValue("Array");
        r3 = r5.isArray;
        r3 = Reflect.apply(r3, r5, [r4]);
        r2 = !r3;
      }
      r1 = null;
      if (!(r2)) {
        return r1;
      }
      r5 = r4.slug;
      r7 = null;
      if (!(!(typeof r5 === "string"))) {
        r3 = r5.trim;
        r5 = Reflect.apply(r3, r5, []);
        r8 = "";
        r3 = null;
        if (!(r5 === r8)) {
          r3 = r5;
        }
        r7 = r3;
      }
      r8 = r4.versionName;
      r5 = null;
      if (!(!(typeof r8 === "string"))) {
        r3 = r8.trim;
        r8 = Reflect.apply(r3, r8, []);
        r9 = "";
        r3 = null;
        if (!(r8 === r9)) {
          r3 = r8;
        }
        r5 = r3;
      }
      if (!(r7 === r1)) {
        if (!(r5 === r1)) {
          r3 = {slug: null, versionName: null, title: null};
          r3.slug = r7;
          r3.versionName = r5;
          r9 = r4.title;
          r5 = null;
          if (!(!(typeof r9 === "string"))) {
            r8 = r9.trim;
            r9 = Reflect.apply(r8, r9, []);
            r10 = "";
            r8 = null;
            if (!(r9 === r10)) {
              r8 = r9;
            }
            r5 = r8;
          }
          if (!(!(r5 == r1))) {
            r5 = r7;
          }
          r3.title = r5;
          r8 = r4.windowName;
          r7 = null;
          if (!(!(typeof r8 === "string"))) {
            r5 = r8.trim;
            r8 = Reflect.apply(r5, r8, []);
            r9 = "";
            r5 = null;
            if (!(r8 === r9)) {
              r5 = r8;
            }
            r7 = r5;
          }
          if (!(r7 === r1)) {
            r5 = r7.slice;
            r2 = r6[0];
            r0 = 0;
            r5 = Reflect.apply(r5, r7, [r0, r2]);
            r3.windowName = r5;
          }
          r8 = r4.windowLogo;
          r5 = null;
          if (!(!(typeof r8 === "string"))) {
            r7 = r8.trim;
            r8 = Reflect.apply(r7, r8, []);
            r9 = "";
            r7 = null;
            if (!(r8 === r9)) {
              r7 = r8;
            }
            r5 = r7;
          }
          if (!(r5 === r1)) {
            r7 = r6[1];
            r6 = r7.test;
            r6 = Reflect.apply(r6, r7, [r5]);
            if (!(r6)) {
              r8 = new RegExp("^file:\\/\\/[^\\s]+$", "");
              r7 = r8.test;
              r6 = Reflect.apply(r7, r8, [r5]);
            }
            if (r6) {
              r3.windowLogo = r5;
            }
          }
          r7 = r4.openedFrom;
          r5 = null;
          if (!(!(typeof r7 === "string"))) {
            r6 = r7.trim;
            r7 = Reflect.apply(r6, r7, []);
            r8 = "";
            r6 = null;
            if (!(r7 === r8)) {
              r6 = r7;
            }
            r5 = r6;
          }
          if (!(r5 === r1)) {
            r3.openedFrom = r5;
          }
          r7 = r4.instanceId;
          r5 = null;
          if (!(!(typeof r7 === "string"))) {
            r6 = r7.trim;
            r7 = Reflect.apply(r6, r7, []);
            r8 = "";
            r6 = null;
            if (!(r7 === r8)) {
              r6 = r7;
            }
            r5 = r6;
          }
          if (!(r5 === r1)) {
            r3.instanceId = r5;
          }
          r6 = r4.sessionId;
          r7 = null;
          if (!(!(typeof r6 === "string"))) {
            r5 = r6.trim;
            r6 = Reflect.apply(r5, r6, []);
            r8 = "";
            r5 = null;
            if (!(r6 === r8)) {
              r5 = r6;
            }
            r7 = r5;
          }
          r8 = r4.cardId;
          r6 = null;
          if (!(!(typeof r8 === "string"))) {
            r5 = r8.trim;
            r8 = Reflect.apply(r5, r8, []);
            r9 = "";
            r5 = null;
            if (!(r8 === r9)) {
              r5 = r8;
            }
            r6 = r5;
          }
          r9 = r4.deviceId;
          r5 = null;
          if (!(!(typeof r9 === "string"))) {
            r8 = r9.trim;
            r9 = Reflect.apply(r8, r9, []);
            r10 = "";
            r8 = null;
            if (!(r9 === r10)) {
              r8 = r9;
            }
            r5 = r8;
          }
          r9 = r4.detail;
          r4 = null;
          if (!(!(typeof r9 === "string"))) {
            r8 = r9.trim;
            r9 = Reflect.apply(r8, r9, []);
            r10 = "";
            r8 = null;
            if (!(r9 === r10)) {
              r8 = r9;
            }
            r4 = r8;
          }
          if (!(r7 === r1)) {
            r3.sessionId = r7;
          }
          if (!(r6 === r1)) {
            r3.cardId = r6;
          }
          if (!(r5 === r1)) {
            r3.deviceId = r5;
          }
          if (!(r4 === r1)) {
            r3.detail = r4;
          }
          return r3;
        }
      }
      return r1;
    }, env);
  }

  // F16748 · payloadOfRequest
  function make16748(env) {
    return H.capture(function payloadOfRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r3 = {slug: null, versionName: null, title: null};
      r5 = r4.slug;
      r3.slug = r5;
      r5 = r4.versionName;
      r3.versionName = r5;
      r6 = r4.title;
      r5 = r6.trim;
      r5 = Reflect.apply(r5, r6, []);
      r6 = "";
      if (!(r5 === r6)) {
        r5 = r4.title;
      } else {
        r5 = r4.slug;
      }
      r3.title = r5;
      r5 = r4.instanceId;
      r2 = void 0;
      if (!(r5 === r2)) {
        r5 = r4.instanceId;
        if (!(r5 === r6)) {
          r5 = r4.instanceId;
          r3.instanceId = r5;
        }
      }
      r5 = r4.sessionId;
      if (!(r5 === r2)) {
        r5 = r4.sessionId;
        if (!(r5 === r6)) {
          r5 = r4.sessionId;
          r3.sessionId = r5;
        }
      }
      r5 = r4.cardId;
      if (!(r5 === r2)) {
        r5 = r4.cardId;
        if (!(r5 === r6)) {
          r5 = r4.cardId;
          r3.cardId = r5;
        }
      }
      r5 = r4.deviceId;
      if (!(r5 === r2)) {
        r5 = r4.deviceId;
        if (!(r5 === r6)) {
          r5 = r4.deviceId;
          r3.deviceId = r5;
        }
      }
      r5 = r4.detail;
      if (!(r5 === r2)) {
        r5 = r4.detail;
        if (!(r5 === r6)) {
          r5 = r4.detail;
          r3.detail = r5;
        }
      }
      r5 = env;
      r7 = r4.windowName;
      if (!(r7 === r2)) {
        r7 = r4.windowName;
        r1 = null;
        if (!(r7 === r1)) {
          r8 = r4.windowName;
          r7 = r8.trim;
          r7 = Reflect.apply(r7, r8, []);
          if (!(r7 === r6)) {
            r8 = r4.windowName;
            r7 = r8.trim;
            r8 = Reflect.apply(r7, r8, []);
            r7 = r8.slice;
            r1 = r5[0];
            r0 = 0;
            r7 = Reflect.apply(r7, r8, [r0, r1]);
            r3.windowName = r7;
          }
        }
      }
      r7 = r4.windowLogo;
      if (!(r7 === r2)) {
        r7 = r4.windowLogo;
        r1 = null;
        if (!(r7 === r1)) {
          r8 = r4.windowLogo;
          r7 = r8.trim;
          r9 = Reflect.apply(r7, r8, []);
          r7 = r5[1];
          r5 = r7.test;
          r5 = Reflect.apply(r5, r7, [r9]);
          if (!(r5)) {
            r8 = new RegExp("^file:\\/\\/[^\\s]+$", "");
            r7 = r8.test;
            r5 = Reflect.apply(r7, r8, [r9]);
          }
          if (r5) {
            r7 = r4.windowLogo;
            r5 = r7.trim;
            r5 = Reflect.apply(r5, r7, []);
            r3.windowLogo = r5;
          }
        }
      }
      r5 = r4.openedFrom;
      if (!(r5 === r2)) {
        r5 = r4.openedFrom;
        if (!(r5 === r6)) {
          r4 = r4.openedFrom;
          r3.openedFrom = r4;
        }
      }
      return r3;
    }, env);
  }

  // F16749 · isRecord
  function make16749(env) {
    return H.capture(function isRecord(arg1) {
    }, env);
  }

  return make2424(void 0);
};

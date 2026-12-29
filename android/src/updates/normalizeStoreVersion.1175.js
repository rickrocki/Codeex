// Metro 1175 · normalizeStoreVersion
module.exports = function(H) {
  // F1176
  function make1176(env) {
    return H.capture(function module1175(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_normalizeStoreVersion = make8957(void 0);
      scope[2] = fn_normalizeStoreVersion;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.APP_STORE_LOOKUP_URL = void 0;
      exports.appStoreLookupUrl = make8958(scope);
      exports.appStoreUpdateDecision = make8960(scope);
      exports.normalizeStoreVersion = fn_normalizeStoreVersion;
      exports.parseStoreVersion = make8959(scope);
      exports.APP_STORE_LOOKUP_URL = "https://itunes.apple.com/lookup?id=6821681438";
      scope[3] = "https://itunes.apple.com/lookup?id=6821681438";
      return void 0;
    }, env);
  }

  // F8957 · normalizeStoreVersion
  function make8957(env) {
    return H.capture(function normalizeStoreVersion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r7 = void 0;
              r8 = void 0;
              if (!(typeof r1 === "string")) { block = 212; continue; }
              r0 = r1.trim;
              r1 = Reflect.apply(r0, r1, []);
              r0 = r1.split;
              r2 = ".";
              r0 = Reflect.apply(r0, r1, [r2]);
              r1 = r0.length;
              r4 = 0;
              if (r1 === r4) { block = 208; continue; }
              r1 = r0.length;
              r3 = 3;
              if (r1 > r3) { block = 208; continue; }
              r1 = [];
              r6 = r0;
              r5 = H.begin(r6);
              r0 = globalThis;
            case 81:
              handler = -1;
              r9 = r6;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r9 = r5;
              if (r9 === r7) { block = 168; continue; }
              handler = 161;
              r8 = r11;
              r10 = new RegExp("^(0|[1-9]\\d*)$", "");
              r9 = r10.test;
              r9 = Reflect.apply(r9, r10, [r11]);
              if (r9) { block = 135; continue; }
              handler = -1;
              r9 = r5;
              H.close(r9, false);
              r9 = null;
              return r9;
            case 135:
              handler = 161;
              r10 = r1.push;
              r11 = H.globalValue("Number");
              r9 = r8;
              r9 = Reflect.apply(r11, r7, [r9]);
              r9 = Reflect.apply(r10, r1, [r9]);
              block = 81; continue;
            case 161:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 168:
              handler = -1;
              r0 = r1.length;
              if (!(r0 < r3)) { block = 196; continue; }
            case 177:
              handler = -1;
              r0 = r1.push;
              r0 = Reflect.apply(r0, r1, [r4]);
              r0 = r1.length;
              if (r0 < r3) { block = 177; continue; }
            case 196:
              handler = -1;
              r0 = r1.join;
              r0 = Reflect.apply(r0, r1, [r2]);
              return r0;
            case 208:
              handler = -1;
              r0 = null;
              return r0;
            case 212:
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

  // F8958 · appStoreLookupUrl
  function make8958(env) {
    return H.capture(function appStoreLookupUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r6 = null;
      if (!(!(typeof r2 === "string"))) {
        r4 = new RegExp("^[A-Za-z]{2}$", "");
        r3 = r4.test;
        r1 = r2.trim;
        r1 = Reflect.apply(r1, r2, []);
        r1 = Reflect.apply(r3, r4, [r1]);
        r6 = null;
        if (r1) {
          r1 = r2.trim;
          r2 = Reflect.apply(r1, r2, []);
          r1 = r2.toUpperCase;
          r6 = Reflect.apply(r1, r2, []);
        }
      }
      r1 = env;
      r5 = r1[3];
      if (!(r6)) {
        r1 = r5;
      } else {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = "&country=";
        r2 = "";
        r1 = Reflect.apply(r4, r2, [r5, r3, r6]);
      }
      return r1;
    }, env);
  }

  // F8959 · parseStoreVersion
  function make8959(env) {
    return H.capture(function parseStoreVersion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r2 = r2.results;
          r3 = globalThis;
          r4 = H.globalValue("Array");
          r3 = r4.isArray;
          r3 = Reflect.apply(r3, r4, [r2]);
          if (r3) {
            r3 = r2.length;
            r0 = 0;
            if (!(r3 === r0)) {
              r2 = r2[0];
              if (r2) {
                if (!(!(typeof r2 === "object"))) {
                  r4 = r2.version;
                  if (!(!(typeof r4 === "string"))) {
                    r2 = env;
                    r3 = r4.trim;
                    r5 = Reflect.apply(r3, r4, []);
                    r2 = r2[2];
                    r1 = void 0;
                    r4 = Reflect.apply(r2, r1, [r5]);
                    r2 = null;
                    if (r4) {
                      r3 = {display: null, normalized: null};
                      r3.display = r5;
                      r3.normalized = r4;
                      r2 = r3;
                    }
                    return r2;
                  }
                  r1 = null;
                  return r1;
                }
              }
              r1 = null;
              return r1;
            }
          }
          r1 = null;
          return r1;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F8960 · appStoreUpdateDecision
  function make8960(env) {
    return H.capture(function appStoreUpdateDecision(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      r5 = r4.storeVersion;
      if (!(r5)) {
        r5 = {remind: false, writeBaseline: null};
        return r5;
      }
      r5 = env;
      r7 = r5[2];
      r6 = r4.ownStoreVersion;
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r6]);
      if (!(r6)) {
        r8 = {nativeBuild: null, storeVersion: null};
        r7 = r4.nativeBuild;
        r8.nativeBuild = r7;
        r7 = r4.storeVersion;
        r7 = r7.normalized;
        r8.storeVersion = r7;
        r7 = r4.baseline;
        if (!(r7)) {
          r7 = {remind: false, writeBaseline: null};
          r7.writeBaseline = r8;
          return r7;
        }
        r7 = r4.baseline;
        r9 = r7.nativeBuild;
        r7 = r4.nativeBuild;
        if (!(!(r9 === r7))) {
          r9 = r5[0];
          r7 = r5[1];
          r7 = r7[0];
          r7 = Reflect.apply(r9, r1, [r7]);
          r10 = r7.compareVersions;
          r7 = r4.storeVersion;
          r9 = r7.normalized;
          r7 = r4.baseline;
          r7 = r7.storeVersion;
          r7 = Reflect.apply(r10, r1, [r9, r7]);
          r9 = globalThis;
          r10 = H.globalValue("Number");
          r9 = r10.isNaN;
          r9 = Reflect.apply(r9, r10, [r7]);
          r2 = !r9;
          if (!(r9)) {
            r0 = 0;
            r2 = r7 > r0;
          }
          r7 = {remind: null, writeBaseline: null};
          r7.remind = r2;
          return r7;
        }
        r7 = {remind: false, writeBaseline: null};
        r7.writeBaseline = r8;
        return r7;
      }
      r7 = r5[0];
      r5 = r5[1];
      r5 = r5[0];
      r5 = Reflect.apply(r7, r1, [r5]);
      r5 = r5.compareVersions;
      r4 = r4.storeVersion;
      r4 = r4.normalized;
      r4 = Reflect.apply(r5, r1, [r4, r6]);
      r5 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isNaN;
      r5 = Reflect.apply(r5, r6, [r4]);
      r1 = !r5;
      if (!(r5)) {
        r0 = 0;
        r1 = r4 > r0;
      }
      r4 = {remind: null, writeBaseline: null};
      r4.remind = r1;
      return r4;
    }, env);
  }

  return make1176(void 0);
};

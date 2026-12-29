// Metro 1911 · originNameOfSlug
module.exports = function(H) {
  // F1912
  function make1912(env) {
    return H.capture(function module1911(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.originNameOfSlug = make13528(void 0);
      exports.pageOriginOfManifest = make13526(scope);
      exports.pageOriginOfRecord = make13527(scope);
      exports.parsePageOrigin = make13525(scope);
      const value2 = new RegExp("^[a-z0-9][a-z0-9-]{0,38}[a-z0-9]$", "");
      scope[0] = value2;
      const value3 = new RegExp("^https:\\/\\/([a-z0-9][a-z0-9-]{0,38}[a-z0-9])\\.dsh\\.local\\/$", "i");
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F13525 · parsePageOrigin
  function make13525(env) {
    return H.capture(function parsePageOrigin(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r5 = Reflect.apply(r2, r3, []);
        r2 = "";
        if (!(r5 === r2)) {
          r2 = r5.length;
          r0 = 64;
          if (!(r2 > r0)) {
            r2 = env;
            r4 = r2[1];
            r3 = r4.exec;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (!(r3)) {
              r1 = null;
              return r1;
            }
            r4 = r3[1];
            r3 = r4.toLowerCase;
            r5 = Reflect.apply(r3, r4, []);
            r3 = r2[0];
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r5]);
            if (!(r2)) {
              r1 = null;
              return r1;
            }
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r4 = r2.concat;
            r3 = ".dsh.local/";
            r2 = "https://";
            r2 = Reflect.apply(r4, r2, [r5, r3]);
            return r2;
          }
        }
        r1 = null;
        return r1;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F13526 · pageOriginOfManifest
  function make13526(env) {
    return H.capture(function pageOriginOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      if (!(!(typeof r3 === "object"))) {
        r1 = null;
        if (!(r3 === r1)) {
          r4 = globalThis;
          r6 = H.globalValue("Array");
          r5 = r6.isArray;
          r5 = Reflect.apply(r5, r6, [r3]);
          if (!(r5)) {
            r6 = r3.pageOrigin;
            r3 = null;
            if (!(!(typeof r6 === "string"))) {
              r5 = r6.trim;
              r8 = Reflect.apply(r5, r6, []);
              r5 = "";
              r3 = null;
              if (!(r8 === r5)) {
                r5 = r8.length;
                r0 = 64;
                r2 = r5 > r0;
                r3 = null;
                if (!(r2)) {
                  r5 = env;
                  r7 = r5[1];
                  r6 = r7.exec;
                  r6 = Reflect.apply(r6, r7, [r8]);
                  r3 = null;
                  if (r6) {
                    r7 = r6[1];
                    r6 = r7.toLowerCase;
                    r7 = Reflect.apply(r6, r7, []);
                    r6 = r5[0];
                    r5 = r6.test;
                    r5 = Reflect.apply(r5, r6, [r7]);
                    r3 = null;
                    if (r5) {
                      r4 = H.globalValue("HermesInternal");
                      r6 = r4.concat;
                      r5 = ".dsh.local/";
                      r4 = "https://";
                      r3 = Reflect.apply(r6, r4, [r7, r5]);
                    }
                  }
                }
              }
            }
            return r3;
          }
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F13527 · pageOriginOfRecord
  function make13527(env) {
    return H.capture(function pageOriginOfRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r3 = null;
      if (!(!(typeof r5 === "string"))) {
        r4 = r5.trim;
        r7 = Reflect.apply(r4, r5, []);
        r4 = "";
        r3 = null;
        if (!(r7 === r4)) {
          r4 = r7.length;
          r0 = 64;
          r2 = r4 > r0;
          r3 = null;
          if (!(r2)) {
            r4 = env;
            r6 = r4[1];
            r5 = r6.exec;
            r5 = Reflect.apply(r5, r6, [r7]);
            r3 = null;
            if (r5) {
              r6 = r5[1];
              r5 = r6.toLowerCase;
              r7 = Reflect.apply(r5, r6, []);
              r5 = r4[0];
              r4 = r5.test;
              r4 = Reflect.apply(r4, r5, [r7]);
              r3 = null;
              if (r4) {
                r4 = globalThis;
                r4 = H.globalValue("HermesInternal");
                r6 = r4.concat;
                r5 = ".dsh.local/";
                r4 = "https://";
                r3 = Reflect.apply(r6, r4, [r7, r5]);
              }
            }
          }
        }
      }
      return r3;
    }, env);
  }

  // F13528 · originNameOfSlug
  function make13528(env) {
    return H.capture(function originNameOfSlug(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = globalThis;
      r4 = H.globalValue("String");
      r2 = void 0;
      r3 = arg1;
      r4 = Reflect.apply(r4, r2, [r3]);
      r3 = r4.toLowerCase;
      r5 = Reflect.apply(r3, r4, []);
      r4 = r5.replace;
      r6 = "-";
      r3 = new RegExp("[^a-z0-9-]+", "g");
      r5 = Reflect.apply(r4, r5, [r3, r6]);
      r4 = r5.replace;
      r3 = new RegExp("-+", "g");
      r6 = Reflect.apply(r4, r5, [r3, r6]);
      r4 = r6.replace;
      r5 = "";
      r3 = new RegExp("^-+|-+$", "g");
      r4 = Reflect.apply(r4, r6, [r3, r5]);
      r3 = r4.slice;
      r0 = 40;
      r1 = 0;
      r6 = Reflect.apply(r3, r4, [r1, r0]);
      r4 = r6.replace;
      r3 = new RegExp("-+$", "g");
      r4 = Reflect.apply(r4, r6, [r3, r5]);
      r3 = "extension";
      if (!(r4 === r5)) {
        r3 = r4;
      }
      return r3;
    }, env);
  }

  return make1912(void 0);
};

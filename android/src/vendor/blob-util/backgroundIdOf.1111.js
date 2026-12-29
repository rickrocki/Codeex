// Metro 1111 · backgroundIdOf
module.exports = function(H) {
  // F1112
  function make1112(env) {
    return H.capture(function module1111(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.backgroundIdOf = make8248(scope);
      exports.invalidBackground = make8249(void 0);
      const value2 = new RegExp("^[A-Za-z0-9._-]{1,100}$", "");
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F8248 · backgroundIdOf
  function make8248(env) {
    return H.capture(function backgroundIdOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r0 = void 0;
      if (!(r5 === r0)) {
        r2 = null;
        if (!(r5 === r2)) {
          r1 = false;
          if (!(r5 === r1)) {
            r4 = arg2;
            r1 = true;
            if (!(r5 === r1)) {
              if (!(!(typeof r5 === "object"))) {
                r3 = globalThis;
                r6 = H.globalValue("Array");
                r3 = r6.isArray;
                r3 = Reflect.apply(r3, r6, [r5]);
                if (!(r3)) {
                  r3 = r5.id;
                  if (!(r3 === r0)) {
                    r3 = r5.id;
                    if (!(r3 === r2)) {
                      r3 = r5.id;
                      if (!(!(typeof r3 === "string"))) {
                        r3 = env;
                        r7 = r3[0];
                        r6 = r7.test;
                        r3 = r5.id;
                        r3 = Reflect.apply(r6, r7, [r3]);
                        if (r3) {
                          r3 = {id: null};
                          r5 = r5.id;
                          r3.id = r5;
                          return r3;
                        }
                      }
                      r3 = {id: "", error: "`background.id` is 1 to 100 letters, digits, \".\", \"_\" or \"-\""};
                      return r3;
                    }
                  }
                  r3 = {id: null};
                  r5 = Reflect.apply(r4, r0, []);
                  r3.id = r5;
                  return r3;
                }
              }
              r3 = {id: "", error: "`background` is true or {id}"};
              return r3;
            }
            r3 = {id: null};
            r4 = Reflect.apply(r4, r0, []);
            r3.id = r4;
            return r3;
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F8249 · invalidBackground
  function make8249(env) {
    return H.capture(function invalidBackground(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = globalThis;
            r5 = H.globalValue("String");
            r1 = void 0;
            r3 = arg1;
            r5 = Reflect.apply(r5, r1, [r3]);
            r3 = r5.toUpperCase;
            r5 = Reflect.apply(r3, r5, []);
            r3 = "GET";
            if (!(r5 === r3)) { block = 343; continue; }
            r7 = arg4;
            r6 = new RegExp("^https?:\\/\\/", "i");
            r5 = r6.test;
            r3 = H.globalValue("String");
            r3 = Reflect.apply(r3, r1, [r7]);
            r3 = Reflect.apply(r5, r6, [r3]);
            if (r3) { block = 90; continue; }
            r3 = "A background download needs an http or https URL";
            return r3;
          case 90:
            r3 = arg2;
            r6 = r3.customCACerts;
            r7 = H.globalValue("Array");
            r5 = r7.isArray;
            r5 = Reflect.apply(r5, r7, [r6]);
            if (!r5) { block = 131; continue; }
            r6 = r6.length;
            r0 = 0;
            r5 = r6 > r0;
          case 131:
            if (r5) { block = 335; continue; }
            r5 = r3.pinnedHosts;
            r6 = H.globalValue("Array");
            r4 = r6.isArray;
            r4 = Reflect.apply(r4, r6, [r5]);
            if (!r4) { block = 173; continue; }
            r5 = r5.length;
            r0 = 0;
            r4 = r5 > r0;
          case 173:
            if (r4) { block = 335; continue; }
            r4 = r3.trusty;
            if (r4) { block = 327; continue; }
            r4 = r3.path;
            if (!(typeof r4 === "string")) { block = 319; continue; }
            r4 = r3.path;
            r5 = "";
            if (r4 === r5) { block = 319; continue; }
            r4 = arg3;
            if (r4 === r1) { block = 236; continue; }
            r1 = null;
            if (r4 === r1) { block = 236; continue; }
            if (!(r4 === r5)) { block = 311; continue; }
          case 236:
            r4 = r3.transformFile;
            if (r4) { block = 303; continue; }
            r4 = r3.addAndroidDownloads;
            if (r4) { block = 295; continue; }
            r4 = r3.overwrite;
            r1 = false;
            if (r4 === r1) { block = 287; continue; }
            r3 = r3.resumable;
            if (r3) { block = 279; continue; }
            r1 = null;
            return r1;
          case 279:
            r3 = "A background download continues by itself; `resumable` cannot be used";
            return r3;
          case 287:
            r3 = "A background download replaces the file at `path`; `overwrite: false` cannot be used";
            return r3;
          case 295:
            r3 = "A background download is not also an android.downloadManager download";
            return r3;
          case 303:
            r3 = "A background download cannot run the file transformer";
            return r3;
          case 311:
            r3 = "A background download takes no request body";
            return r3;
          case 319:
            r3 = "A background download needs `path`";
            return r3;
          case 327:
            r3 = "A background download is checked against the system certificate store; `trusty` cannot be used";
            return r3;
          case 335:
            r3 = "A background download is checked against the system certificate store; `customCACerts` and `pinnedHosts` cannot be used";
            return r3;
          case 343:
            r3 = "A background download needs a GET request";
            return r3;
        }
      }
    }, env);
  }

  return make1112(void 0);
};

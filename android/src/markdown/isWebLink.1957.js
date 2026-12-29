// Metro 1957 · isWebLink
module.exports = function(H) {
  // F1958
  function make1958(env) {
    return H.capture(function module1957(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make13736(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isWebLink = make13738(void 0);
      exports.localFilePathOf = make13737(scope);
      const value2 = new RegExp("^[a-z][a-z0-9+.-]*:", "i");
      scope[0] = value2;
      const value3 = new RegExp("\\.[a-z0-9]{1,8}$", "i");
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F13736 · decodePath
  function make13736(env) {
    return H.capture(function decodePath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              handler = 20;
              r1 = globalThis;
              r2 = H.globalValue("decodeURIComponent");
              r1 = void 0;
              r1 = Reflect.apply(r2, r1, [r0]);
              handler = -1;
              return r1;
            case 20:
              handler = -1;
              r1 = caught;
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

  // F13737 · localFilePathOf
  function make13737(env) {
    return H.capture(function localFilePathOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = r4.trim;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r4.length;
      r0 = 2;
      r6 = r4;
      if (!(!(r3 >= r0))) {
        r5 = r4.startsWith;
        r3 = "<";
        r3 = Reflect.apply(r5, r4, [r3]);
        r6 = r4;
        if (r3) {
          r5 = r4.endsWith;
          r3 = ">";
          r3 = Reflect.apply(r5, r4, [r3]);
          r6 = r4;
          if (r3) {
            r3 = r4.slice;
            r1 = -1;
            r0 = 1;
            r4 = Reflect.apply(r3, r4, [r0, r1]);
            r3 = r4.trim;
            r6 = Reflect.apply(r3, r4, []);
          }
        }
      }
      if (!(r6)) {
        r2 = null;
        return r2;
      }
      r4 = r6.startsWith;
      r3 = "#";
      r3 = Reflect.apply(r4, r6, [r3]);
      if (!(r3)) {
        r4 = r6.startsWith;
        r3 = "//";
        r3 = Reflect.apply(r4, r6, [r3]);
        if (!(r3)) {
          r4 = new RegExp("^www\\.", "i");
          r3 = r4.test;
          r3 = Reflect.apply(r3, r4, [r6]);
          if (!(r3)) {
            r4 = env;
            r5 = new RegExp("^file:\\/\\/", "i");
            r3 = r5.test;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (!(r3)) {
              r5 = new RegExp("^[a-z]:[\\\\/]", "i");
              r3 = r5.test;
              r3 = Reflect.apply(r3, r5, [r6]);
              if (!(r3)) {
                r5 = r4[0];
                r3 = r5.test;
                r3 = Reflect.apply(r3, r5, [r6]);
                if (!(r3)) {
                  r3 = r6.startsWith;
                  r5 = "/";
                  r3 = Reflect.apply(r3, r6, [r5]);
                  if (!(r3)) {
                    r3 = r6.includes;
                    r3 = Reflect.apply(r3, r6, [r5]);
                    if (!(r3)) {
                      r5 = r6.includes;
                      r3 = "\\";
                      r3 = Reflect.apply(r5, r6, [r3]);
                      if (!(r3)) {
                        r5 = r4[1];
                        r3 = r5.test;
                        r5 = Reflect.apply(r3, r5, [r6]);
                        r3 = null;
                        if (r5) {
                          r3 = r6;
                        }
                        return r3;
                      }
                    }
                    r3 = r4[2];
                    r2 = void 0;
                    r3 = Reflect.apply(r3, r2, [r6]);
                    return r3;
                  }
                  r3 = r4[2];
                  r2 = void 0;
                  r3 = Reflect.apply(r3, r2, [r6]);
                  return r3;
                }
                r2 = null;
                return r2;
              }
              return r6;
            }
            r5 = r6.slice;
            r3 = "file://";
            r3 = r3.length;
            r5 = Reflect.apply(r5, r6, [r3]);
            r6 = r5.startsWith;
            r3 = "/";
            r6 = Reflect.apply(r6, r5, [r3]);
            r3 = null;
            if (r6) {
              r4 = r4[2];
              r2 = void 0;
              r3 = Reflect.apply(r4, r2, [r5]);
            }
            return r3;
          }
          r2 = null;
          return r2;
        }
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F13738 · isWebLink
  function make13738(env) {
    return H.capture(function isWebLink(arg1) {
      const value = new RegExp("^(https?:\\/\\/|www\\.)", "i");
      const get_test = value.test;
      const get_trim = arg1.trim;
      const value2 = Reflect.apply(get_trim, arg1, []);
      return Reflect.apply(get_test, value, [value2]);
    }, env);
  }

  return make1958(void 0);
};

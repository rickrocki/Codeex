// Metro 2383 · repoAddress
module.exports = function(H) {
  // F2384
  function make2384(env) {
    return H.capture(function module2383(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.repoAddress = make16519(scope);
      const value2 = new RegExp("\\/+$", "");
      scope[0] = value2;
      const value3 = new RegExp("\\.git$", "i");
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F16519 · repoAddress
  function make16519(env) {
    return H.capture(function repoAddress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg2;
      if (!(r4)) {
        r2 = arg1;
        if (!(r2)) {
          r2 = "";
        }
        r1 = r2.trim;
        r2 = Reflect.apply(r1, r2, []);
        if (!(r2)) {
          r1 = {text: "", url: null};
          return r1;
        }
        r3 = env;
        r1 = r2.replace;
        r5 = r3[0];
        r7 = "";
        r2 = Reflect.apply(r1, r2, [r5, r7]);
        r1 = r2.replace;
        r3 = r3[1];
        r10 = Reflect.apply(r1, r2, [r3, r7]);
        r2 = new RegExp("^(?:[a-z][a-z0-9+.-]*):\\/\\/([^/]+)\\/?(.+)$", "i");
        r1 = r2.exec;
        r1 = Reflect.apply(r1, r2, [r10]);
        if (!(r1)) {
          r6 = new RegExp("^(?:[^@/\\s]+@)?([^:/\\s]+\\.[^:/\\s]+):(.+)$", "");
          r2 = r6.exec;
          r2 = Reflect.apply(r2, r6, [r10]);
          if (!(r2)) {
            r8 = new RegExp("^[^/\\s.]+\\.[^/\\s]+\\/\\S+", "");
            r6 = r8.test;
            r8 = Reflect.apply(r6, r8, [r10]);
            r6 = {text: null, url: null};
            r6.text = r10;
            if (!(r8)) {
              return r6;
            }
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r9 = r8.concat;
            r8 = "https://";
            r8 = Reflect.apply(r9, r8, [r10]);
            r6.url = r8;
            return r6;
          }
          r10 = r2[1];
          r6 = r2[2];
          r2 = r6.replace;
          r6 = Reflect.apply(r2, r6, [r5, r7]);
          r2 = r6.replace;
          r9 = Reflect.apply(r2, r6, [r3, r7]);
          r6 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r8 = r2.concat;
          r2 = "/";
          r9 = Reflect.apply(r8, r7, [r10, r2, r9]);
          r2 = {text: null, url: null};
          r2.text = r9;
          r6 = H.globalValue("HermesInternal");
          r8 = r6.concat;
          r6 = "https://";
          r6 = Reflect.apply(r8, r6, [r9]);
          r2.url = r6;
          return r2;
        }
        r6 = r1[1];
        r2 = r6.includes;
        r11 = "@";
        r2 = Reflect.apply(r2, r6, [r11]);
        r9 = r1[1];
        if (!(r2)) {
          r6 = r9;
        } else {
          r8 = r9.slice;
          r10 = r1[1];
          r2 = r10.lastIndexOf;
          r2 = Reflect.apply(r2, r10, [r11]);
          r0 = 1;
          r2 = r2 + r0;
          r6 = Reflect.apply(r8, r9, [r2]);
        }
        r2 = r1[2];
        r1 = r2.replace;
        r2 = Reflect.apply(r1, r2, [r5, r7]);
        r1 = r2.replace;
        r5 = Reflect.apply(r1, r2, [r3, r7]);
        r2 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r1 = "/";
        r5 = Reflect.apply(r3, r7, [r6, r1, r5]);
        r1 = {text: null, url: null};
        r1.text = r5;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "https://";
        r2 = Reflect.apply(r3, r2, [r5]);
        r1.url = r2;
        return r1;
      }
      r2 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r1 = "github.com/";
      r4 = Reflect.apply(r3, r1, [r4]);
      r1 = {text: null, url: null};
      r1.text = r4;
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "https://";
      r2 = Reflect.apply(r3, r2, [r4]);
      r1.url = r2;
      return r1;
    }, env);
  }

  return make2384(void 0);
};

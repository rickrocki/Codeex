// Metro 2105 · ANDROID_DATABASE_PATH
module.exports = function(H) {
  // F2106
  function make2106(env) {
    return H.capture(function module2105(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = H.scope(env);
      r7 = metroRequire;
      r1[0] = r7;
      r2 = exports;
      r1[1] = r2;
      r4 = dependencies;
      r1[2] = r4;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r8, r9, [r2, r6, r3]);
      r3 = {IOS_DOCUMENT_PATH: true, IOS_LIBRARY_PATH: true, ANDROID_DATABASE_PATH: true, ANDROID_FILES_PATH: true, ANDROID_EXTERNAL_FILES_PATH: true, Storage: true};
      r1[3] = r3;
      r0 = void 0;
      r2.ANDROID_DATABASE_PATH = r0;
      r2.ANDROID_EXTERNAL_FILES_PATH = r0;
      r2.ANDROID_FILES_PATH = r0;
      r2.IOS_DOCUMENT_PATH = r0;
      r2.IOS_LIBRARY_PATH = r0;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = {enumerable: true, get: null};
      r3 = make14726(r1);
      r6.get = r3;
      r3 = "Storage";
      r3 = Reflect.apply(r8, r9, [r2, r3, r6]);
      r3 = r4[1];
      r3 = Reflect.apply(r7, r0, [r3]);
      r6 = H.globalValue("Object");
      r5 = r6.keys;
      r4 = r4[2];
      r4 = Reflect.apply(r7, r0, [r4]);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.forEach;
      r1 = make14727(r1);
      r1 = Reflect.apply(r4, r5, [r1]);
      r1 = r3.NativeModules;
      r1 = r1.OPSQLite;
      r1 = r1.getConstants;
      r3 = r3.NativeModules;
      r3 = r3.OPSQLite;
      if (!(r1)) {
        r6 = r3;
      } else {
        r1 = r3.getConstants;
        r6 = Reflect.apply(r1, r3, []);
      }
      r1 = r6.IOS_DOCUMENT_PATH;
      r3 = r6.IOS_LIBRARY_PATH;
      r4 = r6.ANDROID_DATABASE_PATH;
      r5 = r6.ANDROID_FILES_PATH;
      r6 = r6.ANDROID_EXTERNAL_FILES_PATH;
      r2.ANDROID_EXTERNAL_FILES_PATH = r6;
      r2.ANDROID_FILES_PATH = r5;
      r2.ANDROID_DATABASE_PATH = r4;
      r2.IOS_LIBRARY_PATH = r3;
      r2.IOS_DOCUMENT_PATH = r1;
      return r0;
    }, env);
  }

  // F14726 · get
  function make14726(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.Storage;
    }, env);
  }

  // F14727
  function make14727(env) {
    return H.capture(function fn14727(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make25465(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F25465 · get
  function make25465(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[2];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make2106(void 0);
};

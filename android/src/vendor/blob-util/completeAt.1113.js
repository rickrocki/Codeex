// Metro 1113 · completeAt
module.exports = function(H) {
  // F1114
  function make1114(env) {
    return H.capture(function module1113(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.completeAt = make8262(void 0);
      exports.continuesAt = make8261(void 0);
      exports.invalidResumable = make8259(void 0);
      exports.validatorOf = make8260(void 0);
      return void 0;
    }, env);
  }

  // F8259 · invalidResumable
  function make8259(env) {
    return H.capture(function invalidResumable(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = globalThis;
            r3 = H.globalValue("String");
            r0 = void 0;
            r2 = arg1;
            r3 = Reflect.apply(r3, r0, [r2]);
            r2 = r3.toUpperCase;
            r3 = Reflect.apply(r2, r3, []);
            r2 = "GET";
            if (!(r3 === r2)) { block = 170; continue; }
            r2 = arg2;
            r3 = r2.path;
            if (!(typeof r3 === "string")) { block = 162; continue; }
            r4 = r2.path;
            r3 = "";
            if (r4 === r3) { block = 162; continue; }
            r4 = r2.overwrite;
            r1 = false;
            if (r4 === r1) { block = 154; continue; }
            r4 = r2.transformFile;
            if (r4) { block = 146; continue; }
            r4 = r2.addAndroidDownloads;
            if (r4) { block = 138; continue; }
            r2 = r2.IOSBackgroundTask;
            if (r2) { block = 138; continue; }
            r2 = arg3;
            if (r2 === r0) { block = 126; continue; }
            r0 = null;
            if (r2 === r0) { block = 126; continue; }
            if (!(r2 === r3)) { block = 130; continue; }
          case 126:
            r0 = null;
            return r0;
          case 130:
            r2 = "`resumable` takes no request body";
            return r2;
          case 138:
            r2 = "`resumable` downloads are not run by the DownloadManager or an iOS background session";
            return r2;
          case 146:
            r2 = "`resumable` cannot run the file transformer";
            return r2;
          case 154:
            r2 = "`resumable` cannot append to an existing file (`overwrite: false`)";
            return r2;
          case 162:
            r2 = "`resumable` needs `path`";
            return r2;
          case 170:
            r2 = "`resumable` needs a GET request";
            return r2;
        }
      }
    }, env);
  }

  // F8260 · validatorOf
  function make8260(env) {
    return H.capture(function validatorOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r2 = H.scope(env);
      r3 = "etag";
      r2[0] = r3;
      r3 = null;
      if (r6) {
        r5 = globalThis;
        r7 = H.globalValue("Object");
        r4 = r7.keys;
        r7 = Reflect.apply(r4, r7, [r6]);
        r4 = r7.find;
        r2 = make21318(r2);
        r4 = Reflect.apply(r4, r7, [r2]);
        r1 = void 0;
        r2 = null;
        if (!(r4 === r1)) {
          r5 = H.globalValue("String");
          r4 = r6[r4];
          r2 = Reflect.apply(r5, r1, [r4]);
        }
        r3 = r2;
      }
      if (r3) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
        r2 = "";
        if (!(r4 === r2)) {
          r5 = new RegExp("^W\\/", "i");
          r4 = r5.test;
          r2 = r3.trim;
          r2 = Reflect.apply(r2, r3, []);
          r2 = Reflect.apply(r4, r5, [r2]);
          if (!(r2)) {
            r2 = r3.trim;
            r2 = Reflect.apply(r2, r3, []);
            return r2;
          }
        }
      }
      r2 = H.scope(env);
      r3 = "last-modified";
      r2[0] = r3;
      r4 = null;
      if (r6) {
        r5 = globalThis;
        r7 = H.globalValue("Object");
        r3 = r7.keys;
        r7 = Reflect.apply(r3, r7, [r6]);
        r3 = r7.find;
        r2 = make21318(r2);
        r3 = Reflect.apply(r3, r7, [r2]);
        r1 = void 0;
        r2 = null;
        if (!(r3 === r1)) {
          r5 = H.globalValue("String");
          r3 = r6[r3];
          r2 = Reflect.apply(r5, r1, [r3]);
        }
        r4 = r2;
      }
      r2 = null;
      if (r4) {
        r3 = r4.trim;
        r5 = Reflect.apply(r3, r4, []);
        r3 = "";
        r2 = null;
        if (!(r5 === r3)) {
          r3 = r4.trim;
          r2 = Reflect.apply(r3, r4, []);
        }
      }
      return r2;
    }, env);
  }

  // F8261 · continuesAt
  function make8261(env) {
    return H.capture(function continuesAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = H.scope(env);
      r3 = "content-range";
      r2[0] = r3;
      r0 = null;
      r6 = null;
      if (r5) {
        r4 = globalThis;
        r7 = H.globalValue("Object");
        r3 = r7.keys;
        r7 = Reflect.apply(r3, r7, [r5]);
        r3 = r7.find;
        r2 = make21318(r2);
        r3 = Reflect.apply(r3, r7, [r2]);
        r1 = void 0;
        r2 = null;
        if (!(r3 === r1)) {
          r4 = H.globalValue("String");
          r3 = r5[r3];
          r2 = Reflect.apply(r4, r1, [r3]);
        }
        r6 = r2;
      }
      r2 = null;
      if (r6) {
        r5 = new RegExp("^bytes\\s+(\\d+)-", "i");
        r4 = r5.exec;
        r3 = r6.trim;
        r3 = Reflect.apply(r3, r6, []);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      r0 = r2 !== r0;
      if (r0) {
        r3 = arg2;
        r4 = globalThis;
        r4 = H.globalValue("Number");
        r2 = r2[1];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r0 = r2 === r3;
      }
      return r0;
    }, env);
  }

  // F8262 · completeAt
  function make8262(env) {
    return H.capture(function completeAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = H.scope(env);
      r3 = "content-range";
      r2[0] = r3;
      r0 = null;
      r6 = null;
      if (r5) {
        r4 = globalThis;
        r7 = H.globalValue("Object");
        r3 = r7.keys;
        r7 = Reflect.apply(r3, r7, [r5]);
        r3 = r7.find;
        r2 = make21318(r2);
        r3 = Reflect.apply(r3, r7, [r2]);
        r1 = void 0;
        r2 = null;
        if (!(r3 === r1)) {
          r4 = H.globalValue("String");
          r3 = r5[r3];
          r2 = Reflect.apply(r4, r1, [r3]);
        }
        r6 = r2;
      }
      r2 = null;
      if (r6) {
        r5 = new RegExp("^bytes \\*\\/(\\d+)$", "i");
        r4 = r5.exec;
        r3 = r6.trim;
        r3 = Reflect.apply(r3, r6, []);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      r0 = r2 !== r0;
      if (r0) {
        r3 = arg2;
        r4 = globalThis;
        r4 = H.globalValue("Number");
        r2 = r2[1];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r0 = r2 === r3;
      }
      return r0;
    }, env);
  }

  // F21318
  function make21318(env) {
    return H.capture(function fn21318(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const value2 = env[0];
      return value === value2;
    }, env);
  }

  return make1114(void 0);
};

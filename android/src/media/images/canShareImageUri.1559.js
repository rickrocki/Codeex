// Metro 1559 · canShareImageUri
module.exports = function(H) {
  // F1560
  function make1560(env) {
    return H.capture(function module1559(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make11335(scope);
      scope[8] = make11336(scope);
      scope[9] = make11339(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canShareImageUri = make11337(scope);
      exports.shareImageUri = make11338(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "dsh-share-out";
      const value8 = new RegExp("^data:image\\/", "i");
      scope[6] = value8;
      scope[7] = 0;
      return void 0;
    }, env);
  }

  // F11335 · shareDir
  function make11335(env) {
    return H.capture(function shareDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_CacheDir = get_dirs.CacheDir;
      const value2 = env[4];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_CacheDir, "/", value2]);
    }, env);
  }

  // F11336 · uniqueCopyName
  function make11336(env) {
    return H.capture(function uniqueCopyName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r1 = r3[7];
      r0 = 1;
      r0 = r1 + r0;
      r3[7] = r0;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[3];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r4 = r2.fileNameFor;
      r2 = arg1;
      r5 = Reflect.apply(r4, r1, [r2]);
      r4 = r5.lastIndexOf;
      r2 = ".";
      r4 = Reflect.apply(r4, r5, [r2]);
      r0 = 0;
      r8 = r5;
      if (!(!(r4 > r0))) {
        r2 = r5.slice;
        r8 = Reflect.apply(r2, r5, [r0, r4]);
      }
      r1 = r4 > r0;
      r7 = "";
      r6 = r7;
      if (r1) {
        r2 = r5.slice;
        r6 = Reflect.apply(r2, r5, [r4]);
      }
      r2 = globalThis;
      r5 = H.globalValue("Date");
      r4 = r5.now;
      r5 = Reflect.apply(r4, r5, []);
      r4 = r5.toString;
      r0 = 36;
      r11 = Reflect.apply(r4, r5, [r0]);
      r1 = r3[7];
      r3 = r1.toString;
      r10 = Reflect.apply(r3, r1, [r0]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r12 = "-";
      r14 = r7;
      r13 = r8;
      r9 = r6;
      r2 = Reflect.apply(r3, r14, [r13, r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  // F11337 · canShareImageUri
  function make11337(env) {
    return H.capture(function canShareImageUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[0];
      r1 = r2[1];
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.canShareFileToOtherApp;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        r0 = false;
        return r0;
      }
      r4 = arg1;
      if (!(r4)) {
        r0 = false;
        return r0;
      }
      r3 = r4.startsWith;
      r1 = "file://";
      r1 = Reflect.apply(r3, r4, [r1]);
      if (!(r1)) {
        r5 = r4.startsWith;
        r3 = "/";
        r1 = Reflect.apply(r5, r4, [r3]);
      }
      if (!(r1)) {
        r3 = r2[6];
        r2 = r3.test;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F11338 · shareImageUri
  function make11338(env) {
    return H.capture(function shareImageUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F11339 · _shareImageUri
  function make11339(env) {
    return H.capture(function _shareImageUri() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23111(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F23111
  function make23111(env) {
    return H.capture(function fn23111(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32001(scope));
    }, env);
  }

  // F32001 · ?anon_0_
  function make32001(env) {
    return H.capture(function fn32001(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1061; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1024; continue; }
              handler = 1013;
              r2 = r4;
              r1[4] = r4;
              r8 = r1[3];
              r5 = 0;
              if (r5 === r8) { block = 593; continue; }
              r5 = 1;
              if (r5 === r8) { block = 538; continue; }
              if (r4 === r8) { block = 289; continue; }
              if (r6 === r8) { block = 253; continue; }
              r7 = 4;
              if (r7 === r8) { block = 145; continue; }
              if (r3 === r5) { block = 136; continue; }
              if (r3 === r4) { block = 117; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 117:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 136:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 145:
              handler = 1013;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.shareFileToOtherApp;
              r7 = r7[2];
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 5;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 225:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 244:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 253:
              handler = 1013;
              if (r3 === r5) { block = 280; continue; }
              if (!(r3 === r4)) { block = 370; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 280:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 289:
              handler = 1013;
              if (r3 === r5) { block = 529; continue; }
              if (r3 === r4) { block = 510; continue; }
              if (r0) { block = 370; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.mkdir;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 370:
              handler = 1013;
              r7 = r1[1];
              r8 = r1[2];
              r13 = r7[1];
              r11 = r8[8];
              r9 = r7[0];
              r10 = r9.mimeType;
              r9 = void 0;
              r12 = Reflect.apply(r11, r9, [r10]);
              r9 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r11 = r9.concat;
              r10 = "/";
              r9 = "";
              r9 = Reflect.apply(r11, r9, [r13, r10, r12]);
              r7[2] = r9;
              r8 = r8[3];
              r8 = r8.default;
              r11 = r8.fs;
              r10 = r11.writeFile;
              r9 = r7[2];
              r7 = r7[0];
              r8 = r7.base64;
              r7 = "base64";
              r8 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 510:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 529:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 538:
              handler = 1013;
              if (r3 === r5) { block = 584; continue; }
              if (r3 === r4) { block = 565; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 565:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 584:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 593:
              handler = 1013;
              r5 = 1;
              if (r3 === r5) { block = 1004; continue; }
              if (r3 === r4) { block = 985; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = r1[0];
              r8 = void 0;
              r10[0] = r8;
              r10[1] = r8;
              r10[2] = r8;
              if (r9) { block = 692; continue; }
              r12 = r7[0];
              r11 = r7[1];
              r11 = r11[5];
              r11 = Reflect.apply(r12, r8, [r11]);
              r13 = r11.LocalizedError;
              r12 = void 0;
              r18 = "nativeErr.shareOut.badPath";
              r19 = r12;
              r11 = Reflect.construct(r13, [r18]);
              r11 = H.isObject(r11) ? r11 : r12;
              throw r11;
            case 692:
              handler = 1013;
              r12 = r9.startsWith;
              r11 = "file://";
              r11 = Reflect.apply(r12, r9, [r11]);
              if (r11) { block = 930; continue; }
              r12 = r9.startsWith;
              r11 = "/";
              r11 = Reflect.apply(r12, r9, [r11]);
              if (r11) { block = 930; continue; }
              r12 = r7[6];
              r11 = r12.test;
              r13 = Reflect.apply(r11, r12, [r9]);
              r12 = r7[0];
              r11 = r7[1];
              if (r13) { block = 795; continue; }
              r13 = r11[5];
              r13 = Reflect.apply(r12, r8, [r13]);
              r15 = r13.LocalizedError;
              r14 = void 0;
              r18 = "nativeErr.shareOut.badPath";
              r19 = r14;
              r13 = Reflect.construct(r15, [r18]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 795:
              handler = 1013;
              r11 = r11[3];
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r11.splitDataUri;
              r11 = Reflect.apply(r11, r8, [r9]);
              r10[0] = r11;
              if (r11) { block = 866; continue; }
              r12 = r7[0];
              r11 = r7[1];
              r11 = r11[5];
              r11 = Reflect.apply(r12, r8, [r11]);
              r13 = r11.LocalizedError;
              r12 = void 0;
              r18 = "nativeErr.shareOut.badPath";
              r19 = r12;
              r11 = Reflect.construct(r13, [r18]);
              r11 = H.isObject(r11) ? r11 : r12;
              throw r11;
            case 866:
              handler = 1013;
              r11 = r7[5];
              r12 = Reflect.apply(r11, r8, []);
              r10[1] = r12;
              r10 = r7[3];
              r10 = r10.default;
              r11 = r10.fs;
              r10 = r11.isDir;
              r11 = Reflect.apply(r10, r11, [r12]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 930:
              handler = 1013;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.shareFileToOtherApp;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 985:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1004:
              handler = 1013;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1013:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1024:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1059; continue; }
              if (r3 === r4) { block = 1047; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1047:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1059:
              handler = -1;
              throw r0;
            case 1061:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1560(void 0);
};

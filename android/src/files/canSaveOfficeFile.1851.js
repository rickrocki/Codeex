// Metro 1851 · canSaveOfficeFile
module.exports = function(H) {
  // F1852
  function make1852(env) {
    return H.capture(function module1851(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make12902(scope);
      scope[6] = make12905(void 0);
      scope[7] = make12907(scope);
      scope[8] = make12909(scope);
      scope[9] = make12911(scope);
      scope[10] = make12913(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canSaveOfficeFile = make12903(scope);
      exports.canShareOfficeFile = make12904(scope);
      exports.clearOfficeShareCopies = make12912(scope);
      exports.officeShareCopyBytes = make12910(scope);
      exports.saveOfficeFile = make12906(scope);
      exports.shareOfficeFile = make12908(scope);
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
      return void 0;
    }, env);
  }

  // F12902 · shareDir
  function make12902(env) {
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

  // F12903 · canSaveOfficeFile
  function make12903(env) {
    return H.capture(function canSaveOfficeFile() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_canSaveLocalFiles = value4.canSaveLocalFiles;
      return get_canSaveLocalFiles();
    }, env);
  }

  // F12904 · canShareOfficeFile
  function make12904(env) {
    return H.capture(function canShareOfficeFile() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_canShareFileToOtherApp = value4.canShareFileToOtherApp;
      return get_canShareFileToOtherApp();
    }, env);
  }

  // F12905 · shareCopyName
  function make12905(env) {
    return H.capture(function shareCopyName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r0 = r1.trim;
      r3 = Reflect.apply(r0, r1, []);
      r2 = r3.replace;
      r1 = "_";
      r0 = new RegExp("[\\\\/:*?\"<>|\\u0000-\\u001f]", "g");
      r0 = Reflect.apply(r2, r3, [r0, r1]);
      if (!(r0)) {
        r0 = "document";
      }
      return r0;
    }, env);
  }

  // F12906 · saveOfficeFile
  function make12906(env) {
    return H.capture(function saveOfficeFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F12907 · _saveOfficeFile
  function make12907(env) {
    return H.capture(function _saveOfficeFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24062(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F12908 · shareOfficeFile
  function make12908(env) {
    return H.capture(function shareOfficeFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F12909 · _shareOfficeFile
  function make12909(env) {
    return H.capture(function _shareOfficeFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24063(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F12910 · officeShareCopyBytes
  function make12910(env) {
    return H.capture(function officeShareCopyBytes() {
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

  // F12911 · _officeShareCopyBytes
  function make12911(env) {
    return H.capture(function _officeShareCopyBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24064(r4);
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

  // F12912 · clearOfficeShareCopies
  function make12912(env) {
    return H.capture(function clearOfficeShareCopies() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F12913 · _clearOfficeShareCopies
  function make12913(env) {
    return H.capture(function _clearOfficeShareCopies() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24065(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F24062
  function make24062(env) {
    return H.capture(function fn24062(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32500(scope));
    }, env);
  }

  // F24063
  function make24063(env) {
    return H.capture(function fn24063(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32501(scope));
    }, env);
  }

  // F24064
  function make24064(env) {
    return H.capture(function fn24064() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32502(scope));
    }, env);
  }

  // F24065
  function make24065(env) {
    return H.capture(function fn24065() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32503(scope));
    }, env);
  }

  // F32500 · ?anon_0_
  function make32500(env) {
    return H.capture(function fn32500(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 752; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r11 = 0;
              r5 = 1;
              r10 = void 0;
              r9 = env.p;
              r8 = 4;
              if (r6 === r7) { block = 718; continue; }
            case 52:
              handler = 690;
              r2 = r4;
              r1[7] = r4;
              r6 = r1[6];
              if (r11 === r6) { block = 514; continue; }
              if (r5 === r6) { block = 226; continue; }
              if (r4 === r6) { block = 220; continue; }
              if (r7 === r6) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 119; continue; }
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 119:
              handler = 690;
              r1[5] = r11;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 142:
              handler = 690;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 151:
              handler = 690;
              if (r3 === r5) { block = 211; continue; }
              if (r3 === r4) { block = 192; continue; }
              r12 = r1[1];
              r6 = r1[2];
              r12 = Reflect.apply(r6, r10, [r12, r0]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 192:
              handler = 690;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 211:
              handler = 690;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 220:
              handler = 690;
              r1[5] = r11;
              block = 274; continue;
            case 226:
              handler = 690;
              if (r3 === r5) { block = 505; continue; }
              if (r3 === r4) { block = 486; continue; }
              r6 = r1[4];
              r12 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r12, r10, [r6]);
              r6 = r6.canSaveLocalFilesFromPath;
              r6 = Reflect.apply(r6, r10, []);
              if (r6) { block = 393; continue; }
            case 274:
              handler = 690;
              r6 = r1[3];
              r12 = r1[4];
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.saveLocalFile;
              r1[2] = r13;
              r13 = r6[0];
              r13 = r13.fileName;
              r1[1] = r13;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[5];
              r12 = Reflect.apply(r13, r10, [r12]);
              r12 = r12.readCacheBase64;
              r6 = r6[0];
              r6 = r6.stream;
              r6 = r6.path;
              r12 = Reflect.apply(r12, r10, [r6]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 393:
              handler = 690;
              r6 = r1[3];
              r12 = r1[4];
              r1[5] = r5;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[3];
              r12 = Reflect.apply(r13, r10, [r12]);
              r13 = r12.saveLocalFileFromPath;
              r12 = r6[0];
              r12 = r12.fileName;
              r6 = r6[0];
              r6 = r6.stream;
              r6 = r6.path;
              r12 = Reflect.apply(r13, r10, [r12, r6]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 486:
              handler = 690;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 505:
              handler = 690;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 514:
              handler = 690;
              if (r3 === r5) { block = 681; continue; }
              if (r3 === r4) { block = 662; continue; }
              r1[4] = r9;
              r12 = H.scope(null);
              r1[3] = r12;
              r6 = r1[0];
              r12[0] = r6;
              r12 = r6.stream;
              if (r12) { block = 619; continue; }
              r13 = r9[0];
              r12 = r9[1];
              r12 = r12[3];
              r12 = Reflect.apply(r13, r10, [r12]);
              r14 = r12.saveLocalFile;
              r13 = r6.fileName;
              r12 = r6.base64;
              r13 = Reflect.apply(r14, r10, [r13, r12]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 619:
              handler = 690;
              r12 = r6.stream;
              r6 = r12.complete;
              r12 = Reflect.apply(r6, r12, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 662:
              handler = 690;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 681:
              handler = 690;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 690:
              handler = -1;
              r6 = caught;
              r12 = r1[5];
              if (r11 === r12) { block = 709; continue; }
              r1[6] = r4;
              block = 52; continue;
            case 709:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 718:
              handler = -1;
              if (r3 === r5) { block = 750; continue; }
              if (r3 === r4) { block = 738; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 738:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 750:
              handler = -1;
              throw r0;
            case 752:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32501 · ?anon_0_
  function make32501(env) {
    return H.capture(function fn32501(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 980; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 943; continue; }
              handler = 932;
              r2 = r4;
              r1[4] = r4;
              r8 = r1[3];
              r5 = 0;
              if (r5 === r8) { block = 736; continue; }
              r5 = 1;
              if (r5 === r8) { block = 609; continue; }
              if (r4 === r8) { block = 357; continue; }
              if (r6 === r8) { block = 302; continue; }
              r7 = 4;
              if (r7 === r8) { block = 263; continue; }
              r7 = 5;
              if (r7 === r8) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 127; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 127:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 146:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 155:
              handler = 932;
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 235; continue; }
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
              r7 = 6;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 235:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 254:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 263:
              handler = 932;
              if (r3 === r5) { block = 293; continue; }
              if (!(r3 === r4)) { block = 441; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 293:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 302:
              handler = 932;
              if (r3 === r5) { block = 348; continue; }
              if (r3 === r4) { block = 329; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 329:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 348:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 357:
              handler = 932;
              if (r3 === r5) { block = 600; continue; }
              if (r3 === r4) { block = 581; continue; }
              if (r0) { block = 441; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.mkdir;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 441:
              handler = 932;
              r7 = r1[1];
              r8 = r1[2];
              r13 = r7[1];
              r11 = r8[6];
              r9 = r7[0];
              r10 = r9.fileName;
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
              r7 = 5;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 581:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 600:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 609:
              handler = 932;
              if (r3 === r5) { block = 727; continue; }
              if (r3 === r4) { block = 708; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.shareFileToOtherApp;
              r8 = r7[0];
              r8 = r8.stream;
              r8 = r8.path;
              r7 = r7[0];
              r7 = r7.fileName;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 708:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 727:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 736:
              handler = 932;
              r5 = 1;
              if (r3 === r5) { block = 923; continue; }
              if (r3 === r4) { block = 904; continue; }
              r8 = env.p;
              r1[2] = r8;
              r9 = H.scope(null);
              r1[1] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r11 = void 0;
              r9[1] = r11;
              r9[2] = r11;
              r10 = r7.stream;
              if (r10) { block = 861; continue; }
              r10 = r8[5];
              r10 = Reflect.apply(r10, r11, []);
              r9[1] = r10;
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.isDir;
              r9 = Reflect.apply(r8, r9, [r10]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 861:
              handler = 932;
              r8 = r7.stream;
              r7 = r8.complete;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 904:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 923:
              handler = 932;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 932:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 943:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 978; continue; }
              if (r3 === r4) { block = 966; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 966:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 978:
              handler = -1;
              throw r0;
            case 980:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32502 · ?anon_0_
  function make32502(env) {
    return H.capture(function fn32502() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 746; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 4;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = globalThis;
              r10 = "/";
              r9 = "";
              r8 = 5;
              if (r16 === r7) { block = 712; continue; }
            case 65:
              handler = 651;
              r2 = r4;
              r1[7] = r4;
              r16 = r1[6];
              if (r14 === r16) { block = 510; continue; }
              if (r5 === r16) { block = 487; continue; }
              if (r4 === r16) { block = 262; continue; }
              if (r7 === r16) { block = 242; continue; }
              if (r15 === r16) { block = 232; continue; }
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 193; continue; }
              r16 = r1[2];
              r16[4] = r0;
              r17 = r16[4];
              if (!r17) { block = 187; continue; }
              r18 = H.globalValue("Number");
              r17 = r18.isFinite;
              r16 = r16[4];
              r16 = r16.size;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (!r16) { block = 187; continue; }
              r17 = r1[2];
              r18 = r17[2];
              r16 = r17[4];
              r16 = r16.size;
              r16 = r18 + r16;
              r17[2] = r16;
            case 187:
              handler = 651;
              r1[5] = r4;
              block = 236; continue;
            case 193:
              handler = 651;
              r1[5] = r14;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 223:
              handler = 651;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 232:
              handler = 651;
              r1[5] = r4;
            case 236:
              handler = 651;
              r1[5] = r14;
              block = 314; continue;
            case 242:
              handler = 651;
              r16 = r1[4];
              r6 = r16;
              r1[5] = r14;
              r17 = r1[0];
              H.close(r17, true);
              throw r16;
            case 262:
              handler = 651;
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 455; continue; }
              r16 = r1[2];
              r16[1] = r0;
              r1[5] = r14;
              r16[2] = r14;
              r16 = r16[1];
              r1[1] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[1] = r17;
              r1[0] = r16;
            case 314:
              handler = 651;
              r17 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[0] = r16;
              if (r16 === r12) { block = 428; continue; }
              r16 = r1[2];
              r16[3] = r17;
              r17 = r1[3];
              r1[5] = r7;
              r17 = r17[3];
              r17 = r17.default;
              r18 = r17.fs;
              r17 = r18.stat;
              r20 = r16[0];
              r19 = r16[3];
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r9, [r20, r10, r19]);
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 428:
              handler = 651;
              r16 = r1[2];
              r17 = r16[2];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 455:
              handler = 651;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 478:
              handler = 651;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 487:
              handler = 651;
              r1[5] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: 0, done: true};
              return r16;
            case 510:
              handler = 651;
              if (r3 === r5) { block = 642; continue; }
              if (r3 === r4) { block = 623; continue; }
              r1[3] = r13;
              r16 = H.scope(null);
              r1[2] = r16;
              r16[0] = r12;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r16[4] = r12;
              r17 = r13[5];
              r18 = Reflect.apply(r17, r12, []);
              r16[0] = r18;
              r1[5] = r5;
              r16 = r13[3];
              r16 = r16.default;
              r17 = r16.fs;
              r16 = r17.ls;
              r17 = Reflect.apply(r16, r17, [r18]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 623:
              handler = 651;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 642:
              handler = 651;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 651:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[5];
              if (r14 === r16) { block = 703; continue; }
              if (r5 === r16) { block = 694; continue; }
              if (r4 === r16) { block = 685; continue; }
              r1[6] = r15;
              block = 65; continue;
            case 685:
              handler = -1;
              r1[6] = r7;
              block = 65; continue;
            case 694:
              handler = -1;
              r1[6] = r5;
              block = 65; continue;
            case 703:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 712:
              handler = -1;
              if (r3 === r5) { block = 744; continue; }
              if (r3 === r4) { block = 732; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 732:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 744:
              handler = -1;
              throw r0;
            case 746:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32503 · ?anon_0_
  function make32503(env) {
    return H.capture(function fn32503() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 438; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 404; continue; }
            case 49:
              handler = 376;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 254; continue; }
              if (r5 === r6) { block = 231; continue; }
              if (r4 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (!(r3 === r4)) { block = 129; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 118:
              handler = 376;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 199; continue; }
              if (r0) { block = 135; continue; }
            case 129:
              handler = 376;
              r1[2] = r10;
              block = 235; continue;
            case 135:
              handler = 376;
              r6 = r1[0];
              r11 = r1[1];
              r11 = r11[3];
              r11 = r11.default;
              r12 = r11.fs;
              r11 = r12.unlink;
              r6 = r6[0];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 199:
              handler = 376;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 222:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 231:
              handler = 376;
              r1[2] = r10;
            case 235:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 376;
              if (r3 === r5) { block = 367; continue; }
              if (r3 === r4) { block = 348; continue; }
              r1[1] = r9;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r8;
              r1[2] = r5;
              r11 = r9[5];
              r12 = Reflect.apply(r11, r8, []);
              r6[0] = r12;
              r6 = r9[3];
              r6 = r6.default;
              r11 = r6.fs;
              r6 = r11.exists;
              r11 = Reflect.apply(r6, r11, [r12]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 348:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 367:
              handler = 376;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 376:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 395; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 395:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 404:
              handler = -1;
              if (r3 === r5) { block = 436; continue; }
              if (r3 === r4) { block = 424; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 424:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 436:
              handler = -1;
              throw r0;
            case 438:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1852(void 0);
};

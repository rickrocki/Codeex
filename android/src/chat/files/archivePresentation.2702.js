// Metro 2702 · archivePresentation
module.exports = function(H) {
  // F2703
  function make2703(env) {
    return H.capture(function module2702(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_archivePresentation = make17974(void 0);
      scope[4] = fn_archivePresentation;
      const fn_archiveFileName = make17975(void 0);
      scope[5] = fn_archiveFileName;
      scope[6] = make17977(scope);
      scope[7] = make17978(scope);
      scope[8] = make17979(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.archiveFileName = fn_archiveFileName;
      exports.archivePresentation = fn_archivePresentation;
      exports.archiveRoute = void 0;
      exports.downloadArtifactArchive = make17976(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {endpoint: null, body: null};
      const value6 = dependencies[2];
      const imported3 = metroRequire(value6);
      const get_PATH = imported3.PATH;
      const get_sessionArchive = get_PATH.sessionArchive;
      value5.endpoint = get_sessionArchive;
      value5.body = make17980(scope);
      exports.archiveRoute = value5;
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F17974 · archivePresentation
  function make17974(env) {
    return H.capture(function archivePresentation(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "archive:", [arg1]);
    }, env);
  }

  // F17975 · archiveFileName
  function make17975(env) {
    return H.capture(function archiveFileName() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arguments[0];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r5 = Reflect.apply(r2, r3, []);
      }
      r2 = globalThis;
      r3 = H.globalValue("Date");
      r4 = void 0;
      r10 = r4;
      r9 = r5;
      r3 = Reflect.construct(r3, [r9]);
      r7 = H.isObject(r3) ? r3 : r4;
      r3 = r7.getFullYear;
      r3 = Reflect.apply(r3, r7, []);
      r5 = [];
      r5[0] = r3;
      r4 = H.globalValue("String");
      r3 = r7.getMonth;
      r3 = Reflect.apply(r3, r7, []);
      r0 = 1;
      r3 = r3 + r0;
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = r4.padStart;
      r6 = "0";
      r0 = 2;
      r3 = Reflect.apply(r3, r4, [r0, r6]);
      r5[1] = r3;
      r4 = H.globalValue("String");
      r3 = r7.getDate;
      r3 = Reflect.apply(r3, r7, []);
      r4 = Reflect.apply(r4, r1, [r3]);
      r3 = r4.padStart;
      r3 = Reflect.apply(r3, r4, [r0, r6]);
      r5[2] = r3;
      r4 = r5.join;
      r3 = "";
      r5 = Reflect.apply(r4, r5, [r3]);
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = ".zip";
      r2 = "dsh-artifacts-";
      r2 = Reflect.apply(r4, r2, [r5, r3]);
      return r2;
    }, env);
  }

  // F17976 · downloadArtifactArchive
  function make17976(env) {
    return H.capture(function downloadArtifactArchive(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F17977 · _downloadArtifactArchive
  function make17977(env) {
    return H.capture(function _downloadArtifactArchive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28490(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F17978 · handOff
  function make17978(env) {
    return H.capture(function handOff(arg1, arg2, arg3, arg4) {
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

  // F17979 · _handOff
  function make17979(env) {
    return H.capture(function _handOff() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28491(r4);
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

  // F17980 · body
  function make17980(env) {
    return H.capture(function body(arg1, arg2) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_archiveRequestOf = value4.archiveRequestOf;
      const value5 = get_archiveRequestOf(arg1, arg2);
      return Reflect.apply(get_stringify, global_JSON, [value5]);
    }, env);
  }

  // F28490
  function make28490(env) {
    return H.capture(function fn28490(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make34835(scope));
    }, env);
  }

  // F28491
  function make28491(env) {
    return H.capture(function fn28491(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make34836(scope));
    }, env);
  }

  // F34835 · ?anon_0_
  function make34835(env) {
    return H.capture(function fn34835(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1010; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 973; continue; }
              handler = 962;
              r2 = r4;
              r1[9] = r4;
              r7 = r1[8];
              r13 = 0;
              if (r13 === r7) { block = 407; continue; }
              r5 = 1;
              if (r5 === r7) { block = 352; continue; }
              if (r4 === r7) { block = 243; continue; }
              if (r6 === r7) { block = 135; continue; }
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 107:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 126:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 135:
              handler = 962;
              if (r3 === r5) { block = 234; continue; }
              if (r3 === r4) { block = 215; continue; }
              if (!r0) { block = 698; continue; }
              r7 = r1[6];
              r8 = r1[7];
              r12 = r8[7];
              r28 = r7[6];
              r8 = r7[5];
              r27 = r8.name;
              r26 = r7[3];
              r25 = r7[4];
              r29 = void 0;
              r8 = Reflect.apply(r12, r29, [r28, r27, r26, r25]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 215:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 234:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 243:
              handler = 962;
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 324; continue; }
              r7 = r1[6];
              r8 = r1[7];
              r7[7] = r0;
              r12 = r8[7];
              r28 = r7[7];
              r8 = r7[5];
              r27 = r8.name;
              r26 = r7[3];
              r25 = r7[4];
              r29 = void 0;
              r8 = Reflect.apply(r12, r29, [r28, r27, r26, r25]);
              r7 = 4;
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 324:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 343:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 352:
              handler = 962;
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 379; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 379:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 398:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 407:
              handler = 962;
              r7 = 1;
              if (r3 === r7) { block = 953; continue; }
              if (r3 === r4) { block = 934; continue; }
              r5 = env.p;
              r1[7] = r5;
              r11 = H.scope(null);
              r1[6] = r11;
              r8 = r1[0];
              r11[0] = r8;
              r14 = r1[1];
              r11[1] = r14;
              r15 = r1[2];
              r8 = r1[3];
              r11[2] = r8;
              r9 = r1[4];
              r11[3] = r9;
              r12 = r1[5];
              r11[4] = r12;
              r8 = void 0;
              r11[5] = r8;
              r11[6] = r8;
              r11[7] = r8;
              r10 = null;
              r16 = r12 == r10;
              r10 = void 0;
              if (r16) { block = 516; continue; }
              r10 = r12.aborted;
            case 516:
              handler = 962;
              if (r10) { block = 894; continue; }
              r12 = r15.filter;
              r10 = make37754(r8);
              r12 = Reflect.apply(r12, r15, [r10]);
              r10 = r12.length;
              if (r10 === r13) { block = 860; continue; }
              r13 = r5[0];
              r10 = r5[1];
              r10 = r10[3];
              r10 = Reflect.apply(r13, r8, [r10]);
              r10 = r10.archiveToken;
              r12 = Reflect.apply(r10, r8, [r12, r9]);
              r10 = {presentation: null, path: null, name: null, kind: "archive"};
              r13 = r5[4];
              r13 = Reflect.apply(r13, r8, [r12]);
              r10.presentation = r13;
              r10.path = r12;
              r12 = r5[5];
              r12 = Reflect.apply(r12, r8, []);
              r10.name = r12;
              r11[5] = r10;
              r13 = r5[0];
              r12 = r5[1];
              r12 = r12[5];
              r12 = Reflect.apply(r13, r8, [r12]);
              r13 = r12.deliverableCacheKey;
              r12 = r10.presentation;
              r10 = r10.path;
              r12 = Reflect.apply(r13, r8, [r14, r12, r10]);
              r13 = r5[0];
              r10 = r5[1];
              r10 = r10[6];
              r10 = Reflect.apply(r13, r8, [r10]);
              r10 = r10.cachedEntry;
              r10 = Reflect.apply(r10, r8, [r12]);
              r11[6] = r10;
              if (!(r10 === r8)) { block = 800; continue; }
            case 698:
              handler = 962;
              r11 = r1[6];
              r12 = r1[7];
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[7];
              r20 = void 0;
              r13 = Reflect.apply(r14, r20, [r13]);
              r19 = r13.fetchDeliverableFile;
              r28 = r11[0];
              r27 = r11[1];
              r26 = r11[5];
              r25 = r11[2];
              r24 = r11[3];
              r22 = r12[3];
              r21 = r11[4];
              r23 = make37755(r20);
              r29 = void 0;
              r12 = Reflect.apply(r19, r29, [r28, r27, r26, r25, r24, r23, r22, r21]);
              r1[8] = r4;
              r11 = 1;
              r2 = r11;
              r1[9] = r11;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 800:
              handler = 962;
              r12 = r5[0];
              r11 = r5[1];
              r11 = r11[6];
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r11.existsLocally;
              r10 = r10.path;
              r10 = Reflect.apply(r11, r8, [r10]);
              r1[8] = r6;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r10;
              return r7;
            case 860:
              handler = 962;
              r7 = globalThis;
              r10 = H.globalValue("Error");
              r7 = "artifacts.error.emptySelection";
              r28 = Reflect.apply(r9, r8, [r7]);
              r9 = void 0;
              r29 = r9;
              r7 = Reflect.construct(r10, [r28]);
              r7 = H.isObject(r7) ? r7 : r9;
              throw r7;
            case 894:
              handler = 962;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[4];
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = r5.DeliverableCancelledError;
              r7 = void 0;
              r29 = r7;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 934:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 953:
              handler = 962;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 962:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 973:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1008; continue; }
              if (r3 === r4) { block = 996; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 996:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1008:
              handler = -1;
              throw r0;
            case 1010:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34836 · ?anon_0_
  function make34836(env) {
    return H.capture(function fn34836(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 566; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 529; continue; }
              handler = 518;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 192; continue; }
              r5 = 1;
              if (r5 === r7) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 101; continue; }
              r7 = r1[4];
              r8 = r7[0];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 101:
              handler = 518;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 120:
              handler = 518;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 129:
              handler = 518;
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 164; continue; }
              r5 = r1[4];
              r7 = r5[0];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 164:
              handler = 518;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 183:
              handler = 518;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 192:
              handler = 518;
              r9 = 1;
              if (r3 === r9) { block = 509; continue; }
              if (r3 === r4) { block = 490; continue; }
              r5 = H.scope(null);
              r1[4] = r5;
              r10 = r1[0];
              r5[0] = r10;
              r13 = r1[1];
              r12 = r1[2];
              r5 = r1[3];
              r7 = null;
              r7 = r5 == r7;
              r8 = void 0;
              r11 = void 0;
              if (r7) { block = 258; continue; }
              r11 = r5.aborted;
            case 258:
              handler = 518;
              r5 = env.p;
              r7 = r5[0];
              r5 = r5[1];
              if (r11) { block = 458; continue; }
              r11 = r5[8];
              r11 = Reflect.apply(r7, r8, [r11]);
              r11 = r11.canShareFileToOtherApp;
              r11 = Reflect.apply(r11, r8, []);
              if (r11) { block = 406; continue; }
              r11 = r5[9];
              r11 = Reflect.apply(r7, r8, [r11]);
              r11 = r11.canSaveLocalFilesFromPath;
              r11 = Reflect.apply(r11, r8, []);
              if (r11) { block = 353; continue; }
              r11 = globalThis;
              r14 = H.globalValue("Error");
              r11 = "artifacts.error.needsUpdate";
              r16 = Reflect.apply(r12, r8, [r11]);
              r12 = void 0;
              r17 = r12;
              r11 = Reflect.construct(r14, [r16]);
              r11 = H.isObject(r11) ? r11 : r12;
              throw r11;
            case 353:
              handler = 518;
              r11 = r5[9];
              r11 = Reflect.apply(r7, r8, [r11]);
              r12 = r11.saveLocalFileFromPath;
              r11 = r10.path;
              r12 = Reflect.apply(r12, r8, [r13, r11]);
              r1[5] = r4;
              r2 = r9;
              r1[6] = r9;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 406:
              handler = 518;
              r11 = r5[8];
              r11 = Reflect.apply(r7, r8, [r11]);
              r11 = r11.shareFileToOtherApp;
              r10 = r10.path;
              r10 = Reflect.apply(r11, r8, [r10]);
              r1[5] = r9;
              r2 = r9;
              r1[6] = r9;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 458:
              handler = 518;
              r5 = r5[4];
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = r5.DeliverableCancelledError;
              r7 = void 0;
              r17 = r7;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 490:
              handler = 518;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 509:
              handler = 518;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 518:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 529:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 564; continue; }
              if (r3 === r4) { block = 552; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 552:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 564:
              handler = -1;
              throw r0;
            case 566:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F37754
  function make37754(env) {
    return H.capture(function fn37754(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r3 = r2.path;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r2.path;
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F37755
  function make37755(env) {
    return H.capture(function fn37755() {
      return void 0;
    }, env);
  }

  return make2703(void 0);
};

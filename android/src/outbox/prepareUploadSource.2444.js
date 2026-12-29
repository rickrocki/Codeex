// Metro 2444 · prepareUploadSource
module.exports = function(H) {
  // F2445
  function make2445(env) {
    return H.capture(function module2444(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make16907(scope);
      scope[10] = make16908(scope);
      scope[11] = make16909(scope);
      scope[12] = make16910(scope);
      scope[13] = make16913(scope);
      scope[14] = make16915(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.UPLOAD_SOURCE_TTL_MS = void 0;
      exports.prepareUploadSource = make16911(scope);
      exports.pruneUploadSources = make16914(scope);
      exports.releaseUploadSource = make16912(scope);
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
      exports.UPLOAD_SOURCE_TTL_MS = 604800000;
      scope[4] = 604800000;
      scope[5] = "source-";
      const value8 = new RegExp("@part-(\\d+)-\\d+$", "");
      scope[6] = value8;
      const global_Map = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[7] = value10;
      scope[8] = 0;
      return void 0;
    }, env);
  }

  // F16907 · sourceDir
  function make16907(env) {
    return H.capture(function sourceDir() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_DocumentDir, "/dsh-upload-sources"]);
    }, env);
  }

  // F16908 · sourcePath
  function make16908(env) {
    return H.capture(function sourcePath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arg1;
      if (!(r3)) {
        r1 = globalThis;
        r4 = H.globalValue("Error");
        r2 = void 0;
        r11 = "Missing upload transferId";
        r12 = r2;
        r1 = Reflect.construct(r4, [r11]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r2 = env;
      r1 = r2[3];
      r1 = r1.default;
      r1 = r1.fs;
      r1 = r1.dirs;
      r7 = r1.DocumentDir;
      r1 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "/dsh-upload-sources";
      r6 = "";
      r5 = Reflect.apply(r5, r6, [r7, r4]);
      r9 = r2[5];
      r2 = H.globalValue("encodeURIComponent");
      r0 = void 0;
      r8 = Reflect.apply(r2, r0, [r3]);
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r10 = "/";
      r12 = r6;
      r11 = r5;
      r1 = Reflect.apply(r2, r12, [r11, r10, r9, r8]);
      return r1;
    }, env);
  }

  // F16909 · copySource
  function make16909(env) {
    return H.capture(function copySource(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F16910 · _copySource
  function make16910(env) {
    return H.capture(function _copySource() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27330(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F16911 · prepareUploadSource
  function make16911(env) {
    return H.capture(function prepareUploadSource(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arg1;
      if (!(r5)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r12 = "Missing upload transferId";
        r13 = r2;
        r1 = Reflect.construct(r3, [r12]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r3 = env;
      r2 = H.scope(env);
      r1 = r3[3];
      r1 = r1.default;
      r1 = r1.fs;
      r1 = r1.dirs;
      r7 = r1.DocumentDir;
      r1 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r6 = r4.concat;
      r4 = "/dsh-upload-sources";
      r8 = "";
      r7 = Reflect.apply(r6, r8, [r7, r4]);
      r10 = r3[5];
      r4 = H.globalValue("encodeURIComponent");
      r0 = void 0;
      r9 = Reflect.apply(r4, r0, [r5]);
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r11 = "/";
      r13 = r8;
      r12 = r7;
      r5 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
      r2[0] = r5;
      r4 = r3[7];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      if (!(r1)) {
        r6 = arg2;
        r3 = r3[11];
        r6 = Reflect.apply(r3, r0, [r5, r6]);
        r3 = r6.finally;
        r2 = make27331(r2);
        r2 = Reflect.apply(r3, r6, [r2]);
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F16912 · releaseUploadSource
  function make16912(env) {
    return H.capture(function releaseUploadSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F16913 · _releaseUploadSource
  function make16913(env) {
    return H.capture(function _releaseUploadSource() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27332(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F16914 · pruneUploadSources
  function make16914(env) {
    return H.capture(function pruneUploadSources(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F16915 · _pruneUploadSources
  function make16915(env) {
    return H.capture(function _pruneUploadSources() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27333(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F27330
  function make27330(env) {
    return H.capture(function fn27330(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make34227(scope));
    }, env);
  }

  // F27331
  function make27331(env) {
    return H.capture(function fn27331() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F27332
  function make27332(env) {
    return H.capture(function fn27332(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make34228(scope));
    }, env);
  }

  // F27333
  function make27333(env) {
    return H.capture(function fn27333(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make34229(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F34227 · ?anon_0_
  function make34227(env) {
    return H.capture(function fn34227(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1169; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r20 = 5;
              r5 = 1;
              r19 = 0;
              r18 = env.p;
              r17 = void 0;
              r16 = 4;
              r15 = globalThis;
              r14 = "-";
              r13 = "@part-";
              r12 = "";
              r11 = 6;
              r10 = 8;
              r9 = 7;
              r8 = 9;
              if (r21 === r7) { block = 1135; continue; }
            case 83:
              handler = 1074;
              r2 = r4;
              r1[7] = r4;
              r21 = r1[6];
              if (r19 === r21) { block = 948; continue; }
              if (r5 === r21) { block = 811; continue; }
              if (r4 === r21) { block = 629; continue; }
              if (r7 === r21) { block = 550; continue; }
              if (r16 === r21) { block = 504; continue; }
              if (r20 === r21) { block = 490; continue; }
              if (r11 === r21) { block = 381; continue; }
              if (r9 === r21) { block = 310; continue; }
              if (r10 === r21) { block = 194; continue; }
              if (r3 === r5) { block = 185; continue; }
              if (!(r3 === r4)) { block = 205; continue; }
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 185:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 194:
              handler = 1074;
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 278; continue; }
              if (r0) { block = 214; continue; }
            case 205:
              handler = 1074;
              r1[5] = r19;
              block = 494; continue;
            case 214:
              handler = 1074;
              r21 = r1[2];
              r22 = r1[3];
              r22 = r22[3];
              r22 = r22.default;
              r23 = r22.fs;
              r22 = r23.unlink;
              r21 = r21[3];
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 278:
              handler = 1074;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 301:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 310:
              handler = 1074;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 349; continue; }
              r21 = r1[2];
              r22 = r21[0];
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 349:
              handler = 1074;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 372:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 381:
              handler = 1074;
              if (r3 === r5) { block = 481; continue; }
              if (r3 === r4) { block = 458; continue; }
              r21 = r1[2];
              r22 = r1[3];
              r22 = r22[3];
              r22 = r22.default;
              r24 = r22.fs;
              r23 = r24.mv;
              r22 = r21[3];
              r21 = r21[0];
              r22 = Reflect.apply(r23, r24, [r22, r21]);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 458:
              handler = 1074;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 481:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 490:
              handler = 1074;
              r1[5] = r19;
            case 494:
              handler = 1074;
              r21 = r1[2];
              r21 = r21[4];
              throw r21;
            case 504:
              handler = 1074;
              if (r3 === r5) { block = 541; continue; }
              if (r3 === r4) { block = 518; continue; }
              r1[5] = r19;
              block = 633; continue;
            case 518:
              handler = 1074;
              r1[5] = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 541:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 550:
              handler = 1074;
              r21 = r1[2];
              r22 = r1[4];
              r6 = r22;
              r21[4] = r22;
              r22 = r1[3];
              r1[5] = r7;
              r22 = r22[3];
              r22 = r22.default;
              r23 = r22.fs;
              r22 = r23.exists;
              r21 = r21[3];
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[6] = r10;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 629:
              handler = 1074;
              r1[5] = r19;
            case 633:
              handler = 1074;
              r22 = r1[2];
              r21 = r1[3];
              r24 = r21[0];
              r23 = r21[1];
              r23 = r23[3];
              r23 = Reflect.apply(r24, r17, [r23]);
              r24 = r23.localPathOf;
              r23 = r22[1];
              r23 = Reflect.apply(r24, r17, [r23]);
              r22[2] = r23;
              r30 = r22[0];
              r24 = H.globalValue("Date");
              r23 = r24.now;
              r28 = Reflect.apply(r23, r24, []);
              r23 = r21[8];
              r23 = H.inc(r23);
              r21[8] = r23;
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r31 = r12;
              r29 = r13;
              r27 = r14;
              r26 = r23;
              r21 = Reflect.apply(r21, r31, [r30, r29, r28, r27, r26]);
              r22[3] = r21;
              r21 = r1[2];
              r22 = r1[3];
              r1[5] = r4;
              r22 = r22[3];
              r22 = r22.default;
              r24 = r22.fs;
              r23 = r24.cp;
              r22 = r21[2];
              r21 = r21[3];
              r22 = Reflect.apply(r23, r24, [r22, r21]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 811:
              handler = 1074;
              if (r3 === r5) { block = 939; continue; }
              if (r3 === r4) { block = 920; continue; }
              if (r0) { block = 893; continue; }
              r21 = r1[3];
              r1[5] = r5;
              r22 = r21[3];
              r22 = r22.default;
              r23 = r22.fs;
              r22 = r23.mkdir;
              r21 = r21[9];
              r21 = Reflect.apply(r21, r17, []);
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[6] = r16;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 893:
              handler = 1074;
              r21 = r1[2];
              r22 = r21[0];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 920:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 939:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 948:
              handler = 1074;
              if (r3 === r5) { block = 1065; continue; }
              if (r3 === r4) { block = 1046; continue; }
              r1[3] = r18;
              r21 = H.scope(null);
              r1[2] = r21;
              r23 = r1[0];
              r21[0] = r23;
              r22 = r1[1];
              r21[1] = r22;
              r21[2] = r17;
              r21[3] = r17;
              r21 = r18[3];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.exists;
              r22 = Reflect.apply(r21, r22, [r23]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1046:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1065:
              handler = 1074;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1074:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[4] = r21;
              r21 = r1[5];
              if (r19 === r21) { block = 1126; continue; }
              if (r5 === r21) { block = 1117; continue; }
              if (r4 === r21) { block = 1108; continue; }
              r1[6] = r20;
              block = 83; continue;
            case 1108:
              handler = -1;
              r1[6] = r7;
              block = 83; continue;
            case 1117:
              handler = -1;
              r1[6] = r4;
              block = 83; continue;
            case 1126:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1135:
              handler = -1;
              if (r3 === r5) { block = 1167; continue; }
              if (r3 === r4) { block = 1155; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1155:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1167:
              handler = -1;
              throw r0;
            case 1169:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34228 · ?anon_0_
  function make34228(env) {
    return H.capture(function fn34228(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 528; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 491; continue; }
              handler = 480;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 331; continue; }
              r5 = 1;
              if (r5 === r7) { block = 231; continue; }
              if (r4 === r7) { block = 109; continue; }
              if (r3 === r5) { block = 100; continue; }
              if (!(r3 === r4)) { block = 120; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 100:
              handler = 480;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 109:
              handler = 480;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              if (r0) { block = 139; continue; }
            case 120:
              handler = 480;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 139:
              handler = 480;
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.unlink;
              r7 = r7[0];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 203:
              handler = 480;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 222:
              handler = 480;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 231:
              handler = 480;
              if (r3 === r5) { block = 322; continue; }
              if (r3 === r4) { block = 303; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.exists;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 303:
              handler = 480;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 322:
              handler = 480;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 331:
              handler = 480;
              r5 = 1;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 452; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r11 = r1[0];
              r8 = void 0;
              r9[0] = r8;
              r10 = r7[10];
              r10 = Reflect.apply(r10, r8, [r11]);
              r9[0] = r10;
              r9 = r7[7];
              r7 = r9.get;
              r10 = Reflect.apply(r7, r9, [r10]);
              r7 = null;
              r9 = r10 == r7;
              r7 = void 0;
              if (r9) { block = 425; continue; }
              r9 = r10.catch;
              r8 = make37519(r8);
              r7 = Reflect.apply(r9, r10, [r8]);
            case 425:
              handler = 480;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 452:
              handler = 480;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 471:
              handler = 480;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 480:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 491:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 526; continue; }
              if (r3 === r4) { block = 514; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 514:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 526:
              handler = -1;
              throw r0;
            case 528:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34229 · ?anon_0_
  function make34229(env) {
    return H.capture(function fn34229(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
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
              if (r0 === r4) { block = 1419; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r18 = 4;
              r17 = 5;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = globalThis;
              r13 = env.p;
              r12 = "/";
              r11 = "";
              r10 = 6;
              r9 = 7;
              r8 = "directory";
              if (r19 === r7) { block = 1385; continue; }
            case 75:
              handler = 1324;
              r2 = r4;
              r1[9] = r4;
              r19 = r1[8];
              if (r16 === r19) { block = 1169; continue; }
              if (r5 === r19) { block = 996; continue; }
              if (r4 === r19) { block = 973; continue; }
              if (r7 === r19) { block = 492; continue; }
              if (r18 === r19) { block = 472; continue; }
              if (r17 === r19) { block = 462; continue; }
              if (r10 === r19) { block = 188; continue; }
              if (r3 === r5) { block = 179; continue; }
              if (r3 === r4) { block = 149; continue; }
              r1[7] = r4;
              block = 466; continue;
            case 149:
              handler = 1324;
              r1[7] = r16;
              r19 = r1[2];
              H.close(r19, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 179:
              handler = 1324;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 188:
              handler = 1324;
              if (r3 === r5) { block = 453; continue; }
              if (r3 === r4) { block = 423; continue; }
              r19 = r1[4];
              r19[10] = r0;
              r19 = r19[10];
              r19 = r19.type;
              if (r19 === r8) { block = 417; continue; }
              r19 = r1[4];
              r20 = r19[6];
              r21 = H.globalValue("Number");
              if (r20) { block = 260; continue; }
              r20 = r19[10];
              r20 = r20.lastModified;
              r20 = Reflect.apply(r21, r15, [r20]);
              block = 273; continue;
            case 260:
              handler = 1324;
              r19 = r19[6];
              r19 = r19[1];
              r20 = Reflect.apply(r21, r15, [r19]);
            case 273:
              handler = 1324;
              r19 = r1[4];
              r19[11] = r20;
              r21 = H.globalValue("Number");
              r20 = r21.isFinite;
              r19 = r19[11];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (!r19) { block = 408; continue; }
              r19 = r1[4];
              r19 = r19[11];
              if (r19 <= r16) { block = 408; continue; }
              r20 = r1[4];
              r19 = r1[5];
              r21 = r20[1];
              r20 = r20[11];
              r20 = r21 - r20;
              r19 = r19[4];
              if (r20 < r19) { block = 408; continue; }
              r19 = r1[4];
              r20 = r1[5];
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.unlink;
              r19 = r19[9];
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 408:
              handler = 1324;
              r1[7] = r16;
              block = 540; continue;
            case 417:
              handler = 1324;
              r1[7] = r16;
              block = 540; continue;
            case 423:
              handler = 1324;
              r1[7] = r16;
              r19 = r1[2];
              H.close(r19, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 453:
              handler = 1324;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 462:
              handler = 1324;
              r1[7] = r4;
            case 466:
              handler = 1324;
              r1[7] = r16;
              block = 540; continue;
            case 472:
              handler = 1324;
              r19 = r1[6];
              r6 = r19;
              r1[7] = r16;
              r20 = r1[2];
              H.close(r20, true);
              throw r19;
            case 492:
              handler = 1324;
              if (r3 === r5) { block = 964; continue; }
              if (r3 === r4) { block = 941; continue; }
              r19 = r1[4];
              r19[4] = r0;
              r1[7] = r16;
              r19 = r19[4];
              r1[3] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[3] = r20;
              r1[2] = r19;
            case 540:
              handler = 1324;
              r20 = r1[3];
              r19 = r1[2];
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r1[2] = r19;
              if (r19 === r15) { block = 922; continue; }
              r19 = r1[4];
              r20 = r1[5];
              r1[7] = r4;
              r19[5] = r21;
              r22 = r20[6];
              r21 = r22.exec;
              r20 = r19[5];
              r20 = Reflect.apply(r21, r22, [r20]);
              r19[6] = r20;
              r20 = r19[6];
              r19 = r1[4];
              r22 = r19[5];
              if (r20) { block = 621; continue; }
              r21 = r22;
              block = 641; continue;
            case 621:
              handler = 1324;
              r20 = r22.slice;
              r19 = r19[6];
              r19 = r19.index;
              r21 = Reflect.apply(r20, r22, [r16, r19]);
            case 641:
              handler = 1324;
              r20 = r1[4];
              r19 = r1[5];
              r20[7] = r21;
              r21 = r20[7];
              r20 = r21.startsWith;
              r19 = r19[5];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (!r19) { block = 913; continue; }
              r19 = r1[4];
              r21 = new RegExp("[/@]", "");
              r20 = r21.test;
              r19 = r19[7];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 913; continue; }
              r19 = r1[4];
              r22 = r19[3];
              r21 = r19[7];
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r11, [r22, r12, r21]);
              r19[8] = r20;
              r21 = r19[2];
              r20 = r21.has;
              r19 = r19[8];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 904; continue; }
              r19 = r1[4];
              r20 = r1[5];
              r21 = r20[7];
              r20 = r21.has;
              r19 = r19[8];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 904; continue; }
              r20 = r1[4];
              r22 = r20[3];
              r21 = r20[5];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r11, [r22, r12, r21]);
              r20[9] = r19;
              r19 = r1[4];
              r20 = r1[5];
              r1[7] = r7;
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.stat;
              r19 = r19[9];
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 904:
              handler = 1324;
              r1[7] = r16;
              block = 540; continue;
            case 913:
              handler = 1324;
              r1[7] = r16;
              block = 540; continue;
            case 922:
              handler = 1324;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 941:
              handler = 1324;
              r1[7] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 964:
              handler = 1324;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 973:
              handler = 1324;
              r1[7] = r16;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 996:
              handler = 1324;
              if (r3 === r5) { block = 1160; continue; }
              if (r3 === r4) { block = 1141; continue; }
              r20 = r1[4];
              r19 = r1[5];
              r23 = H.globalValue("Set");
              r24 = r20[0];
              r22 = r24.map;
              r21 = r19[10];
              r27 = Reflect.apply(r22, r24, [r21]);
              r22 = void 0;
              r28 = r22;
              r21 = Reflect.construct(r23, [r27]);
              r21 = H.isObject(r21) ? r21 : r22;
              r20[2] = r21;
              r19 = r19[9];
              r19 = Reflect.apply(r19, r15, []);
              r20[3] = r19;
              r19 = r1[4];
              r20 = r1[5];
              r1[7] = r5;
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.ls;
              r19 = r19[3];
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1141:
              handler = 1324;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1160:
              handler = 1324;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1169:
              handler = 1324;
              if (r3 === r5) { block = 1315; continue; }
              if (r3 === r4) { block = 1296; continue; }
              r1[5] = r13;
              r19 = H.scope(null);
              r1[4] = r19;
              r19[1] = r15;
              r20 = r1[0];
              r19[0] = r20;
              r20 = r1[1];
              if (!(r20 === r15)) { block = 1229; continue; }
              r22 = H.globalValue("Date");
              r21 = r22.now;
              r20 = Reflect.apply(r21, r22, []);
            case 1229:
              handler = 1324;
              r19[1] = r20;
              r19[2] = r15;
              r19[3] = r15;
              r19[4] = r15;
              r19[5] = r15;
              r19[6] = r15;
              r19[7] = r15;
              r19[8] = r15;
              r19[9] = r15;
              r19[10] = r15;
              r19[11] = r15;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r19 = {value: void 0, done: false};
              return r19;
            case 1296:
              handler = 1324;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1315:
              handler = 1324;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1324:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[6] = r19;
              r19 = r1[7];
              if (r16 === r19) { block = 1376; continue; }
              if (r5 === r19) { block = 1367; continue; }
              if (r4 === r19) { block = 1358; continue; }
              r1[8] = r17;
              block = 75; continue;
            case 1358:
              handler = -1;
              r1[8] = r18;
              block = 75; continue;
            case 1367:
              handler = -1;
              r1[8] = r4;
              block = 75; continue;
            case 1376:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1385:
              handler = -1;
              if (r3 === r5) { block = 1417; continue; }
              if (r3 === r4) { block = 1405; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1405:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1417:
              handler = -1;
              throw r0;
            case 1419:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37519
  function make37519(env) {
    return H.capture(function fn37519() {
      return void 0;
    }, env);
  }

  return make2445(void 0);
};

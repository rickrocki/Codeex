// Metro 1923 · fetchAppArchive
module.exports = function(H) {
  // F1924
  function make1924(env) {
    return H.capture(function module1923(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_fetchAppArchive = make13579(scope);
      scope[4] = fn_fetchAppArchive;
      scope[5] = make13580(scope);
      scope[6] = make13581(scope);
      scope[7] = make13582(scope);
      scope[8] = make13584(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.fetchAppArchive = fn_fetchAppArchive;
      exports.installAppExtension = make13583(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 30000;
      return void 0;
    }, env);
  }

  // F13579 · fetchAppArchive
  function make13579(env) {
    return H.capture(function fetchAppArchive(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F13580 · _fetchAppArchive
  function make13580(env) {
    return H.capture(function _fetchAppArchive() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24449(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F13581 · installFromFiles
  function make13581(env) {
    return H.capture(function installFromFiles(arg1, arg2, arg3, arg4) {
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

  // F13582 · _installFromFiles
  function make13582(env) {
    return H.capture(function _installFromFiles() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24450(r4);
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

  // F13583 · installAppExtension
  function make13583(env) {
    return H.capture(function installAppExtension(arg1, arg2, arg3, arg4) {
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

  // F13584 · _installAppExtension
  function make13584(env) {
    return H.capture(function _installAppExtension() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24451(r4);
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

  // F24449
  function make24449(env) {
    return H.capture(function fn24449(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[13] = 0;
      scope[14] = 0;
      scope[11] = 0;
      return H.generator(make32744(scope));
    }, env);
  }

  // F24450
  function make24450(env) {
    return H.capture(function fn24450(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make32745(scope));
    }, env);
  }

  // F24451
  function make24451(env) {
    return H.capture(function fn24451(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      return H.generator(make32746(scope));
    }, env);
  }

  // F32744 · ?anon_0_
  function make32744(env) {
    return H.capture(function fn32744(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1436; continue; }
              r0 = arg2;
              r3 = arg1;
              r25 = r2;
              r7 = 3;
              r5 = 1;
              r24 = 4;
              r23 = 5;
              r22 = 0;
              r21 = void 0;
              r20 = null;
              r19 = "downloading";
              r18 = env.p;
              r17 = 200;
              r16 = globalThis;
              r15 = ": ";
              r14 = "archive-fetch-failed ";
              r13 = "HTTP ";
              r12 = "archive-empty";
              r11 = "/";
              r10 = "";
              r9 = "verifying";
              r8 = "archive-unzip-failed: ";
              if (r25 === r7) { block = 1402; continue; }
            case 112:
              handler = 1341;
              r2 = r4;
              r1[14] = r4;
              r25 = r1[13];
              if (r22 === r25) { block = 1146; continue; }
              if (r5 === r25) { block = 1018; continue; }
              if (r4 === r25) { block = 849; continue; }
              if (r7 === r25) { block = 297; continue; }
              if (r24 === r25) { block = 175; continue; }
              r25 = r1[12];
              r6 = r25;
              r1[11] = r22;
              r26 = r1[4];
              H.close(r26, true);
              throw r25;
            case 175:
              handler = 1341;
              r25 = r1[9];
              r26 = r1[12];
              r6 = r26;
              r1[11] = r22;
              r25[10] = r26;
              r27 = H.globalValue("Error");
              r26 = H.globalValue("String");
              r28 = r25[10];
              r29 = r28 == r20;
              r25 = void 0;
              if (r29) { block = 224; continue; }
              r25 = r28.message;
            case 224:
              handler = 1341;
              r1[3] = r25;
              if (!(r25 == r20)) { block = 244; continue; }
              r25 = r1[9];
              r25 = r25[10];
              r1[3] = r25;
            case 244:
              handler = 1341;
              r25 = r1[3];
              r26 = Reflect.apply(r26, r21, [r25]);
              r25 = r26.slice;
              r26 = Reflect.apply(r25, r26, [r22, r17]);
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r33 = Reflect.apply(r25, r8, [r26]);
              r26 = void 0;
              r34 = r26;
              r25 = Reflect.construct(r27, [r33]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 297:
              handler = 1341;
              if (r3 === r5) { block = 840; continue; }
              if (r3 === r4) { block = 817; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r27 = void 0;
              r34 = r27;
              r33 = r0;
              r25 = Reflect.construct(r25, [r33]);
              r25 = H.isObject(r25) ? r25 : r27;
              r26[2] = r25;
              r1[11] = r22;
              r25 = r1[9];
              r26 = r25[1];
              if (r26 == r20) { block = 376; continue; }
              r25 = r1[9];
              r25 = r25[2];
              r25 = r25.length;
              r25 = Reflect.apply(r26, r21, [r9, r25]);
            case 376:
              handler = 1341;
              r26 = r1[9];
              r25 = r1[10];
              r1[11] = r4;
              r27 = r25[0];
              r25 = r25[1];
              r25 = r25[3];
              r25 = Reflect.apply(r27, r21, [r25]);
              r27 = r25.unzipSync;
              r25 = r26[2];
              r25 = Reflect.apply(r27, r21, [r25]);
              r26[4] = r25;
              r1[11] = r22;
              r25 = r1[9];
              r26 = H.globalValue("Map");
              r27 = void 0;
              r34 = r27;
              r26 = Reflect.construct(r26, []);
              r26 = H.isObject(r26) ? r26 : r27;
              r25[5] = r26;
              r27 = H.globalValue("Object");
              r26 = r27.entries;
              r25 = r25[4];
              r25 = Reflect.apply(r26, r27, [r25]);
              r1[5] = r25;
              r26 = r25;
              r25 = H.begin(r26);
              r1[5] = r26;
              r1[4] = r25;
            case 495:
              handler = 1341;
              r26 = r1[5];
              r25 = r1[4];
              step = H.next(r25); if (step) { r26 = step.value; } else { r25 = r26 = void 0; };
              r1[4] = r25;
              if (r25 === r21) { block = 747; continue; }
              r1[11] = r7;
              r1[6] = r26;
              r25 = r26;
              r27 = H.begin(r25);
              r1[6] = r25;
              r1[7] = r21;
              r26 = r27;
              step = H.next(r26); if (step) { r25 = step.value; } else { r26 = r25 = void 0; };
              r29 = r26;
              r26 = r29 === r21;
              if (r26) { block = 561; continue; }
              r1[7] = r25;
            case 561:
              handler = 1341;
              r27 = r1[9];
              r25 = r1[7];
              r27[6] = r25;
              r1[7] = r21;
              r25 = r29;
              if (r26) { block = 617; continue; }
              r28 = r1[6];
              r27 = r29;
              step = H.next(r27); if (step) { r29 = step.value; } else { r27 = r29 = void 0; };
              r28 = r27 === r21;
              r26 = r28;
              r25 = r27;
              if (r28) { block = 617; continue; }
              r1[7] = r29;
              r26 = r28;
              r25 = r27;
            case 617:
              handler = 1341;
              r28 = r1[9];
              r27 = r1[7];
              r28[7] = r27;
              if (r26) { block = 635; continue; }
              H.close(r25, false);
            case 635:
              handler = 1341;
              r25 = r1[9];
              r28 = r25[6];
              r27 = r28.replace;
              r26 = new RegExp("^\\.?\\/+", "");
              r26 = Reflect.apply(r27, r28, [r26, r10]);
              r25[8] = r26;
              r25 = r25[8];
              if (r25 === r10) { block = 738; continue; }
              r25 = r1[9];
              r26 = r25[8];
              r25 = r26.endsWith;
              r25 = Reflect.apply(r25, r26, [r11]);
              if (r25) { block = 738; continue; }
              r25 = r1[9];
              r28 = r25[5];
              r27 = r28.set;
              r26 = r25[8];
              r25 = r25[7];
              r25 = Reflect.apply(r27, r28, [r26, r25]);
              r1[11] = r22;
              block = 495; continue;
            case 738:
              handler = 1341;
              r1[11] = r22;
              block = 495; continue;
            case 747:
              handler = 1341;
              r25 = r1[9];
              r25 = r25[5];
              r25 = r25.size;
              if (r25 === r22) { block = 791; continue; }
              r25 = r1[9];
              r26 = r25[5];
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 791:
              handler = 1341;
              r25 = H.globalValue("Error");
              r26 = void 0;
              r34 = r26;
              r33 = r12;
              r25 = Reflect.construct(r25, [r33]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 817:
              handler = 1341;
              r1[11] = r22;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 840:
              handler = 1341;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 849:
              handler = 1341;
              if (r3 === r5) { block = 1009; continue; }
              if (r3 === r4) { block = 986; continue; }
              r25 = r1[9];
              r25[3] = r0;
              r25 = r25[3];
              r26 = r25.ok;
              r25 = r1[9];
              if (r26) { block = 935; continue; }
              r28 = H.globalValue("Error");
              r26 = r25[3];
              r27 = r26.status;
              r26 = H.globalValue("HermesInternal");
              r26 = r26.concat;
              r33 = Reflect.apply(r26, r13, [r27]);
              r27 = void 0;
              r34 = r27;
              r26 = Reflect.construct(r28, [r33]);
              r26 = H.isObject(r26) ? r26 : r27;
              throw r26;
            case 935:
              handler = 1341;
              r26 = H.globalValue("Uint8Array");
              r1[8] = r26;
              r26 = r25[3];
              r25 = r26.arrayBuffer;
              r26 = Reflect.apply(r25, r26, []);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 986:
              handler = 1341;
              r1[11] = r22;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1009:
              handler = 1341;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1018:
              handler = 1341;
              r25 = r1[9];
              r26 = r1[12];
              r6 = r26;
              r1[11] = r22;
              r25[9] = r26;
              r27 = H.globalValue("Error");
              r28 = r25[0];
              r26 = H.globalValue("String");
              r29 = r25[9];
              r30 = r29 == r20;
              r25 = void 0;
              if (r30) { block = 1071; continue; }
              r25 = r29.message;
            case 1071:
              handler = 1341;
              r1[2] = r25;
              if (!(r25 == r20)) { block = 1091; continue; }
              r25 = r1[9];
              r25 = r25[9];
              r1[2] = r25;
            case 1091:
              handler = 1341;
              r25 = r1[2];
              r26 = Reflect.apply(r26, r21, [r25]);
              r25 = r26.slice;
              r26 = Reflect.apply(r25, r26, [r22, r17]);
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r33 = Reflect.apply(r25, r14, [r28, r15, r26]);
              r26 = void 0;
              r34 = r26;
              r25 = Reflect.construct(r27, [r33]);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 1146:
              handler = 1341;
              if (r3 === r5) { block = 1332; continue; }
              if (r3 === r4) { block = 1313; continue; }
              r1[10] = r18;
              r26 = H.scope(null);
              r1[9] = r26;
              r28 = r1[0];
              r26[0] = r28;
              r25 = r1[1];
              r26[1] = r25;
              r26[2] = r21;
              r26[3] = r21;
              r26[4] = r21;
              r26[5] = r21;
              r26[6] = r21;
              r26[7] = r21;
              r26[8] = r21;
              if (r25 == r20) { block = 1228; continue; }
              r25 = Reflect.apply(r25, r21, [r19, r20]);
            case 1228:
              handler = 1341;
              r1[11] = r5;
              r26 = r18[0];
              r25 = r18[1];
              r25 = r25[2];
              r25 = Reflect.apply(r26, r21, [r25]);
              r27 = r25.requestWithTimeout;
              r26 = {headers: null};
              r25 = {accept: "*/*"};
              r26.headers = r25;
              r25 = r18[3];
              r26 = Reflect.apply(r27, r21, [r28, r26, r25]);
              r1[13] = r4;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1313:
              handler = 1341;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1332:
              handler = 1341;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1341:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[12] = r25;
              r25 = r1[11];
              if (r22 === r25) { block = 1393; continue; }
              if (r5 === r25) { block = 1384; continue; }
              if (r4 === r25) { block = 1375; continue; }
              r1[13] = r23;
              block = 112; continue;
            case 1375:
              handler = -1;
              r1[13] = r24;
              block = 112; continue;
            case 1384:
              handler = -1;
              r1[13] = r5;
              block = 112; continue;
            case 1393:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 1402:
              handler = -1;
              if (r3 === r5) { block = 1434; continue; }
              if (r3 === r4) { block = 1422; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1422:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1434:
              handler = -1;
              throw r0;
            case 1436:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32745 · ?anon_0_
  function make32745(env) {
    return H.capture(function fn32745(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 881; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 844; continue; }
              handler = 833;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r8 = 0;
              if (r8 === r7) { block = 620; continue; }
              r5 = 1;
              if (r5 === r7) { block = 424; continue; }
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r9 = r1[4];
              r7 = r1[5];
              r12 = void 0;
              r9 = Reflect.apply(r9, r12, [r0]);
              r7[5] = r9;
              r7 = r7[5];
              r7 = r7.length;
              if (r7 === r8) { block = 336; continue; }
              r7 = r1[5];
              r9 = r7[3];
              r7 = null;
              if (r9 == r7) { block = 157; continue; }
              r7 = r1[5];
              r7 = r7[5];
              r8 = r7.length;
              r7 = "verifying";
              r7 = Reflect.apply(r9, r12, [r7, r8]);
            case 157:
              handler = 833;
              r7 = r1[5];
              r8 = r1[6];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r12, [r8]);
              r9 = r8.toExtensionSummary;
              r8 = r7[0];
              r8 = Reflect.apply(r9, r12, [r8]);
              r7[6] = r8;
              r8 = r7[6];
              r7 = r1[5];
              if (r8) { block = 268; continue; }
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r9 = r7[0];
              r11 = r9.slug;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "files-missing-url ";
              r16 = Reflect.apply(r9, r8, [r11]);
              r9 = void 0;
              r17 = r9;
              r8 = Reflect.construct(r10, [r16]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 268:
              handler = 833;
              r8 = r1[6];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r12, [r8]);
              r11 = r8.installExtension;
              r16 = r7[6];
              r15 = r7[5];
              r14 = r7[2];
              r13 = r7[1];
              r17 = void 0;
              r8 = Reflect.apply(r11, r17, [r16, r15, r14, r13]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 336:
              handler = 833;
              r8 = r1[5];
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = r8[0];
              r10 = r8.slug;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "files-empty ";
              r16 = Reflect.apply(r8, r7, [r10]);
              r8 = void 0;
              r17 = r8;
              r7 = Reflect.construct(r9, [r16]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 396:
              handler = 833;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 415:
              handler = 833;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 424:
              handler = 833;
              if (r3 === r5) { block = 611; continue; }
              if (r3 === r4) { block = 592; continue; }
              r7 = r1[5];
              r7[4] = r0;
              r7 = r7[4];
              r8 = r7.ok;
              r7 = r1[5];
              if (r8) { block = 518; continue; }
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r9 = r7[4];
              r11 = r9.status;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "files-fetch-failed HTTP ";
              r16 = Reflect.apply(r9, r8, [r11]);
              r9 = void 0;
              r17 = r9;
              r8 = Reflect.construct(r10, [r16]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 518:
              handler = 833;
              r8 = r1[6];
              r10 = r8[0];
              r8 = r8[1];
              r9 = r8[4];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r8 = r8.parseExtensionFiles;
              r1[4] = r8;
              r8 = r7[4];
              r7 = r8.json;
              r7 = Reflect.apply(r7, r8, []);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 592:
              handler = 833;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 611:
              handler = 833;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 620:
              handler = 833;
              r5 = 1;
              if (r3 === r5) { block = 824; continue; }
              if (r3 === r4) { block = 805; continue; }
              r7 = env.p;
              r1[6] = r7;
              r9 = H.scope(null);
              r1[5] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r10 = r1[1];
              r9[1] = r10;
              r10 = r1[2];
              r9[2] = r10;
              r12 = r1[3];
              r9[3] = r12;
              r11 = void 0;
              r9[4] = r11;
              r9[5] = r11;
              r9[6] = r11;
              r10 = null;
              if (r12 == r10) { block = 718; continue; }
              r9 = "downloading";
              r9 = Reflect.apply(r12, r11, [r9, r10]);
            case 718:
              handler = 833;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[2];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.requestWithTimeout;
              r9 = r8.manifestUrl;
              r8 = {headers: null};
              r12 = {accept: "application/json"};
              r8.headers = r12;
              r7 = r7[3];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 805:
              handler = 833;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 824:
              handler = 833;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 833:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 844:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 879; continue; }
              if (r3 === r4) { block = 867; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 867:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 879:
              handler = -1;
              throw r0;
            case 881:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F32746 · ?anon_0_
  function make32746(env) {
    return H.capture(function fn32746(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 1212; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1175; continue; }
              handler = 1164;
              r2 = r4;
              r1[9] = r4;
              r7 = r1[8];
              r8 = 0;
              if (r8 === r7) { block = 871; continue; }
              r5 = 1;
              if (r5 === r7) { block = 630; continue; }
              if (r4 === r7) { block = 434; continue; }
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 406; continue; }
              r9 = r1[5];
              r7 = r1[6];
              r13 = void 0;
              r9 = Reflect.apply(r9, r13, [r0]);
              r7[6] = r9;
              r7 = r7[6];
              r7 = r7.length;
              if (r7 === r8) { block = 346; continue; }
              r14 = r1[6];
              r7 = r1[7];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[6];
              r7 = Reflect.apply(r8, r13, [r7]);
              r12 = r7.installLocalExtension;
              r11 = {slug: null, name: null, versionName: null, apiVersion: null, purpose: null, sourceUrl: null, publicUrl: null, sourcePackage: null};
              r7 = r14[0];
              r7 = r7.slug;
              r11.slug = r7;
              r7 = r14[0];
              r7 = r7.name;
              r11.name = r7;
              r7 = r14[0];
              r7 = r7.versionName;
              r11.versionName = r7;
              r7 = r14[0];
              r7 = r7.apiVersion;
              r11.apiVersion = r7;
              r7 = r14[0];
              r7 = r7.purpose;
              r11.purpose = r7;
              r7 = r14[0];
              r7 = r7.sourceUrl;
              r11.sourceUrl = r7;
              r7 = r14[0];
              r7 = r7.publicUrl;
              r11.publicUrl = r7;
              r7 = r14[0];
              r7 = r7.sourcePackage;
              r11.sourcePackage = r7;
              r10 = r14[6];
              r7 = make37015(r14);
              r19 = Reflect.apply(r7, r13, []);
              r18 = r14[2];
              r7 = {};
              r20 = r14[1];
              r21 = r7;
              r14 = H.spread(r21, r20);
              r14 = "store";
              H.own(r7, "origin", r14);
              r22 = void 0;
              r21 = r11;
              r20 = r10;
              r17 = r7;
              r8 = Reflect.apply(r12, r22, [r21, r20, r19, r18, r17]);
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 346:
              handler = 1164;
              r8 = r1[6];
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = r8[0];
              r10 = r8.slug;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "files-empty ";
              r21 = Reflect.apply(r8, r7, [r10]);
              r8 = void 0;
              r22 = r8;
              r7 = Reflect.construct(r9, [r21]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 406:
              handler = 1164;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 425:
              handler = 1164;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 434:
              handler = 1164;
              if (r3 === r5) { block = 621; continue; }
              if (r3 === r4) { block = 602; continue; }
              r7 = r1[6];
              r7[5] = r0;
              r7 = r7[5];
              r8 = r7.ok;
              r7 = r1[6];
              if (r8) { block = 528; continue; }
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r9 = r7[5];
              r11 = r9.status;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "files-fetch-failed HTTP ";
              r21 = Reflect.apply(r9, r8, [r11]);
              r9 = void 0;
              r22 = r9;
              r8 = Reflect.construct(r10, [r21]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 528:
              handler = 1164;
              r8 = r1[7];
              r10 = r8[0];
              r8 = r8[1];
              r9 = r8[4];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r8 = r8.parseExtensionFiles;
              r1[5] = r8;
              r8 = r7[5];
              r7 = r8.json;
              r8 = Reflect.apply(r7, r8, []);
              r1[8] = r6;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 602:
              handler = 1164;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 621:
              handler = 1164;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 630:
              handler = 1164;
              if (r3 === r5) { block = 862; continue; }
              if (r3 === r4) { block = 843; continue; }
              r7 = r1[6];
              r7[3] = r0;
              r7 = r7[0];
              r9 = r7.files;
              r8 = null;
              r10 = r9 == r8;
              r11 = void 0;
              r7 = void 0;
              if (r10) { block = 680; continue; }
              r7 = r9.url;
            case 680:
              handler = 1164;
              r1[4] = r7;
              if (!(r7 == r8)) { block = 742; continue; }
              r7 = r1[6];
              r7 = r7[0];
              r7 = r7.archive;
              r10 = r7.url;
              r9 = r10.replace;
              r8 = ".files.json";
              r7 = new RegExp("\\.zip$", "i");
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              r1[4] = r7;
            case 742:
              handler = 1164;
              r8 = r1[6];
              r7 = r1[7];
              r9 = r1[4];
              r8[4] = r9;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[2];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.requestWithTimeout;
              r9 = r8[4];
              r8 = {headers: null};
              r12 = {accept: "application/json"};
              r8.headers = r12;
              r7 = r7[3];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 843:
              handler = 1164;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 862:
              handler = 1164;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 871:
              handler = 1164;
              r5 = 1;
              if (r3 === r5) { block = 1155; continue; }
              if (r3 === r4) { block = 1136; continue; }
              r8 = env.p;
              r1[7] = r8;
              r11 = H.scope(r8);
              r1[6] = r11;
              r7 = r1[0];
              r11[0] = r7;
              r13 = r1[1];
              r11[1] = r13;
              r12 = r1[2];
              r11[2] = r12;
              r10 = r1[3];
              r9 = void 0;
              r11[3] = r9;
              r11[4] = r9;
              r11[5] = r9;
              r11[6] = r9;
              r14 = r7.archive;
              r11 = null;
              r15 = r14 == r11;
              r11 = void 0;
              if (r15) { block = 974; continue; }
              r11 = r14.url;
            case 974:
              handler = 1164;
              if (r11) { block = 1088; continue; }
              r11 = r7.manifestUrl;
              if (!r11) { block = 995; continue; }
              r11 = r7.assetBaseUrl;
              if (r11) { block = 1047; continue; }
            case 995:
              handler = 1164;
              r11 = globalThis;
              r15 = H.globalValue("Error");
              r16 = r7.slug;
              r11 = H.globalValue("HermesInternal");
              r14 = r11.concat;
              r11 = "archive-missing ";
              r21 = Reflect.apply(r14, r11, [r16]);
              r14 = void 0;
              r22 = r14;
              r11 = Reflect.construct(r15, [r21]);
              r11 = H.isObject(r11) ? r11 : r14;
              throw r11;
            case 1047:
              handler = 1164;
              r11 = r8[6];
              r22 = void 0;
              r21 = r7;
              r20 = r13;
              r19 = r12;
              r18 = r10;
              r12 = Reflect.apply(r11, r22, [r21, r20, r19, r18]);
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 1088:
              handler = 1164;
              r8 = r8[4];
              r7 = r7.archive;
              r7 = r7.url;
              r7 = Reflect.apply(r8, r9, [r7, r10]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1136:
              handler = 1164;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1155:
              handler = 1164;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 1164:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 1175:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1210; continue; }
              if (r3 === r4) { block = 1198; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1198:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1210:
              handler = -1;
              throw r0;
            case 1212:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37015
  function make37015(env) {
    return H.capture(function fn37015() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38449(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38450(scope);
    }, env);
  }

  // F38449
  function make38449(env) {
    return H.capture(function fn38449(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make38977(scope));
    }, env);
  }

  // F38450
  function make38450(env) {
    return H.capture(function fn38450(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F38977 · ?anon_0_
  function make38977(env) {
    return H.capture(function fn38977(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 247; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 210; continue; }
              handler = 199;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 171; continue; }
              r12 = r1[0];
              r5 = env.p;
              r8 = r5.p;
              r7 = r8[3];
              r5 = r7.get;
              r7 = Reflect.apply(r5, r7, [r12]);
              if (r7) { block = 152; continue; }
              r5 = globalThis;
              r9 = H.globalValue("Error");
              r8 = r8[0];
              r11 = r8.slug;
              r5 = H.globalValue("HermesInternal");
              r10 = r5.concat;
              r8 = ": ";
              r5 = "archive-missing-entry ";
              r15 = Reflect.apply(r10, r5, [r11, r8, r12]);
              r8 = void 0;
              r16 = r8;
              r5 = Reflect.construct(r9, [r15]);
              r5 = H.isObject(r5) ? r5 : r8;
              throw r5;
            case 152:
              handler = 199;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 171:
              handler = 199;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 190:
              handler = 199;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 199:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 210:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 233; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 233:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 245:
              handler = -1;
              throw r0;
            case 247:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1924(void 0);
};

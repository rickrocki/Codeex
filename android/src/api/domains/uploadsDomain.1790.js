// Metro 1790 · uploadsDomain
module.exports = function(H) {
  // F1791
  function make1791(env) {
    return H.capture(function module1790(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.uploadsDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {uploadBegin: null, uploadChunk: null, uploadFinish: null, uploadAbort: null, inboxStatus: null, inboxAuto: null, inboxClear: null};
      value5.uploadBegin = make12427(scope);
      value5.uploadChunk = make12428(scope);
      value5.uploadFinish = make12429(scope);
      value5.uploadAbort = make12430(scope);
      value5.inboxStatus = make12431(scope);
      value5.inboxAuto = make12432(scope);
      value5.inboxClear = make12433(scope);
      exports.uploadsDomain = value5;
      return void 0;
    }, env);
  }

  // F12427 · uploadBegin
  function make12427(env) {
    return H.capture(function uploadBegin(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23709(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12428 · uploadChunk
  function make12428(env) {
    return H.capture(function uploadChunk(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23710(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12429 · uploadFinish
  function make12429(env) {
    return H.capture(function uploadFinish(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23711(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12430 · uploadAbort
  function make12430(env) {
    return H.capture(function uploadAbort(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23712(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12431 · inboxStatus
  function make12431(env) {
    return H.capture(function inboxStatus() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23713(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12432 · inboxAuto
  function make12432(env) {
    return H.capture(function inboxAuto(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23714(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12433 · inboxClear
  function make12433(env) {
    return H.capture(function inboxClear() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23715(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23709
  function make23709(env) {
    return H.capture(function fn23709() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32288(scope));
    }, env);
  }

  // F23710
  function make23710(env) {
    return H.capture(function fn23710() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32289(scope));
    }, env);
  }

  // F23711
  function make23711(env) {
    return H.capture(function fn23711() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32290(scope));
    }, env);
  }

  // F23712
  function make23712(env) {
    return H.capture(function fn23712() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32291(scope));
    }, env);
  }

  // F23713
  function make23713(env) {
    return H.capture(function fn23713() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32292(scope));
    }, env);
  }

  // F23714
  function make23714(env) {
    return H.capture(function fn23714() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32293(scope));
    }, env);
  }

  // F23715
  function make23715(env) {
    return H.capture(function fn23715() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32294(scope));
    }, env);
  }

  // F32288 · ?anon_0_
  function make32288(env) {
    return H.capture(function fn32288() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 860; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = null;
              r13 = void 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = globalThis;
              r9 = "";
              r8 = true;
              if (r16 === r7) { block = 826; continue; }
            case 63:
              handler = 791;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 399; continue; }
              if (r5 === r16) { block = 252; continue; }
              if (r4 === r16) { block = 155; continue; }
              if (r3 === r5) { block = 146; continue; }
              if (r3 === r4) { block = 123; continue; }
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 123:
              handler = 791;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 146:
              handler = 791;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 155:
              handler = 791;
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 220; continue; }
              r16 = r1[0];
              r17 = r1[1];
              r16[0] = r0;
              r18 = r17[3];
              r17 = r18.unwrap;
              r16 = r16[0];
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 220:
              handler = 791;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 243:
              handler = 791;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 252:
              handler = 791;
              r16 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r15;
              r16[1] = r18;
              r20 = r17.p;
              r18 = r20[0];
              r17 = r20[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r13, [r17]);
              r19 = r17.annotateTransferError;
              r18 = r16[1];
              r17 = {stage: "begin", requestUrl: null};
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[2];
              r21 = Reflect.apply(r22, r13, [r21]);
              r22 = r21.API_BASE;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[2];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.PATH;
              r21 = r20.uploadBegin;
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r9, [r22, r21]);
              r17.requestUrl = r20;
              r17 = Reflect.apply(r19, r13, [r18, r17]);
              r16 = r16[1];
              throw r16;
            case 399:
              handler = 791;
              if (r3 === r5) { block = 782; continue; }
              if (r3 === r4) { block = 763; continue; }
              r1[1] = r12;
              r16 = H.scope(null);
              r1[0] = r16;
              r16[0] = r13;
              r1[3] = r5;
              r19 = r12[3];
              r18 = r19.request;
              r20 = r12[3];
              r17 = r20.base;
              r21 = r11[0];
              r16 = r11[1];
              r16 = r16[2];
              r16 = Reflect.apply(r21, r13, [r16]);
              r22 = r16.API_BASE;
              r21 = r11[0];
              r16 = r11[1];
              r16 = r16[2];
              r16 = Reflect.apply(r21, r13, [r16]);
              r16 = r16.PATH;
              r21 = r16.uploadBegin;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r9, [r22, r21]);
              r17 = Reflect.apply(r17, r20, [r16]);
              r16 = {method: "POST", headers: null, body: null};
              r21 = r12[3];
              r20 = r21.headers;
              r20 = Reflect.apply(r20, r21, [r8]);
              r16.headers = r20;
              r22 = H.globalValue("JSON");
              r21 = r22.stringify;
              r20 = {name: null};
              r23 = r12[0];
              r20.name = r23;
              r25 = r12[1];
              if (typeof r25 === "number") { block = 594; continue; }
              r23 = {};
              block = 607; continue;
            case 594:
              handler = 791;
              r24 = {size: null};
              r24.size = r25;
              r23 = r24;
            case 607:
              handler = 791;
              r28 = r20;
              r27 = r23;
              r23 = H.spread(r28, r27);
              r25 = r12[2];
              r24 = r25 == r14;
              r23 = void 0;
              if (r24) { block = 636; continue; }
              r23 = r25.destPath;
            case 636:
              handler = 791;
              if (r23) { block = 643; continue; }
              r23 = {};
              block = 662; continue;
            case 643:
              handler = 791;
              r24 = {destPath: null};
              r26 = r25.destPath;
              r24.destPath = r26;
              r23 = r24;
            case 662:
              handler = 791;
              r28 = r20;
              r27 = r23;
              r23 = H.spread(r28, r27);
              r24 = r25 == r14;
              r23 = void 0;
              if (r24) { block = 686; continue; }
              r23 = r25.sessionId;
            case 686:
              handler = 791;
              if (r23) { block = 693; continue; }
              r23 = {};
              block = 711; continue;
            case 693:
              handler = 791;
              r24 = {sessionId: null};
              r25 = r25.sessionId;
              r24.sessionId = r25;
              r23 = r24;
            case 711:
              handler = 791;
              r28 = r20;
              r27 = r23;
              r23 = H.spread(r28, r27);
              r20 = Reflect.apply(r21, r22, [r20]);
              r16.body = r20;
              r17 = Reflect.apply(r18, r19, [r17, r16]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 763:
              handler = 791;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 782:
              handler = 791;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 791:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 817; continue; }
              r1[4] = r5;
              block = 63; continue;
            case 817:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 826:
              handler = -1;
              if (r3 === r5) { block = 858; continue; }
              if (r3 === r4) { block = 846; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 846:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 858:
              handler = -1;
              throw r0;
            case 860:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32289 · ?anon_0_
  function make32289(env) {
    return H.capture(function fn32289() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 735; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = r13.p;
              r10 = globalThis;
              r9 = "";
              r8 = true;
              if (r15 === r7) { block = 701; continue; }
            case 61:
              handler = 666;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 397; continue; }
              if (r5 === r15) { block = 250; continue; }
              if (r4 === r15) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 121; continue; }
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 121:
              handler = 666;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 144:
              handler = 666;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 153:
              handler = 666;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 218; continue; }
              r15 = r1[0];
              r16 = r1[1];
              r15[0] = r0;
              r17 = r16[3];
              r16 = r17.unwrap;
              r15 = r15[0];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 218:
              handler = 666;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 241:
              handler = 666;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 250:
              handler = 666;
              r15 = r1[0];
              r16 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r14;
              r15[1] = r17;
              r19 = r16.p;
              r17 = r19[0];
              r16 = r19[1];
              r16 = r16[3];
              r16 = Reflect.apply(r17, r12, [r16]);
              r18 = r16.annotateTransferError;
              r17 = r15[1];
              r16 = {stage: "chunk", requestUrl: null};
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[2];
              r20 = Reflect.apply(r21, r12, [r20]);
              r21 = r20.API_BASE;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r12, [r19]);
              r19 = r19.PATH;
              r20 = r19.uploadChunk;
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r9, [r21, r20]);
              r16.requestUrl = r19;
              r16 = Reflect.apply(r18, r12, [r17, r16]);
              r15 = r15[1];
              throw r15;
            case 397:
              handler = 666;
              if (r3 === r5) { block = 657; continue; }
              if (r3 === r4) { block = 638; continue; }
              r1[1] = r13;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r1[3] = r5;
              r18 = r13[3];
              r17 = r18.request;
              r19 = r13[3];
              r16 = r19.base;
              r20 = r11[0];
              r15 = r11[1];
              r15 = r15[2];
              r15 = Reflect.apply(r20, r12, [r15]);
              r21 = r15.API_BASE;
              r20 = r11[0];
              r15 = r11[1];
              r15 = r15[2];
              r15 = Reflect.apply(r20, r12, [r15]);
              r15 = r15.PATH;
              r20 = r15.uploadChunk;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r9, [r21, r20]);
              r16 = Reflect.apply(r16, r19, [r15]);
              r15 = {method: "POST", headers: null, body: null};
              r20 = r13[3];
              r19 = r20.headers;
              r19 = Reflect.apply(r19, r20, [r8]);
              r15.headers = r19;
              r21 = H.globalValue("JSON");
              r20 = r21.stringify;
              r19 = {uploadId: null, index: null, data: null};
              r22 = r13[0];
              r19.uploadId = r22;
              r22 = r13[1];
              r19.index = r22;
              r22 = r13[2];
              r19.data = r22;
              r19 = Reflect.apply(r20, r21, [r19]);
              r15.body = r19;
              r16 = Reflect.apply(r17, r18, [r16, r15]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 638:
              handler = 666;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 657:
              handler = 666;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 666:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 692; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 692:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 701:
              handler = -1;
              if (r3 === r5) { block = 733; continue; }
              if (r3 === r4) { block = 721; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 721:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 733:
              handler = -1;
              throw r0;
            case 735:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32290 · ?anon_0_
  function make32290(env) {
    return H.capture(function fn32290() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 715; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = r13.p;
              r10 = globalThis;
              r9 = "";
              r8 = true;
              if (r15 === r7) { block = 681; continue; }
            case 61:
              handler = 646;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 397; continue; }
              if (r5 === r15) { block = 250; continue; }
              if (r4 === r15) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 121; continue; }
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 121:
              handler = 646;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 144:
              handler = 646;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 153:
              handler = 646;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 218; continue; }
              r15 = r1[0];
              r16 = r1[1];
              r15[0] = r0;
              r17 = r16[1];
              r16 = r17.unwrap;
              r15 = r15[0];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 218:
              handler = 646;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 241:
              handler = 646;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 250:
              handler = 646;
              r15 = r1[0];
              r16 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r14;
              r15[1] = r17;
              r19 = r16.p;
              r17 = r19[0];
              r16 = r19[1];
              r16 = r16[3];
              r16 = Reflect.apply(r17, r12, [r16]);
              r18 = r16.annotateTransferError;
              r17 = r15[1];
              r16 = {stage: "finish", requestUrl: null};
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[2];
              r20 = Reflect.apply(r21, r12, [r20]);
              r21 = r20.API_BASE;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r12, [r19]);
              r19 = r19.PATH;
              r20 = r19.uploadFinish;
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r9, [r21, r20]);
              r16.requestUrl = r19;
              r16 = Reflect.apply(r18, r12, [r17, r16]);
              r15 = r15[1];
              throw r15;
            case 397:
              handler = 646;
              if (r3 === r5) { block = 637; continue; }
              if (r3 === r4) { block = 618; continue; }
              r1[1] = r13;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r12;
              r1[3] = r5;
              r18 = r13[1];
              r17 = r18.request;
              r19 = r13[1];
              r16 = r19.base;
              r20 = r11[0];
              r15 = r11[1];
              r15 = r15[2];
              r15 = Reflect.apply(r20, r12, [r15]);
              r21 = r15.API_BASE;
              r20 = r11[0];
              r15 = r11[1];
              r15 = r15[2];
              r15 = Reflect.apply(r20, r12, [r15]);
              r15 = r15.PATH;
              r20 = r15.uploadFinish;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r9, [r21, r20]);
              r16 = Reflect.apply(r16, r19, [r15]);
              r15 = {method: "POST", headers: null, body: null};
              r20 = r13[1];
              r19 = r20.headers;
              r19 = Reflect.apply(r19, r20, [r8]);
              r15.headers = r19;
              r21 = H.globalValue("JSON");
              r20 = r21.stringify;
              r19 = {uploadId: null};
              r22 = r13[0];
              r19.uploadId = r22;
              r19 = Reflect.apply(r20, r21, [r19]);
              r15.body = r19;
              r16 = Reflect.apply(r17, r18, [r16, r15]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 618:
              handler = 646;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 637:
              handler = 646;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 646:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 672; continue; }
              r1[4] = r5;
              block = 61; continue;
            case 672:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 681:
              handler = -1;
              if (r3 === r5) { block = 713; continue; }
              if (r3 === r4) { block = 701; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 701:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 713:
              handler = -1;
              throw r0;
            case 715:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32291 · ?anon_0_
  function make32291(env) {
    return H.capture(function fn32291() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 482; continue; }
              handler = 471;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 471;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 471;
              r5 = 1;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.uploadAbort;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {uploadId: null};
              r14 = r14[0];
              r11.uploadId = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 443:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 462:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 471:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 482:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32292 · ?anon_0_
  function make32292(env) {
    return H.capture(function fn32292() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 415; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 378; continue; }
              handler = 367;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[0];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 367;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 367;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 367;
              r5 = 1;
              if (r3 === r5) { block = 358; continue; }
              if (r3 === r4) { block = 339; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r13, r14, [r15]);
              r15 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.inboxStatus;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "GET", headers: null};
              r13 = r11[0];
              r12 = r13.headers;
              r11 = false;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 339:
              handler = 367;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 358:
              handler = 367;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 367:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 378:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 401; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 401:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 413:
              handler = -1;
              throw r0;
            case 415:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32293 · ?anon_0_
  function make32293(env) {
    return H.capture(function fn32293() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 449; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 412; continue; }
              handler = 401;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[1];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 401;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 401;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 401;
              r5 = 1;
              if (r3 === r5) { block = 392; continue; }
              if (r3 === r4) { block = 373; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.inboxAuto;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {enabled: null};
              r14 = r14[0];
              r11.enabled = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 373:
              handler = 401;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 392:
              handler = 401;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 401:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 412:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 435; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 435:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 447:
              handler = -1;
              throw r0;
            case 449:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32294 · ?anon_0_
  function make32294(env) {
    return H.capture(function fn32294() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 445; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 408; continue; }
              handler = 397;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[0];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 397;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 397;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 397;
              r5 = 1;
              if (r3 === r5) { block = 388; continue; }
              if (r3 === r4) { block = 369; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r12[0];
              r9 = r10.request;
              r13 = r12[0];
              r8 = r13.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.inboxClear;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r12[0];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {confirm: true};
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 369:
              handler = 397;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 388:
              handler = 397;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 397:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 408:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 443; continue; }
              if (r3 === r4) { block = 431; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 431:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 443:
              handler = -1;
              throw r0;
            case 445:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1791(void 0);
};

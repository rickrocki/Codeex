// Metro 1802 · claimSyncTickets
module.exports = function(H) {
  // F1803
  function make1803(env) {
    return H.capture(function module1802(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_claimSyncTickets = make12578(scope);
      scope[3] = fn_claimSyncTickets;
      scope[4] = make12579(scope);
      const fn_writeSyncAck = make12580(scope);
      scope[5] = fn_writeSyncAck;
      scope[6] = make12581(scope);
      const fn_readSyncAck = make12582(scope);
      scope[7] = fn_readSyncAck;
      scope[8] = make12583(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.claimSyncTickets = fn_claimSyncTickets;
      exports.readSyncAck = fn_readSyncAck;
      exports.syncDomain = void 0;
      exports.writeSyncAck = fn_writeSyncAck;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {syncClaimTickets: null, syncWriteAck: null, syncReadAck: null};
      value5.syncClaimTickets = make12584(scope);
      value5.syncWriteAck = make12585(scope);
      value5.syncReadAck = make12586(scope);
      exports.syncDomain = value5;
      return void 0;
    }, env);
  }

  // F12578 · claimSyncTickets
  function make12578(env) {
    return H.capture(function claimSyncTickets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F12579 · _claimSyncTickets
  function make12579(env) {
    return H.capture(function _claimSyncTickets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23804(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F12580 · writeSyncAck
  function make12580(env) {
    return H.capture(function writeSyncAck(arg1, arg2, arg3) {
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

  // F12581 · _writeSyncAck
  function make12581(env) {
    return H.capture(function _writeSyncAck() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23805(r4);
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

  // F12582 · readSyncAck
  function make12582(env) {
    return H.capture(function readSyncAck(arg1, arg2, arg3) {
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

  // F12583 · _readSyncAck
  function make12583(env) {
    return H.capture(function _readSyncAck() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23806(r4);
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

  // F12584 · syncClaimTickets
  function make12584(env) {
    return H.capture(function syncClaimTickets(arg1) {
      const value = env[3];
      const value2 = H.thisArg(this);
      return value(value2, arg1);
    }, env);
  }

  // F12585 · syncWriteAck
  function make12585(env) {
    return H.capture(function syncWriteAck(arg1) {
      const value = env[5];
      const value2 = H.thisArg(this);
      return value(value2, arg1);
    }, env);
  }

  // F12586 · syncReadAck
  function make12586(env) {
    return H.capture(function syncReadAck(arg1) {
      const value = env[7];
      const value2 = H.thisArg(this);
      return value(value2, arg1);
    }, env);
  }

  // F23804
  function make23804(env) {
    return H.capture(function fn23804(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[5] = 0;
      scope[6] = 0;
      const value3 = H.generator(make32375(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23805
  function make23805(env) {
    return H.capture(function fn23805(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32376(scope));
    }, env);
  }

  // F23806
  function make23806(env) {
    return H.capture(function fn23806(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32377(scope));
    }, env);
  }

  // F32375 · ?anon_0_
  function make32375(env) {
    return H.capture(function fn32375(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 722; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 685; continue; }
              handler = 674;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r8 = 0;
              if (r8 === r7) { block = 540; continue; }
              r5 = 1;
              if (r5 === r7) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 119; continue; }
              r7 = r1[3];
              r7[4] = r0;
              r10 = r7[0];
              r9 = r10.unwrap;
              r7 = r7[4];
              r9 = Reflect.apply(r9, r10, [r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 119:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 138:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 147:
              handler = 674;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 512; continue; }
              r7 = r1[3];
              r9 = {count: null};
              r10 = r7[1];
              r9.count = r10;
              r7[3] = r9;
              r7 = r7[2];
              r7 = r7.ttlMs;
              if (!(typeof r7 === "number")) { block = 294; continue; }
              r7 = r1[3];
              r9 = globalThis;
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r7 = r7[2];
              r7 = r7.ttlMs;
              r7 = Reflect.apply(r10, r11, [r7]);
              if (!r7) { block = 294; continue; }
              r7 = r1[3];
              r7 = r7[2];
              r7 = r7.ttlMs;
              if (!(r7 > r8)) { block = 294; continue; }
              r7 = r1[3];
              r8 = r7[3];
              r10 = H.globalValue("Math");
              r9 = r10.floor;
              r7 = r7[2];
              r7 = r7.ttlMs;
              r7 = Reflect.apply(r9, r10, [r7]);
              r8.ttlMs = r7;
            case 294:
              handler = 674;
              r7 = r1[3];
              r7 = r7[2];
              r7 = r7.reusable;
              if (!r7) { block = 327; continue; }
              r7 = r1[3];
              r8 = r7[3];
              r7 = true;
              r8.reusable = r7;
            case 327:
              handler = 674;
              r11 = r1[3];
              r7 = r1[4];
              r10 = r11[0];
              r9 = r10.request;
              r13 = r11[0];
              r8 = r13.base;
              r14 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r12 = void 0;
              r15 = Reflect.apply(r14, r12, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r14, r12, [r7]);
              r7 = r7.PATH;
              r15 = r7.syncTickets;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[0];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[3];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 512:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 531:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 540:
              handler = 674;
              r5 = 1;
              if (r3 === r5) { block = 665; continue; }
              if (r3 === r4) { block = 646; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[1] = r7;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 597; continue; }
              r9 = r5;
            case 597:
              handler = 674;
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 611; continue; }
              r9 = {};
            case 611:
              handler = 674;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 646:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 665:
              handler = 674;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 674:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 685:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 720; continue; }
              if (r3 === r4) { block = 708; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 708:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 720:
              handler = -1;
              throw r0;
            case 722:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32376 · ?anon_0_
  function make32376(env) {
    return H.capture(function fn32376(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 441; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 404; continue; }
              handler = 393;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 140; continue; }
              r5 = 1;
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r5 = r1[3];
              r5[1] = r0;
              r8 = r5[0];
              r7 = r8.unwrap;
              r5 = r5[1];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 112:
              handler = 393;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 131:
              handler = 393;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 140:
              handler = 393;
              r5 = 1;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 365; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[3] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r15 = r1[1];
              r11 = r1[2];
              r13 = void 0;
              r8[1] = r13;
              r9 = r10.request;
              r8 = r10.base;
              r12 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r12, r13, [r14]);
              r16 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r13, [r7]);
              r7 = r7.PATH;
              r14 = r7.syncAck;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r14]);
              r8 = Reflect.apply(r8, r10, [r7]);
              r7 = {method: "POST", headers: null, body: null, signal: null};
              r14 = r10.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r10, [r13]);
              r7.headers = r13;
              r14 = H.globalValue("JSON");
              r13 = r14.stringify;
              r12 = {records: null};
              r12.records = r15;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.body = r12;
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 365:
              handler = 393;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 384:
              handler = 393;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 393:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 404:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 439; continue; }
              if (r3 === r4) { block = 427; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 427:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 439:
              handler = -1;
              throw r0;
            case 441:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32377 · ?anon_0_
  function make32377(env) {
    return H.capture(function fn32377(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 478; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 441; continue; }
              handler = 430;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 140; continue; }
              r5 = 1;
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r5 = r1[3];
              r5[1] = r0;
              r8 = r5[0];
              r7 = r8.unwrap;
              r5 = r5[1];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 112:
              handler = 430;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 131:
              handler = 430;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 140:
              handler = 430;
              r5 = 1;
              if (r3 === r5) { block = 421; continue; }
              if (r3 === r4) { block = 402; continue; }
              r7 = H.scope(null);
              r1[3] = r7;
              r10 = r1[0];
              r7[0] = r10;
              r12 = r1[1];
              r11 = r1[2];
              r16 = void 0;
              r7[1] = r16;
              r15 = "";
              r14 = r15;
              if (!(typeof r12 === "number")) { block = 266; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r8 = Reflect.apply(r8, r9, [r12]);
              r14 = r15;
              if (!r8) { block = 266; continue; }
              r9 = H.globalValue("Math");
              r8 = r9.floor;
              r9 = Reflect.apply(r8, r9, [r12]);
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "?since=";
              r14 = Reflect.apply(r8, r7, [r9]);
            case 266:
              handler = 430;
              r7 = env.p;
              r9 = r10.request;
              r8 = r10.base;
              r12 = r7[0];
              r7 = r7[1];
              r13 = r7[2];
              r13 = Reflect.apply(r12, r16, [r13]);
              r13 = r13.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r16, [r7]);
              r7 = r7.PATH;
              r12 = r7.syncAck;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r7 = Reflect.apply(r7, r15, [r13, r12, r14]);
              r8 = Reflect.apply(r8, r10, [r7]);
              r7 = {headers: null, signal: null};
              r12 = r10.headers;
              r12 = Reflect.apply(r12, r10, []);
              r7.headers = r12;
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 402:
              handler = 430;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 421:
              handler = 430;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 430:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 441:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 464; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 464:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 476:
              handler = -1;
              throw r0;
            case 478:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1803(void 0);
};

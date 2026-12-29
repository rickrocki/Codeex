// Metro 2564 · pullHistoryOnce
module.exports = function(H) {
  // F2565
  function make2565(env) {
    return H.capture(function module2564(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17454(void 0);
      scope[4] = make17455(scope);
      scope[5] = make17456(scope);
      scope[6] = make17457(scope);
      scope[7] = make17458(scope);
      scope[8] = make17459(scope);
      scope[9] = make17460(scope);
      scope[10] = make17461(scope);
      scope[11] = make17462(scope);
      scope[12] = make17463(scope);
      scope[13] = make17464(scope);
      scope[15] = make17466(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pullHistoryOnce = make17465(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {skipped: false, authoritative: false, repairedHead: false};
      scope[14] = value5;
      return void 0;
    }, env);
  }

  // F17454 · createInstallQueue
  function make17454(env) {
    return H.capture(function createInstallQueue(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value = Reflect.apply(get_resolve, global_Promise, []);
      scope[1] = value;
      const value2 = {push: null, drain: null};
      value2.push = make27871(scope);
      value2.drain = make27872(scope);
      return value2;
    }, env);
  }

  // F17455 · installRowsInChunks
  function make17455(env) {
    return H.capture(function installRowsInChunks(arg1, arg2) {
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

  // F17456 · _installRowsInChunks
  function make17456(env) {
    return H.capture(function _installRowsInChunks() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27873(r4);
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

  // F17457 · reloadWholeHistory
  function make17457(env) {
    return H.capture(function reloadWholeHistory(arg1) {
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

  // F17458 · _reloadWholeHistory
  function make17458(env) {
    return H.capture(function _reloadWholeHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27874(r4);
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

  // F17459 · dropUnreachedOlder
  function make17459(env) {
    return H.capture(function dropUnreachedOlder(arg1, arg2) {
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

  // F17460 · _dropUnreachedOlder
  function make17460(env) {
    return H.capture(function _dropUnreachedOlder() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27875(r4);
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

  // F17461 · pruneToPulled
  function make17461(env) {
    return H.capture(function pruneToPulled(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F17462 · _pruneToPulled
  function make17462(env) {
    return H.capture(function _pruneToPulled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27876(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F17463 · installIncremental
  function make17463(env) {
    return H.capture(function installIncremental(arg1, arg2) {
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

  // F17464 · _installIncremental
  function make17464(env) {
    return H.capture(function _installIncremental() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27877(r4);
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

  // F17465 · pullHistoryOnce
  function make17465(env) {
    return H.capture(function pullHistoryOnce(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F17466 · _pullHistoryOnce
  function make17466(env) {
    return H.capture(function _pullHistoryOnce() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27878(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F27871 · push
  function make27871(env) {
    return H.capture(function push(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_then = value.then;
      const value2 = make34502(scope);
      const value3 = Reflect.apply(get_then, value, [value2]);
      const get_catch = value3.catch;
      const value4 = make34503(void 0);
      const value5 = Reflect.apply(get_catch, value3, [value4]);
      env[1] = value5;
      return void 0;
    }, env);
  }

  // F27872 · drain
  function make27872(env) {
    return H.capture(function drain() {
      return env[1];
    }, env);
  }

  // F27873
  function make27873(env) {
    return H.capture(function fn27873(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make34504(scope));
    }, env);
  }

  // F27874
  function make27874(env) {
    return H.capture(function fn27874(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make34505(scope));
    }, env);
  }

  // F27875
  function make27875(env) {
    return H.capture(function fn27875(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[4] = 0;
      scope[7] = 0;
      return H.generator(make34506(scope));
    }, env);
  }

  // F27876
  function make27876(env) {
    return H.capture(function fn27876(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make34507(scope));
    }, env);
  }

  // F27877
  function make27877(env) {
    return H.capture(function fn27877(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      return H.generator(make34508(scope));
    }, env);
  }

  // F27878
  function make27878(env) {
    return H.capture(function fn27878(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make34509(scope));
    }, env);
  }

  // F34502
  function make34502(env) {
    return H.capture(function fn34502() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env.p;
      r2 = r1[0];
      r1 = r2.isCurrent;
      r2 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      r1 = void 0;
      if (r2) {
        r2 = env;
        r2 = r2[0];
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F34503
  function make34503(env) {
    return H.capture(function fn34503() {
      return void 0;
    }, env);
  }

  // F34504 · ?anon_0_
  function make34504(env) {
    return H.capture(function fn34504(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 336; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 299; continue; }
              handler = 288;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 288;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 288;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 288;
              r5 = 1;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r9 = env.p;
              r7 = H.scope(r9);
              r8 = r1[0];
              r7[0] = r8;
              r8 = r1[1];
              r7[1] = r8;
              r13 = r9[0];
              r12 = r9[1];
              r9 = r12[2];
              r11 = void 0;
              r9 = Reflect.apply(r13, r11, [r9]);
              r10 = r9.chunked;
              r9 = r8.length;
              r8 = {chunkSize: null, isStale: null};
              r12 = r12[4];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.DEFAULT_CHUNK_SIZE;
              r8.chunkSize = r12;
              r12 = make37637(r7);
              r8.isStale = r12;
              r7 = make37636(r7);
              r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 260:
              handler = 288;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 279:
              handler = 288;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 288:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 299:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 322; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 322:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 334:
              handler = -1;
              throw r0;
            case 336:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F34505 · ?anon_0_
  function make34505(env) {
    return H.capture(function fn34505(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 932; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 895; continue; }
              handler = 884;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r8 = 0;
              if (r8 === r7) { block = 712; continue; }
              r5 = 1;
              if (r5 === r7) { block = 627; continue; }
              if (r4 === r7) { block = 235; continue; }
              if (r6 === r7) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (!(r3 === r4)) { block = 124; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 107:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 116:
              handler = 884;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
            case 124:
              handler = 884;
              r7 = r1[1];
              r9 = {items: null, hasMore: null, oldestSeq: null, toolResults: null};
              r10 = r7[4];
              r9.items = r10;
              r10 = r7[3];
              r10 = r10.hasMore;
              r9.hasMore = r10;
              r10 = r7[3];
              r10 = r10.oldestSeq;
              r9.oldestSeq = r10;
              r7 = r7[3];
              r7 = r7.toolResults;
              r9.toolResults = r7;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 207:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 226:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 235:
              handler = 884;
              if (r3 === r5) { block = 618; continue; }
              if (r3 === r4) { block = 599; continue; }
              r7 = r1[1];
              r7 = r7[1];
              r7 = r7.length;
              if (r7 === r8) { block = 336; continue; }
              r7 = r1[1];
              r7 = r7[1];
              r7 = r7.length;
              if (r7 === r5) { block = 322; continue; }
              r7 = r1[1];
              r8 = r7[1];
              r7 = r8.slice;
              r8 = Reflect.apply(r7, r8, []);
              r7 = r8.reverse;
              r8 = Reflect.apply(r7, r8, []);
              r7 = r8.flat;
              r8 = Reflect.apply(r7, r8, []);
              block = 334; continue;
            case 322:
              handler = 884;
              r7 = r1[1];
              r7 = r7[1];
              r8 = r7[0];
            case 334:
              handler = 884;
              block = 340; continue;
            case 336:
              handler = 884;
              r8 = [];
            case 340:
              handler = 884;
              r7 = r1[1];
              r7[4] = r8;
              r8 = r7[0];
              r7 = r8.isCurrent;
              r8 = Reflect.apply(r7, r8, []);
              r7 = r1[1];
              if (r8) { block = 448; continue; }
              r9 = {items: null, hasMore: null, oldestSeq: null, toolResults: null};
              r8 = r7[4];
              r9.items = r8;
              r8 = r7[3];
              r8 = r8.hasMore;
              r9.hasMore = r8;
              r8 = r7[3];
              r8 = r8.oldestSeq;
              r9.oldestSeq = r8;
              r8 = r7[3];
              r8 = r8.toolResults;
              r9.toolResults = r8;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 448:
              handler = 884;
              r7 = r7[3];
              r9 = r7.hasMore;
              r7 = r1[1];
              r8 = r1[2];
              if (r9) { block = 549; continue; }
              r13 = r8[10];
              r12 = r7[0];
              r11 = r7[4];
              r14 = r8[0];
              r9 = r8[1];
              r9 = r9[5];
              r10 = void 0;
              r9 = Reflect.apply(r14, r10, [r9]);
              r14 = r9.messageWatermark;
              r9 = r7[4];
              r9 = Reflect.apply(r14, r10, [r9]);
              r10 = Reflect.apply(r13, r10, [r12, r11, r9]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 549:
              handler = 884;
              r10 = r8[8];
              r9 = r7[0];
              r8 = r7[4];
              r7 = void 0;
              r8 = Reflect.apply(r10, r7, [r9, r8]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 599:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 618:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 627:
              handler = 884;
              if (r3 === r5) { block = 703; continue; }
              if (r3 === r4) { block = 684; continue; }
              r7 = r1[1];
              r7[3] = r0;
              r8 = r7[2];
              r7 = r8.drain;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 684:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 703:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 712:
              handler = 884;
              r5 = 1;
              if (r3 === r5) { block = 875; continue; }
              if (r3 === r4) { block = 856; continue; }
              r8 = env.p;
              r1[2] = r8;
              r7 = H.scope(r8);
              r1[1] = r7;
              r13 = r1[0];
              r7[0] = r13;
              r9 = void 0;
              r7[2] = r9;
              r7[3] = r9;
              r7[4] = r9;
              r10 = [];
              r7[1] = r10;
              r8 = r8[3];
              r8 = Reflect.apply(r8, r9, [r13]);
              r7[2] = r8;
              r12 = r13.loadFullHistory;
              r19 = r13.api;
              r18 = r13.sessionId;
              r17 = r13.address;
              r15 = make37639(r7);
              r16 = make37638(r7);
              r20 = r13;
              r7 = Reflect.apply(r12, r20, [r19, r18, r17, r16, r15]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 856:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 875:
              handler = 884;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 884:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 895:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 930; continue; }
              if (r3 === r4) { block = 918; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 918:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 930:
              handler = -1;
              throw r0;
            case 932:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F34506 · ?anon_0_
  function make34506(env) {
    return H.capture(function fn34506(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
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
              if (r0 === r4) { block = 413; continue; }
              r0 = arg2;
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = globalThis;
              if (r11 === r7) { block = 379; continue; }
            case 48:
              handler = 344;
              r2 = r4;
              r1[4] = r4;
              r11 = r1[5];
              if (r10 === r11) { block = 83; continue; }
              r11 = r1[6];
              r6 = r11;
              r1[7] = r10;
              r12 = r1[2];
              H.close(r12, true);
              throw r11;
            case 83:
              handler = 344;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 316; continue; }
              r11 = H.scope(null);
              r13 = r1[0];
              r12 = r1[1];
              r1[3] = r12;
              r14 = r12;
              r12 = H.begin(r14);
              r1[3] = r14;
              r1[2] = r12;
              r14 = void 0;
            case 131:
              handler = 344;
              r15 = r1[3];
              r12 = r1[2];
              step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
              r16 = r12;
              r1[2] = r16;
              r12 = r14;
              if (r16 === r9) { block = 226; continue; }
              r1[7] = r5;
              r16 = r15.seq;
              r17 = H.globalValue("Number");
              r15 = r17.isSafeInteger;
              r15 = Reflect.apply(r15, r17, [r16]);
              if (!r15) { block = 217; continue; }
              if (r16 <= r10) { block = 217; continue; }
              if (r12 === r9) { block = 201; continue; }
              r15 = r12;
              if (!(r16 < r15)) { block = 208; continue; }
            case 201:
              handler = 344;
              r11[0] = r16;
              r15 = r16;
            case 208:
              handler = 344;
              r1[7] = r10;
              r14 = r15;
              block = 131; continue;
            case 217:
              handler = 344;
              r1[7] = r10;
              r14 = r12;
              block = 131; continue;
            case 226:
              handler = 344;
              if (r12 === r9) { block = 297; continue; }
              r12 = r13.isCurrent;
              r12 = Reflect.apply(r12, r13, []);
              if (r12) { block = 262; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 262:
              handler = 344;
              r12 = r13.setMessages;
              r11 = make37640(r11);
              r11 = Reflect.apply(r12, r13, [r11]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 297:
              handler = 344;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 316:
              handler = 344;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 335:
              handler = 344;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 344:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[6] = r11;
              r11 = r1[7];
              if (r10 === r11) { block = 370; continue; }
              r1[5] = r5;
              block = 48; continue;
            case 370:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 379:
              handler = -1;
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 399; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 399:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 411:
              handler = -1;
              throw r0;
            case 413:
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

  // F34507 · ?anon_0_
  function make34507(env) {
    return H.capture(function fn34507(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 506; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 469; continue; }
              handler = 458;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 181; continue; }
              r5 = 1;
              if (r3 === r5) { block = 172; continue; }
              if (r3 === r4) { block = 153; continue; }
              r5 = r1[3];
              r7 = r5[0];
              r5 = r7.isCurrent;
              r5 = Reflect.apply(r5, r7, []);
              if (r5) { block = 110; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 110:
              handler = 458;
              r5 = r1[3];
              r8 = r5[0];
              r7 = r8.setMessages;
              r5 = make37643(r5);
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 153:
              handler = 458;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 172:
              handler = 458;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 181:
              handler = 458;
              r5 = 1;
              if (r3 === r5) { block = 449; continue; }
              if (r3 === r4) { block = 430; continue; }
              r7 = H.scope(null);
              r1[3] = r7;
              r10 = r1[0];
              r7[0] = r10;
              r8 = r1[1];
              r7[1] = r8;
              r9 = r1[2];
              r7[2] = r9;
              r11 = void 0;
              r7[3] = r11;
              r7[4] = r11;
              r9 = r10.isCurrent;
              r9 = Reflect.apply(r9, r10, []);
              if (r9) { block = 274; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 274:
              handler = 458;
              r9 = env.p;
              r10 = globalThis;
              r12 = H.globalValue("Set");
              r13 = void 0;
              r17 = r13;
              r12 = Reflect.construct(r12, []);
              r12 = H.isObject(r12) ? r12 : r13;
              r7[3] = r12;
              r10 = H.globalValue("Set");
              r12 = void 0;
              r17 = r12;
              r10 = Reflect.construct(r10, []);
              r10 = H.isObject(r10) ? r10 : r12;
              r7[4] = r10;
              r13 = r9[0];
              r12 = r9[1];
              r9 = r12[2];
              r9 = Reflect.apply(r13, r11, [r9]);
              r10 = r9.chunked;
              r9 = r8.length;
              r8 = {chunkSize: null, isStale: null};
              r12 = r12[4];
              r12 = Reflect.apply(r13, r11, [r12]);
              r12 = r12.DEFAULT_CHUNK_SIZE;
              r8.chunkSize = r12;
              r12 = make37642(r7);
              r8.isStale = r12;
              r7 = make37641(r7);
              r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 430:
              handler = 458;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 449:
              handler = 458;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 458:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 469:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 492; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 492:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 504:
              handler = -1;
              throw r0;
            case 506:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F34508 · ?anon_0_
  function make34508(env) {
    return H.capture(function fn34508(arg1, arg2) {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 401; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 364; continue; }
              handler = 353;
              r2 = r4;
              r1[3] = r4;
              r5 = 1;
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 325; continue; }
              r9 = r1[0];
              r7 = r1[1];
              r8 = r7.items;
              r1[2] = r8;
              r5 = null;
              if (!(r8 == r5)) { block = 94; continue; }
              r5 = [];
              r1[2] = r5;
            case 94:
              handler = 353;
              r5 = env.p;
              r14 = r1[2];
              r13 = r14.map;
              r12 = r5[0];
              r11 = r5[1];
              r8 = r11[5];
              r10 = void 0;
              r8 = Reflect.apply(r12, r10, [r8]);
              r8 = r8.normalizeStructuralItem;
              r8 = Reflect.apply(r13, r14, [r8]);
              r13 = r9.isCurrent;
              r13 = Reflect.apply(r13, r9, []);
              if (r13) { block = 172; continue; }
              r14 = r5[14];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 172:
              handler = 353;
              r11 = r11[5];
              r11 = Reflect.apply(r12, r10, [r11]);
              r11 = r11.messageWatermark;
              r12 = Reflect.apply(r11, r10, [r8]);
              r15 = r9.installHistory;
              r14 = r7.toolResults;
              r11 = r7.hasMore;
              r13 = true;
              r10 = void 0;
              if (!(r11 === r13)) { block = 224; continue; }
              r10 = r7.oldestSeq;
            case 224:
              handler = 353;
              r11 = false;
              r22 = r9;
              r21 = r8;
              r20 = false;
              r19 = r12;
              r18 = true;
              r17 = r14;
              r16 = r10;
              r10 = Reflect.apply(r15, r22, [r21, r20, r19, r18, r17, r16]);
              r10 = r9.prefetchDims;
              r10 = Reflect.apply(r10, r9, [r8, r11]);
              r10 = r9.releaseHistoryBarrier;
              r10 = Reflect.apply(r10, r9, [r12, r11]);
              r10 = r9.applyHasMore;
              r7 = r7.hasMore;
              r7 = Reflect.apply(r10, r9, [r11, r7]);
              r7 = r9.onCoveredByHistory;
              r7 = Reflect.apply(r7, r9, [r8]);
              r7 = r5[14];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 325:
              handler = 353;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 344:
              handler = 353;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 353:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 364:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 387; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 387:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 399:
              handler = -1;
              throw r0;
            case 401:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F34509 · ?anon_0_
  function make34509(env) {
    return H.capture(function fn34509(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 1687; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1650; continue; }
              handler = 1639;
              r2 = r4;
              r1[4] = r4;
              r9 = r1[3];
              r8 = 0;
              if (r8 === r9) { block = 1122; continue; }
              r5 = 1;
              if (r5 === r9) { block = 862; continue; }
              if (r4 === r9) { block = 621; continue; }
              if (r6 === r9) { block = 383; continue; }
              r7 = 4;
              if (r7 === r9) { block = 145; continue; }
              if (r3 === r5) { block = 136; continue; }
              if (r3 === r4) { block = 117; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 117:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 136:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 145:
              handler = 1639;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              r7 = r1[1];
              r7[5] = r0;
              r9 = r7[0];
              r7 = r9.isCurrent;
              r7 = Reflect.apply(r7, r9, []);
              if (r7) { block = 211; continue; }
              r7 = r1[2];
              r9 = r7[14];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 211:
              handler = 1639;
              r7 = r1[1];
              r9 = r1[2];
              r13 = r7[0];
              r11 = r13.applyHasMore;
              r10 = r7[5];
              r10 = r10.hasMore;
              r12 = true;
              r10 = Reflect.apply(r11, r13, [r12, r10]);
              r11 = r7[0];
              r10 = r11.releaseHistoryBarrier;
              r13 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r14 = void 0;
              r9 = Reflect.apply(r13, r14, [r9]);
              r13 = r9.messageWatermark;
              r9 = r7[5];
              r9 = r9.items;
              r9 = Reflect.apply(r13, r14, [r9]);
              r9 = Reflect.apply(r10, r11, [r9, r12]);
              r10 = r7[0];
              r9 = r10.onCoveredByHistory;
              r7 = r7[5];
              r7 = r7.items;
              r7 = Reflect.apply(r9, r10, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {skipped: false, authoritative: true, repairedHead: true};
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 355:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 374:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 383:
              handler = 1639;
              if (r3 === r5) { block = 612; continue; }
              if (r3 === r4) { block = 593; continue; }
              r7 = r1[1];
              r7[6] = r0;
              r9 = r7[0];
              r7 = r9.isCurrent;
              r7 = Reflect.apply(r7, r9, []);
              if (r7) { block = 449; continue; }
              r7 = r1[2];
              r9 = r7[14];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 449:
              handler = 1639;
              r7 = r1[1];
              r9 = r1[2];
              r13 = r7[0];
              r11 = r13.applyHasMore;
              r10 = r7[6];
              r10 = r10.hasMore;
              r12 = true;
              r10 = Reflect.apply(r11, r13, [r12, r10]);
              r11 = r7[0];
              r10 = r11.releaseHistoryBarrier;
              r13 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r14 = void 0;
              r9 = Reflect.apply(r13, r14, [r9]);
              r13 = r9.messageWatermark;
              r9 = r7[6];
              r9 = r9.items;
              r9 = Reflect.apply(r13, r14, [r9]);
              r9 = Reflect.apply(r10, r11, [r9, r12]);
              r10 = r7[0];
              r9 = r10.onCoveredByHistory;
              r7 = r7[6];
              r7 = r7.items;
              r7 = Reflect.apply(r9, r10, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r9 = {skipped: false, authoritative: true, repairedHead: false};
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 593:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 612:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 621:
              handler = 1639;
              if (r3 === r5) { block = 853; continue; }
              if (r3 === r4) { block = 834; continue; }
              r7 = r1[1];
              r7[4] = r0;
              r9 = r7[0];
              r7 = r9.isCurrent;
              r7 = Reflect.apply(r7, r9, []);
              if (r7) { block = 687; continue; }
              r7 = r1[2];
              r9 = r7[14];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 687:
              handler = 1639;
              r7 = r1[1];
              r9 = r7[4];
              r7 = "resyncRequired";
              r7 = r7 in r9;
              if (!r7) { block = 723; continue; }
              r7 = r1[1];
              r7 = r7[4];
              r7 = r7.resyncRequired;
              if (r7) { block = 781; continue; }
            case 723:
              handler = 1639;
              r7 = r1[1];
              r9 = r1[2];
              r11 = r9[12];
              r10 = r7[0];
              r9 = r7[4];
              r7 = void 0;
              r9 = Reflect.apply(r11, r7, [r10, r9]);
              r7 = 5;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 781:
              handler = 1639;
              r7 = r1[1];
              r9 = r1[2];
              r10 = r9[6];
              r9 = r7[0];
              r7 = void 0;
              r9 = Reflect.apply(r10, r7, [r9]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 834:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 853:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 862:
              handler = 1639;
              if (r3 === r5) { block = 1113; continue; }
              if (r3 === r4) { block = 1094; continue; }
              r5 = r1[1];
              r5[2] = r0;
              r7 = r5[0];
              r5 = r7.isCurrent;
              r5 = Reflect.apply(r5, r7, []);
              if (r5) { block = 928; continue; }
              r5 = r1[2];
              r7 = r5[14];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 928:
              handler = 1639;
              r5 = r1[1];
              r7 = r5[2];
              if (!r7) { block = 1358; continue; }
              r5 = r5[2];
              r5 = r5.known;
              if (!r5) { block = 1358; continue; }
              r5 = r1[1];
              r7 = r5[2];
              r7 = r7.seq;
              r5 = r5[1];
              if (!(r7 <= r5)) { block = 1358; continue; }
              r5 = r1[1];
              r7 = r5[0];
              r5 = r7.localComplete;
              r5 = Reflect.apply(r5, r7, []);
              if (!r5) { block = 1358; continue; }
              r5 = r1[1];
              r7 = r5[0];
              r5 = r7.getMessages;
              r9 = Reflect.apply(r5, r7, []);
              r7 = r9.some;
              r5 = void 0;
              r5 = make37645(r5);
              r5 = Reflect.apply(r7, r9, [r5]);
              if (r5) { block = 1358; continue; }
              r5 = r1[1];
              r7 = r5[0];
              r5 = r7.settle;
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {skipped: true, authoritative: false, repairedHead: false};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1094:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1113:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1122:
              handler = 1639;
              r5 = 1;
              if (r3 === r5) { block = 1630; continue; }
              if (r3 === r4) { block = 1611; continue; }
              r10 = env.p;
              r1[2] = r10;
              r11 = H.scope(null);
              r1[1] = r11;
              r9 = r1[0];
              r11[0] = r9;
              r7 = void 0;
              r11[1] = r7;
              r11[2] = r7;
              r11[3] = r7;
              r11[4] = r7;
              r11[5] = r7;
              r11[6] = r7;
              r12 = r9.isCurrent;
              r12 = Reflect.apply(r12, r9, []);
              if (r12) { block = 1226; continue; }
              r12 = r10[14];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r12;
              return r10;
            case 1226:
              handler = 1639;
              r10 = r9.localWatermark;
              r10 = Reflect.apply(r10, r9, []);
              r11[1] = r10;
              r11 = r9.forceFull;
              if (r11) { block = 1358; continue; }
              r11 = r9.historyReady;
              r11 = Reflect.apply(r11, r9, []);
              if (!r11) { block = 1358; continue; }
              r11 = globalThis;
              r12 = H.globalValue("Number");
              r11 = r12.isSafeInteger;
              r11 = Reflect.apply(r11, r12, [r10]);
              if (!r11) { block = 1358; continue; }
              if (!(r10 > r8)) { block = 1358; continue; }
              r12 = r9.api;
              r11 = r12.sessionHead;
              r10 = r9.sessionId;
              r9 = r9.address;
              r10 = Reflect.apply(r11, r12, [r10, r9]);
              r9 = r10.catch;
              r7 = make37644(r7);
              r7 = Reflect.apply(r9, r10, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1358:
              handler = 1639;
              r5 = r1[1];
              r5 = r5[0];
              r5 = r5.forceFull;
              r13 = void 0;
              r7 = void 0;
              if (r5) { block = 1459; continue; }
              r5 = r1[1];
              r9 = r5[0];
              r5 = r9.historyReady;
              r5 = Reflect.apply(r5, r9, []);
              r7 = void 0;
              if (!r5) { block = 1459; continue; }
              r5 = r1[1];
              r9 = globalThis;
              r10 = H.globalValue("Number");
              r9 = r10.isSafeInteger;
              r5 = r5[1];
              r5 = Reflect.apply(r9, r10, [r5]);
              r7 = void 0;
              if (!r5) { block = 1459; continue; }
              r5 = r1[1];
              r5 = r5[1];
              r5 = r5 > r8;
              r7 = void 0;
              if (!r5) { block = 1459; continue; }
              r5 = r1[1];
              r7 = r5[1];
            case 1459:
              handler = 1639;
              r5 = r1[1];
              r5[3] = r7;
              r7 = r5[3];
              if (!(r7 === r13)) { block = 1522; continue; }
              r7 = r1[2];
              r8 = r7[6];
              r7 = r5[0];
              r8 = Reflect.apply(r8, r13, [r7]);
              r1[3] = r6;
              r7 = 1;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1522:
              handler = 1639;
              r7 = r5[0];
              r12 = r7.api;
              r11 = r12.messages;
              r7 = r5[0];
              r20 = r7.sessionId;
              r17 = r5[3];
              r7 = r5[0];
              r16 = r7.address;
              r5 = r5[0];
              r15 = r5.fresh;
              r18 = 200;
              r21 = r12;
              r19 = void 0;
              r7 = Reflect.apply(r11, r21, [r20, r19, r18, r17, r16, r15]);
              r1[3] = r4;
              r5 = 1;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1611:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1630:
              handler = 1639;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1639:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1650:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1685; continue; }
              if (r3 === r4) { block = 1673; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1673:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1685:
              handler = -1;
              throw r0;
            case 1687:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37636
  function make37636(env) {
    return H.capture(function fn37636(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[0];
      r1 = r3.isCurrent;
      r1 = Reflect.apply(r1, r3, []);
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = env.p;
      r1 = H.scope(r1);
      r6 = arg1;
      r5 = arg2;
      r4 = r2[1];
      r2 = r4.slice;
      r2 = Reflect.apply(r2, r4, [r6, r5]);
      r1[0] = r2;
      r2 = r3.setMessages;
      r1 = make38654(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37637 · isStale
  function make37637(env) {
    return H.capture(function isStale() {
      const value = env[0];
      const get_isCurrent = value.isCurrent;
      const value2 = Reflect.apply(get_isCurrent, value, []);
      return !value2;
    }, env);
  }

  // F37638
  function make37638(env) {
    return H.capture(function fn37638() {
      const value = env[0];
      const get_isCurrent = value.isCurrent;
      const value2 = Reflect.apply(get_isCurrent, value, []);
      return !value2;
    }, env);
  }

  // F37639
  function make37639(env) {
    return H.capture(function fn37639(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = H.scope(env);
      r3 = arg2;
      r1[0] = r3;
      r5 = r2[0];
      r4 = r5.isCurrent;
      r4 = Reflect.apply(r4, r5, []);
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r7 = arg1;
      r6 = r7.map;
      r4 = env.p;
      r8 = r4[0];
      r5 = r4[1];
      r5 = r5[5];
      r0 = void 0;
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = r5.normalizeStructuralItem;
      r7 = Reflect.apply(r6, r7, [r5]);
      r1[1] = r7;
      r6 = r2[1];
      r5 = r6.push;
      r5 = Reflect.apply(r5, r6, [r7]);
      r5 = r3.first;
      r3 = r2[2];
      r2 = r3.push;
      r4 = r4[2];
      r4 = r4.default;
      if (!(r5)) {
        r5 = make38656(r1);
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = Reflect.apply(r2, r3, [r5]);
        return r0;
      }
      r1 = make38655(r1);
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F37640
  function make37640(env) {
    return H.capture(function fn37640(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.filter;
      r0 = env;
      r0 = make38657(r0);
      r0 = Reflect.apply(r2, r1, [r0]);
      r3 = r0.length;
      r2 = r1.length;
      if (!(!(r3 === r2))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37641
  function make37641(env) {
    return H.capture(function fn37641(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r2 = arg2;
            r0 = 1;
            if (!(r3 < r2)) { block = 86; continue; }
          case 16:
            r5 = r4[1];
            r6 = r5[r3];
            r8 = r4[3];
            r7 = r8.add;
            r5 = r6.id;
            r5 = Reflect.apply(r7, r8, [r5]);
            r7 = r6.seq;
            r5 = r3;
            if (!(typeof r7 === "number")) { block = 78; continue; }
            r8 = r4[4];
            r7 = r8.add;
            r6 = r6.seq;
            r6 = Reflect.apply(r7, r8, [r6]);
          case 78:
            r3 = r5 + r0;
            if (r3 < r2) { block = 16; continue; }
          case 86:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F37642 · isStale
  function make37642(env) {
    return H.capture(function isStale() {
      const value = env[0];
      const get_isCurrent = value.isCurrent;
      const value2 = Reflect.apply(get_isCurrent, value, []);
      return !value2;
    }, env);
  }

  // F37643
  function make37643(env) {
    return H.capture(function fn37643(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.filter;
      r0 = env;
      r0 = make38658(r0);
      r0 = Reflect.apply(r2, r1, [r0]);
      r3 = r0.length;
      r2 = r1.length;
      if (!(!(r3 === r2))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37644
  function make37644(env) {
    return H.capture(function fn37644() {
      return null;
    }, env);
  }

  // F37645
  function make37645(env) {
    return H.capture(function fn37645(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.kind;
      r3 = "compaction";
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.compactionState;
        r2 = "running";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F38654
  function make38654(env) {
    return H.capture(function fn38654(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_upsertMessagesMany = value4.upsertMessagesMany;
      const value5 = env[0];
      return get_upsertMessagesMany(arg1, value5);
    }, env);
  }

  // F38655
  function make38655(env) {
    return H.capture(function fn38655() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make39103(scope));
    }, env);
  }

  // F38656
  function make38656(env) {
    return H.capture(function fn38656() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make39104(scope));
    }, env);
  }

  // F38657
  function make38657(env) {
    return H.capture(function fn38657(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3.pending;
      if (!(r1)) {
        r2 = r3.seq;
        r1 = !(typeof r2 === "number");
      }
      if (!(r1)) {
        r2 = env;
        r3 = r3.seq;
        r2 = r2[0];
        r1 = r3 >= r2;
      }
      return r1;
    }, env);
  }

  // F38658
  function make38658(env) {
    return H.capture(function fn38658(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r5 = arg1;
      r1 = r5.pending;
      if (!(r1)) {
        r6 = r4[3];
        r3 = r6.has;
        r2 = r5.id;
        r1 = Reflect.apply(r3, r6, [r2]);
      }
      if (!(r1)) {
        r3 = r5.seq;
        r2 = typeof r3 === "number";
        if (!(!(typeof r3 === "number"))) {
          r7 = r4[4];
          r6 = r7.has;
          r3 = r5.seq;
          r3 = Reflect.apply(r6, r7, [r3]);
          if (!(r3)) {
            r5 = r5.seq;
            r4 = r4[2];
            r3 = r5 > r4;
          }
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F39103 · ?anon_0_
  function make39103(env) {
    return H.capture(function fn39103() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 307; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 270; continue; }
              handler = 259;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 231; continue; }
              r7 = env.p;
              r5 = r7.p;
              r9 = r5[0];
              r5 = r9.isCurrent;
              r5 = Reflect.apply(r5, r9, []);
              if (r5) { block = 106; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 106:
              handler = 259;
              r12 = r9.installHistory;
              r8 = r7[1];
              r5 = r7.p.p;
              r11 = r5[0];
              r5 = r5[1];
              r10 = r5[5];
              r5 = void 0;
              r10 = Reflect.apply(r11, r5, [r10]);
              r10 = r10.messageWatermark;
              r11 = Reflect.apply(r10, r5, [r8]);
              r7 = r7[0];
              r10 = r7.toolResults;
              r13 = r7.hasMore;
              if (!r13) { block = 175; continue; }
              r5 = r7.oldestSeq;
            case 175:
              handler = 259;
              r7 = true;
              r20 = r9;
              r19 = r8;
              r18 = true;
              r17 = r11;
              r16 = true;
              r15 = r10;
              r14 = r5;
              r5 = Reflect.apply(r12, r20, [r19, r18, r17, r16, r15, r14]);
              r5 = r9.prefetchDims;
              r5 = Reflect.apply(r5, r9, [r8, r7]);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 231:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 250:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 259:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 270:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 293; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 293:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 305:
              handler = -1;
              throw r0;
            case 307:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F39104 · ?anon_0_
  function make39104(env) {
    return H.capture(function fn39104() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 259; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 222; continue; }
              handler = 211;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 211;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 211;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 211;
              r5 = 1;
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 183; continue; }
              r7 = env.p;
              r8 = r7.p.p;
              r10 = r8[4];
              r8 = r7.p;
              r9 = r8[0];
              r8 = r7[1];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 183:
              handler = 211;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 202:
              handler = 211;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 211:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 222:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 257; continue; }
              if (r3 === r4) { block = 245; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 245:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 257:
              handler = -1;
              throw r0;
            case 259:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  return make2565(void 0);
};

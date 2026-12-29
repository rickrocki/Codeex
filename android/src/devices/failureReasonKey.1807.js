// Metro 1807 · failureReasonKey
module.exports = function(H) {
  // F1808
  function make1808(env) {
    return H.capture(function module1807(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make12600(void 0);
      scope[3] = make12602(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MIGRATION_PAIR_CONCURRENCY = void 0;
      exports.MIGRATION_TICKET_CONCURRENCY = void 0;
      exports.failureReasonKey = make12605(scope);
      exports.failureReasonOf = make12606(scope);
      exports.isPayloadExpired = make12603(void 0);
      exports.mapWithLimit = make12601(scope);
      exports.missingReasonKey = make12604(scope);
      exports.summarizeImport = make12607(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      exports.MIGRATION_TICKET_CONCURRENCY = 3;
      exports.MIGRATION_PAIR_CONCURRENCY = 2;
      scope[1] = "devices.sync.reason.";
      const value5 = ["timeout", "timed out", "超时", "逾時", "タイムアウト"];
      scope[4] = value5;
      const value6 = ["ticket", "券", "用过或已过期", "已经被用过", "已经失效", "已过期", "expired"];
      scope[5] = value6;
      const value7 = ["no-address", "noaddress", "no address", "address", "地址", "位址", "接続先"];
      scope[6] = value7;
      return void 0;
    }, env);
  }

  // F12600 · normalizeLimit
  function make12600(env) {
    return H.capture(function normalizeLimit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = 1;
      r2 = r1;
      if (!(!(typeof r5 === "number"))) {
        r3 = globalThis;
        r6 = H.globalValue("Number");
        r4 = r6.isFinite;
        r4 = Reflect.apply(r4, r6, [r5]);
        r2 = r1;
        if (r4) {
          r4 = H.globalValue("Math");
          r3 = r4.floor;
          r2 = Reflect.apply(r3, r4, [r5]);
        }
      }
      r0 = r2 >= r1;
      if (r0) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F12601 · mapWithLimit
  function make12601(env) {
    return H.capture(function mapWithLimit(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F12602 · _mapWithLimit
  function make12602(env) {
    return H.capture(function _mapWithLimit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make23817(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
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

  // F12603 · isPayloadExpired
  function make12603(env) {
    return H.capture(function isPayloadExpired(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r0 = null;
      r2 = null;
      if (r1) {
        r3 = r1.exp;
        r2 = null;
        if (!(!(typeof r3 === "number"))) {
          r3 = globalThis;
          r5 = H.globalValue("Number");
          r4 = r5.isFinite;
          r3 = r1.exp;
          r3 = Reflect.apply(r4, r5, [r3]);
          r2 = null;
          if (r3) {
            r2 = r1.exp;
          }
        }
      }
      if (!(r2 === r0)) {
        r1 = arg2;
        r0 = r1 >= r2;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F12604 · missingReasonKey
  function make12604(env) {
    return H.capture(function missingReasonKey(arg1) {
      const value = env[1];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, arg1]);
    }, env);
  }

  // F12605 · failureReasonKey
  function make12605(env) {
    return H.capture(function failureReasonKey(arg1) {
      const value = env[1];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, arg1]);
    }, env);
  }

  // F12606 · failureReasonOf
  function make12606(env) {
    return H.capture(function failureReasonOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r0 = null;
      r1 = r2 == r0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r2.code;
      }
      r3 = "";
      r4 = r3;
      if (!(!(typeof r5 === "string"))) {
        r4 = r5;
      }
      r5 = [];
      r5[0] = r4;
      r1 = r2 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r2.i18nKey;
      }
      r4 = r3;
      if (!(!(typeof r7 === "string"))) {
        r4 = r7;
      }
      r5[1] = r4;
      r1 = r2 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r2.message;
      }
      r4 = r3;
      if (!(!(typeof r7 === "string"))) {
        r4 = r7;
      }
      r5[2] = r4;
      r0 = r2 == r0;
      r6 = void 0;
      if (!(r0)) {
        r6 = r2.name;
      }
      r4 = r3;
      if (!(!(typeof r6 === "string"))) {
        r4 = r6;
      }
      r5[3] = r4;
      if (!(!(typeof r2 === "string"))) {
        r3 = r2;
      }
      r2 = env;
      r5[4] = r3;
      r4 = r5.join;
      r3 = " ";
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r4.toLowerCase;
      r3 = Reflect.apply(r3, r4, []);
      r6 = r2[4];
      r4 = H.scope(null);
      r4[0] = r3;
      r5 = r6.some;
      r4 = make23818(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        r6 = r2[5];
        r4 = H.scope(null);
        r4[0] = r3;
        r5 = r6.some;
        r4 = make23818(r4);
        r4 = Reflect.apply(r5, r6, [r4]);
        if (!(r4)) {
          r4 = r2[6];
          r2 = H.scope(null);
          r2[0] = r3;
          r3 = r4.some;
          r2 = make23818(r2);
          r2 = Reflect.apply(r3, r4, [r2]);
          if (!(r2)) {
            r2 = "failed";
            return r2;
          }
          r2 = "no-address";
          return r2;
        }
        r2 = "ticket";
        return r2;
      }
      r2 = "timeout";
      return r2;
    }, env);
  }

  // F12607 · summarizeImport
  function make12607(env) {
    return H.capture(function summarizeImport(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      r0 = null;
      r1 = r6 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r6.sessions;
      }
      r5 = globalThis;
      r7 = H.globalValue("Array");
      r3 = r7.isArray;
      r8 = Reflect.apply(r3, r7, [r2]);
      r7 = 0;
      if (r8) {
        r7 = r2.length;
      }
      r2 = {moved: null, already: null, failed: null};
      r2.moved = r7;
      r1 = r6 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6.already;
      }
      r9 = H.globalValue("Array");
      r8 = r9.isArray;
      r9 = Reflect.apply(r8, r9, [r7]);
      r8 = r7;
      r7 = 0;
      if (r9) {
        r7 = r8.length;
      }
      r2.already = r7;
      r0 = r6 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r6.failed;
      }
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r5 = Reflect.apply(r5, r6, [r4]);
      r3 = 0;
      if (r5) {
        r3 = r4.length;
      }
      r2.failed = r3;
      return r2;
    }, env);
  }

  // F23817
  function make23817(env) {
    return H.capture(function fn23817(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32388(scope));
    }, env);
  }

  // F23818
  function make23818(env) {
    return H.capture(function fn23818(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F32388 · ?anon_0_
  function make32388(env) {
    return H.capture(function fn32388(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 461; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 424; continue; }
              handler = 413;
              r2 = r4;
              r1[5] = r4;
              r5 = r1[4];
              r11 = 0;
              if (r11 === r5) { block = 122; continue; }
              r5 = 1;
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 94; continue; }
              r5 = r1[3];
              r7 = r5[2];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 94:
              handler = 413;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 113:
              handler = 413;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 122:
              handler = 413;
              r5 = 1;
              if (r3 === r5) { block = 404; continue; }
              if (r3 === r4) { block = 385; continue; }
              r13 = env.p;
              r9 = H.scope(r13);
              r1[3] = r9;
              r12 = r1[0];
              r16 = r1[1];
              r7 = r1[2];
              r9[0] = r7;
              r10 = void 0;
              r9[1] = r10;
              r9[2] = r10;
              r9[3] = r10;
              r8 = globalThis;
              r14 = H.globalValue("Array");
              r7 = r14.isArray;
              r7 = Reflect.apply(r7, r14, [r12]);
              if (r7) { block = 208; continue; }
              r12 = [];
            case 208:
              handler = 413;
              r9[1] = r12;
              r15 = H.globalValue("Array");
              r18 = r12.length;
              r14 = void 0;
              r19 = r14;
              r7 = Reflect.construct(r15, [r18]);
              r7 = H.isObject(r7) ? r7 : r14;
              r9[2] = r7;
              r14 = r12.length;
              if (r14 === r11) { block = 366; continue; }
              r15 = H.globalValue("Math");
              r14 = r15.min;
              r13 = r13[2];
              r13 = Reflect.apply(r13, r10, [r16]);
              r12 = r12.length;
              r14 = Reflect.apply(r14, r15, [r13, r12]);
              r9[3] = r11;
              r9 = make36822(r9);
              r13 = Reflect.apply(r9, r10, []);
              r10 = H.globalValue("Promise");
              r9 = r10.all;
              r12 = H.globalValue("Array");
              r11 = r12.from;
              r8 = {length: null};
              r8.length = r14;
              r8 = Reflect.apply(r11, r12, [r8, r13]);
              r8 = Reflect.apply(r9, r10, [r8]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 366:
              handler = 413;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 385:
              handler = 413;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 404:
              handler = 413;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 413:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 424:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 459; continue; }
              if (r3 === r4) { block = 447; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 447:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 459:
              handler = -1;
              throw r0;
            case 461:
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

  // F36822
  function make36822(env) {
    return H.capture(function fn36822() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const value2 = make38352(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38353(scope);
    }, env);
  }

  // F38352
  function make38352(env) {
    return H.capture(function fn38352() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[4] = 0;
      return H.generator(make38932(scope));
    }, env);
  }

  // F38353 · runner
  function make38353(env) {
    return H.capture(function runner() {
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

  // F38932 · ?anon_0_
  function make38932(env) {
    return H.capture(function fn38932() {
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
              if (r0 === r4) { block = 441; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 407; continue; }
            case 49:
              handler = 372;
              r2 = r4;
              r1[7] = r4;
              r11 = r1[6];
              if (r10 === r11) { block = 163; continue; }
              if (r5 === r11) { block = 126; continue; }
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 94; continue; }
              r12 = r1[0];
              r11 = r1[1];
              r11[r12] = r0;
              r1[4] = r10;
              block = 195; continue;
            case 94:
              handler = 372;
              r1[4] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 117:
              handler = 372;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 126:
              handler = 372;
              r11 = r1[2];
              r12 = r1[3];
              r13 = r1[5];
              r6 = r13;
              r1[4] = r10;
              r12 = r12.p;
              r12 = r12[2];
              r11 = r11[0];
              r12[r11] = r13;
              block = 195; continue;
            case 163:
              handler = 372;
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 344; continue; }
              r1[3] = r8;
              r11 = H.scope(null);
              r1[2] = r11;
              r11[0] = r9;
            case 195:
              handler = 372;
              r12 = r1[2];
              r11 = r1[3];
              r11 = r11.p;
              r13 = r11[3];
              r12[0] = r13;
              r13 = r13 + r5;
              r11[3] = r13;
              r12 = r12[0];
              r11 = r11[1];
              r11 = r11.length;
              if (r12 >= r11) { block = 325; continue; }
              r11 = r1[2];
              r12 = r1[3];
              r1[4] = r5;
              r12 = r12.p;
              r13 = r12[2];
              r1[1] = r13;
              r13 = r11[0];
              r1[0] = r13;
              r13 = r12[0];
              r14 = r12[1];
              r12 = r11[0];
              r12 = r14[r12];
              r11 = r11[0];
              r12 = Reflect.apply(r13, r9, [r12, r11]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 325:
              handler = 372;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 344:
              handler = 372;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 363:
              handler = 372;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 372:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[5] = r11;
              r11 = r1[4];
              if (r10 === r11) { block = 398; continue; }
              r1[6] = r5;
              block = 49; continue;
            case 398:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 407:
              handler = -1;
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

  return make1808(void 0);
};

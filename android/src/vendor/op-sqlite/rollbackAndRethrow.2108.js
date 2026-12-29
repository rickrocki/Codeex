// Metro 2108 · rollbackAndRethrow
module.exports = function(H) {
  // F2109
  function make2109(env) {
    return H.capture(function module2108(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = make14751(scope);
      scope[2] = make14752(scope);
      scope[3] = make14753(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.rollbackAndRethrow = make14750(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F14750 · rollbackAndRethrow
  function make14750(env) {
    return H.capture(function rollbackAndRethrow(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
      r2 = env;
      r2 = r2[1];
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

  // F14751 · _rollbackAndRethrow
  function make14751(env) {
    return H.capture(function _rollbackAndRethrow() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make25479(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[1] = r2;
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

  // F14752 · withRollbackError
  function make14752(env) {
    return H.capture(function withRollbackError(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg3;
              r0 = null;
              r3 = r2 == r0;
              r1 = void 0;
              r4 = void 0;
              if (r3) { block = 20; continue; }
              r4 = Reflect.apply(r2, r1, []);
            case 20:
              handler = -1;
              r2 = arg1;
              r1 = arg2;
              r3 = true;
              if (r4 === r3) { block = 56; continue; }
              if (r2 === r0) { block = 54; continue; }
              if (!(typeof r2 === "object")) { block = 54; continue; }
              handler = 52;
              r2.rollbackError = r1;
              block = 54; continue;
            case 52:
              handler = -1;
              r0 = caught;
            case 54:
              handler = -1;
              return r2;
            case 56:
              handler = -1;
              r3 = env;
              r0 = globalThis;
              r4 = H.globalValue("Error");
              r5 = r3[3];
              r3 = 0;
              r5 = Reflect.apply(r5, r3, [r1]);
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r0 = "[op-sqlite] ROLLBACK failed and the connection is still inside a transaction: ";
              r6 = Reflect.apply(r3, r0, [r5]);
              r3 = void 0;
              r7 = r3;
              r0 = Reflect.construct(r4, [r6]);
              r0 = H.isObject(r0) ? r0 : r3;
              r0.cause = r2;
              r0.rollbackError = r1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F14753 · messageOf
  function make14753(env) {
    return H.capture(function messageOf(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r0 = r2 instanceof r3;
      if (!(r0)) {
        r1 = H.globalValue("String");
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      } else {
        r1 = r2.message;
      }
      return r1;
    }, env);
  }

  // F25479
  function make25479(env) {
    return H.capture(function fn25479(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33203(scope));
    }, env);
  }

  // F33203 · ?anon_0_
  function make33203(env) {
    return H.capture(function fn33203(arg1, arg2, arg3) {
      "use strict";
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 359; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = false;
              r9 = env.p;
              r8 = null;
              if (r13 === r7) { block = 325; continue; }
            case 53:
              handler = 290;
              r2 = r4;
              r1[8] = r4;
              r13 = r1[7];
              if (r12 === r13) { block = 166; continue; }
              if (r5 === r13) { block = 126; continue; }
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 94; continue; }
              r1[6] = r12;
              r13 = r1[3];
              r13 = r13[0];
              throw r13;
            case 94:
              handler = 290;
              r1[6] = r12;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 117:
              handler = 290;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 126:
              handler = 290;
              r13 = r1[3];
              r14 = r1[4];
              r16 = r1[5];
              r6 = r16;
              r1[6] = r12;
              r15 = r14[2];
              r14 = r13[0];
              r13 = r13[1];
              r13 = Reflect.apply(r15, r12, [r14, r16, r13]);
              throw r13;
            case 166:
              handler = 290;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 262; continue; }
              r1[4] = r9;
              r15 = H.scope(null);
              r1[3] = r15;
              r13 = r1[0];
              r15[0] = r13;
              r14 = r1[1];
              r16 = r1[2];
              r15[1] = r16;
              r17 = r16 == r8;
              r15 = void 0;
              if (r17) { block = 221; continue; }
              r15 = Reflect.apply(r16, r11, []);
            case 221:
              handler = 290;
              if (r15 === r10) { block = 260; continue; }
              r1[6] = r5;
              r15 = Reflect.apply(r14, r11, []);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 260:
              handler = 290;
              throw r13;
            case 262:
              handler = 290;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 281:
              handler = 290;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 290:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[5] = r13;
              r13 = r1[6];
              if (r12 === r13) { block = 316; continue; }
              r1[7] = r5;
              block = 53; continue;
            case 316:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 325:
              handler = -1;
              if (r3 === r5) { block = 357; continue; }
              if (r3 === r4) { block = 345; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 345:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 357:
              handler = -1;
              throw r0;
            case 359:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  return make2109(void 0);
};

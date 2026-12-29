// Metro 2196 · applyEntitlement
module.exports = function(H) {
  // F2197
  function make2197(env) {
    return H.capture(function module2196(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make15510(void 0);
      const fn_applyEntitlement = make15511(scope);
      scope[6] = fn_applyEntitlement;
      const fn_refreshEntitlement = make15512(scope);
      scope[7] = fn_refreshEntitlement;
      scope[8] = make15513(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyEntitlement = fn_applyEntitlement;
      exports.ensureEntitlement = make15514(scope);
      exports.getEntitlementSnapshot = make15507(scope);
      exports.hasEntitlement = make15509(void 0);
      exports.refreshEntitlement = fn_refreshEntitlement;
      exports.subscribeEntitlement = make15508(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {known: false, entitlement: null};
      const value6 = {kind: "none"};
      value5.entitlement = value6;
      scope[3] = value5;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F15507 · getEntitlementSnapshot
  function make15507(env) {
    return H.capture(function getEntitlementSnapshot() {
      return env[3];
    }, env);
  }

  // F15508 · subscribeEntitlement
  function make15508(env) {
    return H.capture(function subscribeEntitlement(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26048(scope);
    }, env);
  }

  // F15509 · hasEntitlement
  function make15509(env) {
    return H.capture(function hasEntitlement(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2.known;
      if (r1) {
        r2 = r2.entitlement;
        r3 = r2.kind;
        r2 = "none";
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F15510 · sameEntitlement
  function make15510(env) {
    return H.capture(function sameEntitlement(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r5 = r3.kind;
      r4 = r2.kind;
      if (!(!(r5 === r4))) {
        r5 = r3.kind;
        r4 = "subscription";
        r0 = r5 !== r4;
        if (!(r0)) {
          r3 = r3.expiresAt;
          r2 = r2.expiresAt;
          r0 = r3 === r2;
        }
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F15511 · applyEntitlement
  function make15511(env) {
    return H.capture(function applyEntitlement(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r0 = r1[3];
              r0 = r0.known;
              if (!r0) { block = 44; continue; }
              r4 = r1[5];
              r0 = r1[3];
              r2 = r0.entitlement;
              r0 = void 0;
              r2 = Reflect.apply(r4, r0, [r2, r3]);
              if (r2) { block = 99; continue; }
            case 44:
              handler = -1;
              r2 = {known: true, entitlement: null};
              r2.entitlement = r3;
              r1[3] = r2;
              r1 = r1[4];
              r2 = r1;
              r3 = H.begin(r2);
              r1 = void 0;
            case 70:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r1) { block = 97; continue; }
              handler = 90;
              r4 = Reflect.apply(r4, r1, []);
              block = 70; continue;
            case 90:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 97:
              handler = -1;
              return r1;
            case 99:
              handler = -1;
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

  // F15512 · refreshEntitlement
  function make15512(env) {
    return H.capture(function refreshEntitlement() {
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

  // F15513 · _refreshEntitlement
  function make15513(env) {
    return H.capture(function _refreshEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26049(r4);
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

  // F15514 · ensureEntitlement
  function make15514(env) {
    return H.capture(function ensureEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[3];
      r2 = r2.known;
      if (!(r2)) {
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r1 = r1[3];
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F26048
  function make26048(env) {
    return H.capture(function fn26048() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26049
  function make26049(env) {
    return H.capture(function fn26049() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make33534(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33534 · ?anon_0_
  function make33534(env) {
    return H.capture(function fn33534() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 910; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 873; continue; }
              handler = 862;
              r2 = r4;
              r1[4] = r4;
              r8 = r1[3];
              r5 = 0;
              if (r5 === r8) { block = 732; continue; }
              r5 = 1;
              if (r5 === r8) { block = 536; continue; }
              if (r4 === r8) { block = 424; continue; }
              if (r6 === r8) { block = 334; continue; }
              r7 = 4;
              if (r7 === r8) { block = 222; continue; }
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 194; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r8[4] = r0;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[5];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.pickStrongerEntitlement;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r9, r11, [r7]);
              r12 = r7.pickStrongerEntitlement;
              r9 = r8[2];
              r7 = r8[3];
              r9 = Reflect.apply(r12, r11, [r9, r7]);
              r7 = r8[4];
              r7 = Reflect.apply(r10, r11, [r9, r7]);
              r8[1] = r7;
              block = 350; continue;
            case 194:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 213:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 222:
              handler = 862;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 306; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[3] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.pullTelegramEntitlement;
              r7 = r7[0];
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 5;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 306:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 325:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 334:
              handler = 862;
              if (r3 === r5) { block = 415; continue; }
              if (r3 === r4) { block = 396; continue; }
              r7 = r1[1];
              r7[1] = r0;
            case 350:
              handler = 862;
              r8 = r1[1];
              r7 = r1[2];
              r10 = r7[6];
              r9 = r8[1];
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r8 = r7[3];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 396:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 415:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 424:
              handler = 862;
              if (r3 === r5) { block = 527; continue; }
              if (r3 === r4) { block = 508; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[2] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.currentUsdtEntitlement;
              r7 = r7[0];
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 508:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 527:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 536:
              handler = 862;
              if (r3 === r5) { block = 723; continue; }
              if (r3 === r4) { block = 704; continue; }
              r7 = r1[2];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7.usesCreem;
              r11 = Reflect.apply(r7, r9, []);
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[0];
              r8 = r8[1];
              if (r11) { block = 653; continue; }
              r11 = r8[6];
              r11 = Reflect.apply(r10, r9, [r11]);
              r12 = r11.currentEntitlement;
              r11 = r7[0];
              r12 = Reflect.apply(r12, r9, [r11]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 653:
              handler = 862;
              r8 = r8[3];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.refreshCreemEntitlement;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 704:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 723:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 732:
              handler = 862;
              r5 = 1;
              if (r3 === r5) { block = 853; continue; }
              if (r3 === r4) { block = 834; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 791; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r9 = Reflect.apply(r10, r11, []);
            case 791:
              handler = 862;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 834:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 853:
              handler = 862;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 862:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 873:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 908; continue; }
              if (r3 === r4) { block = 896; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 896:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 908:
              handler = -1;
              throw r0;
            case 910:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2197(void 0);
};

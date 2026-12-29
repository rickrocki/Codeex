// Metro 2197 · currentEntitlement
module.exports = function(H) {
  // F2198
  function make2198(env) {
    return H.capture(function module2197(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[5] = make15515(scope);
      scope[6] = make15519(scope);
      scope[7] = make15521(scope);
      scope[8] = make15523(scope);
      scope[9] = make15525(scope);
      scope[10] = make15527(scope);
      scope[13] = make15528(scope);
      scope[14] = make15529(scope);
      scope[15] = make15530(scope);
      scope[16] = make15531(scope);
      scope[17] = make15533(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PRODUCT_LIFETIME = void 0;
      exports.PRODUCT_MONTHLY = void 0;
      exports.currentEntitlement = make15532(scope);
      exports.loadProducts = make15518(scope);
      exports.manageSubscriptions = make15524(scope);
      exports.originalAppVersion = make15526(scope);
      exports.purchase = make15520(scope);
      exports.purchasesAvailable = make15516(scope);
      exports.restore = make15522(scope);
      exports.storeName = make15517(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[2] = value8;
      exports.PRODUCT_MONTHLY = "aihub.monthly";
      scope[3] = "aihub.monthly";
      exports.PRODUCT_LIFETIME = "aihub.lifetime";
      scope[4] = "aihub.lifetime";
      scope[11] = "dsh.mobile.entitlement.v1";
      scope[12] = 86400000;
      return void 0;
    }, env);
  }

  // F15515 · loadBridge
  function make15515(env) {
    return H.capture(function loadBridge() {
      var r0, r1, r2, r3;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = void 0;
              handler = 52;
              r0 = env;
              r0 = r0[1];
              r0 = r0.NativeModules;
              r2 = r0.DSHStoreKit;
              r1 = r2;
              r0 = null;
              if (!r2) { block = 50; continue; }
              r2 = r1;
              r2 = r2.getProducts;
              r0 = null;
              if (!(typeof r2 === "function")) { block = 50; continue; }
              r0 = r1;
            case 50:
              handler = -1;
              return r0;
            case 52:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F15516 · purchasesAvailable
  function make15516(env) {
    return H.capture(function purchasesAvailable() {
      const value = env[5];
      const value2 = value();
      return value2 !== null;
    }, env);
  }

  // F15517 · storeName
  function make15517(env) {
    return H.capture(function storeName() {
      return "App Store";
    }, env);
  }

  // F15518 · loadProducts
  function make15518(env) {
    return H.capture(function loadProducts() {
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

  // F15519 · _loadProducts
  function make15519(env) {
    return H.capture(function _loadProducts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26050(r4);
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

  // F15520 · purchase
  function make15520(env) {
    return H.capture(function purchase(arg1) {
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

  // F15521 · _purchase
  function make15521(env) {
    return H.capture(function _purchase() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26051(r4);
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

  // F15522 · restore
  function make15522(env) {
    return H.capture(function restore() {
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

  // F15523 · _restore
  function make15523(env) {
    return H.capture(function _restore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26052(r4);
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

  // F15524 · manageSubscriptions
  function make15524(env) {
    return H.capture(function manageSubscriptions() {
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

  // F15525 · _manageSubscriptions
  function make15525(env) {
    return H.capture(function _manageSubscriptions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26053(r4);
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

  // F15526 · originalAppVersion
  function make15526(env) {
    return H.capture(function originalAppVersion() {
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

  // F15527 · _originalAppVersion
  function make15527(env) {
    return H.capture(function _originalAppVersion() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26054(r4);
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

  // F15528 · readCache
  function make15528(env) {
    return H.capture(function readCache() {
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

  // F15529 · _readCache
  function make15529(env) {
    return H.capture(function _readCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26055(r4);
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

  // F15530 · writeCache
  function make15530(env) {
    return H.capture(function writeCache(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F15531 · _writeCache
  function make15531(env) {
    return H.capture(function _writeCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26056(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F15532 · currentEntitlement
  function make15532(env) {
    return H.capture(function currentEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F15533 · _currentEntitlement
  function make15533(env) {
    return H.capture(function _currentEntitlement() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26057(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F26050
  function make26050(env) {
    return H.capture(function fn26050() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make33535(scope));
    }, env);
  }

  // F26051
  function make26051(env) {
    return H.capture(function fn26051(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make33536(scope));
    }, env);
  }

  // F26052
  function make26052(env) {
    return H.capture(function fn26052() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make33537(scope));
    }, env);
  }

  // F26053
  function make26053(env) {
    return H.capture(function fn26053() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make33538(scope));
    }, env);
  }

  // F26054
  function make26054(env) {
    return H.capture(function fn26054() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33539(scope));
    }, env);
  }

  // F26055
  function make26055(env) {
    return H.capture(function fn26055() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33540(scope));
    }, env);
  }

  // F26056
  function make26056(env) {
    return H.capture(function fn26056(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      scope[4] = 0;
      return H.generator(make33541(scope));
    }, env);
  }

  // F26057
  function make26057(env) {
    return H.capture(function fn26057() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      const value2 = H.generator(make33542(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33535 · ?anon_0_
  function make33535(env) {
    return H.capture(function fn33535() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 352; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 318; continue; }
            case 49:
              handler = 290;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 158; continue; }
              if (r5 === r6) { block = 131; continue; }
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 99; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 99:
              handler = 290;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 122:
              handler = 290;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 131:
              handler = 290;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r11 = [];
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 158:
              handler = 290;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 262; continue; }
              r6 = r9[5];
              r12 = Reflect.apply(r6, r8, []);
              if (r12) { block = 200; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r11 = [];
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 200:
              handler = 290;
              r1[2] = r5;
              r11 = r12.getProducts;
              r13 = r9[3];
              r6 = [];
              r6[0] = r13;
              r13 = r9[4];
              r6[1] = r13;
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 262:
              handler = 290;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 281:
              handler = 290;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 290:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 309; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 309:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 318:
              handler = -1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 338; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 338:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 350:
              handler = -1;
              throw r0;
            case 352:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F33536 · ?anon_0_
  function make33536(env) {
    return H.capture(function fn33536(arg1) {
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
              if (r0 === r4) { block = 522; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = env.p;
              r10 = globalThis;
              r8 = true;
              if (r14 === r7) { block = 488; continue; }
            case 53:
              handler = 453;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[2];
              if (r13 === r14) { block = 314; continue; }
              if (r5 === r14) { block = 215; continue; }
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 183; continue; }
              r14 = r1[1];
              r14[0] = r0;
              r15 = {ok: null, cancelled: null, error: null};
              r16 = r14[0];
              r16 = r16.ok;
              r16 = r16 === r8;
              r15.ok = r16;
              r16 = r14[0];
              r16 = r16.cancelled;
              r16 = r16 === r8;
              r15.cancelled = r16;
              r14 = r14[0];
              r14 = r14.error;
              if (r14) { block = 156; continue; }
              r14 = null;
            case 156:
              handler = 453;
              r15.error = r14;
              r1[4] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 183:
              handler = 453;
              r1[4] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 206:
              handler = 453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 215:
              handler = 453;
              r14 = r1[1];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r13;
              r14[1] = r15;
              r15 = r14[1];
              r14 = H.globalValue("Error");
              r14 = r15 instanceof r14;
              r15 = r1[1];
              if (r14) { block = 272; continue; }
              r16 = H.globalValue("String");
              r14 = r15[1];
              r14 = Reflect.apply(r16, r12, [r14]);
              block = 281; continue;
            case 272:
              handler = 453;
              r15 = r15[1];
              r14 = r15.message;
            case 281:
              handler = 453;
              r15 = {ok: false, cancelled: false, error: null};
              r15.error = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 314:
              handler = 453;
              if (r3 === r5) { block = 444; continue; }
              if (r3 === r4) { block = 425; continue; }
              r14 = H.scope(null);
              r1[1] = r14;
              r16 = r1[0];
              r14[0] = r12;
              r14 = r11[5];
              r15 = Reflect.apply(r14, r12, []);
              if (r15) { block = 383; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {ok: false, cancelled: false, error: "unavailable"};
              r14 = {value: null, done: true};
              r14.value = r17;
              return r14;
            case 383:
              handler = 453;
              r1[4] = r5;
              r14 = r15.purchase;
              r15 = Reflect.apply(r14, r15, [r16]);
              r1[2] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 425:
              handler = 453;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 444:
              handler = 453;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 453:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[3] = r14;
              r14 = r1[4];
              if (r13 === r14) { block = 479; continue; }
              r1[2] = r5;
              block = 53; continue;
            case 479:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 488:
              handler = -1;
              if (r3 === r5) { block = 520; continue; }
              if (r3 === r4) { block = 508; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 508:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 520:
              handler = -1;
              throw r0;
            case 522:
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

  // F33537 · ?anon_0_
  function make33537(env) {
    return H.capture(function fn33537() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 575; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = globalThis;
              r8 = true;
              if (r14 === r7) { block = 541; continue; }
            case 53:
              handler = 506;
              r2 = r4;
              r1[4] = r4;
              r14 = r1[1];
              if (r13 === r14) { block = 359; continue; }
              if (r5 === r14) { block = 252; continue; }
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 220; continue; }
              r14 = r1[0];
              r14[0] = r0;
              r14 = r14[0];
              r17 = r14.productIds;
              if (r17) { block = 117; continue; }
              r17 = [];
            case 117:
              handler = 506;
              r14 = r1[0];
              r16 = r17.filter;
              r15 = r14.p;
              r15 = make37277(r15);
              r15 = Reflect.apply(r16, r17, [r15]);
              r14[1] = r15;
              r15 = {ok: null, productIds: null, error: null};
              r16 = r14[0];
              r16 = r16.ok;
              r16 = r16 === r8;
              r15.ok = r16;
              r16 = r14[1];
              r15.productIds = r16;
              r14 = r14[0];
              r14 = r14.error;
              if (r14) { block = 193; continue; }
              r14 = null;
            case 193:
              handler = 506;
              r15.error = r14;
              r1[3] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 220:
              handler = 506;
              r1[3] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 243:
              handler = 506;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 252:
              handler = 506;
              r14 = r1[0];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r13;
              r14[2] = r15;
              r15 = {ok: false, productIds: null, error: null};
              r16 = [];
              r15.productIds = r16;
              r16 = r14[2];
              r14 = H.globalValue("Error");
              r14 = r16 instanceof r14;
              r16 = r1[0];
              if (r14) { block = 327; continue; }
              r17 = H.globalValue("String");
              r14 = r16[2];
              r14 = Reflect.apply(r17, r11, [r14]);
              block = 336; continue;
            case 327:
              handler = 506;
              r16 = r16[2];
              r14 = r16.message;
            case 336:
              handler = 506;
              r15.error = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 359:
              handler = 506;
              if (r3 === r5) { block = 497; continue; }
              if (r3 === r4) { block = 478; continue; }
              r14 = H.scope(r12);
              r1[0] = r14;
              r14[0] = r11;
              r14[1] = r11;
              r14 = r12[5];
              r15 = Reflect.apply(r14, r11, []);
              if (r15) { block = 437; continue; }
              r16 = {ok: false, productIds: null, error: "unavailable"};
              r14 = [];
              r16.productIds = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r16;
              return r14;
            case 437:
              handler = 506;
              r1[3] = r5;
              r14 = r15.restore;
              r15 = Reflect.apply(r14, r15, []);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 478:
              handler = 506;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 497:
              handler = 506;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 506:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 532; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 532:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 541:
              handler = -1;
              if (r3 === r5) { block = 573; continue; }
              if (r3 === r4) { block = 561; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 561:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 573:
              handler = -1;
              throw r0;
            case 575:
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

  // F33538 · ?anon_0_
  function make33538(env) {
    return H.capture(function fn33538() {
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
              if (r0 === r4) { block = 306; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 272; continue; }
            case 49:
              handler = 244;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[2] = r10;
              block = 118; continue;
            case 82:
              handler = 244;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 244;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 114:
              handler = 244;
              r1[2] = r10;
            case 118:
              handler = 244;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 244;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r6 = r9[5];
              r11 = Reflect.apply(r6, r8, []);
              if (r11) { block = 175; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 175:
              handler = 244;
              r1[2] = r5;
              r6 = r11.manageSubscriptions;
              r11 = Reflect.apply(r6, r11, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 216:
              handler = 244;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 235:
              handler = 244;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 244:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 263; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 263:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 272:
              handler = -1;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 292; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 292:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 304:
              handler = -1;
              throw r0;
            case 306:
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

  // F33539 · ?anon_0_
  function make33539(env) {
    return H.capture(function fn33539() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 425; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              if (r6 === r7) { block = 391; continue; }
            case 49:
              handler = 363;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 222; continue; }
              if (r5 === r6) { block = 203; continue; }
              if (r3 === r5) { block = 194; continue; }
              if (r3 === r4) { block = 171; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r13 = r6[0];
              r12 = null;
              if (!(typeof r13 === "string")) { block = 148; continue; }
              r13 = r6[0];
              r6 = r13.trim;
              r6 = Reflect.apply(r6, r13, []);
              r6 = r6.length;
              r6 = r6 > r11;
              r12 = null;
              if (!r6) { block = 148; continue; }
              r6 = r1[0];
              r13 = r6[0];
              r6 = r13.trim;
              r12 = Reflect.apply(r6, r13, []);
            case 148:
              handler = 363;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 171:
              handler = 363;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 194:
              handler = 363;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 203:
              handler = 363;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 222:
              handler = 363;
              if (r3 === r5) { block = 354; continue; }
              if (r3 === r4) { block = 335; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r6 = r9[1];
              r6 = r6.NativeModules;
              r12 = r6.DSHStoreKit;
              if (!r12) { block = 320; continue; }
              r6 = r12.originalAppVersion;
              if (!(typeof r6 === "function")) { block = 320; continue; }
              r1[2] = r5;
              r6 = r12.originalAppVersion;
              r12 = Reflect.apply(r6, r12, []);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 320:
              handler = 363;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 335:
              handler = 363;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 354:
              handler = 363;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 363:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 382; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 382:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 391:
              handler = -1;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 411; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 411:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 423:
              handler = -1;
              throw r0;
            case 425:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F33540 · ?anon_0_
  function make33540(env) {
    return H.capture(function fn33540() {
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
              if (r0 === r4) { block = 600; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = "none";
              r10 = "subscription";
              r9 = "lifetime";
              r8 = globalThis;
              if (r6 === r7) { block = 566; continue; }
            case 65:
              handler = 538;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r14 === r6) { block = 425; continue; }
              if (r5 === r6) { block = 406; continue; }
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 374; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r15 = r6[0];
              if (r15) { block = 138; continue; }
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              return r15;
            case 138:
              handler = 538;
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r15 = r6[0];
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[1] = r15;
              r6 = r6[1];
              r6 = r6.entitlement;
              if (!r6) { block = 355; continue; }
              r6 = r1[0];
              r6 = r6[1];
              r6 = r6.entitlement;
              if (!(typeof r6 === "object")) { block = 355; continue; }
              r6 = r1[0];
              r15 = r6[1];
              r15 = r15.entitlement;
              r15 = r15.kind;
              r6[2] = r15;
              r6 = r6[2];
              if (r6 === r9) { block = 251; continue; }
              r6 = r1[0];
              r15 = r6[2];
              if (r15 === r10) { block = 251; continue; }
              r6 = r6[2];
              if (!(r6 === r11)) { block = 336; continue; }
            case 251:
              handler = 538;
              r6 = r1[0];
              r15 = {entitlement: null, checkedAt: null};
              r16 = r6[1];
              r16 = r16.entitlement;
              r15.entitlement = r16;
              r6 = r6[1];
              r16 = r6.checkedAt;
              r6 = 0;
              if (!(typeof r16 === "number")) { block = 309; continue; }
              r16 = r1[0];
              r16 = r16[1];
              r6 = r16.checkedAt;
            case 309:
              handler = 538;
              r15.checkedAt = r6;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r15;
              return r6;
            case 336:
              handler = 538;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 355:
              handler = 538;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 374:
              handler = 538;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 397:
              handler = 538;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 406:
              handler = 538;
              r1[2] = r14;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 425:
              handler = 538;
              if (r3 === r5) { block = 529; continue; }
              if (r3 === r4) { block = 510; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r12;
              r6[1] = r12;
              r6[2] = r12;
              r1[2] = r5;
              r6 = r13[2];
              r16 = r6.default;
              r15 = r16.getItem;
              r6 = r13[11];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 510:
              handler = 538;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 529:
              handler = 538;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 538:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 557; continue; }
              r1[1] = r5;
              block = 65; continue;
            case 557:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 566:
              handler = -1;
              if (r3 === r5) { block = 598; continue; }
              if (r3 === r4) { block = 586; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 586:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 598:
              handler = -1;
              throw r0;
            case 600:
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

  // F33541 · ?anon_0_
  function make33541(env) {
    return H.capture(function fn33541(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 329; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 295; continue; }
            case 49:
              handler = 267;
              r2 = r4;
              r1[2] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[4] = r10;
              block = 118; continue;
            case 82:
              handler = 267;
              r1[4] = r10;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 267;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 114:
              handler = 267;
              r1[4] = r10;
            case 118:
              handler = 267;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 267;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 239; continue; }
              r17 = r1[0];
              r16 = r1[1];
              r1[4] = r5;
              r6 = r9[2];
              r13 = r6.default;
              r12 = r13.setItem;
              r11 = r9[11];
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r6 = {entitlement: null, checkedAt: null};
              r6.entitlement = r17;
              r6.checkedAt = r16;
              r6 = Reflect.apply(r14, r15, [r6]);
              r11 = Reflect.apply(r12, r13, [r11, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 239:
              handler = 267;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 258:
              handler = 267;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 267:
              handler = -1;
              r6 = caught;
              r11 = r1[4];
              if (r10 === r11) { block = 286; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 286:
              handler = -1;
              r2 = r7;
              r1[2] = r7;
              throw r6;
            case 295:
              handler = -1;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 315; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 315:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 327:
              handler = -1;
              throw r0;
            case 329:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F33542 · ?anon_0_
  function make33542(env) {
    return H.capture(function fn33542() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 839; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r16 = 0;
              r15 = void 0;
              r5 = 1;
              r14 = globalThis;
              r13 = env.p;
              r12 = 4;
              r11 = 5;
              r10 = "none";
              r9 = "subscription";
              r8 = "lifetime";
              if (r6 === r7) { block = 805; continue; }
            case 71:
              handler = 777;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r16 === r6) { block = 661; continue; }
              if (r5 === r6) { block = 507; continue; }
              if (r4 === r6) { block = 501; continue; }
              if (r7 === r6) { block = 355; continue; }
              if (r12 === r6) { block = 185; continue; }
              if (r3 === r5) { block = 176; continue; }
              if (r3 === r4) { block = 153; continue; }
              r6 = r1[1];
              r17 = r6[2];
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 153:
              handler = 777;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 176:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 185:
              handler = 777;
              if (r3 === r5) { block = 346; continue; }
              if (r3 === r4) { block = 323; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r17 = r6[2];
              if (!r17) { block = 261; continue; }
              r6 = r6[2];
              r6 = r6.kind;
              if (r6 === r8) { block = 270; continue; }
              r6 = r1[1];
              r6 = r6[2];
              r6 = r6.kind;
              if (r6 === r9) { block = 270; continue; }
              r6 = r1[1];
              r6 = r6[2];
              r6 = r6.kind;
              if (r6 === r10) { block = 270; continue; }
            case 261:
              handler = 777;
              r1[3] = r16;
              block = 545; continue;
            case 270:
              handler = 777;
              r6 = r1[1];
              r17 = r1[2];
              r18 = r17[15];
              r17 = r6[2];
              r6 = r6[0];
              r17 = Reflect.apply(r18, r15, [r17, r6]);
              r1[4] = r11;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 323:
              handler = 777;
              r1[3] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 346:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 355:
              handler = 777;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 473; continue; }
              r17 = r1[1];
              r17[3] = r0;
              r6 = r17[3];
              if (!r6) { block = 444; continue; }
              r6 = r1[2];
              r18 = r17[0];
              r17 = r17[3];
              r17 = r17.checkedAt;
              r17 = r18 - r17;
              r6 = r6[12];
              if (r17 > r6) { block = 444; continue; }
              r6 = r1[1];
              r6 = r6[3];
              r17 = r6.entitlement;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 444:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {kind: "none"};
              r6 = {value: null, done: true};
              r6.value = r17;
              return r6;
            case 473:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 492:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 501:
              handler = 777;
              r1[3] = r16;
              block = 545; continue;
            case 507:
              handler = 777;
              if (r3 === r5) { block = 652; continue; }
              if (r3 === r4) { block = 633; continue; }
              r6 = r1[1];
              r17 = r1[2];
              r17 = r17[5];
              r17 = Reflect.apply(r17, r15, []);
              r6[1] = r17;
              r6 = r6[1];
              if (r6) { block = 584; continue; }
            case 545:
              handler = 777;
              r6 = r1[2];
              r6 = r6[13];
              r17 = Reflect.apply(r6, r15, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 584:
              handler = 777;
              r6 = r1[1];
              r1[3] = r5;
              r17 = r6[1];
              r6 = r17.currentEntitlement;
              r17 = Reflect.apply(r6, r17, []);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 633:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 652:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 661:
              handler = 777;
              if (r3 === r5) { block = 768; continue; }
              if (r3 === r4) { block = 749; continue; }
              r1[2] = r13;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r15;
              r17 = r1[0];
              if (!(r17 === r15)) { block = 710; continue; }
              r19 = H.globalValue("Date");
              r18 = r19.now;
              r17 = Reflect.apply(r18, r19, []);
            case 710:
              handler = 777;
              r6[0] = r17;
              r6[1] = r15;
              r6[2] = r15;
              r6[3] = r15;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 749:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 768:
              handler = 777;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 777:
              handler = -1;
              r6 = caught;
              r17 = r1[3];
              if (r16 === r17) { block = 796; continue; }
              r1[4] = r4;
              block = 71; continue;
            case 796:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 805:
              handler = -1;
              if (r3 === r5) { block = 837; continue; }
              if (r3 === r4) { block = 825; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 825:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 837:
              handler = -1;
              throw r0;
            case 839:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F37277
  function make37277(env) {
    return H.capture(function fn37277(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r3 = arg1;
      r4 = r2[3];
      r0 = r3 === r4;
      if (!(r0)) {
        r2 = r2[4];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2198(void 0);
};

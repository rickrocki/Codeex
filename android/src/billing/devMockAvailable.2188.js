// Metro 2188 · devMockAvailable
module.exports = function(H) {
  // F2189
  function make2189(env) {
    return H.capture(function module2188(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_devMockAvailable = make15390(void 0);
      scope[3] = fn_devMockAvailable;
      scope[4] = make15392(scope);
      scope[5] = make15394(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MOCK_CHAINS = void 0;
      exports.MOCK_PRICES = void 0;
      exports.devMockAvailable = fn_devMockAvailable;
      exports.mockCreateOrder = make15395(scope);
      exports.mockEnabled = make15391(scope);
      exports.setMockEnabled = make15393(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      scope[2] = "dsh.dev.pay-mock";
      const value8 = {monthly: "1.99", quarter: "5.49", lifetime: "19.99"};
      exports.MOCK_PRICES = value8;
      const value9 = [];
      const value10 = {id: "polygon", label: "Polygon"};
      value9[0] = value10;
      const value11 = {id: "arbitrum", label: "Arbitrum One"};
      value9[1] = value11;
      const value12 = {id: "bsc", label: "BNB Chain"};
      value9[2] = value12;
      const value13 = {id: "tron", label: "TRON (TRC-20)"};
      value9[3] = value13;
      exports.MOCK_CHAINS = value9;
      scope[6] = value9;
      scope[7] = "0x4eba5254b3cc4f9bf083b031d444dcfeae80b1fe";
      scope[8] = "TA8f2m6ua5egL4XeFbbvSacRAbDqjYefjS";
      return void 0;
    }, env);
  }

  // F15390 · devMockAvailable
  function make15390(env) {
    return H.capture(function devMockAvailable() {
      return false;
    }, env);
  }

  // F15391 · mockEnabled
  function make15391(env) {
    return H.capture(function mockEnabled() {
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

  // F15392 · _mockEnabled
  function make15392(env) {
    return H.capture(function _mockEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26008(r4);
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

  // F15393 · setMockEnabled
  function make15393(env) {
    return H.capture(function setMockEnabled(arg1) {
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

  // F15394 · _setMockEnabled
  function make15394(env) {
    return H.capture(function _setMockEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26009(r4);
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

  // F15395 · mockCreateOrder
  function make15395(env) {
    return H.capture(function mockCreateOrder(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(null);
      r8 = arg1;
      r6 = arg2;
      r4[0] = r6;
      r1 = 1.99;
      r3 = "monthly";
      if (!(r8 === r3)) {
        r0 = 19.99;
        r3 = "quarter";
        if (!(!(r8 === r3))) {
          r0 = 5.49;
        }
        r1 = r0;
      }
      r3 = env;
      r7 = r3[6];
      r5 = r7.find;
      r4 = make26010(r4);
      r7 = Reflect.apply(r5, r7, [r4]);
      r4 = "tron";
      if (!(r6 === r4)) {
        r5 = r3[7];
      } else {
        r5 = r3[8];
      }
      r3 = {orderId: null, plan: null, network: null, label: null, address: null, amountUsdt: null, expiresAt: null, qr: ""};
      r4 = globalThis;
      r10 = H.globalValue("Date");
      r9 = r10.now;
      r11 = Reflect.apply(r9, r10, []);
      r9 = H.globalValue("HermesInternal");
      r10 = r9.concat;
      r9 = "mock_";
      r9 = Reflect.apply(r10, r9, [r11]);
      r3.orderId = r9;
      r3.plan = r8;
      r3.network = r6;
      if (r7) {
        r6 = r7.label;
      }
      r3.label = r6;
      r3.address = r5;
      r0 = 0.0037;
      r1 = r1 + r0;
      r5 = r1.toFixed;
      r0 = 4;
      r5 = Reflect.apply(r5, r1, [r0]);
      r3.amountUsdt = r5;
      r5 = H.globalValue("Date");
      r4 = r5.now;
      r4 = Reflect.apply(r4, r5, []);
      r0 = 3600000;
      r4 = r4 + r0;
      r3.expiresAt = r4;
      return r3;
    }, env);
  }

  // F26008
  function make26008(env) {
    return H.capture(function fn26008() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make33496(scope));
    }, env);
  }

  // F26009
  function make26009(env) {
    return H.capture(function fn26009(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make33497(scope));
    }, env);
  }

  // F26010
  function make26010(env) {
    return H.capture(function fn26010(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F33496 · ?anon_0_
  function make33496(env) {
    return H.capture(function fn33496() {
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
              if (r0 === r4) { block = 289; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 255; continue; }
            case 49:
              handler = 227;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 164; continue; }
              if (r5 === r6) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 109; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = "1";
              r11 = r0 === r6;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 109:
              handler = 227;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 132:
              handler = 227;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 141:
              handler = 227;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 164:
              handler = 227;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 199; continue; }
              r6 = r9[3];
              r6 = Reflect.apply(r6, r8, []);
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 199:
              handler = 227;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 218:
              handler = 227;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 227:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 246; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 246:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 255:
              handler = -1;
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 275; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 275:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 287:
              handler = -1;
              throw r0;
            case 289:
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

  // F33497 · ?anon_0_
  function make33497(env) {
    return H.capture(function fn33497(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 306; continue; }
              r0 = arguments[1];
              r3 = arg1;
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
              r1[1] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 181; continue; }
              if (r5 === r6) { block = 158; continue; }
              if (r4 === r6) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (!(r3 === r4)) { block = 120; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 103:
              handler = 244;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 112:
              handler = 244;
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 126; continue; }
            case 120:
              handler = 244;
              r1[3] = r10;
              block = 162; continue;
            case 126:
              handler = 244;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 149:
              handler = 244;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 158:
              handler = 244;
              r1[3] = r10;
            case 162:
              handler = 244;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 181:
              handler = 244;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r6 = r9[3];
              r6 = Reflect.apply(r6, r8, []);
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 216:
              handler = 244;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 235:
              handler = 244;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 244:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 263; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 263:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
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
              r1[1] = r0;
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

  return make2189(void 0);
};

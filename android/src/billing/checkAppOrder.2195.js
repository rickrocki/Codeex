// Metro 2195 · checkAppOrder
module.exports = function(H) {
  // F2196
  function make2196(env) {
    return H.capture(function module2195(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make15497(scope);
      scope[4] = make15498(scope);
      scope[5] = make15499(scope);
      scope[6] = make15500(scope);
      scope[7] = make15501(scope);
      scope[8] = make15503(scope);
      scope[9] = make15505(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.checkAppOrder = make15504(scope);
      exports.createAppOrder = make15502(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make15506(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "paymentFromPayload", value2]);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      return void 0;
    }, env);
  }

  // F15497 · apiBase
  function make15497(env) {
    return H.capture(function apiBase() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_creemRuntimeConfig = value4.creemRuntimeConfig;
      const value5 = get_creemRuntimeConfig();
      return value5.apiBase;
    }, env);
  }

  // F15498 · postJson
  function make15498(env) {
    return H.capture(function postJson(arg1, arg2) {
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

  // F15499 · _postJson
  function make15499(env) {
    return H.capture(function _postJson() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26044(r4);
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

  // F15500 · errorCode
  function make15500(env) {
    return H.capture(function errorCode(arg1) {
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

  // F15501 · _errorCode
  function make15501(env) {
    return H.capture(function _errorCode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26045(r4);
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

  // F15502 · createAppOrder
  function make15502(env) {
    return H.capture(function createAppOrder(arg1, arg2) {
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

  // F15503 · _createAppOrder
  function make15503(env) {
    return H.capture(function _createAppOrder() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26046(r4);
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

  // F15504 · checkAppOrder
  function make15504(env) {
    return H.capture(function checkAppOrder(arg1) {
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

  // F15505 · _checkAppOrder
  function make15505(env) {
    return H.capture(function _checkAppOrder() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26047(r4);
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

  // F15506 · get
  function make15506(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.paymentFromPayload;
    }, env);
  }

  // F26044
  function make26044(env) {
    return H.capture(function fn26044(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33530(scope));
    }, env);
  }

  // F26045
  function make26045(env) {
    return H.capture(function fn26045(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make33531(scope));
    }, env);
  }

  // F26046
  function make26046(env) {
    return H.capture(function fn26046(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make33532(scope));
    }, env);
  }

  // F26047
  function make26047(env) {
    return H.capture(function fn26047(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33533(scope));
    }, env);
  }

  // F33530 · ?anon_0_
  function make33530(env) {
    return H.capture(function fn33530(arg1, arg2) {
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
              if (r0 === r4) { block = 334; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 297; continue; }
              handler = 286;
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
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 86:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 286;
              r5 = 1;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r14 = r1[0];
              r13 = r1[1];
              r11 = globalThis;
              r10 = H.globalValue("fetch");
              r7 = env.p;
              r7 = r7[3];
              r9 = void 0;
              r12 = Reflect.apply(r7, r9, []);
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "";
              r8 = Reflect.apply(r8, r7, [r12, r14]);
              r7 = {method: "POST", headers: null, body: null};
              r12 = {"Content-Type": "application/json"};
              r7.headers = r12;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r11 = Reflect.apply(r11, r12, [r13]);
              r7.body = r11;
              r7 = Reflect.apply(r10, r9, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 286:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 297:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 320; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 320:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 332:
              handler = -1;
              throw r0;
            case 334:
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

  // F33531 · ?anon_0_
  function make33531(env) {
    return H.capture(function fn33531(arg1) {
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
              if (r0 === r4) { block = 356; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = "";
              if (r6 === r7) { block = 322; continue; }
            case 50:
              handler = 294;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 199; continue; }
              if (r5 === r6) { block = 176; continue; }
              if (r3 === r5) { block = 167; continue; }
              if (r3 === r4) { block = 144; continue; }
              r6 = r1[1];
              r6[0] = r0;
              r6 = r6[0];
              r6 = r6.error;
              r11 = r8;
              if (!(typeof r6 === "string")) { block = 121; continue; }
              r6 = r1[1];
              r6 = r6[0];
              r11 = r6.error;
            case 121:
              handler = 294;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 144:
              handler = 294;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 167:
              handler = 294;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 176:
              handler = 294;
              r1[3] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: "", done: true};
              return r6;
            case 199:
              handler = 294;
              if (r3 === r5) { block = 285; continue; }
              if (r3 === r4) { block = 266; continue; }
              r6 = H.scope(null);
              r1[1] = r6;
              r11 = r1[0];
              r6[0] = r9;
              r1[3] = r5;
              r6 = r11.json;
              r11 = Reflect.apply(r6, r11, []);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 266:
              handler = 294;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 285:
              handler = 294;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 294:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 313; continue; }
              r1[2] = r5;
              block = 50; continue;
            case 313:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 322:
              handler = -1;
              if (r3 === r5) { block = 354; continue; }
              if (r3 === r4) { block = 342; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 342:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 354:
              handler = -1;
              throw r0;
            case 356:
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

  // F33532 · ?anon_0_
  function make33532(env) {
    return H.capture(function fn33532(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 1460; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r21 = 5;
              r5 = 1;
              r20 = 0;
              r19 = env.p;
              r18 = void 0;
              r17 = "/v1/order";
              r16 = "";
              r15 = 4;
              r14 = null;
              r13 = 6;
              r12 = 503;
              r11 = 429;
              r10 = "account.usdtTooMany";
              r9 = "account.usdtTooFast";
              r8 = "order_rate_limited";
              if (r6 === r7) { block = 1426; continue; }
            case 96:
              handler = 1385;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r20 === r6) { block = 1242; continue; }
              if (r5 === r6) { block = 1076; continue; }
              if (r4 === r6) { block = 1043; continue; }
              if (r7 === r6) { block = 777; continue; }
              if (r15 === r6) { block = 686; continue; }
              if (r21 === r6) { block = 653; continue; }
              if (r3 === r5) { block = 644; continue; }
              if (r3 === r4) { block = 621; continue; }
              r6 = r1[2];
              r6[5] = r0;
              r1[4] = r20;
              r6 = r6[5];
              r6 = r6.orderId;
              r23 = r16;
              if (!(typeof r6 === "string")) { block = 210; continue; }
              r6 = r1[2];
              r6 = r6[5];
              r23 = r6.orderId;
            case 210:
              handler = 1385;
              r22 = {orderId: null, plan: null, network: null, label: null, address: null, amountUsdt: null, expiresAt: null, qr: null};
              r6 = r1[2];
              r22.orderId = r23;
              r23 = r6[0];
              r22.plan = r23;
              r6 = r6[5];
              r6 = r6.network;
              if (typeof r6 === "string") { block = 260; continue; }
              r6 = r1[2];
              r23 = r6[1];
              block = 274; continue;
            case 260:
              handler = 1385;
              r6 = r1[2];
              r6 = r6[5];
              r23 = r6.network;
            case 274:
              handler = 1385;
              r6 = r1[2];
              r22.network = r23;
              r6 = r6[5];
              r6 = r6.label;
              if (typeof r6 === "string") { block = 309; continue; }
              r6 = r1[2];
              r23 = r6[1];
              block = 322; continue;
            case 309:
              handler = 1385;
              r6 = r1[2];
              r6 = r6[5];
              r23 = r6.label;
            case 322:
              handler = 1385;
              r6 = r1[2];
              r22.label = r23;
              r6 = r6[5];
              r6 = r6.address;
              r23 = r16;
              if (!(typeof r6 === "string")) { block = 365; continue; }
              r6 = r1[2];
              r6 = r6[5];
              r23 = r6.address;
            case 365:
              handler = 1385;
              r6 = r1[2];
              r22.address = r23;
              r6 = r6[5];
              r6 = r6.amountUsdt;
              r23 = r16;
              if (!(typeof r6 === "string")) { block = 408; continue; }
              r6 = r1[2];
              r6 = r6[5];
              r23 = r6.amountUsdt;
            case 408:
              handler = 1385;
              r6 = r1[2];
              r22.amountUsdt = r23;
              r6 = r6[5];
              r6 = r6.expiresAt;
              r23 = 0;
              if (!(typeof r6 === "number")) { block = 450; continue; }
              r6 = r1[2];
              r6 = r6[5];
              r23 = r6.expiresAt;
            case 450:
              handler = 1385;
              r6 = r1[2];
              r22.expiresAt = r23;
              r6 = r6[5];
              r6 = r6.qr;
              r23 = r16;
              if (!(typeof r6 === "string")) { block = 493; continue; }
              r6 = r1[2];
              r6 = r6[5];
              r23 = r6.qr;
            case 493:
              handler = 1385;
              r6 = r1[2];
              r22.qr = r23;
              r6[6] = r22;
              r6 = r6[6];
              r6 = r6.orderId;
              if (r6 === r16) { block = 592; continue; }
              r6 = r1[2];
              r6 = r6[6];
              r6 = r6.address;
              if (r6 === r16) { block = 592; continue; }
              r6 = r1[2];
              r6 = r6[6];
              r6 = r6.amountUsdt;
              if (r6 === r16) { block = 592; continue; }
              r6 = r1[2];
              r22 = {ok: true, order: null};
              r6 = r6[6];
              r22.order = r6;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 592:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 621:
              handler = 1385;
              r1[4] = r20;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 644:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 653:
              handler = 1385;
              r1[4] = r20;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 686:
              handler = 1385;
              if (r3 === r5) { block = 768; continue; }
              if (r3 === r4) { block = 749; continue; }
              r6 = r1[2];
              r6[4] = r0;
              r22 = r6[4];
              r6 = r9;
              if (!(r22 === r8)) { block = 716; continue; }
              r6 = r10;
            case 716:
              handler = 1385;
              r22 = {ok: false, messageKey: null};
              r22.messageKey = r6;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 749:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 768:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 777:
              handler = 1385;
              if (r3 === r5) { block = 1034; continue; }
              if (r3 === r4) { block = 1011; continue; }
              r6 = r1[2];
              r6[3] = r0;
              r1[4] = r20;
              r6 = r6[3];
              r6 = r6.status;
              if (r6 === r11) { block = 963; continue; }
              r6 = r1[2];
              r6 = r6[3];
              r6 = r6.status;
              if (r6 === r12) { block = 934; continue; }
              r6 = r1[2];
              r6 = r6[3];
              r6 = r6.ok;
              if (r6) { block = 881; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 881:
              handler = 1385;
              r6 = r1[2];
              r6[5] = r14;
              r1[4] = r4;
              r22 = r6[3];
              r6 = r22.json;
              r22 = Reflect.apply(r6, r22, []);
              r1[5] = r13;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 934:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {ok: false, messageKey: "account.usdtBusy"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 963:
              handler = 1385;
              r6 = r1[2];
              r22 = r1[3];
              r22 = r22[6];
              r6 = r6[3];
              r22 = Reflect.apply(r22, r18, [r6]);
              r1[5] = r15;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 1011:
              handler = 1385;
              r1[4] = r20;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1034:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1043:
              handler = 1385;
              r1[4] = r20;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {ok: false, messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 1076:
              handler = 1385;
              if (r3 === r5) { block = 1233; continue; }
              if (r3 === r4) { block = 1214; continue; }
              r23 = r1[2];
              r23[2] = r0;
              r6 = r23[2];
              if (r6 === r16) { block = 1185; continue; }
              r6 = r1[3];
              r1[4] = r5;
              r22 = r6[4];
              r6 = {deviceToken: null, plan: null, network: null};
              r24 = r23[2];
              r6.deviceToken = r24;
              r24 = r23[0];
              r6.plan = r24;
              r23 = r23[1];
              r6.network = r23;
              r22 = Reflect.apply(r22, r18, [r17, r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 1185:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {ok: false, messageKey: "account.tgNeedSignIn"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 1214:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1233:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1242:
              handler = 1385;
              if (r3 === r5) { block = 1376; continue; }
              if (r3 === r4) { block = 1357; continue; }
              r1[3] = r19;
              r6 = H.scope(null);
              r1[2] = r6;
              r22 = r1[0];
              r6[0] = r22;
              r22 = r1[1];
              r6[1] = r22;
              r6[2] = r18;
              r6[3] = r18;
              r6[4] = r18;
              r6[5] = r18;
              r6[6] = r18;
              r22 = r19[0];
              r6 = r19[1];
              r6 = r6[0];
              r6 = Reflect.apply(r22, r18, [r6]);
              r6 = r6.readTelegramDevice;
              r22 = Reflect.apply(r6, r18, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 1357:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1376:
              handler = 1385;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1385:
              handler = -1;
              r6 = caught;
              r22 = r1[4];
              if (r20 === r22) { block = 1417; continue; }
              if (r5 === r22) { block = 1408; continue; }
              r1[5] = r21;
              block = 96; continue;
            case 1408:
              handler = -1;
              r1[5] = r4;
              block = 96; continue;
            case 1417:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1426:
              handler = -1;
              if (r3 === r5) { block = 1458; continue; }
              if (r3 === r4) { block = 1446; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1446:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1458:
              handler = -1;
              throw r0;
            case 1460:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33533 · ?anon_0_
  function make33533(env) {
    return H.capture(function fn33533(arg1) {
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
              if (r0 === r4) { block = 991; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r19 = 4;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = "/v1/order/status";
              r14 = "";
              r13 = null;
              r12 = 5;
              r11 = 404;
              r10 = 502;
              r9 = "mismatch";
              r8 = "paid";
              if (r6 === r7) { block = 957; continue; }
            case 89:
              handler = 916;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r18 === r6) { block = 792; continue; }
              if (r5 === r6) { block = 641; continue; }
              if (r4 === r6) { block = 608; continue; }
              if (r7 === r6) { block = 361; continue; }
              if (r19 === r6) { block = 328; continue; }
              if (r3 === r5) { block = 319; continue; }
              if (r3 === r4) { block = 296; continue; }
              r6 = r1[1];
              r6[3] = r0;
              r1[3] = r18;
              r20 = r6[3];
              r21 = r20 == r13;
              r6 = void 0;
              if (r21) { block = 179; continue; }
              r6 = r20.status;
            case 179:
              handler = 916;
              if (r6 === r8) { block = 267; continue; }
              r6 = r1[1];
              r20 = r6[3];
              r21 = r20 == r13;
              r6 = void 0;
              if (r21) { block = 205; continue; }
              r6 = r20.status;
            case 205:
              handler = 916;
              if (r6 === r9) { block = 238; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "pending"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 238:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "mismatch"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 267:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "paid"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 296:
              handler = 916;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 319:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 328:
              handler = 916;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "error", messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 361:
              handler = 916;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 576; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r1[3] = r18;
              r6 = r6[2];
              r6 = r6.status;
              if (r6 === r10) { block = 547; continue; }
              r6 = r1[1];
              r6 = r6[2];
              r6 = r6.status;
              if (r6 === r11) { block = 518; continue; }
              r6 = r1[1];
              r6 = r6[2];
              r6 = r6.ok;
              if (r6) { block = 465; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "error", messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 465:
              handler = 916;
              r6 = r1[1];
              r6[3] = r13;
              r1[3] = r4;
              r20 = r6[2];
              r6 = r20.json;
              r20 = Reflect.apply(r6, r20, []);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 518:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "error", messageKey: "account.usdtOrderGone"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 547:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "error", messageKey: "account.usdtChainBusy"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 576:
              handler = 916;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 599:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 608:
              handler = 916;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "error", messageKey: "account.usdtNetworkError"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 641:
              handler = 916;
              if (r3 === r5) { block = 783; continue; }
              if (r3 === r4) { block = 764; continue; }
              r21 = r1[1];
              r21[1] = r0;
              r6 = r21[1];
              if (r6 === r14) { block = 735; continue; }
              r6 = r1[2];
              r1[3] = r5;
              r20 = r6[4];
              r6 = {deviceToken: null, orderId: null};
              r22 = r21[1];
              r6.deviceToken = r22;
              r21 = r21[0];
              r6.orderId = r21;
              r20 = Reflect.apply(r20, r16, [r15, r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 735:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r20 = {status: "error", messageKey: "account.tgNeedSignIn"};
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 764:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 783:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 792:
              handler = 916;
              if (r3 === r5) { block = 907; continue; }
              if (r3 === r4) { block = 888; continue; }
              r1[2] = r17;
              r6 = H.scope(null);
              r1[1] = r6;
              r20 = r1[0];
              r6[0] = r20;
              r6[1] = r16;
              r6[2] = r16;
              r6[3] = r16;
              r20 = r17[0];
              r6 = r17[1];
              r6 = r6[0];
              r6 = Reflect.apply(r20, r16, [r6]);
              r6 = r6.readTelegramDevice;
              r20 = Reflect.apply(r6, r16, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 888:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 907:
              handler = 916;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 916:
              handler = -1;
              r6 = caught;
              r20 = r1[3];
              if (r18 === r20) { block = 948; continue; }
              if (r5 === r20) { block = 939; continue; }
              r1[4] = r19;
              block = 89; continue;
            case 939:
              handler = -1;
              r1[4] = r4;
              block = 89; continue;
            case 948:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 957:
              handler = -1;
              if (r3 === r5) { block = 989; continue; }
              if (r3 === r4) { block = 977; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 977:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 989:
              handler = -1;
              throw r0;
            case 991:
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

  return make2196(void 0);
};

// Metro 2083 · validChannelAddress
module.exports = function(H) {
  // F2084
  function make2084(env) {
    return H.capture(function module2083(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_validChannelAddress = make14622(void 0);
      scope[5] = fn_validChannelAddress;
      scope[6] = make14623(void 0);
      scope[7] = make14624(scope);
      scope[8] = make14625(scope);
      scope[9] = make14627(scope);
      scope[10] = make14629(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.discoverLocalChannelModels = make14626(scope);
      exports.testLocalChannelConnection = make14628(scope);
      exports.validChannelAddress = fn_validChannelAddress;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 20000;
      const global_Set = H.globalValue("Set");
      const value5 = ["network", "timeout", "cancelled"];
      const value6 = Reflect.construct(global_Set, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      return void 0;
    }, env);
  }

  // F14622 · validChannelAddress
  function make14622(env) {
    return H.capture(function validChannelAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = void 0;
              handler = 95;
              r2 = arg1;
              r0 = globalThis;
              r3 = H.globalValue("URL");
              r0 = r2.trim;
              r4 = Reflect.apply(r0, r2, []);
              r2 = void 0;
              r5 = r2;
              r0 = Reflect.construct(r3, [r4]);
              r0 = H.isObject(r0) ? r0 : r2;
              r1 = r0;
              r2 = r0.protocol;
              r0 = "https:";
              r0 = r2 === r0;
              if (r0) { block = 78; continue; }
              r2 = r1;
              r3 = r2.protocol;
              r2 = "http:";
              r0 = r3 === r2;
            case 78:
              handler = 95;
              if (!r0) { block = 93; continue; }
              r1 = r1.hostname;
              r1 = !r1;
              r0 = !r1;
            case 93:
              handler = -1;
              return r0;
            case 95:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F14623 · failure
  function make14623(env) {
    return H.capture(function failure(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r0 = 401;
            if (r3 === r0) { block = 236; continue; }
            r0 = 403;
            if (r3 === r0) { block = 236; continue; }
            r6 = arg2;
            r4 = void 0;
            if (!r6) { block = 52; continue; }
            r4 = void 0;
            if (!(typeof r6 === "object")) { block = 52; continue; }
            r4 = r6.error;
          case 52:
            r1 = null;
            r2 = r4 == r1;
            r6 = void 0;
            if (r2) { block = 68; continue; }
            r6 = r4.code;
          case 68:
            r7 = [];
            r7[0] = r6;
            r2 = r4 == r1;
            r6 = void 0;
            if (r2) { block = 90; continue; }
            r6 = r4.type;
          case 90:
            r7[1] = r6;
            r1 = r4 == r1;
            r5 = void 0;
            if (r1) { block = 108; continue; }
            r5 = r4.message;
          case 108:
            r4 = arg3;
            r7[2] = r5;
            r6 = r7.filter;
            r5 = globalThis;
            r5 = H.globalValue("Boolean");
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.join;
            r5 = " ";
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r6.toLowerCase;
            r6 = Reflect.apply(r5, r6, []);
            if (!r4) { block = 196; continue; }
            r5 = new RegExp("model.*(not.found|invalid|unavailable|not.exist)|unknown.model", "");
            r4 = r5.test;
            r4 = Reflect.apply(r4, r5, [r6]);
            if (r4) { block = 230; continue; }
            r0 = 400;
            if (r3 === r0) { block = 230; continue; }
          case 196:
            r0 = 404;
            if (r3 === r0) { block = 224; continue; }
            r0 = 405;
            if (r3 === r0) { block = 224; continue; }
            r3 = "server";
            return r3;
          case 224:
            r3 = "address";
            return r3;
          case 230:
            r3 = "model";
            return r3;
          case 236:
            r3 = "auth";
            return r3;
        }
      }
    }, env);
  }

  // F14624 · request
  function make14624(env) {
    return H.capture(function request(arg1, arg2, arg3) {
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

  // F14625 · _request
  function make14625(env) {
    return H.capture(function _request() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25379(r4);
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

  // F14626 · discoverLocalChannelModels
  function make14626(env) {
    return H.capture(function discoverLocalChannelModels(arg1) {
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

  // F14627 · _discoverLocalChannelModels
  function make14627(env) {
    return H.capture(function _discoverLocalChannelModels() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25380(r4);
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

  // F14628 · testLocalChannelConnection
  function make14628(env) {
    return H.capture(function testLocalChannelConnection(arg1) {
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

  // F14629 · _testLocalChannelConnection
  function make14629(env) {
    return H.capture(function _testLocalChannelConnection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25381(r4);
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

  // F25379
  function make25379(env) {
    return H.capture(function fn25379(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33143(scope));
    }, env);
  }

  // F25380
  function make25380(env) {
    return H.capture(function fn25380(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value = H.generator(make33144(scope));
      const get_next = value.next;
      Reflect.apply(get_next, value, []);
      return value;
    }, env);
  }

  // F25381
  function make25381(env) {
    return H.capture(function fn25381(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      const value = H.generator(make33145(scope));
      const get_next = value.next;
      Reflect.apply(get_next, value, []);
      return value;
    }, env);
  }

  // F33143 · ?anon_0_
  function make33143(env) {
    return H.capture(function fn33143(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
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
              if (r0 === r4) { block = 1172; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = globalThis;
              r17 = void 0;
              r16 = "abort";
              r15 = false;
              r14 = null;
              r13 = env.p;
              r12 = "timeout";
              r11 = "network";
              r10 = "cancelled";
              r9 = 4;
              r8 = "POST";
              if (r20 === r7) { block = 1138; continue; }
            case 80:
              handler = 1090;
              r2 = r4;
              r1[8] = r4;
              r20 = r1[7];
              if (r19 === r20) { block = 795; continue; }
              if (r5 === r20) { block = 735; continue; }
              if (r4 === r20) { block = 598; continue; }
              if (r7 === r20) { block = 444; continue; }
              if (r3 === r5) { block = 435; continue; }
              if (r3 === r4) { block = 365; continue; }
              r20 = r1[3];
              r20[7] = r0;
              r20 = r20[6];
              r21 = r20.ok;
              r20 = r1[3];
              if (r21) { block = 285; continue; }
              r21 = r1[4];
              r22 = {ok: false, reason: null};
              r25 = r21[6];
              r21 = r20[6];
              r24 = r21.status;
              r23 = r20[7];
              r21 = r20[0];
              r21 = r21.method;
              r21 = r21 === r8;
              r21 = Reflect.apply(r25, r17, [r24, r23, r21]);
              r22.reason = r21;
              r1[6] = r19;
              r21 = r1[3];
              r24 = H.globalValue("clearTimeout");
              r23 = r21[5];
              r23 = Reflect.apply(r24, r17, [r23]);
              r24 = r21[1];
              if (r24 == r14) { block = 266; continue; }
              r21 = r1[3];
              r23 = r24.removeEventListener;
              r21 = r21[4];
              r21 = Reflect.apply(r23, r24, [r16, r21]);
            case 266:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 285:
              handler = 1090;
              r21 = {ok: true, value: null};
              r22 = r20[7];
              r21.value = r22;
              r1[6] = r19;
              r23 = H.globalValue("clearTimeout");
              r22 = r20[5];
              r22 = Reflect.apply(r23, r17, [r22]);
              r23 = r20[1];
              if (r23 == r14) { block = 346; continue; }
              r20 = r1[3];
              r22 = r23.removeEventListener;
              r20 = r20[4];
              r20 = Reflect.apply(r22, r23, [r16, r20]);
            case 346:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 365:
              handler = 1090;
              r1[6] = r19;
              r20 = r1[3];
              r22 = H.globalValue("clearTimeout");
              r21 = r20[5];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r20[1];
              if (r22 == r14) { block = 416; continue; }
              r20 = r1[3];
              r21 = r22.removeEventListener;
              r20 = r20[4];
              r20 = Reflect.apply(r21, r22, [r16, r20]);
            case 416:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 435:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 444:
              handler = 1090;
              if (r3 === r5) { block = 589; continue; }
              if (r3 === r4) { block = 519; continue; }
              r20 = r1[3];
              r20[6] = r0;
              r21 = r20[6];
              r20 = r21.json;
              r22 = Reflect.apply(r20, r21, []);
              r21 = r22.catch;
              r20 = make37104(r17);
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 519:
              handler = 1090;
              r1[6] = r19;
              r20 = r1[3];
              r22 = H.globalValue("clearTimeout");
              r21 = r20[5];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r20[1];
              if (r22 == r14) { block = 570; continue; }
              r20 = r1[3];
              r21 = r22.removeEventListener;
              r20 = r20[4];
              r20 = Reflect.apply(r21, r22, [r16, r20]);
            case 570:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 589:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 598:
              handler = 1090;
              r20 = r1[3];
              r1[6] = r5;
              r20 = r20[1];
              r22 = r20 == r14;
              r21 = void 0;
              if (r22) { block = 625; continue; }
              r21 = r20.aborted;
            case 625:
              handler = 1090;
              r20 = r10;
              if (r21) { block = 651; continue; }
              r21 = r1[3];
              r22 = r21[3];
              r21 = r11;
              if (!r22) { block = 648; continue; }
              r21 = r12;
            case 648:
              handler = 1090;
              r20 = r21;
            case 651:
              handler = 1090;
              r21 = {ok: false, reason: null};
              r21.reason = r20;
              r1[6] = r19;
              r20 = r1[3];
              r23 = H.globalValue("clearTimeout");
              r22 = r20[5];
              r22 = Reflect.apply(r23, r17, [r22]);
              r23 = r20[1];
              if (r23 == r14) { block = 716; continue; }
              r20 = r1[3];
              r22 = r23.removeEventListener;
              r20 = r20[4];
              r20 = Reflect.apply(r22, r23, [r16, r20]);
            case 716:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 735:
              handler = 1090;
              r21 = r1[3];
              r20 = r1[5];
              r6 = r20;
              r1[6] = r19;
              r23 = H.globalValue("clearTimeout");
              r22 = r21[5];
              r22 = Reflect.apply(r23, r17, [r22]);
              r23 = r21[1];
              if (r23 == r14) { block = 793; continue; }
              r21 = r1[3];
              r22 = r23.removeEventListener;
              r21 = r21[4];
              r21 = Reflect.apply(r22, r23, [r16, r21]);
            case 793:
              handler = 1090;
              throw r20;
            case 795:
              handler = 1090;
              if (r3 === r5) { block = 1081; continue; }
              if (r3 === r4) { block = 1062; continue; }
              r1[4] = r13;
              r21 = H.scope(null);
              r1[3] = r21;
              r22 = r1[0];
              r24 = r1[1];
              r21[0] = r24;
              r26 = r1[2];
              r21[1] = r26;
              r21[2] = r17;
              r21[3] = r17;
              r21[4] = r17;
              r21[5] = r17;
              r21[6] = r17;
              r21[7] = r17;
              r23 = r26 == r14;
              r20 = void 0;
              if (r23) { block = 882; continue; }
              r20 = r26.aborted;
            case 882:
              handler = 1090;
              if (r20) { block = 1033; continue; }
              r20 = H.globalValue("AbortController");
              r23 = void 0;
              r30 = r23;
              r20 = Reflect.construct(r20, []);
              r23 = H.isObject(r20) ? r20 : r23;
              r21[2] = r23;
              r21[3] = r15;
              r25 = make37102(r21);
              r21[4] = r25;
              if (r26 == r14) { block = 942; continue; }
              r20 = r26.addEventListener;
              r20 = Reflect.apply(r20, r26, [r16, r25]);
            case 942:
              handler = 1090;
              r26 = H.globalValue("setTimeout");
              r25 = r13[3];
              r20 = make37103(r21);
              r20 = Reflect.apply(r26, r17, [r20, r25]);
              r21[5] = r20;
              r1[6] = r4;
              r21 = H.globalValue("fetch");
              r20 = {};
              r29 = r20;
              r28 = r24;
              r24 = H.spread(r29, r28);
              r23 = r23.signal;
              H.own(r20, "signal", r23);
              r21 = Reflect.apply(r21, r17, [r22, r20]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1033:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {ok: false, reason: "cancelled"};
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 1062:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1081:
              handler = 1090;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1090:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[5] = r20;
              r20 = r1[6];
              if (r19 === r20) { block = 1129; continue; }
              if (r5 === r20) { block = 1120; continue; }
              r1[7] = r4;
              block = 80; continue;
            case 1120:
              handler = -1;
              r1[7] = r5;
              block = 80; continue;
            case 1129:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1138:
              handler = -1;
              if (r3 === r5) { block = 1170; continue; }
              if (r3 === r4) { block = 1158; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1158:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1170:
              handler = -1;
              throw r0;
            case 1172:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r29 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r29);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33144 · ?anon_0_
  function make33144(env) {
    return H.capture(function fn33144(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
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
              if (r0 === r4) { block = 1034; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              r5 = 1;
              if (r11 === r7) { block = 1000; continue; }
            case 49:
              handler = 965;
              r2 = r4;
              r1[8] = r4;
              r11 = r1[7];
              if (r10 === r11) { block = 787; continue; }
              if (r5 === r11) { block = 392; continue; }
              if (r4 === r11) { block = 372; continue; }
              if (r3 === r5) { block = 363; continue; }
              if (r3 === r4) { block = 333; continue; }
              r11 = r1[3];
              r11[10] = r0;
              r11 = r11[10];
              r13 = r11.ok;
              r11 = r1[3];
              r12 = r1[4];
              if (r13) { block = 204; continue; }
              r13 = r11[10];
              r11[8] = r13;
              r15 = r12[4];
              r14 = r15.has;
              r13 = r11[10];
              r13 = r13.reason;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 166; continue; }
              r1[6] = r10;
              block = 636; continue;
            case 166:
              handler = 965;
              r13 = r1[3];
              r14 = r13[10];
              r1[6] = r10;
              r13 = r1[1];
              H.close(r13, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 204:
              handler = 965;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[2];
              r12 = Reflect.apply(r13, r8, [r12]);
              r14 = r12.protocolModelsOf;
              r13 = r11[5];
              r12 = r11[10];
              r12 = r12.value;
              r12 = Reflect.apply(r14, r8, [r13, r12]);
              r11[11] = r12;
              r11 = r11[11];
              r12 = r11.length;
              r11 = r1[3];
              if (r12) { block = 289; continue; }
              r12 = {ok: false, reason: "model"};
              r11[8] = r12;
              r1[6] = r10;
              block = 636; continue;
            case 289:
              handler = 965;
              r12 = {ok: true, value: null};
              r11 = r11[11];
              r12.value = r11;
              r1[6] = r10;
              r11 = r1[1];
              H.close(r11, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 333:
              handler = 965;
              r1[6] = r10;
              r11 = r1[1];
              H.close(r11, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 363:
              handler = 965;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 372:
              handler = 965;
              r11 = r1[5];
              r6 = r11;
              r1[6] = r10;
              r12 = r1[1];
              H.close(r12, true);
              throw r11;
            case 392:
              handler = 965;
              if (r3 === r5) { block = 778; continue; }
              if (r3 === r4) { block = 759; continue; }
              r11 = r1[3];
              r12 = r1[4];
              r12 = r12[5];
              r11 = r11[0];
              r11 = Reflect.apply(r12, r8, [r11]);
              if (r11) { block = 459; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {ok: false, reason: "address"};
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 459:
              handler = 965;
              r11 = r1[3];
              r12 = r1[4];
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r8, [r13]);
              r14 = r13.normalizeProtocol;
              r13 = r11[4];
              r13 = Reflect.apply(r14, r8, [r13]);
              r11[5] = r13;
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r8, [r13]);
              r15 = r13.protocolModelUrls;
              r14 = r11[5];
              r13 = r11[0];
              r13 = Reflect.apply(r15, r8, [r14, r13]);
              r11[6] = r13;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[2];
              r12 = Reflect.apply(r13, r8, [r12]);
              r15 = r12.protocolHeaders;
              r14 = r11[5];
              r13 = r11[1];
              r12 = {sessionId: null};
              r16 = r11[2];
              r12.sessionId = r16;
              r12 = Reflect.apply(r15, r8, [r14, r13, r12]);
              r11[7] = r12;
              r12 = {ok: false, reason: "address"};
              r11[8] = r12;
              r11 = r11[6];
              r1[2] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[2] = r12;
              r1[1] = r11;
            case 636:
              handler = 965;
              r12 = r1[2];
              r11 = r1[1];
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r1[1] = r11;
              if (r11 === r8) { block = 732; continue; }
              r11 = r1[3];
              r12 = r1[4];
              r1[6] = r5;
              r11[9] = r13;
              r14 = r12[7];
              r13 = r11[9];
              r12 = {headers: null};
              r15 = r11[7];
              r12.headers = r15;
              r11 = r11[3];
              r12 = Reflect.apply(r14, r8, [r13, r12, r11]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 732:
              handler = 965;
              r11 = r1[3];
              r12 = r11[8];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 759:
              handler = 965;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 778:
              handler = 965;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 787:
              handler = 965;
              if (r3 === r5) { block = 956; continue; }
              if (r3 === r4) { block = 937; continue; }
              r1[4] = r9;
              r11 = H.scope(null);
              r1[3] = r11;
              r11[0] = r8;
              r11[1] = r8;
              r11[2] = r8;
              r11[3] = r8;
              r11[4] = r8;
              r12 = r1[0];
              r13 = r12.baseUrl;
              r11[0] = r13;
              r13 = r12.apiKey;
              r11[1] = r13;
              r13 = r12.sessionId;
              r11[2] = r13;
              r13 = r12.signal;
              r11[3] = r13;
              r12 = r12.protocol;
              r11[4] = r12;
              r11[5] = r8;
              r11[6] = r8;
              r11[7] = r8;
              r11[8] = r8;
              r11[9] = r8;
              r11[10] = r8;
              r11[11] = r8;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r11 = {value: void 0, done: false};
              return r11;
            case 937:
              handler = 965;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 956:
              handler = 965;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 965:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[5] = r11;
              r11 = r1[6];
              if (r10 === r11) { block = 991; continue; }
              r1[7] = r4;
              block = 49; continue;
            case 991:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1000:
              handler = -1;
              if (r3 === r5) { block = 1032; continue; }
              if (r3 === r4) { block = 1020; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1020:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1032:
              handler = -1;
              throw r0;
            case 1034:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F33145 · ?anon_0_
  function make33145(env) {
    return H.capture(function fn33145(arg1) {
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
              if (r0 === r4) { block = 845; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 808; continue; }
              handler = 797;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 614; continue; }
              r5 = 1;
              if (r5 === r7) { block = 284; continue; }
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 256; continue; }
              r7 = r1[1];
              r7[8] = r0;
              r7 = r7[8];
              r8 = r7.ok;
              r7 = r1[1];
              if (r8) { block = 130; continue; }
              r9 = r7[8];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 130:
              handler = 797;
              r8 = r1[2];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.protocolReplyOk;
              r8 = r7[6];
              r7 = r7[8];
              r7 = r7.value;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              if (r7) { block = 210; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {ok: false, reason: "model"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 210:
              handler = 797;
              r7 = r1[1];
              r8 = {ok: true, value: null};
              r9 = r7[4];
              r7 = r9.trim;
              r7 = Reflect.apply(r7, r9, []);
              r8.value = r7;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 256:
              handler = 797;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 275:
              handler = 797;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 284:
              handler = 797;
              if (r3 === r5) { block = 605; continue; }
              if (r3 === r4) { block = 586; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[5];
              r7 = r7[0];
              r11 = void 0;
              r7 = Reflect.apply(r8, r11, [r7]);
              if (r7) { block = 353; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {ok: false, reason: "address"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 353:
              handler = 797;
              r7 = r1[1];
              r8 = r7[4];
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              if (r7) { block = 402; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {ok: false, reason: "model"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 402:
              handler = 797;
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[2];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.normalizeProtocol;
              r9 = r7[5];
              r9 = Reflect.apply(r10, r11, [r9]);
              r7[6] = r9;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[2];
              r9 = Reflect.apply(r10, r11, [r9]);
              r15 = r9.protocolTestRequest;
              r20 = r7[6];
              r19 = r7[0];
              r18 = r7[1];
              r17 = r7[4];
              r16 = r7[2];
              r21 = void 0;
              r9 = Reflect.apply(r15, r21, [r20, r19, r18, r17, r16]);
              r7[7] = r9;
              r10 = r8[7];
              r8 = r7[7];
              r9 = r8.url;
              r8 = {method: "POST", headers: null, body: null};
              r12 = r7[7];
              r12 = r12.headers;
              r8.headers = r12;
              r12 = r7[7];
              r12 = r12.body;
              r8.body = r12;
              r7 = r7[3];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 586:
              handler = 797;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 605:
              handler = 797;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 614:
              handler = 797;
              r5 = 1;
              if (r3 === r5) { block = 788; continue; }
              if (r3 === r4) { block = 769; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r8[1] = r7;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r9 = r1[0];
              r10 = r9.baseUrl;
              r8[0] = r10;
              r10 = r9.apiKey;
              r8[1] = r10;
              r10 = r9.sessionId;
              r8[2] = r10;
              r10 = r9.signal;
              r8[3] = r10;
              r10 = r9.model;
              r8[4] = r10;
              r9 = r9.protocol;
              r8[5] = r9;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 769:
              handler = 797;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 788:
              handler = 797;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 797:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 808:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 843; continue; }
              if (r3 === r4) { block = 831; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 831:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 843:
              handler = -1;
              throw r0;
            case 845:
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

  // F37102 · cancel
  function make37102(env) {
    return H.capture(function cancel() {
      const value = env[2];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  // F37103
  function make37103(env) {
    return H.capture(function fn37103() {
      env[3] = true;
      const value = env[2];
      const get_abort = value.abort;
      Reflect.apply(get_abort, value, []);
      return void 0;
    }, env);
  }

  // F37104
  function make37104(env) {
    return H.capture(function fn37104() {
      return null;
    }, env);
  }

  return make2084(void 0);
};

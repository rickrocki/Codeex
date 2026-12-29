// Metro 1809 · encodeQr
module.exports = function(H) {
  // F1810
  function make1810(env) {
    return H.capture(function module1809(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make12616(scope);
      scope[5] = make12618(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.encodeQr = make12617(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F12616 · qrEncodeNative
  function make12616(env) {
    return H.capture(function qrEncodeNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHQrEncode;
    }, env);
  }

  // F12617 · encodeQr
  function make12617(env) {
    return H.capture(function encodeQr(arg1) {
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

  // F12618 · _encodeQr
  function make12618(env) {
    return H.capture(function _encodeQr() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23820(r4);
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

  // F23820
  function make23820(env) {
    return H.capture(function fn23820(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32389(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F32389 · ?anon_0_
  function make32389(env) {
    return H.capture(function fn32389(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 413; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 376; continue; }
              handler = 365;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 250; continue; }
              r5 = 1;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 222; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r7 = r7[4];
              r8 = void 0;
              r7 = Reflect.apply(r7, r8, []);
              r5[2] = r7;
              r5 = r5[2];
              if (!r5) { block = 174; continue; }
              r5 = r1[2];
              r5 = r5[2];
              r5 = r5.encodeQr;
              if (!(typeof r5 === "function")) { block = 174; continue; }
              r5 = r1[2];
              r10 = r5[2];
              r9 = r10.encodeQr;
              r7 = r5[0];
              r5 = r5[1];
              r7 = Reflect.apply(r9, r10, [r7, r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 174:
              handler = 365;
              r5 = r1[3];
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[3];
              r5 = Reflect.apply(r7, r8, [r5]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r12 = "err.qr.encodeUnsupported";
              r13 = r7;
              r5 = Reflect.construct(r8, [r12]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 222:
              handler = 365;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 241:
              handler = 365;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 250:
              handler = 365;
              r5 = 1;
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 337; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 306; continue; }
              r9 = 320;
            case 306:
              handler = 365;
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 337:
              handler = 365;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 356:
              handler = 365;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 365:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 376:
              handler = -1;
              r5 = 1;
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
              r1[5] = r0;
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

  return make1810(void 0);
};

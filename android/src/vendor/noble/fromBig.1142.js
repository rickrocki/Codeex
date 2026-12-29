// Metro 1142 · fromBig
module.exports = function(H) {
  // F1143
  function make1143(env) {
    return H.capture(function module1142(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_fromBig = make8524(scope);
      scope[2] = fn_fromBig;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.add = make8527(void 0);
      exports.add3H = void 0;
      exports.add3L = void 0;
      exports.add4H = void 0;
      exports.add4L = void 0;
      exports.add5H = void 0;
      exports.add5L = void 0;
      exports.fromBig = fn_fromBig;
      exports.fromNumH = void 0;
      exports.fromNumL = void 0;
      exports.rotr32H = void 0;
      exports.rotr32L = void 0;
      exports.rotrBH = void 0;
      exports.rotrBL = void 0;
      exports.rotrSH = void 0;
      exports.rotrSL = void 0;
      exports.setU64FromNum = make8526(scope);
      exports.shrSH = void 0;
      exports.shrSL = void 0;
      exports.split = make8525(scope);
      exports.toBig = void 0;
      const global_BigInt = H.globalValue("BigInt");
      const get_0 = 4294967295.0;
      const value2 = global_BigInt(get_0);
      scope[0] = value2;
      const global_BigInt2 = H.globalValue("BigInt");
      const value3 = global_BigInt2(32);
      scope[1] = value3;
      exports.toBig = make8528(scope);
      const fn_fromNumH = make8529(void 0);
      scope[3] = fn_fromNumH;
      exports.fromNumH = fn_fromNumH;
      const fn_fromNumL = make8530(void 0);
      scope[4] = fn_fromNumL;
      exports.fromNumL = fn_fromNumL;
      exports.shrSH = make8531(void 0);
      exports.shrSL = make8532(void 0);
      exports.rotrSH = make8533(void 0);
      exports.rotrSL = make8534(void 0);
      exports.rotrBH = make8535(void 0);
      exports.rotrBL = make8536(void 0);
      exports.rotr32H = make8537(void 0);
      exports.rotr32L = make8538(void 0);
      exports.add3L = make8539(void 0);
      exports.add3H = make8540(void 0);
      exports.add4L = make8541(void 0);
      exports.add4H = make8542(void 0);
      exports.add5L = make8543(void 0);
      exports.add5H = make8544(void 0);
      return void 0;
    }, env);
  }

  // F8524 · fromBig
  function make8524(env) {
    return H.capture(function fromBig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = false;
      }
      r4 = env;
      r7 = arg1;
      r3 = {h: null, l: null};
      r5 = globalThis;
      r9 = H.globalValue("Number");
      if (!(r6)) {
        r6 = r4[1];
        r8 = r7 >> r6;
        r6 = r4[0];
        r8 = r8 & r6;
        r8 = Reflect.apply(r9, r1, [r8]);
        r0 = r8 | 0;
        r3.h = r0;
        r8 = H.globalValue("Number");
        r6 = r7 & r6;
        r6 = Reflect.apply(r8, r1, [r6]);
        r0 = r6 | 0;
        r3.l = r0;
        return r3;
      }
      r6 = r4[0];
      r8 = r7 & r6;
      r8 = Reflect.apply(r9, r1, [r8]);
      r3.h = r8;
      r5 = H.globalValue("Number");
      r4 = r4[1];
      r4 = r7 >> r4;
      r4 = r4 & r6;
      r4 = Reflect.apply(r5, r1, [r4]);
      r3.l = r4;
      return r3;
    }, env);
  }

  // F8525 · split
  function make8525(env) {
    return H.capture(function split(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r10 = arguments[1];
              r3 = void 0;
              if (!(r10 === r3)) { block = 14; continue; }
              r10 = false;
            case 14:
              handler = -1;
              r9 = arg1;
              r8 = r9.length;
              r0 = globalThis;
              r1 = H.globalValue("Uint32Array");
              r2 = void 0;
              r18 = r2;
              r17 = r8;
              r1 = Reflect.construct(r1, [r17]);
              r6 = H.isObject(r1) ? r1 : r2;
              r0 = H.globalValue("Uint32Array");
              r1 = void 0;
              r18 = r1;
              r17 = r8;
              r0 = Reflect.construct(r0, [r17]);
              r5 = H.isObject(r0) ? r0 : r1;
              r7 = 0;
              r1 = r7 < r8;
              r0 = 1;
              if (!r1) { block = 214; continue; }
            case 87:
              handler = -1;
              r2 = r11[2];
              r1 = r9[r7];
              r1 = Reflect.apply(r2, r3, [r1, r10]);
              r4 = r1.h;
              r1 = r1.l;
              r2 = [];
              r2[0] = r4;
              r2[1] = r1;
              r14 = r2;
              r1 = H.begin(r14);
              r12 = r7;
              r2 = r14;
              step = H.next(r1); if (step) { r13 = step.value; } else { r1 = r13 = void 0; };
              r2 = r1;
              r4 = r2 === r3;
              r2 = void 0;
              if (r4) { block = 156; continue; }
              r2 = r13;
            case 156:
              handler = 232;
              r6[r12] = r2;
              handler = -1;
              r13 = void 0;
              r2 = r4;
              if (r4) { block = 193; continue; }
              step = H.next(r1); if (step) { r15 = step.value; } else { r1 = r15 = void 0; };
              r14 = r1;
              r14 = r14 === r3;
              r13 = void 0;
              r2 = r14;
              if (r14) { block = 193; continue; }
              r13 = r15;
              r2 = r14;
            case 193:
              handler = 228;
              r5[r12] = r13;
              handler = -1;
              if (r2) { block = 206; continue; }
              r13 = r1;
              H.close(r13, false);
            case 206:
              handler = -1;
              r7 = r12 + r0;
              if (r7 < r8) { block = 87; continue; }
            case 214:
              handler = -1;
              r0 = [];
              r0[0] = r6;
              r0[1] = r5;
              return r0;
            case 228:
              handler = -1;
              r0 = caught;
              block = 243; continue;
            case 232:
              handler = -1;
              r0 = caught;
              r2 = r4;
              block = 243; continue;
              r0 = caught;
              r2 = void 0;
            case 243:
              handler = -1;
              if (r2) { block = 249; continue; }
              H.close(r1, true);
            case 249:
              handler = -1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F8526 · setU64FromNum
  function make8526(env) {
    return H.capture(function setU64FromNum(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r4 = r5[3];
      if (!(typeof r4 === "function")) {
        r10 = "Trying to call a non-function";
        r4 = H.invalid(r10);
      }
      r4 = arg3;
      r0 = 4294967296.0;
      r0 = r4 / r0;
      r2 = r0 | 0;
      r5 = r5[4];
      if (!(typeof r5 === "function")) {
        r10 = "Trying to call a non-function";
        r5 = H.invalid(r10);
      }
      r7 = arg1;
      r6 = arg4;
      r0 = r4 >>> 0;
      r5 = r7.setUint32;
      r1 = r2;
      if (r6) {
        r1 = r0;
      }
      r4 = arg2;
      r5 = Reflect.apply(r5, r7, [r4, r1, r6]);
      r5 = r7.setUint32;
      r1 = 4;
      r4 = r4 + r1;
      if (r6) {
        r0 = r2;
      }
      r4 = Reflect.apply(r5, r7, [r4, r0, r6]);
      r3 = void 0;
      return r3;
    }, env);
  }

  // F8527 · add
  function make8527(env) {
    return H.capture(function add(arg1, arg2, arg3, arg4) {
      const value = arg2 >>> 0;
      const value2 = arg4 >>> 0;
      const value3 = value + value2;
      const value4 = {h: null, l: null};
      const value5 = arg1 + arg3;
      const get_0 = 4294967296.0;
      const value6 = value3 / get_0;
      const value7 = value6 | 0;
      const value8 = value5 + value7;
      const value9 = value8 | 0;
      value4.h = value9;
      const value10 = value3 | 0;
      value4.l = value10;
      return value4;
    }, env);
  }

  // F8528 · toBig
  function make8528(env) {
    return H.capture(function toBig(arg1, arg2) {
      const global_BigInt = H.globalValue("BigInt");
      const value = arg1 >>> 0;
      const value2 = global_BigInt(value);
      const value3 = env[1];
      const value4 = value2 << value3;
      const global_BigInt2 = H.globalValue("BigInt");
      const value5 = arg2 >>> 0;
      const value6 = global_BigInt2(value5);
      return value4 | value6;
    }, env);
  }

  // F8529 · fromNumH
  function make8529(env) {
    return H.capture(function fromNumH(arg1) {
      const get_0 = 4294967296.0;
      const value = arg1 / get_0;
      return value | 0;
    }, env);
  }

  // F8530 · fromNumL
  function make8530(env) {
    return H.capture(function fromNumL(arg1) {
      return arg1 >>> 0;
    }, env);
  }

  // F8531 · shrSH
  function make8531(env) {
    return H.capture(function shrSH(arg1, arg2, arg3) {
      return arg1 >>> arg3;
    }, env);
  }

  // F8532 · shrSL
  function make8532(env) {
    return H.capture(function shrSL(arg1, arg2, arg3) {
      const value = 32 - arg3;
      const value2 = arg1 << value;
      const value3 = arg2 >>> arg3;
      return value2 | value3;
    }, env);
  }

  // F8533 · rotrSH
  function make8533(env) {
    return H.capture(function rotrSH(arg1, arg2, arg3) {
      const value = arg1 >>> arg3;
      const value2 = 32 - arg3;
      const value3 = arg2 << value2;
      return value | value3;
    }, env);
  }

  // F8534 · rotrSL
  function make8534(env) {
    return H.capture(function rotrSL(arg1, arg2, arg3) {
      const value = 32 - arg3;
      const value2 = arg1 << value;
      const value3 = arg2 >>> arg3;
      return value2 | value3;
    }, env);
  }

  // F8535 · rotrBH
  function make8535(env) {
    return H.capture(function rotrBH(arg1, arg2, arg3) {
      const value = 64 - arg3;
      const value2 = arg1 << value;
      const value3 = arg3 - 32;
      const value4 = arg2 >>> value3;
      return value2 | value4;
    }, env);
  }

  // F8536 · rotrBL
  function make8536(env) {
    return H.capture(function rotrBL(arg1, arg2, arg3) {
      const value = arg3 - 32;
      const value2 = arg1 >>> value;
      const value3 = 64 - arg3;
      const value4 = arg2 << value3;
      return value2 | value4;
    }, env);
  }

  // F8537 · rotr32H
  function make8537(env) {
    return H.capture(function rotr32H(arg1, arg2) {
      return arg2;
    }, env);
  }

  // F8538 · rotr32L
  function make8538(env) {
    return H.capture(function rotr32L(arg1, arg2) {
      return arg1;
    }, env);
  }

  // F8539 · add3L
  function make8539(env) {
    return H.capture(function add3L(arg1, arg2, arg3) {
      const value = arg1 >>> 0;
      const value2 = arg2 >>> 0;
      const value3 = arg3 >>> 0;
      const value4 = value + value2;
      return value4 + value3;
    }, env);
  }

  // F8540 · add3H
  function make8540(env) {
    return H.capture(function add3H(arg1, arg2, arg3, arg4) {
      const value = arg2 + arg3;
      const value2 = value + arg4;
      const get_0 = 4294967296.0;
      const value3 = arg1 / get_0;
      const value4 = value3 | 0;
      const value5 = value2 + value4;
      return value5 | 0;
    }, env);
  }

  // F8541 · add4L
  function make8541(env) {
    return H.capture(function add4L(arg1, arg2, arg3, arg4) {
      const value = arg1 >>> 0;
      const value2 = arg2 >>> 0;
      const value3 = arg3 >>> 0;
      const value4 = arg4 >>> 0;
      const value5 = value + value2;
      const value6 = value5 + value3;
      return value6 + value4;
    }, env);
  }

  // F8542 · add4H
  function make8542(env) {
    return H.capture(function add4H(arg1, arg2, arg3, arg4, arg5) {
      const value = arg2 + arg3;
      const value2 = value + arg4;
      const value3 = value2 + arg5;
      const get_0 = 4294967296.0;
      const value4 = arg1 / get_0;
      const value5 = value4 | 0;
      const value6 = value3 + value5;
      return value6 | 0;
    }, env);
  }

  // F8543 · add5L
  function make8543(env) {
    return H.capture(function add5L(arg1, arg2, arg3, arg4, arg5) {
      const value = arg1 >>> 0;
      const value2 = arg2 >>> 0;
      const value3 = arg3 >>> 0;
      const value4 = arg4 >>> 0;
      const value5 = arg5 >>> 0;
      const value6 = value + value2;
      const value7 = value6 + value3;
      const value8 = value7 + value4;
      return value8 + value5;
    }, env);
  }

  // F8544 · add5H
  function make8544(env) {
    return H.capture(function add5H(arg1, arg2, arg3, arg4, arg5, arg6) {
      const value = arg2 + arg3;
      const value2 = value + arg4;
      const value3 = value2 + arg5;
      const value4 = value3 + arg6;
      const get_0 = 4294967296.0;
      const value5 = arg1 / get_0;
      const value6 = value5 | 0;
      const value7 = value4 + value6;
      return value7 | 0;
    }, env);
  }

  return make1143(void 0);
};

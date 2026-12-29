// Metro 1149 · getOwnOption
module.exports = function(H) {
  // F1150
  function make1150(env) {
    return H.capture(function module1149(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn__getOwnOption = make8724(scope);
      scope[5] = fn__getOwnOption;
      const fn_numberToBytesBE = make8733(scope);
      scope[10] = fn_numberToBytesBE;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports._getOwnOption = fn__getOwnOption;
      exports.aInRange = make8741(scope);
      exports.aarray = make8721(void 0);
      exports.abignumber = make8727(scope);
      exports.abool = make8726(scope);
      exports.abytes = void 0;
      exports.afunction = make8725(void 0);
      exports.anumber = void 0;
      exports.aobject = make8723(void 0);
      exports.asafenumber = make8728(void 0);
      exports.asciiToBytes = make8738(void 0);
      exports.astring = make8722(void 0);
      exports.bitGet = make8743(scope);
      exports.bitLen = make8742(scope);
      exports.bitMask = void 0;
      exports.bitSet = make8744(scope);
      exports.bytesToHex = void 0;
      exports.bytesToNumberBE = make8731(scope);
      exports.bytesToNumberLE = make8732(scope);
      exports.concatBytes = void 0;
      exports.copyBytes = make8737(scope);
      exports.createHmacDrbg = make8745(scope);
      exports.equalBytes = make8736(scope);
      exports.hexToBytes = void 0;
      exports.hexToNumber = make8730(scope);
      exports.inRange = make8740(scope);
      exports.isBytes = void 0;
      exports.isPosBig = make8739(scope);
      exports.notImplemented = void 0;
      exports.numberToBytesBE = fn_numberToBytesBE;
      exports.numberToBytesLE = make8734(scope);
      exports.numberToHexUnpadded = make8729(scope);
      exports.numberToVarBytesBE = make8735(scope);
      exports.randomBytes = void 0;
      exports.validateObject = make8746(scope);
      const fn_abytes = make8747(scope);
      scope[2] = fn_abytes;
      exports.abytes = fn_abytes;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_anumber = imported.anumber;
      exports.anumber = get_anumber;
      scope[3] = get_anumber;
      scope[4] = make8748(void 0);
      const value3 = dependencies[0];
      const imported2 = metroRequire(value3);
      const get_bytesToHex = imported2.bytesToHex;
      exports.bytesToHex = get_bytesToHex;
      const fn_concatBytes = make8749(scope);
      scope[6] = fn_concatBytes;
      exports.concatBytes = fn_concatBytes;
      exports.hexToBytes = make8750(scope);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_isBytes = imported3.isBytes;
      exports.isBytes = get_isBytes;
      exports.randomBytes = make8751(scope);
      const global_BigInt = H.globalValue("BigInt");
      const value5 = global_BigInt(0);
      scope[7] = value5;
      const global_BigInt2 = H.globalValue("BigInt");
      const value6 = global_BigInt2(1);
      scope[8] = value6;
      scope[9] = make8752(void 0);
      exports.bitMask = make8753(scope);
      exports.notImplemented = make8754(void 0);
      return void 0;
    }, env);
  }

  // F8721 · aarray
  function make8721(env) {
    return H.capture(function aarray(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arguments[2];
            r3 = void 0;
            if (!(r12 === r3)) { block = 14; continue; }
            r12 = make21420(r3);
          case 14:
            r5 = arg1;
            r11 = arg2;
            r10 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r6 = Reflect.apply(r6, r7, [r5]);
            if (r6) { block = 97; continue; }
            r8 = H.globalValue("TypeError");
            r6 = H.globalValue("HermesInternal");
            r13 = r6.concat;
            r9 = "\" expected array, got type=";
            r7 = "\"";
            r6 = typeof r5;
            r17 = Reflect.apply(r13, r7, [r11, r9, r6]);
            r7 = void 0;
            r18 = r7;
            r6 = Reflect.construct(r8, [r17]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 97:
            r6 = r5.length;
            r0 = 0;
            r4 = r0 < r6;
            r9 = "]";
            r8 = "[";
            r7 = "";
            r1 = 1;
            if (!r4) { block = 181; continue; }
          case 128:
            r13 = r5[r0];
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r18 = r7;
            r17 = r11;
            r16 = r8;
            r15 = r0;
            r14 = r9;
            r6 = Reflect.apply(r6, r18, [r17, r16, r15, r14]);
            r6 = Reflect.apply(r12, r3, [r13, r6]);
            r0 = r0 + r1;
            r6 = r5.length;
            if (r0 < r6) { block = 128; continue; }
          case 181:
            return r5;
        }
      }
    }, env);
  }

  // F8722 · astring
  function make8722(env) {
    return H.capture(function astring(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = "";
      }
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        return r1;
      }
      r4 = r6;
      if (r4) {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r3 = "\" ";
        r2 = "\"";
        r4 = Reflect.apply(r5, r2, [r6, r3]);
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = "expected string, got type=";
      r4 = r4 + r2;
      r2 = void 0;
      r1 = typeof r1;
      r8 = r4 + r1;
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8723 · aobject
  function make8723(env) {
    return H.capture(function aobject(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arguments[1];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = "object";
      }
      r2 = arg1;
      r0 = null;
      if (!(r2 === r0)) {
        if (!(!(typeof r2 === "object"))) {
          r1 = globalThis;
          r4 = H.globalValue("Array");
          r3 = r4.isArray;
          r3 = Reflect.apply(r3, r4, [r2]);
          if (!(r3)) {
            r4 = H.globalValue("ArrayBuffer");
            r3 = r4.isView;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (!(r3)) {
              r1 = H.globalValue("Object");
              r1 = r1.prototype;
              r1 = r1.toString;
              r3 = r1.call;
              if (!(r3 === Function.prototype.call)) {
                r3 = Reflect.apply(r3, r1, [r2]);
              } else {
                r3 = Reflect.apply(r1, r2, []);
              }
              r1 = "[object Object]";
              if (!(!(r3 === r1))) {
                return r2;
              }
            }
          }
        }
      }
      r4 = globalThis;
      r3 = H.globalValue("TypeError");
      r1 = "expected valid options object";
      r5 = "object";
      if (!(r7 === r5)) {
        r4 = H.globalValue("HermesInternal");
        r6 = r4.concat;
        r5 = "\" expected object, got type=";
        r4 = "\"";
        r2 = typeof r2;
        r1 = Reflect.apply(r6, r4, [r7, r5, r2]);
      }
      r2 = void 0;
      r11 = r2;
      r10 = r1;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8724 · _getOwnOption
  function make8724(env) {
    return H.capture(function _getOwnOption(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r1 = r7[4];
            if (typeof r1 === "function") { block = 25; continue; }
            r10 = "Trying to call a non-function";
            r1 = H.invalid(r10);
          case 25:
            r2 = arg1;
            r1 = arg2;
            r3 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r5 = r4.hasOwnProperty;
            r4 = r5.call;
            if (r4 === Function.prototype.call) { block = 67; continue; }
            r4 = Reflect.apply(r4, r5, [r2, r1]);
            block = 72; continue;
          case 67:
            r4 = Reflect.apply(r5, r2, [r1]);
          case 72:
            if (r4) { block = 282; continue; }
            r0 = r1 in r2;
            if (r0) { block = 89; continue; }
            r0 = void 0;
            return r0;
          case 89:
            r5 = H.globalValue("Object");
            r4 = r5.getPrototypeOf;
            r6 = Reflect.apply(r4, r5, [r2]);
            r0 = null;
            if (r6 === r0) { block = 200; continue; }
          case 112:
            r4 = r7[4];
            r5 = r6;
            if (typeof r4 === "function") { block = 137; continue; }
            r10 = "Trying to call a non-function";
            r4 = H.invalid(r10);
          case 137:
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r4 = r4.hasOwnProperty;
            r8 = r4.call;
            if (r8 === Function.prototype.call) { block = 171; continue; }
            r8 = Reflect.apply(r8, r4, [r5, r1]);
            block = 176; continue;
          case 171:
            r8 = Reflect.apply(r4, r5, [r1]);
          case 176:
            r4 = H.globalValue("Object");
            if (r8) { block = 204; continue; }
            r8 = r4.getPrototypeOf;
            r6 = Reflect.apply(r8, r4, [r5]);
            if (!(r6 === r0)) { block = 112; continue; }
          case 200:
            r0 = void 0;
            return r0;
          case 204:
            r4 = r4.prototype;
            if (r5 === r4) { block = 278; continue; }
            r5 = H.globalValue("TypeError");
            r4 = H.globalValue("String");
            r0 = void 0;
            r7 = Reflect.apply(r4, r0, [r1]);
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r4 = "\" is invalid: expected own property";
            r3 = "param \"";
            r10 = Reflect.apply(r6, r3, [r7, r4]);
            r4 = void 0;
            r11 = r4;
            r3 = Reflect.construct(r5, [r10]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 278:
            r0 = void 0;
            return r0;
          case 282:
            r1 = r2[r1];
            return r1;
        }
      }
    }, env);
  }

  // F8725 · afunction
  function make8725(env) {
    return H.capture(function afunction(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = arg1;
      if (!(!(typeof r0 === "function"))) {
        return r0;
      }
      r5 = arg2;
      r1 = globalThis;
      r2 = H.globalValue("TypeError");
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r3 = "\" is invalid: expected function, got ";
      r1 = "\"";
      r0 = typeof r0;
      r8 = Reflect.apply(r4, r1, [r5, r3, r0]);
      r1 = void 0;
      r9 = r1;
      r0 = Reflect.construct(r2, [r8]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8726 · abool
  function make8726(env) {
    return H.capture(function abool(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arguments[1];
      r0 = void 0;
      if (!(!(r7 === r0))) {
        r7 = "";
      }
      r1 = arg1;
      if (!(!(typeof r1 === "boolean"))) {
        return r1;
      }
      r4 = env;
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r4 = r4[9];
      if (!(typeof r4 === "function")) {
        r9 = "Trying to call a non-function";
        r4 = H.invalid(r9);
      }
      r4 = "";
      if (r7) {
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = "\" ";
        r2 = "\"";
        r4 = Reflect.apply(r6, r2, [r7, r5]);
      }
      r2 = "expected boolean, got type=";
      r4 = r4 + r2;
      r2 = void 0;
      r1 = typeof r1;
      r9 = r4 + r1;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8727 · abignumber
  function make8727(env) {
    return H.capture(function abignumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = arg1;
      if (!(typeof r2 === "bigint")) {
        r4 = r3[3];
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r2]);
      } else {
        r0 = typeof r2 === "bigint";
        if (!(!(typeof r2 === "bigint"))) {
          r3 = r3[7];
          r0 = r3 <= r2;
        }
        if (!(r0)) {
          r3 = globalThis;
          r5 = H.globalValue("RangeError");
          r3 = "positive bigint expected, got ";
          r6 = r3 + r2;
          r4 = void 0;
          r7 = r4;
          r3 = Reflect.construct(r5, [r6]);
          r3 = H.isObject(r3) ? r3 : r4;
          throw r3;
        }
      }
      return r2;
    }, env);
  }

  // F8728 · asafenumber
  function make8728(env) {
    return H.capture(function asafenumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = "";
      }
      r1 = arg1;
      if (!(!(typeof r1 === "number"))) {
        r2 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.isSafeInteger;
        r3 = Reflect.apply(r3, r4, [r1]);
        if (!(r3)) {
          r3 = r6;
          if (r6) {
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = "\" ";
            r4 = "\"";
            r3 = Reflect.apply(r7, r4, [r6, r5]);
          }
          r4 = H.globalValue("RangeError");
          r2 = "expected safe integer, got ";
          r2 = r3 + r2;
          r9 = r2 + r1;
          r3 = void 0;
          r10 = r3;
          r2 = Reflect.construct(r4, [r9]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
        return r0;
      }
      r4 = r6;
      if (r4) {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r3 = "\" ";
        r2 = "\"";
        r4 = Reflect.apply(r5, r2, [r6, r3]);
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = "expected number, got type=";
      r4 = r4 + r2;
      r2 = void 0;
      r1 = typeof r1;
      r9 = r4 + r1;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8729 · numberToHexUnpadded
  function make8729(env) {
    return H.capture(function numberToHexUnpadded(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      if (!(typeof r4 === "bigint")) {
        r5 = r3[3];
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r4]);
      } else {
        r1 = typeof r4 === "bigint";
        if (!(!(typeof r4 === "bigint"))) {
          r3 = r3[7];
          r1 = r3 <= r4;
        }
        if (!(r1)) {
          r3 = globalThis;
          r6 = H.globalValue("RangeError");
          r3 = "positive bigint expected, got ";
          r7 = r3 + r4;
          r5 = void 0;
          r8 = r5;
          r3 = Reflect.construct(r6, [r7]);
          r3 = H.isObject(r3) ? r3 : r5;
          throw r3;
        }
      }
      r3 = r4.toString;
      r0 = 16;
      r5 = Reflect.apply(r3, r4, [r0]);
      r3 = r5.length;
      r0 = 1;
      r0 = r3 & r0;
      r3 = r5;
      if (r0) {
        r4 = "0";
        r3 = r4 + r5;
      }
      return r3;
    }, env);
  }

  // F8730 · hexToNumber
  function make8730(env) {
    return H.capture(function hexToNumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        r2 = "";
        if (!(r1 === r2)) {
          r2 = globalThis;
          r3 = H.globalValue("BigInt");
          r2 = "0x";
          r2 = r2 + r1;
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
        } else {
          r3 = env;
          r2 = r3[7];
        }
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "hex string expected, got ";
      r1 = typeof r1;
      r5 = r4 + r1;
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8731 · bytesToNumberBE
  function make8731(env) {
    return H.capture(function bytesToNumberBE(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[0];
      r1 = r3[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.bytesToHex;
      r1 = arg1;
      r1 = Reflect.apply(r2, r0, [r1]);
      if (!(!(typeof r1 === "string"))) {
        r2 = "";
        if (!(r1 === r2)) {
          r2 = globalThis;
          r4 = H.globalValue("BigInt");
          r2 = "0x";
          r2 = r2 + r1;
          r2 = Reflect.apply(r4, r0, [r2]);
        } else {
          r2 = r3[7];
        }
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "hex string expected, got ";
      r1 = typeof r1;
      r5 = r4 + r1;
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8732 · bytesToNumberLE
  function make8732(env) {
    return H.capture(function bytesToNumberLE(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r8 = r4[0];
      r1 = r4[1];
      r2 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r8, r0, [r2]);
      r3 = r2.bytesToHex;
      r2 = r1[0];
      r2 = Reflect.apply(r8, r0, [r2]);
      r5 = r2.abytes;
      r2 = arg1;
      r7 = Reflect.apply(r5, r0, [r2]);
      r2 = globalThis;
      r6 = H.globalValue("Uint8Array");
      r5 = r6.from;
      r9 = r4[2];
      if (!(typeof r9 === "function")) {
        r12 = "Trying to call a non-function";
        r9 = H.invalid(r12);
      }
      r1 = r1[0];
      r1 = Reflect.apply(r8, r0, [r1]);
      r1 = r1.abytes;
      r1 = Reflect.apply(r1, r0, [r7, r0, r0]);
      r5 = Reflect.apply(r5, r6, [r1]);
      r1 = r5.reverse;
      r1 = Reflect.apply(r1, r5, []);
      r1 = Reflect.apply(r3, r0, [r1]);
      if (!(!(typeof r1 === "string"))) {
        r3 = "";
        if (!(r1 === r3)) {
          r5 = H.globalValue("BigInt");
          r3 = "0x";
          r3 = r3 + r1;
          r3 = Reflect.apply(r5, r0, [r3]);
        } else {
          r3 = r4[7];
        }
        return r3;
      }
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "hex string expected, got ";
      r1 = typeof r1;
      r12 = r4 + r1;
      r13 = r2;
      r1 = Reflect.construct(r3, [r12]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8733 · numberToBytesBE
  function make8733(env) {
    return H.capture(function numberToBytesBE(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = env;
      r7 = arg2;
      r6 = r9[0];
      r5 = r9[1];
      r8 = r5[0];
      r3 = void 0;
      r8 = Reflect.apply(r6, r3, [r8]);
      r8 = r8.anumber;
      r8 = Reflect.apply(r8, r3, [r7]);
      r0 = 0;
      if (!(r7 === r0)) {
        r8 = arg1;
        if (!(typeof r8 === "bigint")) {
          r10 = r9[3];
          r10 = Reflect.apply(r10, r3, [r8]);
        } else {
          r2 = typeof r8 === "bigint";
          if (!(!(typeof r8 === "bigint"))) {
            r9 = r9[7];
            r2 = r9 <= r8;
          }
          if (!(r2)) {
            r9 = globalThis;
            r11 = H.globalValue("RangeError");
            r9 = "positive bigint expected, got ";
            r13 = r9 + r8;
            r10 = void 0;
            r14 = r10;
            r9 = Reflect.construct(r11, [r13]);
            r9 = H.isObject(r9) ? r9 : r10;
            throw r9;
          }
        }
        r0 = 2;
        r0 = r7 * r0;
        r7 = r8.toString;
        r1 = 16;
        r8 = Reflect.apply(r7, r8, [r1]);
        r7 = r8.length;
        if (!(r7 > r0)) {
          r5 = r5[0];
          r5 = Reflect.apply(r6, r3, [r5]);
          r6 = r5.hexToBytes;
          r7 = r8.padStart;
          r5 = "0";
          r5 = Reflect.apply(r7, r8, [r0, r5]);
          r5 = Reflect.apply(r6, r3, [r5]);
          return r5;
        }
        r5 = globalThis;
        r7 = H.globalValue("RangeError");
        r6 = void 0;
        r13 = "number is too large";
        r14 = r6;
        r5 = Reflect.construct(r7, [r13]);
        r5 = H.isObject(r5) ? r5 : r6;
        throw r5;
      }
      r5 = globalThis;
      r7 = H.globalValue("Error");
      r6 = void 0;
      r13 = "zero output length is invalid";
      r14 = r6;
      r5 = Reflect.construct(r7, [r13]);
      r5 = H.isObject(r5) ? r5 : r6;
      throw r5;
    }, env);
  }

  // F8734 · numberToBytesLE
  function make8734(env) {
    return H.capture(function numberToBytesLE(arg1, arg2) {
      const value = env[10];
      const value2 = value(arg1, arg2);
      const get_reverse = value2.reverse;
      return Reflect.apply(get_reverse, value2, []);
    }, env);
  }

  // F8735 · numberToVarBytesBE
  function make8735(env) {
    return H.capture(function numberToVarBytesBE(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r7 = arg1;
      r8 = r5[0];
      r6 = r5[1];
      r6 = r6[0];
      r3 = void 0;
      r6 = Reflect.apply(r8, r3, [r6]);
      r6 = r6.hexToBytes;
      r1 = typeof r7 === "bigint";
      if (!(typeof r7 === "bigint")) {
        r8 = r5[3];
        r8 = Reflect.apply(r8, r3, [r7]);
      } else {
        r2 = r1;
        if (!(!(typeof r7 === "bigint"))) {
          r8 = r5[7];
          r2 = r8 <= r7;
        }
        if (!(r2)) {
          r8 = globalThis;
          r10 = H.globalValue("RangeError");
          r8 = "positive bigint expected, got ";
          r11 = r8 + r7;
          r9 = void 0;
          r12 = r9;
          r8 = Reflect.construct(r10, [r11]);
          r8 = H.isObject(r8) ? r8 : r9;
          throw r8;
        }
      }
      if (!(typeof r7 === "bigint")) {
        r8 = r5[3];
        r8 = Reflect.apply(r8, r3, [r7]);
      } else {
        if (!(!(typeof r7 === "bigint"))) {
          r5 = r5[7];
          r1 = r5 <= r7;
        }
        if (!(r1)) {
          r5 = globalThis;
          r9 = H.globalValue("RangeError");
          r5 = "positive bigint expected, got ";
          r11 = r5 + r7;
          r8 = void 0;
          r12 = r8;
          r5 = Reflect.construct(r9, [r11]);
          r5 = H.isObject(r5) ? r5 : r8;
          throw r5;
        }
      }
      r5 = r7.toString;
      r0 = 16;
      r8 = Reflect.apply(r5, r7, [r0]);
      r5 = r8.length;
      r0 = 1;
      r0 = r5 & r0;
      r5 = r8;
      if (r0) {
        r7 = "0";
        r5 = r7 + r8;
      }
      r5 = Reflect.apply(r6, r3, [r5]);
      return r5;
    }, env);
  }

  // F8736 · equalBytes
  function make8736(env) {
    return H.capture(function equalBytes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r9 = r8[2];
            if (typeof r9 === "function") { block = 25; continue; }
            r15 = "Trying to call a non-function";
            r10 = H.invalid(r15);
          case 25:
            r12 = arg1;
            r11 = r8[0];
            r8 = r8[1];
            r10 = r8[0];
            r7 = void 0;
            r10 = Reflect.apply(r11, r7, [r10]);
            r10 = r10.abytes;
            r10 = Reflect.apply(r10, r7, [r12, r7, r7]);
            if (typeof r9 === "function") { block = 78; continue; }
            r15 = "Trying to call a non-function";
            r9 = H.invalid(r15);
          case 78:
            r9 = arg2;
            r8 = r8[0];
            r8 = Reflect.apply(r11, r7, [r8]);
            r8 = r8.abytes;
            r9 = Reflect.apply(r8, r7, [r9, r7, r7]);
            r11 = r10.length;
            r8 = r9.length;
            if (!(r11 === r8)) { block = 178; continue; }
            r8 = r10.length;
            r4 = 0;
            r7 = r4 < r8;
            r3 = 1;
            r0 = 0;
            r1 = 0;
            r2 = 0;
            if (!r7) { block = 172; continue; }
          case 140:
            r11 = r10[r0];
            r8 = r9[r0];
            r8 = r11 ^ r8;
            r1 = r1 | r8;
            r0 = r0 + r3;
            r8 = r10.length;
            r2 = r1;
            if (r0 < r8) { block = 140; continue; }
          case 172:
            r7 = r2 === r4;
            return r7;
          case 178:
            r7 = false;
            return r7;
        }
      }
    }, env);
  }

  // F8737 · copyBytes
  function make8737(env) {
    return H.capture(function copyBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = globalThis;
      r3 = H.globalValue("Uint8Array");
      r2 = r3.from;
      r4 = r1[2];
      if (!(typeof r4 === "function")) {
        r8 = "Trying to call a non-function";
        r4 = H.invalid(r8);
      }
      r4 = arg1;
      r5 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = r1.abytes;
      r1 = Reflect.apply(r1, r0, [r4, r0, r0]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8738 · asciiToBytes
  function make8738(env) {
    return H.capture(function asciiToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r0 = arg1;
      r1[0] = r0;
      if (!(!(typeof r0 === "string"))) {
        r2 = globalThis;
        r3 = H.globalValue("Uint8Array");
        r2 = r3.from;
        r1 = make21421(r1);
        r1 = Reflect.apply(r2, r3, [r0, r1]);
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("TypeError");
      r1 = void 0;
      r3 = "ascii string expected, got ";
      r0 = typeof r0;
      r5 = r3 + r0;
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8739 · isPosBig
  function make8739(env) {
    return H.capture(function isPosBig(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = typeof r3 === "bigint";
      if (!(!(typeof r3 === "bigint"))) {
        r2 = env;
        r2 = r2[7];
        r0 = r2 <= r3;
      }
      return r0;
    }, env);
  }

  // F8740 · inRange
  function make8740(env) {
    return H.capture(function inRange(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6;
      r6 = env;
      r4 = arg1;
      r0 = typeof r4 === "bigint";
      if (!(!(typeof r4 === "bigint"))) {
        r3 = r6[7];
        r0 = r3 <= r4;
      }
      r5 = arg2;
      if (r0) {
        r1 = typeof r5 === "bigint";
        if (!(!(typeof r5 === "bigint"))) {
          r3 = r6[7];
          r1 = r3 <= r5;
        }
        r0 = r1;
      }
      r3 = arg3;
      if (r0) {
        r1 = typeof r3 === "bigint";
        if (!(!(typeof r3 === "bigint"))) {
          r6 = r6[7];
          r1 = r6 <= r3;
        }
        r0 = r1;
      }
      if (r0) {
        r0 = r5 <= r4;
      }
      if (r0) {
        r0 = r4 < r3;
      }
      return r0;
    }, env);
  }

  // F8741 · aInRange
  function make8741(env) {
    return H.capture(function aInRange(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r4 = arg2;
      r0 = typeof r4 === "bigint";
      if (!(!(typeof r4 === "bigint"))) {
        r5 = r3[7];
        r0 = r5 <= r4;
      }
      r7 = arg3;
      if (r0) {
        r1 = typeof r7 === "bigint";
        if (!(!(typeof r7 === "bigint"))) {
          r5 = r3[7];
          r1 = r5 <= r7;
        }
        r0 = r1;
      }
      r6 = arg4;
      if (r0) {
        r1 = typeof r6 === "bigint";
        if (!(!(typeof r6 === "bigint"))) {
          r3 = r3[7];
          r1 = r3 <= r6;
        }
        r0 = r1;
      }
      if (r0) {
        r0 = r7 <= r4;
      }
      if (r0) {
        r0 = r4 < r6;
      }
      if (!(r0)) {
        r8 = arg1;
        r3 = globalThis;
        r5 = H.globalValue("RangeError");
        r3 = "expected valid ";
        r8 = r3 + r8;
        r3 = ": ";
        r3 = r8 + r3;
        r7 = r3 + r7;
        r3 = " <= n < ";
        r3 = r7 + r3;
        r6 = r3 + r6;
        r3 = ", got ";
        r3 = r6 + r3;
        r9 = r3 + r4;
        r4 = void 0;
        r10 = r4;
        r3 = Reflect.construct(r5, [r9]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F8742 · bitLen
  function make8742(env) {
    return H.capture(function bitLen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = env;
      r3 = r1[7];
      if (!(r2 < r3)) {
        r1 = 0;
        if (!(r2 === r3)) {
          r3 = r2.toString;
          r0 = 2;
          r3 = Reflect.apply(r3, r2, [r0]);
          r1 = r3.length;
        }
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "expected non-negative bigint, got ";
      r4 = r1 + r2;
      r2 = void 0;
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8743 · bitGet
  function make8743(env) {
    return H.capture(function bitGet(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      if (!(!(typeof r1 === "bigint"))) {
        r2 = env;
        r4 = arg2;
        r5 = r2[3];
        r3 = "pos";
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r4, r3]);
        r3 = globalThis;
        r3 = H.globalValue("BigInt");
        r3 = Reflect.apply(r3, r0, [r4]);
        r3 = r1 >> r3;
        r2 = r2[8];
        r2 = r3 & r2;
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "\"n\" expected bigint, got type=";
      r1 = typeof r1;
      r7 = r4 + r1;
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8744 · bitSet
  function make8744(env) {
    return H.capture(function bitSet(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      if (!(!(typeof r1 === "bigint"))) {
        r5 = env;
        r6 = arg2;
        r2 = arg3;
        r4 = r5[3];
        r3 = "pos";
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r6, r3]);
        if (!(!(typeof r2 === "boolean"))) {
          r4 = r5[8];
          r3 = globalThis;
          r3 = H.globalValue("BigInt");
          r3 = Reflect.apply(r3, r0, [r6]);
          r4 = r4 << r3;
          if (!(r2)) {
            r3 = ~r4;
            r3 = r1 & r3;
          } else {
            r3 = r1 | r4;
          }
          return r3;
        }
        r3 = globalThis;
        r4 = H.globalValue("TypeError");
        r5 = r5[9];
        if (!(typeof r5 === "function")) {
          r9 = "Trying to call a non-function";
          r5 = H.invalid(r9);
        }
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r6 = "\" ";
        r5 = "value";
        r3 = "\"";
        r5 = Reflect.apply(r7, r3, [r5, r6]);
        r3 = "expected boolean, got type=";
        r5 = r5 + r3;
        r3 = void 0;
        r2 = typeof r2;
        r9 = r5 + r2;
        r10 = r3;
        r2 = Reflect.construct(r4, [r9]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "\"n\" expected bigint, got type=";
      r1 = typeof r1;
      r9 = r4 + r1;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8745 · createHmacDrbg
  function make8745(env) {
    return H.capture(function createHmacDrbg(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r8 = arg2;
      r3[0] = r8;
      r4 = arg3;
      r3[1] = r4;
      r7 = r5[0];
      r5 = r5[1];
      r9 = r5[0];
      r2 = void 0;
      r9 = Reflect.apply(r7, r2, [r9]);
      r10 = r9.anumber;
      r9 = "hashLen";
      r9 = Reflect.apply(r10, r2, [r6, r9]);
      r5 = r5[0];
      r5 = Reflect.apply(r7, r2, [r5]);
      r7 = r5.anumber;
      r5 = "qByteLen";
      r5 = Reflect.apply(r7, r2, [r8, r5]);
      if (!(!(typeof r4 === "function"))) {
        r4 = globalThis;
        r7 = H.globalValue("Uint8Array");
        r5 = r7.of;
        r5 = Reflect.apply(r5, r7, []);
        r3[2] = r5;
        r7 = H.globalValue("Uint8Array");
        r5 = r7.of;
        r1 = 0;
        r5 = Reflect.apply(r5, r7, [r1]);
        r3[3] = r5;
        r7 = H.globalValue("Uint8Array");
        r5 = r7.of;
        r0 = 1;
        r5 = Reflect.apply(r5, r7, [r0]);
        r3[4] = r5;
        r0 = 1000;
        r3[5] = r0;
        r5 = H.globalValue("Uint8Array");
        r7 = void 0;
        r13 = r7;
        r12 = r6;
        r5 = Reflect.construct(r5, [r12]);
        r5 = H.isObject(r5) ? r5 : r7;
        r3[6] = r5;
        r4 = H.globalValue("Uint8Array");
        r5 = void 0;
        r13 = r5;
        r12 = r6;
        r4 = Reflect.construct(r4, [r12]);
        r4 = H.isObject(r4) ? r4 : r5;
        r3[7] = r4;
        r3[8] = r1;
        r4 = make21422(r3);
        r3[9] = r4;
        r4 = make21423(r3);
        r3[10] = r4;
        r4 = make21424(r3);
        r3[11] = r4;
        r4 = make21425(r3);
        r3[12] = r4;
        r3 = make21426(r3);
        return r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("TypeError");
      r4 = void 0;
      r12 = "hmacFn must be a function";
      r13 = r4;
      r3 = Reflect.construct(r5, [r12]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8746 · validateObject
  function make8746(env) {
    return H.capture(function validateObject(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = H.scope(env);
            r3 = arg1;
            r6[0] = r3;
            r2 = arguments[1];
            r1 = void 0;
            if (!(r2 === r1)) { block = 21; continue; }
            r2 = {};
          case 21:
            r5 = arguments[2];
            if (!(r5 === r1)) { block = 30; continue; }
            r5 = {};
          case 30:
            r8 = arguments[3];
            if (!(r8 === r1)) { block = 43; continue; }
            r8 = "object";
          case 43:
            r6[1] = r8;
            r4 = make21427(r6);
            r6[2] = r4;
            if (!(r8 === r1)) { block = 66; continue; }
            r8 = "object";
          case 66:
            r0 = null;
            if (r3 === r0) { block = 600; continue; }
            if (!(typeof r3 === "object")) { block = 600; continue; }
            r4 = globalThis;
            r9 = H.globalValue("Array");
            r7 = r9.isArray;
            r7 = Reflect.apply(r7, r9, [r3]);
            if (r7) { block = 600; continue; }
            r9 = H.globalValue("ArrayBuffer");
            r7 = r9.isView;
            r7 = Reflect.apply(r7, r9, [r3]);
            if (r7) { block = 600; continue; }
            r7 = H.globalValue("Object");
            r7 = r7.prototype;
            r9 = r7.toString;
            r7 = r9.call;
            if (r7 === Function.prototype.call) { block = 162; continue; }
            r7 = Reflect.apply(r7, r9, [r3]);
            block = 166; continue;
          case 162:
            r7 = Reflect.apply(r9, r3, []);
          case 166:
            r9 = "[object Object]";
            if (!(r7 === r9)) { block = 600; continue; }
            if (r2 === r0) { block = 537; continue; }
            if (!(typeof r2 === "object")) { block = 537; continue; }
            r10 = H.globalValue("Array");
            r7 = r10.isArray;
            r7 = Reflect.apply(r7, r10, [r2]);
            if (r7) { block = 537; continue; }
            r10 = H.globalValue("ArrayBuffer");
            r7 = r10.isView;
            r7 = Reflect.apply(r7, r10, [r2]);
            if (r7) { block = 537; continue; }
            r7 = H.globalValue("Object");
            r7 = r7.prototype;
            r10 = r7.toString;
            r7 = r10.call;
            if (r7 === Function.prototype.call) { block = 271; continue; }
            r7 = Reflect.apply(r7, r10, [r2]);
            block = 275; continue;
          case 271:
            r7 = Reflect.apply(r10, r2, []);
          case 275:
            if (!(r7 === r9)) { block = 537; continue; }
            if (r5 === r0) { block = 472; continue; }
            if (!(typeof r5 === "object")) { block = 472; continue; }
            r10 = H.globalValue("Array");
            r7 = r10.isArray;
            r7 = Reflect.apply(r7, r10, [r5]);
            if (r7) { block = 472; continue; }
            r10 = H.globalValue("ArrayBuffer");
            r7 = r10.isView;
            r7 = Reflect.apply(r7, r10, [r5]);
            if (r7) { block = 472; continue; }
            r7 = H.globalValue("Object");
            r7 = r7.prototype;
            r10 = r7.toString;
            r7 = r10.call;
            if (r7 === Function.prototype.call) { block = 374; continue; }
            r7 = Reflect.apply(r7, r10, [r5]);
            block = 378; continue;
          case 374:
            r7 = Reflect.apply(r10, r5, []);
          case 378:
            if (!(r7 === r9)) { block = 472; continue; }
            r7 = H.scope(r6);
            r0 = false;
            r7[0] = r0;
            r10 = H.globalValue("Object");
            r9 = r10.entries;
            r10 = Reflect.apply(r9, r10, [r2]);
            r9 = r10.forEach;
            r7 = make31175(r7);
            r7 = Reflect.apply(r9, r10, [r7]);
            r6 = H.scope(r6);
            r0 = true;
            r6[0] = r0;
            r9 = H.globalValue("Object");
            r7 = r9.entries;
            r9 = Reflect.apply(r7, r9, [r5]);
            r7 = r9.forEach;
            r6 = make31175(r6);
            r6 = Reflect.apply(r7, r9, [r6]);
            return r1;
          case 472:
            r7 = H.globalValue("TypeError");
            r6 = H.globalValue("HermesInternal");
            r11 = r6.concat;
            r10 = "\" expected object, got type=";
            r9 = "optFields";
            r6 = "\"";
            r5 = typeof r5;
            r5 = Reflect.apply(r11, r6, [r9, r10, r5]);
            r6 = void 0;
            r15 = r6;
            r14 = r5;
            r5 = Reflect.construct(r7, [r14]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 537:
            r5 = H.globalValue("TypeError");
            r4 = H.globalValue("HermesInternal");
            r9 = r4.concat;
            r7 = "\" expected object, got type=";
            r6 = "fields";
            r4 = "\"";
            r2 = typeof r2;
            r2 = Reflect.apply(r9, r4, [r6, r7, r2]);
            r4 = void 0;
            r15 = r4;
            r14 = r2;
            r2 = Reflect.construct(r5, [r14]);
            r2 = H.isObject(r2) ? r2 : r4;
            throw r2;
          case 600:
            r5 = globalThis;
            r4 = H.globalValue("TypeError");
            r2 = "expected valid options object";
            r6 = "object";
            if (r8 === r6) { block = 657; continue; }
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "\" expected object, got type=";
            r5 = "\"";
            r3 = typeof r3;
            r2 = Reflect.apply(r7, r5, [r8, r6, r3]);
          case 657:
            r3 = void 0;
            r15 = r3;
            r14 = r2;
            r2 = Reflect.construct(r4, [r14]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F8747 · abytes
  function make8747(env) {
    return H.capture(function abytes(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_abytes = value4.abytes;
      return get_abytes(arg1, arg2, arg3);
    }, env);
  }

  // F8748 · hasOwn
  function make8748(env) {
    return H.capture(function hasOwn(arg1, arg2) {
    }, env);
  }

  // F8749 · concatBytes
  function make8749(env) {
    return H.capture(function concatBytes() {
      const value = H.rest(arguments, 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_concatBytes = value5.concatBytes;
      const value6 = [];
      H.append(value6, value, 0);
      return Reflect.apply(get_concatBytes, void 0, value6);
    }, env);
  }

  // F8750 · hexToBytes
  function make8750(env) {
    return H.capture(function hexToBytes(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_hexToBytes = value4.hexToBytes;
      return get_hexToBytes(arg1);
    }, env);
  }

  // F8751 · randomBytes
  function make8751(env) {
    return H.capture(function randomBytes(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_randomBytes = value4.randomBytes;
      return get_randomBytes(arg1);
    }, env);
  }

  // F8752 · atitle
  function make8752(env) {
    return H.capture(function atitle(arg1) {
    }, env);
  }

  // F8753 · bitMask
  function make8753(env) {
    return H.capture(function bitMask(arg1) {
      const value = env[3];
      value(arg1, "n");
      const value2 = env[8];
      const global_BigInt = H.globalValue("BigInt");
      const value3 = global_BigInt(arg1);
      const value4 = value2 << value3;
      return value4 - value2;
    }, env);
  }

  // F8754 · notImplemented
  function make8754(env) {
    return H.capture(function notImplemented() {
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["not implemented"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F21420 · inner
  function make21420(env) {
    return H.capture(function inner() {
      return void 0;
    }, env);
  }

  // F21421
  function make21421(env) {
    return H.capture(function fn21421(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = arg1;
      r2 = r1.charCodeAt;
      r0 = 0;
      r8 = Reflect.apply(r2, r1, [r0]);
      r1 = r1.length;
      r0 = 1;
      if (!(!(r1 === r0))) {
        r0 = 127;
        if (!(r8 > r0)) {
          return r8;
        }
      }
      r2 = env;
      r7 = arg2;
      r1 = globalThis;
      r3 = H.globalValue("RangeError");
      r2 = r2[0];
      r13 = r2[r7];
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r10 = " at position ";
      r12 = "\" with code ";
      r14 = "string contains non-ASCII character \"";
      r11 = r8;
      r9 = r7;
      r13 = Reflect.apply(r5, r14, [r13, r12, r11, r10, r9]);
      r2 = void 0;
      r14 = r2;
      r1 = Reflect.construct(r3, [r13]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21422 · reset
  function make21422(env) {
    return H.capture(function reset() {
    }, env);
  }

  // F21423 · h
  function make21423(env) {
    return H.capture(function h() {
      const value = H.rest(arguments, 0);
      const value2 = env[1];
      const value3 = env[7];
      const get_p = env.p;
      const value4 = get_p[6];
      const value5 = env[6];
      const value6 = [];
      value6[0] = value5;
      H.append(value6, value, 1);
      const value7 = Reflect.apply(value4, void 0, value6);
      return value2(value3, value7);
    }, env);
  }

  // F21424 · reseed
  function make21424(env) {
    return H.capture(function reseed() {
    }, env);
  }

  // F21425 · gen
  function make21425(env) {
    return H.capture(function gen() {
    }, env);
  }

  // F21426 · genUntil
  function make21426(env) {
    return H.capture(function genUntil(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = r6[9];
            if (typeof r5 === "function") { block = 25; continue; }
            r15 = "Trying to call a non-function";
            r5 = H.invalid(r15);
          case 25:
            r7 = r6[6];
            r5 = r7.fill;
            r2 = 1;
            r5 = Reflect.apply(r5, r7, [r2]);
            r7 = r6[7];
            r5 = r7.fill;
            r0 = 0;
            r5 = Reflect.apply(r5, r7, [r0]);
            r6[8] = r0;
            r5 = r6[11];
            if (typeof r5 === "function") { block = 84; continue; }
            r15 = "Trying to call a non-function";
            r5 = H.invalid(r15);
          case 84:
            r8 = arg1;
            r3 = void 0;
            if (!(r8 === r3)) { block = 97; continue; }
            r8 = r6[2];
          case 97:
            r5 = r6[10];
            r7 = r6[3];
            r7 = Reflect.apply(r5, r3, [r7, r8]);
            r6[7] = r7;
            r7 = Reflect.apply(r5, r3, []);
            r6[6] = r7;
            r7 = r8.length;
            if (r7 === r0) { block = 154; continue; }
            r7 = r6[4];
            r7 = Reflect.apply(r5, r3, [r7, r8]);
            r6[7] = r7;
            r5 = Reflect.apply(r5, r3, []);
            r6[6] = r5;
          case 154:
            r5 = r6[12];
            if (typeof r5 === "function") { block = 176; continue; }
            r15 = "Trying to call a non-function";
            r5 = H.invalid(r15);
          case 176:
            r5 = r6[8];
            r5 = H.numeric(r5);
            r7 = H.inc(r5);
            r6[8] = r7;
            r4 = r6[5];
            if (r5 >= r4) { block = 650; continue; }
            r10 = [];
            r5 = r6[0];
            r4 = r0 < r5;
            r7 = 0;
            if (!r4) { block = 270; continue; }
          case 218:
            r5 = r6[10];
            r8 = Reflect.apply(r5, r3, []);
            r6[6] = r8;
            r5 = r8.slice;
            r8 = Reflect.apply(r5, r8, []);
            r5 = r10.push;
            r5 = Reflect.apply(r5, r10, [r8]);
            r5 = r6[6];
            r5 = r5.length;
            r7 = r7 + r5;
            r5 = r6[0];
            if (r7 < r5) { block = 218; continue; }
          case 270:
            r8 = arg2;
            r7 = env.p;
            r9 = r7[6];
            r5 = [];
            r15 = r5;
            r14 = r10;
            r13 = 0;
            r1 = H.append(r15, r14, r13);
            r15 = r9;
            r14 = r5;
            r13 = void 0;
            r5 = Reflect.apply(r15, r13, r14);
            r5 = Reflect.apply(r8, r3, [r5]);
            if (!(r5 === r3)) { block = 563; continue; }
          case 320:
            r9 = r6[11];
            if (typeof r9 === "function") { block = 342; continue; }
            r15 = "Trying to call a non-function";
            r9 = H.invalid(r15);
          case 342:
            r11 = r6[2];
            r9 = r6[10];
            r10 = r6[3];
            r10 = Reflect.apply(r9, r3, [r10, r11]);
            r6[7] = r10;
            r10 = Reflect.apply(r9, r3, []);
            r6[6] = r10;
            r10 = r11.length;
            if (r10 === r0) { block = 403; continue; }
            r10 = r6[4];
            r10 = Reflect.apply(r9, r3, [r10, r11]);
            r6[7] = r10;
            r9 = Reflect.apply(r9, r3, []);
            r6[6] = r9;
          case 403:
            r9 = r6[12];
            if (typeof r9 === "function") { block = 425; continue; }
            r15 = "Trying to call a non-function";
            r9 = H.invalid(r15);
          case 425:
            r9 = r6[8];
            r9 = H.numeric(r9);
            r10 = H.inc(r9);
            r6[8] = r10;
            r4 = r6[5];
            if (r9 >= r4) { block = 619; continue; }
            r11 = [];
            r9 = r6[0];
            r4 = r0 < r9;
            r10 = 0;
            if (!r4) { block = 519; continue; }
          case 467:
            r9 = r6[10];
            r12 = Reflect.apply(r9, r3, []);
            r6[6] = r12;
            r9 = r12.slice;
            r12 = Reflect.apply(r9, r12, []);
            r9 = r11.push;
            r9 = Reflect.apply(r9, r11, [r12]);
            r9 = r6[6];
            r9 = r9.length;
            r10 = r10 + r9;
            r9 = r6[0];
            if (r10 < r9) { block = 467; continue; }
          case 519:
            r10 = r7[6];
            r9 = [];
            r15 = r9;
            r14 = r11;
            r13 = 0;
            r1 = H.append(r15, r14, r13);
            r15 = r10;
            r14 = r9;
            r13 = void 0;
            r9 = Reflect.apply(r15, r13, r14);
            r5 = Reflect.apply(r8, r3, [r9]);
            if (r5 === r3) { block = 320; continue; }
          case 563:
            r7 = r6[9];
            if (typeof r7 === "function") { block = 585; continue; }
            r15 = "Trying to call a non-function";
            r7 = H.invalid(r15);
          case 585:
            r8 = r6[6];
            r7 = r8.fill;
            r7 = Reflect.apply(r7, r8, [r2]);
            r8 = r6[7];
            r7 = r8.fill;
            r7 = Reflect.apply(r7, r8, [r0]);
            r6[8] = r0;
            return r5;
          case 619:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r15 = "drbg: tried max amount of iterations";
            r16 = r6;
            r5 = Reflect.construct(r7, [r15]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 650:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r6 = void 0;
            r15 = "drbg: tried max amount of iterations";
            r16 = r6;
            r5 = Reflect.construct(r7, [r15]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F21427 · checkField
  function make21427(env) {
    return H.capture(function checkField(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r6 = arg1;
              r0 = void 0;
              r1 = void 0;
              r8 = r3[1];
              r2 = "object";
              if (r8 === r2) { block = 75; continue; }
              r2 = globalThis;
              r4 = H.globalValue("String");
              r11 = Reflect.apply(r4, r0, [r6]);
              r2 = H.globalValue("HermesInternal");
              r5 = r2.concat;
              r4 = "\"";
              r12 = ".";
              r14 = r4;
              r13 = r8;
              r10 = r4;
              r4 = Reflect.apply(r5, r14, [r13, r12, r11, r10]);
              block = 117; continue;
            case 75:
              handler = -1;
              r2 = globalThis;
              r5 = H.globalValue("String");
              r8 = Reflect.apply(r5, r0, [r6]);
              r2 = H.globalValue("HermesInternal");
              r7 = r2.concat;
              r5 = "\"";
              r2 = "param \"";
              r4 = Reflect.apply(r7, r2, [r8, r5]);
            case 117:
              handler = -1;
              r8 = arg2;
              r2 = arg3;
              if (r2) { block = 144; continue; }
              r5 = "function";
              if (!(r8 === r5)) { block = 144; continue; }
              r5 = r3[0];
              r1 = r5[r6];
              block = 161; continue;
            case 144:
              handler = 259;
              r5 = env.p;
              r5 = r5[5];
              r3 = r3[0];
              r1 = Reflect.apply(r5, r0, [r3, r6]);
            case 161:
              handler = -1;
              if (!r2) { block = 171; continue; }
              r2 = r1;
              if (r2 === r0) { block = 257; continue; }
            case 171:
              handler = -1;
              r2 = r1;
              r7 = typeof r2;
              if (!(r7 === r8)) { block = 192; continue; }
              r2 = r1;
              r1 = null;
              if (r2 === r1) { block = 192; continue; }
              return r0;
            case 192:
              handler = -1;
              r1 = globalThis;
              r3 = H.globalValue("TypeError");
              r1 = H.globalValue("HermesInternal");
              r6 = r1.concat;
              r10 = ", got ";
              r12 = " is invalid: expected ";
              r14 = "";
              r13 = r4;
              r11 = r8;
              r9 = r7;
              r13 = Reflect.apply(r6, r14, [r13, r12, r11, r10, r9]);
              r2 = void 0;
              r14 = r2;
              r1 = Reflect.construct(r3, [r13]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 257:
              handler = -1;
              return r0;
            case 259:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r2 = H.globalValue("TypeError");
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r1 = " is invalid: expected own property";
              r0 = "";
              r13 = Reflect.apply(r3, r0, [r4, r1]);
              r1 = void 0;
              r14 = r1;
              r0 = Reflect.construct(r2, [r13]);
              r0 = H.isObject(r0) ? r0 : r1;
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

  // F31175
  function make31175(env) {
    return H.capture(function fn31175(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r6 = env;
      r3 = env.p;
      r3 = r3[2];
      r0 = r6[0];
      r0 = Reflect.apply(r3, r1, [r5, r4, r0]);
      return r1;
    }, env);
  }

  return make1150(void 0);
};

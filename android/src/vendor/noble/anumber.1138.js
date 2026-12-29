// Metro 1138 · anumber
module.exports = function(H) {
  // F1139
  function make1139(env) {
    return H.capture(function module1138(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r4 = H.scope(env);
      r11 = metroRequire;
      r5 = exports;
      r8 = dependencies;
      r14 = make8433(r4);
      r4[3] = r14;
      r17 = make8434(r4);
      r4[4] = r17;
      r15 = make8436(r4);
      r4[5] = r15;
      r1 = void 0;
      r12 = make8444(r1);
      r4[8] = r12;
      r7 = make8449(r1);
      r6 = make8451(r1);
      r4[11] = r6;
      r10 = make8453(r1);
      r4[12] = r10;
      r6 = make8455(r4);
      r4[13] = r6;
      r9 = make8456(r4);
      r4[14] = r9;
      r13 = make8459(r4);
      r4[15] = r13;
      r16 = make8460(r4);
      r4[16] = r16;
      r6 = globalThis;
      r21 = H.globalValue("Object");
      r20 = r21.defineProperty;
      r19 = "__esModule";
      r18 = {value: true};
      r18 = Reflect.apply(r20, r21, [r5, r19, r18]);
      r5._checkOutputLength = r17;
      r17 = make8463(r1);
      r5._createHasher = r17;
      r17 = make8464(r4);
      r5._createXOFHasher = r17;
      r17 = make8461(r4);
      r5._digestOutput = r17;
      r5._hashOnce = r16;
      r16 = make8443(r1);
      r5._i32 = r16;
      r16 = make8462(r1);
      r5._wrapShortHash = r16;
      r16 = make8435(r4);
      r5.abool = r16;
      r5.abytes = r15;
      r15 = make8439(r1);
      r5.aexists = r15;
      r15 = make8438(r4);
      r5.ahash = r15;
      r5.anumber = r14;
      r14 = make8440(r4);
      r5.aoutput = r14;
      r14 = make8454(r4);
      r5.asyncLoop = r14;
      r14 = make8448(r1);
      r5.byteSwap = r14;
      r5.byteSwap32 = r7;
      r14 = make8450(r4);
      r5.bytesToHex = r14;
      r5.checkOpts = r13;
      r5.clean = r12;
      r12 = make8458(r4);
      r5.concatBytes = r12;
      r12 = make8437(r4);
      r5.copyBytes = r12;
      r12 = make8465(r4);
      r5.createHasher = r12;
      r12 = make8445(r1);
      r5.createView = r12;
      r12 = make8452(r4);
      r5.hexToBytes = r12;
      r12 = make8432(r1);
      r5.isBytes = r12;
      r5.isLE = r1;
      r12 = make8457(r4);
      r5.kdfInputToBytes = r12;
      r5.nextTick = r10;
      r5.oidNist = r1;
      r10 = make8466(r4);
      r5.randomBytes = r10;
      r10 = make8447(r1);
      r5.rotl = r10;
      r10 = make8446(r1);
      r5.rotr = r10;
      r5.swap32IfBE = r1;
      r5.swap8IfBE = r1;
      r10 = make8442(r1);
      r5.u32 = r10;
      r10 = make8441(r1);
      r5.u8 = r10;
      r5.utf8ToBytes = r9;
      r5.validateObject = r1;
      r9 = r8[0];
      r10 = Reflect.apply(r11, r1, [r9]);
      r9 = r10.default;
      r8 = r8[1];
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = Reflect.apply(r9, r10, [r8]);
      r4[0] = r8;
      r8 = make8467(r1);
      r4[1] = r8;
      r8 = make8468(r1);
      r4[2] = r8;
      r8 = make8469(r4);
      r4[6] = r8;
      r8 = make8470(r4);
      r4[7] = r8;
      r10 = H.globalValue("Uint8Array");
      r11 = H.globalValue("Uint32Array");
      r9 = void 0;
      r24 = [287454020];
      r25 = r9;
      r8 = Reflect.construct(r11, [r24]);
      r8 = H.isObject(r8) ? r8 : r9;
      r24 = r8.buffer;
      r9 = void 0;
      r25 = r9;
      r8 = Reflect.construct(r10, [r24]);
      r8 = H.isObject(r8) ? r8 : r9;
      r8 = r8[0];
      r0 = 68;
      r2 = r8 === r0;
      r5.isLE = r2;
      if (!(r2)) {
        r8 = make8472(r1);
      } else {
        r8 = make8471(r1);
      }
      r5.swap8IfBE = r8;
      if (r2) {
        r7 = make8473(r1);
      }
      r5.swap32IfBE = r7;
      r9 = H.globalValue("Uint8Array");
      r8 = r9.from;
      r7 = [];
      r7 = Reflect.apply(r8, r9, [r7]);
      r7 = r7.toHex;
      r2 = typeof r7 === "function";
      if (!(!(typeof r7 === "function"))) {
        r7 = H.globalValue("Uint8Array");
        r7 = r7.fromHex;
        r2 = typeof r7 === "function";
      }
      r4[9] = r2;
      r9 = H.globalValue("Array");
      r8 = r9.from;
      r7 = make8474(r1);
      r6 = {length: 256};
      r6 = Reflect.apply(r8, r9, [r6, r7]);
      r4[10] = r6;
      r4 = make8475(r4);
      r5.validateObject = r4;
      r4 = make8476(r1);
      r5.oidNist = r4;
      return r1;
    }, env);
  }

  // F8432 · isBytes
  function make8432(env) {
    return H.capture(function isBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = globalThis;
      r2 = H.globalValue("Uint8Array");
      r2 = r4 instanceof r2;
      if (!(r2)) {
        r5 = H.globalValue("ArrayBuffer");
        r3 = r5.isView;
        r3 = Reflect.apply(r3, r5, [r4]);
        if (r3) {
          r5 = r4.constructor;
          r6 = r5.name;
          r5 = "Uint8Array";
          r3 = r6 === r5;
        }
        if (r3) {
          r5 = "BYTES_PER_ELEMENT";
          r3 = r5 in r4;
        }
        if (r3) {
          r4 = r4.BYTES_PER_ELEMENT;
          r0 = 1;
          r3 = r4 === r0;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F8433 · anumber
  function make8433(env) {
    return H.capture(function anumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arguments[1];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = "";
      }
      r5 = env;
      r2 = arg1;
      if (!(!(typeof r2 === "number"))) {
        r3 = globalThis;
        r6 = H.globalValue("Number");
        r4 = r6.isSafeInteger;
        r4 = Reflect.apply(r4, r6, [r2]);
        if (r4) {
          r0 = 0;
          if (!(r2 < r0)) {
            return r2;
          }
        }
        r6 = H.globalValue("RangeError");
        r4 = r5[1];
        if (!(typeof r4 === "function")) {
          r11 = "Trying to call a non-function";
          r4 = H.invalid(r11);
        }
        r4 = "";
        if (r8) {
          r3 = H.globalValue("HermesInternal");
          r9 = r3.concat;
          r7 = "\" ";
          r3 = "\"";
          r4 = Reflect.apply(r9, r3, [r8, r7]);
        }
        r3 = "expected integer >= 0, got ";
        r3 = r4 + r3;
        r11 = r3 + r2;
        r4 = void 0;
        r12 = r4;
        r3 = Reflect.construct(r6, [r11]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r5 = r5[1];
      if (!(typeof r5 === "function")) {
        r11 = "Trying to call a non-function";
        r5 = H.invalid(r11);
      }
      r5 = "";
      if (r8) {
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r6 = "\" ";
        r3 = "\"";
        r5 = Reflect.apply(r7, r3, [r8, r6]);
      }
      r3 = "expected number, got ";
      r5 = r5 + r3;
      r3 = void 0;
      r2 = typeof r2;
      r11 = r5 + r2;
      r12 = r3;
      r2 = Reflect.construct(r4, [r11]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8434 · _checkOutputLength
  function make8434(env) {
    return H.capture(function _checkOutputLength(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = "outputLen";
      }
      r3 = env;
      r2 = arg1;
      r5 = r3[3];
      r5 = Reflect.apply(r5, r1, [r2, r4]);
      r0 = 536870912;
      r7 = r4;
      if (!(r2 >= r0)) {
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("RangeError");
      r3 = r3[1];
      if (!(typeof r3 === "function")) {
        r9 = "Trying to call a non-function";
        r3 = H.invalid(r9);
      }
      r3 = "";
      if (r7) {
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = "\" ";
        r2 = "\"";
        r3 = Reflect.apply(r6, r2, [r7, r5]);
      }
      r2 = "expected fewer than 2^29 bytes";
      r9 = r3 + r2;
      r3 = void 0;
      r10 = r3;
      r2 = Reflect.construct(r4, [r9]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8435 · abool
  function make8435(env) {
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
      r4 = r4[1];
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

  // F8436 · abytes
  function make8436(env) {
    return H.capture(function abytes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arguments[2];
            r1 = void 0;
            if (!(r12 === r1)) { block = 13; continue; }
            r12 = "";
          case 13:
            r3 = arg1;
            r4 = globalThis;
            r5 = H.globalValue("Uint8Array");
            r5 = r3 instanceof r5;
            if (r5) { block = 100; continue; }
            r7 = H.globalValue("ArrayBuffer");
            r6 = r7.isView;
            r6 = Reflect.apply(r6, r7, [r3]);
            if (!r6) { block = 70; continue; }
            r7 = r3.constructor;
            r8 = r7.name;
            r7 = "Uint8Array";
            r6 = r8 === r7;
          case 70:
            if (!r6) { block = 81; continue; }
            r7 = "BYTES_PER_ELEMENT";
            r6 = r7 in r3;
          case 81:
            if (!r6) { block = 97; continue; }
            r7 = r3.BYTES_PER_ELEMENT;
            r0 = 1;
            r6 = r7 === r0;
          case 97:
            r5 = r6;
          case 100:
            r11 = arg2;
            if (!r5) { block = 125; continue; }
            if (r11 === r1) { block = 445; continue; }
            r5 = r3.length;
            if (r5 === r11) { block = 445; continue; }
          case 125:
            r6 = env;
            r2 = r11 !== r1;
            if (!r2) { block = 149; continue; }
            r7 = r6[3];
            r5 = "length";
            r5 = Reflect.apply(r7, r1, [r11, r5]);
          case 149:
            r5 = H.globalValue("Uint8Array");
            r5 = r3 instanceof r5;
            if (r5) { block = 231; continue; }
            r8 = H.globalValue("ArrayBuffer");
            r7 = r8.isView;
            r7 = Reflect.apply(r7, r8, [r3]);
            if (!r7) { block = 201; continue; }
            r8 = r3.constructor;
            r9 = r8.name;
            r8 = "Uint8Array";
            r7 = r9 === r8;
          case 201:
            if (!r7) { block = 212; continue; }
            r8 = "BYTES_PER_ELEMENT";
            r7 = r8 in r3;
          case 212:
            if (!r7) { block = 228; continue; }
            r8 = r3.BYTES_PER_ELEMENT;
            r0 = 1;
            r7 = r8 === r0;
          case 228:
            r5 = r7;
          case 231:
            r9 = "";
            r8 = r9;
            if (!r2) { block = 263; continue; }
            r7 = H.globalValue("HermesInternal");
            r10 = r7.concat;
            r7 = " of length ";
            r8 = Reflect.apply(r10, r7, [r11]);
          case 263:
            if (r5) { block = 281; continue; }
            r10 = "type=";
            r7 = typeof r3;
            r7 = r10 + r7;
            block = 308; continue;
          case 281:
            r13 = r3.length;
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r10 = "length=";
            r7 = Reflect.apply(r11, r10, [r13]);
          case 308:
            r6 = r6[1];
            if (typeof r6 === "function") { block = 330; continue; }
            r15 = "Trying to call a non-function";
            r6 = H.invalid(r15);
          case 330:
            if (!r12) { block = 362; continue; }
            r6 = H.globalValue("HermesInternal");
            r11 = r6.concat;
            r10 = "\" ";
            r6 = "\"";
            r9 = Reflect.apply(r11, r6, [r12, r10]);
          case 362:
            r6 = "expected Uint8Array";
            r6 = r9 + r6;
            r8 = r6 + r8;
            r6 = ", got ";
            r6 = r8 + r6;
            r6 = r6 + r7;
            if (r5) { block = 419; continue; }
            r5 = H.globalValue("TypeError");
            r7 = void 0;
            r16 = r7;
            r15 = r6;
            r5 = Reflect.construct(r5, [r15]);
            r5 = H.isObject(r5) ? r5 : r7;
            throw r5;
          case 419:
            r4 = H.globalValue("RangeError");
            r5 = void 0;
            r16 = r5;
            r15 = r6;
            r4 = Reflect.construct(r4, [r15]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 445:
            return r3;
        }
      }
    }, env);
  }

  // F8437 · copyBytes
  function make8437(env) {
    return H.capture(function copyBytes(arg1) {
      const global_Uint8Array = H.globalValue("Uint8Array");
      const get_from = global_Uint8Array.from;
      const value = env[5];
      value(arg1);
      return Reflect.apply(get_from, global_Uint8Array, [arg1]);
    }, env);
  }

  // F8438 · ahash
  function make8438(env) {
    return H.capture(function ahash(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!(typeof r3 === "function")) { block = 205; continue; }
            r2 = r3.create;
            if (!(typeof r2 === "function")) { block = 205; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r6 = r4.hasOwnProperty;
            r5 = r6.call;
            if (r5 === Function.prototype.call) { block = 66; continue; }
            r4 = "tupleMode";
            r4 = Reflect.apply(r5, r6, [r3, r4]);
            block = 77; continue;
          case 66:
            r5 = "tupleMode";
            r4 = Reflect.apply(r6, r3, [r5]);
          case 77:
            if (!r4) { block = 91; continue; }
            r4 = r3.tupleMode;
            if (r4) { block = 176; continue; }
          case 91:
            r4 = env;
            r5 = r4[3];
            r4 = r3.outputLen;
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r3.blockLen;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r3.outputLen;
            r0 = 1;
            if (r4 < r0) { block = 147; continue; }
            r3 = r3.blockLen;
            if (r3 < r0) { block = 147; continue; }
            return r1;
          case 147:
            r5 = H.globalValue("Error");
            r4 = void 0;
            r8 = "hash blockLen / outputLen must be >= 1";
            r9 = r4;
            r3 = Reflect.construct(r5, [r8]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 176:
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r8 = "expected a byte-stream hash";
            r9 = r3;
            r2 = Reflect.construct(r4, [r8]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 205:
            r2 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r8 = "expected hash wrapped by utils.createHasher";
            r9 = r3;
            r2 = Reflect.construct(r4, [r8]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F8439 · aexists
  function make8439(env) {
    return H.capture(function aexists(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arguments[1];
            r1 = void 0;
            if (!(r2 === r1)) { block = 11; continue; }
            r2 = true;
          case 11:
            r0 = true;
            if (r2 === r0) { block = 23; continue; }
            r0 = false;
            if (!(r2 === r0)) { block = 111; continue; }
          case 23:
            r3 = arg1;
            r4 = r3.destroyed;
            if (r4) { block = 80; continue; }
            if (!r2) { block = 47; continue; }
            r3 = r3.finished;
            if (r3) { block = 49; continue; }
          case 47:
            return r1;
          case 49:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r6 = "digest() was already called";
            r7 = r4;
            r3 = Reflect.construct(r5, [r6]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 80:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r6 = "hash was destroyed";
            r7 = r4;
            r3 = Reflect.construct(r5, [r6]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 111:
            r3 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r5 = "\"checkFinished\" expected boolean, got type=";
            r2 = typeof r2;
            r6 = r5 + r2;
            r7 = r3;
            r2 = Reflect.construct(r4, [r6]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F8440 · aoutput
  function make8440(env) {
    return H.capture(function aoutput(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = env;
      r3 = r2[5];
      r2 = "output";
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r1, r0, r2]);
      r2 = arg2;
      r2 = r2.outputLen;
      r1 = r1.length;
      if (!(r1 >= r2)) {
        r1 = globalThis;
        r3 = H.globalValue("RangeError");
        r1 = "\"output\" expected length >= ";
        r6 = r1 + r2;
        r2 = void 0;
        r7 = r2;
        r1 = Reflect.construct(r3, [r6]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      return r0;
    }, env);
  }

  // F8441 · u8
  function make8441(env) {
    return H.capture(function u8(arg1) {
      const global_Uint8Array = H.globalValue("Uint8Array");
      const get_buffer = arg1.buffer;
      const get_byteOffset = arg1.byteOffset;
      const get_byteLength = arg1.byteLength;
      const value = Reflect.construct(global_Uint8Array, [get_buffer, get_byteOffset, get_byteLength]);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F8442 · u32
  function make8442(env) {
    return H.capture(function u32(arg1) {
      const global_Uint32Array = H.globalValue("Uint32Array");
      const get_buffer = arg1.buffer;
      const get_byteOffset = arg1.byteOffset;
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const get_byteLength = arg1.byteLength;
      const value = get_byteLength / 4;
      const value2 = Reflect.apply(get_floor, global_Math, [value]);
      const value3 = Reflect.construct(global_Uint32Array, [get_buffer, get_byteOffset, value2]);
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F8443 · _i32
  function make8443(env) {
    return H.capture(function _i32(arg1) {
      const global_Int32Array = H.globalValue("Int32Array");
      const get_buffer = arg1.buffer;
      const get_byteOffset = arg1.byteOffset;
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const get_byteLength = arg1.byteLength;
      const value = get_byteLength / 4;
      const value2 = Reflect.apply(get_floor, global_Math, [value]);
      const value3 = Reflect.construct(global_Int32Array, [get_buffer, get_byteOffset, value2]);
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F8444 · clean
  function make8444(env) {
    return H.capture(function clean() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = 0;
            r8 = 0;
            r6 = H.rest(arguments, r8);
            r5 = r6.length;
            r4 = r1 < r5;
            r2 = 1;
            r0 = 0;
            if (!r4) { block = 52; continue; }
          case 25:
            r7 = r6[r0];
            r5 = r7.fill;
            r5 = Reflect.apply(r5, r7, [r1]);
            r0 = r0 + r2;
            r5 = r6.length;
            if (r0 < r5) { block = 25; continue; }
          case 52:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F8445 · createView
  function make8445(env) {
    return H.capture(function createView(arg1) {
      const global_DataView = H.globalValue("DataView");
      const get_buffer = arg1.buffer;
      const get_byteOffset = arg1.byteOffset;
      const get_byteLength = arg1.byteLength;
      const value = Reflect.construct(global_DataView, [get_buffer, get_byteOffset, get_byteLength]);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F8446 · rotr
  function make8446(env) {
    return H.capture(function rotr(arg1, arg2) {
      const value = 32 - arg2;
      const value2 = arg1 << value;
      const value3 = arg1 >>> arg2;
      return value2 | value3;
    }, env);
  }

  // F8447 · rotl
  function make8447(env) {
    return H.capture(function rotl(arg1, arg2) {
      const value = arg1 << arg2;
      const value2 = 32 - arg2;
      const value3 = arg1 >>> value2;
      const value4 = value3 >>> 0;
      return value | value4;
    }, env);
  }

  // F8448 · byteSwap
  function make8448(env) {
    return H.capture(function byteSwap(arg1) {
      const value = arg1 << 24;
      const value2 = arg1 << 8;
      const value3 = arg1 >>> 8;
      const value4 = arg1 >>> 24;
      const value5 = value4 & 255;
      const value6 = value3 & 65280;
      const value7 = value2 & 16711680;
      const get_0 = 4278190080.0;
      const value8 = value & get_0;
      const value9 = value8 | value7;
      const value10 = value9 | value6;
      return value10 | value5;
    }, env);
  }

  // F8449 · byteSwap32
  function make8449(env) {
    return H.capture(function byteSwap32(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r14 = r13.length;
            r1 = 0;
            r12 = r1 < r14;
            r5 = 24;
            r6 = 8;
            r7 = 255;
            r8 = 65280;
            r9 = 16711680;
            r10 = 4278190080.0;
            r11 = 1;
            if (!r12) { block = 116; continue; }
          case 51:
            r14 = r13[r1];
            r0 = r14 << r5;
            r2 = r14 << r6;
            r3 = r14 >>> r6;
            r4 = r14 >>> r5;
            r4 = r4 & r7;
            r3 = r3 & r8;
            r2 = r2 & r9;
            r0 = r0 & r10;
            r0 = r0 | r2;
            r0 = r0 | r3;
            r0 = r0 | r4;
            r13[r1] = r0;
            r1 = r1 + r11;
            r14 = r13.length;
            if (r1 < r14) { block = 51; continue; }
          case 116:
            return r13;
        }
      }
    }, env);
  }

  // F8450 · bytesToHex
  function make8450(env) {
    return H.capture(function bytesToHex(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r1 = arg1;
              r8 = void 0;
              r0 = void 0;
              r2 = r9[5];
              r2 = Reflect.apply(r2, r8, [r1]);
              r2 = r9[9];
              if (r2) { block = 143; continue; }
              r4 = [];
              r3 = "";
              r0 = r3;
              r7 = r1;
              r5 = H.begin(r7);
              r6 = 0;
              r2 = 4096;
            case 51:
              handler = -1;
              r10 = r7;
              step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
              r10 = r5;
              if (r10 === r8) { block = 124; continue; }
              handler = 117;
              r11 = r4.push;
              r10 = r9[10];
              r10 = r10[r12];
              r10 = Reflect.apply(r11, r4, [r10]);
              r10 = r4.length;
              if (!(r10 === r2)) { block = 115; continue; }
              r11 = r0;
              r10 = r4.join;
              r10 = Reflect.apply(r10, r4, [r3]);
              r0 = r11 + r10;
              r4.length = r6;
            case 115:
              handler = 117;
              block = 51; continue;
            case 117:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 124:
              handler = -1;
              r2 = r0;
              r0 = r4.join;
              r0 = Reflect.apply(r0, r4, [r3]);
              r0 = r2 + r0;
              return r0;
            case 143:
              handler = -1;
              r0 = r1.toHex;
              r0 = Reflect.apply(r0, r1, []);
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

  // F8451 · asciiToBase16
  function make8451(env) {
    return H.capture(function asciiToBase16(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = 48;
            if (!(r5 >= r1)) { block = 17; continue; }
            r0 = 57;
            if (r5 <= r0) { block = 73; continue; }
          case 17:
            r0 = 65;
            if (!(r5 >= r0)) { block = 31; continue; }
            r0 = 70;
            if (r5 <= r0) { block = 64; continue; }
          case 31:
            r0 = 97;
            r4 = r5 >= r0;
            r2 = void 0;
            if (!r4) { block = 62; continue; }
            r0 = 102;
            r4 = r5 <= r0;
            r2 = void 0;
            if (!r4) { block = 62; continue; }
            r0 = 87;
            r2 = r5 - r0;
          case 62:
            block = 71; continue;
          case 64:
            r0 = 55;
            r2 = r5 - r0;
          case 71:
            block = 77; continue;
          case 73:
            r2 = r5 - r1;
          case 77:
            return r2;
        }
      }
    }, env);
  }

  // F8452 · hexToBytes
  function make8452(env) {
    return H.capture(function hexToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              if (!(typeof r0 === "string")) { block = 328; continue; }
              r13 = env;
              r1 = r13[9];
              if (r1) { block = 260; continue; }
              r2 = r0.length;
              r12 = 2;
              r11 = r2 / r12;
              r3 = r2 % r12;
              r1 = globalThis;
              if (r3) { block = 227; continue; }
              r3 = H.globalValue("Uint8Array");
              r4 = void 0;
              r18 = r4;
              r17 = r11;
              r3 = Reflect.construct(r3, [r17]);
              r4 = H.isObject(r3) ? r3 : r4;
              r7 = 0;
              r10 = 16;
              r9 = 1;
              r8 = void 0;
              r5 = 0;
              if (!(r5 < r11)) { block = 166; continue; }
            case 88:
              handler = -1;
              r14 = r13[11];
              r3 = r0.charCodeAt;
              r3 = Reflect.apply(r3, r0, [r7]);
              r15 = Reflect.apply(r14, r8, [r3]);
              r6 = r0.charCodeAt;
              r3 = r7 + r9;
              r6 = Reflect.apply(r6, r0, [r3]);
              r16 = Reflect.apply(r14, r8, [r6]);
              r6 = r7;
              r14 = r5;
              if (r15 === r8) { block = 168; continue; }
              if (r16 === r8) { block = 168; continue; }
              r15 = r15 * r10;
              r15 = r15 + r16;
              r4[r14] = r15;
              r5 = r14 + r9;
              r7 = r6 + r12;
              if (r5 < r11) { block = 88; continue; }
            case 166:
              handler = -1;
              return r4;
            case 168:
              handler = -1;
              r4 = r0[r6];
              r3 = r0[r3];
              r8 = r4 + r3;
              r5 = H.globalValue("RangeError");
              r4 = void 0;
              r7 = "\" at index ";
              r3 = "hex string expected, got non-hex character \"";
              r3 = r3 + r8;
              r3 = r3 + r7;
              r17 = r3 + r6;
              r18 = r4;
              r3 = Reflect.construct(r5, [r17]);
              r3 = H.isObject(r3) ? r3 : r4;
              throw r3;
            case 227:
              handler = -1;
              r3 = H.globalValue("RangeError");
              r1 = "hex string expected, got unpadded hex of length ";
              r17 = r1 + r2;
              r2 = void 0;
              r18 = r2;
              r1 = Reflect.construct(r3, [r17]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 260:
              handler = 281;
              r1 = globalThis;
              r2 = H.globalValue("Uint8Array");
              r1 = r2.fromHex;
              r1 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r1;
            case 281:
              handler = -1;
              r1 = caught;
              r2 = globalThis;
              r3 = H.globalValue("SyntaxError");
              r3 = r1 instanceof r3;
              if (r3) { block = 300; continue; }
              throw r1;
            case 300:
              handler = -1;
              r3 = H.globalValue("RangeError");
              r17 = r1.message;
              r2 = void 0;
              r18 = r2;
              r1 = Reflect.construct(r3, [r17]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 328:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("TypeError");
              r1 = void 0;
              r3 = "hex string expected, got ";
              r0 = typeof r0;
              r17 = r3 + r0;
              r18 = r1;
              r0 = Reflect.construct(r2, [r17]);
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

  // F8453 · nextTick
  function make8453(env) {
    return H.capture(function nextTick(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r3 = globalThis;
      r1 = H.globalValue("globalThis");
      r2[0] = r1;
      r5 = r1.scheduler;
      r0 = null;
      r0 = r5 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r5.yield;
      }
      if (!(typeof r4 === "function")) {
        r4 = H.globalValue("Promise");
        r3 = void 0;
        r6 = make21363(r2);
        r7 = r3;
        r2 = Reflect.construct(r4, [r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        return r2;
      }
      r3 = arg1;
      r2 = r1.scheduler;
      r1 = r2.yield;
      r1 = Reflect.apply(r1, r2, []);
      if (r3) {
        r2 = r1.catch;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      return r1;
    }, env);
  }

  // F8454 · asyncLoop
  function make8454(env) {
    return H.capture(function asyncLoop(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F8455 · _asyncLoop
  function make8455(env) {
    return H.capture(function _asyncLoop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21364(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F8456 · utf8ToBytes
  function make8456(env) {
    return H.capture(function utf8ToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              if (!(typeof r4 === "string")) { block = 100; continue; }
              r1 = env;
              r0 = globalThis;
              r2 = H.globalValue("TextEncoder");
              r3 = void 0;
              r6 = r3;
              r2 = Reflect.construct(r2, []);
              r3 = H.isObject(r2) ? r2 : r3;
              r2 = r3.encode;
              r3 = Reflect.apply(r2, r3, [r4]);
              handler = 85;
              r0 = H.globalValue("Uint8Array");
              r2 = void 0;
              r6 = r2;
              r5 = r3;
              r0 = Reflect.construct(r0, [r5]);
              handler = -1;
              r0 = H.isObject(r0) ? r0 : r2;
              r4 = r1[8];
              r2 = void 0;
              r2 = Reflect.apply(r4, r2, [r3]);
              return r0;
            case 85:
              handler = -1;
              r0 = caught;
              r2 = r1[8];
              r1 = void 0;
              r1 = Reflect.apply(r2, r1, [r3]);
              throw r0;
            case 100:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("TypeError");
              r1 = void 0;
              r5 = "string expected";
              r6 = r1;
              r0 = Reflect.construct(r2, [r5]);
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

  // F8457 · kdfInputToBytes
  function make8457(env) {
    return H.capture(function kdfInputToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "";
      }
      r1 = env;
      r2 = arg1;
      if (!(typeof r2 === "string")) {
        r3 = r1[5];
        r3 = Reflect.apply(r3, r0, [r2, r0, r4]);
        return r2;
      }
      r1 = r1[14];
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F8458 · concatBytes
  function make8458(env) {
    return H.capture(function concatBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r0 = 0;
            r13 = 0;
            r9 = H.rest(arguments, r13);
            r6 = r9.length;
            r5 = r0 < r6;
            r4 = void 0;
            r2 = 1;
            r1 = 0;
            r7 = 0;
            r8 = 0;
            if (!r5) { block = 72; continue; }
          case 34:
            r6 = r9[r1];
            r11 = r10[5];
            r11 = Reflect.apply(r11, r4, [r6]);
            r6 = r6.length;
            r7 = r7 + r6;
            r1 = r1 + r2;
            r6 = r9.length;
            r8 = r7;
            if (r1 < r6) { block = 34; continue; }
          case 72:
            r6 = globalThis;
            r6 = H.globalValue("Uint8Array");
            r7 = void 0;
            r14 = r7;
            r13 = r8;
            r6 = Reflect.construct(r6, [r13]);
            r6 = H.isObject(r6) ? r6 : r7;
            r7 = r9.length;
            r4 = r0 < r7;
            r8 = 0;
            r0 = 0;
            if (!r4) { block = 151; continue; }
          case 114:
            r7 = r9[r0];
            r10 = r6.set;
            r10 = Reflect.apply(r10, r6, [r7, r8]);
            r7 = r7.length;
            r8 = r8 + r7;
            r0 = r0 + r2;
            r7 = r9.length;
            if (r0 < r7) { block = 114; continue; }
          case 151:
            return r6;
        }
      }
    }, env);
  }

  // F8459 · checkOpts
  function make8459(env) {
    return H.capture(function checkOpts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arguments[2];
              r10 = void 0;
              if (!(r1 === r10)) { block = 13; continue; }
              r1 = "opts";
            case 13:
              handler = -1;
              r11 = arguments[3];
              if (!(r11 === r10)) { block = 24; continue; }
              r11 = [];
            case 24:
              handler = -1;
              r9 = env;
              r13 = arg1;
              r6 = arg2;
              r8 = void 0;
              r7 = void 0;
              r0 = r9[7];
              r2 = "defaults";
              r2 = Reflect.apply(r0, r10, [r13, r2]);
              if (r6 === r10) { block = 63; continue; }
              r0 = Reflect.apply(r0, r10, [r6, r1]);
            case 63:
              handler = -1;
              r5 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.assign;
              r3 = H.globalValue("Object");
              r0 = r3.create;
              r4 = null;
              r0 = Reflect.apply(r0, r3, [r4]);
              r0 = Reflect.apply(r1, r2, [r0, r13, r6]);
              if (r6 === r10) { block = 484; continue; }
              r2 = H.globalValue("Object");
              r1 = r2.getPrototypeOf;
              r3 = Reflect.apply(r1, r2, [r6]);
              r1 = H.globalValue("Object");
              r1 = r1.prototype;
              if (r3 === r1) { block = 145; continue; }
              if (!(r3 === r4)) { block = 195; continue; }
            case 145:
              handler = -1;
              r2 = H.globalValue("Object");
              r1 = r2.getOwnPropertyNames;
              r1 = Reflect.apply(r1, r2, [r6]);
              r2 = r1.length;
              r12 = H.globalValue("Object");
              r1 = r12.keys;
              r1 = Reflect.apply(r1, r12, [r6]);
              r1 = r1.length;
              if (r2 === r1) { block = 482; continue; }
            case 195:
              handler = -1;
              r2 = r11.concat;
              r12 = H.globalValue("Object");
              r1 = r12.keys;
              r1 = Reflect.apply(r1, r12, [r13]);
              r11 = Reflect.apply(r2, r11, [r1]);
              r1 = r11;
              r2 = H.begin(r1);
            case 227:
              handler = -1;
              r11 = r1;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r11 = r2;
              if (r11 === r10) { block = 480; continue; }
              handler = 473;
              r8 = r12;
              r11 = r9[2];
              r11 = Reflect.apply(r11, r10, [r6, r12]);
              if (r11) { block = 410; continue; }
              r11 = r8;
              r11 = r11 in r6;
              if (!r11) { block = 468; continue; }
              r7 = r3;
              if (r3 === r4) { block = 468; continue; }
            case 286:
              handler = 473;
              r13 = r9[2];
              r12 = r7;
              r11 = r8;
              r11 = Reflect.apply(r13, r10, [r12, r11]);
              if (r11) { block = 337; continue; }
              r13 = H.globalValue("Object");
              r12 = r13.getPrototypeOf;
              r11 = r7;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7 = r11;
              if (!(r11 === r4)) { block = 286; continue; }
              block = 468; continue;
            case 337:
              handler = 473;
              r12 = r7;
              r11 = H.globalValue("Object");
              r11 = r11.prototype;
              if (r12 === r11) { block = 468; continue; }
              r13 = H.globalValue("TypeError");
              r15 = r8;
              r11 = H.globalValue("HermesInternal");
              r14 = r11.concat;
              r12 = "\" option must be an own property";
              r11 = "\"";
              r18 = Reflect.apply(r14, r11, [r15, r12]);
              r12 = void 0;
              r19 = r12;
              r11 = Reflect.construct(r13, [r18]);
              r11 = H.isObject(r11) ? r11 : r12;
              throw r11;
            case 410:
              handler = 473;
              r11 = H.globalValue("Object");
              r11 = r11.prototype;
              r13 = r11.propertyIsEnumerable;
              r11 = r13.call;
              r12 = r8;
              if (r11 === Function.prototype.call) { block = 449; continue; }
              r11 = Reflect.apply(r11, r13, [r6, r12]);
              block = 454; continue;
            case 449:
              handler = 473;
              r11 = Reflect.apply(r13, r6, [r12]);
            case 454:
              handler = 473;
              if (r11) { block = 468; continue; }
              r12 = r8;
              r11 = r6[r12];
              r0[r12] = r11;
            case 468:
              handler = 473;
              block = 227; continue;
            case 473:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 480:
              handler = -1;
              return r0;
            case 482:
              handler = -1;
              return r0;
            case 484:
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

  // F8460 · _hashOnce
  function make8460(env) {
    return H.capture(function _hashOnce(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              handler = 49;
              r0 = env;
              r1 = arg2;
              r4 = r0[4];
              r3 = r2.outputLen;
              r0 = void 0;
              r0 = Reflect.apply(r4, r0, [r3]);
              r0 = r2.update;
              r1 = Reflect.apply(r0, r2, [r1]);
              r0 = r1.digest;
              r0 = Reflect.apply(r0, r1, []);
              handler = -1;
              return r0;
            case 49:
              handler = -1;
              r0 = caught;
              r1 = r2.destroy;
              r1 = Reflect.apply(r1, r2, []);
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

  // F8461 · _digestOutput
  function make8461(env) {
    return H.capture(function _digestOutput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = arg1;
              r4 = void 0;
              r1 = void 0;
              handler = 67;
              r0 = globalThis;
              r6 = H.globalValue("Uint8Array");
              r5 = r3[4];
              r0 = r2.outputLen;
              r5 = Reflect.apply(r5, r4, [r0]);
              r5 = void 0;
              r8 = r5;
              r7 = r0;
              r0 = Reflect.construct(r6, [r7]);
              r0 = H.isObject(r0) ? r0 : r5;
              r1 = r0;
              r5 = r2.digestInto;
              r5 = Reflect.apply(r5, r2, [r0]);
              handler = -1;
              return r0;
            case 67:
              handler = -1;
              r0 = caught;
              r5 = r1;
              if (!r5) { block = 84; continue; }
              r3 = r3[8];
              r1 = Reflect.apply(r3, r4, [r1]);
            case 84:
              handler = -1;
              r1 = r2.destroy;
              r1 = Reflect.apply(r1, r2, []);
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

  // F8462 · _wrapShortHash
  function make8462(env) {
    return H.capture(function _wrapShortHash(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = H.scope(env);
      r7 = arg1;
      r2[0] = r7;
      r3 = arg2;
      r2[1] = r3;
      r3 = arg3;
      r2[2] = r3;
      r3 = arguments[3];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = false;
      }
      r2[3] = r3;
      r2[4] = r0;
      r2[5] = r0;
      r2[6] = r0;
      r2[7] = r0;
      r2[8] = r0;
      r5 = globalThis;
      r3 = H.globalValue("Uint8Array");
      r4 = r3.prototype;
      r2[4] = r4;
      r3 = H.globalValue("Object");
      r3 = r3.getPrototypeOf;
      r2[5] = r3;
      r6 = H.globalValue("ArrayBuffer");
      r6 = r6.isView;
      r2[6] = r6;
      r6 = H.globalValue("Object");
      r6 = r6.prototype;
      r6 = r6.hasOwnProperty;
      r2[7] = r6;
      r8 = H.globalValue("Object");
      r6 = r8.getOwnPropertyDescriptor;
      r4 = Reflect.apply(r3, r0, [r4]);
      r3 = H.globalValue("Symbol");
      r3 = r3.toStringTag;
      r3 = Reflect.apply(r6, r8, [r4, r3]);
      r3 = r3.get;
      r2[8] = r3;
      r4 = H.globalValue("Object");
      r3 = r4.freeze;
      r6 = H.globalValue("Object");
      r5 = r6.assign;
      r2 = make21365(r2);
      r2 = Reflect.apply(r5, r6, [r2, r7]);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F8463 · _createHasher
  function make8463(env) {
    return H.capture(function _createHasher(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r4 = arg2;
      r3 = make21367(r1);
      r1 = H.scope(env);
      r1[0] = r2;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r0]);
      r5 = r2.outputLen;
      r3.outputLen = r5;
      r5 = r2.blockLen;
      r3.blockLen = r5;
      r2 = r2.canXOF;
      r3.canXOF = r2;
      r1 = make21366(r1);
      r3.create = r1;
      if (r4) {
        r1 = globalThis;
        r2 = H.globalValue("Object");
        r1 = r2.assign;
        r1 = Reflect.apply(r1, r2, [r3, r4]);
      }
      r1 = globalThis;
      r2 = H.globalValue("Object");
      r1 = r2.freeze;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F8464 · _createXOFHasher
  function make8464(env) {
    return H.capture(function _createXOFHasher(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r4 = arg2;
      r3 = make21368(r1);
      r1 = H.scope(null);
      r1[0] = r2;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r0]);
      r5 = r2.outputLen;
      r3.outputLen = r5;
      r5 = r2.blockLen;
      r3.blockLen = r5;
      r2 = r2.canXOF;
      r3.canXOF = r2;
      r1 = make21366(r1);
      r3.create = r1;
      if (r4) {
        r1 = globalThis;
        r2 = H.globalValue("Object");
        r1 = r2.assign;
        r1 = Reflect.apply(r1, r2, [r3, r4]);
      }
      r1 = globalThis;
      r2 = H.globalValue("Object");
      r1 = r2.freeze;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F8465 · createHasher
  function make8465(env) {
    return H.capture(function createHasher(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = {};
      }
      r1 = arg1;
      if (!(!(typeof r1 === "function"))) {
        r2 = env;
        r5 = r2[15];
        r8 = "info";
        r7 = ["oid"];
        r10 = {};
        r11 = void 0;
        r9 = r6;
        r5 = Reflect.apply(r5, r11, [r10, r9, r8, r7]);
        r2 = H.scope(env);
        r2[0] = r1;
        r4 = make21368(r2);
        r2 = H.scope(null);
        r2[0] = r1;
        r3 = Reflect.apply(r1, r0, [r0]);
        r6 = r3.outputLen;
        r4.outputLen = r6;
        r6 = r3.blockLen;
        r4.blockLen = r6;
        r3 = r3.canXOF;
        r4.canXOF = r3;
        r2 = make21366(r2);
        r4.create = r2;
        if (r5) {
          r2 = globalThis;
          r3 = H.globalValue("Object");
          r2 = r3.assign;
          r2 = Reflect.apply(r2, r3, [r4, r5]);
        }
        r2 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.freeze;
        r2 = Reflect.apply(r2, r3, [r4]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "\"hashCons\" expected function, got type=";
      r1 = typeof r1;
      r10 = r4 + r1;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8466 · randomBytes
  function make8466(env) {
    return H.capture(function randomBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arguments[0];
      r2 = void 0;
      if (!(!(r5 === r2))) {
        r5 = 32;
      }
      r3 = env;
      r4 = r3[3];
      r3 = "bytesLength";
      r3 = Reflect.apply(r4, r2, [r5, r3]);
      r3 = globalThis;
      r4 = r3.globalThis;
      r1 = null;
      r7 = r5;
      r6 = null;
      if (!(!(typeof r4 === "object"))) {
        r4 = H.globalValue("globalThis");
        r6 = r4.crypto;
      }
      r1 = r6 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r6.getRandomValues;
      }
      if (!(!(typeof r4 === "function"))) {
        r0 = 65536;
        if (!(r7 > r0)) {
          r5 = r6.getRandomValues;
          r4 = H.globalValue("Uint8Array");
          r8 = void 0;
          r11 = r8;
          r10 = r7;
          r4 = Reflect.construct(r4, [r10]);
          r4 = H.isObject(r4) ? r4 : r8;
          r4 = Reflect.apply(r5, r6, [r4]);
          return r4;
        }
        r6 = H.globalValue("RangeError");
        r4 = H.globalValue("HermesInternal");
        r5 = r4.concat;
        r4 = "\"bytesLength\" expected <= 65536, got ";
        r10 = Reflect.apply(r5, r4, [r7]);
        r5 = void 0;
        r11 = r5;
        r4 = Reflect.construct(r6, [r10]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r5 = H.globalValue("Error");
      r4 = void 0;
      r10 = "crypto.getRandomValues must be defined";
      r11 = r4;
      r3 = Reflect.construct(r5, [r10]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8467 · atitle
  function make8467(env) {
    return H.capture(function atitle(arg1) {
    }, env);
  }

  // F8468 · hasOwn
  function make8468(env) {
    return H.capture(function hasOwn(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("Object");
      r0 = r0.prototype;
      r1 = r0.hasOwnProperty;
      r0 = r1.call;
      if (!(r0 === Function.prototype.call)) {
        r0 = Reflect.apply(r0, r1, [r3, r2]);
      } else {
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  // F8469 · aobject
  function make8469(env) {
    return H.capture(function aobject(arg1, arg2) {
    }, env);
  }

  // F8470 · aopts
  function make8470(env) {
    return H.capture(function aopts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r1 = r4[6];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r1 = arg1;
      r6 = arg2;
      r0 = null;
      if (!(r1 === r0)) {
        if (!(!(typeof r1 === "object"))) {
          r2 = globalThis;
          r5 = H.globalValue("Array");
          r3 = r5.isArray;
          r3 = Reflect.apply(r3, r5, [r1]);
          if (!(r3)) {
            r3 = H.globalValue("Object");
            r3 = r3.prototype;
            r3 = r3.toString;
            r5 = r3.call;
            if (!(r5 === Function.prototype.call)) {
              r5 = Reflect.apply(r5, r3, [r1]);
            } else {
              r5 = Reflect.apply(r3, r1, []);
            }
            r3 = "[object Object]";
            if (!(!(r5 === r3))) {
              r5 = H.globalValue("ArrayBuffer");
              r3 = r5.isView;
              r3 = Reflect.apply(r3, r5, [r1]);
              if (!(r3)) {
                r3 = r4[2];
                if (!(typeof r3 === "function")) {
                  r10 = "Trying to call a non-function";
                  r3 = H.invalid(r10);
                }
                r3 = H.globalValue("Object");
                r3 = r3.prototype;
                r7 = r3.hasOwnProperty;
                r5 = r7.call;
                if (!(r5 === Function.prototype.call)) {
                  r3 = "__proto__";
                  r3 = Reflect.apply(r5, r7, [r1, r3]);
                } else {
                  r5 = "__proto__";
                  r3 = Reflect.apply(r7, r1, [r5]);
                }
                if (!(r3)) {
                  r0 = void 0;
                  return r0;
                }
                r7 = H.globalValue("TypeError");
                r3 = H.globalValue("HermesInternal");
                r8 = r3.concat;
                r5 = ".__proto__\" is not allowed";
                r3 = "\"";
                r10 = Reflect.apply(r8, r3, [r6, r5]);
                r5 = void 0;
                r11 = r5;
                r3 = Reflect.construct(r7, [r10]);
                r3 = H.isObject(r3) ? r3 : r5;
                throw r3;
              }
              r5 = H.globalValue("TypeError");
              r2 = H.globalValue("HermesInternal");
              r7 = r2.concat;
              r3 = "\" expected object, got ArrayBuffer view";
              r2 = "\"";
              r10 = Reflect.apply(r7, r2, [r6, r3]);
              r3 = void 0;
              r11 = r3;
              r2 = Reflect.construct(r5, [r10]);
              r2 = H.isObject(r2) ? r2 : r3;
              throw r2;
            }
          }
        }
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r5 = r4[1];
      r4 = "";
      r8 = "object";
      r7 = r4;
      if (!(r6 === r8)) {
        r7 = r6;
      }
      if (!(typeof r5 === "function")) {
        r10 = "Trying to call a non-function";
        r5 = H.invalid(r10);
      }
      if (r7) {
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = "\" ";
        r2 = "\"";
        r4 = Reflect.apply(r6, r2, [r7, r5]);
      }
      r2 = "expected object, got type=";
      r4 = r4 + r2;
      r2 = void 0;
      r1 = typeof r1;
      r10 = r4 + r1;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8471
  function make8471(env) {
    return H.capture(function fn8471(arg1) {
      return arg1;
    }, env);
  }

  // F8472
  function make8472(env) {
    return H.capture(function fn8472(arg1) {
      const value = arg1 << 24;
      const value2 = arg1 << 8;
      const value3 = arg1 >>> 8;
      const value4 = arg1 >>> 24;
      const value5 = value4 & 255;
      const value6 = value3 & 65280;
      const value7 = value2 & 16711680;
      const get_0 = 4278190080.0;
      const value8 = value & get_0;
      const value9 = value8 | value7;
      const value10 = value9 | value6;
      const value11 = value10 | value5;
      return value11 >>> 0;
    }, env);
  }

  // F8473
  function make8473(env) {
    return H.capture(function fn8473(arg1) {
      return arg1;
    }, env);
  }

  // F8474
  function make8474(env) {
    return H.capture(function fn8474(arg1, arg2) {
      const get_toString = arg2.toString;
      const value = Reflect.apply(get_toString, arg2, [16]);
      const get_padStart = value.padStart;
      return Reflect.apply(get_padStart, value, [2, "0"]);
    }, env);
  }

  // F8475 · validateObject
  function make8475(env) {
    return H.capture(function validateObject(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = H.scope(env);
      r2 = arg1;
      r8[0] = r2;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = {};
      }
      r6 = arguments[2];
      if (!(!(r6 === r1))) {
        r6 = {};
      }
      r7 = arguments[3];
      if (!(!(r7 === r1))) {
        r7 = "object";
      }
      r5 = env;
      r8[1] = r7;
      r9 = r5[6];
      if (!(typeof r9 === "function")) {
        r14 = "Trying to call a non-function";
        r4 = H.invalid(r14);
      }
      r0 = null;
      if (!(r2 === r0)) {
        if (!(!(typeof r2 === "object"))) {
          r4 = globalThis;
          r11 = H.globalValue("Array");
          r10 = r11.isArray;
          r10 = Reflect.apply(r10, r11, [r2]);
          if (!(r10)) {
            r10 = H.globalValue("Object");
            r10 = r10.prototype;
            r10 = r10.toString;
            r11 = r10.call;
            if (!(r11 === Function.prototype.call)) {
              r11 = Reflect.apply(r11, r10, [r2]);
            } else {
              r11 = Reflect.apply(r10, r2, []);
            }
            r10 = "[object Object]";
            if (!(!(r11 === r10))) {
              if (!(typeof r9 === "function")) {
                r14 = "Trying to call a non-function";
                r11 = H.invalid(r14);
              }
              if (!(r3 === r0)) {
                if (!(!(typeof r3 === "object"))) {
                  r12 = H.globalValue("Array");
                  r11 = r12.isArray;
                  r11 = Reflect.apply(r11, r12, [r3]);
                  if (!(r11)) {
                    r11 = H.globalValue("Object");
                    r11 = r11.prototype;
                    r12 = r11.toString;
                    r11 = r12.call;
                    if (!(r11 === Function.prototype.call)) {
                      r11 = Reflect.apply(r11, r12, [r3]);
                    } else {
                      r11 = Reflect.apply(r12, r3, []);
                    }
                    if (!(!(r11 === r10))) {
                      if (!(typeof r9 === "function")) {
                        r14 = "Trying to call a non-function";
                        r9 = H.invalid(r14);
                      }
                      if (!(r6 === r0)) {
                        if (!(!(typeof r6 === "object"))) {
                          r11 = H.globalValue("Array");
                          r9 = r11.isArray;
                          r9 = Reflect.apply(r9, r11, [r6]);
                          if (!(r9)) {
                            r9 = H.globalValue("Object");
                            r9 = r9.prototype;
                            r11 = r9.toString;
                            r9 = r11.call;
                            if (!(r9 === Function.prototype.call)) {
                              r9 = Reflect.apply(r9, r11, [r6]);
                            } else {
                              r9 = Reflect.apply(r11, r6, []);
                            }
                            if (!(!(r9 === r10))) {
                              r9 = H.scope(r8);
                              r0 = false;
                              r9[0] = r0;
                              r11 = H.globalValue("Object");
                              r10 = r11.entries;
                              r11 = Reflect.apply(r10, r11, [r3]);
                              r10 = r11.forEach;
                              r9 = make31168(r9);
                              r9 = Reflect.apply(r10, r11, [r9]);
                              r8 = H.scope(r8);
                              r0 = true;
                              r8[0] = r0;
                              r10 = H.globalValue("Object");
                              r9 = r10.entries;
                              r10 = Reflect.apply(r9, r10, [r6]);
                              r9 = r10.forEach;
                              r8 = make31168(r8);
                              r8 = Reflect.apply(r9, r10, [r8]);
                              return r1;
                            }
                          }
                        }
                      }
                      r9 = H.globalValue("TypeError");
                      r8 = r5[1];
                      if (!(typeof r8 === "function")) {
                        r14 = "Trying to call a non-function";
                        r8 = H.invalid(r14);
                      }
                      r8 = H.globalValue("HermesInternal");
                      r12 = r8.concat;
                      r11 = "\" ";
                      r10 = "optFields";
                      r8 = "\"";
                      r10 = Reflect.apply(r12, r8, [r10, r11]);
                      r8 = "expected object, got type=";
                      r10 = r10 + r8;
                      r8 = void 0;
                      r6 = typeof r6;
                      r14 = r10 + r6;
                      r15 = r8;
                      r6 = Reflect.construct(r9, [r14]);
                      r6 = H.isObject(r6) ? r6 : r8;
                      throw r6;
                    }
                  }
                }
              }
              r6 = H.globalValue("TypeError");
              r8 = r5[1];
              if (!(typeof r8 === "function")) {
                r14 = "Trying to call a non-function";
                r8 = H.invalid(r14);
              }
              r4 = H.globalValue("HermesInternal");
              r10 = r4.concat;
              r9 = "\" ";
              r8 = "fields";
              r4 = "\"";
              r8 = Reflect.apply(r10, r4, [r8, r9]);
              r4 = "expected object, got type=";
              r8 = r8 + r4;
              r4 = void 0;
              r3 = typeof r3;
              r14 = r8 + r3;
              r15 = r4;
              r3 = Reflect.construct(r6, [r14]);
              r3 = H.isObject(r3) ? r3 : r4;
              throw r3;
            }
          }
        }
      }
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r6 = r5[1];
      r5 = "";
      r9 = "object";
      r8 = r5;
      if (!(r7 === r9)) {
        r8 = r7;
      }
      if (!(typeof r6 === "function")) {
        r14 = "Trying to call a non-function";
        r6 = H.invalid(r14);
      }
      if (r8) {
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r6 = "\" ";
        r3 = "\"";
        r5 = Reflect.apply(r7, r3, [r8, r6]);
      }
      r3 = "expected object, got type=";
      r5 = r5 + r3;
      r3 = void 0;
      r2 = typeof r2;
      r14 = r5 + r2;
      r15 = r3;
      r2 = Reflect.construct(r4, [r14]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8476 · oidNist
  function make8476(env) {
    return H.capture(function oidNist(arg1) {
      const value = {oid: null};
      const global_Uint8Array = H.globalValue("Uint8Array");
      const get_from = global_Uint8Array.from;
      const value2 = [6, 9, 96, 134, 72, 1, 101, 3, 4, 2];
      value2[10] = arg1;
      const value3 = Reflect.apply(get_from, global_Uint8Array, [value2]);
      value.oid = value3;
      return value;
    }, env);
  }

  // F21363
  function make21363(env) {
    return H.capture(function fn21363(arg1) {
      const value = env[0];
      const get_setTimeout = value.setTimeout;
      return Reflect.apply(get_setTimeout, value, [arg1, 0]);
    }, env);
  }

  // F21364
  function make21364(env) {
    return H.capture(function fn21364(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make31167(scope));
    }, env);
  }

  // F21365 · oneShot
  function make21365(env) {
    return H.capture(function oneShot(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r3 = arg2;
            r1 = r2[3];
            if (!r1) { block = 25; continue; }
            r0 = void 0;
            if (!(r3 === r0)) { block = 266; continue; }
          case 25:
            r1 = r2[6];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r4]);
            if (!r1) { block = 266; continue; }
            r1 = r2[5];
            r5 = Reflect.apply(r1, r0, [r4]);
            r1 = r2[4];
            if (!(r5 === r1)) { block = 266; continue; }
            r1 = r2[8];
            r5 = r1.call;
            if (r5 === Function.prototype.call) { block = 82; continue; }
            r5 = Reflect.apply(r5, r1, [r4]);
            block = 86; continue;
          case 82:
            r5 = Reflect.apply(r1, r4, []);
          case 86:
            r1 = "Uint8Array";
            if (!(r5 === r1)) { block = 266; continue; }
            r6 = r2[7];
            r5 = r6.call;
            if (r5 === Function.prototype.call) { block = 122; continue; }
            r1 = "length";
            r1 = Reflect.apply(r5, r6, [r4, r1]);
            block = 131; continue;
          case 122:
            r5 = "length";
            r1 = Reflect.apply(r6, r4, [r5]);
          case 131:
            if (r1) { block = 266; continue; }
            r5 = r6.call;
            if (r5 === Function.prototype.call) { block = 158; continue; }
            r1 = "buffer";
            r1 = Reflect.apply(r5, r6, [r4, r1]);
            block = 167; continue;
          case 158:
            r5 = "buffer";
            r1 = Reflect.apply(r6, r4, [r5]);
          case 167:
            if (r1) { block = 266; continue; }
            r5 = r6.call;
            if (r5 === Function.prototype.call) { block = 191; continue; }
            r1 = "byteOffset";
            r1 = Reflect.apply(r5, r6, [r4, r1]);
            block = 200; continue;
          case 191:
            r5 = "byteOffset";
            r1 = Reflect.apply(r6, r4, [r5]);
          case 200:
            if (r1) { block = 266; continue; }
            r5 = r6.call;
            if (r5 === Function.prototype.call) { block = 224; continue; }
            r1 = "byteLength";
            r1 = Reflect.apply(r5, r6, [r4, r1]);
            block = 233; continue;
          case 224:
            r5 = "byteLength";
            r1 = Reflect.apply(r6, r4, [r5]);
          case 233:
            if (r1) { block = 266; continue; }
            r5 = r4.length;
            r1 = r2[1];
            if (r5 > r1) { block = 266; continue; }
            r5 = r2[2];
            r1 = r4.length;
            r1 = Reflect.apply(r5, r0, [r4, r1]);
            block = 278; continue;
          case 266:
            r2 = r2[0];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r4, r3]);
          case 278:
            return r1;
        }
      }
    }, env);
  }

  // F21366
  function make21366(env) {
    return H.capture(function fn21366(arg1) {
      const value = env[0];
      return value(arg1);
    }, env);
  }

  // F21367 · hashC
  function make21367(env) {
    return H.capture(function hashC(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[0];
              r1 = void 0;
              r0 = arg2;
              r2 = Reflect.apply(r2, r1, [r0]);
              handler = 43;
              r1 = arg1;
              r0 = r2.update;
              r1 = Reflect.apply(r0, r2, [r1]);
              r0 = r1.digest;
              r0 = Reflect.apply(r0, r1, []);
              handler = -1;
              return r0;
            case 43:
              handler = -1;
              r0 = caught;
              r1 = r2.destroy;
              r1 = Reflect.apply(r1, r2, []);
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

  // F21368 · hashC
  function make21368(env) {
    return H.capture(function hashC(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[16];
      const value2 = env[0];
      const value3 = value2(arg2);
      return value(value3, arg1);
    }, env);
  }

  // F31167 · ?anon_0_
  function make31167(env) {
    return H.capture(function fn31167(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 554; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 517; continue; }
              handler = 506;
              r2 = r4;
              r1[7] = r4;
              r5 = r1[6];
              r8 = 0;
              if (r8 === r5) { block = 125; continue; }
              r5 = 1;
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 97; continue; }
              r7 = r1[4];
              r5 = globalThis;
              r9 = H.globalValue("Date");
              r5 = r9.now;
              r5 = Reflect.apply(r5, r9, []);
              r7[4] = r5;
              block = 398; continue;
            case 97:
              handler = 506;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 116:
              handler = 506;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 125:
              handler = 506;
              r5 = 1;
              if (r3 === r5) { block = 497; continue; }
              if (r3 === r4) { block = 478; continue; }
              r10 = env.p;
              r1[5] = r10;
              r5 = H.scope(null);
              r1[4] = r5;
              r7 = r1[0];
              r5[0] = r7;
              r13 = r1[1];
              r5[1] = r13;
              r9 = r1[2];
              r5[2] = r9;
              r11 = r1[3];
              r5[3] = r11;
              r12 = void 0;
              r5[4] = r12;
              r5[5] = r12;
              r5[6] = r12;
              r11 = r10[3];
              r10 = "iters";
              r10 = Reflect.apply(r11, r12, [r7, r10]);
              r10 = "tick";
              r10 = Reflect.apply(r11, r12, [r13, r10]);
              if (!(typeof r9 === "function")) { block = 447; continue; }
              r9 = globalThis;
              r10 = H.globalValue("Date");
              r9 = r10.now;
              r9 = Reflect.apply(r9, r10, []);
              r5[4] = r9;
              r5[5] = r8;
              r5 = r5[5];
              if (!(r5 < r7)) { block = 428; continue; }
            case 275:
              handler = 506;
              r5 = r1[4];
              r10 = r5[2];
              r7 = r5[5];
              r9 = void 0;
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = globalThis;
              r10 = H.globalValue("Date");
              r7 = r10.now;
              r10 = Reflect.apply(r7, r10, []);
              r7 = r5[4];
              r7 = r10 - r7;
              r5[6] = r7;
              r5 = r5[6];
              if (!(r5 >= r8)) { block = 347; continue; }
              r5 = r1[4];
              r7 = r5[6];
              r5 = r5[1];
              if (r7 < r5) { block = 398; continue; }
            case 347:
              handler = 506;
              r5 = r1[4];
              r7 = r1[5];
              r7 = r7[12];
              r5 = r5[3];
              r7 = Reflect.apply(r7, r9, [r5]);
              r5 = 1;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 398:
              handler = 506;
              r5 = r1[4];
              r7 = r5[5];
              r7 = H.inc(r7);
              r5[5] = r7;
              r7 = r5[5];
              r5 = r5[0];
              if (r7 < r5) { block = 275; continue; }
            case 428:
              handler = 506;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 447:
              handler = 506;
              r5 = globalThis;
              r8 = H.globalValue("TypeError");
              r7 = void 0;
              r15 = "callback must be a function";
              r16 = r7;
              r5 = Reflect.construct(r8, [r15]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 478:
              handler = 506;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 497:
              handler = 506;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 506:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 517:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 552; continue; }
              if (r3 === r4) { block = 540; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 540:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 552:
              handler = -1;
              throw r0;
            case 554:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31168
  function make31168(env) {
    return H.capture(function fn31168(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = H.begin(r5);
            r6 = r5;
            step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
            r7 = r4;
            r2 = void 0;
            r0 = r7 === r2;
            r9 = void 0;
            if (r0) { block = 30; continue; }
            r9 = r6;
          case 30:
            r11 = void 0;
            if (r0) { block = 60; continue; }
            step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
            r6 = r4;
            r1 = r6 === r2;
            r11 = void 0;
            r0 = r1;
            if (r1) { block = 60; continue; }
            r11 = r5;
            r0 = r1;
          case 60:
            if (r0) { block = 66; continue; }
            H.close(r4, false);
          case 66:
            r5 = env;
            r4 = env.p;
            r0 = r5[0];
            r10 = r4[1];
            r5 = "object";
            if (r10 === r5) { block = 141; continue; }
            r5 = globalThis;
            r6 = H.globalValue("String");
            r14 = Reflect.apply(r6, r2, [r9]);
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "\"";
            r15 = ".";
            r17 = r6;
            r16 = r10;
            r13 = r6;
            r10 = Reflect.apply(r7, r17, [r16, r15, r14, r13]);
            block = 183; continue;
          case 141:
            r5 = globalThis;
            r6 = H.globalValue("String");
            r8 = Reflect.apply(r6, r2, [r9]);
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r6 = "\"";
            r5 = "param \"";
            r10 = Reflect.apply(r7, r5, [r8, r6]);
          case 183:
            r8 = r4[0];
            r5 = r8[r9];
            r4 = r4.p;
            r4 = r4[2];
            if (typeof r4 === "function") { block = 217; continue; }
            r16 = "Trying to call a non-function";
            r4 = H.invalid(r16);
          case 217:
            r4 = globalThis;
            r6 = H.globalValue("Object");
            r6 = r6.prototype;
            r7 = r6.hasOwnProperty;
            r6 = r7.call;
            if (r6 === Function.prototype.call) { block = 253; continue; }
            r6 = Reflect.apply(r6, r7, [r8, r9]);
            block = 258; continue;
          case 253:
            r6 = Reflect.apply(r7, r8, [r9]);
          case 258:
            if (r6) { block = 331; continue; }
            if (r0) { block = 274; continue; }
            r6 = "function";
            r1 = r11 !== r6;
            block = 278; continue;
          case 274:
            r1 = r5 !== r2;
          case 278:
            if (!r1) { block = 331; continue; }
            r8 = H.globalValue("TypeError");
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r7 = " is invalid: expected own property";
            r6 = "";
            r16 = Reflect.apply(r9, r6, [r10, r7]);
            r7 = void 0;
            r17 = r7;
            r6 = Reflect.construct(r8, [r16]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 331:
            if (!r0) { block = 338; continue; }
            if (r5 === r2) { block = 414; continue; }
          case 338:
            r9 = typeof r5;
            if (!(r9 === r11)) { block = 351; continue; }
            r0 = null;
            if (!(r5 === r0)) { block = 414; continue; }
          case 351:
            r6 = H.globalValue("TypeError");
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r13 = ", got ";
            r15 = " is invalid: expected ";
            r17 = "";
            r16 = r10;
            r14 = r11;
            r12 = r9;
            r16 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
            r5 = void 0;
            r17 = r5;
            r4 = Reflect.construct(r6, [r16]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 414:
            return r2;
        }
      }
    }, env);
  }

  return make1139(void 0);
};

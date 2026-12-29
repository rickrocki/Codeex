// Metro 1144 · anumber
module.exports = function(H) {
  // F1145
  function make1145(env) {
    return H.capture(function module1144(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r4 = H.scope(env);
      r5 = exports;
      r12 = make8607(r4);
      r4[1] = r12;
      r13 = make8608(r4);
      r4[2] = r13;
      r14 = make8609(r4);
      r4[5] = r14;
      r1 = void 0;
      r7 = make8618(r1);
      r11 = make8619(r4);
      r4[8] = r11;
      r6 = make8620(r1);
      r4[9] = r6;
      r9 = make8621(r4);
      r4[10] = r9;
      r10 = make8629(r4);
      r4[12] = r10;
      r8 = make8639(r4);
      r4[13] = r8;
      r6 = globalThis;
      r18 = H.globalValue("Object");
      r17 = r18.defineProperty;
      r16 = "__esModule";
      r15 = {value: true};
      r15 = Reflect.apply(r17, r18, [r5, r16, r15]);
      r15 = make8633(r1);
      r5._checkExtraAAD = r15;
      r15 = make8634(r1);
      r5._consumeEncryption = r15;
      r5._getOwnOption = r14;
      r14 = make8604(r1);
      r5.aarray = r14;
      r14 = make8606(r4);
      r5.abool = r14;
      r5.abytes = r13;
      r13 = make8610(r1);
      r5.aexists = r13;
      r5.anumber = r12;
      r12 = make8611(r4);
      r5.aoutput = r12;
      r12 = make8612(r4);
      r5.aoutput32 = r12;
      r12 = make8617(r1);
      r5.byteSwap = r12;
      r5.byteSwap32 = r7;
      r5.bytesToHex = r11;
      r11 = make8623(r4);
      r5.bytesToNumberBE = r11;
      r11 = make8626(r1);
      r5.bytesToUtf8 = r11;
      r11 = make8630(r4);
      r5.checkOpts = r11;
      r11 = make8615(r1);
      r5.clean = r11;
      r11 = make8628(r1);
      r5.complexOverlapBytes = r11;
      r5.concatBytes = r10;
      r10 = make8638(r4);
      r5.copyBytes = r10;
      r10 = make8616(r1);
      r5.createView = r10;
      r10 = make8631(r4);
      r5.equalBytes = r10;
      r10 = make8635(r4);
      r5.getOutput = r10;
      r5.hexToBytes = r9;
      r9 = make8622(r4);
      r5.hexToNumber = r9;
      r9 = make8637(r1);
      r5.isAligned32 = r9;
      r9 = make8605(r1);
      r5.isBytes = r9;
      r5.isLE = r1;
      r9 = make8640(r4);
      r5.managedNonce = r9;
      r9 = make8624(r4);
      r5.numberToBytesBE = r9;
      r9 = make8627(r1);
      r5.overlapBytes = r9;
      r5.randomBytes = r8;
      r5.swap32IfBE = r1;
      r5.swap8IfBE = r1;
      r8 = make8614(r1);
      r5.u32 = r8;
      r8 = make8636(r4);
      r5.u64Lengths = r8;
      r8 = make8613(r1);
      r5.u8 = r8;
      r8 = make8625(r1);
      r5.utf8ToBytes = r8;
      r5.wrapCipher = r1;
      r8 = make8632(r1);
      r5.wrapMacConstructor = r8;
      r8 = make8641(r1);
      r4[0] = r8;
      r8 = make8642(r1);
      r4[3] = r8;
      r8 = make8643(r1);
      r4[4] = r8;
      r10 = H.globalValue("Uint8Array");
      r11 = H.globalValue("Uint32Array");
      r9 = void 0;
      r21 = [287454020];
      r22 = r9;
      r8 = Reflect.construct(r11, [r21]);
      r8 = H.isObject(r8) ? r8 : r9;
      r21 = r8.buffer;
      r9 = void 0;
      r22 = r9;
      r8 = Reflect.construct(r10, [r21]);
      r8 = H.isObject(r8) ? r8 : r9;
      r8 = r8[0];
      r0 = 68;
      r2 = r8 === r0;
      r5.isLE = r2;
      if (!(r2)) {
        r8 = make8645(r1);
      } else {
        r8 = make8644(r1);
      }
      r5.swap8IfBE = r8;
      if (r2) {
        r7 = make8646(r1);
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
      r4[6] = r2;
      r10 = H.globalValue("Array");
      r9 = r10.from;
      r8 = make8647(r1);
      r7 = {length: 256};
      r7 = Reflect.apply(r9, r10, [r7, r8]);
      r4[7] = r7;
      r6 = H.globalValue("BigInt");
      r0 = 0;
      r6 = Reflect.apply(r6, r1, [r0]);
      r4[11] = r6;
      r4 = make8648(r4);
      r5.wrapCipher = r4;
      return r1;
    }, env);
  }

  // F8604 · aarray
  function make8604(env) {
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
            r12 = make21398(r3);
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

  // F8605 · isBytes
  function make8605(env) {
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

  // F8606 · abool
  function make8606(env) {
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
      r4 = r4[0];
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

  // F8607 · anumber
  function make8607(env) {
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
        r4 = r5[0];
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
      r5 = r5[0];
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

  // F8608 · abytes
  function make8608(env) {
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
            r7 = r6[1];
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
            r6 = r6[0];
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

  // F8609 · _getOwnOption
  function make8609(env) {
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
            if (r4) { block = 269; continue; }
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
            if (r5 === r4) { block = 265; continue; }
            r5 = H.globalValue("TypeError");
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r4 = "\" option must be an own property";
            r3 = "\"";
            r10 = Reflect.apply(r6, r3, [r1, r4]);
            r4 = void 0;
            r11 = r4;
            r3 = Reflect.construct(r5, [r10]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 265:
            r0 = void 0;
            return r0;
          case 269:
            r1 = r2[r1];
            return r1;
        }
      }
    }, env);
  }

  // F8610 · aexists
  function make8610(env) {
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

  // F8611 · aoutput
  function make8611(env) {
    return H.capture(function aoutput(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = env;
      r3 = r2[2];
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

  // F8612 · aoutput32
  function make8612(env) {
    return H.capture(function aoutput32(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r4 = env;
      r5 = r4[2];
      r4 = "output";
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r3, r2, r4]);
      r4 = arg2;
      r5 = r4.outputLen;
      r4 = r3.length;
      if (!(r4 >= r5)) {
        r4 = globalThis;
        r6 = H.globalValue("RangeError");
        r4 = "\"output\" expected length >= ";
        r9 = r4 + r5;
        r5 = void 0;
        r10 = r5;
        r4 = Reflect.construct(r6, [r9]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      r3 = r3.byteOffset;
      r0 = 4;
      r1 = r3 % r0;
      r0 = 0;
      if (!(r1 === r0)) {
        r3 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r9 = "invalid output, must be aligned";
        r10 = r4;
        r3 = Reflect.construct(r5, [r9]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      return r2;
    }, env);
  }

  // F8613 · u8
  function make8613(env) {
    return H.capture(function u8(arg1) {
      const global_Uint8Array = H.globalValue("Uint8Array");
      const get_buffer = arg1.buffer;
      const get_byteOffset = arg1.byteOffset;
      const get_byteLength = arg1.byteLength;
      const value = Reflect.construct(global_Uint8Array, [get_buffer, get_byteOffset, get_byteLength]);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F8614 · u32
  function make8614(env) {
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

  // F8615 · clean
  function make8615(env) {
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

  // F8616 · createView
  function make8616(env) {
    return H.capture(function createView(arg1) {
      const global_DataView = H.globalValue("DataView");
      const get_buffer = arg1.buffer;
      const get_byteOffset = arg1.byteOffset;
      const get_byteLength = arg1.byteLength;
      const value = Reflect.construct(global_DataView, [get_buffer, get_byteOffset, get_byteLength]);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F8617 · byteSwap
  function make8617(env) {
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

  // F8618 · byteSwap32
  function make8618(env) {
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

  // F8619 · bytesToHex
  function make8619(env) {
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
              r2 = r9[2];
              r2 = Reflect.apply(r2, r8, [r1]);
              r2 = r9[6];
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
              r10 = r9[7];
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

  // F8620 · asciiToBase16
  function make8620(env) {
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

  // F8621 · hexToBytes
  function make8621(env) {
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
              r1 = r13[6];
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
              r14 = r13[9];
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

  // F8622 · hexToNumber
  function make8622(env) {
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
          r2 = r3[11];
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

  // F8623 · bytesToNumberBE
  function make8623(env) {
    return H.capture(function bytesToNumberBE(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[8];
      r0 = void 0;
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
          r2 = r3[11];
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

  // F8624 · numberToBytesBE
  function make8624(env) {
    return H.capture(function numberToBytesBE(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = arg2;
      r6 = r3[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r4]);
      r0 = 0;
      if (!(r4 === r0)) {
        r5 = arg1;
        if (!(typeof r5 === "bigint")) {
          r6 = Reflect.apply(r6, r2, [r5]);
        } else {
          r6 = r3[11];
          if (!(r6 <= r5)) {
            r6 = globalThis;
            r8 = H.globalValue("RangeError");
            r6 = "positive bigint expected, got ";
            r10 = r6 + r5;
            r7 = void 0;
            r11 = r7;
            r6 = Reflect.construct(r8, [r10]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          }
        }
        r0 = 2;
        r0 = r4 * r0;
        r4 = r5.toString;
        r1 = 16;
        r6 = Reflect.apply(r4, r5, [r1]);
        r4 = r6.length;
        if (!(r4 > r0)) {
          r4 = r3[10];
          r5 = r6.padStart;
          r3 = "0";
          r3 = Reflect.apply(r5, r6, [r0, r3]);
          r3 = Reflect.apply(r4, r2, [r3]);
          return r3;
        }
        r3 = globalThis;
        r5 = H.globalValue("RangeError");
        r4 = void 0;
        r10 = "number is too large";
        r11 = r4;
        r3 = Reflect.construct(r5, [r10]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r10 = "zero output length is invalid";
      r11 = r4;
      r3 = Reflect.construct(r5, [r10]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F8625 · utf8ToBytes
  function make8625(env) {
    return H.capture(function utf8ToBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r0 = globalThis;
        r2 = H.globalValue("Uint8Array");
        r0 = H.globalValue("TextEncoder");
        r1 = void 0;
        r5 = r1;
        r0 = Reflect.construct(r0, []);
        r1 = H.isObject(r0) ? r0 : r1;
        r0 = r1.encode;
        r4 = Reflect.apply(r0, r1, [r3]);
        r1 = void 0;
        r5 = r1;
        r0 = Reflect.construct(r2, [r4]);
        r0 = H.isObject(r0) ? r0 : r1;
        return r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("TypeError");
      r1 = void 0;
      r4 = "string expected";
      r5 = r1;
      r0 = Reflect.construct(r2, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F8626 · bytesToUtf8
  function make8626(env) {
    return H.capture(function bytesToUtf8(arg1) {
      const global_TextDecoder = H.globalValue("TextDecoder");
      const value = Reflect.construct(global_TextDecoder, []);
      const value2 = H.isObject(value) ? value : void 0;
      const get_decode = value2.decode;
      return Reflect.apply(get_decode, value2, [arg1]);
    }, env);
  }

  // F8627 · overlapBytes
  function make8627(env) {
    return H.capture(function overlapBytes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.byteLength;
            if (!r3) { block = 24; continue; }
            r3 = arg2;
            r4 = r3.byteLength;
            if (r4) { block = 28; continue; }
          case 24:
            r0 = false;
            return r0;
          case 28:
            r5 = r2.buffer;
            r4 = r3.buffer;
            r0 = r5 === r4;
            if (!r0) { block = 73; continue; }
            r5 = r2.byteOffset;
            r6 = r3.byteOffset;
            r4 = r3.byteLength;
            r4 = r6 + r4;
            r0 = r5 < r4;
          case 73:
            if (!r0) { block = 102; continue; }
            r3 = r3.byteOffset;
            r4 = r2.byteOffset;
            r2 = r2.byteLength;
            r2 = r4 + r2;
            r0 = r3 < r2;
          case 102:
            return r0;
        }
      }
    }, env);
  }

  // F8628 · complexOverlapBytes
  function make8628(env) {
    return H.capture(function complexOverlapBytes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r5 = r4.byteLength;
            r1 = false;
            if (!r5) { block = 105; continue; }
            r5 = r3.byteLength;
            r1 = false;
            if (!r5) { block = 105; continue; }
            r6 = r4.buffer;
            r5 = r3.buffer;
            r0 = r6 === r5;
            if (!r0) { block = 73; continue; }
            r6 = r4.byteOffset;
            r7 = r3.byteOffset;
            r5 = r3.byteLength;
            r5 = r7 + r5;
            r0 = r6 < r5;
          case 73:
            if (!r0) { block = 102; continue; }
            r6 = r3.byteOffset;
            r7 = r4.byteOffset;
            r5 = r4.byteLength;
            r5 = r7 + r5;
            r0 = r6 < r5;
          case 102:
            r1 = r0;
          case 105:
            if (!r1) { block = 124; continue; }
            r4 = r4.byteOffset;
            r3 = r3.byteOffset;
            if (r4 < r3) { block = 128; continue; }
          case 124:
            r1 = void 0;
            return r1;
          case 128:
            r3 = globalThis;
            r5 = H.globalValue("RangeError");
            r4 = void 0;
            r8 = "complex overlap of input and output is not supported";
            r9 = r4;
            r3 = Reflect.construct(r5, [r8]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F8629 · concatBytes
  function make8629(env) {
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
            r11 = r10[2];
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

  // F8630 · checkOpts
  function make8630(env) {
    return H.capture(function checkOpts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r1 = arg1;
              r5 = arg2;
              r4 = void 0;
              r9 = void 0;
              r8 = void 0;
              r6 = void 0;
              r2 = r7[3];
              r0 = "defaults";
              r0 = Reflect.apply(r2, r4, [r1, r0]);
              r0 = "opts";
              r0 = Reflect.apply(r2, r4, [r5, r0]);
              r2 = r7[4];
              r0 = "__proto__";
              r2 = Reflect.apply(r2, r4, [r5, r0]);
              r0 = globalThis;
              if (r2) { block = 220; continue; }
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r10 = Reflect.apply(r2, r3, [r1]);
              r2 = r10;
              r3 = H.begin(r2);
            case 87:
              handler = -1;
              r10 = r2;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r10 = r3;
              if (r10 === r4) { block = 146; continue; }
              handler = 139;
              r9 = r11;
              r10 = r7[5];
              r8 = Reflect.apply(r10, r4, [r5, r11]);
              r10 = r7[4];
              r10 = Reflect.apply(r10, r4, [r5, r11]);
              if (!r10) { block = 137; continue; }
              r11 = r9;
              r10 = r8;
              r1[r11] = r10;
            case 137:
              handler = 139;
              block = 87; continue;
            case 139:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 146:
              handler = -1;
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r8 = Reflect.apply(r2, r3, [r5]);
              r2 = r8;
              r3 = H.begin(r2);
            case 168:
              handler = -1;
              r8 = r2;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r8 = r3;
              if (r8 === r4) { block = 218; continue; }
              handler = 211;
              r6 = r9;
              r8 = r7[4];
              r8 = Reflect.apply(r8, r4, [r1, r9]);
              if (r8) { block = 209; continue; }
              r9 = r6;
              r8 = r5[r9];
              r1[r9] = r8;
            case 209:
              handler = 211;
              block = 168; continue;
            case 211:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 218:
              handler = -1;
              return r1;
            case 220:
              handler = -1;
              r2 = H.globalValue("TypeError");
              r1 = void 0;
              r13 = "\"opts.__proto__\" is not allowed";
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

  // F8631 · equalBytes
  function make8631(env) {
    return H.capture(function equalBytes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r9 = arg2;
            r8 = env;
            r8 = r8[2];
            r7 = void 0;
            r11 = Reflect.apply(r8, r7, [r10]);
            r8 = Reflect.apply(r8, r7, [r9]);
            r11 = r10.length;
            r8 = r9.length;
            if (!(r11 === r8)) { block = 100; continue; }
            r8 = r10.length;
            r4 = 0;
            r7 = r4 < r8;
            r3 = 1;
            r0 = 0;
            r1 = 0;
            r2 = 0;
            if (!r7) { block = 94; continue; }
          case 62:
            r11 = r10[r0];
            r8 = r9[r0];
            r8 = r11 ^ r8;
            r1 = r1 | r8;
            r0 = r0 + r3;
            r8 = r10.length;
            r2 = r1;
            if (r0 < r8) { block = 62; continue; }
          case 94:
            r7 = r2 === r4;
            return r7;
          case 100:
            r7 = false;
            return r7;
        }
      }
    }, env);
  }

  // F8632 · wrapMacConstructor
  function make8632(env) {
    return H.capture(function wrapMacConstructor(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r5 = arg2;
      r7 = arg3;
      r3[0] = r5;
      if (!(r7)) {
        r1 = void 0;
        r7 = make21399(r1);
      }
      r12 = arg1;
      r3[1] = r7;
      r2 = make21400(r3);
      r6 = globalThis;
      r4 = H.globalValue("Uint8Array");
      r9 = void 0;
      r13 = r9;
      r8 = Reflect.construct(r4, [r12]);
      r4 = [];
      r8 = H.isObject(r8) ? r8 : r9;
      r4[0] = r8;
      r6 = H.globalValue("Uint8Array");
      r8 = void 0;
      r12 = 0;
      r13 = r8;
      r6 = Reflect.construct(r6, [r12]);
      r1 = void 0;
      r6 = H.isObject(r6) ? r6 : r8;
      r11 = Reflect.apply(r7, r1, [r6]);
      r10 = 1;
      r12 = r4;
      r0 = H.append(r12, r11, r10);
      r12 = r5;
      r11 = r4;
      r10 = void 0;
      r4 = Reflect.apply(r12, r10, r11);
      r5 = r4.outputLen;
      r2.outputLen = r5;
      r4 = r4.blockLen;
      r2.blockLen = r4;
      r3 = make21401(r3);
      r2.create = r3;
      return r2;
    }, env);
  }

  // F8633 · _checkExtraAAD
  function make8633(env) {
    return H.capture(function _checkExtraAAD(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arguments[2];
            r1 = void 0;
            if (!(r8 === r1)) { block = 11; continue; }
            r8 = 0;
          case 11:
            r7 = arg1;
            r4 = r7.length;
            r0 = 1;
            r6 = "BYTES_PER_ELEMENT";
            r5 = "Uint8Array";
            r3 = globalThis;
            if (!(r8 < r4)) { block = 129; continue; }
          case 36:
            r11 = r7[r8];
            r4 = H.globalValue("Uint8Array");
            r9 = r11 instanceof r4;
            r4 = r8;
            if (r9) { block = 114; continue; }
            r12 = H.globalValue("ArrayBuffer");
            r10 = r12.isView;
            r10 = Reflect.apply(r10, r12, [r11]);
            if (!r10) { block = 91; continue; }
            r12 = r11.constructor;
            r12 = r12.name;
            r10 = r12 === r5;
          case 91:
            if (!r10) { block = 98; continue; }
            r10 = r6 in r11;
          case 98:
            if (!r10) { block = 111; continue; }
            r11 = r11.BYTES_PER_ELEMENT;
            r10 = r11 === r0;
          case 111:
            r9 = r10;
          case 114:
            if (r9) { block = 131; continue; }
            r8 = H.inc(r4);
            r4 = r7.length;
            if (r8 < r4) { block = 36; continue; }
          case 129:
            return r1;
          case 131:
            r4 = arg2;
            r5 = H.globalValue("TypeError");
            r3 = "AAD not supported";
            if (!r4) { block = 155; continue; }
            r3 = "AAD expected as a single argument";
          case 155:
            r4 = void 0;
            r14 = r4;
            r13 = r3;
            r3 = Reflect.construct(r5, [r13]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F8634 · _consumeEncryption
  function make8634(env) {
    return H.capture(function _consumeEncryption(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      if (!(r1)) {
        r0 = true;
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r8 = "cannot encrypt() twice with same key + nonce";
      r9 = r3;
      r1 = Reflect.construct(r4, [r8]);
      r1 = H.isObject(r1) ? r1 : r3;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "code";
      r2 = {value: "ERR_CIPHER_ENCRYPT_TWICE"};
      r2 = Reflect.apply(r4, r5, [r1, r3, r2]);
      throw r1;
    }, env);
  }

  // F8635 · getOutput
  function make8635(env) {
    return H.capture(function getOutput(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arguments[2];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r4 = true;
      }
      r7 = env;
      r8 = arg1;
      r6 = r7[1];
      r5 = "expectedLength";
      r5 = Reflect.apply(r6, r2, [r8, r5]);
      if (!(!(typeof r4 === "boolean"))) {
        r5 = arg2;
        if (!(r5 === r2)) {
          r9 = r7[2];
          r6 = "output";
          r6 = Reflect.apply(r9, r2, [r5, r8, r6]);
          if (r4) {
            r6 = r5.byteOffset;
            r0 = 4;
            r1 = r6 % r0;
            r0 = 0;
            if (!(r1 === r0)) {
              r6 = globalThis;
              r10 = H.globalValue("Error");
              r9 = void 0;
              r13 = "invalid output, must be aligned";
              r14 = r9;
              r6 = Reflect.construct(r10, [r13]);
              r6 = H.isObject(r6) ? r6 : r9;
              throw r6;
            }
          }
          return r5;
        }
        r5 = globalThis;
        r5 = H.globalValue("Uint8Array");
        r6 = void 0;
        r14 = r6;
        r13 = r8;
        r5 = Reflect.construct(r5, [r13]);
        r5 = H.isObject(r5) ? r5 : r6;
        return r5;
      }
      r5 = globalThis;
      r6 = H.globalValue("TypeError");
      r7 = r7[0];
      if (!(typeof r7 === "function")) {
        r13 = "Trying to call a non-function";
        r7 = H.invalid(r13);
      }
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r8 = "\" ";
      r7 = "onlyAligned";
      r5 = "\"";
      r7 = Reflect.apply(r9, r5, [r7, r8]);
      r5 = "expected boolean, got type=";
      r7 = r7 + r5;
      r5 = void 0;
      r4 = typeof r4;
      r13 = r7 + r4;
      r14 = r5;
      r4 = Reflect.construct(r6, [r13]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F8636 · u64Lengths
  function make8636(env) {
    return H.capture(function u64Lengths(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = env;
      r12 = arg1;
      r13 = arg2;
      r5 = arg3;
      r7 = r6[1];
      r4 = void 0;
      r8 = Reflect.apply(r7, r4, [r12]);
      r7 = Reflect.apply(r7, r4, [r13]);
      if (!(!(typeof r5 === "boolean"))) {
        r8 = globalThis;
        r7 = H.globalValue("Uint8Array");
        r9 = void 0;
        r18 = 16;
        r19 = r9;
        r7 = Reflect.construct(r7, [r18]);
        r7 = H.isObject(r7) ? r7 : r9;
        r15 = H.globalValue("DataView");
        r18 = r7.buffer;
        r17 = r7.byteOffset;
        r16 = r7.byteLength;
        r10 = void 0;
        r19 = r10;
        r9 = Reflect.construct(r15, [r18, r17, r16]);
        r10 = H.isObject(r9) ? r9 : r10;
        r3 = r13 >>> 0;
        r11 = H.globalValue("Math");
        r9 = r11.floor;
        r0 = 4294967296.0;
        r2 = r13 / r0;
        r11 = Reflect.apply(r9, r11, [r2]);
        r2 = r12 >>> 0;
        r9 = H.globalValue("Math");
        r8 = r9.floor;
        r0 = r12 / r0;
        r9 = Reflect.apply(r8, r9, [r0]);
        r8 = r10.setUint32;
        r0 = 0;
        if (!(r5)) {
          r4 = false;
          r12 = Reflect.apply(r8, r10, [r0, r11, r4]);
          r12 = r10.setUint32;
          r1 = 4;
          r12 = Reflect.apply(r12, r10, [r1, r3, r4]);
          r12 = r10.setUint32;
          r1 = 8;
          r12 = Reflect.apply(r12, r10, [r1, r9, r4]);
          r12 = r10.setUint32;
          r1 = 12;
          r12 = Reflect.apply(r12, r10, [r1, r2, r4]);
        } else {
          r4 = true;
          r8 = Reflect.apply(r8, r10, [r0, r3, r4]);
          r8 = r10.setUint32;
          r0 = 4;
          r8 = Reflect.apply(r8, r10, [r0, r11, r4]);
          r8 = r10.setUint32;
          r0 = 8;
          r8 = Reflect.apply(r8, r10, [r0, r2, r4]);
          r8 = r10.setUint32;
          r0 = 12;
          r8 = Reflect.apply(r8, r10, [r0, r9, r4]);
        }
        return r7;
      }
      r7 = globalThis;
      r7 = H.globalValue("TypeError");
      r6 = r6[0];
      if (!(typeof r6 === "function")) {
        r18 = "Trying to call a non-function";
        r6 = H.invalid(r18);
      }
      r6 = void 0;
      r8 = typeof r5;
      r9 = "expected boolean, got type=";
      r5 = "";
      r5 = r5 + r9;
      r18 = r5 + r8;
      r19 = r6;
      r5 = Reflect.construct(r7, [r18]);
      r5 = H.isObject(r5) ? r5 : r6;
      throw r5;
    }, env);
  }

  // F8637 · isAligned32
  function make8637(env) {
    return H.capture(function isAligned32(arg1) {
      const get_byteOffset = arg1.byteOffset;
      const value = get_byteOffset % 4;
      return value === 0;
    }, env);
  }

  // F8638 · copyBytes
  function make8638(env) {
    return H.capture(function copyBytes(arg1) {
      const value = env[2];
      value(arg1);
      const global_Uint8Array = H.globalValue("Uint8Array");
      const get_length = arg1.length;
      const value2 = Reflect.construct(global_Uint8Array, [get_length]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      const get_set = value3.set;
      Reflect.apply(get_set, value3, [arg1]);
      return value3;
    }, env);
  }

  // F8639 · randomBytes
  function make8639(env) {
    return H.capture(function randomBytes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arguments[0];
      r2 = void 0;
      if (!(!(r5 === r2))) {
        r5 = 32;
      }
      r3 = env;
      r4 = r3[1];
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

  // F8640 · managedNonce
  function make8640(env) {
    return H.capture(function managedNonce(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r3 = H.scope(env);
      r1 = arg1;
      r3[0] = r1;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r4[13];
      }
      r3[1] = r2;
      r3[2] = r0;
      r3[3] = r0;
      if (!(!(typeof r1 === "function"))) {
        if (!(!(typeof r2 === "function"))) {
          r7 = r1.nonceLength;
          r3[2] = r7;
          r6 = r4[1];
          r5 = "fn.nonceLength";
          r5 = Reflect.apply(r6, r0, [r7, r5]);
          r4 = make21402(r4);
          r3[3] = r4;
          r3 = make21403(r3);
          r4 = "blockSize";
          r0 = r4 in r1;
          if (r0) {
            r4 = r1.blockSize;
            r3.blockSize = r4;
          }
          r4 = "tagLength";
          r0 = r4 in r1;
          if (r0) {
            r4 = r1.tagLength;
            r3.tagLength = r4;
          }
          r4 = "withAAD";
          r0 = r4 in r1;
          if (r0) {
            r4 = r1.withAAD;
            r3.withAAD = r4;
          }
          return r3;
        }
        r3 = globalThis;
        r4 = H.globalValue("TypeError");
        r3 = void 0;
        r5 = "\"randomBytes_\" expected function, got type=";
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
      r4 = "\"fn\" expected cipher constructor, got type=";
      r1 = typeof r1;
      r9 = r4 + r1;
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8641 · atitle
  function make8641(env) {
    return H.capture(function atitle(arg1) {
    }, env);
  }

  // F8642 · aobject
  function make8642(env) {
    return H.capture(function aobject(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r0 = null;
      r0 = r5 === r0;
      if (!(r0)) {
        if (!(!(typeof r5 === "object"))) {
          r2 = globalThis;
          r4 = H.globalValue("Array");
          r3 = r4.isArray;
          r3 = Reflect.apply(r3, r4, [r5]);
          if (!(r3)) {
            r4 = H.globalValue("ArrayBuffer");
            r3 = r4.isView;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (!(r3)) {
              r2 = H.globalValue("Object");
              r2 = r2.prototype;
              r2 = r2.toString;
              r3 = r2.call;
              if (!(r3 === Function.prototype.call)) {
                r3 = Reflect.apply(r3, r2, [r5]);
              } else {
                r3 = Reflect.apply(r2, r5, []);
              }
              r2 = "[object Object]";
              if (!(!(r3 === r2))) {
                r1 = void 0;
                return r1;
              }
            }
          }
        }
      }
      r8 = arg2;
      r3 = globalThis;
      r4 = H.globalValue("TypeError");
      r2 = "expected valid options object";
      r6 = "object";
      if (!(r8 === r6)) {
        r7 = "null";
        if (!(r0)) {
          r6 = "type=";
          r5 = typeof r5;
          r7 = r6 + r5;
        }
        r3 = H.globalValue("HermesInternal");
        r6 = r3.concat;
        r5 = "\" expected object, got ";
        r3 = "\"";
        r2 = Reflect.apply(r6, r3, [r8, r5, r7]);
      }
      r3 = void 0;
      r12 = r3;
      r11 = r2;
      r2 = Reflect.construct(r4, [r11]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8643 · hasOwn
  function make8643(env) {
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

  // F8644
  function make8644(env) {
    return H.capture(function fn8644(arg1) {
      return arg1;
    }, env);
  }

  // F8645
  function make8645(env) {
    return H.capture(function fn8645(arg1) {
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

  // F8646
  function make8646(env) {
    return H.capture(function fn8646(arg1) {
      return arg1;
    }, env);
  }

  // F8647
  function make8647(env) {
    return H.capture(function fn8647(arg1, arg2) {
      const get_toString = arg2.toString;
      const value = Reflect.apply(get_toString, arg2, [16]);
      const get_padStart = value.padStart;
      return Reflect.apply(get_padStart, value, [2, "0"]);
    }, env);
  }

  // F8648 · wrapCipher
  function make8648(env) {
    return H.capture(function wrapCipher(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const fn_wrappedCipher = make21404(scope);
      const global_Object = H.globalValue("Object");
      const get_assign = global_Object.assign;
      Reflect.apply(get_assign, global_Object, [fn_wrappedCipher, arg1]);
      return fn_wrappedCipher;
    }, env);
  }

  // F21398 · inner
  function make21398(env) {
    return H.capture(function inner() {
      return void 0;
    }, env);
  }

  // F21399
  function make21399(env) {
    return H.capture(function fn21399() {
      return [];
    }, env);
  }

  // F21400 · macC
  function make21400(env) {
    return H.capture(function macC(arg1, arg2) {
      const value = env[0];
      const value2 = [];
      value2[0] = arg2;
      const value3 = env[1];
      const value4 = value3(arg1);
      H.append(value2, value4, 1);
      const value5 = Reflect.apply(value, void 0, value2);
      const get_update = value5.update;
      const value6 = Reflect.apply(get_update, value5, [arg1]);
      const get_digest = value6.digest;
      return Reflect.apply(get_digest, value6, []);
    }, env);
  }

  // F21401
  function make21401(env) {
    return H.capture(function fn21401(arg1) {
      const value = H.rest(arguments, 1);
      const value2 = env[0];
      const value3 = [];
      value3[0] = arg1;
      H.append(value3, value, 1);
      return Reflect.apply(value2, void 0, value3);
    }, env);
  }

  // F21402 · addNonce
  function make21402(env) {
    return H.capture(function addNonce(arg1, arg2, arg3) {
    }, env);
  }

  // F21403 · res
  function make21403(env) {
    return H.capture(function res(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.rest(arguments, 1);
      scope[1] = value;
      const value2 = {encrypt: null, decrypt: null};
      value2.encrypt = make31169(scope);
      value2.decrypt = make31170(scope);
      return value2;
    }, env);
  }

  // F21404 · wrappedCipher
  function make21404(env) {
    return H.capture(function wrappedCipher(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r6 = env.p;
            r7 = H.scope(r6);
            r11 = arg1;
            r1 = 1;
            r21 = r1;
            r10 = H.rest(arguments, r21);
            r4 = void 0;
            r7[0] = r4;
            r7[1] = r4;
            r7[2] = r4;
            r7[3] = r4;
            r12 = r6[2];
            r9 = "key";
            r9 = Reflect.apply(r12, r4, [r11, r4, r9]);
            r9 = r8[0];
            r13 = r9.nonceLength;
            if (r13 === r4) { block = 154; continue; }
            r14 = r10[0];
            r13 = r9.varSizeNonce;
            r15 = void 0;
            if (r13) { block = 94; continue; }
            r15 = r9.nonceLength;
          case 94:
            r13 = "nonce";
            r13 = Reflect.apply(r12, r4, [r14, r15, r13]);
            r12 = Reflect.apply(r12, r4, [r14]);
            r12 = globalThis;
            r15 = H.globalValue("Uint8Array");
            r21 = r14.length;
            r13 = void 0;
            r22 = r13;
            r12 = Reflect.construct(r15, [r21]);
            r12 = H.isObject(r12) ? r12 : r13;
            r13 = r12.set;
            r13 = Reflect.apply(r13, r12, [r14]);
            r3 = 0;
            r10[r3] = r12;
          case 154:
            r12 = r9.tagLength;
            r7[0] = r12;
            r12 = r9.nonceLength;
            r3 = 0;
            if (r12 === r4) { block = 179; continue; }
            r3 = r1;
          case 179:
            r12 = r9.withAAD;
            if (r12) { block = 341; continue; }
            r13 = r10.length;
            r15 = "BYTES_PER_ELEMENT";
            r14 = "Uint8Array";
            r12 = globalThis;
            r0 = r3;
            if (!(r0 < r13)) { block = 341; continue; }
          case 216:
            r17 = r10[r0];
            r13 = H.globalValue("Uint8Array");
            r13 = r17 instanceof r13;
            r2 = r0;
            if (r13) { block = 294; continue; }
            r18 = H.globalValue("ArrayBuffer");
            r16 = r18.isView;
            r16 = Reflect.apply(r16, r18, [r17]);
            if (!r16) { block = 271; continue; }
            r18 = r17.constructor;
            r18 = r18.name;
            r16 = r18 === r14;
          case 271:
            if (!r16) { block = 278; continue; }
            r16 = r15 in r17;
          case 278:
            if (!r16) { block = 291; continue; }
            r17 = r17.BYTES_PER_ELEMENT;
            r16 = r17 === r1;
          case 291:
            r13 = r16;
          case 294:
            if (r13) { block = 312; continue; }
            r0 = r2 + r1;
            r13 = r10.length;
            if (r0 < r13) { block = 216; continue; }
            block = 341; continue;
          case 312:
            r14 = H.globalValue("TypeError");
            r13 = void 0;
            r21 = "AAD not supported";
            r22 = r13;
            r12 = Reflect.construct(r14, [r21]);
            r12 = H.isObject(r12) ? r12 : r13;
            throw r12;
          case 341:
            r9 = r9.withAAD;
            if (!r9) { block = 379; continue; }
            r9 = r10[r3];
            if (r9 === r4) { block = 379; continue; }
            r13 = r6[2];
            r12 = r10[r3];
            r9 = "AAD";
            r9 = Reflect.apply(r13, r4, [r12, r4, r9]);
          case 379:
            r9 = r8[1];
            r8 = [];
            r8[0] = r11;
            r21 = r8;
            r20 = r10;
            r19 = r1;
            r1 = H.append(r21, r20, r19);
            r21 = r9;
            r20 = r8;
            r19 = void 0;
            r8 = Reflect.apply(r21, r19, r20);
            r7[1] = r8;
            r6 = make31171(r6);
            r7[2] = r6;
            r4 = false;
            r7[3] = r4;
            r6 = {encrypt: null, decrypt: null};
            r8 = make31172(r7);
            r6.encrypt = r8;
            r7 = make31173(r7);
            r6.decrypt = r7;
            return r6;
        }
      }
    }, env);
  }

  // F31169 · encrypt
  function make31169(env) {
    return H.capture(function encrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env.p;
      r4 = H.scope(r5);
      r7 = arg1;
      r4[0] = r7;
      r6 = arguments[1];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = void 0;
      }
      r4[1] = r2;
      r8 = env.p.p;
      r9 = r8[2];
      r8 = "data";
      r8 = Reflect.apply(r9, r2, [r7, r2, r8]);
      if (!(!(r6 === r2))) {
        r10 = env;
        r8 = r5[1];
        r6 = r5[2];
        r8 = Reflect.apply(r8, r2, [r6]);
        r4[1] = r8;
        r9 = r5[0];
        r11 = r10[0];
        r6 = [];
        r6[0] = r11;
        r6[1] = r8;
        r13 = r10[1];
        r12 = 2;
        r14 = r6;
        r0 = H.append(r14, r13, r12);
        r14 = r9;
        r13 = r6;
        r12 = void 0;
        r9 = Reflect.apply(r14, r12, r13);
        r6 = r9.encrypt;
        r6 = Reflect.apply(r6, r9, [r7]);
        r9 = globalThis;
        r9 = H.globalValue("Promise");
        r1 = r6 instanceof r9;
        if (!(r1)) {
          r9 = r5[3];
          if (!(typeof r9 === "function")) {
            r14 = "Trying to call a non-function";
            r9 = H.invalid(r14);
          }
          r5 = r5.p;
          r5 = r5[12];
          r5 = Reflect.apply(r5, r2, [r8, r6]);
          r8 = r7.byteLength;
          r2 = false;
          if (r8) {
            r8 = r6.byteLength;
            r2 = false;
            if (r8) {
              r9 = r7.buffer;
              r8 = r6.buffer;
              r1 = r9 === r8;
              if (r1) {
                r9 = r7.byteOffset;
                r10 = r6.byteOffset;
                r8 = r6.byteLength;
                r8 = r10 + r8;
                r1 = r9 < r8;
              }
              if (r1) {
                r8 = r6.byteOffset;
                r9 = r7.byteOffset;
                r7 = r7.byteLength;
                r7 = r9 + r7;
                r1 = r8 < r7;
              }
              r2 = r1;
            }
          }
          if (!(r2)) {
            r7 = r6.fill;
            r0 = 0;
            r7 = Reflect.apply(r7, r6, [r0]);
          }
          return r5;
        }
        r5 = r6.then;
        r4 = make36261(r4);
        r4 = Reflect.apply(r5, r6, [r4]);
        return r4;
      }
      r4 = globalThis;
      r6 = H.globalValue("TypeError");
      r5 = void 0;
      r14 = "cipher output not supported";
      r15 = r5;
      r4 = Reflect.construct(r6, [r14]);
      r4 = H.isObject(r4) ? r4 : r5;
      throw r4;
    }, env);
  }

  // F31170 · decrypt
  function make31170(env) {
    return H.capture(function decrypt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arguments[1];
      r1 = void 0;
      if (!(!(r2 === r1))) {
        r2 = void 0;
      }
      r7 = arg1;
      r3 = env.p.p;
      r4 = r3[2];
      r3 = "data";
      r3 = Reflect.apply(r4, r1, [r7, r1, r3]);
      if (!(!(r2 === r1))) {
        r5 = env;
        r3 = r7.subarray;
        r2 = env.p;
        r4 = r2[2];
        r0 = 0;
        r6 = Reflect.apply(r3, r7, [r0, r4]);
        r3 = r7.subarray;
        r4 = Reflect.apply(r3, r7, [r4]);
        r3 = r2[0];
        r7 = r5[0];
        r2 = [];
        r2[0] = r7;
        r2[1] = r6;
        r9 = r5[1];
        r8 = 2;
        r10 = r2;
        r0 = H.append(r10, r9, r8);
        r10 = r3;
        r9 = r2;
        r8 = void 0;
        r3 = Reflect.apply(r10, r8, r9);
        r2 = r3.decrypt;
        r2 = Reflect.apply(r2, r3, [r4]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r10 = "cipher output not supported";
      r11 = r3;
      r2 = Reflect.construct(r4, [r10]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F31171 · checkOutput
  function make31171(env) {
    return H.capture(function checkOutput(arg1, arg2) {
    }, env);
  }

  // F31172 · encrypt
  function make31172(env) {
    return H.capture(function encrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[3];
            if (r1) { block = 149; continue; }
            r5 = arg1;
            r1 = true;
            r2[3] = r1;
            r3 = env.p;
            r6 = r3[2];
            r3 = "data";
            r1 = void 0;
            r3 = Reflect.apply(r6, r1, [r5, r1, r3]);
            r3 = r2[2];
            r4 = r2[1];
            r2 = r4.encrypt;
            r2 = r2.length;
            if (typeof r3 === "function") { block = 79; continue; }
            r9 = "Trying to call a non-function";
            r3 = H.invalid(r9);
          case 79:
            r3 = arg2;
            if (r3 === r1) { block = 104; continue; }
            r0 = 2;
            if (!(r2 === r0)) { block = 118; continue; }
            r2 = "output";
            r2 = Reflect.apply(r6, r1, [r3, r1, r2]);
          case 104:
            r2 = r4.encrypt;
            r2 = Reflect.apply(r2, r4, [r5, r3]);
            return r2;
          case 118:
            r2 = globalThis;
            r4 = H.globalValue("TypeError");
            r3 = void 0;
            r9 = "cipher output not supported";
            r10 = r3;
            r2 = Reflect.construct(r4, [r9]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 149:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r9 = "cannot encrypt() twice with same key + nonce";
            r10 = r4;
            r2 = Reflect.construct(r5, [r9]);
            r2 = H.isObject(r2) ? r2 : r4;
            r6 = H.globalValue("Object");
            r5 = r6.defineProperty;
            r4 = "code";
            r3 = {value: "ERR_CIPHER_ENCRYPT_TWICE"};
            r3 = Reflect.apply(r5, r6, [r2, r4, r3]);
            throw r2;
        }
      }
    }, env);
  }

  // F31173 · decrypt
  function make31173(env) {
    return H.capture(function decrypt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = arg1;
            r3 = env.p;
            r7 = r3[2];
            r3 = "data";
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r6, r1, r3]);
            r3 = r2[0];
            if (!r3) { block = 42; continue; }
            r4 = r6.length;
            if (r4 < r3) { block = 149; continue; }
          case 42:
            r4 = r2[2];
            r5 = r2[1];
            r2 = r5.decrypt;
            r2 = r2.length;
            if (typeof r4 === "function") { block = 79; continue; }
            r10 = "Trying to call a non-function";
            r4 = H.invalid(r10);
          case 79:
            r4 = arg2;
            if (r4 === r1) { block = 104; continue; }
            r0 = 2;
            if (!(r2 === r0)) { block = 118; continue; }
            r2 = "output";
            r2 = Reflect.apply(r7, r1, [r4, r1, r2]);
          case 104:
            r2 = r5.decrypt;
            r2 = Reflect.apply(r2, r5, [r6, r4]);
            return r2;
          case 118:
            r2 = globalThis;
            r5 = H.globalValue("TypeError");
            r4 = void 0;
            r10 = "cipher output not supported";
            r11 = r4;
            r2 = Reflect.construct(r5, [r10]);
            r2 = H.isObject(r2) ? r2 : r4;
            throw r2;
          case 149:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r2 = "\"ciphertext\" expected length >= tagLength=";
            r10 = r2 + r3;
            r3 = void 0;
            r11 = r3;
            r2 = Reflect.construct(r4, [r10]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F36261
  function make36261(env) {
    return H.capture(function fn36261(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r4 = env.p;
      r6 = r4[3];
      r7 = r5[1];
      r5 = r5[0];
      if (!(typeof r6 === "function")) {
        r11 = "Trying to call a non-function";
        r6 = H.invalid(r11);
      }
      r6 = arg1;
      r4 = r4.p;
      r4 = r4[12];
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, [r7, r6]);
      r7 = r5.byteLength;
      r2 = false;
      if (r7) {
        r7 = r6.byteLength;
        r2 = false;
        if (r7) {
          r8 = r5.buffer;
          r7 = r6.buffer;
          r1 = r8 === r7;
          if (r1) {
            r8 = r5.byteOffset;
            r9 = r6.byteOffset;
            r7 = r6.byteLength;
            r7 = r9 + r7;
            r1 = r8 < r7;
          }
          if (r1) {
            r7 = r6.byteOffset;
            r8 = r5.byteOffset;
            r5 = r5.byteLength;
            r5 = r8 + r5;
            r1 = r7 < r5;
          }
          r2 = r1;
        }
      }
      if (!(r2)) {
        r5 = r6.fill;
        r0 = 0;
        r5 = Reflect.apply(r5, r6, [r0]);
      }
      return r4;
    }, env);
  }

  return make1145(void 0);
};

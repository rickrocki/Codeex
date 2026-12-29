// Metro 1141 · Chi
module.exports = function(H) {
  // F1142
  function make1142(env) {
    return H.capture(function module1141(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = H.scope(env);
            r17 = metroRequire;
            r20[0] = r17;
            r19 = exports;
            r17 = dependencies;
            r20[1] = r17;
            r17 = globalThis;
            r23 = H.globalValue("Object");
            r22 = r23.defineProperty;
            r21 = "__esModule";
            r18 = {value: true};
            r18 = Reflect.apply(r22, r23, [r19, r21, r18]);
            r15 = void 0;
            r18 = make8515(r15);
            r19.Chi = r18;
            r19.HashMD = r15;
            r18 = make8516(r15);
            r19.Maj = r18;
            r19.SHA224_IV = r15;
            r19.SHA256_IV = r15;
            r19.SHA384_IV = r15;
            r19.SHA512_IV = r15;
            r18 = make8517(r15);
            r19._primeRoots = r18;
            r18 = make8518(r20); r21 = r18.prototype;
            r22 = r21;
            r23 = "update";
            r21 = make8519(r20);
            H.own(r22, r23, r21, false);
            r21 = "digestInto";
            r20 = make8520(r20);
            H.own(r22, r21, r20, false);
            r21 = "digest";
            r20 = make8521(r15);
            H.own(r22, r21, r20, false);
            r21 = "_cloneIntoMeta";
            r20 = make8522(r15);
            H.own(r22, r21, r20, false);
            r21 = "clone";
            r20 = make8523(r15);
            H.own(r22, r21, r20, false);
            r19.HashMD = r18;
            r18 = H.globalValue("Uint32Array");
            r20 = void 0;
            r26 = 8;
            r27 = r20;
            r18 = Reflect.construct(r18, [r26]);
            r18 = H.isObject(r18) ? r18 : r20;
            r20 = H.globalValue("Math");
            r21 = r20.sqrt;
            r20 = r18.length;
            r12 = 0;
            r16 = r12 < r20;
            r11 = 2;
            r4 = 1;
            r13 = 4294967296.0;
            r14 = 5;
            r9 = 0;
            r8 = r11;
            r7 = 0;
            if (!r16) { block = 394; continue; }
          case 284:
            r3 = r8 % r11;
            r6 = r9;
            r5 = r8;
            r10 = r7;
            r0 = r11;
            r2 = r0;
            if (!r3) { block = 323; continue; }
          case 306:
            r1 = r0 + r4;
            r3 = r5 % r1;
            r0 = r1;
            r2 = r0;
            if (r3) { block = 306; continue; }
          case 323:
            r3 = r6;
            r0 = r10;
            if (!(r2 === r5)) { block = 372; continue; }
            r20 = Reflect.apply(r21, r15, [r5]);
            r2 = r20 % r4;
            r2 = r2 * r13;
            r1 = r2 | 0;
            r3 = r6 + r4;
            r18[r6] = r1;
            r6 = r10 << r14;
            r6 = r6 - r10;
            r6 = r6 + r1;
            r0 = r6 | 0;
          case 372:
            r8 = r5 + r4;
            r20 = r18.length;
            r9 = r3;
            r7 = r0;
            r12 = r7;
            if (r9 < r20) { block = 284; continue; }
          case 394:
            r7 = -1516613119;
            if (!(r12 === r7)) { block = 508; continue; }
            r19.SHA256_IV = r18;
            r21 = H.globalValue("Uint32Array");
            r20 = r21.from;
            r18 = [3238371032.0, 914150663, 812702999, 4144912697.0, 4290775857.0, 1750603025, 1694076839, 3204075428.0];
            r18 = Reflect.apply(r20, r21, [r18]);
            r19.SHA224_IV = r18;
            r21 = H.globalValue("Uint32Array");
            r20 = r21.from;
            r18 = [3418070365.0, 3238371032.0, 1654270250, 914150663, 2438529370.0, 812702999, 355462360, 4144912697.0, 1731405415, 4290775857.0, 2394180231.0, 1750603025, 3675008525.0, 1694076839, 1203062813, 3204075428.0];
            r18 = Reflect.apply(r20, r21, [r18]);
            r19.SHA384_IV = r18;
            r21 = H.globalValue("Uint32Array");
            r20 = r21.from;
            r18 = [1779033703, 4089235720.0, 3144134277.0, 2227873595.0, 1013904242, 4271175723.0, 2773480762.0, 1595750129, 1359893119, 2917565137.0, 2600822924.0, 725511199, 528734635, 4215389547.0, 1541459225, 327033209];
            r18 = Reflect.apply(r20, r21, [r18]);
            r19.SHA512_IV = r18;
            return r15;
          case 508:
            r19 = H.globalValue("Error");
            r18 = void 0;
            r26 = "invalid SHA2 constants";
            r27 = r18;
            r17 = Reflect.construct(r19, [r26]);
            r17 = H.isObject(r17) ? r17 : r18;
            throw r17;
        }
      }
    }, env);
  }

  // F8515 · Chi
  function make8515(env) {
    return H.capture(function Chi(arg1, arg2, arg3) {
      const value = arg1 & arg2;
      const value2 = ~arg1;
      const value3 = value2 & arg3;
      return value ^ value3;
    }, env);
  }

  // F8516 · Maj
  function make8516(env) {
    return H.capture(function Maj(arg1, arg2, arg3) {
      const value = arg1 & arg2;
      const value2 = arg1 & arg3;
      const value3 = value ^ value2;
      const value4 = arg2 & arg3;
      return value3 ^ value4;
    }, env);
  }

  // F8517 · _primeRoots
  function make8517(env) {
    return H.capture(function _primeRoots(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = arg1;
            r19 = arg2;
            r18 = r17.length;
            r12 = 0;
            r16 = r12 < r18;
            r11 = 2;
            r4 = 1;
            r15 = void 0;
            r13 = 4294967296.0;
            r14 = 5;
            r9 = 0;
            r8 = r11;
            r7 = 0;
            if (!r16) { block = 158; continue; }
          case 48:
            r3 = r8 % r11;
            r6 = r9;
            r5 = r8;
            r10 = r7;
            r0 = r11;
            r2 = r0;
            if (!r3) { block = 87; continue; }
          case 70:
            r1 = r0 + r4;
            r3 = r5 % r1;
            r0 = r1;
            r2 = r0;
            if (r3) { block = 70; continue; }
          case 87:
            r3 = r6;
            r0 = r10;
            if (!(r2 === r5)) { block = 136; continue; }
            r18 = Reflect.apply(r19, r15, [r5]);
            r2 = r18 % r4;
            r2 = r2 * r13;
            r1 = r2 | 0;
            r3 = r6 + r4;
            r17[r6] = r1;
            r6 = r10 << r14;
            r6 = r6 - r10;
            r6 = r6 + r1;
            r0 = r6 | 0;
          case 136:
            r8 = r5 + r4;
            r18 = r17.length;
            r9 = r3;
            r7 = r0;
            r12 = r7;
            if (r9 < r18) { block = 48; continue; }
          case 158:
            r18 = arg3;
            if (!(r12 === r18)) { block = 167; continue; }
            return r17;
          case 167:
            r17 = globalThis;
            r19 = H.globalValue("Error");
            r18 = void 0;
            r20 = "invalid SHA2 constants";
            r21 = r18;
            r17 = Reflect.construct(r19, [r20]);
            r17 = H.isObject(r17) ? r17 : r18;
            throw r17;
        }
      }
    }, env);
  }

  // F8518 · HashMD
  function make8518(env) {
    return H.capture(function HashMD(arg1, arg2, arg3, arg4) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({canXOF: false, finished: false, length: 0, pos: 0, destroyed: false}, get_prototype);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_anumber = value5.anumber;
      get_anumber(arg1, "blockLen");
      const value6 = value3[0];
      const value7 = value2(value6);
      const get_anumber2 = value7.anumber;
      get_anumber2(arg2, "outputLen");
      const value8 = value3[0];
      const value9 = value2(value8);
      const get_anumber3 = value9.anumber;
      get_anumber3(arg3, "padOffset");
      const value10 = value3[0];
      const value11 = value2(value10);
      const get_abool = value11.abool;
      get_abool(arg4, "isLE");
      value.blockLen = arg1;
      value.outputLen = arg2;
      value.padOffset = arg3;
      value.isLE = arg4;
      const global_Uint8Array = H.globalValue("Uint8Array");
      const value12 = Reflect.construct(global_Uint8Array, [arg1]);
      const value13 = H.isObject(value12) ? value12 : void 0;
      value.buffer = value13;
      const value14 = value3[0];
      const value15 = value2(value14);
      const get_createView = value15.createView;
      const get_buffer = value.buffer;
      const value16 = get_createView(get_buffer);
      value.view = value16;
      return value;
    }, env);
  }

  // F8519 · update
  function make8519(env) {
    return H.capture(function update(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = this;
            r17 = env;
            r10 = arg1;
            r12 = r17[0];
            r11 = r17[1];
            r13 = r11[0];
            r7 = void 0;
            r13 = Reflect.apply(r12, r7, [r13]);
            r13 = r13.aexists;
            r13 = Reflect.apply(r13, r7, [r9]);
            r11 = r11[0];
            r11 = Reflect.apply(r12, r7, [r11]);
            r11 = r11.abytes;
            r11 = Reflect.apply(r11, r7, [r10]);
            r16 = r9.view;
            r15 = r9.buffer;
            r14 = r9.blockLen;
            r13 = r10.length;
            r1 = 0;
            r4 = r1 < r13;
            r5 = false;
            r2 = 2;
            r12 = globalThis;
            r11 = 0;
            r8 = false;
            if (!r4) { block = 436; continue; }
          case 105:
            r20 = H.globalValue("Math");
            r19 = r20.min;
            r18 = r9.pos;
            r18 = r14 - r18;
            r0 = r13 - r11;
            r18 = Reflect.apply(r19, r20, [r18, r0]);
            r19 = r11;
            r4 = r5;
            if (r18 === r14) { block = 254; continue; }
            r22 = r15.set;
            if (!(r19 === r1)) { block = 162; continue; }
            r21 = r10;
            if (r18 === r13) { block = 178; continue; }
          case 162:
            r23 = r10.subarray;
            r20 = r19 + r18;
            r21 = Reflect.apply(r23, r10, [r19, r20]);
          case 178:
            r20 = r9.pos;
            r20 = Reflect.apply(r22, r15, [r21, r20]);
            r20 = r9.pos;
            r20 = r20 + r18;
            r9.pos = r20;
            r20 = r19 + r18;
            r21 = r9.pos;
            r18 = r20;
            if (!(r21 === r14)) { block = 420; continue; }
            r21 = r9.process;
            r21 = Reflect.apply(r21, r9, [r16, r1]);
            r9.pos = r1;
            r18 = r20;
            r4 = true;
            block = 420; continue;
          case 254:
            r3 = r13 - r19;
            r0 = r2 * r14;
            if (!(r3 < r0)) { block = 280; continue; }
            r20 = r10.byteLength;
            r0 = r20 - r19;
            if (r0 >= r14) { block = 359; continue; }
          case 280:
            r21 = r17[0];
            r20 = r17[1];
            r20 = r20[0];
            r20 = Reflect.apply(r21, r7, [r20]);
            r20 = r20.createView;
            r22 = Reflect.apply(r20, r7, [r10]);
            r0 = r13 - r19;
            r21 = r19;
            r20 = r21;
            if (!(r14 <= r0)) { block = 352; continue; }
          case 322:
            r23 = r9.process;
            r23 = Reflect.apply(r23, r9, [r22, r21]);
            r23 = r21 + r14;
            r0 = r13 - r23;
            r21 = r23;
            r20 = r21;
            if (r14 <= r0) { block = 322; continue; }
          case 352:
            r18 = r20;
            r4 = true;
            block = 420; continue;
          case 359:
            r21 = r15.set;
            r20 = r10;
            if (r13 === r14) { block = 387; continue; }
            r23 = r10.subarray;
            r22 = r19 + r14;
            r20 = Reflect.apply(r23, r10, [r19, r22]);
          case 387:
            r20 = Reflect.apply(r21, r15, [r20]);
            r20 = r9.process;
            r20 = Reflect.apply(r20, r9, [r16, r1]);
            r20 = r15.fill;
            r20 = Reflect.apply(r20, r15, [r1]);
            r18 = r19 + r14;
            r4 = true;
          case 420:
            r11 = r18;
            r5 = r4;
            r8 = r5;
            if (r11 < r13) { block = 105; continue; }
          case 436:
            r11 = r9.length;
            r10 = r10.length;
            r10 = r11 + r10;
            r9.length = r10;
            if (!r8) { block = 469; continue; }
            r10 = r9.roundClean;
            r10 = Reflect.apply(r10, r9, []);
          case 469:
            return r9;
        }
      }
    }, env);
  }

  // F8520 · digestInto
  function make8520(env) {
    return H.capture(function digestInto(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = this;
            r16 = env;
            r18 = arg1;
            r22 = r16[0];
            r16 = r16[1];
            r17 = r16[0];
            r14 = void 0;
            r17 = Reflect.apply(r22, r14, [r17]);
            r17 = r17.aexists;
            r17 = Reflect.apply(r17, r14, [r20]);
            r17 = r16[0];
            r17 = Reflect.apply(r22, r14, [r17]);
            r17 = r17.aoutput;
            r17 = Reflect.apply(r17, r14, [r18, r20]);
            r15 = true;
            r20.finished = r15;
            r24 = r20.buffer;
            r19 = r20.view;
            r21 = r20.blockLen;
            r17 = r20.isLE;
            r23 = r20.pos;
            r25 = H.numeric(r23);
            r23 = H.inc(r25);
            r2 = 128;
            r24[r25] = r2;
            r25 = r24.fill;
            r2 = 0;
            r25 = Reflect.apply(r25, r24, [r2, r23]);
            r25 = r20.padOffset;
            r23 = r21 - r23;
            if (!(r25 > r23)) { block = 160; continue; }
            r23 = r20.process;
            r23 = Reflect.apply(r23, r20, [r19, r2]);
            r23 = r24.fill;
            r23 = Reflect.apply(r23, r24, [r2]);
          case 160:
            r16 = r16[1];
            r16 = Reflect.apply(r22, r14, [r16]);
            r16 = r16.setU64FromNum;
            r6 = 8;
            r28 = r21 - r6;
            r21 = r20.length;
            r27 = r21 * r6;
            r30 = void 0;
            r29 = r19;
            r26 = r17;
            r16 = Reflect.apply(r16, r30, [r29, r28, r27, r26]);
            r16 = r20.process;
            r16 = Reflect.apply(r16, r20, [r19, r2]);
            r16 = r20.roundClean;
            r16 = Reflect.apply(r16, r20, []);
            r19 = r20.outputLen;
            r12 = 4;
            r13 = r19 / r12;
            r16 = r20.get;
            r16 = Reflect.apply(r16, r20, []);
            r3 = r19 % r12;
            if (r3) { block = 401; continue; }
            r19 = r16.length;
            if (r13 > r19) { block = 401; continue; }
            r5 = 1;
            r8 = 16;
            r9 = 2;
            r10 = 24;
            r7 = 3;
            r3 = 0;
            r2 = 0;
            if (!(r2 < r13)) { block = 399; continue; }
          case 292:
            r19 = r16[r2];
            r0 = r3;
            r11 = r2;
            if (r17) { block = 347; continue; }
            r1 = r19 >>> r10;
            r18[r0] = r1;
            r4 = r19 >>> r8;
            r1 = r0 + r5;
            r18[r1] = r4;
            r4 = r19 >>> r6;
            r1 = r0 + r9;
            r18[r1] = r4;
            r1 = r0 + r7;
            r18[r1] = r19;
            block = 387; continue;
          case 347:
            r18[r0] = r19;
            r4 = r19 >>> r6;
            r1 = r0 + r5;
            r18[r1] = r4;
            r4 = r19 >>> r8;
            r1 = r0 + r9;
            r18[r1] = r4;
            r4 = r19 >>> r10;
            r1 = r0 + r7;
            r18[r1] = r4;
          case 387:
            r2 = r11 + r5;
            r3 = r0 + r12;
            if (r2 < r13) { block = 292; continue; }
          case 399:
            return r14;
          case 401:
            r16 = globalThis;
            r18 = H.globalValue("Error");
            r17 = void 0;
            r29 = "invalid outputLen";
            r30 = r17;
            r16 = Reflect.construct(r18, [r29]);
            r16 = H.isObject(r16) ? r16 : r17;
            throw r16;
        }
      }
    }, env);
  }

  // F8521 · digest
  function make8521(env) {
    return H.capture(function digest() {
      "use strict";
      const get_buffer = this.buffer;
      const get_outputLen = this.outputLen;
      const get_digestInto = this.digestInto;
      Reflect.apply(get_digestInto, this, [get_buffer]);
      const get_slice = get_buffer.slice;
      const value = Reflect.apply(get_slice, get_buffer, [0, get_outputLen]);
      const get_destroy = this.destroy;
      Reflect.apply(get_destroy, this, []);
      return value;
    }, env);
  }

  // F8522 · _cloneIntoMeta
  function make8522(env) {
    return H.capture(function _cloneIntoMeta(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = this;
      r0 = arg1;
      r3 = r1.buffer;
      r2 = r1.length;
      r4 = r1.finished;
      r5 = r1.destroyed;
      r1 = r1.pos;
      r0.destroyed = r5;
      r0.finished = r4;
      r0.length = r2;
      r0.pos = r1;
      if (r1) {
        r2 = r0.buffer;
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F8523 · clone
  function make8523(env) {
    return H.capture(function clone() {
      "use strict";
      const get__cloneInto = this._cloneInto;
      return Reflect.apply(get__cloneInto, this, []);
    }, env);
  }

  return make1142(void 0);
};

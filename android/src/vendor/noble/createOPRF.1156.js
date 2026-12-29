// Metro 1156 · createOPRF
module.exports = function(H) {
  // F1157
  function make1157(env) {
    return H.capture(function module1156(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createOPRF = make8850(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_asciiToBytes = imported.asciiToBytes;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get__DST_scalar = imported2._DST_scalar;
      const value4 = get_asciiToBytes(get__DST_scalar);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F8850 · createOPRF
  function make8850(env) {
    return H.capture(function createOPRF(arg1) {
      const scope = H.scope(env);
      scope[13] = make21588(env);
      scope[16] = make21589(scope);
      scope[17] = make21590(scope);
      scope[18] = make21591(scope);
      const fn_generateKeyPair = make21592(scope);
      scope[19] = fn_generateKeyPair;
      scope[20] = make21593(scope);
      scope[23] = make21594(scope);
      scope[24] = make21595(scope);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_validateObject = value4.validateObject;
      const value5 = {name: "string", hash: "function", hashToScalar: "function", hashToGroup: "function"};
      get_validateObject(arg1, value5);
      const value6 = value2[0];
      const value7 = value(value6);
      const get__getOwnOption = value7._getOwnOption;
      const value8 = get__getOwnOption(arg1, "Point");
      scope[0] = value8;
      const value9 = value2[2];
      const value10 = value(value9);
      const get_validatePointCons = value10.validatePointCons;
      get_validatePointCons(value8);
      const get_name = arg1.name;
      const get_hash = arg1.hash;
      scope[1] = get_hash;
      const get_hashToGroup = arg1.hashToGroup;
      scope[2] = get_hashToGroup;
      const get_hashToScalar = arg1.hashToScalar;
      scope[3] = get_hashToScalar;
      const get_Fn = value8.Fn;
      scope[4] = get_Fn;
      const fn_invertSecret = make21596(scope);
      scope[5] = fn_invertSecret;
      scope[6] = make21597(scope);
      scope[7] = make21598(scope);
      scope[8] = make21599(scope);
      scope[9] = make21600(scope);
      const value11 = value2[0];
      const value12 = value(value11);
      const get_concatBytes = value12.concatBytes;
      const value13 = value2[0];
      const value14 = value(value13);
      const get_asciiToBytes = value14.asciiToBytes;
      const value15 = get_asciiToBytes("OPRFV1-");
      const global_Uint8Array = H.globalValue("Uint8Array");
      const value16 = [];
      value16[0] = 0;
      const value17 = Reflect.construct(global_Uint8Array, [value16]);
      const value18 = value2[0];
      const value19 = value(value18);
      const get_asciiToBytes2 = value19.asciiToBytes;
      const value20 = "-" + get_name;
      const value21 = get_asciiToBytes2(value20);
      const value22 = H.isObject(value17) ? value17 : void 0;
      const value23 = get_concatBytes(value15, value22, value21);
      scope[10] = value23;
      const value24 = value2[0];
      const value25 = value(value24);
      const get_concatBytes2 = value25.concatBytes;
      const value26 = value2[0];
      const value27 = value(value26);
      const get_asciiToBytes3 = value27.asciiToBytes;
      const value28 = get_asciiToBytes3("OPRFV1-");
      const global_Uint8Array2 = H.globalValue("Uint8Array");
      const value29 = [];
      value29[0] = 1;
      const value30 = Reflect.construct(global_Uint8Array2, [value29]);
      const value31 = value2[0];
      const value32 = value(value31);
      const get_asciiToBytes4 = value32.asciiToBytes;
      const value33 = "-" + get_name;
      const value34 = get_asciiToBytes4(value33);
      const value35 = H.isObject(value30) ? value30 : void 0;
      const value36 = get_concatBytes2(value28, value35, value34);
      scope[11] = value36;
      const value37 = value2[0];
      const value38 = value(value37);
      const get_concatBytes3 = value38.concatBytes;
      const value39 = value2[0];
      const value40 = value(value39);
      const get_asciiToBytes5 = value40.asciiToBytes;
      const value41 = get_asciiToBytes5("OPRFV1-");
      const global_Uint8Array3 = H.globalValue("Uint8Array");
      const value42 = [];
      value42[0] = 2;
      const value43 = Reflect.construct(global_Uint8Array3, [value42]);
      const value44 = value2[0];
      const value45 = value(value44);
      const get_asciiToBytes6 = value45.asciiToBytes;
      const value46 = "-" + get_name;
      const value47 = get_asciiToBytes6(value46);
      const value48 = H.isObject(value43) ? value43 : void 0;
      const value49 = get_concatBytes3(value41, value48, value47);
      scope[12] = value49;
      scope[14] = make21601(env);
      scope[15] = make21602(scope);
      const get_BASE = value8.BASE;
      const get_toBytes = get_BASE.toBytes;
      const value50 = Reflect.apply(get_toBytes, get_BASE, []);
      const get_length = value50.length;
      scope[21] = get_length;
      scope[22] = make21603(scope);
      const global_Object = H.globalValue("Object");
      const get_freeze = global_Object.freeze;
      const value51 = {generateKeyPair: null, deriveKeyPair: null, blind: null, blindEvaluate: null, finalize: null, evaluate: null};
      value51.generateKeyPair = fn_generateKeyPair;
      value51.deriveKeyPair = make21604(scope);
      value51.blind = make21605(scope);
      value51.blindEvaluate = make21606(scope);
      value51.finalize = make21607(scope);
      value51.evaluate = make21608(scope);
      const value52 = Reflect.apply(get_freeze, global_Object, [value51]);
      const global_Object2 = H.globalValue("Object");
      const get_freeze2 = global_Object2.freeze;
      const value53 = {generateKeyPair: null, deriveKeyPair: null, blind: null, blindEvaluateBatch: null, blindEvaluate: null, finalizeBatch: null, finalize: null, evaluate: null};
      value53.generateKeyPair = fn_generateKeyPair;
      value53.deriveKeyPair = make21609(scope);
      value53.blind = make21610(scope);
      value53.blindEvaluateBatch = make21611(scope);
      value53.blindEvaluate = make21612(env);
      value53.finalizeBatch = make21613(scope);
      value53.finalize = make21614(void 0);
      value53.evaluate = make21615(scope);
      const value54 = Reflect.apply(get_freeze2, global_Object2, [value53]);
      const value55 = {name: null, oprf: null, voprf: null, poprf: null, __tests: null};
      value55.name = get_name;
      value55.oprf = value52;
      value55.voprf = value54;
      value55.poprf = make21616(scope);
      const global_Object3 = H.globalValue("Object");
      const get_freeze3 = global_Object3.freeze;
      const value56 = {Fn: null, invertSecret: null};
      value56.Fn = get_Fn;
      value56.invertSecret = fn_invertSecret;
      const value57 = Reflect.apply(get_freeze3, global_Object3, [value56]);
      value55.__tests = value57;
      const global_Object4 = H.globalValue("Object");
      const get_freeze4 = global_Object4.freeze;
      return Reflect.apply(get_freeze4, global_Object4, [value55]);
    }, env);
  }

  // F21588 · encode
  function make21588(env) {
    return H.capture(function encode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r14 = 0;
              r1 = H.rest(arguments, r14);
              r2 = void 0;
              r7 = void 0;
              r3 = [];
              r6 = r1;
              r5 = H.begin(r6);
              r1 = 2;
            case 26:
              handler = -1;
              r8 = r6;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r2) { block = 232; continue; }
              handler = 225;
              r7 = r8;
              if (typeof r8 === "number") { block = 178; continue; }
              r8 = r7;
              if (typeof r8 === "string") { block = 135; continue; }
              r11 = r0[0];
              r8 = r0[1];
              r9 = r8[0];
              r9 = Reflect.apply(r11, r2, [r9]);
              r9 = r9.abytes;
              r10 = r7;
              r9 = Reflect.apply(r9, r2, [r10]);
              r9 = r3.push;
              r8 = r8[0];
              r8 = Reflect.apply(r11, r2, [r8]);
              r11 = r8.numberToBytesBE;
              r8 = r10.length;
              r8 = Reflect.apply(r11, r2, [r8, r1]);
              r8 = Reflect.apply(r9, r3, [r8, r10]);
              block = 220; continue;
            case 135:
              handler = 225;
              r9 = r3.push;
              r10 = r0[0];
              r8 = r0[1];
              r8 = r8[0];
              r8 = Reflect.apply(r10, r2, [r8]);
              r10 = r8.asciiToBytes;
              r8 = r7;
              r8 = Reflect.apply(r10, r2, [r8]);
              r8 = Reflect.apply(r9, r3, [r8]);
              block = 220; continue;
            case 178:
              handler = 225;
              r9 = r3.push;
              r10 = r0[0];
              r8 = r0[1];
              r8 = r8[0];
              r8 = Reflect.apply(r10, r2, [r8]);
              r10 = r8.numberToBytesBE;
              r8 = r7;
              r8 = Reflect.apply(r10, r2, [r8, r1]);
              r8 = Reflect.apply(r9, r3, [r8]);
            case 220:
              handler = 225;
              block = 26; continue;
            case 225:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 232:
              handler = -1;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[0];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0.concatBytes;
              r0 = [];
              r14 = r0;
              r13 = r3;
              r12 = 0;
              r3 = H.append(r14, r13, r12);
              r14 = r1;
              r13 = r0;
              r12 = void 0;
              r0 = Reflect.apply(r14, r12, r13);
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

  // F21589 · getTranscripts
  function make21589(env) {
    return H.capture(function getTranscripts(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r6 = arg1;
            r12 = arg2;
            r11 = arg3;
            r10 = arg4;
            r5 = r6.toBytes;
            r8 = Reflect.apply(r5, r6, []);
            r6 = r13[1];
            r7 = r13[13];
            r9 = env.p;
            r15 = r9[0];
            r5 = r9[1];
            r14 = r5[0];
            r3 = void 0;
            r14 = Reflect.apply(r15, r3, [r14]);
            r14 = r14.concatBytes;
            r5 = r5[0];
            r5 = Reflect.apply(r15, r3, [r5]);
            r15 = r5.asciiToBytes;
            r5 = "Seed-";
            r5 = Reflect.apply(r15, r3, [r5]);
            r5 = Reflect.apply(r14, r3, [r5, r10]);
            r5 = Reflect.apply(r7, r3, [r8, r5]);
            r8 = Reflect.apply(r6, r3, [r5]);
            r5 = [];
            r6 = r12.length;
            r0 = 0;
            r4 = r0 < r6;
            r2 = 1;
            r7 = "Composite";
            if (!r4) { block = 285; continue; }
          case 134:
            r14 = r12[r0];
            r6 = r14.toBytes;
            r20 = Reflect.apply(r6, r14, []);
            r14 = r11[r0];
            r6 = r14.toBytes;
            r19 = Reflect.apply(r6, r14, []);
            r6 = r13[7];
            r14 = r13[13];
            r23 = void 0;
            r22 = r8;
            r21 = r0;
            r18 = r7;
            r15 = Reflect.apply(r14, r23, [r22, r21, r20, r19, r18]);
            r1 = r0;
            if (typeof r6 === "function") { block = 206; continue; }
            r22 = "Trying to call a non-function";
            r6 = H.invalid(r22);
          case 206:
            r14 = r13[3];
            r6 = {DST: null};
            r17 = r9[0];
            r16 = r9[1];
            r16 = r16[0];
            r16 = Reflect.apply(r17, r3, [r16]);
            r17 = r16.concatBytes;
            r16 = r9[2];
            r16 = Reflect.apply(r17, r3, [r16, r10]);
            r6.DST = r16;
            r14 = Reflect.apply(r14, r3, [r15, r6]);
            r6 = r5.push;
            r6 = Reflect.apply(r6, r5, [r14]);
            r0 = r1 + r2;
            r6 = r12.length;
            if (r0 < r6) { block = 134; continue; }
          case 285:
            return r5;
        }
      }
    }, env);
  }

  // F21590 · challengeTranscript
  function make21590(env) {
    return H.capture(function challengeTranscript(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = [];
      r3 = arg1;
      r5[0] = r3;
      r3 = arg2;
      r5[1] = r3;
      r3 = arg3;
      r5[2] = r3;
      r3 = arg4;
      r5[3] = r3;
      r3 = arg5;
      r5[4] = r3;
      r4 = r5.map;
      r1 = void 0;
      r3 = make31194(r1);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r0 = r6 === r1;
      r11 = void 0;
      if (!(r0)) {
        r11 = r5;
      }
      r10 = void 0;
      if (!(r0)) {
        r5 = r4;
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r10 = void 0;
        r0 = r2;
        if (!(r2)) {
          r10 = r5;
          r0 = r2;
        }
      }
      r9 = void 0;
      if (!(r0)) {
        r5 = r4;
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r5;
          r0 = r2;
        }
      }
      r8 = void 0;
      if (!(r0)) {
        r5 = r4;
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r5;
          r0 = r2;
        }
      }
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r5 = r3;
        r2 = r5 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r4 = r3[7];
      r6 = r3[13];
      r12 = "Challenge";
      r18 = void 0;
      r17 = r11;
      r16 = r10;
      r15 = r9;
      r14 = r8;
      r13 = r7;
      r5 = Reflect.apply(r6, r18, [r17, r16, r15, r14, r13, r12]);
      if (!(typeof r4 === "function")) {
        r17 = "Trying to call a non-function";
        r4 = H.invalid(r17);
      }
      r8 = arg6;
      r6 = env.p;
      r4 = r3[3];
      r3 = {DST: null};
      r9 = r6[0];
      r7 = r6[1];
      r7 = r7[0];
      r7 = Reflect.apply(r9, r1, [r7]);
      r7 = r7.concatBytes;
      r6 = r6[2];
      r6 = Reflect.apply(r7, r1, [r6, r8]);
      r3.DST = r6;
      r3 = Reflect.apply(r4, r1, [r5, r3]);
      return r3;
    }, env);
  }

  // F21591 · verifyProof
  function make21591(env) {
    return H.capture(function verifyProof(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r4 = env;
      r12 = arg1;
      r11 = arg2;
      r10 = arg3;
      r9 = arg4;
      r14 = arg5;
      r5 = env.p;
      r16 = r5[0];
      r5 = r5[1];
      r6 = r5[0];
      r1 = void 0;
      r6 = Reflect.apply(r16, r1, [r6]);
      r6 = r6.abytes;
      r7 = r4[4];
      r8 = r7.BYTES;
      r0 = 2;
      r0 = r0 * r8;
      r6 = Reflect.apply(r6, r1, [r14, r0]);
      r6 = r4[16];
      r25 = void 0;
      r24 = r11;
      r23 = r10;
      r22 = r9;
      r21 = r12;
      r8 = Reflect.apply(r6, r25, [r24, r23, r22, r21]);
      r17 = r4[9];
      if (!(typeof r17 === "function")) {
        r24 = "Trying to call a non-function";
        r6 = H.invalid(r24);
      }
      r6 = r5[2];
      r6 = Reflect.apply(r16, r1, [r6]);
      r6 = r6.mulAddUnsafe;
      r15 = r4[0];
      r10 = Reflect.apply(r6, r1, [r15, r10, r8]);
      if (!(typeof r17 === "function")) {
        r24 = "Trying to call a non-function";
        r6 = H.invalid(r24);
      }
      r6 = r5[2];
      r6 = Reflect.apply(r16, r1, [r6]);
      r6 = r6.mulAddUnsafe;
      r9 = Reflect.apply(r6, r1, [r15, r9, r8]);
      r8 = r14.subarray;
      r6 = r7.BYTES;
      r0 = 0;
      r6 = Reflect.apply(r8, r14, [r0, r6]);
      r13 = [];
      r13[0] = r6;
      r8 = r14.subarray;
      r6 = r7.BYTES;
      r6 = Reflect.apply(r8, r14, [r6]);
      r13[1] = r6;
      r8 = r13.map;
      r6 = make31196(r4);
      r6 = Reflect.apply(r8, r13, [r6]);
      r13 = r6;
      r8 = H.begin(r13);
      r6 = r13;
      step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
      r6 = r8;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r14;
      }
      r18 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
        r14 = r8;
        r3 = r14 === r1;
        r18 = void 0;
        r2 = r3;
        if (!(r3)) {
          r18 = r13;
          r2 = r3;
        }
      }
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r15.BASE;
      r14 = [];
      r14[0] = r8;
      r14[1] = r11;
      r13 = [];
      r13[0] = r18;
      r13[1] = r6;
      if (!(typeof r17 === "function")) {
        r24 = "Trying to call a non-function";
        r8 = H.invalid(r24);
      }
      r8 = r5[2];
      r8 = Reflect.apply(r16, r1, [r8]);
      r8 = r8.mulAddUnsafe;
      r8 = Reflect.apply(r8, r1, [r15, r14, r13]);
      r14 = [];
      r14[0] = r10;
      r14[1] = r9;
      r13 = [];
      r13[0] = r18;
      r13[1] = r6;
      if (!(typeof r17 === "function")) {
        r24 = "Trying to call a non-function";
        r17 = H.invalid(r24);
      }
      r5 = r5[2];
      r5 = Reflect.apply(r16, r1, [r5]);
      r5 = r5.mulAddUnsafe;
      r20 = Reflect.apply(r5, r1, [r15, r14, r13]);
      r4 = r4[17];
      r25 = void 0;
      r24 = r11;
      r23 = r10;
      r22 = r9;
      r21 = r8;
      r19 = r12;
      r5 = Reflect.apply(r4, r25, [r24, r23, r22, r21, r20, r19]);
      r4 = r7.eql;
      r4 = Reflect.apply(r4, r7, [r6, r5]);
      if (!(r4)) {
        r4 = globalThis;
        r6 = H.globalValue("Error");
        r5 = void 0;
        r24 = "proof verification failed";
        r25 = r5;
        r4 = Reflect.construct(r6, [r24]);
        r4 = H.isObject(r4) ? r4 : r5;
        throw r4;
      }
      return r1;
    }, env);
  }

  // F21592 · generateKeyPair
  function make21592(env) {
    return H.capture(function generateKeyPair() {
      const value = env[8];
      const value2 = value();
      const value3 = env[0];
      const get_BASE = value3.BASE;
      const get_multiply = get_BASE.multiply;
      const value4 = Reflect.apply(get_multiply, get_BASE, [value2]);
      const value5 = {secretKey: null, publicKey: null};
      const value6 = env[4];
      const get_toBytes = value6.toBytes;
      const value7 = Reflect.apply(get_toBytes, value6, [value2]);
      value5.secretKey = value7;
      const get_toBytes2 = value4.toBytes;
      const value8 = Reflect.apply(get_toBytes2, value4, []);
      value5.publicKey = value8;
      return value5;
    }, env);
  }

  // F21593 · deriveKeyPair
  function make21593(env) {
    return H.capture(function deriveKeyPair(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r13 = arg2;
            r5 = env.p;
            r7 = r5[0];
            r5 = r5[1];
            r6 = r5[0];
            r4 = void 0;
            r6 = Reflect.apply(r7, r4, [r6]);
            r8 = r6.abytes;
            r6 = "seed";
            r0 = 32;
            r6 = Reflect.apply(r8, r4, [r13, r0, r6]);
            r6 = r9[14];
            if (typeof r6 === "function") { block = 70; continue; }
            r17 = "Trying to call a non-function";
            r6 = H.invalid(r17);
          case 70:
            r6 = arg3;
            r8 = r5[0];
            r8 = Reflect.apply(r7, r4, [r8]);
            r8 = r8.abytes;
            r10 = "keyInfo";
            r8 = Reflect.apply(r8, r4, [r6, r4, r10]);
            r8 = r6.length;
            r0 = 65535;
            if (r8 > r0) { block = 376; continue; }
            r12 = arg1;
            r8 = r5[0];
            r8 = Reflect.apply(r7, r4, [r8]);
            r11 = r8.concatBytes;
            r8 = r5[0];
            r8 = Reflect.apply(r7, r4, [r8]);
            r14 = r8.asciiToBytes;
            r8 = "DeriveKeyPair";
            r8 = Reflect.apply(r14, r4, [r8]);
            r8 = Reflect.apply(r11, r4, [r8, r12]);
            r5 = r5[0];
            r5 = Reflect.apply(r7, r4, [r5]);
            r12 = r5.concatBytes;
            r5 = r9[13];
            r11 = Reflect.apply(r5, r4, [r6]);
            r5 = globalThis;
            r14 = H.globalValue("Uint8Array");
            r7 = r14.of;
            r0 = 0;
            r7 = Reflect.apply(r7, r14, [r0]);
            r7 = Reflect.apply(r12, r4, [r13, r11, r7]);
            r2 = 1;
            r3 = 255;
          case 227:
            r11 = r7.length;
            r1 = r11 - r2;
            r7[r1] = r0;
            r12 = r9[3];
            r11 = {DST: null};
            r11.DST = r8;
            r14 = Reflect.apply(r12, r4, [r7, r11]);
            r13 = r9[4];
            r11 = r13.is0;
            r11 = Reflect.apply(r11, r13, [r14]);
            r1 = r0;
            if (r11) { block = 339; continue; }
            r11 = {secretKey: null, publicKey: null};
            r12 = r13.toBytes;
            r12 = Reflect.apply(r12, r13, [r14]);
            r11.secretKey = r12;
            r12 = r9[0];
            r13 = r12.BASE;
            r12 = r13.multiply;
            r13 = Reflect.apply(r12, r13, [r14]);
            r12 = r13.toBytes;
            r12 = Reflect.apply(r12, r13, []);
            r11.publicKey = r12;
            return r11;
          case 339:
            r0 = r1 + r2;
            if (r0 <= r3) { block = 227; continue; }
            r8 = H.globalValue("Error");
            r7 = void 0;
            r17 = "Cannot derive key";
            r18 = r7;
            r5 = Reflect.construct(r8, [r17]);
            r5 = H.isObject(r5) ? r5 : r7;
            throw r5;
          case 376:
            r5 = globalThis;
            r7 = H.globalValue("Error");
            r9 = r6.length;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r6 = "\" expected Uint8Array of length <= 65535, got length=";
            r5 = "\"";
            r17 = Reflect.apply(r8, r5, [r10, r6, r9]);
            r6 = void 0;
            r18 = r6;
            r5 = Reflect.construct(r7, [r17]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F21594 · blind
  function make21594(env) {
    return H.capture(function blind(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = arguments[2];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r3, r1, [r2]);
        r5 = r2.randomBytes;
      }
      r4 = env;
      r2 = r4[14];
      if (!(typeof r2 === "function")) {
        r14 = "Trying to call a non-function";
        r2 = H.invalid(r14);
      }
      r3 = arg2;
      r6 = env.p;
      r7 = r6[0];
      r2 = r6[1];
      r2 = r2[0];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = r2.abytes;
      r7 = "input";
      r2 = Reflect.apply(r2, r1, [r3, r1, r7]);
      r2 = r3.length;
      r0 = 65535;
      if (!(r2 > r0)) {
        r2 = r4[8];
        r8 = Reflect.apply(r2, r1, [r5]);
        r2 = r4[6];
        if (!(typeof r2 === "function")) {
          r14 = "Trying to call a non-function";
          r2 = H.invalid(r14);
        }
        r10 = arg1;
        r5 = r4[2];
        r2 = {DST: null};
        r11 = r6[0];
        r9 = r6[1];
        r9 = r9[0];
        r9 = Reflect.apply(r11, r1, [r9]);
        r9 = r9.concatBytes;
        r11 = r6[0];
        r6 = r6[1];
        r6 = r6[0];
        r6 = Reflect.apply(r11, r1, [r6]);
        r11 = r6.asciiToBytes;
        r6 = "HashToGroup-";
        r6 = Reflect.apply(r11, r1, [r6]);
        r6 = Reflect.apply(r9, r1, [r6, r10]);
        r2.DST = r6;
        r5 = Reflect.apply(r5, r1, [r3, r2]);
        r6 = r5.equals;
        r2 = r4[0];
        r2 = r2.ZERO;
        r2 = Reflect.apply(r6, r5, [r2]);
        if (!(r2)) {
          r2 = r5.multiply;
          r5 = Reflect.apply(r2, r5, [r8]);
          r2 = {blind: null, blinded: null};
          r6 = r4[4];
          r4 = r6.toBytes;
          r4 = Reflect.apply(r4, r6, [r8]);
          r2.blind = r4;
          r4 = r5.toBytes;
          r4 = Reflect.apply(r4, r5, []);
          r2.blinded = r4;
          return r2;
        }
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r14 = "Input point at infinity";
        r15 = r4;
        r2 = Reflect.construct(r5, [r14]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" expected Uint8Array of length <= 65535, got length=";
      r2 = "\"";
      r14 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r3 = void 0;
      r15 = r3;
      r2 = Reflect.construct(r4, [r14]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21595 · evaluate
  function make21595(env) {
    return H.capture(function evaluate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r3 = r2[14];
      if (!(typeof r3 === "function")) {
        r14 = "Trying to call a non-function";
        r3 = H.invalid(r14);
      }
      r3 = arg3;
      r4 = env.p;
      r11 = r4[0];
      r8 = r4[1];
      r4 = r8[0];
      r1 = void 0;
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = r4.abytes;
      r7 = "input";
      r4 = Reflect.apply(r4, r1, [r3, r1, r7]);
      r4 = r3.length;
      r0 = 65535;
      if (!(r4 > r0)) {
        r6 = arg2;
        r5 = r2[4];
        r4 = r5.fromBytes;
        r6 = Reflect.apply(r4, r5, [r6]);
        r4 = r2[6];
        if (!(typeof r4 === "function")) {
          r14 = "Trying to call a non-function";
          r4 = H.invalid(r14);
        }
        r10 = arg1;
        r5 = r2[2];
        r4 = {DST: null};
        r9 = r8[0];
        r9 = Reflect.apply(r11, r1, [r9]);
        r9 = r9.concatBytes;
        r8 = r8[0];
        r8 = Reflect.apply(r11, r1, [r8]);
        r11 = r8.asciiToBytes;
        r8 = "HashToGroup-";
        r8 = Reflect.apply(r11, r1, [r8]);
        r8 = Reflect.apply(r9, r1, [r8, r10]);
        r4.DST = r8;
        r5 = Reflect.apply(r5, r1, [r3, r4]);
        r8 = r5.equals;
        r4 = r2[0];
        r4 = r4.ZERO;
        r4 = Reflect.apply(r8, r5, [r4]);
        if (!(r4)) {
          r4 = r5.multiply;
          r5 = Reflect.apply(r4, r5, [r6]);
          r4 = r5.toBytes;
          r4 = Reflect.apply(r4, r5, []);
          r2 = r2[15];
          r2 = Reflect.apply(r2, r1, [r3, r4]);
          return r2;
        }
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r14 = "Input point at infinity";
        r15 = r4;
        r2 = Reflect.construct(r5, [r14]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" expected Uint8Array of length <= 65535, got length=";
      r2 = "\"";
      r14 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r3 = void 0;
      r15 = r3;
      r2 = Reflect.construct(r4, [r14]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21596 · invertSecret
  function make21596(env) {
    return H.capture(function invertSecret(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_invertCt = value4.invertCt;
      const value5 = env[4];
      const get_ORDER = value5.ORDER;
      return get_invertCt(arg1, get_ORDER);
    }, env);
  }

  // F21597 · hashToGroup
  function make21597(env) {
    return H.capture(function hashToGroup(arg1, arg2) {
    }, env);
  }

  // F21598 · hashToScalarPrefixed
  function make21598(env) {
    return H.capture(function hashToScalarPrefixed(arg1, arg2) {
    }, env);
  }

  // F21599 · randomScalar
  function make21599(env) {
    return H.capture(function randomScalar() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arguments[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r1 = r2.randomBytes;
      }
      if (!(!(typeof r1 === "function"))) {
        r2 = env;
        r3 = env.p;
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[3];
        r4 = Reflect.apply(r5, r0, [r4]);
        r7 = r4.mapHashToField;
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[3];
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.getMinHashLength;
        r2 = r2[4];
        r4 = r2.ORDER;
        r4 = Reflect.apply(r5, r0, [r4]);
        r6 = Reflect.apply(r1, r0, [r4]);
        r5 = r2.ORDER;
        r4 = r2.isLE;
        r4 = Reflect.apply(r7, r0, [r6, r5, r4]);
        r2 = r2.isLE;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r3 = Reflect.apply(r5, r0, [r3]);
        if (!(r2)) {
          r2 = r3.bytesToNumberBE;
          r2 = Reflect.apply(r2, r0, [r4]);
        } else {
          r3 = r3.bytesToNumberLE;
          r2 = Reflect.apply(r3, r0, [r4]);
        }
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "\"rng\" expected function, got type=";
      r1 = typeof r1;
      r10 = r4 + r1;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21600 · msm
  function make21600(env) {
    return H.capture(function msm(arg1, arg2) {
    }, env);
  }

  // F21601 · inputBytes
  function make21601(env) {
    return H.capture(function inputBytes(arg1, arg2) {
    }, env);
  }

  // F21602 · hashInput
  function make21602(env) {
    return H.capture(function hashInput() {
      const value = H.rest(arguments, 0);
      const value2 = env[1];
      const value3 = env[13];
      const value4 = [];
      const value5 = H.append(value4, value, 0);
      H.own(value4, value5, "Finalize", true);
      const value6 = Reflect.apply(value3, void 0, value4);
      return value2(value6);
    }, env);
  }

  // F21603 · wirePoint
  function make21603(env) {
    return H.capture(function wirePoint(arg1, arg2) {
    }, env);
  }

  // F21604 · deriveKeyPair
  function make21604(env) {
    return H.capture(function deriveKeyPair(arg1, arg2) {
      const value = env[20];
      const value2 = env[10];
      return value(value2, arg1, arg2);
    }, env);
  }

  // F21605 · blind
  function make21605(env) {
    return H.capture(function blind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
        r4 = r1.randomBytes;
      }
      r1 = env;
      r3 = arg1;
      r2 = r1[23];
      r1 = r1[10];
      r1 = Reflect.apply(r2, r0, [r1, r3, r4]);
      return r1;
    }, env);
  }

  // F21606 · blindEvaluate
  function make21606(env) {
    return H.capture(function blindEvaluate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = env;
      r3 = r0[4];
      r2 = r3.fromBytes;
      r1 = arg1;
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = r0[22];
      if (!(typeof r1 === "function")) {
        r6 = "Trying to call a non-function";
        r1 = H.invalid(r6);
      }
      r3 = arg2;
      r4 = r0[0];
      r1 = r4.fromBytes;
      r1 = Reflect.apply(r1, r4, [r3]);
      r5 = r1.equals;
      r4 = r4.ZERO;
      r4 = Reflect.apply(r5, r1, [r4]);
      if (!(r4)) {
        r3 = r3.length;
        r0 = r0[21];
        if (!(!(r3 === r0))) {
          r0 = r1.multiply;
          r1 = Reflect.apply(r0, r1, [r2]);
          r0 = r1.toBytes;
          r0 = Reflect.apply(r0, r1, []);
          return r0;
        }
        r0 = globalThis;
        r2 = H.globalValue("RangeError");
        r1 = void 0;
        r6 = "blinded point encoding";
        r7 = r1;
        r0 = Reflect.construct(r2, [r6]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r6 = "blinded point at infinity";
      r7 = r1;
      r0 = Reflect.construct(r2, [r6]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F21607 · finalize
  function make21607(env) {
    return H.capture(function finalize(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = env;
      r3 = r2[14];
      if (!(typeof r3 === "function")) {
        r15 = "Trying to call a non-function";
        r3 = H.invalid(r15);
      }
      r3 = arg1;
      r4 = env.p;
      r10 = r4[0];
      r8 = r4[1];
      r4 = r8[0];
      r1 = void 0;
      r4 = Reflect.apply(r10, r1, [r4]);
      r4 = r4.abytes;
      r7 = "input";
      r4 = Reflect.apply(r4, r1, [r3, r1, r7]);
      r4 = r3.length;
      r0 = 65535;
      if (!(r4 > r0)) {
        r6 = arg2;
        r4 = r2[4];
        r5 = r4.fromBytes;
        r9 = Reflect.apply(r5, r4, [r6]);
        r5 = r2[22];
        if (!(typeof r5 === "function")) {
          r15 = "Trying to call a non-function";
          r5 = H.invalid(r15);
        }
        r5 = arg3;
        r11 = r2[0];
        r6 = r11.fromBytes;
        r6 = Reflect.apply(r6, r11, [r5]);
        r12 = r6.equals;
        r11 = r11.ZERO;
        r11 = Reflect.apply(r12, r6, [r11]);
        if (!(r11)) {
          r11 = r5.length;
          r5 = r2[21];
          if (!(!(r11 === r5))) {
            r5 = r6.multiply;
            r11 = r2[5];
            if (!(typeof r11 === "function")) {
              r15 = "Trying to call a non-function";
              r11 = H.invalid(r15);
            }
            r8 = r8[3];
            r8 = Reflect.apply(r10, r1, [r8]);
            r8 = r8.invertCt;
            r4 = r4.ORDER;
            r4 = Reflect.apply(r8, r1, [r9, r4]);
            r5 = Reflect.apply(r5, r6, [r4]);
            r4 = r5.toBytes;
            r4 = Reflect.apply(r4, r5, []);
            r2 = r2[15];
            r2 = Reflect.apply(r2, r1, [r3, r4]);
            return r2;
          }
          r2 = globalThis;
          r5 = H.globalValue("RangeError");
          r4 = void 0;
          r15 = "evaluated point encoding";
          r16 = r4;
          r2 = Reflect.construct(r5, [r15]);
          r2 = H.isObject(r2) ? r2 : r4;
          throw r2;
        }
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r15 = "evaluated point at infinity";
        r16 = r4;
        r2 = Reflect.construct(r5, [r15]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" expected Uint8Array of length <= 65535, got length=";
      r2 = "\"";
      r15 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r3 = void 0;
      r16 = r3;
      r2 = Reflect.construct(r4, [r15]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21608 · evaluate
  function make21608(env) {
    return H.capture(function evaluate(arg1, arg2) {
      const value = env[24];
      const value2 = env[10];
      return value(value2, arg1, arg2);
    }, env);
  }

  // F21609 · deriveKeyPair
  function make21609(env) {
    return H.capture(function deriveKeyPair(arg1, arg2) {
      const value = env[20];
      const value2 = env[11];
      return value(value2, arg1, arg2);
    }, env);
  }

  // F21610 · blind
  function make21610(env) {
    return H.capture(function blind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
        r4 = r1.randomBytes;
      }
      r1 = env;
      r3 = arg1;
      r2 = r1[23];
      r1 = r1[11];
      r1 = Reflect.apply(r2, r0, [r1, r3, r4]);
      return r1;
    }, env);
  }

  // F21611 · blindEvaluateBatch
  function make21611(env) {
    return H.capture(function blindEvaluateBatch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r8 = arguments[3];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r3, r1, [r2]);
        r8 = r2.randomBytes;
      }
      r4 = H.scope(env);
      r9 = arg3;
      r4[0] = r1;
      r2 = globalThis;
      r5 = H.globalValue("Array");
      r3 = r5.isArray;
      r3 = Reflect.apply(r3, r5, [r9]);
      if (!(r3)) {
        r6 = H.globalValue("Error");
        r5 = void 0;
        r21 = "expected array";
        r22 = r5;
        r3 = Reflect.construct(r6, [r21]);
        r3 = H.isObject(r3) ? r3 : r5;
        throw r3;
      }
      r3 = env;
      r6 = arg1;
      r10 = r3[4];
      r5 = r10.fromBytes;
      r11 = Reflect.apply(r5, r10, [r6]);
      r4[0] = r11;
      r5 = r3[22];
      if (!(typeof r5 === "function")) {
        r21 = "Trying to call a non-function";
        r5 = H.invalid(r21);
      }
      r6 = arg2;
      r5 = r3[0];
      r7 = r5.fromBytes;
      r15 = Reflect.apply(r7, r5, [r6]);
      r12 = r15.equals;
      r7 = r5.ZERO;
      r7 = Reflect.apply(r12, r15, [r7]);
      if (!(r7)) {
        r7 = r6.length;
        r6 = r3[21];
        if (!(!(r7 === r6))) {
          r7 = r9.map;
          r6 = make31197(r3);
          r12 = Reflect.apply(r7, r9, [r6]);
          r6 = r12.map;
          r4 = make31198(r4);
          r7 = Reflect.apply(r6, r12, [r4]);
          r14 = r3[11];
          r4 = r3[16];
          r22 = void 0;
          r21 = r15;
          r20 = r12;
          r19 = r7;
          r18 = r14;
          r9 = Reflect.apply(r4, r22, [r21, r20, r19, r18]);
          r4 = r3[9];
          if (!(typeof r4 === "function")) {
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          }
          r4 = env.p;
          r13 = r4[0];
          r6 = r4[1];
          r6 = r6[2];
          r6 = Reflect.apply(r13, r1, [r6]);
          r6 = r6.mulAddUnsafe;
          r13 = Reflect.apply(r6, r1, [r5, r12, r9]);
          r6 = r13.multiply;
          r19 = Reflect.apply(r6, r13, [r11]);
          r6 = r3[8];
          r9 = Reflect.apply(r6, r1, [r8]);
          r6 = r5.BASE;
          r5 = r6.multiply;
          r18 = Reflect.apply(r5, r6, [r9]);
          r5 = r13.multiply;
          r17 = Reflect.apply(r5, r13, [r9]);
          r5 = r3[17];
          r22 = void 0;
          r21 = r15;
          r20 = r13;
          r16 = r14;
          r8 = Reflect.apply(r5, r22, [r21, r20, r19, r18, r17, r16]);
          r6 = r10.sub;
          r5 = r10.mul;
          r5 = Reflect.apply(r5, r10, [r8, r11]);
          r5 = Reflect.apply(r6, r10, [r9, r5]);
          r6 = r4[0];
          r4 = r4[1];
          r4 = r4[0];
          r4 = Reflect.apply(r6, r1, [r4]);
          r4 = r4.concatBytes;
          r6 = [];
          r6[0] = r8;
          r6[1] = r5;
          r5 = r6.map;
          r3 = make31195(r3);
          r20 = Reflect.apply(r5, r6, [r3]);
          r3 = [];
          r19 = 0;
          r21 = r3;
          r0 = H.append(r21, r20, r19);
          r21 = r4;
          r20 = r3;
          r19 = void 0;
          r4 = Reflect.apply(r21, r19, r20);
          r3 = {evaluated: null, proof: null};
          r6 = r7.map;
          r5 = make31199(r1);
          r5 = Reflect.apply(r6, r7, [r5]);
          r3.evaluated = r5;
          r3.proof = r4;
          return r3;
        }
        r5 = H.globalValue("RangeError");
        r4 = void 0;
        r21 = "public key point encoding";
        r22 = r4;
        r3 = Reflect.construct(r5, [r21]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r4 = H.globalValue("Error");
      r3 = void 0;
      r21 = "public key point at infinity";
      r22 = r3;
      r2 = Reflect.construct(r4, [r21]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21612 · blindEvaluate
  function make21612(env) {
    return H.capture(function blindEvaluate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arguments[3];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
        r6 = r1.randomBytes;
      }
      r5 = H.thisArg(this);
      r11 = arg1;
      r10 = arg2;
      r7 = arg3;
      r2 = r5.blindEvaluateBatch;
      r1 = [];
      r1[0] = r7;
      r12 = r5;
      r9 = r1;
      r8 = r6;
      r2 = Reflect.apply(r2, r12, [r11, r10, r9, r8]);
      r1 = {evaluated: null, proof: null};
      r3 = r2.evaluated;
      r3 = r3[0];
      r1.evaluated = r3;
      r2 = r2.proof;
      r1.proof = r2;
      return r1;
    }, env);
  }

  // F21613 · finalizeBatch
  function make21613(env) {
    return H.capture(function finalizeBatch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.isArray;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r5 = H.globalValue("Error");
        r3 = void 0;
        r14 = "expected array";
        r15 = r3;
        r2 = Reflect.construct(r5, [r14]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r3 = env;
      r2 = r3[22];
      if (!(typeof r2 === "function")) {
        r14 = "Trying to call a non-function";
        r2 = H.invalid(r14);
      }
      r2 = arg2;
      r5 = r3[0];
      r6 = r5.fromBytes;
      r9 = Reflect.apply(r6, r5, [r2]);
      r6 = r9.equals;
      r5 = r5.ZERO;
      r5 = Reflect.apply(r6, r9, [r5]);
      if (!(r5)) {
        r5 = r2.length;
        r2 = r3[21];
        if (!(!(r5 === r2))) {
          r2 = H.scope(env);
          r10 = arg3;
          r6 = r4.map;
          r5 = make31200(r3);
          r12 = Reflect.apply(r6, r4, [r5]);
          r6 = r4.map;
          r5 = make31201(r3);
          r6 = Reflect.apply(r6, r4, [r5]);
          r2[0] = r6;
          r5 = r3[18];
          r14 = r3[11];
          r15 = void 0;
          r13 = r9;
          r11 = r6;
          r0 = Reflect.apply(r5, r15, [r14, r13, r12, r11, r10]);
          r3 = r4.map;
          r2 = make31202(r2);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
        r4 = H.globalValue("RangeError");
        r3 = void 0;
        r14 = "public key point encoding";
        r15 = r3;
        r2 = Reflect.construct(r4, [r14]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r3 = H.globalValue("Error");
      r2 = void 0;
      r14 = "public key point at infinity";
      r15 = r2;
      r1 = Reflect.construct(r3, [r14]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21614 · finalize
  function make21614(env) {
    return H.capture(function finalize(arg1, arg2, arg3, arg4, arg5, arg6) {
      const value = H.thisArg(this);
      const get_finalizeBatch = value.finalizeBatch;
      const value2 = {input: null, blind: null, evaluated: null, blinded: null};
      value2.input = arg1;
      value2.blind = arg2;
      value2.evaluated = arg3;
      value2.blinded = arg4;
      const value3 = [];
      value3[0] = value2;
      const value4 = Reflect.apply(get_finalizeBatch, value, [value3, arg5, arg6]);
      return value4[0];
    }, env);
  }

  // F21615 · evaluate
  function make21615(env) {
    return H.capture(function evaluate(arg1, arg2) {
      const value = env[24];
      const value2 = env[11];
      return value(value2, arg1, arg2);
    }, env);
  }

  // F21616 · poprf
  function make21616(env) {
    return H.capture(function poprf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = env;
      r6 = H.scope(env);
      r3 = arg1;
      r6[0] = r3;
      r8 = env.p;
      r11 = r8[0];
      r10 = r8[1];
      r2 = r10[0];
      r1 = void 0;
      r2 = Reflect.apply(r11, r1, [r2]);
      r2 = r2.copyBytes;
      r4 = r9[14];
      if (!(typeof r4 === "function")) {
        r15 = "Trying to call a non-function";
        r4 = H.invalid(r15);
      }
      r4 = r10[0];
      r4 = Reflect.apply(r11, r1, [r4]);
      r4 = r4.abytes;
      r7 = "info";
      r4 = Reflect.apply(r4, r1, [r3, r1, r7]);
      r4 = r3.length;
      r0 = 65535;
      if (!(r4 > r0)) {
        r12 = Reflect.apply(r2, r1, [r3]);
        r6[0] = r12;
        r2 = r9[7];
        r5 = r9[13];
        r4 = "Info";
        r5 = Reflect.apply(r5, r1, [r4, r12]);
        r12 = r9[12];
        if (!(typeof r2 === "function")) {
          r15 = "Trying to call a non-function";
          r2 = H.invalid(r15);
        }
        r4 = r9[3];
        r2 = {DST: null};
        r10 = r10[0];
        r10 = Reflect.apply(r11, r1, [r10]);
        r11 = r10.concatBytes;
        r10 = r8[2];
        r10 = Reflect.apply(r11, r1, [r10, r12]);
        r2.DST = r10;
        r5 = Reflect.apply(r4, r1, [r5, r2]);
        r6[1] = r5;
        r2 = r9[0];
        r4 = r2.BASE;
        r2 = r4.multiply;
        r2 = Reflect.apply(r2, r4, [r5]);
        r6[2] = r2;
        r2 = globalThis;
        r5 = H.globalValue("Object");
        r4 = r5.freeze;
        r2 = {generateKeyPair: null, deriveKeyPair: null, blind: null, blindEvaluateBatch: null, blindEvaluate: null, finalizeBatch: null, finalize: null, evaluate: null};
        r10 = r9[19];
        r2.generateKeyPair = r10;
        r9 = make31203(r9);
        r2.deriveKeyPair = r9;
        r9 = make31204(r6);
        r2.blind = r9;
        r9 = make31205(r6);
        r2.blindEvaluateBatch = r9;
        r8 = make31206(r8);
        r2.blindEvaluate = r8;
        r8 = make31207(r6);
        r2.finalizeBatch = r8;
        r8 = make31208(r1);
        r2.finalize = r8;
        r6 = make31209(r6);
        r2.evaluate = r6;
        r2 = Reflect.apply(r4, r5, [r2]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" expected Uint8Array of length <= 65535, got length=";
      r2 = "\"";
      r15 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r3 = void 0;
      r16 = r3;
      r2 = Reflect.construct(r4, [r15]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F31194
  function make31194(env) {
    return H.capture(function fn31194(arg1) {
      const get_toBytes = arg1.toBytes;
      return Reflect.apply(get_toBytes, arg1, []);
    }, env);
  }

  // F31195
  function make31195(env) {
    return H.capture(function fn31195(arg1) {
      const value = env[4];
      const get_toBytes = value.toBytes;
      return Reflect.apply(get_toBytes, value, [arg1]);
    }, env);
  }

  // F31196
  function make31196(env) {
    return H.capture(function fn31196(arg1) {
      const value = env[4];
      const get_fromBytes = value.fromBytes;
      return Reflect.apply(get_fromBytes, value, [arg1]);
    }, env);
  }

  // F31197
  function make31197(env) {
    return H.capture(function fn31197(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[22];
      if (!(typeof r0 === "function")) {
        r5 = "Trying to call a non-function";
        r0 = H.invalid(r5);
      }
      r2 = arg1;
      r3 = r1[0];
      r0 = r3.fromBytes;
      r0 = Reflect.apply(r0, r3, [r2]);
      r4 = r0.equals;
      r3 = r3.ZERO;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r2 = r2.length;
        r1 = r1[21];
        if (!(!(r2 === r1))) {
          return r0;
        }
        r0 = globalThis;
        r2 = H.globalValue("RangeError");
        r1 = void 0;
        r5 = "blinded point encoding";
        r6 = r1;
        r0 = Reflect.construct(r2, [r5]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r5 = "blinded point at infinity";
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F31198
  function make31198(env) {
    return H.capture(function fn31198(arg1) {
      const get_multiply = arg1.multiply;
      const value = env[0];
      return Reflect.apply(get_multiply, arg1, [value]);
    }, env);
  }

  // F31199
  function make31199(env) {
    return H.capture(function fn31199(arg1) {
      const get_toBytes = arg1.toBytes;
      return Reflect.apply(get_toBytes, arg1, []);
    }, env);
  }

  // F31200
  function make31200(env) {
    return H.capture(function fn31200(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[22];
      r2 = arg1;
      r2 = r2.blinded;
      if (!(typeof r0 === "function")) {
        r5 = "Trying to call a non-function";
        r0 = H.invalid(r5);
      }
      r3 = r1[0];
      r0 = r3.fromBytes;
      r0 = Reflect.apply(r0, r3, [r2]);
      r4 = r0.equals;
      r3 = r3.ZERO;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r2 = r2.length;
        r1 = r1[21];
        if (!(!(r2 === r1))) {
          return r0;
        }
        r0 = globalThis;
        r2 = H.globalValue("RangeError");
        r1 = void 0;
        r5 = "blinded point encoding";
        r6 = r1;
        r0 = Reflect.construct(r2, [r5]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r5 = "blinded point at infinity";
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F31201
  function make31201(env) {
    return H.capture(function fn31201(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[22];
      r2 = arg1;
      r2 = r2.evaluated;
      if (!(typeof r0 === "function")) {
        r5 = "Trying to call a non-function";
        r0 = H.invalid(r5);
      }
      r3 = r1[0];
      r0 = r3.fromBytes;
      r0 = Reflect.apply(r0, r3, [r2]);
      r4 = r0.equals;
      r3 = r3.ZERO;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r2 = r2.length;
        r1 = r1[21];
        if (!(!(r2 === r1))) {
          return r0;
        }
        r0 = globalThis;
        r2 = H.globalValue("RangeError");
        r1 = void 0;
        r5 = "evaluated point encoding";
        r6 = r1;
        r0 = Reflect.construct(r2, [r5]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r5 = "evaluated point at infinity";
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F31202
  function make31202(env) {
    return H.capture(function fn31202(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = arg1;
      r2 = env.p;
      r4 = r2[14];
      r3 = r9.input;
      if (!(typeof r4 === "function")) {
        r14 = "Trying to call a non-function";
        r4 = H.invalid(r14);
      }
      r4 = r2.p;
      r10 = r4[0];
      r8 = r4[1];
      r4 = r8[0];
      r1 = void 0;
      r4 = Reflect.apply(r10, r1, [r4]);
      r4 = r4.abytes;
      r7 = "input";
      r4 = Reflect.apply(r4, r1, [r3, r1, r7]);
      r4 = r3.length;
      r0 = 65535;
      if (!(r4 > r0)) {
        r5 = env;
        r6 = arg2;
        r4 = r2[4];
        r11 = r4.fromBytes;
        r9 = r9.blind;
        r9 = Reflect.apply(r11, r4, [r9]);
        r5 = r5[0];
        r6 = r5[r6];
        r5 = r6.multiply;
        r11 = r2[5];
        if (!(typeof r11 === "function")) {
          r14 = "Trying to call a non-function";
          r11 = H.invalid(r14);
        }
        r8 = r8[3];
        r8 = Reflect.apply(r10, r1, [r8]);
        r8 = r8.invertCt;
        r4 = r4.ORDER;
        r4 = Reflect.apply(r8, r1, [r9, r4]);
        r5 = Reflect.apply(r5, r6, [r4]);
        r4 = r5.toBytes;
        r4 = Reflect.apply(r4, r5, []);
        r2 = r2[15];
        r2 = Reflect.apply(r2, r1, [r3, r4]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" expected Uint8Array of length <= 65535, got length=";
      r2 = "\"";
      r14 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r3 = void 0;
      r15 = r3;
      r2 = Reflect.construct(r4, [r14]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F31203 · deriveKeyPair
  function make31203(env) {
    return H.capture(function deriveKeyPair(arg1, arg2) {
      const value = env[20];
      const value2 = env[12];
      return value(value2, arg1, arg2);
    }, env);
  }

  // F31204 · blind
  function make31204(env) {
    return H.capture(function blind(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = arguments[2];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r2 = env.p.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r3, r1, [r2]);
        r8 = r2.randomBytes;
      }
      r4 = env.p;
      r2 = r4[14];
      if (!(typeof r2 === "function")) {
        r16 = "Trying to call a non-function";
        r2 = H.invalid(r16);
      }
      r3 = arg1;
      r10 = r4.p;
      r5 = r10[0];
      r2 = r10[1];
      r2 = r2[0];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.abytes;
      r7 = "input";
      r2 = Reflect.apply(r2, r1, [r3, r1, r7]);
      r2 = r3.length;
      r0 = 65535;
      if (!(r2 > r0)) {
        r2 = r4[22];
        if (!(typeof r2 === "function")) {
          r16 = "Trying to call a non-function";
          r2 = H.invalid(r16);
        }
        r5 = arg2;
        r2 = r4[0];
        r6 = r2.fromBytes;
        r9 = Reflect.apply(r6, r2, [r5]);
        r11 = r9.equals;
        r6 = r2.ZERO;
        r6 = Reflect.apply(r11, r9, [r6]);
        if (!(r6)) {
          r6 = r5.length;
          r5 = r4[21];
          if (!(!(r6 === r5))) {
            r5 = env;
            r6 = r5[2];
            r5 = r6.add;
            r5 = Reflect.apply(r5, r6, [r9]);
            r9 = r5.equals;
            r6 = r2.ZERO;
            r6 = Reflect.apply(r9, r5, [r6]);
            if (!(r6)) {
              r6 = r4[8];
              r9 = Reflect.apply(r6, r1, [r8]);
              r6 = r4[6];
              r12 = r4[12];
              if (!(typeof r6 === "function")) {
                r16 = "Trying to call a non-function";
                r6 = H.invalid(r16);
              }
              r8 = r4[2];
              r6 = {DST: null};
              r13 = r10[0];
              r11 = r10[1];
              r11 = r11[0];
              r11 = Reflect.apply(r13, r1, [r11]);
              r11 = r11.concatBytes;
              r13 = r10[0];
              r10 = r10[1];
              r10 = r10[0];
              r10 = Reflect.apply(r13, r1, [r10]);
              r13 = r10.asciiToBytes;
              r10 = "HashToGroup-";
              r10 = Reflect.apply(r13, r1, [r10]);
              r10 = Reflect.apply(r11, r1, [r10, r12]);
              r6.DST = r10;
              r6 = Reflect.apply(r8, r1, [r3, r6]);
              r8 = r6.equals;
              r2 = r2.ZERO;
              r2 = Reflect.apply(r8, r6, [r2]);
              if (!(r2)) {
                r2 = r6.multiply;
                r6 = Reflect.apply(r2, r6, [r9]);
                r2 = {blind: null, blinded: null, tweakedKey: null};
                r8 = r4[4];
                r4 = r8.toBytes;
                r4 = Reflect.apply(r4, r8, [r9]);
                r2.blind = r4;
                r4 = r6.toBytes;
                r4 = Reflect.apply(r4, r6, []);
                r2.blinded = r4;
                r4 = r5.toBytes;
                r4 = Reflect.apply(r4, r5, []);
                r2.tweakedKey = r4;
                return r2;
              }
              r2 = globalThis;
              r5 = H.globalValue("Error");
              r4 = void 0;
              r16 = "Input point at infinity";
              r17 = r4;
              r2 = Reflect.construct(r5, [r16]);
              r2 = H.isObject(r2) ? r2 : r4;
              throw r2;
            }
            r2 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r16 = "tweakedKey point at infinity";
            r17 = r4;
            r2 = Reflect.construct(r5, [r16]);
            r2 = H.isObject(r2) ? r2 : r4;
            throw r2;
          }
          r2 = globalThis;
          r5 = H.globalValue("RangeError");
          r4 = void 0;
          r16 = "public key point encoding";
          r17 = r4;
          r2 = Reflect.construct(r5, [r16]);
          r2 = H.isObject(r2) ? r2 : r4;
          throw r2;
        }
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r16 = "public key point at infinity";
        r17 = r4;
        r2 = Reflect.construct(r5, [r16]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" expected Uint8Array of length <= 65535, got length=";
      r2 = "\"";
      r16 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r3 = void 0;
      r17 = r3;
      r2 = Reflect.construct(r4, [r16]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F31205 · blindEvaluateBatch
  function make31205(env) {
    return H.capture(function blindEvaluateBatch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r7 = arguments[2];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r2 = env.p.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r3, r1, [r2]);
        r7 = r2.randomBytes;
      }
      r2 = env.p;
      r4 = H.scope(r2);
      r8 = arg2;
      r4[0] = r1;
      r3 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r5 = Reflect.apply(r5, r6, [r8]);
      if (!(r5)) {
        r6 = H.globalValue("Error");
        r5 = void 0;
        r20 = "expected array";
        r21 = r5;
        r3 = Reflect.construct(r6, [r20]);
        r3 = H.isObject(r3) ? r3 : r5;
        throw r3;
      }
      r3 = env;
      r6 = arg1;
      r9 = r2[4];
      r5 = r9.fromBytes;
      r6 = Reflect.apply(r5, r9, [r6]);
      r5 = r9.add;
      r3 = r3[1];
      r10 = Reflect.apply(r5, r9, [r6, r3]);
      r3 = r2[5];
      if (!(typeof r3 === "function")) {
        r20 = "Trying to call a non-function";
        r3 = H.invalid(r20);
      }
      r3 = r2.p;
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[3];
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.invertCt;
      r5 = r9.ORDER;
      r5 = Reflect.apply(r6, r1, [r10, r5]);
      r4[0] = r5;
      r6 = r8.map;
      r5 = make36263(r2);
      r8 = Reflect.apply(r6, r8, [r5]);
      r5 = r8.map;
      r4 = make36264(r4);
      r6 = Reflect.apply(r5, r8, [r4]);
      r4 = r2[0];
      r11 = r4.BASE;
      r5 = r11.multiply;
      r14 = Reflect.apply(r5, r11, [r10]);
      r13 = r2[12];
      r5 = r2[16];
      r21 = void 0;
      r20 = r14;
      r19 = r6;
      r18 = r8;
      r17 = r13;
      r8 = Reflect.apply(r5, r21, [r20, r19, r18, r17]);
      r5 = r2[9];
      if (!(typeof r5 === "function")) {
        r20 = "Trying to call a non-function";
        r5 = H.invalid(r20);
      }
      r11 = r3[0];
      r5 = r3[1];
      r5 = r5[2];
      r5 = Reflect.apply(r11, r1, [r5]);
      r5 = r5.mulAddUnsafe;
      r12 = Reflect.apply(r5, r1, [r4, r6, r8]);
      r5 = r12.multiply;
      r18 = Reflect.apply(r5, r12, [r10]);
      r5 = r2[8];
      r8 = Reflect.apply(r5, r1, [r7]);
      r5 = r4.BASE;
      r4 = r5.multiply;
      r17 = Reflect.apply(r4, r5, [r8]);
      r4 = r12.multiply;
      r16 = Reflect.apply(r4, r12, [r8]);
      r4 = r2[17];
      r21 = void 0;
      r20 = r14;
      r19 = r12;
      r15 = r13;
      r7 = Reflect.apply(r4, r21, [r20, r19, r18, r17, r16, r15]);
      r5 = r9.sub;
      r4 = r9.mul;
      r4 = Reflect.apply(r4, r9, [r7, r10]);
      r4 = Reflect.apply(r5, r9, [r8, r4]);
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.concatBytes;
      r5 = [];
      r5[0] = r7;
      r5[1] = r4;
      r4 = r5.map;
      r2 = make31195(r2);
      r19 = Reflect.apply(r4, r5, [r2]);
      r2 = [];
      r18 = 0;
      r20 = r2;
      r0 = H.append(r20, r19, r18);
      r20 = r3;
      r19 = r2;
      r18 = void 0;
      r3 = Reflect.apply(r20, r18, r19);
      r2 = {evaluated: null, proof: null};
      r5 = r6.map;
      r4 = make36265(r1);
      r4 = Reflect.apply(r5, r6, [r4]);
      r2.evaluated = r4;
      r2.proof = r3;
      return r2;
    }, env);
  }

  // F31206 · blindEvaluate
  function make31206(env) {
    return H.capture(function blindEvaluate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arguments[2];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
        r5 = r1.randomBytes;
      }
      r4 = H.thisArg(this);
      r3 = arg1;
      r6 = arg2;
      r2 = r4.blindEvaluateBatch;
      r1 = [];
      r1[0] = r6;
      r2 = Reflect.apply(r2, r4, [r3, r1, r5]);
      r1 = {evaluated: null, proof: null};
      r3 = r2.evaluated;
      r3 = r3[0];
      r1.evaluated = r3;
      r2 = r2.proof;
      r1.proof = r2;
      return r1;
    }, env);
  }

  // F31207 · finalizeBatch
  function make31207(env) {
    return H.capture(function finalizeBatch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r2 = r3.isArray;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r5 = H.globalValue("Error");
        r3 = void 0;
        r16 = "expected array";
        r17 = r3;
        r2 = Reflect.construct(r5, [r16]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = H.scope(env);
      r6 = r4.map;
      r3 = env.p;
      r5 = make36266(r3);
      r5 = Reflect.apply(r6, r4, [r5]);
      r2[0] = r5;
      r6 = r4.map;
      r5 = make36267(r3);
      r9 = Reflect.apply(r6, r4, [r5]);
      r2[1] = r9;
      r8 = r3[18];
      r7 = r3[12];
      r5 = r3[22];
      if (!(typeof r5 === "function")) {
        r16 = "Trying to call a non-function";
        r5 = H.invalid(r16);
      }
      r5 = arg3;
      r10 = r3[0];
      r6 = r10.fromBytes;
      r6 = Reflect.apply(r6, r10, [r5]);
      r11 = r6.equals;
      r10 = r10.ZERO;
      r10 = Reflect.apply(r11, r6, [r10]);
      if (!(r10)) {
        r10 = r5.length;
        r5 = r3[21];
        if (!(!(r10 === r5))) {
          r12 = arg2;
          r10 = r4.map;
          r3 = make36268(r3);
          r13 = Reflect.apply(r10, r4, [r3]);
          r17 = void 0;
          r16 = r7;
          r15 = r6;
          r14 = r9;
          r0 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
          r3 = r4.map;
          r2 = make36269(r2);
          r2 = Reflect.apply(r3, r4, [r2]);
          return r2;
        }
        r4 = H.globalValue("RangeError");
        r3 = void 0;
        r16 = "tweakedKey point encoding";
        r17 = r3;
        r2 = Reflect.construct(r4, [r16]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r3 = H.globalValue("Error");
      r2 = void 0;
      r16 = "tweakedKey point at infinity";
      r17 = r2;
      r1 = Reflect.construct(r3, [r16]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31208 · finalize
  function make31208(env) {
    return H.capture(function finalize(arg1, arg2, arg3, arg4, arg5, arg6) {
      const value = H.thisArg(this);
      const get_finalizeBatch = value.finalizeBatch;
      const value2 = {input: null, blind: null, evaluated: null, blinded: null};
      value2.input = arg1;
      value2.blind = arg2;
      value2.evaluated = arg3;
      value2.blinded = arg4;
      const value3 = [];
      value3[0] = value2;
      const value4 = Reflect.apply(get_finalizeBatch, value, [value3, arg5, arg6]);
      return value4[0];
    }, env);
  }

  // F31209 · evaluate
  function make31209(env) {
    return H.capture(function evaluate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r4 = env.p;
      r2 = r4[14];
      if (!(typeof r2 === "function")) {
        r17 = "Trying to call a non-function";
        r2 = H.invalid(r17);
      }
      r3 = arg2;
      r2 = r4.p;
      r10 = r2[0];
      r6 = r2[1];
      r2 = r6[0];
      r1 = void 0;
      r2 = Reflect.apply(r10, r1, [r2]);
      r2 = r2.abytes;
      r7 = "input";
      r2 = Reflect.apply(r2, r1, [r3, r1, r7]);
      r2 = r3.length;
      r0 = 65535;
      if (!(r2 > r0)) {
        r8 = arg1;
        r5 = r4[4];
        r2 = r5.fromBytes;
        r12 = Reflect.apply(r2, r5, [r8]);
        r2 = r4[6];
        r13 = r4[12];
        if (!(typeof r2 === "function")) {
          r17 = "Trying to call a non-function";
          r2 = H.invalid(r17);
        }
        r8 = r4[2];
        r2 = {DST: null};
        r9 = r6[0];
        r9 = Reflect.apply(r10, r1, [r9]);
        r11 = r9.concatBytes;
        r9 = r6[0];
        r9 = Reflect.apply(r10, r1, [r9]);
        r14 = r9.asciiToBytes;
        r9 = "HashToGroup-";
        r9 = Reflect.apply(r14, r1, [r9]);
        r9 = Reflect.apply(r11, r1, [r9, r13]);
        r2.DST = r9;
        r8 = Reflect.apply(r8, r1, [r3, r2]);
        r9 = r8.equals;
        r2 = r4[0];
        r2 = r2.ZERO;
        r2 = Reflect.apply(r9, r8, [r2]);
        if (!(r2)) {
          r2 = env;
          r11 = r5.add;
          r9 = r2[1];
          r9 = Reflect.apply(r11, r5, [r12, r9]);
          r11 = r4[5];
          if (!(typeof r11 === "function")) {
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          }
          r6 = r6[3];
          r6 = Reflect.apply(r10, r1, [r6]);
          r6 = r6.invertCt;
          r5 = r5.ORDER;
          r6 = Reflect.apply(r6, r1, [r9, r5]);
          r5 = r8.multiply;
          r6 = Reflect.apply(r5, r8, [r6]);
          r5 = r6.toBytes;
          r5 = Reflect.apply(r5, r6, []);
          r4 = r4[15];
          r2 = r2[0];
          r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
          return r2;
        }
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r17 = "Input point at infinity";
        r18 = r4;
        r2 = Reflect.construct(r5, [r17]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" expected Uint8Array of length <= 65535, got length=";
      r2 = "\"";
      r17 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r3 = void 0;
      r18 = r3;
      r2 = Reflect.construct(r4, [r17]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F36263
  function make36263(env) {
    return H.capture(function fn36263(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[22];
      if (!(typeof r0 === "function")) {
        r5 = "Trying to call a non-function";
        r0 = H.invalid(r5);
      }
      r2 = arg1;
      r3 = r1[0];
      r0 = r3.fromBytes;
      r0 = Reflect.apply(r0, r3, [r2]);
      r4 = r0.equals;
      r3 = r3.ZERO;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r2 = r2.length;
        r1 = r1[21];
        if (!(!(r2 === r1))) {
          return r0;
        }
        r0 = globalThis;
        r2 = H.globalValue("RangeError");
        r1 = void 0;
        r5 = "blinded point encoding";
        r6 = r1;
        r0 = Reflect.construct(r2, [r5]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r5 = "blinded point at infinity";
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F36264
  function make36264(env) {
    return H.capture(function fn36264(arg1) {
      const get_multiply = arg1.multiply;
      const value = env[0];
      return Reflect.apply(get_multiply, arg1, [value]);
    }, env);
  }

  // F36265
  function make36265(env) {
    return H.capture(function fn36265(arg1) {
      const get_toBytes = arg1.toBytes;
      return Reflect.apply(get_toBytes, arg1, []);
    }, env);
  }

  // F36266
  function make36266(env) {
    return H.capture(function fn36266(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r2 = r2[14];
      r3 = arg1;
      r3 = r3.input;
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.abytes;
      r7 = "input";
      r2 = Reflect.apply(r2, r1, [r3, r1, r7]);
      r2 = r3.length;
      r0 = 65535;
      if (!(r2 > r0)) {
        return r3;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r6 = r3.length;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r3 = "\" expected Uint8Array of length <= 65535, got length=";
      r2 = "\"";
      r10 = Reflect.apply(r5, r2, [r7, r3, r6]);
      r3 = void 0;
      r11 = r3;
      r2 = Reflect.construct(r4, [r10]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F36267
  function make36267(env) {
    return H.capture(function fn36267(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[22];
      r2 = arg1;
      r2 = r2.evaluated;
      if (!(typeof r0 === "function")) {
        r5 = "Trying to call a non-function";
        r0 = H.invalid(r5);
      }
      r3 = r1[0];
      r0 = r3.fromBytes;
      r0 = Reflect.apply(r0, r3, [r2]);
      r4 = r0.equals;
      r3 = r3.ZERO;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r2 = r2.length;
        r1 = r1[21];
        if (!(!(r2 === r1))) {
          return r0;
        }
        r0 = globalThis;
        r2 = H.globalValue("RangeError");
        r1 = void 0;
        r5 = "evaluated point encoding";
        r6 = r1;
        r0 = Reflect.construct(r2, [r5]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r5 = "evaluated point at infinity";
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F36268
  function make36268(env) {
    return H.capture(function fn36268(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[22];
      r2 = arg1;
      r2 = r2.blinded;
      if (!(typeof r0 === "function")) {
        r5 = "Trying to call a non-function";
        r0 = H.invalid(r5);
      }
      r3 = r1[0];
      r0 = r3.fromBytes;
      r0 = Reflect.apply(r0, r3, [r2]);
      r4 = r0.equals;
      r3 = r3.ZERO;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r2 = r2.length;
        r1 = r1[21];
        if (!(!(r2 === r1))) {
          return r0;
        }
        r0 = globalThis;
        r2 = H.globalValue("RangeError");
        r1 = void 0;
        r5 = "blinded point encoding";
        r6 = r1;
        r0 = Reflect.construct(r2, [r5]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r5 = "blinded point at infinity";
      r6 = r1;
      r0 = Reflect.construct(r2, [r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F36269
  function make36269(env) {
    return H.capture(function fn36269(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r2 = arg2;
      r3 = env.p.p;
      r4 = r3[4];
      r6 = r4.fromBytes;
      r5 = arg1;
      r5 = r5.blind;
      r8 = Reflect.apply(r6, r4, [r5]);
      r5 = r1[1];
      r6 = r5[r2];
      r5 = r6.multiply;
      r7 = r3[5];
      if (!(typeof r7 === "function")) {
        r12 = "Trying to call a non-function";
        r7 = H.invalid(r12);
      }
      r7 = r3.p;
      r9 = r7[0];
      r7 = r7[1];
      r7 = r7[3];
      r0 = void 0;
      r7 = Reflect.apply(r9, r0, [r7]);
      r7 = r7.invertCt;
      r4 = r4.ORDER;
      r4 = Reflect.apply(r7, r0, [r8, r4]);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.toBytes;
      r4 = Reflect.apply(r4, r5, []);
      r3 = r3[15];
      r1 = r1[0];
      r2 = r1[r2];
      r1 = env.p;
      r1 = r1[0];
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  return make1157(void 0);
};

// Metro 2937 · isReadAloudWav
module.exports = function(H) {
  // F2938
  function make2938(env) {
    return H.capture(function module2937(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.READ_ALOUD_MAX_CHARS = void 0;
      exports.READ_ALOUD_PCM = void 0;
      exports.isReadAloudWav = make18882(scope);
      exports.normalizeReadAloudCapabilities = make18879(void 0);
      exports.readAloudFailureOf = make18881(void 0);
      exports.splitForSpeech = make18880(scope);
      exports.READ_ALOUD_MAX_CHARS = 2000;
      scope[0] = 2000;
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value2 = {rate: 24000, bits: 16, channels: 1};
      const value3 = Reflect.apply(get_freeze, global_Object2, [value2]);
      exports.READ_ALOUD_PCM = value3;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F18879 · normalizeReadAloudCapabilities
  function make18879(env) {
    return H.capture(function normalizeReadAloudCapabilities(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r2 = globalThis;
          r4 = H.globalValue("Array");
          r1 = r4.isArray;
          r1 = Reflect.apply(r1, r4, [r3]);
          if (!(r1)) {
            r1 = r3.available;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r2 = r3.voices;
            r2 = Reflect.apply(r4, r5, [r2]);
            if (!(r2)) {
              r2 = [];
            } else {
              r6 = r3.voices;
              r5 = r6.filter;
              r0 = void 0;
              r4 = make29753(r0);
              r2 = Reflect.apply(r5, r6, [r4]);
            }
            r5 = r3.reason;
            r4 = void 0;
            if (!(!(typeof r5 === "string"))) {
              r5 = r3.reason;
              r4 = void 0;
              if (r5) {
                r4 = r3.reason;
              }
            }
            r0 = true;
            r0 = r1 === r0;
            r1 = {available: null, voices: null};
            r1.available = r0;
            r1.voices = r2;
            if (!(r4)) {
              r2 = {};
            } else {
              r3 = {reason: null};
              r3.reason = r4;
              r2 = r3;
            }
            r8 = r1;
            r7 = r2;
            r2 = H.spread(r8, r7);
            return r1;
          }
        }
      }
      r1 = {available: false, voices: null, reason: "bad-capabilities"};
      r2 = [];
      r1.voices = r2;
      return r1;
    }, env);
  }

  // F18880 · splitForSpeech
  function make18880(env) {
    return H.capture(function splitForSpeech(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r9 = arguments[1];
            r6 = void 0;
            if (!(r9 === r6)) { block = 16; continue; }
            r9 = r7[0];
          case 16:
            r10 = arg1;
            if (!(typeof r10 === "string")) { block = 327; continue; }
            r8 = r10.trim;
            r8 = Reflect.apply(r8, r10, []);
            if (r8) { block = 45; continue; }
            r10 = [];
            return r10;
          case 45:
            r10 = globalThis;
            r11 = H.globalValue("Number");
            r10 = r11.isInteger;
            r10 = Reflect.apply(r10, r11, [r9]);
            if (!r10) { block = 76; continue; }
            r3 = 0;
            r13 = r9;
            if (r13 > r3) { block = 80; continue; }
          case 76:
            r13 = r7[0];
          case 80:
            r7 = r8.length;
            if (r7 <= r13) { block = 317; continue; }
            r7 = [];
            r12 = new RegExp("[。！？；\\n.!?;]", "");
            r9 = r8.length;
            r4 = 0;
            r2 = 1;
            r3 = -1;
            r11 = r8;
            r10 = r11;
            if (!(r9 > r13)) { block = 281; continue; }
          case 139:
            r14 = r11.slice;
            r9 = r13 + r2;
            r14 = Reflect.apply(r14, r11, [r4, r9]);
            r9 = r14.length;
            r0 = r9 - r2;
            r15 = r11;
            r9 = r3;
            if (!(r4 <= r0)) { block = 210; continue; }
          case 173:
            r17 = r12.test;
            r16 = r14[r0];
            r16 = Reflect.apply(r17, r12, [r16]);
            r1 = r0;
            if (r16) { block = 206; continue; }
            r0 = r1 - r2;
            r9 = r3;
            if (r4 <= r0) { block = 173; continue; }
            block = 210; continue;
          case 206:
            r9 = r1 + r2;
          case 210:
            if (!(r9 <= r4)) { block = 217; continue; }
            r9 = r13;
          case 217:
            r14 = r15.slice;
            r16 = Reflect.apply(r14, r15, [r4, r9]);
            r14 = r16.trim;
            r16 = Reflect.apply(r14, r16, []);
            r14 = r9;
            if (!r16) { block = 253; continue; }
            r9 = r7.push;
            r9 = Reflect.apply(r9, r7, [r16]);
          case 253:
            r9 = r15.slice;
            r14 = Reflect.apply(r9, r15, [r14]);
            r9 = r14.length;
            r11 = r14;
            r10 = r11;
            if (r9 > r13) { block = 139; continue; }
          case 281:
            r9 = r10.trim;
            r9 = Reflect.apply(r9, r10, []);
            r11 = r10;
            if (!r9) { block = 315; continue; }
            r10 = r7.push;
            r9 = r11.trim;
            r9 = Reflect.apply(r9, r11, []);
            r9 = Reflect.apply(r10, r7, [r9]);
          case 315:
            return r7;
          case 317:
            r7 = [];
            r7[0] = r8;
            return r7;
          case 327:
            r7 = [];
            return r7;
        }
      }
    }, env);
  }

  // F18881 · readAloudFailureOf
  function make18881(env) {
    return H.capture(function readAloudFailureOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            if (!(typeof r0 === "string")) { block = 34; continue; }
            r2 = ["not-installed", "rate-limited", "quota", "timeout", "text-too-long", "bad-text", "failed"];
            r1 = r2.includes;
            r1 = Reflect.apply(r1, r2, [r0]);
            if (r1) { block = 75; continue; }
          case 34:
            r4 = "failed";
            r1 = r4;
            if (!(typeof r0 === "string")) { block = 73; continue; }
            r2 = {"voice-provider-unavailable": "not-installed", "voice-rate-limited": "rate-limited", "voice-quota": "quota", "voice-timeout": "timeout", "voice-too-long": "text-too-long", "voice-invalid-audio": "bad-text", "voice-failed": "failed"};
            r3 = r2[r0];
            r1 = r4;
            if (!r3) { block = 73; continue; }
            r1 = r2[r0];
          case 73:
            return r1;
          case 75:
            return r0;
        }
      }
    }, env);
  }

  // F18882 · isReadAloudWav
  function make18882(env) {
    return H.capture(function isReadAloudWav(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = arg1;
      if (!(r9)) {
        r3 = false;
        return r3;
      }
      r7 = globalThis;
      r5 = H.globalValue("Uint8Array");
      r3 = r9 instanceof r5;
      r6 = r9;
      if (!(r3)) {
        r5 = H.globalValue("Uint8Array");
        r8 = void 0;
        r14 = r8;
        r13 = r9;
        r5 = Reflect.construct(r5, [r13]);
        r6 = H.isObject(r5) ? r5 : r8;
      }
      r5 = r6.length;
      r0 = 44;
      if (!(r5 < r0)) {
        r9 = H.globalValue("String");
        r8 = r9.fromCharCode;
        r5 = r6.subarray;
        r1 = 4;
        r0 = 0;
        r12 = Reflect.apply(r5, r6, [r0, r1]);
        r5 = [];
        r13 = r5;
        r11 = 0;
        r1 = H.append(r13, r12, r11);
        r13 = r8;
        r12 = r5;
        r11 = r9;
        r8 = Reflect.apply(r13, r11, r12);
        r5 = "RIFF";
        if (!(!(r8 === r5))) {
          r9 = H.globalValue("String");
          r8 = r9.fromCharCode;
          r5 = r6.subarray;
          r2 = 12;
          r1 = 8;
          r12 = Reflect.apply(r5, r6, [r1, r2]);
          r5 = [];
          r13 = r5;
          r11 = 0;
          r0 = H.append(r13, r12, r11);
          r13 = r8;
          r12 = r5;
          r11 = r9;
          r8 = Reflect.apply(r13, r11, r12);
          r5 = "WAVE";
          if (!(!(r8 === r5))) {
            r5 = env;
            r10 = H.globalValue("DataView");
            r13 = r6.buffer;
            r12 = r6.byteOffset;
            r11 = r6.byteLength;
            r7 = void 0;
            r14 = r7;
            r6 = Reflect.construct(r10, [r13, r12, r11]);
            r7 = H.isObject(r6) ? r6 : r7;
            r6 = r7.getUint32;
            r3 = true;
            r0 = 24;
            r9 = Reflect.apply(r6, r7, [r0, r3]);
            r6 = r7.getUint16;
            r0 = 22;
            r8 = Reflect.apply(r6, r7, [r0, r3]);
            r6 = r7.getUint16;
            r0 = 34;
            r6 = Reflect.apply(r6, r7, [r0, r3]);
            r5 = r5[1];
            r7 = r5.rate;
            r3 = r9 === r7;
            if (r3) {
              r7 = r5.channels;
              r3 = r8 === r7;
            }
            if (r3) {
              r5 = r5.bits;
              r3 = r6 === r5;
            }
            return r3;
          }
        }
        r3 = false;
        return r3;
      }
      r3 = false;
      return r3;
    }, env);
  }

  // F29753
  function make29753(env) {
    return H.capture(function fn29753(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  return make2938(void 0);
};

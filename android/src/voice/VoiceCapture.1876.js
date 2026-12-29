// Metro 1876 · VoiceCapture
module.exports = function(H) {
  // F1877
  function make1877(env) {
    return H.capture(function module1876(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r4 = make13115(r3);
      r3[6] = r4;
      r5 = make13116(r3);
      r3[7] = r5;
      r4 = make13120(r3);
      r3[8] = r4;
      r0 = void 0;
      r7 = make13121(r0);
      r3[9] = r7;
      r4 = make13124(r3);
      r3[10] = r4;
      r8 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r10, r11, [r2, r9, r8]);
      r2.VOICE_CAPTURE_FORMAT = r0;
      r2.VOICE_EVENTS = r0;
      r2.VoiceCapture = r0;
      r2.VoiceSocket = r0;
      r8 = make13117(r3);
      r2.canCapture = r8;
      r8 = make13118(r3);
      r2.canStreamVoice = r8;
      r2.concatPcm = r7;
      r7 = make13125(r3);
      r2.encodeWav = r7;
      r7 = make13126(r3);
      r2.encodeWavFromChunks = r7;
      r7 = make13123(r3);
      r2.pcmBytesForMs = r7;
      r7 = make13122(r3);
      r2.pcmDurationMs = r7;
      r7 = make13119(r3);
      r2.requestMicrophonePermission = r7;
      r2.voiceRecorderModule = r5;
      r2.wavHeader = r4;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[2] = r4;
      r4 = r1[2];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[3] = r1;
      r1 = {rate: 16000, bits: 16, channels: 1};
      r2.VOICE_CAPTURE_FORMAT = r1;
      r3[4] = r1;
      r1 = {packet: "dsh.voice.packet", level: "dsh.voice.level", socketOpen: "dsh.voice.socketOpen", socketMessage: "dsh.voice.socketMessage", socketClose: "dsh.voice.socketClose", error: "dsh.voice.error"};
      r2.VOICE_EVENTS = r1;
      r3[5] = r1;
      r1 = make13127(r0); r4 = r1.prototype;
      r6 = r4;
      r5 = "isRunning";
      r4 = make13128(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "start";
      r4 = make13129(r3);
      H.own(r6, r5, r4, false);
      r5 = "stop";
      r4 = make13130(r3);
      H.own(r6, r5, r4, false);
      r5 = "cancel";
      r4 = make13131(r3);
      H.own(r6, r5, r4, false);
      r5 = "disposeSubscriptions";
      r4 = make13132(r0);
      H.own(r6, r5, r4, false);
      r2.VoiceCapture = r1;
      r1 = make13133(r0); r4 = r1.prototype;
      r7 = "isOpen";
      r6 = make13134(r0);
      H.accessors(r4, r7, r6, r0, false);
      r7 = "connect";
      r6 = make13135(r3);
      H.own(r4, r7, r6, false);
      r7 = "sendText";
      r6 = make13136(r3);
      H.own(r4, r7, r6, false);
      r7 = "sendBinary";
      r6 = make13137(r3);
      H.own(r4, r7, r6, false);
      r6 = "close";
      r3 = make13138(r3);
      H.own(r4, r6, r3, false);
      r3 = make13139(r0);
      H.own(r4, r5, r3, false);
      r2.VoiceSocket = r1;
      return r0;
    }, env);
  }

  // F13115 · rn
  function make13115(env) {
    return H.capture(function rn() {
      return env[3];
    }, env);
  }

  // F13116 · voiceRecorderModule
  function make13116(env) {
    return H.capture(function voiceRecorderModule() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[3];
      r2 = r2.NativeModules;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = r2.DSHRecorder;
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = r3.requestPermission;
      r0 = typeof r2 === "function";
      if (!(!(typeof r2 === "function"))) {
        r2 = r3.startStream;
        r0 = typeof r2 === "function";
      }
      if (r0) {
        r2 = r3.stopStream;
        r0 = typeof r2 === "function";
      }
      if (r0) {
        r2 = r3.cancelStream;
        r0 = typeof r2 === "function";
      }
      r2 = null;
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13117 · canCapture
  function make13117(env) {
    return H.capture(function canCapture() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[3];
      r4 = r3.NativeModules;
      r1 = null;
      r3 = null;
      if (r4) {
        r5 = r4.DSHRecorder;
        r3 = null;
        if (r5) {
          r4 = r5.requestPermission;
          r0 = typeof r4 === "function";
          if (!(!(typeof r4 === "function"))) {
            r4 = r5.startStream;
            r0 = typeof r4 === "function";
          }
          if (r0) {
            r4 = r5.stopStream;
            r0 = typeof r4 === "function";
          }
          if (r0) {
            r4 = r5.cancelStream;
            r0 = typeof r4 === "function";
          }
          r4 = null;
          if (r0) {
            r4 = r5;
          }
          r3 = r4;
        }
      }
      r1 = r3 !== r1;
      return r1;
    }, env);
  }

  // F13118 · canStreamVoice
  function make13118(env) {
    return H.capture(function canStreamVoice() {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r2 = r2[3];
      r4 = r2.NativeModules;
      r2 = null;
      if (r4) {
        r4 = r4.DSHRecorder;
        r2 = null;
        if (r4) {
          r5 = r4.requestPermission;
          r0 = typeof r5 === "function";
          if (!(!(typeof r5 === "function"))) {
            r5 = r4.startStream;
            r0 = typeof r5 === "function";
          }
          if (r0) {
            r5 = r4.stopStream;
            r0 = typeof r5 === "function";
          }
          if (r0) {
            r5 = r4.cancelStream;
            r0 = typeof r5 === "function";
          }
          r3 = null;
          if (r0) {
            r3 = r4;
          }
          r2 = r3;
        }
      }
      r0 = !r2;
      r0 = !r0;
      if (r0) {
        r3 = r2.openSocket;
        r0 = typeof r3 === "function";
      }
      if (r0) {
        r3 = r2.sendBinary;
        r0 = typeof r3 === "function";
      }
      if (r0) {
        r3 = r2.sendText;
        r0 = typeof r3 === "function";
      }
      if (r0) {
        r2 = r2.closeSocket;
        r0 = typeof r2 === "function";
      }
      return r0;
    }, env);
  }

  // F13119 · requestMicrophonePermission
  function make13119(env) {
    return H.capture(function requestMicrophonePermission() {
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

  // F13120 · _requestMicrophonePermission
  function make13120(env) {
    return H.capture(function _requestMicrophonePermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24198(r4);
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

  // F13121 · concatPcm
  function make13121(env) {
    return H.capture(function concatPcm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r3 = void 0;
              r4 = void 0;
              r0 = 0;
              r2 = r5;
              r6 = H.begin(r2);
            case 15:
              handler = -1;
              r7 = r2;
              step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
              r8 = r6;
              if (r8 === r3) { block = 51; continue; }
              handler = 44;
              r8 = r0;
              r7 = r7.byteLength;
              r0 = r8 + r7;
              block = 15; continue;
            case 44:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 51:
              handler = -1;
              r2 = globalThis;
              r6 = H.globalValue("Uint8Array");
              r10 = r0;
              r2 = void 0;
              r11 = r2;
              r0 = Reflect.construct(r6, [r10]);
              r0 = H.isObject(r0) ? r0 : r2;
              r4 = 0;
              r1 = r5;
              r2 = H.begin(r1);
            case 85:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 132; continue; }
              handler = 125;
              r7 = r0.set;
              r6 = r4;
              r7 = Reflect.apply(r7, r0, [r5, r6]);
              r5 = r5.byteLength;
              r4 = r6 + r5;
              block = 85; continue;
            case 125:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 132:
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

  // F13122 · pcmDurationMs
  function make13122(env) {
    return H.capture(function pcmDurationMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r3 = void 0;
      if (!(!(r4 === r3))) {
        r5 = env;
        r4 = r5[4];
      }
      r5 = r4.rate;
      r6 = r4.bits;
      r0 = 8;
      r0 = r6 / r0;
      r0 = r5 * r0;
      r4 = r4.channels;
      r1 = r0 * r4;
      r0 = 0;
      if (!(r1 <= r0)) {
        r6 = arg1;
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.round;
        r2 = r6 / r1;
        r1 = 1000;
        r1 = r2 * r1;
        r4 = Reflect.apply(r4, r5, [r1]);
        return r4;
      }
      return r0;
    }, env);
  }

  // F13123 · pcmBytesForMs
  function make13123(env) {
    return H.capture(function pcmBytesForMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arguments[1];
      r2 = void 0;
      if (!(!(r3 === r2))) {
        r4 = env;
        r3 = r4[4];
      }
      r7 = arg1;
      r4 = r3.rate;
      r5 = r3.bits;
      r0 = 8;
      r0 = r5 / r0;
      r0 = r4 * r0;
      r3 = r3.channels;
      r0 = r0 * r3;
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r6 = H.globalValue("Math");
      r3 = r6.round;
      r1 = r0 * r7;
      r0 = 1000;
      r0 = r1 / r0;
      r3 = Reflect.apply(r3, r6, [r0]);
      r0 = 0;
      r3 = Reflect.apply(r4, r5, [r0, r3]);
      return r3;
    }, env);
  }

  // F13124 · wavHeader
  function make13124(env) {
    return H.capture(function wavHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arguments[1];
            r8 = void 0;
            if (!(r11 === r8)) { block = 16; continue; }
            r10 = env;
            r11 = r10[4];
          case 16:
            r10 = r11.bits;
            r4 = 8;
            r2 = r10 / r4;
            r10 = r11.rate;
            r3 = r10 * r2;
            r10 = r11.channels;
            r6 = r3 * r10;
            r10 = r11.channels;
            r7 = r2 * r10;
            r12 = globalThis;
            r10 = H.globalValue("Uint8Array");
            r13 = void 0;
            r18 = 44;
            r19 = r13;
            r10 = Reflect.construct(r10, [r18]);
            r10 = H.isObject(r10) ? r10 : r13;
            r13 = H.globalValue("DataView");
            r18 = r10.buffer;
            r14 = void 0;
            r19 = r14;
            r12 = Reflect.construct(r13, [r18]);
            r15 = "RIFF";
            r13 = r15.length;
            r1 = 0;
            r8 = r1 < r13;
            r3 = 1;
            r2 = 0;
            if (!r8) { block = 165; continue; }
          case 133:
            r13 = r15.charCodeAt;
            r13 = Reflect.apply(r13, r15, [r2]);
            r0 = r1 + r2;
            r10[r0] = r13;
            r2 = r2 + r3;
            r13 = r15.length;
            if (r2 < r13) { block = 133; continue; }
          case 165:
            r13 = arg1;
            r12 = H.isObject(r12) ? r12 : r14;
            r15 = r12.setUint32;
            r2 = 36;
            r14 = r2 + r13;
            r8 = true;
            r0 = 4;
            r14 = Reflect.apply(r15, r12, [r0, r14, r8]);
            r15 = "WAVE";
            r14 = r15.length;
            r9 = r1 < r14;
            r0 = 0;
            if (!r9) { block = 249; continue; }
          case 217:
            r14 = r15.charCodeAt;
            r14 = Reflect.apply(r14, r15, [r0]);
            r5 = r4 + r0;
            r10[r5] = r14;
            r0 = r0 + r3;
            r14 = r15.length;
            if (r0 < r14) { block = 217; continue; }
          case 249:
            r15 = "fmt ";
            r14 = r15.length;
            r9 = r1 < r14;
            r4 = 12;
            r0 = 0;
            if (!r9) { block = 304; continue; }
          case 272:
            r14 = r15.charCodeAt;
            r14 = Reflect.apply(r14, r15, [r0]);
            r5 = r4 + r0;
            r10[r5] = r14;
            r0 = r0 + r3;
            r14 = r15.length;
            if (r0 < r14) { block = 272; continue; }
          case 304:
            r14 = r12.setUint32;
            r0 = 16;
            r14 = Reflect.apply(r14, r12, [r0, r0, r8]);
            r14 = r12.setUint16;
            r0 = 20;
            r14 = Reflect.apply(r14, r12, [r0, r3, r8]);
            r15 = r12.setUint16;
            r14 = r11.channels;
            r0 = 22;
            r14 = Reflect.apply(r15, r12, [r0, r14, r8]);
            r15 = r12.setUint32;
            r14 = r11.rate;
            r0 = 24;
            r14 = Reflect.apply(r15, r12, [r0, r14, r8]);
            r14 = r12.setUint32;
            r0 = 28;
            r14 = Reflect.apply(r14, r12, [r0, r6, r8]);
            r14 = r12.setUint16;
            r0 = 32;
            r14 = Reflect.apply(r14, r12, [r0, r7, r8]);
            r14 = r12.setUint16;
            r11 = r11.bits;
            r0 = 34;
            r11 = Reflect.apply(r14, r12, [r0, r11, r8]);
            r14 = "data";
            r11 = r14.length;
            r9 = r1 < r11;
            r1 = 0;
            if (!r9) { block = 484; continue; }
          case 452:
            r11 = r14.charCodeAt;
            r11 = Reflect.apply(r11, r14, [r1]);
            r0 = r2 + r1;
            r10[r0] = r11;
            r1 = r1 + r3;
            r11 = r14.length;
            if (r1 < r11) { block = 452; continue; }
          case 484:
            r11 = r12.setUint32;
            r2 = 40;
            r11 = Reflect.apply(r11, r12, [r2, r13, r8]);
            return r10;
        }
      }
    }, env);
  }

  // F13125 · encodeWav
  function make13125(env) {
    return H.capture(function encodeWav(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = r2[4];
      }
      r5 = arg1;
      r3 = r2[10];
      r2 = r5.byteLength;
      r3 = Reflect.apply(r3, r1, [r2, r4]);
      r2 = globalThis;
      r6 = H.globalValue("Uint8Array");
      r4 = r3.byteLength;
      r2 = r5.byteLength;
      r8 = r4 + r2;
      r4 = void 0;
      r9 = r4;
      r2 = Reflect.construct(r6, [r8]);
      r2 = H.isObject(r2) ? r2 : r4;
      r4 = r2.set;
      r0 = 0;
      r4 = Reflect.apply(r4, r2, [r3, r0]);
      r4 = r2.set;
      r3 = r3.byteLength;
      r3 = Reflect.apply(r4, r2, [r5, r3]);
      return r2;
    }, env);
  }

  // F13126 · encodeWavFromChunks
  function make13126(env) {
    return H.capture(function encodeWavFromChunks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = r2[4];
      }
      r5 = arg1;
      r3 = r2[9];
      r5 = Reflect.apply(r3, r1, [r5]);
      if (!(!(r4 === r1))) {
        r4 = r2[4];
      }
      r3 = r2[10];
      r2 = r5.byteLength;
      r3 = Reflect.apply(r3, r1, [r2, r4]);
      r2 = globalThis;
      r6 = H.globalValue("Uint8Array");
      r4 = r3.byteLength;
      r2 = r5.byteLength;
      r8 = r4 + r2;
      r4 = void 0;
      r9 = r4;
      r2 = Reflect.construct(r6, [r8]);
      r2 = H.isObject(r2) ? r2 : r4;
      r4 = r2.set;
      r0 = 0;
      r4 = Reflect.apply(r4, r2, [r3, r0]);
      r4 = r2.set;
      r3 = r3.byteLength;
      r3 = Reflect.apply(r4, r2, [r5, r3]);
      return r2;
    }, env);
  }

  // F13127 · VoiceCapture
  function make13127(env) {
    return H.capture(function VoiceCapture(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({subscriptions: null, running: false}, get_prototype);
      const value2 = [];
      value.subscriptions = value2;
      value.handlers = arg1;
      return value;
    }, env);
  }

  // F13128 · get isRunning
  function make13128(env) {
    return H.capture(function fn13128() {
      "use strict";
      return this.running;
    }, env);
  }

  // F13129 · start
  function make13129(env) {
    return H.capture(function start() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24199(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13130 · stop
  function make13130(env) {
    return H.capture(function stop() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24200(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13131 · cancel
  function make13131(env) {
    return H.capture(function cancel() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24201(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13132 · disposeSubscriptions
  function make13132(env) {
    return H.capture(function disposeSubscriptions() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r0 = void 0;
              r4 = void 0;
              r5 = r2.subscriptions;
              r1 = r5;
              r3 = H.begin(r1);
            case 19:
              handler = -1;
              r5 = r1;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 62; continue; }
              handler = 55;
              r4 = r5;
              handler = 51;
              r6 = r4;
              r5 = r6.remove;
              r5 = Reflect.apply(r5, r6, []);
              block = 53; continue;
            case 51:
              handler = 55;
              r5 = caught;
            case 53:
              handler = 55;
              block = 19; continue;
            case 55:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 62:
              handler = -1;
              r1 = [];
              r2.subscriptions = r1;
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

  // F13133 · VoiceSocket
  function make13133(env) {
    return H.capture(function VoiceSocket(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({subscriptions: null, opened: false, closed: false}, get_prototype);
      const value2 = [];
      value.subscriptions = value2;
      value.handlers = arg1;
      return value;
    }, env);
  }

  // F13134 · get isOpen
  function make13134(env) {
    return H.capture(function fn13134() {
      "use strict";
      var r0, r1, r2;
      r2 = this;
      r1 = r2.opened;
      if (r1) {
        r2 = r2.closed;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F13135 · connect
  function make13135(env) {
    return H.capture(function connect(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make24202(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F13136 · sendText
  function make13136(env) {
    return H.capture(function sendText(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24203(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13137 · sendBinary
  function make13137(env) {
    return H.capture(function sendBinary(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24204(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13138 · close
  function make13138(env) {
    return H.capture(function close() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24205(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F13139 · disposeSubscriptions
  function make13139(env) {
    return H.capture(function disposeSubscriptions() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r0 = void 0;
              r4 = void 0;
              r5 = r2.subscriptions;
              r1 = r5;
              r3 = H.begin(r1);
            case 19:
              handler = -1;
              r5 = r1;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 62; continue; }
              handler = 55;
              r4 = r5;
              handler = 51;
              r6 = r4;
              r5 = r6.remove;
              r5 = Reflect.apply(r5, r6, []);
              block = 53; continue;
            case 51:
              handler = 55;
              r5 = caught;
            case 53:
              handler = 55;
              block = 19; continue;
            case 55:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 62:
              handler = -1;
              r1 = [];
              r2.subscriptions = r1;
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

  // F24198
  function make24198(env) {
    return H.capture(function fn24198() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make32603(scope));
    }, env);
  }

  // F24199
  function make24199(env) {
    return H.capture(function fn24199() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make32604(scope));
    }, env);
  }

  // F24200
  function make24200(env) {
    return H.capture(function fn24200() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32605(scope));
    }, env);
  }

  // F24201
  function make24201(env) {
    return H.capture(function fn24201() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32606(scope));
    }, env);
  }

  // F24202
  function make24202(env) {
    return H.capture(function fn24202(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make32607(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24203
  function make24203(env) {
    return H.capture(function fn24203() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32608(scope));
    }, env);
  }

  // F24204
  function make24204(env) {
    return H.capture(function fn24204() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32609(scope));
    }, env);
  }

  // F24205
  function make24205(env) {
    return H.capture(function fn24205() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make32610(scope));
    }, env);
  }

  // F32603 · ?anon_0_
  function make32603(env) {
    return H.capture(function fn32603() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 907; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = null;
              r15 = void 0;
              r14 = 5;
              r13 = "android";
              r12 = env.p;
              r11 = 4;
              r10 = "denied";
              r9 = "undetermined";
              r8 = "granted";
              if (r6 === r7) { block = 873; continue; }
            case 75:
              handler = 832;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r17 === r6) { block = 572; continue; }
              if (r5 === r6) { block = 549; continue; }
              if (r4 === r6) { block = 526; continue; }
              if (r7 === r6) { block = 399; continue; }
              if (r11 === r6) { block = 190; continue; }
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 158; continue; }
              r18 = r10;
              if (!r0) { block = 135; continue; }
              r18 = r8;
            case 135:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 158:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 181:
              handler = 832;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 190:
              handler = 832;
              if (r3 === r5) { block = 390; continue; }
              if (r3 === r4) { block = 367; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r18 = r6[1];
              r6 = r6[0];
              r6 = r6.RESULTS;
              r6 = r6.GRANTED;
              if (r18 === r6) { block = 344; continue; }
              r6 = r1[0];
              r18 = r6[1];
              r6 = r6[0];
              r6 = r6.RESULTS;
              r6 = r6.NEVER_ASK_AGAIN;
              if (r18 === r6) { block = 321; continue; }
              r6 = r1[0];
              r19 = r6[1];
              r6 = r6[0];
              r6 = r6.RESULTS;
              r6 = r6.DENIED;
              r18 = r9;
              if (!(r19 === r6)) { block = 298; continue; }
              r18 = r10;
            case 298:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r18;
              return r6;
            case 321:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "denied", done: true};
              return r6;
            case 344:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "granted", done: true};
              return r6;
            case 367:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 390:
              handler = 832;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 399:
              handler = 832;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 494; continue; }
              if (r0) { block = 471; continue; }
              r6 = r1[0];
              r19 = r6[0];
              r18 = r19.request;
              r6 = r6[0];
              r6 = r6.PERMISSIONS;
              r6 = r6.RECORD_AUDIO;
              r18 = Reflect.apply(r18, r19, [r6]);
              r1[1] = r11;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 471:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "granted", done: true};
              return r6;
            case 494:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 517:
              handler = 832;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 526:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "denied", done: true};
              return r6;
            case 549:
              handler = 832;
              r1[2] = r17;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "denied", done: true};
              return r6;
            case 572:
              handler = 832;
              if (r3 === r5) { block = 823; continue; }
              if (r3 === r4) { block = 804; continue; }
              r20 = H.scope(null);
              r1[0] = r20;
              r20[0] = r15;
              r20[1] = r15;
              r6 = r12[7];
              r18 = Reflect.apply(r6, r15, []);
              if (r18) { block = 634; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "denied", done: true};
              return r6;
            case 634:
              handler = 832;
              r6 = r12[6];
              r19 = Reflect.apply(r6, r15, []);
              r6 = r19.Platform;
              if (r6) { block = 653; continue; }
              r6 = {};
            case 653:
              handler = 832;
              r19 = r19.PermissionsAndroid;
              r20[0] = r19;
              r6 = r6.OS;
              if (r6 === r13) { block = 714; continue; }
              r1[2] = r5;
              r6 = r18.requestPermission;
              r18 = Reflect.apply(r6, r18, []);
              r1[1] = r14;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 714:
              handler = 832;
              r18 = r19 == r16;
              r6 = void 0;
              if (r18) { block = 728; continue; }
              r6 = r19.request;
            case 728:
              handler = 832;
              if (r6) { block = 750; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: "denied", done: true};
              return r6;
            case 750:
              handler = 832;
              r1[2] = r4;
              r18 = r19.check;
              r6 = r19.PERMISSIONS;
              r6 = r6.RECORD_AUDIO;
              r18 = Reflect.apply(r18, r19, [r6]);
              r1[1] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r18;
              return r6;
            case 804:
              handler = 832;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 823:
              handler = 832;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 832:
              handler = -1;
              r6 = caught;
              r18 = r1[2];
              if (r17 === r18) { block = 864; continue; }
              if (r5 === r18) { block = 855; continue; }
              r1[1] = r4;
              block = 75; continue;
            case 855:
              handler = -1;
              r1[1] = r5;
              block = 75; continue;
            case 864:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 873:
              handler = -1;
              if (r3 === r5) { block = 905; continue; }
              if (r3 === r4) { block = 893; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 893:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 905:
              handler = -1;
              throw r0;
            case 907:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32604 · ?anon_0_
  function make32604(env) {
    return H.capture(function fn32604() {
      "use strict";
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
              if (r0 === r4) { block = 602; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = globalThis;
              r12 = "voice recorder unavailable";
              r11 = void 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = true;
              if (r15 === r7) { block = 568; continue; }
            case 63:
              handler = 533;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 205; continue; }
              if (r5 === r15) { block = 162; continue; }
              if (r3 === r5) { block = 153; continue; }
              if (r3 === r4) { block = 130; continue; }
              r15 = r1[1];
              r15 = r15[0];
              r15.running = r8;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 130:
              handler = 533;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 153:
              handler = 533;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 162:
              handler = 533;
              r15 = r1[0];
              r16 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r14;
              r15[0] = r17;
              r17 = r16[0];
              r16 = r17.disposeSubscriptions;
              r16 = Reflect.apply(r16, r17, []);
              r15 = r15[0];
              throw r15;
            case 205:
              handler = 533;
              if (r3 === r5) { block = 524; continue; }
              if (r3 === r4) { block = 505; continue; }
              r1[1] = r10;
              r15 = H.scope(r10);
              r1[0] = r15;
              r15 = r9[7];
              r16 = Reflect.apply(r15, r11, []);
              if (r16) { block = 271; continue; }
              r15 = H.globalValue("Error");
              r17 = void 0;
              r25 = r17;
              r24 = r12;
              r15 = Reflect.construct(r15, [r24]);
              r15 = H.isObject(r15) ? r15 : r17;
              throw r15;
            case 271:
              handler = 533;
              r15 = r10[0];
              r15 = r15.running;
              if (r15) { block = 486; continue; }
              r15 = r9[6];
              r15 = Reflect.apply(r15, r11, []);
              r15 = r15.NativeEventEmitter;
              if (r15) { block = 329; continue; }
              r17 = H.globalValue("Error");
              r18 = void 0;
              r25 = r18;
              r24 = r12;
              r17 = Reflect.construct(r17, [r24]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 329:
              handler = 533;
              r17 = void 0;
              r25 = r17;
              r24 = r16;
              r15 = Reflect.construct(r15, [r24]);
              r21 = H.isObject(r15) ? r15 : r17;
              r17 = r10[0];
              r20 = r21.addListener;
              r18 = r9[5];
              r19 = r18.packet;
              r15 = make36941(r10);
              r19 = Reflect.apply(r20, r21, [r19, r15]);
              r15 = [];
              r15[0] = r19;
              r22 = r21.addListener;
              r20 = r18.level;
              r19 = make36942(r10);
              r19 = Reflect.apply(r22, r21, [r20, r19]);
              r15[1] = r19;
              r20 = r21.addListener;
              r19 = r18.error;
              r18 = make36943(r10);
              r18 = Reflect.apply(r20, r21, [r19, r18]);
              r15[2] = r18;
              r17.subscriptions = r15;
              r1[3] = r5;
              r15 = r16.startStream;
              r16 = Reflect.apply(r15, r16, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 486:
              handler = 533;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 505:
              handler = 533;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 524:
              handler = 533;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 533:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 559; continue; }
              r1[4] = r5;
              block = 63; continue;
            case 559:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 568:
              handler = -1;
              if (r3 === r5) { block = 600; continue; }
              if (r3 === r4) { block = 588; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 588:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 600:
              handler = -1;
              throw r0;
            case 602:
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

  // F32605 · ?anon_0_
  function make32605(env) {
    return H.capture(function fn32605() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 457; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = false;
              r11 = null;
              r10 = void 0;
              r9 = env.p;
              r8 = r9.p;
              if (r14 === r7) { block = 423; continue; }
            case 57:
              handler = 375;
              r2 = r4;
              r1[4] = r4;
              r14 = r1[1];
              if (r13 === r14) { block = 223; continue; }
              if (r5 === r14) { block = 192; continue; }
              if (r4 === r14) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[3] = r5;
              block = 151; continue;
            case 97:
              handler = 375;
              r1[3] = r13;
              r14 = r1[0];
              r15 = r14[0];
              r14 = r15.disposeSubscriptions;
              r14 = Reflect.apply(r14, r15, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 138:
              handler = 375;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 147:
              handler = 375;
              r1[3] = r5;
            case 151:
              handler = 375;
              r1[3] = r13;
              r14 = r1[0];
              r15 = r14[0];
              r14 = r15.disposeSubscriptions;
              r14 = Reflect.apply(r14, r15, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 192:
              handler = 375;
              r15 = r1[0];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r16 = r15[0];
              r15 = r16.disposeSubscriptions;
              r15 = Reflect.apply(r15, r16, []);
              throw r14;
            case 223:
              handler = 375;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 347; continue; }
              r1[0] = r9;
              r14 = r8[7];
              r16 = Reflect.apply(r14, r10, []);
              r14 = r9[0];
              r15 = r14.running;
              r14 = r9[0];
              if (r15) { block = 291; continue; }
              r15 = r14.disposeSubscriptions;
              r15 = Reflect.apply(r15, r14, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 291:
              handler = 375;
              r14.running = r12;
              r1[3] = r4;
              r14 = r16 == r11;
              r15 = void 0;
              if (r14) { block = 320; continue; }
              r14 = r16.stopStream;
              r15 = Reflect.apply(r14, r16, []);
            case 320:
              handler = 375;
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 347:
              handler = 375;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 366:
              handler = 375;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 375:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 414; continue; }
              if (r5 === r14) { block = 405; continue; }
              r1[1] = r4;
              block = 57; continue;
            case 405:
              handler = -1;
              r1[1] = r5;
              block = 57; continue;
            case 414:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 423:
              handler = -1;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 443; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 443:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 455:
              handler = -1;
              throw r0;
            case 457:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32606 · ?anon_0_
  function make32606(env) {
    return H.capture(function fn32606() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 413; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = void 0;
              r9 = false;
              r8 = null;
              if (r14 === r7) { block = 379; continue; }
            case 57:
              handler = 331;
              r2 = r4;
              r1[4] = r4;
              r14 = r1[1];
              if (r13 === r14) { block = 223; continue; }
              if (r5 === r14) { block = 192; continue; }
              if (r4 === r14) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 97; continue; }
              r1[3] = r5;
              block = 151; continue;
            case 97:
              handler = 331;
              r1[3] = r13;
              r14 = r1[0];
              r15 = r14[0];
              r14 = r15.disposeSubscriptions;
              r14 = Reflect.apply(r14, r15, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 138:
              handler = 331;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 147:
              handler = 331;
              r1[3] = r5;
            case 151:
              handler = 331;
              r1[3] = r13;
              r14 = r1[0];
              r15 = r14[0];
              r14 = r15.disposeSubscriptions;
              r14 = Reflect.apply(r14, r15, []);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 192:
              handler = 331;
              r15 = r1[0];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r16 = r15[0];
              r15 = r16.disposeSubscriptions;
              r15 = Reflect.apply(r15, r16, []);
              throw r14;
            case 223:
              handler = 331;
              if (r3 === r5) { block = 322; continue; }
              if (r3 === r4) { block = 303; continue; }
              r1[0] = r12;
              r14 = r11[7];
              r16 = Reflect.apply(r14, r10, []);
              r14 = r12[0];
              r14.running = r9;
              r1[3] = r4;
              r14 = r16 == r8;
              r15 = void 0;
              if (r14) { block = 276; continue; }
              r14 = r16.cancelStream;
              r15 = Reflect.apply(r14, r16, []);
            case 276:
              handler = 331;
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 303:
              handler = 331;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 322:
              handler = 331;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 331:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 370; continue; }
              if (r5 === r14) { block = 361; continue; }
              r1[1] = r4;
              block = 57; continue;
            case 361:
              handler = -1;
              r1[1] = r5;
              block = 57; continue;
            case 370:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 379:
              handler = -1;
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
              r1[4] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32607 · ?anon_0_
  function make32607(env) {
    return H.capture(function fn32607(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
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
              if (r0 === r4) { block = 1035; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = 8000;
              r13 = env.p;
              r12 = globalThis;
              r11 = "voice socket unavailable";
              r10 = false;
              r9 = 4;
              r8 = true;
              if (r17 === r7) { block = 1001; continue; }
            case 70:
              handler = 953;
              r2 = r4;
              r1[8] = r4;
              r17 = r1[7];
              if (r16 === r17) { block = 828; continue; }
              if (r5 === r17) { block = 323; continue; }
              if (r4 === r17) { block = 283; continue; }
              if (r7 === r17) { block = 240; continue; }
              if (r3 === r5) { block = 231; continue; }
              if (r3 === r4) { block = 181; continue; }
              r17 = r1[4];
              r17 = r17[0];
              r17.opened = r8;
              r1[6] = r16;
              r17 = r1[3];
              r18 = r17[6];
              if (r18 === r15) { block = 162; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[6];
              r17 = Reflect.apply(r18, r15, [r17]);
            case 162:
              handler = 953;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 181:
              handler = 953;
              r1[6] = r16;
              r17 = r1[3];
              r18 = r17[6];
              if (r18 === r15) { block = 212; continue; }
              r18 = H.globalValue("clearTimeout");
              r17 = r17[6];
              r17 = Reflect.apply(r18, r15, [r17]);
            case 212:
              handler = 953;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 231:
              handler = 953;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 240:
              handler = 953;
              r17 = r1[3];
              r18 = r1[4];
              r19 = r1[5];
              r6 = r19;
              r1[6] = r5;
              r17[7] = r19;
              r19 = r18[0];
              r18 = r19.disposeSubscriptions;
              r18 = Reflect.apply(r18, r19, []);
              r17 = r17[7];
              throw r17;
            case 283:
              handler = 953;
              r18 = r1[3];
              r17 = r1[5];
              r6 = r17;
              r1[6] = r16;
              r19 = r18[6];
              if (r19 === r15) { block = 321; continue; }
              r19 = H.globalValue("clearTimeout");
              r18 = r18[6];
              r18 = Reflect.apply(r19, r15, [r18]);
            case 321:
              handler = 953;
              throw r17;
            case 323:
              handler = 953;
              if (r3 === r5) { block = 819; continue; }
              if (r3 === r4) { block = 800; continue; }
              r17 = r1[3];
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[7];
              r18 = Reflect.apply(r18, r15, []);
              r17[3] = r18;
              r17 = r17[3];
              if (!r17) { block = 774; continue; }
              r17 = r1[3];
              r17 = r17[3];
              r17 = r17.openSocket;
              if (!(typeof r17 === "function")) { block = 774; continue; }
              r17 = r1[3];
              r18 = r1[4];
              r18 = r18.p;
              r18 = r18[6];
              r18 = Reflect.apply(r18, r15, []);
              r18 = r18.NativeEventEmitter;
              r17[4] = r18;
              r17 = r17[4];
              if (r17) { block = 456; continue; }
              r17 = H.globalValue("Error");
              r18 = void 0;
              r28 = r18;
              r27 = r11;
              r17 = Reflect.construct(r17, [r27]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 456:
              handler = 953;
              r21 = r1[3];
              r17 = r1[4];
              r20 = r21[4];
              r27 = r21[3];
              r19 = void 0;
              r28 = r19;
              r18 = Reflect.construct(r20, [r27]);
              r18 = H.isObject(r18) ? r18 : r19;
              r21[5] = r18;
              r18 = r17[0];
              r18.opened = r10;
              r18 = r17[0];
              r18.closed = r10;
              r18 = r17[0];
              r24 = r21[5];
              r23 = r24.addListener;
              r17 = r17.p;
              r20 = r17[5];
              r22 = r20.socketOpen;
              r19 = r21.p;
              r17 = make36944(r19);
              r22 = Reflect.apply(r23, r24, [r22, r17]);
              r17 = [];
              r17[0] = r22;
              r25 = r21[5];
              r24 = r25.addListener;
              r23 = r20.socketMessage;
              r22 = make36945(r19);
              r22 = Reflect.apply(r24, r25, [r23, r22]);
              r17[1] = r22;
              r25 = r21[5];
              r24 = r25.addListener;
              r23 = r20.socketClose;
              r22 = make36946(r19);
              r22 = Reflect.apply(r24, r25, [r23, r22]);
              r17[2] = r22;
              r22 = r21[5];
              r21 = r22.addListener;
              r20 = r20.error;
              r19 = make36947(r19);
              r19 = Reflect.apply(r21, r22, [r20, r19]);
              r17[3] = r19;
              r18.subscriptions = r17;
              r20 = r1[3];
              r1[6] = r4;
              r19 = H.globalValue("Promise");
              r18 = r19.race;
              r23 = r20[3];
              r22 = r23.openSocket;
              r21 = r20[0];
              r17 = r20[1];
              r21 = Reflect.apply(r22, r23, [r21, r17]);
              r17 = [];
              r17[0] = r21;
              r22 = H.globalValue("Promise");
              r21 = void 0;
              r27 = make36948(r20);
              r28 = r21;
              r20 = Reflect.construct(r22, [r27]);
              r20 = H.isObject(r20) ? r20 : r21;
              r17[1] = r20;
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 774:
              handler = 953;
              r17 = H.globalValue("Error");
              r18 = void 0;
              r28 = r18;
              r27 = r11;
              r17 = Reflect.construct(r17, [r27]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 800:
              handler = 953;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 819:
              handler = 953;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 828:
              handler = 953;
              if (r3 === r5) { block = 944; continue; }
              if (r3 === r4) { block = 925; continue; }
              r1[4] = r13;
              r17 = H.scope(r13);
              r1[3] = r17;
              r17[2] = r15;
              r18 = r1[0];
              r17[0] = r18;
              r18 = r1[1];
              r17[1] = r18;
              r18 = r1[2];
              if (!(r18 === r15)) { block = 882; continue; }
              r18 = r14;
            case 882:
              handler = 953;
              r17[2] = r18;
              r17[3] = r15;
              r17[4] = r15;
              r17[5] = r15;
              r17[6] = r15;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r17 = {value: void 0, done: false};
              return r17;
            case 925:
              handler = 953;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 944:
              handler = 953;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 953:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[5] = r17;
              r17 = r1[6];
              if (r16 === r17) { block = 992; continue; }
              if (r5 === r17) { block = 983; continue; }
              r1[7] = r7;
              block = 70; continue;
            case 983:
              handler = -1;
              r1[7] = r4;
              block = 70; continue;
            case 992:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1001:
              handler = -1;
              if (r3 === r5) { block = 1033; continue; }
              if (r3 === r4) { block = 1021; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1021:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1033:
              handler = -1;
              throw r0;
            case 1035:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32608 · ?anon_0_
  function make32608(env) {
    return H.capture(function fn32608() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 310; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 273; continue; }
              handler = 262;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 262;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 262;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 262;
              r5 = 1;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 234; continue; }
              r7 = env.p;
              r8 = r7.p;
              r9 = r8[7];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              if (!r9) { block = 161; continue; }
              r8 = r7[1];
              r8 = r8.isOpen;
              if (r8) { block = 192; continue; }
            case 161:
              handler = 262;
              r8 = globalThis;
              r11 = H.globalValue("Error");
              r10 = void 0;
              r12 = "voice socket closed";
              r13 = r10;
              r8 = Reflect.construct(r11, [r12]);
              r8 = H.isObject(r8) ? r8 : r10;
              throw r8;
            case 192:
              handler = 262;
              r8 = r9.sendText;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 234:
              handler = 262;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 253:
              handler = 262;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 262:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 273:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 296; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 296:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 308:
              handler = -1;
              throw r0;
            case 310:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F32609 · ?anon_0_
  function make32609(env) {
    return H.capture(function fn32609() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 341; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 304; continue; }
              handler = 293;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 293;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 293;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 293;
              r5 = 1;
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 265; continue; }
              r7 = env.p;
              r10 = r7.p;
              r8 = r10[7];
              r11 = void 0;
              r9 = Reflect.apply(r8, r11, []);
              if (!r9) { block = 164; continue; }
              r8 = r7[1];
              r8 = r8.isOpen;
              if (r8) { block = 195; continue; }
            case 164:
              handler = 293;
              r8 = globalThis;
              r13 = H.globalValue("Error");
              r12 = void 0;
              r14 = "voice socket closed";
              r15 = r12;
              r8 = Reflect.construct(r13, [r14]);
              r8 = H.isObject(r8) ? r8 : r12;
              throw r8;
            case 195:
              handler = 293;
              r8 = r9.sendBinary;
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[4];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.bytesToBase64;
              r7 = r7[0];
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 265:
              handler = 293;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 284:
              handler = 293;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 293:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 304:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 339; continue; }
              if (r3 === r4) { block = 327; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 327:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 339:
              handler = -1;
              throw r0;
            case 341:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32610 · ?anon_0_
  function make32610(env) {
    return H.capture(function fn32610() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 329; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = false;
              r11 = true;
              r10 = r13.p;
              r9 = void 0;
              r8 = null;
              if (r6 === r7) { block = 295; continue; }
            case 59:
              handler = 267;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r14 === r6) { block = 147; continue; }
              if (r5 === r6) { block = 124; continue; }
              if (r3 === r5) { block = 115; continue; }
              if (r3 === r4) { block = 92; continue; }
              r1[2] = r14;
              block = 128; continue;
            case 92:
              handler = 267;
              r1[2] = r14;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 115:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 124:
              handler = 267;
              r1[2] = r14;
            case 128:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 147:
              handler = 267;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 239; continue; }
              r15 = r13[0];
              r15.opened = r12;
              r15.closed = r11;
              r6 = r15.disposeSubscriptions;
              r6 = Reflect.apply(r6, r15, []);
              r6 = r10[7];
              r16 = Reflect.apply(r6, r9, []);
              r1[2] = r5;
              r6 = r16 == r8;
              r15 = void 0;
              if (r6) { block = 212; continue; }
              r6 = r16.closeSocket;
              r15 = Reflect.apply(r6, r16, []);
            case 212:
              handler = 267;
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 239:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 258:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 267:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 286; continue; }
              r1[1] = r5;
              block = 59; continue;
            case 286:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 295:
              handler = -1;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 315; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 315:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 327:
              handler = -1;
              throw r0;
            case 329:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36941
  function make36941(env) {
    return H.capture(function fn36941(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r1 = null;
              r3 = r2 == r1;
              r0 = void 0;
              r4 = void 0;
              if (r3) { block = 21; continue; }
              r4 = r2.data;
            case 21:
              handler = -1;
              if (!(typeof r4 === "string")) { block = 97; continue; }
              if (!r4) { block = 97; continue; }
              handler = 93;
              r2 = env;
              r2 = r2[0];
              r3 = r2.handlers;
              r2 = r3.onPcm;
              if (r2 == r1) { block = 91; continue; }
              r1 = env.p;
              r5 = r1[0];
              r1 = r1[1];
              r1 = r1[4];
              r1 = Reflect.apply(r5, r0, [r1]);
              r1 = r1.base64ToBytes;
              r1 = Reflect.apply(r1, r0, [r4]);
              r1 = Reflect.apply(r2, r3, [r1]);
            case 91:
              handler = 93;
              block = 95; continue;
            case 93:
              handler = -1;
              r1 = caught;
            case 95:
              handler = -1;
              return r0;
            case 97:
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

  // F36942
  function make36942(env) {
    return H.capture(function fn36942(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      r1 = null;
      r3 = r4 == r1;
      r2 = void 0;
      r10 = void 0;
      if (!(r3)) {
        r10 = r4.level;
      }
      if (!(!(typeof r10 === "number"))) {
        r4 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r10]);
        if (r5) {
          r5 = env;
          r5 = r5[0];
          r6 = r5.handlers;
          r5 = r6.onLevel;
          if (!(r5 == r1)) {
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r9 = H.globalValue("Math");
            r4 = r9.min;
            r0 = 1;
            r4 = Reflect.apply(r4, r9, [r0, r10]);
            r0 = 0;
            r4 = Reflect.apply(r7, r8, [r0, r4]);
            r4 = Reflect.apply(r5, r6, [r4]);
          }
        }
      }
      return r2;
    }, env);
  }

  // F36943
  function make36943(env) {
    return H.capture(function fn36943(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      if (!(r1)) {
        r1 = {};
      }
      r2 = r1.code;
      r3 = "voice_failed";
      r5 = r3;
      if (!(!(typeof r2 === "string"))) {
        r2 = r1.code;
        r5 = r3;
        if (r2) {
          r5 = r1.code;
        }
      }
      r2 = r1.message;
      r4 = r5;
      if (!(!(typeof r2 === "string"))) {
        r4 = r1.message;
      }
      r1 = env;
      r1 = r1[0];
      r3 = r1.handlers;
      r2 = r3.onError;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {code: null, message: null};
        r1.code = r5;
        r1.message = r4;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36944
  function make36944(env) {
    return H.capture(function fn36944() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[0];
      r0 = true;
      r1.opened = r0;
      r2 = r1.handlers;
      r1 = r2.onOpen;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36945
  function make36945(env) {
    return H.capture(function fn36945(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = null;
      r2 = r3 == r0;
      r1 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r3.text;
      }
      if (!(!(typeof r4 === "string"))) {
        r4 = env;
        r4 = r4[0];
        r5 = r4.handlers;
        r4 = r5.onText;
        if (!(r4 == r0)) {
          r3 = r3.text;
          r3 = Reflect.apply(r4, r5, [r3]);
        }
      }
      return r1;
    }, env);
  }

  // F36946
  function make36946(env) {
    return H.capture(function fn36946(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      if (!(r5)) {
        r5 = {};
      }
      r1 = r5.code;
      r4 = -1;
      if (!(!(typeof r1 === "number"))) {
        r4 = r5.code;
      }
      r1 = env;
      r1 = r1[0];
      r0 = true;
      r1.closed = r0;
      r3 = r1.handlers;
      r2 = r3.onClose;
      r0 = null;
      if (!(r2 == r0)) {
        r6 = r5.reason;
        r1 = "";
        if (!(!(typeof r6 === "string"))) {
          r1 = r5.reason;
        }
        r1 = Reflect.apply(r2, r3, [r4, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36947
  function make36947(env) {
    return H.capture(function fn36947(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      if (!(r5)) {
        r5 = {};
      }
      r1 = r5.code;
      r2 = "voice_socket_failed";
      r4 = r2;
      if (!(!(typeof r1 === "string"))) {
        r1 = r5.code;
        r4 = r2;
        if (r1) {
          r4 = r5.code;
        }
      }
      r1 = env;
      r1 = r1[0];
      r3 = r1.handlers;
      r2 = r3.onError;
      r0 = null;
      if (!(r2 == r0)) {
        r6 = r5.message;
        r1 = r4;
        if (!(!(typeof r6 === "string"))) {
          r1 = r5.message;
        }
        r1 = Reflect.apply(r2, r3, [r4, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36948
  function make36948(env) {
    return H.capture(function fn36948(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg2;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[2];
      const value2 = make38410(scope);
      const value3 = global_setTimeout(value2, value);
      env[6] = value3;
      return void 0;
    }, env);
  }

  // F38410
  function make38410(env) {
    return H.capture(function fn38410() {
      "use strict";
      const value = env[0];
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, ["voice socket open timeout"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      return value(value3);
    }, env);
  }

  return make1877(void 0);
};

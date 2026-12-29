// Metro 2622 · voiceNoteModule
module.exports = function(H) {
  // F2623
  function make2623(env) {
    return H.capture(function module2622(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make17669(scope);
      const fn_voiceNoteModule = make17670(scope);
      scope[4] = fn_voiceNoteModule;
      scope[9] = make17672(scope);
      scope[10] = make17673(scope);
      scope[11] = make17676(scope);
      scope[12] = make17678(scope);
      const fn_stopVoiceNote = make17679(scope);
      scope[13] = fn_stopVoiceNote;
      scope[14] = make17680(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VOICE_NOTE_EVENT = void 0;
      exports.canPlayVoiceNote = make17671(scope);
      exports.formatVoiceNoteDuration = make17686(void 0);
      exports.isVoiceNotePlaying = make17681(void 0);
      exports.parseVoiceNoteHeaderDurationMs = make17683(void 0);
      exports.parseVoiceNoteHeaderId = make17684(void 0);
      exports.pauseVoiceNote = make17677(scope);
      exports.playVoiceNote = make17675(scope);
      exports.resetVoiceNoteForTests = make17688(scope);
      exports.stopVoiceNote = fn_stopVoiceNote;
      exports.stripVoiceNoteHeader = make17682(void 0);
      exports.subscribeVoiceNoteState = make17674(scope);
      exports.voiceNoteDurationMs = make17685(void 0);
      exports.voiceNoteModule = fn_voiceNoteModule;
      exports.voiceNoteProgress = make17687(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      exports.VOICE_NOTE_EVENT = "dsh.voiceNote.state";
      scope[2] = "dsh.voiceNote.state";
      scope[5] = null;
      scope[6] = null;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[7] = value9;
      scope[8] = null;
      return void 0;
    }, env);
  }

  // F17669 · rn
  function make17669(env) {
    return H.capture(function rn() {
      return env[1];
    }, env);
  }

  // F17670 · voiceNoteModule
  function make17670(env) {
    return H.capture(function voiceNoteModule() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[1];
      r2 = r2.NativeModules;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r3 = r2.DSHVoiceNote;
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = r3.play;
      r0 = typeof r2 === "function";
      if (!(!(typeof r2 === "function"))) {
        r2 = r3.pause;
        r0 = typeof r2 === "function";
      }
      if (r0) {
        r2 = r3.stop;
        r0 = typeof r2 === "function";
      }
      r2 = null;
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F17671 · canPlayVoiceNote
  function make17671(env) {
    return H.capture(function canPlayVoiceNote() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[1];
      r4 = r3.NativeModules;
      r1 = null;
      r3 = null;
      if (r4) {
        r5 = r4.DSHVoiceNote;
        r3 = null;
        if (r5) {
          r4 = r5.play;
          r0 = typeof r4 === "function";
          if (!(!(typeof r4 === "function"))) {
            r4 = r5.pause;
            r0 = typeof r4 === "function";
          }
          if (r0) {
            r4 = r5.stop;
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

  // F17672 · dispatch
  function make17672(env) {
    return H.capture(function dispatch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r0 = void 0;
              r4 = void 0;
              r1[6] = r3;
              r2 = globalThis;
              r5 = H.globalValue("Array");
              r2 = r5.from;
              r1 = r1[7];
              r5 = Reflect.apply(r2, r5, [r1]);
              r1 = r5;
              r2 = H.begin(r1);
            case 42:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 80; continue; }
              handler = 73;
              r4 = r5;
              handler = 69;
              r5 = r4;
              r5 = Reflect.apply(r5, r0, [r3]);
              block = 71; continue;
            case 69:
              handler = 73;
              r5 = caught;
            case 71:
              handler = 73;
              block = 42; continue;
            case 73:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 80:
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

  // F17673 · ensureSubscription
  function make17673(env) {
    return H.capture(function ensureSubscription() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = r2[8];
              r0 = void 0;
              if (r1) { block = 97; continue; }
              r1 = r2[4];
              r4 = Reflect.apply(r1, r0, []);
              r1 = r2[3];
              r1 = Reflect.apply(r1, r0, []);
              r1 = r1.NativeEventEmitter;
              if (!r4) { block = 40; continue; }
              if (r1) { block = 42; continue; }
            case 40:
              handler = -1;
              return r0;
            case 42:
              handler = 87;
              r3 = void 0;
              r8 = r3;
              r7 = r4;
              r1 = Reflect.construct(r1, [r7]);
              r5 = H.isObject(r1) ? r1 : r3;
              r4 = r5.addListener;
              r3 = r2[2];
              r1 = make28140(r2);
              r1 = Reflect.apply(r4, r5, [r3, r1]);
              r2[8] = r1;
              block = 95; continue;
            case 87:
              handler = -1;
              r1 = caught;
              r1 = null;
              r2[8] = r1;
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

  // F17674 · subscribeVoiceNoteState
  function make17674(env) {
    return H.capture(function subscribeVoiceNoteState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r3 = arg1;
              r0[0] = r3;
              r4 = r1[7];
              r2 = r4.add;
              r2 = Reflect.apply(r2, r4, [r3]);
              r4 = r1[10];
              r2 = void 0;
              r4 = Reflect.apply(r4, r2, []);
              r4 = r1[6];
              if (!r4) { block = 57; continue; }
              handler = 55;
              r1 = r1[6];
              r1 = Reflect.apply(r3, r2, [r1]);
              block = 57; continue;
            case 55:
              handler = -1;
              r1 = caught;
            case 57:
              handler = -1;
              r0 = make28141(r0);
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

  // F17675 · playVoiceNote
  function make17675(env) {
    return H.capture(function playVoiceNote(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F17676 · _playVoiceNote
  function make17676(env) {
    return H.capture(function _playVoiceNote() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make28142(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F17677 · pauseVoiceNote
  function make17677(env) {
    return H.capture(function pauseVoiceNote() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F17678 · _pauseVoiceNote
  function make17678(env) {
    return H.capture(function _pauseVoiceNote() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make28143(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F17679 · stopVoiceNote
  function make17679(env) {
    return H.capture(function stopVoiceNote(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F17680 · _stopVoiceNote
  function make17680(env) {
    return H.capture(function _stopVoiceNote() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make28144(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F17681 · isVoiceNotePlaying
  function make17681(env) {
    return H.capture(function isVoiceNotePlaying(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg2;
      r0 = !r2;
      r1 = !r0;
      if (r1) {
        r4 = arg1;
        r3 = r2.path;
        r1 = r3 === r4;
      }
      if (r1) {
        r1 = r2.playing;
      }
      return r1;
    }, env);
  }

  // F17682 · stripVoiceNoteHeader
  function make17682(env) {
    return H.capture(function stripVoiceNoteHeader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = arg1;
      if (!(!(typeof r0 === "string"))) {
        r4 = "";
        if (!(r0 === r4)) {
          r2 = r0.replace;
          r1 = new RegExp("^\\[语音消息[^\\]]*\\]", "");
          r3 = Reflect.apply(r2, r0, [r1, r4]);
          if (!(r3 === r0)) {
            r2 = r3.replace;
            r1 = new RegExp("^[ \\t]*\\r?\\n?", "");
            r1 = Reflect.apply(r2, r3, [r1, r4]);
            return r1;
          }
          return r0;
        }
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F17683 · parseVoiceNoteHeaderDurationMs
  function make17683(env) {
    return H.capture(function parseVoiceNoteHeaderDurationMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^\\[语音消息\\s+(\\d{1,3}):([0-5]\\d)(?:\\|[^\\]]*)?\\]", "");
        r2 = r3.exec;
        r2 = Reflect.apply(r2, r3, [r4]);
        if (!(r2)) {
          r1 = null;
          return r1;
        }
        r3 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r2[1];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r0 = 60;
        r0 = r4 * r0;
        r3 = H.globalValue("Number");
        r2 = r2[2];
        r2 = Reflect.apply(r3, r1, [r2]);
        r2 = r0 + r2;
        r0 = 1000;
        r0 = r2 * r0;
        return r0;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F17684 · parseVoiceNoteHeaderId
  function make17684(env) {
    return H.capture(function parseVoiceNoteHeaderId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r1 = new RegExp("^\\[语音消息\\s+\\d{1,3}:[0-5]\\d\\|([^\\]]+)\\]", "");
        r0 = r1.exec;
        r1 = Reflect.apply(r0, r1, [r2]);
        r0 = "";
        if (r1) {
          r2 = r1[1];
          r1 = r2.trim;
          r0 = Reflect.apply(r1, r2, []);
        }
        return r0;
      }
      r0 = "";
      return r0;
    }, env);
  }

  // F17685 · voiceNoteDurationMs
  function make17685(env) {
    return H.capture(function voiceNoteDurationMs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg2;
            if (!(typeof r6 === "number")) { block = 38; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r5 = Reflect.apply(r5, r7, [r6]);
            if (!r5) { block = 38; continue; }
            r0 = 0;
            if (r6 > r0) { block = 145; continue; }
          case 38:
            r8 = arg1;
            r3 = null;
            r1 = null;
            if (!(typeof r8 === "string")) { block = 137; continue; }
            r7 = new RegExp("^\\[语音消息\\s+(\\d{1,3}):([0-5]\\d)(?:\\|[^\\]]*)?\\]", "");
            r5 = r7.exec;
            r5 = Reflect.apply(r5, r7, [r8]);
            r1 = null;
            if (!r5) { block = 137; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r5[1];
            r2 = void 0;
            r8 = Reflect.apply(r9, r2, [r8]);
            r0 = 60;
            r0 = r8 * r0;
            r7 = H.globalValue("Number");
            r5 = r5[2];
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r0 + r5;
            r0 = 1000;
            r1 = r5 * r0;
          case 137:
            if (!(r1 == r3)) { block = 143; continue; }
            r1 = 0;
          case 143:
            return r1;
          case 145:
            r5 = H.globalValue("Math");
            r4 = r5.round;
            r4 = Reflect.apply(r4, r5, [r6]);
            return r4;
        }
      }
    }, env);
  }

  // F17686 · formatVoiceNoteDuration
  function make17686(env) {
    return H.capture(function formatVoiceNoteDuration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r5 = Reflect.apply(r4, r5, [r7]);
      r0 = 0;
      r4 = 0;
      if (r5) {
        r2 = r7 > r0;
        r4 = 0;
        if (r2) {
          r6 = H.globalValue("Math");
          r5 = r6.floor;
          r0 = 1000;
          r0 = r7 / r0;
          r4 = Reflect.apply(r5, r6, [r0]);
        }
      }
      r6 = H.globalValue("Math");
      r5 = r6.floor;
      r0 = 60;
      r1 = r4 / r0;
      r7 = Reflect.apply(r5, r6, [r1]);
      r0 = r4 % r0;
      r4 = H.globalValue("String");
      r2 = void 0;
      r6 = Reflect.apply(r4, r2, [r0]);
      r5 = r6.padStart;
      r4 = "0";
      r0 = 2;
      r6 = Reflect.apply(r5, r6, [r0, r4]);
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ":";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      return r3;
    }, env);
  }

  // F17687 · voiceNoteProgress
  function make17687(env) {
    return H.capture(function voiceNoteProgress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r8 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r4 = Reflect.apply(r4, r5, [r8]);
      if (r4) {
        r7 = arg2;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r7]);
        if (r4) {
          r1 = 0;
          if (!(r7 <= r1)) {
            r5 = H.globalValue("Math");
            r4 = r5.max;
            r6 = H.globalValue("Math");
            r3 = r6.min;
            r7 = r8 / r7;
            r0 = 100;
            r2 = r7 * r0;
            r3 = Reflect.apply(r3, r6, [r0, r2]);
            r3 = Reflect.apply(r4, r5, [r1, r3]);
            return r3;
          }
        }
      }
      r1 = 0;
      return r1;
    }, env);
  }

  // F17688 · resetVoiceNoteForTests
  function make17688(env) {
    return H.capture(function resetVoiceNoteForTests() {
      env[5] = null;
      env[6] = null;
      return void 0;
    }, env);
  }

  // F28140
  function make28140(env) {
    return H.capture(function fn28140(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (r5) { block = 8; continue; }
            r5 = {};
          case 8:
            r4 = r5.path;
            r3 = "";
            if (!(typeof r4 === "string")) { block = 30; continue; }
            r3 = r5.path;
          case 30:
            if (r3) { block = 37; continue; }
            r1 = void 0;
            return r1;
          case 37:
            r4 = {path: null, positionMs: null, durationMs: null, playing: null};
            r4.path = r3;
            r9 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r8 = r5.positionMs;
            r0 = 0;
            r3 = 0;
            if (!(typeof r8 === "number")) { block = 106; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r8]);
            r3 = 0;
            if (!r10) { block = 106; continue; }
            r3 = r8;
          case 106:
            r3 = Reflect.apply(r6, r7, [r0, r3]);
            r4.positionMs = r3;
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r3 = r5.durationMs;
            r6 = 0;
            if (!(typeof r3 === "number")) { block = 167; continue; }
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r3]);
            r6 = 0;
            if (!r9) { block = 167; continue; }
            r6 = r3;
          case 167:
            r3 = env;
            r6 = Reflect.apply(r7, r8, [r0, r6]);
            r4.durationMs = r6;
            r5 = r5.playing;
            r1 = true;
            r1 = r5 === r1;
            r4.playing = r1;
            r5 = r3[5];
            if (!r5) { block = 225; continue; }
            r6 = r4.path;
            r5 = r3[5];
            if (r6 === r5) { block = 225; continue; }
            r5 = r4.playing;
            if (r5) { block = 238; continue; }
          case 225:
            r3 = r3[9];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r4]);
            return r1;
          case 238:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F28141
  function make28141(env) {
    return H.capture(function fn28141() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env.p;
              r0 = r1[7];
              r3 = r0.delete;
              r2 = env;
              r2 = r2[0];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r0.size;
              r0 = 0;
              if (!(r2 === r0)) { block = 66; continue; }
              r0 = r1[8];
              if (!r0) { block = 66; continue; }
              handler = 58;
              r2 = r1[8];
              r0 = r2.remove;
              r0 = Reflect.apply(r0, r2, []);
              block = 60; continue;
            case 58:
              handler = -1;
              r0 = caught;
            case 60:
              handler = -1;
              r0 = null;
              r1[8] = r0;
            case 66:
              handler = -1;
              r0 = void 0;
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

  // F28142
  function make28142(env) {
    return H.capture(function fn28142(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34653(scope));
    }, env);
  }

  // F28143
  function make28143(env) {
    return H.capture(function fn28143() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make34654(scope));
    }, env);
  }

  // F28144
  function make28144(env) {
    return H.capture(function fn28144(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make34655(scope));
    }, env);
  }

  // F34653 · ?anon_0_
  function make34653(env) {
    return H.capture(function fn34653(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 470; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r10 = 0;
              r9 = void 0;
              r5 = 1;
              r8 = env.p;
              if (r6 === r7) { block = 436; continue; }
            case 49:
              handler = 408;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r10 === r6) { block = 177; continue; }
              if (r5 === r6) { block = 141; continue; }
              if (r4 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[3] = r10;
              block = 122; continue;
            case 86:
              handler = 408;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 408;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 118:
              handler = 408;
              r1[3] = r10;
            case 122:
              handler = 408;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 408;
              if (r3 === r5) { block = 168; continue; }
              if (!(r3 === r4)) { block = 269; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 168:
              handler = 408;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 177:
              handler = 408;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r1[2] = r8;
              r12 = H.scope(null);
              r1[1] = r12;
              r11 = r1[0];
              r12[0] = r11;
              r12[1] = r9;
              r6 = r8[4];
              r6 = Reflect.apply(r6, r9, []);
              r12[1] = r6;
              if (!r6) { block = 235; continue; }
              if (r11) { block = 254; continue; }
            case 235:
              handler = 408;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 254:
              handler = 408;
              r6 = r8[5];
              if (!r6) { block = 269; continue; }
              r6 = r8[5];
              if (!(r6 === r11)) { block = 345; continue; }
            case 269:
              handler = 408;
              r13 = r1[1];
              r11 = r1[2];
              r6 = r13[0];
              r11[5] = r6;
              r1[3] = r5;
              r12 = r13[1];
              r11 = r12.play;
              r6 = {path: null};
              r13 = r13[0];
              r6.path = r13;
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 345:
              handler = 408;
              r6 = r8[13];
              r11 = Reflect.apply(r6, r9, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 380:
              handler = 408;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 399:
              handler = 408;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 408:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 427; continue; }
              r1[4] = r4;
              block = 49; continue;
            case 427:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 436:
              handler = -1;
              if (r3 === r5) { block = 468; continue; }
              if (r3 === r4) { block = 456; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 456:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 468:
              handler = -1;
              throw r0;
            case 470:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F34654 · ?anon_0_
  function make34654(env) {
    return H.capture(function fn34654() {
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
              if (r0 === r4) { block = 306; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 272; continue; }
            case 49:
              handler = 244;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[2] = r10;
              block = 118; continue;
            case 82:
              handler = 244;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 244;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 114:
              handler = 244;
              r1[2] = r10;
            case 118:
              handler = 244;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 244;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r6 = r9[4];
              r11 = Reflect.apply(r6, r8, []);
              if (r11) { block = 175; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 175:
              handler = 244;
              r1[2] = r5;
              r6 = r11.pause;
              r11 = Reflect.apply(r6, r11, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 216:
              handler = 244;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 235:
              handler = 244;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 244:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 263; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 263:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 272:
              handler = -1;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 292; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 292:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 304:
              handler = -1;
              throw r0;
            case 306:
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

  // F34655 · ?anon_0_
  function make34655(env) {
    return H.capture(function fn34655(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 388; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = null;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 354; continue; }
            case 51:
              handler = 326;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 326;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 326;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 326;
              r1[3] = r11;
            case 120:
              handler = 326;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 326;
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 298; continue; }
              r6 = r1[0];
              r12 = r9[4];
              r12 = Reflect.apply(r12, r8, []);
              if (!r6) { block = 179; continue; }
              r13 = r9[5];
              if (!r13) { block = 179; continue; }
              if (!(r13 === r6)) { block = 279; continue; }
            case 179:
              handler = 326;
              if (!r6) { block = 208; continue; }
              r6 = r9[5];
              if (r6) { block = 208; continue; }
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 208:
              handler = 326;
              r9[5] = r10;
              r9[6] = r10;
              if (r12) { block = 238; continue; }
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 238:
              handler = 326;
              r1[3] = r5;
              r6 = r12.stop;
              r12 = Reflect.apply(r6, r12, []);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 279:
              handler = 326;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 298:
              handler = 326;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 317:
              handler = 326;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 326:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 345; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 345:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 354:
              handler = -1;
              if (r3 === r5) { block = 386; continue; }
              if (r3 === r4) { block = 374; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 374:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 386:
              handler = -1;
              throw r0;
            case 388:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make2623(void 0);
};

// Metro 1840 · mediaSegmentsOf
module.exports = function(H) {
  // F1841
  function make1841(env) {
    return H.capture(function module1840(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_mediaSegmentsOf = make12758(scope);
      scope[7] = fn_mediaSegmentsOf;
      const fn_segmentOf = make12759(scope);
      scope[8] = fn_segmentOf;
      scope[12] = make12760(scope);
      scope[13] = make12761(scope);
      scope[14] = make12762(scope);
      scope[18] = make12765(scope);
      scope[19] = make12766(scope);
      scope[20] = make12767(void 0);
      const fn_openStreamedMedia = make12768(scope);
      scope[21] = fn_openStreamedMedia;
      scope[22] = make12769(scope);
      scope[23] = make12770(scope);
      scope[24] = make12771(scope);
      scope[25] = make12772(scope);
      scope[26] = make12773(scope);
      scope[27] = make12774(scope);
      scope[28] = make12775(scope);
      scope[29] = make12776(scope);
      scope[30] = make12777(scope);
      scope[31] = make12778(scope);
      scope[32] = make12779(scope);
      scope[33] = make12780(scope);
      scope[34] = make12781(scope);
      scope[35] = make12782(scope);
      scope[36] = make12783(scope);
      scope[37] = make12784(scope);
      scope[38] = make12785(scope);
      scope[39] = make12786(scope);
      scope[40] = make12787(scope);
      scope[41] = make12788(scope);
      scope[42] = make12789(scope);
      scope[43] = make12790(scope);
      scope[44] = make12791(scope);
      const fn_coveredEnd = make12792(scope);
      scope[45] = fn_coveredEnd;
      const fn_requestSegments = make12794(scope);
      scope[46] = fn_requestSegments;
      scope[47] = make12796(scope);
      scope[48] = make12799(scope);
      scope[49] = make12801(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MEDIA_CHUNK_BYTES = void 0;
      exports.MEDIA_PREFETCH_SEGMENTS = void 0;
      exports.MEDIA_SEGMENT_BYTES = void 0;
      exports.MEDIA_SEGMENT_STALL_MS = void 0;
      exports.canStreamMedia = make12797(scope);
      exports.closeMediaStream = make12795(scope);
      exports.coveredEnd = fn_coveredEnd;
      exports.isStreamableKind = make12802(void 0);
      exports.mediaSegmentsOf = fn_mediaSegmentsOf;
      exports.mediaStreamFailureOf = make12764(scope);
      exports.mergeRange = make12793(scope);
      exports.openMediaCaptions = make12798(scope);
      exports.openStreamedMedia = fn_openStreamedMedia;
      exports.requestSegments = fn_requestSegments;
      exports.segmentOf = fn_segmentOf;
      exports.shareDeliverableMedia = make12800(scope);
      exports.subscribeMediaStreamFails = make12763(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = make12803(scope);
      const value5 = dependencies[5];
      const imported3 = metroRequire(value5);
      const get_DELIVERABLE_CHUNK_BYTES = imported3.DELIVERABLE_CHUNK_BYTES;
      exports.MEDIA_CHUNK_BYTES = get_DELIVERABLE_CHUNK_BYTES;
      const value6 = dependencies[5];
      const imported4 = metroRequire(value6);
      const get_DELIVERABLE_SEGMENT_BYTES = imported4.DELIVERABLE_SEGMENT_BYTES;
      exports.MEDIA_SEGMENT_BYTES = get_DELIVERABLE_SEGMENT_BYTES;
      scope[4] = get_DELIVERABLE_SEGMENT_BYTES;
      exports.MEDIA_PREFETCH_SEGMENTS = 3;
      scope[5] = 3;
      exports.MEDIA_SEGMENT_STALL_MS = 30000;
      scope[6] = 30000;
      scope[9] = null;
      scope[10] = 0;
      scope[11] = null;
      scope[15] = null;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[16] = value8;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[17] = value10;
      return void 0;
    }, env);
  }

  // F12758 · mediaSegmentsOf
  function make12758(env) {
    return H.capture(function mediaSegmentsOf(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_segmentsOf = value4.segmentsOf;
      const value5 = env[4];
      return get_segmentsOf(arg1, arg2, arg3, value5);
    }, env);
  }

  // F12759 · segmentOf
  function make12759(env) {
    return H.capture(function segmentOf(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_segmentOf = value4.segmentOf;
      const value5 = env[4];
      return get_segmentOf(arg1, arg2, value5);
    }, env);
  }

  // F12760 · markPlaying
  function make12760(env) {
    return H.capture(function markPlaying(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r3 = r1[11];
      if (!(r3 === r2)) {
        if (r3) {
          r4 = r1[0];
          r3 = r1[1];
          r3 = r3[7];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.clearDeliverableInUse;
          r3 = r1[11];
          r3 = Reflect.apply(r4, r0, [r3]);
        }
        r1[11] = r2;
        if (r2) {
          r3 = r1[0];
          r1 = r1[1];
          r1 = r1[7];
          r0 = void 0;
          r1 = Reflect.apply(r3, r0, [r1]);
          r1 = r1.markDeliverableInUse;
          r1 = Reflect.apply(r1, r0, [r2]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12761 · assertGeneration
  function make12761(env) {
    return H.capture(function assertGeneration(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[10];
      r3 = arg1;
      if (!(!(r3 === r0))) {
        r4 = arg2;
        r0 = null;
        r1 = r4 == r0;
        r0 = void 0;
        r3 = void 0;
        if (!(r1)) {
          r3 = r4.aborted;
        }
        if (!(r3)) {
          return r0;
        }
      }
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[8];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.DeliverableCancelledError;
      r3 = void 0;
      r6 = r3;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F12762 · assertRun
  function make12762(env) {
    return H.capture(function assertRun(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r2.stopped;
      if (!(r3)) {
        r2 = r2.generation;
        r0 = r1[10];
        if (!(!(r2 === r0))) {
          r0 = void 0;
          return r0;
        }
      }
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[8];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.DeliverableCancelledError;
      r2 = void 0;
      r5 = r2;
      r1 = Reflect.construct(r1, []);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F12763 · subscribeMediaStreamFails
  function make12763(env) {
    return H.capture(function subscribeMediaStreamFails(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r4 = arg1;
              r0[0] = r4;
              r3 = void 0;
              r6 = void 0;
              r5 = void 0;
              r7 = r1[17];
              r2 = r7.add;
              r2 = Reflect.apply(r2, r7, [r4]);
              r7 = r1[16];
              r1 = r7;
              r2 = H.begin(r1);
            case 43:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 148; continue; }
              handler = 141;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r3;
              r9 = void 0;
              if (r8) { block = 85; continue; }
              r9 = r11;
            case 85:
              handler = 141;
              r6 = r9;
              r9 = void 0;
              if (r8) { block = 118; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r3;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 118; continue; }
              r9 = r11;
              r8 = r10;
            case 118:
              handler = 141;
              r5 = r9;
              if (r8) { block = 127; continue; }
              H.close(r7, false);
            case 127:
              handler = 141;
              r8 = r6;
              r7 = r5;
              r7 = Reflect.apply(r4, r3, [r8, r7]);
              block = 43; continue;
            case 141:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 148:
              handler = -1;
              r0 = make23999(r0);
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

  // F12764 · mediaStreamFailureOf
  function make12764(env) {
    return H.capture(function mediaStreamFailureOf(arg1) {
      const value = env[16];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F12765 · reportFailure
  function make12765(env) {
    return H.capture(function reportFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = arg1;
              r2 = r0[16];
              r1 = r2.has;
              r1 = Reflect.apply(r1, r2, [r4]);
              if (r1) { block = 93; continue; }
              r3 = arg2;
              r1 = r2.set;
              r1 = Reflect.apply(r1, r2, [r4, r3]);
              r8 = r0[17];
              r0 = [];
              r7 = 0;
              r9 = r0;
              r1 = H.append(r9, r8, r7);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 62:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 91; continue; }
              handler = 84;
              r5 = Reflect.apply(r5, r0, [r4, r3]);
              block = 62; continue;
            case 84:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 91:
              handler = -1;
              return r0;
            case 93:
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

  // F12766 · stopRun
  function make12766(env) {
    return H.capture(function stopRun() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = r4[9];
      }
      r2 = null;
      if (!(r3 === r2)) {
        r5 = r4[9];
        if (!(!(r5 === r3))) {
          r4[9] = r2;
          r6 = r4[11];
          r5 = r3.filePath;
          if (!(!(r6 === r5))) {
            r5 = r4[11];
            if (!(r5 === r2)) {
              if (r5) {
                r6 = r4[0];
                r5 = r4[1];
                r5 = r5[7];
                r5 = Reflect.apply(r6, r0, [r5]);
                r6 = r5.clearDeliverableInUse;
                r5 = r4[11];
                r5 = Reflect.apply(r6, r0, [r5]);
              }
              r4[11] = r2;
            }
          }
        }
        r1 = true;
        r3.stopped = r1;
        r5 = r3.queued;
        r4 = r5.clear;
        r4 = Reflect.apply(r4, r5, []);
        r5 = r3.prefetch;
        r4 = r5.clear;
        r4 = Reflect.apply(r4, r5, []);
        r3.inFlight = r2;
        r4 = r3.file;
        r3 = r4.close;
        r3 = Reflect.apply(r3, r4, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F12767 · reviveRun
  function make12767(env) {
    return H.capture(function reviveRun(arg1) {
      arg1.failed = false;
      arg1.stopped = false;
      const get_pumpToken = arg1.pumpToken;
      const value = get_pumpToken + 1;
      arg1.pumpToken = value;
      arg1.pumping = false;
      arg1.inFlight = null;
      const get_queued = arg1.queued;
      const get_clear = get_queued.clear;
      Reflect.apply(get_clear, get_queued, []);
      const get_prefetch = arg1.prefetch;
      const get_clear2 = get_prefetch.clear;
      Reflect.apply(get_clear2, get_prefetch, []);
      const get_file = arg1.file;
      const get_reopen = get_file.reopen;
      Reflect.apply(get_reopen, get_file, []);
      return void 0;
    }, env);
  }

  // F12768 · openStreamedMedia
  function make12768(env) {
    return H.capture(function openStreamedMedia(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F12769 · _openStreamedMedia
  function make12769(env) {
    return H.capture(function _openStreamedMedia() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24000(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F12770 · captionsFor
  function make12770(env) {
    return H.capture(function captionsFor(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F12771 · _captionsFor
  function make12771(env) {
    return H.capture(function _captionsFor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24001(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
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

  // F12772 · completeCachedCopy
  function make12772(env) {
    return H.capture(function completeCachedCopy(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F12773 · _completeCachedCopy
  function make12773(env) {
    return H.capture(function _completeCachedCopy() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24002(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F12774 · probeHead
  function make12774(env) {
    return H.capture(function probeHead(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[28];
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

  // F12775 · _probeHead
  function make12775(env) {
    return H.capture(function _probeHead() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24003(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[28] = r2;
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

  // F12776 · openWhole
  function make12776(env) {
    return H.capture(function openWhole(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[30];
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

  // F12777 · _openWhole
  function make12777(env) {
    return H.capture(function _openWhole() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24004(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[30] = r2;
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

  // F12778 · startStream
  function make12778(env) {
    return H.capture(function startStream(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[32];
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

  // F12779 · _startStream
  function make12779(env) {
    return H.capture(function _startStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24005(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[32] = r2;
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

  // F12780 · fetchSegment
  function make12780(env) {
    return H.capture(function fetchSegment(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[34];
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

  // F12781 · _fetchSegment
  function make12781(env) {
    return H.capture(function _fetchSegment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24006(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[34] = r2;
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

  // F12782 · rememberIfComplete
  function make12782(env) {
    return H.capture(function rememberIfComplete(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[36];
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

  // F12783 · _rememberIfComplete
  function make12783(env) {
    return H.capture(function _rememberIfComplete() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24007(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[36] = r2;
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

  // F12784 · pump
  function make12784(env) {
    return H.capture(function pump(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[38];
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

  // F12785 · _pump
  function make12785(env) {
    return H.capture(function _pump() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24008(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[38] = r2;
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

  // F12786 · handleSegmentFailure
  function make12786(env) {
    return H.capture(function handleSegmentFailure(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[40];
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

  // F12787 · _handleSegmentFailure
  function make12787(env) {
    return H.capture(function _handleSegmentFailure() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24009(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[40] = r2;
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

  // F12788 · failRun
  function make12788(env) {
    return H.capture(function failRun(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[42];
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

  // F12789 · _failRun
  function make12789(env) {
    return H.capture(function _failRun() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24010(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[42] = r2;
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

  // F12790 · nextSegment
  function make12790(env) {
    return H.capture(function nextSegment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r4 = make24011(r1);
      r1 = r3.queued;
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r1]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r2 = r3.prefetch;
        r5 = Reflect.apply(r4, r0, [r2]);
      }
      r1 = null;
      if (!(r5 === r1)) {
        r2 = env;
        r4 = r3.totalBytes;
        r6 = r2[0];
        r3 = r2[1];
        r3 = r3[6];
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.segmentOf;
        r2 = r2[4];
        r1 = Reflect.apply(r3, r0, [r5, r4, r2]);
      }
      return r1;
    }, env);
  }

  // F12791 · fillPrefetch
  function make12791(env) {
    return H.capture(function fillPrefetch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r6 = r9.stopped;
            if (r6) { block = 335; continue; }
            r8 = env;
            r6 = r9.target;
            r7 = r6.kind;
            r2 = 1;
            r6 = "audio";
            r4 = r2;
            if (!(r7 === r6)) { block = 46; continue; }
            r4 = r8[5];
          case 46:
            r7 = r8[0];
            r6 = r8[1];
            r6 = r6[6];
            r3 = void 0;
            r6 = Reflect.apply(r7, r3, [r6]);
            r7 = r6.contiguousReady;
            r6 = globalThis;
            r10 = H.globalValue("Array");
            r6 = r10.isArray;
            r10 = Reflect.apply(r6, r10, [r9]);
            r6 = r9;
            if (r10) { block = 101; continue; }
            r6 = r9.ready;
          case 101:
            r6 = Reflect.apply(r7, r3, [r6]);
            r0 = 0;
            if (!(r0 < r4)) { block = 333; continue; }
            r7 = r9.totalBytes;
            r5 = r6 < r7;
            r0 = 0;
            r7 = r6;
            if (!r5) { block = 333; continue; }
          case 136:
            r11 = r9.totalBytes;
            r10 = r8[0];
            r6 = r8[1];
            r6 = r6[6];
            r6 = Reflect.apply(r10, r3, [r6]);
            r10 = r6.segmentOf;
            r6 = r8[4];
            r6 = Reflect.apply(r10, r3, [r7, r11, r6]);
            r11 = r6.start;
            r10 = r9.inFlight;
            r1 = r0;
            if (r11 === r10) { block = 301; continue; }
            r12 = r9.queued;
            r11 = r12.has;
            r10 = r6.start;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 301; continue; }
            r12 = r9.done;
            r11 = r12.has;
            r10 = r6.start;
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 301; continue; }
            r11 = r6.start;
            r10 = H.scope(null);
            r10[0] = r11;
            r12 = r9.ready;
            r11 = r12.some;
            r10 = make24012(r10);
            r10 = Reflect.apply(r11, r12, [r10]);
            if (r10) { block = 301; continue; }
            r12 = r9.prefetch;
            r11 = r12.add;
            r10 = r6.start;
            r10 = Reflect.apply(r11, r12, [r10]);
          case 301:
            r10 = r6.end;
            r1 = r1 + r2;
            if (!(r1 < r4)) { block = 333; continue; }
            r6 = r9.totalBytes;
            r0 = r1;
            r7 = r10;
            if (r7 < r6) { block = 136; continue; }
          case 333:
            return r3;
          case 335:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F12792 · coveredEnd
  function make12792(env) {
    return H.capture(function coveredEnd(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[6];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.contiguousReady;
      r1 = globalThis;
      r4 = H.globalValue("Array");
      r1 = r4.isArray;
      r4 = Reflect.apply(r1, r4, [r3]);
      r1 = r3;
      if (!(r4)) {
        r1 = r3.ready;
      }
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12793 · mergeRange
  function make12793(env) {
    return H.capture(function mergeRange(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_mergeReady = value4.mergeReady;
      return get_mergeReady(arg1, arg2);
    }, env);
  }

  // F12794 · requestSegments
  function make12794(env) {
    return H.capture(function requestSegments(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = H.scope(null);
              r2 = r1[9];
              r3[0] = r2;
              r4 = null;
              if (r2 === r4) { block = 216; continue; }
              r5 = arg1;
              r0 = r2.uri;
              if (!(r0 === r5)) { block = 216; continue; }
              r0 = r2.failed;
              if (r0) { block = 95; continue; }
              r0 = r2.inFlight;
              if (r0 === r4) { block = 106; continue; }
              r0 = globalThis;
              r4 = H.globalValue("Date");
              r0 = r4.now;
              r4 = Reflect.apply(r0, r4, []);
              r0 = r2.inFlightAt;
              r4 = r4 - r0;
              r0 = r1[6];
              if (!(r4 >= r0)) { block = 106; continue; }
            case 95:
              handler = -1;
              r4 = r1[20];
              r0 = void 0;
              r0 = Reflect.apply(r4, r0, [r2]);
            case 106:
              handler = -1;
              r4 = r2.stopped;
              r0 = void 0;
              if (r4) { block = 214; continue; }
              r6 = arg2;
              r4 = arg3;
              r5 = make24013(r3);
              r3 = r1[7];
              r1 = r2.totalBytes;
              r3 = Reflect.apply(r3, r0, [r6, r4, r1]);
              r1 = r3;
              r4 = H.begin(r1);
              r3 = 0;
            case 153:
              handler = -1;
              r6 = r1;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 187; continue; }
              handler = 180;
              r6 = Reflect.apply(r5, r0, [r6]);
              if (r6 === r3) { block = 178; continue; }
              block = 153; continue;
            case 178:
              handler = 180;
              block = 153; continue;
            case 180:
              handler = -1;
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 187:
              handler = -1;
              r1 = r2.queued;
              r1 = r1.size;
              if (!(r1 > r3)) { block = 212; continue; }
              r1 = r2.kick;
              r1 = Reflect.apply(r1, r2, []);
            case 212:
              handler = -1;
              return r0;
            case 214:
              handler = -1;
              return r0;
            case 216:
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

  // F12795 · closeMediaStream
  function make12795(env) {
    return H.capture(function closeMediaStream(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[9];
            r0 = null;
            if (r3 === r0) { block = 43; continue; }
            r4 = arg1;
            r0 = void 0;
            if (r4 === r0) { block = 31; continue; }
            r3 = r3.uri;
            if (!(r4 === r3)) { block = 41; continue; }
          case 31:
            r2 = r2[19];
            r1 = Reflect.apply(r2, r0, []);
            return r0;
          case 41:
            return r0;
          case 43:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F12796 · ensureStreamEvents
  function make12796(env) {
    return H.capture(function ensureStreamEvents() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[15];
      r0 = null;
      if (!(!(r1 === r0))) {
        r3 = r2[0];
        r1 = r2[1];
        r1 = r1[10];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r3 = r1.subscribeMediaStreamEvents;
        r1 = {onNeed: null, onClosed: null};
        r4 = make24014(r2);
        r1.onNeed = r4;
        r4 = make24015(r2);
        r1.onClosed = r4;
        r1 = Reflect.apply(r3, r0, [r1]);
        r2[15] = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12797 · canStreamMedia
  function make12797(env) {
    return H.capture(function canStreamMedia() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_canStreamMediaPlayer = value4.canStreamMediaPlayer;
      return get_canStreamMediaPlayer();
    }, env);
  }

  // F12798 · openMediaCaptions
  function make12798(env) {
    return H.capture(function openMediaCaptions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[48];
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

  // F12799 · _openMediaCaptions
  function make12799(env) {
    return H.capture(function _openMediaCaptions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24016(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[48] = r2;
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

  // F12800 · shareDeliverableMedia
  function make12800(env) {
    return H.capture(function shareDeliverableMedia(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[49];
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

  // F12801 · _shareDeliverableMedia
  function make12801(env) {
    return H.capture(function _shareDeliverableMedia() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24017(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[49] = r2;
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

  // F12802 · isStreamableKind
  function make12802(env) {
    return H.capture(function isStreamableKind(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "video";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "audio";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F12803 · sourceText
  function make12803(env) {
    return H.capture(function sourceText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F23999
  function make23999(env) {
    return H.capture(function fn23999() {
      const get_p = env.p;
      const value = get_p[17];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F24000
  function make24000(env) {
    return H.capture(function fn24000(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[12] = 0;
      scope[13] = 0;
      scope[11] = 0;
      const value2 = H.generator(make32462(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24001
  function make24001(env) {
    return H.capture(function fn24001(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[6] = 0;
      scope[5] = 0;
      scope[7] = 0;
      return H.generator(make32463(scope));
    }, env);
  }

  // F24002
  function make24002(env) {
    return H.capture(function fn24002(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32464(scope));
    }, env);
  }

  // F24003
  function make24003(env) {
    return H.capture(function fn24003(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[7] = 0;
      scope[6] = 0;
      return H.generator(make32465(scope));
    }, env);
  }

  // F24004
  function make24004(env) {
    return H.capture(function fn24004(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[7] = arg8;
      scope[8] = arg9;
      scope[11] = 0;
      scope[12] = 0;
      return H.generator(make32466(scope));
    }, env);
  }

  // F24005
  function make24005(env) {
    return H.capture(function fn24005(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[6] = arg7;
      scope[7] = arg8;
      scope[17] = 0;
      scope[18] = 0;
      scope[15] = 0;
      return H.generator(make32467(scope));
    }, env);
  }

  // F24006
  function make24006(env) {
    return H.capture(function fn24006(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make32468(scope));
    }, env);
  }

  // F24007
  function make24007(env) {
    return H.capture(function fn24007(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make32469(scope));
    }, env);
  }

  // F24008
  function make24008(env) {
    return H.capture(function fn24008(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32470(scope));
    }, env);
  }

  // F24009
  function make24009(env) {
    return H.capture(function fn24009(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32471(scope));
    }, env);
  }

  // F24010
  function make24010(env) {
    return H.capture(function fn24010(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32472(scope));
    }, env);
  }

  // F24011 · first
  function make24011(env) {
    return H.capture(function first(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = void 0;
              r5 = void 0;
              r3 = null;
              r0 = null;
              r1 = arg1;
              r2 = H.begin(r1);
            case 17:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 79; continue; }
              handler = 72;
              r5 = r8;
              r7 = r6[0];
              r7 = r7.inFlight;
              if (r8 === r7) { block = 70; continue; }
              r7 = r0;
              if (r7 === r3) { block = 65; continue; }
              r8 = r5;
              r7 = r0;
              if (!(r8 < r7)) { block = 68; continue; }
            case 65:
              handler = 72;
              r0 = r5;
            case 68:
              handler = 72;
              block = 17; continue;
            case 70:
              handler = 72;
              block = 17; continue;
            case 72:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 79:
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

  // F24012
  function make24012(env) {
    return H.capture(function fn24012(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r3 = env;
      r3 = r3[0];
      r4 = r2.start;
      r0 = r3 >= r4;
      if (r0) {
        r2 = r2.end;
        r0 = r3 < r2;
      }
      return r0;
    }, env);
  }

  // F24013 · _loop
  function make24013(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = H.scope(null);
      r2 = arg1;
      r4[0] = r2;
      r3 = env;
      r3 = r3[0];
      r7 = r3.done;
      r6 = r7.has;
      r5 = r2.start;
      r5 = Reflect.apply(r6, r7, [r5]);
      if (!(r5)) {
        r6 = r3.inFlight;
        r5 = r2.start;
        if (!(r6 === r5)) {
          r6 = r3.ready;
          r5 = r6.some;
          r4 = make32473(r4);
          r4 = Reflect.apply(r5, r6, [r4]);
          if (!(r4)) {
            r6 = r3.prefetch;
            r5 = r6.delete;
            r4 = r2.start;
            r4 = Reflect.apply(r5, r6, [r4]);
            r4 = r3.queued;
            r3 = r4.add;
            r2 = r2.start;
            r2 = Reflect.apply(r3, r4, [r2]);
            r1 = void 0;
            return r1;
          }
          r0 = 0;
          return r0;
        }
        r0 = 0;
        return r0;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F24014 · onNeed
  function make24014(env) {
    return H.capture(function onNeed(arg1) {
      const value = env[46];
      const get_path = arg1.path;
      const get_start = arg1.start;
      const get_end = arg1.end;
      value(get_path, get_start, get_end);
      return void 0;
    }, env);
  }

  // F24015 · onClosed
  function make24015(env) {
    return H.capture(function onClosed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r0 = void 0;
            r3 = "";
            r4 = void 0;
            if (r2 === r3) { block = 18; continue; }
            r4 = r2;
          case 18:
            r2 = env;
            r3 = r2[9];
            r1 = null;
            if (r3 === r1) { block = 52; continue; }
            if (r4 === r0) { block = 44; continue; }
            r3 = r3.uri;
            if (!(r4 === r3)) { block = 52; continue; }
          case 44:
            r2 = r2[19];
            r1 = Reflect.apply(r2, r0, []);
          case 52:
            return r0;
        }
      }
    }, env);
  }

  // F24016
  function make24016(env) {
    return H.capture(function fn24016(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[7] = 0;
      scope[8] = 0;
      const value2 = H.generator(make32474(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24017
  function make24017(env) {
    return H.capture(function fn24017(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[8] = 0;
      scope[9] = 0;
      const value2 = H.generator(make32475(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F32462 · ?anon_0_
  function make32462(env) {
    return H.capture(function fn32462(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2817; continue; }
              r0 = arg2;
              r3 = arg1;
              r25 = r2;
              r7 = 3;
              r24 = 8;
              r23 = 12;
              r5 = 1;
              r22 = 0;
              r21 = void 0;
              r20 = env.p;
              r19 = null;
              r18 = "video";
              r17 = 4;
              r16 = 5;
              r15 = true;
              r14 = 6;
              r13 = 7;
              r12 = 11;
              r11 = 9;
              r10 = 10;
              r9 = 13;
              r8 = 14;
              if (r25 === r7) { block = 2783; continue; }
            case 90:
              handler = 2735;
              r2 = r4;
              r1[13] = r4;
              r25 = r1[12];
              switch (r25) {
                case 0: block = 2394; break;
                case 1: block = 2067; break;
                case 2: block = 1505; break;
                case 3: block = 1405; break;
                case 4: block = 1263; break;
                case 5: block = 1037; break;
                case 6: block = 982; break;
                case 7: block = 840; break;
                case 8: block = 746; break;
                case 9: block = 691; break;
                case 10: block = 645; break;
                case 11: block = 474; break;
                case 12: block = 432; break;
                case 13: block = 119; break;
                default: block = 2563;
              }
              continue;
            case 119:
              handler = 2735;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 400; continue; }
              r27 = r1[8];
              r29 = r1[9];
              r27[15] = r0;
              r26 = r29[14];
              r25 = r27[14];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r29[0];
              r25 = r29[1];
              r25 = r25[10];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.openMediaPlayer;
              r25 = {uri: null, video: null, title: null, stream: null};
              r28 = r27[14];
              r28 = r28.uri;
              r25.uri = r28;
              r28 = r27[2];
              r28 = r28.kind;
              r28 = r28 === r18;
              r25.video = r28;
              r28 = r27[2];
              r28 = r28.name;
              r25.title = r28;
              r28 = {totalBytes: null, segmentBytes: null};
              r30 = r27[14];
              r30 = r30.totalBytes;
              r28.totalBytes = r30;
              r29 = r29[4];
              r28.segmentBytes = r29;
              r25.stream = r28;
              r27 = r27[15];
              r27 = r27.length;
              if (r27 === r22) { block = 312; continue; }
              r27 = r1[8];
              r28 = {captions: null};
              r42 = r27[15];
              r27 = [];
              r43 = r27;
              r41 = 0;
              r29 = H.append(r43, r42, r41);
              r28.captions = r27;
              block = 314; continue;
            case 312:
              handler = 2735;
              r28 = {};
            case 314:
              handler = 2735;
              r27 = r1[8];
              r43 = r25;
              r42 = r28;
              r28 = H.spread(r43, r42);
              r27 = r27[7];
              if (r27 === r21) { block = 356; continue; }
              r28 = r1[8];
              r27 = {startMs: null};
              r28 = r28[7];
              r27.startMs = r28;
              block = 358; continue;
            case 356:
              handler = 2735;
              r27 = {};
            case 358:
              handler = 2735;
              r43 = r25;
              r42 = r27;
              r27 = H.spread(r43, r42);
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[12] = r8;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 400:
              handler = 2735;
              r1[11] = r22;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 423:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 432:
              handler = 2735;
              r25 = r1[8];
              r26 = r1[9];
              r27 = r1[10];
              r6 = r27;
              r1[11] = r22;
              r25[17] = r27;
              r27 = r26[19];
              r26 = r25[14];
              r26 = Reflect.apply(r27, r21, [r26]);
              r25 = r25[17];
              throw r25;
            case 474:
              handler = 2735;
              if (r3 === r5) { block = 636; continue; }
              if (r3 === r4) { block = 617; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r25[14] = r0;
              r28 = r26[14];
              r27 = r25[14];
              r27 = Reflect.apply(r28, r21, [r27]);
              r27 = r26[47];
              r27 = Reflect.apply(r27, r21, []);
              r27 = r25[14];
              r26[9] = r27;
              r26 = r26[12];
              r25 = r25[14];
              r25 = r25.filePath;
              r25 = Reflect.apply(r26, r21, [r25]);
              r25 = r1[8];
              r26 = r1[9];
              r1[11] = r4;
              r30 = r26[23];
              r43 = r25[0];
              r42 = r25[1];
              r41 = r25[2];
              r40 = r25[4];
              r39 = r25[3];
              r44 = void 0;
              r26 = Reflect.apply(r30, r44, [r43, r42, r41, r40, r39]);
              r1[12] = r9;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 617:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 636:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 645:
              handler = 2735;
              if (r3 === r5) { block = 682; continue; }
              if (r3 === r4) { block = 663; continue; }
              r25 = r1[8];
              r25 = r25[16];
              throw r25;
            case 663:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 682:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 691:
              handler = 2735;
              if (r3 === r5) { block = 737; continue; }
              if (r3 === r4) { block = 718; continue; }
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 718:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 737:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 746:
              handler = 2735;
              r25 = r1[8];
              r26 = r1[9];
              r27 = r1[10];
              r6 = r27;
              r1[11] = r22;
              r25[16] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[7];
              r26 = Reflect.apply(r27, r21, [r26]);
              r26 = r26.unlinkQuietly;
              r25 = r25[12];
              r25 = r25.first;
              r25 = r25.bytePath;
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[12] = r10;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 840:
              handler = 2735;
              if (r3 === r5) { block = 973; continue; }
              if (r3 === r4) { block = 954; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r25[13] = r0;
              r29 = r26[13];
              r28 = r25[8];
              r27 = r25[6];
              r27 = Reflect.apply(r29, r21, [r28, r27]);
              r34 = r26[29];
              r43 = r25[0];
              r42 = r25[1];
              r41 = r25[2];
              r40 = r25[4];
              r39 = r25[5];
              r38 = r25[6];
              r37 = r25[13];
              r36 = r25[7];
              r35 = r25[8];
              r44 = void 0;
              r26 = Reflect.apply(r34, r44, [r43, r42, r41, r40, r39, r38, r37, r36, r35]);
              r1[12] = r11;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 954:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 973:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 982:
              handler = 2735;
              if (r3 === r5) { block = 1028; continue; }
              if (r3 === r4) { block = 1009; continue; }
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1009:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1028:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1037:
              handler = 2735;
              if (r3 === r5) { block = 1254; continue; }
              if (r3 === r4) { block = 1235; continue; }
              r25 = r1[8];
              r25[12] = r0;
              r26 = r25[12];
              if (r26 === r19) { block = 1174; continue; }
              r26 = r1[9];
              r1[11] = r5;
              r28 = r26[13];
              r27 = r25[8];
              r26 = r25[6];
              r26 = Reflect.apply(r28, r21, [r27, r26]);
              r1[11] = r22;
              r26 = r1[8];
              r27 = r1[9];
              r34 = r27[31];
              r43 = r26[0];
              r42 = r26[1];
              r41 = r26[2];
              r40 = r26[12];
              r39 = r26[4];
              r38 = r26[5];
              r37 = r26[6];
              r36 = r26[8];
              r44 = void 0;
              r27 = Reflect.apply(r34, r44, [r43, r42, r41, r40, r39, r38, r37, r36]);
              r1[12] = r12;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1174:
              handler = 2735;
              r26 = r1[9];
              r30 = r26[23];
              r43 = r25[0];
              r42 = r25[1];
              r41 = r25[2];
              r40 = r25[4];
              r39 = r25[3];
              r44 = void 0;
              r26 = Reflect.apply(r30, r44, [r43, r42, r41, r40, r39]);
              r1[12] = r13;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1235:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1254:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1263:
              handler = 2735;
              if (r3 === r5) { block = 1396; continue; }
              if (r3 === r4) { block = 1377; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r25[11] = r0;
              r29 = r26[13];
              r28 = r25[8];
              r27 = r25[6];
              r27 = Reflect.apply(r29, r21, [r28, r27]);
              r34 = r26[29];
              r43 = r25[0];
              r42 = r25[1];
              r41 = r25[2];
              r40 = r25[4];
              r39 = r25[5];
              r38 = r25[6];
              r37 = r25[11];
              r36 = r25[7];
              r35 = r25[8];
              r44 = void 0;
              r26 = Reflect.apply(r34, r44, [r43, r42, r41, r40, r39, r38, r37, r36, r35]);
              r1[12] = r14;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1377:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1396:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1405:
              handler = 2735;
              if (r3 === r5) { block = 1496; continue; }
              if (r3 === r4) { block = 1477; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r28 = r26[13];
              r27 = r25[8];
              r26 = r25[6];
              r26 = Reflect.apply(r28, r21, [r27, r26]);
              r26 = {};
              r42 = r25[9];
              r43 = r26;
              r25 = H.spread(r43, r42);
              H.own(r26, "streamed", r15);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 1477:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 1496:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1505:
              handler = 2735;
              if (r3 === r5) { block = 2058; continue; }
              if (r3 === r4) { block = 2039; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r25[9] = r0;
              r28 = r26[13];
              r27 = r25[8];
              r26 = r25[6];
              r26 = Reflect.apply(r28, r21, [r27, r26]);
              r25 = r25[9];
              if (!(r25 === r19)) { block = 1717; continue; }
              r25 = r1[8];
              r25 = r25[0];
              r25 = r25.session;
              r25 = r25.proto;
              if (!(r25 === r4)) { block = 1652; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r31 = r26[27];
              r43 = r25[0];
              r42 = r25[1];
              r41 = r25[2];
              r40 = r25[4];
              r39 = r25[5];
              r38 = r25[6];
              r44 = void 0;
              r26 = Reflect.apply(r31, r44, [r43, r42, r41, r40, r39, r38]);
              r1[12] = r16;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1652:
              handler = 2735;
              r25 = r1[8];
              r26 = r1[9];
              r30 = r26[23];
              r43 = r25[0];
              r42 = r25[1];
              r41 = r25[2];
              r40 = r25[4];
              r39 = r25[3];
              r44 = void 0;
              r26 = Reflect.apply(r30, r44, [r43, r42, r41, r40, r39]);
              r1[12] = r17;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1717:
              handler = 2735;
              r25 = r1[8];
              r25 = r25[3];
              r25 = r25.captions;
              r1[7] = r25;
              if (!(r25 == r19)) { block = 1793; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[9];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.cachedCaptionTrack;
              r26 = r25[1];
              r25 = r25[2];
              r25 = r25.path;
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              r1[7] = r25;
            case 1793:
              handler = 2735;
              r25 = r1[7];
              r1[6] = r25;
              if (!(r25 == r19)) { block = 1813; continue; }
              r25 = [];
              r1[6] = r25;
            case 1813:
              handler = 2735;
              r27 = r1[8];
              r25 = r1[9];
              r26 = r1[6];
              r27[10] = r26;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[10];
              r25 = Reflect.apply(r26, r21, [r25]);
              r26 = r25.openMediaPlayer;
              r25 = {uri: null, video: null, title: null};
              r28 = r27[9];
              r28 = r28.uri;
              r25.uri = r28;
              r28 = r27[2];
              r28 = r28.kind;
              r28 = r28 === r18;
              r25.video = r28;
              r28 = r27[2];
              r28 = r28.name;
              r25.title = r28;
              r27 = r27[10];
              r27 = r27.length;
              if (r27 === r22) { block = 1951; continue; }
              r27 = r1[8];
              r28 = {captions: null};
              r42 = r27[10];
              r27 = [];
              r43 = r27;
              r41 = 0;
              r29 = H.append(r43, r42, r41);
              r28.captions = r27;
              block = 1953; continue;
            case 1951:
              handler = 2735;
              r28 = {};
            case 1953:
              handler = 2735;
              r27 = r1[8];
              r43 = r25;
              r42 = r28;
              r28 = H.spread(r43, r42);
              r27 = r27[7];
              if (r27 === r21) { block = 1995; continue; }
              r28 = r1[8];
              r27 = {startMs: null};
              r28 = r28[7];
              r27.startMs = r28;
              block = 1997; continue;
            case 1995:
              handler = 2735;
              r27 = {};
            case 1997:
              handler = 2735;
              r43 = r25;
              r42 = r27;
              r27 = H.spread(r43, r42);
              r26 = Reflect.apply(r26, r21, [r25]);
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 2039:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 2058:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2067:
              handler = 2735;
              if (r3 === r5) { block = 2385; continue; }
              if (r3 === r4) { block = 2366; continue; }
              r25 = r1[8];
              r25 = r25[3];
              r25 = r25.text;
              r1[4] = r25;
              if (!(r25 == r19)) { block = 2114; continue; }
              r25 = r1[9];
              r25 = r25[3];
              r1[4] = r25;
            case 2114:
              handler = 2735;
              r25 = r1[8];
              r26 = r1[4];
              r25[4] = r26;
              r25 = r25[3];
              r25 = r25.onProgress;
              r1[5] = r25;
              if (!(r25 == r19)) { block = 2153; continue; }
              r25 = make36860(r21);
              r1[5] = r25;
            case 2153:
              handler = 2735;
              r25 = r1[8];
              r26 = r1[9];
              r27 = r1[5];
              r25[5] = r27;
              r27 = r25[3];
              r27 = r27.signal;
              r25[6] = r27;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[9];
              r26 = Reflect.apply(r27, r21, [r26]);
              r27 = r26.resolveStartMs;
              r26 = r25[3];
              r26 = r26.startMs;
              r26 = Reflect.apply(r27, r21, [r26]);
              r25[7] = r26;
              r26 = r25[6];
              r27 = r26 == r19;
              r25 = void 0;
              if (r27) { block = 2243; continue; }
              r25 = r26.aborted;
            case 2243:
              handler = 2735;
              if (r25) { block = 2322; continue; }
              r25 = r1[8];
              r26 = r1[9];
              r27 = r26[10];
              r27 = H.inc(r27);
              r26[10] = r27;
              r25[8] = r27;
              r27 = r26[19];
              r27 = Reflect.apply(r27, r21, []);
              r27 = r26[25];
              r26 = r25[1];
              r25 = r25[2];
              r26 = Reflect.apply(r27, r21, [r26, r25]);
              r1[12] = r4;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 2322:
              handler = 2735;
              r25 = r1[9];
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[8];
              r25 = Reflect.apply(r26, r21, [r25]);
              r25 = r25.DeliverableCancelledError;
              r26 = void 0;
              r44 = r26;
              r25 = Reflect.construct(r25, []);
              r25 = H.isObject(r25) ? r25 : r26;
              throw r25;
            case 2366:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 2385:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2394:
              handler = 2735;
              if (r3 === r5) { block = 2554; continue; }
              if (r3 === r4) { block = 2535; continue; }
              r1[9] = r20;
              r25 = H.scope(null);
              r1[8] = r25;
              r25[3] = r21;
              r26 = r1[0];
              r25[0] = r26;
              r26 = r1[1];
              r25[1] = r26;
              r26 = r1[2];
              r25[2] = r26;
              r26 = r1[3];
              if (!(r26 === r21)) { block = 2460; continue; }
              r26 = {};
            case 2460:
              handler = 2735;
              r25[3] = r26;
              r25[4] = r21;
              r25[5] = r21;
              r25[6] = r21;
              r25[7] = r21;
              r25[8] = r21;
              r25[9] = r21;
              r25[10] = r21;
              r25[11] = r21;
              r25[12] = r21;
              r25[13] = r21;
              r25[14] = r21;
              r25[15] = r21;
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r25 = {value: void 0, done: false};
              return r25;
            case 2535:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 2554:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2563:
              handler = 2735;
              if (r3 === r5) { block = 2726; continue; }
              if (r3 === r4) { block = 2703; continue; }
              r1[11] = r22;
              r25 = r1[8];
              r26 = r1[9];
              r28 = r26[14];
              r27 = r25[14];
              r27 = Reflect.apply(r28, r21, [r27]);
              r28 = r26[37];
              r27 = r25[14];
              r26 = r25[4];
              r26 = Reflect.apply(r28, r21, [r27, r26]);
              r26 = {uri: null, path: null, mediaType: null, byteLength: null, streamed: true};
              r27 = r25[14];
              r27 = r27.uri;
              r26.uri = r27;
              r27 = r25[14];
              r27 = r27.filePath;
              r26.path = r27;
              r27 = r25[14];
              r27 = r27.mediaType;
              r26.mediaType = r27;
              r25 = r25[14];
              r25 = r25.totalBytes;
              r26.byteLength = r25;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r26;
              return r25;
            case 2703:
              handler = 2735;
              r1[11] = r22;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r25 = {value: null, done: true};
              r25.value = r0;
              return r25;
            case 2726:
              handler = 2735;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2735:
              handler = -1;
              r25 = caught;
              r6 = r25;
              r1[10] = r25;
              r25 = r1[11];
              if (r22 === r25) { block = 2774; continue; }
              if (r5 === r25) { block = 2765; continue; }
              r1[12] = r23;
              block = 90; continue;
            case 2765:
              handler = -1;
              r1[12] = r24;
              block = 90; continue;
            case 2774:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 2783:
              handler = -1;
              if (r3 === r5) { block = 2815; continue; }
              if (r3 === r4) { block = 2803; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2803:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2815:
              handler = -1;
              throw r0;
            case 2817:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r43 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r43);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32463 · ?anon_0_
  function make32463(env) {
    return H.capture(function fn32463(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 426; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = true;
              if (r6 === r7) { block = 392; continue; }
            case 51:
              handler = 364;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[6];
              if (r11 === r6) { block = 160; continue; }
              if (r5 === r6) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 101; continue; }
              r1[7] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 101:
              handler = 364;
              r1[7] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 124:
              handler = 364;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 133:
              handler = 364;
              r1[7] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = [];
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 160:
              handler = 364;
              if (r3 === r5) { block = 355; continue; }
              if (r3 === r4) { block = 336; continue; }
              r16 = r1[0];
              r15 = r1[1];
              r14 = r1[2];
              r13 = r1[3];
              r6 = r1[4];
              r12 = r6.captions;
              if (!(r12 === r9)) { block = 311; continue; }
              r12 = r6.withCaptions;
              if (!(r12 === r8)) { block = 288; continue; }
              r1[7] = r5;
              r17 = r10[0];
              r12 = r10[1];
              r12 = r12[9];
              r12 = Reflect.apply(r17, r9, [r12]);
              r12 = r12.loadCaptionTrack;
              r22 = void 0;
              r21 = r16;
              r20 = r15;
              r19 = r14;
              r18 = r13;
              r13 = Reflect.apply(r12, r22, [r21, r20, r19, r18]);
              r1[6] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 288:
              handler = 364;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = [];
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 311:
              handler = 364;
              r12 = r6.captions;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 336:
              handler = 364;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 355:
              handler = 364;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 364:
              handler = -1;
              r6 = caught;
              r12 = r1[7];
              if (r11 === r12) { block = 383; continue; }
              r1[6] = r5;
              block = 51; continue;
            case 383:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 392:
              handler = -1;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 412; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 412:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 424:
              handler = -1;
              throw r0;
            case 426:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32464 · ?anon_0_
  function make32464(env) {
    return H.capture(function fn32464(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 465; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 428; continue; }
              handler = 417;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 181; continue; }
              r5 = 1;
              if (r3 === r5) { block = 172; continue; }
              if (r3 === r4) { block = 153; continue; }
              r5 = r1[2];
              if (r0) { block = 130; continue; }
              r7 = r1[3];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.forgetCached;
              r7 = r5[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 130:
              handler = 417;
              r7 = r5[1];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 153:
              handler = 417;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 172:
              handler = 417;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 181:
              handler = 417;
              r5 = 1;
              if (r3 === r5) { block = 408; continue; }
              if (r3 === r4) { block = 389; continue; }
              r8 = env.p;
              r1[3] = r8;
              r10 = H.scope(null);
              r1[2] = r10;
              r13 = r1[0];
              r7 = r1[1];
              r9 = void 0;
              r10[0] = r9;
              r10[1] = r9;
              r12 = r8[0];
              r11 = r8[1];
              r11 = r11[11];
              r11 = Reflect.apply(r12, r9, [r11]);
              r12 = r11.deliverableCacheKey;
              r11 = r7.presentation;
              r7 = r7.path;
              r11 = Reflect.apply(r12, r9, [r13, r11, r7]);
              r10[0] = r11;
              r12 = r8[0];
              r7 = r8[1];
              r7 = r7[7];
              r7 = Reflect.apply(r12, r9, [r7]);
              r7 = r7.cachedEntry;
              r7 = Reflect.apply(r7, r9, [r11]);
              r10[1] = r7;
              if (r7 === r9) { block = 374; continue; }
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.existsLocally;
              r7 = r7.path;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 374:
              handler = 417;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 389:
              handler = 417;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 408:
              handler = 417;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 417:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 428:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 451; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 451:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 463:
              handler = -1;
              throw r0;
            case 465:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32465 · ?anon_0_
  function make32465(env) {
    return H.capture(function fn32465(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 322; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 285; continue; }
              handler = 274;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 86:
              handler = 274;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 274;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 114:
              handler = 274;
              r5 = 1;
              if (r3 === r5) { block = 265; continue; }
              if (r3 === r4) { block = 246; continue; }
              r7 = env.p;
              r15 = r1[0];
              r14 = r1[1];
              r13 = r1[2];
              r12 = r1[3];
              r11 = r1[4];
              r10 = r1[5];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[12];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.probeProgressiveHead;
              r7 = {api: null, sessionId: null, target: null, text: null, onProgress: null, signal: null};
              r7.api = r15;
              r7.sessionId = r14;
              r7.target = r13;
              r7.text = r12;
              r7.onProgress = r11;
              r7.signal = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[7] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 246:
              handler = 274;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 265:
              handler = 274;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 274:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 285:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 320; continue; }
              if (r3 === r4) { block = 308; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 308:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 320:
              handler = -1;
              throw r0;
            case 322:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32466 · ?anon_0_
  function make32466(env) {
    return H.capture(function fn32466(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 720; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 683; continue; }
              handler = 672;
              r2 = r4;
              r1[12] = r4;
              r7 = r1[11];
              r13 = 0;
              if (r13 === r7) { block = 476; continue; }
              r5 = 1;
              if (r5 === r7) { block = 170; continue; }
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 142; continue; }
              r7 = r1[9];
              r8 = r1[10];
              r11 = r8[13];
              r10 = r7[4];
              r9 = r7[1];
              r8 = void 0;
              r8 = Reflect.apply(r11, r8, [r10, r9]);
              r8 = {};
              r22 = r7[5];
              r23 = r8;
              r7 = H.spread(r23, r22);
              r7 = true;
              H.own(r8, "streamed", r7);
              r2 = r6;
              r1[12] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 142:
              handler = 672;
              r2 = r6;
              r1[12] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 161:
              handler = 672;
              r2 = r6;
              r1[12] = r6;
              throw r0;
            case 170:
              handler = 672;
              if (r3 === r5) { block = 467; continue; }
              if (r3 === r4) { block = 448; continue; }
              r10 = r1[9];
              r7 = r1[10];
              r10[5] = r0;
              r12 = r7[13];
              r11 = r10[4];
              r8 = r10[1];
              r9 = void 0;
              r8 = Reflect.apply(r12, r9, [r11, r8]);
              r11 = r7[12];
              r8 = r10[5];
              r8 = r8.path;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[10];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.openMediaPlayer;
              r7 = {uri: null, video: null, title: null};
              r11 = r10[5];
              r11 = r11.uri;
              r7.uri = r11;
              r11 = r10[0];
              r12 = r11.kind;
              r11 = "video";
              r11 = r12 === r11;
              r7.video = r11;
              r11 = r10[0];
              r11 = r11.name;
              r7.title = r11;
              r10 = r10[2];
              r10 = r10.length;
              if (r10 === r13) { block = 360; continue; }
              r10 = r1[9];
              r11 = {captions: null};
              r22 = r10[2];
              r10 = [];
              r23 = r10;
              r21 = 0;
              r12 = H.append(r23, r22, r21);
              r11.captions = r10;
              block = 362; continue;
            case 360:
              handler = 672;
              r11 = {};
            case 362:
              handler = 672;
              r10 = r1[9];
              r23 = r7;
              r22 = r11;
              r11 = H.spread(r23, r22);
              r10 = r10[3];
              if (r10 === r9) { block = 404; continue; }
              r11 = r1[9];
              r10 = {startMs: null};
              r11 = r11[3];
              r10.startMs = r11;
              block = 406; continue;
            case 404:
              handler = 672;
              r10 = {};
            case 406:
              handler = 672;
              r23 = r7;
              r22 = r10;
              r10 = H.spread(r23, r22);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 448:
              handler = 672;
              r2 = r6;
              r1[12] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 467:
              handler = 672;
              r2 = r6;
              r1[12] = r6;
              throw r0;
            case 476:
              handler = 672;
              r5 = 1;
              if (r3 === r5) { block = 663; continue; }
              if (r3 === r4) { block = 644; continue; }
              r7 = env.p;
              r1[10] = r7;
              r8 = H.scope(null);
              r1[9] = r8;
              r15 = r1[0];
              r22 = r1[1];
              r13 = r1[2];
              r8[0] = r13;
              r19 = r1[3];
              r20 = r1[4];
              r10 = r1[5];
              r8[1] = r10;
              r9 = r1[6];
              r8[2] = r9;
              r9 = r1[7];
              r8[3] = r9;
              r9 = r1[8];
              r8[4] = r9;
              r9 = void 0;
              r8[5] = r9;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[13];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.fetchDeliverableFile;
              r18 = make36861(r9);
              r24 = void 0;
              r23 = r15;
              r21 = r13;
              r17 = void 0;
              r16 = r10;
              r7 = Reflect.apply(r8, r24, [r23, r22, r21, r20, r19, r18, r17, r16]);
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 644:
              handler = 672;
              r2 = r6;
              r1[12] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 663:
              handler = 672;
              r2 = r6;
              r1[12] = r6;
              throw r0;
            case 672:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[12] = r6;
              throw r5;
            case 683:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 718; continue; }
              if (r3 === r4) { block = 706; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 706:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 718:
              handler = -1;
              throw r0;
            case 720:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32467 · ?anon_0_
  function make32467(env) {
    return H.capture(function fn32467(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[18];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2191; continue; }
              r0 = arg2;
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 7;
              r5 = 1;
              r20 = 0;
              r19 = env.p;
              r18 = void 0;
              r17 = globalThis;
              r16 = "/";
              r15 = "";
              r14 = 10;
              r13 = 8;
              r12 = 5;
              r11 = "file://";
              r10 = 4;
              r9 = 6;
              r8 = 9;
              if (r22 === r7) { block = 2157; continue; }
            case 86:
              handler = 2109;
              r2 = r4;
              r1[18] = r4;
              r22 = r1[17];
              switch (r22) {
                case 0: block = 1766; break;
                case 1: block = 1481; break;
                case 2: block = 734; break;
                case 3: block = 611; break;
                case 4: block = 569; break;
                case 5: block = 430; break;
                case 6: block = 371; break;
                case 7: block = 351; break;
                case 8: block = 174; break;
                case 9: block = 115; break;
                default: block = 2046;
              }
              continue;
            case 115:
              handler = 2109;
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 146; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r23 = r1[10];
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 146:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 165:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 174:
              handler = 2109;
              if (r3 === r5) { block = 342; continue; }
              r1[10] = r0;
              if (r3 === r4) { block = 219; continue; }
              r22 = r1[13];
              r23 = r1[14];
              r23 = r23[14];
              r22 = r22[12];
              r22 = Reflect.apply(r23, r18, [r22]);
              r1[15] = r5;
              block = 1208; continue;
            case 219:
              handler = 2109;
              r1[15] = r5;
              r22 = r1[8];
              H.close(r22, false);
              r1[15] = r20;
              r22 = r1[13];
              r23 = r1[14];
              r24 = r22[12];
              r26 = r24.queued;
              r25 = r26.delete;
              r24 = r22[13];
              r24 = r24.start;
              r24 = Reflect.apply(r25, r26, [r24]);
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[7];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.unlinkQuietly;
              r22 = r22[3];
              r22 = r22.first;
              r22 = r22.bytePath;
              r23 = Reflect.apply(r23, r18, [r22]);
              r1[17] = r8;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 342:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 351:
              handler = 2109;
              r22 = r1[16];
              r6 = r22;
              r1[15] = r5;
              r23 = r1[8];
              H.close(r23, true);
              throw r22;
            case 371:
              handler = 2109;
              if (r3 === r5) { block = 421; continue; }
              if (r3 === r4) { block = 402; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r23 = r1[11];
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 402:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 421:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 430:
              handler = 2109;
              if (r3 === r5) { block = 560; continue; }
              r1[11] = r0;
              if (!(r3 === r4)) { block = 1159; continue; }
              r1[15] = r20;
              r22 = r1[13];
              r23 = r1[14];
              r24 = r22[12];
              r26 = r24.queued;
              r25 = r26.delete;
              r24 = r22[13];
              r24 = r24.start;
              r24 = Reflect.apply(r25, r26, [r24]);
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[7];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.unlinkQuietly;
              r22 = r22[3];
              r22 = r22.first;
              r22 = r22.bytePath;
              r23 = Reflect.apply(r23, r18, [r22]);
              r1[17] = r9;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 560:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 569:
              handler = 2109;
              if (r3 === r5) { block = 602; continue; }
              if (r3 === r4) { block = 583; continue; }
              r22 = r1[12];
              throw r22;
            case 583:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 602:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 611:
              handler = 2109;
              r22 = r1[13];
              r23 = r1[14];
              r24 = r1[16];
              r6 = r24;
              r1[12] = r24;
              r1[15] = r20;
              r24 = r22[12];
              r26 = r24.queued;
              r25 = r26.delete;
              r24 = r22[13];
              r24 = r24.start;
              r24 = Reflect.apply(r25, r26, [r24]);
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[7];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.unlinkQuietly;
              r22 = r22[3];
              r22 = r22.first;
              r22 = r22.bytePath;
              r23 = Reflect.apply(r23, r18, [r22]);
              r1[17] = r10;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 734:
              handler = 2109;
              if (r3 === r5) { block = 1472; continue; }
              if (r3 === r4) { block = 1453; continue; }
              r22 = r1[13];
              r23 = r1[14];
              r22[11] = r0;
              r24 = {target: null, generation: null, filePath: null, uri: null, totalBytes: null, mediaType: null, ready: null, queued: null, prefetch: null, done: null, inFlight: null, inFlightAt: 0, pumpToken: 0, kick: null, file: null, stopped: false, pumping: false, failed: false};
              r25 = r22[2];
              r24.target = r25;
              r25 = r22[7];
              r24.generation = r25;
              r25 = r22[10];
              r24.filePath = r25;
              r26 = r22[10];
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r11, [r26]);
              r24.uri = r25;
              r25 = r22[3];
              r25 = r25.totalBytes;
              r24.totalBytes = r25;
              r25 = r22[3];
              r25 = r25.mediaType;
              r24.mediaType = r25;
              r25 = r22[11];
              r25 = r25.ready;
              r24.ready = r25;
              r25 = H.globalValue("Set");
              r26 = void 0;
              r31 = r26;
              r25 = Reflect.construct(r25, []);
              r25 = H.isObject(r25) ? r25 : r26;
              r24.queued = r25;
              r25 = H.globalValue("Set");
              r26 = void 0;
              r31 = r26;
              r25 = Reflect.construct(r25, []);
              r25 = H.isObject(r25) ? r25 : r26;
              r24.prefetch = r25;
              r25 = H.globalValue("Set");
              r26 = void 0;
              r31 = r26;
              r25 = Reflect.construct(r25, []);
              r25 = H.isObject(r25) ? r25 : r26;
              r24.done = r25;
              r25 = make36862(r18);
              r24.kick = r25;
              r25 = r22[11];
              r24.file = r25;
              r22[12] = r24;
              r25 = r22[12];
              r24 = make36863(r22);
              r25.kick = r24;
              r25 = r22[11];
              r24 = make36864(r22);
              r25.guard = r24;
              r25 = r22[11];
              r24 = make36865(r22);
              r24 = Reflect.apply(r24, r18, []);
              r25.onLanded = r24;
              r24 = r23[8];
              r23 = r22[12];
              r23 = r23.totalBytes;
              r23 = Reflect.apply(r24, r18, [r20, r23]);
              r22[13] = r23;
              r23 = r22[12];
              r24 = r23.queued;
              r23 = r24.add;
              r22 = r22[13];
              r22 = r22.start;
              r22 = Reflect.apply(r23, r24, [r22]);
              r22 = r1[13];
              r1[15] = r5;
              r23 = r22[12];
              r24 = r23.ready;
              r23 = r24.some;
              r22 = make36866(r22);
              r22 = Reflect.apply(r23, r24, [r22]);
              if (r22) { block = 1159; continue; }
              r22 = r1[13];
              r26 = r22[11];
              r25 = r26.write;
              r23 = r22[3];
              r24 = r23.first;
              r23 = r22[13];
              r22 = r22[6];
              r23 = Reflect.apply(r25, r26, [r24, r23, r22]);
              r1[17] = r12;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1159:
              handler = 2109;
              r22 = r1[13];
              r23 = r1[14];
              r24 = r23[14];
              r23 = r22[12];
              r23 = Reflect.apply(r24, r18, [r23]);
              r22 = r22[12];
              r22 = r22.ready;
              r1[9] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[9] = r23;
              r1[8] = r22;
            case 1208:
              handler = 2109;
              r23 = r1[9];
              r22 = r1[8];
              step = H.next(r22); if (step) { r24 = step.value; } else { r22 = r24 = void 0; };
              r1[8] = r22;
              if (r22 === r18) { block = 1341; continue; }
              r22 = r1[13];
              r23 = r1[14];
              r1[15] = r4;
              r22[14] = r24;
              r25 = r23[14];
              r24 = r22[12];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[10];
              r23 = Reflect.apply(r24, r18, [r23]);
              r25 = r23.supplyMediaRange;
              r23 = r22[12];
              r24 = r23.uri;
              r23 = r22[14];
              r23 = r23.start;
              r22 = r22[14];
              r22 = r22.end;
              r23 = Reflect.apply(r25, r18, [r24, r23, r22]);
              r1[17] = r13;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1341:
              handler = 2109;
              r1[15] = r20;
              r22 = r1[13];
              r23 = r1[14];
              r24 = r22[12];
              r26 = r24.queued;
              r25 = r26.delete;
              r24 = r22[13];
              r24 = r24.start;
              r24 = Reflect.apply(r25, r26, [r24]);
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[7];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.unlinkQuietly;
              r22 = r22[3];
              r22 = r22.first;
              r22 = r22.bytePath;
              r23 = Reflect.apply(r23, r18, [r22]);
              r1[17] = r14;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1453:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1472:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1481:
              handler = 2109;
              if (r3 === r5) { block = 1757; continue; }
              if (r3 === r4) { block = 1738; continue; }
              r25 = r1[13];
              r22 = r1[14];
              r26 = r25[9];
              r24 = r22[0];
              r23 = r22[1];
              r23 = r23[11];
              r23 = Reflect.apply(r24, r18, [r23]);
              r27 = r23.deliverableCacheName;
              r24 = r25[8];
              r23 = r25[2];
              r23 = r23.name;
              r24 = Reflect.apply(r27, r18, [r24, r23]);
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r15, [r26, r16, r24]);
              r25[10] = r23;
              r26 = r22[13];
              r24 = r25[7];
              r23 = r25[6];
              r23 = Reflect.apply(r26, r18, [r24, r23]);
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[12];
              r22 = Reflect.apply(r23, r18, [r22]);
              r24 = r22.ProgressiveFile;
              r23 = r24.open;
              r22 = {api: null, sessionId: null, target: null, key: null, filePath: null, totalBytes: null, text: null, onProgress: null, signal: null};
              r26 = r25[0];
              r22.api = r26;
              r26 = r25[1];
              r22.sessionId = r26;
              r26 = r25[2];
              r22.target = r26;
              r26 = r25[8];
              r22.key = r26;
              r26 = r25[10];
              r22.filePath = r26;
              r26 = r25[3];
              r26 = r26.totalBytes;
              r22.totalBytes = r26;
              r26 = r25[4];
              r22.text = r26;
              r26 = r25[5];
              r22.onProgress = r26;
              r25 = r25[6];
              r22.signal = r25;
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[17] = r4;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1738:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1757:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1766:
              handler = 2109;
              if (r3 === r5) { block = 2037; continue; }
              if (r3 === r4) { block = 2018; continue; }
              r1[14] = r19;
              r22 = H.scope(r19);
              r1[13] = r22;
              r23 = r1[0];
              r22[0] = r23;
              r26 = r1[1];
              r22[1] = r26;
              r23 = r1[2];
              r22[2] = r23;
              r24 = r1[3];
              r22[3] = r24;
              r24 = r1[4];
              r22[4] = r24;
              r24 = r1[5];
              r22[5] = r24;
              r24 = r1[6];
              r22[6] = r24;
              r24 = r1[7];
              r22[7] = r24;
              r22[8] = r18;
              r22[9] = r18;
              r22[10] = r18;
              r22[11] = r18;
              r22[12] = r18;
              r22[13] = r18;
              r22[14] = r18;
              r25 = r19[0];
              r24 = r19[1];
              r24 = r24[11];
              r24 = Reflect.apply(r25, r18, [r24]);
              r25 = r24.deliverableCacheKey;
              r24 = r23.presentation;
              r23 = r23.path;
              r23 = Reflect.apply(r25, r18, [r26, r24, r23]);
              r22[8] = r23;
              r24 = r19[0];
              r23 = r19[1];
              r23 = r23[7];
              r23 = Reflect.apply(r24, r18, [r23]);
              r23 = r23.cacheDir;
              r23 = Reflect.apply(r23, r18, []);
              r22[9] = r23;
              r24 = r19[0];
              r22 = r19[1];
              r22 = r22[7];
              r22 = Reflect.apply(r24, r18, [r22]);
              r22 = r22.ensureDir;
              r23 = Reflect.apply(r22, r18, [r23]);
              r1[17] = r5;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 2018:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 2037:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2046:
              handler = 2109;
              if (r3 === r5) { block = 2100; continue; }
              if (r3 === r4) { block = 2081; continue; }
              r22 = r1[13];
              r23 = r22[12];
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 2081:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 2100:
              handler = 2109;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2109:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[16] = r22;
              r22 = r1[15];
              if (r20 === r22) { block = 2148; continue; }
              if (r5 === r22) { block = 2139; continue; }
              r1[17] = r21;
              block = 86; continue;
            case 2139:
              handler = -1;
              r1[17] = r7;
              block = 86; continue;
            case 2148:
              handler = -1;
              r2 = r7;
              r1[18] = r7;
              throw r6;
            case 2157:
              handler = -1;
              if (r3 === r5) { block = 2189; continue; }
              if (r3 === r4) { block = 2177; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2177:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2189:
              handler = -1;
              throw r0;
            case 2191:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[18] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32468 · ?anon_0_
  function make32468(env) {
    return H.capture(function fn32468(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 386; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 349; continue; }
              handler = 338;
              r2 = r4;
              r1[2] = r4;
              r5 = r1[3];
              r10 = 0;
              if (r10 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 338;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 338;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 338;
              r5 = 1;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 310; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r9 = r8.stopped;
              if (r9) { block = 265; continue; }
              r9 = globalThis;
              r13 = H.globalValue("Math");
              r12 = r13.min;
              r11 = r7.end;
              r9 = r8.totalBytes;
              r11 = Reflect.apply(r12, r13, [r11, r9]);
              r9 = r7.start;
              r9 = r11 - r9;
              if (r9 > r10) { block = 210; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 210:
              handler = 338;
              r10 = r8.file;
              r9 = r10.ensure;
              r8 = r7.start;
              r7 = r7.end;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 265:
              handler = 338;
              r5 = env.p;
              r8 = r5[0];
              r5 = r5[1];
              r7 = r5[8];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r5 = r5.DeliverableCancelledError;
              r7 = void 0;
              r16 = r7;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 310:
              handler = 338;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 329:
              handler = 338;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 338:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 349:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 372; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 372:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 384:
              handler = -1;
              throw r0;
            case 386:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F32469 · ?anon_0_
  function make32469(env) {
    return H.capture(function fn32469(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 605; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 568; continue; }
              handler = 557;
              r2 = r4;
              r1[6] = r4;
              r5 = r1[5];
              r14 = 0;
              if (r14 === r5) { block = 343; continue; }
              r5 = 1;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 315; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r9 = r5[2];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r10 = r7[14];
              r9 = r5[1];
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[7];
              r9 = Reflect.apply(r10, r8, [r9]);
              r11 = r9.rememberCached;
              r10 = r7[0];
              r9 = r7[1];
              r9 = r9[11];
              r9 = Reflect.apply(r10, r8, [r9]);
              r13 = r9.deliverableCacheKey;
              r12 = r5[0];
              r9 = r5[1];
              r9 = r9.target;
              r10 = r9.presentation;
              r9 = r5[1];
              r9 = r9.target;
              r9 = r9.path;
              r10 = Reflect.apply(r13, r8, [r12, r10, r9]);
              r9 = {uri: null, path: null, mediaType: null, byteLength: null};
              r12 = r5[1];
              r12 = r12.uri;
              r9.uri = r12;
              r12 = r5[1];
              r12 = r12.filePath;
              r9.path = r12;
              r12 = r5[1];
              r12 = r12.mediaType;
              r9.mediaType = r12;
              r12 = r5[1];
              r12 = r12.totalBytes;
              r9.byteLength = r12;
              r9 = Reflect.apply(r11, r8, [r10, r9]);
              r7 = r7[9];
              r5 = r5[1];
              if (!(r7 === r5)) { block = 296; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r7 = r7[19];
              r5 = r5[1];
              r5 = Reflect.apply(r7, r8, [r5]);
            case 296:
              handler = 557;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 315:
              handler = 557;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 334:
              handler = 557;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 343:
              handler = 557;
              r5 = 1;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 529; continue; }
              r8 = env.p;
              r1[4] = r8;
              r9 = H.scope(null);
              r1[3] = r9;
              r7 = r1[0];
              r9[0] = r7;
              r7 = r1[1];
              r9[1] = r7;
              r10 = r1[2];
              r9[2] = r10;
              r13 = r7.ready;
              r12 = r13.reduce;
              r9 = void 0;
              r11 = make36867(r9);
              r12 = Reflect.apply(r12, r13, [r11, r14]);
              r11 = r7.totalBytes;
              if (r12 < r11) { block = 510; continue; }
              r10 = Reflect.apply(r10, r9, []);
              r10 = r8[14];
              r10 = Reflect.apply(r10, r9, [r7]);
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.forgetDeliverableResume;
              r7 = r7.filePath;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 510:
              handler = 557;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 529:
              handler = 557;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 548:
              handler = 557;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 557:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 568:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 603; continue; }
              if (r3 === r4) { block = 591; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 591:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 603:
              handler = -1;
              throw r0;
            case 605:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32470 · ?anon_0_
  function make32470(env) {
    return H.capture(function fn32470(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 1416; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = false;
              r14 = globalThis;
              r13 = void 0;
              r12 = 5;
              r11 = null;
              r10 = true;
              r9 = env.p;
              r8 = 4;
              if (r17 === r7) { block = 1382; continue; }
            case 63:
              handler = 1321;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 709; continue; }
              if (r5 === r17) { block = 660; continue; }
              if (r4 === r17) { block = 606; continue; }
              if (r7 === r17) { block = 541; continue; }
              if (r8 === r17) { block = 239; continue; }
              if (r3 === r5) { block = 230; continue; }
              if (r3 === r4) { block = 126; continue; }
              r1[5] = r4;
              block = 360; continue;
            case 126:
              handler = 1321;
              r1[5] = r5;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.inFlight;
              r17 = r17[4];
              r17 = r17.start;
              if (!(r18 === r17)) { block = 171; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.inFlight = r11;
            case 171:
              handler = 1321;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.pumpToken;
              r17 = r17[2];
              if (!(r18 === r17)) { block = 211; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.pumping = r15;
            case 211:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 230:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 239:
              handler = 1321;
              if (r3 === r5) { block = 532; continue; }
              if (r3 === r4) { block = 428; continue; }
              if (r0) { block = 360; continue; }
              r1[5] = r5;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.inFlight;
              r17 = r17[4];
              r17 = r17.start;
              if (!(r18 === r17)) { block = 301; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.inFlight = r11;
            case 301:
              handler = 1321;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.pumpToken;
              r17 = r17[2];
              if (!(r18 === r17)) { block = 341; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.pumping = r15;
            case 341:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 360:
              handler = 1321;
              r1[5] = r5;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.inFlight;
              r17 = r17[4];
              r17 = r17.start;
              if (!(r18 === r17)) { block = 405; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.inFlight = r11;
            case 405:
              handler = 1321;
              r17 = r1[2];
              r17 = r17[3];
              r17 = Reflect.apply(r17, r13, []);
              if (r17) { block = 873; continue; }
              block = 814; continue;
            case 428:
              handler = 1321;
              r1[5] = r5;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.inFlight;
              r17 = r17[4];
              r17 = r17.start;
              if (!(r18 === r17)) { block = 473; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.inFlight = r11;
            case 473:
              handler = 1321;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.pumpToken;
              r17 = r17[2];
              if (!(r18 === r17)) { block = 513; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.pumping = r15;
            case 513:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 532:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 541:
              handler = 1321;
              r17 = r1[2];
              r18 = r1[3];
              r20 = r1[4];
              r6 = r20;
              r1[5] = r4;
              r19 = r18[39];
              r18 = r17[0];
              r17 = r17[1];
              r18 = Reflect.apply(r19, r13, [r18, r20, r17]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 606:
              handler = 1321;
              r18 = r1[2];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r5;
              r19 = r18[0];
              r19 = r19.inFlight;
              r18 = r18[4];
              r18 = r18.start;
              if (!(r19 === r18)) { block = 658; continue; }
              r18 = r1[2];
              r18 = r18[0];
              r18.inFlight = r11;
            case 658:
              handler = 1321;
              throw r17;
            case 660:
              handler = 1321;
              r18 = r1[2];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r19 = r18[0];
              r19 = r19.pumpToken;
              r18 = r18[2];
              if (!(r19 === r18)) { block = 707; continue; }
              r18 = r1[2];
              r18 = r18[0];
              r18.pumping = r15;
            case 707:
              handler = 1321;
              throw r17;
            case 709:
              handler = 1321;
              if (r3 === r5) { block = 1312; continue; }
              if (r3 === r4) { block = 1293; continue; }
              r1[3] = r9;
              r18 = H.scope(r9);
              r1[2] = r18;
              r17 = r1[0];
              r18[0] = r17;
              r19 = r1[1];
              r18[1] = r19;
              r18[2] = r13;
              r18[3] = r13;
              r18[4] = r13;
              r19 = r17.pumping;
              if (r19) { block = 1274; continue; }
              r17.pumping = r10;
              r17 = r17.pumpToken;
              r18[2] = r17;
              r17 = make36868(r18);
              r18[3] = r17;
              r1[5] = r5;
              r17 = Reflect.apply(r17, r13, []);
              if (r17) { block = 873; continue; }
            case 814:
              handler = 1321;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.pumpToken;
              r17 = r17[2];
              if (!(r18 === r17)) { block = 854; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.pumping = r15;
            case 854:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 873:
              handler = 1321;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r18[43];
              r18 = r17[0];
              r18 = Reflect.apply(r19, r13, [r18]);
              r17[4] = r18;
              r17 = r17[4];
              if (!(r17 === r11)) { block = 993; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r19 = r18[45];
              r18 = r17[0];
              r18 = Reflect.apply(r19, r13, [r18]);
              r17 = r17[0];
              r17 = r17.totalBytes;
              if (r18 >= r17) { block = 1215; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r20 = r18[44];
              r19 = r17[0];
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r18[43];
              r18 = r17[0];
              r18 = Reflect.apply(r19, r13, [r18]);
              r17[4] = r18;
              r17 = r17[4];
              if (r17 === r11) { block = 1156; continue; }
            case 993:
              handler = 1321;
              r17 = r1[2];
              r18 = r17[0];
              r20 = r18.queued;
              r19 = r20.delete;
              r18 = r17[4];
              r18 = r18.start;
              r18 = Reflect.apply(r19, r20, [r18]);
              r18 = r17[0];
              r20 = r18.prefetch;
              r19 = r20.delete;
              r18 = r17[4];
              r18 = r18.start;
              r18 = Reflect.apply(r19, r20, [r18]);
              r19 = r17[0];
              r18 = r17[4];
              r18 = r18.start;
              r19.inFlight = r18;
              r18 = r17[0];
              r19 = H.globalValue("Date");
              r17 = r19.now;
              r17 = Reflect.apply(r17, r19, []);
              r18.inFlightAt = r17;
              r17 = r1[2];
              r18 = r1[3];
              r1[5] = r7;
              r19 = r18[33];
              r18 = r17[0];
              r17 = r17[4];
              r18 = Reflect.apply(r19, r13, [r18, r17]);
              r1[6] = r12;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1156:
              handler = 1321;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.pumpToken;
              r17 = r17[2];
              if (!(r18 === r17)) { block = 1196; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.pumping = r15;
            case 1196:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1215:
              handler = 1321;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[0];
              r18 = r18.pumpToken;
              r17 = r17[2];
              if (!(r18 === r17)) { block = 1255; continue; }
              r17 = r1[2];
              r17 = r17[0];
              r17.pumping = r15;
            case 1255:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1274:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1293:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1312:
              handler = 1321;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1321:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 1373; continue; }
              if (r5 === r17) { block = 1364; continue; }
              if (r4 === r17) { block = 1355; continue; }
              r1[6] = r7;
              block = 63; continue;
            case 1355:
              handler = -1;
              r1[6] = r4;
              block = 63; continue;
            case 1364:
              handler = -1;
              r1[6] = r5;
              block = 63; continue;
            case 1373:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1382:
              handler = -1;
              if (r3 === r5) { block = 1414; continue; }
              if (r3 === r4) { block = 1402; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1402:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1414:
              handler = -1;
              throw r0;
            case 1416:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32471 · ?anon_0_
  function make32471(env) {
    return H.capture(function fn32471(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 446; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 409; continue; }
              handler = 398;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 86:
              handler = 398;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 398;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 114:
              handler = 398;
              r5 = 1;
              if (r3 === r5) { block = 389; continue; }
              if (r3 === r4) { block = 370; continue; }
              r10 = r1[0];
              r11 = r1[1];
              r12 = r1[2];
              r7 = r10.stopped;
              if (r7) { block = 351; continue; }
              r7 = r10.failed;
              if (r7) { block = 351; continue; }
              r7 = env.p;
              r13 = r7[0];
              r8 = r7[1];
              r8 = r8[8];
              r9 = void 0;
              r8 = Reflect.apply(r13, r9, [r8]);
              r8 = r8.DeliverableCancelledError;
              r8 = r11 instanceof r8;
              if (r8) { block = 332; continue; }
              r8 = null;
              r8 = r11 == r8;
              r13 = void 0;
              if (r8) { block = 221; continue; }
              r13 = r11.name;
            case 221:
              handler = 398;
              r8 = "AbortError";
              if (r13 === r8) { block = 313; continue; }
              r8 = true;
              r10.failed = r8;
              r8 = globalThis;
              r8 = H.globalValue("Error");
              r8 = r11 instanceof r8;
              if (!r8) { block = 260; continue; }
              r8 = r11.message;
              if (r8) { block = 271; continue; }
            case 260:
              handler = 398;
              r8 = "svc.file.networkDown";
              r8 = Reflect.apply(r12, r9, [r8]);
              block = 276; continue;
            case 271:
              handler = 398;
              r8 = r11.message;
            case 276:
              handler = 398;
              r7 = r7[41];
              r7 = Reflect.apply(r7, r9, [r10, r8]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 313:
              handler = 398;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 332:
              handler = 398;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 351:
              handler = 398;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 370:
              handler = 398;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 389:
              handler = 398;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 398:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 409:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 444; continue; }
              if (r3 === r4) { block = 432; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 432:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 444:
              handler = -1;
              throw r0;
            case 446:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32472 · ?anon_0_
  function make32472(env) {
    return H.capture(function fn32472(arg1, arg2) {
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
              if (r0 === r4) { block = 479; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 442; continue; }
              handler = 431;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 203; continue; }
              r5 = 1;
              if (r3 === r5) { block = 194; continue; }
              if (r3 === r4) { block = 175; continue; }
              r7 = r1[2];
              r5 = r1[3];
              r7 = r7[0];
              r7 = r7.generation;
              r5 = r5[10];
              if (!(r7 === r5)) { block = 156; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r9 = r7[18];
              r7 = r5[0];
              r7 = r7.target;
              r8 = r7.path;
              r7 = r5[1];
              r5 = void 0;
              r5 = Reflect.apply(r9, r5, [r8, r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 156:
              handler = 431;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 175:
              handler = 431;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 194:
              handler = 431;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 203:
              handler = 431;
              r5 = 1;
              if (r3 === r5) { block = 422; continue; }
              if (r3 === r4) { block = 403; continue; }
              r8 = env.p;
              r1[3] = r8;
              r10 = H.scope(null);
              r1[2] = r10;
              r7 = r1[0];
              r10[0] = r7;
              r9 = r1[1];
              r10[1] = r9;
              r9 = true;
              r7.stopped = r9;
              r10 = r7.queued;
              r9 = r10.clear;
              r9 = Reflect.apply(r9, r10, []);
              r10 = r7.prefetch;
              r9 = r10.clear;
              r9 = Reflect.apply(r9, r10, []);
              r9 = null;
              r7.inFlight = r9;
              r10 = r7.generation;
              r9 = r8[10];
              if (!(r10 === r9)) { block = 384; continue; }
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.failMediaSource;
              r8 = r7.uri;
              r7 = "media_open_failed";
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 384:
              handler = 431;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 403:
              handler = 431;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 422:
              handler = 431;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 431:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 442:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 477; continue; }
              if (r3 === r4) { block = 465; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 465:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 477:
              handler = -1;
              throw r0;
            case 479:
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

  // F32473
  function make32473(env) {
    return H.capture(function fn32473(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.start;
      r2 = env;
      r2 = r2[0];
      r4 = r2.start;
      r0 = r5 <= r4;
      if (r0) {
        r3 = r3.end;
        r2 = r2.end;
        r0 = r3 >= r2;
      }
      return r0;
    }, env);
  }

  // F32474 · ?anon_0_
  function make32474(env) {
    return H.capture(function fn32474(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 648; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 611; continue; }
              handler = 600;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r8 = 0;
              if (r8 === r7) { block = 468; continue; }
              r5 = 1;
              if (r5 === r7) { block = 301; continue; }
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r7 = r1[5];
              r7[5] = r0;
              r7 = r7[5];
              r7 = r7.length;
              if (r7 === r8) { block = 254; continue; }
              r10 = r1[5];
              r7 = r1[6];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[9];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.openCaptionTrack;
              r7 = {title: null, cues: null};
              r11 = r10[2];
              r11 = r11.name;
              r7.title = r11;
              r11 = r10[5];
              r7.cues = r11;
              r10 = r10[3];
              r10 = r10.atMs;
              if (r10 === r9) { block = 207; continue; }
              r10 = r1[5];
              r11 = {activeMs: null};
              r10 = r10[3];
              r10 = r10.atMs;
              r11.activeMs = r10;
              block = 209; continue;
            case 207:
              handler = 600;
              r11 = {};
            case 209:
              handler = 600;
              r10 = r1[5];
              r16 = r7;
              r15 = r11;
              r11 = H.spread(r16, r15);
              r10 = make36869(r10);
              H.own(r7, "onPick", r10);
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 254:
              handler = 600;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 273:
              handler = 600;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 292:
              handler = 600;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 301:
              handler = 600;
              if (r3 === r5) { block = 459; continue; }
              if (r3 === r4) { block = 440; continue; }
              r7 = r1[5];
              r7 = r7[3];
              r8 = r7.text;
              r1[4] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 350; continue; }
              r7 = r1[6];
              r7 = r7[3];
              r1[4] = r7;
            case 350:
              handler = 600;
              r7 = r1[5];
              r8 = r1[6];
              r9 = r1[4];
              r7[4] = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r12 = void 0;
              r8 = Reflect.apply(r9, r12, [r8]);
              r11 = r8.loadCaptionTrack;
              r16 = r7[0];
              r15 = r7[1];
              r14 = r7[2];
              r13 = r7[4];
              r17 = void 0;
              r7 = Reflect.apply(r11, r17, [r16, r15, r14, r13]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 440:
              handler = 600;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 459:
              handler = 600;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 468:
              handler = 600;
              r5 = 1;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 572; continue; }
              r7 = env.p;
              r1[6] = r7;
              r8 = H.scope(r7);
              r1[5] = r8;
              r7 = void 0;
              r8[3] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              if (!(r9 === r7)) { block = 537; continue; }
              r9 = {};
            case 537:
              handler = 600;
              r8[3] = r9;
              r8[4] = r7;
              r8[5] = r7;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 572:
              handler = 600;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 591:
              handler = 600;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 600:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 611:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 646; continue; }
              if (r3 === r4) { block = 634; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 634:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 646:
              handler = -1;
              throw r0;
            case 648:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32475 · ?anon_0_
  function make32475(env) {
    return H.capture(function fn32475(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 656; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 619; continue; }
              handler = 608;
              r2 = r4;
              r1[9] = r4;
              r7 = r1[8];
              r5 = 0;
              if (r5 === r7) { block = 477; continue; }
              r5 = 1;
              if (r5 === r7) { block = 242; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 608;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 608;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 128:
              handler = 608;
              if (r3 === r5) { block = 233; continue; }
              if (r3 === r4) { block = 214; continue; }
              r7 = r1[6];
              r8 = r1[7];
              r7[5] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[14];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.shareFileToOtherApp;
              r7 = r7[5];
              r7 = r7.path;
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[8] = r6;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 214:
              handler = 608;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 233:
              handler = 608;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 242:
              handler = 608;
              if (r3 === r5) { block = 468; continue; }
              if (r3 === r4) { block = 449; continue; }
              r7 = r1[6];
              r7 = r7[3];
              r7 = r7.text;
              r1[4] = r7;
              r8 = null;
              if (!(r7 == r8)) { block = 291; continue; }
              r7 = r1[7];
              r7 = r7[3];
              r1[4] = r7;
            case 291:
              handler = 608;
              r7 = r1[6];
              r9 = r1[7];
              r10 = r1[4];
              r7[4] = r10;
              r10 = r9[19];
              r15 = void 0;
              r10 = Reflect.apply(r10, r15, []);
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[13];
              r9 = Reflect.apply(r10, r15, [r9]);
              r14 = r9.fetchDeliverableFile;
              r13 = r7[0];
              r12 = r7[1];
              r11 = r7[2];
              r7 = r7[3];
              r7 = r7.onProgress;
              r1[5] = r7;
              if (!(r7 == r8)) { block = 379; continue; }
              r7 = make36870(r15);
              r1[5] = r7;
            case 379:
              handler = 608;
              r7 = r1[6];
              r20 = r1[5];
              r19 = r7[4];
              r7 = r7[3];
              r16 = r7.signal;
              r18 = make36871(r15);
              r24 = void 0;
              r23 = r13;
              r22 = r12;
              r21 = r11;
              r17 = void 0;
              r7 = Reflect.apply(r14, r24, [r23, r22, r21, r20, r19, r18, r17, r16]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 449:
              handler = 608;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 468:
              handler = 608;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 477:
              handler = 608;
              r5 = 1;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 580; continue; }
              r7 = env.p;
              r1[7] = r7;
              r8 = H.scope(null);
              r1[6] = r8;
              r7 = void 0;
              r8[3] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              if (!(r9 === r7)) { block = 545; continue; }
              r9 = {};
            case 545:
              handler = 608;
              r8[3] = r9;
              r8[4] = r7;
              r8[5] = r7;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 580:
              handler = 608;
              r2 = r6;
              r1[9] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 599:
              handler = 608;
              r2 = r6;
              r1[9] = r6;
              throw r0;
            case 608:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[9] = r6;
              throw r5;
            case 619:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 654; continue; }
              if (r3 === r4) { block = 642; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 642:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 654:
              handler = -1;
              throw r0;
            case 656:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36860
  function make36860(env) {
    return H.capture(function fn36860() {
      return void 0;
    }, env);
  }

  // F36861
  function make36861(env) {
    return H.capture(function fn36861() {
      return void 0;
    }, env);
  }

  // F36862 · kick
  function make36862(env) {
    return H.capture(function kick() {
      return void 0;
    }, env);
  }

  // F36863
  function make36863(env) {
    return H.capture(function fn36863() {
      const get_p = env.p;
      const value = get_p[37];
      const value2 = env[12];
      const value3 = env[4];
      value(value2, value3);
      return void 0;
    }, env);
  }

  // F36864
  function make36864(env) {
    return H.capture(function fn36864() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = env;
      r2 = r2[12];
      r3 = r2.stopped;
      if (!(r3)) {
        r2 = r2.generation;
        r0 = r1[10];
        if (!(!(r2 === r0))) {
          r0 = void 0;
          return r0;
        }
      }
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[8];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.DeliverableCancelledError;
      r2 = void 0;
      r5 = r2;
      r1 = Reflect.construct(r1, []);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F36865
  function make36865(env) {
    return H.capture(function fn36865() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38369(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38370(scope);
    }, env);
  }

  // F36866
  function make36866(env) {
    return H.capture(function fn36866(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.start;
      r4 = r2[13];
      r4 = r4.start;
      r0 = r5 <= r4;
      if (r0) {
        r3 = r3.end;
        r2 = r2[13];
        r2 = r2.end;
        r0 = r3 >= r2;
      }
      return r0;
    }, env);
  }

  // F36867
  function make36867(env) {
    return H.capture(function fn36867(arg1, arg2) {
      const get_end = arg2.end;
      const get_start = arg2.start;
      const value = get_end - get_start;
      return arg1 + value;
    }, env);
  }

  // F36868 · alive
  function make36868(env) {
    return H.capture(function alive() {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r3 = r2[0];
      r4 = r3.stopped;
      r0 = !r4;
      if (!(r4)) {
        r4 = r3.failed;
        r0 = !r4;
      }
      if (r0) {
        r4 = env.p;
        r4 = r4[9];
        r0 = r4 === r3;
      }
      if (r0) {
        r3 = r3.pumpToken;
        r2 = r2[2];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F36869 · onPick
  function make36869(env) {
    return H.capture(function onPick(arg1) {
      const get_p = env.p;
      const value = get_p[21];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      const value5 = {text: null, startMs: null, captions: null};
      const value6 = env[4];
      value5.text = value6;
      value5.startMs = arg1;
      const value7 = env[5];
      value5.captions = value7;
      value(value2, value3, value4, value5);
      return void 0;
    }, env);
  }

  // F36870
  function make36870(env) {
    return H.capture(function fn36870() {
      return void 0;
    }, env);
  }

  // F36871
  function make36871(env) {
    return H.capture(function fn36871() {
      return void 0;
    }, env);
  }

  // F38369
  function make38369(env) {
    return H.capture(function fn38369(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make38940(scope));
    }, env);
  }

  // F38370
  function make38370(env) {
    return H.capture(function fn38370(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F38940 · ?anon_0_
  function make38940(env) {
    return H.capture(function fn38940(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 744; continue; }
              r0 = arg2;
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r11 = 0;
              r10 = void 0;
              r5 = 1;
              r9 = env.p;
              r8 = r9.p;
              if (r12 === r7) { block = 710; continue; }
            case 53:
              handler = 675;
              r2 = r4;
              r1[9] = r4;
              r12 = r1[8];
              if (r11 === r12) { block = 324; continue; }
              if (r5 === r12) { block = 135; continue; }
              if (r4 === r12) { block = 115; continue; }
              if (r3 === r5) { block = 106; continue; }
              if (!(r3 === r4)) { block = 205; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 106:
              handler = 675;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 115:
              handler = 675;
              r12 = r1[6];
              r6 = r12;
              r1[7] = r11;
              r13 = r1[2];
              H.close(r13, true);
              throw r12;
            case 135:
              handler = 675;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 296; continue; }
              r12 = r1[4];
              r13 = r1[5];
              r15 = r12[0];
              r14 = r15.assertOwner;
              r14 = Reflect.apply(r14, r15, []);
              r14 = r13.p.p;
              r14 = r14[14];
              r13 = r13.p;
              r13 = r13[12];
              r13 = Reflect.apply(r14, r10, [r13]);
              r12 = r12[0];
              r12 = r12.written;
              if (r12) { block = 224; continue; }
            case 205:
              handler = 675;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 224:
              handler = 675;
              r12 = r1[4];
              r13 = r1[5];
              r14 = r13.p.p;
              r15 = r14[35];
              r13 = r13.p;
              r14 = r13[1];
              r13 = r13[12];
              r12 = r12[0];
              r12 = r12.assertOwner;
              r13 = Reflect.apply(r15, r10, [r14, r13, r12]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 296:
              handler = 675;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 315:
              handler = 675;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 324:
              handler = 675;
              if (r3 === r5) { block = 666; continue; }
              if (r3 === r4) { block = 647; continue; }
              r1[5] = r9;
              r14 = H.scope(null);
              r1[4] = r14;
              r12 = r1[0];
              r13 = r1[1];
              r14[0] = r13;
              r15 = r8[12];
              r14 = r8[11];
              r14 = r14.ready;
              r15.ready = r14;
              r14 = r13.written;
              if (!r14) { block = 567; continue; }
              r14 = r9.p.p;
              r17 = r14[7];
              r16 = r12.start;
              r15 = r12.end;
              r14 = r8[12];
              r14 = r14.totalBytes;
              r14 = Reflect.apply(r17, r10, [r16, r15, r14]);
              r1[3] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r14;
            case 449:
              handler = 675;
              r14 = r1[3];
              r15 = r1[2];
              step = H.next(r15); if (step) { r14 = step.value; } else { r15 = r14 = void 0; };
              r1[2] = r15;
              if (r15 === r10) { block = 517; continue; }
              r1[7] = r5;
              r16 = r14.end;
              r15 = r12.end;
              if (!(r16 <= r15)) { block = 511; continue; }
              r15 = r8[12];
              r16 = r15.done;
              r15 = r16.add;
              r14 = r14.start;
              r14 = Reflect.apply(r15, r16, [r14]);
            case 511:
              handler = 675;
              r1[7] = r11;
              block = 449; continue;
            case 517:
              handler = 675;
              r15 = r12.end;
              r14 = r13.wanted;
              r14 = r14.end;
              if (!(r15 >= r14)) { block = 567; continue; }
              r14 = r8[12];
              r15 = r14.done;
              r14 = r15.add;
              r13 = r13.wanted;
              r13 = r13.start;
              r13 = Reflect.apply(r14, r15, [r13]);
            case 567:
              handler = 675;
              r13 = r9.p.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[10];
              r13 = Reflect.apply(r14, r10, [r13]);
              r15 = r13.supplyMediaRange;
              r13 = r8[12];
              r14 = r13.uri;
              r13 = r12.start;
              r12 = r12.end;
              r13 = Reflect.apply(r15, r10, [r14, r13, r12]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 647:
              handler = 675;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 666:
              handler = 675;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 675:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[6] = r12;
              r12 = r1[7];
              if (r11 === r12) { block = 701; continue; }
              r1[8] = r4;
              block = 53; continue;
            case 701:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 710:
              handler = -1;
              if (r3 === r5) { block = 742; continue; }
              if (r3 === r4) { block = 730; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 730:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 742:
              handler = -1;
              throw r0;
            case 744:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1841(void 0);
};

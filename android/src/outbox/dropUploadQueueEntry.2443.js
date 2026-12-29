// Metro 2443 · dropUploadQueueEntry
module.exports = function(H) {
  // F2444
  function make2444(env) {
    return H.capture(function module2443(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make16899(void 0);
      scope[3] = make16900(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.UPLOAD_QUEUE_MAX_ENTRIES = void 0;
      exports.UPLOAD_QUEUE_TTL_MS = void 0;
      exports.dropUploadQueueEntry = make16904(void 0);
      exports.parseUploadQueue = make16901(scope);
      exports.pendingQueueIndexes = make16906(void 0);
      exports.serializeUploadQueue = make16902(void 0);
      exports.uploadQueueEntryDone = make16905(void 0);
      exports.upsertUploadQueueEntry = make16903(scope);
      exports.UPLOAD_QUEUE_MAX_ENTRIES = 20;
      scope[0] = 20;
      exports.UPLOAD_QUEUE_TTL_MS = 604800000;
      scope[1] = 604800000;
      return void 0;
    }, env);
  }

  // F16899 · stringField
  function make16899(env) {
    return H.capture(function stringField(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r4 = arg1;
      r3 = void 0;
      if (!(!(typeof r4 === "string"))) {
        r5 = r4.length;
        r0 = 0;
        r2 = r5 > r0;
        r3 = void 0;
        if (r2) {
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  // F16900 · parseFile
  function make16900(env) {
    return H.capture(function parseFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r3 = r4.name;
          r5 = void 0;
          if (!(!(typeof r3 === "string"))) {
            r6 = r3.length;
            r0 = 0;
            r2 = r6 > r0;
            r5 = void 0;
            if (r2) {
              r5 = r3;
            }
          }
          if (!(r5)) {
            r2 = null;
            return r2;
          }
          r3 = {name: null};
          r3.name = r5;
          r5 = r4.kind;
          r10 = void 0;
          if (!(!(typeof r5 === "string"))) {
            r6 = r5.length;
            r0 = 0;
            r2 = r6 > r0;
            r10 = void 0;
            if (r2) {
              r10 = r5;
            }
          }
          r5 = r4.transferId;
          r9 = void 0;
          if (!(!(typeof r5 === "string"))) {
            r6 = r5.length;
            r0 = 0;
            r2 = r6 > r0;
            r9 = void 0;
            if (r2) {
              r9 = r5;
            }
          }
          r5 = r4.resumeKey;
          r8 = void 0;
          if (!(!(typeof r5 === "string"))) {
            r6 = r5.length;
            r0 = 0;
            r2 = r6 > r0;
            r8 = void 0;
            if (r2) {
              r8 = r5;
            }
          }
          r5 = r4.uri;
          r7 = void 0;
          if (!(!(typeof r5 === "string"))) {
            r6 = r5.length;
            r0 = 0;
            r2 = r6 > r0;
            r7 = void 0;
            if (r2) {
              r7 = r5;
            }
          }
          r5 = r4.path;
          r6 = void 0;
          if (!(!(typeof r5 === "string"))) {
            r11 = r5.length;
            r0 = 0;
            r2 = r11 > r0;
            r6 = void 0;
            if (r2) {
              r6 = r5;
            }
          }
          r11 = r4.text;
          r5 = void 0;
          if (!(!(typeof r11 === "string"))) {
            r12 = r11.length;
            r0 = 0;
            r2 = r12 > r0;
            r5 = void 0;
            if (r2) {
              r5 = r11;
            }
          }
          if (r10) {
            r3.kind = r10;
          }
          if (r9) {
            r3.transferId = r9;
          }
          if (r8) {
            r3.resumeKey = r8;
          }
          if (r7) {
            r3.uri = r7;
          }
          if (r6) {
            r3.path = r6;
          }
          if (r5) {
            r3.text = r5;
          }
          r4 = r4.sent;
          r2 = true;
          if (!(!(r4 === r2))) {
            r3.sent = r2;
          }
          return r3;
        }
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F16901 · parseUploadQueue
  function make16901(env) {
    return H.capture(function parseUploadQueue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r13 = arguments[1];
              r12 = void 0;
              if (!(r13 === r12)) { block = 29; continue; }
              r0 = globalThis;
              r1 = H.globalValue("Date");
              r0 = r1.now;
              r13 = Reflect.apply(r0, r1, []);
            case 29:
              handler = -1;
              r3 = arg1;
              r1 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (r3) { block = 53; continue; }
              r0 = [];
              return r0;
            case 53:
              handler = 470;
              r6 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r1 = Reflect.apply(r0, r2, [r3]);
              handler = -1;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r0 = r1;
              r2 = Reflect.apply(r2, r3, [r0]);
              r0 = [];
              if (r2) { block = 99; continue; }
              return r0;
            case 99:
              handler = -1;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r20 = r3;
              r2 = Reflect.construct(r2, []);
              r5 = H.isObject(r2) ? r2 : r3;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "";
              r1 = 0;
            case 132:
              handler = -1;
              r15 = r4;
              step = H.next(r2); if (step) { r15 = step.value; } else { r2 = r15 = void 0; };
              r16 = r2;
              if (r16 === r12) { block = 468; continue; }
              handler = 461;
              r11 = r15;
              if (!r15) { block = 456; continue; }
              r15 = r11;
              if (!(typeof r15 === "object")) { block = 456; continue; }
              r15 = r11;
              r10 = r15;
              r18 = r14[2];
              r15 = r15.sessionId;
              r15 = Reflect.apply(r18, r12, [r15]);
              r9 = r15;
              if (!r15) { block = 451; continue; }
              r16 = r5.has;
              r15 = r9;
              r15 = Reflect.apply(r16, r5, [r15]);
              if (r15) { block = 451; continue; }
              r16 = H.globalValue("Number");
              r15 = r10;
              r15 = r15.at;
              r17 = Reflect.apply(r16, r12, [r15]);
              r8 = r17;
              r16 = H.globalValue("Number");
              r15 = r16.isFinite;
              r15 = Reflect.apply(r15, r16, [r17]);
              if (!r15) { block = 446; continue; }
              r15 = r8;
              r16 = r13 - r15;
              r15 = r14[1];
              if (r16 >= r15) { block = 446; continue; }
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r15 = r10;
              r15 = r15.files;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 312; continue; }
              block = 132; continue;
            case 312:
              handler = 461;
              r15 = r10;
              r17 = r15.files;
              r16 = r17.map;
              r15 = r14[3];
              r17 = Reflect.apply(r16, r17, [r15]);
              r16 = r17.filter;
              r15 = make27323(r12);
              r15 = Reflect.apply(r16, r17, [r15]);
              r7 = r15;
              r15 = r15.length;
              if (r15 === r1) { block = 441; continue; }
              r15 = r5.add;
              r17 = r9;
              r15 = Reflect.apply(r15, r5, [r17]);
              r16 = r0.push;
              r15 = {sessionId: null, deviceId: null, files: null, at: null};
              r15.sessionId = r17;
              r17 = r10;
              r17 = r17.deviceId;
              r17 = Reflect.apply(r18, r12, [r17]);
              if (r17) { block = 413; continue; }
              r17 = r3;
            case 413:
              handler = 461;
              r15.deviceId = r17;
              r17 = r7;
              r15.files = r17;
              r17 = r8;
              r15.at = r17;
              r15 = Reflect.apply(r16, r0, [r15]);
              block = 132; continue;
            case 441:
              handler = 461;
              block = 132; continue;
            case 446:
              handler = 461;
              block = 132; continue;
            case 451:
              handler = 461;
              block = 132; continue;
            case 456:
              handler = 461;
              block = 132; continue;
            case 461:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 468:
              handler = -1;
              return r0;
            case 470:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F16902 · serializeUploadQueue
  function make16902(env) {
    return H.capture(function serializeUploadQueue(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F16903 · upsertUploadQueueEntry
  function make16903(env) {
    return H.capture(function upsertUploadQueueEntry(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(null);
      r7 = arg2;
      r2[0] = r7;
      r3 = arguments[2];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r4 = globalThis;
        r5 = H.globalValue("Date");
        r4 = r5.now;
        r3 = Reflect.apply(r4, r5, []);
      }
      r4 = env;
      r6 = arg1;
      r5 = r6.filter;
      r2 = make27326(r2);
      r5 = Reflect.apply(r5, r6, [r2]);
      r6 = r5.push;
      r2 = {};
      r9 = r2;
      r8 = r7;
      r7 = H.spread(r9, r8);
      H.own(r2, "at", r3);
      r2 = Reflect.apply(r6, r5, [r2]);
      r2 = H.scope(env);
      r2[0] = r3;
      r3 = r5.filter;
      r2 = make27324(r2);
      r5 = Reflect.apply(r3, r5, [r2]);
      r3 = r5.sort;
      r2 = make27325(r1);
      r3 = Reflect.apply(r3, r5, [r2]);
      r2 = r3.slice;
      r1 = r4[0];
      r0 = 0;
      r2 = Reflect.apply(r2, r3, [r0, r1]);
      return r2;
    }, env);
  }

  // F16904 · dropUploadQueueEntry
  function make16904(env) {
    return H.capture(function dropUploadQueueEntry(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make27327(scope);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F16905 · uploadQueueEntryDone
  function make16905(env) {
    return H.capture(function uploadQueueEntryDone(arg1) {
      const get_files = arg1.files;
      const get_every = get_files.every;
      const value = make27328(void 0);
      return Reflect.apply(get_every, get_files, [value]);
    }, env);
  }

  // F16906 · pendingQueueIndexes
  function make16906(env) {
    return H.capture(function pendingQueueIndexes(arg1) {
      const scope = H.scope(env);
      const value = [];
      scope[0] = value;
      const get_files = arg1.files;
      const get_forEach = get_files.forEach;
      const value2 = make27329(scope);
      Reflect.apply(get_forEach, get_files, [value2]);
      return value;
    }, env);
  }

  // F27323
  function make27323(env) {
    return H.capture(function fn27323(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F27324
  function make27324(env) {
    return H.capture(function fn27324(arg1) {
      const value = env[0];
      const get_at = arg1.at;
      const value2 = value - get_at;
      const get_p = env.p;
      const value3 = get_p[1];
      return value2 < value3;
    }, env);
  }

  // F27325
  function make27325(env) {
    return H.capture(function fn27325(arg1, arg2) {
      const get_at = arg2.at;
      const get_at2 = arg1.at;
      return get_at - get_at2;
    }, env);
  }

  // F27326
  function make27326(env) {
    return H.capture(function fn27326(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      const get_sessionId2 = value.sessionId;
      return get_sessionId !== get_sessionId2;
    }, env);
  }

  // F27327
  function make27327(env) {
    return H.capture(function fn27327(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId !== value;
    }, env);
  }

  // F27328
  function make27328(env) {
    return H.capture(function fn27328(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r3 = r2.uri;
      r1 = !r3;
      if (r3) {
        r3 = globalThis;
        r3 = H.globalValue("Boolean");
        r2 = r2.path;
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F27329
  function make27329(env) {
    return H.capture(function fn27329(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.uri;
      if (r2) {
        r1 = r1.path;
        if (!(r1)) {
          r1 = env;
          r3 = arg2;
          r2 = r1[0];
          r1 = r2.push;
          r1 = Reflect.apply(r1, r2, [r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2444(void 0);
};

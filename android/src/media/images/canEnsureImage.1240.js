// Metro 1240 · canEnsureImage
module.exports = function(H) {
  // F1241
  function make1241(env) {
    return H.capture(function module1240(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.IMAGE_FALLBACK_SIZE = void 0;
      exports.IMAGE_REARM_DELAY_MS = void 0;
      exports.IMAGE_RESOURCE_LIMIT = void 0;
      exports.IMAGE_RETRY_DELAY_MS = void 0;
      exports.IMAGE_RETRY_JITTER = void 0;
      exports.canEnsureImage = make9557(void 0);
      exports.createImageIndex = make9560(scope);
      exports.failedImageView = make9556(scope);
      exports.imageResourceKey = make9559(void 0);
      exports.imageRetryDelayMs = make9553(scope);
      exports.readyImageView = make9555(scope);
      exports.sameImageView = make9558(void 0);
      exports.validImageSize = make9554(void 0);
      exports.IMAGE_RESOURCE_LIMIT = 512;
      scope[0] = 512;
      exports.IMAGE_REARM_DELAY_MS = 5000;
      exports.IMAGE_RETRY_DELAY_MS = 1200;
      scope[1] = 1200;
      const get_3 = 0.3;
      exports.IMAGE_RETRY_JITTER = get_3;
      scope[2] = get_3;
      const value2 = {width: 240, height: 160};
      exports.IMAGE_FALLBACK_SIZE = value2;
      scope[3] = value2;
      return void 0;
    }, env);
  }

  // F9553 · imageRetryDelayMs
  function make9553(env) {
    return H.capture(function imageRetryDelayMs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = arguments[1];
      r4 = void 0;
      if (!(!(r9 === r4))) {
        r5 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.random;
        r9 = Reflect.apply(r5, r6, []);
      }
      r8 = env;
      r14 = arg1;
      r5 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.min;
      r4 = r8[1];
      r12 = H.globalValue("Math");
      r11 = r12.min;
      r13 = H.globalValue("Math");
      r10 = r13.max;
      r2 = 1;
      r1 = r14 - r2;
      r0 = 0;
      r10 = Reflect.apply(r10, r13, [r1, r0]);
      r0 = 5;
      r15 = Reflect.apply(r11, r12, [r10, r0]);
      r0 = 2;
      r16 = r0;
      r1 = r16 ** r15;
      r3 = 30000;
      r1 = r4 * r1;
      r7 = Reflect.apply(r6, r7, [r3, r1]);
      r6 = H.globalValue("Math");
      r5 = r6.round;
      r0 = r9 * r0;
      r4 = r8[2];
      r0 = r0 - r2;
      r0 = r0 * r4;
      r0 = r2 + r0;
      r0 = r7 * r0;
      r5 = Reflect.apply(r5, r6, [r0]);
      return r5;
    }, env);
  }

  // F9554 · validImageSize
  function make9554(env) {
    return H.capture(function validImageSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r5 = globalThis;
      r3 = H.globalValue("Boolean");
      r2 = r4;
      if (r2) {
        r8 = H.globalValue("Number");
        r7 = r8.isFinite;
        r6 = r4.width;
        r2 = Reflect.apply(r7, r8, [r6]);
      }
      if (r2) {
        r7 = H.globalValue("Number");
        r6 = r7.isFinite;
        r5 = r4.height;
        r2 = Reflect.apply(r6, r7, [r5]);
      }
      if (r2) {
        r5 = r4.width;
        r0 = 0;
        r2 = r5 > r0;
      }
      if (r2) {
        r4 = r4.height;
        r0 = 0;
        r2 = r4 > r0;
      }
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F9555 · readyImageView
  function make9555(env) {
    return H.capture(function readyImageView(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arguments[2];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r3 = env;
        r4 = r3[3];
      }
      r6 = arg1;
      r5 = arg2;
      r3 = {phase: "ready", uri: null};
      r3.uri = r6;
      r8 = globalThis;
      r7 = H.globalValue("Boolean");
      r6 = r5;
      if (r5) {
        r11 = H.globalValue("Number");
        r10 = r11.isFinite;
        r9 = r5.width;
        r6 = Reflect.apply(r10, r11, [r9]);
      }
      if (r6) {
        r10 = H.globalValue("Number");
        r9 = r10.isFinite;
        r8 = r5.height;
        r6 = Reflect.apply(r9, r10, [r8]);
      }
      if (r6) {
        r8 = r5.width;
        r0 = 0;
        r6 = r8 > r0;
      }
      if (r6) {
        r8 = r5.height;
        r0 = 0;
        r6 = r8 > r0;
      }
      r6 = Reflect.apply(r7, r1, [r6]);
      if (r6) {
        r4 = r5;
      }
      r13 = r3;
      r12 = r4;
      r4 = H.spread(r13, r12);
      return r3;
    }, env);
  }

  // F9556 · failedImageView
  function make9556(env) {
    return H.capture(function failedImageView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arguments[1];
            r4 = void 0;
            if (!(r10 === r4)) { block = 26; continue; }
            r6 = globalThis;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r10 = Reflect.apply(r6, r7, []);
          case 26:
            r8 = arguments[2];
            if (!(r8 === r4)) { block = 35; continue; }
            r8 = true;
          case 35:
            r19 = arg1;
            r6 = {phase: "missing", attempts: null};
            r6.attempts = r19;
            if (!r8) { block = 62; continue; }
            r0 = 2;
            if (r19 < r0) { block = 69; continue; }
          case 62:
            r7 = {};
            block = 234; continue;
          case 69:
            r13 = env;
            r8 = {retryAt: null};
            r9 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.random;
            r14 = Reflect.apply(r11, r12, []);
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r4 = r13[1];
            r17 = H.globalValue("Math");
            r16 = r17.min;
            r18 = H.globalValue("Math");
            r15 = r18.max;
            r2 = 1;
            r1 = r19 - r2;
            r0 = 0;
            r15 = Reflect.apply(r15, r18, [r1, r0]);
            r0 = 5;
            r20 = Reflect.apply(r16, r17, [r15, r0]);
            r0 = 2;
            r21 = r0;
            r1 = r21 ** r20;
            r3 = 30000;
            r1 = r4 * r1;
            r12 = Reflect.apply(r11, r12, [r3, r1]);
            r11 = H.globalValue("Math");
            r9 = r11.round;
            r0 = r14 * r0;
            r4 = r13[2];
            r0 = r0 - r2;
            r0 = r0 * r4;
            r0 = r2 + r0;
            r0 = r12 * r0;
            r9 = Reflect.apply(r9, r11, [r0]);
            r9 = r10 + r9;
            r8.retryAt = r9;
            r7 = r8;
          case 234:
            r21 = r6;
            r20 = r7;
            r7 = H.spread(r21, r20);
            return r6;
        }
      }
    }, env);
  }

  // F9557 · canEnsureImage
  function make9557(env) {
    return H.capture(function canEnsureImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[1];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r3 = globalThis;
        r5 = H.globalValue("Date");
        r3 = r5.now;
        r4 = Reflect.apply(r3, r5, []);
      }
      r3 = arg1;
      r1 = !r3;
      if (r3) {
        r6 = r3.phase;
        r5 = "missing";
        r0 = r6 === r5;
        if (r0) {
          r5 = r3.retryAt;
          r0 = r5 !== r2;
        }
        if (r0) {
          r3 = r3.retryAt;
          r0 = r4 >= r3;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  // F9558 · sameImageView
  function make9558(env) {
    return H.capture(function sameImageView(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = arg2;
      r1 = globalThis;
      r2 = H.globalValue("Boolean");
      r1 = r4;
      if (r1) {
        r6 = r4.phase;
        r5 = r3.phase;
        r1 = r6 === r5;
      }
      if (r1) {
        r6 = r4.uri;
        r5 = r3.uri;
        r1 = r6 === r5;
      }
      if (r1) {
        r6 = r4.width;
        r5 = r3.width;
        r1 = r6 === r5;
      }
      if (r1) {
        r6 = r4.height;
        r5 = r3.height;
        r1 = r6 === r5;
      }
      if (r1) {
        r6 = r4.retryAt;
        r5 = r3.retryAt;
        r1 = r6 === r5;
      }
      if (r1) {
        r4 = r4.attempts;
        r3 = r3.attempts;
        r1 = r4 === r3;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F9559 · imageResourceKey
  function make9559(env) {
    return H.capture(function imageResourceKey(arg1, arg2, arg3) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, ":", arg2, "/", arg3]);
    }, env);
  }

  // F9560 · createImageIndex
  function make9560(env) {
    return H.capture(function createImageIndex() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[0];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r4 = env;
        r3 = r4[0];
      }
      r4 = H.scope(null);
      r4[0] = r3;
      r4[1] = r1;
      r4[2] = r1;
      r4[3] = r1;
      r4[4] = r1;
      r4[5] = r1;
      r4[6] = r1;
      r3 = globalThis;
      r5 = H.globalValue("Map");
      r6 = void 0;
      r7 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[1] = r5;
      r5 = H.globalValue("Map");
      r6 = void 0;
      r7 = r6;
      r5 = Reflect.construct(r5, []);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[2] = r5;
      r3 = H.globalValue("Set");
      r5 = void 0;
      r7 = r5;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r5;
      r4[3] = r3;
      r0 = 0;
      r4[4] = r0;
      r3 = make22051(r4);
      r4[5] = r3;
      r5 = make22052(r4);
      r4[6] = r5;
      r3 = {peek: null, stateOf: null, revisionOf: null, keys: null, size: null, set: null, forget: null, subscribe: null, subscribeAll: null};
      r6 = make22053(r4);
      r3.peek = r6;
      r6 = make22054(r4);
      r3.stateOf = r6;
      r6 = make22055(r4);
      r3.revisionOf = r6;
      r6 = make22056(r4);
      r3.keys = r6;
      r6 = make22057(r4);
      r3.size = r6;
      r6 = make22058(r4);
      r3.set = r6;
      r3.forget = r5;
      r5 = make22059(r4);
      r3.subscribe = r5;
      r4 = make22060(r4);
      r3.subscribeAll = r4;
      return r3;
    }, env);
  }

  // F22051 · notify
  function make22051(env) {
    return H.capture(function notify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = r1[2];
              r2 = r3.get;
              r0 = arg1;
              r0 = Reflect.apply(r2, r3, [r0]);
              r2 = null;
              if (!(r0 == r2)) { block = 30; continue; }
              r0 = [];
            case 30:
              handler = -1;
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 38:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 65; continue; }
              handler = 58;
              r4 = Reflect.apply(r4, r0, []);
              block = 38; continue;
            case 58:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 65:
              handler = -1;
              r3 = r1[3];
              r1 = r3;
              r2 = H.begin(r1);
            case 75:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 102; continue; }
              handler = 95;
              r3 = Reflect.apply(r3, r0, []);
              block = 75; continue;
            case 95:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 102:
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

  // F22052 · remove
  function make22052(env) {
    return H.capture(function remove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r5 = r2[1];
      r4 = r5.delete;
      r4 = Reflect.apply(r4, r5, [r3]);
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r2 = r2[5];
      r1 = Reflect.apply(r2, r0, [r3]);
      return r0;
    }, env);
  }

  // F22053 · peek
  function make22053(env) {
    return H.capture(function peek(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      r2 = r3.get;
      r1 = arg1;
      r2 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.view;
      }
      return r1;
    }, env);
  }

  // F22054 · stateOf
  function make22054(env) {
    return H.capture(function stateOf(arg1) {
      const value = env[1];
      const get_get = value.get;
      return Reflect.apply(get_get, value, [arg1]);
    }, env);
  }

  // F22055 · revisionOf
  function make22055(env) {
    return H.capture(function revisionOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[1];
      r4 = r5.get;
      r3 = arg1;
      r4 = Reflect.apply(r4, r5, [r3]);
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.revision;
      }
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      return r3;
    }, env);
  }

  // F22056 · keys
  function make22056(env) {
    return H.capture(function keys() {
      const value = env[1];
      const get_keys = value.keys;
      const value2 = Reflect.apply(get_keys, value, []);
      const value3 = [];
      H.append(value3, value2, 0);
      return value3;
    }, env);
  }

  // F22057 · size
  function make22057(env) {
    return H.capture(function size() {
      const value = env[1];
      return value.size;
    }, env);
  }

  // F22058 · set
  function make22058(env) {
    return H.capture(function set(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r4 = r6[1];
            r3 = r4.get;
            r3 = Reflect.apply(r3, r4, [r5]);
            r1 = null;
            r2 = r3 == r1;
            r1 = void 0;
            r9 = void 0;
            if (r2) { block = 39; continue; }
            r9 = r3.view;
          case 39:
            r3 = arg2;
            r7 = globalThis;
            r8 = H.globalValue("Boolean");
            r7 = r9;
            if (!r7) { block = 70; continue; }
            r11 = r9.phase;
            r10 = r3.phase;
            r7 = r11 === r10;
          case 70:
            if (!r7) { block = 87; continue; }
            r11 = r9.uri;
            r10 = r3.uri;
            r7 = r11 === r10;
          case 87:
            if (!r7) { block = 104; continue; }
            r11 = r9.width;
            r10 = r3.width;
            r7 = r11 === r10;
          case 104:
            if (!r7) { block = 121; continue; }
            r11 = r9.height;
            r10 = r3.height;
            r7 = r11 === r10;
          case 121:
            if (!r7) { block = 140; continue; }
            r11 = r9.retryAt;
            r10 = r3.retryAt;
            r7 = r11 === r10;
          case 140:
            if (!r7) { block = 159; continue; }
            r10 = r9.attempts;
            r9 = r3.attempts;
            r7 = r10 === r9;
          case 159:
            r7 = Reflect.apply(r8, r1, [r7]);
            if (r7) { block = 356; continue; }
            r11 = arg3;
            r8 = r4.set;
            r7 = {view: null, revision: null};
            r7.view = r3;
            r2 = r6[4];
            r0 = H.inc(r2);
            r6[4] = r0;
            r7.revision = r0;
            if (!(r11 === r1)) { block = 211; continue; }
            r9 = {};
            block = 224; continue;
          case 211:
            r10 = {failedAt: null};
            r10.failedAt = r11;
            r9 = r10;
          case 224:
            r13 = r7;
            r12 = r9;
            r9 = H.spread(r13, r12);
            r7 = Reflect.apply(r8, r4, [r5, r7]);
            r8 = r4.size;
            r7 = r6[0];
            if (!(r8 > r7)) { block = 345; continue; }
          case 253:
            r7 = r6[1];
            r8 = r7.keys;
            r9 = Reflect.apply(r8, r7, []);
            r8 = r9.next;
            r9 = Reflect.apply(r8, r9, []);
            r8 = r9.done;
            if (r8) { block = 345; continue; }
            r8 = r6[6];
            r9 = r9.value;
            if (typeof r8 === "function") { block = 310; continue; }
            r13 = "Trying to call a non-function";
            r8 = H.invalid(r13);
          case 310:
            r8 = r7.delete;
            r8 = Reflect.apply(r8, r7, [r9]);
            if (!r8) { block = 332; continue; }
            r8 = r6[5];
            r2 = Reflect.apply(r8, r1, [r9]);
          case 332:
            r8 = r7.size;
            r7 = r6[0];
            if (r8 > r7) { block = 253; continue; }
          case 345:
            r6 = r6[5];
            r1 = Reflect.apply(r6, r1, [r5]);
            return r3;
          case 356:
            r3 = r4.get;
            r3 = Reflect.apply(r3, r4, [r5]);
            r3 = r3.view;
            return r3;
        }
      }
    }, env);
  }

  // F22059 · subscribe
  function make22059(env) {
    return H.capture(function subscribe(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r6 = arg1;
      r0[0] = r6;
      r3 = arg2;
      r0[1] = r3;
      r1 = env;
      r5 = r1[2];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      r0[2] = r1;
      r2 = r1;
      if (!(r2)) {
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r4 = void 0;
        r9 = r4;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r4;
        r0[2] = r1;
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r1]);
        r2 = r1;
      }
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = make31451(r0);
      return r0;
    }, env);
  }

  // F22060 · subscribeAll
  function make22060(env) {
    return H.capture(function subscribeAll(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make31452(scope);
    }, env);
  }

  // F31451
  function make31451(env) {
    return H.capture(function fn31451() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r5 = r3.delete;
      r4 = r2[1];
      r4 = Reflect.apply(r5, r3, [r4]);
      r3 = r3.size;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = env.p;
        r4 = r3[2];
        r3 = r4.delete;
        r2 = r2[0];
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31452
  function make31452(env) {
    return H.capture(function fn31452() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1241(void 0);
};

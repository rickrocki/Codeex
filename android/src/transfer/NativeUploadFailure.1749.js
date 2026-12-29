// Metro 1749 · NativeUploadFailure
module.exports = function(H) {
  // F1750
  function make1750(env) {
    return H.capture(function module1749(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make12019(scope);
      scope[6] = make12023(scope);
      const fn_startNativeUpload = make12025(scope);
      scope[8] = fn_startNativeUpload;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NATIVE_UPLOAD_CHUNK_CEILING = void 0;
      exports.NATIVE_UPLOAD_CHUNK_FLOOR = void 0;
      exports.NativeUploadFailure = void 0;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make12027(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "UploadCancelledError", value2]);
      exports.acknowledgeNativeUploadResume = make12022(scope);
      exports.canAcknowledgeNativeUploadResume = make12021(scope);
      exports.canNativeUpload = make12020(scope);
      exports.nativeUploadFromTransport = make12026(scope);
      exports.newNativeUploadRequestId = make12024(void 0);
      exports.startNativeUpload = fn_startNativeUpload;
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      exports.NATIVE_UPLOAD_CHUNK_FLOOR = 262144;
      scope[3] = 262144;
      exports.NATIVE_UPLOAD_CHUNK_CEILING = 2097152;
      scope[4] = 2097152;
      const global_Error = H.globalValue("Error");
      const value6 = H.derived(make12028(scope), global_Error);
      scope[9] = value6;
      scope[7] = value6;
      exports.NativeUploadFailure = value6;
      return void 0;
    }, env);
  }

  // F12019 · _module
  function make12019(env) {
    return H.capture(function _module() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.NativeModules;
      r1 = r1.DSHUpload;
      if (r1) {
        r2 = r1.start;
        if (!(!(typeof r2 === "function"))) {
          return r1;
        }
      }
      return r0;
    }, env);
  }

  // F12020 · canNativeUpload
  function make12020(env) {
    return H.capture(function canNativeUpload() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.NativeModules;
      r2 = r1.DSHUpload;
      r1 = void 0;
      if (r2) {
        r3 = r2.start;
        r1 = void 0;
        if (!(!(typeof r3 === "function"))) {
          r1 = r2;
        }
      }
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F12021 · canAcknowledgeNativeUploadResume
  function make12021(env) {
    return H.capture(function canAcknowledgeNativeUploadResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.NativeModules;
      r2 = r2.DSHUpload;
      r4 = void 0;
      if (r2) {
        r3 = r2.start;
        r4 = void 0;
        if (!(!(typeof r3 === "function"))) {
          r4 = r2;
        }
      }
      r2 = globalThis;
      r3 = H.globalValue("Boolean");
      r2 = r4;
      if (r2) {
        r4 = r4.acknowledge;
        r2 = typeof r4 === "function";
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F12022 · acknowledgeNativeUploadResume
  function make12022(env) {
    return H.capture(function acknowledgeNativeUploadResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F12023 · _acknowledgeNativeUploadResume
  function make12023(env) {
    return H.capture(function _acknowledgeNativeUploadResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23508(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F12024 · newRequestId
  function make12024(env) {
    return H.capture(function newRequestId() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [36]);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value3 = Reflect.apply(get_random, global_Math, []);
      const get_toString2 = value3.toString;
      const value4 = Reflect.apply(get_toString2, value3, [36]);
      const get_slice = value4.slice;
      const value5 = Reflect.apply(get_slice, value4, [2, 10]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "up-", [value2, "-", value5]);
    }, env);
  }

  // F12025 · startNativeUpload
  function make12025(env) {
    return H.capture(function startNativeUpload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r6 = arguments[1];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = {};
      }
      r5 = env;
      r3[1] = r6;
      r3[2] = r2;
      r3[3] = r2;
      r8 = r5[0];
      r5 = r5[1];
      r6 = r5[3];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.NativeModules;
      r7 = r6.DSHUpload;
      r6 = void 0;
      if (r7) {
        r9 = r7.start;
        r6 = void 0;
        if (!(!(typeof r9 === "function"))) {
          r6 = r7;
        }
      }
      r3[2] = r6;
      if (!(r6)) {
        r6 = globalThis;
        r7 = H.globalValue("Promise");
        r6 = r7.reject;
        r5 = r5[4];
        r5 = Reflect.apply(r8, r2, [r5]);
        r9 = r5.LocalizedError;
        r8 = void 0;
        r12 = "err.upload.failed";
        r13 = r8;
        r5 = Reflect.construct(r9, [r12]);
        r5 = H.isObject(r5) ? r5 : r8;
        r5 = Reflect.apply(r6, r7, [r5]);
        return r5;
      }
      r4 = r4.requestId;
      if (!(r4)) {
        r5 = globalThis;
        r7 = H.globalValue("Date");
        r6 = r7.now;
        r7 = Reflect.apply(r6, r7, []);
        r6 = r7.toString;
        r0 = 36;
        r9 = Reflect.apply(r6, r7, [r0]);
        r7 = H.globalValue("Math");
        r6 = r7.random;
        r7 = Reflect.apply(r6, r7, []);
        r6 = r7.toString;
        r7 = Reflect.apply(r6, r7, [r0]);
        r6 = r7.slice;
        r1 = 10;
        r0 = 2;
        r8 = Reflect.apply(r6, r7, [r0, r1]);
        r5 = H.globalValue("HermesInternal");
        r7 = r5.concat;
        r6 = "-";
        r5 = "up-";
        r4 = Reflect.apply(r7, r5, [r9, r6, r8]);
      }
      r3[3] = r4;
      r4 = globalThis;
      r5 = H.globalValue("Promise");
      r4 = void 0;
      r12 = make23509(r3);
      r13 = r4;
      r3 = Reflect.construct(r5, [r12]);
      r3 = H.isObject(r3) ? r3 : r4;
      return r3;
    }, env);
  }

  // F12026 · nativeUploadFromTransport
  function make12026(env) {
    return H.capture(function nativeUploadFromTransport(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = arg1;
      r3 = r9.connectionBasesForWrite;
      r7 = null;
      r1 = r3 == r7;
      r2 = void 0;
      r10 = void 0;
      if (!(r1)) {
        r10 = Reflect.apply(r3, r9, []);
      }
      if (!(r10)) {
        r3 = r9.connectionBases;
        r10 = Reflect.apply(r3, r9, []);
      }
      r3 = env;
      r4 = r10.length;
      r0 = 0;
      if (!(r4 === r0)) {
        r12 = arg2;
        r4 = arg4;
        r5 = r9.envelopeContext;
        r8 = Reflect.apply(r5, r9, []);
        r6 = r3[8];
        r5 = {};
        r13 = r5;
        r11 = H.spread(r13, r12);
        H.own(r5, "candidates", r10);
        H.own(r5, "basePath", r4);
        r4 = r9.headers;
        r1 = true;
        r4 = Reflect.apply(r4, r9, [r1]);
        H.own(r5, "headers", r4);
        r7 = null;
        if (r8) {
          r4 = {keyId: null, deviceKey: null, clockSkewMs: null};
          r9 = r8.keyId;
          r4.keyId = r9;
          r9 = r8.deviceKey;
          r4.deviceKey = r9;
          r8 = r8.clockSkewMs;
          r4.clockSkewMs = r8;
          r7 = r4;
        }
        r4 = arg3;
        H.own(r5, "e2ee", r7);
        r1 = r3[3];
        H.own(r5, "chunkFloor", r1);
        r1 = r3[4];
        H.own(r5, "chunkCeiling", r1);
        r4 = Reflect.apply(r6, r2, [r5, r4]);
        return r4;
      }
      r4 = globalThis;
      r5 = H.globalValue("Promise");
      r4 = r5.reject;
      r8 = r3[7];
      r6 = void 0;
      if (!(typeof r8 === "function")) {
        r13 = "Trying to call a non-function";
        r6 = H.invalid(r13);
      }
      r3 = r3[9];
      r7 = H.proto(r3);
      r6 = void 0;
      r13 = "no route candidates";
      r14 = r6;
      r3 = Reflect.construct(r7, [r13], r8);
      r3 = H.isObject(r3) ? r3 : r6;
      r6 = H.EMPTY;
      if (r6 !== H.EMPTY) H.invalid('Repeated super call');
      r6 = "NativeUploadFailure";
      r3.name = r6;
      r6 = "network";
      r3.code = r6;
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F12027 · get
  function make12027(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.UploadCancelledError;
    }, env);
  }

  // F12028 · NativeUploadFailure
  function make12028(env) {
    return H.capture(function NativeUploadFailure(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r4 = arg2;
      r0 = env;
      r0 = r0[9];
      r3 = H.proto(r0);
      if (!(r4)) {
        r4 = r1;
      }
      r0 = new.target;
      r2 = void 0;
      r6 = r2;
      r5 = r4;
      r0 = Reflect.construct(r3, [r5], r0);
      r0 = H.isObject(r0) ? r0 : r2;
      r2 = H.EMPTY;
      if (r2 !== H.EMPTY) H.invalid('Repeated super call');
      r2 = "NativeUploadFailure";
      r0.name = r2;
      r0.code = r1;
      return r0;
    }, env);
  }

  // F23508
  function make23508(env) {
    return H.capture(function fn23508(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make32174(scope));
    }, env);
  }

  // F23509
  function make23509(env) {
    return H.capture(function fn23509(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r9 = env;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r4 = arg2;
      r3[1] = r4;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[3];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.NativeEventEmitter;
      r6 = r9[2];
      r5 = void 0;
      r13 = r5;
      r12 = r6;
      r4 = Reflect.construct(r4, [r12]);
      r8 = H.isObject(r4) ? r4 : r5;
      r2 = false;
      r3[2] = r2;
      r3[3] = r2;
      r2 = null;
      r3[4] = r2;
      r4 = make32175(r3);
      r3[5] = r4;
      r4 = make32176(r3);
      r3[6] = r4;
      r7 = r8.addListener;
      r5 = "DSHUploadProgress";
      r4 = make32177(r3);
      r4 = Reflect.apply(r7, r8, [r5, r4]);
      r3[7] = r4;
      r7 = r8.addListener;
      r5 = "DSHUploadFinished";
      r4 = make32178(r3);
      r4 = Reflect.apply(r7, r8, [r5, r4]);
      r3[8] = r4;
      r4 = r9[1];
      r4 = r4.shouldStop;
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("setInterval");
        r0 = 250;
        r4 = make32179(r3);
        r4 = Reflect.apply(r5, r1, [r4, r0]);
        r3[4] = r4;
      }
      r5 = r6.start;
      r4 = globalThis;
      r8 = H.globalValue("JSON");
      r7 = r8.stringify;
      r4 = {};
      r11 = r9[0];
      r12 = r4;
      r10 = H.spread(r12, r11);
      r9 = r9[3];
      H.own(r4, "requestId", r9);
      r4 = Reflect.apply(r7, r8, [r4]);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.catch;
      r3 = make32180(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r1;
    }, env);
  }

  // F32174 · ?anon_0_
  function make32174(env) {
    return H.capture(function fn32174(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 334; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 300; continue; }
            case 49:
              handler = 272;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 150; continue; }
              if (r5 === r6) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 95; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 95:
              handler = 272;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 118:
              handler = 272;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 127:
              handler = 272;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 150:
              handler = 272;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r12 = r1[0];
              r6 = r9[5];
              r11 = Reflect.apply(r6, r8, []);
              if (!r11) { block = 229; continue; }
              r6 = r11.acknowledge;
              if (!(typeof r6 === "function")) { block = 229; continue; }
              r1[3] = r5;
              r6 = r11.acknowledge;
              r11 = Reflect.apply(r6, r11, [r12]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 229:
              handler = 272;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 244:
              handler = 272;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 263:
              handler = 272;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 272:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 291; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 291:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 300:
              handler = -1;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 320; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 320:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 332:
              handler = -1;
              throw r0;
            case 334:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32175 · cleanup
  function make32175(env) {
    return H.capture(function cleanup() {
    }, env);
  }

  // F32176 · finish
  function make32176(env) {
    return H.capture(function finish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[2];
      if (!(r1)) {
        r1 = true;
        r2[2] = r1;
        r3 = r2[5];
        if (!(typeof r3 === "function")) {
          r5 = "Trying to call a non-function";
          r3 = H.invalid(r5);
        }
        r4 = r2[7];
        r3 = r4.remove;
        r3 = Reflect.apply(r3, r4, []);
        r4 = r2[8];
        r3 = r4.remove;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r2[4];
        if (r3) {
          r3 = globalThis;
          r4 = H.globalValue("clearInterval");
          r3 = r2[4];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r0 = null;
          r2[4] = r0;
        }
        return r1;
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F32177
  function make32177(env) {
    return H.capture(function fn32177(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = env;
      r1 = r5[2];
      if (!(r1)) {
        r6 = arg1;
        r8 = globalThis;
        r7 = H.globalValue("String");
        r4 = r6;
        if (r4) {
          r4 = r6.requestId;
        }
        r1 = void 0;
        r9 = Reflect.apply(r7, r1, [r4]);
        r4 = env.p;
        r7 = r4[3];
        if (!(!(r9 === r7))) {
          r9 = r6.sent;
          r7 = H.globalValue("Number");
          r7 = Reflect.apply(r7, r1, [r9]);
          r10 = H.globalValue("Number");
          r9 = r10.isFinite;
          r9 = Reflect.apply(r9, r10, [r7]);
          r10 = void 0;
          if (r9) {
            r10 = r7;
          }
          r9 = r6.total;
          r7 = H.globalValue("Number");
          r7 = Reflect.apply(r7, r1, [r9]);
          r9 = H.globalValue("Number");
          r8 = r9.isFinite;
          r8 = Reflect.apply(r8, r9, [r7]);
          r9 = void 0;
          if (r8) {
            r9 = r7;
          }
          if (!(r10 === r1)) {
            if (!(r9 === r1)) {
              r0 = 0;
              if (!(!(r9 > r0))) {
                r8 = r4[1];
                r7 = r8.onProgress;
                r2 = null;
                if (!(r7 == r2)) {
                  r7 = Reflect.apply(r7, r8, [r10, r9]);
                }
              }
            }
          }
          r6 = r6.waiting;
          r2 = true;
          r2 = r6 === r2;
          r3 = r5[3];
          if (!(r2 === r3)) {
            r5[3] = r2;
            r5 = r4[1];
            r4 = r5.onWaiting;
            r3 = null;
            if (!(r4 == r3)) {
              r4 = Reflect.apply(r4, r5, [r2]);
            }
          }
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F32178
  function make32178(env) {
    return H.capture(function fn32178(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r4 = env;
      r0 = r4[2];
      if (!(r0)) {
        r6 = arg1;
        r7 = globalThis;
        r8 = H.globalValue("String");
        r5 = r6;
        if (r5) {
          r5 = r6.requestId;
        }
        r0 = void 0;
        r5 = Reflect.apply(r8, r0, [r5]);
        r10 = env.p;
        r13 = r10[3];
        if (!(!(r5 === r13))) {
          r1 = r4[3];
          if (r1) {
            r1 = false;
            r4[3] = r1;
            r8 = r10[1];
            r5 = r8.onWaiting;
            r2 = null;
            if (!(r5 == r2)) {
              r5 = Reflect.apply(r5, r8, [r1]);
            }
          }
          r5 = r4[6];
          if (!(typeof r5 === "function")) {
            r19 = "Trying to call a non-function";
            r5 = H.invalid(r19);
          }
          r2 = r4[2];
          r1 = false;
          if (!(r2)) {
            r2 = true;
            r4[2] = r2;
            r5 = r4[5];
            if (!(typeof r5 === "function")) {
              r19 = "Trying to call a non-function";
              r5 = H.invalid(r19);
            }
            r8 = r4[7];
            r5 = r8.remove;
            r5 = Reflect.apply(r5, r8, []);
            r8 = r4[8];
            r5 = r8.remove;
            r5 = Reflect.apply(r5, r8, []);
            r5 = r4[4];
            r1 = true;
            if (r5) {
              r8 = H.globalValue("clearInterval");
              r5 = r4[4];
              r5 = Reflect.apply(r8, r0, [r5]);
              r3 = null;
              r4[4] = r3;
              r1 = true;
            }
          }
          if (!(r1)) {
            return r0;
          }
          r5 = r6.code;
          r8 = "";
          r17 = r8;
          if (!(!(typeof r5 === "string"))) {
            r17 = r6.code;
          }
          r5 = r6.ok;
          r1 = true;
          if (!(r5 === r1)) {
            r5 = "cancelled";
            if (!(r17 === r5)) {
              r5 = r6.message;
              r12 = r8;
              if (!(!(typeof r5 === "string"))) {
                r12 = r6.message;
              }
              r11 = env.p.p;
              if (!(r17)) {
                r9 = r11[0];
                r5 = r11[1];
                r5 = r5[4];
                r5 = Reflect.apply(r9, r0, [r5]);
                r14 = r5.LocalizedError;
                r9 = void 0;
                r19 = "err.upload.failed";
                r20 = r9;
                r5 = Reflect.construct(r14, [r19]);
                r9 = H.isObject(r5) ? r5 : r9;
              } else {
                r16 = r11[7];
                r5 = H.globalValue("HermesInternal");
                r14 = r5.concat;
                r5 = "native upload failed: ";
                r5 = Reflect.apply(r14, r5, [r17]);
                r14 = void 0;
                if (!(typeof r16 === "function")) {
                  r19 = "Trying to call a non-function";
                  r14 = H.invalid(r19);
                }
                r14 = r11[9];
                r15 = H.proto(r14);
                if (!(r5)) {
                  r5 = r17;
                }
                r14 = void 0;
                r20 = r14;
                r19 = r5;
                r5 = Reflect.construct(r15, [r19], r16);
                r5 = H.isObject(r5) ? r5 : r14;
                r14 = H.EMPTY;
                if (r14 !== H.EMPTY) H.invalid('Repeated super call');
                r14 = "NativeUploadFailure";
                r5.name = r14;
                r5.code = r17;
                r9 = r5;
              }
              r14 = r12.match;
              r5 = new RegExp("POST (https?:\\/\\/[^\\s]+)", "");
              r5 = Reflect.apply(r14, r12, [r5]);
              r1 = null;
              r2 = r5 == r1;
              r14 = void 0;
              if (!(r2)) {
                r14 = r5[1];
              }
              r2 = r14 == r1;
              r5 = void 0;
              if (!(r2)) {
                r16 = r14.match;
                r15 = new RegExp("\\/upload\\/(begin|chunk|finish)(?:[?#]|$)", "");
                r15 = Reflect.apply(r16, r14, [r15]);
                r1 = r15 == r1;
                r5 = void 0;
                if (!(r1)) {
                  r5 = r15[1];
                }
              }
              r15 = r11[0];
              r11 = r11[1];
              r11 = r11[5];
              r11 = Reflect.apply(r15, r0, [r11]);
              r11 = r11.annotateTransferError;
              r15 = "prepare";
              r16 = "io";
              if (!(r17 === r16)) {
                if (!(r5)) {
                  r5 = "native";
                }
                r15 = r5;
              }
              r5 = {stage: null, requestUrl: null, sourcePath: null, candidates: null, requestId: null, originalMessage: null, status: null};
              r5.stage = r15;
              r5.requestUrl = r14;
              r14 = r10[0];
              r15 = r14.path;
              r5.sourcePath = r15;
              r14 = r14.candidates;
              r5.candidates = r14;
              r5.requestId = r13;
              if (!(r12)) {
                r12 = void 0;
              }
              r5.originalMessage = r12;
              r13 = r6.status;
              r12 = H.globalValue("Number");
              r13 = Reflect.apply(r12, r0, [r13]);
              r14 = H.globalValue("Number");
              r12 = r14.isFinite;
              r14 = Reflect.apply(r12, r14, [r13]);
              r12 = void 0;
              if (r14) {
                r12 = r13;
              }
              r5.status = r12;
              r5 = Reflect.apply(r11, r0, [r9, r5]);
              r5 = r4[1];
              r5 = Reflect.apply(r5, r0, [r9]);
              return r0;
            }
            r9 = r4[1];
            r5 = env.p.p;
            r11 = r5[0];
            r5 = r5[1];
            r5 = r5[0];
            r5 = Reflect.apply(r11, r0, [r5]);
            r5 = r5.UploadCancelledError;
            r11 = void 0;
            r20 = r11;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r11;
            r5 = Reflect.apply(r9, r0, [r5]);
            return r0;
          }
          r5 = r4[0];
          r11 = H.globalValue("String");
          r9 = r6.path;
          if (!(r9)) {
            r9 = r8;
          }
          r4 = {path: null, name: null, bytes: null, uploadId: null};
          r9 = Reflect.apply(r11, r0, [r9]);
          r4.path = r9;
          r11 = H.globalValue("String");
          r9 = r6.name;
          if (!(r9)) {
            r12 = r10[0];
            r9 = r12.name;
          }
          r9 = Reflect.apply(r11, r0, [r9]);
          r4.name = r9;
          r11 = r6.bytes;
          r9 = H.globalValue("Number");
          r11 = Reflect.apply(r9, r0, [r11]);
          r12 = H.globalValue("Number");
          r9 = r12.isFinite;
          r12 = Reflect.apply(r9, r12, [r11]);
          r9 = void 0;
          if (r12) {
            r9 = r11;
          }
          r1 = null;
          if (!(!(r9 == r1))) {
            r10 = r10[0];
            r9 = r10.bytes;
          }
          r4.bytes = r9;
          r7 = H.globalValue("String");
          r6 = r6.uploadId;
          if (!(r6)) {
            r6 = r8;
          }
          r6 = Reflect.apply(r7, r0, [r6]);
          r4.uploadId = r6;
          r4 = Reflect.apply(r5, r0, [r4]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32179
  function make32179(env) {
    return H.capture(function fn32179() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              if (r0) { block = 161; continue; }
              r3 = env.p;
              r4 = r3[1];
              r5 = r4.shouldStop;
              r2 = null;
              r7 = r5 == r2;
              r0 = void 0;
              r6 = void 0;
              if (r7) { block = 43; continue; }
              r6 = Reflect.apply(r5, r4, []);
            case 43:
              handler = -1;
              r5 = true;
              if (!(r6 === r5)) { block = 161; continue; }
              handler = 70;
              r6 = r3[2];
              r5 = r6.cancel;
              r3 = r3[3];
              r3 = Reflect.apply(r5, r6, [r3]);
              block = 72; continue;
            case 70:
              handler = -1;
              r3 = caught;
            case 72:
              handler = -1;
              r3 = r1[6];
              r3 = Reflect.apply(r3, r0, []);
              if (r3) { block = 85; continue; }
              return r0;
            case 85:
              handler = -1;
              r3 = r1[3];
              if (!r3) { block = 109; continue; }
              r3 = r4.onWaiting;
              if (r3 == r2) { block = 109; continue; }
              r2 = false;
              r2 = Reflect.apply(r3, r4, [r2]);
            case 109:
              handler = -1;
              r2 = r1[1];
              r1 = env.p.p;
              r3 = r1[0];
              r1 = r1[1];
              r1 = r1[0];
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = r1.UploadCancelledError;
              r3 = void 0;
              r9 = r3;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r3;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 161:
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

  // F32180
  function make32180(env) {
    return H.capture(function fn32180(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = r4[6];
      if (!(typeof r5 === "function")) {
        r12 = "Trying to call a non-function";
        r5 = H.invalid(r12);
      }
      r2 = r4[2];
      r1 = false;
      r0 = false;
      if (!(r2)) {
        r2 = true;
        r4[2] = r2;
        r5 = r4[5];
        if (!(typeof r5 === "function")) {
          r12 = "Trying to call a non-function";
          r5 = H.invalid(r12);
        }
        r6 = r4[7];
        r5 = r6.remove;
        r5 = Reflect.apply(r5, r6, []);
        r6 = r4[8];
        r5 = r6.remove;
        r5 = Reflect.apply(r5, r6, []);
        r5 = r4[4];
        r0 = true;
        if (r5) {
          r5 = globalThis;
          r6 = H.globalValue("clearInterval");
          r5 = r4[4];
          r3 = void 0;
          r5 = Reflect.apply(r6, r3, [r5]);
          r3 = null;
          r4[4] = r3;
          r0 = true;
        }
      }
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r0 = r4[3];
      if (r0) {
        r5 = env.p;
        r6 = r5[1];
        r5 = r6.onWaiting;
        r0 = null;
        if (!(r5 == r0)) {
          r5 = Reflect.apply(r5, r6, [r1]);
        }
      }
      r7 = arg1;
      r6 = globalThis;
      r5 = H.globalValue("Error");
      r1 = r7 instanceof r5;
      r5 = r7;
      if (!(r1)) {
        r8 = H.globalValue("Error");
        r6 = H.globalValue("String");
        r1 = void 0;
        r12 = Reflect.apply(r6, r1, [r7]);
        r7 = void 0;
        r13 = r7;
        r6 = Reflect.construct(r8, [r12]);
        r5 = H.isObject(r6) ? r6 : r7;
      }
      r6 = env.p.p;
      r7 = r6[0];
      r6 = r6[1];
      r6 = r6[5];
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r6.annotateTransferError;
      r6 = {stage: "native", sourcePath: null, candidates: null, requestId: null};
      r8 = env.p;
      r9 = r8[0];
      r10 = r9.path;
      r6.sourcePath = r10;
      r9 = r9.candidates;
      r6.candidates = r9;
      r8 = r8[3];
      r6.requestId = r8;
      r6 = Reflect.apply(r7, r1, [r5, r6]);
      r4 = r4[1];
      r4 = Reflect.apply(r4, r1, [r5]);
      return r1;
    }, env);
  }

  return make1750(void 0);
};

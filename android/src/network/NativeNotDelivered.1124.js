// Metro 1124 · NativeNotDelivered
module.exports = function(H) {
  // F1125
  function make1125(env) {
    return H.capture(function module1124(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make8329(scope);
      scope[8] = make8331(void 0);
      scope[9] = make8333(scope);
      scope[11] = make8335(void 0);
      scope[12] = make8336(void 0);
      scope[13] = make8338(scope);
      scope[14] = make8340(scope);
      scope[15] = make8342(scope);
      scope[16] = make8345(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NativeNotDelivered = void 0;
      exports.acquireNativePermit = make8341(scope);
      exports.canNativeNet = make8330(scope);
      exports.cancelNativeRequest = make8339(scope);
      exports.initNativeNet = make8332(scope);
      exports.nativeNetStats = make8344(scope);
      exports.nativeRequest = make8337(scope);
      exports.releaseNativePermit = make8343(scope);
      exports.setNetPolicy = make8334(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      const value6 = {maxInFlight: 24, maxPerHost: 24, stressStrideMs: 300, idleStrideMs: 1200, maxTransfers: 4, maxStreams: 0};
      scope[2] = value6;
      scope[4] = false;
      scope[5] = null;
      scope[6] = null;
      scope[7] = 0;
      const global_Error = H.globalValue("Error");
      const value7 = H.derived(make8346(scope), global_Error);
      scope[17] = value7;
      scope[10] = value7;
      exports.NativeNotDelivered = value7;
      return void 0;
    }, env);
  }

  // F8329 · schedulerModule
  function make8329(env) {
    return H.capture(function schedulerModule() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[1];
      r2 = r2.NativeModules;
      r3 = r2.DSHNetScheduler;
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = r3.configure;
      r0 = typeof r2 === "function";
      if (!(!(typeof r2 === "function"))) {
        r2 = r3.setPolicy;
        r0 = typeof r2 === "function";
      }
      if (r0) {
        r2 = r3.request;
        r0 = typeof r2 === "function";
      }
      if (r0) {
        r2 = r3.cancel;
        r0 = typeof r2 === "function";
      }
      r2 = null;
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F8330 · canNativeNet
  function make8330(env) {
    return H.capture(function canNativeNet() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[1];
      r3 = r3.NativeModules;
      r5 = r3.DSHNetScheduler;
      r1 = null;
      r3 = null;
      if (r5) {
        r4 = r5.configure;
        r0 = typeof r4 === "function";
        if (!(!(typeof r4 === "function"))) {
          r4 = r5.setPolicy;
          r0 = typeof r4 === "function";
        }
        if (r0) {
          r4 = r5.request;
          r0 = typeof r4 === "function";
        }
        if (r0) {
          r4 = r5.cancel;
          r0 = typeof r4 === "function";
        }
        r4 = null;
        if (r0) {
          r4 = r5;
        }
        r3 = r4;
      }
      r1 = r3 !== r1;
      return r1;
    }, env);
  }

  // F8331 · applyPolicy
  function make8331(env) {
    return H.capture(function applyPolicy(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 37;
              r2 = arg1;
              r4 = arg2;
              r1 = r2.setPolicy;
              r0 = globalThis;
              r3 = H.globalValue("JSON");
              r0 = r3.stringify;
              r0 = Reflect.apply(r0, r3, [r4]);
              r0 = Reflect.apply(r1, r2, [r0]);
              block = 39; continue;
            case 37:
              handler = -1;
              r0 = caught;
            case 39:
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

  // F8332 · initNativeNet
  function make8332(env) {
    return H.capture(function initNativeNet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F8333 · _initNativeNet
  function make8333(env) {
    return H.capture(function _initNativeNet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21349(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F8334 · setNetPolicy
  function make8334(env) {
    return H.capture(function setNetPolicy(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = {foreground: null, stress: null, running: null, saveData: null};
            r6 = r5.foreground;
            r1 = true;
            r0 = r6 === r1;
            r4.foreground = r0;
            r6 = r5.stress;
            r4.stress = r6;
            r6 = r5.running;
            r0 = r6 === r1;
            r4.running = r0;
            r5 = r5.saveData;
            r0 = r5 === r1;
            r4.saveData = r0;
            r3[6] = r4;
            r4 = r3[1];
            r4 = r4.NativeModules;
            r6 = r4.DSHNetScheduler;
            r5 = null;
            if (!r6) { block = 161; continue; }
            r7 = r6.configure;
            r0 = typeof r7 === "function";
            if (!(typeof r7 === "function")) { block = 123; continue; }
            r7 = r6.setPolicy;
            r0 = typeof r7 === "function";
          case 123:
            if (!r0) { block = 136; continue; }
            r7 = r6.request;
            r0 = typeof r7 === "function";
          case 136:
            if (!r0) { block = 150; continue; }
            r7 = r6.cancel;
            r0 = typeof r7 === "function";
          case 150:
            r4 = null;
            if (!r0) { block = 158; continue; }
            r4 = r6;
          case 158:
            r5 = r4;
          case 161:
            if (!r5) { block = 171; continue; }
            r0 = r3[4];
            if (r0) { block = 175; continue; }
          case 171:
            r0 = false;
            return r0;
          case 175:
            r4 = r3[8];
            r3 = r3[6];
            r0 = void 0;
            r0 = Reflect.apply(r4, r0, [r5, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F8335 · errorCodeOf
  function make8335(env) {
    return H.capture(function errorCodeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = globalThis;
            r3 = H.globalValue("Set");
            r2 = void 0;
            r5 = ["timeout", "connect", "aborted", "canceled", "unavailable"];
            r6 = r2;
            r0 = Reflect.construct(r3, [r5]);
            r2 = H.isObject(r0) ? r0 : r2;
            if (typeof r1 === "string") { block = 117; continue; }
            if (!r1) { block = 107; continue; }
            if (!(typeof r1 === "object")) { block = 107; continue; }
            r0 = r1.code;
            if (!(typeof r0 === "string")) { block = 81; continue; }
            r3 = r2.has;
            r3 = Reflect.apply(r3, r2, [r0]);
            if (r3) { block = 115; continue; }
          case 81:
            r3 = r1.message;
            if (!(typeof r3 === "string")) { block = 107; continue; }
            r4 = r2.has;
            r4 = Reflect.apply(r4, r2, [r3]);
            if (r4) { block = 113; continue; }
          case 107:
            r4 = "";
            return r4;
          case 113:
            return r3;
          case 115:
            return r0;
          case 117:
            r0 = r2.has;
            r2 = Reflect.apply(r0, r2, [r1]);
            r0 = "";
            if (!r2) { block = 137; continue; }
            r0 = r1;
          case 137:
            return r0;
        }
      }
    }, env);
  }

  // F8336 · normalizeHeaders
  function make8336(env) {
    return H.capture(function normalizeHeaders(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = {};
              if (!r6) { block = 124; continue; }
              if (!(typeof r6 === "object")) { block = 124; continue; }
              r4 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, [r6]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = null;
            case 48:
              handler = -1;
              r9 = r3;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 122; continue; }
              handler = 115;
              r8 = r9;
              r9 = r6[r9];
              r7 = r9;
              if (r9 === r5) { block = 113; continue; }
              r9 = r7;
              if (r9 === r1) { block = 113; continue; }
              r10 = r8;
              r9 = r10.toLowerCase;
              r10 = Reflect.apply(r9, r10, []);
              r11 = H.globalValue("String");
              r9 = r7;
              r9 = Reflect.apply(r11, r5, [r9]);
              r0[r10] = r9;
            case 113:
              handler = 115;
              block = 48; continue;
            case 115:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 122:
              handler = -1;
              return r0;
            case 124:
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

  // F8337 · nativeRequest
  function make8337(env) {
    return H.capture(function nativeRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F8338 · _nativeRequest
  function make8338(env) {
    return H.capture(function _nativeRequest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21350(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F8339 · cancelNativeRequest
  function make8339(env) {
    return H.capture(function cancelNativeRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              if (r3) { block = 10; continue; }
              return r0;
            case 10:
              handler = -1;
              r1 = env;
              r1 = r1[3];
              r2 = Reflect.apply(r1, r0, []);
              if (r2) { block = 26; continue; }
              return r0;
            case 26:
              handler = 39;
              r1 = r2.cancel;
              r1 = Reflect.apply(r1, r2, [r3]);
              block = 41; continue;
            case 39:
              handler = -1;
              r1 = caught;
            case 41:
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

  // F8340 · permitModule
  function make8340(env) {
    return H.capture(function permitModule() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[1];
      r3 = r3.NativeModules;
      r5 = r3.DSHNetScheduler;
      r1 = null;
      r3 = null;
      if (r5) {
        r4 = r5.configure;
        r0 = typeof r4 === "function";
        if (!(!(typeof r4 === "function"))) {
          r4 = r5.setPolicy;
          r0 = typeof r4 === "function";
        }
        if (r0) {
          r4 = r5.request;
          r0 = typeof r4 === "function";
        }
        if (r0) {
          r4 = r5.cancel;
          r0 = typeof r4 === "function";
        }
        r4 = null;
        if (r0) {
          r4 = r5;
        }
        r3 = r4;
      }
      if (!(r3)) {
        return r1;
      }
      r4 = r3.acquire;
      if (!(!(typeof r4 === "function"))) {
        r4 = r3.release;
        if (!(!(typeof r4 === "function"))) {
          return r3;
        }
      }
      return r1;
    }, env);
  }

  // F8341 · acquireNativePermit
  function make8341(env) {
    return H.capture(function acquireNativePermit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F8342 · _acquireNativePermit
  function make8342(env) {
    return H.capture(function _acquireNativePermit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21351(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F8343 · releaseNativePermit
  function make8343(env) {
    return H.capture(function releaseNativePermit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              if (r3) { block = 10; continue; }
              return r0;
            case 10:
              handler = -1;
              r1 = env;
              r1 = r1[14];
              r2 = Reflect.apply(r1, r0, []);
              if (r2) { block = 26; continue; }
              return r0;
            case 26:
              handler = 39;
              r1 = r2.release;
              r1 = Reflect.apply(r1, r2, [r3]);
              block = 41; continue;
            case 39:
              handler = -1;
              r1 = caught;
            case 41:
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

  // F8344 · nativeNetStats
  function make8344(env) {
    return H.capture(function nativeNetStats() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F8345 · _nativeNetStats
  function make8345(env) {
    return H.capture(function _nativeNetStats() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21352(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F8346 · NativeNotDelivered
  function make8346(env) {
    return H.capture(function NativeNotDelivered(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[17];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "NativeNotDelivered";
      value4.code = arg1;
      return value4;
    }, env);
  }

  // F21349
  function make21349(env) {
    return H.capture(function fn21349() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make31155(scope));
    }, env);
  }

  // F21350
  function make21350(env) {
    return H.capture(function fn21350(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31156(scope));
    }, env);
  }

  // F21351
  function make21351(env) {
    return H.capture(function fn21351(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[4] = 0;
      return H.generator(make31157(scope));
    }, env);
  }

  // F21352
  function make21352(env) {
    return H.capture(function fn21352() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31158(scope));
    }, env);
  }

  // F31155 · ?anon_0_
  function make31155(env) {
    return H.capture(function fn31155() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 279; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 242; continue; }
              handler = 231;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r5 = env.p;
              r8 = H.scope(r5);
              r7 = r5[3];
              r9 = void 0;
              r7 = Reflect.apply(r7, r9, []);
              r8[0] = r7;
              if (r7) { block = 109; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 109:
              handler = 231;
              r7 = r5[4];
              if (r7) { block = 188; continue; }
              r7 = r5[5];
              if (r7) { block = 169; continue; }
              r10 = r5[0];
              r10 = r10.default;
              r8 = make36249(r8);
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = Reflect.apply(r8, r9, []);
              r5[5] = r8;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 169:
              handler = 231;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 188:
              handler = 231;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 203:
              handler = 231;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 222:
              handler = 231;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 231:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 242:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 265; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 265:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 277:
              handler = -1;
              throw r0;
            case 279:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31156 · ?anon_0_
  function make31156(env) {
    return H.capture(function fn31156(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 959; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = globalThis;
              r19 = "sync";
              r17 = void 0;
              r16 = 36;
              r15 = "-";
              r14 = "nn-";
              r13 = env.p;
              r12 = "timeout";
              r11 = "canceled";
              r10 = "aborted";
              r9 = "connect";
              r8 = "";
              if (r22 === r7) { block = 925; continue; }
            case 88:
              handler = 890;
              r2 = r4;
              r1[6] = r4;
              r22 = r1[5];
              if (r21 === r22) { block = 570; continue; }
              if (r5 === r22) { block = 461; continue; }
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 429; continue; }
              r22 = r1[1];
              r22[0] = r0;
              r1[4] = r21;
              r23 = r22[0];
              if (!r23) { block = 414; continue; }
              r23 = r22[0];
              if (!(typeof r23 === "object")) { block = 414; continue; }
              r23 = H.globalValue("Number");
              r22 = r22[0];
              r22 = r22.status;
              r25 = Reflect.apply(r23, r17, [r22]);
              if (r25) { block = 186; continue; }
              r25 = 0;
            case 186:
              handler = 890;
              r23 = {status: null, headers: null, bodyText: null};
              r22 = r1[1];
              r24 = r1[2];
              r23.status = r25;
              r25 = r24[12];
              r24 = r22[0];
              r24 = r24.headers;
              r24 = Reflect.apply(r25, r17, [r24]);
              r23.headers = r24;
              r22 = r22[0];
              r22 = r22.bodyText;
              r24 = r8;
              if (!(typeof r22 === "string")) { block = 265; continue; }
              r22 = r1[1];
              r22 = r22[0];
              r24 = r22.bodyText;
            case 265:
              handler = 890;
              r22 = r1[1];
              r23.bodyText = r24;
              r22 = r22[0];
              r22 = r22.finalUrl;
              if (typeof r22 === "string") { block = 295; continue; }
              r24 = {};
              block = 322; continue;
            case 295:
              handler = 890;
              r25 = r1[1];
              r22 = {finalUrl: null};
              r25 = r25[0];
              r25 = r25.finalUrl;
              r22.finalUrl = r25;
              r24 = r22;
            case 322:
              handler = 890;
              r22 = r1[1];
              r30 = r23;
              r29 = r24;
              r24 = H.spread(r30, r29);
              r22 = r22[0];
              r22 = r22.redirected;
              if (typeof r22 === "boolean") { block = 358; continue; }
              r22 = {};
              block = 385; continue;
            case 358:
              handler = 890;
              r25 = r1[1];
              r24 = {redirected: null};
              r25 = r25[0];
              r25 = r25.redirected;
              r24.redirected = r25;
              r22 = r24;
            case 385:
              handler = 890;
              r30 = r23;
              r29 = r22;
              r22 = H.spread(r30, r29);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 414:
              handler = 890;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              return r22;
            case 429:
              handler = 890;
              r1[4] = r21;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 452:
              handler = 890;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 461:
              handler = 890;
              r22 = r1[1];
              r23 = r1[2];
              r24 = r1[3];
              r6 = r24;
              r1[4] = r21;
              r23 = r23[11];
              r23 = Reflect.apply(r23, r17, [r24]);
              r22[1] = r23;
              r22 = r22[1];
              if (r22 === r12) { block = 568; continue; }
              r22 = r1[1];
              r23 = r22[1];
              if (r23 === r9) { block = 544; continue; }
              r23 = r22[1];
              if (r23 === r10) { block = 544; continue; }
              r23 = r22[1];
              if (r23 === r11) { block = 544; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              return r23;
            case 544:
              handler = 890;
              r23 = r1[2];
              r23 = r23[10];
              r30 = r22[1];
              r24 = void 0;
              r31 = void 0;
              r22 = Reflect.construct(r23, [r30]);
              throw r22;
            case 568:
              handler = 890;
              throw r12;
            case 570:
              handler = 890;
              if (r3 === r5) { block = 881; continue; }
              if (r3 === r4) { block = 862; continue; }
              r1[2] = r13;
              r23 = H.scope(null);
              r1[1] = r23;
              r22 = r1[0];
              r23[0] = r17;
              r23[1] = r17;
              r23 = r13[3];
              r25 = Reflect.apply(r23, r17, []);
              if (!r25) { block = 628; continue; }
              r23 = r13[4];
              if (r23) { block = 643; continue; }
            case 628:
              handler = 890;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              return r23;
            case 643:
              handler = 890;
              r23 = r22.id;
              if (r23) { block = 716; continue; }
              r26 = H.globalValue("Date");
              r24 = r26.now;
              r26 = Reflect.apply(r24, r26, []);
              r24 = r26.toString;
              r27 = Reflect.apply(r24, r26, [r16]);
              r24 = r13[7];
              r26 = r24 + r5;
              r13[7] = r26;
              r24 = r26.toString;
              r26 = Reflect.apply(r24, r26, [r16]);
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r23 = Reflect.apply(r24, r14, [r27, r15, r26]);
            case 716:
              handler = 890;
              r27 = {id: null, method: null, url: null, headers: null, body: null, priority: null};
              r27.id = r23;
              r23 = r22.method;
              r27.method = r23;
              r23 = r22.url;
              r27.url = r23;
              r23 = r22.headers;
              if (r23) { block = 758; continue; }
              r23 = {};
            case 758:
              handler = 890;
              r27.headers = r23;
              r24 = r22.body;
              r23 = null;
              if (r24 === r17) { block = 778; continue; }
              r23 = r22.body;
            case 778:
              handler = 890;
              r27.body = r23;
              r23 = r22.priority;
              if (r23) { block = 794; continue; }
              r23 = r19;
            case 794:
              handler = 890;
              r27.priority = r23;
              r1[4] = r5;
              r24 = r25.request;
              r26 = H.globalValue("JSON");
              r23 = r26.stringify;
              r23 = Reflect.apply(r23, r26, [r27]);
              r22 = r22.timeoutMs;
              r23 = Reflect.apply(r24, r25, [r23, r22]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 862:
              handler = 890;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 881:
              handler = 890;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 890:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[3] = r22;
              r22 = r1[4];
              if (r21 === r22) { block = 916; continue; }
              r1[5] = r5;
              block = 88; continue;
            case 916:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 925:
              handler = -1;
              if (r3 === r5) { block = 957; continue; }
              if (r3 === r4) { block = 945; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 945:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 957:
              handler = -1;
              throw r0;
            case 959:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31157 · ?anon_0_
  function make31157(env) {
    return H.capture(function fn31157(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 451; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = globalThis;
              r10 = "";
              r9 = env.p;
              r8 = void 0;
              if (r13 === r7) { block = 417; continue; }
            case 55:
              handler = 382;
              r2 = r4;
              r1[1] = r4;
              r13 = r1[2];
              if (r12 === r13) { block = 160; continue; }
              if (r5 === r13) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 101; continue; }
              r1[4] = r12;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r13 = {value: true, done: true};
              return r13;
            case 101:
              handler = 382;
              r1[4] = r12;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 124:
              handler = 382;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 133:
              handler = 382;
              r6 = r1[3];
              r1[4] = r12;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r13 = {value: false, done: true};
              return r13;
            case 160:
              handler = 382;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r13 = r1[0];
              r14 = r9[14];
              r17 = Reflect.apply(r14, r8, []);
              if (!r17) { block = 207; continue; }
              r14 = r9[4];
              if (!r14) { block = 207; continue; }
              if (!r13) { block = 207; continue; }
              r14 = r13.id;
              if (r14) { block = 226; continue; }
            case 207:
              handler = 382;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 226:
              handler = 382;
              r19 = {id: null, priority: null, kind: null, host: null};
              r14 = r13.id;
              r19.id = r14;
              r14 = r13.priority;
              r19.priority = r14;
              r14 = r13.kind;
              r19.kind = r14;
              r13 = r13.host;
              if (r13) { block = 276; continue; }
              r13 = r10;
            case 276:
              handler = 382;
              r19.host = r13;
              r1[4] = r5;
              r15 = H.globalValue("Promise");
              r14 = r15.resolve;
              r16 = r17.acquire;
              r18 = H.globalValue("JSON");
              r13 = r18.stringify;
              r13 = Reflect.apply(r13, r18, [r19]);
              r13 = Reflect.apply(r16, r17, [r13]);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 354:
              handler = 382;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 373:
              handler = 382;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 382:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 408; continue; }
              r1[2] = r5;
              block = 55; continue;
            case 408:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 417:
              handler = -1;
              if (r3 === r5) { block = 449; continue; }
              if (r3 === r4) { block = 437; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 437:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 449:
              handler = -1;
              throw r0;
            case 451:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31158 · ?anon_0_
  function make31158(env) {
    return H.capture(function fn31158() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 616; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 582; continue; }
            case 51:
              handler = 554;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 423; continue; }
              if (r5 === r6) { block = 404; continue; }
              if (r3 === r5) { block = 395; continue; }
              if (r3 === r4) { block = 372; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r12 = r6[0];
              if (!r12) { block = 353; continue; }
              r12 = r6[0];
              if (!(typeof r12 === "object")) { block = 353; continue; }
              r12 = H.globalValue("Number");
              r6 = r6[0];
              r6 = r6.inFlight;
              r13 = Reflect.apply(r12, r10, [r6]);
              if (r13) { block = 146; continue; }
              r13 = 0;
            case 146:
              handler = 554;
              r12 = {inFlight: null, queuedUser: null, queuedSync: null, queuedIdle: null, transfers: null, streams: null};
              r6 = r1[0];
              r12.inFlight = r13;
              r13 = H.globalValue("Number");
              r6 = r6[0];
              r6 = r6.queuedUser;
              r13 = Reflect.apply(r13, r10, [r6]);
              if (r13) { block = 190; continue; }
              r13 = 0;
            case 190:
              handler = 554;
              r6 = r1[0];
              r12.queuedUser = r13;
              r13 = H.globalValue("Number");
              r6 = r6[0];
              r6 = r6.queuedSync;
              r13 = Reflect.apply(r13, r10, [r6]);
              if (r13) { block = 224; continue; }
              r13 = 0;
            case 224:
              handler = 554;
              r6 = r1[0];
              r12.queuedSync = r13;
              r13 = H.globalValue("Number");
              r6 = r6[0];
              r6 = r6.queuedIdle;
              r13 = Reflect.apply(r13, r10, [r6]);
              if (r13) { block = 258; continue; }
              r13 = 0;
            case 258:
              handler = 554;
              r6 = r1[0];
              r12.queuedIdle = r13;
              r13 = H.globalValue("Number");
              r6 = r6[0];
              r6 = r6.transfers;
              r13 = Reflect.apply(r13, r10, [r6]);
              if (r13) { block = 292; continue; }
              r13 = 0;
            case 292:
              handler = 554;
              r6 = r1[0];
              r12.transfers = r13;
              r13 = H.globalValue("Number");
              r6 = r6[0];
              r6 = r6.streams;
              r6 = Reflect.apply(r13, r10, [r6]);
              if (r6) { block = 326; continue; }
              r6 = 0;
            case 326:
              handler = 554;
              r12.streams = r6;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 353:
              handler = 554;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 372:
              handler = 554;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 395:
              handler = 554;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 404:
              handler = 554;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 423:
              handler = 554;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 526; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r10;
              r6 = r9[3];
              r12 = Reflect.apply(r6, r10, []);
              if (!r12) { block = 511; continue; }
              r6 = r12.stats;
              if (!(typeof r6 === "function")) { block = 511; continue; }
              r1[2] = r5;
              r6 = r12.stats;
              r12 = Reflect.apply(r6, r12, []);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 511:
              handler = 554;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 526:
              handler = 554;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 545:
              handler = 554;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 554:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 573; continue; }
              r1[1] = r5;
              block = 51; continue;
            case 573:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 582:
              handler = -1;
              if (r3 === r5) { block = 614; continue; }
              if (r3 === r4) { block = 602; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 602:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 614:
              handler = -1;
              throw r0;
            case 616:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F36249
  function make36249(env) {
    return H.capture(function fn36249() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make38181(scope));
    }, env);
  }

  // F38181 · ?anon_0_
  function make38181(env) {
    return H.capture(function fn38181() {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 472; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = globalThis;
              r11 = r13.p;
              r10 = null;
              r9 = void 0;
              r8 = true;
              if (r15 === r7) { block = 438; continue; }
            case 59:
              handler = 390;
              r2 = r4;
              r1[4] = r4;
              r15 = r1[1];
              if (r14 === r15) { block = 268; continue; }
              if (r5 === r15) { block = 243; continue; }
              if (r4 === r15) { block = 204; continue; }
              if (r3 === r5) { block = 195; continue; }
              if (r3 === r4) { block = 160; continue; }
              r15 = r1[0];
              r16 = r15.p;
              r16[4] = r8;
              r17 = r16[6];
              if (!r17) { block = 129; continue; }
              r16 = r16[8];
              r15 = r15[0];
              r15 = Reflect.apply(r16, r9, [r15, r17]);
            case 129:
              handler = 390;
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p;
              r15[5] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: true, done: true};
              return r15;
            case 160:
              handler = 390;
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p;
              r15[5] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 195:
              handler = 390;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 204:
              handler = 390;
              r6 = r1[2];
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p;
              r15[5] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: false, done: true};
              return r15;
            case 243:
              handler = 390;
              r16 = r1[0];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r16 = r16.p;
              r16[5] = r10;
              throw r15;
            case 268:
              handler = 390;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 362; continue; }
              r1[0] = r13;
              r1[3] = r4;
              r17 = H.globalValue("Promise");
              r16 = r17.resolve;
              r19 = r13[0];
              r18 = r19.configure;
              r21 = H.globalValue("JSON");
              r20 = r21.stringify;
              r15 = r11[2];
              r15 = Reflect.apply(r20, r21, [r15]);
              r15 = Reflect.apply(r18, r19, [r15]);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 362:
              handler = 390;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 381:
              handler = 390;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 390:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 429; continue; }
              if (r5 === r15) { block = 420; continue; }
              r1[1] = r4;
              block = 59; continue;
            case 420:
              handler = -1;
              r1[1] = r5;
              block = 59; continue;
            case 429:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 438:
              handler = -1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 458; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 458:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 470:
              handler = -1;
              throw r0;
            case 472:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make1125(void 0);
};

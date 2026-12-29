// Metro 1754 · MuxManager
module.exports = function(H) {
  // F1755
  function make1755(env) {
    return H.capture(function module1754(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.MuxManager = r0;
      r1 = make12089(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "retain";
      r4 = make12090(r0);
      H.own(r5, r6, r4, false);
      r6 = "releaseUnused";
      r4 = make12091(r0);
      H.own(r5, r6, r4, false);
      r6 = "invalidate";
      r4 = make12092(r0);
      H.own(r5, r6, r4, false);
      r6 = "retained";
      r4 = make12093(r0);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "isOpen";
      r4 = make12094(r0);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "base";
      r4 = make12095(r0);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "connection";
      r4 = make12096(r0);
      H.accessors(r5, r6, r4, r0, false);
      r6 = "allowed";
      r4 = make12097(r3);
      H.own(r5, r6, r4, false);
      r6 = "routeAllowed";
      r4 = make12098(r3);
      H.own(r5, r6, r4, false);
      r6 = "watchPolicy";
      r4 = make12099(r3);
      H.own(r5, r6, r4, false);
      r6 = "wake";
      r4 = make12100(r0);
      H.own(r5, r6, r4, false);
      r6 = "coolDown";
      r4 = make12101(r3);
      H.own(r5, r6, r4, false);
      r6 = "disconnect";
      r4 = make12102(r0);
      H.own(r5, r6, r4, false);
      r4 = "ensureConnected";
      r3 = make12103(r3);
      H.own(r5, r4, r3, false);
      r4 = "request";
      r3 = make12104(r0);
      H.own(r5, r4, r3, false);
      r4 = "openStream";
      r3 = make12105(r0);
      H.own(r5, r4, r3, false);
      r4 = "markBroken";
      r3 = make12106(r0);
      H.own(r5, r4, r3, false);
      r4 = "close";
      r3 = make12107(r0);
      H.own(r5, r4, r3, false);
      r2.MuxManager = r1;
      return r0;
    }, env);
  }

  // F12089 · MuxManager
  function make12089(env) {
    return H.capture(function MuxManager(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({conn: null, connectPromise: null, cooldownUntil: 0, failures: 0, holders: null, requests: 0, disposed: false, stopPolicy: null}, get_prototype);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.holders = value3;
      value.opts = arg1;
      return value;
    }, env);
  }

  // F12090 · retain
  function make12090(env) {
    return H.capture(function retain() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r1 = H.scope(env);
      r1[1] = r3;
      r2 = r3.disposed;
      r0 = void 0;
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("Symbol");
        r2 = "mux-holder";
        r5 = Reflect.apply(r4, r0, [r2]);
        r1[0] = r5;
        r4 = r3.holders;
        r2 = r4.add;
        r2 = Reflect.apply(r2, r4, [r5]);
        r2 = r3.watchPolicy;
        r2 = Reflect.apply(r2, r3, []);
        r1 = make23570(r1);
        return r1;
      }
      r1 = make23569(r0);
      return r1;
    }, env);
  }

  // F12091 · releaseUnused
  function make12091(env) {
    return H.capture(function releaseUnused() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = this;
      r2 = r3.holders;
      r2 = r2.size;
      r0 = 0;
      if (!(r2 > r0)) {
        r2 = r3.requests;
        if (!(r2 > r0)) {
          r2 = r3.stopPolicy;
          r1 = null;
          if (!(r2 == r1)) {
            r2 = Reflect.apply(r2, r3, []);
          }
          r3.stopPolicy = r1;
          r2 = r3.disconnect;
          r2 = Reflect.apply(r2, r3, []);
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F12092 · invalidate
  function make12092(env) {
    return H.capture(function invalidate() {
      "use strict";
      const get_disconnect = this.disconnect;
      Reflect.apply(get_disconnect, this, []);
      return void 0;
    }, env);
  }

  // F12093 · get retained
  function make12093(env) {
    return H.capture(function fn12093() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = this;
      r4 = r3.disposed;
      r1 = !r4;
      if (!(r4)) {
        r3 = r3.holders;
        r3 = r3.size;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F12094 · get isOpen
  function make12094(env) {
    return H.capture(function fn12094() {
      "use strict";
      var r0, r1, r2;
      r1 = this;
      r2 = r1.conn;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.isOpen;
      }
      r0 = true;
      r0 = r1 === r0;
      return r0;
    }, env);
  }

  // F12095 · get base
  function make12095(env) {
    return H.capture(function fn12095() {
      "use strict";
      var r0, r1, r2;
      r1 = this;
      r2 = r1.conn;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.base;
      }
      if (!(r1)) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F12096 · get connection
  function make12096(env) {
    return H.capture(function fn12096() {
      "use strict";
      return this.conn;
    }, env);
  }

  // F12097 · allowed
  function make12097(env) {
    return H.capture(function allowed() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[0];
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.currentNetPolicy;
        r2 = Reflect.apply(r1, r0, []);
      }
      r1 = r2.foreground;
      if (r1) {
        r3 = r2.saveData;
        r1 = !r3;
      }
      if (r1) {
        r3 = r2.stress;
        r2 = "dead";
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F12098 · routeAllowed
  function make12098(env) {
    return H.capture(function routeAllowed() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 92;
              r0 = this;
              r1 = globalThis;
              r2 = H.globalValue("Boolean");
              r1 = r0.base;
              if (!r1) { block = 83; continue; }
              r5 = env;
              r4 = r0.opts;
              r3 = r4.urlsProvider;
              r4 = Reflect.apply(r3, r4, []);
              r3 = r4.includes;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[1];
              r6 = void 0;
              r5 = Reflect.apply(r7, r6, [r5]);
              r5 = r5.muxUrlFromBase;
              r0 = r0.base;
              r0 = Reflect.apply(r5, r6, [r0]);
              r1 = Reflect.apply(r3, r4, [r0]);
            case 83:
              handler = 92;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
              handler = -1;
              return r0;
            case 92:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F12099 · watchPolicy
  function make12099(env) {
    return H.capture(function watchPolicy() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r3 = H.scope(null);
      r3[1] = r4;
      r1 = r4.stopPolicy;
      if (!(r1)) {
        r1 = env;
        r2 = r4.allowed;
        r2 = Reflect.apply(r2, r4, []);
        r3[0] = r2;
        r2 = r1[0];
        r1 = r1[1];
        r5 = r1[0];
        r0 = void 0;
        r5 = Reflect.apply(r2, r0, [r5]);
        r5 = r5.subscribeNetPolicy;
        r3 = make23571(r3);
        r3 = Reflect.apply(r5, r0, [r3]);
        r4.stopPolicy = r3;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.ensureNetPolicy;
        r3 = Reflect.apply(r1, r0, []);
        r2 = r3.catch;
        r1 = make23572(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12100 · wake
  function make12100(env) {
    return H.capture(function wake() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = false;
      }
      r3 = this;
      if (r4) {
        r4 = r3.disconnect;
        r4 = Reflect.apply(r4, r3, []);
      }
      r0 = 0;
      r3.cooldownUntil = r0;
      r3.failures = r0;
      return r1;
    }, env);
  }

  // F12101 · coolDown
  function make12101(env) {
    return H.capture(function coolDown() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = this;
      r3 = r4.failures;
      r7 = H.numeric(r3);
      r3 = H.inc(r7);
      r4.failures = r3;
      r3 = globalThis;
      r5 = H.globalValue("performance");
      r3 = r5.now;
      r5 = Reflect.apply(r3, r5, []);
      r8 = r4.opts;
      r6 = r8.backoffMs;
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = Reflect.apply(r6, r8, [r7]);
      }
      if (!(!(r3 == r1))) {
        r6 = r4.opts;
        r3 = r6.cooldownMs;
      }
      if (!(!(r3 == r1))) {
        r6 = env;
        r8 = r6[0];
        r6 = r6[1];
        r6 = r6[2];
        r6 = Reflect.apply(r8, r0, [r6]);
        r6 = r6.backoffStepMs;
        r3 = Reflect.apply(r6, r0, [r7]);
      }
      r3 = r5 + r3;
      r4.cooldownUntil = r3;
      return r0;
    }, env);
  }

  // F12102 · disconnect
  function make12102(env) {
    return H.capture(function disconnect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r2 = r1.conn;
      r0 = null;
      r1.conn = r0;
      r1.connectPromise = r0;
      if (!(r2 == r0)) {
        r3 = r2.close;
        r3 = Reflect.apply(r3, r2, []);
      }
      if (r2) {
        r2 = r1.opts;
        r1 = r2.onStateChange;
        if (!(r1 == r0)) {
          r0 = false;
          r1 = Reflect.apply(r1, r2, [r0]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12103 · ensureConnected
  function make12103(env) {
    return H.capture(function ensureConnected() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = this;
              r3 = H.scope(null);
              r3[2] = r0;
              r4 = void 0;
              r7 = void 0;
              r6 = void 0;
              r1 = r0.disposed;
              if (r1) { block = 576; continue; }
              r1 = r0.holders;
              r1 = r1.size;
              r5 = 0;
              if (r1 === r5) { block = 576; continue; }
              r1 = r0.watchPolicy;
              r1 = Reflect.apply(r1, r0, []);
              r1 = r0.allowed;
              r1 = Reflect.apply(r1, r0, []);
              if (r1) { block = 106; continue; }
              r1 = r0.disconnect;
              r1 = Reflect.apply(r1, r0, []);
              r1 = globalThis;
              r8 = H.globalValue("Promise");
              r2 = r8.resolve;
              r1 = false;
              r1 = Reflect.apply(r2, r8, [r1]);
              return r1;
            case 106:
              handler = -1;
              r1 = r0.isOpen;
              if (!r1) { block = 131; continue; }
              r1 = r0.routeAllowed;
              r1 = Reflect.apply(r1, r0, []);
              if (r1) { block = 554; continue; }
            case 131:
              handler = -1;
              r1 = r0.isOpen;
              if (!r1) { block = 150; continue; }
              r1 = r0.disconnect;
              r1 = Reflect.apply(r1, r0, []);
            case 150:
              handler = -1;
              r1 = r0.connectPromise;
              if (r1) { block = 546; continue; }
              r1 = globalThis;
              r8 = H.globalValue("performance");
              r2 = r8.now;
              r8 = Reflect.apply(r2, r8, []);
              r2 = r0.cooldownUntil;
              if (r8 < r2) { block = 526; continue; }
              handler = 504;
              r8 = r0.opts;
              r2 = r8.urlsProvider;
              r9 = Reflect.apply(r2, r8, []);
              if (r9) { block = 215; continue; }
              r9 = [];
            case 215:
              handler = 504;
              r8 = r9.filter;
              r2 = make23573(r4);
              r7 = Reflect.apply(r8, r9, [r2]);
              r8 = r0.opts;
              r2 = r8.headersProvider;
              r6 = Reflect.apply(r2, r8, []);
              handler = -1;
              r2 = r7;
              r2 = r2.length;
              if (r2 === r5) { block = 484; continue; }
              r2 = env;
              r5 = r2[0];
              r2 = r2[1];
              r2 = r2[1];
              r2 = Reflect.apply(r5, r4, [r2]);
              r5 = r2.MuxConnection;
              r2 = {urls: null, headers: null, wsFactory: null, connectTimeoutMs: null, rttMs: null, onDead: null};
              r2.urls = r7;
              r2.headers = r6;
              r6 = r0.opts;
              r6 = r6.wsFactory;
              r2.wsFactory = r6;
              r6 = r0.opts;
              r6 = r6.connectTimeoutMs;
              r2.connectTimeoutMs = r6;
              r6 = r0.opts;
              r6 = r6.rttMs;
              r4 = void 0;
              if (!r6) { block = 359; continue; }
              r4 = make23574(r3);
            case 359:
              handler = -1;
              r2.rttMs = r4;
              r4 = make23575(r3);
              r2.onDead = r4;
              r4 = void 0;
              r11 = r4;
              r10 = r2;
              r2 = Reflect.construct(r5, [r10]);
              r4 = H.isObject(r2) ? r2 : r4;
              r3[1] = r4;
              r0.conn = r4;
              r5 = r4.onClose;
              r2 = make23576(r3);
              r2 = Reflect.apply(r5, r4, [r2]);
              r2 = r4.connect;
              r5 = Reflect.apply(r2, r4, []);
              r4 = r5.then;
              r2 = make23577(r3);
              r5 = Reflect.apply(r4, r5, [r2]);
              r4 = r5.catch;
              r2 = make23578(r3);
              r5 = Reflect.apply(r4, r5, [r2]);
              r4 = r5.finally;
              r2 = make23579(r3);
              r2 = Reflect.apply(r4, r5, [r2]);
              r3[0] = r2;
              r0.connectPromise = r2;
              return r2;
            case 484:
              handler = -1;
              r4 = H.globalValue("Promise");
              r3 = r4.resolve;
              r2 = false;
              r2 = Reflect.apply(r3, r4, [r2]);
              return r2;
            case 504:
              handler = -1;
              r2 = caught;
              r4 = H.globalValue("Promise");
              r3 = r4.resolve;
              r2 = false;
              r2 = Reflect.apply(r3, r4, [r2]);
              return r2;
            case 526:
              handler = -1;
              r3 = H.globalValue("Promise");
              r2 = r3.resolve;
              r1 = false;
              r1 = Reflect.apply(r2, r3, [r1]);
              return r1;
            case 546:
              handler = -1;
              r0 = r0.connectPromise;
              return r0;
            case 554:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Promise");
              r1 = r2.resolve;
              r0 = true;
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 576:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Promise");
              r1 = r2.resolve;
              r0 = false;
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F12104 · request
  function make12104(env) {
    return H.capture(function request(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r2 = H.scope(env);
            r2[0] = r3;
            r9 = arguments[2];
            r1 = void 0;
            if (!(r9 === r1)) { block = 21; continue; }
            r9 = {};
          case 21:
            r4 = r3.allowed;
            r4 = Reflect.apply(r4, r3, []);
            if (!r4) { block = 56; continue; }
            r4 = r3.isOpen;
            if (!r4) { block = 66; continue; }
            r4 = r3.routeAllowed;
            r4 = Reflect.apply(r4, r3, []);
            if (r4) { block = 66; continue; }
          case 56:
            r4 = r3.disconnect;
            r4 = Reflect.apply(r4, r3, []);
          case 66:
            r4 = r3.disposed;
            if (r4) { block = 163; continue; }
            r4 = r3.isOpen;
            if (!r4) { block = 163; continue; }
            r4 = r3.conn;
            if (!r4) { block = 163; continue; }
            r14 = arg1;
            r13 = arg2;
            r11 = arguments[3];
            r10 = arguments[4];
            r4 = r3.requests;
            r0 = 1;
            r4 = r4 + r0;
            r3.requests = r4;
            r4 = r3.conn;
            r3 = r4.request;
            r15 = r4;
            r12 = r9;
            r4 = Reflect.apply(r3, r15, [r14, r13, r12, r11, r10]);
            r3 = r4.finally;
            r2 = make23580(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
          case 163:
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r14 = "mux unavailable";
            r15 = r5;
            r2 = Reflect.construct(r6, [r14]);
            r2 = H.isObject(r2) ? r2 : r5;
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F12105 · openStream
  function make12105(env) {
    return H.capture(function openStream(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r2 = r1.allowed;
            r2 = Reflect.apply(r2, r1, []);
            if (!r2) { block = 38; continue; }
            r2 = r1.isOpen;
            if (!r2) { block = 48; continue; }
            r2 = r1.routeAllowed;
            r2 = Reflect.apply(r2, r1, []);
            if (r2) { block = 48; continue; }
          case 38:
            r2 = r1.disconnect;
            r2 = Reflect.apply(r2, r1, []);
          case 48:
            r7 = arg4;
            r2 = r1.isOpen;
            if (!r2) { block = 69; continue; }
            r2 = r1.conn;
            if (r2) { block = 109; continue; }
          case 69:
            r3 = r7.onError;
            r2 = "mux unavailable";
            r2 = Reflect.apply(r3, r7, [r2]);
            r2 = {id: -1, cancel: null};
            r0 = void 0;
            r3 = make23581(r0);
            r2.cancel = r3;
            return r2;
          case 109:
            r12 = arg1;
            r11 = arg2;
            r10 = arg3;
            r8 = arg5;
            r2 = r1.conn;
            r1 = r2.openStream;
            r13 = r2;
            r9 = r7;
            r1 = Reflect.apply(r1, r13, [r12, r11, r10, r9, r8]);
            return r1;
        }
      }
    }, env);
  }

  // F12106 · markBroken
  function make12106(env) {
    return H.capture(function markBroken() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = r3.conn;
      }
      if (r4) {
        r2 = r3.conn;
        if (!(!(r2 === r4))) {
          r5 = r3.base;
          r2 = r3.disconnect;
          r2 = Reflect.apply(r2, r3, []);
          if (r5) {
            r4 = r3.opts;
            r2 = r4.onDead;
            r0 = null;
            if (!(r2 == r0)) {
              r2 = Reflect.apply(r2, r4, [r5]);
            }
          }
          r2 = r3.coolDown;
          r2 = Reflect.apply(r2, r3, []);
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F12107 · close
  function make12107(env) {
    return H.capture(function close() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = this;
      r0 = true;
      r2.disposed = r0;
      r3 = r2.holders;
      r1 = r3.clear;
      r1 = Reflect.apply(r1, r3, []);
      r1 = r2.stopPolicy;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r2.stopPolicy = r0;
      r1 = r2.disconnect;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23569
  function make23569(env) {
    return H.capture(function fn23569() {
      "use strict";
      return void 0;
    }, env);
  }

  // F23570
  function make23570(env) {
    return H.capture(function fn23570() {
      "use strict";
      const value = env[1];
      const get_holders = value.holders;
      const get_delete = get_holders.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_holders, [value2]);
      const get_releaseUnused = value.releaseUnused;
      Reflect.apply(get_releaseUnused, value, []);
      return void 0;
    }, env);
  }

  // F23571
  function make23571(env) {
    return H.capture(function fn23571(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[1];
      r4 = r5.allowed;
      r2 = arg1;
      r2 = Reflect.apply(r4, r5, [r2]);
      if (!(r2)) {
        r4 = r5.disconnect;
        r4 = Reflect.apply(r4, r5, []);
      } else {
        r4 = r3[0];
        if (!(r4)) {
          r4 = r5.holders;
          r4 = r4.size;
          r0 = 0;
          if (!(!(r4 > r0))) {
            r4 = r5.disposed;
            if (!(r4)) {
              r4 = r5.wake;
              r4 = Reflect.apply(r4, r5, []);
              r4 = r5.ensureConnected;
              r4 = Reflect.apply(r4, r5, []);
            }
          }
        }
      }
      r3[0] = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F23572
  function make23572(env) {
    return H.capture(function fn23572() {
      "use strict";
      return void 0;
    }, env);
  }

  // F23573
  function make23573(env) {
    return H.capture(function fn23573(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = typeof r2 === "string";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F23574
  function make23574(env) {
    return H.capture(function fn23574() {
      "use strict";
      const value = env[2];
      const get_opts = value.opts;
      const get_rttMs = get_opts.rttMs;
      const value2 = env[1];
      const get_base = value2.base;
      return Reflect.apply(get_rttMs, get_opts, [get_base]);
    }, env);
  }

  // F23575 · onDead
  function make23575(env) {
    return H.capture(function onDead(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[2];
      r3 = r1.conn;
      r2 = r2[1];
      if (!(!(r3 === r2))) {
        r3 = r1.opts;
        r2 = r3.onDead;
        r0 = null;
        if (!(r2 == r0)) {
          r1 = arg1;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23576
  function make23576(env) {
    return H.capture(function fn23576() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[2];
      r3 = r1.conn;
      r2 = r2[1];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1.conn = r0;
        r2 = r1.coolDown;
        r2 = Reflect.apply(r2, r1, []);
        r2 = r1.opts;
        r1 = r2.onStateChange;
        if (!(r1 == r0)) {
          r0 = false;
          r1 = Reflect.apply(r1, r2, [r0]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23577
  function make23577(env) {
    return H.capture(function fn23577() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[2];
      r4 = r2.conn;
      r3 = r3[1];
      if (!(!(r4 === r3))) {
        r4 = r3.isOpen;
        if (r4) {
          r0 = 0;
          r2.failures = r0;
          r2.cooldownUntil = r0;
          r4 = r2.opts;
          r2 = r4.onStateChange;
          r1 = null;
          if (!(r2 == r1)) {
            r1 = true;
            r2 = Reflect.apply(r2, r4, [r1]);
          }
          r1 = true;
          return r1;
        }
      }
      r2 = r3.close;
      r2 = Reflect.apply(r2, r3, []);
      r1 = false;
      return r1;
    }, env);
  }

  // F23578
  function make23578(env) {
    return H.capture(function fn23578() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r1 = r3[2];
      r2 = r1.conn;
      r3 = r3[1];
      if (!(!(r2 === r3))) {
        r0 = null;
        r1.conn = r0;
        r2 = r3.close;
        r2 = Reflect.apply(r2, r3, []);
        r2 = r1.coolDown;
        r2 = Reflect.apply(r2, r1, []);
        r2 = r1.opts;
        r1 = r2.onStateChange;
        if (!(r1 == r0)) {
          r0 = false;
          r1 = Reflect.apply(r1, r2, [r0]);
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F23579
  function make23579(env) {
    return H.capture(function fn23579() {
      "use strict";
      var r0, r1, r2, r3;
      r2 = env;
      r1 = r2[2];
      r3 = r1.connectPromise;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1.connectPromise = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23580
  function make23580(env) {
    return H.capture(function fn23580() {
      "use strict";
      const value = env[0];
      const get_requests = value.requests;
      const value2 = get_requests - 1;
      value.requests = value2;
      const get_releaseUnused = value.releaseUnused;
      Reflect.apply(get_releaseUnused, value, []);
      return void 0;
    }, env);
  }

  // F23581 · cancel
  function make23581(env) {
    return H.capture(function cancel() {
      "use strict";
      return void 0;
    }, env);
  }

  return make1755(void 0);
};

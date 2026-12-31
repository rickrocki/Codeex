// Metro 1756 · MuxConnection
module.exports = function(H) {
  // F1757
  function make1757(env) {
    return H.capture(function module1756(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r5 = metroRequire;
      r4[0] = r5;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r6 = make12117(r4);
      r4[6] = r6;
      r7 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r9, r10, [r3, r8, r7]);
      r1 = void 0;
      r3.MUX_PING_INTERVAL_MS = r1;
      r3.MUX_SILENT_MS = r1;
      r3.MUX_URL_SUFFIX = r1;
      r3.MuxConnection = r1;
      r3.muxBaseFromUrl = r6;
      r6 = make12116(r4);
      r3.muxUrlFromBase = r6;
      r6 = r2[0];
      r8 = Reflect.apply(r5, r1, [r6]);
      r7 = r8.default;
      r6 = r2[1];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r4[2] = r6;
      r0 = 10000;
      r3.MUX_PING_INTERVAL_MS = r0;
      r4[3] = r0;
      r2 = r2[2];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.silentMs;
      r2 = Reflect.apply(r2, r1, []);
      r3.MUX_SILENT_MS = r2;
      r4[4] = r2;
      r2 = "/api/mobile/v1/mux";
      r3.MUX_URL_SUFFIX = r2;
      r4[5] = r2;
      r2 = make12118(r1); r5 = r2.prototype;
      r6 = r5;
      r7 = "state";
      r5 = make12119(r1);
      H.accessors(r6, r7, r5, r1, false);
      r7 = "isOpen";
      r5 = make12120(r1);
      H.accessors(r6, r7, r5, r1, false);
      r7 = "base";
      r5 = make12121(r1);
      H.accessors(r6, r7, r5, r1, false);
      r7 = "measuredRttMs";
      r5 = make12122(r1);
      H.accessors(r6, r7, r5, r1, false);
      r7 = "onClose";
      r5 = make12123(r1);
      H.own(r6, r7, r5, false);
      r7 = "connect";
      r5 = make12124(r1);
      H.own(r6, r7, r5, false);
      r7 = "connectCandidates";
      r5 = make12125(r4);
      H.own(r6, r7, r5, false);
      r7 = "isCurrent";
      r5 = make12126(r1);
      H.own(r6, r7, r5, false);
      r7 = "openOne";
      r5 = make12127(r4);
      H.own(r6, r7, r5, false);
      r7 = "releaseDial";
      r5 = make12128(r1);
      H.own(r6, r7, r5, false);
      r7 = "reportDead";
      r5 = make12129(r1);
      H.own(r6, r7, r5, false);
      r7 = "notePong";
      r5 = make12130(r1);
      H.own(r6, r7, r5, false);
      r7 = "teardown";
      r5 = make12131(r1);
      H.own(r6, r7, r5, false);
      r5 = "startHeartbeat";
      r4 = make12132(r4);
      H.own(r6, r5, r4, false);
      r5 = "stopHeartbeat";
      r4 = make12133(r1);
      H.own(r6, r5, r4, false);
      r5 = "request";
      r4 = make12134(r1);
      H.own(r6, r5, r4, false);
      r5 = "openStream";
      r4 = make12135(r1);
      H.own(r6, r5, r4, false);
      r5 = "close";
      r4 = make12136(r1);
      H.own(r6, r5, r4, false);
      r3.MuxConnection = r2;
      return r1;
    }, env);
  }

  // F12116 · muxUrlFromBase
  function make12116(env) {
    return H.capture(function muxUrlFromBase(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("String");
      if (!(r3)) {
        r3 = "";
      }
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r5 = Reflect.apply(r2, r3, []);
      r3 = r5.replace;
      r4 = "";
      r2 = new RegExp("\\/+$", "");
      r7 = Reflect.apply(r3, r5, [r2, r4]);
      r3 = new RegExp("^https:", "i");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r7]);
      if (!(r2)) {
        r3 = new RegExp("^http:", "i");
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r7]);
        r3 = r7;
        if (r2) {
          r6 = r7.replace;
          r5 = "ws:";
          r2 = new RegExp("^http:", "i");
          r3 = Reflect.apply(r6, r7, [r2, r5]);
        }
      } else {
        r6 = r7.replace;
        r5 = "wss:";
        r2 = new RegExp("^https:", "i");
        r3 = Reflect.apply(r6, r7, [r2, r5]);
      }
      r2 = env;
      r2 = r2[5];
      r1 = H.globalValue("HermesInternal");
      r1 = r1.concat;
      r1 = Reflect.apply(r1, r4, [r3, r2]);
      return r1;
    }, env);
  }

  // F12117 · muxBaseFromUrl
  function make12117(env) {
    return H.capture(function muxBaseFromUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r2 = env;
      r1 = void 0;
      r4 = Reflect.apply(r3, r1, [r4]);
      r3 = r4.trim;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r4.endsWith;
      r2 = r2[5];
      r3 = Reflect.apply(r3, r4, [r2]);
      if (!(r3)) {
        r3 = "";
        return r3;
      }
      r3 = r4.slice;
      r2 = r2.length;
      r2 = -r2;
      r0 = 0;
      r5 = Reflect.apply(r3, r4, [r0, r2]);
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r4, r5, [r2, r3]);
      r3 = new RegExp("^wss:", "i");
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r6]);
      if (!(r2)) {
        r3 = new RegExp("^ws:", "i");
        r2 = r3.test;
        r3 = Reflect.apply(r2, r3, [r6]);
        r2 = r6;
        if (r3) {
          r5 = r6.replace;
          r4 = "http:";
          r3 = new RegExp("^ws:", "i");
          r2 = Reflect.apply(r5, r6, [r3, r4]);
        }
      } else {
        r5 = r6.replace;
        r4 = "https:";
        r3 = new RegExp("^wss:", "i");
        r2 = Reflect.apply(r5, r6, [r3, r4]);
      }
      return r2;
    }, env);
  }

  // F12118 · MuxConnection
  function make12118(env) {
    return H.capture(function MuxConnection(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({client: null, dial: null, generation: 0, connectPromise: null, _state: "idle", closeListener: null, heartbeatTimer: null, watchdogTimer: null, lastActivityAt: 0, rttSampleMs: null, pendingPings: null}, r1);
      r2 = globalThis;
      r2 = H.globalValue("Set");
      r3 = void 0;
      r4 = r3;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r3;
      r1.pendingPings = r2;
      r2 = arg1;
      r1.opts = r2;
      r2 = r2.wsFactory;
      if (!(r2)) {
        r0 = void 0;
        r2 = make23584(r0);
      }
      r1.wsFactory = r2;
      return r1;
    }, env);
  }

  // F12119 · get state
  function make12119(env) {
    return H.capture(function fn12119() {
      "use strict";
      return this._state;
    }, env);
  }

  // F12120 · get isOpen
  function make12120(env) {
    return H.capture(function fn12120() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r2 = this;
      r4 = r2._state;
      r3 = "open";
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.client;
        r1 = null;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F12121 · get base
  function make12121(env) {
    return H.capture(function fn12121() {
      "use strict";
      var r0, r1, r2;
      r1 = this;
      r2 = r1.dial;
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

  // F12122 · get measuredRttMs
  function make12122(env) {
    return H.capture(function fn12122() {
      "use strict";
      return this.rttSampleMs;
    }, env);
  }

  // F12123 · onClose
  function make12123(env) {
    return H.capture(function onClose(arg1) {
      "use strict";
      this.closeListener = arg1;
      return void 0;
    }, env);
  }

  // F12124 · connect
  function make12124(env) {
    return H.capture(function connect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = this;
      r2 = H.scope(env);
      r2[1] = r0;
      r1 = r0.isOpen;
      if (!(r1)) {
        r1 = r0.connectPromise;
        if (!(r1)) {
          r3 = r0._state;
          r1 = "closed";
          if (!(r3 === r1)) {
            r1 = "connecting";
            r0._state = r1;
            r1 = r0.generation;
            r3 = H.inc(r1);
            r0.generation = r3;
            r1 = r0.connectCandidates;
            r4 = Reflect.apply(r1, r0, [r3]);
            r3 = r4.finally;
            r1 = make23585(r2);
            r1 = Reflect.apply(r3, r4, [r1]);
            r2[0] = r1;
            r0.connectPromise = r1;
            return r1;
          }
          r1 = globalThis;
          r3 = H.globalValue("Promise");
          r2 = r3.reject;
          r5 = H.globalValue("Error");
          r4 = void 0;
          r6 = "mux connection closed";
          r7 = r4;
          r1 = Reflect.construct(r5, [r6]);
          r1 = H.isObject(r1) ? r1 : r4;
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
        r0 = r0.connectPromise;
        return r0;
      }
      r0 = globalThis;
      r1 = H.globalValue("Promise");
      r0 = r1.resolve;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F12125 · connectCandidates
  function make12125(env) {
    return H.capture(function connectCandidates(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make23586(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12126 · isCurrent
  function make12126(env) {
    return H.capture(function isCurrent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r2 = this;
      r3 = arg1;
      r4 = r2.dial;
      r0 = r4 === r3;
      if (r0) {
        r3 = r3.generation;
        r2 = r2.generation;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F12127 · openOne
  function make12127(env) {
    return H.capture(function openOne(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[2] = this;
      scope[1] = arg1;
      scope[0] = arg2;
      const global_Promise = H.globalValue("Promise");
      const value = make23587(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F12128 · releaseDial
  function make12128(env) {
    return H.capture(function releaseDial(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r2 = r1.timer;
              r0 = null;
              if (r2 === r0) { block = 36; continue; }
              r2 = globalThis;
              r4 = H.globalValue("clearTimeout");
              r3 = r1.timer;
              r2 = void 0;
              r2 = Reflect.apply(r4, r2, [r3]);
            case 36:
              handler = -1;
              r1.timer = r0;
              r2 = r1.reject;
              r1.reject = r0;
              r3 = r1.release;
              r3 = Reflect.apply(r3, r1, []);
              handler = 82;
              r3 = r1.ws;
              r1 = r3.close;
              r1 = Reflect.apply(r1, r3, []);
              block = 84; continue;
            case 82:
              handler = -1;
              r1 = caught;
            case 84:
              handler = -1;
              if (r2 == r0) { block = 98; continue; }
              r1 = arg2;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
            case 98:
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

  // F12129 · reportDead
  function make12129(env) {
    return H.capture(function reportDead(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              if (!r2) { block = 36; continue; }
              handler = 34;
              r0 = this;
              r1 = r0.opts;
              r0 = r1.onDead;
              r3 = null;
              if (r0 == r3) { block = 32; continue; }
              r0 = Reflect.apply(r0, r1, [r2]);
            case 32:
              handler = 34;
              block = 36; continue;
            case 34:
              handler = -1;
              r0 = caught;
            case 36:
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

  // F12130 · notePong
  function make12130(env) {
    return H.capture(function notePong(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = null;
              handler = 163;
              r4 = arg1;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r1 = r3.parse;
              r0 = Reflect.apply(r1, r3, [r4]);
              handler = -1;
              r1 = r0;
              if (!r1) { block = 159; continue; }
              r1 = r0;
              r3 = r1.t;
              r1 = "pong";
              if (!(r3 === r1)) { block = 159; continue; }
              r1 = r0;
              r1 = r1.at;
              if (!(typeof r1 === "number")) { block = 159; continue; }
              r1 = this;
              r5 = r1.pendingPings;
              r4 = r5.delete;
              r3 = r0;
              r3 = r3.at;
              r3 = Reflect.apply(r4, r5, [r3]);
              if (r3) { block = 100; continue; }
              r3 = void 0;
              return r3;
            case 100:
              handler = -1;
              r4 = H.globalValue("performance");
              r3 = r4.now;
              r3 = Reflect.apply(r3, r4, []);
              r0 = r0.at;
              r0 = r3 - r0;
              r3 = H.globalValue("Number");
              r2 = r3.isFinite;
              r2 = Reflect.apply(r2, r3, [r0]);
              if (!r2) { block = 155; continue; }
              r2 = 0;
              if (!(r0 >= r2)) { block = 155; continue; }
              r1.rttSampleMs = r0;
              if (r0 < 5000) r1.onVerifiedPong?.(r1);
            case 155:
              handler = -1;
              r0 = void 0;
              return r0;
            case 159:
              handler = -1;
              r0 = void 0;
              return r0;
            case 163:
              handler = -1;
              r0 = caught;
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

  // F12131 · teardown
  function make12131(env) {
    return H.capture(function teardown(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r1 = r2._state;
              r0 = "closed";
              if (r1 === r0) { block = 227; continue; }
              r2._state = r0;
              r1 = r2.generation;
              r0 = 1;
              r0 = r1 + r0;
              r2.generation = r0;
              r0 = null;
              r2.rttSampleMs = r0;
              r3 = r2.pendingPings;
              r1 = r3.clear;
              r1 = Reflect.apply(r1, r3, []);
              r1 = r2.dial;
              r2.dial = r0;
              r3 = r2.stopHeartbeat;
              r3 = Reflect.apply(r3, r2, []);
              if (!r1) { block = 135; continue; }
              r4 = r2.releaseDial;
              r3 = globalThis;
              r6 = H.globalValue("Error");
              r5 = void 0;
              r8 = "mux connection closed";
              r9 = r5;
              r3 = Reflect.construct(r6, [r8]);
              r3 = H.isObject(r3) ? r3 : r5;
              r3 = Reflect.apply(r4, r2, [r1, r3]);
            case 135:
              handler = -1;
              r5 = r2.client;
              r2.client = r0;
              handler = 170;
              if (r5 == r0) { block = 168; continue; }
              r4 = r5.dispose;
              r3 = "mux connection closed";
              r3 = Reflect.apply(r4, r5, [r3]);
            case 168:
              handler = 170;
              block = 172; continue;
            case 170:
              handler = -1;
              r3 = caught;
            case 172:
              handler = -1;
              r3 = arg1;
              if (!r3) { block = 197; continue; }
              if (!r1) { block = 197; continue; }
              r3 = r2.reportDead;
              r1 = r1.base;
              r1 = Reflect.apply(r3, r2, [r1]);
            case 197:
              handler = -1;
              r1 = r2.closeListener;
              r2.closeListener = r0;
              handler = 221;
              if (r1 == r0) { block = 219; continue; }
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, []);
            case 219:
              handler = 221;
              block = 223; continue;
            case 221:
              handler = -1;
              r0 = caught;
            case 223:
              handler = -1;
              r0 = void 0;
              return r0;
            case 227:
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

  // F12132 · startHeartbeat
  function make12132(env) {
    return H.capture(function startHeartbeat() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = this;
      r8 = env;
      r2 = H.scope(env);
      r2[1] = r3;
      r4 = r3.stopHeartbeat;
      r4 = Reflect.apply(r4, r3, []);
      r4 = r3.opts;
      r7 = r4.pingIntervalMs;
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = r8[3];
      }
      r2[0] = r7;
      r4 = globalThis;
      r6 = H.globalValue("setInterval");
      r1 = void 0;
      r5 = make23588(r2);
      this.pingNow = r5;
      r5 = Reflect.apply(r6, r1, [r5, r7]);
      r3.heartbeatTimer = r5;
      r5 = H.globalValue("setInterval");
      r6 = H.globalValue("Math");
      r4 = r6.min;
      r8 = r8[4];
      r0 = 8;
      r0 = r8 / r0;
      r4 = Reflect.apply(r4, r6, [r7, r0]);
      r2 = make23589(r2);
      r2 = Reflect.apply(r5, r1, [r2, r4]);
      r3.watchdogTimer = r2;
      return r1;
    }, env);
  }

  // F12133 · stopHeartbeat
  function make12133(env) {
    return H.capture(function stopHeartbeat() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2.heartbeatTimer;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2.heartbeatTimer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r3 = r2.watchdogTimer;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2.watchdogTimer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2.heartbeatTimer = r1;
      r2.watchdogTimer = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F12134 · request
  function make12134(env) {
    return H.capture(function request(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arguments[2];
            r0 = void 0;
            if (!(r7 === r0)) { block = 11; continue; }
            r7 = {};
          case 11:
            r1 = this;
            r2 = r1.isOpen;
            if (!r2) { block = 32; continue; }
            r2 = r1.client;
            if (r2) { block = 80; continue; }
          case 32:
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r12 = "mux not connected";
            r13 = r5;
            r2 = Reflect.construct(r6, [r12]);
            r2 = H.isObject(r2) ? r2 : r5;
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
          case 80:
            r12 = arg1;
            r11 = arg2;
            r9 = arguments[3];
            r8 = arguments[4];
            r2 = r1.client;
            r1 = r2.request;
            r13 = r2;
            r10 = r7;
            r1 = Reflect.apply(r1, r13, [r12, r11, r10, r9, r8]);
            return r1;
        }
      }
    }, env);
  }

  // F12135 · openStream
  function make12135(env) {
    return H.capture(function openStream(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r7 = arg4;
            r2 = r1.isOpen;
            if (!r2) { block = 24; continue; }
            r2 = r1.client;
            if (r2) { block = 64; continue; }
          case 24:
            r3 = r7.onError;
            r2 = "mux not connected";
            r2 = Reflect.apply(r3, r7, [r2]);
            r2 = {id: -1, cancel: null};
            r0 = void 0;
            r3 = make23590(r0);
            r2.cancel = r3;
            return r2;
          case 64:
            r12 = arg1;
            r11 = arg2;
            r10 = arg3;
            r8 = arg5;
            r2 = r1.client;
            r1 = r2.openStream;
            r13 = r2;
            r9 = r7;
            r1 = Reflect.apply(r1, r13, [r12, r11, r10, r9, r8]);
            return r1;
        }
      }
    }, env);
  }

  // F12136 · close
  function make12136(env) {
    return H.capture(function close() {
      "use strict";
      const get_teardown = this.teardown;
      Reflect.apply(get_teardown, this, [false]);
      return void 0;
    }, env);
  }

  // F23584
  function make23584(env) {
    return H.capture(function fn23584(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = globalThis;
      r1 = H.globalValue("globalThis");
      r4 = r1.WebSocket;
      if (!(r4)) {
        r2 = H.globalValue("Error");
        r1 = void 0;
        r7 = "WebSocket unavailable";
        r8 = r1;
        r0 = Reflect.construct(r2, [r7]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r7 = arg1;
      r6 = arg2;
      r5 = arg3;
      r1 = void 0;
      r8 = r1;
      r0 = Reflect.construct(r4, [r7, r6, r5]);
      r0 = H.isObject(r0) ? r0 : r1;
      return r0;
    }, env);
  }

  // F23585
  function make23585(env) {
    return H.capture(function fn23585() {
      "use strict";
      var r0, r1, r2, r3;
      r2 = env;
      r1 = r2[1];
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

  // F23586
  function make23586(env) {
    return H.capture(function fn23586() {
      "use strict";
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32202(scope));
    }, env);
  }

  // F23587
  function make23587(env) {
    return H.capture(function fn23587(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r3 = H.scope(env);
              r0 = arg1;
              r3[0] = r0;
              r2 = arg2;
              r0 = void 0;
              r4 = void 0;
              r1 = env.p;
              r5 = r1[6];
              r13 = r8[1];
              r7 = Reflect.apply(r5, r0, [r13]);
              r10 = r1[0];
              r9 = r1[1];
              r1 = r9[3];
              r1 = Reflect.apply(r10, r0, [r1]);
              r5 = r1.holdStreamPermit;
              r1 = "user";
              r1 = Reflect.apply(r5, r0, [r1, r0]);
              handler = 346;
              r5 = r8[2];
              r12 = r5.wsFactory;
              r6 = {headers: null};
              r11 = r5.opts;
              r11 = r11.headers;
              r6.headers = r11;
              r11 = null;
              r6 = Reflect.apply(r12, r5, [r13, r11, r6]);
              r4 = r6;
              r3[1] = r6;
              handler = -1;
              r6 = {generation: null, ws: null, base: null, release: null, timer: null, reject: null, opened: false};
              r8 = r8[0];
              r6.generation = r8;
              r8 = r4;
              r6.ws = r8;
              r6.base = r7;
              r6.release = r1;
              r6.reject = r2;
              r3[2] = r6;
              r5.dial = r6;
              r8 = make32203(r3);
              r3[3] = r8;
              r5 = r5.opts;
              r5 = r5.connectTimeoutMs;
              if (typeof r5 === "function") { block = 227; continue; }
              r8 = r5;
              if (!(r8 == r11)) { block = 225; continue; }
              r9 = r9[4];
              r9 = Reflect.apply(r10, r0, [r9]);
              r10 = r9.budgetMs;
              r9 = "suspect";
              r8 = Reflect.apply(r10, r0, [r9]);
            case 225:
              handler = -1;
              block = 232; continue;
            case 227:
              handler = -1;
              r8 = Reflect.apply(r5, r0, [r7]);
            case 232:
              handler = -1;
              r5 = globalThis;
              r7 = H.globalValue("setTimeout");
              r5 = make32204(r3);
              r5 = Reflect.apply(r7, r0, [r5, r8]);
              r6.timer = r5;
              r6 = r4;
              r7 = r6.addEventListener;
              r5 = "open";
              r4 = make32205(r3);
              r4 = Reflect.apply(r7, r6, [r5, r4]);
              r7 = r6.addEventListener;
              r5 = "message";
              r4 = make32206(r3);
              r4 = Reflect.apply(r7, r6, [r5, r4]);
              r7 = r6.addEventListener;
              r5 = "error";
              r4 = make32207(r3);
              r4 = Reflect.apply(r7, r6, [r5, r4]);
              r5 = r6.addEventListener;
              r4 = "close";
              r3 = make32208(r3);
              r3 = Reflect.apply(r5, r6, [r4, r3]);
              return r0;
            case 346:
              handler = -1;
              r4 = caught;
              r1 = Reflect.apply(r1, r0, []);
              r3 = globalThis;
              r1 = H.globalValue("Error");
              r5 = r4 instanceof r1;
              r1 = r4;
              if (r5) { block = 402; continue; }
              r5 = H.globalValue("Error");
              r3 = H.globalValue("String");
              r16 = Reflect.apply(r3, r0, [r4]);
              r4 = void 0;
              r17 = r4;
              r3 = Reflect.construct(r5, [r16]);
              r1 = H.isObject(r3) ? r3 : r4;
            case 402:
              handler = -1;
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F23588
  function make23588(env) {
    return H.capture(function fn23588() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("performance");
              r1 = r2.now;
              r6 = Reflect.apply(r1, r2, []);
              r1 = env;
              r2 = r1[1];
              r3 = r2.pendingPings;
              r1 = r3.add;
              r1 = Reflect.apply(r1, r3, [r6]);
              handler = 101;
              r1 = r2.dial;
              r3 = null;
              if (r1 == r3) { block = 99; continue; }
              r3 = r1.ws;
              r1 = r3.send;
              r5 = H.globalValue("JSON");
              r4 = r5.stringify;
              r0 = {t: "ping", at: null};
              r0.at = r6;
              r0 = Reflect.apply(r4, r5, [r0]);
              r0 = Reflect.apply(r1, r3, [r0]);
            case 99:
              handler = 101;
              block = 116; continue;
            case 101:
              handler = -1;
              r0 = caught;
              r1 = r2.teardown;
              r0 = true;
              r0 = Reflect.apply(r1, r2, [r0]);
            case 116:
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

  // F23589
  function make23589(env) {
    return H.capture(function fn23589() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = env;
      r5 = r6[1];
      r7 = r5.opts;
      r4 = r7.rttMs;
      r1 = null;
      r3 = r4 == r1;
      r2 = void 0;
      r10 = void 0;
      if (!(r3)) {
        r10 = Reflect.apply(r4, r7, []);
      }
      if (!(!(r10 == r1))) {
        r10 = r5.rttSampleMs;
      }
      r4 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r6 = r6[0];
      r0 = 2;
      r0 = r6 * r0;
      r6 = r5.opts;
      r6 = r6.silentMs;
      if (!(!(r6 == r1))) {
        r9 = env.p;
        r11 = r9[0];
        r9 = r9[1];
        r9 = r9[2];
        r9 = Reflect.apply(r11, r2, [r9]);
        r9 = r9.silentMs;
        r6 = Reflect.apply(r9, r2, [r10]);
      }
      r6 = Reflect.apply(r7, r8, [r0, r6]);
      r7 = H.globalValue("performance");
      r4 = r7.now;
      r7 = Reflect.apply(r4, r7, []);
      r4 = r5.lastActivityAt;
      r4 = r7 - r4;
      if (!(!(r4 >= r6))) {
        r4 = r5.teardown;
        r1 = true;
        r4 = Reflect.apply(r4, r5, [r1]);
      }
      return r2;
    }, env);
  }

  // F23590 · cancel
  function make23590(env) {
    return H.capture(function cancel() {
      "use strict";
      return void 0;
    }, env);
  }

  // F32202 · ?anon_0_
  function make32202(env) {
    return H.capture(function fn32202() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 806; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = false;
              r14 = globalThis;
              r13 = "mux connection closed";
              r12 = void 0;
              r11 = env.p;
              r10 = "mux: no address";
              r9 = "open";
              r8 = null;
              if (r17 === r7) { block = 772; continue; }
            case 71:
              handler = 724;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 408; continue; }
              if (r5 === r17) { block = 388; continue; }
              if (r4 === r17) { block = 280; continue; }
              if (r3 === r5) { block = 271; continue; }
              if (r3 === r4) { block = 241; continue; }
              r17 = r1[3];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17.generation;
              if (!(r18 === r17)) { block = 215; continue; }
              r17 = r1[3];
              r17 = r17[1];
              r18 = r17.dial;
              r19 = r18 == r8;
              r17 = void 0;
              if (r19) { block = 168; continue; }
              r17 = r18.opened;
            case 168:
              handler = 724;
              if (!r17) { block = 215; continue; }
              r17 = r1[3];
              r17 = r17[1];
              r17._state = r9;
              r1[5] = r16;
              r17 = r1[0];
              H.close(r17, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 215:
              handler = 724;
              r17 = H.globalValue("Error");
              r18 = void 0;
              r23 = r18;
              r22 = r13;
              r17 = Reflect.construct(r17, [r22]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 241:
              handler = 724;
              r1[5] = r16;
              r17 = r1[0];
              H.close(r17, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 271:
              handler = 724;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 280:
              handler = 724;
              r19 = r1[2];
              r17 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r5;
              r19[2] = r18;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17.generation;
              if (!(r18 === r17)) { block = 378; continue; }
              r17 = r1[2];
              r20 = r1[3];
              r18 = r17[2];
              r17[0] = r18;
              r19 = r20[1];
              r18 = r19.reportDead;
              r20 = r20.p;
              r20 = r20[6];
              r17 = r17[1];
              r17 = Reflect.apply(r20, r12, [r17]);
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[5] = r16;
              block = 521; continue;
            case 378:
              handler = 724;
              r17 = r1[2];
              r17 = r17[2];
              throw r17;
            case 388:
              handler = 724;
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 408:
              handler = 724;
              if (r3 === r5) { block = 715; continue; }
              if (r3 === r4) { block = 696; continue; }
              r1[3] = r11;
              r18 = H.scope(null);
              r1[2] = r18;
              r18[0] = r12;
              r18[1] = r12;
              r17 = H.globalValue("Error");
              r19 = void 0;
              r23 = r19;
              r22 = r10;
              r17 = Reflect.construct(r17, [r22]);
              r17 = H.isObject(r17) ? r17 : r19;
              r18[0] = r17;
              r17 = r11[1];
              r17 = r17.opts;
              r19 = r17.urls;
              r18 = r19.filter;
              r17 = make36793(r12);
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 521:
              handler = 724;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r1[0] = r17;
              if (r17 === r12) { block = 667; continue; }
              r18 = r1[2];
              r17 = r1[3];
              r1[5] = r5;
              r18[1] = r19;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17.generation;
              if (!(r18 === r17)) { block = 641; continue; }
              r18 = r1[2];
              r17 = r1[3];
              r1[5] = r4;
              r20 = r17[1];
              r19 = r20.openOne;
              r18 = r18[1];
              r17 = r17[0];
              r18 = Reflect.apply(r19, r20, [r18, r17]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 641:
              handler = 724;
              r17 = H.globalValue("Error");
              r18 = void 0;
              r23 = r18;
              r22 = r13;
              r17 = Reflect.construct(r17, [r22]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 667:
              handler = 724;
              r17 = r1[2];
              r18 = r1[3];
              r19 = r18[1];
              r18 = r19.teardown;
              r18 = Reflect.apply(r18, r19, [r15]);
              r17 = r17[0];
              throw r17;
            case 696:
              handler = 724;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 715:
              handler = 724;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 724:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 763; continue; }
              if (r5 === r17) { block = 754; continue; }
              r1[6] = r4;
              block = 71; continue;
            case 754:
              handler = -1;
              r1[6] = r5;
              block = 71; continue;
            case 763:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 772:
              handler = -1;
              if (r3 === r5) { block = 804; continue; }
              if (r3 === r4) { block = 792; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 792:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 804:
              handler = -1;
              throw r0;
            case 806:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F32203 · fail
  function make32203(env) {
    return H.capture(function fail(arg1) {
      "use strict";
    }, env);
  }

  // F32204
  function make32204(env) {
    return H.capture(function fn32204() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[3];
      if (!(typeof r1 === "function")) {
        r8 = "Trying to call a non-function";
        r1 = H.invalid(r8);
      }
      r1 = env.p;
      r2 = r1[2];
      r1 = r2.isCurrent;
      r4 = r3[2];
      r1 = Reflect.apply(r1, r2, [r4]);
      if (r1) {
        r1 = r4.opened;
        if (!(r1)) {
          r0 = null;
          r2.dial = r0;
          r3 = r2.releaseDial;
          r1 = globalThis;
          r6 = H.globalValue("Error");
          r5 = void 0;
          r8 = "mux: connect timeout";
          r9 = r5;
          r1 = Reflect.construct(r6, [r8]);
          r1 = H.isObject(r1) ? r1 : r5;
          r1 = Reflect.apply(r3, r2, [r4, r1]);
        } else {
          r1 = r2.teardown;
          r0 = true;
          r1 = Reflect.apply(r1, r2, [r0]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32205
  function make32205(env) {
    return H.capture(function fn32205() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = env.p;
              r3 = r1[2];
              r1 = r3.isCurrent;
              r2 = r0[2];
              r1 = Reflect.apply(r1, r3, [r2]);
              if (!r1) { block = 206; continue; }
              r1 = r2.opened;
              if (r1) { block = 206; continue; }
              r4 = r2.timer;
              r1 = null;
              if (r4 === r1) { block = 76; continue; }
              r4 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r5 = r2.timer;
              r4 = void 0;
              r4 = Reflect.apply(r6, r4, [r5]);
            case 76:
              handler = -1;
              r2.timer = r1;
              r2.reject = r1;
              r1 = true;
              r2.opened = r1;
              r1 = globalThis;
              r4 = H.globalValue("performance");
              r1 = r4.now;
              r1 = Reflect.apply(r1, r4, []);
              r3.lastActivityAt = r1;
              r1 = env.p.p;
              r5 = r1[0];
              r1 = r1[1];
              r4 = r1[5];
              r1 = void 0;
              r4 = Reflect.apply(r5, r1, [r4]);
              r6 = r4.MuxClient;
              r4 = {send: null};
              r5 = make36794(r0);
              r4.send = r5;
              r5 = void 0;
              r8 = r5;
              r7 = r4;
              r4 = Reflect.construct(r6, [r7]);
              r4 = H.isObject(r4) ? r4 : r5;
              r3.client = r4;
              r4 = r3.startHeartbeat;
              r4 = Reflect.apply(r4, r3, []);
              r4 = r0[0];
              r4 = Reflect.apply(r4, r1, []);
              return r1;
            case 206:
              handler = -1;
              r1 = r3.isCurrent;
              r1 = Reflect.apply(r1, r3, [r2]);
              if (r1) { block = 238; continue; }
              handler = 236;
              r1 = r0[1];
              r0 = r1.close;
              r0 = Reflect.apply(r0, r1, []);
              block = 238; continue;
            case 236:
              handler = -1;
              r0 = caught;
            case 238:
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

  // F32206
  function make32206(env) {
    return H.capture(function fn32206(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r3 = r3[2];
            r5 = r3.isCurrent;
            r4 = env;
            r4 = r4[2];
            r5 = Reflect.apply(r5, r3, [r4]);
            if (!r5) { block = 37; continue; }
            r4 = r4.opened;
            if (r4) { block = 41; continue; }
          case 37:
            r0 = void 0;
            return r0;
          case 41:
            r4 = arg1;
            r5 = globalThis;
            r6 = H.globalValue("performance");
            r5 = r6.now;
            r5 = Reflect.apply(r5, r6, []);
            r3.lastActivityAt = r5;
            r1 = null;
            r2 = r4 == r1;
            r0 = void 0;
            r6 = void 0;
            if (r2) { block = 85; continue; }
            r6 = r4.data;
          case 85:
            r5 = "";
            if (!(typeof r6 === "string")) { block = 102; continue; }
            r5 = r4.data;
          case 102:
            if (r5) { block = 107; continue; }
            return r0;
          case 107:
            r4 = r3.notePong;
            r4 = Reflect.apply(r4, r3, [r5]);
            r4 = r3.client;
            if (r4 == r1) { block = 139; continue; }
            r3 = r4.handleMessage;
            r3 = Reflect.apply(r3, r4, [r5]);
          case 139:
            return r0;
        }
      }
    }, env);
  }

  // F32207
  function make32207(env) {
    return H.capture(function fn32207() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[3];
      if (!(typeof r1 === "function")) {
        r8 = "Trying to call a non-function";
        r1 = H.invalid(r8);
      }
      r1 = env.p;
      r2 = r1[2];
      r1 = r2.isCurrent;
      r4 = r3[2];
      r1 = Reflect.apply(r1, r2, [r4]);
      if (r1) {
        r1 = r4.opened;
        if (!(r1)) {
          r0 = null;
          r2.dial = r0;
          r3 = r2.releaseDial;
          r1 = globalThis;
          r6 = H.globalValue("Error");
          r5 = void 0;
          r8 = "mux: websocket error";
          r9 = r5;
          r1 = Reflect.construct(r6, [r8]);
          r1 = H.isObject(r1) ? r1 : r5;
          r1 = Reflect.apply(r3, r2, [r4, r1]);
        } else {
          r1 = r2.teardown;
          r0 = true;
          r1 = Reflect.apply(r1, r2, [r0]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32208
  function make32208(env) {
    return H.capture(function fn32208() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[3];
      if (!(typeof r1 === "function")) {
        r8 = "Trying to call a non-function";
        r1 = H.invalid(r8);
      }
      r1 = env.p;
      r2 = r1[2];
      r1 = r2.isCurrent;
      r4 = r3[2];
      r1 = Reflect.apply(r1, r2, [r4]);
      if (r1) {
        r1 = r4.opened;
        if (!(r1)) {
          r0 = null;
          r2.dial = r0;
          r3 = r2.releaseDial;
          r1 = globalThis;
          r6 = H.globalValue("Error");
          r5 = void 0;
          r8 = "mux: websocket closed before open";
          r9 = r5;
          r1 = Reflect.construct(r6, [r8]);
          r1 = H.isObject(r1) ? r1 : r5;
          r1 = Reflect.apply(r3, r2, [r4, r1]);
        } else {
          r1 = r2.teardown;
          r0 = true;
          r1 = Reflect.apply(r1, r2, [r0]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36793
  function make36793(env) {
    return H.capture(function fn36793(arg1) {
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

  // F36794 · send
  function make36794(env) {
    return H.capture(function send(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r4 = r2[2];
      r3 = r4.isCurrent;
      r2 = r1[2];
      r2 = Reflect.apply(r3, r4, [r2]);
      if (r2) {
        r3 = arg1;
        r2 = r1[1];
        r1 = r2.send;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1757(void 0);
};

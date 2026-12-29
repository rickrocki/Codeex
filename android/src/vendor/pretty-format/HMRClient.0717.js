// Metro 717 · HMRClient
module.exports = function(H) {
  // F718
  function make718(env) {
    return H.capture(function module717(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r6 = global;
      r3[0] = r6;
      r8 = r6.__METRO_GLOBAL_PREFIX__;
      r0 = null;
      if (!(!(r8 == r0))) {
        r8 = "";
      }
      r2 = globalThis;
      r5 = H.globalValue("Symbol");
      r4 = r5.for;
      r1 = H.globalValue("HermesInternal");
      r7 = r1.concat;
      r1 = "metro-runtime/HMRClient/moduleUpdates/v1/";
      r1 = Reflect.apply(r7, r1, [r8]);
      r5 = Reflect.apply(r4, r5, [r1]);
      r1 = r6[r5];
      if (!(!(r1 == r0))) {
        r1 = {listeners: null, clients: 0};
        r2 = H.globalValue("Set");
        r4 = void 0;
        r10 = r4;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r4;
        r1.listeners = r2;
        r6[r5] = r1;
      }
      r4 = metroRequire;
      r2 = moduleRecord;
      r1 = dependencies;
      r5 = r6[r5];
      r3[1] = r5;
      r5 = make6582(r3);
      r3[2] = r5;
      r5 = make6583(r3);
      r3[3] = r5;
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = H.derived(make6584(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "addModuleUpdateListener";
      r4 = make6585(r3);
      H.own(r1, r5, r4, false);
      r5 = "hasModuleUpdateClient";
      r4 = make6586(r3);
      H.own(r1, r5, r4, false);
      r5 = "close";
      r4 = make6587(r3);
      H.own(r6, r5, r4, false);
      r5 = "send";
      r4 = make6588(r0);
      H.own(r6, r5, r4, false);
      r5 = "_flushQueue";
      r4 = make6589(r0);
      H.own(r6, r5, r4, false);
      r5 = "_startHeartbeat";
      r4 = make6590(r0);
      H.own(r6, r5, r4, false);
      r5 = "_stopHeartbeat";
      r4 = make6591(r0);
      H.own(r6, r5, r4, false);
      r5 = "enable";
      r4 = make6592(r3);
      H.own(r6, r5, r4, false);
      r5 = "disable";
      r4 = make6593(r0);
      H.own(r6, r5, r4, false);
      r5 = "isEnabled";
      r4 = make6594(r0);
      H.own(r6, r5, r4, false);
      r5 = "hasPendingUpdates";
      r4 = make6595(r0);
      H.own(r6, r5, r4, false);
      r3[4] = r1;
      r2.exports = r1;
      return r0;
    }, env);
  }

  // F6582 · inject
  function make6582(env) {
    return H.capture(function inject(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r6 = r3.module;
            r5 = r6;
            r4 = H.begin(r5);
            r6 = r5;
            step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
            r6 = r4;
            r1 = void 0;
            r0 = r6 === r1;
            r6 = void 0;
            if (r0) { block = 61; continue; }
            step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
            r7 = r4;
            r2 = r7 === r1;
            r6 = void 0;
            r0 = r2;
            if (r2) { block = 61; continue; }
            r6 = r5;
            r0 = r2;
          case 61:
            r7 = H.scope(null);
            r7[0] = r6;
            if (r0) { block = 77; continue; }
            H.close(r4, false);
          case 77:
            r4 = env;
            r5 = r3.sourceURL;
            r7[1] = r5;
            r3 = globalThis;
            r10 = H.globalValue("Array");
            r9 = r10.from;
            r8 = r4[1];
            r8 = r8.listeners;
            r9 = Reflect.apply(r9, r10, [r8]);
            r8 = r9.forEach;
            r7 = make20566(r7);
            r7 = Reflect.apply(r8, r9, [r7]);
            r4 = r4[0];
            r7 = r4.globalEvalWithSourceUrl;
            if (r7) { block = 174; continue; }
            r3 = H.globalValue("eval");
            r7 = globalThis.eval;
            if (r3 === r7) { block = 168; continue; }
            r3 = Reflect.apply(r3, r1, [r6]);
            block = 186; continue;
          case 168:
            r3 = (0, globalThis.eval)(r6);
            block = 186; continue;
          case 174:
            r3 = r4.globalEvalWithSourceUrl;
            r3 = Reflect.apply(r3, r4, [r6, r5]);
          case 186:
            return r1;
        }
      }
    }, env);
  }

  // F6583 · injectUpdate
  function make6583(env) {
    return H.capture(function injectUpdate(arg1) {
      "use strict";
    }, env);
  }

  // F6584 · HMRClient
  function make6584(env) {
    return H.capture(function HMRClient(arg1) {
      "use strict";
      const scope = H.scope(env);
      const get_EMPTY = H.EMPTY;
      scope[0] = get_EMPTY;
      const get_target = new.target;
      const value = env[4];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      scope[0] = value4;
      H.own(value4, "_isEnabled", false);
      H.own(value4, "_pendingUpdate", null);
      const value5 = [];
      H.own(value4, "_queue", value5);
      H.own(value4, "_state", "opening");
      H.own(value4, "_heartbeatTimer", null);
      H.own(value4, "_isCountedInRegistry", true);
      const value6 = env[1];
      const get_clients = value6.clients;
      const value7 = H.inc(get_clients);
      value6.clients = value7;
      const value8 = env[0];
      const get_WebSocket = value8.WebSocket;
      const value9 = Reflect.construct(get_WebSocket, [arg1]);
      const value10 = H.isObject(value9) ? value9 : void 0;
      value4._ws = value10;
      const get__ws = value4._ws;
      get__ws.onopen = make20567(scope);
      const get__ws2 = value4._ws;
      get__ws2.onerror = make20568(scope);
      const get__ws3 = value4._ws;
      get__ws3.onclose = make20569(scope);
      const get__ws4 = value4._ws;
      get__ws4.onmessage = make20570(scope);
      const get_on = value4.on;
      const value11 = make20571(scope);
      Reflect.apply(get_on, value4, ["update", value11]);
      return value4;
    }, env);
  }

  // F6585 · addModuleUpdateListener
  function make6585(env) {
    return H.capture(function addModuleUpdateListener(arg1) {
      "use strict";
      const scope = H.scope(env);
      const value = {listener: null};
      value.listener = arg1;
      scope[0] = value;
      const value2 = env[1];
      const get_listeners = value2.listeners;
      const get_add = get_listeners.add;
      Reflect.apply(get_add, get_listeners, [value]);
      const value3 = {remove: null};
      value3.remove = make20572(scope);
      return value3;
    }, env);
  }

  // F6586 · hasModuleUpdateClient
  function make6586(env) {
    return H.capture(function hasModuleUpdateClient() {
      "use strict";
      const value = env[1];
      const get_clients = value.clients;
      return get_clients > 0;
    }, env);
  }

  // F6587 · close
  function make6587(env) {
    return H.capture(function close() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r2 = r1._isCountedInRegistry;
      if (r2) {
        r2 = env;
        r0 = false;
        r1._isCountedInRegistry = r0;
        r3 = r2[1];
        r2 = r3.clients;
        r2 = H.dec(r2);
        r3.clients = r2;
      }
      r2 = r1._ws;
      r1 = r2.close;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6588 · send
  function make6588(env) {
    return H.capture(function send(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r4 = r1._state;
            r3 = arg1;
            r2 = "opening";
            if (r2 === r4) { block = 98; continue; }
            r2 = "open";
            if (r2 === r4) { block = 79; continue; }
            r2 = "closed";
            if (r2 === r4) { block = 114; continue; }
            r2 = globalThis;
            r5 = H.globalValue("Error");
            r4 = r1._state;
            r2 = "[WebSocketHMRClient] Unknown state: ";
            r6 = r2 + r4;
            r4 = void 0;
            r7 = r4;
            r2 = Reflect.construct(r5, [r6]);
            r2 = H.isObject(r2) ? r2 : r4;
            throw r2;
          case 79:
            r4 = r1._ws;
            r2 = r4.send;
            r2 = Reflect.apply(r2, r4, [r3]);
            block = 114; continue;
          case 98:
            r2 = r1._queue;
            r1 = r2.push;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 114:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F6589 · _flushQueue
  function make6589(env) {
    return H.capture(function _flushQueue() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const get__queue = this._queue;
      const get_forEach = get__queue.forEach;
      const value = make20573(scope);
      Reflect.apply(get_forEach, get__queue, [value]);
      const get__queue2 = this._queue;
      get__queue2.length = 0;
      return void 0;
    }, env);
  }

  // F6590 · _startHeartbeat
  function make6590(env) {
    return H.capture(function _startHeartbeat() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const get__stopHeartbeat = this._stopHeartbeat;
      Reflect.apply(get__stopHeartbeat, this, []);
      const global_setInterval = H.globalValue("setInterval");
      const value = make20574(scope);
      const value2 = global_setInterval(value, 20000);
      this._heartbeatTimer = value2;
      return void 0;
    }, env);
  }

  // F6591 · _stopHeartbeat
  function make6591(env) {
    return H.capture(function _stopHeartbeat() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2._heartbeatTimer;
      r1 = null;
      if (!(r3 == r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2._heartbeatTimer;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2._heartbeatTimer = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F6592 · enable
  function make6592(env) {
    return H.capture(function enable() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r0 = true;
      r2._isEnabled = r0;
      r1 = r2._pendingUpdate;
      r0 = null;
      r2._pendingUpdate = r0;
      if (!(r1 == r0)) {
        r3 = env;
        r2 = r3[3];
        if (!(typeof r2 === "function")) {
          r5 = "Trying to call a non-function";
          r2 = H.invalid(r5);
        }
        r4 = r1.added;
        r2 = r4.forEach;
        r3 = r3[2];
        r2 = Reflect.apply(r2, r4, [r3]);
        r2 = r1.modified;
        r1 = r2.forEach;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F6593 · disable
  function make6593(env) {
    return H.capture(function disable() {
      "use strict";
      this._isEnabled = false;
      return void 0;
    }, env);
  }

  // F6594 · isEnabled
  function make6594(env) {
    return H.capture(function isEnabled() {
      "use strict";
      return this._isEnabled;
    }, env);
  }

  // F6595 · hasPendingUpdates
  function make6595(env) {
    return H.capture(function hasPendingUpdates() {
      "use strict";
      const get__pendingUpdate = this._pendingUpdate;
      return get__pendingUpdate != null;
    }, env);
  }

  // F20564
  function make20564(env) {
    return H.capture(function fn20564(arg1) {
      "use strict";
      const value = env[3];
      const get_deleted = value.deleted;
      const get_push = get_deleted.push;
      Reflect.apply(get_push, get_deleted, [arg1]);
      return void 0;
    }, env);
  }

  // F20565
  function make20565(env) {
    return H.capture(function fn20565(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r5 = arg2;
      r3 = r1[1];
      r2 = r3.has;
      r2 = Reflect.apply(r2, r3, [r5]);
      if (!(r2)) {
        r3 = arg1;
        r4 = r1[0];
        r2 = r4.has;
        r2 = Reflect.apply(r2, r4, [r5]);
        r1 = r1[3];
        if (!(r2)) {
          r4 = r1.modified;
          r2 = r4.push;
          r2 = Reflect.apply(r2, r4, [r3]);
        } else {
          r2 = r1.added;
          r1 = r2.push;
          r1 = Reflect.apply(r1, r2, [r3]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20566
  function make20566(env) {
    return H.capture(function fn20566(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r3 = r0.listener;
              handler = 30;
              r0 = env;
              r2 = r0[0];
              r1 = r0[1];
              r0 = void 0;
              r0 = Reflect.apply(r3, r0, [r2, r1]);
              block = 32; continue;
            case 30:
              handler = -1;
              r0 = caught;
            case 32:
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

  // F20567
  function make20567(env) {
    return H.capture(function fn20567() {
      "use strict";
      const value = env[0];
      const value2 = H.initialized(value);
      value2._state = "open";
      const get__startHeartbeat = value._startHeartbeat;
      Reflect.apply(get__startHeartbeat, value, []);
      const get_emit = value.emit;
      Reflect.apply(get_emit, value, ["open"]);
      const get__flushQueue = value._flushQueue;
      Reflect.apply(get__flushQueue, value, []);
      return void 0;
    }, env);
  }

  // F20568
  function make20568(env) {
    return H.capture(function fn20568(arg1) {
      "use strict";
      const value = env[0];
      const value2 = H.initialized(value);
      const get_emit = value2.emit;
      Reflect.apply(get_emit, value2, ["connection-error", arg1]);
      return void 0;
    }, env);
  }

  // F20569
  function make20569(env) {
    return H.capture(function fn20569(arg1) {
      "use strict";
      const value = env[0];
      const value2 = H.initialized(value);
      value2._state = "closed";
      const get__stopHeartbeat = value._stopHeartbeat;
      Reflect.apply(get__stopHeartbeat, value, []);
      const get_emit = value.emit;
      Reflect.apply(get_emit, value, ["close", arg1]);
      return void 0;
    }, env);
  }

  // F20570
  function make20570(env) {
    return H.capture(function fn20570(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = globalThis;
            r3 = H.globalValue("JSON");
            r2 = r3.parse;
            r4 = H.globalValue("String");
            r1 = arg1;
            r1 = r1.data;
            r0 = void 0;
            r1 = Reflect.apply(r4, r0, [r1]);
            r2 = Reflect.apply(r2, r3, [r1]);
            r4 = r2.type;
            r1 = "heartbeat";
            if (r1 === r4) { block = 267; continue; }
            r1 = env;
            r3 = "bundle-registered";
            if (r3 === r4) { block = 249; continue; }
            r6 = "update-start";
            if (r6 === r4) { block = 223; continue; }
            r8 = "update";
            if (r8 === r4) { block = 197; continue; }
            r9 = "update-done";
            if (r9 === r4) { block = 171; continue; }
            r10 = "error";
            if (r10 === r4) { block = 145; continue; }
            r4 = r1[0];
            r7 = H.initialized(r4);
            r5 = r7.emit;
            r4 = {type: "unknown-message", message: null};
            r4.message = r2;
            r4 = Reflect.apply(r5, r7, [r10, r4]);
            block = 267; continue;
          case 145:
            r4 = r1[0];
            r7 = H.initialized(r4);
            r5 = r7.emit;
            r4 = r2.body;
            r4 = Reflect.apply(r5, r7, [r10, r4]);
            block = 267; continue;
          case 171:
            r4 = r1[0];
            r7 = H.initialized(r4);
            r5 = r7.emit;
            r4 = r2.body;
            r4 = Reflect.apply(r5, r7, [r9, r4]);
            block = 267; continue;
          case 197:
            r4 = r1[0];
            r7 = H.initialized(r4);
            r5 = r7.emit;
            r4 = r2.body;
            r4 = Reflect.apply(r5, r7, [r8, r4]);
            block = 267; continue;
          case 223:
            r4 = r1[0];
            r5 = H.initialized(r4);
            r4 = r5.emit;
            r2 = r2.body;
            r2 = Reflect.apply(r4, r5, [r6, r2]);
            block = 267; continue;
          case 249:
            r1 = r1[0];
            r2 = H.initialized(r1);
            r1 = r2.emit;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 267:
            return r0;
        }
      }
    }, env);
  }

  // F20571
  function make20571(env) {
    return H.capture(function fn20571(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = env;
            r2 = r2[0];
            r3 = H.initialized(r2);
            r3 = r3._isEnabled;
            if (r3) { block = 377; continue; }
            r3 = r2._pendingUpdate;
            r0 = null;
            if (r3 == r0) { block = 369; continue; }
            r3 = r2._pendingUpdate;
            r4 = H.scope(null);
            r0 = void 0;
            r4[0] = r0;
            r4[1] = r0;
            r4[2] = r0;
            r4[3] = r0;
            r5 = globalThis;
            r6 = H.globalValue("Set");
            r7 = void 0;
            r11 = r7;
            r6 = Reflect.construct(r6, []);
            r6 = H.isObject(r6) ? r6 : r7;
            r4[0] = r6;
            r6 = H.globalValue("Set");
            r7 = void 0;
            r11 = r7;
            r6 = Reflect.construct(r6, []);
            r8 = H.isObject(r6) ? r6 : r7;
            r4[1] = r8;
            r5 = H.globalValue("Map");
            r6 = void 0;
            r11 = r6;
            r5 = Reflect.construct(r5, []);
            r6 = H.isObject(r5) ? r5 : r6;
            r4[2] = r6;
            r9 = r3.deleted;
            r7 = r9.forEach;
            r5 = make30899(r4);
            r5 = Reflect.apply(r7, r9, [r5]);
            r9 = r3.added;
            r7 = r9.forEach;
            r5 = make30900(r4);
            r5 = Reflect.apply(r7, r9, [r5]);
            r7 = r3.modified;
            r5 = r7.forEach;
            r3 = make30901(r4);
            r3 = Reflect.apply(r5, r7, [r3]);
            r7 = r1.deleted;
            r5 = r7.forEach;
            r3 = make30899(r4);
            r3 = Reflect.apply(r5, r7, [r3]);
            r7 = r1.added;
            r5 = r7.forEach;
            r3 = make30900(r4);
            r3 = Reflect.apply(r5, r7, [r3]);
            r7 = r1.modified;
            r5 = r7.forEach;
            r3 = make30901(r4);
            r3 = Reflect.apply(r5, r7, [r3]);
            r3 = {isInitialUpdate: null, revisionId: null, added: null, modified: null, deleted: null};
            r5 = r1.isInitialUpdate;
            r3.isInitialUpdate = r5;
            r5 = r1.revisionId;
            r3.revisionId = r5;
            r5 = [];
            r3.added = r5;
            r5 = [];
            r3.modified = r5;
            r5 = [];
            r3.deleted = r5;
            r4[3] = r3;
            r7 = r8.forEach;
            r5 = make20564(r4);
            r5 = Reflect.apply(r7, r8, [r5]);
            r5 = r6.forEach;
            r4 = make20565(r4);
            r4 = Reflect.apply(r5, r6, [r4]);
            r2._pendingUpdate = r3;
            block = 438; continue;
          case 369:
            r2._pendingUpdate = r1;
            block = 438; continue;
          case 377:
            r3 = env.p;
            r2 = r3[3];
            if (typeof r2 === "function") { block = 402; continue; }
            r10 = "Trying to call a non-function";
            r2 = H.invalid(r10);
          case 402:
            r4 = r1.added;
            r2 = r4.forEach;
            r3 = r3[2];
            r2 = Reflect.apply(r2, r4, [r3]);
            r2 = r1.modified;
            r1 = r2.forEach;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 438:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F20572 · remove
  function make20572(env) {
    return H.capture(function remove() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const get_listeners = value.listeners;
      const get_delete = get_listeners.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, get_listeners, [value2]);
      return void 0;
    }, env);
  }

  // F20573
  function make20573(env) {
    return H.capture(function fn20573(arg1) {
      "use strict";
      const value = env[0];
      const get_send = value.send;
      return Reflect.apply(get_send, value, [arg1]);
    }, env);
  }

  // F20574
  function make20574(env) {
    return H.capture(function fn20574() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1._state;
      r2 = "open";
      if (!(!(r3 === r2))) {
        r3 = r1._ws;
        r2 = r3.send;
        r1 = "{\"type\":\"heartbeat\"}";
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30899
  function make30899(env) {
    return H.capture(function fn30899(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r4 = r1[0];
      r2 = r4.has;
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r5 = r1[1];
        r2 = r5.add;
        r2 = Reflect.apply(r2, r5, [r3]);
      } else {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r2 = r1[2];
      r1 = r2.delete;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30900
  function make30900(env) {
    return H.capture(function fn30900(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      r2 = r4.module;
      r3 = r2[0];
      r5 = r1[1];
      r2 = r5.has;
      r2 = Reflect.apply(r2, r5, [r3]);
      if (!(r2)) {
        r6 = r1[0];
        r2 = r6.add;
        r2 = Reflect.apply(r2, r6, [r3]);
      } else {
        r2 = r5.delete;
        r2 = Reflect.apply(r2, r5, [r3]);
      }
      r2 = r1[2];
      r1 = r2.set;
      r1 = Reflect.apply(r1, r2, [r3, r4]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30901
  function make30901(env) {
    return H.capture(function fn30901(arg1) {
      "use strict";
      const get_module = arg1.module;
      const value = get_module[0];
      const value2 = env[2];
      const get_set = value2.set;
      Reflect.apply(get_set, value2, [value, arg1]);
      return void 0;
    }, env);
  }

  return make718(void 0);
};

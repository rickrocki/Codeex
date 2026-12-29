// Metro 162 · WebSocket
module.exports = function(H) {
  // F163
  function make163(env) {
    return H.capture(function module162(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = H.scope(env);
      r6 = global;
      r8[0] = r6;
      r12 = metroRequire;
      r8[1] = r12;
      r7 = exports;
      r9 = dependencies;
      r8[2] = r9;
      r6 = globalThis;
      r13 = H.globalValue("Object");
      r11 = r13.defineProperty;
      r10 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r11, r13, [r7, r10, r6]);
      r5 = void 0;
      r7.default = r5;
      r6 = r9[0];
      r11 = Reflect.apply(r12, r5, [r6]);
      r10 = r11.default;
      r6 = r9[1];
      r6 = Reflect.apply(r12, r5, [r6]);
      r6 = Reflect.apply(r10, r11, [r6]);
      r8[3] = r6;
      r6 = r9[0];
      r11 = Reflect.apply(r12, r5, [r6]);
      r10 = r11.default;
      r6 = r9[2];
      r6 = Reflect.apply(r12, r5, [r6]);
      r6 = Reflect.apply(r10, r11, [r6]);
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[3];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r8[4] = r10;
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[4];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r8[5] = r10;
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[5];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r8[6] = r10;
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[6];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r8[7] = r10;
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[7];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r8[8] = r10;
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[8];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r8[9] = r10;
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[9];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[10];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r8[10] = r10;
      r10 = r9[0];
      r13 = Reflect.apply(r12, r5, [r10]);
      r11 = r13.default;
      r10 = r9[11];
      r10 = Reflect.apply(r12, r5, [r10]);
      r10 = Reflect.apply(r11, r13, [r10]);
      r8[11] = r10;
      r10 = r9[0];
      r11 = Reflect.apply(r12, r5, [r10]);
      r10 = r11.default;
      r9 = r9[12];
      r9 = Reflect.apply(r12, r5, [r9]);
      r9 = Reflect.apply(r10, r11, [r9]);
      r8[12] = r9;
      r1 = 0;
      r8[13] = r1;
      r2 = 1;
      r8[14] = r2;
      r3 = 2;
      r8[15] = r3;
      r4 = 3;
      r8[16] = r4;
      r0 = 1000;
      r8[17] = r0;
      r0 = 1006;
      r8[18] = r0;
      r8[19] = r1;
      r6 = r6.default;
      r6 = H.derived(make4279(r8), r6); r9 = r6.prototype;
      r11 = r9;
      r10 = "binaryType";
      r9 = make4280(r5);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make4281(r8);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "close";
      r9 = make4282(r5);
      H.own(r11, r10, r9, false);
      r10 = "send";
      r9 = make4283(r8);
      H.own(r11, r10, r9, false);
      r10 = "ping";
      r9 = make4284(r8);
      H.own(r11, r10, r9, false);
      r10 = "_close";
      r9 = make4285(r8);
      H.own(r11, r10, r9, false);
      r10 = "_unregisterEvents";
      r9 = make4286(r5);
      H.own(r11, r10, r9, false);
      r10 = "_registerEvents";
      r9 = make4287(r8);
      H.own(r11, r10, r9, false);
      r10 = "onclose";
      r9 = make4288(r8);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make4289(r8);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "onerror";
      r9 = make4290(r8);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make4291(r8);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "onmessage";
      r9 = make4292(r8);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make4293(r8);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "onopen";
      r9 = make4294(r8);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make4295(r8);
      H.accessors(r11, r10, r5, r9, false);
      r8[20] = r6;
      H.own(r6, "CONNECTING", r1);
      H.own(r6, "OPEN", r2);
      H.own(r6, "CLOSING", r3);
      H.own(r6, "CLOSED", r4);
      r7.default = r6;
      return r5;
    }, env);
  }

  // F4279 · WebSocket
  function make4279(env) {
    return H.capture(function WebSocket(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r5 = env;
      r9 = arg1;
      r6 = arg2;
      r7 = new.target;
      r3 = r5[20];
      r3 = H.proto(r3);
      r4 = void 0;
      r16 = r4;
      r3 = Reflect.construct(r3, [], r7);
      r3 = H.isObject(r3) ? r3 : r4;
      r4 = H.EMPTY;
      if (r4 !== H.EMPTY) H.invalid('Repeated super call');
      r1 = r5[13];
      H.own(r3, "CONNECTING", r1);
      r2 = r5[14];
      H.own(r3, "OPEN", r2);
      r2 = r5[15];
      H.own(r3, "CLOSING", r2);
      r2 = r5[16];
      H.own(r3, "CLOSED", r2);
      H.own(r3, "readyState", r1);
      r3.url = r9;
      if (!(typeof r6 === "string")) {
        r4 = globalThis;
        r7 = H.globalValue("Array");
        r4 = r7.isArray;
        r4 = Reflect.apply(r4, r7, [r6]);
        r8 = null;
        if (r4) {
          r8 = r6;
        }
      } else {
        r4 = [];
        r4[0] = r6;
        r8 = r4;
      }
      r11 = arg3;
      r1 = null;
      if (!(!(r11 == r1))) {
        r11 = {};
      }
      r10 = r11.headers;
      r4 = void 0;
      if (!(!(r10 === r4))) {
        r10 = {};
      }
      r15 = {};
      r13 = Object.setPrototypeOf({headers: 0}, r1);
      r14 = r11;
      r11 = H.spread(r15, r14, r13);
      if (r11) {
        r6 = r11.origin;
        if (!(!(typeof r6 === "string"))) {
          r6 = r11.origin;
          r10.origin = r6;
          r6 = "origin";
          r2 = delete r11[r6];
        }
      }
      r6 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.keys;
      r6 = Reflect.apply(r6, r7, [r11]);
      r6 = r6.length;
      r0 = 0;
      r2 = r6 > r0;
      r6 = r5[8];
      r6 = r6.default;
      r7 = void 0;
      r16 = r7;
      r15 = null;
      r6 = Reflect.construct(r6, [r15]);
      r6 = H.isObject(r6) ? r6 : r7;
      r3._eventEmitter = r6;
      r6 = r5[19];
      r6 = H.numeric(r6);
      r7 = H.inc(r6);
      r5[19] = r7;
      r3._socketId = r6;
      r6 = r3._registerEvents;
      r6 = Reflect.apply(r6, r3, []);
      r6 = r5[0];
      r7 = r6.__NETWORK_REPORTER__;
      r1 = r7 == r1;
      r4 = void 0;
      if (!(r1)) {
        r6 = r7.createDevToolsRequestId;
        r0 = 1;
        r4 = Reflect.apply(r6, r7, [r0]);
      }
      r5 = r5[10];
      r7 = r5.default;
      r6 = r7.connect;
      r5 = {headers: null, unstable_devToolsRequestId: null};
      r5.headers = r10;
      r5.unstable_devToolsRequestId = r4;
      r12 = r3._socketId;
      r16 = r7;
      r15 = r9;
      r14 = r8;
      r13 = r5;
      r4 = Reflect.apply(r6, r16, [r15, r14, r13, r12]);
      return r3;
    }, env);
  }

  // F4280 · get binaryType
  function make4280(env) {
    return H.capture(function fn4280() {
      "use strict";
      return this._binaryType;
    }, env);
  }

  // F4281 · set binaryType
  function make4281(env) {
    return H.capture(function fn4281(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = "blob";
            if (r2 === r4) { block = 19; continue; }
            r1 = "arraybuffer";
            if (!(r2 === r1)) { block = 137; continue; }
          case 19:
            r1 = this;
            r3 = r1._binaryType;
            if (r3 === r4) { block = 36; continue; }
            if (!(r2 === r4)) { block = 127; continue; }
          case 36:
            r3 = env;
            r5 = r3[12];
            r7 = r5.default;
            r3 = r3[7];
            r5 = r3.default;
            r6 = r5.isAvailable;
            r5 = "Native module BlobModule is required for blob support";
            r0 = void 0;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            if (r2 === r4) { block = 105; continue; }
            r6 = r3.default;
            r5 = r6.removeWebSocketHandler;
            r4 = r1._socketId;
            r4 = Reflect.apply(r5, r6, [r4]);
            block = 127; continue;
          case 105:
            r5 = r3.default;
            r4 = r5.addWebSocketHandler;
            r3 = r1._socketId;
            r3 = Reflect.apply(r4, r5, [r3]);
          case 127:
            r1._binaryType = r2;
            r0 = void 0;
            return r0;
          case 137:
            r1 = globalThis;
            r3 = H.globalValue("Error");
            r2 = void 0;
            r9 = "binaryType must be either 'blob' or 'arraybuffer'";
            r10 = r2;
            r1 = Reflect.construct(r3, [r9]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F4282 · close
  function make4282(env) {
    return H.capture(function close(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r2 = r4.readyState;
      r1 = r4.CLOSING;
      if (!(r2 === r1)) {
        r2 = r4.readyState;
        r1 = r4.CLOSED;
        if (!(r2 === r1)) {
          r3 = arg1;
          r2 = arg2;
          r1 = r4.CLOSING;
          r4.readyState = r1;
          r1 = r4._close;
          r1 = Reflect.apply(r1, r4, [r3, r2]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4283 · send
  function make4283(env) {
    return H.capture(function send(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = this;
      r3 = r1.readyState;
      r2 = r1.CONNECTING;
      if (!(r3 === r2)) {
        r2 = env;
        r4 = arg1;
        r3 = r2[6];
        r3 = r3.default;
        r0 = r4 instanceof r3;
        if (!(r0)) {
          if (!(typeof r4 === "string")) {
            r3 = globalThis;
            r5 = H.globalValue("ArrayBuffer");
            r0 = r4 instanceof r5;
            if (!(r0)) {
              r6 = H.globalValue("ArrayBuffer");
              r5 = r6.isView;
              r5 = Reflect.apply(r5, r6, [r4]);
              if (!(r5)) {
                r6 = H.globalValue("Error");
                r5 = void 0;
                r9 = "Unsupported data type";
                r10 = r5;
                r3 = Reflect.construct(r6, [r9]);
                r3 = H.isObject(r3) ? r3 : r5;
                throw r3;
              }
            }
            r3 = r2[10];
            r7 = r3.default;
            r6 = r7.sendBinary;
            r3 = r2[9];
            r3 = r3.default;
            r0 = void 0;
            r5 = Reflect.apply(r3, r0, [r4]);
            r3 = r1._socketId;
            r3 = Reflect.apply(r6, r7, [r5, r3]);
            return r0;
          }
          r3 = r2[10];
          r6 = r3.default;
          r5 = r6.send;
          r3 = r1._socketId;
          r3 = Reflect.apply(r5, r6, [r4, r3]);
          r0 = void 0;
          return r0;
        }
        r3 = r2[12];
        r6 = r3.default;
        r2 = r2[7];
        r3 = r2.default;
        r5 = r3.isAvailable;
        r3 = "Native module BlobModule is required for blob support";
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r5, r3]);
        r3 = r2.default;
        r2 = r3.sendOverSocket;
        r1 = r1._socketId;
        r1 = Reflect.apply(r2, r3, [r4, r1]);
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r9 = "INVALID_STATE_ERR";
      r10 = r2;
      r1 = Reflect.construct(r3, [r9]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4284 · ping
  function make4284(env) {
    return H.capture(function ping() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r3 = r1.readyState;
      r2 = r1.CONNECTING;
      if (!(r3 === r2)) {
        r2 = env;
        r2 = r2[10];
        r3 = r2.default;
        r2 = r3.ping;
        r1 = r1._socketId;
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "INVALID_STATE_ERR";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4285 · _close
  function make4285(env) {
    return H.capture(function _close(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r7 = arg1;
      if (!(typeof r7 === "number")) {
        r7 = r2[17];
      }
      r1 = arg2;
      r6 = "";
      if (!(!(typeof r1 === "string"))) {
        r6 = r1;
      }
      r1 = this;
      r3 = r2[10];
      r5 = r3.default;
      r4 = r5.close;
      r3 = r1._socketId;
      r3 = Reflect.apply(r4, r5, [r7, r6, r3]);
      r2 = r2[7];
      r3 = r2.default;
      r3 = r3.isAvailable;
      if (r3) {
        r4 = r1._binaryType;
        r3 = "blob";
        if (!(!(r4 === r3))) {
          r3 = r2.default;
          r2 = r3.removeWebSocketHandler;
          r1 = r1._socketId;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4286 · _unregisterEvents
  function make4286(env) {
    return H.capture(function _unregisterEvents() {
      "use strict";
      const get__subscriptions = this._subscriptions;
      const get_forEach = get__subscriptions.forEach;
      const value = make19491(void 0);
      Reflect.apply(get_forEach, get__subscriptions, [value]);
      const value2 = [];
      this._subscriptions = value2;
      return void 0;
    }, env);
  }

  // F4287 · _registerEvents
  function make4287(env) {
    return H.capture(function _registerEvents() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const get__eventEmitter = this._eventEmitter;
      const get_addListener = get__eventEmitter.addListener;
      const value = make19492(scope);
      const value2 = Reflect.apply(get_addListener, get__eventEmitter, ["websocketMessage", value]);
      const value3 = [];
      value3[0] = value2;
      const get__eventEmitter2 = this._eventEmitter;
      const get_addListener2 = get__eventEmitter2.addListener;
      const value4 = make19493(scope);
      const value5 = Reflect.apply(get_addListener2, get__eventEmitter2, ["websocketOpen", value4]);
      value3[1] = value5;
      const get__eventEmitter3 = this._eventEmitter;
      const get_addListener3 = get__eventEmitter3.addListener;
      const value6 = make19494(scope);
      const value7 = Reflect.apply(get_addListener3, get__eventEmitter3, ["websocketClosed", value6]);
      value3[2] = value7;
      const get__eventEmitter4 = this._eventEmitter;
      const get_addListener4 = get__eventEmitter4.addListener;
      const value8 = make19495(scope);
      const value9 = Reflect.apply(get_addListener4, get__eventEmitter4, ["websocketFailed", value8]);
      value3[3] = value9;
      this._subscriptions = value3;
      return void 0;
    }, env);
  }

  // F4288 · get onclose
  function make4288(env) {
    return H.capture(function fn4288() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "close");
    }, env);
  }

  // F4289 · set onclose
  function make4289(env) {
    return H.capture(function fn4289(arg1) {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "close", arg1);
      return void 0;
    }, env);
  }

  // F4290 · get onerror
  function make4290(env) {
    return H.capture(function fn4290() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "error");
    }, env);
  }

  // F4291 · set onerror
  function make4291(env) {
    return H.capture(function fn4291(arg1) {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "error", arg1);
      return void 0;
    }, env);
  }

  // F4292 · get onmessage
  function make4292(env) {
    return H.capture(function fn4292() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "message");
    }, env);
  }

  // F4293 · set onmessage
  function make4293(env) {
    return H.capture(function fn4293(arg1) {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "message", arg1);
      return void 0;
    }, env);
  }

  // F4294 · get onopen
  function make4294(env) {
    return H.capture(function fn4294() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "open");
    }, env);
  }

  // F4295 · set onopen
  function make4295(env) {
    return H.capture(function fn4295(arg1) {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "open", arg1);
      return void 0;
    }, env);
  }

  // F19491
  function make19491(env) {
    return H.capture(function fn19491(arg1) {
      "use strict";
      const get_remove = arg1.remove;
      return Reflect.apply(get_remove, arg1, []);
    }, env);
  }

  // F19492
  function make19492(env) {
    return H.capture(function fn19492(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r4 = r2.id;
            r1 = env;
            r3 = r1[0];
            r1 = r3._socketId;
            if (!(r4 === r1)) { block = 196; continue; }
            r4 = r3.readyState;
            r1 = r3.OPEN;
            if (!(r4 === r1)) { block = 196; continue; }
            r1 = r2.data;
            r5 = r2.type;
            r4 = "binary";
            if (r4 === r5) { block = 103; continue; }
            r4 = "blob";
            if (!(r4 === r5)) { block = 137; continue; }
            r4 = env.p;
            r4 = r4[7];
            r6 = r4.default;
            r5 = r6.createFromOptions;
            r4 = r2.data;
            r1 = Reflect.apply(r5, r6, [r4]);
            block = 137; continue;
          case 103:
            r4 = env.p;
            r4 = r4[11];
            r5 = r4.default;
            r4 = r5.toByteArray;
            r2 = r2.data;
            r2 = Reflect.apply(r4, r5, [r2]);
            r1 = r2.buffer;
          case 137:
            r2 = r3.dispatchEvent;
            r4 = env.p;
            r4 = r4[4];
            r6 = r4.default;
            r5 = {data: null};
            r5.data = r1;
            r4 = void 0;
            r8 = "message";
            r9 = r4;
            r7 = r5;
            r1 = Reflect.construct(r6, [r8, r7]);
            r1 = H.isObject(r1) ? r1 : r4;
            r1 = Reflect.apply(r2, r3, [r1]);
            r0 = void 0;
            return r0;
          case 196:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19493
  function make19493(env) {
    return H.capture(function fn19493(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r4 = r1.id;
      r2 = env;
      r3 = r2[0];
      r2 = r3._socketId;
      if (!(!(r4 === r2))) {
        r2 = r3.OPEN;
        r3.readyState = r2;
        r1 = r1.protocol;
        r3.protocol = r1;
        r2 = r3.dispatchEvent;
        r1 = env.p;
        r1 = r1[3];
        r5 = r1.default;
        r4 = void 0;
        r6 = "open";
        r7 = r4;
        r1 = Reflect.construct(r5, [r6]);
        r1 = H.isObject(r1) ? r1 : r4;
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19494
  function make19494(env) {
    return H.capture(function fn19494(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r4 = r1.id;
      r2 = env;
      r2 = r2[0];
      r3 = r2._socketId;
      if (!(!(r4 === r3))) {
        r3 = r2.CLOSED;
        r2.readyState = r3;
        r3 = r2.dispatchEvent;
        r4 = env.p;
        r4 = r4[5];
        r6 = r4.default;
        r5 = {code: null, reason: null};
        r4 = r1.code;
        r5.code = r4;
        r1 = r1.reason;
        r5.reason = r1;
        r4 = void 0;
        r8 = "close";
        r9 = r4;
        r7 = r5;
        r1 = Reflect.construct(r6, [r8, r7]);
        r1 = H.isObject(r1) ? r1 : r4;
        r1 = Reflect.apply(r3, r2, [r1]);
        r1 = r2._unregisterEvents;
        r1 = Reflect.apply(r1, r2, []);
        r1 = r2.close;
        r1 = Reflect.apply(r1, r2, []);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19495
  function make19495(env) {
    return H.capture(function fn19495(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      r4 = r1.id;
      r2 = env;
      r2 = r2[0];
      r3 = r2._socketId;
      if (!(!(r4 === r3))) {
        r3 = r2.CLOSED;
        r2.readyState = r3;
        r5 = r2.dispatchEvent;
        r4 = env.p;
        r3 = r4[3];
        r7 = r3.default;
        r6 = void 0;
        r9 = "error";
        r10 = r6;
        r3 = Reflect.construct(r7, [r9]);
        r3 = H.isObject(r3) ? r3 : r6;
        r3 = Reflect.apply(r5, r2, [r3]);
        r3 = r2.dispatchEvent;
        r5 = r4[5];
        r6 = r5.default;
        r5 = {code: null, reason: null};
        r0 = r4[18];
        r5.code = r0;
        r1 = r1.message;
        r5.reason = r1;
        r4 = void 0;
        r9 = "close";
        r10 = r4;
        r8 = r5;
        r1 = Reflect.construct(r6, [r9, r8]);
        r1 = H.isObject(r1) ? r1 : r4;
        r1 = Reflect.apply(r3, r2, [r1]);
        r1 = r2._unregisterEvents;
        r1 = Reflect.apply(r1, r2, []);
        r1 = r2.close;
        r1 = Reflect.apply(r1, r2, []);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make163(void 0);
};

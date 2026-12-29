// Metro 697 · WebSocket
module.exports = function(H) {
  // F698
  function make698(env) {
    return H.capture(function module697(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = H.scope(env);
      r9 = metroRequire;
      r8[0] = r9;
      r7 = exports;
      r6 = dependencies;
      r8[1] = r6;
      r10 = make6465(r8);
      r8[9] = r10;
      r10 = globalThis;
      r13 = H.globalValue("Object");
      r12 = r13.defineProperty;
      r11 = "__esModule";
      r10 = {value: true};
      r10 = Reflect.apply(r12, r13, [r7, r11, r10]);
      r5 = void 0;
      r7.WebSocket = r5;
      r1 = 0;
      r8[2] = r1;
      r2 = 1;
      r8[3] = r2;
      r3 = 2;
      r8[4] = r3;
      r4 = 3;
      r8[5] = r4;
      r0 = 1000;
      r8[6] = r0;
      r0 = 1005;
      r8[7] = r0;
      r0 = 1002;
      r8[8] = r0;
      r6 = r6[0];
      r6 = Reflect.apply(r9, r5, [r6]);
      r6 = r6.EventTargetLite;
      r6 = H.derived(make6466(r8), r6); r9 = r6.prototype;
      r11 = r9;
      r10 = "onopen";
      r9 = make6467(r5);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make6468(r5);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "onmessage";
      r9 = make6469(r5);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make6470(r5);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "onerror";
      r9 = make6471(r5);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make6472(r5);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "onclose";
      r9 = make6473(r5);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make6474(r5);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "binaryType";
      r9 = make6475(r5);
      H.accessors(r11, r10, r9, r5, false);
      r9 = make6476(r5);
      H.accessors(r11, r10, r5, r9, false);
      r10 = "send";
      r9 = make6477(r8);
      H.own(r11, r10, r9, false);
      r10 = "close";
      r9 = make6478(r8);
      H.own(r11, r10, r9, false);
      r10 = "failConnection";
      r9 = make6479(r8);
      H.own(r11, r10, r9, false);
      r10 = "handleEvent";
      r9 = make6480(r8);
      H.own(r11, r10, r9, false);
      r8[10] = r6;
      H.own(r6, "CONNECTING", r1);
      H.own(r6, "OPEN", r2);
      H.own(r6, "CLOSING", r3);
      H.own(r6, "CLOSED", r4);
      r7.WebSocket = r6;
      return r5;
    }, env);
  }

  // F6465 · assertDistinctProtocols
  function make6465(env) {
    return H.capture(function assertDistinctProtocols(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r0 = void 0;
              r3 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r16 = r4;
              r2 = Reflect.construct(r2, []);
              r7 = H.isObject(r2) ? r2 : r4;
              r6 = arg1;
              r2 = H.begin(r6);
            case 36:
              handler = -1;
              r4 = r6;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 264; continue; }
              handler = 257;
              r3 = r10;
              r5 = r8[0];
              r4 = r8[1];
              r9 = r4[6];
              r9 = Reflect.apply(r5, r0, [r9]);
              r9 = r9.isToken;
              r9 = Reflect.apply(r9, r0, [r10]);
              if (r9) { block = 155; continue; }
              r9 = r4[2];
              r9 = Reflect.apply(r5, r0, [r9]);
              r12 = r9.DOMException;
              r13 = r3;
              r9 = H.globalValue("HermesInternal");
              r11 = r9.concat;
              r10 = "' is not a valid subprotocol.";
              r9 = "[Worklets] Failed to construct 'WebSocket': '";
              r15 = Reflect.apply(r11, r9, [r13, r10]);
              r10 = void 0;
              r14 = "SyntaxError";
              r16 = r10;
              r9 = Reflect.construct(r12, [r15, r14]);
              r9 = H.isObject(r9) ? r9 : r10;
              throw r9;
            case 155:
              handler = 257;
              r10 = r7.has;
              r9 = r3;
              r9 = Reflect.apply(r10, r7, [r9]);
              if (r9) { block = 189; continue; }
              r10 = r7.add;
              r9 = r3;
              r9 = Reflect.apply(r10, r7, [r9]);
              block = 36; continue;
            case 189:
              handler = 257;
              r4 = r4[2];
              r4 = Reflect.apply(r5, r0, [r4]);
              r5 = r4.DOMException;
              r6 = r3;
              r1 = H.globalValue("HermesInternal");
              r4 = r1.concat;
              r3 = "' is repeated.";
              r1 = "[Worklets] Failed to construct 'WebSocket': the subprotocol '";
              r15 = Reflect.apply(r4, r1, [r6, r3]);
              r3 = void 0;
              r14 = "SyntaxError";
              r16 = r3;
              r1 = Reflect.construct(r5, [r15, r14]);
              r1 = H.isObject(r1) ? r1 : r3;
              throw r1;
            case 257:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 264:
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

  // F6466 · WebSocket
  function make6466(env) {
    return H.capture(function WebSocket(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r7 = env;
      r6 = H.scope(null);
      r8 = H.EMPTY;
      r6[2] = r8;
      r10 = arg2;
      r11 = new.target;
      r5 = r7[10];
      r5 = H.proto(r5);
      r9 = void 0;
      r17 = r9;
      r5 = Reflect.construct(r5, [], r11);
      r5 = H.isObject(r5) ? r5 : r9;
      if (r8 !== H.EMPTY) H.invalid('Repeated super call');
      r6[2] = r5;
      r2 = r7[2];
      H.own(r5, "CONNECTING", r2);
      r3 = r7[3];
      H.own(r5, "OPEN", r3);
      r3 = r7[4];
      H.own(r5, "CLOSING", r3);
      r3 = r7[5];
      H.own(r5, "CLOSED", r3);
      r8 = [];
      H.own(r5, "requestedProtocols", r8);
      r3 = false;
      H.own(r5, "settled", r3);
      H.own(r5, "readyState", r2);
      r8 = "";
      H.own(r5, "protocol", r8);
      H.own(r5, "extensions", r8);
      r0 = 0;
      H.own(r5, "bufferedAmount", r0);
      r8 = "blob";
      H.own(r5, "binaryTypeValue", r8);
      r9 = r7[0];
      r8 = r7[1];
      r8 = r8[1];
      r2 = void 0;
      r8 = Reflect.apply(r9, r2, [r8]);
      r9 = r8.parseWebSocketUrl;
      r8 = arg1;
      r13 = Reflect.apply(r9, r2, [r8]);
      r8 = r13.href;
      r5.url = r8;
      r8 = r13.origin;
      r5.origin = r8;
      if (!(r10 === r2)) {
        if (!(typeof r10 === "string")) {
          r8 = [];
          r16 = r8;
          r15 = r10;
          r14 = 0;
          r1 = H.append(r16, r15, r14);
          r9 = r8;
        } else {
          r8 = [];
          r8[0] = r10;
          r9 = r8;
        }
      } else {
        r9 = [];
      }
      r7 = r7[9];
      r4 = Reflect.apply(r7, r0, [r9]);
      r5.requestedProtocols = r9;
      r4 = true;
      r6[1] = r4;
      r8 = [];
      r6[0] = r8;
      r7 = globalThis;
      r10 = H.globalValue("globalThis");
      r12 = r10.__workletsNetworking;
      r11 = r12.connectWebSocket;
      r10 = {url: null, protocols: null, headers: null};
      r13 = r13.href;
      r10.url = r13;
      r10.protocols = r9;
      r9 = [];
      r10.headers = r9;
      r9 = make20521(r6);
      r9 = Reflect.apply(r11, r12, [r10, r9]);
      r5.socketId = r9;
      r6[1] = r3;
      r8 = r8.length;
      if (!(!(r8 > r0))) {
        r7 = H.globalValue("queueMicrotask");
        r6 = make20522(r6);
        r6 = Reflect.apply(r7, r2, [r6]);
      }
      return r5;
    }, env);
  }

  // F6467 · get onopen
  function make6467(env) {
    return H.capture(function fn6467() {
      "use strict";
      const get___getHandler = this.__getHandler;
      return Reflect.apply(get___getHandler, this, ["open"]);
    }, env);
  }

  // F6468 · set onopen
  function make6468(env) {
    return H.capture(function fn6468(arg1) {
      "use strict";
      const get___setHandler = this.__setHandler;
      Reflect.apply(get___setHandler, this, ["open", arg1]);
      return void 0;
    }, env);
  }

  // F6469 · get onmessage
  function make6469(env) {
    return H.capture(function fn6469() {
      "use strict";
      const get___getHandler = this.__getHandler;
      return Reflect.apply(get___getHandler, this, ["message"]);
    }, env);
  }

  // F6470 · set onmessage
  function make6470(env) {
    return H.capture(function fn6470(arg1) {
      "use strict";
      const get___setHandler = this.__setHandler;
      Reflect.apply(get___setHandler, this, ["message", arg1]);
      return void 0;
    }, env);
  }

  // F6471 · get onerror
  function make6471(env) {
    return H.capture(function fn6471() {
      "use strict";
      const get___getHandler = this.__getHandler;
      return Reflect.apply(get___getHandler, this, ["error"]);
    }, env);
  }

  // F6472 · set onerror
  function make6472(env) {
    return H.capture(function fn6472(arg1) {
      "use strict";
      const get___setHandler = this.__setHandler;
      Reflect.apply(get___setHandler, this, ["error", arg1]);
      return void 0;
    }, env);
  }

  // F6473 · get onclose
  function make6473(env) {
    return H.capture(function fn6473() {
      "use strict";
      const get___getHandler = this.__getHandler;
      return Reflect.apply(get___getHandler, this, ["close"]);
    }, env);
  }

  // F6474 · set onclose
  function make6474(env) {
    return H.capture(function fn6474(arg1) {
      "use strict";
      const get___setHandler = this.__setHandler;
      Reflect.apply(get___setHandler, this, ["close", arg1]);
      return void 0;
    }, env);
  }

  // F6475 · get binaryType
  function make6475(env) {
    return H.capture(function fn6475() {
      "use strict";
      return this.binaryTypeValue;
    }, env);
  }

  // F6476 · set binaryType
  function make6476(env) {
    return H.capture(function fn6476(arg1) {
      "use strict";
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = "blob";
            if (r2 === r1) { block = 19; continue; }
            r1 = "arraybuffer";
            if (!(r2 === r1)) { block = 28; continue; }
          case 19:
            r1 = this;
            r1.binaryTypeValue = r2;
          case 28:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F6477 · send
  function make6477(env) {
    return H.capture(function send(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r2 = env;
            r4 = r3.readyState;
            r0 = r2[2];
            if (r4 === r0) { block = 375; continue; }
            r5 = arg1;
            r6 = r5;
            if (typeof r6 === "string") { block = 190; continue; }
            r8 = globalThis;
            r7 = H.globalValue("ArrayBuffer");
            r4 = r7.isView;
            r4 = Reflect.apply(r4, r7, [r5]);
            r9 = r2[0];
            r7 = r2[1];
            if (r4) { block = 126; continue; }
            r4 = r7[4];
            r0 = void 0;
            r4 = Reflect.apply(r9, r0, [r4]);
            r4 = r4.Blob;
            r1 = r5 instanceof r4;
            r4 = r5;
            if (!r1) { block = 187; continue; }
            r10 = r7[5];
            r10 = Reflect.apply(r9, r0, [r10]);
            r11 = r10.toArrayBuffer;
            r10 = r5.__getBytes;
            r10 = Reflect.apply(r10, r5, []);
            r4 = Reflect.apply(r11, r0, [r10]);
            block = 187; continue;
          case 126:
            r7 = r7[5];
            r0 = void 0;
            r7 = Reflect.apply(r9, r0, [r7]);
            r7 = r7.toArrayBuffer;
            r11 = H.globalValue("Uint8Array");
            r14 = r5.buffer;
            r13 = r5.byteOffset;
            r12 = r5.byteLength;
            r8 = void 0;
            r15 = r8;
            r5 = Reflect.construct(r11, [r14, r13, r12]);
            r5 = H.isObject(r5) ? r5 : r8;
            r4 = Reflect.apply(r7, r0, [r5]);
          case 187:
            r6 = r4;
          case 190:
            if (typeof r6 === "string") { block = 242; continue; }
            r4 = globalThis;
            r5 = H.globalValue("ArrayBuffer");
            r0 = r6 instanceof r5;
            if (r0) { block = 242; continue; }
            r7 = H.globalValue("TypeError");
            r5 = void 0;
            r14 = "[Worklets] Failed to execute 'send' on 'WebSocket': the message must be a string, an ArrayBuffer, an ArrayBufferView or a Blob.";
            r15 = r5;
            r4 = Reflect.construct(r7, [r14]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 242:
            r5 = r3.bufferedAmount;
            if (typeof r6 === "string") { block = 264; continue; }
            r4 = r6.byteLength;
            block = 299; continue;
          case 264:
            r8 = r2[0];
            r7 = r2[1];
            r7 = r7[3];
            r0 = void 0;
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r7.utf8Encode;
            r7 = Reflect.apply(r7, r0, [r6]);
            r4 = r7.length;
          case 299:
            r4 = r5 + r4;
            r3.bufferedAmount = r4;
            r4 = r3.readyState;
            r0 = r2[3];
            if (!(r4 === r0)) { block = 371; continue; }
            r4 = r3.socketId;
            r0 = void 0;
            if (r4 === r0) { block = 371; continue; }
            r4 = globalThis;
            r4 = H.globalValue("globalThis");
            r5 = r4.__workletsNetworking;
            r4 = r5.sendWebSocketMessage;
            r3 = r3.socketId;
            r3 = Reflect.apply(r4, r5, [r3, r6]);
            return r0;
          case 371:
            r0 = void 0;
            return r0;
          case 375:
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[2];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r5 = r2.DOMException;
            r3 = void 0;
            r13 = "InvalidStateError";
            r14 = "[Worklets] Failed to execute 'send' on 'WebSocket': still in CONNECTING state.";
            r15 = r3;
            r2 = Reflect.construct(r5, [r14, r13]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F6478 · close
  function make6478(env) {
    return H.capture(function close(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r1 = void 0;
            if (r7 === r1) { block = 71; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r6.isInteger;
            r5 = Reflect.apply(r5, r6, [r7]);
            if (!r5) { block = 264; continue; }
            r2 = r4[6];
            if (r7 === r2) { block = 71; continue; }
            r0 = 3000;
            if (r7 < r0) { block = 264; continue; }
            r0 = 4999;
            if (r7 > r0) { block = 264; continue; }
          case 71:
            r5 = arg2;
            r9 = "";
            if (r5 === r1) { block = 85; continue; }
            r9 = r5;
          case 85:
            r6 = r4[0];
            r5 = r4[1];
            r8 = r5[3];
            r8 = Reflect.apply(r6, r1, [r8]);
            r8 = r8.utf8Encode;
            r8 = Reflect.apply(r8, r1, [r9]);
            r8 = r8.length;
            r0 = 123;
            r11 = r9;
            if (r8 > r0) { block = 222; continue; }
            r8 = this;
            r9 = r8.readyState;
            r2 = r4[4];
            if (r9 === r2) { block = 220; continue; }
            r9 = r8.readyState;
            r3 = r4[5];
            if (r9 === r3) { block = 220; continue; }
            r8.readyState = r2;
            r9 = r8.socketId;
            if (r9 === r1) { block = 218; continue; }
            r9 = globalThis;
            r9 = H.globalValue("globalThis");
            r10 = r9.__workletsNetworking;
            r9 = r10.closeWebSocket;
            r8 = r8.socketId;
            r2 = null;
            if (!(r7 == r2)) { block = 211; continue; }
            r7 = r4[7];
          case 211:
            r7 = Reflect.apply(r9, r10, [r8, r7, r11]);
          case 218:
            return r1;
          case 220:
            return r1;
          case 222:
            r5 = r5[2];
            r5 = Reflect.apply(r6, r1, [r5]);
            r8 = r5.DOMException;
            r6 = void 0;
            r13 = "SyntaxError";
            r14 = "[Worklets] Failed to execute 'close' on 'WebSocket': the reason must not be longer than 123 bytes.";
            r15 = r6;
            r5 = Reflect.construct(r8, [r14, r13]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 264:
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[2];
            r4 = Reflect.apply(r5, r1, [r4]);
            r7 = r4.DOMException;
            r5 = void 0;
            r13 = "InvalidAccessError";
            r14 = "[Worklets] Failed to execute 'close' on 'WebSocket': the code must be 1000 or between 3000 and 4999.";
            r15 = r5;
            r4 = Reflect.construct(r7, [r14, r13]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F6479 · failConnection
  function make6479(env) {
    return H.capture(function failConnection(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = this;
      r2 = env;
      r3 = r5.socketId;
      r1 = void 0;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r3 = H.globalValue("globalThis");
        r7 = r3.__workletsNetworking;
        r6 = r7.closeWebSocket;
        r4 = r5.socketId;
        r0 = r2[8];
        r3 = "";
        r3 = Reflect.apply(r6, r7, [r4, r0, r3]);
      }
      r8 = arg1;
      r0 = true;
      r5.settled = r0;
      r0 = r2[5];
      r5.readyState = r0;
      r5.socketId = r1;
      r4 = r5.__dispatch;
      r3 = {message: null};
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r7 = r2.concat;
      r6 = ".";
      r2 = "[Worklets] ";
      r2 = Reflect.apply(r7, r2, [r8, r6]);
      r3.message = r2;
      r2 = "error";
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      r4 = r5.__dispatch;
      r3 = "close";
      r2 = {code: 1006, reason: "", wasClean: false};
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      return r1;
    }, env);
  }

  // F6480 · handleEvent
  function make6480(env) {
    return H.capture(function handleEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r2 = r4.settled;
            if (r2) { block = 715; continue; }
            r2 = arg1;
            r3 = r2.type;
            r6 = env;
            r5 = "open";
            if (r5 === r3) { block = 451; continue; }
            r8 = "message";
            if (r8 === r3) { block = 270; continue; }
            r7 = "flushed";
            if (r7 === r3) { block = 217; continue; }
            r9 = "error";
            if (r9 === r3) { block = 179; continue; }
            r10 = "close";
            if (!(r10 === r3)) { block = 686; continue; }
            r1 = true;
            r4.settled = r1;
            r1 = r6[5];
            r4.readyState = r1;
            r1 = void 0;
            r4.socketId = r1;
            r7 = r4.__dispatch;
            r3 = {code: null, reason: null, wasClean: null};
            r11 = r2.payload;
            r11 = r11.code;
            r3.code = r11;
            r11 = r2.payload;
            r11 = r11.reason;
            r3.reason = r11;
            r11 = r2.payload;
            r11 = r11.wasClean;
            r3.wasClean = r11;
            r3 = Reflect.apply(r7, r4, [r10, r3]);
            block = 686; continue;
          case 179:
            r7 = r4.__dispatch;
            r3 = {message: null};
            r10 = r2.payload;
            r10 = r10.message;
            r3.message = r10;
            r3 = Reflect.apply(r7, r4, [r9, r3]);
            block = 686; continue;
          case 217:
            r3 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r10 = r4.bufferedAmount;
            r3 = r2.payload;
            r3 = r3.bytes;
            r3 = r10 - r3;
            r0 = 0;
            r3 = Reflect.apply(r7, r9, [r0, r3]);
            r4.bufferedAmount = r3;
            block = 686; continue;
          case 270:
            r3 = r4.readyState;
            r1 = r6[3];
            if (!(r3 === r1)) { block = 447; continue; }
            r3 = r2.payload;
            r3 = r3.text;
            r1 = void 0;
            if (!(r3 === r1)) { block = 395; continue; }
            r7 = r4.binaryType;
            r3 = "blob";
            if (r7 === r3) { block = 332; continue; }
            r3 = r2.payload;
            r9 = r3.binary;
            block = 393; continue;
          case 332:
            r7 = r6[0];
            r3 = r6[1];
            r3 = r3[4];
            r3 = Reflect.apply(r7, r1, [r3]);
            r10 = r3.Blob;
            r3 = r2.payload;
            r7 = r3.binary;
            r3 = [];
            r3[0] = r7;
            r7 = void 0;
            r14 = r7;
            r13 = r3;
            r3 = Reflect.construct(r10, [r13]);
            r9 = H.isObject(r3) ? r3 : r7;
          case 393:
            block = 406; continue;
          case 395:
            r3 = r2.payload;
            r9 = r3.text;
          case 406:
            r7 = r4.__dispatch;
            r3 = {data: null, origin: null, lastEventId: ""};
            r3.data = r9;
            r9 = r4.origin;
            r3.origin = r9;
            r3 = Reflect.apply(r7, r4, [r8, r3]);
            block = 686; continue;
          case 447:
            r1 = void 0;
            return r1;
          case 451:
            r3 = r4.readyState;
            r1 = r6[2];
            if (!(r3 === r1)) { block = 711; continue; }
            r3 = r4.requestedProtocols;
            r3 = r3.length;
            r0 = 0;
            if (!(r3 > r0)) { block = 508; continue; }
            r3 = r2.payload;
            r7 = r3.protocol;
            r3 = "";
            if (r7 === r3) { block = 690; continue; }
          case 508:
            r3 = r2.payload;
            r7 = r3.protocol;
            r3 = "";
            if (r7 === r3) { block = 617; continue; }
            r9 = r4.requestedProtocols;
            r8 = r9.includes;
            r7 = r2.payload;
            r7 = r7.protocol;
            r7 = Reflect.apply(r8, r9, [r7]);
            if (r7) { block = 617; continue; }
            r8 = r4.failConnection;
            r7 = r2.payload;
            r11 = r7.protocol;
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r10 = r7.concat;
            r9 = "', which was not requested";
            r7 = "the server chose the subprotocol '";
            r7 = Reflect.apply(r10, r7, [r11, r9]);
            r7 = Reflect.apply(r8, r4, [r7]);
            r1 = void 0;
            return r1;
          case 617:
            r1 = r6[3];
            r4.readyState = r1;
            r6 = r2.payload;
            r6 = r6.protocol;
            r4.protocol = r6;
            r2 = r2.payload;
            r2 = r2.extensions;
            r1 = null;
            if (!(r2 == r1)) { block = 666; continue; }
            r2 = r3;
          case 666:
            r4.extensions = r2;
            r3 = r4.__dispatch;
            r2 = {};
            r2 = Reflect.apply(r3, r4, [r5, r2]);
          case 686:
            r1 = void 0;
            return r1;
          case 690:
            r3 = r4.failConnection;
            r2 = "the server did not acknowledge any of the requested subprotocols";
            r2 = Reflect.apply(r3, r4, [r2]);
            r1 = void 0;
            return r1;
          case 711:
            r1 = void 0;
            return r1;
          case 715:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F20521
  function make20521(env) {
    return H.capture(function fn20521(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = {type: null, payload: null};
      r2 = arg1;
      r3.type = r2;
      r2 = arg2;
      r3.payload = r2;
      r0 = r1[1];
      if (!(r0)) {
        r2 = r1[2];
        r4 = H.initialized(r2);
        r2 = r4.handleEvent;
        r2 = Reflect.apply(r2, r4, [r3]);
        r0 = void 0;
        return r0;
      }
      r2 = r1[0];
      r1 = r2.push;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20522
  function make20522(env) {
    return H.capture(function fn20522() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = r3[0];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 56; continue; }
              handler = 49;
              r4 = r3[2];
              r5 = H.initialized(r4);
              r4 = r5.handleEvent;
              r4 = Reflect.apply(r4, r5, [r6]);
              block = 15; continue;
            case 49:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 56:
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

  return make698(void 0);
};

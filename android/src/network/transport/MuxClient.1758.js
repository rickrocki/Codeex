// Metro 1758 · MuxClient
module.exports = function(H) {
  // F1759
  function make1759(env) {
    return H.capture(function module1758(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r3 = exports;
      r1 = void 0;
      r2 = make12143(r1);
      r4[1] = r2;
      r5 = make12144(r1);
      r4[2] = r5;
      r6 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r3, r7, r6]);
      r3.MUX_MAX_MESSAGE_BYTES = r1;
      r3.MUX_MAX_RESPONSE_CHARS = r1;
      r3.MuxClient = r1;
      r3.decodeFrame = r5;
      r3.encodeFrame = r2;
      r0 = 8388608;
      r3.MUX_MAX_MESSAGE_BYTES = r0;
      r0 = 33554432;
      r3.MUX_MAX_RESPONSE_CHARS = r0;
      r4[0] = r0;
      r2 = make12145(r1); r5 = r2.prototype;
      r6 = r5;
      r7 = "alloc";
      r5 = make12146(r1);
      H.own(r6, r7, r5, false);
      r7 = "send";
      r5 = make12147(r4);
      H.own(r6, r7, r5, false);
      r7 = "request";
      r5 = make12148(r1);
      H.own(r6, r7, r5, false);
      r7 = "openStream";
      r5 = make12149(r1);
      H.own(r6, r7, r5, false);
      r7 = "cancel";
      r5 = make12150(r1);
      H.own(r6, r7, r5, false);
      r5 = "handleMessage";
      r4 = make12151(r4);
      H.own(r6, r5, r4, false);
      r5 = "dispose";
      r4 = make12152(r1);
      H.own(r6, r5, r4, false);
      r3.MuxClient = r2;
      return r1;
    }, env);
  }

  // F12143 · encodeFrame
  function make12143(env) {
    return H.capture(function encodeFrame(arg1) {
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      return Reflect.apply(get_stringify, global_JSON, [arg1]);
    }, env);
  }

  // F12144 · decodeFrame
  function make12144(env) {
    return H.capture(function decodeFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = void 0;
              handler = 49;
              r3 = arg1;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r2 = Reflect.apply(r0, r2, [r3]);
              r1 = r2;
              r0 = null;
              if (!r2) { block = 47; continue; }
              r2 = r1;
              r0 = null;
              if (!(typeof r2 === "object")) { block = 47; continue; }
              r0 = r1;
            case 47:
              handler = -1;
              return r0;
            case 49:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F12145 · MuxClient
  function make12145(env) {
    return H.capture(function MuxClient(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({nextId: 1, pending: null, streams: null, disposed: false}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.pending = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value.streams = value5;
      value.transport = arg1;
      return value;
    }, env);
  }

  // F12146 · alloc
  function make12146(env) {
    return H.capture(function alloc() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r5 = r6.nextId;
            r2 = 1;
            r3 = 2147483647;
            r0 = 0;
          case 20:
            r8 = r6.pending;
            r7 = r8.has;
            r7 = Reflect.apply(r7, r8, [r5]);
            r1 = r0;
            r8 = r5;
            if (r7) { block = 85; continue; }
            r9 = r6.streams;
            r7 = r9.has;
            r7 = Reflect.apply(r7, r9, [r8]);
            if (r7) { block = 85; continue; }
            r4 = r8 >= r3;
            r7 = r2;
            if (r4) { block = 77; continue; }
            r7 = r8 + r2;
          case 77:
            r6.nextId = r7;
            return r8;
          case 85:
            r4 = r8 >= r3;
            r7 = r2;
            if (r4) { block = 99; continue; }
            r7 = r8 + r2;
          case 99:
            r0 = r1 + r2;
            r5 = r7;
            if (r0 < r3) { block = 20; continue; }
            r7 = r6.pending;
            r5 = r7.has;
            r5 = Reflect.apply(r5, r7, [r2]);
            if (r5) { block = 144; continue; }
            r8 = r6.streams;
            r7 = r8.has;
            r5 = Reflect.apply(r7, r8, [r2]);
          case 144:
            r0 = r2;
            r3 = r0;
            if (!r5) { block = 200; continue; }
          case 153:
            r1 = r0 + r2;
            r7 = r6.pending;
            r5 = r7.has;
            r5 = Reflect.apply(r5, r7, [r1]);
            if (r5) { block = 191; continue; }
            r8 = r6.streams;
            r7 = r8.has;
            r5 = Reflect.apply(r7, r8, [r1]);
          case 191:
            r0 = r1;
            r3 = r0;
            if (r5) { block = 153; continue; }
          case 200:
            return r3;
        }
      }
    }, env);
  }

  // F12147 · send
  function make12147(env) {
    return H.capture(function send(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = this;
              r0 = r1.disposed;
              if (r0) { block = 54; continue; }
              handler = 48;
              r0 = env;
              r4 = arg1;
              r2 = r1.transport;
              r1 = r2.send;
              r3 = r0[1];
              r0 = void 0;
              r0 = Reflect.apply(r3, r0, [r4]);
              r0 = Reflect.apply(r1, r2, [r0]);
              block = 50; continue;
            case 48:
              handler = -1;
              r0 = caught;
            case 50:
              handler = -1;
              r0 = void 0;
              return r0;
            case 54:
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

  // F12148 · request
  function make12148(env) {
    return H.capture(function request(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = this;
      r1[5] = r2;
      r2 = arg1;
      r1[1] = r2;
      r2 = arg2;
      r1[2] = r2;
      r2 = arguments[2];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = {};
      }
      r1[3] = r2;
      r2 = arguments[3];
      r1[4] = r2;
      r2 = arguments[4];
      r1[0] = r2;
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = void 0;
      r4 = make23591(r1);
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F12149 · openStream
  function make12149(env) {
    return H.capture(function openStream(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = this;
      r3 = H.scope(env);
      r3[2] = r7;
      r8 = arguments[2];
      r1 = void 0;
      if (!(!(r8 === r1))) {
        r8 = {};
      }
      r4 = arguments[3];
      r3[1] = r4;
      r3[0] = r1;
      r2 = r7.disposed;
      r5 = -1;
      if (!(r2)) {
        r2 = r7.alloc;
        r5 = Reflect.apply(r2, r7, []);
      }
      r3[0] = r5;
      r0 = 0;
      if (!(r5 < r0)) {
        r10 = arguments[4];
        r6 = {handlers: null, timer: null};
        r6.handlers = r4;
        r9 = r7.streams;
        r2 = r9.set;
        r2 = Reflect.apply(r2, r9, [r5, r6]);
        if (!(!(typeof r10 === "number"))) {
          if (!(!(r10 > r0))) {
            r2 = globalThis;
            r9 = H.globalValue("setTimeout");
            r2 = make23593(r3);
            r2 = Reflect.apply(r9, r1, [r2, r10]);
            r6.timer = r2;
          }
        }
        r10 = arg1;
        r9 = arg2;
        r6 = r7.send;
        r2 = {t: "req", id: null, method: null, path: null, headers: null, end: true};
        r2.id = r5;
        r2.method = r10;
        r2.path = r9;
        r2.headers = r8;
        r2 = Reflect.apply(r6, r7, [r2]);
        r6 = r7.send;
        r2 = {t: "bodyEnd", id: null};
        r2.id = r5;
        r2 = Reflect.apply(r6, r7, [r2]);
        r2 = {id: null, cancel: null};
        r2.id = r5;
        r3 = make23594(r3);
        r2.cancel = r3;
        return r2;
      }
      r3 = r4.onError;
      r2 = "mux disposed";
      r2 = Reflect.apply(r3, r4, [r2]);
      r2 = {id: -1, cancel: null};
      r3 = make23592(r1);
      r2.cancel = r3;
      return r2;
    }, env);
  }

  // F12150 · cancel
  function make12150(env) {
    return H.capture(function cancel(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = this;
      r4 = arg1;
      r2 = r3.pending;
      r1 = r2.get;
      r5 = Reflect.apply(r1, r2, [r4]);
      if (r5) {
        r2 = r3.pending;
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r4]);
        r1 = r5.timer;
        if (r1) {
          r1 = globalThis;
          r2 = H.globalValue("clearTimeout");
          r1 = r5.timer;
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
        }
        r2 = r5.reject;
        r1 = globalThis;
        r7 = H.globalValue("Error");
        r6 = void 0;
        r8 = "mux request cancelled";
        r9 = r6;
        r1 = Reflect.construct(r7, [r8]);
        r1 = H.isObject(r1) ? r1 : r6;
        r1 = Reflect.apply(r2, r5, [r1]);
      }
      r2 = r3.streams;
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r4]);
      if (r1) {
        r5 = r3.streams;
        r2 = r5.delete;
        r2 = Reflect.apply(r2, r5, [r4]);
        r2 = r1.timer;
        if (r2) {
          r2 = globalThis;
          r5 = H.globalValue("clearTimeout");
          r2 = r1.timer;
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2]);
        }
        r5 = r1.handlers;
        r2 = r5.onError;
        r1 = "mux stream cancelled";
        r1 = Reflect.apply(r2, r5, [r1]);
      }
      r2 = r3.send;
      r1 = {t: "cancel", id: null};
      r1.id = r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F12151 · handleMessage
  function make12151(env) {
    return H.capture(function handleMessage(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r3 = r4[2];
      r0 = void 0;
      r2 = arg1;
      r5 = Reflect.apply(r3, r0, [r2]);
      if (!(r5)) {
        return r0;
      }
      r6 = r5.t;
      r2 = this;
      r3 = "resp";
      if (!(r3 === r6)) {
        r3 = "chunk";
        if (!(r3 === r6)) {
          r3 = "end";
          if (!(r3 === r6)) {
            r3 = "err";
            if (!(r3 === r6)) {
              r3 = "pong";
              if (!(!(r3 === r6))) {
              }
              return r0;
            }
            r7 = r2.pending;
            r6 = r7.get;
            r3 = r5.id;
            r7 = Reflect.apply(r6, r7, [r3]);
            if (!(r7)) {
              r8 = r2.streams;
              r6 = r8.get;
              r3 = r5.id;
              r3 = Reflect.apply(r6, r8, [r3]);
              if (r3) {
                r9 = r2.streams;
                r8 = r9.delete;
                r6 = r5.id;
                r6 = Reflect.apply(r8, r9, [r6]);
                r6 = r3.timer;
                if (r6) {
                  r6 = globalThis;
                  r8 = H.globalValue("clearTimeout");
                  r6 = r3.timer;
                  r6 = Reflect.apply(r8, r0, [r6]);
                }
                r8 = r3.handlers;
                r6 = r8.onError;
                r3 = r5.message;
                r3 = Reflect.apply(r6, r8, [r3]);
              }
              return r0;
            }
            r8 = r2.pending;
            r6 = r8.delete;
            r3 = r5.id;
            r3 = Reflect.apply(r6, r8, [r3]);
            r3 = r7.timer;
            if (r3) {
              r3 = globalThis;
              r6 = H.globalValue("clearTimeout");
              r3 = r7.timer;
              r3 = Reflect.apply(r6, r0, [r3]);
            }
            r6 = r7.reject;
            r3 = globalThis;
            r9 = H.globalValue("Error");
            r12 = r5.message;
            r8 = void 0;
            r13 = r8;
            r3 = Reflect.construct(r9, [r12]);
            r3 = H.isObject(r3) ? r3 : r8;
            r3 = Reflect.apply(r6, r7, [r3]);
            return r0;
          }
          r7 = r2.pending;
          r6 = r7.get;
          r3 = r5.id;
          r7 = Reflect.apply(r6, r7, [r3]);
          if (!(r7)) {
            r8 = r2.streams;
            r6 = r8.get;
            r3 = r5.id;
            r3 = Reflect.apply(r6, r8, [r3]);
            if (r3) {
              r9 = r2.streams;
              r8 = r9.delete;
              r6 = r5.id;
              r6 = Reflect.apply(r8, r9, [r6]);
              r6 = r3.timer;
              if (r6) {
                r6 = globalThis;
                r8 = H.globalValue("clearTimeout");
                r6 = r3.timer;
                r6 = Reflect.apply(r8, r0, [r6]);
              }
              r6 = r3.handlers;
              r3 = r6.onEnd;
              r3 = Reflect.apply(r3, r6, []);
            }
            return r0;
          }
          r8 = r2.pending;
          r6 = r8.delete;
          r3 = r5.id;
          r3 = Reflect.apply(r6, r8, [r3]);
          r3 = r7.timer;
          if (r3) {
            r3 = globalThis;
            r6 = H.globalValue("clearTimeout");
            r3 = r7.timer;
            r3 = Reflect.apply(r6, r0, [r3]);
          }
          r6 = r7.resolve;
          r3 = {status: null, headers: null, body: null};
          r8 = r7.status;
          r3.status = r8;
          r8 = r7.headers;
          r3.headers = r8;
          r10 = r7.chunks;
          r9 = r10.join;
          r8 = "";
          r8 = Reflect.apply(r9, r10, [r8]);
          r3.body = r8;
          r3 = Reflect.apply(r6, r7, [r3]);
          return r0;
        }
        r7 = r2.pending;
        r6 = r7.get;
        r3 = r5.id;
        r6 = Reflect.apply(r6, r7, [r3]);
        if (!(r6)) {
          r8 = r2.streams;
          r7 = r8.get;
          r3 = r5.id;
          r3 = Reflect.apply(r7, r8, [r3]);
          if (r3) {
            r8 = r3.handlers;
            r7 = r8.onChunk;
            r3 = r5.text;
            r3 = Reflect.apply(r7, r8, [r3]);
          }
          return r0;
        }
        r7 = r6.chars;
        r3 = r5.text;
        r3 = r3.length;
        r3 = r7 + r3;
        r1 = r4[0];
        if (!(r3 > r1)) {
          r4 = r6.chars;
          r3 = r5.text;
          r3 = r3.length;
          r3 = r4 + r3;
          r6.chars = r3;
          r7 = r6.chunks;
          r4 = r7.push;
          r3 = r5.text;
          r3 = Reflect.apply(r4, r7, [r3]);
          return r0;
        }
        r7 = r2.pending;
        r4 = r7.delete;
        r3 = r5.id;
        r3 = Reflect.apply(r4, r7, [r3]);
        r3 = r6.timer;
        if (r3) {
          r3 = globalThis;
          r4 = H.globalValue("clearTimeout");
          r3 = r6.timer;
          r3 = Reflect.apply(r4, r0, [r3]);
        }
        r4 = r2.send;
        r3 = {t: "cancel", id: null};
        r7 = r5.id;
        r3.id = r7;
        r3 = Reflect.apply(r4, r2, [r3]);
        r4 = r6.reject;
        r3 = globalThis;
        r8 = H.globalValue("Error");
        r7 = void 0;
        r12 = "mux response too large";
        r13 = r7;
        r3 = Reflect.construct(r8, [r12]);
        r3 = H.isObject(r3) ? r3 : r7;
        r3 = Reflect.apply(r4, r6, [r3]);
        return r0;
      }
      r6 = r2.pending;
      r4 = r6.get;
      r3 = r5.id;
      r4 = Reflect.apply(r4, r6, [r3]);
      if (!(r4)) {
        r7 = r2.streams;
        r6 = r7.get;
        r3 = r5.id;
        r3 = Reflect.apply(r6, r7, [r3]);
        if (r3) {
          r9 = r3.handlers;
          r8 = r9.onHead;
          r1 = null;
          if (!(r8 == r1)) {
            r7 = r5.status;
            r6 = r5.headers;
            if (!(r6)) {
              r6 = {};
            }
            r6 = Reflect.apply(r8, r9, [r7, r6]);
          }
          r6 = r5.text;
          if (!(!(typeof r6 === "string"))) {
            r8 = r2.streams;
            r7 = r8.delete;
            r6 = r5.id;
            r6 = Reflect.apply(r7, r8, [r6]);
            r6 = r3.timer;
            if (r6) {
              r6 = globalThis;
              r7 = H.globalValue("clearTimeout");
              r6 = r3.timer;
              r6 = Reflect.apply(r7, r0, [r6]);
            }
            r8 = r3.handlers;
            r7 = r8.onChunk;
            r6 = r5.text;
            r6 = Reflect.apply(r7, r8, [r6]);
            r6 = r3.handlers;
            r3 = r6.onEnd;
            r3 = Reflect.apply(r3, r6, []);
          }
        }
        return r0;
      }
      r3 = r5.status;
      r4.status = r3;
      r3 = r5.headers;
      if (!(r3)) {
        r3 = {};
      }
      r4.headers = r3;
      r3 = r5.text;
      if (!(!(typeof r3 === "string"))) {
        r6 = r2.pending;
        r3 = r6.delete;
        r2 = r5.id;
        r2 = Reflect.apply(r3, r6, [r2]);
        r2 = r4.timer;
        if (r2) {
          r2 = globalThis;
          r3 = H.globalValue("clearTimeout");
          r2 = r4.timer;
          r2 = Reflect.apply(r3, r0, [r2]);
        }
        r3 = r4.resolve;
        r2 = {status: null, headers: null, body: null};
        r6 = r4.status;
        r2.status = r6;
        r6 = r4.headers;
        r2.headers = r6;
        r5 = r5.text;
        r2.body = r5;
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F12152 · dispose
  function make12152(env) {
    return H.capture(function dispose() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arguments[0];
              r0 = void 0;
              if (!(r6 === r0)) { block = 15; continue; }
              r6 = "mux closed";
            case 15:
              handler = -1;
              r1 = this;
              r7 = void 0;
              r5 = void 0;
              r2 = r1.disposed;
              if (r2) { block = 290; continue; }
              r2 = true;
              r1.disposed = r2;
              r3 = r1.pending;
              r2 = r3.values;
              r4 = Reflect.apply(r2, r3, []);
              r2 = r4;
              r3 = H.begin(r2);
              r4 = globalThis;
            case 64:
              handler = -1;
              r8 = r2;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 157; continue; }
              handler = 150;
              r7 = r8;
              r8 = r8.timer;
              if (!r8) { block = 110; continue; }
              r9 = H.globalValue("clearTimeout");
              r8 = r7;
              r8 = r8.timer;
              r8 = Reflect.apply(r9, r0, [r8]);
            case 110:
              handler = 150;
              r10 = r7;
              r9 = r10.reject;
              r8 = H.globalValue("Error");
              r11 = void 0;
              r13 = r11;
              r12 = r6;
              r8 = Reflect.construct(r8, [r12]);
              r8 = H.isObject(r8) ? r8 : r11;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 64; continue;
            case 150:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 157:
              handler = -1;
              r3 = r1.pending;
              r2 = r3.clear;
              r2 = Reflect.apply(r2, r3, []);
              r3 = r1.streams;
              r2 = r3.values;
              r7 = Reflect.apply(r2, r3, []);
              r2 = r7;
              r3 = H.begin(r2);
            case 193:
              handler = -1;
              r7 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 272; continue; }
              handler = 265;
              r5 = r7;
              r7 = r7.timer;
              if (!r7) { block = 239; continue; }
              r8 = H.globalValue("clearTimeout");
              r7 = r5;
              r7 = r7.timer;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 239:
              handler = 261;
              r7 = r5;
              r8 = r7.handlers;
              r7 = r8.onError;
              r7 = Reflect.apply(r7, r8, [r6]);
              block = 263; continue;
            case 261:
              handler = 265;
              r7 = caught;
            case 263:
              handler = 265;
              block = 193; continue;
            case 265:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 272:
              handler = -1;
              r2 = r1.streams;
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
              return r0;
            case 290:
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

  // F23591
  function make23591(env) {
    return H.capture(function fn23591(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = env;
      r2 = H.scope(env);
      r3 = arg2;
      r2[0] = r3;
      r5 = r7[5];
      r4 = r5.disposed;
      if (!(r4)) {
        r8 = arg1;
        r4 = r5.alloc;
        r6 = Reflect.apply(r4, r5, []);
        r2[1] = r6;
        r4 = {chunks: null, chars: 0, status: 0, headers: null, resolve: null, reject: null, timer: null};
        r9 = [];
        r4.chunks = r9;
        r9 = {};
        r4.headers = r9;
        r4.resolve = r8;
        r4.reject = r3;
        r9 = r5.pending;
        r8 = r9.set;
        r8 = Reflect.apply(r8, r9, [r6, r4]);
        r9 = r7[0];
        if (!(!(typeof r9 === "number"))) {
          r0 = 0;
          if (!(!(r9 > r0))) {
            r8 = globalThis;
            r8 = H.globalValue("setTimeout");
            r1 = void 0;
            r2 = make32209(r2);
            r2 = Reflect.apply(r8, r1, [r2, r9]);
            r4.timer = r2;
          }
        }
        r4 = r5.send;
        r2 = {t: "req", id: null, method: null, path: null, headers: null, end: true};
        r2.id = r6;
        r8 = r7[1];
        r2.method = r8;
        r8 = r7[2];
        r2.path = r8;
        r8 = r7[3];
        r2.headers = r8;
        r9 = r7[4];
        r1 = void 0;
        if (!(!(r9 === r1))) {
          r7 = {};
        } else {
          r8 = {body: null};
          r8.body = r9;
          r7 = r8;
        }
        r11 = r2;
        r10 = r7;
        r7 = H.spread(r11, r10);
        r2 = Reflect.apply(r4, r5, [r2]);
        r4 = r5.send;
        r2 = {t: "bodyEnd", id: null};
        r2.id = r6;
        r2 = Reflect.apply(r4, r5, [r2]);
        return r1;
      }
      r2 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r11 = "mux disposed";
      r12 = r4;
      r2 = Reflect.construct(r5, [r11]);
      r1 = void 0;
      r2 = H.isObject(r2) ? r2 : r4;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F23592 · cancel
  function make23592(env) {
    return H.capture(function cancel() {
      "use strict";
      return void 0;
    }, env);
  }

  // F23593
  function make23593(env) {
    return H.capture(function fn23593() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[2];
      r3 = r4.streams;
      r2 = r3.has;
      r5 = r1[0];
      r2 = Reflect.apply(r2, r3, [r5]);
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r4.streams;
      r2 = r3.delete;
      r2 = Reflect.apply(r2, r3, [r5]);
      r3 = r4.send;
      r2 = {t: "cancel", id: null};
      r2.id = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = r1[1];
      r2 = r3.onError;
      r1 = "mux stream timeout";
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23594 · cancel
  function make23594(env) {
    return H.capture(function cancel() {
      "use strict";
      const value = env[2];
      const get_cancel = value.cancel;
      const value2 = env[0];
      return Reflect.apply(get_cancel, value, [value2]);
    }, env);
  }

  // F32209
  function make32209(env) {
    return H.capture(function fn32209() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = env.p;
      r4 = r2[5];
      r3 = r4.pending;
      r2 = r3.has;
      r5 = r1[1];
      r2 = Reflect.apply(r2, r3, [r5]);
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r4.pending;
      r2 = r3.delete;
      r2 = Reflect.apply(r2, r3, [r5]);
      r3 = r4.send;
      r2 = {t: "cancel", id: null};
      r2.id = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      r2 = r1[0];
      r1 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r6 = "mux request timeout";
      r7 = r3;
      r1 = Reflect.construct(r4, [r6]);
      r0 = void 0;
      r1 = H.isObject(r1) ? r1 : r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make1759(void 0);
};

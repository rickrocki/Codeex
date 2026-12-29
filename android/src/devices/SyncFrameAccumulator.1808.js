// Metro 1808 · SyncFrameAccumulator
module.exports = function(H) {
  // F1809
  function make1809(env) {
    return H.capture(function module1808(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r2 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r6, r7, [r3, r5, r2]);
      r1 = void 0;
      r3.SYNC_FRAME_CHUNK_CHARS = r1;
      r3.SYNC_PAYLOAD_VERSION = r1;
      r3.SYNC_QR_SCHEME = r1;
      r3.SyncFrameAccumulator = r1;
      r2 = make12609(r4);
      r3.decodeSyncPayload = r2;
      r2 = make12610(r4);
      r3.encodeSyncFrames = r2;
      r2 = make12608(r4);
      r3.encodeSyncPayload = r2;
      r2 = make12611(r4);
      r3.parseSyncFrame = r2;
      r2 = "dshsync://v1";
      r3.SYNC_QR_SCHEME = r2;
      r4[2] = r2;
      r0 = 400;
      r3.SYNC_FRAME_CHUNK_CHARS = r0;
      r4[3] = r0;
      r0 = 1;
      r3.SYNC_PAYLOAD_VERSION = r0;
      r2 = new RegExp("^dshsync:\\/\\/v1\\?i=(\\d+)&n=(\\d+)&d=([A-Za-z0-9_-]*)$", "");
      r4[4] = r2;
      r2 = make12612(r1); r5 = r2.prototype;
      r6 = r5;
      r7 = "progress";
      r5 = make12613(r1);
      H.accessors(r6, r7, r5, r1, false);
      r7 = "reset";
      r5 = make12614(r1);
      H.own(r6, r7, r5, false);
      r5 = "push";
      r4 = make12615(r4);
      H.own(r6, r5, r4, false);
      r3.SyncFrameAccumulator = r2;
      return r1;
    }, env);
  }

  // F12608 · encodeSyncPayload
  function make12608(env) {
    return H.capture(function encodeSyncPayload(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_deflateSync = value4.deflateSync;
      const value5 = value2[0];
      const value6 = value(value5);
      const get_strToU8 = value6.strToU8;
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value7 = Reflect.apply(get_stringify, global_JSON, [arg1]);
      const value8 = get_strToU8(value7);
      const value9 = get_deflateSync(value8);
      const value10 = value2[1];
      const value11 = value(value10);
      const get_bytesToBase64Url = value11.bytesToBase64Url;
      return get_bytesToBase64Url(value9);
    }, env);
  }

  // F12609 · decodeSyncPayload
  function make12609(env) {
    return H.capture(function decodeSyncPayload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.parse;
      r7 = r2[0];
      r2 = r2[1];
      r5 = r2[0];
      r0 = void 0;
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = r5.strFromU8;
      r6 = r2[0];
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6.inflateSync;
      r2 = r2[1];
      r2 = Reflect.apply(r7, r0, [r2]);
      r7 = r2.base64UrlToBytes;
      r2 = arg1;
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r5 = H.globalValue("Array");
          r4 = r5.isArray;
          r3 = r2.devices;
          r3 = Reflect.apply(r4, r5, [r3]);
          if (r3) {
            return r2;
          }
        }
      }
      r3 = H.globalValue("Error");
      r2 = void 0;
      r8 = "bad sync payload";
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F12610 · encodeSyncFrames
  function make12610(env) {
    return H.capture(function encodeSyncFrames(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r9 = arguments[1];
            r1 = void 0;
            if (!(r9 === r1)) { block = 16; continue; }
            r9 = r4[3];
          case 16:
            r3 = H.scope(env);
            r12 = arg1;
            r3[0] = r1;
            r7 = r4[0];
            r5 = r4[1];
            r4 = r5[0];
            r4 = Reflect.apply(r7, r1, [r4]);
            r8 = r4.deflateSync;
            r4 = r5[0];
            r4 = Reflect.apply(r7, r1, [r4]);
            r10 = r4.strToU8;
            r4 = globalThis;
            r11 = H.globalValue("JSON");
            r6 = r11.stringify;
            r6 = Reflect.apply(r6, r11, [r12]);
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = Reflect.apply(r8, r1, [r6]);
            r5 = r5[1];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.bytesToBase64Url;
            r8 = Reflect.apply(r5, r1, [r6]);
            r6 = H.globalValue("Math");
            r5 = r6.max;
            r7 = H.globalValue("Math");
            r4 = r7.floor;
            r4 = Reflect.apply(r4, r7, [r9]);
            r0 = 1;
            r7 = Reflect.apply(r5, r6, [r0, r4]);
            r5 = [];
            r4 = r8.length;
            r0 = 0;
            r1 = r0 < r4;
            r6 = 0;
            if (!r1) { block = 206; continue; }
          case 168:
            r9 = r5.push;
            r10 = r8.slice;
            r4 = r6 + r7;
            r4 = Reflect.apply(r10, r8, [r6, r4]);
            r4 = Reflect.apply(r9, r5, [r4]);
            r6 = r6 + r7;
            r4 = r8.length;
            if (r6 < r4) { block = 168; continue; }
          case 206:
            r4 = r5.length;
            if (!(r4 === r0)) { block = 229; continue; }
            r6 = r5.push;
            r4 = "";
            r4 = Reflect.apply(r6, r5, [r4]);
          case 229:
            r4 = r5.length;
            r3[0] = r4;
            r4 = r5.map;
            r3 = make23819(r3);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F12611 · parseSyncFrame
  function make12611(env) {
    return H.capture(function parseSyncFrame(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r3 = env;
      r6 = r3[4];
      r5 = r6.exec;
      r3 = globalThis;
      r4 = H.globalValue("String");
      r2 = null;
      if (!(!(r7 == r2))) {
        r7 = "";
      }
      r1 = void 0;
      r7 = Reflect.apply(r4, r1, [r7]);
      r4 = r7.trim;
      r4 = Reflect.apply(r4, r7, []);
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r4)) {
        return r2;
      }
      r6 = H.globalValue("Number");
      r5 = r4[1];
      r6 = Reflect.apply(r6, r1, [r5]);
      r7 = H.globalValue("Number");
      r5 = r4[2];
      r5 = Reflect.apply(r7, r1, [r5]);
      r8 = H.globalValue("Number");
      r7 = r8.isInteger;
      r7 = Reflect.apply(r7, r8, [r6]);
      if (r7) {
        r7 = H.globalValue("Number");
        r3 = r7.isInteger;
        r3 = Reflect.apply(r3, r7, [r5]);
        if (r3) {
          r0 = 0;
          if (!(r5 <= r0)) {
            if (!(r6 < r0)) {
              if (!(r6 >= r5)) {
                r3 = {i: null, n: null, d: null};
                r3.i = r6;
                r3.n = r5;
                r4 = r4[3];
                r3.d = r4;
                return r3;
              }
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F12612 · SyncFrameAccumulator
  function make12612(env) {
    return H.capture(function SyncFrameAccumulator() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({total: 0, parts: null}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.parts = value3;
      return value;
    }, env);
  }

  // F12613 · get progress
  function make12613(env) {
    return H.capture(function fn12613() {
      "use strict";
      const value = {received: null, total: null};
      const get_parts = this.parts;
      const get_size = get_parts.size;
      value.received = get_size;
      const get_total = this.total;
      value.total = get_total;
      return value;
    }, env);
  }

  // F12614 · reset
  function make12614(env) {
    return H.capture(function reset() {
      "use strict";
      this.total = 0;
      const get_parts = this.parts;
      const get_clear = get_parts.clear;
      Reflect.apply(get_clear, get_parts, []);
      return void 0;
    }, env);
  }

  // F12615 · push
  function make12615(env) {
    return H.capture(function push(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r11 = arg1;
            r10 = r7[4];
            r9 = r10.exec;
            r6 = globalThis;
            r8 = H.globalValue("String");
            r4 = null;
            if (!(r11 == r4)) { block = 33; continue; }
            r11 = "";
          case 33:
            r3 = void 0;
            r11 = Reflect.apply(r8, r3, [r11]);
            r8 = r11.trim;
            r8 = Reflect.apply(r8, r11, []);
            r9 = Reflect.apply(r9, r10, [r8]);
            r10 = null;
            if (!r9) { block = 194; continue; }
            r11 = H.globalValue("Number");
            r8 = r9[1];
            r12 = Reflect.apply(r11, r3, [r8]);
            r11 = H.globalValue("Number");
            r8 = r9[2];
            r11 = Reflect.apply(r11, r3, [r8]);
            r13 = H.globalValue("Number");
            r8 = r13.isInteger;
            r8 = Reflect.apply(r8, r13, [r12]);
            r10 = null;
            if (!r8) { block = 194; continue; }
            r13 = H.globalValue("Number");
            r8 = r13.isInteger;
            r8 = Reflect.apply(r8, r13, [r11]);
            r10 = null;
            if (!r8) { block = 194; continue; }
            r2 = 0;
            r5 = r11 <= r2;
            r10 = null;
            if (r5) { block = 194; continue; }
            r5 = r12 < r2;
            r10 = null;
            if (r5) { block = 194; continue; }
            r5 = r12 >= r11;
            r10 = null;
            if (r5) { block = 194; continue; }
            r8 = {i: null, n: null, d: null};
            r8.i = r12;
            r8.n = r11;
            r9 = r9[3];
            r8.d = r9;
            r10 = r8;
          case 194:
            if (r10) { block = 209; continue; }
            r8 = {status: "ignore"};
            return r8;
          case 209:
            r9 = this;
            r8 = r9.total;
            r0 = 0;
            if (r8 === r0) { block = 250; continue; }
            r11 = r9.total;
            r8 = r10.n;
            if (r11 === r8) { block = 262; continue; }
            r8 = {status: "ignore"};
            return r8;
          case 250:
            r8 = r10.n;
            r9.total = r8;
          case 262:
            r12 = r9.parts;
            r11 = r12.has;
            r8 = r10.i;
            r8 = Reflect.apply(r11, r12, [r8]);
            if (r8) { block = 656; continue; }
            r13 = r9.parts;
            r12 = r13.set;
            r11 = r10.i;
            r8 = r10.d;
            r8 = Reflect.apply(r12, r13, [r11, r8]);
            r8 = r9.parts;
            r11 = r8.size;
            r8 = r9.total;
            if (r11 >= r8) { block = 384; continue; }
            r8 = {status: "progress", received: null, total: null, index: null};
            r11 = r9.parts;
            r11 = r11.size;
            r8.received = r11;
            r11 = r9.total;
            r8.total = r11;
            r10 = r10.i;
            r8.index = r10;
            return r8;
          case 384:
            r11 = r9.parts;
            r10 = r9.total;
            r5 = r0 < r10;
            r8 = "";
            r2 = 1;
            r0 = 0;
            r13 = r8;
            if (!r5) { block = 452; continue; }
          case 414:
            r12 = r11.get;
            r14 = Reflect.apply(r12, r11, [r0]);
            r1 = r0;
            r12 = r8;
            if (r14 === r3) { block = 627; continue; }
            r8 = r12 + r14;
            r0 = r1 + r2;
            r13 = r8;
            if (r0 < r10) { block = 414; continue; }
          case 452:
            r10 = H.globalValue("JSON");
            r8 = r10.parse;
            r14 = r7[0];
            r7 = r7[1];
            r11 = r7[0];
            r11 = Reflect.apply(r14, r3, [r11]);
            r11 = r11.strFromU8;
            r12 = r7[0];
            r12 = Reflect.apply(r14, r3, [r12]);
            r12 = r12.inflateSync;
            r7 = r7[1];
            r7 = Reflect.apply(r14, r3, [r7]);
            r7 = r7.base64UrlToBytes;
            r7 = Reflect.apply(r7, r3, [r13]);
            r7 = Reflect.apply(r12, r3, [r7]);
            r7 = Reflect.apply(r11, r3, [r7]);
            r8 = Reflect.apply(r8, r10, [r7]);
            if (!r8) { block = 598; continue; }
            if (!(typeof r8 === "object")) { block = 598; continue; }
            r11 = H.globalValue("Array");
            r10 = r11.isArray;
            r7 = r8.devices;
            r7 = Reflect.apply(r10, r11, [r7]);
            if (!r7) { block = 598; continue; }
            r7 = r9.reset;
            r7 = Reflect.apply(r7, r9, []);
            r7 = {status: "done", payload: null};
            r7.payload = r8;
            return r7;
          case 598:
            r9 = H.globalValue("Error");
            r8 = void 0;
            r16 = "bad sync payload";
            r17 = r8;
            r7 = Reflect.construct(r9, [r16]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 627:
            r8 = H.globalValue("Error");
            r7 = void 0;
            r16 = "sync frames incomplete";
            r17 = r7;
            r6 = Reflect.construct(r8, [r16]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 656:
            r6 = {status: "ignore"};
            return r6;
        }
      }
    }, env);
  }

  // F23819
  function make23819(env) {
    return H.capture(function fn23819(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "?i=", arg2, "&n=", value2, "&d=", arg1]);
    }, env);
  }

  return make1809(void 0);
};

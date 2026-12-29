// Metro 1098 · ReactNativeBlobUtilReadStream
module.exports = function(H) {
  // F1099
  function make1099(env) {
    return H.capture(function module1098(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r7 = metroRequire;
      r4[0] = r7;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r3, r6, r5]);
      r1 = void 0;
      r3.default = r1;
      r5 = r2[0];
      r6 = Reflect.apply(r7, r1, [r5]);
      r5 = r6.default;
      r2 = r2[1];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r5, r6, [r2]);
      r4[2] = r2;
      r0 = 12288;
      r4[3] = r0;
      r0 = 10;
      r4[4] = r0;
      r2 = make8209(r4); r5 = r2.prototype;
      r6 = r5;
      r5 = "open";
      r4 = make8210(r4);
      H.own(r6, r5, r4, false);
      r5 = "onData";
      r4 = make8211(r1);
      H.own(r6, r5, r4, false);
      r5 = "onError";
      r4 = make8212(r1);
      H.own(r6, r5, r4, false);
      r5 = "onEnd";
      r4 = make8213(r1);
      H.own(r6, r5, r4, false);
      r3.default = r2;
      return r1;
    }, env);
  }

  // F8209 · ReactNativeBlobUtilReadStream
  function make8209(env) {
    return H.capture(function ReactNativeBlobUtilReadStream(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r2 = new.target;
      r2 = r2.prototype;
      r2 = Object.setPrototypeOf({tick: null}, r2);
      r4 = r3[4];
      r2.tick = r4;
      r6 = arg1;
      if (!(r6)) {
        r5 = globalThis;
        r7 = H.globalValue("Error");
        r5 = "ReactNativeBlobUtil could not open file stream with empty `path`";
        r1 = void 0;
        r5 = Reflect.apply(r7, r1, [r5]);
        throw r5;
      }
      r8 = arg2;
      if (!(r8)) {
        r8 = "utf8";
      }
      r7 = arg3;
      r5 = arg4;
      r2.encoding = r8;
      r2.bufferSize = r7;
      r2.path = r6;
      r1 = false;
      r2.closed = r1;
      r0 = 0;
      if (!(!(r5 > r0))) {
        r4 = r5;
      }
      r2.tick = r4;
      r1 = null;
      r2._onData = r1;
      r2._onEnd = r1;
      r2._onError = r1;
      r3 = r3[2];
      r3 = r3.default;
      r1 = void 0;
      r4 = Reflect.apply(r3, r1, []);
      r3 = "RNFBRS";
      r3 = r3 + r4;
      r2.streamId = r3;
      return r2;
    }, env);
  }

  // F8210 · open
  function make8210(env) {
    return H.capture(function open() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = this;
      r4 = H.scope(env);
      r4[1] = r1;
      r2 = r1.closed;
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      if (!(r2)) {
        r5 = void 0;
        r8 = make21286(r4);
        r9 = r5;
        r2 = Reflect.construct(r3, [r8]);
        r2 = H.isObject(r2) ? r2 : r5;
        r4[0] = r2;
        return r2;
      }
      r4 = env;
      r2 = r3.reject;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[2];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("Error");
      r6 = void 0;
      r8 = "Stream closed";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EBADF";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8211 · onData
  function make8211(env) {
    return H.capture(function onData(arg1) {
      "use strict";
      this._onData = arg1;
      return void 0;
    }, env);
  }

  // F8212 · onError
  function make8212(env) {
    return H.capture(function onError(arg1) {
      "use strict";
      this._onError = arg1;
      return void 0;
    }, env);
  }

  // F8213 · onEnd
  function make8213(env) {
    return H.capture(function onEnd(arg1) {
      "use strict";
      this._onEnd = arg1;
      return void 0;
    }, env);
  }

  // F21286
  function make21286(env) {
    return H.capture(function fn21286(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = H.scope(env);
      r2 = arg1;
      r6[0] = r2;
      r2 = arg2;
      r6[1] = r2;
      r3 = env.p;
      r4 = r3[0];
      r2 = r3[1];
      r5 = r2[3];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r5 = r5.getEventEmitter;
      r9 = Reflect.apply(r5, r1, []);
      r8 = r9.addListener;
      r7 = "ReactNativeBlobUtilFilesystem";
      r5 = make31125(r6);
      r5 = Reflect.apply(r8, r9, [r7, r5]);
      r6[2] = r5;
      r2 = r2[3];
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.requireNativeModule;
      r8 = Reflect.apply(r2, r1, []);
      r7 = r8.readStream;
      r2 = env;
      r2 = r2[1];
      r6 = r2.path;
      r5 = r2.encoding;
      r4 = r2.bufferSize;
      r0 = 0;
      if (!(r4 > r0)) {
        r4 = r3[3];
      } else {
        r4 = r2.bufferSize;
      }
      r11 = r2.tick;
      r10 = r2.streamId;
      r15 = r8;
      r14 = r6;
      r13 = r5;
      r12 = r4;
      r2 = Reflect.apply(r7, r15, [r14, r13, r12, r11, r10]);
      return r1;
    }, env);
  }

  // F31125
  function make31125(env) {
    return H.capture(function fn31125(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r1 = r4;
      if (!(!(typeof r1 === "string"))) {
        r2 = globalThis;
        r3 = H.globalValue("JSON");
        r2 = r3.parse;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      r5 = r1.streamId;
      r2 = env.p;
      r3 = r2[1];
      r4 = r3.streamId;
      if (!(!(r5 === r4))) {
        r6 = r1.event;
        r7 = r1.code;
        r5 = r1.detail;
        r1 = "data";
        if (!(r6 === r1)) {
          r1 = env;
          r8 = r1[2];
          r4 = r8.remove;
          r4 = Reflect.apply(r4, r8, []);
          r0 = true;
          r3.closed = r0;
          r4 = "end";
          if (!(r6 === r4)) {
            r4 = env.p.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[2];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r6 = r4.addCode;
            if (!(r7)) {
              r7 = "EUNSPECIFIED";
            }
            r4 = globalThis;
            r4 = H.globalValue("Error");
            r8 = void 0;
            r11 = r8;
            r10 = r5;
            r4 = Reflect.construct(r4, [r10]);
            r4 = H.isObject(r4) ? r4 : r8;
            r4 = Reflect.apply(r6, r0, [r7, r4]);
            r6 = r3._onError;
            if (r6) {
              r6 = r3._onError;
              r6 = Reflect.apply(r6, r3, [r4]);
              r7 = r2[0];
              r6 = r7.catch;
              r2 = make36240(r0);
              r2 = Reflect.apply(r6, r7, [r2]);
            }
            r2 = r1[1];
            r2 = Reflect.apply(r2, r0, [r4]);
            return r0;
          }
          r2 = r3._onEnd;
          if (r2) {
            r2 = r3._onEnd;
            r2 = Reflect.apply(r2, r3, [r5]);
          }
          r1 = r1[0];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
          return r0;
        }
        r1 = r3._onData;
        if (r1) {
          r2 = r3._onData;
          r6 = r3.encoding;
          r4 = "ascii";
          r1 = r5;
          if (!(!(r6 === r4))) {
            r4 = env.p.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[4];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.toUnsignedBytes;
            r1 = Reflect.apply(r4, r0, [r5]);
          }
          r1 = Reflect.apply(r2, r3, [r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36240
  function make36240(env) {
    return H.capture(function fn36240() {
      "use strict";
      return void 0;
    }, env);
  }

  return make1099(void 0);
};

// Metro 1102 · ReactNativeBlobUtilWriteStream
module.exports = function(H) {
  // F1103
  function make1103(env) {
    return H.capture(function module1102(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.default = r0;
      r1 = make8224(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "write";
      r4 = make8225(r3);
      H.own(r5, r6, r4, false);
      r4 = "close";
      r3 = make8226(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F8224 · ReactNativeBlobUtilWriteStream
  function make8224(env) {
    return H.capture(function ReactNativeBlobUtilWriteStream(arg1, arg2, arg3) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      value.id = arg1;
      value.encoding = arg2;
      value.append = arg3;
      return value;
    }, env);
  }

  // F8225 · write
  function make8225(env) {
    return H.capture(function write(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = this;
      r3 = env;
      r1 = H.scope(null);
      r1[0] = r2;
      r5 = arg1;
      r6 = r2.encoding;
      r4 = "ascii";
      if (!(r6 === r4)) {
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[1];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.requireNativeModule;
        r7 = Reflect.apply(r4, r0, []);
        r6 = r7.writeChunk;
        r4 = r2.id;
        r7 = Reflect.apply(r6, r7, [r4, r5]);
        r6 = r7.then;
        r4 = make21291(r1);
        r4 = Reflect.apply(r6, r7, [r4]);
        return r4;
      }
      r4 = globalThis;
      r7 = H.globalValue("Array");
      r6 = r7.isArray;
      r6 = Reflect.apply(r6, r7, [r5]);
      if (!(r6)) {
        r7 = H.globalValue("Promise");
        r6 = r7.reject;
        r9 = r3[0];
        r8 = r3[1];
        r8 = r8[0];
        r0 = void 0;
        r8 = Reflect.apply(r9, r0, [r8]);
        r9 = r8.addCode;
        r8 = H.globalValue("TypeError");
        r10 = void 0;
        r12 = "ascii input data must be an Array";
        r13 = r10;
        r4 = Reflect.construct(r8, [r12]);
        r8 = "EINVAL";
        r4 = H.isObject(r4) ? r4 : r10;
        r4 = Reflect.apply(r9, r0, [r8, r4]);
        r4 = Reflect.apply(r6, r7, [r4]);
        return r4;
      }
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.requireNativeModule;
      r4 = Reflect.apply(r3, r0, []);
      r3 = r4.writeArrayChunk;
      r2 = r2.id;
      r3 = Reflect.apply(r3, r4, [r2, r5]);
      r2 = r3.then;
      r1 = make21290(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F8226 · close
  function make8226(env) {
    return H.capture(function close() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_closeStream = value5.closeStream;
      const get_id = this.id;
      const value6 = Reflect.apply(get_closeStream, value5, [get_id]);
      const get_then = value6.then;
      const value7 = make21292(void 0);
      return Reflect.apply(get_then, value6, [value7]);
    }, env);
  }

  // F21290
  function make21290(env) {
    return H.capture(function fn21290() {
      "use strict";
      return env[0];
    }, env);
  }

  // F21291
  function make21291(env) {
    return H.capture(function fn21291() {
      "use strict";
      return env[0];
    }, env);
  }

  // F21292
  function make21292(env) {
    return H.capture(function fn21292() {
      "use strict";
      return void 0;
    }, env);
  }

  return make1103(void 0);
};

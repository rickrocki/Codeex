// Metro 690 · Blob
module.exports = function(H) {
  // F691
  function make691(env) {
    return H.capture(function module690(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r2 = make6412(r4);
      r4[3] = r2;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r8, [r3, r6, r2]);
      r1 = void 0;
      r3.Blob = r1;
      r4[4] = r1;
      r2 = make6413(r4); r6 = r2.prototype;
      r7 = r6;
      r8 = "size";
      r6 = make6414(r1);
      H.accessors(r7, r8, r6, r1, false);
      r5 = H.globalValue("Symbol");
      r5 = r5.toStringTag;
      r6 = H.keyOf(r5);
      r5 = make6415(r1);
      r9 = 1;
      r11 = r5;
      r10 = r6;
      r8 = H.nameFunction(r11, r10, r9);
      H.accessors(r7, r6, r5, r1, false);
      r6 = "slice";
      r5 = make6416(r4);
      H.own(r7, r6, r5, false);
      r6 = "arrayBuffer";
      r5 = make6417(r4);
      H.own(r7, r6, r5, false);
      r6 = "text";
      r5 = make6418(r4);
      H.own(r7, r6, r5, false);
      r6 = "__getBytes";
      r5 = make6419(r1);
      H.own(r7, r6, r5, false);
      r4[4] = r2;
      r4[2] = r2;
      r3.Blob = r2;
      return r1;
    }, env);
  }

  // F6412 · toUint8Array
  function make6412(env) {
    return H.capture(function toUint8Array(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = arg1;
      if (!(typeof r3 === "string")) {
        r4 = r2[2];
        r1 = r3 instanceof r4;
        if (!(r1)) {
          r4 = globalThis;
          r6 = H.globalValue("ArrayBuffer");
          r5 = r6.isView;
          r5 = Reflect.apply(r5, r6, [r3]);
          if (!(r5)) {
            r5 = H.globalValue("ArrayBuffer");
            r1 = r3 instanceof r5;
            if (!(r1)) {
              r6 = r2[0];
              r5 = r2[1];
              r5 = r5[1];
              r1 = void 0;
              r5 = Reflect.apply(r6, r1, [r5]);
              r6 = r5.utf8Encode;
              r5 = H.globalValue("String");
              r5 = Reflect.apply(r5, r1, [r3]);
              r5 = Reflect.apply(r6, r1, [r5]);
              return r5;
            }
            r7 = H.globalValue("Uint8Array");
            r5 = r3.slice;
            r0 = 0;
            r11 = Reflect.apply(r5, r3, [r0]);
            r6 = void 0;
            r12 = r6;
            r5 = Reflect.construct(r7, [r11]);
            r5 = H.isObject(r5) ? r5 : r6;
            return r5;
          }
          r6 = H.globalValue("Uint8Array");
          r8 = r3.buffer;
          r7 = r8.slice;
          r5 = r3.byteOffset;
          r9 = r3.byteOffset;
          r4 = r3.byteLength;
          r4 = r9 + r4;
          r11 = Reflect.apply(r7, r8, [r5, r4]);
          r5 = void 0;
          r12 = r5;
          r4 = Reflect.construct(r6, [r11]);
          r4 = H.isObject(r4) ? r4 : r5;
          return r4;
        }
        r4 = r3.__getBytes;
        r4 = Reflect.apply(r4, r3, []);
        return r4;
      }
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.utf8Encode;
      r2 = Reflect.apply(r2, r1, [r3]);
      return r2;
    }, env);
  }

  // F6413 · Blob
  function make6413(env) {
    return H.capture(function Blob() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = new.target;
              r0 = r0.prototype;
              r5 = arguments[0];
              r3 = void 0;
              if (!(r5 === r3)) { block = 20; continue; }
              r5 = [];
            case 20:
              handler = -1;
              r1 = arguments[1];
              if (!(r1 === r3)) { block = 29; continue; }
              r1 = {};
            case 29:
              handler = -1;
              r2 = env;
              r7 = void 0;
              r4 = r5.map;
              r2 = r2[3];
              r8 = Reflect.apply(r4, r5, [r2]);
              r4 = r8.reduce;
              r5 = 0;
              r2 = make20498(r3);
              r12 = Reflect.apply(r4, r8, [r2, r5]);
              r2 = globalThis;
              r4 = H.globalValue("Uint8Array");
              r6 = void 0;
              r13 = r6;
              r4 = Reflect.construct(r4, [r12]);
              r4 = H.isObject(r4) ? r4 : r6;
              r7 = 0;
              r5 = r8;
              r6 = H.begin(r5);
            case 98:
              handler = -1;
              r8 = r5;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r3) { block = 144; continue; }
              handler = 137;
              r10 = r4.set;
              r9 = r7;
              r10 = Reflect.apply(r10, r4, [r8, r9]);
              r8 = r8.length;
              r7 = r9 + r8;
              block = 98; continue;
            case 137:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 144:
              handler = -1;
              r0 = H.objectOf(r0);
              r0.bytes = r4;
              r2 = H.globalValue("String");
              r1 = r1.type;
              r4 = null;
              if (!(r1 == r4)) { block = 174; continue; }
              r1 = "";
            case 174:
              handler = -1;
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.toLowerCase;
              r1 = Reflect.apply(r1, r2, []);
              r0.type = r1;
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

  // F6414 · get size
  function make6414(env) {
    return H.capture(function fn6414() {
      "use strict";
      const get_bytes = this.bytes;
      return get_bytes.byteLength;
    }, env);
  }

  // F6415
  function make6415(env) {
    return H.capture(function fn6415() {
      "use strict";
      return "Blob";
    }, env);
  }

  // F6416 · slice
  function make6416(env) {
    return H.capture(function slice() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arguments[0];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = 0;
      }
      r4 = this;
      r9 = arguments[1];
      if (!(!(r9 === r1))) {
        r9 = r4.size;
      }
      r2 = arguments[2];
      if (!(!(r2 === r1))) {
        r2 = "";
      }
      r5 = r4.size;
      r0 = 0;
      if (!(r3 < r0)) {
        r6 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r6 = Reflect.apply(r6, r7, [r3, r5]);
      } else {
        r7 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r3 = r5 + r3;
        r6 = Reflect.apply(r7, r8, [r3, r0]);
      }
      if (!(r9 < r0)) {
        r3 = globalThis;
        r7 = H.globalValue("Math");
        r3 = r7.min;
        r3 = Reflect.apply(r3, r7, [r9, r5]);
      } else {
        r7 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r5 = r5 + r9;
        r3 = Reflect.apply(r7, r8, [r5, r0]);
      }
      r5 = env;
      r7 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r3 = r3 - r6;
      r3 = Reflect.apply(r7, r8, [r3, r0]);
      r7 = r5[4];
      r5 = {type: null};
      r5.type = r2;
      r2 = void 0;
      r11 = [];
      r12 = void 0;
      r10 = r5;
      r2 = Reflect.construct(r7, [r11, r10]);
      r5 = r4.bytes;
      r4 = r5.slice;
      r3 = r6 + r3;
      r3 = Reflect.apply(r4, r5, [r6, r3]);
      r2.bytes = r3;
      return r2;
    }, env);
  }

  // F6417 · arrayBuffer
  function make6417(env) {
    return H.capture(function arrayBuffer() {
      "use strict";
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_toArrayBuffer = value4.toArrayBuffer;
      const get_bytes = this.bytes;
      const value5 = get_toArrayBuffer(get_bytes);
      return Reflect.apply(get_resolve, global_Promise, [value5]);
    }, env);
  }

  // F6418 · text
  function make6418(env) {
    return H.capture(function text() {
      "use strict";
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_utf8Decode = value4.utf8Decode;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_stripUtf8Bom = value6.stripUtf8Bom;
      const get_bytes = this.bytes;
      const value7 = get_stripUtf8Bom(get_bytes);
      const value8 = get_utf8Decode(value7);
      return Reflect.apply(get_resolve, global_Promise, [value8]);
    }, env);
  }

  // F6419 · __getBytes
  function make6419(env) {
    return H.capture(function __getBytes() {
      "use strict";
      return this.bytes;
    }, env);
  }

  // F20498
  function make20498(env) {
    return H.capture(function fn20498(arg1, arg2) {
      "use strict";
      const get_length = arg2.length;
      return arg1 + get_length;
    }, env);
  }

  return make691(void 0);
};

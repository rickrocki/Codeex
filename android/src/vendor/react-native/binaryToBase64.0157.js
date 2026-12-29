// Metro 157 · binaryToBase64
module.exports = function(H) {
  // F158
  function make158(env) {
    return H.capture(function module157(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make4276(scope);
      return void 0;
    }, env);
  }

  // F4276 · binaryToBase64
  function make4276(env) {
    return H.capture(function binaryToBase64(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arg1;
      r2 = globalThis;
      r1 = H.globalValue("ArrayBuffer");
      r0 = r5 instanceof r1;
      r3 = r5;
      if (r0) {
        r1 = H.globalValue("Uint8Array");
        r4 = void 0;
        r13 = r4;
        r12 = r5;
        r1 = Reflect.construct(r1, [r12]);
        r3 = H.isObject(r1) ? r1 : r4;
      }
      r1 = env;
      r4 = H.globalValue("Uint8Array");
      r0 = r3 instanceof r4;
      if (!(r0)) {
        r5 = H.globalValue("ArrayBuffer");
        r4 = r5.isView;
        r4 = Reflect.apply(r4, r5, [r3]);
        if (!(r4)) {
          r6 = H.globalValue("Error");
          r5 = void 0;
          r12 = "data must be ArrayBuffer or typed array";
          r13 = r5;
          r4 = Reflect.construct(r6, [r12]);
          r4 = H.isObject(r4) ? r4 : r5;
          throw r4;
        }
        r9 = r3.buffer;
        r11 = r3.byteOffset;
        r10 = r3.byteLength;
        r5 = r1[0];
        r4 = r1[1];
        r4 = r4[0];
        r0 = void 0;
        r5 = Reflect.apply(r5, r0, [r4]);
        r4 = r5.fromByteArray;
        r2 = H.globalValue("Uint8Array");
        r6 = void 0;
        r13 = r6;
        r12 = r9;
        r2 = Reflect.construct(r2, [r12, r11, r10]);
        r2 = H.isObject(r2) ? r2 : r6;
        r2 = Reflect.apply(r4, r5, [r2]);
        return r2;
      }
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r1 = r2.fromByteArray;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  return make158(void 0);
};

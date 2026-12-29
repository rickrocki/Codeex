// Metro 1513 · canDecodeQrImage
module.exports = function(H) {
  // F1514
  function make1514(env) {
    return H.capture(function module1513(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make10943(scope);
      scope[6] = make10944(scope);
      scope[7] = make10947(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canDecodeQrImage = make10945(scope);
      exports.decodeQrImage = make10946(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = {qr_bad_data: "nativeErr.qr.unreadable", qr_bad_image: "nativeErr.qr.unreadable", qr_detect_failed: "nativeErr.qr.unreadable"};
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F10943 · throwLocalizedNativeError
  function make10943(env) {
    return H.capture(function throwLocalizedNativeError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r2 = r5[0];
      r1 = r5[1];
      r3 = r1[3];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r3 = r3.nativeErrorCode;
      r6 = Reflect.apply(r3, r0, [r4]);
      r3 = void 0;
      if (!(!(typeof r6 === "string"))) {
        r5 = r5[4];
        r3 = r5[r6];
      }
      if (!(r3)) {
        throw r4;
      }
      r1 = r1[3];
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.LocalizedError;
      r2 = void 0;
      r8 = r2;
      r7 = r3;
      r1 = Reflect.construct(r1, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F10944 · qrNative
  function make10944(env) {
    return H.capture(function qrNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHQRCode;
    }, env);
  }

  // F10945 · canDecodeQrImage
  function make10945(env) {
    return H.capture(function canDecodeQrImage() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHQRCode;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.decodeQrImage;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F10946 · decodeQrImage
  function make10946(env) {
    return H.capture(function decodeQrImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10947 · _decodeQrImage
  function make10947(env) {
    return H.capture(function _decodeQrImage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22843(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F22843
  function make22843(env) {
    return H.capture(function fn22843(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31812(scope));
    }, env);
  }

  // F31812 · ?anon_0_
  function make31812(env) {
    return H.capture(function fn31812(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 503; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "nativeErr.qr.unsupported";
              r9 = env.p;
              if (r13 === r7) { block = 469; continue; }
            case 53:
              handler = 434;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[5];
              if (r12 === r13) { block = 260; continue; }
              if (r5 === r13) { block = 164; continue; }
              if (r3 === r5) { block = 155; continue; }
              if (r3 === r4) { block = 132; continue; }
              r13 = r1[1];
              r14 = r0.trim;
              r14 = Reflect.apply(r14, r0, []);
              r13[0] = r14;
              r14 = r13[0];
              if (r14) { block = 109; continue; }
              r14 = null;
            case 109:
              handler = 434;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 132:
              handler = 434;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 155:
              handler = 434;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 164:
              handler = 434;
              r13 = r1[1];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r12;
              r13[1] = r14;
              r14 = r13[1];
              if (!r14) { block = 202; continue; }
              r14 = r13[1];
              if (typeof r14 === "object") { block = 221; continue; }
            case 202:
              handler = 434;
              r14 = globalThis;
              r15 = H.globalValue("String");
              r14 = r13[1];
              r14 = Reflect.apply(r15, r11, [r14]);
              block = 239; continue;
            case 221:
              handler = 434;
              r14 = r13[1];
              r14 = r14.code;
              r13 = r13[1];
              r13 = r13.message;
            case 239:
              handler = 434;
              r13 = r1[1];
              r14 = r1[2];
              r14 = r14[5];
              r13 = r13[1];
              r13 = Reflect.apply(r14, r11, [r13]);
            case 260:
              handler = 434;
              if (r3 === r5) { block = 425; continue; }
              if (r3 === r4) { block = 406; continue; }
              r1[2] = r9;
              r13 = H.scope(null);
              r1[1] = r13;
              r15 = r1[0];
              r13[0] = r11;
              r13 = r9[6];
              r14 = Reflect.apply(r13, r11, []);
              if (!r14) { block = 363; continue; }
              r13 = r14.decodeQrImage;
              if (!(typeof r13 === "function")) { block = 363; continue; }
              r1[4] = r5;
              r13 = r14.decodeQrImage;
              r14 = Reflect.apply(r13, r14, [r15]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 363:
              handler = 434;
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r11, [r13]);
              r13 = r13.LocalizedError;
              r14 = void 0;
              r17 = r14;
              r16 = r10;
              r13 = Reflect.construct(r13, [r16]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 406:
              handler = 434;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 425:
              handler = 434;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 434:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 460; continue; }
              r1[5] = r5;
              block = 53; continue;
            case 460:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 469:
              handler = -1;
              if (r3 === r5) { block = 501; continue; }
              if (r3 === r4) { block = 489; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 489:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 501:
              handler = -1;
              throw r0;
            case 503:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1514(void 0);
};

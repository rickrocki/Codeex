// Metro 1511 · QrScanCancelledError
module.exports = function(H) {
  // F1512
  function make1512(env) {
    return H.capture(function module1511(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make10935(scope);
      scope[7] = make10938(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.QR_SCAN_CANCELLED = void 0;
      exports.QrScanCancelledError = void 0;
      exports.canNativeScan = make10936(scope);
      exports.scanQrCode = make10937(scope);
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
      exports.QR_SCAN_CANCELLED = "qr_cancelled";
      scope[4] = "qr_cancelled";
      const global_Error = H.globalValue("Error");
      const value6 = H.derived(make10939(scope), global_Error);
      scope[8] = value6;
      scope[6] = value6;
      exports.QrScanCancelledError = value6;
      return void 0;
    }, env);
  }

  // F10935 · scanNative
  function make10935(env) {
    return H.capture(function scanNative() {
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHQrScan;
    }, env);
  }

  // F10936 · canNativeScan
  function make10936(env) {
    return H.capture(function canNativeScan() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r1 = r1.NativeModules;
      r2 = r1.DSHQrScan;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.scan;
      }
      r0 = typeof r1 === "function";
      return r0;
    }, env);
  }

  // F10937 · scanQrCode
  function make10937(env) {
    return H.capture(function scanQrCode(arg1) {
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

  // F10938 · _scanQrCode
  function make10938(env) {
    return H.capture(function _scanQrCode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22841(r4);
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

  // F10939 · QrScanCancelledError
  function make10939(env) {
    return H.capture(function QrScanCancelledError() {
      "use strict";
      const get_target = new.target;
      const value = env[8];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, ["qr_cancelled"], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "QrScanCancelledError";
      return value4;
    }, env);
  }

  // F22841
  function make22841(env) {
    return H.capture(function fn22841(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make31810(scope));
    }, env);
  }

  // F31810 · ?anon_0_
  function make31810(env) {
    return H.capture(function fn31810(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 565; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "nativeErr.qr.unsupported";
              r9 = env.p;
              r8 = "devices.scan.noCode";
              if (r13 === r7) { block = 531; continue; }
            case 59:
              handler = 496;
              r2 = r4;
              r1[6] = r4;
              r13 = r1[5];
              if (r12 === r13) { block = 322; continue; }
              if (r5 === r13) { block = 229; continue; }
              if (r3 === r5) { block = 220; continue; }
              if (r3 === r4) { block = 197; continue; }
              r13 = r1[1];
              r14 = r0.trim;
              r14 = Reflect.apply(r14, r0, []);
              r13[0] = r14;
              r13 = r13[0];
              if (r13) { block = 166; continue; }
              r13 = r1[2];
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r11, [r13]);
              r13 = r13.LocalizedError;
              r14 = void 0;
              r18 = r14;
              r17 = r8;
              r13 = Reflect.construct(r13, [r17]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 166:
              handler = 496;
              r13 = r1[1];
              r14 = r13[0];
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 197:
              handler = 496;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 220:
              handler = 496;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 229:
              handler = 496;
              r14 = r1[1];
              r13 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r12;
              r14[1] = r15;
              r16 = r13[0];
              r15 = r13[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r11, [r15]);
              r15 = r15.nativeErrorCode;
              r14 = r14[1];
              r14 = Reflect.apply(r15, r11, [r14]);
              r13 = r13[4];
              if (r14 === r13) { block = 302; continue; }
              r13 = r1[1];
              r13 = r13[1];
              throw r13;
            case 302:
              handler = 496;
              r13 = r1[2];
              r13 = r13[6];
              r14 = void 0;
              r18 = void 0;
              r13 = Reflect.construct(r13, []);
              throw r13;
            case 322:
              handler = 496;
              if (r3 === r5) { block = 487; continue; }
              if (r3 === r4) { block = 468; continue; }
              r1[2] = r9;
              r13 = H.scope(null);
              r1[1] = r13;
              r15 = r1[0];
              r13[0] = r11;
              r13 = r9[5];
              r14 = Reflect.apply(r13, r11, []);
              if (!r14) { block = 425; continue; }
              r13 = r14.scan;
              if (!(typeof r13 === "function")) { block = 425; continue; }
              r1[4] = r5;
              r13 = r14.scan;
              r14 = Reflect.apply(r13, r14, [r15]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 425:
              handler = 496;
              r14 = r9[0];
              r13 = r9[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r11, [r13]);
              r13 = r13.LocalizedError;
              r14 = void 0;
              r18 = r14;
              r17 = r10;
              r13 = Reflect.construct(r13, [r17]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 468:
              handler = 496;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 487:
              handler = 496;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 496:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 522; continue; }
              r1[5] = r5;
              block = 59; continue;
            case 522:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 531:
              handler = -1;
              if (r3 === r5) { block = 563; continue; }
              if (r3 === r4) { block = 551; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 551:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 563:
              handler = -1;
              throw r0;
            case 565:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1512(void 0);
};

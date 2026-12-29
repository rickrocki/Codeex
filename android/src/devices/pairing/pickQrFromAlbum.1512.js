// Metro 1512 · pickQrFromAlbum
module.exports = function(H) {
  // F1513
  function make1513(env) {
    return H.capture(function module1512(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make10940(void 0);
      scope[5] = make10942(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pickQrFromAlbum = make10941(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[4] = 2048;
      return void 0;
    }, env);
  }

  // F10940 · failed
  function make10940(env) {
    return H.capture(function failed(arg1, arg2) {
      const value = {status: "failed", message: null, stage: null, at: null};
      value.message = arg2;
      value.stage = arg1;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value.at = value2;
      return value;
    }, env);
  }

  // F10941 · pickQrFromAlbum
  function make10941(env) {
    return H.capture(function pickQrFromAlbum() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F10942 · _pickQrFromAlbum
  function make10942(env) {
    return H.capture(function _pickQrFromAlbum() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22842(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F22842
  function make22842(env) {
    return H.capture(function fn22842() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31811(scope));
    }, env);
  }

  // F31811 · ?anon_0_
  function make31811(env) {
    return H.capture(function fn31811() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1151; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = "";
              r19 = void 0;
              r18 = "devices.scan.albumUnsupported";
              r17 = "capability";
              r16 = env.p;
              r15 = "devices.scan.albumOpenFailed";
              r14 = "picker";
              r13 = 4;
              r12 = "devices.scan.albumUnreadable";
              r11 = "read";
              r10 = null;
              r9 = "devices.scan.albumNoCode";
              r8 = "decode";
              if (r6 === r7) { block = 1117; continue; }
            case 90:
              handler = 1076;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r21 === r6) { block = 853; continue; }
              if (r5 === r6) { block = 789; continue; }
              if (r4 === r6) { block = 356; continue; }
              if (r7 === r6) { block = 292; continue; }
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 260; continue; }
              r6 = r1[1];
              r6[2] = r0;
              r22 = r6[2];
              if (r22) { block = 219; continue; }
              r22 = r1[2];
              r23 = r22[3];
              r24 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r24, r19, [r22]);
              r22 = r22.t;
              r22 = Reflect.apply(r22, r19, [r9]);
              r23 = Reflect.apply(r23, r19, [r8, r22]);
              r1[3] = r21;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 219:
              handler = 1076;
              r22 = {status: "ok", value: null};
              r6 = r6[2];
              r22.value = r6;
              r1[3] = r21;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 260:
              handler = 1076;
              r1[3] = r21;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 283:
              handler = 1076;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 292:
              handler = 1076;
              r6 = r1[2];
              r1[3] = r21;
              r22 = r6[3];
              r23 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r23, r19, [r6]);
              r6 = r6.t;
              r6 = Reflect.apply(r6, r19, [r12]);
              r22 = Reflect.apply(r22, r19, [r11, r6]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 356:
              handler = 1076;
              if (r3 === r5) { block = 780; continue; }
              if (r3 === r4) { block = 757; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r22 = r6[1];
              if (r22) { block = 418; continue; }
              r1[3] = r21;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {status: "cancel"};
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 418:
              handler = 1076;
              r6 = r6[1];
              r6 = r6.didCancel;
              if (r6) { block = 724; continue; }
              r6 = r1[1];
              r6 = r6[1];
              r22 = r6.errorCode;
              r6 = r1[1];
              r6 = r6[1];
              if (r22) { block = 654; continue; }
              r23 = r6.assets;
              r24 = r23 == r10;
              r22 = void 0;
              if (r24) { block = 496; continue; }
              r23 = r23[0];
              r24 = r23 == r10;
              r22 = void 0;
              if (r24) { block = 496; continue; }
              r22 = r23.base64;
            case 496:
              handler = 1076;
              r1[0] = r22;
              if (!(r22 == r10)) { block = 508; continue; }
              r1[0] = r20;
            case 508:
              handler = 1076;
              r22 = r1[1];
              r23 = r1[0];
              r22[0] = r23;
              r1[3] = r21;
              r24 = r22[0];
              r23 = r1[2];
              if (r24) { block = 591; continue; }
              r25 = r23[3];
              r26 = r23[0];
              r24 = r23[1];
              r24 = r24[3];
              r24 = Reflect.apply(r26, r19, [r24]);
              r24 = r24.t;
              r24 = Reflect.apply(r24, r19, [r12]);
              r25 = Reflect.apply(r25, r19, [r11, r24]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 591:
              handler = 1076;
              r1[3] = r4;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[2];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.decodeQrImage;
              r22 = r22[0];
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[4] = r13;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 654:
              handler = 1076;
              r6 = r6.errorMessage;
              r6 = r1[2];
              r22 = r6[3];
              r23 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r23, r19, [r6]);
              r6 = r6.t;
              r6 = Reflect.apply(r6, r19, [r15]);
              r22 = Reflect.apply(r22, r19, [r14, r6]);
              r1[3] = r21;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 724:
              handler = 1076;
              r1[3] = r21;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {status: "cancel"};
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 757:
              handler = 1076;
              r1[3] = r21;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 780:
              handler = 1076;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 789:
              handler = 1076;
              r6 = r1[2];
              r1[3] = r21;
              r22 = r6[3];
              r23 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r23, r19, [r6]);
              r6 = r6.t;
              r6 = Reflect.apply(r6, r19, [r15]);
              r22 = Reflect.apply(r22, r19, [r14, r6]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r22;
              return r6;
            case 853:
              handler = 1076;
              if (r3 === r5) { block = 1067; continue; }
              if (r3 === r4) { block = 1048; continue; }
              r1[2] = r16;
              r6 = H.scope(r16);
              r1[1] = r6;
              r6[0] = r19;
              r6[1] = r19;
              r6[2] = r19;
              r23 = r16[0];
              r22 = r16[1];
              r22 = r22[2];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.canDecodeQrImage;
              r22 = Reflect.apply(r22, r19, []);
              if (r22) { block = 980; continue; }
              r23 = r16[3];
              r24 = r16[0];
              r22 = r16[1];
              r22 = r22[3];
              r22 = Reflect.apply(r24, r19, [r22]);
              r22 = r22.t;
              r22 = Reflect.apply(r22, r19, [r18]);
              r23 = Reflect.apply(r23, r19, [r17, r22]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 980:
              handler = 1076;
              r6[0] = r20;
              r1[3] = r5;
              r22 = r16[0];
              r6 = r16[1];
              r6 = r6[4];
              r6 = Reflect.apply(r22, r19, [r6]);
              r22 = r6.withImagePickerLock;
              r6 = make36574(r16);
              r22 = Reflect.apply(r22, r19, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r22;
              return r6;
            case 1048:
              handler = 1076;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1067:
              handler = 1076;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1076:
              handler = -1;
              r6 = caught;
              r22 = r1[3];
              if (r21 === r22) { block = 1108; continue; }
              if (r5 === r22) { block = 1099; continue; }
              r1[4] = r7;
              block = 90; continue;
            case 1099:
              handler = -1;
              r1[4] = r5;
              block = 90; continue;
            case 1108:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1117:
              handler = -1;
              if (r3 === r5) { block = 1149; continue; }
              if (r3 === r4) { block = 1137; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1137:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1149:
              handler = -1;
              throw r0;
            case 1151:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36574
  function make36574(env) {
    return H.capture(function fn36574() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_launchImageLibrary = value4.launchImageLibrary;
      const value5 = {mediaType: "photo", selectionLimit: 1, includeBase64: true, quality: 0.8, maxWidth: null, maxHeight: null};
      const value6 = env[4];
      value5.maxWidth = value6;
      value5.maxHeight = value6;
      return get_launchImageLibrary(value5);
    }, env);
  }

  return make1513(void 0);
};

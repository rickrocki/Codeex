// Metro 2577 · ensureCameraPermission
module.exports = function(H) {
  // F2578
  function make2578(env) {
    return H.capture(function module2577(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17523(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ensureCameraPermission = make17522(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      return void 0;
    }, env);
  }

  // F17522 · ensureCameraPermission
  function make17522(env) {
    return H.capture(function ensureCameraPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F17523 · _ensureCameraPermission
  function make17523(env) {
    return H.capture(function _ensureCameraPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27909(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F27909
  function make27909(env) {
    return H.capture(function fn27909() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make34535(scope));
    }, env);
  }

  // F34535 · ?anon_0_
  function make34535(env) {
    return H.capture(function fn34535() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 681; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 644; continue; }
              handler = 633;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 383; continue; }
              r5 = 1;
              if (r5 === r7) { block = 252; continue; }
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 224; continue; }
              r7 = r1[2];
              r7[2] = r0;
              r8 = r7[2];
              r11 = r7[0];
              r10 = null;
              r12 = r11 == r10;
              r9 = void 0;
              r7 = void 0;
              if (r12) { block = 133; continue; }
              r11 = r11.RESULTS;
              r12 = r11 == r10;
              r7 = void 0;
              if (r12) { block = 133; continue; }
              r7 = r11.GRANTED;
            case 133:
              handler = 633;
              r1[1] = r7;
              if (!(r7 == r10)) { block = 149; continue; }
              r7 = "granted";
              r1[1] = r7;
            case 149:
              handler = 633;
              r7 = r1[1];
              if (!(r8 === r7)) { block = 176; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 176:
              handler = 633;
              r7 = r1[3];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r8, r9, [r7]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r14 = "nativeErr.camera.noPermission";
              r15 = r8;
              r7 = Reflect.construct(r9, [r14]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 224:
              handler = 633;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 243:
              handler = 633;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 252:
              handler = 633;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 355; continue; }
              if (r0) { block = 336; continue; }
              r7 = r1[2];
              r10 = r7[0];
              r8 = null;
              r9 = r10 == r8;
              r7 = void 0;
              if (r9) { block = 309; continue; }
              r9 = r10.request;
              r8 = r9 == r8;
              r7 = void 0;
              if (r8) { block = 309; continue; }
              r8 = r1[2];
              r8 = r8[1];
              r7 = Reflect.apply(r9, r10, [r8]);
            case 309:
              handler = 633;
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 336:
              handler = 633;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 355:
              handler = 633;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 374:
              handler = 633;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 383:
              handler = 633;
              r5 = 1;
              if (r3 === r5) { block = 624; continue; }
              if (r3 === r4) { block = 605; continue; }
              r8 = env.p;
              r1[3] = r8;
              r7 = H.scope(null);
              r1[2] = r7;
              r12 = void 0;
              r7[0] = r12;
              r7[1] = r12;
              r7[2] = r12;
              r8 = r8[3];
              r9 = r8.Platform;
              r11 = null;
              r13 = r9 == r11;
              r10 = void 0;
              if (r13) { block = 458; continue; }
              r10 = r9.OS;
            case 458:
              handler = 633;
              r9 = "android";
              if (!(r10 === r9)) { block = 586; continue; }
              r10 = r8.PermissionsAndroid;
              r7[0] = r10;
              r9 = r10 == r11;
              r8 = void 0;
              if (r9) { block = 506; continue; }
              r9 = r10.PERMISSIONS;
              r13 = r9 == r11;
              r8 = void 0;
              if (r13) { block = 506; continue; }
              r8 = r9.CAMERA;
            case 506:
              handler = 633;
              r1[0] = r8;
              if (!(r8 == r11)) { block = 522; continue; }
              r8 = "android.permission.CAMERA";
              r1[0] = r8;
            case 522:
              handler = 633;
              r9 = r1[0];
              r7[1] = r9;
              r8 = r10 == r11;
              r7 = void 0;
              if (r8) { block = 559; continue; }
              r8 = r10.check;
              r11 = r8 == r11;
              r7 = void 0;
              if (r11) { block = 559; continue; }
              r7 = Reflect.apply(r8, r10, [r9]);
            case 559:
              handler = 633;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 586:
              handler = 633;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 605:
              handler = 633;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 624:
              handler = 633;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 633:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 644:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 679; continue; }
              if (r3 === r4) { block = 667; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 667:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 679:
              handler = -1;
              throw r0;
            case 681:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2578(void 0);
};

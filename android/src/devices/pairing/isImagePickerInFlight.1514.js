// Metro 1514 · isImagePickerInFlight
module.exports = function(H) {
  // F1515
  function make1515(env) {
    return H.capture(function module1514(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make10949(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isImagePickerInFlight = make10950(scope);
      exports.withImagePickerLock = make10948(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      scope[1] = false;
      return void 0;
    }, env);
  }

  // F10948 · withImagePickerLock
  function make10948(env) {
    return H.capture(function withImagePickerLock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[2];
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

  // F10949 · _withImagePickerLock
  function make10949(env) {
    return H.capture(function _withImagePickerLock() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22844(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[2] = r2;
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

  // F10950 · isImagePickerInFlight
  function make10950(env) {
    return H.capture(function isImagePickerInFlight() {
      return env[1];
    }, env);
  }

  // F22844
  function make22844(env) {
    return H.capture(function fn22844(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make31813(scope));
    }, env);
  }

  // F31813 · ?anon_0_
  function make31813(env) {
    return H.capture(function fn31813(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 346; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = true;
              r10 = void 0;
              r9 = env.p;
              r8 = false;
              if (r13 === r7) { block = 312; continue; }
            case 53:
              handler = 277;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[2];
              if (r12 === r13) { block = 172; continue; }
              if (r5 === r13) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 111; continue; }
              r1[4] = r12;
              r13 = r1[1];
              r13[1] = r8;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 111:
              handler = 277;
              r1[4] = r12;
              r13 = r1[1];
              r13[1] = r8;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 142:
              handler = 277;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 151:
              handler = 277;
              r14 = r1[1];
              r13 = r1[3];
              r6 = r13;
              r1[4] = r12;
              r14[1] = r8;
              throw r13;
            case 172:
              handler = 277;
              if (r3 === r5) { block = 268; continue; }
              if (r3 === r4) { block = 249; continue; }
              r1[1] = r9;
              r13 = r1[0];
              r14 = r9[1];
              if (r14) { block = 234; continue; }
              r9[1] = r11;
              r1[4] = r5;
              r14 = Reflect.apply(r13, r10, []);
              r1[2] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 234:
              handler = 277;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              return r13;
            case 249:
              handler = 277;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 268:
              handler = 277;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 277:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 303; continue; }
              r1[2] = r5;
              block = 53; continue;
            case 303:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 312:
              handler = -1;
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 332; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 332:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 344:
              handler = -1;
              throw r0;
            case 346:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1515(void 0);
};

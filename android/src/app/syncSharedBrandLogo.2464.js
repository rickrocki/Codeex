// Metro 2464 · syncSharedBrandLogo
module.exports = function(H) {
  // F2465
  function make2465(env) {
    return H.capture(function module2464(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make16995(scope);
      scope[4] = make16997(scope);
      scope[5] = make16999(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SHARED_LOGO_MODULE = void 0;
      exports.syncSharedBrandLogo = make16996(scope);
      exports.syncSharedCardLogo = make16998(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      exports.SHARED_LOGO_MODULE = "DSHSharedBrand";
      scope[2] = "DSHSharedBrand";
      return void 0;
    }, env);
  }

  // F16995 · bridge
  function make16995(env) {
    return H.capture(function bridge() {
      var r0, r1, r2, r3;
      r1 = env;
      r2 = r1[1];
      r2 = r2.NativeModules;
      r1 = r1[2];
      r2 = r2[r1];
      r1 = null;
      if (r2) {
        r3 = r2.mirrorLogo;
        r1 = null;
        if (!(!(typeof r3 === "function"))) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F16996 · syncSharedBrandLogo
  function make16996(env) {
    return H.capture(function syncSharedBrandLogo(arg1) {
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

  // F16997 · _syncSharedBrandLogo
  function make16997(env) {
    return H.capture(function _syncSharedBrandLogo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make27402(r4);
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

  // F16998 · syncSharedCardLogo
  function make16998(env) {
    return H.capture(function syncSharedCardLogo(arg1) {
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

  // F16999 · _syncSharedCardLogo
  function make16999(env) {
    return H.capture(function _syncSharedCardLogo() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make27403(r4);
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

  // F27402
  function make27402(env) {
    return H.capture(function fn27402(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make34270(scope));
    }, env);
  }

  // F27403
  function make27403(env) {
    return H.capture(function fn27403(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make34271(scope));
    }, env);
  }

  // F34270 · ?anon_0_
  function make34270(env) {
    return H.capture(function fn34270(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 423; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = null;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 389; continue; }
            case 51:
              handler = 361;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 183; continue; }
              if (r5 === r6) { block = 160; continue; }
              if (r4 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (!(r3 === r4)) { block = 122; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 361;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 114:
              handler = 361;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 128; continue; }
            case 122:
              handler = 361;
              r1[3] = r11;
              block = 164; continue;
            case 128:
              handler = 361;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 151:
              handler = 361;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 160:
              handler = 361;
              r1[3] = r11;
            case 164:
              handler = 361;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 183:
              handler = 361;
              if (r3 === r5) { block = 352; continue; }
              if (r3 === r4) { block = 333; continue; }
              r14 = r1[0];
              r6 = r8[3];
              r13 = Reflect.apply(r6, r9, []);
              if (r13) { block = 231; continue; }
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 231:
              handler = 361;
              r1[3] = r5;
              if (r14) { block = 286; continue; }
              r6 = r13.clearLogo;
              r15 = r6 == r10;
              r12 = void 0;
              if (r15) { block = 259; continue; }
              r12 = Reflect.apply(r6, r13, []);
            case 259:
              handler = 361;
              r1[2] = r7;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 286:
              handler = 361;
              r6 = r13.mirrorLogo;
              r15 = r6 == r10;
              r12 = void 0;
              if (r15) { block = 306; continue; }
              r12 = Reflect.apply(r6, r13, [r14]);
            case 306:
              handler = 361;
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 333:
              handler = 361;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 352:
              handler = 361;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 361:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 380; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 380:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 389:
              handler = -1;
              if (r3 === r5) { block = 421; continue; }
              if (r3 === r4) { block = 409; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 409:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 421:
              handler = -1;
              throw r0;
            case 423:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F34271 · ?anon_0_
  function make34271(env) {
    return H.capture(function fn34271(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 428; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = null;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 394; continue; }
            case 51:
              handler = 366;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 183; continue; }
              if (r5 === r6) { block = 160; continue; }
              if (r4 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (!(r3 === r4)) { block = 122; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 366;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 114:
              handler = 366;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 128; continue; }
            case 122:
              handler = 366;
              r1[3] = r11;
              block = 164; continue;
            case 128:
              handler = 366;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 151:
              handler = 366;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 160:
              handler = 366;
              r1[3] = r11;
            case 164:
              handler = 366;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 183:
              handler = 366;
              if (r3 === r5) { block = 357; continue; }
              if (r3 === r4) { block = 338; continue; }
              r13 = r1[0];
              r6 = r8[3];
              r12 = Reflect.apply(r6, r9, []);
              if (!r12) { block = 319; continue; }
              r6 = r12.mirrorCardLogo;
              if (!(typeof r6 === "function")) { block = 319; continue; }
              r1[3] = r5;
              if (r13) { block = 281; continue; }
              r6 = r12.clearCardLogo;
              r15 = r6 == r10;
              r14 = void 0;
              if (r15) { block = 254; continue; }
              r14 = Reflect.apply(r6, r12, []);
            case 254:
              handler = 366;
              r1[2] = r7;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 281:
              handler = 366;
              r6 = r12.mirrorCardLogo;
              r12 = Reflect.apply(r6, r12, [r13]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 319:
              handler = 366;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 338:
              handler = 366;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 357:
              handler = 366;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 366:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 385; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 385:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 394:
              handler = -1;
              if (r3 === r5) { block = 426; continue; }
              if (r3 === r4) { block = 414; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 414:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 426:
              handler = -1;
              throw r0;
            case 428:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make2465(void 0);
};

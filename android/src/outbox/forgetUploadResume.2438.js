// Metro 2438 · forgetUploadResume
module.exports = function(H) {
  // F2439
  function make2439(env) {
    return H.capture(function module2438(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make16857(scope);
      scope[9] = make16858(scope);
      scope[10] = make16859(scope);
      scope[11] = make16860(scope);
      scope[12] = make16862(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.forgetUploadResume = make16864(scope);
      exports.loadUploadResume = make16861(scope);
      exports.saveUploadResume = make16863(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "dsh.upload-resume.v1";
      const value8 = {};
      scope[5] = value8;
      scope[6] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value9 = Reflect.apply(get_resolve, global_Promise, []);
      scope[7] = value9;
      return void 0;
    }, env);
  }

  // F16857 · load
  function make16857(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F16858 · _load
  function make16858(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27308(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F16859 · persist
  function make16859(env) {
    return H.capture(function persist(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F16860 · _persist
  function make16860(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27309(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F16861 · loadUploadResume
  function make16861(env) {
    return H.capture(function loadUploadResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F16862 · _loadUploadResume
  function make16862(env) {
    return H.capture(function _loadUploadResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27310(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F16863 · saveUploadResume
  function make16863(env) {
    return H.capture(function saveUploadResume(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_default = value.default;
      const value2 = make27311(scope);
      const value3 = get_default(value2);
      const value4 = env[7];
      const get_then = value4.then;
      const value5 = Reflect.apply(get_then, value4, [value3, value3]);
      const get_then2 = value5.then;
      const value6 = make27307(void 0);
      const value7 = make27306(void 0);
      const value8 = Reflect.apply(get_then2, value5, [value7, value6]);
      env[7] = value8;
      return value5;
    }, env);
  }

  // F16864 · forgetUploadResume
  function make16864(env) {
    return H.capture(function forgetUploadResume(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_default = value.default;
      const value2 = make27312(scope);
      const value3 = get_default(value2);
      const value4 = env[7];
      const get_then = value4.then;
      const value5 = Reflect.apply(get_then, value4, [value3, value3]);
      const get_then2 = value5.then;
      const value6 = make27307(void 0);
      const value7 = make27306(void 0);
      const value8 = Reflect.apply(get_then2, value5, [value7, value6]);
      env[7] = value8;
      return value5;
    }, env);
  }

  // F27306
  function make27306(env) {
    return H.capture(function fn27306() {
      return void 0;
    }, env);
  }

  // F27307
  function make27307(env) {
    return H.capture(function fn27307() {
      return void 0;
    }, env);
  }

  // F27308
  function make27308(env) {
    return H.capture(function fn27308() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make34213(scope));
    }, env);
  }

  // F27309
  function make27309(env) {
    return H.capture(function fn27309(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make34214(scope));
    }, env);
  }

  // F27310
  function make27310(env) {
    return H.capture(function fn27310(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make34215(scope));
    }, env);
  }

  // F27311
  function make27311(env) {
    return H.capture(function fn27311() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make34216(scope));
    }, env);
  }

  // F27312
  function make27312(env) {
    return H.capture(function fn27312() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make34217(scope));
    }, env);
  }

  // F34213 · ?anon_0_
  function make34213(env) {
    return H.capture(function fn34213() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 210; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 173; continue; }
              handler = 162;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 153; continue; }
              if (r3 === r4) { block = 134; continue; }
              r5 = env.p;
              r7 = r5[6];
              if (r7) { block = 115; continue; }
              r8 = r5[2];
              r10 = r8.default;
              r9 = void 0;
              r8 = make37513(r5);
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = Reflect.apply(r8, r9, []);
              r5[6] = r8;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 115:
              handler = 162;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 134:
              handler = 162;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 153:
              handler = 162;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 162:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 173:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 196; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 196:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 208:
              handler = -1;
              throw r0;
            case 210:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34214 · ?anon_0_
  function make34214(env) {
    return H.capture(function fn34214(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 340; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 306; continue; }
            case 49:
              handler = 278;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 150; continue; }
              if (r5 === r6) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 95; continue; }
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 95:
              handler = 278;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 118:
              handler = 278;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 127:
              handler = 278;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 150:
              handler = 278;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 250; continue; }
              r14 = r1[0];
              r9[5] = r14;
              r1[3] = r5;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.setItem;
              r11 = r9[4];
              r15 = r9[0];
              r6 = r9[1];
              r6 = r6[3];
              r6 = Reflect.apply(r15, r8, [r6]);
              r6 = r6.serializeUploadResumeTable;
              r6 = Reflect.apply(r6, r8, [r14]);
              r11 = Reflect.apply(r12, r13, [r11, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 250:
              handler = 278;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 269:
              handler = 278;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 278:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 297; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 297:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 306:
              handler = -1;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 326; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 326:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 338:
              handler = -1;
              throw r0;
            case 340:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F34215 · ?anon_0_
  function make34215(env) {
    return H.capture(function fn34215(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 301; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 264; continue; }
              handler = 253;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 152; continue; }
              r5 = 1;
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 124; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r7 = r7[5];
              r5 = r5[0];
              r7 = r7[r5];
              r1[1] = r7;
              r5 = null;
              if (!(r7 == r5)) { block = 101; continue; }
              r1[1] = r5;
            case 101:
              handler = 253;
              r7 = r1[1];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 124:
              handler = 253;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 143:
              handler = 253;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 152:
              handler = 253;
              r5 = 1;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r7 = env.p;
              r1[3] = r7;
              r9 = H.scope(null);
              r1[2] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 225:
              handler = 253;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 244:
              handler = 253;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 253:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 264:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 299; continue; }
              if (r3 === r4) { block = 287; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 287:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 299:
              handler = -1;
              throw r0;
            case 301:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34216 · ?anon_0_
  function make34216(env) {
    return H.capture(function fn34216() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 305; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 268; continue; }
              handler = 257;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 170; continue; }
              r5 = 1;
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 142; continue; }
              r5 = r1[0];
              r9 = r5.p;
              r8 = r9[10];
              r11 = r9[0];
              r7 = r9[1];
              r10 = r7[3];
              r7 = void 0;
              r10 = Reflect.apply(r11, r7, [r10]);
              r10 = r10.putUploadResume;
              r9 = r9[5];
              r5 = r5[0];
              r5 = Reflect.apply(r10, r7, [r9, r5]);
              r7 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 142:
              handler = 257;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 161:
              handler = 257;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 170:
              handler = 257;
              r5 = 1;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 229; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p;
              r8 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 229:
              handler = 257;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 248:
              handler = 257;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 257:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 268:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 291; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 291:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 303:
              handler = -1;
              throw r0;
            case 305:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34217 · ?anon_0_
  function make34217(env) {
    return H.capture(function fn34217() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 349; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 312; continue; }
              handler = 301;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r5 = r1[0];
              r7 = r5[0];
              r5 = r5.p;
              r5 = r5[5];
              r5 = r7 in r5;
              if (r5) { block = 111; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: true, done: true};
              return r5;
            case 111:
              handler = 301;
              r5 = r1[0];
              r9 = r5.p;
              r8 = r9[10];
              r11 = r9[0];
              r7 = r9[1];
              r10 = r7[3];
              r7 = void 0;
              r10 = Reflect.apply(r11, r7, [r10]);
              r10 = r10.dropUploadResume;
              r9 = r9[5];
              r5 = r5[0];
              r5 = Reflect.apply(r10, r7, [r9, r5]);
              r7 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 186:
              handler = 301;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 301;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 214:
              handler = 301;
              r5 = 1;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 273; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p;
              r8 = r7[8];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 273:
              handler = 301;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 292:
              handler = 301;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 301:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 312:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 335; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 335:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 347:
              handler = -1;
              throw r0;
            case 349:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37513
  function make37513(env) {
    return H.capture(function fn37513() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38590(scope));
    }, env);
  }

  // F38590 · ?anon_0_
  function make38590(env) {
    return H.capture(function fn38590() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 372; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = null;
              r8 = void 0;
              if (r6 === r7) { block = 338; continue; }
            case 51:
              handler = 310;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 201; continue; }
              if (r5 === r6) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 95; continue; }
              r12 = r1[0];
              r12[0] = r0;
              r1[2] = r11;
              block = 142; continue;
            case 95:
              handler = 310;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 118:
              handler = 310;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 127:
              handler = 310;
              r6 = r1[0];
              r1[2] = r11;
              r6[0] = r9;
              r12 = r6;
            case 142:
              handler = 310;
              r6 = r1[1];
              r14 = r6[0];
              r13 = r6[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r8, [r13]);
              r13 = r13.parseUploadResumeTable;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r8, [r12]);
              r6[5] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 201:
              handler = 310;
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 282; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r1[2] = r5;
              r6 = r10[3];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[4];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 282:
              handler = 310;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 301:
              handler = 310;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 310:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 329; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 329:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 338:
              handler = -1;
              if (r3 === r5) { block = 370; continue; }
              if (r3 === r4) { block = 358; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 358:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 370:
              handler = -1;
              throw r0;
            case 372:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2439(void 0);
};

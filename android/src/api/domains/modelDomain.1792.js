// Metro 1792 · modelDomain
module.exports = function(H) {
  // F1793
  function make1793(env) {
    return H.capture(function module1792(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.modelDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {models: null, selectModel: null, setModelOption: null, setSessionTeam: null};
      value5.models = make12440(scope);
      value5.selectModel = make12441(scope);
      value5.setModelOption = make12442(scope);
      value5.setSessionTeam = make12443(scope);
      exports.modelDomain = value5;
      return void 0;
    }, env);
  }

  // F12440 · models
  function make12440(env) {
    return H.capture(function models(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23722(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12441 · selectModel
  function make12441(env) {
    return H.capture(function selectModel(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = H.thisArg(this);
      scope[4] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23723(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12442 · setModelOption
  function make12442(env) {
    return H.capture(function setModelOption(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = H.thisArg(this);
      scope[4] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23724(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12443 · setSessionTeam
  function make12443(env) {
    return H.capture(function setSessionTeam(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.scope(env);
      r2 = arg1;
      r0 = void 0;
      r3 = H.pilot.codeexGuardTeam;
      r3 = Reflect.apply(r3, r0, [r2]);
      if (r3) {
        return r3;
      }
      r1[0] = r2;
      r2 = arg2;
      r1[1] = r2;
      r2 = H.thisArg(this);
      r1[2] = r2;
      r2 = env;
      r2 = r2[2];
      r2 = r2.default;
      r0 = void 0;
      r1 = make23725(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = Reflect.apply(r1, r0, []);
      return r1;
    }, env);
  }

  // F23722
  function make23722(env) {
    return H.capture(function fn23722() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32301(scope));
    }, env);
  }

  // F23723
  function make23723(env) {
    return H.capture(function fn23723() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32302(scope));
    }, env);
  }

  // F23724
  function make23724(env) {
    return H.capture(function fn23724() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32303(scope));
    }, env);
  }

  // F23725
  function make23725(env) {
    return H.capture(function fn23725() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32304(scope));
    }, env);
  }

  // F32301 · ?anon_0_
  function make32301(env) {
    return H.capture(function fn32301() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 530; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 493; continue; }
              handler = 482;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[2];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 482;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 482;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 482;
              r5 = 1;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 454; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r20 = void 0;
              r7[0] = r20;
              r7 = r12.p;
              r14 = r7[0];
              r8 = r7[1];
              r7 = r8[2];
              r7 = Reflect.apply(r14, r20, [r7]);
              r7 = r7.readPromoScene;
              r10 = Reflect.apply(r7, r20, []);
              r9 = null;
              r11 = r10 == r9;
              r7 = void 0;
              if (r11) { block = 234; continue; }
              r7 = r10.modelCatalog;
            case 234:
              handler = 482;
              if (r7) { block = 435; continue; }
              r10 = r12[1];
              r11 = r10 == r9;
              r9 = void 0;
              if (r11) { block = 259; continue; }
              r9 = r10.fresh;
            case 259:
              handler = 482;
              r19 = "";
              r18 = r19;
              if (!r9) { block = 275; continue; }
              r18 = "&fresh=1";
            case 275:
              handler = 482;
              r11 = r12[2];
              r10 = r11.request;
              r13 = r12[2];
              r9 = r13.base;
              r15 = r8[3];
              r15 = Reflect.apply(r14, r20, [r15]);
              r17 = r15.API_BASE;
              r8 = r8[3];
              r8 = Reflect.apply(r14, r20, [r8]);
              r8 = r8.PATH;
              r24 = r8.models;
              r8 = globalThis;
              r15 = H.globalValue("encodeURIComponent");
              r14 = r12[0];
              r22 = Reflect.apply(r15, r20, [r14]);
              r8 = H.globalValue("HermesInternal");
              r14 = r8.concat;
              r23 = "?sessionId=";
              r26 = r19;
              r25 = r17;
              r21 = r18;
              r8 = Reflect.apply(r14, r26, [r25, r24, r23, r22, r21]);
              r9 = Reflect.apply(r9, r13, [r8]);
              r8 = {headers: null};
              r13 = r12[2];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r8.headers = r12;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 435:
              handler = 482;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 454:
              handler = 482;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 473:
              handler = 482;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 482:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 493:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 516; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 516:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 528:
              handler = -1;
              throw r0;
            case 530:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32302 · ?anon_0_
  function make32302(env) {
    return H.capture(function fn32302() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 284; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 247; continue; }
              handler = 236;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 236;
              r5 = 1;
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 208; continue; }
              r7 = env.p;
              r10 = r7.p;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36811(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 208:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 227:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 236:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 247:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 270; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 270:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 282:
              handler = -1;
              throw r0;
            case 284:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32303 · ?anon_0_
  function make32303(env) {
    return H.capture(function fn32303() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 284; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 247; continue; }
              handler = 236;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 236;
              r5 = 1;
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 208; continue; }
              r7 = env.p;
              r10 = r7.p;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36812(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 208:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 227:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 236:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 247:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 270; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 270:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 282:
              handler = -1;
              throw r0;
            case 284:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32304 · ?anon_0_
  function make32304(env) {
    return H.capture(function fn32304() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 284; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 247; continue; }
              handler = 236;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 236;
              r5 = 1;
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 208; continue; }
              r7 = env.p;
              r10 = r7.p;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36813(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 208:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 227:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 236:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 247:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 270; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 270:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 282:
              handler = -1;
              throw r0;
            case 284:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36811
  function make36811(env) {
    return H.capture(function fn36811() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38348(scope));
    }, env);
  }

  // F36812
  function make36812(env) {
    return H.capture(function fn36812() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38349(scope));
    }, env);
  }

  // F36813
  function make36813(env) {
    return H.capture(function fn36813() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38350(scope));
    }, env);
  }

  // F38348 · ?anon_0_
  function make38348(env) {
    return H.capture(function fn38348() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 573; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 536; continue; }
              handler = 525;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 525;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 525;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 525;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[4];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 525;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 525;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 525;
              r5 = 1;
              if (r3 === r5) { block = 516; continue; }
              if (r3 === r4) { block = 497; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[4];
              r9 = r10.request;
              r12 = r14[4];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.selectModel;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[4];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, provider: null, model: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = r14[1];
              r11.provider = r15;
              r15 = r14[2];
              r11.model = r15;
              r16 = r14[3];
              if (r16) { block = 432; continue; }
              r14 = {};
              block = 445; continue;
            case 432:
              handler = 525;
              r15 = {reasoningEffort: null};
              r15.reasoningEffort = r16;
              r14 = r15;
            case 445:
              handler = 525;
              r18 = r11;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 497:
              handler = 525;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 516:
              handler = 525;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 525:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 536:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 571; continue; }
              if (r3 === r4) { block = 559; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 559:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 571:
              handler = -1;
              throw r0;
            case 573:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38349 · ?anon_0_
  function make38349(env) {
    return H.capture(function fn38349() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 547; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 510; continue; }
              handler = 499;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 499;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[4];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 499;
              r5 = 1;
              if (r3 === r5) { block = 490; continue; }
              if (r3 === r4) { block = 471; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[4];
              r9 = r10.request;
              r12 = r14[4];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.modelOption;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[4];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, provider: null, optionId: null, value: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = r14[1];
              r11.provider = r15;
              r15 = r14[2];
              r11.optionId = r15;
              r14 = r14[3];
              r11.value = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 471:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 490:
              handler = 499;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 499:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 510:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 533; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 533:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 545:
              handler = -1;
              throw r0;
            case 547:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38350 · ?anon_0_
  function make38350(env) {
    return H.capture(function fn38350() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 527; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 490; continue; }
              handler = 479;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 479;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 479;
              r5 = 1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 451; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.sessionTeam;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, enabled: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r14 = r14[1];
              r11.enabled = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 451:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 470:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 479:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 490:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 525; continue; }
              if (r3 === r4) { block = 513; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 513:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 525:
              handler = -1;
              throw r0;
            case 527:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1793(void 0);
};

// Metro 1777 · credentialsDomain
module.exports = function(H) {
  // F1778
  function make1778(env) {
    return H.capture(function module1777(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.credentialsDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {credentialsDescribe: null, setCredential: null, unsetCredential: null, pairedDevices: null, revokePairedDevice: null};
      value5.credentialsDescribe = make12239(scope);
      value5.setCredential = make12240(scope);
      value5.unsetCredential = make12241(scope);
      value5.pairedDevices = make12242(scope);
      value5.revokePairedDevice = make12243(scope);
      exports.credentialsDomain = value5;
      return void 0;
    }, env);
  }

  // F12239 · credentialsDescribe
  function make12239(env) {
    return H.capture(function credentialsDescribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23640(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12240 · setCredential
  function make12240(env) {
    return H.capture(function setCredential(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23641(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12241 · unsetCredential
  function make12241(env) {
    return H.capture(function unsetCredential(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23642(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12242 · pairedDevices
  function make12242(env) {
    return H.capture(function pairedDevices() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23643(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12243 · revokePairedDevice
  function make12243(env) {
    return H.capture(function revokePairedDevice(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23644(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23640
  function make23640(env) {
    return H.capture(function fn23640() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32244(scope));
    }, env);
  }

  // F23641
  function make23641(env) {
    return H.capture(function fn23641() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32245(scope));
    }, env);
  }

  // F23642
  function make23642(env) {
    return H.capture(function fn23642() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32246(scope));
    }, env);
  }

  // F23643
  function make23643(env) {
    return H.capture(function fn23643() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32247(scope));
    }, env);
  }

  // F23644
  function make23644(env) {
    return H.capture(function fn23644() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32248(scope));
    }, env);
  }

  // F32244 · ?anon_0_
  function make32244(env) {
    return H.capture(function fn32244() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1012; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = void 0;
              r14 = globalThis;
              r13 = "";
              r5 = 1;
              r12 = ",";
              r11 = "?refs=";
              r10 = env.p;
              r9 = true;
              r8 = null;
              if (r17 === r7) { block = 978; continue; }
            case 71:
              handler = 943;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 616; continue; }
              if (r5 === r17) { block = 523; continue; }
              if (r4 === r17) { block = 120; continue; }
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 120:
              handler = 943;
              if (r3 === r5) { block = 514; continue; }
              if (r3 === r4) { block = 495; continue; }
              r17 = r1[2];
              r17[2] = r0;
              r18 = r17[2];
              if (!r18) { block = 185; continue; }
              r17 = r17[2];
              r17 = r17.credentials;
              if (!(typeof r17 === "object")) { block = 185; continue; }
              r17 = r1[2];
              r17 = r17[2];
              r17 = r17.credentials;
              if (!(r17 === r8)) { block = 189; continue; }
            case 185:
              handler = 943;
              r18 = {};
              block = 203; continue;
            case 189:
              handler = 943;
              r17 = r1[2];
              r17 = r17[2];
              r18 = r17.credentials;
            case 203:
              handler = 943;
              r17 = r1[2];
              r17[3] = r18;
              r18 = {};
              r17[4] = r18;
              r17 = r17[0];
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 239:
              handler = 943;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[0] = r17;
              if (r17 === r15) { block = 458; continue; }
              r17 = r1[2];
              r1[5] = r5;
              r17[5] = r18;
              r19 = r17[3];
              r18 = r17[5];
              r18 = r19[r18];
              r17[6] = r18;
              r17 = r17[6];
              if (!r17) { block = 449; continue; }
              r20 = r1[2];
              r17 = r20[6];
              if (!(typeof r17 === "object")) { block = 449; continue; }
              r19 = r20[4];
              r18 = r20[5];
              r17 = {configured: null};
              r21 = r20[6];
              r21 = r21.configured;
              r21 = r21 === r9;
              r17.configured = r21;
              r20 = r20[6];
              r20 = r20.source;
              if (!(typeof r20 === "string")) { block = 381; continue; }
              r20 = r1[2];
              r20 = r20[6];
              r20 = r20.source;
              if (r20) { block = 385; continue; }
            case 381:
              handler = 943;
              r21 = {};
              block = 411; continue;
            case 385:
              handler = 943;
              r22 = r1[2];
              r20 = {source: null};
              r22 = r22[6];
              r22 = r22.source;
              r20.source = r22;
              r21 = r20;
            case 411:
              handler = 943;
              r20 = r1[2];
              r27 = r17;
              r26 = r21;
              r21 = H.spread(r27, r26);
              r20 = r20[6];
              r20 = r20.writable;
              r20 = r20 === r9;
              H.own(r17, "writable", r20);
              r19[r18] = r17;
            case 449:
              handler = 943;
              r1[5] = r16;
              block = 239; continue;
            case 458:
              handler = 943;
              r17 = r1[2];
              r18 = {credentials: null};
              r17 = r17[4];
              r18.credentials = r17;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 495:
              handler = 943;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 514:
              handler = 943;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 523:
              handler = 943;
              if (r3 === r5) { block = 607; continue; }
              if (r3 === r4) { block = 588; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r17[1] = r0;
              r19 = r18[1];
              r18 = r19.unwrap;
              r17 = r17[1];
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 588:
              handler = 943;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 607:
              handler = 943;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 616:
              handler = 943;
              if (r3 === r5) { block = 934; continue; }
              if (r3 === r4) { block = 915; continue; }
              r1[3] = r10;
              r17 = H.scope(null);
              r1[2] = r17;
              r17[0] = r15;
              r17[1] = r15;
              r17[2] = r15;
              r17[3] = r15;
              r17[4] = r15;
              r17[5] = r15;
              r17[6] = r15;
              r19 = H.globalValue("Array");
              r18 = r19.isArray;
              r21 = r10[0];
              r18 = Reflect.apply(r18, r19, [r21]);
              if (r18) { block = 701; continue; }
              r19 = [];
              block = 716; continue;
            case 701:
              handler = 943;
              r20 = r21.filter;
              r18 = make36806(r15);
              r19 = Reflect.apply(r20, r21, [r18]);
            case 716:
              handler = 943;
              r17[0] = r19;
              r17 = r19.length;
              r17 = r17 > r16;
              r24 = r13;
              if (!r17) { block = 772; continue; }
              r18 = H.globalValue("encodeURIComponent");
              r17 = r19.join;
              r17 = Reflect.apply(r17, r19, [r12]);
              r18 = Reflect.apply(r18, r15, [r17]);
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r24 = Reflect.apply(r17, r11, [r18]);
            case 772:
              handler = 943;
              r20 = r10[1];
              r19 = r20.request;
              r21 = r10[1];
              r18 = r21.base;
              r17 = r10.p;
              r22 = r17[0];
              r17 = r17[1];
              r23 = r17[2];
              r23 = Reflect.apply(r22, r15, [r23]);
              r23 = r23.API_BASE;
              r17 = r17[2];
              r17 = Reflect.apply(r22, r15, [r17]);
              r17 = r17.PATH;
              r22 = r17.credentials;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r13, [r23, r22, r24]);
              r18 = Reflect.apply(r18, r21, [r17]);
              r17 = {headers: null};
              r22 = r10[1];
              r21 = r22.headers;
              r21 = Reflect.apply(r21, r22, []);
              r17.headers = r21;
              r18 = Reflect.apply(r19, r20, [r18, r17]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 915:
              handler = 943;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 934:
              handler = 943;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 943:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 969; continue; }
              r1[6] = r7;
              block = 71; continue;
            case 969:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 978:
              handler = -1;
              if (r3 === r5) { block = 1010; continue; }
              if (r3 === r4) { block = 998; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 998:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1010:
              handler = -1;
              throw r0;
            case 1012:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32245 · ?anon_0_
  function make32245(env) {
    return H.capture(function fn32245() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 677; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 640; continue; }
              handler = 629;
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
              handler = 629;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 629;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 629;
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
              handler = 629;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 629;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 629;
              r7 = 1;
              if (r3 === r7) { block = 620; continue; }
              if (r3 === r4) { block = 601; continue; }
              r5 = env.p;
              r1[1] = r5;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r18 = r5[0];
              if (!(typeof r18 === "string")) { block = 553; continue; }
              r9 = r18.trim;
              r9 = Reflect.apply(r9, r18, []);
              if (!r9) { block = 553; continue; }
              r16 = r5[1];
              if (!(typeof r16 === "string")) { block = 505; continue; }
              if (!r16) { block = 505; continue; }
              r12 = r5[2];
              r11 = r12.request;
              r14 = r5[2];
              r10 = r14.base;
              r9 = r5.p;
              r15 = r9[0];
              r13 = r9[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r8, [r13]);
              r19 = r13.API_BASE;
              r13 = r9[0];
              r9 = r9[1];
              r9 = r9[2];
              r9 = Reflect.apply(r13, r8, [r9]);
              r9 = r9.PATH;
              r17 = r9.credentialsSet;
              r13 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r15 = r9.concat;
              r9 = "";
              r9 = Reflect.apply(r15, r9, [r19, r17]);
              r10 = Reflect.apply(r10, r14, [r9]);
              r9 = {method: "POST", headers: null, body: null};
              r17 = r5[2];
              r15 = r17.headers;
              r14 = true;
              r14 = Reflect.apply(r15, r17, [r14]);
              r9.headers = r14;
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r13 = {ref: null, value: null};
              r17 = r18.trim;
              r17 = Reflect.apply(r17, r18, []);
              r13.ref = r17;
              r13.value = r16;
              r13 = Reflect.apply(r14, r15, [r13]);
              r9.body = r13;
              r9 = Reflect.apply(r11, r12, [r10, r9]);
              r1[2] = r7;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 505:
              handler = 629;
              r7 = r5.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r9, r8, [r7]);
              r10 = r7.LocalizedError;
              r9 = void 0;
              r21 = "err.credential.emptyValue";
              r22 = r9;
              r7 = Reflect.construct(r10, [r21]);
              r7 = H.isObject(r7) ? r7 : r9;
              throw r7;
            case 553:
              handler = 629;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[3];
              r5 = Reflect.apply(r7, r8, [r5]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r21 = "err.credential.missingRef";
              r22 = r7;
              r5 = Reflect.construct(r8, [r21]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 601:
              handler = 629;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 620:
              handler = 629;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 629:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 640:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 675; continue; }
              if (r3 === r4) { block = 663; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 663:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 675:
              handler = -1;
              throw r0;
            case 677:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32246 · ?anon_0_
  function make32246(env) {
    return H.capture(function fn32246() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 607; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 570; continue; }
              handler = 559;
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
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 559;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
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
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 559;
              r7 = 1;
              if (r3 === r7) { block = 550; continue; }
              if (r3 === r4) { block = 531; continue; }
              r5 = env.p;
              r1[1] = r5;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r17 = r5[0];
              if (!(typeof r17 === "string")) { block = 483; continue; }
              r9 = r17.trim;
              r9 = Reflect.apply(r9, r17, []);
              if (!r9) { block = 483; continue; }
              r12 = r5[1];
              r11 = r12.request;
              r14 = r5[1];
              r10 = r14.base;
              r9 = r5.p;
              r15 = r9[0];
              r13 = r9[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r8, [r13]);
              r18 = r13.API_BASE;
              r13 = r9[0];
              r9 = r9[1];
              r9 = r9[2];
              r9 = Reflect.apply(r13, r8, [r9]);
              r9 = r9.PATH;
              r16 = r9.credentialsUnset;
              r13 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r15 = r9.concat;
              r9 = "";
              r9 = Reflect.apply(r15, r9, [r18, r16]);
              r10 = Reflect.apply(r10, r14, [r9]);
              r9 = {method: "POST", headers: null, body: null};
              r16 = r5[1];
              r15 = r16.headers;
              r14 = true;
              r14 = Reflect.apply(r15, r16, [r14]);
              r9.headers = r14;
              r15 = H.globalValue("JSON");
              r14 = r15.stringify;
              r13 = {ref: null};
              r16 = r17.trim;
              r16 = Reflect.apply(r16, r17, []);
              r13.ref = r16;
              r13 = Reflect.apply(r14, r15, [r13]);
              r9.body = r13;
              r9 = Reflect.apply(r11, r12, [r10, r9]);
              r1[2] = r7;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 483:
              handler = 559;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[3];
              r5 = Reflect.apply(r7, r8, [r5]);
              r8 = r5.LocalizedError;
              r7 = void 0;
              r20 = "err.credential.missingRef";
              r21 = r7;
              r5 = Reflect.construct(r8, [r20]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 531:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 550:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 559:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 570:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 605; continue; }
              if (r3 === r4) { block = 593; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 593:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 605:
              handler = -1;
              throw r0;
            case 607:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32247 · ?anon_0_
  function make32247(env) {
    return H.capture(function fn32247() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 638; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 601; continue; }
              handler = 590;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r8 = 0;
              if (r8 === r7) { block = 362; continue; }
              r5 = 1;
              if (r5 === r7) { block = 269; continue; }
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 241; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r7 = r7.serverNow;
              r10 = 0;
              if (!(typeof r7 === "number")) { block = 162; continue; }
              r7 = r1[0];
              r9 = globalThis;
              r11 = H.globalValue("Number");
              r9 = r11.isFinite;
              r7 = r7[1];
              r7 = r7.serverNow;
              r7 = Reflect.apply(r9, r11, [r7]);
              r10 = 0;
              if (!r7) { block = 162; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r10 = r7.serverNow;
            case 162:
              handler = 590;
              r8 = {serverNow: null, devices: null};
              r7 = r1[0];
              r9 = r1[1];
              r8.serverNow = r10;
              r9 = r9.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[4];
              r10 = void 0;
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.normalizePairedDevices;
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r7]);
              r8.devices = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 241:
              handler = 590;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 260:
              handler = 590;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 269:
              handler = 590;
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 334; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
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
            case 334:
              handler = 590;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 353:
              handler = 590;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 362:
              handler = 590;
              r5 = 1;
              if (r3 === r5) { block = 581; continue; }
              if (r3 === r4) { block = 562; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r15, r14, [r13]);
              r15 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.pairedDevices;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 562:
              handler = 590;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 581:
              handler = 590;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 590:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 601:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 636; continue; }
              if (r3 === r4) { block = 624; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 624:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 636:
              handler = -1;
              throw r0;
            case 638:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32248 · ?anon_0_
  function make32248(env) {
    return H.capture(function fn32248() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 726; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 689; continue; }
              handler = 678;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r10 = 0;
              if (r10 === r7) { block = 391; continue; }
              r5 = 1;
              if (r5 === r7) { block = 298; continue; }
              if (r3 === r5) { block = 289; continue; }
              if (r3 === r4) { block = 270; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r7 = r7.revoked;
              r9 = 0;
              if (!(typeof r7 === "number")) { block = 162; continue; }
              r7 = r1[0];
              r8 = globalThis;
              r11 = H.globalValue("Number");
              r8 = r11.isFinite;
              r7 = r7[1];
              r7 = r7.revoked;
              r7 = Reflect.apply(r8, r11, [r7]);
              r9 = 0;
              if (!r7) { block = 162; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r9 = r7.revoked;
            case 162:
              handler = 678;
              r8 = {revoked: null, closed: null};
              r7 = r1[0];
              r8.revoked = r9;
              r7 = r7[1];
              r9 = r7.closed;
              r7 = 0;
              if (!(typeof r9 === "number")) { block = 247; continue; }
              r9 = r1[0];
              r11 = globalThis;
              r12 = H.globalValue("Number");
              r11 = r12.isFinite;
              r9 = r9[1];
              r9 = r9.closed;
              r9 = Reflect.apply(r11, r12, [r9]);
              r7 = 0;
              if (!r9) { block = 247; continue; }
              r9 = r1[0];
              r9 = r9[1];
              r7 = r9.closed;
            case 247:
              handler = 678;
              r8.closed = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 270:
              handler = 678;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 289:
              handler = 678;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 298:
              handler = 678;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 363; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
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
            case 363:
              handler = 678;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 382:
              handler = 678;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 391:
              handler = 678;
              r5 = 1;
              if (r3 === r5) { block = 669; continue; }
              if (r3 === r4) { block = 650; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r16 = void 0;
              r7[0] = r16;
              r7[1] = r16;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r13 = r7[2];
              r13 = Reflect.apply(r11, r16, [r13]);
              r17 = r13.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r16, [r7]);
              r7 = r7.PATH;
              r13 = r7.pairedDeviceRevoke;
              r15 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r11 = "";
              r7 = Reflect.apply(r7, r11, [r17, r13]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r17 = r14[1];
              r13 = r17.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r17, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r15 = H.globalValue("String");
              r14 = r14[0];
              if (r14) { block = 584; continue; }
              r14 = r11;
            case 584:
              handler = 678;
              r11 = {deviceId: null};
              r15 = Reflect.apply(r15, r16, [r14]);
              r14 = r15.trim;
              r14 = Reflect.apply(r14, r15, []);
              r11.deviceId = r14;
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
            case 650:
              handler = 678;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 669:
              handler = 678;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 678:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 689:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 724; continue; }
              if (r3 === r4) { block = 712; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 712:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 724:
              handler = -1;
              throw r0;
            case 726:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36806
  function make36806(env) {
    return H.capture(function fn36806(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = typeof r1 === "string";
      if (!(!(typeof r1 === "string"))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make1778(void 0);
};

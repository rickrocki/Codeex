// Metro 1073 · fetchText
module.exports = function(H) {
  // F1074
  function make1074(env) {
    return H.capture(function module1073(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make8017(scope);
      scope[3] = make8018(void 0);
      scope[4] = make8019(scope);
      scope[5] = make8020(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.fetchText = make8016(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      scope[2] = make8021(void 0);
      return void 0;
    }, env);
  }

  // F8016 · fetchText
  function make8016(env) {
    return H.capture(function fetchText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[1];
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

  // F8017 · _fetchText
  function make8017(env) {
    return H.capture(function _fetchText() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21174(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[1] = r2;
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

  // F8018 · dataUriToXml
  function make8018(env) {
    return H.capture(function dataUriToXml(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              handler = 59;
              r0 = globalThis;
              r1 = H.globalValue("decodeURIComponent");
              r0 = void 0;
              r1 = Reflect.apply(r1, r0, [r5]);
              r0 = r1.split;
              r2 = ",";
              r3 = Reflect.apply(r0, r1, [r2]);
              r1 = r3.slice;
              r0 = 1;
              r1 = Reflect.apply(r1, r3, [r0]);
              r0 = r1.join;
              r0 = Reflect.apply(r0, r1, [r2]);
              handler = -1;
              return r0;
            case 59:
              handler = -1;
              r4 = caught;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r0 = H.globalValue("HermesInternal");
              r3 = r0.concat;
              r1 = " failed with error: ";
              r0 = "Decoding ";
              r8 = Reflect.apply(r3, r0, [r5, r1, r4]);
              r1 = void 0;
              r9 = r1;
              r0 = Reflect.construct(r2, [r8]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F8019 · fetchUriData
  function make8019(env) {
    return H.capture(function fetchUriData(arg1) {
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

  // F8020 · _fetchUriData
  function make8020(env) {
    return H.capture(function _fetchUriData() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make21175(r4);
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

  // F8021 · decodeBase64Image
  function make8021(env) {
    return H.capture(function decodeBase64Image(arg1) {
      const global_decodeURIComponent = H.globalValue("decodeURIComponent");
      const value = global_decodeURIComponent(arg1);
      const get_split = value.split;
      const value2 = Reflect.apply(get_split, value, [";"]);
      const value3 = value2[1];
      const get_split2 = value3.split;
      const value4 = Reflect.apply(get_split2, value3, [","]);
      const get_slice = value4.slice;
      const value5 = Reflect.apply(get_slice, value4, [1]);
      const get_join = value5.join;
      const value6 = Reflect.apply(get_join, value5, [","]);
      const global_atob = H.globalValue("atob");
      return global_atob(value6);
    }, env);
  }

  // F21174
  function make21174(env) {
    return H.capture(function fn21174(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make31071(scope));
    }, env);
  }

  // F21175
  function make21175(env) {
    return H.capture(function fn21175(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31072(scope));
    }, env);
  }

  // F31071 · ?anon_0_
  function make31071(env) {
    return H.capture(function fn31071(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 292; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 255; continue; }
              handler = 244;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r8 = r1[0];
              if (r8) { block = 85; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 85:
              handler = 244;
              r5 = env.p;
              r9 = r8.startsWith;
              r7 = "data:image/svg+xml;utf8";
              r7 = Reflect.apply(r9, r8, [r7]);
              if (r7) { block = 186; continue; }
              r9 = r8.startsWith;
              r7 = "data:image/svg+xml;base64";
              r7 = Reflect.apply(r9, r8, [r7]);
              if (r7) { block = 156; continue; }
              r9 = r5[4];
              r7 = void 0;
              r9 = Reflect.apply(r9, r7, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 156:
              handler = 244;
              r9 = r5[2];
              r7 = void 0;
              r9 = Reflect.apply(r9, r7, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r9;
              return r7;
            case 186:
              handler = 244;
              r7 = r5[3];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 216:
              handler = 244;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 235:
              handler = 244;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 244:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 255:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 278; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 278:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 290:
              handler = -1;
              throw r0;
            case 292:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31072 · ?anon_0_
  function make31072(env) {
    return H.capture(function fn31072(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 494; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 457; continue; }
              handler = 446;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r8 = 0;
              if (r8 === r7) { block = 343; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 446;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 315; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r7 = r7[1];
              r7 = r7.ok;
              if (r7) { block = 271; continue; }
              r7 = r1[1];
              r7 = r7[1];
              r7 = r7.status;
              if (!(r7 === r8)) { block = 199; continue; }
              r7 = r1[1];
              r9 = r7[0];
              r8 = r9.startsWith;
              r7 = "file://";
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 271; continue; }
            case 199:
              handler = 446;
              r8 = r1[1];
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r12 = r8[0];
              r8 = r8[1];
              r11 = r8.status;
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              r8 = " failed with status ";
              r7 = "Fetching ";
              r15 = Reflect.apply(r10, r7, [r12, r8, r11]);
              r8 = void 0;
              r16 = r8;
              r7 = Reflect.construct(r9, [r15]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 271:
              handler = 446;
              r7 = r1[1];
              r8 = r7[1];
              r7 = r8.text;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 315:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 334:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 343:
              handler = 446;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 418; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r9 = r1[0];
              r7[0] = r9;
              r8 = void 0;
              r7[1] = r8;
              r7 = globalThis;
              r7 = H.globalValue("fetch");
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 418:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 437:
              handler = 446;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 446:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 457:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 480; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 480:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 492:
              handler = -1;
              throw r0;
            case 494:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1074(void 0);
};

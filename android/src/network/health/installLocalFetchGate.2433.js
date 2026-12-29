// Metro 2433 · installLocalFetchGate
module.exports = function(H) {
  // F2434
  function make2434(env) {
    return H.capture(function module2433(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = H.scope(env);
      r7 = metroRequire;
      r3[0] = r7;
      r6 = exports;
      r2 = dependencies;
      r3[1] = r2;
      r0 = void 0;
      r4 = make16797(r0);
      r3[7] = r4;
      r4 = make16798(r0);
      r3[8] = r4;
      r4 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r9, r10, [r6, r8, r5]);
      r5 = make16799(r3);
      r6.installLocalFetchGate = r5;
      r5 = make16796(r3);
      r6.setNetworkBypassBases = r5;
      r5 = r2[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r2 = r2[1];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = Reflect.apply(r5, r6, [r2]);
      r3[2] = r2;
      r2 = make16800(r3);
      r3[3] = r2;
      r2 = H.globalValue("globalThis");
      r5 = r2.fetch;
      r2 = void 0;
      if (!(!(typeof r5 === "function"))) {
        r5 = H.globalValue("globalThis");
        r6 = r5.fetch;
        r5 = r6.bind;
        r4 = H.globalValue("globalThis");
        r2 = Reflect.apply(r5, r6, [r4]);
      }
      r3[4] = r2;
      r1 = false;
      r3[5] = r1;
      r2 = [];
      r3[6] = r2;
      return r0;
    }, env);
  }

  // F16796 · setNetworkBypassBases
  function make16796(env) {
    return H.capture(function setNetworkBypassBases(arg1) {
      const get_filter = arg1.filter;
      const value = make27276(void 0);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = make27277(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      env[6] = value4;
      return void 0;
    }, env);
  }

  // F16797 · urlOf
  function make16797(env) {
    return H.capture(function urlOf(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (typeof r1 === "string") { block = 75; continue; }
            r2 = globalThis;
            r3 = r2.URL;
            if (typeof r3 === "undefined") { block = 40; continue; }
            r2 = H.globalValue("URL");
            r0 = r1 instanceof r2;
            if (r0) { block = 67; continue; }
          case 40:
            if (!r1) { block = 56; continue; }
            r2 = r1.url;
            if (typeof r2 === "string") { block = 60; continue; }
          case 56:
            r0 = null;
            return r0;
          case 60:
            r2 = r1.url;
            return r2;
          case 67:
            r2 = r1.href;
            return r2;
          case 75:
            return r1;
        }
      }
    }, env);
  }

  // F16798 · rewrite
  function make16798(env) {
    return H.capture(function rewrite(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = arg2;
            if (typeof r5 === "string") { block = 127; continue; }
            r2 = globalThis;
            r3 = r2.URL;
            if (typeof r3 === "undefined") { block = 43; continue; }
            r3 = H.globalValue("URL");
            r0 = r5 instanceof r3;
            if (r0) { block = 101; continue; }
          case 43:
            r3 = r2.Request;
            if (typeof r3 === "undefined") { block = 70; continue; }
            r3 = H.globalValue("Request");
            r0 = r5 instanceof r3;
            if (r0) { block = 72; continue; }
          case 70:
            return r1;
          case 72:
            r3 = H.globalValue("Request");
            r4 = void 0;
            r8 = r4;
            r7 = r1;
            r6 = r5;
            r3 = Reflect.construct(r3, [r7, r6]);
            r3 = H.isObject(r3) ? r3 : r4;
            return r3;
          case 101:
            r2 = H.globalValue("URL");
            r3 = void 0;
            r8 = r3;
            r7 = r1;
            r2 = Reflect.construct(r2, [r7]);
            r2 = H.isObject(r2) ? r2 : r3;
            return r2;
          case 127:
            return r1;
        }
      }
    }, env);
  }

  // F16799 · installLocalFetchGate
  function make16799(env) {
    return H.capture(function installLocalFetchGate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r0 = r3[5];
      if (!(r0)) {
        r1 = r3[4];
        if (r1) {
          r0 = true;
          r3[5] = r0;
          r1 = globalThis;
          r2 = H.globalValue("globalThis");
          r1 = H.scope(env);
          r0 = void 0;
          r1[0] = r0;
          r3 = r3[2];
          r4 = r3.default;
          r3 = make34183(r1);
          r3 = Reflect.apply(r4, r0, [r3]);
          r1[0] = r3;
          r1 = make34184(r1);
          r2.fetch = r1;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F16800 · isMobileApiUrl
  function make16800(env) {
    return H.capture(function isMobileApiUrl(arg1) {
      const get_includes = arg1.includes;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_API_BASE = value4.API_BASE;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "", [get_API_BASE, "/"]);
      return Reflect.apply(get_includes, arg1, [value5]);
    }, env);
  }

  // F27276
  function make27276(env) {
    return H.capture(function fn27276(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F27277
  function make27277(env) {
    return H.capture(function fn27277(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const get_replace = value.replace;
      const value2 = new RegExp("\\/+$", "");
      return Reflect.apply(get_replace, value, [value2, ""]);
    }, env);
  }

  // F34183
  function make34183(env) {
    return H.capture(function fn34183(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make37475(scope));
    }, env);
  }

  // F34184
  function make34184(env) {
    return H.capture(function fn34184(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F37475 · ?anon_0_
  function make37475(env) {
    return H.capture(function fn37475(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 616; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 579; continue; }
              handler = 568;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 250; continue; }
              r5 = 1;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 222; continue; }
              r5 = r1[2];
              r5[3] = r0;
              r5 = r5[3];
              r7 = r5.kind;
              r5 = "unsupported";
              if (r7 === r5) { block = 171; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r7 = r7.p;
              r9 = r7[4];
              r11 = r7[8];
              r10 = r5[0];
              r7 = r5[3];
              r7 = r7.url;
              r8 = void 0;
              r7 = Reflect.apply(r11, r8, [r10, r7]);
              r5 = r5[1];
              r7 = Reflect.apply(r9, r8, [r7, r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 171:
              handler = 568;
              r5 = r1[2];
              r7 = r1[3];
              r7 = r7.p;
              r9 = r7[4];
              r8 = r5[0];
              r7 = r5[1];
              r5 = void 0;
              r7 = Reflect.apply(r9, r5, [r8, r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 222:
              handler = 568;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 241:
              handler = 568;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 250:
              handler = 568;
              r10 = 1;
              if (r3 === r10) { block = 559; continue; }
              if (r3 === r4) { block = 540; continue; }
              r5 = env.p;
              r1[3] = r5;
              r14 = H.scope(null);
              r1[2] = r14;
              r9 = r1[0];
              r14[0] = r9;
              r8 = r1[1];
              r14[1] = r8;
              r7 = void 0;
              r14[2] = r7;
              r14[3] = r7;
              r5 = r5.p;
              r11 = r5[7];
              r12 = Reflect.apply(r11, r7, [r9]);
              r14[2] = r12;
              if (!r12) { block = 511; continue; }
              r13 = r5[0];
              r11 = r5[1];
              r15 = r11[3];
              r15 = Reflect.apply(r13, r7, [r15]);
              r15 = r15.classifyAddress;
              r16 = Reflect.apply(r15, r7, [r12]);
              r15 = "local";
              if (!(r16 === r15)) { block = 511; continue; }
              r15 = r5[3];
              r15 = Reflect.apply(r15, r7, [r12]);
              if (r15) { block = 482; continue; }
              r16 = r5[6];
              r15 = r16.some;
              r14 = make38584(r14);
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 453; continue; }
              r11 = r11[3];
              r11 = Reflect.apply(r13, r7, [r11]);
              r11 = r11.resolveLocalAddress;
              r11 = Reflect.apply(r11, r7, [r12]);
              r1[4] = r10;
              r2 = r10;
              r1[5] = r10;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 453:
              handler = 568;
              r10 = r5[4];
              r11 = Reflect.apply(r10, r7, [r9, r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r11;
              return r10;
            case 482:
              handler = 568;
              r10 = r5[4];
              r11 = Reflect.apply(r10, r7, [r9, r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r11;
              return r10;
            case 511:
              handler = 568;
              r5 = r5[4];
              r7 = Reflect.apply(r5, r7, [r9, r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 540:
              handler = 568;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 559:
              handler = 568;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 568:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 579:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 614; continue; }
              if (r3 === r4) { block = 602; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 602:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 614:
              handler = -1;
              throw r0;
            case 616:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38584
  function make38584(env) {
    return H.capture(function fn38584(arg1) {
      const value = env[2];
      const get_startsWith = value.startsWith;
      return Reflect.apply(get_startsWith, value, [arg1]);
    }, env);
  }

  return make2434(void 0);
};

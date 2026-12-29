// Metro 1893 · hostKind
module.exports = function(H) {
  // F1894
  function make1894(env) {
    return H.capture(function module1893(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make13392(void 0);
      scope[5] = make13394(scope);
      const fn_hostKind = make13395(scope);
      scope[6] = fn_hostKind;
      scope[7] = make13401(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canBrowsePrivately = make13396(void 0);
      exports.hostKind = fn_hostKind;
      exports.initBrowserHost = make13391(scope);
      exports.initialAddress = make13393(scope);
      exports.launchStandaloneBrowser = make13400(scope);
      exports.requestCloseHost = make13398(scope);
      exports.requestMinimizeHost = make13399(scope);
      exports.standaloneCapable = make13397(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_NativeModules = imported3.NativeModules;
      const get_DSHBrowser = get_NativeModules.DSHBrowser;
      scope[1] = get_DSHBrowser;
      return void 0;
    }, env);
  }

  // F13391 · initBrowserHost
  function make13391(env) {
    return H.capture(function initBrowserHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = arg1;
      r1 = void 0;
      if (!(r5 === r1)) {
        r2 = "standalone";
        r3[2] = r2;
        r0 = null;
        r2 = null;
        if (!(!(typeof r5 === "string"))) {
          r4 = r5.trim;
          r5 = Reflect.apply(r4, r5, []);
          r6 = "";
          r4 = null;
          if (!(r5 === r6)) {
            r4 = r5;
          }
          r2 = r4;
        }
        if (!(!(r2 == r0))) {
          r4 = r3[5];
          r2 = Reflect.apply(r4, r1, []);
        }
        r3[3] = r2;
        return r1;
      }
      r2 = r3[5];
      r2 = Reflect.apply(r2, r1, []);
      r4 = "inapp";
      if (r2) {
        r4 = "standalone";
      }
      r3[2] = r4;
      r3[3] = r2;
      return r1;
    }, env);
  }

  // F13392 · readAddress
  function make13392(env) {
    return H.capture(function readAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r2 = Reflect.apply(r1, r2, []);
        r3 = "";
        r1 = null;
        if (!(r2 === r3)) {
          r1 = r2;
        }
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F13393 · initialAddress
  function make13393(env) {
    return H.capture(function initialAddress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = env;
      r1 = r3[3];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = r3[5];
        r2 = Reflect.apply(r2, r0, []);
        r3[3] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F13394 · readNativeAddress
  function make13394(env) {
    return H.capture(function readNativeAddress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = r0[1];
              if (r3) { block = 14; continue; }
              r1 = null;
              return r1;
            case 14:
              handler = 59;
              r2 = r0[4];
              r0 = r3.getInitialUrl;
              if (typeof r0 === "function") { block = 40; continue; }
              r1 = r3.initialUrl;
              block = 50; continue;
            case 40:
              handler = 59;
              r0 = r3.getInitialUrl;
              r1 = Reflect.apply(r0, r3, []);
            case 50:
              handler = 59;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
              handler = -1;
              return r0;
            case 59:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F13395 · hostKind
  function make13395(env) {
    return H.capture(function hostKind() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = env;
      r1 = r4[2];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r3 = r4[3];
        if (!(!(r3 === r0))) {
          r2 = r4[5];
          r2 = Reflect.apply(r2, r0, []);
          r4[3] = r2;
          r3 = r2;
        }
        r2 = "inapp";
        if (r3) {
          r2 = "standalone";
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F13396 · canBrowsePrivately
  function make13396(env) {
    return H.capture(function canBrowsePrivately() {
      return false;
    }, env);
  }

  // F13397 · standaloneCapable
  function make13397(env) {
    return H.capture(function standaloneCapable() {
      return true;
    }, env);
  }

  // F13398 · requestCloseHost
  function make13398(env) {
    return H.capture(function requestCloseHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[1];
              if (!r2) { block = 50; continue; }
              r1 = r0[6];
              r0 = void 0;
              r3 = Reflect.apply(r1, r0, []);
              r1 = "standalone";
              if (!(r3 === r1)) { block = 50; continue; }
              handler = 46;
              r1 = r2.close;
              r3 = null;
              if (r1 == r3) { block = 44; continue; }
              r1 = Reflect.apply(r1, r2, []);
            case 44:
              handler = 46;
              block = 48; continue;
            case 46:
              handler = -1;
              r1 = caught;
            case 48:
              handler = -1;
              return r0;
            case 50:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F13399 · requestMinimizeHost
  function make13399(env) {
    return H.capture(function requestMinimizeHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[1];
              if (!r2) { block = 50; continue; }
              r1 = r0[6];
              r0 = void 0;
              r3 = Reflect.apply(r1, r0, []);
              r1 = "standalone";
              if (!(r3 === r1)) { block = 50; continue; }
              handler = 46;
              r1 = r2.minimize;
              r3 = null;
              if (r1 == r3) { block = 44; continue; }
              r1 = Reflect.apply(r1, r2, []);
            case 44:
              handler = 46;
              block = 48; continue;
            case 46:
              handler = -1;
              r1 = caught;
            case 48:
              handler = -1;
              return r0;
            case 50:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F13400 · launchStandaloneBrowser
  function make13400(env) {
    return H.capture(function launchStandaloneBrowser(arg1) {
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

  // F13401 · _launchStandaloneBrowser
  function make13401(env) {
    return H.capture(function _launchStandaloneBrowser() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make24374(r4);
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

  // F24374
  function make24374(env) {
    return H.capture(function fn24374(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make32692(scope));
    }, env);
  }

  // F32692 · ?anon_0_
  function make32692(env) {
    return H.capture(function fn32692(arg1) {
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
              if (r0 === r4) { block = 391; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = null;
              r8 = env.p;
              if (r6 === r7) { block = 357; continue; }
            case 51:
              handler = 329;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 174; continue; }
              if (r5 === r6) { block = 151; continue; }
              if (r3 === r5) { block = 142; continue; }
              if (r3 === r4) { block = 119; continue; }
              r6 = r1[2];
              r6[0] = r0;
              r12 = r6[0];
              r1[4] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = true;
              r12 = r12 === r6;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 119:
              handler = 329;
              r1[4] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 142:
              handler = 329;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 151:
              handler = 329;
              r1[4] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 174:
              handler = 329;
              if (r3 === r5) { block = 320; continue; }
              if (r3 === r4) { block = 301; continue; }
              r12 = H.scope(null);
              r1[2] = r12;
              r6 = r1[0];
              r12[0] = r10;
              r13 = r8[1];
              r14 = r13 == r9;
              r12 = void 0;
              if (r14) { block = 222; continue; }
              r12 = r13.open;
            case 222:
              handler = 329;
              if (!(typeof r12 === "function")) { block = 282; continue; }
              r1[4] = r5;
              r1[1] = r6;
              if (!(r6 == r9)) { block = 246; continue; }
              r1[1] = r9;
            case 246:
              handler = 329;
              r6 = r1[1];
              r12 = Reflect.apply(r12, r10, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 282:
              handler = 329;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 301:
              handler = 329;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 320:
              handler = 329;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 329:
              handler = -1;
              r6 = caught;
              r12 = r1[4];
              if (r11 === r12) { block = 348; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 348:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 357:
              handler = -1;
              if (r3 === r5) { block = 389; continue; }
              if (r3 === r4) { block = 377; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 377:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 389:
              handler = -1;
              throw r0;
            case 391:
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

  return make1894(void 0);
};

// Metro 2491 · useExtensionUniversalLinks
module.exports = function(H) {
  // F2492
  function make2492(env) {
    return H.capture(function module2491(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useExtensionUniversalLinks = make17114(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      return void 0;
    }, env);
  }

  // F17114 · useExtensionUniversalLinks
  function make17114(env) {
    return H.capture(function useExtensionUniversalLinks(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg2);
      scope[1] = value2;
      value2.current = arg2;
      const get_useRef2 = value.useRef;
      const value3 = get_useRef2(arg1);
      scope[2] = value3;
      value3.current = arg1;
      const get_useRef3 = value.useRef;
      const value4 = get_useRef3(null);
      scope[3] = value4;
      const get_useRef4 = value.useRef;
      const value5 = make27456(void 0);
      const value6 = get_useRef4(value5);
      scope[4] = value6;
      const get_useEffect = value.useEffect;
      const value7 = [];
      const value8 = make27457(scope);
      get_useEffect(value8, value7);
      const get_useEffect2 = value.useEffect;
      const value9 = [];
      value9[0] = arg1;
      const value10 = make27458(scope);
      get_useEffect2(value10, value9);
      return void 0;
    }, env);
  }

  // F27456
  function make27456(env) {
    return H.capture(function fn27456() {
      return void 0;
    }, env);
  }

  // F27457
  function make27457(env) {
    return H.capture(function fn27457() {
      const scope = H.scope(env);
      scope[0] = true;
      scope[1] = false;
      const scope2 = H.scope(scope);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make37558(scope2);
      const value3 = get_default(value2);
      scope2[0] = value3;
      scope[2] = make37559(scope2);
      const value4 = env[4];
      value4.current = make34309(scope);
      scope[3] = make34310(env);
      const value5 = get_p[4];
      const get_Linking = value5.Linking;
      const get_addEventListener = get_Linking.addEventListener;
      const value6 = make34311(scope);
      const value7 = Reflect.apply(get_addEventListener, get_Linking, ["url", value6]);
      scope[4] = value7;
      const get_Linking2 = value5.Linking;
      const get_getInitialURL = get_Linking2.getInitialURL;
      const value8 = Reflect.apply(get_getInitialURL, get_Linking2, []);
      const get_then = value8.then;
      const value9 = make34312(scope);
      const value10 = Reflect.apply(get_then, value8, [value9]);
      const get_catch = value10.catch;
      const value11 = make34313(void 0);
      Reflect.apply(get_catch, value10, [value11]);
      return make34314(scope);
    }, env);
  }

  // F27458
  function make27458(env) {
    return H.capture(function fn27458() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      if (r2) {
        r2 = r1[4];
        r1 = r2.current;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34309
  function make34309(env) {
    return H.capture(function fn34309() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env.p;
            r2 = r1[2];
            r2 = r2.current;
            if (!r2) { block = 37; continue; }
            r3 = r1[3];
            r1 = r3.current;
            if (!r1) { block = 37; continue; }
            r1 = env;
            r0 = r1[0];
            if (r0) { block = 41; continue; }
          case 37:
            r0 = void 0;
            return r0;
          case 41:
            r2 = r3.current;
            r0 = null;
            r3.current = r0;
            r1 = r1[2];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F34310 · receive
  function make34310(env) {
    return H.capture(function receive(arg1) {
    }, env);
  }

  // F34311
  function make34311(env) {
    return H.capture(function fn34311(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r2.url;
      r0 = true;
      r1[1] = r0;
      r1 = r1[3];
      if (!(typeof r1 === "function")) {
        r4 = "Trying to call a non-function";
        r1 = H.invalid(r4);
      }
      if (r3) {
        r1 = env.p.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.parseExtensionUniversalLink;
        r1 = Reflect.apply(r1, r0, [r3]);
        if (r1) {
          r1 = env.p;
          r2 = r1[3];
          r2.current = r3;
          r2 = r1[4];
          r1 = r2.current;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34312
  function make34312(env) {
    return H.capture(function fn34312(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[1];
      if (!(r0)) {
        r3 = arg1;
        r1 = r1[3];
        r0 = null;
        if (!(!(r3 == r0))) {
          r3 = null;
        }
        if (!(typeof r1 === "function")) {
          r4 = "Trying to call a non-function";
          r1 = H.invalid(r4);
        }
        if (r3) {
          r1 = env.p.p;
          r2 = r1[0];
          r1 = r1[1];
          r1 = r1[4];
          r0 = void 0;
          r1 = Reflect.apply(r2, r0, [r1]);
          r1 = r1.parseExtensionUniversalLink;
          r1 = Reflect.apply(r1, r0, [r3]);
          if (r1) {
            r1 = env.p;
            r2 = r1[3];
            r2.current = r3;
            r2 = r1[4];
            r1 = r2.current;
            r1 = Reflect.apply(r1, r2, []);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34313
  function make34313(env) {
    return H.capture(function fn34313() {
      return void 0;
    }, env);
  }

  // F34314
  function make34314(env) {
    return H.capture(function fn34314() {
      env[0] = false;
      const get_p = env.p;
      const value = get_p[4];
      value.current = make37560(void 0);
      const value2 = env[4];
      const get_remove = value2.remove;
      Reflect.apply(get_remove, value2, []);
      return void 0;
    }, env);
  }

  // F37558
  function make37558(env) {
    return H.capture(function fn37558(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38599(scope));
    }, env);
  }

  // F37559 · open
  function make37559(env) {
    return H.capture(function open(arg1) {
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

  // F37560
  function make37560(env) {
    return H.capture(function fn37560() {
      return void 0;
    }, env);
  }

  // F38599 · ?anon_0_
  function make38599(env) {
    return H.capture(function fn38599(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 816; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 779; continue; }
              handler = 768;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 504; continue; }
              r5 = 1;
              if (r3 === r5) { block = 495; continue; }
              if (r3 === r4) { block = 476; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r5[1] = r0;
              r7 = r7.p;
              r7 = r7[0];
              if (r7) { block = 118; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 118:
              handler = 768;
              r10 = r5[1];
              r7 = null;
              r5 = r10 == r7;
              r8 = void 0;
              r9 = void 0;
              if (r5) { block = 152; continue; }
              r5 = r1[2];
              r5 = r5[0];
              r5 = r5.slug;
              r9 = r10[r5];
            case 152:
              handler = 768;
              r5 = r1[2];
              r5[2] = r9;
              r5 = r5[2];
              r9 = r5 == r7;
              r10 = void 0;
              if (r9) { block = 179; continue; }
              r10 = r5.entry;
            case 179:
              handler = 768;
              r5 = r1[2];
              r9 = r1[3];
              if (r10) { block = 285; continue; }
              r10 = r9.p.p.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[7];
              r10 = Reflect.apply(r11, r8, [r10]);
              r12 = r10.openExternalUrl;
              r10 = r5[0];
              r14 = r10.slug;
              r10 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r13 = r10.concat;
              r11 = "/";
              r10 = "https://ai-hub.wnluo.com/extensions/";
              r11 = Reflect.apply(r13, r10, [r14, r11]);
              r10 = make39088(r8);
              r10 = Reflect.apply(r12, r8, [r11, r10]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 285:
              handler = 768;
              r9 = r9.p.p;
              r11 = r9[1];
              r10 = r11.current;
              r5 = r5[2];
              r5 = r5.placement;
              r1[1] = r5;
              if (!(r5 == r7)) { block = 324; continue; }
              r5 = "screen";
              r1[1] = r5;
            case 324:
              handler = 768;
              r9 = r1[2];
              r5 = r1[3];
              r7 = r1[1];
              r7 = Reflect.apply(r10, r11, [r7]);
              r5 = r5.p.p.p;
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[8];
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.requestExtensionDeviceEntry;
              r5 = {slug: null, versionName: null, title: null, placement: null, device: null};
              r10 = r9[2];
              r10 = r10.slug;
              r5.slug = r10;
              r10 = r9[2];
              r10 = r10.versionName;
              r5.versionName = r10;
              r10 = r9[2];
              r10 = r10.name;
              r5.title = r10;
              r10 = r9[2];
              r10 = r10.placement;
              r5.placement = r10;
              r9 = r9[2];
              r9 = r9.entry;
              r9 = r9.device;
              r5.device = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 476:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 495:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 504:
              handler = 768;
              r5 = 1;
              if (r3 === r5) { block = 759; continue; }
              if (r3 === r4) { block = 740; continue; }
              r10 = env.p;
              r1[3] = r10;
              r11 = H.scope(null);
              r1[2] = r11;
              r12 = r1[0];
              r7 = void 0;
              r11[0] = r7;
              r11[1] = r7;
              r11[2] = r7;
              r8 = r10.p.p.p;
              r13 = r8[0];
              r9 = r8[1];
              r9 = r9[4];
              r9 = Reflect.apply(r13, r7, [r9]);
              r9 = r9.parseExtensionUniversalLink;
              r9 = Reflect.apply(r9, r7, [r12]);
              r11[0] = r9;
              if (!r9) { block = 606; continue; }
              r10 = r10.p;
              r10 = r10[0];
              if (r10) { block = 625; continue; }
            case 606:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 625:
              handler = 768;
              r10 = r9.slug;
              r9 = r8[0];
              r8 = r8[1];
              if (r10) { block = 679; continue; }
              r10 = r8[5];
              r10 = Reflect.apply(r9, r7, [r10]);
              r10 = r10.openSettingsExtensions;
              r10 = Reflect.apply(r10, r7, []);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 679:
              handler = 768;
              r8 = r8[6];
              r8 = Reflect.apply(r9, r7, [r8]);
              r8 = r8.readInstalled;
              r9 = Reflect.apply(r8, r7, []);
              r8 = r9.catch;
              r7 = make39087(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 740:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 759:
              handler = 768;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 768:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 779:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 814; continue; }
              if (r3 === r4) { block = 802; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 802:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 814:
              handler = -1;
              throw r0;
            case 816:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F39087
  function make39087(env) {
    return H.capture(function fn39087() {
      return null;
    }, env);
  }

  // F39088
  function make39088(env) {
    return H.capture(function fn39088() {
      return null;
    }, env);
  }

  return make2492(void 0);
};

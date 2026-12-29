// Metro 499 · detectSystemLocaleTag
module.exports = function(H) {
  // F500
  function make500(env) {
    return H.capture(function module499(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r2 = H.scope(env);
      r9 = metroRequire;
      r2[0] = r9;
      r10 = exports;
      r8 = dependencies;
      r2[1] = r8;
      r6 = make5639(r2);
      r2[9] = r6;
      r7 = make5643(r2);
      r2[10] = r7;
      r5 = make5644(r2);
      r2[11] = r5;
      r3 = make5645(r2);
      r2[12] = r3;
      r4 = make5647(r2);
      r2[13] = r4;
      r4 = globalThis;
      r14 = H.globalValue("Object");
      r13 = r14.defineProperty;
      r12 = "__esModule";
      r11 = {value: true};
      r11 = Reflect.apply(r13, r14, [r10, r12, r11]);
      r10.detectSystemLocaleTag = r7;
      r11 = make5640(r2);
      r10.getLanguage = r11;
      r11 = make5641(r2);
      r10.getLanguagePreference = r11;
      r10.refreshLanguage = r3;
      r3 = make5646(r2);
      r10.setLanguagePreference = r3;
      r3 = make5642(r2);
      r10.subscribeLanguage = r3;
      r3 = r8[0];
      r0 = void 0;
      r11 = Reflect.apply(r9, r0, [r3]);
      r10 = r11.default;
      r3 = r8[1];
      r3 = Reflect.apply(r9, r0, [r3]);
      r3 = Reflect.apply(r10, r11, [r3]);
      r2[2] = r3;
      r3 = r8[0];
      r11 = Reflect.apply(r9, r0, [r3]);
      r10 = r11.default;
      r3 = r8[2];
      r3 = Reflect.apply(r9, r0, [r3]);
      r3 = Reflect.apply(r10, r11, [r3]);
      r2[3] = r3;
      r3 = r8[3];
      r3 = Reflect.apply(r9, r0, [r3]);
      r2[4] = r3;
      r10 = "dsh.mobile.language.v1";
      r2[5] = r10;
      r10 = "zh-Hans";
      r2[6] = r10;
      r10 = "zh-Hans";
      r2[7] = r10;
      r10 = H.globalValue("Set");
      r11 = void 0;
      r18 = r11;
      r10 = Reflect.construct(r10, []);
      r10 = H.isObject(r10) ? r10 : r11;
      r2[8] = r10;
      r8 = r8[5];
      r8 = Reflect.apply(r9, r0, [r8]);
      r9 = r8.resolveLanguage;
      r8 = r2[6];
      r7 = Reflect.apply(r7, r0, []);
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r8 = r2[7];
      if (!(r7 === r8)) {
        r2[7] = r7;
        r1 = Reflect.apply(r5, r0, []);
        r1 = Reflect.apply(r6, r0, []);
      }
      r1 = Reflect.apply(r5, r0, []);
      r5 = H.globalValue("Promise");
      r4 = r5.resolve;
      r6 = Reflect.apply(r4, r5, []);
      r5 = r6.then;
      r4 = make5648(r2);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.then;
      r4 = make5649(r2);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.catch;
      r4 = make5650(r0);
      r4 = Reflect.apply(r5, r6, [r4]);
      r5 = r3.AppState;
      r4 = r5.addEventListener;
      r3 = "change";
      r2 = make5651(r2);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      return r0;
    }, env);
  }

  // F5639 · emit
  function make5639(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[8];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
              handler = -1;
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

  // F5640 · getLanguage
  function make5640(env) {
    return H.capture(function getLanguage() {
      return env[7];
    }, env);
  }

  // F5641 · getLanguagePreference
  function make5641(env) {
    return H.capture(function getLanguagePreference() {
      return env[6];
    }, env);
  }

  // F5642 · subscribeLanguage
  function make5642(env) {
    return H.capture(function subscribeLanguage(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[8];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make20165(scope);
    }, env);
  }

  // F5643 · detectSystemLocaleTag
  function make5643(env) {
    return H.capture(function detectSystemLocaleTag() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = void 0;
              handler = 65;
              r0 = env;
              r0 = r0[4];
              r3 = r0.I18nManager;
              r0 = r3.getConstants;
              r0 = Reflect.apply(r0, r3, []);
              r1 = r0;
              r3 = null;
              r3 = r0 == r3;
              r2 = void 0;
              if (r3) { block = 45; continue; }
              r2 = r0.localeIdentifier;
            case 45:
              handler = 65;
              r0 = "";
              if (!(typeof r2 === "string")) { block = 63; continue; }
              r0 = r1.localeIdentifier;
            case 63:
              handler = -1;
              return r0;
            case 65:
              handler = -1;
              r0 = caught;
              r0 = "";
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

  // F5644 · pushLanguageToNative
  function make5644(env) {
    return H.capture(function pushLanguageToNative() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              handler = 47;
              r1 = r0[4];
              r1 = r1.NativeModules;
              r3 = r1.DSHKeepAlive;
              r1 = null;
              if (r3 == r1) { block = 45; continue; }
              r2 = r3.setLanguage;
              if (r2 == r1) { block = 45; continue; }
              r1 = r0[7];
              r1 = Reflect.apply(r2, r3, [r1]);
            case 45:
              handler = 47;
              block = 49; continue;
            case 47:
              handler = -1;
              r1 = caught;
            case 49:
              handler = -1;
              r2 = r0[0];
              r0 = r0[1];
              r1 = r0[4];
              r0 = void 0;
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.refreshEntryShortcuts;
              r1 = Reflect.apply(r1, r0, []);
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

  // F5645 · refreshLanguage
  function make5645(env) {
    return H.capture(function refreshLanguage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[5];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.resolveLanguage;
      r4 = r2[6];
      r3 = r2[10];
      r3 = Reflect.apply(r3, r0, []);
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r4 = r2[7];
      if (!(r3 === r4)) {
        r2[7] = r3;
        r3 = r2[11];
        r1 = Reflect.apply(r3, r0, []);
        r2 = r2[9];
        r1 = Reflect.apply(r2, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F5646 · setLanguagePreference
  function make5646(env) {
    return H.capture(function setLanguagePreference(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F5647 · _setLanguagePreference
  function make5647(env) {
    return H.capture(function _setLanguagePreference() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make20166(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F5648
  function make5648(env) {
    return H.capture(function fn5648() {
      const value = env[3];
      const get_default = value.default;
      const get_getItem = get_default.getItem;
      const value2 = env[5];
      return Reflect.apply(get_getItem, get_default, [value2]);
    }, env);
  }

  // F5649
  function make5649(env) {
    return H.capture(function fn5649(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = arg1;
      r6 = r2[0];
      r4 = r2[1];
      r5 = r4[5];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.isLanguagePreference;
      r5 = Reflect.apply(r5, r0, [r3]);
      if (r5) {
        r5 = r2[6];
        if (!(r3 === r5)) {
          r5 = r4[5];
          r5 = Reflect.apply(r6, r0, [r5]);
          r5 = r5.normalizeLanguagePreference;
          r5 = Reflect.apply(r5, r0, [r3]);
          r2[6] = r5;
          r4 = r4[5];
          r4 = Reflect.apply(r6, r0, [r4]);
          r7 = r4.resolveLanguage;
          r6 = r2[6];
          r4 = r2[10];
          r4 = Reflect.apply(r4, r0, []);
          r4 = Reflect.apply(r7, r0, [r6, r4]);
          r6 = r2[7];
          if (!(r4 === r6)) {
            r2[7] = r4;
            r4 = r2[11];
            r1 = Reflect.apply(r4, r0, []);
            r4 = r2[9];
            r1 = Reflect.apply(r4, r0, []);
          }
          r4 = r2[11];
          r1 = Reflect.apply(r4, r0, []);
          r4 = r2[9];
          r1 = Reflect.apply(r4, r0, []);
          if (!(r5 === r3)) {
            r3 = r2[3];
            r4 = r3.default;
            r3 = r4.setItem;
            r2 = r2[5];
            r4 = Reflect.apply(r3, r4, [r2, r5]);
            r3 = r4.catch;
            r2 = make20167(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
          }
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F5650
  function make5650(env) {
    return H.capture(function fn5650() {
      return void 0;
    }, env);
  }

  // F5651
  function make5651(env) {
    return H.capture(function fn5651(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = "active";
      r2 = arg1;
      if (!(!(r2 === r3))) {
        r2 = env;
        r4 = r2[0];
        r3 = r2[1];
        r3 = r3[5];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r5 = r3.resolveLanguage;
        r4 = r2[6];
        r3 = r2[10];
        r3 = Reflect.apply(r3, r0, []);
        r3 = Reflect.apply(r5, r0, [r4, r3]);
        r4 = r2[7];
        if (!(r3 === r4)) {
          r2[7] = r3;
          r3 = r2[11];
          r1 = Reflect.apply(r3, r0, []);
          r2 = r2[9];
          r0 = Reflect.apply(r2, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20165
  function make20165(env) {
    return H.capture(function fn20165() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F20166
  function make20166(env) {
    return H.capture(function fn20166(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make30763(scope));
    }, env);
  }

  // F20167
  function make20167(env) {
    return H.capture(function fn20167() {
      return void 0;
    }, env);
  }

  // F30763 · ?anon_0_
  function make30763(env) {
    return H.capture(function fn30763(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 354; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 320; continue; }
            case 49:
              handler = 292;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[3] = r10;
              block = 118; continue;
            case 82:
              handler = 292;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 292;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 114:
              handler = 292;
              r1[3] = r10;
            case 118:
              handler = 292;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 292;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 264; continue; }
              r13 = r1[0];
              r11 = r9[0];
              r6 = r9[1];
              r6 = r6[5];
              r6 = Reflect.apply(r11, r8, [r6]);
              r6 = r6.normalizeLanguagePreference;
              r6 = Reflect.apply(r6, r8, [r13]);
              r9[6] = r6;
              r6 = r9[12];
              r6 = Reflect.apply(r6, r8, []);
              r6 = r9[11];
              r6 = Reflect.apply(r6, r8, []);
              r6 = r9[9];
              r6 = Reflect.apply(r6, r8, []);
              r1[3] = r5;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.setItem;
              r6 = r9[5];
              r11 = Reflect.apply(r11, r12, [r6, r13]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 264:
              handler = 292;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 283:
              handler = 292;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 292:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 311; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 311:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 320:
              handler = -1;
              if (r3 === r5) { block = 352; continue; }
              if (r3 === r4) { block = 340; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 340:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 352:
              handler = -1;
              throw r0;
            case 354:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make500(void 0);
};

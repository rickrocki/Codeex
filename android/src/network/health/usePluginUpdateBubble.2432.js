// Metro 2432 · usePluginUpdateBubble
module.exports = function(H) {
  // F2433
  function make2433(env) {
    return H.capture(function module2432(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePluginUpdateBubble = make16795(scope);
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
      scope[4] = 3000;
      return void 0;
    }, env);
  }

  // F16795 · usePluginUpdateBubble
  function make16795(env) {
    return H.capture(function usePluginUpdateBubble(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = env[3];
      const get_useRef = value.useRef;
      const value2 = get_useRef(false);
      scope[1] = value2;
      const get_useRef2 = value.useRef;
      const value3 = get_useRef2(0);
      scope[2] = value3;
      const get_map = arg1.map;
      const value4 = make27274(void 0);
      const value5 = Reflect.apply(get_map, arg1, [value4]);
      const get_join = value5.join;
      const value6 = Reflect.apply(get_join, value5, ["\u0001"]);
      scope[3] = value6;
      const get_useEffect = value.useEffect;
      const value7 = [];
      value7[0] = value6;
      value7[1] = arg2;
      const value8 = make27275(scope);
      get_useEffect(value8, value7);
      return void 0;
    }, env);
  }

  // F27274
  function make27274(env) {
    return H.capture(function fn27274(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F27275
  function make27275(env) {
    return H.capture(function fn27275() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r5 = r2[3];
      if (r5) {
        r2 = r2[1];
        r2 = r2.current;
        if (!(r2)) {
          r2 = H.scope(env);
          r4 = r5.split;
          r3 = "\u0001";
          r3 = Reflect.apply(r4, r5, [r3]);
          r2[0] = r3;
          r0 = false;
          r2[1] = r0;
          r2[2] = r0;
          r7 = make34180(r2);
          r2[3] = r7;
          r4 = globalThis;
          r5 = H.globalValue("setTimeout");
          r3 = env.p;
          r1 = r3[4];
          r0 = void 0;
          r5 = Reflect.apply(r5, r0, [r7, r1]);
          r2[4] = r5;
          r6 = H.globalValue("setInterval");
          r4 = r3[0];
          r3 = r3[1];
          r5 = r3[4];
          r5 = Reflect.apply(r4, r0, [r5]);
          r5 = r5.PLUGIN_CHECK_MIN_INTERVAL_MS;
          r5 = Reflect.apply(r6, r0, [r7, r5]);
          r2[5] = r5;
          r3 = r3[3];
          r3 = Reflect.apply(r4, r0, [r3]);
          r4 = r3.onAppResume;
          r3 = make34181(r2);
          r3 = Reflect.apply(r4, r0, [r3]);
          r2[6] = r3;
          r2 = make34182(r2);
          return r2;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34180 · probe
  function make34180(env) {
    return H.capture(function probe() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r0 = r2[1];
      if (!(r0)) {
        r0 = r2[2];
        if (!(r0)) {
          r4 = env.p;
          r3 = r4[1];
          r3 = r3.current;
          if (!(r3)) {
            r3 = env.p.p;
            r6 = r3[0];
            r5 = r3[1];
            r7 = r5[3];
            r0 = void 0;
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.isAppActive;
            r7 = Reflect.apply(r7, r0, []);
            if (r7) {
              r5 = r5[4];
              r5 = Reflect.apply(r6, r0, [r5]);
              r8 = r5.pluginCheckDue;
              r5 = r4[2];
              r7 = r5.current;
              r4 = globalThis;
              r9 = H.globalValue("Date");
              r6 = r9.now;
              r6 = Reflect.apply(r6, r9, []);
              r6 = Reflect.apply(r8, r0, [r7, r6]);
              if (!(r6)) {
                return r0;
              }
              r6 = H.globalValue("Date");
              r4 = r6.now;
              r4 = Reflect.apply(r4, r6, []);
              r5.current = r4;
              r1 = true;
              r2[2] = r1;
              r3 = r3[2];
              r3 = r3.default;
              r2 = make37474(r2);
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = Reflect.apply(r2, r0, []);
              return r0;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34181
  function make34181(env) {
    return H.capture(function fn34181() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[3];
      if (!(typeof r3 === "function")) {
        r11 = "Trying to call a non-function";
        r3 = H.invalid(r11);
      }
      r0 = r2[1];
      if (!(r0)) {
        r0 = r2[2];
        if (!(r0)) {
          r4 = env.p;
          r3 = r4[1];
          r3 = r3.current;
          if (!(r3)) {
            r3 = env.p.p;
            r6 = r3[0];
            r5 = r3[1];
            r7 = r5[3];
            r0 = void 0;
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.isAppActive;
            r7 = Reflect.apply(r7, r0, []);
            if (r7) {
              r5 = r5[4];
              r5 = Reflect.apply(r6, r0, [r5]);
              r8 = r5.pluginCheckDue;
              r5 = r4[2];
              r7 = r5.current;
              r4 = globalThis;
              r9 = H.globalValue("Date");
              r6 = r9.now;
              r6 = Reflect.apply(r6, r9, []);
              r6 = Reflect.apply(r8, r0, [r7, r6]);
              if (r6) {
                r6 = H.globalValue("Date");
                r4 = r6.now;
                r4 = Reflect.apply(r4, r6, []);
                r5.current = r4;
                r1 = true;
                r2[2] = r1;
                r3 = r3[2];
                r3 = r3.default;
                r2 = make37474(r2);
                r2 = Reflect.apply(r3, r0, [r2]);
                r2 = Reflect.apply(r2, r0, []);
              }
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34182
  function make34182(env) {
    return H.capture(function fn34182() {
      env[1] = true;
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[4];
      global_clearTimeout(value);
      const global_clearInterval = H.globalValue("clearInterval");
      const value2 = env[5];
      global_clearInterval(value2);
      const value3 = env[6];
      value3();
      return void 0;
    }, env);
  }

  // F37474
  function make37474(env) {
    return H.capture(function fn37474() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38583(scope));
    }, env);
  }

  // F38583 · ?anon_0_
  function make38583(env) {
    return H.capture(function fn38583() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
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
              if (r0 === r4) { block = 992; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 4;
              r15 = 0;
              r14 = false;
              r13 = null;
              r12 = 5;
              r11 = env.p;
              r10 = void 0;
              r9 = 6;
              r8 = true;
              if (r17 === r7) { block = 958; continue; }
            case 64:
              handler = 884;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r15 === r17) { block = 570; continue; }
              if (r5 === r17) { block = 549; continue; }
              if (r4 === r17) { block = 529; continue; }
              if (r7 === r17) { block = 523; continue; }
              if (r16 === r17) { block = 386; continue; }
              if (r12 === r17) { block = 308; continue; }
              if (r3 === r5) { block = 299; continue; }
              if (r3 === r4) { block = 257; continue; }
              r18 = r1[2];
              r17 = r1[3];
              r18[3] = r0;
              r18 = r17[1];
              if (r18) { block = 248; continue; }
              r17 = r17.p;
              r17 = r17[1];
              r17 = r17.current;
              if (r17) { block = 248; continue; }
              r17 = r1[2];
              r17 = r17[3];
              r17 = r17.updateAvailable;
              if (!r17) { block = 248; continue; }
              r17 = r1[3];
              r18 = r17.p;
              r18 = r18[1];
              r18.current = r8;
              r17 = r17.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r10, [r17]);
              r17 = r17.showPluginBubble;
              r17 = Reflect.apply(r17, r10, []);
              r1[5] = r5;
              r17 = r1[0];
              H.close(r17, false);
              block = 825; continue;
            case 248:
              handler = 884;
              r1[5] = r5;
              block = 640; continue;
            case 257:
              handler = 884;
              r1[5] = r5;
              r17 = r1[0];
              H.close(r17, false);
              r1[5] = r15;
              r17 = r1[3];
              r17[2] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 299:
              handler = 884;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 308:
              handler = 884;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 335; continue; }
              r18 = r1[2];
              r17 = r0.supported === false ? undefined : r0.source;
              r18[2] = r17;
              r1[5] = r7;
              block = 398; continue;
            case 335:
              handler = 884;
              r1[5] = r5;
              r17 = r1[0];
              H.close(r17, false);
              r1[5] = r15;
              r17 = r1[3];
              r17[2] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 377:
              handler = 884;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 386:
              handler = 884;
              r17 = r1[2];
              r1[5] = r7;
              r17[2] = r13;
            case 398:
              handler = 884;
              r17 = r1[3];
              r18 = r17[1];
              if (r18) { block = 517; continue; }
              r17 = r17.p;
              r17 = r17[1];
              r17 = r17.current;
              if (r17) { block = 517; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[4];
              r18 = Reflect.apply(r19, r10, [r18]);
              r18 = r18.pluginUpdateCheckable;
              r17 = r17[2];
              r17 = Reflect.apply(r18, r10, [r17]);
              if (!r17) { block = 517; continue; }
              r17 = r1[2];
              r18 = r17[1];
              r17 = r18.pluginUpdateCheck;
              r18 = Reflect.apply(r17, r18, []);
              r1[6] = r9;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 517:
              handler = 884;
              r1[5] = r5;
              block = 640; continue;
            case 523:
              handler = 884;
              r1[5] = r5;
              block = 640; continue;
            case 529:
              handler = 884;
              r17 = r1[4];
              r6 = r17;
              r1[5] = r5;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 549:
              handler = 884;
              r18 = r1[3];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r15;
              r18[2] = r14;
              throw r17;
            case 570:
              handler = 884;
              if (r3 === r5) { block = 875; continue; }
              if (r3 === r4) { block = 856; continue; }
              r1[3] = r11;
              r17 = H.scope(null);
              r1[2] = r17;
              r17[0] = r10;
              r17[1] = r10;
              r17[2] = r10;
              r17[3] = r10;
              r1[5] = r5;
              r17 = r11[0];
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 640:
              handler = 884;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r19 = step.value; } else { r17 = r19 = void 0; };
              r1[0] = r17;
              if (r17 === r10) { block = 825; continue; }
              r18 = r1[2];
              r17 = r1[3];
              r1[5] = r4;
              r18[0] = r19;
              r18 = r17[1];
              if (r18) { block = 814; continue; }
              r17 = r17.p;
              r17 = r17[1];
              r17 = r17.current;
              if (r17) { block = 814; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r20 = r17[0];
              r17 = r20 == r13;
              r18 = void 0;
              if (r17) { block = 744; continue; }
              r17 = r1[2];
              r19 = r20.get;
              r17 = r17[0];
              r18 = Reflect.apply(r19, r20, [r17]);
            case 744:
              handler = 884;
              r17 = r1[2];
              r17[1] = r18;
              r18 = r17[1];
              if (r18) { block = 765; continue; }
              r1[5] = r5;
              block = 640; continue;
            case 765:
              handler = 884;
              r17[2] = r13;
              r1[5] = r16;
              r18 = r17[1];
              r17 = r18.pluginUpdateStatus;
              r18 = Reflect.apply(r17, r18, []);
              r1[6] = r12;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 814:
              handler = 884;
              r1[5] = r5;
              r17 = r1[0];
              H.close(r17, false);
            case 825:
              handler = 884;
              r1[5] = r15;
              r17 = r1[3];
              r17[2] = r14;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 856:
              handler = 884;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 875:
              handler = 884;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 884:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r15 === r17) { block = 949; continue; }
              if (r5 === r17) { block = 940; continue; }
              if (r4 === r17) { block = 931; continue; }
              if (r7 === r17) { block = 922; continue; }
              r1[6] = r16;
              block = 64; continue;
            case 922:
              handler = -1;
              r1[6] = r7;
              block = 64; continue;
            case 931:
              handler = -1;
              r1[6] = r4;
              block = 64; continue;
            case 940:
              handler = -1;
              r1[6] = r5;
              block = 64; continue;
            case 949:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 958:
              handler = -1;
              if (r3 === r5) { block = 990; continue; }
              if (r3 === r4) { block = 978; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 978:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 990:
              handler = -1;
              throw r0;
            case 992:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  return make2433(void 0);
};

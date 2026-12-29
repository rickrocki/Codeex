// Metro 2405 · useStartup
module.exports = function(H) {
  // F2406
  function make2406(env) {
    return H.capture(function module2405(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useStartup = make16615(scope);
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

  // F16615 · useStartup
  function make16615(env) {
    return H.capture(function useStartup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = H.scope(env);
            r11 = arg1;
            r8[0] = r11;
            r9 = r4[3];
            r6 = r9.useState;
            r5 = {devices: null, route: null, report: null, failed: false, keychainUnavailable: false};
            r7 = [];
            r5.devices = r7;
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, [r5]);
            r10 = r6;
            r5 = H.begin(r10);
            r6 = r10;
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r6 = r5;
            r1 = r6 === r2;
            r6 = void 0;
            if (r1) { block = 75; continue; }
            r6 = r7;
          case 75:
            r7 = void 0;
            if (r1) { block = 105; continue; }
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r12 = r5;
            r3 = r12 === r2;
            r7 = void 0;
            r1 = r3;
            if (r3) { block = 105; continue; }
            r7 = r10;
            r1 = r3;
          case 105:
            r8[1] = r7;
            if (r1) { block = 115; continue; }
            H.close(r5, false);
          case 115:
            r7 = r4[0];
            r4 = r4[1];
            r5 = r4[4];
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.useRetryFeedback;
            r10 = Reflect.apply(r5, r2, []);
            r5 = r10.begin;
            r8[2] = r5;
            r12 = r10.finish;
            r8[3] = r12;
            r10 = r9.useState;
            r0 = 0;
            r13 = Reflect.apply(r10, r2, [r0]);
            r15 = r13;
            r10 = H.begin(r15);
            r13 = r15;
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r13 = r10;
            r1 = r13 === r2;
            r13 = void 0;
            if (r1) { block = 202; continue; }
            r13 = r14;
          case 202:
            r14 = void 0;
            if (r1) { block = 232; continue; }
            step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
            r16 = r10;
            r3 = r16 === r2;
            r14 = void 0;
            r1 = r3;
            if (r3) { block = 232; continue; }
            r14 = r15;
            r1 = r3;
          case 232:
            r8[4] = r14;
            if (r1) { block = 242; continue; }
            H.close(r10, false);
          case 242:
            r14 = r9.useCallback;
            r10 = [];
            r10[0] = r5;
            r5 = make27167(r8);
            r5 = Reflect.apply(r14, r2, [r5, r10]);
            r10 = r9.useEffect;
            r9 = [];
            r9[0] = r13;
            r9[1] = r12;
            r9[2] = r11;
            r8 = make27168(r8);
            r8 = Reflect.apply(r10, r2, [r8, r9]);
            r4 = r4[7];
            r4 = Reflect.apply(r7, r2, [r4]);
            r4 = r4.usePromoScene;
            r4 = Reflect.apply(r4, r2, []);
            r1 = null;
            r1 = r4 == r1;
            r7 = void 0;
            if (r1) { block = 334; continue; }
            r7 = r4.devices;
          case 334:
            if (!r7) { block = 355; continue; }
            r7 = r4.sessions;
            if (!r7) { block = 355; continue; }
            r4 = r4.workspaces;
            if (r4) { block = 375; continue; }
          case 355:
            r4 = {};
            r18 = r4;
            r17 = r6;
            r7 = H.spread(r18, r17);
            H.own(r4, "retry", r5);
            return r4;
          case 375:
            r4 = {};
            r18 = r4;
            r17 = r6;
            r6 = H.spread(r18, r17);
            H.own(r4, "retry", r5);
            r1 = false;
            H.own(r4, "failed", r1);
            r5 = {ok: true, devices: null};
            r6 = [];
            r5.devices = r6;
            H.own(r4, "report", r5);
            r5 = [];
            H.own(r4, "devices", r5);
            r5 = {device: null, chat: null, page: "list"};
            H.own(r4, "route", r5);
            return r4;
        }
      }
    }, env);
  }

  // F27167
  function make27167(env) {
    return H.capture(function fn27167() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[2];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      if (r2) {
        r2 = r1[4];
        r1 = make34113(r0);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F27168
  function make27168(env) {
    return H.capture(function fn27168() {
      const scope = H.scope(env);
      scope[0] = false;
      scope[1] = null;
      scope[2] = 0;
      scope[3] = false;
      scope[4] = false;
      scope[5] = false;
      const value = env[1];
      const value2 = make34114(void 0);
      value(value2);
      scope[6] = make34115(void 0);
      const fn_publishPreferred = make34116(scope);
      scope[7] = fn_publishPreferred;
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[5];
      const value6 = value3(value5);
      const get_readStartup = value6.readStartup;
      const value7 = get_readStartup(fn_publishPreferred);
      scope[8] = value7;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value8 = get_p[2];
      const get_default = value8.default;
      const value9 = make37437(scope2);
      const value10 = get_default(value9);
      scope2[0] = value10;
      const fn_publishCached = make37438(scope2);
      const value11 = fn_publishCached();
      const get_catch = value11.catch;
      const value12 = make34117(void 0);
      Reflect.apply(get_catch, value11, [value12]);
      const scope3 = H.scope(scope);
      scope3[0] = void 0;
      const get_default2 = value8.default;
      const value13 = make37439(scope3);
      const value14 = get_default2(value13);
      scope3[0] = value14;
      const fn_finishRead = make37440(scope3);
      scope[9] = fn_finishRead;
      const fn_fail = make34118(scope);
      scope[10] = fn_fail;
      const get_firstRead = value7.firstRead;
      const get_then = get_firstRead.then;
      const value15 = Reflect.apply(get_then, get_firstRead, [fn_finishRead]);
      const get_catch2 = value15.catch;
      Reflect.apply(get_catch2, value15, [fn_fail]);
      const value16 = get_p[4];
      const get_AppState = value16.AppState;
      const get_addEventListener = get_AppState.addEventListener;
      const value17 = make34119(scope);
      const value18 = Reflect.apply(get_addEventListener, get_AppState, ["change", value17]);
      scope[11] = value18;
      return make34120(scope);
    }, env);
  }

  // F34113
  function make34113(env) {
    return H.capture(function fn34113(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F34114
  function make34114(env) {
    return H.capture(function fn34114(arg1) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "failed", false);
      return value;
    }, env);
  }

  // F34115 · mergeRoute
  function make34115(env) {
    return H.capture(function mergeRoute(arg1, arg2) {
    }, env);
  }

  // F34116 · publishPreferred
  function make34116(env) {
    return H.capture(function publishPreferred(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r4 = r4.device;
      r3[1] = r4;
      r5 = env;
      r0 = r5[0];
      if (!(r0)) {
        if (r4) {
          r5 = r4.enabled;
          r0 = false;
          if (!(r5 === r0)) {
            r5 = r4.session;
            r1 = null;
            r2 = r5 == r1;
            r0 = void 0;
            r4 = void 0;
            if (!(r2)) {
              r4 = r5.credentialRevokedAt;
            }
            if (!(r4)) {
              r4 = env.p;
              r5 = r4[0];
              if (!(r5 == r1)) {
                r5 = Reflect.apply(r5, r0, []);
              }
              r4 = r4[1];
              r3 = make37436(r3);
              r3 = Reflect.apply(r4, r0, [r3]);
              return r0;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34117
  function make34117(env) {
    return H.capture(function fn34117() {
      return void 0;
    }, env);
  }

  // F34118 · fail
  function make34118(env) {
    return H.capture(function fail() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r2 = env.p;
        r3 = r2[0];
        r0 = null;
        if (!(r3 == r0)) {
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, []);
        }
        r4 = r2[1];
        r0 = void 0;
        r3 = make37441(r0);
        r3 = Reflect.apply(r4, r0, [r3]);
        r2 = r2[3];
        r1 = false;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34119
  function make34119(env) {
    return H.capture(function fn34119(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = "active";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r1 = r1[4];
        if (!(r1)) {
          r1 = env.p;
          r2 = r1[4];
          r0 = void 0;
          r1 = make37442(r0);
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34120
  function make34120(env) {
    return H.capture(function fn34120() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = true;
      r1[0] = r0;
      r2 = r1[1];
      r0 = null;
      if (!(r2 === r0)) {
        r2 = globalThis;
        r3 = H.globalValue("clearTimeout");
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1[11];
      r1 = r2.remove;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37436
  function make37436(env) {
    return H.capture(function fn37436(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = r1.route;
      if (!(r2)) {
        r3 = env;
        r0 = true;
        r2 = env.p;
        r2[5] = r0;
        r2 = {};
        r7 = r2;
        r6 = r1;
        r4 = H.spread(r7, r6);
        r5 = r3[1];
        r4 = [];
        r4[0] = r5;
        H.own(r2, "devices", r4);
        r3 = r3[0];
        H.own(r2, "route", r3);
        r3 = {ok: true, devices: null};
        r4 = [];
        r4[0] = r5;
        r3.devices = r4;
        H.own(r2, "report", r3);
        return r2;
      }
      return r1;
    }, env);
  }

  // F37437
  function make37437(env) {
    return H.capture(function fn37437() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38567(scope));
    }, env);
  }

  // F37438 · publishCached
  function make37438(env) {
    return H.capture(function publishCached() {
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

  // F37439
  function make37439(env) {
    return H.capture(function fn37439(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38568(scope));
    }, env);
  }

  // F37440 · finishRead
  function make37440(env) {
    return H.capture(function finishRead(arg1) {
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

  // F37441
  function make37441(env) {
    return H.capture(function fn37441(arg1) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "failed", true);
      return value;
    }, env);
  }

  // F37442
  function make37442(env) {
    return H.capture(function fn37442(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F38567 · ?anon_0_
  function make38567(env) {
    return H.capture(function fn38567() {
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
              if (r0 === r4) { block = 566; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 529; continue; }
              handler = 518;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 402; continue; }
              r5 = 1;
              if (r5 === r7) { block = 280; continue; }
              if (r3 === r5) { block = 271; continue; }
              if (r3 === r4) { block = 252; continue; }
              r11 = r1[0];
              r7 = r1[1];
              r11[1] = r0;
              r10 = r7.p;
              r8 = r10[0];
              if (r8) { block = 233; continue; }
              r8 = r7.p.p.p;
              r12 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r12, r9, [r8]);
              r13 = r8.startupRoute;
              r12 = r11[0];
              r8 = r11[1];
              r8 = Reflect.apply(r13, r9, [r12, r8]);
              r11[2] = r8;
              r8 = r10[5];
              r11[3] = r8;
              r8 = false;
              r10[5] = r8;
              r7 = r7.p.p;
              r7 = r7[0];
              r8 = null;
              if (r7 == r8) { block = 188; continue; }
              r7 = Reflect.apply(r7, r9, []);
            case 188:
              handler = 518;
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p;
              r8 = r8[1];
              r7 = make39047(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 233:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 252:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 271:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 280:
              handler = 518;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 374; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8[0] = r0;
              r7 = r7.p;
              r9 = r7[0];
              if (r9) { block = 355; continue; }
              r8 = r8[0];
              if (!r8) { block = 355; continue; }
              r7 = r7[8];
              r7 = r7.preferences;
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 355:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 374:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 393:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 402:
              handler = 518;
              r5 = 1;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 490; continue; }
              r7 = env.p;
              r1[1] = r7;
              r7 = r7.p;
              r9 = H.scope(r7);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r7 = r7[8];
              r7 = r7.cachedRead;
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 490:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 509:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 518:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 529:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 564; continue; }
              if (r3 === r4) { block = 552; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 552:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 564:
              handler = -1;
              throw r0;
            case 566:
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

  // F38568 · ?anon_0_
  function make38568(env) {
    return H.capture(function fn38568(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 1066; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1029; continue; }
              handler = 1018;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 857; continue; }
              r5 = 1;
              if (r5 === r7) { block = 348; continue; }
              if (r3 === r5) { block = 339; continue; }
              if (r3 === r4) { block = 320; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[5] = r0;
              r9 = r8.p;
              r9 = r9[0];
              if (r9) { block = 301; continue; }
              r8 = r8.p.p;
              r9 = r8[1];
              r11 = void 0;
              r8 = make39050(r7);
              r8 = Reflect.apply(r9, r11, [r8]);
              r7 = r7[4];
              if (!r7) { block = 282; continue; }
              r7 = r1[1];
              r10 = r7[3];
              r9 = r1[2];
              r7 = r9.p.p.p;
              r12 = r7[0];
              r8 = r7[1];
              r8 = r8[5];
              r8 = Reflect.apply(r12, r11, [r8]);
              r8 = r8.STARTUP_RETRY_MS;
              if (r10) { block = 203; continue; }
              r12 = r9.p;
              r9 = r12[2];
              r10 = r9 + r5;
              r12[2] = r10;
              r9 = r8[r9];
              block = 239; continue;
            case 203:
              handler = 1018;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = r7.STARTUP_RETRY_MS;
              r7 = r7.length;
              r7 = r7 - r5;
              r9 = r8[r7];
            case 239:
              handler = 1018;
              r8 = r1[1];
              r7 = r1[2];
              r8[6] = r9;
              r9 = globalThis;
              r10 = H.globalValue("setTimeout");
              r9 = r8[6];
              r8 = make39051(r8);
              r8 = Reflect.apply(r10, r11, [r8, r9]);
              r7 = r7.p;
              r7[1] = r8;
            case 282:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 301:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 320:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 339:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 348:
              handler = 1018;
              if (r3 === r5) { block = 848; continue; }
              if (r3 === r4) { block = 829; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r10 = r8.p;
              r9 = r10[0];
              if (r9) { block = 810; continue; }
              r8 = r8.p.p.p;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r12 = r8.startupRoute;
              r11 = r7[0];
              r8 = r7[1];
              r8 = Reflect.apply(r12, r9, [r11, r8]);
              r7[2] = r8;
              r8 = r7[0];
              r8 = r8.ok;
              r10[4] = r8;
              r8 = false;
              r10[5] = r8;
              r7 = r7[0];
              r7 = r7.ok;
              r8 = !r7;
              if (r7) { block = 489; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r10 = r7.exhausted;
              r7 = true;
              r8 = r10 === r7;
            case 489:
              handler = 1018;
              r7 = r1[1];
              r7[3] = r8;
              r7 = r7[0];
              r7 = r7.ok;
              r8 = !r7;
              if (r7) { block = 583; continue; }
              r7 = r1[1];
              r11 = r7[3];
              r7 = r1[2];
              r10 = r7.p;
              if (r11) { block = 573; continue; }
              r11 = r10[2];
              r7 = r7.p.p.p;
              r12 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r12, r9, [r7]);
              r7 = r7.STARTUP_RETRY_MS;
              r7 = r7.length;
              r7 = r11 < r7;
              block = 580; continue;
            case 573:
              handler = 1018;
              r10 = r10[3];
              r7 = !r10;
            case 580:
              handler = 1018;
              r8 = r7;
            case 583:
              handler = 1018;
              r7 = r1[1];
              r7[4] = r8;
              r8 = r7[3];
              if (!r8) { block = 619; continue; }
              r8 = r7[4];
              if (!r8) { block = 619; continue; }
              r8 = r1[2];
              r10 = true;
              r8 = r8.p;
              r8[3] = r10;
            case 619:
              handler = 1018;
              r7 = r7[0];
              r7 = r7.ok;
              if (r7) { block = 642; continue; }
              r7 = r1[1];
              r7 = r7[4];
              if (r7) { block = 672; continue; }
            case 642:
              handler = 1018;
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8.p.p;
              r8 = r8[3];
              r7 = r7[0];
              r7 = r7.ok;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 672:
              handler = 1018;
              r7 = r1[2];
              r7 = r7.p.p;
              r7 = r7[0];
              r8 = null;
              if (r7 == r8) { block = 694; continue; }
              r7 = Reflect.apply(r7, r9, []);
            case 694:
              handler = 1018;
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8.p.p;
              r10 = r8[1];
              r8 = make39048(r7);
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7[0];
              r7 = r7.ok;
              if (!r7) { block = 765; continue; }
              r7 = r1[1];
              r8 = r7[2];
              if (!r8) { block = 765; continue; }
              r8 = r1[2];
              r8 = r8.p.p;
              r8 = r8[1];
              r7 = make39049(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
            case 765:
              handler = 1018;
              r7 = r1[2];
              r7 = r7.p;
              r7 = r7[8];
              r7 = r7.keychainUnavailable;
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 810:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 829:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 848:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 857:
              handler = 1018;
              r5 = 1;
              if (r3 === r5) { block = 1009; continue; }
              if (r3 === r4) { block = 990; continue; }
              r7 = env.p;
              r1[2] = r7;
              r7 = r7.p;
              r9 = H.scope(r7);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r9[2] = r8;
              r9[3] = r8;
              r9[4] = r8;
              r9[5] = r8;
              r9[6] = r8;
              r8 = r7[0];
              if (r8) { block = 971; continue; }
              r7 = r7[8];
              r7 = r7.preferences;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 971:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 990:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1009:
              handler = 1018;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1018:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1029:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1064; continue; }
              if (r3 === r4) { block = 1052; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1052:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1064:
              handler = -1;
              throw r0;
            case 1066:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39047
  function make39047(env) {
    return H.capture(function fn39047(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r1 = r5.report;
            if (!r1) { block = 28; continue; }
            r0 = r3[3];
            r1 = r5;
            if (!r0) { block = 180; continue; }
          case 28:
            r2 = {};
            r9 = r2;
            r8 = r5;
            r4 = H.spread(r9, r8);
            r4 = r3[0];
            r4 = r4.devices;
            H.own(r2, "devices", r4);
            r4 = env.p;
            r4 = r4[6];
            r5 = r5.route;
            r6 = r3[2];
            if (typeof r4 === "function") { block = 91; continue; }
            r9 = "Trying to call a non-function";
            r4 = H.invalid(r9);
          case 91:
            if (!r5) { block = 149; continue; }
            r0 = null;
            r0 = r6 == r0;
            r4 = void 0;
            if (r0) { block = 111; continue; }
            r4 = r6.chat;
          case 111:
            if (!r4) { block = 149; continue; }
            r4 = r5.chat;
            if (r4) { block = 149; continue; }
            r4 = {};
            r9 = r4;
            r8 = r5;
            r7 = H.spread(r9, r8);
            r7 = r6.chat;
            H.own(r4, "chat", r7);
            block = 161; continue;
          case 149:
            r0 = null;
            if (!(r5 == r0)) { block = 158; continue; }
            r5 = r6;
          case 158:
            r4 = r5;
          case 161:
            H.own(r2, "route", r4);
            r3 = r3[0];
            H.own(r2, "report", r3);
            r1 = r2;
          case 180:
            return r1;
        }
      }
    }, env);
  }

  // F39048
  function make39048(env) {
    return H.capture(function fn39048(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = env;
      r3 = arg1;
      r5 = r4[0];
      r2 = r5.ok;
      if (!(r2)) {
        r6 = r3.devices;
      } else {
        r6 = r5.devices;
      }
      r2 = {devices: null, route: null, report: null, failed: null, keychainUnavailable: null};
      r2.devices = r6;
      r6 = r3.route;
      r0 = null;
      if (!(!(r6 == r0))) {
        r6 = r4[2];
      }
      r2.route = r6;
      r2.report = r5;
      r5 = r5.ok;
      r0 = !r5;
      if (!(r5)) {
        r1 = r4[4];
        r0 = !r1;
      }
      r2.failed = r0;
      r3 = r3.keychainUnavailable;
      r2.keychainUnavailable = r3;
      return r2;
    }, env);
  }

  // F39049
  function make39049(env) {
    return H.capture(function fn39049(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r4 = r3.route;
      r1 = r2[2];
      r0 = r3;
      if (!(r4 === r1)) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r3 = H.spread(r6, r5);
        r2 = r2[2];
        H.own(r1, "route", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F39050
  function make39050(env) {
    return H.capture(function fn39050(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[5];
      H.own(value, "keychainUnavailable", value2);
      return value;
    }, env);
  }

  // F39051
  function make39051(env) {
    return H.capture(function fn39051() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r2 = env.p;
      r1 = null;
      r2[1] = r1;
      r3 = env.p.p.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[6];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.loadDevicesWithStatus;
      r3 = r5[1];
      r3 = r3.restoreLastChat;
      r6 = null;
      if (r3) {
        r3 = r5[1];
        r7 = r3.lastChat;
        r1 = r7 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r7.deviceId;
        }
        r6 = r3;
      }
      r3 = {preferredDeviceIds: null, onPreferredDevice: null};
      r8 = [];
      r8[0] = r6;
      r6 = r5[1];
      r6 = r6.activeId;
      r8[1] = r6;
      r7 = r8.filter;
      r6 = make39233(r0);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3.preferredDeviceIds = r6;
      r5 = make39234(r5);
      r3.onPreferredDevice = r5;
      r5 = Reflect.apply(r4, r0, [r3]);
      r4 = r5.then;
      r3 = r2[9];
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r4.catch;
      r2 = r2[10];
      r2 = Reflect.apply(r3, r4, [r2]);
      return r0;
    }, env);
  }

  // F39233
  function make39233(env) {
    return H.capture(function fn39233(arg1) {
      const value = !arg1;
      return !value;
    }, env);
  }

  // F39234 · onPreferredDevice
  function make39234(env) {
    return H.capture(function onPreferredDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r4 = env.p;
      r3 = r4[7];
      r5 = env.p.p.p;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[5];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r8 = r5.startupRoute;
      r6 = {ok: true, devices: null};
      r5 = [];
      r5[0] = r7;
      r6.devices = r5;
      r5 = env;
      r5 = r5[1];
      r5 = Reflect.apply(r8, r0, [r6, r5]);
      r2 = null;
      if (!(!(r5 == r2))) {
        r6 = {device: null, chat: null, page: "list"};
        r6.device = r7;
        r5 = r6;
      }
      if (!(typeof r3 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r3 = H.scope(r4);
      r3[0] = r5;
      r5 = r5.device;
      r3[1] = r5;
      r1 = r4[0];
      if (!(r1)) {
        if (r5) {
          r6 = r5.enabled;
          r1 = false;
          if (!(r6 === r1)) {
            r6 = r5.session;
            r1 = r6 == r2;
            r5 = void 0;
            if (!(r1)) {
              r5 = r6.credentialRevokedAt;
            }
            if (!(r5)) {
              r4 = r4.p;
              r5 = r4[0];
              if (!(r5 == r2)) {
                r5 = Reflect.apply(r5, r0, []);
              }
              r4 = r4[1];
              r3 = make37436(r3);
              r3 = Reflect.apply(r4, r0, [r3]);
            }
          }
        }
      }
      return r0;
    }, env);
  }

  return make2406(void 0);
};

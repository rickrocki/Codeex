// Metro 2479 · useHostWebEntry
module.exports = function(H) {
  // F2480
  function make2480(env) {
    return H.capture(function module2479(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.requestHostWebEntry = make17069(scope);
      exports.useHostWebEntry = make17070(scope);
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
      const global_Set = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      return void 0;
    }, env);
  }

  // F17069 · requestHostWebEntry
  function make17069(env) {
    return H.capture(function requestHostWebEntry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arguments[0];
              r0 = void 0;
              if (!(r3 === r0)) { block = 11; continue; }
              r3 = {};
            case 11:
              handler = -1;
              r1 = env;
              r4 = r1[4];
              r1 = r4;
              r2 = H.begin(r1);
            case 24:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 52; continue; }
              handler = 45;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 24; continue;
            case 45:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 52:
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

  // F17070 · useHostWebEntry
  function make17070(env) {
    return H.capture(function useHostWebEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r7 = env;
      r4 = H.scope(env);
      r6 = arg1;
      r3 = r7[3];
      r5 = r3.useRef;
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, [r6]);
      r4[0] = r5;
      r5.current = r6;
      r5 = r3.useState;
      r0 = null;
      r5 = Reflect.apply(r5, r1, [r0]);
      r9 = r5;
      r6 = H.begin(r9);
      r5 = r9;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r5 = r6;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r8;
      }
      r4[1] = r5;
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r2 = r10 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r9;
          r0 = r2;
        }
      }
      r4[2] = r8;
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = H.scope(r4);
      r7 = r7[2];
      r8 = r7.default;
      r7 = make34287(r6);
      r7 = Reflect.apply(r8, r1, [r7]);
      r6[0] = r7;
      r6 = make34288(r6);
      r4[3] = r6;
      r7 = r3.useEffect;
      r6 = [];
      r3 = make27435(r4);
      r3 = Reflect.apply(r7, r1, [r3, r6]);
      r3 = {picker: null, pick: null, cancel: null};
      r3.picker = r5;
      r5 = make27436(r4);
      r3.pick = r5;
      r4 = make27437(r4);
      r3.cancel = r4;
      return r3;
    }, env);
  }

  // F27435
  function make27435(env) {
    return H.capture(function fn27435() {
      const scope = H.scope(env);
      const fn_request_0 = make34289(env);
      scope[0] = fn_request_0;
      const get_p = env.p;
      const value = get_p[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [fn_request_0]);
      return make34290(scope);
    }, env);
  }

  // F27436 · pick
  function make27436(env) {
    return H.capture(function pick(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[1];
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r3 = arg1;
      r5 = r2[2];
      r1 = null;
      r5 = Reflect.apply(r5, r0, [r1]);
      r2 = r2[3];
      r2 = Reflect.apply(r2, r0, [r4, r3]);
      return r0;
    }, env);
  }

  // F27437 · cancel
  function make27437(env) {
    return H.capture(function cancel() {
      const value = env[2];
      return value(null);
    }, env);
  }

  // F34287
  function make34287(env) {
    return H.capture(function fn34287(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37550(scope));
    }, env);
  }

  // F34288 · open
  function make34288(env) {
    return H.capture(function open(arg1, arg2) {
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

  // F34289 · request_0
  function make34289(env) {
    return H.capture(function request_0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            r4 = r2[0];
            r5 = r4.current;
            r4 = r5.devices;
            r8 = r5.t;
            r5 = r4.length;
            r0 = 1;
            if (r5 > r0) { block = 125; continue; }
            r5 = r4[0];
            if (r5) { block = 102; continue; }
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[4];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.showToast;
            r5 = {text: null, tone: "warn"};
            r7 = "hostWeb.failed";
            r7 = Reflect.apply(r8, r1, [r7]);
            r5.text = r7;
            r5 = Reflect.apply(r6, r1, [r5]);
            block = 136; continue;
          case 102:
            r5 = r2[3];
            r4 = r4[0];
            r4 = r4.deviceId;
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r3, r4]);
            block = 136; continue;
          case 125:
            r2 = r2[2];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r3]);
          case 136:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F34290
  function make34290(env) {
    return H.capture(function fn34290() {
      const value = env.p.p;
      const value2 = value[4];
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      return void 0;
    }, env);
  }

  // F37550 · ?anon_0_
  function make37550(env) {
    return H.capture(function fn37550(arg1, arg2) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 981; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = "native";
              r13 = null;
              r12 = "hostWeb.failed";
              r11 = env.p;
              r10 = r11.p;
              r9 = "hostWeb.unavailable";
              r8 = "ready";
              if (r6 === r7) { block = 947; continue; }
            case 71:
              handler = 919;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r16 === r6) { block = 582; continue; }
              if (r5 === r6) { block = 497; continue; }
              if (r4 === r6) { block = 149; continue; }
              if (r3 === r5) { block = 140; continue; }
              if (r3 === r4) { block = 117; continue; }
              r1[4] = r16;
              block = 563; continue;
            case 117:
              handler = 919;
              r1[4] = r16;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 140:
              handler = 919;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 149:
              handler = 919;
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 465; continue; }
              r6 = r1[2];
              r6[3] = r0;
              r6 = r6[3];
              r6 = r6.status;
              if (!(r6 === r8)) { block = 380; continue; }
              r6 = r1[2];
              r17 = r1[3];
              r17 = r17.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r15, [r17]);
              r18 = r17.isHostWebForSession;
              r17 = r6[2];
              r17 = r17.session;
              r6 = r6[3];
              r6 = Reflect.apply(r18, r15, [r17, r6]);
              if (r6) { block = 322; continue; }
              r6 = r1[2];
              r17 = r1[3];
              r17 = r17.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r15, [r17]);
              r18 = r17.openHostWeb;
              r17 = r6[3];
              r6 = make38598(r6);
              r17 = Reflect.apply(r18, r15, [r17, r15, r6]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 322:
              handler = 919;
              r6 = r1[3];
              r6 = r6.p.p;
              r17 = r6[0];
              r6 = r6[1];
              r6 = r6[3];
              r6 = Reflect.apply(r17, r15, [r6]);
              r6 = r6.showPreview;
              r6 = Reflect.apply(r6, r15, []);
              r1[4] = r16;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 380:
              handler = 919;
              r18 = r1[2];
              r6 = r1[3];
              r6 = r6.p.p;
              r17 = r6[0];
              r6 = r6[1];
              r6 = r6[4];
              r6 = Reflect.apply(r17, r15, [r6]);
              r17 = r6.showToast;
              r6 = {text: null, tone: "warn"};
              r18 = r18[1];
              r18 = Reflect.apply(r18, r15, [r9]);
              r6.text = r18;
              r6 = Reflect.apply(r17, r15, [r6]);
              r1[4] = r16;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 465:
              handler = 919;
              r1[4] = r16;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 488:
              handler = 919;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 497:
              handler = 919;
              r18 = r1[2];
              r6 = r1[3];
              r1[4] = r16;
              r6 = r6.p.p;
              r17 = r6[0];
              r6 = r6[1];
              r6 = r6[4];
              r6 = Reflect.apply(r17, r15, [r6]);
              r17 = r6.showToast;
              r6 = {text: null, tone: "warn"};
              r18 = r18[1];
              r18 = Reflect.apply(r18, r15, [r12]);
              r6.text = r18;
              r6 = Reflect.apply(r17, r15, [r6]);
            case 563:
              handler = 919;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 582:
              handler = 919;
              if (r3 === r5) { block = 910; continue; }
              if (r3 === r4) { block = 891; continue; }
              r1[3] = r11;
              r6 = H.scope(r10);
              r1[2] = r6;
              r18 = r1[0];
              r22 = r1[1];
              r6[0] = r22;
              r6[1] = r15;
              r6[2] = r15;
              r6[3] = r15;
              r19 = r10[0];
              r17 = r19.current;
              r20 = r17.deviceApis;
              r21 = r17.t;
              r6[1] = r21;
              r17 = r20.get;
              r17 = Reflect.apply(r17, r20, [r22]);
              r6[2] = r17;
              if (!r17) { block = 739; continue; }
              r19 = r19.current;
              r20 = r19.devices;
              r19 = r20.some;
              r6 = make38597(r6);
              r6 = Reflect.apply(r19, r20, [r6]);
              if (!r6) { block = 739; continue; }
              r6 = r11.p.p;
              r20 = r6[0];
              r19 = r6[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.isPreviewSupported;
              r19 = Reflect.apply(r19, r15, []);
              if (r19) { block = 808; continue; }
            case 739:
              handler = 919;
              r19 = r11.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.showToast;
              r19 = {text: null, tone: "warn"};
              r21 = Reflect.apply(r21, r15, [r12]);
              r19.text = r21;
              r19 = Reflect.apply(r20, r15, [r19]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 808:
              handler = 919;
              r19 = r6[0];
              r6 = r6[1];
              r6 = r6[5];
              r6 = Reflect.apply(r19, r15, [r6]);
              r6 = r6.setChatViewMode;
              r6 = Reflect.apply(r6, r15, [r14]);
              r6 = r18.onNavigate;
              if (r6 == r13) { block = 850; continue; }
              r6 = Reflect.apply(r6, r18, []);
            case 850:
              handler = 919;
              r1[4] = r5;
              r6 = r17.hostWeb;
              r17 = Reflect.apply(r6, r17, []);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r17;
              return r6;
            case 891:
              handler = 919;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 910:
              handler = 919;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 919:
              handler = -1;
              r6 = caught;
              r17 = r1[4];
              if (r16 === r17) { block = 938; continue; }
              r1[5] = r5;
              block = 71; continue;
            case 938:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 947:
              handler = -1;
              if (r3 === r5) { block = 979; continue; }
              if (r3 === r4) { block = 967; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 967:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 979:
              handler = -1;
              throw r0;
            case 981:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F38597
  function make38597(env) {
    return H.capture(function fn38597(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F38598
  function make38598(env) {
    return H.capture(function fn38598() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r2 = r2[0];
      r2 = r2.current;
      r4 = r2.deviceApis;
      r3 = r4.get;
      r2 = env;
      r2 = r2[0];
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.session;
      }
      if (!(!(r2 == r0))) {
        r2 = null;
      }
      return r2;
    }, env);
  }

  return make2480(void 0);
};

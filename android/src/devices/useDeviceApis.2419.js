// Metro 2419 · useDeviceApis
module.exports = function(H) {
  // F2420
  function make2420(env) {
    return H.capture(function module2419(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make16707(scope);
      scope[8] = make16708(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDeviceApis = make16706(scope);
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
      metroRequire(value6);
      scope[4] = 60000;
      scope[5] = 60000;
      scope[6] = 300;
      return void 0;
    }, env);
  }

  // F16706 · useDeviceApis
  function make16706(env) {
    return H.capture(function useDeviceApis(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r10 = env;
      r5 = H.scope(env);
      r7 = arg1;
      r5[0] = r7;
      r8 = arg2;
      r5[1] = r8;
      r6 = r10[3];
      r9 = r6.useRef;
      r11 = globalThis;
      r4 = H.globalValue("Map");
      r12 = void 0;
      r17 = r12;
      r4 = Reflect.construct(r4, []);
      r1 = void 0;
      r4 = H.isObject(r4) ? r4 : r12;
      r4 = Reflect.apply(r9, r1, [r4]);
      r5[2] = r4;
      r9 = r6.useRef;
      r4 = H.globalValue("Map");
      r12 = void 0;
      r17 = r12;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r12;
      r4 = Reflect.apply(r9, r1, [r4]);
      r5[3] = r4;
      r4 = r6.useRef;
      r4 = Reflect.apply(r4, r1, [r7]);
      r5[4] = r4;
      r4.current = r7;
      r9 = r6.useRef;
      r4 = H.globalValue("Map");
      r12 = void 0;
      r17 = r12;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r12;
      r4 = Reflect.apply(r9, r1, [r4]);
      r5[5] = r4;
      r9 = r6.useRef;
      r4 = H.globalValue("Map");
      r12 = void 0;
      r17 = r12;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r12;
      r4 = Reflect.apply(r9, r1, [r4]);
      r5[6] = r4;
      r4 = r6.useState;
      r0 = 0;
      r9 = Reflect.apply(r4, r1, [r0]);
      r13 = r9;
      r4 = H.begin(r13);
      r9 = r13;
      step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
      r9 = r4;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r12;
      }
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
        r14 = r4;
        r3 = r14 === r1;
        r12 = void 0;
        r2 = r3;
        if (!(r3)) {
          r12 = r13;
          r2 = r3;
        }
      }
      r5[7] = r12;
      if (!(r2)) {
        H.close(r4, false);
      }
      r12 = r6.useRef;
      r4 = H.globalValue("Set");
      r13 = void 0;
      r17 = r13;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r13;
      r4 = Reflect.apply(r12, r1, [r4]);
      r5[8] = r4;
      r13 = r6.useMemo;
      r12 = [];
      r12[0] = r7;
      r4 = make27229(r5);
      r4 = Reflect.apply(r13, r1, [r4, r12]);
      r5[9] = r4;
      r12 = r6.useRef;
      r11 = H.globalValue("Map");
      r13 = void 0;
      r17 = r13;
      r11 = Reflect.construct(r11, []);
      r11 = H.isObject(r11) ? r11 : r13;
      r11 = Reflect.apply(r12, r1, [r11]);
      r5[10] = r11;
      r13 = r6.useEffect;
      r12 = [];
      r12[0] = r4;
      r11 = make27230(r5);
      r11 = Reflect.apply(r13, r1, [r11, r12]);
      r13 = r6.useEffect;
      r12 = [];
      r11 = make27231(r5);
      r11 = Reflect.apply(r13, r1, [r11, r12]);
      r11 = r6.useRef;
      r11 = Reflect.apply(r11, r1, [r4]);
      r5[11] = r11;
      r11.current = r4;
      r11 = r6.useRef;
      r11 = Reflect.apply(r11, r1, [r0]);
      r5[12] = r11;
      r11 = r6.useRef;
      r11 = Reflect.apply(r11, r1, [r8]);
      r5[13] = r11;
      r11.current = r8;
      r11 = r6.useEffect;
      r10 = [];
      r9 = make27239(r5);
      r9 = Reflect.apply(r11, r1, [r9, r10]);
      r10 = r6.useEffect;
      r9 = [];
      r9[0] = r8;
      r8 = make27240(r5);
      r8 = Reflect.apply(r10, r1, [r8, r9]);
      r9 = r6.useEffect;
      r8 = [];
      r8[0] = r4;
      r8[1] = r7;
      r7 = make27241(r5);
      r7 = Reflect.apply(r9, r1, [r7, r8]);
      r9 = r6.useEffect;
      r8 = [];
      r7 = make27242(r5);
      r7 = Reflect.apply(r9, r1, [r7, r8]);
      r7 = r6.useEffect;
      r6 = [];
      r5 = make27243(r5);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      return r4;
    }, env);
  }

  // F16707 · recoverDevicesSerially
  function make16707(env) {
    return H.capture(function recoverDevicesSerially(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F16708 · _recoverDevicesSerially
  function make16708(env) {
    return H.capture(function _recoverDevicesSerially() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27244(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F27229
  function make27229(env) {
    return H.capture(function fn27229() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = env.p;
              r3 = H.scope(r0);
              r0 = r1[2];
              r0 = r0.current;
              r3[0] = r0;
              r0 = globalThis;
              r2 = H.globalValue("Map");
              r4 = void 0;
              r11 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r3[1] = r2;
              r0 = H.globalValue("Map");
              r4 = void 0;
              r11 = r4;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r4;
              r3[2] = r0;
              r7 = make34137(r3);
              r3 = r1[0];
              r6 = r3;
              r4 = H.begin(r6);
              r5 = void 0;
              r3 = 0;
            case 97:
              handler = -1;
              r8 = r6;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r9 = r4;
              if (r9 === r5) { block = 131; continue; }
              handler = 124;
              r8 = Reflect.apply(r7, r5, [r8]);
              if (r8 === r3) { block = 122; continue; }
              block = 97; continue;
            case 122:
              handler = 124;
              block = 97; continue;
            case 124:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 131:
              handler = -1;
              r1 = r1[2];
              r1.current = r2;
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

  // F27230
  function make27230(env) {
    return H.capture(function fn27230() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r2 = r1[10];
              r6 = r2.current;
              r2 = r6;
              r3 = H.begin(r2);
            case 24:
              handler = -1;
              r6 = r2;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 154; continue; }
              handler = 147;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 66; continue; }
              r8 = r10;
            case 66:
              handler = 147;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 99; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 99; continue; }
              r8 = r10;
              r7 = r9;
            case 99:
              handler = 147;
              r4 = r8;
              if (r7) { block = 108; continue; }
              H.close(r6, false);
            case 108:
              handler = 147;
              r8 = r1[9];
              r7 = r8.get;
              r6 = r5;
              r7 = Reflect.apply(r7, r8, [r6]);
              r6 = r4;
              if (r7 === r6) { block = 145; continue; }
              r7 = r4;
              r6 = r7.muxClose;
              r6 = Reflect.apply(r6, r7, []);
            case 145:
              handler = 147;
              block = 24; continue;
            case 147:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 154:
              handler = -1;
              r2 = r1[10];
              r1 = r1[9];
              r2.current = r1;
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

  // F27231
  function make27231(env) {
    return H.capture(function fn27231() {
      return make34138(env);
    }, env);
  }

  // F27239
  function make27239(env) {
    return H.capture(function fn27239() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_subscribeNetworkChange = value4.subscribeNetworkChange;
      const value5 = make34152(env);
      return get_subscribeNetworkChange(value5);
    }, env);
  }

  // F27240
  function make27240(env) {
    return H.capture(function fn27240() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_preferRecoveryDevice = value4.preferRecoveryDevice;
      const value5 = env[1];
      get_preferRecoveryDevice(value5);
      return void 0;
    }, env);
  }

  // F27241
  function make27241(env) {
    return H.capture(function fn27241() {
      const scope = H.scope(env);
      const value = env[0];
      const get_filter = value.filter;
      const value2 = make34153(void 0);
      const value3 = Reflect.apply(get_filter, value, [value2]);
      const get_flatMap = value3.flatMap;
      const value4 = make34154(env);
      const value5 = Reflect.apply(get_flatMap, value3, [value4]);
      scope[0] = value5;
      return make34155(scope);
    }, env);
  }

  // F27242
  function make27242(env) {
    return H.capture(function fn27242() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_onAppResume = value4.onAppResume;
      const value5 = make34156(env);
      return get_onAppResume(value5);
    }, env);
  }

  // F27243
  function make27243(env) {
    return H.capture(function fn27243() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[19];
      const value4 = value(value3);
      const get_onAppLeave = value4.onAppLeave;
      const value5 = make34157(env);
      return get_onAppLeave(value5);
    }, env);
  }

  // F27244
  function make27244(env) {
    return H.capture(function fn27244(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[18] = 0;
      scope[19] = 0;
      scope[16] = 0;
      return H.generator(make34158(scope));
    }, env);
  }

  // F34137 · _loop
  function make34137(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = env.p;
            r7 = H.scope(r4);
            r2 = arg1;
            r7[0] = r2;
            r8 = r3[0];
            r6 = r8.get;
            r5 = r2.deviceId;
            r5 = Reflect.apply(r6, r8, [r5]);
            if (!r5) { block = 59; continue; }
            r8 = r5.session;
            r6 = r2.session;
            if (r8 === r6) { block = 266; continue; }
          case 59:
            r6 = r4[0];
            r4 = r4[1];
            if (r5) { block = 173; continue; }
            r8 = r4[5];
            r1 = void 0;
            r8 = Reflect.apply(r6, r1, [r8]);
            r10 = r8.MobileApi;
            r14 = r2.session;
            r8 = void 0;
            r13 = make37444(r7);
            r15 = r8;
            r7 = Reflect.construct(r10, [r14, r13]);
            r11 = H.isObject(r7) ? r7 : r8;
            r9 = r3[2];
            r8 = r9.set;
            r7 = r2.deviceId;
            r7 = Reflect.apply(r8, r9, [r7, r11]);
            r10 = r3[1];
            r9 = r10.set;
            r8 = r2.deviceId;
            r7 = {session: null, api: null};
            r12 = r2.session;
            r7.session = r12;
            r7.api = r11;
            r7 = Reflect.apply(r9, r10, [r8, r7]);
            return r1;
          case 173:
            r4 = r4[4];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r7 = r4.adoptSession;
            r6 = r5.api;
            r4 = r2.session;
            r4 = Reflect.apply(r7, r1, [r6, r4]);
            r4 = r2.session;
            r5.session = r4;
            r8 = r3[2];
            r7 = r8.set;
            r6 = r2.deviceId;
            r4 = r5.api;
            r4 = Reflect.apply(r7, r8, [r6, r4]);
            r7 = r3[1];
            r6 = r7.set;
            r4 = r2.deviceId;
            r4 = Reflect.apply(r6, r7, [r4, r5]);
            r0 = 0;
            return r0;
          case 266:
            r8 = r3[2];
            r7 = r8.set;
            r6 = r2.deviceId;
            r4 = r5.api;
            r4 = Reflect.apply(r7, r8, [r6, r4]);
            r4 = r3[1];
            r3 = r4.set;
            r2 = r2.deviceId;
            r2 = Reflect.apply(r3, r4, [r2, r5]);
            r0 = 0;
            return r0;
        }
      }
    }, env);
  }

  // F34138
  function make34138(env) {
    return H.capture(function fn34138() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0.current;
              r0 = r2.values;
              r0 = Reflect.apply(r0, r2, []);
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 29:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 62; continue; }
              handler = 55;
              r4 = r5.muxClose;
              r4 = Reflect.apply(r4, r5, []);
              block = 29; continue;
            case 55:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 62:
              handler = -1;
              r3 = r1[10];
              r2 = globalThis;
              r2 = H.globalValue("Map");
              r4 = void 0;
              r6 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r3.current = r2;
              r1 = r1[2];
              r2 = r1.current;
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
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

  // F34152
  function make34152(env) {
    return H.capture(function fn34152(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(null);
            r6 = arg2;
            r5 = r4[4];
            r13 = r5.current;
            r3[0] = r13;
            r7 = env.p;
            r9 = r7[0];
            r5 = r7[1];
            r8 = r5[15];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r10 = r8.noteLocalNetworkChanged;
            r8 = r6.signature;
            r8 = Reflect.apply(r10, r1, [r8]);
        r2 = arg1 === "restored";
            r8 = r4[3];
            r10 = r8.current;
            r8 = r10.clear;
            r8 = Reflect.apply(r8, r10, []);
            r8 = r4[6];
            r10 = r8.current;
            r8 = r10.clear;
            r8 = Reflect.apply(r8, r10, []);
            if (!r2) { block = 231; continue; }
            r10 = r4[7];
            r8 = make37459(r1);
            r8 = Reflect.apply(r10, r1, [r8]);
          case 231:
            r8 = r5[14];
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.isRecentFlapRestore;
            r8 = Reflect.apply(r8, r1, []);
            if (r8) { block = 480; continue; }
            if (!r2) { block = 370; continue; }
            r8 = r5[16];
            r8 = Reflect.apply(r9, r1, [r8]);
            r12 = r8.recoverNetwork;
            r8 = r5[17];
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.mayStillBeLan;
            r11 = Reflect.apply(r8, r1, [r6]);
            r8 = globalThis;
            r13 = H.globalValue("Math");
            r10 = r13.min;
            r8 = r5[18];
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.currentLoadBudget;
            r8 = Reflect.apply(r8, r1, []);
            r8 = r8.resumeChannelLimit;
            r0 = 3;
            r10 = Reflect.apply(r10, r13, [r0, r8]);
            r8 = r5[19];
            r8 = Reflect.apply(r9, r1, [r8]);
            r8 = r8.resumeGeneration;
            r8 = Reflect.apply(r8, r1, []);
            r8 = Reflect.apply(r12, r1, [r11, r10, r8]);
            if (r8) { block = 478; continue; }
          case 370:
            r8 = globalThis;
            r10 = H.globalValue("Map");
            r8 = r4[11];
            r17 = r8.current;
            r11 = [];
            r16 = 0;
            r18 = r11;
            r0 = H.append(r18, r17, r16);
            r8 = r11.filter;
            r3 = make37460(r3);
            r18 = Reflect.apply(r8, r11, [r3]);
            r8 = void 0;
            r19 = r8;
            r3 = Reflect.construct(r10, [r18]);
            r7 = r7[7];
            r5 = r5[17];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.mayStillBeLan;
            r17 = Reflect.apply(r5, r1, [r6]);
            r15 = r4[12];
            r4 = r4[13];
            r14 = r4.current;
            r18 = H.isObject(r3) ? r3 : r8;
            r19 = void 0;
            r16 = r2;
            r3 = Reflect.apply(r7, r19, [r18, r17, r16, r15, r14]);
            return r1;
          case 478:
            return r1;
          case 480:
            return r1;
        }
      }
    }, env);
  }

  // F34153
  function make34153(env) {
    return H.capture(function fn34153(arg1) {
      const get_enabled = arg1.enabled;
      return get_enabled !== false;
    }, env);
  }

  // F34154
  function make34154(env) {
    return H.capture(function fn34154(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(env);
      r1 = arg1;
      r2[0] = r1;
      r5 = r1.deviceId;
      r2[1] = r5;
      r1 = env;
      r3 = r1[9];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r5]);
      r2[2] = r1;
      if (!(r1)) {
        r1 = [];
      } else {
        r3 = env.p;
        r6 = r3[0];
        r4 = r3[1];
        r4 = r4[16];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.recoveryDevice;
        r2 = H.scope(r2);
        r2[0] = r0;
        r3 = r3[2];
        r6 = r3.default;
        r3 = make38576(r2);
        r3 = Reflect.apply(r6, r0, [r3]);
        r2[0] = r3;
        r3 = "route";
        r2 = make38577(r2);
        r3 = Reflect.apply(r4, r0, [r5, r3, r2]);
        r2 = [];
        r2[0] = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F34155
  function make34155(env) {
    return H.capture(function fn34155() {
      const value = env[0];
      const get_forEach = value.forEach;
      const value2 = make37461(void 0);
      Reflect.apply(get_forEach, value, [value2]);
      return void 0;
    }, env);
  }

  // F34156
  function make34156(env) {
    return H.capture(function fn34156(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r5 = r3.kind;
            r4 = "long";
            if (r5 === r4) { block = 30; continue; }
            r3 = r3.manual;
            if (!r3) { block = 157; continue; }
          case 30:
            r5 = env.p;
            r4 = r5[0];
            r3 = r5[1];
            r3 = r3[16];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.hasNativeRecovery;
            r3 = Reflect.apply(r3, r1, []);
            if (r3) { block = 157; continue; }
            r4 = env;
            r3 = globalThis;
            r6 = H.globalValue("Map");
            r3 = r4[11];
            r12 = r3.current;
            r8 = [];
            r11 = 0;
            r13 = r8;
            r0 = H.append(r13, r12, r11);
            r7 = r8.filter;
            r3 = make37462(r4);
            r13 = Reflect.apply(r7, r8, [r3]);
            r7 = void 0;
            r14 = r7;
            r3 = Reflect.construct(r6, [r13]);
            r6 = r5[7];
            r10 = r4[12];
            r4 = r4[13];
            r9 = r4.current;
            r13 = H.isObject(r3) ? r3 : r7;
            r14 = void 0;
            r12 = true;
            r11 = true;
            r3 = Reflect.apply(r6, r14, [r13, r12, r11, r10, r9]);
            return r1;
          case 157:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F34157
  function make34157(env) {
    return H.capture(function fn34157() {
      const value = env[12];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[20];
      const value6 = value3(value5);
      const get_cancelResumeWork = value6.cancelResumeWork;
      get_cancelResumeWork("device-fallback:");
      return void 0;
    }, env);
  }

  // F34158 · ?anon_0_
  function make34158(env) {
    return H.capture(function fn34158(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[19];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1313; continue; }
              r0 = arg2;
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 4;
              r19 = 0;
              r18 = globalThis;
              r17 = "iterator.next() did not return an object";
              r16 = void 0;
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = env.p;
              r12 = "device-fallback:";
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r21 === r7) { block = 1279; continue; }
            case 95:
              handler = 1231;
              r2 = r4;
              r1[19] = r4;
              r21 = r1[18];
              if (r19 === r21) { block = 493; continue; }
              if (r5 === r21) { block = 473; continue; }
              if (r4 === r21) { block = 418; continue; }
              if (r7 === r21) { block = 246; continue; }
              r32 = r1[14];
              r23 = r1[17];
              r6 = r23;
              r1[16] = r5;
              r31 = r8;
              r22 = H.method(r32, r31);
              if (r22 === r16) { block = 206; continue; }
              r21 = r1[14];
              r21 = Reflect.apply(r22, r21, [r23]);
              r32 = r21;
              r31 = r9;
              r22 = H.verify(r32, r31);
              r22 = r21.done;
              if (r22) { block = 197; continue; }
              r1[18] = r7;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r21;
            case 197:
              handler = 1231;
              r1[12] = r21;
              block = 1074; continue;
            case 206:
              handler = 1231;
              r32 = r1[14];
              r31 = r10;
              r22 = H.method(r32, r31);
              if (r22 === r16) { block = 236; continue; }
              r21 = r1[14];
              r32 = Reflect.apply(r22, r21, []);
              r31 = r11;
              r21 = H.verify(r32, r31);
            case 236:
              handler = 1231;
              r32 = "yield* delegate must have a .throw() method";
              r21 = H.invalid(r32);
            case 246:
              handler = 1231;
              r1[16] = r4;
              if (r3 === r5) { block = 409; continue; }
              r1[11] = r0;
              if (r3 === r4) { block = 277; continue; }
              r1[16] = r5;
              r23 = r0;
              block = 1026; continue;
            case 277:
              handler = 1231;
              r1[11] = r0;
              r1[16] = r5;
              r32 = r1[14];
              r31 = r10;
              r24 = H.method(r32, r31);
              if (r24 === r16) { block = 379; continue; }
              r22 = r1[14];
              r21 = r1[11];
              r21 = Reflect.apply(r24, r22, [r21]);
              r32 = r21;
              r31 = r11;
              r22 = H.verify(r32, r31);
              r22 = r21.done;
              if (r22) { block = 344; continue; }
              r1[18] = r7;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r21;
            case 344:
              handler = 1231;
              r22 = r21.value;
              r1[16] = r19;
              r21 = r1[6];
              H.close(r21, false);
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 379:
              handler = 1231;
              r1[16] = r19;
              r21 = r1[6];
              H.close(r21, false);
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 409:
              handler = 1231;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 418:
              handler = 1231;
              if (r3 === r5) { block = 464; continue; }
              if (r3 === r4) { block = 445; continue; }
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 445:
              handler = 1231;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 464:
              handler = 1231;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 473:
              handler = 1231;
              r21 = r1[17];
              r6 = r21;
              r1[16] = r19;
              r22 = r1[6];
              H.close(r22, true);
              throw r21;
            case 493:
              handler = 1231;
              if (r3 === r5) { block = 1222; continue; }
              if (r3 === r4) { block = 1203; continue; }
              r24 = H.scope(r13);
              r1[15] = r24;
              r26 = r1[0];
              r21 = r1[1];
              r24[0] = r21;
              r21 = r1[2];
              r24[1] = r21;
              r22 = r1[3];
              r24[2] = r22;
              r25 = r1[4];
              r24[3] = r25;
              r24[4] = r16;
              r24[5] = r16;
              r24[6] = r16;
              r24[7] = r16;
              r24[8] = r16;
              r24[9] = r16;
              r24[10] = r16;
              r24[11] = r16;
              r21 = r22.current;
              r21 = H.inc(r21);
              r22.current = r21;
              r24[4] = r21;
              r27 = r13[0];
              r22 = r13[1];
              r21 = r22[20];
              r21 = Reflect.apply(r27, r16, [r21]);
              r21 = r21.cancelResumeWork;
              r21 = Reflect.apply(r21, r16, [r12]);
              r1[5] = r19;
              r21 = r26.entries;
              r31 = Reflect.apply(r21, r26, []);
              r21 = [];
              r30 = r1[5];
              r32 = r21;
              r26 = H.append(r32, r31, r30);
              r1[5] = r26;
              if (!r25) { block = 741; continue; }
              r26 = r21.findIndex;
              r25 = make37463(r24);
              r28 = Reflect.apply(r26, r21, [r25]);
              if (!(r28 > r19)) { block = 741; continue; }
              r26 = r21.unshift;
              r1[8] = r19;
              r25 = r21.splice;
              r31 = Reflect.apply(r25, r21, [r28, r5]);
              r25 = [];
              r30 = r1[8];
              r32 = r25;
              r28 = H.append(r32, r31, r30);
              r1[8] = r28;
              r32 = r26;
              r31 = r25;
              r30 = r21;
              r25 = Reflect.apply(r32, r30, r31);
            case 741:
              handler = 1231;
              r26 = H.globalValue("Math");
              r25 = r26.max;
              r22 = r22[18];
              r22 = Reflect.apply(r27, r16, [r22]);
              r22 = r22.currentLoadBudget;
              r22 = Reflect.apply(r22, r16, []);
              r22 = r22.resumeChannelLimit;
              r22 = Reflect.apply(r25, r26, [r5, r22]);
              r24[5] = r22;
              r24[6] = r19;
              r22 = [];
              r24[7] = r22;
              r22 = make37464(r24);
              r24[8] = r22;
              r1[7] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[7] = r22;
              r1[6] = r21;
            case 826:
              handler = 1231;
              r22 = r1[7];
              r21 = r1[6];
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r1[6] = r21;
              if (r21 === r16) { block = 1151; continue; }
              r1[16] = r5;
              r1[9] = r22;
              r21 = r22;
              r24 = H.begin(r21);
              r1[9] = r21;
              r1[10] = r16;
              r22 = r24;
              step = H.next(r22); if (step) { r21 = step.value; } else { r22 = r21 = void 0; };
              r26 = r22;
              r22 = r26 === r16;
              if (r22) { block = 892; continue; }
              r1[10] = r21;
            case 892:
              handler = 1231;
              r24 = r1[15];
              r21 = r1[10];
              r24[10] = r21;
              r1[10] = r16;
              r21 = r26;
              if (r22) { block = 948; continue; }
              r25 = r1[9];
              r24 = r26;
              step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
              r25 = r24 === r16;
              r22 = r25;
              r21 = r24;
              if (r25) { block = 948; continue; }
              r1[10] = r26;
              r22 = r25;
              r21 = r24;
            case 948:
              handler = 1231;
              r25 = r1[15];
              r24 = r1[10];
              r25[11] = r24;
              if (r22) { block = 966; continue; }
              H.close(r21, false);
            case 966:
              handler = 1231;
              r21 = r1[15];
              r22 = r21[8];
              r21 = r21[11];
              r22 = Reflect.apply(r22, r16, [r21]);
              r21 = r15.iterator;
              r21 = r22[r21];
              r21 = Reflect.apply(r21, r22, []);
              r1[14] = r21;
              r32 = r21;
              r31 = r14;
              r22 = H.verify(r32, r31);
              r21 = r21.next;
              r1[13] = r21;
              r1[11] = r16;
              r23 = void 0;
            case 1026:
              handler = 1231;
              r22 = r1[13];
              r21 = r1[14];
              r21 = Reflect.apply(r22, r21, [r23]);
              r32 = r21;
              r31 = r17;
              r22 = H.verify(r32, r31);
              r1[12] = r21;
              r22 = r21.done;
              if (r22) { block = 1074; continue; }
              r1[18] = r7;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r21;
            case 1074:
              handler = 1231;
              r21 = r1[15];
              r22 = r1[12];
              r22 = r22.value;
              r21[9] = r22;
              r21 = r21[9];
              if (r21) { block = 1107; continue; }
              r1[16] = r19;
              block = 826; continue;
            case 1107:
              handler = 1231;
              r21 = r1[15];
              r21 = r21[9];
              r22 = r21.v;
              r1[16] = r19;
              r21 = r1[6];
              H.close(r21, false);
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 1151:
              handler = 1231;
              r21 = r1[15];
              r23 = H.globalValue("Promise");
              r22 = r23.all;
              r21 = r21[7];
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[18] = r4;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1203:
              handler = 1231;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1222:
              handler = 1231;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1231:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[17] = r21;
              r21 = r1[16];
              if (r19 === r21) { block = 1270; continue; }
              if (r5 === r21) { block = 1261; continue; }
              r1[18] = r20;
              block = 95; continue;
            case 1261:
              handler = -1;
              r1[18] = r5;
              block = 95; continue;
            case 1270:
              handler = -1;
              r2 = r7;
              r1[19] = r7;
              throw r6;
            case 1279:
              handler = -1;
              if (r3 === r5) { block = 1311; continue; }
              if (r3 === r4) { block = 1299; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1299:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1311:
              handler = -1;
              throw r0;
            case 1313:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[19] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37444
  function make37444(env) {
    return H.capture(function fn37444(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_updateDevice = value4.updateDevice;
      const value5 = env[0];
      const get_deviceId = value5.deviceId;
      const value6 = {session: null};
      value6.session = arg1;
      get_updateDevice(get_deviceId, value6);
      return void 0;
    }, env);
  }

  // F37459
  function make37459(env) {
    return H.capture(function fn37459(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F37460
  function make37460(env) {
    return H.capture(function fn37460(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r1 = arg1;
      r2 = H.begin(r1);
      step = H.next(r2); if (step) { r1 = step.value; } else { r2 = r1 = void 0; };
      r4 = r2;
      r3 = void 0;
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r1;
      }
      r1 = H.scope(null);
      r1[0] = r3;
      if (!(r0)) {
        H.close(r2, false);
      }
      r2 = env;
      r3 = r2[0];
      r2 = r3.some;
      r1 = make38575(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F37461
  function make37461(env) {
    return H.capture(function fn37461(arg1) {
      return arg1();
    }, env);
  }

  // F37462
  function make37462(env) {
    return H.capture(function fn37462(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r1 = arg1;
      r2 = H.begin(r1);
      step = H.next(r2); if (step) { r1 = step.value; } else { r2 = r1 = void 0; };
      r4 = r2;
      r3 = void 0;
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = r1;
      }
      r1 = H.scope(null);
      r1[0] = r3;
      if (!(r0)) {
        H.close(r2, false);
      }
      r2 = env;
      r2 = r2[4];
      r3 = r2.current;
      r2 = r3.some;
      r1 = make38578(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F37463
  function make37463(env) {
    return H.capture(function fn37463(arg1) {
      var r0, r1, r2, r3, r4, step;
      r2 = arg1;
      r1 = H.begin(r2);
      step = H.next(r1); if (step) { r3 = step.value; } else { r1 = r3 = void 0; };
      r4 = r1;
      r2 = void 0;
      r0 = r4 === r2;
      if (!(r0)) {
        r2 = r3;
      }
      if (!(r0)) {
        H.close(r1, false);
      }
      r1 = env;
      r1 = r1[3];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F37464 · _loop6
  function make37464(env) {
    return H.capture(function _loop6(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38579(scope));
    }, env);
  }

  // F38575
  function make38575(env) {
    return H.capture(function fn38575(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.deviceId;
      r3 = env;
      r3 = r3[0];
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.enabled;
        r1 = false;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F38576
  function make38576(env) {
    return H.capture(function fn38576(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make39059(scope));
    }, env);
  }

  // F38577
  function make38577(env) {
    return H.capture(function fn38577(arg1) {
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

  // F38578
  function make38578(env) {
    return H.capture(function fn38578(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.deviceId;
      r3 = env;
      r3 = r3[0];
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.enabled;
        r1 = false;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F38579 · _loop6
  function make38579(env) {
    return H.capture(function _loop6(arg1) {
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
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 650; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 613; continue; }
              handler = 602;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r9 = 0;
              if (r9 === r5) { block = 148; continue; }
              r5 = 1;
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 120; continue; }
              r5 = r1[2];
              r7 = r5[2];
              r7 = r7.current;
              r5 = r5[4];
              if (r7 === r5) { block = 254; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 120:
              handler = 602;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 139:
              handler = 602;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 148:
              handler = 602;
              r8 = 1;
              if (r3 === r8) { block = 593; continue; }
              if (r3 === r4) { block = 574; continue; }
              r5 = env.p;
              r1[2] = r5;
              r10 = H.scope(r5);
              r1[1] = r10;
              r7 = r1[0];
              r10[0] = r7;
              r7 = void 0;
              r10[1] = r7;
              r7 = r5[2];
              r11 = r7.current;
              r7 = r5[4];
              if (!(r11 === r7)) { block = 545; continue; }
              r7 = r5[1];
              if (!r7) { block = 236; continue; }
              r12 = r5[6];
              r11 = r5[5];
              r7 = r12 < r11;
            case 236:
              handler = 602;
              r10[1] = r7;
              if (!r7) { block = 273; continue; }
              r7 = r5[6];
              if (r7 > r9) { block = 486; continue; }
            case 254:
              handler = 602;
              r9 = r1[2];
              r10 = r9[6];
              r7 = 1;
              r7 = r10 + r7;
              r9[6] = r7;
            case 273:
              handler = 602;
              r7 = r1[1];
              r9 = r1[2];
              r11 = r7[0];
              r10 = r11.noteNetworkChanged;
              r9 = r9[0];
              r9 = Reflect.apply(r10, r11, [r9]);
              r7 = r7[1];
              if (!r7) { block = 467; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r10 = r7[0];
              r7 = r7[1];
              r9 = r7[19];
              r7 = void 0;
              r9 = Reflect.apply(r10, r7, [r9]);
              r9 = r9.isAppActive;
              r9 = Reflect.apply(r9, r7, []);
              if (!r9) { block = 467; continue; }
              r11 = r1[1];
              r12 = r1[2];
              r10 = r12[7];
              r9 = r10.push;
              r13 = r12.p;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[20];
              r13 = Reflect.apply(r14, r7, [r13]);
              r13 = r13.runResumeWork;
              r17 = r12[10];
              r16 = r12[4];
              r12 = globalThis;
              r12 = H.globalValue("HermesInternal");
              r15 = r12.concat;
              r14 = ":";
              r12 = "device-fallback:";
              r12 = Reflect.apply(r15, r12, [r17, r14, r16]);
              r11 = make39061(r11);
              r11 = Reflect.apply(r11, r7, []);
              r12 = Reflect.apply(r13, r7, [r12, r11]);
              r11 = r12.catch;
              r7 = make39062(r7);
              r7 = Reflect.apply(r11, r12, [r7]);
              r7 = Reflect.apply(r9, r10, [r7]);
            case 467:
              handler = 602;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 486:
              handler = 602;
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r7 = void 0;
              r5 = r5.p;
              r20 = make39060(r5);
              r21 = r7;
              r5 = Reflect.construct(r9, [r20]);
              r1[3] = r8;
              r2 = r8;
              r1[4] = r8;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 545:
              handler = 602;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 574:
              handler = 602;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 593:
              handler = 602;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 602:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 613:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 648; continue; }
              if (r3 === r4) { block = 636; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 636:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 648:
              handler = -1;
              throw r0;
            case 650:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F39059 · ?anon_0_
  function make39059(env) {
    return H.capture(function fn39059(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 537; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 500; continue; }
              handler = 489;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 489;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 489;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 489;
              r5 = 1;
              if (r3 === r5) { block = 480; continue; }
              if (r3 === r4) { block = 461; continue; }
              r13 = env.p;
              r10 = r13.p;
              r7 = H.scope(r10);
              r14 = r1[0];
              r7[0] = r14;
              r9 = r14.kind;
              r8 = "long";
              if (r9 === r8) { block = 180; continue; }
              r8 = r14.manual;
              if (!r8) { block = 442; continue; }
            case 180:
              handler = 489;
              r11 = r14.signal;
              r16 = null;
              r12 = r11 == r16;
              r8 = void 0;
              r9 = void 0;
              if (r12) { block = 204; continue; }
              r9 = r11.aborted;
            case 204:
              handler = 489;
              if (r9) { block = 442; continue; }
              r9 = r13.p.p.p;
              r12 = r9[0];
              r11 = r9[1];
              r9 = r11[19];
              r9 = Reflect.apply(r12, r8, [r9]);
              r9 = r9.isAppActive;
              r9 = Reflect.apply(r9, r8, []);
              if (!r9) { block = 442; continue; }
              r7 = make39240(r7);
              r9 = Reflect.apply(r7, r8, []);
              if (r9) { block = 278; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r9 = {value: void 0, done: true};
              return r9;
            case 278:
              handler = 489;
              r9 = r10[2];
              r15 = r9.noteNetworkChanged;
              r14 = r14.lanPossible;
              r1[1] = r14;
              if (!(r14 == r16)) { block = 308; continue; }
              r14 = true;
              r1[1] = r14;
            case 308:
              handler = 489;
              r14 = r1[1];
              r14 = Reflect.apply(r15, r9, [r14]);
              r13 = r13.p.p;
              r13 = r13[8];
              r15 = r13.current;
              r14 = r15.delete;
              r13 = r10[1];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 376:
              handler = 489;
              r7 = Reflect.apply(r7, r8, []);
              if (r7) { block = 402; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 402:
              handler = 489;
              r8 = r9.discoverLan;
              r7 = true;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 442:
              handler = 489;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 461:
              handler = 489;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 480:
              handler = 489;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 489:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 500:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 535; continue; }
              if (r3 === r4) { block = 523; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 523:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 535:
              handler = -1;
              throw r0;
            case 537:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F39060
  function make39060(env) {
    return H.capture(function fn39060(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[6];
      return global_setTimeout(arg1, value);
    }, env);
  }

  // F39061
  function make39061(env) {
    return H.capture(function fn39061() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39241(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39242(scope);
    }, env);
  }

  // F39062
  function make39062(env) {
    return H.capture(function fn39062() {
      return void 0;
    }, env);
  }

  // F39240 · current
  function make39240(env) {
    return H.capture(function current() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r2 = r2[0];
      r2 = r2.signal;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.aborted;
      }
      r2 = !r3;
      if (!(r3)) {
        r3 = env.p.p.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[19];
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.isAppActive;
        r2 = Reflect.apply(r3, r0, []);
      }
      if (r2) {
        r3 = env.p.p;
        r3 = r3[11];
        r6 = r3.current;
        r5 = r6.get;
        r3 = env.p;
        r4 = r3[1];
        r4 = Reflect.apply(r5, r6, [r4]);
        r3 = r3[2];
        r2 = r4 === r3;
      }
      if (r2) {
        r3 = env.p.p;
        r3 = r3[4];
        r5 = r3.current;
        r4 = r5.some;
        r3 = env.p;
        r3 = make39305(r3);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F39241
  function make39241(env) {
    return H.capture(function fn39241(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39306(scope));
    }, env);
  }

  // F39242
  function make39242(env) {
    return H.capture(function fn39242(arg1) {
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

  // F39305
  function make39305(env) {
    return H.capture(function fn39305(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.deviceId;
      r4 = r2[1];
      r0 = r5 === r4;
      if (r0) {
        r4 = r3.enabled;
        r1 = false;
        r0 = r4 !== r1;
      }
      if (r0) {
        r3 = r3.session;
        r2 = r2[0];
        r2 = r2.session;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F39306 · ?anon_0_
  function make39306(env) {
    return H.capture(function fn39306(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 590; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 553; continue; }
              handler = 542;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 316; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 542;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 542;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 542;
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 288; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r7 = r7.aborted;
              if (r7) { block = 269; continue; }
              r7 = r1[2];
              r7 = r7.p.p;
              r8 = r7[2];
              r8 = r8.current;
              r7 = r7[4];
              if (!(r8 === r7)) { block = 269; continue; }
              r7 = r1[2];
              r7 = r7.p.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[19];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.isAppActive;
              r7 = Reflect.apply(r7, r8, []);
              if (!r7) { block = 269; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r9 = r7[0];
              r8 = r9.discoverLan;
              r7 = true;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 269:
              handler = 542;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 288:
              handler = 542;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 307:
              handler = 542;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 316:
              handler = 542;
              r5 = 1;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 514; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r8.aborted;
              if (r8) { block = 495; continue; }
              r8 = r7.p.p;
              r9 = r8[2];
              r9 = r9.current;
              r8 = r8[4];
              if (!(r9 === r8)) { block = 495; continue; }
              r8 = r7.p.p.p;
              r11 = r8[0];
              r9 = r8[1];
              r10 = r9[19];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r10 = r10.isAppActive;
              r10 = Reflect.apply(r10, r9, []);
              if (!r10) { block = 495; continue; }
            case 495:
              handler = 542;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 514:
              handler = 542;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 533:
              handler = 542;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 542:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 553:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 588; continue; }
              if (r3 === r4) { block = 576; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 576:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 588:
              handler = -1;
              throw r0;
            case 590:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2420(void 0);
};

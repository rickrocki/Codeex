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
      r13 = r6.useEffect;
      r12 = [];
      r12[0] = r7;
      r11 = make27232(r5);
      r11 = Reflect.apply(r13, r1, [r11, r12]);
      r12 = r6.useSyncExternalStore;
      r13 = r10[0];
      r10 = r10[1];
      r11 = r10[8];
      r11 = Reflect.apply(r13, r1, [r11]);
      r11 = r11.subscribeTcpForwards;
      r10 = r10[8];
      r10 = Reflect.apply(r13, r1, [r10]);
      r10 = r10.tcpForwardsGeneration;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r12 = r6.useEffect;
      r11 = [];
      r11[0] = r7;
      r11[1] = r10;
      r10 = make27233(r5);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r12 = r6.useEffect;
      r11 = [];
      r11[0] = r7;
      r10 = make27234(r5);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r12 = r6.useEffect;
      r11 = [];
      r11[0] = r7;
      r10 = make27235(r5);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r12 = r6.useEffect;
      r11 = [];
      r11[0] = r4;
      r11[1] = r9;
      r10 = make27236(r5);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r12 = r6.useEffect;
      r11 = [];
      r11[0] = r7;
      r11[1] = r4;
      r10 = make27237(r5);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r11 = r6.useEffect;
      r10 = [];
      r10[0] = r7;
      r10[1] = r4;
      r10[2] = r9;
      r9 = make27238(r5);
      r9 = Reflect.apply(r11, r1, [r9, r10]);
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

  // F27232
  function make27232(env) {
    return H.capture(function fn27232() {
      const scope = H.scope(env);
      scope[0] = false;
      const global_Set = H.globalValue("Set");
      const value = env[0];
      const get_filter = value.filter;
      const value2 = make34139(void 0);
      const value3 = Reflect.apply(get_filter, value, [value2]);
      const get_map = value3.map;
      const value4 = make34140(void 0);
      const value5 = Reflect.apply(get_map, value3, [value4]);
      const value6 = Reflect.construct(global_Set, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[1] = value7;
      const get_p = env.p;
      const value8 = get_p[0];
      const value9 = get_p[1];
      const value10 = value9[7];
      const value11 = value8(value10);
      const get_stopOrphanTunnels = value11.stopOrphanTunnels;
      get_stopOrphanTunnels(value7);
      const value12 = get_p[2];
      const get_default = value12.default;
      const value13 = make34141(scope);
      const value14 = get_default(value13);
      value14();
      return make34142(scope);
    }, env);
  }

  // F27233
  function make27233(env) {
    return H.capture(function fn27233() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env.p;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[8];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.canUseTcpChannel;
      r2 = Reflect.apply(r2, r0, []);
      if (!(r2)) {
        return r0;
      }
      r2 = H.scope(env);
      r1 = false;
      r2[0] = r1;
      r3 = r3[2];
      r4 = r3.default;
      r3 = make34143(r2);
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = Reflect.apply(r3, r0, []);
      r2 = make34144(r2);
      return r2;
    }, env);
  }

  // F27234
  function make27234(env) {
    return H.capture(function fn27234() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_stopOrphanMqttBridges = value4.stopOrphanMqttBridges;
      const value5 = env[0];
      const get_filter = value5.filter;
      const value6 = make34145(void 0);
      const value7 = Reflect.apply(get_filter, value5, [value6]);
      const get_map = value7.map;
      const value8 = make34146(void 0);
      const value9 = Reflect.apply(get_map, value7, [value8]);
      get_stopOrphanMqttBridges(value9);
      return void 0;
    }, env);
  }

  // F27235
  function make27235(env) {
    return H.capture(function fn27235() {
      const scope = H.scope(env);
      scope[0] = false;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make34147(scope);
      const value3 = get_default(value2);
      value3();
      return make34148(scope);
    }, env);
  }

  // F27236
  function make27236(env) {
    return H.capture(function fn27236() {
      const scope = H.scope(env);
      scope[0] = false;
      scope[1] = null;
      const scope2 = H.scope(scope);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make37450(scope2);
      const value3 = get_default(value2);
      scope2[0] = value3;
      const fn_tick = make37451(scope2);
      scope[2] = fn_tick;
      fn_tick();
      return make34149(scope);
    }, env);
  }

  // F27237
  function make27237(env) {
    return H.capture(function fn27237() {
      const scope = H.scope(env);
      scope[0] = false;
      scope[1] = null;
      const scope2 = H.scope(scope);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make37452(scope2);
      const value3 = get_default(value2);
      scope2[0] = value3;
      const fn_tick_0 = make37453(scope2);
      scope[2] = fn_tick_0;
      fn_tick_0();
      return make34150(scope);
    }, env);
  }

  // F27238
  function make27238(env) {
    return H.capture(function fn27238() {
      const scope = H.scope(env);
      scope[0] = false;
      scope[1] = null;
      const scope2 = H.scope(scope);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make37454(scope2);
      const value3 = get_default(value2);
      scope2[0] = value3;
      const fn_tick_1 = make37455(scope2);
      scope[2] = fn_tick_1;
      fn_tick_1();
      return make34151(scope);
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

  // F34139
  function make34139(env) {
    return H.capture(function fn34139(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2.enabled;
      r0 = false;
      r1 = r1 !== r0;
      if (r1) {
        r3 = r2.session;
        r1 = r3.tailcat;
      }
      if (r1) {
        r2 = r2.session;
        r1 = r2.tailcatKey;
      }
      return r1;
    }, env);
  }

  // F34140
  function make34140(env) {
    return H.capture(function fn34140(arg1) {
      const get_session = arg1.session;
      const get_tailcat = get_session.tailcat;
      return get_tailcat.address;
    }, env);
  }

  // F34141
  function make34141(env) {
    return H.capture(function fn34141() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make37445(scope));
    }, env);
  }

  // F34142
  function make34142(env) {
    return H.capture(function fn34142() {
      env[0] = true;
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[7];
      const value5 = value2(value4);
      const get_stopOrphanTunnels = value5.stopOrphanTunnels;
      const get_p = env.p;
      const value6 = get_p[4];
      const get_current = value6.current;
      const get_filter = get_current.filter;
      const value7 = make37446(void 0);
      const value8 = Reflect.apply(get_filter, get_current, [value7]);
      const get_map = value8.map;
      const value9 = make37447(void 0);
      const value10 = Reflect.apply(get_map, value8, [value9]);
      get_stopOrphanTunnels(value10);
      return void 0;
    }, env);
  }

  // F34143
  function make34143(env) {
    return H.capture(function fn34143() {
      const scope = H.scope(env);
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      return H.generator(make37448(scope));
    }, env);
  }

  // F34144
  function make34144(env) {
    return H.capture(function fn34144() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F34145
  function make34145(env) {
    return H.capture(function fn34145(arg1) {
      const get_enabled = arg1.enabled;
      return get_enabled !== false;
    }, env);
  }

  // F34146
  function make34146(env) {
    return H.capture(function fn34146(arg1) {
      return arg1.session;
    }, env);
  }

  // F34147
  function make34147(env) {
    return H.capture(function fn34147() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37449(scope));
    }, env);
  }

  // F34148
  function make34148(env) {
    return H.capture(function fn34148() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F34149
  function make34149(env) {
    return H.capture(function fn34149() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = true;
      r1[0] = r0;
      r2 = r1[1];
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34150
  function make34150(env) {
    return H.capture(function fn34150() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = true;
      r1[0] = r0;
      r2 = r1[1];
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34151
  function make34151(env) {
    return H.capture(function fn34151() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = true;
      r1[0] = r0;
      r2 = r1[1];
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("clearTimeout");
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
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
            r8 = r5[10];
            r8 = Reflect.apply(r9, r1, [r8]);
            r10 = r8.invalidateP2PNetwork;
            r11 = r13.map;
            r8 = make37456(r1);
            r8 = Reflect.apply(r11, r13, [r8]);
            r12 = "restored";
            r11 = arg1;
            r2 = r11 === r12;
            r8 = Reflect.apply(r10, r1, [r8, r2]);
            r8 = r4[3];
            r10 = r8.current;
            r8 = r10.clear;
            r8 = Reflect.apply(r8, r10, []);
            r8 = r4[6];
            r10 = r8.current;
            r8 = r10.clear;
            r8 = Reflect.apply(r8, r10, []);
            if (!r2) { block = 231; continue; }
            r10 = r4[8];
            r8 = globalThis;
            r12 = H.globalValue("Set");
            r11 = r13.filter;
            r8 = make37457(r1);
            r13 = Reflect.apply(r11, r13, [r8]);
            r11 = r13.map;
            r8 = make37458(r1);
            r18 = Reflect.apply(r11, r13, [r8]);
            r11 = void 0;
            r19 = r11;
            r8 = Reflect.construct(r12, [r18]);
            r8 = H.isObject(r8) ? r8 : r11;
            r10.current = r8;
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

  // F37445 · ?anon_0_
  function make37445(env) {
    return H.capture(function fn37445() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 901; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = "iterator.next() did not return an object";
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = env.p;
              r12 = r13.p;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r19 === r7) { block = 867; continue; }
            case 88:
              handler = 819;
              r2 = r4;
              r1[11] = r4;
              r19 = r1[10];
              if (r18 === r19) { block = 424; continue; }
              if (r5 === r19) { block = 404; continue; }
              if (r4 === r19) { block = 232; continue; }
              r24 = r1[5];
              r21 = r1[9];
              r6 = r21;
              r1[8] = r5;
              r23 = r8;
              r20 = H.method(r24, r23);
              if (r20 === r17) { block = 192; continue; }
              r19 = r1[5];
              r19 = Reflect.apply(r20, r19, [r21]);
              r24 = r19;
              r23 = r9;
              r20 = H.verify(r24, r23);
              r20 = r19.done;
              if (r20) { block = 183; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r19;
            case 183:
              handler = 819;
              r1[3] = r19;
              block = 631; continue;
            case 192:
              handler = 819;
              r24 = r1[5];
              r23 = r10;
              r20 = H.method(r24, r23);
              if (r20 === r17) { block = 222; continue; }
              r19 = r1[5];
              r24 = Reflect.apply(r20, r19, []);
              r23 = r11;
              r19 = H.verify(r24, r23);
            case 222:
              handler = 819;
              r24 = "yield* delegate must have a .throw() method";
              r19 = H.invalid(r24);
            case 232:
              handler = 819;
              r1[8] = r4;
              if (r3 === r5) { block = 395; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 263; continue; }
              r1[8] = r5;
              r21 = r0;
              block = 583; continue;
            case 263:
              handler = 819;
              r1[2] = r0;
              r1[8] = r5;
              r24 = r1[5];
              r23 = r10;
              r22 = H.method(r24, r23);
              if (r22 === r17) { block = 365; continue; }
              r20 = r1[5];
              r19 = r1[2];
              r19 = Reflect.apply(r22, r20, [r19]);
              r24 = r19;
              r23 = r11;
              r20 = H.verify(r24, r23);
              r20 = r19.done;
              if (r20) { block = 330; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r19;
            case 330:
              handler = 819;
              r20 = r19.value;
              r1[8] = r18;
              r19 = r1[0];
              H.close(r19, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 365:
              handler = 819;
              r1[8] = r18;
              r19 = r1[0];
              H.close(r19, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 395:
              handler = 819;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 404:
              handler = 819;
              r19 = r1[9];
              r6 = r19;
              r1[8] = r18;
              r20 = r1[0];
              H.close(r20, true);
              throw r19;
            case 424:
              handler = 819;
              if (r3 === r5) { block = 810; continue; }
              if (r3 === r4) { block = 791; continue; }
              r1[7] = r13;
              r20 = H.scope(r13);
              r1[6] = r20;
              r20[1] = r17;
              r20[2] = r17;
              r19 = make38571(r20);
              r20[0] = r19;
              r19 = r12[0];
              r1[1] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[1] = r20;
              r1[0] = r19;
            case 492:
              handler = 819;
              r20 = r1[1];
              r19 = r1[0];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[0] = r19;
              if (r19 === r17) { block = 725; continue; }
              r19 = r1[6];
              r1[8] = r5;
              r19[2] = r20;
              r20 = r19[0];
              r19 = r19[2];
              r20 = Reflect.apply(r20, r17, [r19]);
              r19 = r15.iterator;
              r19 = r20[r19];
              r19 = Reflect.apply(r19, r20, []);
              r1[5] = r19;
              r24 = r19;
              r23 = r14;
              r20 = H.verify(r24, r23);
              r19 = r19.next;
              r1[4] = r19;
              r1[2] = r17;
              r21 = void 0;
            case 583:
              handler = 819;
              r20 = r1[4];
              r19 = r1[5];
              r19 = Reflect.apply(r20, r19, [r21]);
              r24 = r19;
              r23 = r16;
              r20 = H.verify(r24, r23);
              r1[3] = r19;
              r20 = r19.done;
              if (r20) { block = 631; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r19;
            case 631:
              handler = 819;
              r19 = r1[6];
              r20 = r1[3];
              r20 = r20.value;
              r19[1] = r20;
              r19 = r19[1];
              if (r19 === r18) { block = 716; continue; }
              r19 = r1[6];
              r20 = r19[1];
              if (r20) { block = 676; continue; }
              r1[8] = r18;
              block = 492; continue;
            case 676:
              handler = 819;
              r19 = r19[1];
              r20 = r19.v;
              r1[8] = r18;
              r19 = r1[0];
              H.close(r19, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 716:
              handler = 819;
              r1[8] = r18;
              block = 492; continue;
            case 725:
              handler = 819;
              r19 = r1[7];
              r20 = r19[0];
              if (r20) { block = 772; continue; }
              r20 = r19.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[7];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.stopOrphanTunnels;
              r19 = r19[1];
              r19 = Reflect.apply(r20, r17, [r19]);
            case 772:
              handler = 819;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 791:
              handler = 819;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 810:
              handler = 819;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 819:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[9] = r19;
              r19 = r1[8];
              if (r18 === r19) { block = 858; continue; }
              if (r5 === r19) { block = 849; continue; }
              r1[10] = r7;
              block = 88; continue;
            case 849:
              handler = -1;
              r1[10] = r5;
              block = 88; continue;
            case 858:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 867:
              handler = -1;
              if (r3 === r5) { block = 899; continue; }
              if (r3 === r4) { block = 887; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 887:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 899:
              handler = -1;
              throw r0;
            case 901:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37446
  function make37446(env) {
    return H.capture(function fn37446(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2.enabled;
      r0 = false;
      r1 = r1 !== r0;
      if (r1) {
        r3 = r2.session;
        r1 = r3.tailcat;
      }
      if (r1) {
        r2 = r2.session;
        r1 = r2.tailcatKey;
      }
      return r1;
    }, env);
  }

  // F37447
  function make37447(env) {
    return H.capture(function fn37447(arg1) {
      const get_session = arg1.session;
      const get_tailcat = get_session.tailcat;
      return get_tailcat.address;
    }, env);
  }

  // F37448 · ?anon_0_
  function make37448(env) {
    return H.capture(function fn37448() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2470; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 5;
              r19 = 0;
              r18 = void 0;
              r17 = 4;
              r16 = globalThis;
              r15 = ":";
              r14 = "";
              r13 = 8;
              r12 = 6;
              r11 = 7;
              r10 = env.p;
              r9 = r10.p;
              r8 = "tcpBaseUrl";
              if (r21 === r7) { block = 2436; continue; }
            case 82:
              handler = 2375;
              r2 = r4;
              r1[12] = r4;
              r21 = r1[11];
              if (r19 === r21) { block = 732; continue; }
              if (r5 === r21) { block = 712; continue; }
              if (r4 === r21) { block = 692; continue; }
              if (r7 === r21) { block = 577; continue; }
              if (r17 === r21) { block = 507; continue; }
              if (r20 === r21) { block = 487; continue; }
              if (r12 === r21) { block = 368; continue; }
              if (r11 === r21) { block = 258; continue; }
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 219; continue; }
              r21 = r1[7];
              r22 = r1[8];
              r21[11] = r0;
              r22 = r22[0];
              if (r22) { block = 210; continue; }
              r23 = r21[11];
              r22 = r21[2];
              if (r23) { block = 191; continue; }
              r23 = delete r22[r8];
              block = 201; continue;
            case 191:
              handler = 2375;
              r21 = r21[11];
              r22.tcpBaseUrl = r21;
            case 201:
              handler = 2375;
              r1[10] = r19;
              block = 834; continue;
            case 210:
              handler = 2375;
              r1[10] = r19;
              block = 834; continue;
            case 219:
              handler = 2375;
              r1[10] = r19;
              r21 = r1[0];
              H.close(r21, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 249:
              handler = 2375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 258:
              handler = 2375;
              if (r3 === r5) { block = 359; continue; }
              if (r3 === r4) { block = 318; continue; }
              r21 = r1[8];
              r21 = r21[0];
              if (!r21) { block = 387; continue; }
              r1[10] = r5;
              r21 = r1[5];
              H.close(r21, false);
              r1[10] = r19;
              r21 = r1[0];
              H.close(r21, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 318:
              handler = 2375;
              r1[10] = r5;
              r21 = r1[5];
              H.close(r21, false);
              r1[10] = r19;
              r21 = r1[0];
              H.close(r21, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 359:
              handler = 2375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 368:
              handler = 2375;
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 437; continue; }
              r21 = r1[8];
              r21 = r21[0];
              if (r21) { block = 396; continue; }
            case 387:
              handler = 2375;
              r1[10] = r5;
              block = 1425; continue;
            case 396:
              handler = 2375;
              r1[10] = r5;
              r21 = r1[5];
              H.close(r21, false);
              r1[10] = r19;
              r21 = r1[0];
              H.close(r21, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 437:
              handler = 2375;
              r1[10] = r5;
              r21 = r1[5];
              H.close(r21, false);
              r1[10] = r19;
              r21 = r1[0];
              H.close(r21, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 478:
              handler = 2375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 487:
              handler = 2375;
              r21 = r1[9];
              r6 = r21;
              r1[10] = r5;
              r22 = r1[5];
              H.close(r22, true);
              throw r21;
            case 507:
              handler = 2375;
              if (r3 === r5) { block = 568; continue; }
              if (r3 === r4) { block = 538; continue; }
              r21 = r1[8];
              r21 = r21[0];
              if (!r21) { block = 1354; continue; }
              r1[10] = r19;
              block = 834; continue;
            case 538:
              handler = 2375;
              r1[10] = r19;
              r21 = r1[0];
              H.close(r21, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 568:
              handler = 2375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 577:
              handler = 2375;
              if (r3 === r5) { block = 683; continue; }
              if (r3 === r4) { block = 642; continue; }
              r21 = r1[8];
              r21 = r21[0];
              r1[10] = r5;
              if (r21) { block = 605; continue; }
              block = 1013; continue;
            case 605:
              handler = 2375;
              r21 = r1[3];
              H.close(r21, false);
              r1[10] = r19;
              r21 = r1[0];
              H.close(r21, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 642:
              handler = 2375;
              r1[10] = r5;
              r21 = r1[3];
              H.close(r21, false);
              r1[10] = r19;
              r21 = r1[0];
              H.close(r21, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 683:
              handler = 2375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 692:
              handler = 2375;
              r21 = r1[9];
              r6 = r21;
              r1[10] = r5;
              r22 = r1[3];
              H.close(r22, true);
              throw r21;
            case 712:
              handler = 2375;
              r21 = r1[9];
              r6 = r21;
              r1[10] = r19;
              r22 = r1[0];
              H.close(r22, true);
              throw r21;
            case 732:
              handler = 2375;
              if (r3 === r5) { block = 2366; continue; }
              if (r3 === r4) { block = 2347; continue; }
              r1[8] = r10;
              r22 = H.scope(null);
              r1[7] = r22;
              r22[1] = r18;
              r22[2] = r18;
              r22[3] = r18;
              r22[4] = r18;
              r22[5] = r18;
              r22[6] = r18;
              r22[7] = r18;
              r22[8] = r18;
              r22[9] = r18;
              r22[10] = r18;
              r22[11] = r18;
              r21 = [];
              r22[0] = r21;
              r21 = r9[0];
              r1[1] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[1] = r22;
              r1[0] = r21;
            case 834:
              handler = 2375;
              r22 = r1[1];
              r21 = r1[0];
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r1[0] = r21;
              if (r21 === r18) { block = 2277; continue; }
              r21 = r1[7];
              r1[10] = r5;
              r21[1] = r22;
              r22 = r21[1];
              r22 = r22.session;
              r21[2] = r22;
              r1[2] = r19;
              r22 = r21[2];
              r23 = r22.lanBaseUrl;
              r22 = [];
              r22[0] = r23;
              r23 = r1[2];
              r23 = r23 + r5;
              r1[2] = r23;
              r24 = H.globalValue("Array");
              r23 = r24.isArray;
              r21 = r21[2];
              r21 = r21.lanCandidates;
              r21 = Reflect.apply(r23, r24, [r21]);
              if (r21) { block = 951; continue; }
              r24 = [];
              block = 965; continue;
            case 951:
              handler = 2375;
              r21 = r1[7];
              r21 = r21[2];
              r24 = r21.lanCandidates;
            case 965:
              handler = 2375;
              r21 = r1[7];
              r28 = r1[2];
              r30 = r22;
              r29 = r24;
              r23 = H.append(r30, r29, r28);
              r1[2] = r23;
              r21[3] = r22;
              r21 = r21[3];
              r1[4] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[4] = r22;
              r1[3] = r21;
            case 1013:
              handler = 2375;
              r22 = r1[4];
              r21 = r1[3];
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r1[3] = r21;
              if (r21 === r18) { block = 1261; continue; }
              r21 = r1[7];
              r22 = r1[8];
              r1[10] = r4;
              r21[4] = r23;
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.parseHttpForwardTarget;
              r21 = r21[4];
              r22 = r14;
              if (!(typeof r21 === "string")) { block = 1102; continue; }
              r21 = r1[7];
              r22 = r21[4];
            case 1102:
              handler = 2375;
              r21 = r1[7];
              r22 = Reflect.apply(r23, r18, [r22]);
              r21[5] = r22;
              r21 = r21[5];
              if (r21) { block = 1128; continue; }
              r1[10] = r5;
              block = 1013; continue;
            case 1128:
              handler = 2375;
              r21 = r1[7];
              r22 = r1[8];
              r25 = r21[0];
              r24 = r25.push;
              r22 = r22.p.p;
              r26 = r22[0];
              r23 = r22[1];
              r23 = r23[8];
              r23 = Reflect.apply(r26, r18, [r23]);
              r27 = r23.tcpForwardKey;
              r23 = r21[5];
              r26 = r23.host;
              r23 = r21[5];
              r23 = r23.port;
              r23 = Reflect.apply(r27, r18, [r26, r23]);
              r23 = Reflect.apply(r24, r25, [r23]);
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.tcpChannelBase;
              r21 = r21[5];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[11] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1261:
              handler = 2375;
              r21 = r1[7];
              r22 = r1[8];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.parseHttpForwardTarget;
              r21 = r21[2];
              r21 = r21.lanManualBaseUrl;
              r22 = r14;
              if (!(typeof r21 === "string")) { block = 1331; continue; }
              r21 = r1[7];
              r21 = r21[2];
              r22 = r21.lanManualBaseUrl;
            case 1331:
              handler = 2375;
              r21 = r1[7];
              r22 = Reflect.apply(r23, r18, [r22]);
              r21[6] = r22;
              r21 = r21[6];
              if (r21) { block = 2144; continue; }
            case 1354:
              handler = 2375;
              r21 = r1[7];
              r23 = H.globalValue("Array");
              r22 = r23.isArray;
              r21 = r21[2];
              r21 = r21.customRoutes;
              r21 = Reflect.apply(r22, r23, [r21]);
              if (r21) { block = 1393; continue; }
              r21 = [];
              block = 1407; continue;
            case 1393:
              handler = 2375;
              r22 = r1[7];
              r22 = r22[2];
              r21 = r22.customRoutes;
            case 1407:
              handler = 2375;
              r1[6] = r21;
              r22 = r21;
              r21 = H.begin(r22);
              r1[6] = r22;
              r1[5] = r21;
            case 1425:
              handler = 2375;
              r22 = r1[6];
              r21 = r1[5];
              step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
              r1[5] = r21;
              if (r21 === r18) { block = 1914; continue; }
              r21 = r1[7];
              r1[10] = r7;
              r21[7] = r22;
              r22 = r21[7];
              if (!r22) { block = 1905; continue; }
              r21 = r21[7];
              r21 = r21.url;
              if (!(typeof r21 === "string")) { block = 1905; continue; }
              r21 = r1[7];
              r21 = r21[7];
              r22 = r21.transport;
              r21 = "tcp";
              if (r22 === r21) { block = 1714; continue; }
              r21 = r1[7];
              r22 = r1[8];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.parseHttpForwardTarget;
              r22 = r21[7];
              r22 = r22.url;
              r22 = Reflect.apply(r23, r18, [r22]);
              r21[9] = r22;
              r21 = r21[9];
              if (r21) { block = 1581; continue; }
              r1[10] = r5;
              block = 1425; continue;
            case 1581:
              handler = 2375;
              r21 = r1[7];
              r22 = r1[8];
              r25 = r21[0];
              r24 = r25.push;
              r22 = r22.p.p;
              r26 = r22[0];
              r23 = r22[1];
              r23 = r23[8];
              r23 = Reflect.apply(r26, r18, [r23]);
              r27 = r23.tcpForwardKey;
              r23 = r21[9];
              r26 = r23.host;
              r23 = r21[9];
              r23 = r23.port;
              r23 = Reflect.apply(r27, r18, [r26, r23]);
              r23 = Reflect.apply(r24, r25, [r23]);
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.tcpChannelBase;
              r21 = r21[9];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[11] = r11;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1714:
              handler = 2375;
              r21 = r1[7];
              r22 = r1[8];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.parseTcpTarget;
              r22 = r21[7];
              r22 = r22.url;
              r22 = Reflect.apply(r23, r18, [r22]);
              r21[8] = r22;
              r21 = r21[8];
              if (r21) { block = 1783; continue; }
              r1[10] = r5;
              block = 1425; continue;
            case 1783:
              handler = 2375;
              r21 = r1[7];
              r22 = r1[8];
              r25 = r21[0];
              r24 = r25.push;
              r23 = r21[8];
              r27 = r23.host;
              r23 = r21[8];
              r26 = r23.port;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r14, [r27, r15, r26]);
              r23 = Reflect.apply(r24, r25, [r23]);
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.tcpChannelBase;
              r21 = r21[8];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[11] = r12;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1905:
              handler = 2375;
              r1[10] = r5;
              block = 1425; continue;
            case 1914:
              handler = 2375;
              r21 = r1[7];
              r22 = r1[8];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r23 = r22.parseTcpTarget;
              r21 = r21[2];
              r21 = r21.tcpTarget;
              r22 = r14;
              if (!(typeof r21 === "string")) { block = 1984; continue; }
              r21 = r1[7];
              r21 = r21[2];
              r22 = r21.tcpTarget;
            case 1984:
              handler = 2375;
              r21 = r1[7];
              r22 = Reflect.apply(r23, r18, [r22]);
              r21[10] = r22;
              r22 = r21[10];
              r21 = r1[7];
              if (r22) { block = 2026; continue; }
              r22 = r21[2];
              r22 = delete r22[r8];
              r1[10] = r19;
              block = 834; continue;
            case 2026:
              handler = 2375;
              r22 = r1[8];
              r25 = r21[0];
              r24 = r25.push;
              r23 = r21[10];
              r27 = r23.host;
              r23 = r21[10];
              r26 = r23.port;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r23 = Reflect.apply(r23, r14, [r27, r15, r26]);
              r23 = Reflect.apply(r24, r25, [r23]);
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.tcpChannelBase;
              r21 = r21[10];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[11] = r13;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 2144:
              handler = 2375;
              r21 = r1[7];
              r22 = r1[8];
              r25 = r21[0];
              r24 = r25.push;
              r22 = r22.p.p;
              r26 = r22[0];
              r23 = r22[1];
              r23 = r23[8];
              r23 = Reflect.apply(r26, r18, [r23]);
              r27 = r23.tcpForwardKey;
              r23 = r21[6];
              r26 = r23.host;
              r23 = r21[6];
              r23 = r23.port;
              r23 = Reflect.apply(r27, r18, [r26, r23]);
              r23 = Reflect.apply(r24, r25, [r23]);
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.tcpChannelBase;
              r21 = r21[6];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[11] = r17;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 2277:
              handler = 2375;
              r22 = r1[8];
              r21 = r22[0];
              if (r21) { block = 2328; continue; }
              r21 = r1[7];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[8];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.stopTcpForwardExcept;
              r21 = r21[0];
              r21 = Reflect.apply(r22, r18, [r21]);
            case 2328:
              handler = 2375;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 2347:
              handler = 2375;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 2366:
              handler = 2375;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 2375:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[9] = r21;
              r21 = r1[10];
              if (r19 === r21) { block = 2427; continue; }
              if (r5 === r21) { block = 2418; continue; }
              if (r4 === r21) { block = 2409; continue; }
              r1[11] = r20;
              block = 82; continue;
            case 2409:
              handler = -1;
              r1[11] = r4;
              block = 82; continue;
            case 2418:
              handler = -1;
              r1[11] = r5;
              block = 82; continue;
            case 2427:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 2436:
              handler = -1;
              if (r3 === r5) { block = 2468; continue; }
              if (r3 === r4) { block = 2456; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2456:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2468:
              handler = -1;
              throw r0;
            case 2470:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37449 · ?anon_0_
  function make37449(env) {
    return H.capture(function fn37449() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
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
              if (r0 === r4) { block = 1102; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = globalThis;
              r11 = "|";
              r10 = "";
              r9 = env.p;
              r8 = r9.p;
              if (r15 === r7) { block = 1068; continue; }
            case 65:
              handler = 1033;
              r2 = r4;
              r1[7] = r4;
              r15 = r1[6];
              if (r14 === r15) { block = 341; continue; }
              if (r5 === r15) { block = 321; continue; }
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 282; continue; }
              r16 = r1[2];
              r15 = r1[3];
              r16[5] = r0;
              r17 = r15[0];
              if (r17) { block = 252; continue; }
              r16 = r16[3];
              r15 = r15.p.p;
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[10];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.p2pNetworkGeneration;
              r15 = Reflect.apply(r15, r13, []);
              if (!(r16 === r15)) { block = 252; continue; }
              r15 = r1[2];
              r16 = r15[5];
              if (!r16) { block = 243; continue; }
              r17 = r15[2];
              r16 = r15[5];
              r16 = r16.baseUrl;
              r17.p2pBaseUrl = r16;
              r15 = r15[5];
              r15 = r15.candidates;
              r15 = r15.length;
              if (!r15) { block = 243; continue; }
              r15 = r1[2];
              r16 = r15[2];
              r16 = r16.p2p;
              r15 = r15[5];
              r15 = r15.candidates;
              r16.ownCandidates = r15;
            case 243:
              handler = 1033;
              r1[5] = r14;
              block = 419; continue;
            case 252:
              handler = 1033;
              r1[5] = r14;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 282:
              handler = 1033;
              r1[5] = r14;
              r15 = r1[0];
              H.close(r15, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 312:
              handler = 1033;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 321:
              handler = 1033;
              r15 = r1[4];
              r6 = r15;
              r1[5] = r14;
              r16 = r1[0];
              H.close(r16, true);
              throw r15;
            case 341:
              handler = 1033;
              if (r3 === r5) { block = 1024; continue; }
              if (r3 === r4) { block = 1005; continue; }
              r1[3] = r9;
              r16 = H.scope(null);
              r1[2] = r16;
              r16[1] = r13;
              r16[2] = r13;
              r16[3] = r13;
              r16[4] = r13;
              r16[5] = r13;
              r15 = [];
              r16[0] = r15;
              r15 = r8[0];
              r1[1] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[1] = r16;
              r1[0] = r15;
            case 419:
              handler = 1033;
              r16 = r1[1];
              r15 = r1[0];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[0] = r15;
              if (r15 === r13) { block = 942; continue; }
              r15 = r1[2];
              r1[5] = r5;
              r15[1] = r16;
              r16 = r15[1];
              r16 = r16.session;
              r15[2] = r16;
              r15 = r15[2];
              r15 = r15.p2p;
              if (!r15) { block = 933; continue; }
              r15 = r1[2];
              r15 = r15[1];
              r16 = r15.enabled;
              r15 = false;
              if (r16 === r15) { block = 933; continue; }
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16.p.p;
              r18 = r16[0];
              r17 = r16[1];
              r17 = r17[10];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.p2pNetworkGeneration;
              r17 = Reflect.apply(r17, r13, []);
              r15[3] = r17;
              r19 = r15[0];
              r18 = r19.push;
              r17 = r15[2];
              r17 = r17.p2p;
              r21 = r17.peerKey;
              r17 = r15[2];
              r17 = r17.p2p;
              r20 = r17.port;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r10, [r21, r11, r20]);
              r17 = Reflect.apply(r18, r19, [r17]);
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[10];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.p2pPublicKeyFrom;
              r16 = r15[2];
              r16 = r16.p2p;
              r16 = r16.privateKey;
              r16 = Reflect.apply(r17, r13, [r16]);
              r15[4] = r16;
              r15 = r15[4];
              if (!r15) { block = 738; continue; }
              r15 = r1[2];
              r16 = r15[4];
              r15 = r15[2];
              r15 = r15.p2p;
              r15 = r15.publicKey;
              if (r16 === r15) { block = 738; continue; }
              r15 = r1[2];
              r15 = r15[2];
              r15 = r15.p2p;
              r15 = r15.publicKey;
              r15 = r1[2];
              r16 = r15[2];
              r16 = r16.p2p;
              r15 = r15[4];
              r16.publicKey = r15;
            case 738:
              handler = 1033;
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[10];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.startP2PTunnel;
              r16 = {peerKey: null, port: null, candidates: null, localCandidates: null};
              r18 = r15[2];
              r18 = r18.p2p;
              r18 = r18.peerKey;
              r16.peerKey = r18;
              r18 = r15[2];
              r18 = r18.p2p;
              r18 = r18.port;
              r16.port = r18;
              r15 = r15[2];
              r15 = r15.p2p;
              r18 = r15.candidates;
              if (r18) { block = 845; continue; }
              r18 = [];
            case 845:
              handler = 1033;
              r15 = r1[2];
              r16.candidates = r18;
              r15 = r15[2];
              r15 = r15.p2p;
              r18 = r15.localCandidates;
              if (r18) { block = 876; continue; }
              r18 = [];
            case 876:
              handler = 1033;
              r15 = r1[2];
              r16.localCandidates = r18;
              r15 = r15[2];
              r15 = r15.p2p;
              r15 = r15.privateKey;
              r16 = Reflect.apply(r17, r13, [r16, r15]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 933:
              handler = 1033;
              r1[5] = r14;
              block = 419; continue;
            case 942:
              handler = 1033;
              r15 = r1[2];
              r16 = r1[3];
              r16 = r16.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[10];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r16.stopOrphanP2P;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r13, [r15]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 1005:
              handler = 1033;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1024:
              handler = 1033;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1033:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[4] = r15;
              r15 = r1[5];
              if (r14 === r15) { block = 1059; continue; }
              r1[6] = r5;
              block = 65; continue;
            case 1059:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1068:
              handler = -1;
              if (r3 === r5) { block = 1100; continue; }
              if (r3 === r4) { block = 1088; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1088:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1100:
              handler = -1;
              throw r0;
            case 1102:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37450
  function make37450(env) {
    return H.capture(function fn37450() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make38572(scope));
    }, env);
  }

  // F37451 · tick
  function make37451(env) {
    return H.capture(function tick() {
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

  // F37452
  function make37452(env) {
    return H.capture(function fn37452() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make38573(scope));
    }, env);
  }

  // F37453 · tick_0
  function make37453(env) {
    return H.capture(function tick_0() {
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

  // F37454
  function make37454(env) {
    return H.capture(function fn37454() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make38574(scope));
    }, env);
  }

  // F37455 · tick_1
  function make37455(env) {
    return H.capture(function tick_1() {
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

  // F37456
  function make37456(env) {
    return H.capture(function fn37456(arg1) {
      return arg1.session;
    }, env);
  }

  // F37457
  function make37457(env) {
    return H.capture(function fn37457(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.enabled;
      r0 = false;
      r1 = r1 !== r0;
      if (r1) {
        r2 = r2.session;
        r1 = r2.p2p;
      }
      return r1;
    }, env);
  }

  // F37458
  function make37458(env) {
    return H.capture(function fn37458(arg1) {
      return arg1.deviceId;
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

  // F38571 · _loop2
  function make38571(env) {
    return H.capture(function _loop2(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39052(scope));
    }, env);
  }

  // F38572 · ?anon_0_
  function make38572(env) {
    return H.capture(function fn38572() {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1052; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = globalThis;
              r19 = void 0;
              r18 = "iterator.next() did not return an object";
              r17 = Symbol;
              r16 = "iterator is not an object";
              r15 = false;
              r14 = env.p;
              r13 = r14.p;
              r12 = null;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r22 === r7) { block = 1018; continue; }
            case 94:
              handler = 970;
              r2 = r4;
              r1[11] = r4;
              r22 = r1[10];
              if (r21 === r22) { block = 430; continue; }
              if (r5 === r22) { block = 410; continue; }
              if (r4 === r22) { block = 238; continue; }
              r27 = r1[5];
              r24 = r1[9];
              r6 = r24;
              r1[8] = r5;
              r26 = r8;
              r23 = H.method(r27, r26);
              if (r23 === r19) { block = 198; continue; }
              r22 = r1[5];
              r22 = Reflect.apply(r23, r22, [r24]);
              r27 = r22;
              r26 = r9;
              r23 = H.verify(r27, r26);
              r23 = r22.done;
              if (r23) { block = 189; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r22;
            case 189:
              handler = 970;
              r1[3] = r22;
              block = 704; continue;
            case 198:
              handler = 970;
              r27 = r1[5];
              r26 = r10;
              r23 = H.method(r27, r26);
              if (r23 === r19) { block = 228; continue; }
              r22 = r1[5];
              r27 = Reflect.apply(r23, r22, []);
              r26 = r11;
              r22 = H.verify(r27, r26);
            case 228:
              handler = 970;
              r27 = "yield* delegate must have a .throw() method";
              r22 = H.invalid(r27);
            case 238:
              handler = 970;
              r1[8] = r4;
              if (r3 === r5) { block = 401; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 269; continue; }
              r1[8] = r5;
              r24 = r0;
              block = 656; continue;
            case 269:
              handler = 970;
              r1[2] = r0;
              r1[8] = r5;
              r27 = r1[5];
              r26 = r10;
              r25 = H.method(r27, r26);
              if (r25 === r19) { block = 371; continue; }
              r23 = r1[5];
              r22 = r1[2];
              r22 = Reflect.apply(r25, r23, [r22]);
              r27 = r22;
              r26 = r11;
              r23 = H.verify(r27, r26);
              r23 = r22.done;
              if (r23) { block = 336; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r22;
            case 336:
              handler = 970;
              r23 = r22.value;
              r1[8] = r21;
              r22 = r1[0];
              H.close(r22, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 371:
              handler = 970;
              r1[8] = r21;
              r22 = r1[0];
              H.close(r22, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 401:
              handler = 970;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 410:
              handler = 970;
              r22 = r1[9];
              r6 = r22;
              r1[8] = r21;
              r23 = r1[0];
              H.close(r23, true);
              throw r22;
            case 430:
              handler = 970;
              if (r3 === r5) { block = 961; continue; }
              if (r3 === r4) { block = 942; continue; }
              r1[7] = r14;
              r23 = H.scope(r13);
              r1[6] = r23;
              r23[0] = r19;
              r23[1] = r19;
              r23[2] = r19;
              r23[3] = r19;
              r13[1] = r12;
              r22 = r13[0];
              if (r22) { block = 923; continue; }
              r22 = r14.p.p.p;
              r25 = r22[0];
              r22 = r22[1];
              r22 = r22[10];
              r22 = Reflect.apply(r25, r19, [r22]);
              r22 = r22.canUseP2P;
              r22 = Reflect.apply(r22, r19, []);
              if (!r22) { block = 923; continue; }
              r23[0] = r15;
              r22 = make39053(r23);
              r23[1] = r22;
              r22 = r14.p.p;
              r22 = r22[4];
              r22 = r22.current;
              r1[1] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[1] = r23;
              r1[0] = r22;
            case 570:
              handler = 970;
              r23 = r1[1];
              r22 = r1[0];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[0] = r22;
              if (r22 === r19) { block = 798; continue; }
              r22 = r1[6];
              r1[8] = r5;
              r22[3] = r23;
              r22 = r22[1];
              r23 = Reflect.apply(r22, r19, []);
              r22 = r17.iterator;
              r22 = r23[r22];
              r22 = Reflect.apply(r22, r23, []);
              r1[5] = r22;
              r27 = r22;
              r26 = r16;
              r23 = H.verify(r27, r26);
              r22 = r22.next;
              r1[4] = r22;
              r1[2] = r19;
              r24 = void 0;
            case 656:
              handler = 970;
              r23 = r1[4];
              r22 = r1[5];
              r22 = Reflect.apply(r23, r22, [r24]);
              r27 = r22;
              r26 = r18;
              r23 = H.verify(r27, r26);
              r1[3] = r22;
              r23 = r22.done;
              if (r23) { block = 704; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r22;
            case 704:
              handler = 970;
              r22 = r1[6];
              r23 = r1[3];
              r23 = r23.value;
              r22[2] = r23;
              r22 = r22[2];
              if (r22 === r21) { block = 789; continue; }
              r22 = r1[6];
              r23 = r22[2];
              if (r23) { block = 749; continue; }
              r1[8] = r21;
              block = 570; continue;
            case 749:
              handler = 970;
              r22 = r22[2];
              r23 = r22.v;
              r1[8] = r21;
              r22 = r1[0];
              H.close(r22, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 789:
              handler = 970;
              r1[8] = r21;
              block = 570; continue;
            case 798:
              handler = 970;
              r23 = r1[7];
              r22 = r23.p;
              r22 = r22[0];
              if (r22) { block = 904; continue; }
              r22 = r1[6];
              r24 = r22[0];
              if (!r24) { block = 904; continue; }
              r23 = r23.p.p;
              r23 = r23[4];
              r24 = r23.current;
              r23 = r24.some;
              r22 = r22.p.p.p;
              r22 = make39054(r22);
              r22 = Reflect.apply(r23, r24, [r22]);
              if (!r22) { block = 904; continue; }
              r23 = r1[6];
              r22 = r1[7];
              r25 = H.globalValue("setTimeout");
              r24 = r22.p.p.p;
              r24 = r24[5];
              r23 = r23.p;
              r23 = make39055(r23);
              r23 = Reflect.apply(r25, r19, [r23, r24]);
              r22 = r22.p;
              r22[1] = r23;
            case 904:
              handler = 970;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 923:
              handler = 970;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 942:
              handler = 970;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 961:
              handler = 970;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 970:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[9] = r22;
              r22 = r1[8];
              if (r21 === r22) { block = 1009; continue; }
              if (r5 === r22) { block = 1000; continue; }
              r1[10] = r7;
              block = 94; continue;
            case 1000:
              handler = -1;
              r1[10] = r5;
              block = 94; continue;
            case 1009:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1018:
              handler = -1;
              if (r3 === r5) { block = 1050; continue; }
              if (r3 === r4) { block = 1038; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1038:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1050:
              handler = -1;
              throw r0;
            case 1052:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F38573 · ?anon_0_
  function make38573(env) {
    return H.capture(function fn38573() {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 958; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = globalThis;
              r19 = void 0;
              r18 = "iterator.next() did not return an object";
              r17 = Symbol;
              r16 = "iterator is not an object";
              r15 = false;
              r14 = env.p;
              r13 = r14.p;
              r12 = null;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r22 === r7) { block = 924; continue; }
            case 94:
              handler = 876;
              r2 = r4;
              r1[11] = r4;
              r22 = r1[10];
              if (r21 === r22) { block = 430; continue; }
              if (r5 === r22) { block = 410; continue; }
              if (r4 === r22) { block = 238; continue; }
              r27 = r1[5];
              r24 = r1[9];
              r6 = r24;
              r1[8] = r5;
              r26 = r8;
              r23 = H.method(r27, r26);
              if (r23 === r19) { block = 198; continue; }
              r22 = r1[5];
              r22 = Reflect.apply(r23, r22, [r24]);
              r27 = r22;
              r26 = r9;
              r23 = H.verify(r27, r26);
              r23 = r22.done;
              if (r23) { block = 189; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r22;
            case 189:
              handler = 876;
              r1[3] = r22;
              block = 720; continue;
            case 198:
              handler = 876;
              r27 = r1[5];
              r26 = r10;
              r23 = H.method(r27, r26);
              if (r23 === r19) { block = 228; continue; }
              r22 = r1[5];
              r27 = Reflect.apply(r23, r22, []);
              r26 = r11;
              r22 = H.verify(r27, r26);
            case 228:
              handler = 876;
              r27 = "yield* delegate must have a .throw() method";
              r22 = H.invalid(r27);
            case 238:
              handler = 876;
              r1[8] = r4;
              if (r3 === r5) { block = 401; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 269; continue; }
              r1[8] = r5;
              r24 = r0;
              block = 672; continue;
            case 269:
              handler = 876;
              r1[2] = r0;
              r1[8] = r5;
              r27 = r1[5];
              r26 = r10;
              r25 = H.method(r27, r26);
              if (r25 === r19) { block = 371; continue; }
              r23 = r1[5];
              r22 = r1[2];
              r22 = Reflect.apply(r25, r23, [r22]);
              r27 = r22;
              r26 = r11;
              r23 = H.verify(r27, r26);
              r23 = r22.done;
              if (r23) { block = 336; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r22;
            case 336:
              handler = 876;
              r23 = r22.value;
              r1[8] = r21;
              r22 = r1[0];
              H.close(r22, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 371:
              handler = 876;
              r1[8] = r21;
              r22 = r1[0];
              H.close(r22, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 401:
              handler = 876;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 410:
              handler = 876;
              r22 = r1[9];
              r6 = r22;
              r1[8] = r21;
              r23 = r1[0];
              H.close(r23, true);
              throw r22;
            case 430:
              handler = 876;
              if (r3 === r5) { block = 867; continue; }
              if (r3 === r4) { block = 848; continue; }
              r1[7] = r14;
              r23 = H.scope(r13);
              r1[6] = r23;
              r23[0] = r19;
              r23[1] = r19;
              r23[2] = r19;
              r23[3] = r19;
              r13[1] = r12;
              r22 = r13[0];
              if (r22) { block = 829; continue; }
              r22 = r14.p.p.p;
              r25 = r22[0];
              r22 = r22[1];
              r22 = r22[7];
              r22 = Reflect.apply(r25, r19, [r22]);
              r22 = r22.canUseTunnel;
              r22 = Reflect.apply(r22, r19, []);
              if (r22) { block = 542; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 542:
              handler = 876;
              r23[0] = r15;
              r22 = make39056(r23);
              r23[1] = r22;
              r22 = r14.p.p;
              r22 = r22[0];
              r1[1] = r22;
              r23 = r22;
              r22 = H.begin(r23);
              r1[1] = r23;
              r1[0] = r22;
            case 581:
              handler = 876;
              r23 = r1[1];
              r22 = r1[0];
              step = H.next(r22); if (step) { r23 = step.value; } else { r22 = r23 = void 0; };
              r1[0] = r22;
              if (r22 === r19) { block = 763; continue; }
              r22 = r1[6];
              r1[8] = r5;
              r22[3] = r23;
              r23 = r22[1];
              r22 = r22[3];
              r23 = Reflect.apply(r23, r19, [r22]);
              r22 = r17.iterator;
              r22 = r23[r22];
              r22 = Reflect.apply(r22, r23, []);
              r1[5] = r22;
              r27 = r22;
              r26 = r16;
              r23 = H.verify(r27, r26);
              r22 = r22.next;
              r1[4] = r22;
              r1[2] = r19;
              r24 = void 0;
            case 672:
              handler = 876;
              r23 = r1[4];
              r22 = r1[5];
              r22 = Reflect.apply(r23, r22, [r24]);
              r27 = r22;
              r26 = r18;
              r23 = H.verify(r27, r26);
              r1[3] = r22;
              r23 = r22.done;
              if (r23) { block = 720; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r22;
            case 720:
              handler = 876;
              r22 = r1[6];
              r23 = r1[3];
              r23 = r23.value;
              r22[2] = r23;
              r22 = r22[2];
              if (r22 === r21) { block = 754; continue; }
              r1[8] = r21;
              block = 581; continue;
            case 754:
              handler = 876;
              r1[8] = r21;
              block = 581; continue;
            case 763:
              handler = 876;
              r22 = r1[6];
              r22 = r22[0];
              if (!r22) { block = 810; continue; }
              r22 = r1[7];
              r25 = H.globalValue("setTimeout");
              r23 = r22.p;
              r24 = r23[2];
              r22 = r22.p.p.p;
              r22 = r22[4];
              r22 = Reflect.apply(r25, r19, [r24, r22]);
              r23[1] = r22;
            case 810:
              handler = 876;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 829:
              handler = 876;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 848:
              handler = 876;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 867:
              handler = 876;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 876:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[9] = r22;
              r22 = r1[8];
              if (r21 === r22) { block = 915; continue; }
              if (r5 === r22) { block = 906; continue; }
              r1[10] = r7;
              block = 94; continue;
            case 906:
              handler = -1;
              r1[10] = r5;
              block = 94; continue;
            case 915:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 924:
              handler = -1;
              if (r3 === r5) { block = 956; continue; }
              if (r3 === r4) { block = 944; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 944:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 956:
              handler = -1;
              throw r0;
            case 958:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F38574 · ?anon_0_
  function make38574(env) {
    return H.capture(function fn38574() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 997; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = globalThis;
              r20 = void 0;
              r19 = "iterator.next() did not return an object";
              r18 = Symbol;
              r17 = "iterator is not an object";
              r16 = false;
              r15 = env.p;
              r14 = r15.p.p;
              r13 = r15.p;
              r12 = null;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r23 === r7) { block = 963; continue; }
            case 98:
              handler = 915;
              r2 = r4;
              r1[11] = r4;
              r23 = r1[10];
              if (r22 === r23) { block = 434; continue; }
              if (r5 === r23) { block = 414; continue; }
              if (r4 === r23) { block = 242; continue; }
              r28 = r1[5];
              r25 = r1[9];
              r6 = r25;
              r1[8] = r5;
              r27 = r8;
              r24 = H.method(r28, r27);
              if (r24 === r20) { block = 202; continue; }
              r23 = r1[5];
              r23 = Reflect.apply(r24, r23, [r25]);
              r28 = r23;
              r27 = r9;
              r24 = H.verify(r28, r27);
              r24 = r23.done;
              if (r24) { block = 193; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r23;
            case 193:
              handler = 915;
              r1[3] = r23;
              block = 720; continue;
            case 202:
              handler = 915;
              r28 = r1[5];
              r27 = r10;
              r24 = H.method(r28, r27);
              if (r24 === r20) { block = 232; continue; }
              r23 = r1[5];
              r28 = Reflect.apply(r24, r23, []);
              r27 = r11;
              r23 = H.verify(r28, r27);
            case 232:
              handler = 915;
              r28 = "yield* delegate must have a .throw() method";
              r23 = H.invalid(r28);
            case 242:
              handler = 915;
              r1[8] = r4;
              if (r3 === r5) { block = 405; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 273; continue; }
              r1[8] = r5;
              r25 = r0;
              block = 672; continue;
            case 273:
              handler = 915;
              r1[2] = r0;
              r1[8] = r5;
              r28 = r1[5];
              r27 = r10;
              r26 = H.method(r28, r27);
              if (r26 === r20) { block = 375; continue; }
              r24 = r1[5];
              r23 = r1[2];
              r23 = Reflect.apply(r26, r24, [r23]);
              r28 = r23;
              r27 = r11;
              r24 = H.verify(r28, r27);
              r24 = r23.done;
              if (r24) { block = 340; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r23;
            case 340:
              handler = 915;
              r24 = r23.value;
              r1[8] = r22;
              r23 = r1[0];
              H.close(r23, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 375:
              handler = 915;
              r1[8] = r22;
              r23 = r1[0];
              H.close(r23, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 405:
              handler = 915;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 414:
              handler = 915;
              r23 = r1[9];
              r6 = r23;
              r1[8] = r22;
              r24 = r1[0];
              H.close(r24, true);
              throw r23;
            case 434:
              handler = 915;
              if (r3 === r5) { block = 906; continue; }
              if (r3 === r4) { block = 887; continue; }
              r1[7] = r15;
              r24 = H.scope(r14);
              r1[6] = r24;
              r24[0] = r20;
              r24[1] = r20;
              r24[2] = r20;
              r24[3] = r20;
              r13[1] = r12;
              r23 = r13[0];
              if (r23) { block = 868; continue; }
              r23 = r15.p.p.p;
              r26 = r23[0];
              r23 = r23[1];
              r23 = r23[10];
              r23 = Reflect.apply(r26, r20, [r23]);
              r23 = r23.canUseP2P;
              r23 = Reflect.apply(r23, r20, []);
              if (r23) { block = 546; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 546:
              handler = 915;
              r24[0] = r16;
              r23 = make39057(r24);
              r24[1] = r23;
              r23 = r14[0];
              r1[1] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[1] = r24;
              r1[0] = r23;
            case 581:
              handler = 915;
              r24 = r1[1];
              r23 = r1[0];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[0] = r23;
              if (r23 === r20) { block = 763; continue; }
              r23 = r1[6];
              r1[8] = r5;
              r23[3] = r24;
              r24 = r23[1];
              r23 = r23[3];
              r24 = Reflect.apply(r24, r20, [r23]);
              r23 = r18.iterator;
              r23 = r24[r23];
              r23 = Reflect.apply(r23, r24, []);
              r1[5] = r23;
              r28 = r23;
              r27 = r17;
              r24 = H.verify(r28, r27);
              r23 = r23.next;
              r1[4] = r23;
              r1[2] = r20;
              r25 = void 0;
            case 672:
              handler = 915;
              r24 = r1[4];
              r23 = r1[5];
              r23 = Reflect.apply(r24, r23, [r25]);
              r28 = r23;
              r27 = r19;
              r24 = H.verify(r28, r27);
              r1[3] = r23;
              r24 = r23.done;
              if (r24) { block = 720; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r23;
            case 720:
              handler = 915;
              r23 = r1[6];
              r24 = r1[3];
              r24 = r24.value;
              r23[2] = r24;
              r23 = r23[2];
              if (r23 === r22) { block = 754; continue; }
              r1[8] = r22;
              block = 581; continue;
            case 754:
              handler = 915;
              r1[8] = r22;
              block = 581; continue;
            case 763:
              handler = 915;
              r23 = r1[6];
              r24 = r23[0];
              if (!r24) { block = 849; continue; }
              r24 = r1[7];
              r24 = r24.p.p;
              r24 = r24[4];
              r25 = r24.current;
              r24 = r25.some;
              r23 = r23.p.p;
              r23 = make39058(r23);
              r23 = Reflect.apply(r24, r25, [r23]);
              if (!r23) { block = 849; continue; }
              r23 = r1[7];
              r26 = H.globalValue("setTimeout");
              r24 = r23.p;
              r25 = r24[2];
              r23 = r23.p.p.p;
              r23 = r23[4];
              r23 = Reflect.apply(r26, r20, [r25, r23]);
              r24[1] = r23;
            case 849:
              handler = 915;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 868:
              handler = 915;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 887:
              handler = 915;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 906:
              handler = 915;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 915:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[9] = r23;
              r23 = r1[8];
              if (r22 === r23) { block = 954; continue; }
              if (r5 === r23) { block = 945; continue; }
              r1[10] = r7;
              block = 98; continue;
            case 945:
              handler = -1;
              r1[10] = r5;
              block = 98; continue;
            case 954:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 963:
              handler = -1;
              if (r3 === r5) { block = 995; continue; }
              if (r3 === r4) { block = 983; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 983:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 995:
              handler = -1;
              throw r0;
            case 997:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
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

  // F39052 · _loop2
  function make39052(env) {
    return H.capture(function _loop2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 753; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 716; continue; }
              handler = 705;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 309; continue; }
              r5 = 1;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 281; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5[2] = r0;
              r8 = r7.p;
              r8 = r8[0];
              if (r8) { block = 252; continue; }
              r7 = r7.p.p;
              r7 = r7[4];
              r8 = r7.current;
              r7 = r8.some;
              r5 = make39236(r5);
              r5 = Reflect.apply(r7, r8, [r5]);
              if (!r5) { block = 252; continue; }
              r5 = r1[2];
              r5 = r5.p;
              r7 = r5[0];
              if (r7) { block = 193; continue; }
              r7 = r1[1];
              r8 = r7[2];
              if (!r8) { block = 193; continue; }
              r9 = r7[1];
              r8 = r7[2];
              r8 = r8.baseUrl;
              r9.tunnelBaseUrl = r8;
              r8 = r7[1];
              r7 = "tunnelNote";
              r7 = delete r8[r7];
              block = 233; continue;
            case 193:
              handler = 705;
              r5 = r5[0];
              if (r5) { block = 233; continue; }
              r5 = r1[1];
              r8 = r5[1];
              r7 = "tunnelBaseUrl";
              r7 = delete r8[r7];
              r7 = r5[1];
              r5 = "startFailed";
              r7.tunnelNote = r5;
            case 233:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 252:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 281:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 300:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 309:
              handler = 705;
              r8 = 1;
              if (r3 === r8) { block = 696; continue; }
              if (r3 === r4) { block = 677; continue; }
              r5 = env.p;
              r1[2] = r5;
              r11 = H.scope(null);
              r1[1] = r11;
              r7 = r1[0];
              r11[0] = r7;
              r9 = void 0;
              r11[1] = r9;
              r11[2] = r9;
              r10 = r5.p;
              r12 = r10[0];
              if (r12) { block = 648; continue; }
              r13 = r7.enabled;
              r12 = false;
              if (r13 === r12) { block = 629; continue; }
              r7 = r7.session;
              r11[1] = r7;
              r11 = r7.tailcat;
              if (!r11) { block = 416; continue; }
              r11 = r7.tailcatKey;
              if (r11) { block = 435; continue; }
            case 416:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r11 = {value: 0, done: true};
              return r11;
            case 435:
              handler = 705;
              r11 = r7.tailcat;
              r13 = r11.address;
              r11 = r10[1];
              r10 = r11.add;
              r10 = Reflect.apply(r10, r11, [r13]);
              r5 = r5.p.p.p;
              r11 = r5[0];
              r10 = r5[1];
              r5 = r10[7];
              r5 = Reflect.apply(r11, r9, [r5]);
              r5 = r5.tunnelBaseUrl;
              r5 = Reflect.apply(r5, r9, [r13]);
              if (r5) { block = 595; continue; }
              r10 = r10[7];
              r10 = Reflect.apply(r11, r9, [r10]);
              r12 = r10.startTunnel;
              r11 = {version: 1, address: null, port: null};
              r11.address = r13;
              r10 = r7.tailcat;
              r10 = r10.port;
              r11.port = r10;
              r10 = r7.tailcatKey;
              r11 = Reflect.apply(r12, r9, [r13, r11, r10]);
              r10 = r11.catch;
              r9 = make39235(r9);
              r9 = Reflect.apply(r10, r11, [r9]);
              r1[3] = r8;
              r2 = r8;
              r1[4] = r8;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 595:
              handler = 705;
              r7.tunnelBaseUrl = r5;
              r5 = "tunnelNote";
              r5 = delete r7[r5];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 629:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 648:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 677:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 696:
              handler = 705;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 705:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 716:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 751; continue; }
              if (r3 === r4) { block = 739; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 739:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 751:
              handler = -1;
              throw r0;
            case 753:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F39053 · _loop3
  function make39053(env) {
    return H.capture(function _loop3() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make39237(scope));
    }, env);
  }

  // F39054
  function make39054(env) {
    return H.capture(function fn39054(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.enabled;
      r0 = false;
      r1 = r1 !== r0;
      if (r1) {
        r3 = r2.session;
        r1 = r3.p2p;
      }
      if (r1) {
        r3 = env;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[10];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.p2pCanRendezvous;
        r2 = r2.session;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F39055
  function make39055(env) {
    return H.capture(function fn39055() {
      const value = env[2];
      value();
      return void 0;
    }, env);
  }

  // F39056 · _loop4
  function make39056(env) {
    return H.capture(function _loop4(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make39238(scope));
    }, env);
  }

  // F39057 · _loop5
  function make39057(env) {
    return H.capture(function _loop5(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make39239(scope));
    }, env);
  }

  // F39058
  function make39058(env) {
    return H.capture(function fn39058(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.enabled;
      r0 = false;
      r1 = r1 !== r0;
      if (r1) {
        r3 = env;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[10];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.p2pCanRendezvous;
        r2 = r2.session;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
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
              if (!r13) { block = 376; continue; }
              r11 = r11[10];
              r11 = Reflect.apply(r12, r8, [r11]);
              r11 = r11.ensureOwnCandidates;
              r10 = r10[0];
              r10 = r10.session;
              r10 = Reflect.apply(r11, r8, [r10]);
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

  // F39235
  function make39235(env) {
    return H.capture(function fn39235() {
      return null;
    }, env);
  }

  // F39236
  function make39236(env) {
    return H.capture(function fn39236(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.deviceId;
      r4 = r2[0];
      r4 = r4.deviceId;
      r0 = r5 === r4;
      if (r0) {
        r4 = r3.enabled;
        r1 = false;
        r0 = r4 !== r1;
      }
      if (r0) {
        r3 = r3.session;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F39237 · _loop3
  function make39237(env) {
    return H.capture(function _loop3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 993; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 956; continue; }
              handler = 945;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 479; continue; }
              r5 = 1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 451; continue; }
              r7 = r1[0];
              r5 = r1[1];
              r7[3] = r0;
              r8 = r5.p;
              r8 = r8[0];
              if (r8) { block = 422; continue; }
              r8 = r7[1];
              r5 = r5.p.p.p;
              r9 = r5[0];
              r5 = r5[1];
              r7 = r5[10];
              r5 = void 0;
              r7 = Reflect.apply(r9, r5, [r7]);
              r7 = r7.p2pNetworkGeneration;
              r7 = Reflect.apply(r7, r5, []);
              if (!(r8 === r7)) { block = 422; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r8 = r8.p.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r9, r5, [r8]);
              r8 = r8.p2pCanRendezvous;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r5, [r7]);
              if (r7) { block = 212; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: 0, done: true};
              return r7;
            case 212:
              handler = 945;
              r7 = r1[0];
              r8 = r1[1];
              r9 = true;
              r8[0] = r9;
              r8 = r8.p.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r9, r5, [r8]);
              r10 = r8.requestP2PRendezvous;
              r8 = r7[0];
              r8 = r8.p2p;
              r11 = r8.publicKey;
              if (r11) { block = 276; continue; }
              r11 = "";
            case 276:
              handler = 945;
              r9 = {phonePublicKey: null, candidates: null, localCandidates: null, via: null};
              r8 = r1[0];
              r9.phonePublicKey = r11;
              r11 = r8[3];
              r9.candidates = r11;
              r11 = [];
              r9.localCandidates = r11;
              r8 = r8[2];
              r8 = r8.connectionChannel;
              r11 = "unknown";
              if (!(typeof r8 === "function")) { block = 350; continue; }
              r8 = r1[0];
              r12 = r8[2];
              r8 = r12.connectionChannel;
              r11 = Reflect.apply(r8, r12, []);
            case 350:
              handler = 945;
              r8 = make39297(r7);
              r7 = r1[0];
              r9.via = r11;
              r9 = Reflect.apply(r10, r5, [r8, r9]);
              r8 = r9.then;
              r7 = make39298(r7);
              r7 = Reflect.apply(r7, r5, []);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.catch;
              r5 = make39299(r5);
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 422:
              handler = 945;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 451:
              handler = 945;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 470:
              handler = 945;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 479:
              handler = 945;
              r5 = 1;
              if (r3 === r5) { block = 936; continue; }
              if (r3 === r4) { block = 917; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = r7.p;
              r13 = H.scope(r8);
              r1[0] = r13;
              r10 = void 0;
              r13[0] = r10;
              r13[1] = r10;
              r13[2] = r10;
              r13[3] = r10;
              r8 = r7[3];
              r9 = r8.session;
              r13[0] = r9;
              r8 = r7[3];
              r11 = r8.enabled;
              r8 = false;
              if (r11 === r8) { block = 898; continue; }
              r8 = r9.p2p;
              if (!r8) { block = 898; continue; }
              r8 = r7.p.p.p;
              r12 = r8[0];
              r11 = r8[1];
              r11 = r11[10];
              r11 = Reflect.apply(r12, r10, [r11]);
              r11 = r11.p2pCanRendezvous;
              r11 = Reflect.apply(r11, r10, [r9]);
              if (!r11) { block = 898; continue; }
              r12 = r8[0];
              r11 = r8[1];
              r11 = r11[10];
              r11 = Reflect.apply(r12, r10, [r11]);
              r11 = r11.p2pNetworkGeneration;
              r11 = Reflect.apply(r11, r10, []);
              r13[1] = r11;
              r11 = r7.p.p;
              r15 = r11[9];
              r14 = r15.get;
              r12 = r7[3];
              r12 = r12.deviceId;
              r12 = Reflect.apply(r14, r15, [r12]);
              r13[2] = r12;
              if (r12) { block = 701; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r12 = {value: 0, done: true};
              return r12;
            case 701:
              handler = 945;
              r11 = r11[3];
              r14 = r11.current;
              r13 = r14.get;
              r12 = r7[3];
              r12 = r12.deviceId;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (!r12) { block = 766; continue; }
              r13 = globalThis;
              r14 = H.globalValue("Date");
              r13 = r14.now;
              r13 = Reflect.apply(r13, r14, []);
              r12 = r12.at;
              r13 = r13 - r12;
              r12 = r8[5];
              if (r13 < r12) { block = 873; continue; }
            case 766:
              handler = 945;
              r14 = r11.current;
              r13 = r14.set;
              r11 = r7[3];
              r12 = r11.deviceId;
              r11 = {at: null};
              r15 = globalThis;
              r16 = H.globalValue("Date");
              r15 = r16.now;
              r15 = Reflect.apply(r15, r16, []);
              r11.at = r15;
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r11, r10, [r8]);
              r8 = r8.ensureOwnCandidates;
              r8 = Reflect.apply(r8, r10, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 873:
              handler = 945;
              r5 = true;
              r7[0] = r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 898:
              handler = 945;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 917:
              handler = 945;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 936:
              handler = 945;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 945:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 956:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 991; continue; }
              if (r3 === r4) { block = 979; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 979:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 991:
              handler = -1;
              throw r0;
            case 993:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F39238 · _loop4
  function make39238(env) {
    return H.capture(function _loop4(arg1) {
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
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 608; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 571; continue; }
              handler = 560;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 532; continue; }
              r8 = env.p;
              r5 = r8.p;
              r10 = H.scope(r5);
              r12 = r1[0];
              r10[0] = r12;
              r7 = r12.session;
              r10[1] = r7;
              r9 = r12.enabled;
              r5 = false;
              if (r9 === r5) { block = 513; continue; }
              r5 = r7.tailcat;
              if (!r5) { block = 178; continue; }
              r5 = r7.tailcatKey;
              if (!r5) { block = 178; continue; }
              r5 = r8.p.p.p;
              r13 = r5[0];
              r9 = r5[1];
              r11 = r9[7];
              r9 = void 0;
              r11 = Reflect.apply(r13, r9, [r11]);
              r13 = r11.tunnelBaseUrl;
              r11 = r7.tailcat;
              r11 = r11.address;
              r11 = Reflect.apply(r13, r9, [r11]);
              if (r11) { block = 439; continue; }
            case 178:
              handler = 560;
              r14 = r8.p.p;
              r15 = r14[9];
              r13 = r15.get;
              r11 = r12.deviceId;
              r13 = Reflect.apply(r13, r15, [r11]);
              if (r13) { block = 223; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r11 = {value: 0, done: true};
              return r11;
            case 223:
              handler = 560;
              r11 = true;
              r8[0] = r11;
              r11 = globalThis;
              r16 = H.globalValue("Date");
              r15 = r16.now;
              r16 = Reflect.apply(r15, r16, []);
              r14 = r14[5];
              r18 = r14.current;
              r17 = r18.get;
              r15 = r12.deviceId;
              r15 = Reflect.apply(r17, r18, [r15]);
              if (r15) { block = 275; continue; }
              r15 = 0;
            case 275:
              handler = 560;
              r16 = r16 - r15;
              r8 = r8.p.p.p;
              r15 = r8[4];
              if (r16 < r15) { block = 420; continue; }
              r15 = r14.current;
              r14 = r15.set;
              r12 = r12.deviceId;
              r16 = H.globalValue("Date");
              r11 = r16.now;
              r11 = Reflect.apply(r11, r16, []);
              r11 = Reflect.apply(r14, r15, [r12, r11]);
              r12 = make39300(r10);
              r10[2] = r12;
              r14 = r8[0];
              r8 = r8[1];
              r11 = r8[12];
              r8 = void 0;
              r11 = Reflect.apply(r14, r8, [r11]);
              r11 = r11.adoptTailcat;
              r12 = Reflect.apply(r11, r8, [r13, r7, r12]);
              r11 = r12.then;
              r10 = make39301(r10);
              r11 = Reflect.apply(r11, r12, [r10]);
              r10 = r11.catch;
              r8 = make39302(r8);
              r8 = Reflect.apply(r10, r11, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 420:
              handler = 560;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r8 = {value: 0, done: true};
              return r8;
            case 439:
              handler = 560;
              r8 = r5[0];
              r5 = r5[1];
              r5 = r5[7];
              r5 = Reflect.apply(r8, r9, [r5]);
              r8 = r5.tunnelBaseUrl;
              r5 = r7.tailcat;
              r5 = r5.address;
              r5 = Reflect.apply(r8, r9, [r5]);
              r7.tunnelBaseUrl = r5;
              r5 = "tunnelNote";
              r5 = delete r7[r5];
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 513:
              handler = 560;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 532:
              handler = 560;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 551:
              handler = 560;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 560:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 571:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 606; continue; }
              if (r3 === r4) { block = 594; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 594:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 606:
              handler = -1;
              throw r0;
            case 608:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F39239 · _loop5
  function make39239(env) {
    return H.capture(function _loop5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 620; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 583; continue; }
              handler = 572;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 563; continue; }
              if (r3 === r4) { block = 544; continue; }
              r16 = env.p;
              r15 = r16.p.p;
              r7 = H.scope(r15);
              r9 = r1[0];
              r7[0] = r9;
              r11 = r9.session;
              r7[1] = r11;
              r8 = r9.enabled;
              r5 = false;
              if (r8 === r5) { block = 525; continue; }
              r13 = r15[0];
              r12 = r15[1];
              r8 = r12[10];
              r5 = void 0;
              r8 = Reflect.apply(r13, r5, [r8]);
              r8 = r8.p2pCanRendezvous;
              r8 = Reflect.apply(r8, r5, [r11]);
              if (!r8) { block = 525; continue; }
              r10 = r11.p2p;
              r8 = null;
              r14 = r10 == r8;
              r8 = void 0;
              if (r14) { block = 167; continue; }
              r8 = r10.peerKey;
            case 167:
              handler = 572;
              if (!r8) { block = 220; continue; }
              r8 = r12[10];
              r8 = Reflect.apply(r13, r5, [r8]);
              r14 = r8.p2pTunnelFor;
              r8 = r11.p2p;
              r10 = r8.peerKey;
              r8 = r11.p2p;
              r8 = r8.port;
              r8 = Reflect.apply(r14, r5, [r10, r8]);
              if (r8) { block = 506; continue; }
            case 220:
              handler = 572;
              r14 = r16.p;
              r17 = r14[9];
              r10 = r17.get;
              r8 = r9.deviceId;
              r10 = Reflect.apply(r10, r17, [r8]);
              if (r10) { block = 265; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r8 = {value: 0, done: true};
              return r8;
            case 265:
              handler = 572;
              r8 = true;
              r16[0] = r8;
              r8 = globalThis;
              r17 = H.globalValue("Date");
              r16 = r17.now;
              r17 = Reflect.apply(r16, r17, []);
              r14 = r14[6];
              r19 = r14.current;
              r18 = r19.get;
              r16 = r9.deviceId;
              r16 = Reflect.apply(r18, r19, [r16]);
              if (r16) { block = 317; continue; }
              r16 = 0;
            case 317:
              handler = 572;
              r16 = r17 - r16;
              r15 = r15[4];
              if (r16 < r15) { block = 487; continue; }
              r15 = r14.current;
              r14 = r15.set;
              r9 = r9.deviceId;
              r16 = H.globalValue("Date");
              r8 = r16.now;
              r8 = Reflect.apply(r8, r16, []);
              r8 = Reflect.apply(r14, r15, [r9, r8]);
              r8 = r12[13];
              r8 = Reflect.apply(r13, r5, [r8]);
              r9 = r8.adoptP2P;
              r8 = {apiBase: null, rendezvous: null};
              r14 = r12[11];
              r14 = Reflect.apply(r13, r5, [r14]);
              r14 = r14.API_BASE;
              r8.apiBase = r14;
              r12 = r12[11];
              r12 = Reflect.apply(r13, r5, [r12]);
              r12 = r12.PATH;
              r12 = r12.p2pRendezvous;
              r8.rendezvous = r12;
              r9 = Reflect.apply(r9, r5, [r10, r11, r8]);
              r8 = r9.then;
              r7 = make39303(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = r8.catch;
              r5 = make39304(r5);
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 487:
              handler = 572;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 506:
              handler = 572;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 525:
              handler = 572;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 544:
              handler = 572;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 563:
              handler = 572;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 572:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 583:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 618; continue; }
              if (r3 === r4) { block = 606; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 606:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 618:
              handler = -1;
              throw r0;
            case 620:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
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

  // F39297
  function make39297(env) {
    return H.capture(function fn39297(arg1) {
      const value = env[2];
      const get_request = value.request;
      const get_base = value.base;
      const value2 = env.p.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[11];
      const value6 = value3(value5);
      const get_API_BASE = value6.API_BASE;
      const value7 = value4[11];
      const value8 = value3(value7);
      const get_PATH = value8.PATH;
      const get_p2pRendezvous = get_PATH.p2pRendezvous;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value9 = Reflect.apply(get_concat, "", [get_API_BASE, get_p2pRendezvous]);
      const value10 = Reflect.apply(get_base, value, [value9]);
      const value11 = {method: "POST", headers: null, body: null, longRequest: true};
      const value12 = {};
      const get_headers = value.headers;
      const value13 = Reflect.apply(get_headers, value, [true]);
      H.spread(value12, value13);
      value11.headers = value12;
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value14 = Reflect.apply(get_stringify, global_JSON, [arg1]);
      value11.body = value14;
      const value15 = Reflect.apply(get_request, value, [value10, value11]);
      const get_then = value15.then;
      const value16 = make39321(env);
      return Reflect.apply(get_then, value15, [value16]);
    }, env);
  }

  // F39298
  function make39298(env) {
    return H.capture(function fn39298() {
      const scope = H.scope(env);
      const value = env.p.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39322(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39323(scope);
    }, env);
  }

  // F39299
  function make39299(env) {
    return H.capture(function fn39299() {
      return void 0;
    }, env);
  }

  // F39300 · isCurrent
  function make39300(env) {
    return H.capture(function isCurrent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r0 = r1[0];
      r1 = !r0;
      if (!(r0)) {
        r2 = env;
        r3 = env.p.p;
        r3 = r3[4];
        r4 = r3.current;
        r3 = r4.some;
        r2 = make39324(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F39301
  function make39301(env) {
    return H.capture(function fn39301(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r1 = r4[2];
            if (typeof r1 === "function") { block = 25; continue; }
            r7 = "Trying to call a non-function";
            r1 = H.invalid(r7);
          case 25:
            r1 = env.p;
            r0 = r1[0];
            r1 = !r0;
            if (r0) { block = 65; continue; }
            r2 = env.p.p;
            r2 = r2[4];
            r5 = r2.current;
            r3 = r5.some;
            r2 = make39324(r4);
            r1 = Reflect.apply(r3, r5, [r2]);
          case 65:
            if (r1) { block = 72; continue; }
            r0 = void 0;
            return r0;
          case 72:
            r1 = arg1;
            if (r1) { block = 155; continue; }
            r5 = r4[1];
            r1 = r5.tailcat;
            if (!r1) { block = 212; continue; }
            r1 = r5.tailcatKey;
            if (!r1) { block = 212; continue; }
            r1 = env.p.p.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[6];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r3 = r1.updateDevice;
            r1 = r4[0];
            r2 = r1.deviceId;
            r1 = {session: null};
            r1.session = r5;
            r1 = Reflect.apply(r3, r0, [r2, r1]);
            block = 212; continue;
          case 155:
            r1 = env.p.p.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[6];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r3 = r1.updateDevice;
            r1 = r4[0];
            r2 = r1.deviceId;
            r1 = {session: null};
            r4 = r4[1];
            r1.session = r4;
            r1 = Reflect.apply(r3, r0, [r2, r1]);
          case 212:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F39302
  function make39302(env) {
    return H.capture(function fn39302() {
      return void 0;
    }, env);
  }

  // F39303
  function make39303(env) {
    return H.capture(function fn39303(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r1 = r1.ok;
      if (r1) {
        r4 = env;
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[6];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r3 = r1.updateDevice;
        r1 = r4[0];
        r2 = r1.deviceId;
        r1 = {session: null};
        r4 = r4[1];
        r1.session = r4;
        r1 = Reflect.apply(r3, r0, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F39304
  function make39304(env) {
    return H.capture(function fn39304() {
      return void 0;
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
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.ensureOwnCandidates;
              r7 = r7.p;
              r7 = r7[0];
              r7 = r7.session;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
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

  // F39321
  function make39321(env) {
    return H.capture(function fn39321(arg1) {
      const value = env[2];
      const get_unwrap = value.unwrap;
      return Reflect.apply(get_unwrap, value, [arg1]);
    }, env);
  }

  // F39322
  function make39322(env) {
    return H.capture(function fn39322(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39336(scope));
    }, env);
  }

  // F39323
  function make39323(env) {
    return H.capture(function fn39323(arg1) {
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

  // F39324
  function make39324(env) {
    return H.capture(function fn39324(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.deviceId;
      r4 = r2[0];
      r4 = r4.deviceId;
      r0 = r5 === r4;
      if (r0) {
        r4 = r3.enabled;
        r1 = false;
        r0 = r4 !== r1;
      }
      if (r0) {
        r3 = r3.session;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F39336 · ?anon_0_
  function make39336(env) {
    return H.capture(function fn39336(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 801; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 764; continue; }
              handler = 753;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 307; continue; }
              r5 = 1;
              if (r3 === r5) { block = 298; continue; }
              if (r3 === r4) { block = 279; continue; }
              r7 = r1[1];
              r5 = r1[2];
              r7[0] = r0;
              r7 = r5.p.p;
              r7 = r7[0];
              if (r7) { block = 260; continue; }
              r7 = r5.p;
              r7 = r7[1];
              r5 = r5.p.p.p.p;
              r9 = r5[0];
              r5 = r5[1];
              r5 = r5[10];
              r8 = void 0;
              r5 = Reflect.apply(r9, r8, [r5]);
              r5 = r5.p2pNetworkGeneration;
              r5 = Reflect.apply(r5, r8, []);
              if (!(r7 === r5)) { block = 260; continue; }
              r5 = r1[1];
              r7 = r5[0];
              if (!r7) { block = 241; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r8 = r7[0];
              r7 = r5[0];
              r7 = r7.baseUrl;
              r8.p2pBaseUrl = r7;
              r5 = r5[0];
              r5 = r5.candidates;
              r5 = r5.length;
              if (!r5) { block = 241; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7.p;
              r7 = r7[0];
              r7 = r7.p2p;
              r5 = r5[0];
              r5 = r5.candidates;
              r7.ownCandidates = r5;
            case 241:
              handler = 753;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 260:
              handler = 753;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 279:
              handler = 753;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 298:
              handler = 753;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 307:
              handler = 753;
              r5 = 1;
              if (r3 === r5) { block = 744; continue; }
              if (r3 === r4) { block = 725; continue; }
              r8 = env.p;
              r1[2] = r8;
              r7 = H.scope(null);
              r1[1] = r7;
              r12 = r1[0];
              r10 = void 0;
              r7[0] = r10;
              r7 = r8.p.p;
              r7 = r7[0];
              if (r7) { block = 706; continue; }
              r7 = r8.p;
              r11 = r7[1];
              r8 = r8.p.p.p.p;
              r13 = r8[0];
              r9 = r8[1];
              r9 = r9[10];
              r9 = Reflect.apply(r13, r10, [r9]);
              r9 = r9.p2pNetworkGeneration;
              r9 = Reflect.apply(r9, r10, []);
              if (!(r11 === r9)) { block = 706; continue; }
              r9 = r12.available;
              if (!r9) { block = 706; continue; }
              r11 = r7[0];
              r9 = {};
              r13 = r7[0];
              r15 = r13.p2p;
              r16 = r9;
              r13 = H.spread(r16, r15);
              r13 = r12.publicKey;
              if (r13) { block = 471; continue; }
              r14 = r7[0];
              r14 = r14.p2p;
              r13 = r14.peerKey;
            case 471:
              handler = 753;
              H.own(r9, "peerKey", r13);
              r13 = r12.port;
              if (r13) { block = 500; continue; }
              r14 = r7[0];
              r14 = r14.p2p;
              r13 = r14.port;
            case 500:
              handler = 753;
              H.own(r9, "port", r13);
              r12 = r12.candidates;
              if (r12) { block = 519; continue; }
              r12 = [];
            case 519:
              handler = 753;
              H.own(r9, "candidates", r12);
              r11.p2p = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.startP2PTunnel;
              r8 = {peerKey: null, port: null, candidates: null, localCandidates: null};
              r11 = r7[0];
              r11 = r11.p2p;
              r11 = r11.peerKey;
              r8.peerKey = r11;
              r11 = r7[0];
              r11 = r11.p2p;
              r11 = r11.port;
              r8.port = r11;
              r11 = r7[0];
              r11 = r11.p2p;
              r11 = r11.candidates;
              if (r11) { block = 626; continue; }
              r11 = [];
            case 626:
              handler = 753;
              r8.candidates = r11;
              r11 = r7[0];
              r11 = r11.p2p;
              r11 = r11.localCandidates;
              if (r11) { block = 653; continue; }
              r11 = [];
            case 653:
              handler = 753;
              r8.localCandidates = r11;
              r7 = r7[0];
              r7 = r7.p2p;
              r7 = r7.privateKey;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 706:
              handler = 753;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 725:
              handler = 753;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 744:
              handler = 753;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 753:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 764:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 799; continue; }
              if (r3 === r4) { block = 787; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 787:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 799:
              handler = -1;
              throw r0;
            case 801:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2420(void 0);
};

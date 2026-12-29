// Metro 2480 · useExtensionDeviceEntry
module.exports = function(H) {
  // F2481
  function make2481(env) {
    return H.capture(function module2480(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.requestExtensionDeviceEntry = make17071(scope);
      exports.useExtensionDeviceEntry = make17072(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      return void 0;
    }, env);
  }

  // F17071 · requestExtensionDeviceEntry
  function make17071(env) {
    return H.capture(function requestExtensionDeviceEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = env;
              r0 = r0[3];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 18:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 46; continue; }
              handler = 39;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 18; continue;
            case 39:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 46:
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

  // F17072 · useExtensionDeviceEntry
  function make17072(env) {
    return H.capture(function useExtensionDeviceEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r6 = H.scope(env);
      r7 = arg1;
      r4 = env;
      r4 = r4[2];
      r5 = r4.useRef;
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, [r7]);
      r6[0] = r5;
      r5.current = r7;
      r5 = r4.useState;
      r3 = null;
      r7 = Reflect.apply(r5, r1, [r3]);
      r9 = r7;
      r5 = H.begin(r9);
      r7 = r9;
      step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
      r7 = r5;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r8;
      }
      r8 = void 0;
      if (!(r0)) {
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r10 = r5;
        r2 = r10 === r1;
        r8 = void 0;
        r0 = r2;
        if (!(r2)) {
          r8 = r9;
          r0 = r2;
        }
      }
      r6[1] = r8;
      if (!(r0)) {
        H.close(r5, false);
      }
      r5 = r4.useRef;
      r5 = Reflect.apply(r5, r1, [r3]);
      r6[2] = r5;
      r5 = make27438(r6);
      r6[3] = r5;
      r8 = make27439(r6);
      r6[4] = r8;
      r9 = r4.useEffect;
      r8 = [];
      r4 = make27440(r6);
      r4 = Reflect.apply(r9, r1, [r4, r8]);
      r4 = {picker: null, pick: null, cancel: null};
      r4.picker = r7;
      r6 = make27441(r6);
      r4.pick = r6;
      r4.cancel = r5;
      return r4;
    }, env);
  }

  // F27438 · clearPicker
  function make27438(env) {
    return H.capture(function clearPicker() {
      const value = env[2];
      value.current = null;
      const value2 = env[1];
      value2(null);
      return void 0;
    }, env);
  }

  // F27439 · open
  function make27439(env) {
    return H.capture(function open(arg1, arg2) {
    }, env);
  }

  // F27440
  function make27440(env) {
    return H.capture(function fn27440() {
      const scope = H.scope(env);
      const fn_request_0 = make34292(env);
      scope[0] = fn_request_0;
      const get_p = env.p;
      const value = get_p[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [fn_request_0]);
      return make34293(scope);
    }, env);
  }

  // F27441 · pick
  function make27441(env) {
    return H.capture(function pick(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[2];
            r6 = r4.current;
            r5 = r3[3];
            if (typeof r5 === "function") { block = 34; continue; }
            r11 = "Trying to call a non-function";
            r5 = H.invalid(r11);
          case 34:
            r1 = null;
            r4.current = r1;
            r4 = r3[1];
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r1]);
            if (!r6) { block = 260; continue; }
            r4 = r3[4];
            if (typeof r4 === "function") { block = 81; continue; }
            r11 = "Trying to call a non-function";
            r4 = H.invalid(r11);
          case 81:
            r7 = arg1;
            r4 = H.scope(null);
            r4[0] = r7;
            if (r7 === r0) { block = 158; continue; }
            r3 = r3[0];
            r5 = r3.current;
            r8 = r5.devices;
            r5 = r8.some;
            r4 = make34291(r4);
            r4 = Reflect.apply(r5, r8, [r4]);
            if (!r4) { block = 260; continue; }
            r3 = r3.current;
            r4 = r3.deviceApis;
            r3 = r4.has;
            r3 = Reflect.apply(r3, r4, [r7]);
            if (!r3) { block = 260; continue; }
          case 158:
            r3 = r6.onNavigate;
            r11 = {};
            r9 = Object.setPrototypeOf({onNavigate: 0}, r1);
            r10 = r6;
            r8 = H.spread(r11, r10, r9);
            r4 = "device";
            r2 = delete r8[r4];
            r4 = env.p;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[1];
            r4 = Reflect.apply(r5, r0, [r4]);
            r5 = r4.openExtensionPage;
            r4 = r8;
            if (r7 === r0) { block = 247; continue; }
            r6 = {};
            r11 = r6;
            r10 = r8;
            r8 = H.spread(r11, r10);
            H.own(r6, "deviceId", r7);
            r4 = r6;
          case 247:
            r4 = Reflect.apply(r5, r0, [r4]);
            if (r3 == r1) { block = 260; continue; }
            r3 = Reflect.apply(r3, r0, []);
          case 260:
            return r0;
        }
      }
    }, env);
  }

  // F34291
  function make34291(env) {
    return H.capture(function fn34291(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F34292 · request_0
  function make34292(env) {
    return H.capture(function request_0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r4 = r8[3];
            if (typeof r4 === "function") { block = 25; continue; }
            r16 = "Trying to call a non-function";
            r4 = H.invalid(r16);
          case 25:
            r5 = arg1;
            r6 = r8[2];
            r2 = null;
            r6.current = r2;
            r4 = r8[1];
            r1 = void 0;
            r7 = Reflect.apply(r4, r1, [r2]);
            r7 = r8[0];
            r9 = r7.current;
            r9 = r9.devices;
            r10 = r5.device;
            r11 = "require";
            if (!(r10 === r11)) { block = 97; continue; }
            r10 = r9.length;
            r0 = 1;
            if (r10 > r0) { block = 423; continue; }
          case 97:
            r10 = r5.device;
            if (!(r10 === r11)) { block = 114; continue; }
            r10 = r9[0];
            if (r10) { block = 218; continue; }
          case 114:
            r10 = r8[4];
            if (typeof r10 === "function") { block = 136; continue; }
            r16 = "Trying to call a non-function";
            r10 = H.invalid(r16);
          case 136:
            r10 = r5.onNavigate;
            r16 = {};
            r14 = Object.setPrototypeOf({onNavigate: 0}, r2);
            r15 = r5;
            r12 = H.spread(r16, r15, r14);
            r11 = "device";
            r3 = delete r12[r11];
            r11 = env.p;
            r13 = r11[0];
            r11 = r11[1];
            r11 = r11[1];
            r11 = Reflect.apply(r13, r1, [r11]);
            r11 = r11.openExtensionPage;
            r11 = Reflect.apply(r11, r1, [r12]);
            if (r10 == r2) { block = 434; continue; }
            r10 = Reflect.apply(r10, r1, []);
            block = 434; continue;
          case 218:
            r8 = r8[4];
            r9 = r9[0];
            r11 = r9.deviceId;
            if (typeof r8 === "function") { block = 249; continue; }
            r16 = "Trying to call a non-function";
            r8 = H.invalid(r16);
          case 249:
            r8 = H.scope(null);
            r8[0] = r11;
            if (r11 === r1) { block = 319; continue; }
            r9 = r7.current;
            r10 = r9.devices;
            r9 = r10.some;
            r8 = make34291(r8);
            r8 = Reflect.apply(r9, r10, [r8]);
            if (!r8) { block = 434; continue; }
            r7 = r7.current;
            r8 = r7.deviceApis;
            r7 = r8.has;
            r7 = Reflect.apply(r7, r8, [r11]);
            if (!r7) { block = 434; continue; }
          case 319:
            r7 = r5.onNavigate;
            r16 = {};
            r14 = Object.setPrototypeOf({onNavigate: 0}, r2);
            r15 = r5;
            r12 = H.spread(r16, r15, r14);
            r8 = "device";
            r3 = delete r12[r8];
            r8 = env.p;
            r9 = r8[0];
            r8 = r8[1];
            r8 = r8[1];
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.openExtensionPage;
            r8 = r12;
            if (r11 === r1) { block = 408; continue; }
            r10 = {};
            r16 = r10;
            r15 = r12;
            r12 = H.spread(r16, r15);
            H.own(r10, "deviceId", r11);
            r8 = r10;
          case 408:
            r8 = Reflect.apply(r9, r1, [r8]);
            if (r7 == r2) { block = 434; continue; }
            r7 = Reflect.apply(r7, r1, []);
            block = 434; continue;
          case 423:
            r6.current = r5;
            r4 = Reflect.apply(r4, r1, [r5]);
          case 434:
            return r1;
        }
      }
    }, env);
  }

  // F34293
  function make34293(env) {
    return H.capture(function fn34293() {
      const value = env.p.p;
      const value2 = value[3];
      const get_delete = value2.delete;
      const value3 = env[0];
      Reflect.apply(get_delete, value2, [value3]);
      const get_p = env.p;
      const value4 = get_p[2];
      value4.current = null;
      return void 0;
    }, env);
  }

  return make2481(void 0);
};

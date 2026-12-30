// Metro 2452 · useDeviceProbe
const recovery = require('../network/deviceRecovery');
module.exports = function(H) {
  // F2453
  function make2453(env) {
    return H.capture(function module2452(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make16937(void 0);
      scope[6] = make16938(scope);
      scope[7] = make16939(scope);
      scope[8] = make16940(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDeviceProbe = make16941(scope);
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
      scope[9] = 30000;
      scope[10] = "probe";
      const value7 = dependencies[5];
      const imported5 = metroRequire(value7);
      const get_probeOptionsFor = imported5.probeOptionsFor;
      const value8 = get_probeOptionsFor("tunnel");
      scope[11] = value8;
      scope[12] = 60000;
      scope[13] = 12000;
      scope[14] = 120000;
      return void 0;
    }, env);
  }

  // F16937 · normalizeP2PPath
  function make16937(env) {
    return H.capture(function normalizeP2PPath(arg1) {
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = "direct";
            if (r1 === r0) { block = 41; continue; }
            r0 = "failed";
            if (r1 === r0) { block = 41; continue; }
            r0 = "punching";
            if (r1 === r0) { block = 41; continue; }
            r0 = "unknown";
            r2 = "waiting";
            if (!(r1 === r2)) { block = 44; continue; }
          case 41:
            r0 = r1;
          case 44:
            return r0;
        }
      }
    }, env);
  }

  // F16938 · pruneWithdrawnFallbackRoutes
  function make16938(env) {
    return H.capture(function pruneWithdrawnFallbackRoutes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = r3.hostCloudflare;
            r0 = null;
            if (r2 === r0) { block = 77; continue; }
            if (!r2) { block = 231; continue; }
            r4 = r2.running;
            r0 = false;
            if (!(r4 === r0)) { block = 231; continue; }
            r4 = globalThis;
            r4 = H.globalValue("String");
            r2 = r2.url;
            if (r2) { block = 55; continue; }
            r2 = "";
          case 55:
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r2]);
            r2 = r4.trim;
            r2 = Reflect.apply(r2, r4, []);
            if (r2) { block = 231; continue; }
          case 77:
            r2 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r2 = r3.customRoutes;
            r2 = Reflect.apply(r4, r5, [r2]);
            if (r2) { block = 110; continue; }
            r5 = [];
            block = 116; continue;
          case 110:
            r5 = r3.customRoutes;
          case 116:
            r2 = env;
            r6 = r5.filter;
            r4 = make27352(r2);
            r4 = Reflect.apply(r6, r5, [r4]);
            r6 = r4.length;
            r5 = r5.length;
            r0 = false;
            if (r6 === r5) { block = 179; continue; }
            r5 = r4.length;
            if (r5) { block = 171; continue; }
            r5 = "customRoutes";
            r1 = delete r3[r5];
            r0 = true;
            block = 179; continue;
          case 171:
            r3.customRoutes = r4;
            r0 = true;
          case 179:
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[4];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r4 = r2.isTryCloudFallbackUrl;
            r2 = r3.cloudflareBaseUrl;
            r2 = Reflect.apply(r4, r1, [r2]);
            if (!r2) { block = 229; continue; }
            r2 = "cloudflareBaseUrl";
            r1 = delete r3[r2];
            r0 = true;
          case 229:
            return r0;
          case 231:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F16939 · flushPendingHostAddressPatch
  function make16939(env) {
    return H.capture(function flushPendingHostAddressPatch(arg1) {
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

  // F16940 · _flushPendingHostAddressPatch
  function make16940(env) {
    return H.capture(function _flushPendingHostAddressPatch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27353(r4);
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

  // F16941 · useDeviceProbe
  function make16941(env) {
    return H.capture(function useDeviceProbe(arg1) {
      const scope = H.scope(env);
      const get_booted = arg1.booted;
      scope[0] = get_booted;
      const get_liveDevices = arg1.liveDevices;
      scope[1] = get_liveDevices;
      const get_deviceApis = arg1.deviceApis;
      scope[2] = get_deviceApis;
      const get_snapshotsRef = arg1.snapshotsRef;
      scope[3] = get_snapshotsRef;
      const get_patchSnapshot = arg1.patchSnapshot;
      scope[4] = get_patchSnapshot;
      const get_onForeground = arg1.onForeground;
      scope[5] = get_onForeground;
      const value = env[3];
      const get_useRef = value.useRef;
      const value2 = {};
      const value3 = get_useRef(value2);
      scope[6] = value3;
      const get_useRef2 = value.useRef;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      const value6 = get_useRef2(value5);
      scope[7] = value6;
      const get_useRef3 = value.useRef;
      const value7 = get_useRef3(null);
      scope[8] = value7;
      const get_useRef4 = value.useRef;
      const value8 = get_useRef4(null);
      scope[9] = value8;
      const get_useRef5 = value.useRef;
      const value9 = get_useRef5(0);
      scope[10] = value9;
      const get_useRef6 = value.useRef;
      const value10 = get_useRef6(0);
      scope[11] = value10;
      const get_useRef7 = value.useRef;
      const global_Map2 = H.globalValue("Map");
      const value11 = Reflect.construct(global_Map2, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      const value13 = get_useRef7(value12);
      scope[12] = value13;
      const get_useRef8 = value.useRef;
      const value14 = {};
      const value15 = get_useRef8(value14);
      scope[13] = value15;
      const get_useRef9 = value.useRef;
      const global_Map3 = H.globalValue("Map");
      const value16 = Reflect.construct(global_Map3, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      const value18 = get_useRef9(value17);
      scope[14] = value18;
      const get_useEffect = value.useEffect;
      const value19 = [];
      value19[0] = get_booted;
      value19[1] = get_liveDevices;
      value19[2] = get_deviceApis;
      const value20 = make27354(scope);
      get_useEffect(value20, value19);
      const get_useEffect2 = value.useEffect;
      const value21 = [];
      value21[0] = get_booted;
      value21[1] = get_liveDevices;
      value21[2] = get_deviceApis;
      value21[3] = get_snapshotsRef;
      value21[4] = get_patchSnapshot;
      value21[5] = get_onForeground;
      const value22 = make27355(scope);
      get_useEffect2(value22, value21);
      const get_useEffect3 = value.useEffect;
      const value23 = [];
      const value24 = make27356(scope);
      get_useEffect3(value24, value23);
      const get_useRef10 = value.useRef;
      const value25 = get_useRef10(get_deviceApis);
      scope[15] = value25;
      value25.current = get_deviceApis;
      const get_useEffect4 = value.useEffect;
      const value26 = [];
      const value27 = make27357(scope);
      get_useEffect4(value27, value26);
      const value28 = env[0];
      const value29 = env[1];
      const value30 = value29[33];
      const value31 = value28(value30);
      const get_useAppActive = value31.useAppActive;
      const value32 = get_useAppActive();
      scope[16] = value32;
      const get_useEffect5 = value.useEffect;
      const value33 = [];
      value33[0] = get_booted;
      value33[1] = value32;
      const value34 = make27358(scope);
      get_useEffect5(value34, value33);
      return void 0;
    }, env);
  }

  // F27352
  function make27352(env) {
    return H.capture(function fn27352(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[4];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.isTryCloudFallbackUrl;
      r1 = null;
      r1 = r4 == r1;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.url;
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      r0 = !r2;
      return r0;
    }, env);
  }

  // F27353
  function make27353(env) {
    return H.capture(function fn27353(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make34241(scope));
    }, env);
  }

  // F27354
  function make27354(env) {
    return H.capture(function fn27354() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = r9[0];
              if (r1) { block = 22; continue; }
              return r0;
            case 22:
              handler = -1;
              r1 = r9[1];
              r4 = r1;
              r2 = H.begin(r4);
              r3 = env.p;
              r1 = globalThis;
            case 37:
              handler = -1;
              r10 = r4;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r0) { block = 246; continue; }
              handler = 239;
              r8 = r10;
              r12 = r9[2];
              r11 = r12.get;
              r10 = r10.deviceId;
              r10 = Reflect.apply(r11, r12, [r10]);
              r7 = r10;
              if (r10) { block = 84; continue; }
              block = 37; continue;
            case 84:
              handler = 239;
              r12 = r3[0];
              r11 = r3[1];
              r10 = r11[6];
              r10 = Reflect.apply(r12, r0, [r10]);
              r13 = r10.reportConfiguredRoutes;
              r10 = r7;
              r10 = r10.session;
              r14 = Reflect.apply(r13, r0, [r10]);
              r6 = r14;
              r13 = H.globalValue("JSON");
              r10 = r13.stringify;
              r14 = Reflect.apply(r10, r13, [r14]);
              r5 = r14;
              r10 = r9[14];
              r16 = r10.current;
              r15 = r16.get;
              r13 = r8;
              r13 = r13.deviceId;
              r13 = Reflect.apply(r15, r16, [r13]);
              if (r13 === r14) { block = 234; continue; }
              r16 = r10.current;
              r15 = r16.set;
              r10 = r8;
              r14 = r10.deviceId;
              r13 = r5;
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r11 = r11[7];
              r11 = Reflect.apply(r12, r0, [r11]);
              r12 = r11.recordNetworkRouteSnapshot;
              r11 = r10.deviceId;
              r10 = r6;
              r10 = Reflect.apply(r12, r0, [r11, r10]);
              block = 37; continue;
            case 234:
              handler = 239;
              block = 37; continue;
            case 239:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 246:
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

  // F27355
  function make27355(env) {
    return H.capture(function fn27355() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = env;
      r3 = r7[0];
      if (r3) {
        r8 = r7[1];
        r3 = r8.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = H.scope(env);
          r1 = false;
          r3[0] = r1;
          r3[1] = r1;
          r4 = globalThis;
          r5 = H.globalValue("Set");
          r6 = void 0;
          r12 = r6;
          r5 = Reflect.construct(r5, []);
          r5 = H.isObject(r5) ? r5 : r6;
          r3[2] = r5;
          r4 = H.globalValue("Map");
          r5 = void 0;
          r12 = r5;
          r4 = Reflect.construct(r4, []);
          r4 = H.isObject(r4) ? r4 : r5;
          r3[3] = r4;
          r6 = null;
          r3[4] = r6;
          r3[5] = r1;
          r5 = H.scope(r3);
          r1 = void 0;
          r5[0] = r1;
          r4 = env.p;
          r9 = r4[2];
          r10 = r9.default;
          r9 = make37528(r5);
          r9 = Reflect.apply(r10, r1, [r9]);
          r5[0] = r9;
          r5 = make37529(r5);
          r3[6] = r5;
          r7 = r7[9];
          r7.current = r5;
          r5 = Reflect.apply(r5, r1, []);
          r3[7] = r6;
          r5 = r4[0];
          r4 = r4[1];
          r7 = r4[29];
          r7 = Reflect.apply(r5, r1, [r7]);
          r7 = r7.canNativeCadence;
          r7 = Reflect.apply(r7, r1, []);
          if (r7) {
            r7 = r4[29];
            r7 = Reflect.apply(r5, r1, [r7]);
            r9 = r7.subscribeCadenceTick;
            r7 = make34242(r3);
            r6 = Reflect.apply(r9, r1, [r7]);
          }
          r3[8] = r6;
          r7 = make34243(r3);
          r3[9] = r7;
          r2 = Reflect.apply(r7, r1, []);
          r6 = r4[10];
          r6 = Reflect.apply(r5, r1, [r6]);
          r6 = r6.subscribeNetworkStress;
          r6 = Reflect.apply(r6, r1, [r7]);
          r3[10] = r6;
          r7 = r8.map;
          r6 = make34244(r3);
          r6 = Reflect.apply(r7, r8, [r6]);
          r3[11] = r6;
          r4 = r4[31];
          r4 = Reflect.apply(r5, r1, [r4]);
          r5 = r4.onAppResume;
          r4 = make34245(r3);
          r4 = Reflect.apply(r5, r1, [r4]);
          r3[12] = r4;
          r3 = make34246(r3);
          return r3;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27356
  function make27356(env) {
    return H.capture(function fn27356() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[15];
      const value4 = value(value3);
      const get_subscribeNetworkChange = value4.subscribeNetworkChange;
      const value5 = make34247(env);
      return get_subscribeNetworkChange(value5);
    }, env);
  }

  // F27357
  function make27357(env) {
    return H.capture(function fn27357() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[28];
      const value4 = value(value3);
      const get_subscribeDeviceSignal = value4.subscribeDeviceSignal;
      const value5 = make34248(env);
      return get_subscribeDeviceSignal(value5);
    }, env);
  }

  // F27358
  function make27358(env) {
    return H.capture(function fn27358() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[0];
            if (!r3) { block = 17; continue; }
            r2 = r2[16];
            if (r2) { block = 21; continue; }
          case 17:
            r1 = void 0;
            return r1;
          case 21:
            r2 = H.scope(env);
            r1 = null;
            r2[0] = r1;
            r0 = 0;
            r2[1] = r0;
            r3 = make34249(r2);
            r2[2] = r3;
            r3 = make34250(r2);
            r2[3] = r3;
            r3 = make34251(r2);
            r2[4] = r3;
            r3 = make34252(r2);
            r4 = env.p;
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[14];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.subscribeLatencyWatch;
            r6 = Reflect.apply(r6, r1, [r3]);
            r2[5] = r6;
            r4 = r4[10];
            r4 = Reflect.apply(r5, r1, [r4]);
            r5 = r4.subscribeNetworkStress;
            r4 = make34253(r2);
            r4 = Reflect.apply(r5, r1, [r4]);
            r2[6] = r4;
            r1 = Reflect.apply(r3, r1, []);
            r2 = make34254(r2);
            return r2;
        }
      }
    }, env);
  }

  // F34241 · ?anon_0_
  function make34241(env) {
    return H.capture(function fn34241(arg1) {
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
              if (r0 === r4) { block = 445; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "pendingHostAddressPatch";
              r9 = "http-4";
              r8 = null;
              if (r13 === r7) { block = 411; continue; }
            case 58:
              handler = 376;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[2];
              if (r12 === r13) { block = 243; continue; }
              if (r5 === r13) { block = 144; continue; }
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 112; continue; }
              r13 = r1[1];
              r13 = r13[0];
              r13 = r13.session;
              r13 = delete r13[r10];
              r1[4] = r12;
              block = 224; continue;
            case 112:
              handler = 376;
              r1[4] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 135:
              handler = 376;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 144:
              handler = 376;
              r13 = r1[3];
              r6 = r13;
              r1[4] = r12;
              r15 = r13 == r8;
              r14 = void 0;
              if (r15) { block = 169; continue; }
              r14 = r13.code;
            case 169:
              handler = 376;
              r13 = r1[1];
              r13[1] = r14;
              r14 = r13[1];
              if (!(typeof r14 === "string")) { block = 224; continue; }
              r14 = r13[1];
              r13 = r14.startsWith;
              r13 = Reflect.apply(r13, r14, [r9]);
              if (!r13) { block = 224; continue; }
              r13 = r1[1];
              r13 = r13[0];
              r13 = r13.session;
              r13 = delete r13[r10];
            case 224:
              handler = 376;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 243:
              handler = 376;
              if (r3 === r5) { block = 367; continue; }
              if (r3 === r4) { block = 348; continue; }
              r13 = H.scope(null);
              r1[1] = r13;
              r15 = r1[0];
              r13[0] = r15;
              r13[1] = r11;
              r13 = r15.session;
              r14 = r13.pendingHostAddressPatch;
              if (r14) { block = 306; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 306:
              handler = 376;
              r1[4] = r5;
              r13 = r15.relayConfigSave;
              r14 = Reflect.apply(r13, r15, [r14]);
              r1[2] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 348:
              handler = 376;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 367:
              handler = 376;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 376:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[3] = r13;
              r13 = r1[4];
              if (r12 === r13) { block = 402; continue; }
              r1[2] = r5;
              block = 58; continue;
            case 402:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 411:
              handler = -1;
              if (r3 === r5) { block = 443; continue; }
              if (r3 === r4) { block = 431; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 431:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 443:
              handler = -1;
              throw r0;
            case 445:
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

  // F34242
  function make34242(env) {
    return H.capture(function fn34242(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = arg1;
      r2 = r1.id;
      r1 = env.p.p;
      r1 = r1[10];
      if (!(!(r2 === r1))) {
        r1 = env;
        r1 = r1[6];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34243 · armTimer
  function make34243(env) {
    return H.capture(function armTimer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env.p.p;
      r6 = r4[0];
      r5 = r4[1];
      r7 = r5[10];
      r2 = void 0;
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.currentNetworkStress;
      r8 = Reflect.apply(r7, r2, []);
      r7 = "good";
      if (!(r8 === r7)) {
        r0 = r4[12];
      } else {
        r0 = r4[9];
      }
      r3 = r4[12];
      r1 = r0;
      if (!(!(r0 === r3))) {
        r7 = env.p;
        r9 = r7[1];
        r8 = r9.some;
        r7 = make37530(r7);
        r7 = Reflect.apply(r8, r9, [r7]);
        r1 = r0;
        if (r7) {
          r1 = r4[9];
        }
      }
      r7 = env;
      r8 = r5[29];
      r8 = Reflect.apply(r6, r2, [r8]);
      r8 = r8.canNativeCadence;
      r9 = Reflect.apply(r8, r2, []);
      r8 = r7[7];
      r0 = null;
      if (!(r9)) {
        if (!(r8 === r0)) {
          r9 = globalThis;
          r10 = H.globalValue("clearInterval");
          r9 = r7[7];
          r9 = Reflect.apply(r10, r2, [r9]);
        }
        r9 = globalThis;
        r10 = H.globalValue("setInterval");
        r9 = make37531(r7);
        r9 = Reflect.apply(r10, r2, [r9, r1]);
        r7[7] = r9;
        return r2;
      }
      if (!(r8 === r0)) {
        r8 = globalThis;
        r9 = H.globalValue("clearInterval");
        r8 = r7[7];
        r8 = Reflect.apply(r9, r2, [r8]);
        r7[7] = r0;
      }
      r5 = r5[29];
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.setCadenceJobs;
      r6 = {id: null, intervalMs: null, phaseMs: null};
      r4 = r4[10];
      r6.id = r4;
      r6.intervalMs = r1;
      r6.phaseMs = r1;
      r4 = [];
      r4[0] = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F34244
  function make34244(env) {
    return H.capture(function fn34244(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[30];
      const value5 = value2(value4);
      const get_recoveryDevice = value5.recoveryDevice;
      const get_deviceId = arg1.deviceId;
      const value6 = make37532(scope);
      return get_recoveryDevice(get_deviceId, "probe", value6);
    }, env);
  }

  // F34245
  function make34245(env) {
    return H.capture(function fn34245(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r5 = H.scope(env);
      r2 = globalThis;
      r4 = H.globalValue("Date");
      r2 = r4.now;
      r2 = Reflect.apply(r2, r4, []);
      r5[0] = r2;
      r2 = env.p.p;
      r4 = r2[0];
      r2 = r2[1];
      r6 = r2[30];
      r0 = void 0;
      r6 = Reflect.apply(r4, r0, [r6]);
      r6 = r6.hasNativeRecovery;
      r6 = Reflect.apply(r6, r0, []);
      r7 = r3[9];
      r1 = Reflect.apply(r7, r0, []);
      // Start a gap-limited check even if Android does not deliver its recovery tick.
      if (r6) r3[6]();
      if (!(r6)) {
        r6 = r2[30];
        r6 = Reflect.apply(r4, r0, [r6]);
        r6 = r6.hasNativeRecovery;
        r6 = Reflect.apply(r6, r0, []);
        if (!(r6)) {
          r7 = arg1;
          r6 = r3[6];
          r8 = r7.kind;
          r7 = "long";
          r1 = r8 === r7;
          r6 = Reflect.apply(r6, r0, [r1]);
        }
        r6 = r3[4];
        r1 = null;
        if (!(r6 == r1)) {
          r6 = Reflect.apply(r6, r0, []);
        }
        r2 = r2[31];
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.armRecoveryRetry;
        r2 = {label: "device-probe", landed: null, retry: null};
        r5 = make37533(r5);
        r2.landed = r5;
        r5 = make37534(r3);
        r2.retry = r5;
        r2 = Reflect.apply(r4, r0, [r2]);
        r3[4] = r2;
        r2 = env.p;
        r2 = r2[5];
        if (!(r2 == r1)) {
          r2 = Reflect.apply(r2, r0, []);
        }
        return r0;
      }
      r2 = env.p;
      r2 = r2[5];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F34246
  function make34246(env) {
    return H.capture(function fn34246() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r0 = true;
      r4[0] = r0;
      r2 = r4[7];
      r1 = null;
      if (!(r2 === r1)) {
        r2 = globalThis;
        r3 = H.globalValue("clearInterval");
        r2 = r4[7];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r4[8];
      if (!(r2 == r1)) {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
      }
      r2 = env.p.p;
      r5 = r2[0];
      r3 = r2[1];
      r6 = r3[29];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = r6.canNativeCadence;
      r6 = Reflect.apply(r6, r0, []);
      if (r6) {
        r3 = r3[29];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.removeCadenceJob;
        r2 = r2[10];
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r4[10];
      r2 = Reflect.apply(r2, r0, []);
      r2 = r4[12];
      r2 = Reflect.apply(r2, r0, []);
      r5 = r4[11];
      r3 = r5.forEach;
      r2 = make37535(r0);
      r2 = Reflect.apply(r3, r5, [r2]);
      r2 = r4[4];
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      r4[4] = r1;
      r2 = env.p;
      r3 = r2[9];
      r5 = r3.current;
      r4 = r4[6];
      if (!(!(r5 === r4))) {
        r3.current = r1;
      }
      r2 = r2[8];
      r3 = r2.current;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
      }
      return r0;
    }, env);
  }

  // F34247
  function make34247(env) {
    return H.capture(function fn34247(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = "restored";
            r2 = arg1;
            if (!(r2 === r3)) { block = 123; continue; }
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r4 = r2[30];
            r0 = void 0;
            r4 = Reflect.apply(r3, r0, [r4]);
            r4 = r4.hasNativeRecovery;
            r4 = Reflect.apply(r4, r0, []);
            if (!r4) { block = 70; continue; }
            r4 = r2[30];
            r4 = Reflect.apply(r3, r0, [r4]);
            r4 = r4.currentRecovery;
            r4 = Reflect.apply(r4, r0, []);
            if (r4) { block = 121; continue; }
          case 70:
            r2 = r2[15];
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.isRecentFlapRestore;
            r2 = Reflect.apply(r2, r0, []);
            if (r2) { block = 119; continue; }
            r2 = env;
            r3 = r2[9];
            r2 = r3.current;
            r1 = null;
            if (r2 == r1) { block = 117; continue; }
            r1 = true;
            r2 = Reflect.apply(r2, r3, [r1]);
          case 117:
            return r0;
          case 119:
            return r0;
          case 121:
            return r0;
          case 123:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F34248
  function make34248(env) {
    return H.capture(function fn34248(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(null);
            r3 = arg1;
            r2[0] = r3;
            r4 = arg2;
            if (!r4) { block = 55; continue; }
            r3 = env.p;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[32];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.isDeviceRouteState;
            r3 = Reflect.apply(r3, r1, [r4]);
            if (r3) { block = 59; continue; }
          case 55:
            r0 = void 0;
            return r0;
          case 59:
            r3 = env;
            r4 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.from;
            r4 = r3[15];
            r7 = r4.current;
            r4 = r7.entries;
            r4 = Reflect.apply(r4, r7, []);
            r5 = Reflect.apply(r5, r6, [r4]);
            r4 = r5.find;
            r2 = make37536(r2);
            r2 = Reflect.apply(r4, r5, [r2]);
            if (!r2) { block = 143; continue; }
            r4 = r3[9];
            r3 = r4.current;
            r0 = null;
            if (r3 == r0) { block = 143; continue; }
            r2 = r2[0];
            r0 = true;
            r2 = Reflect.apply(r3, r4, [r0, r2]);
          case 143:
            return r1;
        }
      }
    }, env);
  }

  // F34249 · measureTargets
  function make34249(env) {
    return H.capture(function measureTargets() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env.p.p;
            r3 = r4[4];
            r3 = r3.AppState;
            r5 = r3.currentState;
            r3 = "active";
            if (!(r5 === r3)) { block = 255; continue; }
            r3 = env;
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[14];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.latencySampleTargets;
            r8 = Reflect.apply(r6, r1, []);
            r7 = r8.forEach;
            r6 = env.p;
            r6 = make37537(r6);
            r6 = Reflect.apply(r7, r8, [r6]);
            r6 = r3[4];
            if (typeof r6 === "function") { block = 102; continue; }
            r10 = "Trying to call a non-function";
            r6 = H.invalid(r10);
          case 102:
            r4 = r4[35];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.latencyWatchIntervalMs;
            r6 = Reflect.apply(r4, r1, []);
            r0 = 0;
            if (r6 <= r0) { block = 196; continue; }
            r4 = r3[0];
            r2 = null;
            r2 = r4 !== r2;
            if (!r2) { block = 148; continue; }
            r4 = r3[1];
            if (r6 === r4) { block = 253; continue; }
          case 148:
            if (!r2) { block = 168; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearInterval");
            r4 = r3[0];
            r4 = Reflect.apply(r5, r1, [r4]);
          case 168:
            r3[1] = r6;
            r4 = globalThis;
            r5 = H.globalValue("setInterval");
            r4 = r3[2];
            r4 = Reflect.apply(r5, r1, [r4, r6]);
            r3[0] = r4;
            block = 253; continue;
          case 196:
            r4 = r3[3];
            if (typeof r4 === "function") { block = 218; continue; }
            r10 = "Trying to call a non-function";
            r4 = H.invalid(r10);
          case 218:
            r4 = r3[0];
            r2 = null;
            if (r4 === r2) { block = 245; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearInterval");
            r4 = r3[0];
            r4 = Reflect.apply(r5, r1, [r4]);
          case 245:
            r3[0] = r2;
            r3[1] = r0;
          case 253:
            return r1;
          case 255:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F34250 · stop
  function make34250(env) {
    return H.capture(function stop() {
    }, env);
  }

  // F34251 · arm
  function make34251(env) {
    return H.capture(function arm() {
    }, env);
  }

  // F34252 · sync
  function make34252(env) {
    return H.capture(function sync() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = env.p.p;
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[14];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.latencySampleTargets;
            r6 = Reflect.apply(r6, r1, []);
            r6 = r6.length;
            r0 = 0;
            if (r6 === r0) { block = 311; continue; }
            r6 = r4[35];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.latencyWatchIntervalMs;
            r6 = Reflect.apply(r6, r1, []);
            if (r6 <= r0) { block = 252; continue; }
            r6 = r3[2];
            r2 = Reflect.apply(r6, r1, []);
            r7 = r3[4];
            if (typeof r7 === "function") { block = 105; continue; }
            r9 = "Trying to call a non-function";
            r7 = H.invalid(r9);
          case 105:
            r4 = r4[35];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.latencyWatchIntervalMs;
            r5 = Reflect.apply(r4, r1, []);
            if (r5 <= r0) { block = 193; continue; }
            r4 = r3[0];
            r2 = null;
            r2 = r4 !== r2;
            if (!r2) { block = 149; continue; }
            r4 = r3[1];
            if (r5 === r4) { block = 250; continue; }
          case 149:
            if (!r2) { block = 169; continue; }
            r4 = globalThis;
            r7 = H.globalValue("clearInterval");
            r4 = r3[0];
            r4 = Reflect.apply(r7, r1, [r4]);
          case 169:
            r3[1] = r5;
            r4 = globalThis;
            r4 = H.globalValue("setInterval");
            r4 = Reflect.apply(r4, r1, [r6, r5]);
            r3[0] = r4;
            block = 250; continue;
          case 193:
            r4 = r3[3];
            if (typeof r4 === "function") { block = 215; continue; }
            r9 = "Trying to call a non-function";
            r4 = H.invalid(r9);
          case 215:
            r4 = r3[0];
            r2 = null;
            if (r4 === r2) { block = 242; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearInterval");
            r4 = r3[0];
            r4 = Reflect.apply(r5, r1, [r4]);
          case 242:
            r3[0] = r2;
            r3[1] = r0;
          case 250:
            return r1;
          case 252:
            r4 = r3[3];
            if (typeof r4 === "function") { block = 274; continue; }
            r9 = "Trying to call a non-function";
            r4 = H.invalid(r9);
          case 274:
            r4 = r3[0];
            r2 = null;
            if (r4 === r2) { block = 301; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearInterval");
            r4 = r3[0];
            r4 = Reflect.apply(r5, r1, [r4]);
          case 301:
            r3[0] = r2;
            r3[1] = r0;
            return r1;
          case 311:
            r4 = r3[3];
            if (typeof r4 === "function") { block = 333; continue; }
            r9 = "Trying to call a non-function";
            r4 = H.invalid(r9);
          case 333:
            r4 = r3[0];
            r2 = null;
            if (r4 === r2) { block = 360; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearInterval");
            r4 = r3[0];
            r4 = Reflect.apply(r5, r1, [r4]);
          case 360:
            r3[0] = r2;
            r3[1] = r0;
            return r1;
        }
      }
    }, env);
  }

  // F34253
  function make34253(env) {
    return H.capture(function fn34253() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[4];
            if (typeof r4 === "function") { block = 25; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 25:
            r4 = env.p.p;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[35];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.latencyWatchIntervalMs;
            r6 = Reflect.apply(r4, r1, []);
            r0 = 0;
            if (r6 <= r0) { block = 132; continue; }
            r4 = r3[0];
            r2 = null;
            r2 = r4 !== r2;
            if (!r2) { block = 84; continue; }
            r4 = r3[1];
            if (r6 === r4) { block = 189; continue; }
          case 84:
            if (!r2) { block = 104; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearInterval");
            r4 = r3[0];
            r4 = Reflect.apply(r5, r1, [r4]);
          case 104:
            r3[1] = r6;
            r4 = globalThis;
            r5 = H.globalValue("setInterval");
            r4 = r3[2];
            r4 = Reflect.apply(r5, r1, [r4, r6]);
            r3[0] = r4;
            block = 189; continue;
          case 132:
            r4 = r3[3];
            if (typeof r4 === "function") { block = 154; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 154:
            r4 = r3[0];
            r2 = null;
            if (r4 === r2) { block = 181; continue; }
            r4 = globalThis;
            r5 = H.globalValue("clearInterval");
            r4 = r3[0];
            r4 = Reflect.apply(r5, r1, [r4]);
          case 181:
            r3[0] = r2;
            r3[1] = r0;
          case 189:
            return r1;
        }
      }
    }, env);
  }

  // F34254
  function make34254(env) {
    return H.capture(function fn34254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[5];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, []);
      r4 = r3[6];
      r4 = Reflect.apply(r4, r1, []);
      r4 = r3[3];
      if (!(typeof r4 === "function")) {
        r6 = "Trying to call a non-function";
        r4 = H.invalid(r6);
      }
      r4 = r3[0];
      r2 = null;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r5 = H.globalValue("clearInterval");
        r4 = r3[0];
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r3[0] = r2;
      r0 = 0;
      r3[1] = r0;
      return r1;
    }, env);
  }

  // F37528
  function make37528(env) {
    return H.capture(function fn37528() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value3 = H.generator(make38595(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F37529 · probe
  function make37529(env) {
    return H.capture(function probe() {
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

  // F37530
  function make37530(env) {
    return H.capture(function fn37530(arg1) {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[3];
      r2 = r1.current;
      r1 = arg1;
      r1 = r1.deviceId;
      r2 = r2[r1];
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.online;
      }
      r0 = false;
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F37531
  function make37531(env) {
    return H.capture(function fn37531() {
      const value = env[6];
      value();
      return void 0;
    }, env);
  }

  // F37532
  function make37532(env) {
    return H.capture(function fn37532() {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(true, get_deviceId);
    }, env);
  }

  // F37533 · landed
  function make37533(env) {
    return H.capture(function landed() {
      const value = env.p.p;
      const value2 = value[11];
      const get_current = value2.current;
      const value3 = env[0];
      return get_current >= value3;
    }, env);
  }

  // F37534 · retry
  function make37534(env) {
    return H.capture(function retry() {
      const value = env[6];
      value(true);
      return void 0;
    }, env);
  }

  // F37535
  function make37535(env) {
    return H.capture(function fn37535(arg1) {
      return arg1();
    }, env);
  }

  // F37536
  function make37536(env) {
    return H.capture(function fn37536(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r0 = r0 === r5;
      r2 = void 0;
      if (!(r0)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r2 = void 0;
        r0 = r3;
        if (!(r3)) {
          r2 = r4;
          r0 = r3;
        }
      }
      if (!(r0)) {
        r0 = r1;
        H.close(r0, false);
      }
      r0 = env;
      r0 = r0[0];
      r0 = r2 === r0;
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F37537
  function make37537(env) {
    return H.capture(function fn37537(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      r2 = env;
      r2 = r2[15];
      r3 = r2.current;
      r2 = r3.get;
      r3 = Reflect.apply(r2, r3, [r4]);
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r2 = r3.connectionChannel;
      r9 = Reflect.apply(r2, r3, []);
      r2 = env.p;
      r5 = r2[0];
      r2 = r2[1];
      r6 = r2[12];
      r0 = void 0;
      r6 = Reflect.apply(r5, r0, [r6]);
      r7 = r6.measureDeviceRoundTrip;
      r6 = {force: true, suppressCloudflareFallback: null};
      r8 = "cloudflare";
      r1 = r9 !== r8;
      r6.suppressCloudflareFallback = r1;
      r6 = Reflect.apply(r7, r0, [r3, r4, r6]);
      r2 = r2[34];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.measureRouteDisplayLatency;
      r2 = Reflect.apply(r2, r0, [r3, r4]);
      return r0;
    }, env);
  }

  // F38595 · ?anon_0_
  function make38595(env) {
    return H.capture(function fn38595() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 2509; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r16 = 0;
              r15 = void 0;
              r5 = 1;
              r14 = false;
              r13 = env.p;
              r12 = r13.p;
              r11 = globalThis;
              r10 = null;
              r9 = true;
              r8 = "active";
              if (r17 === r7) { block = 2475; continue; }
            case 65:
              handler = 2440;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 2293; continue; }
              if (r5 === r17) { block = 1667; continue; }
              if (r4 === r17) { block = 1158; continue; }
              if (r3 === r5) { block = 1149; continue; }
              if (r3 === r4) { block = 630; continue; }
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r10) { block = 146; continue; }
              r19 = H.globalValue("clearTimeout");
              r18 = r17[3];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17[3] = r10;
            case 146:
              handler = 2440;
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p.p;
              r19 = r18[11];
              r20 = H.globalValue("Date");
              r18 = r20.now;
              r18 = Reflect.apply(r18, r20, []);
              r19.current = r18;
              r17 = r17[1];
              if (r17) { block = 204; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17[1] = r14;
              block = 234; continue;
            case 204:
              handler = 2440;
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p;
              r19 = r18[2];
              r18 = r19.delete;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
            case 234:
              handler = 2440;
              r17 = r1[3];
              r17 = r17.p;
              r18 = r17[0];
              if (r18) { block = 257; continue; }
              r17 = r17[9];
              r17 = Reflect.apply(r17, r15, []);
            case 257:
              handler = 2440;
              r17 = r1[3];
              r17 = r17.p.p;
              r17 = r17[8];
              r17 = r17.current;
              if (r17 === r10) { block = 316; continue; }
              r17 = r1[3];
              r19 = H.globalValue("clearTimeout");
              r17 = r17.p.p;
              r18 = r17[8];
              r18 = r18.current;
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = r17[8];
              r17.current = r10;
            case 316:
              handler = 2440;
              r17 = r1[2];
              r18 = r17[1];
              r17 = !r18;
              if (r18) { block = 342; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r17 = r18[5];
            case 342:
              handler = 2440;
              r19 = r1[2];
              r19[9] = r17;
              r17 = r19[1];
              if (r17) { block = 369; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17[5] = r14;
            case 369:
              handler = 2440;
              r17 = r1[3];
              r18 = r17.p.p;
              r21 = r18[1];
              r20 = r21.map;
              r18 = r19.p.p;
              r18 = make39084(r18);
              r21 = Reflect.apply(r20, r21, [r18]);
              r20 = r21.filter;
              r18 = make39085(r15);
              r18 = Reflect.apply(r20, r21, [r18]);
              r19[10] = r18;
              r18 = r17.p.p.p;
              r18 = r18[4];
              r18 = r18.AppState;
              r18 = r18.currentState;
              r18 = r18 === r8;
              r19[11] = r18;
              r17 = r17.p;
              r17 = r17[0];
              if (r17) { block = 495; continue; }
              r17 = r1[2];
              r18 = r17[9];
              if (!r18) { block = 495; continue; }
              r17 = r17[11];
              if (!r17) { block = 495; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r15, [r9]);
              block = 611; continue;
            case 495:
              handler = 2440;
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[0];
              if (r17) { block = 611; continue; }
              r17 = r1[2];
              r17 = r17[10];
              r17 = r17.length;
              if (!(r17 > r16)) { block = 611; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p.p;
              r18 = r18[8];
              r20 = H.globalValue("setTimeout");
              r22 = H.globalValue("Math");
              r21 = r22.min;
              r27 = r17[10];
              r19 = [];
              r28 = r19;
              r26 = 0;
              r23 = H.append(r28, r27, r26);
              r28 = r21;
              r27 = r19;
              r26 = r22;
              r19 = Reflect.apply(r28, r26, r27);
              r17 = r17.p;
              r17 = make39086(r17);
              r17 = Reflect.apply(r20, r15, [r17, r19]);
              r18.current = r17;
            case 611:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 630:
              handler = 2440;
              r1[5] = r16;
              r17 = r1[2];
              r18 = r17[3];
              if (r18 === r10) { block = 665; continue; }
              r19 = H.globalValue("clearTimeout");
              r18 = r17[3];
              r18 = Reflect.apply(r19, r15, [r18]);
              r17[3] = r10;
            case 665:
              handler = 2440;
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p.p;
              r19 = r18[11];
              r20 = H.globalValue("Date");
              r18 = r20.now;
              r18 = Reflect.apply(r18, r20, []);
              r19.current = r18;
              r17 = r17[1];
              if (r17) { block = 723; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17[1] = r14;
              block = 753; continue;
            case 723:
              handler = 2440;
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p;
              r19 = r18[2];
              r18 = r19.delete;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
            case 753:
              handler = 2440;
              r17 = r1[3];
              r17 = r17.p;
              r18 = r17[0];
              if (r18) { block = 776; continue; }
              r17 = r17[9];
              r17 = Reflect.apply(r17, r15, []);
            case 776:
              handler = 2440;
              r17 = r1[3];
              r17 = r17.p.p;
              r17 = r17[8];
              r17 = r17.current;
              if (r17 === r10) { block = 835; continue; }
              r17 = r1[3];
              r19 = H.globalValue("clearTimeout");
              r17 = r17.p.p;
              r18 = r17[8];
              r18 = r18.current;
              r18 = Reflect.apply(r19, r15, [r18]);
              r17 = r17[8];
              r17.current = r10;
            case 835:
              handler = 2440;
              r17 = r1[2];
              r18 = r17[1];
              r17 = !r18;
              if (r18) { block = 861; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r17 = r18[5];
            case 861:
              handler = 2440;
              r19 = r1[2];
              r19[9] = r17;
              r17 = r19[1];
              if (r17) { block = 888; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17[5] = r14;
            case 888:
              handler = 2440;
              r17 = r1[3];
              r18 = r17.p.p;
              r21 = r18[1];
              r20 = r21.map;
              r18 = r19.p.p;
              r18 = make39084(r18);
              r21 = Reflect.apply(r20, r21, [r18]);
              r20 = r21.filter;
              r18 = make39085(r15);
              r18 = Reflect.apply(r20, r21, [r18]);
              r19[10] = r18;
              r18 = r17.p.p.p;
              r18 = r18[4];
              r18 = r18.AppState;
              r18 = r18.currentState;
              r18 = r18 === r8;
              r19[11] = r18;
              r17 = r17.p;
              r17 = r17[0];
              if (r17) { block = 1014; continue; }
              r17 = r1[2];
              r18 = r17[9];
              if (!r18) { block = 1014; continue; }
              r17 = r17[11];
              if (!r17) { block = 1014; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r15, [r9]);
              block = 1130; continue;
            case 1014:
              handler = 2440;
              r17 = r1[3];
              r17 = r17.p;
              r17 = r17[0];
              if (r17) { block = 1130; continue; }
              r17 = r1[2];
              r17 = r17[10];
              r17 = r17.length;
              if (!(r17 > r16)) { block = 1130; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p.p;
              r18 = r18[8];
              r20 = H.globalValue("setTimeout");
              r22 = H.globalValue("Math");
              r21 = r22.min;
              r27 = r17[10];
              r19 = [];
              r28 = r19;
              r26 = 0;
              r23 = H.append(r28, r27, r26);
              r28 = r21;
              r27 = r19;
              r26 = r22;
              r19 = Reflect.apply(r28, r26, r27);
              r17 = r17.p;
              r17 = make39086(r17);
              r17 = Reflect.apply(r20, r15, [r17, r19]);
              r18.current = r17;
            case 1130:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1149:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1158:
              handler = 2440;
              r18 = r1[2];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r19 = r18[3];
              if (r19 === r10) { block = 1200; continue; }
              r20 = H.globalValue("clearTimeout");
              r19 = r18[3];
              r19 = Reflect.apply(r20, r15, [r19]);
              r18[3] = r10;
            case 1200:
              handler = 2440;
              r18 = r1[2];
              r19 = r1[3];
              r19 = r19.p.p;
              r20 = r19[11];
              r21 = H.globalValue("Date");
              r19 = r21.now;
              r19 = Reflect.apply(r19, r21, []);
              r20.current = r19;
              r18 = r18[1];
              if (r18) { block = 1258; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r18[1] = r14;
              block = 1288; continue;
            case 1258:
              handler = 2440;
              r18 = r1[2];
              r19 = r1[3];
              r19 = r19.p;
              r20 = r19[2];
              r19 = r20.delete;
              r18 = r18[1];
              r18 = Reflect.apply(r19, r20, [r18]);
            case 1288:
              handler = 2440;
              r18 = r1[3];
              r18 = r18.p;
              r19 = r18[0];
              if (r19) { block = 1311; continue; }
              r18 = r18[9];
              r18 = Reflect.apply(r18, r15, []);
            case 1311:
              handler = 2440;
              r18 = r1[3];
              r18 = r18.p.p;
              r18 = r18[8];
              r18 = r18.current;
              if (r18 === r10) { block = 1370; continue; }
              r18 = r1[3];
              r20 = H.globalValue("clearTimeout");
              r18 = r18.p.p;
              r19 = r18[8];
              r19 = r19.current;
              r19 = Reflect.apply(r20, r15, [r19]);
              r18 = r18[8];
              r18.current = r10;
            case 1370:
              handler = 2440;
              r18 = r1[2];
              r19 = r18[1];
              r18 = !r19;
              if (r19) { block = 1396; continue; }
              r19 = r1[3];
              r19 = r19.p;
              r18 = r19[5];
            case 1396:
              handler = 2440;
              r20 = r1[2];
              r20[9] = r18;
              r18 = r20[1];
              if (r18) { block = 1423; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r18[5] = r14;
            case 1423:
              handler = 2440;
              r18 = r1[3];
              r19 = r18.p.p;
              r22 = r19[1];
              r21 = r22.map;
              r19 = r20.p.p;
              r19 = make39084(r19);
              r22 = Reflect.apply(r21, r22, [r19]);
              r21 = r22.filter;
              r19 = make39085(r15);
              r19 = Reflect.apply(r21, r22, [r19]);
              r20[10] = r19;
              r19 = r18.p.p.p;
              r19 = r19[4];
              r19 = r19.AppState;
              r19 = r19.currentState;
              r19 = r19 === r8;
              r20[11] = r19;
              r18 = r18.p;
              r18 = r18[0];
              if (r18) { block = 1549; continue; }
              r18 = r1[2];
              r19 = r18[9];
              if (!r19) { block = 1549; continue; }
              r18 = r18[11];
              if (!r18) { block = 1549; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[6];
              r18 = Reflect.apply(r18, r15, [r9]);
              block = 1665; continue;
            case 1549:
              handler = 2440;
              r18 = r1[3];
              r18 = r18.p;
              r18 = r18[0];
              if (r18) { block = 1665; continue; }
              r18 = r1[2];
              r18 = r18[10];
              r18 = r18.length;
              if (!(r18 > r16)) { block = 1665; continue; }
              r18 = r1[2];
              r19 = r1[3];
              r19 = r19.p.p;
              r19 = r19[8];
              r21 = H.globalValue("setTimeout");
              r23 = H.globalValue("Math");
              r22 = r23.min;
              r27 = r18[10];
              r20 = [];
              r28 = r20;
              r26 = 0;
              r24 = H.append(r28, r27, r26);
              r28 = r22;
              r27 = r20;
              r26 = r23;
              r20 = Reflect.apply(r28, r26, r27);
              r18 = r18.p;
              r18 = make39086(r18);
              r18 = Reflect.apply(r21, r15, [r18, r20]);
              r19.current = r18;
            case 1665:
              handler = 2440;
              throw r17;
            case 1667:
              handler = 2440;
              if (r3 === r5) { block = 2284; continue; }
              if (r3 === r4) { block = 2265; continue; }
              r17 = r1[2];
              r18 = r17[1];
              if (!r18) { block = 1724; continue; }
              r18 = r1[3];
              r18 = r18.p;
              r19 = r18[2];
              r18 = r19.has;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 2246; continue; }
            case 1724:
              handler = 2440;
              r17 = r1[3];
              r18 = r17.p;
              r19 = r18[1];
              if (!r19) { block = 1780; continue; }
              r19 = r1[2];
              r20 = r19[1];
              if (r20) { block = 1780; continue; }
              r19 = r19[0];
              if (!r19) { block = 1761; continue; }
              r18[5] = r9;
            case 1761:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1780:
              handler = 2440;
              r17 = r17.p.p.p;
              r17 = r17[4];
              r17 = r17.AppState;
              r17 = r17.currentState;
              if (!(r17 === r8)) { block = 2227; continue; }
              r17 = r1[2];
              r19 = r1[3];
              r20 = H.globalValue("performance");
              r18 = r20.now;
              r18 = Reflect.apply(r18, r20, []);
              r17[2] = r18;
              r18 = r19.p.p.p;
              r22 = r18[0];
              r18 = r18[1];
              r20 = r18[8];
              r20 = Reflect.apply(r22, r15, [r20]);
              r21 = r20.probeTooSoon;
              r19 = r19.p.p;
              r19 = r19[10];
              r20 = r19.current;
              r27 = r17[2];
              r18 = r18[8];
              r18 = Reflect.apply(r22, r15, [r18]);
              r26 = r18.PROBE_MIN_GAP_MS;
              r25 = r17[0];
              r29 = void 0;
              r28 = r20;
              r17 = Reflect.apply(r21, r29, [r28, r27, r26, r25]);
              if (r17) { block = 2208; continue; }
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p.p;
              r19 = r18[10];
              r18 = r17[2];
              r19.current = r18;
              r17 = r17[1];
              if (r17) { block = 1959; continue; }
              r17 = r1[3];
              r17 = r17.p;
              r17[1] = r9;
              block = 1989; continue;
            case 1959:
              handler = 2440;
              r17 = r1[2];
              r18 = r1[3];
              r18 = r18.p;
              r19 = r18[2];
              r18 = r19.add;
              r17 = r17[1];
              r17 = Reflect.apply(r18, r19, [r17]);
            case 1989:
              handler = 2440;
              r18 = r1[2];
              r18[3] = r10;
              r17 = r18[1];
              r19 = r1[3];
              r19 = r19.p.p;
              r20 = r19[1];
              if (r17) { block = 2021; continue; }
              r17 = r20;
              block = 2036; continue;
            case 2021:
              handler = 2440;
              r19 = r20.filter;
              r18 = make39079(r18);
              r17 = Reflect.apply(r19, r20, [r18]);
            case 2036:
              handler = 2440;
              r18 = r1[2];
              r18[4] = r17;
              r18[5] = r16;
              r17 = [];
              r18[6] = r17;
              r17 = make39080(r18);
              r17 = Reflect.apply(r17, r15, []);
              r18[7] = r17;
              r17 = make39081(r18);
              r18[8] = r17;
              r20 = r1[2];
              r1[5] = r5;
              r19 = H.globalValue("Promise");
              r18 = r19.race;
              r22 = H.globalValue("Promise");
              r21 = r22.all;
              r24 = r20[4];
              r23 = r24.map;
              r17 = make39082(r20);
              r17 = Reflect.apply(r17, r15, []);
              r17 = Reflect.apply(r23, r24, [r17]);
              r21 = Reflect.apply(r21, r22, [r17]);
              r17 = [];
              r17[0] = r21;
              r22 = H.globalValue("Promise");
              r21 = void 0;
              r28 = make39083(r20);
              r29 = r21;
              r20 = Reflect.construct(r22, [r28]);
              r20 = H.isObject(r20) ? r20 : r21;
              r17[1] = r20;
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 2208:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 2227:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 2246:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 2265:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 2284:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 2293:
              handler = 2440;
              if (r3 === r5) { block = 2431; continue; }
              if (r3 === r4) { block = 2412; continue; }
              r1[3] = r13;
              r17 = H.scope(r12);
              r1[2] = r17;
              r17[0] = r15;
              r17[1] = r15;
              r18 = r1[0];
              if (!(r18 === r15)) { block = 2337; continue; }
              r18 = false;
            case 2337:
              handler = 2440;
              r17[0] = r18;
              r18 = r1[1];
              r17[1] = r18;
              r17[2] = r15;
              r17[3] = r15;
              r17[4] = r15;
              r17[5] = r15;
              r17[6] = r15;
              r17[7] = r15;
              r17[8] = r15;
              r17[9] = r15;
              r17[10] = r15;
              r17[11] = r15;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: void 0, done: false};
              return r17;
            case 2412:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 2431:
              handler = 2440;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 2440:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 2466; continue; }
              r1[6] = r4;
              block = 65; continue;
            case 2466:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 2475:
              handler = -1;
              if (r3 === r5) { block = 2507; continue; }
              if (r3 === r4) { block = 2495; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2495:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2507:
              handler = -1;
              throw r0;
            case 2509:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F39079
  function make39079(env) {
    return H.capture(function fn39079(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[1];
      return get_deviceId === value;
    }, env);
  }

  // F39080
  function make39080(env) {
    return H.capture(function fn39080() {
      const scope = H.scope(env);
      const value = env.p.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39246(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39247(scope);
    }, env);
  }

  // F39081 · releaseProbeSlot
  function make39081(env) {
    return H.capture(function releaseProbeSlot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r6 = r3[5];
      r0 = 1;
      r1 = r6 - r0;
      r0 = 0;
      r4 = Reflect.apply(r4, r5, [r0, r1]);
      r3[5] = r4;
      r4 = r3[6];
      r3 = r4.shift;
      r3 = Reflect.apply(r3, r4, []);
      if (r3) {
        r2 = void 0;
        r3 = Reflect.apply(r3, r2, []);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F39082
  function make39082(env) {
    return H.capture(function fn39082() {
      const scope = H.scope(env);
      const value = env.p.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39248(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39249(scope);
    }, env);
  }

  // F39083
  function make39083(env) {
    return H.capture(function fn39083(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env.p.p.p;
      const value2 = value[13];
      const value3 = global_setTimeout(arg1, value2);
      env[3] = value3;
      return void 0;
    }, env);
  }

  // F39084
  function make39084(env) {
    return H.capture(function fn39084(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[8];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.recoveryProbeDelayMs;
      r2 = env;
      r2 = r2[6];
      r4 = r2.current;
      r2 = arg1;
      r2 = r2.deviceId;
      r2 = r4[r2];
      if (!(r2)) {
        r2 = 0;
      }
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F39085
  function make39085(env) {
    return H.capture(function fn39085(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F39086
  function make39086(env) {
    return H.capture(function fn39086() {
      const get_p = env.p;
      const value = get_p[8];
      value.current = null;
      const value2 = env[6];
      value2(true);
      return void 0;
    }, env);
  }

  // F39246
  function make39246(env) {
    return H.capture(function fn39246() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make39309(scope));
    }, env);
  }

  // F39247 · takeProbeSlot
  function make39247(env) {
    return H.capture(function takeProbeSlot() {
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

  // F39248
  function make39248(env) {
    return H.capture(function fn39248(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make39310(scope));
    }, env);
  }

  // F39249
  function make39249(env) {
    return H.capture(function fn39249(arg1) {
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

  // F39309 · ?anon_0_
  function make39309(env) {
    return H.capture(function fn39309() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 379; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 342; continue; }
              handler = 331;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 134; continue; }
              r8 = 1;
              if (r3 === r8) { block = 125; continue; }
              if (r3 === r4) { block = 106; continue; }
              r5 = r1[0];
              r7 = r5.p;
              r5 = r7[5];
              r5 = r5 + r8;
              r7[5] = r5;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 106:
              handler = 331;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 125:
              handler = 331;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 134:
              handler = 331;
              r8 = 1;
              if (r3 === r8) { block = 322; continue; }
              if (r3 === r4) { block = 303; continue; }
              r5 = env.p;
              r1[0] = r5;
              r7 = r5.p;
              r9 = r7[5];
              r10 = r5.p.p.p.p;
              r12 = r10[0];
              r10 = r10[1];
              r10 = r10[8];
              r11 = void 0;
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.probeRoundSlots;
              r5 = r5.p.p.p;
              r5 = r5[1];
              r5 = r5.length;
              r5 = Reflect.apply(r10, r11, [r5]);
              if (r9 < r5) { block = 272; continue; }
              r5 = globalThis;
              r10 = H.globalValue("Promise");
              r9 = void 0;
              r13 = make39325(r7);
              r14 = r9;
              r5 = Reflect.construct(r10, [r13]);
              r1[1] = r8;
              r2 = r8;
              r1[2] = r8;
              handler = -1;
              r9 = H.isObject(r5) ? r5 : r9;
              r5 = {value: null, done: false};
              r5.value = r9;
              return r5;
            case 272:
              handler = 331;
              r5 = r7[5];
              r5 = r5 + r8;
              r7[5] = r5;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 303:
              handler = 331;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 322:
              handler = 331;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 331:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 342:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 365; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 365:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 377:
              handler = -1;
              throw r0;
            case 379:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39310 · ?anon_0_
  function make39310(env) {
    return H.capture(function fn39310(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 7561; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r38 = r2;
              r7 = 3;
              r37 = 4;
              r36 = 10;
              r35 = 11;
              r5 = 1;
              r34 = 0;
              r33 = void 0;
              r32 = null;
              r31 = false;
              r30 = "";
              r29 = globalThis;
              r28 = "active";
              r27 = env.p;
              r26 = r27.p.p.p.p;
              r25 = r27.p.p;
              r24 = 7;
              r23 = 5;
              r22 = 6;
              r21 = "dead";
              r20 = "revoked";
              r19 = "expired";
              r18 = "device-revoked";
              r17 = "device-expired";
              r16 = "cloudflare";
              r15 = 8;
              r14 = 9;
              r13 = true;
              r12 = 12;
              r11 = "|";
              r10 = "customRoutes";
              r9 = "p2p";
              r8 = "tunnel";
              if (r38 === r7) { block = 7527; continue; }
            case 146:
              handler = 7453;
              r2 = r4;
              r1[8] = r4;
              r38 = r1[7];
              switch (r38) {
                case 0: block = 5957; break;
                case 1: block = 5902; break;
                case 2: block = 4891; break;
                case 3: block = 4823; break;
                case 4: block = 3947; break;
                case 5: block = 3849; break;
                case 6: block = 3751; break;
                case 7: block = 3430; break;
                case 8: block = 3071; break;
                case 9: block = 227; break;
                case 10: block = 184; break;
                case 11: block = 175; break;
                default: block = 6296;
              }
              continue;
            case 175:
              handler = 7453;
              r1[6] = r7;
              block = 6403; continue;
            case 184:
              handler = 7453;
              r39 = r1[3];
              r40 = r1[4];
              r38 = r1[5];
              r6 = r38;
              r1[6] = r4;
              r40 = r40.p.p.p;
              r40 = r40[13];
              r40 = r40.current;
              r39 = r39[21];
              r39 = delete r40[r39];
              throw r38;
            case 227:
              handler = 7453;
              if (r3 === r5) { block = 3062; continue; }
              if (r3 === r4) { block = 2984; continue; }
              r38 = r1[3];
              r40 = r38[3];
              r39 = r40.base;
              r39 = Reflect.apply(r39, r40, [r30]);
              r38[10] = r39;
              r38 = r38[3];
              r38 = r38.session;
              r38 = r38.tunnelBaseUrl;
              r39 = r30;
              if (!(typeof r38 === "string")) { block = 317; continue; }
              r38 = r1[3];
              r38 = r38[3];
              r38 = r38.session;
              r40 = r38.tunnelBaseUrl;
              r38 = r40.trim;
              r39 = Reflect.apply(r38, r40, []);
            case 317:
              handler = 7453;
              r38 = r1[3];
              r38[11] = r39;
              r38 = r38[3];
              r38 = r38.session;
              r38 = r38.p2pBaseUrl;
              r40 = r30;
              if (!(typeof r38 === "string")) { block = 379; continue; }
              r38 = r1[3];
              r38 = r38[3];
              r38 = r38.session;
              r39 = r38.p2pBaseUrl;
              r38 = r39.trim;
              r40 = Reflect.apply(r38, r39, []);
            case 379:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r38[12] = r40;
              r40 = make39328(r38);
              r38[13] = r40;
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[16];
              r39 = Reflect.apply(r40, r33, [r39]);
              r40 = r39.sessionDeviceId;
              r39 = r38[3];
              r39 = r39.session;
              r39 = Reflect.apply(r40, r33, [r39]);
              r38[14] = r39;
              r39 = {scope: null, instanceId: null, markLearned: null};
              r40 = r38[14];
              r39.scope = r40;
              r40 = r38[3];
              r40 = r40.session;
              r40 = r40.instanceId;
              r39.instanceId = r40;
              r40 = make39329(r38);
              r39.markLearned = r40;
              r38[15] = r39;
              r40 = r38[3];
              r39 = r40.connectionChannel;
              r39 = Reflect.apply(r39, r40, []);
              r38[16] = r39;
              r38 = r38[16];
              if (r38 === r9) { block = 577; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[18];
              r39 = Reflect.apply(r40, r33, [r39]);
              r40 = r39.p2pAddressKnown;
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[10];
              r38 = Reflect.apply(r40, r33, [r39, r38]);
              if (!r38) { block = 637; continue; }
            case 577:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[18];
              r39 = Reflect.apply(r40, r33, [r39]);
              r40 = r39.p2pRouteReady;
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[10];
              r38 = Reflect.apply(r40, r33, [r39, r38]);
              if (!r38) { block = 838; continue; }
            case 637:
              handler = 7453;
              r38 = r1[3];
              r40 = r38[15];
              r39 = r40.markLearned;
              if (r39 == r32) { block = 668; continue; }
              r38 = r1[3];
              r38 = r38[10];
              r38 = Reflect.apply(r39, r40, [r38]);
            case 668:
              handler = 7453;
              r41 = r1[3];
              r38 = r1[4];
              r42 = r38.p.p.p.p;
              r39 = r42[0];
              r38 = r42[1];
              r38 = r38[19];
              r38 = Reflect.apply(r39, r33, [r38]);
              r40 = r38.learnRouteLatency;
              r39 = r41[10];
              r38 = {};
              r47 = r41[15];
              r48 = r38;
              r43 = H.spread(r48, r47);
              r43 = r42[0];
              r42 = r42[1];
              r42 = r42[5];
              r42 = Reflect.apply(r43, r33, [r42]);
              r42 = r42.probeOptionsFor;
              r41 = r41[16];
              r41 = Reflect.apply(r42, r33, [r41]);
              r1[1] = r41;
              if (!(r41 == r32)) { block = 797; continue; }
              r42 = r1[3];
              r41 = {timeoutMs: null};
              r44 = r42[3];
              r43 = r44.probeBudgetMs;
              r42 = r42[10];
              r42 = Reflect.apply(r43, r44, [r42]);
              r41.timeoutMs = r42;
              r1[1] = r41;
            case 797:
              handler = 7453;
              r41 = r1[3];
              r47 = r1[1];
              r48 = r38;
              r42 = H.spread(r48, r47);
              r42 = r41[16];
              H.own(r38, "channel", r42);
              r41 = r41[13];
              H.own(r38, "onMeasured", r41);
              r38 = Reflect.apply(r40, r33, [r39, r38]);
            case 838:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[20];
              r39 = Reflect.apply(r40, r33, [r39]);
              r39 = r39.channelModeAllows;
              r38 = r38[3];
              r38 = r38.session;
              r38 = r38.channelMode;
              r38 = Reflect.apply(r39, r33, [r38, r8]);
              if (!r38) { block = 1025; continue; }
              r38 = r1[3];
              r39 = r38[11];
              if (!r39) { block = 1025; continue; }
              r40 = r38[11];
              r39 = r38[10];
              if (r40 === r39) { block = 1025; continue; }
              r40 = r38[15];
              r39 = r40.markLearned;
              if (r39 == r32) { block = 950; continue; }
              r38 = r1[3];
              r38 = r38[11];
              r38 = Reflect.apply(r39, r40, [r38]);
            case 950:
              handler = 7453;
              r42 = r1[3];
              r38 = r1[4];
              r41 = r38.p.p.p.p;
              r39 = r41[0];
              r38 = r41[1];
              r38 = r38[19];
              r38 = Reflect.apply(r39, r33, [r38]);
              r40 = r38.learnRouteLatency;
              r39 = r42[11];
              r38 = {};
              r47 = r42[15];
              r48 = r38;
              r42 = H.spread(r48, r47);
              r47 = r41[11];
              r48 = r38;
              r41 = H.spread(r48, r47);
              H.own(r38, "channel", r8);
              r38 = Reflect.apply(r40, r33, [r39, r38]);
            case 1025:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[20];
              r39 = Reflect.apply(r40, r33, [r39]);
              r39 = r39.channelModeAllows;
              r38 = r38[3];
              r38 = r38.session;
              r38 = r38.channelMode;
              r38 = Reflect.apply(r39, r33, [r38, r9]);
              if (!r38) { block = 1275; continue; }
              r38 = r1[3];
              r39 = r38[12];
              if (!r39) { block = 1275; continue; }
              r40 = r38[12];
              r39 = r38[10];
              if (r40 === r39) { block = 1275; continue; }
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[18];
              r39 = Reflect.apply(r40, r33, [r39]);
              r40 = r39.p2pRouteReady;
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[12];
              r38 = Reflect.apply(r40, r33, [r39, r38]);
              if (!r38) { block = 1275; continue; }
              r38 = r1[3];
              r40 = r38[15];
              r39 = r40.markLearned;
              if (r39 == r32) { block = 1200; continue; }
              r38 = r1[3];
              r38 = r38[12];
              r38 = Reflect.apply(r39, r40, [r38]);
            case 1200:
              handler = 7453;
              r42 = r1[3];
              r38 = r1[4];
              r41 = r38.p.p.p.p;
              r39 = r41[0];
              r38 = r41[1];
              r38 = r38[19];
              r38 = Reflect.apply(r39, r33, [r38]);
              r40 = r38.learnRouteLatency;
              r39 = r42[12];
              r38 = {};
              r47 = r42[15];
              r48 = r38;
              r42 = H.spread(r48, r47);
              r47 = r41[11];
              r48 = r38;
              r41 = H.spread(r48, r47);
              H.own(r38, "channel", r9);
              r38 = Reflect.apply(r40, r33, [r39, r38]);
            case 1275:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[21];
              r39 = Reflect.apply(r40, r33, [r39]);
              r41 = r39.applyReportedRelayAddress;
              r39 = r38[3];
              r40 = r39.session;
              r39 = r38[8];
              r39 = Reflect.apply(r41, r33, [r40, r39]);
              r38 = r38[8];
              r38 = r38.control;
              if (r38 === r33) { block = 1620; continue; }
              r38 = r1[3];
              r39 = r38[8];
              r39 = r39.control;
              r38[17] = r39;
              r38 = r38[17];
              if (!r38) { block = 1470; continue; }
              r38 = r1[3];
              r38 = r38[17];
              r38 = r38.url;
              if (!(typeof r38 === "string")) { block = 1470; continue; }
              r38 = r1[3];
              r38 = r38[17];
              r38 = r38.url;
              if (!r38) { block = 1470; continue; }
              r38 = r1[3];
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[17];
              r40 = r38.url;
              r38 = r40.trim;
              r41 = Reflect.apply(r38, r40, []);
              r40 = r41.replace;
              r38 = new RegExp("\\/+$", "");
              r38 = Reflect.apply(r40, r41, [r38, r30]);
              r39.controlBaseUrl = r38;
            case 1470:
              handler = 7453;
              r38 = r1[3];
              r39 = r38[17];
              if (!r39) { block = 1545; continue; }
              r38 = r38[17];
              r38 = r38.token;
              if (!(typeof r38 === "string")) { block = 1545; continue; }
              r38 = r1[3];
              r38 = r38[17];
              r38 = r38.token;
              if (!r38) { block = 1545; continue; }
              r38 = r1[3];
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[17];
              r38 = r38.token;
              r39.controlToken = r38;
            case 1545:
              handler = 7453;
              r38 = r1[3];
              r39 = r38[17];
              if (!r39) { block = 1620; continue; }
              r38 = r38[17];
              r38 = r38.readToken;
              if (!(typeof r38 === "string")) { block = 1620; continue; }
              r38 = r1[3];
              r38 = r38[17];
              r38 = r38.readToken;
              if (!r38) { block = 1620; continue; }
              r38 = r1[3];
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[17];
              r38 = r38.readToken;
              r39.controlReadToken = r38;
            case 1620:
              handler = 7453;
              r38 = r1[3];
              r38 = r38[8];
              r38 = r38.p2p;
              if (r38 === r33) { block = 1891; continue; }
              r38 = r1[3];
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[8];
              r40 = r38.p2p;
              r38 = null;
              if (!r40) { block = 1885; continue; }
              r41 = r1[3];
              r42 = r1[4];
              r40 = {available: null, enabled: null, ready: null, started: null, path: null, candidates: null};
              r43 = r41[8];
              r43 = r43.p2p;
              r43 = r43.available;
              r43 = r43 !== r31;
              r40.available = r43;
              r43 = r41[8];
              r43 = r43.p2p;
              r43 = r43.enabled;
              r43 = r43 !== r31;
              r40.enabled = r43;
              r43 = r41[8];
              r43 = r43.p2p;
              r43 = r43.ready;
              r43 = r43 === r13;
              r40.ready = r43;
              r43 = r41[8];
              r43 = r43.p2p;
              r43 = r43.started;
              r43 = r43 === r13;
              r40.started = r43;
              r42 = r42.p.p.p.p;
              r43 = r42[5];
              r42 = r41[8];
              r42 = r42.p2p;
              r42 = r42.path;
              r42 = Reflect.apply(r43, r33, [r42]);
              r40.path = r42;
              r43 = H.globalValue("Array");
              r42 = r43.isArray;
              r41 = r41[8];
              r41 = r41.p2p;
              r41 = r41.candidates;
              r41 = Reflect.apply(r42, r43, [r41]);
              if (r41) { block = 1858; continue; }
              r41 = [];
              block = 1878; continue;
            case 1858:
              handler = 7453;
              r42 = r1[3];
              r42 = r42[8];
              r42 = r42.p2p;
              r41 = r42.candidates;
            case 1878:
              handler = 7453;
              r40.candidates = r41;
              r38 = r40;
            case 1885:
              handler = 7453;
              r39.hostP2P = r38;
            case 1891:
              handler = 7453;
              r38 = r1[3];
              r38 = r38[8];
              r38 = r38.cloudflare;
              if (r38 === r33) { block = 2383; continue; }
              r38 = r1[3];
              r39 = r38[3];
              r41 = r39.session;
              r38 = r38[8];
              r38 = r38.cloudflare;
              r40 = null;
              if (!r38) { block = 2277; continue; }
              r39 = r1[3];
              r38 = {available: null, running: null, error: null, url: null, enabled: null, starting: null, retrying: null, waitingForPort: null, connectingForMs: null, receivedAt: null};
              r42 = r39[8];
              r42 = r42.cloudflare;
              r42 = r42.available;
              r42 = r42 !== r31;
              r38.available = r42;
              r42 = r39[8];
              r42 = r42.cloudflare;
              r42 = r42.running;
              r42 = r42 === r13;
              r38.running = r42;
              r39 = r39[8];
              r39 = r39.cloudflare;
              r39 = r39.error;
              r42 = r30;
              if (!(typeof r39 === "string")) { block = 2049; continue; }
              r39 = r1[3];
              r39 = r39[8];
              r39 = r39.cloudflare;
              r42 = r39.error;
            case 2049:
              handler = 7453;
              r39 = r1[3];
              r38.error = r42;
              r39 = r39[8];
              r39 = r39.cloudflare;
              r39 = r39.url;
              r42 = r30;
              if (!(typeof r39 === "string")) { block = 2102; continue; }
              r39 = r1[3];
              r39 = r39[8];
              r39 = r39.cloudflare;
              r42 = r39.url;
            case 2102:
              handler = 7453;
              r39 = r1[3];
              r38.url = r42;
              r42 = r39[8];
              r42 = r42.cloudflare;
              r42 = r42.enabled;
              r42 = r42 !== r31;
              r38.enabled = r42;
              r42 = r39[8];
              r42 = r42.cloudflare;
              r42 = r42.starting;
              r42 = r42 === r13;
              r38.starting = r42;
              r42 = r39[8];
              r42 = r42.cloudflare;
              r42 = r42.retrying;
              r42 = r42 === r13;
              r38.retrying = r42;
              r42 = r39[8];
              r42 = r42.cloudflare;
              r42 = r42.waitingForPort;
              r42 = r42 === r13;
              r38.waitingForPort = r42;
              r39 = r39[8];
              r39 = r39.cloudflare;
              r42 = r39.connectingForMs;
              r39 = 0;
              if (!(typeof r42 === "number")) { block = 2251; continue; }
              r42 = r1[3];
              r42 = r42[8];
              r42 = r42.cloudflare;
              r39 = r42.connectingForMs;
            case 2251:
              handler = 7453;
              r38.connectingForMs = r39;
              r42 = H.globalValue("Date");
              r39 = r42.now;
              r39 = Reflect.apply(r39, r42, []);
              r38.receivedAt = r39;
              r40 = r38;
            case 2277:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r41.hostCloudflare = r40;
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[22];
              r39 = Reflect.apply(r40, r33, [r39]);
              r40 = r39.applyCloudflareAddress;
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[8];
              r41 = r38.cloudflare;
              r42 = r41 == r32;
              r38 = void 0;
              if (r42) { block = 2351; continue; }
              r38 = r41.url;
            case 2351:
              handler = 7453;
              r1[2] = r38;
              if (!(r38 == r32)) { block = 2363; continue; }
              r1[2] = r30;
            case 2363:
              handler = 7453;
              r38 = {cloudflareDeclared: true, cloudflareUrl: null};
              r41 = r1[2];
              r38.cloudflareUrl = r41;
              r38 = Reflect.apply(r40, r33, [r39, r38]);
            case 2383:
              handler = 7453;
              r38 = r1[3];
              r38 = r38[8];
              r38 = r38.customRoutes;
              if (r38 === r33) { block = 2520; continue; }
              r38 = r1[3];
              r40 = H.globalValue("Array");
              r39 = r40.isArray;
              r38 = r38[8];
              r38 = r38.customRoutes;
              r38 = Reflect.apply(r39, r40, [r38]);
              if (r38) { block = 2440; continue; }
              r39 = [];
              block = 2470; continue;
            case 2440:
              handler = 7453;
              r38 = r1[3];
              r40 = r38[8];
              r41 = r40.customRoutes;
              r40 = r41.flatMap;
              r38 = make39330(r38);
              r39 = Reflect.apply(r40, r41, [r38]);
            case 2470:
              handler = 7453;
              r38 = r1[3];
              r38[18] = r39;
              r38 = r38[18];
              r40 = r38.length;
              r38 = r1[3];
              r39 = r38[3];
              r39 = r39.session;
              if (r40) { block = 2510; continue; }
              r40 = delete r39[r10];
              block = 2520; continue;
            case 2510:
              handler = 7453;
              r38 = r38[18];
              r39.customRoutes = r38;
            case 2520:
              handler = 7453;
              r38 = r1[3];
              r38 = r38[8];
              r38 = r38.capabilities;
              if (r38 === r33) { block = 2628; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[24];
              r39 = Reflect.apply(r40, r33, [r39]);
              r40 = r39.hostMissingCount;
              r39 = r38[8];
              r39 = r39.capabilities;
              r39 = Reflect.apply(r40, r33, [r39]);
              r38[19] = r39;
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[19];
              r40 = r38 > r34;
              r38 = void 0;
              if (!r40) { block = 2622; continue; }
              r40 = r1[3];
              r38 = r40[19];
            case 2622:
              handler = 7453;
              r39.hostMissingCount = r38;
            case 2628:
              handler = 7453;
              r38 = r1[3];
              r38 = r38[8];
              r38 = r38.permissions;
              if (r38 === r33) { block = 2711; continue; }
              r38 = r1[3];
              r40 = r1[4];
              r39 = r38[3];
              r39 = r39.session;
              r40 = r40.p.p.p.p;
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[25];
              r40 = Reflect.apply(r41, r33, [r40]);
              r40 = r40.sanitizePermissions;
              r38 = r38[8];
              r38 = r38.permissions;
              r38 = Reflect.apply(r40, r33, [r38]);
              r39.permissions = r38;
            case 2711:
              handler = 7453;
              r38 = r1[3];
              r38 = r38[8];
              r38 = r38.instanceId;
              r39 = r30;
              if (!(typeof r38 === "string")) { block = 2757; continue; }
              r38 = r1[3];
              r38 = r38[8];
              r40 = r38.instanceId;
              r38 = r40.trim;
              r39 = Reflect.apply(r38, r40, []);
            case 2757:
              handler = 7453;
              r38 = r1[3];
              r38[20] = r39;
              r39 = r38[20];
              if (!r39) { block = 6437; continue; }
              r39 = r38[20];
              r38 = r38[3];
              r38 = r38.session;
              r38 = r38.instanceId;
              if (r39 === r38) { block = 6437; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r40 = r38[0];
              r42 = r40.deviceId;
              r41 = r38[20];
              r40 = H.globalValue("HermesInternal");
              r40 = r40.concat;
              r40 = Reflect.apply(r40, r30, [r42, r11, r41]);
              r38[21] = r40;
              r39 = r39.p.p.p;
              r39 = r39[13];
              r39 = r39.current;
              r38 = r38[21];
              r38 = r39[r38];
              if (r38) { block = 6437; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p;
              r39 = r39[13];
              r39 = r39.current;
              r38 = r38[21];
              r39[r38] = r13;
              r38 = r1[3];
              r39 = r1[4];
              r1[6] = r37;
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[26];
              r39 = Reflect.apply(r40, r33, [r39]);
              r40 = r39.requestIdentitySync;
              r39 = r38[3];
              r38 = r38[3];
              r38 = r38.session;
              r39 = recovery.bounded(r40.bind(r33, r39, r38));
              r1[7] = r12;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 2984:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 3062:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 3071:
              handler = 7453;
              if (r3 === r5) { block = 3421; continue; }
              if (r3 === r4) { block = 3343; continue; }
              r40 = r1[3];
              r38 = r1[4];
              r40[8] = r0;
              r41 = H.globalValue("performance");
              r39 = r41.now;
              r41 = Reflect.apply(r39, r41, []);
              r39 = r40[6];
              r39 = r41 - r39;
              r40[9] = r39;
              r38 = r38.p.p;
              r38 = r38[0];
              if (r38) { block = 3265; continue; }
              r38 = r1[4];
              r38 = r38.p.p.p.p;
              r38 = r38[4];
              r38 = r38.AppState;
              r38 = r38.currentState;
              if (!(r38 === r28)) { block = 3265; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r41 = r39[0];
              r40 = r39[1];
              r40 = r40[12];
              r40 = Reflect.apply(r41, r33, [r40]);
              r43 = r40.recordDeviceRoundTrip;
              r42 = r38[3];
              r40 = r38[0];
              r41 = r40.deviceId;
              r40 = r38[9];
              r40 = Reflect.apply(r43, r33, [r42, r41, r40]);
              r39 = r39[7];
              r38 = r38[3];
              r39 = recovery.bounded(r39.bind(r33, r38));
              r1[7] = r14;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 3265:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 3343:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 3421:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 3430:
              handler = 7453;
              if (r3 === r5) { block = 3742; continue; }
              if (r3 === r4) { block = 3664; continue; }
              r38 = r1[4];
              r39 = r38.p.p;
              r39 = r39[0];
              if (r39) { block = 3586; continue; }
              r38 = r38.p.p.p.p;
              r38 = r38[4];
              r38 = r38.AppState;
              r38 = r38.currentState;
              if (!(r38 === r28)) { block = 3586; continue; }
              r41 = r1[3];
              r39 = H.globalValue("performance");
              r38 = r39.now;
              r38 = Reflect.apply(r38, r39, []);
              r41[6] = r38;
              r39 = r41[3];
              r38 = r39.connectionChannel;
              r38 = Reflect.apply(r38, r39, []);
              r38 = r38 !== r16;
              r41[7] = r38;
              r40 = r41[3];
              r39 = recovery.status(r40, {suppressCloudflareFallback: r41[7]});
              r1[7] = r15;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 3586:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 3664:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 3742:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 3751:
              handler = 7453;
              if (r3 === r5) { block = 3840; continue; }
              if (!(r3 === r4)) { block = 5477; continue; }
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 3840:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 3849:
              handler = 7453;
              if (r3 === r5) { block = 3938; continue; }
              if (!(r3 === r4)) { block = 5477; continue; }
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 3938:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 3947:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r1[5];
              r6 = r40;
              r1[6] = r5;
              r38[36] = r40;
              // A live chat can outlast a failed status request. Never mask
              // revocation, expiry or an authentication error with prior traffic.
              if (recovery.canIgnoreMiss(r38[3], r40)) {
                r39.p.p.p[6].current[r38[0].deviceId] = 0;
                block = 3586; continue;
              }
              r39 = r39.p.p.p;
              r39 = r39[6];
              r39 = r39.current;
              r38 = r38[0];
              r38 = r38.deviceId;
              r40 = r39[r38];
              if (r40) { block = 4001; continue; }
              r40 = 0;
            case 4001:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r40 + r5;
              r38[26] = r40;
              r39 = r39.p.p.p;
              r39 = r39[6];
              r41 = r39.current;
              r39 = r38[0];
              r40 = r39.deviceId;
              r39 = r38[26];
              r41[r40] = r39;
              r38 = r38[36];
              r40 = r38 == r32;
              r39 = void 0;
              if (r40) { block = 4065; continue; }
              r39 = r38.code;
            case 4065:
              handler = 7453;
              r38 = r1[3];
              r38[27] = r39;
              r39 = r38[27];
              if (r39 === r18) { block = 4092; continue; }
              r40 = r38[27];
              r39 = r30;
              if (!(r40 === r17)) { block = 4096; continue; }
            case 4092:
              handler = 7453;
              r39 = r38[27];
            case 4096:
              handler = 7453;
              r38[28] = r39;
              if (!r39 && r1[4].p.p.p.p[4].AppState.currentState === 'active') {
                recovery.recover(r38[3], r38[26]);
              }
              r39 = r38[28];
              if (!r39) { block = 4263; continue; }
              r38 = r38[0];
              r38 = r38.session;
              r38 = r38.credentialRevokedAt;
              if (r38) { block = 4263; continue; }
              r38 = r1[3];
              r39 = r38[0];
              r40 = r39.session;
              r41 = H.globalValue("Date");
              r39 = r41.now;
              r39 = Reflect.apply(r39, r41, []);
              r40.credentialRevokedAt = r39;
              r39 = r38[0];
              r40 = r39.session;
              r38 = r38[28];
              r39 = r19;
              if (!(r38 === r18)) { block = 4188; continue; }
              r39 = r20;
            case 4188:
              handler = 7453;
              r41 = r1[3];
              r38 = r1[4];
              r40.credentialRevokedReason = r39;
              r38 = r38.p.p.p.p;
              r39 = r38[0];
              r38 = r38[1];
              r38 = r38[16];
              r38 = Reflect.apply(r39, r33, [r38]);
              r40 = r38.updateDevice;
              r38 = r41[0];
              r39 = r38.deviceId;
              r38 = {session: null};
              r41 = r41[0];
              r41 = r41.session;
              r38.session = r41;
              r38 = Reflect.apply(r40, r33, [r39, r38]);
            case 4263:
              handler = 7453;
              r40 = r1[3];
              r38 = r1[4];
              r41 = H.globalValue("Boolean");
              r39 = r40[0];
              r39 = r39.session;
              r39 = r39.credentialRevokedAt;
              r39 = Reflect.apply(r41, r33, [r39]);
              r40[29] = r39;
              r38 = r38.p.p;
              r38 = r38[0];
              if (r38) { block = 6906; continue; }
              r38 = r1[4];
              r38 = r38.p.p.p.p;
              r38 = r38[4];
              r38 = r38.AppState;
              r38 = r38.currentState;
              if (!(r38 === r28)) { block = 6906; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p;
              r39 = r39[3];
              r39 = r39.current;
              r38 = r38[0];
              r38 = r38.deviceId;
              r40 = r39[r38];
              if (r40) { block = 4391; continue; }
              r38 = r1[3];
              r40 = r38[4];
            case 4391:
              handler = 7453;
              if (r40) { block = 4429; continue; }
              r38 = r1[4];
              r38 = r38.p.p.p.p;
              r39 = r38[0];
              r38 = r38[1];
              r38 = r38[9];
              r38 = Reflect.apply(r39, r33, [r38]);
              r38 = r38.emptyDeviceSnapshot;
              r40 = Reflect.apply(r38, r33, []);
            case 4429:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r38[30] = r40;
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[8];
              r39 = Reflect.apply(r40, r33, [r39]);
              r41 = r39.nextDeviceOnline;
              r39 = r38[30];
              r40 = r39.online;
              r39 = r38[26];
              r39 = Reflect.apply(r41, r33, [r40, r39]);
              r38[31] = r39;
              r38 = r38[29];
              r39 = false;
              if (r38) { block = 4509; continue; }
              r38 = r1[3];
              r39 = r38[31];
            case 4509:
              handler = 7453;
              r38 = r1[3];
              r38[32] = r39;
              r39 = r38[31];
              if (!(r39 === r31)) { block = 4593; continue; }
              r38 = r38[30];
              r38 = r38.online;
              if (r38 === r31) { block = 4593; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[28];
              r39 = Reflect.apply(r40, r33, [r39]);
              r39 = r39.getSessionStore;
              r38 = r38[3];
              r39 = Reflect.apply(r39, r33, [r38]);
              r38 = r39.suspend;
              r38 = Reflect.apply(r38, r39, []);
            case 4593:
              handler = 7453;
              r38 = r1[3];
              r39 = r38[31];
              if (!(r39 === r31)) { block = 4721; continue; }
              r38 = r38[30];
              r38 = r38.online;
              if (r38 === r31) { block = 4721; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r39 = r39[6];
              r38 = r38[3];
              r38 = r38.session;
              r38 = Reflect.apply(r39, r33, [r38]);
              if (!r38) { block = 4721; continue; }
              r41 = r1[3];
              r38 = r1[4];
              r38 = r38.p.p.p.p;
              r39 = r38[0];
              r38 = r38[1];
              r38 = r38[16];
              r38 = Reflect.apply(r39, r33, [r38]);
              r40 = r38.updateDevice;
              r38 = r41[0];
              r39 = r38.deviceId;
              r38 = {session: null};
              r41 = r41[3];
              r41 = r41.session;
              r38.session = r41;
              r38 = Reflect.apply(r40, r33, [r39, r38]);
            case 4721:
              handler = 7453;
              r38 = r1[3];
              r39 = r38[29];
              if (!r39) { block = 4782; continue; }
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[28];
              r39 = Reflect.apply(r40, r33, [r39]);
              r39 = r39.getSessionStore;
              r38 = r38[3];
              r39 = Reflect.apply(r39, r33, [r38]);
              r38 = r39.suspend;
              r38 = Reflect.apply(r38, r39, []);
            case 4782:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p;
              r40 = r39[4];
              r39 = r38[0];
              r39 = r39.deviceId;
              r38 = make39332(r38);
              r38 = Reflect.apply(r40, r33, [r39, r38]);
              block = 6906; continue;
            case 4823:
              handler = 7453;
              r39 = r1[3];
              r40 = r1[4];
              r38 = r1[5];
              r6 = r38;
              r1[6] = r34;
              r41 = r40.p;
              r41 = r41[8];
              r41 = Reflect.apply(r41, r33, []);
              r40 = r40.p.p;
              r42 = r40[3];
              r41 = r42.delete;
              r40 = r39[0];
              r40 = r40.deviceId;
              r40 = Reflect.apply(r41, r42, [r40]);
              r39 = r39[1];
              r39 = Reflect.apply(r39, r33, []);
              throw r38;
            case 4891:
              handler = 7453;
              if (r3 === r5) { block = 5893; continue; }
              if (r3 === r4) { block = 5874; continue; }
              r38 = r1[4];
              r1[6] = r5;
              r39 = r38.p.p;
              r39 = r39[0];
              if (r39) { block = 5796; continue; }
              r38 = r38.p.p.p.p;
              r38 = r38[4];
              r38 = r38.AppState;
              r38 = r38.currentState;
              if (!(r38 === r28)) { block = 5796; continue; }
              r38 = r1[3];
              r38 = r38[0];
              r38 = r38.session;
              r38 = r38.credentialRevokedAt;
              if (r38) { block = 5639; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p;
              r41 = r39[2];
              r40 = r41.get;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38[3] = r39;
              r38 = r38[3];
              if (r38) { block = 5103; continue; }
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 5103:
              handler = 7453;
              r39 = r1[3];
              r38 = r1[4];
              r38 = r38.p.p.p;
              r38 = r38[3];
              r40 = r38.current;
              r38 = r39[0];
              r38 = r38.deviceId;
              r38 = r40[r38];
              r39[4] = r38;
              r38 = r1[3];
              r39 = r1[4];
              r1[6] = r4;
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[10];
              r39 = Reflect.apply(r40, r33, [r39]);
              r39 = r39.currentNetworkStress;
              r39 = Reflect.apply(r39, r33, []);
              r39 = r39 !== r21;
              r38[5] = r39;
              r39 = r38[4];
              r40 = r39 == r32;
              r38 = void 0;
              if (r40) { block = 5211; continue; }
              r38 = r39.online;
            case 5211:
              handler = 7453;
              if (!(r38 === r31)) { block = 5352; continue; }
              r39 = r1[3];
              r40 = r1[4];
              r38 = r40.p.p.p.p;
              r42 = r38[0];
              r41 = r38[1];
              r41 = r41[11];
              r41 = Reflect.apply(r42, r33, [r41]);
              r42 = r41.takeOfflineDiscovery;
              r40 = r40.p.p.p;
              r40 = r40[12];
              r48 = r40.current;
              r39 = r39[0];
              r47 = r39.deviceId;
              r43 = H.globalValue("Date");
              r39 = r43.now;
              r46 = Reflect.apply(r39, r43, []);
              r45 = r38[14];
              r49 = void 0;
              r38 = Reflect.apply(r42, r49, [r48, r47, r46, r45]);
              if (!r38) { block = 5477; continue; }
              r38 = r1[3];
              r39 = r38[3];
              r39 = recovery.bounded(r39.discoverLan.bind(r39, r31));
              r1[7] = r22;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 5352:
              handler = 7453;
              r38 = r1[3];
              r39 = r38[5];
              if (!r39) { block = 5477; continue; }
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[8];
              r39 = Reflect.apply(r40, r33, [r39]);
              r40 = r39.isInternalDirectChannel;
              r41 = r38[3];
              r39 = r41.connectionChannel;
              r39 = Reflect.apply(r39, r41, []);
              r41 = r38[3];
              r38 = r41.base;
              r38 = Reflect.apply(r38, r41, [r30]);
              r38 = Reflect.apply(r40, r33, [r39, r38]);
              if (r38) { block = 5477; continue; }
              r38 = r1[3];
              r39 = r38[3];
              r39 = recovery.bounded(r39.discoverLan.bind(r39, r31));
              r1[7] = r23;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 5477:
              handler = 7453;
              r38 = r1[4];
              r39 = r38.p.p;
              r39 = r39[0];
              if (r39) { block = 5561; continue; }
              r38 = r38.p.p.p.p;
              r38 = r38[4];
              r38 = r38.AppState;
              r38 = r38.currentState;
              if (!(r38 === r28)) { block = 5561; continue; }
              r38 = r1[3];
              r39 = r38[3];
              r39 = recovery.bounded(r39.refreshRelayInfo.bind(r39));
              r1[7] = r24;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 5561:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 5639:
              handler = 7453;
              r38 = r1[4];
              r39 = r38.p.p;
              r39 = r39[0];
              if (r39) { block = 5718; continue; }
              r38 = r38.p.p.p.p;
              r38 = r38[4];
              r38 = r38.AppState;
              r38 = r38.currentState;
              if (!(r38 === r28)) { block = 5718; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r38[2] = r31;
              r39 = r39.p.p.p;
              r40 = r39[4];
              r39 = r38[0];
              r39 = r39.deviceId;
              r38 = make39327(r38);
              r38 = Reflect.apply(r40, r33, [r39, r38]);
            case 5718:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 5796:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 5874:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 5893:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 5902:
              handler = 7453;
              if (r3 === r5) { block = 5948; continue; }
              if (r3 === r4) { block = 5929; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 5929:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 5948:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 5957:
              handler = 7453;
              if (r3 === r5) { block = 6287; continue; }
              if (r3 === r4) { block = 6268; continue; }
              r1[4] = r27;
              r38 = H.scope(r26);
              r1[3] = r38;
              r40 = r1[0];
              r38[0] = r40;
              r38[1] = r33;
              r38[2] = r33;
              r38[3] = r33;
              r38[4] = r33;
              r38[5] = r33;
              r38[6] = r33;
              r38[7] = r33;
              r38[8] = r33;
              r38[9] = r33;
              r38[10] = r33;
              r38[11] = r33;
              r38[12] = r33;
              r38[13] = r33;
              r38[14] = r33;
              r38[15] = r33;
              r38[16] = r33;
              r38[17] = r33;
              r38[18] = r33;
              r38[19] = r33;
              r38[20] = r33;
              r38[21] = r33;
              r38[22] = r33;
              r38[23] = r33;
              r38[24] = r33;
              r38[25] = r33;
              r38[26] = r33;
              r38[27] = r33;
              r38[28] = r33;
              r38[29] = r33;
              r38[30] = r33;
              r38[31] = r33;
              r38[32] = r33;
              r38[33] = r33;
              r38[34] = r33;
              r38[35] = r33;
              r42 = r25[3];
              r41 = r42.get;
              r39 = r40.deviceId;
              r39 = Reflect.apply(r41, r42, [r39]);
              if (r39) { block = 6241; continue; }
              r42 = r25[3];
              r41 = r42.set;
              r40 = r40.deviceId;
              r44 = H.globalValue("Promise");
              r43 = void 0;
              r48 = make39326(r38);
              r49 = r43;
              r38 = Reflect.construct(r44, [r48]);
              r38 = H.isObject(r38) ? r38 : r43;
              r38 = Reflect.apply(r41, r42, [r40, r38]);
              r38 = r27.p;
              r38 = r38[7];
              r40 = Reflect.apply(r38, r33, []);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r40;
              return r38;
            case 6241:
              handler = 7453;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 6268:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 6287:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 6296:
              handler = 7453;
              if (r3 === r5) { block = 7444; continue; }
              if (r3 === r4) { block = 7332; continue; }
              r39 = r1[3];
              r38 = r1[4];
              r39[22] = r0;
              r39 = r38.p.p;
              r39 = r39[0];
              if (r39) { block = 6399; continue; }
              r38 = r38.p.p.p.p;
              r38 = r38[4];
              r38 = r38.AppState;
              r38 = r38.currentState;
              if (!(r38 === r28)) { block = 6399; continue; }
              r38 = r1[3];
              r39 = r38[22];
              if (!r39) { block = 6399; continue; }
              r41 = H.globalValue("Object");
              r40 = r41.assign;
              r39 = r38[3];
              r39 = r39.session;
              r38 = r38[22];
              r38 = Reflect.apply(r40, r41, [r39, r38]);
            case 6399:
              handler = 7453;
              r1[6] = r7;
            case 6403:
              handler = 7453;
              r1[6] = r4;
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p;
              r39 = r39[13];
              r39 = r39.current;
              r38 = r38[21];
              r38 = delete r39[r38];
            case 6437:
              handler = 7453;
              r38 = r1[3];
              r38 = r38[8];
              r38 = r38.name;
              r40 = r30;
              if (!(typeof r38 === "string")) { block = 6483; continue; }
              r38 = r1[3];
              r38 = r38[8];
              r39 = r38.name;
              r38 = r39.trim;
              r40 = Reflect.apply(r38, r39, []);
            case 6483:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r38[23] = r40;
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[16];
              r39 = Reflect.apply(r40, r33, [r39]);
              r42 = r39.updateDevice;
              r39 = r38[0];
              r41 = r39.deviceId;
              r40 = {session: null};
              r39 = r38[3];
              r39 = r39.session;
              r40.session = r39;
              r38 = r38[23];
              if (r38) { block = 6561; continue; }
              r43 = {};
              block = 6582; continue;
            case 6561:
              handler = 7453;
              r39 = r1[3];
              r38 = {hostName: null};
              r39 = r39[23];
              r38.hostName = r39;
              r43 = r38;
            case 6582:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r48 = r40;
              r47 = r43;
              r43 = H.spread(r48, r47);
              r40 = Reflect.apply(r42, r33, [r41, r40]);
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[27];
              r39 = Reflect.apply(r40, r33, [r39]);
              r41 = r39.platformLabel;
              r38 = r38[8];
              r40 = r38.platform;
              if (r40) { block = 6660; continue; }
              r38 = r1[3];
              r38 = r38[8];
              r40 = r38.os;
            case 6660:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r40 = Reflect.apply(r41, r33, [r40]);
              r38[24] = r40;
              r39 = r39.p.p.p;
              r39 = r39[6];
              r40 = r39.current;
              r39 = r38[0];
              r39 = r39.deviceId;
              r40[r39] = r34;
              r39 = r38[4];
              r40 = r39 == r32;
              r38 = void 0;
              if (r40) { block = 6722; continue; }
              r38 = r39.online;
            case 6722:
              handler = 7453;
              if (!(r38 === r31)) { block = 6780; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p.p;
              r40 = r39[0];
              r39 = r39[1];
              r39 = r39[28];
              r39 = Reflect.apply(r40, r33, [r39]);
              r39 = r39.getSessionStore;
              r38 = r38[3];
              r39 = Reflect.apply(r39, r33, [r38]);
              r38 = r39.resume;
              r38 = Reflect.apply(r38, r39, []);
            case 6780:
              handler = 7453;
              r38 = r1[3];
              r38 = r38[0];
              r38 = r38.session;
              r40 = r38.hostPlatform;
              if (r40) { block = 6816; continue; }
              r38 = r1[3];
              r38 = r38[8];
              r40 = r38.platform;
            case 6816:
              handler = 7453;
              if (r40) { block = 6833; continue; }
              r38 = r1[3];
              r38 = r38[8];
              r40 = r38.os;
            case 6833:
              handler = 7453;
              if (r40) { block = 6862; continue; }
              r38 = r1[3];
              r39 = r38[4];
              r41 = r39 == r32;
              r38 = void 0;
              if (r41) { block = 6859; continue; }
              r38 = r39.hostPlatform;
            case 6859:
              handler = 7453;
              r40 = r38;
            case 6862:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r38[25] = r40;
              r39 = r39.p.p.p;
              r40 = r39[4];
              r39 = r38[0];
              r39 = r39.deviceId;
              r38 = make39331(r38);
              r38 = Reflect.apply(r40, r33, [r39, r38]);
              r1[6] = r5;
            case 6906:
              handler = 7453;
              r41 = r1[4];
              r38 = r41.p.p;
              r38 = r38[0];
              if (r38) { block = 6981; continue; }
              r38 = r1[3];
              r40 = r38[3];
              r39 = r40.rankOutdoorRoutes;
              r41 = r41.p.p.p;
              r41 = r41[3];
              r41 = r41.current;
              r38 = r38[0];
              r38 = r38.deviceId;
              r41 = r41[r38];
              r42 = r41 == r32;
              r38 = void 0;
              if (r42) { block = 6976; continue; }
              r38 = r41.online;
            case 6976:
              handler = 7453;
              r38 = Reflect.apply(r39, r40, [r38]);
            case 6981:
              handler = 7453;
              r39 = r1[4];
              r38 = r39.p.p;
              r38 = r38[0];
              if (r38) { block = 7254; continue; }
              r38 = r1[3];
              r39 = r39.p.p.p;
              r39 = r39[3];
              r39 = r39.current;
              r38 = r38[0];
              r38 = r38.deviceId;
              r38 = r39[r38];
              if (!r38) { block = 7254; continue; }
              r38 = r1[3];
              r39 = r1[4];
              r40 = r38[3];
              r40 = r40.session;
              r40 = r40.connectionLatencyMs;
              r38[33] = r40;
              r40 = r38[3];
              r40 = r40.session;
              r40 = r40.connectionChannel;
              r38[34] = r40;
              r39 = r39.p.p.p;
              r39 = r39[7];
              r41 = r39.current;
              r40 = r41.get;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38[35] = r39;
              r38 = r38[35];
              if (!r38) { block = 7167; continue; }
              r38 = r1[3];
              r39 = r38[35];
              r39 = r39.latency;
              r38 = r38[33];
              if (!(r39 === r38)) { block = 7167; continue; }
              r38 = r1[3];
              r39 = r38[35];
              r39 = r39.channel;
              r38 = r38[34];
              if (r39 === r38) { block = 7254; continue; }
            case 7167:
              handler = 7453;
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p;
              r40 = r39[7];
              r43 = r40.current;
              r42 = r43.set;
              r40 = r38[0];
              r41 = r40.deviceId;
              r40 = {latency: null, channel: null};
              r44 = r38[33];
              r40.latency = r44;
              r44 = r38[34];
              r40.channel = r44;
              r40 = Reflect.apply(r42, r43, [r41, r40]);
              r40 = r39[4];
              r38 = r38[0];
              r39 = r38.deviceId;
              r38 = make39333(r33);
              r38 = Reflect.apply(r40, r33, [r39, r38]);
            case 7254:
              handler = 7453;
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: void 0, done: true};
              return r38;
            case 7332:
              handler = 7453;
              r1[6] = r4;
              r38 = r1[3];
              r39 = r1[4];
              r39 = r39.p.p.p;
              r39 = r39[13];
              r39 = r39.current;
              r38 = r38[21];
              r38 = delete r39[r38];
              r1[6] = r34;
              r38 = r1[3];
              r39 = r1[4];
              r40 = r39.p;
              r40 = r40[8];
              r40 = Reflect.apply(r40, r33, []);
              r39 = r39.p.p;
              r41 = r39[3];
              r40 = r41.delete;
              r39 = r38[0];
              r39 = r39.deviceId;
              r39 = Reflect.apply(r40, r41, [r39]);
              r38 = r38[1];
              r38 = Reflect.apply(r38, r33, []);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r38 = {value: null, done: true};
              r38.value = r0;
              return r38;
            case 7444:
              handler = 7453;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 7453:
              handler = -1;
              r38 = caught;
              r6 = r38;
              r1[5] = r38;
              r38 = r1[6];
              if (r34 === r38) { block = 7518; continue; }
              if (r5 === r38) { block = 7509; continue; }
              if (r4 === r38) { block = 7500; continue; }
              if (r7 === r38) { block = 7491; continue; }
              r1[7] = r35;
              block = 146; continue;
            case 7491:
              handler = -1;
              r1[7] = r36;
              block = 146; continue;
            case 7500:
              handler = -1;
              r1[7] = r37;
              block = 146; continue;
            case 7509:
              handler = -1;
              r1[7] = r7;
              block = 146; continue;
            case 7518:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 7527:
              handler = -1;
              if (r3 === r5) { block = 7559; continue; }
              if (r3 === r4) { block = 7547; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 7547:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 7559:
              handler = -1;
              throw r0;
            case 7561:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r48 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r48);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39325
  function make39325(env) {
    return H.capture(function fn39325(arg1) {
      const value = env[6];
      const get_push = value.push;
      Reflect.apply(get_push, value, [arg1]);
      return void 0;
    }, env);
  }

  // F39326
  function make39326(env) {
    return H.capture(function fn39326(arg1) {
      env[1] = arg1;
      return void 0;
    }, env);
  }

  // F39327
  function make39327(env) {
    return H.capture(function fn39327(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            if (!r2) { block = 26; continue; }
            r4 = r2.online;
            r0 = r3[2];
            r1 = r2;
            if (r4 === r0) { block = 89; continue; }
          case 26:
            r4 = r2;
            if (r2) { block = 64; continue; }
            r2 = env.p;
            r5 = r2[0];
            r2 = r2[1];
            r2 = r2[9];
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.emptyDeviceSnapshot;
            r4 = Reflect.apply(r2, r0, []);
          case 64:
            r2 = {};
            r7 = r2;
            r6 = r4;
            r4 = H.spread(r7, r6);
            r0 = r3[2];
            H.own(r2, "online", r0);
            r1 = r2;
          case 89:
            return r1;
        }
      }
    }, env);
  }

  // F39328 · sink
  function make39328(env) {
    return H.capture(function sink(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r5 = arg1;
      r4 = arg2;
      r3 = r2[3];
      r1 = r3.noteProbeSample;
      r1 = Reflect.apply(r1, r3, [r5, r4]);
      r0 = void 0;
      r1 = "lan";
      r10 = void 0;
      if (!(!(r4 === r1))) {
        r1 = env.p;
        r6 = r1[0];
        r3 = r1[1];
        r3 = r3[8];
        r3 = Reflect.apply(r6, r0, [r3]);
        r6 = r3.sessionDirectKind;
        r3 = r2[3];
        r3 = r3.session;
        r7 = r1[0];
        r1 = r1[1];
        r1 = r1[13];
        r1 = Reflect.apply(r7, r0, [r1]);
        r1 = r1.forwardOriginOf;
        r10 = Reflect.apply(r6, r0, [r3, r1]);
      }
      r1 = env.p;
      r6 = r1[0];
      r3 = r1[1];
      r3 = r3[14];
      r3 = Reflect.apply(r6, r0, [r3]);
      r7 = r3.recordRouteLatencySample;
      r2 = r2[0];
      r6 = r2.deviceId;
      r3 = {channel: null};
      r3.channel = r4;
      if (!(r10)) {
        r8 = {};
      } else {
        r9 = {kind: null};
        r9.kind = r10;
        r8 = r9;
      }
      r14 = r3;
      r13 = r8;
      r8 = H.spread(r14, r13);
      r3 = Reflect.apply(r7, r0, [r6, r5, r3]);
      r6 = r1[0];
      r3 = r1[1];
      r3 = r3[7];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.recordNetworkSample;
      r2 = r2.deviceId;
      r6 = r1[0];
      r1 = r1[1];
      r1 = r1[15];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = r1.currentNetworkType;
      r11 = Reflect.apply(r1, r0, []);
      r15 = void 0;
      r14 = r2;
      r13 = r5;
      r12 = r4;
      r1 = Reflect.apply(r3, r15, [r14, r13, r12, r11]);
      return r0;
    }, env);
  }

  // F39329 · markLearned
  function make39329(env) {
    return H.capture(function markLearned(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_noteRouteLearnProbe = value4.noteRouteLearnProbe;
      const value5 = env[14];
      return get_noteRouteLearnProbe(arg1, value5);
    }, env);
  }

  // F39330
  function make39330(env) {
    return H.capture(function fn39330(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      if (r6) {
        r4 = r6.url;
        if (!(!(typeof r4 === "string"))) {
          r5 = r6.url;
          r4 = r5.trim;
          r4 = Reflect.apply(r4, r5, []);
          if (r4) {
            r5 = r6.transport;
            r4 = "public";
            if (!(r5 === r4)) {
              r5 = {url: null, name: null, transport: null};
              r7 = r6.url;
              r4 = r7.trim;
              r9 = Reflect.apply(r4, r7, []);
              r8 = r9.replace;
              r4 = "";
              r7 = new RegExp("\\/+$", "");
              r7 = Reflect.apply(r8, r9, [r7, r4]);
              r5.url = r7;
              r7 = r6.name;
              if (!(!(typeof r7 === "string"))) {
                r8 = r6.name;
                r7 = r8.trim;
                r8 = Reflect.apply(r7, r8, []);
                r7 = r8.slice;
                r0 = 80;
                r1 = 0;
                r4 = Reflect.apply(r7, r8, [r1, r0]);
              }
              r5.name = r4;
              r7 = r6.transport;
              r4 = "tcp";
              if (!(r7 === r4)) {
                r9 = r6.transport;
                r7 = "http";
                r8 = "mqtt";
                if (!(!(r9 === r8))) {
                  r7 = r8;
                }
                r4 = r7;
              }
              r5.transport = r4;
              r4 = [];
              r4[0] = r5;
              return r4;
            }
            r4 = env;
            r5 = env.p;
            r7 = r5[0];
            r5 = r5[1];
            r5 = r5[23];
            r2 = void 0;
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.parsePublicRoute;
            r4 = r4[8];
            r7 = r4.publicRelay;
            r3 = null;
            r3 = r7 == r3;
            r4 = void 0;
            if (!(r3)) {
              r4 = r7.capabilities;
            }
            r5 = Reflect.apply(r5, r2, [r6, r4]);
            if (!(r5)) {
              r4 = [];
            } else {
              r6 = {url: null, name: null, transport: "public"};
              r7 = r5.url;
              r6.url = r7;
              r5 = r5.name;
              r6.name = r5;
              r5 = [];
              r5[0] = r6;
              r4 = r5;
            }
            return r4;
          }
        }
      }
      r4 = [];
      return r4;
    }, env);
  }

  // F39331
  function make39331(env) {
    return H.capture(function fn39331(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r8 = r3;
            if (r8) { block = 41; continue; }
            r4 = env.p;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[9];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.emptyDeviceSnapshot;
            r8 = Reflect.apply(r4, r0, []);
          case 41:
            r5 = env;
            r7 = r5[23];
            if (r7) { block = 70; continue; }
            r0 = null;
            r0 = r3 == r0;
            r4 = void 0;
            if (r0) { block = 67; continue; }
            r4 = r3.name;
          case 67:
            r7 = r4;
          case 70:
            if (r7) { block = 96; continue; }
            r6 = r5[4];
            r0 = null;
            r0 = r6 == r0;
            r4 = void 0;
            if (r0) { block = 93; continue; }
            r4 = r6.name;
          case 93:
            r7 = r4;
          case 96:
            if (r7) { block = 109; continue; }
            r4 = r5[0];
            r7 = r4.hostName;
          case 109:
            if (r7) { block = 121; continue; }
            r4 = r5[0];
            r7 = r4.label;
          case 121:
            r4 = r5[24];
            r9 = [];
            r9[0] = r4;
            r4 = r5[8];
            r4 = r4.osVersion;
            r9[1] = r4;
            r6 = r9.filter;
            r4 = globalThis;
            r4 = H.globalValue("Boolean");
            r9 = Reflect.apply(r6, r9, [r4]);
            r6 = r9.join;
            r4 = " ";
            r6 = Reflect.apply(r6, r9, [r4]);
            if (r6) { block = 202; continue; }
            r0 = null;
            r0 = r3 == r0;
            r4 = void 0;
            if (r0) { block = 199; continue; }
            r4 = r3.os;
          case 199:
            r6 = r4;
          case 202:
            r4 = r8.online;
            r0 = true;
            if (!(r4 === r0)) { block = 259; continue; }
            r4 = r8.name;
            if (!(r4 === r7)) { block = 259; continue; }
            r4 = r8.os;
            if (!(r4 === r6)) { block = 259; continue; }
            r4 = r5[25];
            r1 = true;
            if (!r4) { block = 256; continue; }
            r9 = r8.hostPlatform;
            r4 = r5[25];
            r1 = r9 === r4;
          case 256:
            if (r1) { block = 325; continue; }
          case 259:
            r4 = {};
            r11 = r4;
            r10 = r8;
            r8 = H.spread(r11, r10);
            H.own(r4, "online", r0);
            H.own(r4, "name", r7);
            H.own(r4, "os", r6);
            r7 = r5[25];
            if (r7) { block = 300; continue; }
            r5 = {};
            block = 313; continue;
          case 300:
            r6 = {hostPlatform: null};
            r6.hostPlatform = r7;
            r5 = r6;
          case 313:
            r11 = r4;
            r10 = r5;
            r5 = H.spread(r11, r10);
            return r4;
          case 325:
            return r3;
        }
      }
    }, env);
  }

  // F39332
  function make39332(env) {
    return H.capture(function fn39332(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r0 = arg1;
      r2 = r0;
      if (!(r0)) {
        r2 = r1[30];
      }
      r3 = r1[29];
      if (!(r3)) {
        r4 = r2.online;
        r3 = r1[31];
        if (!(r4 === r3)) {
          r3 = {};
          r6 = r3;
          r5 = r2;
          r4 = H.spread(r6, r5);
          r4 = r1[31];
          H.own(r3, "online", r4);
          r0 = r3;
        }
        return r0;
      }
      r0 = {};
      r6 = r0;
      r5 = r2;
      r2 = H.spread(r6, r5);
      r1 = r1[32];
      H.own(r0, "online", r1);
      return r0;
    }, env);
  }

  // F39333
  function make39333(env) {
    return H.capture(function fn39333(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r0 = r2;
      if (r0) {
        r1 = {};
        r4 = r1;
        r3 = r2;
        r2 = H.spread(r4, r3);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2453(void 0);
};

// Metro 2579 · startSendMonitor
module.exports = function(H) {
  // F2580
  function make2580(env) {
    return H.capture(function module2579(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.startSendMonitor = make17525(scope);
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
      return void 0;
    }, env);
  }

  // F17525 · startSendMonitor
  function make17525(env) {
    return H.capture(function startSendMonitor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r3;
      r3 = r2[3];
      r3 = r3.AppState;
      r4 = r3.currentState;
      r3 = "active";
      if (!(!(r4 === r3))) {
        r2 = r2[2];
        r2 = r2.default;
        r0 = void 0;
        r1 = make27910(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27910
  function make27910(env) {
    return H.capture(function fn27910() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[3] = 0;
      return H.generator(make34536(scope));
    }, env);
  }

  // F34536 · ?anon_0_
  function make34536(env) {
    return H.capture(function fn34536() {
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
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 675; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = r9.p;
              if (r12 === r7) { block = 641; continue; }
            case 53:
              handler = 606;
              r2 = r4;
              r1[0] = r4;
              r12 = r1[1];
              if (r11 === r12) { block = 145; continue; }
              if (r5 === r12) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[3] = r11;
              block = 126; continue;
            case 86:
              handler = 606;
              r1[3] = r11;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 109:
              handler = 606;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 118:
              handler = 606;
              r6 = r1[2];
              r1[3] = r11;
            case 126:
              handler = 606;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 145:
              handler = 606;
              if (r3 === r5) { block = 597; continue; }
              if (r3 === r4) { block = 578; continue; }
              r1[3] = r5;
              r15 = r8[0];
              r14 = r8[1];
              r12 = r14[3];
              r12 = Reflect.apply(r15, r10, [r12]);
              r13 = r12.addNativeMonitorSession;
              r12 = {baseUrls: null, cookie: null, token: null, instanceId: null, scopeId: null};
              r16 = r9[0];
              r17 = r16.connectionBases;
              r17 = Reflect.apply(r17, r16, []);
              r12.baseUrls = r17;
              r17 = r16.session;
              r17 = r17.cookie;
              r12.cookie = r17;
              r17 = r16.session;
              r17 = r17.token;
              r12.token = r17;
              r17 = r16.session;
              r17 = r17.instanceId;
              r12.instanceId = r17;
              r17 = r14[4];
              r17 = Reflect.apply(r15, r10, [r17]);
              r18 = r17.sessionDeviceId;
              r17 = r16.session;
              r17 = Reflect.apply(r18, r10, [r17]);
              r12.scopeId = r17;
              r17 = r16.session;
              r17 = r17.deviceId;
              if (r17) { block = 304; continue; }
              r17 = {};
              block = 327; continue;
            case 304:
              handler = 606;
              r18 = {deviceId: null};
              r19 = r16.session;
              r19 = r19.deviceId;
              r18.deviceId = r19;
              r17 = r18;
            case 327:
              handler = 606;
              r21 = r12;
              r20 = r17;
              r17 = H.spread(r21, r20);
              r17 = r14[5];
              r17 = Reflect.apply(r15, r10, [r17]);
              r18 = r17.tunnelMonitorFields;
              r17 = r16.session;
              r20 = Reflect.apply(r18, r10, [r17]);
              r21 = r12;
              r17 = H.spread(r21, r20);
              r17 = r14[6];
              r17 = Reflect.apply(r15, r10, [r17]);
              r18 = r17.p2pMonitorFields;
              r17 = r16.session;
              r20 = Reflect.apply(r18, r10, [r17]);
              r21 = r12;
              r17 = H.spread(r21, r20);
              r14 = r14[7];
              r14 = Reflect.apply(r15, r10, [r14]);
              r14 = r14.nativeTaskNotificationPreferences;
              r14 = Reflect.apply(r14, r10, []);
              H.own(r12, "notificationPreferences", r14);
              r14 = r16.session;
              r14 = r14.proto;
              if (!(r14 === r4)) { block = 469; continue; }
              r14 = r16.session;
              r14 = r14.keyId;
              if (!r14) { block = 469; continue; }
              r14 = r16.session;
              r14 = r14.deviceKey;
              if (r14) { block = 473; continue; }
            case 469:
              handler = 606;
              r14 = {};
              block = 536; continue;
            case 473:
              handler = 606;
              r15 = {keyId: null, deviceKey: null, clockSkewMs: null};
              r17 = r16.session;
              r17 = r17.keyId;
              r15.keyId = r17;
              r17 = r16.session;
              r17 = r17.deviceKey;
              r15.deviceKey = r17;
              r16 = r16.session;
              r16 = r16.clockSkewMs;
              if (r16) { block = 529; continue; }
              r16 = 0;
            case 529:
              handler = 606;
              r15.clockSkewMs = r16;
              r14 = r15;
            case 536:
              handler = 606;
              r21 = r12;
              r20 = r14;
              r14 = H.spread(r21, r20);
              r13 = Reflect.apply(r13, r10, [r12]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 578:
              handler = 606;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 597:
              handler = 606;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 606:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 632; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 632:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 641:
              handler = -1;
              if (r3 === r5) { block = 673; continue; }
              if (r3 === r4) { block = 661; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 661:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 673:
              handler = -1;
              throw r0;
            case 675:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  return make2580(void 0);
};

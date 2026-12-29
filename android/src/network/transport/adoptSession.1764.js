// Metro 1764 · adoptSession
module.exports = function(H) {
  // F1765
  function make1765(env) {
    return H.capture(function module1764(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.adoptSession = make12191(void 0);
      exports.publishRoute = make12190(scope);
      return void 0;
    }, env);
  }

  // F12190 · publishRoute
  function make12190(env) {
    return H.capture(function publishRoute(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = arguments[3];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = false;
      }
      r3 = env;
      r4 = arg1;
      r7 = arg2;
      r0 = 0;
      r4.consecutiveRouteFailures = r0;
      r5 = r3[0];
      r3 = r3[1];
      r8 = r3[0];
      r8 = Reflect.apply(r5, r1, [r8]);
      r10 = r8.noteRouteProven;
      r9 = r7.url;
      r8 = r3[1];
      r8 = Reflect.apply(r5, r1, [r8]);
      r11 = r8.sessionDeviceId;
      r8 = r4.session;
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      if (!(r6)) {
        r3 = r3[2];
        r3 = Reflect.apply(r5, r1, [r3]);
        r5 = r3.budgetOf;
        r3 = r7.channel;
        r5 = Reflect.apply(r5, r1, [r3]);
        r3 = "tunnel";
        if (!(!(r5 === r3))) {
          r5 = r4.timebase;
          r3 = r5.tunnelBaseline;
          r3 = Reflect.apply(r3, r5, []);
          r2 = null;
          if (!(!(r3 === r2))) {
            r6 = arg3;
            r3 = globalThis;
            r8 = H.globalValue("Date");
            r5 = r8.now;
            r5 = Reflect.apply(r5, r8, []);
            r6 = r5 - r6;
            r5 = H.globalValue("Number");
            r3 = r5.isFinite;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (r3) {
              if (!(!(r6 > r0))) {
                r5 = r4.timebase;
                r3 = r5.noteTunnelConnect;
                r3 = Reflect.apply(r3, r5, [r6]);
              }
            }
          }
        }
      }
      r5 = r4.notifiedRoute;
      r9 = r7.channel;
      r8 = r7.url;
      r6 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r12 = "|";
      r11 = "";
      r3 = Reflect.apply(r3, r11, [r9, r12, r8]);
      r10 = r7.channel;
      r9 = r7.url;
      r8 = H.globalValue("HermesInternal");
      r8 = r8.concat;
      r8 = Reflect.apply(r8, r11, [r10, r12, r9]);
      r4.notifiedRoute = r8;
      r9 = r4.session;
      r8 = r7.url;
      r9.baseUrl = r8;
      r9 = r4.session;
      r8 = r7.channel;
      r9.connectionChannel = r8;
      r8 = r4.session;
      r9 = H.globalValue("Date");
      r6 = r9.now;
      r6 = Reflect.apply(r6, r9, []);
      r8.connectionCheckedAt = r6;
      r6 = r4.session;
      r8 = r7.transport;
      r7 = "mqtt";
      r2 = r8 === r7;
      r6.viaMqttRescue = r2;
      r7 = r4.onSessionChanged;
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r4.session;
        r6 = Reflect.apply(r7, r4, [r6]);
      }
      if (!(r5 === r3)) {
        r3 = r4.notifyRouteFollowers;
        r3 = Reflect.apply(r3, r4, []);
      }
      return r1;
    }, env);
  }

  // F12191 · adoptSession
  function make12191(env) {
    return H.capture(function adoptSession(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg2;
      if (r1) {
        r2 = arg1;
        r3 = r2.s;
        if (!(r1 === r3)) {
          r2.s = r1;
          r2.session = r1;
          r3 = r2.notifiedRoute;
          r7 = r1.connectionChannel;
          r0 = null;
          if (!(!(r7 == r0))) {
            r7 = "";
          }
          r6 = r1.baseUrl;
          if (!(!(r6 == r0))) {
            r6 = "";
          }
          r1 = globalThis;
          r1 = H.globalValue("HermesInternal");
          r5 = r1.concat;
          r4 = "|";
          r1 = "";
          r1 = Reflect.apply(r5, r1, [r7, r4, r6]);
          if (!(r3 === r1)) {
            r1 = r2.notifyRouteFollowers;
            r1 = Reflect.apply(r1, r2, []);
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1765(void 0);
};

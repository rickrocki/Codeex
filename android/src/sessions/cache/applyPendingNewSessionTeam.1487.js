// Metro 1487 · applyPendingNewSessionTeam
module.exports = function(H) {
  // F1488
  function make1488(env) {
    return H.capture(function module1487(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyPendingNewSessionTeam = make10680(scope);
      exports.clearPendingTeamForDevice = make10679(scope);
      exports.peekPendingNewSessionTeam = make10677(scope);
      exports.setPendingNewSessionTeam = make10676(scope);
      exports.takePendingNewSessionTeam = make10678(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F10676 · setPendingNewSessionTeam
  function make10676(env) {
    return H.capture(function setPendingNewSessionTeam(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg2;
      if (!(r6)) {
        r1 = void 0;
        return r1;
      }
      r2 = env;
      r7 = arg1;
      r5 = arg3;
      r4 = r2[2];
      r3 = r4.set;
      r8 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r8, r1, [r2]);
      r2 = r2.identitySegment;
      r7 = Reflect.apply(r2, r1, [r7]);
      r2 = "/";
      r2 = r7 + r2;
      r2 = r2 + r6;
      r0 = true;
      r0 = r5 === r0;
      r2 = Reflect.apply(r3, r4, [r2, r0]);
      return r1;
    }, env);
  }

  // F10677 · peekPendingNewSessionTeam
  function make10677(env) {
    return H.capture(function peekPendingNewSessionTeam(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg2;
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r5 = arg1;
      r3 = r1[2];
      r2 = r3.get;
      r6 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = r1.identitySegment;
      r5 = Reflect.apply(r1, r0, [r5]);
      r1 = "/";
      r1 = r5 + r1;
      r1 = r1 + r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F10678 · takePendingNewSessionTeam
  function make10678(env) {
    return H.capture(function takePendingNewSessionTeam(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg2;
      r0 = void 0;
      if (!(r3)) {
        return r0;
      }
      r1 = env;
      r4 = arg1;
      r5 = r1[0];
      r2 = r1[1];
      r2 = r2[0];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.identitySegment;
      r4 = Reflect.apply(r2, r0, [r4]);
      r2 = "/";
      r2 = r4 + r2;
      r4 = r2 + r3;
      r3 = r1[2];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1 === r0)) {
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F10679 · clearPendingTeamForDevice
  function make10679(env) {
    return H.capture(function clearPendingTeamForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = void 0;
              r4 = void 0;
              r2 = r5[0];
              r1 = r5[1];
              r1 = r1[0];
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.identitySegment;
              r1 = arg1;
              r2 = Reflect.apply(r2, r0, [r1]);
              r1 = "/";
              r3 = r2 + r1;
              r2 = r5[2];
              r1 = r2.keys;
              r10 = Reflect.apply(r1, r2, []);
              r6 = [];
              r9 = 0;
              r11 = r6;
              r1 = H.append(r11, r10, r9);
              r1 = r6;
              r2 = H.begin(r1);
            case 78:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 134; continue; }
              handler = 127;
              r4 = r7;
              r6 = r7.startsWith;
              r6 = Reflect.apply(r6, r7, [r3]);
              if (!r6) { block = 125; continue; }
              r8 = r5[2];
              r7 = r8.delete;
              r6 = r4;
              r6 = Reflect.apply(r7, r8, [r6]);
            case 125:
              handler = 127;
              block = 78; continue;
            case 127:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 134:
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

  // F10680 · applyPendingNewSessionTeam
  function make10680(env) {
    return H.capture(function applyPendingNewSessionTeam(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = H.scope(null);
      r4 = arg1;
      r6 = arg3;
      r2 = arg4;
      r1[0] = r2;
      r7 = r4.session;
      r0 = void 0;
      r2 = void 0;
      if (r6) {
        r3 = env;
        r8 = r3[0];
        r5 = r3[1];
        r5 = r5[0];
        r5 = Reflect.apply(r8, r0, [r5]);
        r5 = r5.identitySegment;
        r7 = Reflect.apply(r5, r0, [r7]);
        r5 = "/";
        r5 = r7 + r5;
        r7 = r5 + r6;
        r6 = r3[2];
        r3 = r6.get;
        r3 = Reflect.apply(r3, r6, [r7]);
        r2 = r3;
        if (!(r3 === r0)) {
          r5 = r6.delete;
          r5 = Reflect.apply(r5, r6, [r7]);
          r2 = r3;
        }
      }
      r0 = true;
      if (!(!(r2 === r0))) {
        r3 = arg2;
        r2 = void 0;
        r5 = H.pilot.codeexGuardTeam;
        r5 = Reflect.apply(r5, r2, [r3]);
        if (r5) {
          return r5;
        }
        r2 = r4.setSessionTeam;
        r3 = Reflect.apply(r2, r4, [r3, r0]);
        r2 = r3.catch;
        r1 = make22734(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F22734
  function make22734(env) {
    return H.capture(function fn22734(arg1) {
      const value = env[0];
      value(arg1);
      return void 0;
    }, env);
  }

  return make1488(void 0);
};

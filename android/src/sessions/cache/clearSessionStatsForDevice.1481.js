// Metro 1481 · clearSessionStatsForDevice
module.exports = function(H) {
  // F1482
  function make1482(env) {
    return H.capture(function module1481(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make10606(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearSessionStatsForDevice = make10611(scope);
      exports.forgetSessionStats = make10610(scope);
      exports.rememberSessionStats = make10608(scope);
      exports.sessionStatsSnapshot = make10609(scope);
      exports.subscribeSessionStats = make10607(scope);
      scope[2] = 32;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[3] = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[4] = value5;
      return void 0;
    }, env);
  }

  // F10606 · notify
  function make10606(env) {
    return H.capture(function notify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[4];
              r1 = r2.get;
              r0 = arg1;
              r2 = Reflect.apply(r1, r2, [r0]);
              if (r2) { block = 27; continue; }
              r0 = void 0;
              return r0;
            case 27:
              handler = -1;
              r0 = [];
              r5 = 0;
              r7 = r0;
              r6 = r2;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 51:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 78; continue; }
              handler = 71;
              r3 = Reflect.apply(r3, r0, []);
              block = 51; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 78:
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

  // F10607 · subscribeSessionStats
  function make10607(env) {
    return H.capture(function subscribeSessionStats(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r5 = arg2;
      r4 = arg3;
      r1[0] = r4;
      r0 = void 0;
      if (!(r5)) {
        r2 = make22706(r0);
        return r2;
      }
      r2 = env;
      r6 = arg1;
      r7 = r2[0];
      r3 = r2[1];
      r3 = r3[0];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = r3.identitySegment;
      r6 = Reflect.apply(r3, r0, [r6]);
      r3 = "/";
      r3 = r6 + r3;
      r7 = r3 + r5;
      r1[1] = r7;
      r6 = r2[4];
      r2 = r6.get;
      r3 = Reflect.apply(r2, r6, [r7]);
      if (!(r3)) {
        r2 = globalThis;
        r2 = H.globalValue("Set");
        r5 = void 0;
        r10 = r5;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r5;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r7, r2]);
        r3 = r2;
      }
      r2 = r3.add;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make22707(r1);
      return r1;
    }, env);
  }

  // F10608 · rememberSessionStats
  function make10608(env) {
    return H.capture(function rememberSessionStats(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg2;
            r1 = void 0;
            if (r4) { block = 10; continue; }
            return r1;
          case 10:
            r2 = env;
            r5 = arg1;
            r6 = arg3;
            r7 = r2[0];
            r3 = r2[1];
            r3 = r3[0];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.identitySegment;
            r5 = Reflect.apply(r3, r1, [r5]);
            r3 = "/";
            r3 = r5 + r3;
            r3 = r3 + r4;
            r4 = r2[3];
            r5 = r4.delete;
            r5 = Reflect.apply(r5, r4, [r3]);
            r5 = r4.set;
            r5 = Reflect.apply(r5, r4, [r3, r6]);
            r4 = r4.size;
            r0 = r2[2];
            if (!(r4 > r0)) { block = 151; continue; }
          case 97:
            r4 = r2[3];
            r5 = r4.keys;
            r6 = Reflect.apply(r5, r4, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.value;
            if (r6 === r1) { block = 151; continue; }
            r5 = r4.delete;
            r5 = Reflect.apply(r5, r4, [r6]);
            r4 = r4.size;
            r0 = r2[2];
            if (r4 > r0) { block = 97; continue; }
          case 151:
            r2 = r2[5];
            r0 = Reflect.apply(r2, r1, [r3]);
            return r1;
        }
      }
    }, env);
  }

  // F10609 · sessionStatsSnapshot
  function make10609(env) {
    return H.capture(function sessionStatsSnapshot(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg2;
      if (!(r4)) {
        r0 = null;
        return r0;
      }
      r1 = env;
      r5 = arg1;
      r3 = r1[3];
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
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F10610 · forgetSessionStats
  function make10610(env) {
    return H.capture(function forgetSessionStats(arg1, arg2) {
      const value = env[3];
      const get_delete = value.delete;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      const value7 = value6 + "/";
      const value8 = value7 + arg2;
      Reflect.apply(get_delete, value, [value8]);
      return void 0;
    }, env);
  }

  // F10611 · clearSessionStatsForDevice
  function make10611(env) {
    return H.capture(function clearSessionStatsForDevice(arg1) {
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
              r2 = r5[3];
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
              r8 = r5[3];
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

  // F22706
  function make22706(env) {
    return H.capture(function fn22706() {
      return void 0;
    }, env);
  }

  // F22707
  function make22707(env) {
    return H.capture(function fn22707() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r4 = r2[4];
      r2 = r4.get;
      r3 = r5[1];
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r6 = r2.delete;
      r5 = r5[0];
      r5 = Reflect.apply(r6, r2, [r5]);
      r2 = r2.size;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1482(void 0);
};

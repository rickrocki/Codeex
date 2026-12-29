// Metro 2954 · newSessionTargets
module.exports = function(H) {
  // F2955
  function make2955(env) {
    return H.capture(function module2954(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.newSessionTargets = make18996(scope);
      return void 0;
    }, env);
  }

  // F18996 · newSessionTargets
  function make18996(env) {
    return H.capture(function newSessionTargets(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = H.scope(env);
              r6 = arg1;
              r2 = arg2;
              r4[0] = r2;
              r0 = void 0;
              r5 = void 0;
              r3 = void 0;
              r7 = void 0;
              r1 = void 0;
              if (!r2) { block = 117; continue; }
              r8 = r6;
              r2 = H.begin(r8);
            case 32:
              handler = -1;
              r9 = r8;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r0) { block = 117; continue; }
              handler = 110;
              r7 = r9;
              r11 = r9.groups;
              r10 = r11.find;
              r9 = make29870(r4);
              r9 = Reflect.apply(r10, r11, [r9]);
              r1 = r9;
              if (r9) { block = 78; continue; }
              block = 32; continue;
            case 78:
              handler = 110;
              r7 = r7.deviceId;
              r5 = r7;
              r4[1] = r7;
              r1 = r1.key;
              r3 = r1;
              r4[2] = r1;
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 117; continue;
            case 110:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 117:
              handler = -1;
              r2 = r6.map;
              r1 = make29871(r4);
              r2 = Reflect.apply(r2, r6, [r1]);
              r1 = r2.flat;
              r1 = Reflect.apply(r1, r2, []);
              r6 = r3;
              r3 = void 0;
              if (!r6) { block = 170; continue; }
              r3 = void 0;
              if (!r5) { block = 170; continue; }
              r5 = r1.find;
              r4 = make29872(r4);
              r3 = Reflect.apply(r5, r1, [r4]);
            case 170:
              handler = -1;
              r4 = null;
              if (!(r3 == r4)) { block = 194; continue; }
              r5 = env;
              r6 = r1.find;
              r5 = make29873(r5);
              r3 = Reflect.apply(r6, r1, [r5]);
            case 194:
              handler = -1;
              if (!(r3 == r4)) { block = 213; continue; }
              r6 = r1.find;
              r5 = make29874(r0);
              r3 = Reflect.apply(r6, r1, [r5]);
            case 213:
              handler = -1;
              if (!(r3 == r4)) { block = 221; continue; }
              r3 = r1[0];
            case 221:
              handler = -1;
              if (!r3) { block = 232; continue; }
              r1 = true;
              r3.isDefault = r1;
            case 232:
              handler = -1;
              r3 = [];
              r12 = 0;
              r14 = r3;
              r13 = r2;
              r1 = H.append(r14, r13, r12);
              r2 = r3.sort;
              r1 = make29875(r0);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.flat;
              r2 = Reflect.apply(r1, r2, []);
              r1 = r2.map;
              r0 = make29876(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F29870
  function make29870(env) {
    return H.capture(function fn29870(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r0 = r2.registered;
      if (r0) {
        r1 = env;
        r3 = r2.sessions;
        r2 = r3.some;
        r1 = make35569(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F29871
  function make29871(env) {
    return H.capture(function fn29871(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r2 = arg1;
      r4[0] = r2;
      r7 = r2.groups;
      r6 = r7.filter;
      r5 = void 0;
      r3 = make35570(r5);
      r7 = Reflect.apply(r6, r7, [r3]);
      r6 = r7.map;
      r3 = make35571(r4);
      r6 = Reflect.apply(r6, r7, [r3]);
      r3 = r6.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = env;
        r8 = r3[1];
        r7 = r2.deviceId;
        r5 = void 0;
        if (!(!(r8 === r7))) {
          r7 = r6.find;
          r3 = make35572(r3);
          r5 = Reflect.apply(r7, r6, [r3]);
        }
        r1 = null;
        if (!(!(r5 == r1))) {
          r7 = r6.find;
          r3 = env.p;
          r3 = make35573(r3);
          r5 = Reflect.apply(r7, r6, [r3]);
        }
        r4[1] = r5;
        if (!(r5)) {
          return r6;
        }
        r3 = [];
        r3[0] = r5;
        r5 = r6.filter;
        r4 = make35574(r4);
        r10 = Reflect.apply(r5, r6, [r4]);
        r9 = 1;
        r11 = r3;
        r0 = H.append(r11, r10, r9);
        return r3;
      }
      r3 = {key: null, deviceId: null, cwd: "", workspaceId: void 0, name: "", isDefault: false, fallback: true};
      r6 = r2.deviceId;
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r5 = r4.concat;
      r4 = "fallback:";
      r4 = Reflect.apply(r5, r4, [r6]);
      r3.key = r4;
      r2 = r2.deviceId;
      r3.deviceId = r2;
      r2 = [];
      r2[0] = r3;
      return r2;
    }, env);
  }

  // F29872
  function make29872(env) {
    return H.capture(function fn29872(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.deviceId;
      r4 = r2[1];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.key;
        r2 = r2[2];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F29873
  function make29873(env) {
    return H.capture(function fn29873(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = r4.fallback;
      r1 = !r2;
      if (!(r2)) {
        r2 = env;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.isDefaultWorkspace;
        r2 = {path: null, title: null};
        r5 = r4.cwd;
        r2.path = r5;
        r4 = r4.name;
        r2.title = r4;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F29874
  function make29874(env) {
    return H.capture(function fn29874(arg1) {
      return arg1.fallback;
    }, env);
  }

  // F29875
  function make29875(env) {
    return H.capture(function fn29875(arg1, arg2) {
      const global_Number = H.globalValue("Number");
      const get_some = arg2.some;
      const value = make35575(void 0);
      const value2 = Reflect.apply(get_some, arg2, [value]);
      const value3 = global_Number(value2);
      const global_Number2 = H.globalValue("Number");
      const get_some2 = arg1.some;
      const value4 = make35576(void 0);
      const value5 = Reflect.apply(get_some2, arg1, [value4]);
      const value6 = global_Number2(value5);
      return value3 - value6;
    }, env);
  }

  // F29876
  function make29876(env) {
    return H.capture(function fn29876(arg1) {
      const value = {deviceId: null, cwd: null, workspaceId: null, name: null, isDefault: null, fallback: null};
      const get_deviceId = arg1.deviceId;
      value.deviceId = get_deviceId;
      const get_cwd = arg1.cwd;
      value.cwd = get_cwd;
      const get_workspaceId = arg1.workspaceId;
      value.workspaceId = get_workspaceId;
      const get_name = arg1.name;
      value.name = get_name;
      const get_isDefault = arg1.isDefault;
      value.isDefault = get_isDefault;
      const get_fallback = arg1.fallback;
      value.fallback = get_fallback;
      return value;
    }, env);
  }

  // F35569
  function make35569(env) {
    return H.capture(function fn35569(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = env[0];
      return get_sessionId === value;
    }, env);
  }

  // F35570
  function make35570(env) {
    return H.capture(function fn35570(arg1) {
      return arg1.registered;
    }, env);
  }

  // F35571
  function make35571(env) {
    return H.capture(function fn35571(arg1) {
      const value = {key: null, deviceId: null, cwd: null, workspaceId: null, name: null, isDefault: false, fallback: false};
      const get_key = arg1.key;
      value.key = get_key;
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      value.deviceId = get_deviceId;
      const get_cwd = arg1.cwd;
      value.cwd = get_cwd;
      const get_workspaceId = arg1.workspaceId;
      value.workspaceId = get_workspaceId;
      const get_name = arg1.name;
      value.name = get_name;
      return value;
    }, env);
  }

  // F35572
  function make35572(env) {
    return H.capture(function fn35572(arg1) {
      const get_key = arg1.key;
      const value = env[2];
      return get_key === value;
    }, env);
  }

  // F35573
  function make35573(env) {
    return H.capture(function fn35573(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_isDefaultWorkspace = value4.isDefaultWorkspace;
      const value5 = {path: null, title: null};
      const get_cwd = arg1.cwd;
      value5.path = get_cwd;
      const get_name = arg1.name;
      value5.title = get_name;
      return get_isDefaultWorkspace(value5);
    }, env);
  }

  // F35574
  function make35574(env) {
    return H.capture(function fn35574(arg1) {
      const value = env[1];
      return arg1 !== value;
    }, env);
  }

  // F35575
  function make35575(env) {
    return H.capture(function fn35575(arg1) {
      return arg1.isDefault;
    }, env);
  }

  // F35576
  function make35576(env) {
    return H.capture(function fn35576(arg1) {
      return arg1.isDefault;
    }, env);
  }

  return make2955(void 0);
};

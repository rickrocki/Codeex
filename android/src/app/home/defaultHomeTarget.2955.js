// Metro 2955 · defaultHomeTarget
module.exports = function(H) {
  // F2956
  function make2956(env) {
    return H.capture(function module2955(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.defaultHomeTarget = make18997(void 0);
      exports.homeDeviceName = make18998(void 0);
      exports.homeProjectName = make18999(scope);
      exports.pendingHomeTitle = make19000(scope);
      return void 0;
    }, env);
  }

  // F18997 · defaultHomeTarget
  function make18997(env) {
    return H.capture(function defaultHomeTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r3 = r2.find;
      r0 = void 0;
      r1 = make29877(r0);
      r1 = Reflect.apply(r3, r2, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[0];
      }
      return r1;
    }, env);
  }

  // F18998 · homeDeviceName
  function make18998(env) {
    return H.capture(function homeDeviceName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r5 = arg1;
      r3 = arg2;
      r2[0] = r3;
      r4 = r5.find;
      r2 = make29878(r2);
      r5 = Reflect.apply(r4, r5, [r2]);
      r0 = null;
      r1 = r5 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r5.remark;
      }
      if (!(r2)) {
        r0 = r5 == r0;
        r4 = void 0;
        if (!(r0)) {
          r4 = r5.name;
        }
        r2 = r4;
      }
      if (!(r2)) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F18999 · homeProjectName
  function make18999(env) {
    return H.capture(function homeProjectName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = arg2;
      r3 = r2.cwd;
      if (!(r3)) {
        return r1;
      }
      r3 = env;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.isDefaultWorkspace;
      r3 = {path: null, title: null};
      r5 = r2.cwd;
      r3.path = r5;
      r5 = r2.name;
      r3.title = r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r1 = r2.name;
      }
      return r1;
    }, env);
  }

  // F19000 · pendingHomeTitle
  function make19000(env) {
    return H.capture(function pendingHomeTitle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = H.scope(env);
      r4 = arg1;
      r3 = r4.intent;
      r5[0] = r3;
      r9 = r4.targets;
      r10 = r4.devices;
      r7 = r4.fallbackDeviceId;
      r4 = r4.defaultWorkspace;
      r0 = void 0;
      r5[1] = r0;
      r6 = r3.deviceId;
      if (!(r6)) {
        r6 = r7;
      }
      r5[1] = r6;
      r7 = H.scope(null);
      r7[0] = r6;
      r8 = r10.find;
      r7 = make29878(r7);
      r10 = Reflect.apply(r8, r10, [r7]);
      r1 = null;
      r2 = r10 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r10.remark;
      }
      if (!(r7)) {
        r1 = r10 == r1;
        r8 = void 0;
        if (!(r1)) {
          r8 = r10.name;
        }
        r7 = r8;
      }
      if (!(r7)) {
        r7 = r6;
      }
      r6 = r3.cwd;
      if (!(r6)) {
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r10 = r6.concat;
        r8 = " · ";
        r6 = "";
        r6 = Reflect.apply(r10, r6, [r7, r8, r4]);
        return r6;
      }
      r8 = env;
      r6 = r9.find;
      r5 = make29879(r5);
      r5 = Reflect.apply(r6, r9, [r5]);
      if (!(r5)) {
        r9 = r8[0];
        r6 = r8[1];
        r6 = r6[0];
        r6 = Reflect.apply(r9, r0, [r6]);
        r9 = r6.normalizePath;
        r6 = r3.cwd;
        r10 = Reflect.apply(r9, r0, [r6]);
        r9 = r10.split;
        r6 = new RegExp("[\\\\/]", "");
        r9 = Reflect.apply(r9, r10, [r6]);
        r6 = r9.pop;
        r6 = Reflect.apply(r6, r9, []);
        if (!(r6)) {
          r6 = r3.cwd;
        }
      } else {
        r9 = r5.cwd;
        r3 = r4;
        if (r9) {
          r9 = r8[0];
          r8 = r8[1];
          r8 = r8[0];
          r8 = Reflect.apply(r9, r0, [r8]);
          r9 = r8.isDefaultWorkspace;
          r8 = {path: null, title: null};
          r10 = r5.cwd;
          r8.path = r10;
          r10 = r5.name;
          r8.title = r10;
          r8 = Reflect.apply(r9, r0, [r8]);
          if (!(r8)) {
            r4 = r5.name;
          }
          r3 = r4;
        }
        r6 = r3;
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = " · ";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r6, r4, r7]);
      return r3;
    }, env);
  }

  // F29877
  function make29877(env) {
    return H.capture(function fn29877(arg1) {
      return arg1.isDefault;
    }, env);
  }

  // F29878
  function make29878(env) {
    return H.capture(function fn29878(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F29879
  function make29879(env) {
    return H.capture(function fn29879(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = r4.deviceId;
      r1 = r2[1];
      r1 = r3 === r1;
      if (r1) {
        r3 = r2[0];
        r2 = r3.workspaceId;
        if (r2) {
          r6 = r4.workspaceId;
          r5 = r3.workspaceId;
          r2 = r6 === r5;
        }
        if (!(r2)) {
          r5 = env.p;
          r6 = r5[0];
          r5 = r5[1];
          r7 = r5[0];
          r0 = void 0;
          r7 = Reflect.apply(r6, r0, [r7]);
          r7 = r7.normalizePath;
          r4 = r4.cwd;
          r4 = Reflect.apply(r7, r0, [r4]);
          r5 = r5[0];
          r5 = Reflect.apply(r6, r0, [r5]);
          r5 = r5.normalizePath;
          r3 = r3.cwd;
          r3 = Reflect.apply(r5, r0, [r3]);
          r2 = r4 === r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make2956(void 0);
};

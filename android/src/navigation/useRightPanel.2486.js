// Metro 2486 · useRightPanel
module.exports = function(H) {
  // F2487
  function make2487(env) {
    return H.capture(function module2486(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make17091(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearFilesDevice = make17099(scope);
      exports.closeRightPanelEntry = make17094(scope);
      exports.closeRightPanelExtension = make17095(scope);
      exports.openRightPanelEntry = make17092(scope);
      exports.openRightPanelExtension = make17093(scope);
      exports.pickFilesDevice = make17098(scope);
      exports.setRightPanelPath = make17096(scope);
      exports.setRightPanelShowHidden = make17097(scope);
      exports.syncRightPanelTarget = make17100(scope);
      exports.useRightPanel = make17101(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {entry: null, filesDeviceId: null, filesTargetKey: null, filesPath: null, filesShowHidden: false, extensionPage: null};
      scope[3] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[4] = value5;
      return void 0;
    }, env);
  }

  // F17091 · publish
  function make17091(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = arg1;
              r3[3] = r0;
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 54; continue; }
              handler = 47;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 22; continue;
            case 47:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 54:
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

  // F17092 · openRightPanelEntry
  function make17092(env) {
    return H.capture(function openRightPanelEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r2 = r5[3];
      r2 = r2.entry;
      if (!(r2 === r4)) {
        r3 = r5[5];
        r2 = {};
        r6 = r5[3];
        r7 = r2;
        r5 = H.spread(r7, r6);
        H.own(r2, "entry", r4);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17093 · openRightPanelExtension
  function make17093(env) {
    return H.capture(function openRightPanelExtension(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r4 = arg1;
      r2 = r6[3];
      r2 = r2.entry;
      r5 = "extension";
      r0 = r2 === r5;
      if (r0) {
        r2 = r6[3];
        r2 = r2.extensionPage;
        r1 = null;
        r1 = r2 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r2.slug;
        }
        r2 = r4.slug;
        r0 = r3 === r2;
      }
      if (r0) {
        r2 = r6[3];
        r2 = r2.extensionPage;
        r1 = null;
        r1 = r2 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r2.versionName;
        }
        r2 = r4.versionName;
        r0 = r3 === r2;
      }
      if (r0) {
        r2 = r6[3];
        r2 = r2.extensionPage;
        r1 = null;
        r1 = r2 == r1;
        r3 = void 0;
        if (!(r1)) {
          r3 = r2.deviceId;
        }
        r2 = r4.deviceId;
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r3 = r6[5];
        r2 = {};
        r7 = r6[3];
        r8 = r2;
        r6 = H.spread(r8, r7);
        H.own(r2, "entry", r5);
        H.own(r2, "extensionPage", r4);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17094 · closeRightPanelEntry
  function make17094(env) {
    return H.capture(function closeRightPanelEntry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = r4[3];
      r2 = r2.entry;
      r0 = null;
      if (!(r2 === r0)) {
        r3 = r4[5];
        r2 = {};
        r5 = r4[3];
        r6 = r2;
        r4 = H.spread(r6, r5);
        H.own(r2, "entry", r0);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17095 · closeRightPanelExtension
  function make17095(env) {
    return H.capture(function closeRightPanelExtension(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r3 = r5[3];
      r4 = r3.entry;
      r3 = "extension";
      if (!(!(r4 === r3))) {
        r3 = r5[3];
        r3 = r3.extensionPage;
        r1 = null;
        r2 = r3 == r1;
        r0 = void 0;
        r4 = void 0;
        if (!(r2)) {
          r4 = r3.slug;
        }
        r3 = arg1;
        if (!(!(r4 === r3))) {
          r3 = r5[3];
          r3 = r3.extensionPage;
          r2 = r3 == r1;
          r4 = void 0;
          if (!(r2)) {
            r4 = r3.versionName;
          }
          r3 = arg2;
          if (!(!(r4 === r3))) {
            r4 = r5[5];
            r3 = {};
            r6 = r5[3];
            r7 = r3;
            r5 = H.spread(r7, r6);
            H.own(r3, "entry", r1);
            r1 = Reflect.apply(r4, r0, [r3]);
            return r0;
          }
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17096 · setRightPanelPath
  function make17096(env) {
    return H.capture(function setRightPanelPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r2 = r5[3];
      r2 = r2.filesPath;
      if (!(r2 === r4)) {
        r3 = r5[5];
        r2 = {};
        r6 = r5[3];
        r7 = r2;
        r5 = H.spread(r7, r6);
        H.own(r2, "filesPath", r4);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17097 · setRightPanelShowHidden
  function make17097(env) {
    return H.capture(function setRightPanelShowHidden(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r2 = r5[3];
      r2 = r2.filesShowHidden;
      if (!(r2 === r4)) {
        r3 = r5[5];
        r2 = {};
        r6 = r5[3];
        r7 = r2;
        r5 = H.spread(r7, r6);
        H.own(r2, "filesShowHidden", r4);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17098 · pickFilesDevice
  function make17098(env) {
    return H.capture(function pickFilesDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = arg1;
            r2 = r5[3];
            r2 = r2.filesDeviceId;
            if (!(r2 === r4)) { block = 36; continue; }
            r2 = r5[3];
            r2 = r2.filesPath;
            r0 = null;
            if (r2 === r0) { block = 82; continue; }
          case 36:
            r3 = r5[5];
            r2 = {};
            r6 = r5[3];
            r7 = r2;
            r5 = H.spread(r7, r6);
            H.own(r2, "filesDeviceId", r4);
            r0 = null;
            H.own(r2, "filesTargetKey", r0);
            H.own(r2, "filesPath", r0);
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2]);
            return r0;
          case 82:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F17099 · clearFilesDevice
  function make17099(env) {
    return H.capture(function clearFilesDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = r4[3];
      r2 = r2.filesDeviceId;
      r0 = null;
      if (!(r2 === r0)) {
        r3 = r4[5];
        r2 = {};
        r5 = r4[3];
        r6 = r2;
        r4 = H.spread(r6, r5);
        H.own(r2, "filesDeviceId", r0);
        H.own(r2, "filesTargetKey", r0);
        H.own(r2, "filesPath", r0);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17100 · syncRightPanelTarget
  function make17100(env) {
    return H.capture(function syncRightPanelTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r4 = arg1;
      r2 = r5[3];
      r2 = r2.filesTargetKey;
      if (!(r2 === r4)) {
        r3 = r5[5];
        r2 = {};
        r6 = r5[3];
        r7 = r2;
        r5 = H.spread(r7, r6);
        H.own(r2, "filesTargetKey", r4);
        r0 = null;
        H.own(r2, "filesPath", r0);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17101 · useRightPanel
  function make17101(env) {
    return H.capture(function useRightPanel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r10 = Reflect.apply(r5, r2, [r0]);
      r5 = r4[2];
      r6 = r5.useState;
      r4 = r4[3];
      r4 = Reflect.apply(r6, r2, [r4]);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r3 = r9 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r8;
          r1 = r3;
        }
      }
      r8 = H.scope(env);
      r8[0] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = r10[0];
      r6 = globalThis;
      r11 = H.globalValue("Symbol");
      r9 = r11.for;
      r6 = "react.memo_cache_sentinel";
      r6 = Reflect.apply(r9, r11, [r6]);
      if (!(r7 === r6)) {
        r7 = r10[0];
        r6 = r10[1];
      } else {
        r8 = make27450(r8);
        r9 = [];
        r0 = 0;
        r10[r0] = r8;
        r0 = 1;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F27450 · t0
  function make27450(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[4];
      const get_add = value.add;
      const value2 = env[0];
      Reflect.apply(get_add, value, [value2]);
      const value3 = get_p[3];
      value2(value3);
      return make34308(env);
    }, env);
  }

  // F34308
  function make34308(env) {
    return H.capture(function fn34308() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2487(void 0);
};

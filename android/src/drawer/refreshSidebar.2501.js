// Metro 2501 · refreshSidebar
module.exports = function(H) {
  // F2502
  function make2502(env) {
    return H.capture(function module2501(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make17149(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.refreshSidebar = make17152(scope);
      exports.sidebarApis = make17150(scope);
      exports.sidebarArchivedApis = make17151(scope);
      return void 0;
    }, env);
  }

  // F17149 · scopedEntries
  function make17149(env) {
    return H.capture(function scopedEntries(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[0];
              r0 = Reflect.apply(r1, r6, [r0]);
              r1 = r0.sidebarScopeDeviceIds;
              r0 = {scope: null, deviceId: null, currentDeviceId: null, knownDeviceIds: null, enabledDeviceIds: null};
              r2 = arg2;
              r0.scope = r2;
              r2 = arg3;
              r0.deviceId = r2;
              r2 = r3.currentDeviceId;
              r0.currentDeviceId = r2;
              r2 = r3.deviceApis;
              if (r2) { block = 84; continue; }
              r2 = [];
              block = 117; continue;
            case 84:
              handler = -1;
              r4 = globalThis;
              r9 = H.globalValue("Array");
              r5 = r9.from;
              r10 = r3.deviceApis;
              r4 = r10.keys;
              r4 = Reflect.apply(r4, r10, []);
              r2 = Reflect.apply(r5, r9, [r4]);
            case 117:
              handler = -1;
              r0.knownDeviceIds = r2;
              r2 = r3.enabledDeviceIds;
              r0.enabledDeviceIds = r2;
              r1 = Reflect.apply(r1, r6, [r0]);
              r0 = [];
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r15 = r4;
              r2 = Reflect.construct(r2, []);
              r4 = H.isObject(r2) ? r2 : r4;
              r5 = r1;
              r2 = H.begin(r5);
              r1 = null;
            case 171:
              handler = -1;
              r9 = r5;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r6) { block = 293; continue; }
              handler = 286;
              r8 = r10;
              r9 = void 0;
              if (!r10) { block = 224; continue; }
              r13 = r3.deviceApis;
              r11 = r13 == r1;
              r10 = void 0;
              if (r11) { block = 221; continue; }
              r12 = r13.get;
              r11 = r8;
              r10 = Reflect.apply(r12, r13, [r11]);
            case 221:
              handler = 286;
              r9 = r10;
            case 224:
              handler = 286;
              r7 = r9;
              if (!r9) { block = 284; continue; }
              r10 = r4.has;
              r9 = r7;
              r9 = Reflect.apply(r10, r4, [r9]);
              if (r9) { block = 284; continue; }
              r9 = r4.add;
              r11 = r7;
              r9 = Reflect.apply(r9, r4, [r11]);
              r10 = r0.push;
              r12 = r8;
              r9 = [];
              r9[0] = r12;
              r9[1] = r11;
              r9 = Reflect.apply(r10, r0, [r9]);
            case 284:
              handler = 286;
              block = 171; continue;
            case 286:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 293:
              handler = -1;
              r2 = r0.length;
              r1 = 0;
              if (!(r2 === r1)) { block = 370; continue; }
              r1 = r3.api;
              if (!r1) { block = 370; continue; }
              r2 = r4.has;
              r1 = r3.api;
              r1 = Reflect.apply(r2, r4, [r1]);
              if (r1) { block = 370; continue; }
              r2 = r0.push;
              r4 = r3.currentDeviceId;
              if (r4) { block = 348; continue; }
              r4 = "";
            case 348:
              handler = -1;
              r1 = [];
              r1[0] = r4;
              r3 = r3.api;
              r1[1] = r3;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 370:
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

  // F17150 · sidebarApis
  function make17150(env) {
    return H.capture(function sidebarApis(arg1, arg2, arg3) {
      const value = env[2];
      const value2 = value(arg1, arg2, arg3);
      const get_map = value2.map;
      const value3 = make27472(void 0);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F17151 · sidebarArchivedApis
  function make17151(env) {
    return H.capture(function sidebarArchivedApis(arg1) {
      const global_Map = H.globalValue("Map");
      const value = env[2];
      const value2 = value(arg1, "enabled");
      const value3 = Reflect.construct(global_Map, [value2]);
      return H.isObject(value3) ? value3 : void 0;
    }, env);
  }

  // F17152 · refreshSidebar
  function make17152(env) {
    return H.capture(function refreshSidebar(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arguments[3];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = "write";
      }
      r2 = env;
      r1 = H.scope(env);
      r5 = arg1;
      r4 = arg2;
      r3 = arg3;
      r1[0] = r6;
      r2 = r2[2];
      r4 = Reflect.apply(r2, r0, [r5, r4, r3]);
      r3 = r4.map;
      r2 = make27472(r0);
      r5 = Reflect.apply(r3, r4, [r2]);
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.all;
      r4 = r5.map;
      r1 = make27473(r1);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.then;
      r1 = make27474(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F27472
  function make27472(env) {
    return H.capture(function fn27472(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F27473
  function make27473(env) {
    return H.capture(function fn27473(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.getSessionStore;
      r1 = arg1;
      r3 = Reflect.apply(r2, r0, [r1]);
      r1 = env;
      r2 = r1[0];
      r1 = "user";
      if (!(r2 === r1)) {
        r1 = r3.refreshAfterWrite;
        r1 = Reflect.apply(r1, r3, []);
      } else {
        r2 = r3.refreshFromUser;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F27474
  function make27474(env) {
    return H.capture(function fn27474() {
      return void 0;
    }, env);
  }

  return make2502(void 0);
};

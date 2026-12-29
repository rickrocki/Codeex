// Metro 2502 · sidebarScopeDeviceIds
module.exports = function(H) {
  // F2503
  function make2503(env) {
    return H.capture(function module2502(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.sidebarScopeDeviceIds = make17153(void 0);
      return void 0;
    }, env);
  }

  // F17153 · sidebarScopeDeviceIds
  function make17153(env) {
    return H.capture(function sidebarScopeDeviceIds(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r5 = r4.currentDeviceId;
      if (!(r5)) {
        r5 = "";
      }
      r3 = r4.scope;
      r2 = "enabled";
      if (!(r3 === r2)) {
        r3 = r4.scope;
        r2 = "target";
        if (!(r3 === r2)) {
          r2 = [];
          r2[0] = r5;
          return r2;
        }
        r3 = r4.deviceId;
        if (!(r3)) {
          r3 = r5;
        }
        r2 = [];
        r2[0] = r3;
        return r2;
      }
      r6 = r4.enabledDeviceIds;
      if (!(r6)) {
        r6 = [];
      }
      r3 = globalThis;
      r2 = H.globalValue("Set");
      r7 = void 0;
      r11 = r7;
      r10 = r6;
      r6 = Reflect.construct(r2, [r10]);
      r2 = [];
      r0 = 0;
      r9 = H.isObject(r6) ? r6 : r7;
      r10 = r2;
      r8 = 0;
      r1 = H.append(r10, r9, r8);
      r6 = r2.length;
      if (!(r6 > r0)) {
        r7 = r4.knownDeviceIds;
        if (!(r7)) {
          r7 = [];
        }
        r6 = r7.filter;
        r4 = H.globalValue("Boolean");
        r10 = Reflect.apply(r6, r7, [r4]);
        r3 = H.globalValue("Set");
        r6 = void 0;
        r11 = r6;
        r4 = Reflect.construct(r3, [r10]);
        r3 = [];
        r9 = H.isObject(r4) ? r4 : r6;
        r10 = r3;
        r8 = 0;
        r1 = H.append(r10, r9, r8);
        r4 = r3.length;
        if (!(r4 > r0)) {
          r4 = [];
          r4[0] = r5;
          return r4;
        }
        return r3;
      }
      return r2;
    }, env);
  }

  return make2503(void 0);
};

// Metro 2766 · useDrawerDeviceGroupOffsets
module.exports = function(H) {
  // F2767
  function make2767(env) {
    return H.capture(function module2766(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerDeviceGroupOffsets = make18253(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = {offsets: null};
      const value5 = H.isObject(value3) ? value3 : void 0;
      value4.offsets = value5;
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F18253 · useDrawerDeviceGroupOffsets
  function make18253(env) {
    return H.capture(function useDrawerDeviceGroupOffsets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r14 = H.scope(null);
            r4 = arg1;
            r13 = r2[0];
            r3 = r2[1];
            r5 = r3[1];
            r1 = void 0;
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.c;
            r0 = 16;
            r5 = Reflect.apply(r5, r1, [r0]);
            r11 = r4.deviceGroups;
            r9 = r4.groupsByDevice;
            r8 = r4.isGroupExpanded;
            r14[0] = r8;
            r12 = r4.allExpanded;
            r14[1] = r12;
            r10 = r4.expandedDevices;
            r14[2] = r10;
            r6 = r4.enabled;
            r4 = r3[2];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.useDrawerListPrefix;
            r7 = Reflect.apply(r4, r1, []);
            r4 = r3[3];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.useRowMetrics;
            r4 = Reflect.apply(r4, r1, []);
            if (r6) { block = 141; continue; }
            r2 = r2[2];
            block = 523; continue;
          case 141:
            r6 = r5[0];
            if (!(r6 === r12)) { block = 206; continue; }
            r6 = r5[1];
            if (!(r6 === r11)) { block = 206; continue; }
            r6 = r5[2];
            if (!(r6 === r10)) { block = 206; continue; }
            r6 = r5[3];
            if (!(r6 === r9)) { block = 206; continue; }
            r6 = r5[4];
            if (!(r6 === r8)) { block = 206; continue; }
            r6 = r5[5];
            if (!(r6 === r7)) { block = 206; continue; }
            r6 = r5[6];
            if (!(r6 === r4)) { block = 206; continue; }
            r6 = r5[7];
            block = 479; continue;
          case 206:
            r15 = r5[8];
            if (!(r15 === r10)) { block = 220; continue; }
            r17 = r5[9];
            block = 242; continue;
          case 220:
            r15 = make28928(r14);
            r0 = 8;
            r5[r0] = r10;
            r0 = 9;
            r5[r0] = r15;
            r17 = r15;
          case 242:
            r16 = r11;
            if (r16) { block = 252; continue; }
            r16 = [];
          case 252:
            r15 = r16.map;
            r17 = Reflect.apply(r15, r16, [r17]);
            r15 = r5[10];
            if (!(r15 === r8)) { block = 276; continue; }
            r16 = r5[11];
            block = 298; continue;
          case 276:
            r15 = make28929(r14);
            r0 = 10;
            r5[r0] = r8;
            r0 = 11;
            r5[r0] = r15;
            r16 = r15;
          case 298:
            r15 = r5[12];
            if (!(r15 === r12)) { block = 312; continue; }
            r15 = r5[13];
            block = 334; continue;
          case 312:
            r14 = make28930(r14);
            r0 = 12;
            r5[r0] = r12;
            r0 = 13;
            r5[r0] = r14;
            r15 = r14;
          case 334:
            r14 = {devices: null, groupsByDevice: null, isExpanded: null, isShowAll: null, collapsedLimit: null, metrics: null};
            r14.devices = r17;
            r14.groupsByDevice = r9;
            r14.isExpanded = r16;
            r14.isShowAll = r15;
            r15 = r3[4];
            r15 = Reflect.apply(r13, r1, [r15]);
            r15 = r15.COLLAPSED_SESSION_LIMIT;
            r14.collapsedLimit = r15;
            r14.metrics = r4;
            r3 = r3[5];
            r3 = Reflect.apply(r13, r1, [r3]);
            r13 = r3.deviceGroupTopOffsetsOf;
            r3 = {};
            r19 = r3;
            r18 = r14;
            r14 = H.spread(r19, r18);
            H.own(r3, "baseOffset", r7);
            r3 = Reflect.apply(r13, r1, [r3]);
            r0 = 0;
            r5[r0] = r12;
            r0 = 1;
            r5[r0] = r11;
            r0 = 2;
            r5[r0] = r10;
            r0 = 3;
            r5[r0] = r9;
            r0 = 4;
            r5[r0] = r8;
            r0 = 5;
            r5[r0] = r7;
            r0 = 6;
            r5[r0] = r4;
            r0 = 7;
            r5[r0] = r3;
            r6 = r3;
          case 479:
            r3 = r5[14];
            if (!(r3 === r6)) { block = 493; continue; }
            r3 = r5[15];
            block = 520; continue;
          case 493:
            r4 = {offsets: null};
            r4.offsets = r6;
            r0 = 14;
            r5[r0] = r6;
            r0 = 15;
            r5[r0] = r4;
            r3 = r4;
          case 520:
            r2 = r3;
          case 523:
            return r2;
        }
      }
    }, env);
  }

  // F28928 · _t
  function make28928(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r4 = arg1;
      r2 = {deviceId: null, expanded: null};
      r3 = r4.deviceId;
      r2.deviceId = r3;
      r3 = r4.online;
      r0 = false;
      r3 = r3 !== r0;
      if (!(r3)) {
        r5 = r4.dataReady;
        r0 = true;
        r0 = r5 === r0;
        if (r0) {
          r5 = r4.credentialState;
          r0 = !r5;
        }
        r3 = r0;
      }
      if (r3) {
        r5 = env;
        r5 = r5[2];
        r4 = r4.deviceId;
        r4 = r5[r4];
        r0 = null;
        if (!(!(r4 == r0))) {
          r4 = true;
        }
        r3 = r4;
      }
      r2.expanded = r3;
      return r2;
    }, env);
  }

  // F28929 · t3
  function make28929(env) {
    return H.capture(function t3(arg1) {
      const value = env[0];
      return value(arg1);
    }, env);
  }

  // F28930 · t4
  function make28930(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = r1[1];
      r1 = arg1;
      r1 = r1.key;
      r1 = r2[r1];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = false;
      }
      return r1;
    }, env);
  }

  return make2767(void 0);
};

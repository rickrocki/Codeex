// Metro 2787 · useDrawerGroupOffsets
module.exports = function(H) {
  // F2788
  function make2788(env) {
    return H.capture(function module2787(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerGroupOffsets = make18312(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      return void 0;
    }, env);
  }

  // F18312 · useDrawerGroupOffsets
  function make18312(env) {
    return H.capture(function useDrawerGroupOffsets(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = H.scope(null);
            r10 = arg1;
            r18 = r6[0];
            r17 = r6[1];
            r6 = r17[1];
            r2 = void 0;
            r6 = Reflect.apply(r18, r2, [r6]);
            r6 = r6.c;
            r0 = 19;
            r7 = Reflect.apply(r6, r2, [r0]);
            r14 = r10.groups;
            r5[0] = r14;
            r9 = r10.isGroupExpanded;
            r5[1] = r9;
            r20 = r10.allExpanded;
            r5[2] = r20;
            r19 = r10.deviceGroups;
            r16 = r10.deviceById;
            r5[3] = r16;
            r6 = r10.expandedDevices;
            r5[4] = r6;
            r8 = r10.baseOffset;
            r12 = r10.outerGroupMargin;
            r13 = r10.leadingDeviceRows;
            r0 = 0;
            r15 = 0;
            if (r8 === r2) { block = 129; continue; }
            r15 = r8;
          case 129:
            r8 = r17[2];
            r8 = Reflect.apply(r18, r2, [r8]);
            r8 = r8.useRowMetrics;
            r11 = Reflect.apply(r8, r2, []);
            r8 = r7[0];
            if (!(r8 === r14)) { block = 170; continue; }
            r8 = r7[1];
            if (!(r8 === r9)) { block = 170; continue; }
            r10 = r7[2];
            block = 196; continue;
          case 170:
            r8 = make29013(r5);
            r7[r0] = r14;
            r1 = 1;
            r7[r1] = r9;
            r1 = 2;
            r7[r1] = r8;
            r10 = r8;
          case 196:
            r8 = r7[3];
            if (!(r8 === r20)) { block = 218; continue; }
            r8 = r7[4];
            if (!(r8 === r14)) { block = 218; continue; }
            r9 = r7[5];
            block = 247; continue;
          case 218:
            r8 = make29014(r5);
            r1 = 3;
            r7[r1] = r20;
            r1 = 4;
            r7[r1] = r14;
            r1 = 5;
            r7[r1] = r8;
            r9 = r8;
          case 247:
            r3 = null;
            r4 = r19 == r3;
            r8 = void 0;
            if (r4) { block = 263; continue; }
            r8 = r19.length;
          case 263:
            if (!(r8 == r3)) { block = 269; continue; }
            r8 = 0;
          case 269:
            r0 = 1;
            r3 = r8 > r0;
            r8 = r7[6];
            if (!(r8 === r16)) { block = 298; continue; }
            r8 = r7[7];
            if (!(r8 === r6)) { block = 298; continue; }
            r8 = r7[8];
            block = 327; continue;
          case 298:
            r5 = make29015(r5);
            r0 = 6;
            r7[r0] = r16;
            r0 = 7;
            r7[r0] = r6;
            r0 = 8;
            r7[r0] = r5;
            r8 = r5;
          case 327:
            r5 = r7[9];
            if (!(r5 === r15)) { block = 408; continue; }
            r5 = r7[10];
            if (!(r5 === r14)) { block = 408; continue; }
            r5 = r7[11];
            if (!(r5 === r13)) { block = 408; continue; }
            r5 = r7[12];
            if (!(r5 === r12)) { block = 408; continue; }
            r5 = r7[13];
            if (!(r5 === r11)) { block = 408; continue; }
            r5 = r7[14];
            if (!(r5 === r10)) { block = 408; continue; }
            r5 = r7[15];
            if (!(r5 === r9)) { block = 408; continue; }
            r5 = r7[16];
            if (!(r5 === r3)) { block = 408; continue; }
            r5 = r7[17];
            if (!(r5 === r8)) { block = 408; continue; }
            r5 = r7[18];
            block = 566; continue;
          case 408:
            r6 = r17[3];
            r6 = Reflect.apply(r18, r2, [r6]);
            r16 = r6.groupTopOffsetsOf;
            r6 = {groups: null, isExpanded: null, isShowAll: null, collapsedLimit: null, metrics: null, withDeviceRows: null, baseOffset: null, outerGroupMargin: null, leadingDeviceRows: null, isDeviceExpanded: null};
            r6.groups = r14;
            r6.isExpanded = r10;
            r6.isShowAll = r9;
            r17 = r17[4];
            r17 = Reflect.apply(r18, r2, [r17]);
            r17 = r17.COLLAPSED_SESSION_LIMIT;
            r6.collapsedLimit = r17;
            r6.metrics = r11;
            r6.withDeviceRows = r3;
            r6.baseOffset = r15;
            r6.outerGroupMargin = r12;
            r6.leadingDeviceRows = r13;
            r6.isDeviceExpanded = r8;
            r6 = Reflect.apply(r16, r2, [r6]);
            r0 = 9;
            r7[r0] = r15;
            r0 = 10;
            r7[r0] = r14;
            r0 = 11;
            r7[r0] = r13;
            r0 = 12;
            r7[r0] = r12;
            r0 = 13;
            r7[r0] = r11;
            r0 = 14;
            r7[r0] = r10;
            r0 = 15;
            r7[r0] = r9;
            r0 = 16;
            r7[r0] = r3;
            r0 = 17;
            r7[r0] = r8;
            r0 = 18;
            r7[r0] = r6;
            r5 = r6;
          case 566:
            return r5;
        }
      }
    }, env);
  }

  // F29013 · t1
  function make29013(env) {
    return H.capture(function t1(arg1) {
      const value = env[1];
      const value2 = env[0];
      const value3 = value2[arg1];
      return value(value3);
    }, env);
  }

  // F29014 · t2
  function make29014(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r2 = r1[2];
      r3 = r1[0];
      r1 = arg1;
      r1 = r3[r1];
      r1 = r1.key;
      r1 = r2[r1];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = false;
      }
      return r1;
    }, env);
  }

  // F29015 · t4
  function make29015(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = r4.deviceId;
      if (!(r2)) {
        r0 = true;
        return r0;
      }
      r5 = env;
      r6 = r5[3];
      r3 = r6.get;
      r2 = r4.deviceId;
      r6 = Reflect.apply(r3, r6, [r2]);
      r2 = !r6;
      if (r6) {
        r3 = r6.online;
        r0 = false;
        r3 = r3 !== r0;
        if (!(r3)) {
          r7 = r6.dataReady;
          r0 = true;
          r0 = r7 === r0;
          if (r0) {
            r6 = r6.credentialState;
            r0 = !r6;
          }
          r3 = r0;
        }
        if (r3) {
          r5 = r5[4];
          r4 = r4.deviceId;
          r4 = r5[r4];
          r0 = null;
          if (!(!(r4 == r0))) {
            r4 = true;
          }
          r3 = r4;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  return make2788(void 0);
};

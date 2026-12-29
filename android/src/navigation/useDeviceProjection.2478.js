// Metro 2478 · useDeviceProjection
module.exports = function(H) {
  // F2479
  function make2479(env) {
    return H.capture(function module2478(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17066(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDeviceProjection = make17065(scope);
      exports.useDrawerDeviceGroups = make17064(scope);
      exports.useDrawerDevices = make17068(scope);
      exports.useDrawerGroups = make17063(scope);
      exports.useProjectedRows = make17067(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17063 · useDrawerGroups
  function make17063(env) {
    return H.capture(function useDrawerGroups(arg1) {
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(void 0);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[1];
      const value6 = value3(value5);
      const get_reuseDrawerGroups = value6.reuseDrawerGroups;
      const get_current = value2.current;
      const value7 = get_reuseDrawerGroups(get_current, arg1);
      value2.current = value7;
      return value2.current;
    }, env);
  }

  // F17064 · useDrawerDeviceGroups
  function make17064(env) {
    return H.capture(function useDrawerDeviceGroups(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r2 = arg1;
      r3 = r4[2];
      r3 = r3.useRef;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r0]);
      r5 = r3.current;
      if (!(r5 === r2)) {
        r5 = globalThis;
        r8 = H.globalValue("Map");
        r9 = r3.current;
        r1 = null;
        r1 = r9 == r1;
        r6 = void 0;
        if (!(r1)) {
          r7 = r9.map;
          r5 = make27429(r0);
          r6 = Reflect.apply(r7, r9, [r5]);
        }
        r5 = H.scope(env);
        r7 = void 0;
        r12 = r7;
        r11 = r6;
        r6 = Reflect.construct(r8, [r11]);
        r6 = H.isObject(r6) ? r6 : r7;
        r5[0] = r6;
        r6 = r2.map;
        r5 = make27430(r5);
        r6 = Reflect.apply(r6, r2, [r5]);
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[2];
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.reuseRows;
        r4 = r3.current;
        r4 = Reflect.apply(r5, r0, [r4, r6]);
        r3.current = r4;
        r3 = r3.current;
        return r3;
      }
      return r2;
    }, env);
  }

  // F17065 · useDeviceProjection
  function make17065(env) {
    return H.capture(function useDeviceProjection(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r15 = H.scope(null);
            r8 = arg1;
            r13 = arg2;
            r15[0] = r13;
            r16 = r9[0];
            r7 = r9[1];
            r4 = r7[3];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 19;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r6[0];
            if (!(r4 === r8)) { block = 73; continue; }
            r4 = r6[1];
            if (!(r4 === r13)) { block = 73; continue; }
            r5 = r6[2];
            block = 156; continue;
          case 73:
            r2 = null;
            r3 = r8 == r2;
            r4 = void 0;
            if (r3) { block = 99; continue; }
            r11 = r8.find;
            r10 = make27431(r15);
            r4 = Reflect.apply(r11, r8, [r10]);
          case 99:
            if (!(r4 == r2)) { block = 133; continue; }
            r2 = r8 == r2;
            r11 = void 0;
            if (r2) { block = 117; continue; }
            r11 = r8.length;
          case 117:
            r0 = 1;
            r10 = void 0;
            if (!(r11 === r0)) { block = 130; continue; }
            r10 = r8[0];
          case 130:
            r4 = r10;
          case 133:
            r0 = 0;
            r6[r0] = r8;
            r0 = 1;
            r6[r0] = r13;
            r0 = 2;
            r6[r0] = r4;
            r5 = r4;
          case 156:
            r4 = void 0;
            if (!r5) { block = 189; continue; }
            r8 = r5.groups;
            r8 = r8.length;
            r0 = 0;
            r2 = r8 > r0;
            r4 = void 0;
            if (!r2) { block = 189; continue; }
            r4 = r5.groups;
          case 189:
            r5 = arg4;
            r2 = null;
            r3 = r5 == r2;
            r19 = void 0;
            if (r3) { block = 209; continue; }
            r19 = r5.decorateSession;
          case 209:
            r15[1] = r19;
            if (r5 == r2) { block = 222; continue; }
            r8 = r5.version;
          case 222:
            r3 = r5 == r2;
            r10 = void 0;
            if (r3) { block = 237; continue; }
            r10 = r5.workspaces;
          case 237:
            r3 = r5 == r2;
            r14 = void 0;
            if (r3) { block = 252; continue; }
            r14 = r5.activeSessionId;
          case 252:
            r3 = r5 == r2;
            r12 = void 0;
            if (r3) { block = 267; continue; }
            r12 = r5.lineage;
          case 267:
            r3 = r5 == r2;
            r11 = void 0;
            if (r3) { block = 282; continue; }
            r11 = r5.lineageText;
          case 282:
            r5 = void 0;
            if (r4) { block = 360; continue; }
            r18 = arg3;
            r8 = r6[3];
            if (!(r8 === r19)) { block = 312; continue; }
            r8 = r6[4];
            if (!(r8 === r18)) { block = 312; continue; }
            r8 = r6[5];
            block = 357; continue;
          case 312:
            r17 = r18;
            if (!r19) { block = 333; continue; }
            r21 = r18.map;
            r20 = make27432(r15);
            r17 = Reflect.apply(r21, r18, [r20]);
          case 333:
            r0 = 3;
            r6[r0] = r19;
            r0 = 4;
            r6[r0] = r18;
            r0 = 5;
            r6[r0] = r17;
            r8 = r17;
          case 357:
            r5 = r8;
          case 360:
            r8 = r4;
            if (r4) { block = 644; continue; }
            r8 = r4;
            if (!r10) { block = 644; continue; }
            r4 = r6[6];
            if (!(r4 === r14)) { block = 435; continue; }
            r4 = r6[7];
            if (!(r4 === r13)) { block = 435; continue; }
            r4 = r6[8];
            if (!(r4 === r5)) { block = 435; continue; }
            r4 = r6[9];
            if (!(r4 === r12)) { block = 435; continue; }
            r4 = r6[10];
            if (!(r4 === r11)) { block = 435; continue; }
            r4 = r6[11];
            if (!(r4 === r10)) { block = 435; continue; }
            r4 = r6[12];
            block = 641; continue;
          case 435:
            r17 = r7[4];
            r17 = Reflect.apply(r16, r1, [r17]);
            r20 = r17.buildDrawerGroups;
            r19 = r5;
            if (!(r5 == r2)) { block = 461; continue; }
            r19 = [];
          case 461:
            r18 = [];
            r25 = 0;
            r27 = r18;
            r26 = r10;
            r0 = H.append(r27, r26, r25);
            r17 = r14;
            if (!(r17 == r2)) { block = 486; continue; }
            r17 = void 0;
          case 486:
            r28 = void 0;
            r27 = r19;
            r26 = r18;
            r25 = void 0;
            r24 = r17;
            r23 = r12;
            r22 = r11;
            r17 = Reflect.apply(r20, r28, [r27, r26, r25, r24, r23, r22]);
            if (!r12) { block = 568; continue; }
            r7 = r7[4];
            r7 = Reflect.apply(r16, r1, [r7]);
            r18 = r7.applyLineage;
            r16 = r5;
            if (!(r5 == r2)) { block = 538; continue; }
            r16 = [];
          case 538:
            r7 = r13;
            if (!(r7 == r2)) { block = 547; continue; }
            r7 = void 0;
          case 547:
            r28 = void 0;
            r27 = r17;
            r26 = r16;
            r25 = r7;
            r24 = r12;
            r23 = r11;
            r7 = Reflect.apply(r18, r28, [r27, r26, r25, r24, r23]);
          case 568:
            r7 = r17;
            if (!r13) { block = 589; continue; }
            r16 = r17.map;
            r15 = make27433(r15);
            r7 = Reflect.apply(r16, r17, [r15]);
          case 589:
            r0 = 6;
            r6[r0] = r14;
            r0 = 7;
            r6[r0] = r13;
            r0 = 8;
            r6[r0] = r5;
            r0 = 9;
            r6[r0] = r12;
            r0 = 10;
            r6[r0] = r11;
            r0 = 11;
            r6[r0] = r10;
            r0 = 12;
            r6[r0] = r7;
            r4 = r7;
          case 641:
            r8 = r4;
          case 644:
            r4 = r6[13];
            if (!(r4 === r5)) { block = 666; continue; }
            r4 = r6[14];
            if (!(r4 === r8)) { block = 666; continue; }
            r7 = r6[15];
            block = 721; continue;
          case 666:
            if (r8) { block = 682; continue; }
            r4 = r5;
            if (!(r4 == r2)) { block = 680; continue; }
            r4 = [];
          case 680:
            block = 697; continue;
          case 682:
            r10 = r8.flatMap;
            r9 = r9[3];
            r4 = Reflect.apply(r10, r8, [r9]);
          case 697:
            r0 = 13;
            r6[r0] = r5;
            r0 = 14;
            r6[r0] = r8;
            r0 = 15;
            r6[r0] = r4;
            r7 = r4;
          case 721:
            r4 = r6[16];
            if (!(r4 === r8)) { block = 743; continue; }
            r4 = r6[17];
            if (!(r4 === r7)) { block = 743; continue; }
            r4 = r6[18];
            block = 781; continue;
          case 743:
            r5 = {groups: null, rows: null};
            r5.groups = r8;
            r5.rows = r7;
            r0 = 16;
            r6[r0] = r8;
            r0 = 17;
            r6[r0] = r7;
            r0 = 18;
            r6[r0] = r5;
            r4 = r5;
          case 781:
            return r4;
        }
      }
    }, env);
  }

  // F17066 · _temp
  function make17066(env) {
    return H.capture(function _temp(arg1) {
      return arg1.sessions;
    }, env);
  }

  // F17067 · useProjectedRows
  function make17067(env) {
    return H.capture(function useProjectedRows(arg1) {
      const scope = H.scope(env);
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(void 0);
      scope[0] = value2;
      const get_map = arg1.map;
      const value3 = make27434(scope);
      const value4 = Reflect.apply(get_map, arg1, [value3]);
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[2];
      const value8 = value5(value7);
      const get_reuseRows = value8.reuseRows;
      const get_current = value2.current;
      const value9 = get_reuseRows(get_current, value4);
      value2.current = value9;
      return value2.current;
    }, env);
  }

  // F17068 · useDrawerDevices
  function make17068(env) {
    return H.capture(function useDrawerDevices(arg1) {
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(void 0);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[1];
      const value6 = value3(value5);
      const get_projectDrawerDevices = value6.projectDrawerDevices;
      const get_current = value2.current;
      const value7 = get_projectDrawerDevices(get_current, arg1);
      value2.current = value7;
      return value2.current;
    }, env);
  }

  // F27429
  function make27429(env) {
    return H.capture(function fn27429(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = [];
      value[0] = get_deviceId;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F27430
  function make27430(env) {
    return H.capture(function fn27430(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r1 = env;
      r3 = r1[0];
      r2 = r3.get;
      r1 = r7.deviceId;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        return r7;
      }
      if (!(r1 === r7)) {
        r2 = env.p;
        r4 = r2[0];
        r3 = r2[1];
        r2 = r3[1];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r6 = r2.reuseDrawerGroups;
        r5 = r1.groups;
        r2 = r7.groups;
        r6 = Reflect.apply(r6, r0, [r5, r2]);
        r5 = r7.groups;
        r2 = r7;
        if (!(r6 === r5)) {
          r5 = {};
          r9 = r5;
          r8 = r7;
          r7 = H.spread(r9, r8);
          H.own(r5, "groups", r6);
          r2 = r5;
        }
        r3 = r3[1];
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.sameFields;
        r3 = Reflect.apply(r3, r0, [r1, r2]);
        if (r3) {
          r2 = r1;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F27431
  function make27431(env) {
    return H.capture(function fn27431(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F27432
  function make27432(env) {
    return H.capture(function fn27432(arg1) {
      const value = env[1];
      return value(arg1);
    }, env);
  }

  // F27433
  function make27433(env) {
    return H.capture(function fn27433(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = {};
      r4 = r0;
      r3 = r1;
      r2 = H.spread(r4, r3);
      r1 = r1.deviceId;
      if (!(r1)) {
        r2 = env;
        r1 = r2[0];
      }
      H.own(r0, "deviceId", r1);
      return r0;
    }, env);
  }

  // F27434
  function make27434(env) {
    return H.capture(function fn27434(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r2 = r2[0];
      r4 = r2.current;
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r3 = void 0;
      if (!(r1)) {
        r2 = arg2;
        r3 = r4[r2];
      }
      r5 = arg1;
      r2 = r5;
      if (r3) {
        r4 = env.p;
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[1];
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.sameFields;
        r4 = Reflect.apply(r4, r0, [r3, r5]);
        r2 = r5;
        if (r4) {
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  return make2479(void 0);
};

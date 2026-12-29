// Metro 2978 · spotlightItemId
module.exports = function(H) {
  // F2979
  function make2979(env) {
    return H.capture(function module2978(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_spotlightItemId = make19044(scope);
      scope[2] = fn_spotlightItemId;
      const fn_spotlightDeviceOfItemId = make19045(void 0);
      scope[3] = fn_spotlightDeviceOfItemId;
      scope[4] = make19046(void 0);
      scope[5] = make19047(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_INDEXED_PER_DEVICE = void 0;
      exports.buildSpotlightPlan = make19048(scope);
      exports.spotlightDeviceOfItemId = fn_spotlightDeviceOfItemId;
      exports.spotlightItemId = fn_spotlightItemId;
      exports.MAX_INDEXED_PER_DEVICE = 200;
      scope[0] = 200;
      scope[1] = "dshmobile://live?";
      return void 0;
    }, env);
  }

  // F19044 · spotlightItemId
  function make19044(env) {
    return H.capture(function spotlightItemId(arg1, arg2, arg3) {
      const value = env[1];
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value2 = global_encodeURIComponent(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "", [value, "device=", value2]);
      const global_encodeURIComponent2 = H.globalValue("encodeURIComponent");
      const value4 = global_encodeURIComponent2(arg2);
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value5 = Reflect.apply(get_concat2, "&session=", [value4]);
      const value6 = value3 + value5;
      const global_encodeURIComponent3 = H.globalValue("encodeURIComponent");
      const value7 = global_encodeURIComponent3(arg3);
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value8 = Reflect.apply(get_concat3, "&title=", [value7]);
      return value6 + value8;
    }, env);
  }

  // F19045 · spotlightDeviceOfItemId
  function make19045(env) {
    return H.capture(function spotlightDeviceOfItemId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r3 = r4.slice;
              r1 = r4.indexOf;
              r2 = "?";
              r1 = Reflect.apply(r1, r4, [r2]);
              r6 = 1;
              r1 = r1 + r6;
              r3 = Reflect.apply(r3, r4, [r1]);
              r1 = r4.indexOf;
              r1 = Reflect.apply(r1, r4, [r2]);
              r5 = 0;
              if (r1 < r5) { block = 200; continue; }
              r2 = r3.split;
              r1 = "&";
              r1 = Reflect.apply(r2, r3, [r1]);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "device";
              r1 = "=";
            case 91:
              handler = -1;
              r9 = r4;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 198; continue; }
              handler = 191;
              r8 = r10;
              r9 = r10.indexOf;
              r9 = Reflect.apply(r9, r10, [r1]);
              r7 = r9;
              if (r9 < r5) { block = 189; continue; }
              r11 = r8;
              r10 = r11.slice;
              r9 = r7;
              r9 = Reflect.apply(r10, r11, [r5, r9]);
              if (!(r9 === r3)) { block = 187; continue; }
              r9 = globalThis;
              r10 = H.globalValue("decodeURIComponent");
              r12 = r8;
              r11 = r12.slice;
              r9 = r7;
              r9 = r9 + r6;
              r9 = Reflect.apply(r11, r12, [r9]);
              r9 = Reflect.apply(r10, r0, [r9]);
              handler = -1;
              r10 = r2;
              H.close(r10, false);
              return r9;
            case 187:
              handler = 191;
              block = 91; continue;
            case 189:
              handler = 191;
              block = 91; continue;
            case 191:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 198:
              handler = -1;
              return r0;
            case 200:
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

  // F19046 · archivedSetOf
  function make19046(env) {
    return H.capture(function archivedSetOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Set");
      r0 = r1 instanceof r3;
      if (!(r0)) {
        r4 = H.globalValue("Set");
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r3 = Reflect.apply(r2, r3, [r1]);
        r2 = r1;
        if (!(r3)) {
          r2 = [];
        }
        r3 = void 0;
        r6 = r3;
        r5 = r2;
        r2 = Reflect.construct(r4, [r5]);
        r2 = H.isObject(r2) ? r2 : r3;
        return r2;
      }
      return r1;
    }, env);
  }

  // F19047 · atOf
  function make19047(env) {
    return H.capture(function atOf(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.updatedAt;
      r0 = 0;
      if (!(!(typeof r2 === "number"))) {
        r0 = r1.updatedAt;
      }
      return r0;
    }, env);
  }

  // F19048 · buildSpotlightPlan
  function make19048(env) {
    return H.capture(function buildSpotlightPlan(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r9 = void 0;
              r4 = void 0;
              r14 = void 0;
              r13 = void 0;
              r7 = void 0;
              r5 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r11 = void 0;
              r10 = void 0;
              r1 = globalThis;
              r6 = H.globalValue("Array");
              r3 = r6.isArray;
              r0 = r2;
              if (!r2) { block = 58; continue; }
              r0 = r2.devices;
            case 58:
              handler = -1;
              r0 = Reflect.apply(r3, r6, [r0]);
              if (r0) { block = 72; continue; }
              r0 = [];
              block = 78; continue;
            case 72:
              handler = -1;
              r0 = r2.devices;
            case 78:
              handler = -1;
              r17 = r2;
              if (!r2) { block = 90; continue; }
              r17 = r2.sessionsByDevice;
            case 90:
              handler = -1;
              if (r17) { block = 95; continue; }
              r17 = {};
            case 95:
              handler = -1;
              r8 = env;
              r6 = r8[4];
              r3 = r2;
              if (!r2) { block = 116; continue; }
              r3 = r2.archivedIds;
            case 116:
              handler = -1;
              r16 = H.scope(null);
              r3 = Reflect.apply(r6, r9, [r3]);
              r16[0] = r3;
              r12 = r2;
              if (!r12) { block = 143; continue; }
              r12 = r2.lastIndexed;
            case 143:
              handler = -1;
              if (r12) { block = 148; continue; }
              r12 = {};
            case 148:
              handler = -1;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r34 = r3;
              r2 = Reflect.construct(r2, []);
              r6 = H.isObject(r2) ? r2 : r3;
              r2 = r0;
              r3 = H.begin(r2);
            case 175:
              handler = -1;
              r15 = r2;
              step = H.next(r3); if (step) { r15 = step.value; } else { r3 = r15 = void 0; };
              r25 = r3;
              if (r25 === r9) { block = 233; continue; }
              handler = 226;
              r4 = r15;
              if (!r15) { block = 224; continue; }
              r15 = r4;
              r15 = r15.deviceId;
              if (!r15) { block = 224; continue; }
              r25 = r6.add;
              r15 = r4;
              r15 = r15.deviceId;
              r15 = Reflect.apply(r25, r6, [r15]);
            case 224:
              handler = 226;
              block = 175; continue;
            case 226:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 233:
              handler = -1;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r34 = r3;
              r2 = Reflect.construct(r2, []);
              r3 = H.isObject(r2) ? r2 : r3;
              r2 = r0;
              r4 = H.begin(r2);
              r15 = false;
            case 262:
              handler = -1;
              r25 = r2;
              step = H.next(r4); if (step) { r25 = step.value; } else { r4 = r25 = void 0; };
              r26 = r4;
              if (r26 === r9) { block = 332; continue; }
              handler = 325;
              r14 = r25;
              if (!r25) { block = 323; continue; }
              r25 = r14;
              r25 = r25.deviceId;
              if (!r25) { block = 323; continue; }
              r25 = r14;
              r25 = r25.enabled;
              if (!(r25 === r15)) { block = 323; continue; }
              r26 = r3.add;
              r25 = r14;
              r25 = r25.deviceId;
              r25 = Reflect.apply(r26, r3, [r25]);
            case 323:
              handler = 325;
              block = 262; continue;
            case 325:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 332:
              handler = -1;
              r4 = H.globalValue("Object");
              r2 = r4.keys;
              r14 = Reflect.apply(r2, r4, [r17]);
              r2 = r14;
              r4 = H.begin(r2);
            case 354:
              handler = -1;
              r14 = r2;
              step = H.next(r4); if (step) { r25 = step.value; } else { r4 = r25 = void 0; };
              r14 = r4;
              if (r14 === r9) { block = 406; continue; }
              handler = 399;
              r13 = r25;
              r14 = r6.has;
              r14 = Reflect.apply(r14, r6, [r25]);
              if (r14) { block = 397; continue; }
              r25 = r3.add;
              r14 = r13;
              r14 = Reflect.apply(r25, r3, [r14]);
            case 397:
              handler = 399;
              block = 354; continue;
            case 399:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 406:
              handler = -1;
              r4 = H.globalValue("Object");
              r2 = r4.keys;
              r13 = Reflect.apply(r2, r4, [r12]);
              r2 = r13;
              r4 = H.begin(r2);
            case 428:
              handler = -1;
              r13 = r2;
              step = H.next(r4); if (step) { r14 = step.value; } else { r4 = r14 = void 0; };
              r13 = r4;
              if (r13 === r9) { block = 495; continue; }
              handler = 488;
              r13 = r8[3];
              r13 = Reflect.apply(r13, r9, [r14]);
              r7 = r13;
              if (!r13) { block = 486; continue; }
              r14 = r6.has;
              r13 = r7;
              r13 = Reflect.apply(r14, r6, [r13]);
              if (r13) { block = 486; continue; }
              r14 = r3.add;
              r13 = r7;
              r13 = Reflect.apply(r14, r3, [r13]);
            case 486:
              handler = 488;
              block = 428; continue;
            case 488:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 495:
              handler = -1;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r34 = r4;
              r2 = Reflect.construct(r2, []);
              r7 = H.isObject(r2) ? r2 : r4;
              r2 = r0;
              r4 = H.begin(r2);
            case 522:
              handler = -1;
              r6 = r2;
              step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
              r13 = r4;
              if (r13 === r9) { block = 609; continue; }
              handler = 602;
              r5 = r6;
              if (!r6) { block = 553; continue; }
              r6 = r5;
              r6 = r6.deviceId;
              if (r6) { block = 555; continue; }
            case 553:
              handler = 602;
              block = 522; continue;
            case 555:
              handler = 602;
              r6 = r5;
              r6 = r6.enabled;
              if (r6 === r15) { block = 600; continue; }
              r6 = r5;
              r6 = r6.ready;
              if (!(r6 === r15)) { block = 598; continue; }
              r13 = r7.add;
              r6 = r5;
              r6 = r6.deviceId;
              r6 = Reflect.apply(r13, r7, [r6]);
            case 598:
              handler = 602;
              block = 522; continue;
            case 600:
              handler = 602;
              block = 522; continue;
            case 602:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 609:
              handler = -1;
              r4 = [];
              r2 = H.globalValue("Set");
              r5 = void 0;
              r34 = r5;
              r2 = Reflect.construct(r2, []);
              r6 = H.isObject(r2) ? r2 : r5;
              r2 = H.globalValue("Set");
              r5 = void 0;
              r34 = r5;
              r2 = Reflect.construct(r2, []);
              r14 = H.isObject(r2) ? r2 : r5;
              r13 = r0;
              r2 = H.begin(r13);
              r5 = 0;
              r0 = "";
            case 667:
              handler = -1;
              r25 = r13;
              step = H.next(r2); if (step) { r25 = step.value; } else { r2 = r25 = void 0; };
              r26 = r2;
              if (r26 === r9) { block = 1172; continue; }
              handler = 1165;
              r24 = r25;
              if (!r25) { block = 1160; continue; }
              r25 = r24;
              r25 = r25.deviceId;
              if (!r25) { block = 1160; continue; }
              r25 = r24;
              r25 = r25.enabled;
              if (r25 === r15) { block = 1160; continue; }
              r26 = r7.has;
              r25 = r24;
              r25 = r25.deviceId;
              r25 = Reflect.apply(r26, r7, [r25]);
              if (r25) { block = 1155; continue; }
              r26 = r14.has;
              r25 = r24;
              r25 = r25.deviceId;
              r25 = Reflect.apply(r26, r14, [r25]);
              if (r25) { block = 1150; continue; }
              r27 = r14.add;
              r25 = r24;
              r26 = r25.deviceId;
              r26 = Reflect.apply(r27, r14, [r26]);
              r25 = r25.name;
              if (r25) { block = 804; continue; }
              r26 = r24;
              r25 = r26.deviceId;
            case 804:
              handler = 1165;
              r23 = r25;
              r27 = H.globalValue("Array");
              r26 = r27.isArray;
              r25 = r24;
              r25 = r25.deviceId;
              r25 = r17[r25];
              r25 = Reflect.apply(r26, r27, [r25]);
              if (r25) { block = 844; continue; }
              r27 = [];
              block = 856; continue;
            case 844:
              handler = 1165;
              r25 = r24;
              r25 = r25.deviceId;
              r27 = r17[r25];
            case 856:
              handler = 1165;
              r26 = r27.filter;
              r25 = make29975(r16);
              r26 = Reflect.apply(r26, r27, [r25]);
              r25 = r26.slice;
              r27 = Reflect.apply(r25, r26, []);
              r26 = r27.sort;
              r25 = make29976(r9);
              r27 = Reflect.apply(r26, r27, [r25]);
              r26 = r27.slice;
              r25 = r8[0];
              r27 = Reflect.apply(r26, r27, [r5, r25]);
              r25 = r27;
              r26 = H.begin(r25);
            case 916:
              handler = 1165;
              r27 = r25;
              step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
              r28 = r26;
              if (r28 === r9) { block = 1145; continue; }
              handler = 1138;
              r22 = r27;
              r27 = r27.title;
              r30 = r0;
              if (!(typeof r27 === "string")) { block = 960; continue; }
              r27 = r22;
              r30 = r27.title;
            case 960:
              handler = 1138;
              r21 = r30;
              r28 = r8[5];
              r27 = r22;
              r20 = Reflect.apply(r28, r9, [r27]);
              r29 = r8[2];
              r28 = r24;
              r28 = r28.deviceId;
              r27 = r27.sessionId;
              r27 = Reflect.apply(r29, r9, [r28, r27, r30]);
              r19 = r27;
              r28 = r6.add;
              r28 = Reflect.apply(r28, r6, [r27]);
              r27 = r12[r27];
              r18 = r27;
              if (!r27) { block = 1068; continue; }
              r27 = r18;
              r28 = r27.title;
              r27 = r21;
              if (!(r28 === r27)) { block = 1068; continue; }
              r27 = r18;
              r28 = r27.at;
              r27 = r20;
              if (!(r28 === r27)) { block = 1068; continue; }
              r27 = r18;
              r28 = r27.device;
              r27 = r23;
              if (r28 === r27) { block = 1133; continue; }
            case 1068:
              handler = 1138;
              r28 = r4.push;
              r27 = {id: null, title: null, device: null, at: null, domain: null};
              r29 = r19;
              r27.id = r29;
              r29 = r21;
              r27.title = r29;
              r29 = r23;
              r27.device = r29;
              r29 = r20;
              r27.at = r29;
              r29 = r24;
              r29 = r29.deviceId;
              r27.domain = r29;
              r27 = Reflect.apply(r28, r4, [r27]);
              block = 916; continue;
            case 1133:
              handler = 1138;
              block = 916; continue;
            case 1138:
              handler = 1165;
              r25 = caught;
              H.close(r26, true);
              throw r25;
            case 1145:
              handler = 1165;
              block = 667; continue;
            case 1150:
              handler = 1165;
              block = 667; continue;
            case 1155:
              handler = 1165;
              block = 667; continue;
            case 1160:
              handler = 1165;
              block = 667; continue;
            case 1165:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 1172:
              handler = -1;
              r2 = [];
              r5 = H.globalValue("Object");
              r0 = r5.keys;
              r12 = Reflect.apply(r0, r5, [r12]);
              r0 = r12;
              r5 = H.begin(r0);
            case 1198:
              handler = -1;
              r12 = r0;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r12 = r5;
              if (r12 === r9) { block = 1312; continue; }
              handler = 1305;
              r11 = r13;
              r12 = r6.has;
              r12 = Reflect.apply(r12, r6, [r13]);
              if (r12) { block = 1303; continue; }
              r13 = r8[3];
              r12 = r11;
              r12 = Reflect.apply(r13, r9, [r12]);
              r10 = r12;
              if (!r12) { block = 1262; continue; }
              r13 = r3.has;
              r12 = r10;
              r12 = Reflect.apply(r13, r3, [r12]);
              if (r12) { block = 1301; continue; }
            case 1262:
              handler = 1305;
              r12 = r10;
              if (!r12) { block = 1284; continue; }
              r13 = r7.has;
              r12 = r10;
              r12 = Reflect.apply(r13, r7, [r12]);
              if (r12) { block = 1299; continue; }
            case 1284:
              handler = 1305;
              r13 = r2.push;
              r12 = r11;
              r12 = Reflect.apply(r13, r2, [r12]);
              block = 1198; continue;
            case 1299:
              handler = 1305;
              block = 1198; continue;
            case 1301:
              handler = 1305;
              block = 1198; continue;
            case 1303:
              handler = 1305;
              block = 1198; continue;
            case 1305:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 1312:
              handler = -1;
              r0 = r2.sort;
              r0 = Reflect.apply(r0, r2, []);
              r0 = {index: null, removeIds: null, removeDevices: null};
              r0.index = r4;
              r0.removeIds = r2;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r2 = Reflect.apply(r1, r2, [r3]);
              r1 = r2.sort;
              r1 = Reflect.apply(r1, r2, []);
              r0.removeDevices = r1;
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

  // F29975
  function make29975(env) {
    return H.capture(function fn29975(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r3 = env;
      r4 = r3[0];
      r0 = false;
      if (r2) {
        r3 = r2.sessionId;
        r0 = false;
        if (!(!(typeof r3 === "string"))) {
          r3 = r2.sessionId;
          r0 = false;
          if (r3) {
            r3 = r2.blank;
            r0 = false;
            if (!(r3)) {
              r5 = r2.origin;
              r3 = "subagent";
              r0 = false;
              if (!(r5 === r3)) {
                r3 = r4.has;
                r2 = r2.sessionId;
                r2 = Reflect.apply(r3, r4, [r2]);
                r0 = !r2;
              }
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F29976
  function make29976(env) {
    return H.capture(function fn29976(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg2;
      r3 = r2.updatedAt;
      r0 = 0;
      if (!(!(typeof r3 === "number"))) {
        r0 = r2.updatedAt;
      }
      r2 = arg1;
      r3 = r2.updatedAt;
      r1 = 0;
      if (!(!(typeof r3 === "number"))) {
        r1 = r2.updatedAt;
      }
      r0 = r0 - r1;
      return r0;
    }, env);
  }

  return make2979(void 0);
};

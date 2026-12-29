// Metro 2742 · useArchivedSessionOverrides
module.exports = function(H) {
  // F2743
  function make2743(env) {
    return H.capture(function module2742(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_drawerSessionKey = make18156(void 0);
      scope[3] = fn_drawerSessionKey;
      const fn_drawerWorkspaceKey = make18157(void 0);
      scope[4] = fn_drawerWorkspaceKey;
      const fn_applyWorkspaceOverrides = make18159(scope);
      scope[5] = fn_applyWorkspaceOverrides;
      const fn_reconcileArchivedSessions = make18162(scope);
      scope[6] = fn_reconcileArchivedSessions;
      scope[7] = make18164(void 0);
      scope[8] = make18166(void 0);
      scope[9] = make18167(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PIN_OVERRIDE_HOLD_MS = void 0;
      exports.applyDeviceOverrides = make18161(scope);
      exports.applyDrawerOverrides = make18160(scope);
      exports.applySessionOverrides = make18158(void 0);
      exports.applyWorkspaceOverrides = fn_applyWorkspaceOverrides;
      exports.drawerSessionKey = fn_drawerSessionKey;
      exports.drawerWorkspaceKey = fn_drawerWorkspaceKey;
      exports.reconcileArchivedSessions = fn_reconcileArchivedSessions;
      exports.reconcilePinnedOverrides = make18168(scope);
      exports.useArchivedSessionOverrides = make18163(scope);
      exports.usePinnedOverrideHold = make18169(scope);
      exports.useUnarchivedSessions = make18165(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      exports.PIN_OVERRIDE_HOLD_MS = 30000;
      scope[10] = 30000;
      return void 0;
    }, env);
  }

  // F18156 · drawerSessionKey
  function make18156(env) {
    return H.capture(function drawerSessionKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(r4)) {
        r4 = "";
      }
      r3 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F18157 · drawerWorkspaceKey
  function make18157(env) {
    return H.capture(function drawerWorkspaceKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(r4)) {
        r4 = "";
      }
      r3 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F18158 · applySessionOverrides
  function make18158(env) {
    return H.capture(function applySessionOverrides(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = H.scope(env);
      r3 = arg1;
      r4 = arg2;
      r2[0] = r4;
      r4 = arg3;
      r2[1] = r4;
      r4 = arg4;
      r2[2] = r4;
      r1 = false;
      r2[3] = r1;
      r2[4] = r1;
      r5 = r3.map;
      r4 = make28754(r2);
      r5 = Reflect.apply(r5, r3, [r4]);
      r1 = r2[3];
      if (!(r1)) {
        return r3;
      }
      r1 = r2[4];
      if (!(r1)) {
        return r5;
      }
      r3 = r5.filter;
      r1 = void 0;
      r2 = make28755(r1);
      r7 = Reflect.apply(r3, r5, [r2]);
      r2 = [];
      r6 = 0;
      r8 = r2;
      r6 = H.append(r8, r7, r6);
      r4 = r5.filter;
      r3 = make28756(r1);
      r7 = Reflect.apply(r4, r5, [r3]);
      r8 = r2;
      r0 = H.append(r8, r7, r6);
      return r2;
    }, env);
  }

  // F18159 · applyWorkspaceOverrides
  function make18159(env) {
    return H.capture(function applyWorkspaceOverrides(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r0 = arg1;
              r10 = arg2;
              r9 = arg3;
              r8 = arg4;
              r7 = void 0;
              r1 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r2 = r9.size;
              r3 = 0;
              if (!(r2 === r3)) { block = 48; continue; }
              r2 = r8.size;
              if (r2 === r3) { block = 291; continue; }
            case 48:
              handler = -1;
              r1 = false;
              r2 = [];
              r6 = r0;
              r4 = H.begin(r6);
              r3 = null;
            case 62:
              handler = -1;
              r15 = r6;
              step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
              r16 = r4;
              if (r16 === r7) { block = 277; continue; }
              handler = 270;
              r13 = r15;
              r15 = r15.workspaceId;
              if (r15) { block = 106; continue; }
              r16 = r2.push;
              r15 = r13;
              r15 = Reflect.apply(r16, r2, [r15]);
              block = 62; continue;
            case 106:
              handler = 270;
              r17 = r14[4];
              r15 = r13;
              r16 = r15.deviceId;
              if (!(r16 == r3)) { block = 125; continue; }
              r16 = r10;
            case 125:
              handler = 270;
              r15 = r13;
              r15 = r15.workspaceId;
              r16 = Reflect.apply(r17, r7, [r16, r15]);
              r12 = r16;
              r15 = r8.has;
              r15 = Reflect.apply(r15, r8, [r16]);
              if (r15) { block = 263; continue; }
              r16 = r9.get;
              r15 = r12;
              r15 = Reflect.apply(r16, r9, [r15]);
              r11 = r15;
              if (r15 === r7) { block = 245; continue; }
              r16 = r11;
              r15 = r13;
              r15 = r15.name;
              if (!(r16 === r15)) { block = 204; continue; }
              r15 = r13;
              r15 = r15.nameKey;
              if (r15 === r7) { block = 245; continue; }
            case 204:
              handler = 270;
              r1 = true;
              r16 = r2.push;
              r15 = {};
              r18 = r13;
              r19 = r15;
              r17 = H.spread(r19, r18);
              r17 = r11;
              H.own(r15, "name", r17);
              H.own(r15, "nameKey", r7);
              r15 = Reflect.apply(r16, r2, [r15]);
              block = 258; continue;
            case 245:
              handler = 270;
              r16 = r2.push;
              r15 = r13;
              r15 = Reflect.apply(r16, r2, [r15]);
            case 258:
              handler = 270;
              block = 62; continue;
            case 263:
              handler = 270;
              r1 = true;
              block = 62; continue;
            case 270:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 277:
              handler = -1;
              r3 = r1;
              r1 = r0;
              if (!r3) { block = 289; continue; }
              r1 = r2;
            case 289:
              handler = -1;
              return r1;
            case 291:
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

  // F18160 · applyDrawerOverrides
  function make18160(env) {
    return H.capture(function applyDrawerOverrides(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      scope[2] = arg4;
      scope[3] = arg5;
      const get_map = arg1.map;
      const value = make28757(scope);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const value3 = env[5];
      const value4 = env[0];
      const value5 = env[1];
      const value6 = value5[1];
      const value7 = value4(value6);
      const get_reuseRows = value7.reuseRows;
      const value8 = get_reuseRows(arg1, value2);
      return value3(value8, arg2, arg6, arg7);
    }, env);
  }

  // F18161 · applyDeviceOverrides
  function make18161(env) {
    return H.capture(function applyDeviceOverrides(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      scope[2] = arg4;
      scope[3] = arg5;
      scope[4] = arg6;
      const get_map = arg1.map;
      const value = make28758(scope);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[1];
      const value6 = value3(value5);
      const get_reuseRows = value6.reuseRows;
      return get_reuseRows(arg1, value2);
    }, env);
  }

  // F18162 · reconcileArchivedSessions
  function make18162(env) {
    return H.capture(function reconcileArchivedSessions(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r9 = void 0;
              r14 = void 0;
              r17 = void 0;
              r1 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r2 = r0.size;
              r8 = 0;
              if (r2 === r8) { block = 609; continue; }
              r15 = arg3;
              r7 = globalThis;
              r2 = H.globalValue("Set");
              r16 = void 0;
              r25 = r16;
              r6 = Reflect.construct(r2, []);
              r2 = H.globalValue("Set");
              r5 = void 0;
              r25 = r5;
              r3 = Reflect.construct(r2, []);
              r2 = null;
              r13 = r15 == r2;
              r4 = void 0;
              if (r13) { block = 86; continue; }
              r4 = r15.length;
            case 86:
              handler = -1;
              if (!(r4 == r2)) { block = 92; continue; }
              r4 = 0;
            case 92:
              handler = -1;
              r13 = env;
              r6 = H.isObject(r6) ? r6 : r16;
              r5 = H.isObject(r3) ? r3 : r5;
              r3 = 1;
              if (r4 > r3) { block = 214; continue; }
              r16 = arg4;
              r4 = r5.add;
              r3 = r16;
              if (r16) { block = 128; continue; }
              r3 = "";
            case 128:
              handler = -1;
              r18 = arg2;
              r3 = Reflect.apply(r4, r5, [r3]);
              r3 = r18;
              r4 = H.begin(r3);
            case 142:
              handler = -1;
              r18 = r3;
              step = H.next(r4); if (step) { r18 = step.value; } else { r4 = r18 = void 0; };
              r19 = r4;
              if (r19 === r9) { block = 377; continue; }
              handler = 207;
              r17 = r18;
              r19 = r6.add;
              r21 = r13[3];
              r20 = r16;
              if (!(r20 == r2)) { block = 186; continue; }
              r18 = r17;
              r20 = r18.deviceId;
            case 186:
              handler = 207;
              r18 = r17;
              r18 = r18.sessionId;
              r18 = Reflect.apply(r21, r9, [r20, r18]);
              r18 = Reflect.apply(r19, r6, [r18]);
              block = 142; continue;
            case 207:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 214:
              handler = -1;
              if (r15) { block = 221; continue; }
              r15 = [];
            case 221:
              handler = -1;
              r3 = r15;
              r4 = H.begin(r3);
            case 227:
              handler = -1;
              r15 = r3;
              step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
              r16 = r4;
              if (r16 === r9) { block = 377; continue; }
              handler = 370;
              r14 = r15;
              r17 = r5.add;
              r16 = r15.deviceId;
              r16 = Reflect.apply(r17, r5, [r16]);
              r17 = r15.groups;
              r15 = r17;
              r16 = H.begin(r15);
            case 274:
              handler = 370;
              r17 = r15;
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r18 = r16;
              if (r18 === r9) { block = 365; continue; }
              handler = 358;
              r19 = r17.sessions;
              r17 = r19;
              r18 = H.begin(r17);
            case 300:
              handler = 358;
              r19 = r17;
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r20 = r18;
              if (r20 === r9) { block = 356; continue; }
              handler = 349;
              r20 = r6.add;
              r22 = r13[3];
              r21 = r14;
              r21 = r21.deviceId;
              r19 = r19.sessionId;
              r19 = Reflect.apply(r22, r9, [r21, r19]);
              r19 = Reflect.apply(r20, r6, [r19]);
              block = 300; continue;
            case 349:
              handler = 358;
              r17 = caught;
              H.close(r18, true);
              throw r17;
            case 356:
              handler = 358;
              block = 274; continue;
            case 358:
              handler = 370;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 365:
              handler = 370;
              block = 227; continue;
            case 370:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 377:
              handler = -1;
              r1 = null;
              r4 = r0;
              r3 = H.begin(r4);
              r2 = ":";
            case 389:
              handler = -1;
              r13 = r4;
              step = H.next(r3); if (step) { r14 = step.value; } else { r3 = r14 = void 0; };
              r13 = r3;
              if (r13 === r9) { block = 601; continue; }
              handler = 594;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r9;
              r15 = void 0;
              if (r14) { block = 434; continue; }
              r15 = r17;
            case 434:
              handler = 594;
              r12 = r15;
              r15 = void 0;
              if (r14) { block = 467; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r9;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 467; continue; }
              r15 = r17;
              r14 = r16;
            case 467:
              handler = 594;
              r11 = r15;
              if (r14) { block = 476; continue; }
              H.close(r13, false);
            case 476:
              handler = 594;
              r15 = r12;
              r14 = r15.slice;
              r13 = r15.indexOf;
              r13 = Reflect.apply(r13, r15, [r2]);
              r10 = Reflect.apply(r14, r15, [r8, r13]);
              r13 = r11;
              if (!r13) { block = 589; continue; }
              r14 = r5.has;
              r13 = r10;
              r13 = Reflect.apply(r14, r5, [r13]);
              if (!r13) { block = 589; continue; }
              r14 = r6.has;
              r13 = r12;
              r13 = Reflect.apply(r14, r6, [r13]);
              if (r13) { block = 589; continue; }
              r15 = r1;
              if (r15) { block = 568; continue; }
              r13 = H.globalValue("Map");
              r14 = void 0;
              r25 = r14;
              r24 = r0;
              r13 = Reflect.construct(r13, [r24]);
              r15 = H.isObject(r13) ? r13 : r14;
            case 568:
              handler = 594;
              r1 = r15;
              r14 = r15.delete;
              r13 = r12;
              r13 = Reflect.apply(r14, r15, [r13]);
              block = 389; continue;
            case 589:
              handler = 594;
              block = 389; continue;
            case 594:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 601:
              handler = -1;
              if (r1) { block = 607; continue; }
              r1 = r0;
            case 607:
              handler = -1;
              return r1;
            case 609:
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

  // F18163 · useArchivedSessionOverrides
  function make18163(env) {
    return H.capture(function useArchivedSessionOverrides(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = H.scope(env);
            r12 = arg1;
            r5[0] = r12;
            r13 = arg2;
            r5[1] = r13;
            r11 = arg3;
            r5[2] = r11;
            r6 = r7[0];
            r4 = r7[1];
            r4 = r4[2];
            r2 = void 0;
            r4 = Reflect.apply(r6, r2, [r4]);
            r4 = r4.c;
            r0 = 11;
            r6 = Reflect.apply(r4, r2, [r0]);
            r4 = r7[2];
            r8 = r4.useState;
            r7 = r7[7];
            r7 = Reflect.apply(r8, r2, [r7]);
            r10 = r7;
            r9 = H.begin(r10);
            r7 = r10;
            step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
            r7 = r9;
            r1 = r7 === r2;
            r7 = void 0;
            if (r1) { block = 105; continue; }
            r7 = r8;
          case 105:
            r8 = void 0;
            if (r1) { block = 135; continue; }
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r14 = r9;
            r3 = r14 === r2;
            r8 = void 0;
            r1 = r3;
            if (r3) { block = 135; continue; }
            r8 = r10;
            r1 = r3;
          case 135:
            r5[3] = r8;
            if (r1) { block = 145; continue; }
            H.close(r9, false);
          case 145:
            r9 = r6[0];
            if (!(r9 === r13)) { block = 175; continue; }
            r9 = r6[1];
            if (!(r9 === r12)) { block = 175; continue; }
            r9 = r6[2];
            if (!(r9 === r11)) { block = 175; continue; }
            r9 = r6[3];
            block = 210; continue;
          case 175:
            r5 = make28759(r5);
            r0 = 0;
            r6[r0] = r13;
            r0 = 1;
            r6[r0] = r12;
            r0 = 2;
            r6[r0] = r11;
            r0 = 3;
            r6[r0] = r5;
            r9 = r5;
          case 210:
            r5 = r6[4];
            if (!(r5 === r13)) { block = 248; continue; }
            r5 = r6[5];
            if (!(r5 === r7)) { block = 248; continue; }
            r5 = r6[6];
            if (!(r5 === r12)) { block = 248; continue; }
            r5 = r6[7];
            if (!(r5 === r11)) { block = 248; continue; }
            r5 = r6[8];
            block = 306; continue;
          case 248:
            r10 = [];
            r10[0] = r7;
            r10[1] = r12;
            r10[2] = r13;
            r10[3] = r11;
            r0 = 4;
            r6[r0] = r13;
            r0 = 5;
            r6[r0] = r7;
            r0 = 6;
            r6[r0] = r12;
            r0 = 7;
            r6[r0] = r11;
            r0 = 8;
            r6[r0] = r10;
            r5 = r10;
          case 306:
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r2, [r9, r5]);
            r4 = r6[9];
            if (!(r4 === r7)) { block = 331; continue; }
            r4 = r6[10];
            block = 362; continue;
          case 331:
            r5 = {hidden: null, setHidden: null};
            r5.hidden = r7;
            r5.setHidden = r8;
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r5;
            r4 = r5;
          case 362:
            return r4;
        }
      }
    }, env);
  }

  // F18164 · _temp
  function make18164(env) {
    return H.capture(function _temp() {
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F18165 · useUnarchivedSessions
  function make18165(env) {
    return H.capture(function useUnarchivedSessions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = H.scope(env);
            r13 = arg1;
            r5[0] = r13;
            r6 = r7[0];
            r4 = r7[1];
            r4 = r4[2];
            r2 = void 0;
            r4 = Reflect.apply(r6, r2, [r4]);
            r4 = r4.c;
            r0 = 11;
            r6 = Reflect.apply(r4, r2, [r0]);
            r4 = r7[2];
            r8 = r4.useState;
            r7 = r7[9];
            r7 = Reflect.apply(r8, r2, [r7]);
            r10 = r7;
            r8 = H.begin(r10);
            r7 = r10;
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r7 = r8;
            r1 = r7 === r2;
            r7 = void 0;
            if (r1) { block = 91; continue; }
            r7 = r9;
          case 91:
            r5[1] = r7;
            r9 = void 0;
            if (r1) { block = 125; continue; }
            step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
            r11 = r8;
            r3 = r11 === r2;
            r9 = void 0;
            r1 = r3;
            if (r3) { block = 125; continue; }
            r9 = r10;
            r1 = r3;
          case 125:
            r5[2] = r9;
            if (r1) { block = 135; continue; }
            H.close(r8, false);
          case 135:
            r10 = r6[0];
            r8 = globalThis;
            r11 = H.globalValue("Symbol");
            r9 = r11.for;
            r14 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r9, r11, [r14]);
            if (r10 === r9) { block = 171; continue; }
            r10 = r6[0];
            block = 185; continue;
          case 171:
            r9 = make28760(r5);
            r0 = 0;
            r6[r0] = r9;
            r10 = r9;
          case 185:
            r11 = r6[1];
            r12 = H.globalValue("Symbol");
            r9 = r12.for;
            r9 = Reflect.apply(r9, r12, [r14]);
            if (r11 === r9) { block = 215; continue; }
            r9 = r6[1];
            block = 230; continue;
          case 215:
            r11 = make28761(r5);
            r0 = 1;
            r6[r0] = r11;
            r9 = r11;
          case 230:
            r11 = r6[2];
            r12 = H.globalValue("Symbol");
            r8 = r12.for;
            r8 = Reflect.apply(r8, r12, [r14]);
            if (r11 === r8) { block = 260; continue; }
            r8 = r6[2];
            block = 275; continue;
          case 260:
            r11 = make28762(r5);
            r0 = 2;
            r6[r0] = r11;
            r8 = r11;
          case 275:
            r11 = r6[3];
            if (!(r11 === r13)) { block = 302; continue; }
            r12 = r6[4];
            r11 = r7.size;
            if (!(r12 === r11)) { block = 302; continue; }
            r11 = r6[5];
            block = 336; continue;
          case 302:
            r5 = make28763(r5);
            r0 = 3;
            r6[r0] = r13;
            r12 = r7.size;
            r0 = 4;
            r6[r0] = r12;
            r0 = 5;
            r6[r0] = r5;
            r11 = r5;
          case 336:
            r5 = r6[6];
            if (!(r5 === r13)) { block = 358; continue; }
            r5 = r6[7];
            if (!(r5 === r7)) { block = 358; continue; }
            r5 = r6[8];
            block = 394; continue;
          case 358:
            r12 = [];
            r12[0] = r13;
            r12[1] = r7;
            r0 = 6;
            r6[r0] = r13;
            r0 = 7;
            r6[r0] = r7;
            r0 = 8;
            r6[r0] = r12;
            r5 = r12;
          case 394:
            r4 = r4.useEffect;
            r4 = Reflect.apply(r4, r2, [r11, r5]);
            r4 = r6[9];
            if (!(r4 === r7)) { block = 419; continue; }
            r4 = r6[10];
            block = 462; continue;
          case 419:
            r5 = {hidden: null, hide: null, hideMany: null, restore: null};
            r5.hidden = r7;
            r5.hide = r10;
            r5.hideMany = r9;
            r5.restore = r8;
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r5;
            r4 = r5;
          case 462:
            return r4;
        }
      }
    }, env);
  }

  // F18166 · _temp3
  function make18166(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg1;
      r4 = r0.deviceId;
      r3 = r0.sessionId;
      if (!(r4)) {
        r4 = "";
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F18167 · _temp2
  function make18167(env) {
    return H.capture(function _temp2() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F18168 · reconcilePinnedOverrides
  function make18168(env) {
    return H.capture(function reconcilePinnedOverrides(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(null);
              r0 = arg1;
              r2[0] = r0;
              r12 = arg4;
              r4 = void 0;
              r9 = void 0;
              r13 = void 0;
              r1 = r0.size;
              r3 = 0;
              if (r1 === r3) { block = 394; continue; }
              r10 = arg3;
              r1 = globalThis;
              r5 = H.globalValue("Set");
              r6 = void 0;
              r20 = r6;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r6;
              r2[1] = r5;
              r11 = null;
              r7 = r10 == r11;
              r6 = void 0;
              if (r7) { block = 82; continue; }
              r6 = r10.length;
            case 82:
              handler = -1;
              if (!(r6 == r11)) { block = 88; continue; }
              r6 = 0;
            case 88:
              handler = -1;
              r8 = env;
              r7 = make28764(r2);
              r2 = 1;
              if (r6 > r2) { block = 180; continue; }
              r14 = arg2;
              r2 = r14;
              r6 = H.begin(r2);
            case 112:
              handler = -1;
              r14 = r2;
              step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
              r15 = r6;
              if (r15 === r4) { block = 318; continue; }
              handler = 173;
              r13 = r14;
              r17 = r8[3];
              r16 = r12;
              if (!(r16 == r11)) { block = 151; continue; }
              r14 = r13;
              r16 = r14.deviceId;
            case 151:
              handler = 173;
              r15 = r13;
              r14 = r15.sessionId;
              r14 = Reflect.apply(r17, r4, [r16, r14]);
              r14 = Reflect.apply(r7, r4, [r14, r15]);
              block = 112; continue;
            case 173:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 180:
              handler = -1;
              if (r10) { block = 187; continue; }
              r10 = [];
            case 187:
              handler = -1;
              r2 = r10;
              r6 = H.begin(r2);
            case 193:
              handler = -1;
              r10 = r2;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r4) { block = 318; continue; }
              handler = 311;
              r9 = r10;
              r12 = r10.groups;
              r10 = r12;
              r11 = H.begin(r10);
            case 222:
              handler = 311;
              r12 = r10;
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r13 = r11;
              if (r13 === r4) { block = 309; continue; }
              handler = 302;
              r14 = r12.sessions;
              r12 = r14;
              r13 = H.begin(r12);
            case 248:
              handler = 302;
              r14 = r12;
              step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
              r14 = r13;
              if (r14 === r4) { block = 300; continue; }
              handler = 293;
              r17 = r8[3];
              r14 = r9;
              r16 = r14.deviceId;
              r14 = r15.sessionId;
              r14 = Reflect.apply(r17, r4, [r16, r14]);
              r14 = Reflect.apply(r7, r4, [r14, r15]);
              block = 248; continue;
            case 293:
              handler = 302;
              r12 = caught;
              H.close(r13, true);
              throw r12;
            case 300:
              handler = 302;
              block = 222; continue;
            case 302:
              handler = 311;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 309:
              handler = 311;
              block = 193; continue;
            case 311:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 318:
              handler = -1;
              r2 = r5.size;
              if (r2 === r3) { block = 392; continue; }
              r1 = H.globalValue("Map");
              r2 = void 0;
              r20 = r2;
              r19 = r0;
              r1 = Reflect.construct(r1, [r19]);
              r1 = H.isObject(r1) ? r1 : r2;
              r2 = r5;
              r3 = H.begin(r2);
            case 357:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r4) { block = 390; continue; }
              handler = 383;
              r5 = r1.delete;
              r5 = Reflect.apply(r5, r1, [r6]);
              block = 357; continue;
            case 383:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 390:
              handler = -1;
              return r1;
            case 392:
              handler = -1;
              return r0;
            case 394:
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

  // F18169 · usePinnedOverrideHold
  function make18169(env) {
    return H.capture(function usePinnedOverrideHold(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = H.scope(null);
            r6 = arg1;
            r4[0] = r6;
            r7 = arg2;
            r8 = r3[0];
            r5 = r3[1];
            r5 = r5[2];
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.c;
            r0 = 6;
            r5 = Reflect.apply(r5, r1, [r0]);
            if (!(r7 === r1)) { block = 59; continue; }
            r7 = r3[10];
          case 59:
            r4[1] = r7;
            r10 = r5[0];
            r8 = globalThis;
            r12 = H.globalValue("Symbol");
            r9 = r12.for;
            r11 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r9, r12, [r11]);
            if (r10 === r9) { block = 99; continue; }
            r10 = r5[0];
            block = 129; continue;
          case 99:
            r9 = H.globalValue("Set");
            r12 = void 0;
            r15 = r12;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r12;
            r0 = 0;
            r5[r0] = r9;
            r10 = r9;
          case 129:
            r3 = r3[2];
            r9 = r3.useRef;
            r9 = Reflect.apply(r9, r1, [r10]);
            r4[2] = r9;
            r9 = r5[1];
            r10 = H.globalValue("Symbol");
            r8 = r10.for;
            r8 = Reflect.apply(r8, r10, [r11]);
            if (r9 === r8) { block = 181; continue; }
            r9 = r5[1];
            r8 = r5[2];
            block = 210; continue;
          case 181:
            r10 = make28765(r4);
            r11 = [];
            r0 = 1;
            r5[r0] = r10;
            r0 = 2;
            r5[r0] = r11;
            r8 = r11;
            r9 = r10;
          case 210:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r9, r8]);
            r3 = r5[3];
            if (!(r3 === r7)) { block = 243; continue; }
            r3 = r5[4];
            if (!(r3 === r6)) { block = 243; continue; }
            r3 = r5[5];
            block = 272; continue;
          case 243:
            r4 = make28766(r4);
            r0 = 3;
            r5[r0] = r7;
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r4;
            r3 = r4;
          case 272:
            return r3;
        }
      }
    }, env);
  }

  // F28754
  function make28754(env) {
    return H.capture(function fn28754(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r8 = r3[0];
            r7 = r2.sessionId;
            if (r8) { block = 22; continue; }
            r8 = "";
          case 22:
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = ":";
            r4 = "";
            r7 = Reflect.apply(r6, r4, [r8, r5, r7]);
            r5 = r3[2];
            r4 = r5.get;
            r5 = Reflect.apply(r4, r5, [r7]);
            r6 = r3[1];
            r4 = r6.get;
            r4 = Reflect.apply(r4, r6, [r7]);
            r1 = void 0;
            if (r5 === r1) { block = 93; continue; }
            r6 = r2.title;
            if (!(r5 === r6)) { block = 107; continue; }
          case 93:
            if (r4 === r1) { block = 168; continue; }
            r6 = r2.pinned;
            if (r4 === r6) { block = 168; continue; }
          case 107:
            r0 = true;
            r3[3] = r0;
            if (r4 === r1) { block = 121; continue; }
            r3[4] = r0;
          case 121:
            r3 = {};
            r11 = r3;
            r10 = r2;
            r6 = H.spread(r11, r10);
            r0 = null;
            if (!(r5 == r0)) { block = 144; continue; }
            r5 = r2.title;
          case 144:
            H.own(r3, "title", r5);
            if (!(r4 == r0)) { block = 160; continue; }
            r4 = r2.pinned;
          case 160:
            H.own(r3, "pinned", r4);
            return r3;
          case 168:
            return r2;
        }
      }
    }, env);
  }

  // F28755
  function make28755(env) {
    return H.capture(function fn28755(arg1) {
      return arg1.pinned;
    }, env);
  }

  // F28756
  function make28756(env) {
    return H.capture(function fn28756(arg1) {
      const get_pinned = arg1.pinned;
      return !get_pinned;
    }, env);
  }

  // F28757
  function make28757(env) {
    return H.capture(function fn28757(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r6 = arg1;
      r8 = r6.deviceId;
      r1 = null;
      if (!(!(r8 == r1))) {
        r8 = r3[0];
      }
      r4 = H.scope(env);
      r4[0] = r8;
      r5 = r3[1];
      r5 = r5.size;
      r0 = 0;
      if (!(r5 === r0)) {
        r7 = r6.sessions;
        r5 = r7.filter;
        r4 = make34983(r4);
        r7 = Reflect.apply(r5, r7, [r4]);
      } else {
        r7 = r6.sessions;
      }
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[1];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.reuseRows;
      r4 = r6.sessions;
      r4 = Reflect.apply(r5, r1, [r4, r7]);
      r7 = r3[2];
      r5 = r3[3];
      r3 = H.scope(null);
      r3[0] = r8;
      r3[1] = r7;
      r3[2] = r5;
      r2 = false;
      r3[3] = r2;
      r3[4] = r2;
      r7 = r4.map;
      r5 = make28754(r3);
      r8 = Reflect.apply(r7, r4, [r5]);
      r2 = r3[3];
      r5 = r4;
      if (r2) {
        r2 = r3[4];
        r5 = r8;
        if (r2) {
          r4 = r8.filter;
          r3 = make28755(r1);
          r10 = Reflect.apply(r4, r8, [r3]);
          r3 = [];
          r11 = r3;
          r9 = 0;
          r9 = H.append(r11, r10, r9);
          r7 = r8.filter;
          r4 = make28756(r1);
          r10 = Reflect.apply(r7, r8, [r4]);
          r11 = r3;
          r0 = H.append(r11, r10, r9);
          r5 = r3;
        }
      }
      r4 = r6.sessions;
      r3 = r6;
      if (!(r5 === r4)) {
        r4 = {};
        r11 = r4;
        r10 = r6;
        r6 = H.spread(r11, r10);
        H.own(r4, "sessions", r5);
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F28758
  function make28758(env) {
    return H.capture(function fn28758(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r4 = arg1;
      r1 = env.p;
      r8 = r4.groups;
      r6 = r4.deviceId;
      r10 = r2[0];
      r9 = r2[1];
      r7 = r2[2];
      r12 = r2[3];
      r11 = r2[4];
      r2 = H.scope(r1);
      r2[0] = r6;
      r2[1] = r10;
      r2[2] = r9;
      r2[3] = r7;
      r7 = r8.map;
      r2 = make28757(r2);
      r7 = Reflect.apply(r7, r8, [r2]);
      r2 = r1[5];
      r9 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r9, r0, [r1]);
      r1 = r1.reuseRows;
      r14 = Reflect.apply(r1, r0, [r8, r7]);
      r15 = void 0;
      r13 = r6;
      r3 = Reflect.apply(r2, r15, [r14, r13, r12, r11]);
      r2 = r4.groups;
      r1 = r4;
      if (!(r3 === r2)) {
        r2 = {};
        r14 = r2;
        r13 = r4;
        r4 = H.spread(r14, r13);
        H.own(r2, "groups", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F28759 · t0
  function make28759(env) {
    return H.capture(function t0() {
      const value = env[3];
      const value2 = make34984(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F28760 · t0
  function make28760(env) {
    return H.capture(function t0(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const value2 = make34985(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F28761 · t1
  function make28761(env) {
    return H.capture(function t1(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const value2 = make34986(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F28762 · t2
  function make28762(env) {
    return H.capture(function t2(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[2];
      const value2 = make34987(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F28763 · t3
  function make28763(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[1];
      r2 = r2.size;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = H.scope(null);
        r4 = globalThis;
        r6 = H.globalValue("Set");
        r7 = r3[0];
        r5 = r7.map;
        r4 = env.p;
        r4 = r4[8];
        r8 = Reflect.apply(r5, r7, [r4]);
        r5 = void 0;
        r9 = r5;
        r4 = Reflect.construct(r6, [r8]);
        r4 = H.isObject(r4) ? r4 : r5;
        r2[0] = r4;
        r3 = r3[2];
        r1 = void 0;
        r2 = make34988(r2);
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28764 · settle
  function make28764(env) {
    return H.capture(function settle(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = arg1;
      r5 = r1[0];
      r2 = r5.has;
      r2 = Reflect.apply(r2, r5, [r3]);
      if (r2) {
        r2 = arg2;
        r4 = globalThis;
        r4 = H.globalValue("Boolean");
        r2 = r2.pinned;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r2]);
        r2 = r5.get;
        r2 = Reflect.apply(r2, r5, [r3]);
        if (!(!(r4 === r2))) {
          r2 = r1[1];
          r1 = r2.add;
          r1 = Reflect.apply(r1, r2, [r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28765 · t2
  function make28765(env) {
    return H.capture(function t2() {
      return make34989(env);
    }, env);
  }

  // F28766 · t4
  function make28766(env) {
    return H.capture(function t4(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[1];
      const value2 = make34990(scope);
      const value3 = global_setTimeout(value2, value);
      scope[1] = value3;
      const value4 = env[2];
      const get_current = value4.current;
      const get_add = get_current.add;
      Reflect.apply(get_add, get_current, [value3]);
      return void 0;
    }, env);
  }

  // F34983
  function make34983(env) {
    return H.capture(function fn34983(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r2 = env.p;
      r3 = r2[1];
      r2 = r3.has;
      r4 = env;
      r7 = r4[0];
      r0 = null;
      if (!(!(r7 == r0))) {
        r7 = r1.deviceId;
      }
      r6 = r1.sessionId;
      if (!(r7)) {
        r7 = "";
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r4 = ":";
      r1 = "";
      r1 = Reflect.apply(r5, r1, [r7, r4, r6]);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = !r1;
      return r0;
    }, env);
  }

  // F34984
  function make34984(env) {
    return H.capture(function fn34984(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = env[2];
      return value(arg1, value2, value3, value4);
    }, env);
  }

  // F34985
  function make34985(env) {
    return H.capture(function fn34985(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = r4.has;
      r1 = env;
      r3 = r1[0];
      r1 = Reflect.apply(r0, r4, [r3]);
      r0 = r4;
      if (!(r1)) {
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r2 = void 0;
        r6 = r2;
        r5 = r4;
        r1 = Reflect.construct(r1, [r5]);
        r2 = H.isObject(r1) ? r1 : r2;
        r1 = r2.add;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F34986
  function make34986(env) {
    return H.capture(function fn34986(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r6 = void 0;
              r0 = null;
              r2 = env;
              r2 = r2[0];
              r4 = r2;
              r3 = H.begin(r4);
              r2 = globalThis;
            case 24:
              handler = -1;
              r7 = r4;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r7 = r3;
              if (r7 === r5) { block = 111; continue; }
              handler = 104;
              r6 = r8;
              r7 = r1.has;
              r7 = Reflect.apply(r7, r1, [r8]);
              if (r7) { block = 102; continue; }
              r9 = r0;
              if (r9) { block = 84; continue; }
              r7 = H.globalValue("Set");
              r8 = void 0;
              r11 = r8;
              r10 = r1;
              r7 = Reflect.construct(r7, [r10]);
              r9 = H.isObject(r7) ? r7 : r8;
            case 84:
              handler = 104;
              r0 = r9;
              r8 = r9.add;
              r7 = r6;
              r7 = Reflect.apply(r8, r9, [r7]);
              block = 24; continue;
            case 102:
              handler = 104;
              block = 24; continue;
            case 104:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 111:
              handler = -1;
              if (r0) { block = 117; continue; }
              r0 = r1;
            case 117:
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

  // F34987
  function make34987(env) {
    return H.capture(function fn34987(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = r3.has;
      r1 = env;
      r2 = r1[0];
      r0 = Reflect.apply(r0, r3, [r2]);
      if (!(r0)) {
        return r3;
      }
      r0 = globalThis;
      r0 = H.globalValue("Set");
      r1 = void 0;
      r5 = r1;
      r4 = r3;
      r0 = Reflect.construct(r0, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      r1 = r0.delete;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F34988
  function make34988(env) {
    return H.capture(function fn34988(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r1 = arg1;
              r5 = void 0;
              r6 = void 0;
              r0 = null;
              r4 = r1;
              r3 = H.begin(r4);
              r2 = globalThis;
            case 20:
              handler = -1;
              r8 = r4;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r8 = r3;
              if (r8 === r5) { block = 111; continue; }
              handler = 104;
              r6 = r10;
              r9 = r7[0];
              r8 = r9.has;
              r8 = Reflect.apply(r8, r9, [r10]);
              if (r8) { block = 102; continue; }
              r10 = r0;
              if (r10) { block = 84; continue; }
              r8 = H.globalValue("Set");
              r9 = void 0;
              r12 = r9;
              r11 = r1;
              r8 = Reflect.construct(r8, [r11]);
              r10 = H.isObject(r8) ? r8 : r9;
            case 84:
              handler = 104;
              r0 = r10;
              r9 = r10.delete;
              r8 = r6;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 20; continue;
            case 102:
              handler = 104;
              block = 20; continue;
            case 104:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 111:
              handler = -1;
              if (r0) { block = 117; continue; }
              r0 = r1;
            case 117:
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

  // F34989
  function make34989(env) {
    return H.capture(function fn34989() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r0 = r0.current;
              r4 = r0;
              r3 = H.begin(r4);
              r2 = globalThis;
              r0 = void 0;
            case 22:
              handler = -1;
              r5 = r4;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 56; continue; }
              handler = 49;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 22; continue;
            case 49:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 56:
              handler = -1;
              r1 = r1[2];
              r2 = r1.current;
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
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

  // F34990
  function make34990(env) {
    return H.capture(function fn34990() {
      const get_p = env.p;
      const value = get_p[2];
      const get_current = value.current;
      const get_delete = get_current.delete;
      const value2 = env[1];
      Reflect.apply(get_delete, get_current, [value2]);
      const value3 = get_p[0];
      const value4 = make37813(env);
      value3(value4);
      return void 0;
    }, env);
  }

  // F37813
  function make37813(env) {
    return H.capture(function fn37813(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = r3.has;
      r1 = env;
      r2 = r1[0];
      r0 = Reflect.apply(r0, r3, [r2]);
      if (!(r0)) {
        return r3;
      }
      r0 = globalThis;
      r0 = H.globalValue("Map");
      r1 = void 0;
      r5 = r1;
      r4 = r3;
      r0 = Reflect.construct(r0, [r4]);
      r0 = H.isObject(r0) ? r0 : r1;
      r1 = r0.delete;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  return make2743(void 0);
};

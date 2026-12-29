// Metro 2759 · workspacePinKey
module.exports = function(H) {
  // F2760
  function make2760(env) {
    return H.capture(function module2759(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make18228(void 0);
      const fn_workspacePinKey = make18229(void 0);
      scope[3] = fn_workspacePinKey;
      scope[5] = make18230(scope);
      const fn_applyWorkspacePins = make18231(scope);
      scope[6] = fn_applyWorkspacePins;
      scope[8] = make18234(scope);
      const fn_flattenDrawerSessions = make18235(void 0);
      scope[9] = fn_flattenDrawerSessions;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyWorkspacePins = fn_applyWorkspacePins;
      exports.filterDrawerByTag = make18237(scope);
      exports.flattenDrawerSessions = fn_flattenDrawerSessions;
      exports.orderDrawerGroups = make18233(scope);
      exports.orderFlatSessionsByUse = make18236(void 0);
      exports.projectLocalOrder = make18232(void 0);
      exports.scopeDrawerGroups = make18239(void 0);
      exports.searchDrawerSessions = make18238(scope);
      exports.workspacePinKey = fn_workspacePinKey;
      const global_WeakMap = H.globalValue("WeakMap");
      const value2 = Reflect.construct(global_WeakMap, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[4] = value3;
      const value4 = {workspaces: null, sessions: null};
      const value5 = {};
      value4.workspaces = value5;
      const value6 = {};
      value4.sessions = value6;
      scope[7] = value4;
      return void 0;
    }, env);
  }

  // F18228 · byUpdated
  function make18228(env) {
    return H.capture(function byUpdated(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r6 = arg1;
      r5 = arg2;
      r7 = r5.updatedAt;
      r4 = r6.updatedAt;
      r4 = r7 - r4;
      if (!(r4)) {
        r8 = r6.sessionId;
        r7 = r5.sessionId;
        r3 = r8 < r7;
        r1 = -1;
        if (!(r3)) {
          r6 = r6.sessionId;
          r5 = r5.sessionId;
          r3 = r6 > r5;
          r0 = 0;
          if (r3) {
            r0 = 1;
          }
          r1 = r0;
        }
        r4 = r1;
      }
      return r4;
    }, env);
  }

  // F18229 · workspacePinKey
  function make18229(env) {
    return H.capture(function workspacePinKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg2;
      r0 = null;
      if (r5) {
        r4 = arg1;
        if (!(r4)) {
          r4 = "";
        }
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r2 = ":";
        r1 = "";
        r0 = Reflect.apply(r3, r1, [r4, r2, r5]);
      }
      return r0;
    }, env);
  }

  // F18230 · shellPinned
  function make18230(env) {
    return H.capture(function shellPinned(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = r1.pinned;
      r0 = true;
      if (!(r2 === r0)) {
        r2 = env;
        r5 = r2[4];
        r2 = r5.get;
        r2 = Reflect.apply(r2, r5, [r1]);
        if (!(r2)) {
          r3 = {};
          r7 = r3;
          r6 = r1;
          r4 = H.spread(r7, r6);
          H.own(r3, "pinned", r0);
          r4 = r5.set;
          r4 = Reflect.apply(r4, r5, [r1, r3]);
          return r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F18231 · applyWorkspacePins
  function make18231(env) {
    return H.capture(function applyWorkspacePins(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r0 = arg1;
              r6 = arg2;
              r9 = void 0;
              r11 = void 0;
              r10 = void 0;
              r1 = r6.length;
              r4 = 0;
              if (r1 === r4) { block = 266; continue; }
              r1 = r0.length;
              if (r1 === r4) { block = 266; continue; }
              r1 = H.scope(null);
              r2 = globalThis;
              r5 = H.globalValue("Map");
              r3 = r6.map;
              r2 = make28904(r9);
              r18 = Reflect.apply(r3, r6, [r2]);
              r3 = void 0;
              r19 = r3;
              r2 = Reflect.construct(r5, [r18]);
              r8 = H.isObject(r2) ? r2 : r3;
              r1[0] = r8;
              r2 = [];
              r3 = [];
              r7 = r0;
              r6 = H.begin(r7);
              r5 = null;
            case 105:
              handler = -1;
              r13 = r7;
              step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
              r14 = r6;
              if (r14 === r9) { block = 212; continue; }
              handler = 205;
              r11 = r13;
              r15 = r12[3];
              r14 = r13.deviceId;
              r13 = r13.workspaceId;
              r13 = Reflect.apply(r15, r9, [r14, r13]);
              r10 = r13;
              if (r13 === r5) { block = 166; continue; }
              r14 = r8.has;
              r13 = r10;
              r13 = Reflect.apply(r14, r8, [r13]);
              if (r13) { block = 181; continue; }
            case 166:
              handler = 205;
              r14 = r3.push;
              r13 = r11;
              r13 = Reflect.apply(r14, r3, [r13]);
              block = 203; continue;
            case 181:
              handler = 205;
              r14 = r2.push;
              r15 = r12[5];
              r13 = r11;
              r13 = Reflect.apply(r15, r9, [r13]);
              r13 = Reflect.apply(r14, r2, [r13]);
            case 203:
              handler = 205;
              block = 105; continue;
            case 205:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 212:
              handler = -1;
              r5 = r2.length;
              if (r5 === r4) { block = 264; continue; }
              r5 = r2.sort;
              r1 = make28905(r1);
              r1 = Reflect.apply(r5, r2, [r1]);
              r1 = [];
              r18 = r1;
              r17 = r2;
              r16 = 0;
              r16 = H.append(r18, r17, r16);
              r18 = r1;
              r17 = r3;
              r2 = H.append(r18, r17, r16);
              return r1;
            case 264:
              handler = -1;
              return r0;
            case 266:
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

  // F18232 · projectLocalOrder
  function make18232(env) {
    return H.capture(function projectLocalOrder(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r8 = arg2;
      r3 = H.scope(env);
      r1 = void 0;
      r2 = make28909(r1);
      r3[0] = r2;
      r2 = r4;
      if (r8) {
        r5 = r8.length;
        r0 = 0;
        r2 = r4;
        if (!(r5 === r0)) {
          r5 = globalThis;
          r6 = H.globalValue("Map");
          r7 = void 0;
          r12 = r7;
          r6 = Reflect.construct(r6, []);
          r6 = H.isObject(r6) ? r6 : r7;
          r3[1] = r6;
          r7 = r8.forEach;
          r6 = make28906(r3);
          r6 = Reflect.apply(r7, r8, [r6]);
          r5 = H.globalValue("Map");
          r6 = void 0;
          r12 = r6;
          r5 = Reflect.construct(r5, []);
          r5 = H.isObject(r5) ? r5 : r6;
          r3[2] = r5;
          r6 = r4.forEach;
          r5 = make28907(r3);
          r5 = Reflect.apply(r6, r4, [r5]);
          r5 = [];
          r11 = r5;
          r10 = r4;
          r9 = 0;
          r0 = H.append(r11, r10, r9);
          r4 = r5.sort;
          r3 = make28908(r3);
          r2 = Reflect.apply(r4, r5, [r3]);
        }
      }
      return r2;
    }, env);
  }

  // F18233 · orderDrawerGroups
  function make18233(env) {
    return H.capture(function orderDrawerGroups(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arguments[2];
              r3 = void 0;
              if (!(r6 === r3)) { block = 13; continue; }
              r6 = [];
            case 13:
              handler = -1;
              r0 = env;
              r7 = arguments[3];
              if (!(r7 === r3)) { block = 27; continue; }
              r7 = r0[7];
            case 27:
              handler = -1;
              r1 = H.scope(env);
              r4 = arg1;
              r5 = arg2;
              r1[0] = r7;
              r13 = void 0;
              r12 = void 0;
              r1[1] = r3;
              r9 = void 0;
              r1[2] = r3;
              r2 = r0[6];
              r2 = Reflect.apply(r2, r3, [r4, r6]);
              r4 = "manual";
              if (!(r5 === r4)) { block = 504; continue; }
              r5 = globalThis;
              r8 = H.globalValue("Object");
              r6 = r8.keys;
              r4 = r7.workspaces;
              r4 = Reflect.apply(r6, r8, [r4]);
              r6 = r4.length;
              r4 = 0;
              r6 = r6 > r4;
              if (r6) { block = 144; continue; }
              r10 = H.globalValue("Object");
              r8 = r10.keys;
              r7 = r7.sessions;
              r7 = Reflect.apply(r8, r10, [r7]);
              r7 = r7.length;
              r6 = r7 > r4;
            case 144:
              handler = -1;
              if (r6) { block = 164; continue; }
              r7 = r0[8];
              r6 = make28911(r0);
              r6 = Reflect.apply(r7, r3, [r2, r6]);
              return r6;
            case 164:
              handler = -1;
              r6 = H.globalValue("Map");
              r7 = void 0;
              r21 = r7;
              r6 = Reflect.construct(r6, []);
              r10 = H.isObject(r6) ? r6 : r7;
              r11 = r2;
              r7 = H.begin(r11);
              r8 = "";
              r6 = null;
            case 197:
              handler = -1;
              r14 = r11;
              step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
              r15 = r7;
              if (r15 === r3) { block = 306; continue; }
              handler = 299;
              r13 = r14;
              r15 = r10.get;
              r14 = r14.deviceId;
              if (!(r14 == r6)) { block = 231; continue; }
              r14 = r8;
            case 231:
              handler = 299;
              r14 = Reflect.apply(r15, r10, [r14]);
              r12 = r14;
              if (r14) { block = 281; continue; }
              r16 = r10.set;
              r14 = r13;
              r15 = r14.deviceId;
              if (!(r15 == r6)) { block = 262; continue; }
              r15 = r8;
            case 262:
              handler = 299;
              r17 = r13;
              r14 = [];
              r14[0] = r17;
              r14 = Reflect.apply(r16, r10, [r15, r14]);
              block = 297; continue;
            case 281:
              handler = 299;
              r16 = r12;
              r15 = r16.push;
              r14 = r13;
              r14 = Reflect.apply(r15, r16, [r14]);
            case 297:
              handler = 299;
              block = 197; continue;
            case 299:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 306:
              handler = -1;
              r5 = H.globalValue("Map");
              r6 = void 0;
              r21 = r6;
              r5 = Reflect.construct(r5, []);
              r5 = H.isObject(r5) ? r5 : r6;
              r1[1] = r5;
              r8 = make28912(r1);
              r6 = r10;
              r7 = H.begin(r6);
            case 342:
              handler = -1;
              r10 = r6;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              if (r10 === r3) { block = 444; continue; }
              handler = 437;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r3;
              r12 = void 0;
              if (r11) { block = 384; continue; }
              r12 = r14;
            case 384:
              handler = 437;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 417; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r3;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 417; continue; }
              r12 = r14;
              r11 = r13;
            case 417:
              handler = 437;
              r1[2] = r12;
              if (r11) { block = 427; continue; }
              H.close(r10, false);
            case 427:
              handler = 437;
              r10 = r9;
              r10 = Reflect.apply(r8, r3, [r10]);
              block = 342; continue;
            case 437:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 444:
              handler = -1;
              r6 = r5.size;
              r5 = r2;
              if (r6 === r4) { block = 487; continue; }
              r7 = [];
              r20 = r7;
              r19 = r2;
              r18 = 0;
              r4 = H.append(r20, r19, r18);
              r6 = r7.sort;
              r4 = make28913(r1);
              r5 = Reflect.apply(r6, r7, [r4]);
            case 487:
              handler = -1;
              r4 = r0[8];
              r1 = make28914(r1);
              r1 = Reflect.apply(r4, r3, [r5, r1]);
              return r1;
            case 504:
              handler = -1;
              r1 = r0[8];
              r0 = make28910(r0);
              r0 = Reflect.apply(r1, r3, [r2, r0]);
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

  // F18234 · reuseGroupBodies
  function make18234(env) {
    return H.capture(function reuseGroupBodies(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make28915(scope);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[0];
      const value6 = value3(value5);
      const get_reuseRows = value6.reuseRows;
      return get_reuseRows(arg1, value2);
    }, env);
  }

  // F18235 · flattenDrawerSessions
  function make18235(env) {
    return H.capture(function flattenDrawerSessions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r8 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r22 = r1;
              r0 = Reflect.construct(r0, []);
              r7 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r6 = arg1;
              r2 = H.begin(r6);
              r5 = ":";
              r4 = "";
              r3 = "default";
              r1 = null;
            case 57:
              handler = -1;
              r14 = r6;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r15 = r2;
              if (r15 === r9) { block = 273; continue; }
              handler = 266;
              r13 = r14;
              r16 = r14.sessions;
              r14 = r16;
              r15 = H.begin(r14);
            case 89:
              handler = 266;
              r16 = r14;
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r17 = r15;
              if (r17 === r9) { block = 261; continue; }
              handler = 254;
              r12 = r16;
              r16 = r13;
              r18 = r16.deviceId;
              if (!(r18 == r1)) { block = 129; continue; }
              r16 = r12;
              r18 = r16.deviceId;
            case 129:
              handler = 254;
              r11 = r18;
              if (!(r18 == r1)) { block = 139; continue; }
              r18 = r3;
            case 139:
              handler = 254;
              r16 = r12;
              r17 = r16.sessionId;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r17 = Reflect.apply(r16, r4, [r18, r5, r17]);
              r10 = r17;
              r16 = r7.has;
              r16 = Reflect.apply(r16, r7, [r17]);
              if (r16) { block = 249; continue; }
              r16 = r7.add;
              r18 = r10;
              r16 = Reflect.apply(r16, r7, [r18]);
              r17 = r0.push;
              r16 = {key: null, session: null, workspace: null, deviceId: null};
              r16.key = r18;
              r18 = r12;
              r16.session = r18;
              r18 = r13;
              r18 = r18.name;
              r16.workspace = r18;
              r18 = r11;
              r16.deviceId = r18;
              r16 = Reflect.apply(r17, r0, [r16]);
              block = 89; continue;
            case 249:
              handler = 254;
              block = 89; continue;
            case 254:
              handler = 266;
              r14 = caught;
              H.close(r15, true);
              throw r14;
            case 261:
              handler = 266;
              block = 57; continue;
            case 266:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 273:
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

  // F18236 · orderFlatSessionsByUse
  function make18236(env) {
    return H.capture(function orderFlatSessionsByUse(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r4 = arg2;
      r3[0] = r4;
      r5 = [];
      r0 = 0;
      r8 = arg1;
      r9 = r5;
      r7 = 0;
      r1 = H.append(r9, r8, r7);
      r4 = r5.sort;
      r3 = make28916(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      r5 = r3.filter;
      r2 = void 0;
      r4 = make28917(r2);
      r5 = Reflect.apply(r5, r3, [r4]);
      r4 = r5.length;
      if (!(r4 === r0)) {
        r4 = [];
        r9 = r4;
        r8 = r5;
        r7 = 0;
        r7 = H.append(r9, r8, r7);
        r6 = r3.filter;
        r5 = make28918(r2);
        r8 = Reflect.apply(r6, r3, [r5]);
        r9 = r4;
        r0 = H.append(r9, r8, r7);
        return r4;
      }
      return r3;
    }, env);
  }

  // F18237 · filterDrawerByTag
  function make18237(env) {
    return H.capture(function filterDrawerByTag(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      const get_filter = arg1.filter;
      const value = make28919(scope);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F18238 · searchDrawerSessions
  function make18238(env) {
    return H.capture(function searchDrawerSessions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r3 = arg2;
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.toLowerCase;
      r2 = Reflect.apply(r2, r3, []);
      r1[0] = r2;
      if (!(r2)) {
        r2 = [];
        return r2;
      }
      r2 = env;
      r3 = arg1;
      r2 = r2[9];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.filter;
      r1 = make28920(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F18239 · scopeDrawerGroups
  function make18239(env) {
    return H.capture(function scopeDrawerGroups(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r0 = arg1;
      r2 = arg2;
      r1[0] = r2;
      r4 = r2.kind;
      r3 = "all";
      if (!(r4 === r3)) {
        r3 = r2.kind;
        r2 = "device";
        if (!(r3 === r2)) {
          r3 = r0.filter;
          r2 = make28922(r1);
          r2 = Reflect.apply(r3, r0, [r2]);
          return r2;
        }
        r2 = r0.filter;
        r1 = make28921(r1);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F28904
  function make28904(env) {
    return H.capture(function fn28904(arg1, arg2) {
      const value = [];
      value[0] = arg1;
      value[1] = arg2;
      return value;
    }, env);
  }

  // F28905
  function make28905(env) {
    return H.capture(function fn28905(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = arg1;
      r3 = env;
      r5 = r3[0];
      r3 = r5.get;
      r9 = r2.deviceId;
      r8 = r2.workspaceId;
      r1 = null;
      r2 = null;
      if (r8) {
        if (!(r9)) {
          r9 = "";
        }
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r6 = ":";
        r4 = "";
        r2 = Reflect.apply(r7, r4, [r9, r6, r8]);
      }
      r3 = Reflect.apply(r3, r5, [r2]);
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = arg2;
      r4 = r5.get;
      r10 = r2.deviceId;
      r9 = r2.workspaceId;
      r2 = null;
      if (r9) {
        if (!(r10)) {
          r10 = "";
        }
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r8 = r6.concat;
        r7 = ":";
        r6 = "";
        r2 = Reflect.apply(r8, r6, [r10, r7, r9]);
      }
      r2 = Reflect.apply(r4, r5, [r2]);
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r2 = r3 - r2;
      return r2;
    }, env);
  }

  // F28906
  function make28906(env) {
    return H.capture(function fn28906(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r3 = r1[1];
      r1 = r3.has;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r2 = arg2;
        r1 = r3.set;
        r1 = Reflect.apply(r1, r3, [r4, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28907
  function make28907(env) {
    return H.capture(function fn28907(arg1, arg2) {
      const value = env[2];
      const get_set = value.set;
      const value2 = env[0];
      const value3 = value2(arg1);
      return Reflect.apply(get_set, value, [value3, arg2]);
    }, env);
  }

  // F28908
  function make28908(env) {
    return H.capture(function fn28908(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = arg1;
            r9 = arg2;
            r10 = r7[1];
            r4 = r10.get;
            r5 = r7[0];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r6]);
            r4 = Reflect.apply(r4, r10, [r3]);
            r8 = r10.get;
            r3 = Reflect.apply(r5, r1, [r9]);
            r3 = Reflect.apply(r8, r10, [r3]);
            if (r4 === r1) { block = 57; continue; }
            if (!(r3 === r1)) { block = 111; continue; }
          case 57:
            r8 = r7[2];
            r7 = r8.get;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = Reflect.apply(r7, r8, [r6]);
            r2 = null;
            if (!(r6 == r2)) { block = 84; continue; }
            r6 = 0;
          case 84:
            r7 = r8.get;
            r5 = Reflect.apply(r5, r1, [r9]);
            r5 = Reflect.apply(r7, r8, [r5]);
            if (!(r5 == r2)) { block = 105; continue; }
            r5 = 0;
          case 105:
            r5 = r6 - r5;
            return r5;
          case 111:
            r3 = r4 - r3;
            return r3;
        }
      }
    }, env);
  }

  // F28909
  function make28909(env) {
    return H.capture(function fn28909(arg1) {
      return arg1;
    }, env);
  }

  // F28910
  function make28910(env) {
    return H.capture(function fn28910(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_reuseRows = value4.reuseRows;
      const get_sessions = arg1.sessions;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_pinnedFirst = value6.pinnedFirst;
      const get_sessions2 = arg1.sessions;
      const value7 = [];
      H.append(value7, get_sessions2, 0);
      const get_sort = value7.sort;
      const value8 = env[2];
      const value9 = Reflect.apply(get_sort, value7, [value8]);
      const value10 = get_pinnedFirst(value9);
      return get_reuseRows(get_sessions, value10);
    }, env);
  }

  // F28911
  function make28911(env) {
    return H.capture(function fn28911(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_reuseRows = value4.reuseRows;
      const get_sessions = arg1.sessions;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_pinnedFirst = value6.pinnedFirst;
      const get_sessions2 = arg1.sessions;
      const value7 = get_pinnedFirst(get_sessions2);
      return get_reuseRows(get_sessions, value7);
    }, env);
  }

  // F28912 · _loop
  function make28912(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r2 = H.scope(env);
      r4 = arg1;
      r2[0] = r4;
      r5 = r3[2];
      r3 = r3[0];
      r3 = r3.workspaces;
      r9 = r3[r4];
      r3 = H.scope(null);
      r1 = void 0;
      r4 = make35071(r1);
      r3[0] = r4;
      r3[1] = r1;
      r3[2] = r1;
      r4 = r5;
      if (r9) {
        r6 = r9.length;
        r0 = 0;
        r4 = r5;
        if (!(r6 === r0)) {
          r6 = globalThis;
          r7 = H.globalValue("Map");
          r8 = void 0;
          r13 = r8;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r8;
          r3[1] = r7;
          r8 = r9.forEach;
          r7 = make28906(r3);
          r7 = Reflect.apply(r8, r9, [r7]);
          r6 = H.globalValue("Map");
          r7 = void 0;
          r13 = r7;
          r6 = Reflect.construct(r6, []);
          r6 = H.isObject(r6) ? r6 : r7;
          r3[2] = r6;
          r7 = r5.forEach;
          r6 = make28907(r3);
          r6 = Reflect.apply(r7, r5, [r6]);
          r6 = [];
          r12 = r6;
          r11 = r5;
          r10 = 0;
          r0 = H.append(r12, r11, r10);
          r5 = r6.sort;
          r3 = make28908(r3);
          r4 = Reflect.apply(r5, r6, [r3]);
        }
      }
      r3 = r4.forEach;
      r2 = make35072(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F28913
  function make28913(env) {
    return H.capture(function fn28913(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = arg1;
      r4 = r2.deviceId;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = "";
      }
      r6 = arg2;
      r3 = r6.deviceId;
      if (!(!(r3 == r1))) {
        r3 = "";
      }
      if (!(!(r4 === r3))) {
        r3 = env;
        r5 = r3[1];
        r4 = r5.get;
        r10 = r2.deviceId;
        if (!(!(r10 == r1))) {
          r10 = "";
        }
        r7 = r2.workspaceId;
        if (!(!(r7 == r1))) {
          r7 = "";
        }
        r2 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r3 = r3.concat;
        r9 = ":";
        r8 = "";
        r3 = Reflect.apply(r3, r8, [r10, r9, r7]);
        r3 = Reflect.apply(r4, r5, [r3]);
        if (!(!(r3 == r1))) {
          r3 = 0;
        }
        r4 = r5.get;
        r7 = r6.deviceId;
        if (!(!(r7 == r1))) {
          r7 = r8;
        }
        r6 = r6.workspaceId;
        if (!(!(r6 == r1))) {
          r6 = r8;
        }
        r2 = H.globalValue("HermesInternal");
        r2 = r2.concat;
        r2 = Reflect.apply(r2, r8, [r7, r9, r6]);
        r2 = Reflect.apply(r4, r5, [r2]);
        if (!(!(r2 == r1))) {
          r2 = 0;
        }
        r2 = r3 - r2;
        return r2;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F28914
  function make28914(env) {
    return H.capture(function fn28914(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = arg1;
      r4 = env;
      r4 = r4[0];
      r5 = r4.sessions;
      r10 = r3.deviceId;
      r2 = null;
      if (!(!(r10 == r2))) {
        r10 = "";
      }
      r9 = r3.workspaceId;
      if (!(!(r9 == r2))) {
        r9 = "";
      }
      r6 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = ":";
      r4 = "";
      r4 = Reflect.apply(r8, r4, [r10, r7, r9]);
      r10 = r5[r4];
      if (r10) {
        r4 = r10.length;
        r0 = 0;
        if (!(r4 === r0)) {
          r5 = r3.sessions;
          r4 = H.scope(null);
          r2 = void 0;
          r7 = make35073(r2);
          r4[0] = r7;
          r4[1] = r2;
          r4[2] = r2;
          r9 = r5;
          if (r10) {
            r7 = r10.length;
            r9 = r5;
            if (!(r7 === r0)) {
              r7 = H.globalValue("Map");
              r8 = void 0;
              r14 = r8;
              r7 = Reflect.construct(r7, []);
              r7 = H.isObject(r7) ? r7 : r8;
              r4[1] = r7;
              r8 = r10.forEach;
              r7 = make28906(r4);
              r7 = Reflect.apply(r8, r10, [r7]);
              r6 = H.globalValue("Map");
              r7 = void 0;
              r14 = r7;
              r6 = Reflect.construct(r6, []);
              r6 = H.isObject(r6) ? r6 : r7;
              r4[2] = r6;
              r7 = r5.forEach;
              r6 = make28907(r4);
              r6 = Reflect.apply(r7, r5, [r6]);
              r6 = [];
              r13 = r6;
              r12 = r5;
              r11 = 0;
              r1 = H.append(r13, r12, r11);
              r5 = r6.sort;
              r4 = make28908(r4);
              r9 = Reflect.apply(r5, r6, [r4]);
            }
          }
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[0];
          r4 = Reflect.apply(r5, r2, [r4]);
          r6 = r4.reuseRows;
          r5 = r3.sessions;
          r7 = r9.filter;
          r4 = make35074(r2);
          r12 = Reflect.apply(r7, r9, [r4]);
          r4 = [];
          r13 = r4;
          r11 = 0;
          r11 = H.append(r13, r12, r11);
          r8 = r9.filter;
          r7 = make35075(r2);
          r12 = Reflect.apply(r8, r9, [r7]);
          r13 = r4;
          r0 = H.append(r13, r12, r11);
          r4 = Reflect.apply(r6, r2, [r5, r4]);
          return r4;
        }
      }
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[1];
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.pinnedFirst;
      r3 = r3.sessions;
      r3 = Reflect.apply(r4, r2, [r3]);
      return r3;
    }, env);
  }

  // F28915
  function make28915(env) {
    return H.capture(function fn28915(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r1 = r1[0];
      r0 = void 0;
      r3 = Reflect.apply(r1, r0, [r4]);
      r2 = r4.sessions;
      r1 = r4;
      if (!(r3 === r2)) {
        r2 = {};
        r6 = r2;
        r5 = r4;
        r4 = H.spread(r6, r5);
        H.own(r2, "sessions", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F28916
  function make28916(env) {
    return H.capture(function fn28916(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg2;
      r4 = globalThis;
      r11 = H.globalValue("Math");
      r10 = r11.max;
      r6 = env;
      r8 = r6[0];
      r6 = r5.session;
      r6 = r6.sessionId;
      r9 = r8[r6];
      r3 = null;
      if (!(!(r9 == r3))) {
        r9 = 0;
      }
      r6 = r5.session;
      r7 = r6.updatedAt;
      if (!(r7)) {
        r7 = 0;
      }
      r6 = arg1;
      r7 = Reflect.apply(r10, r11, [r9, r7]);
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r4 = r6.session;
      r4 = r4.sessionId;
      r8 = r8[r4];
      if (!(!(r8 == r3))) {
        r8 = 0;
      }
      r4 = r6.session;
      r4 = r4.updatedAt;
      if (!(r4)) {
        r4 = 0;
      }
      r4 = Reflect.apply(r9, r10, [r8, r4]);
      r4 = r7 - r4;
      if (!(r4)) {
        r8 = r6.key;
        r7 = r5.key;
        r3 = r8 < r7;
        r1 = -1;
        if (!(r3)) {
          r6 = r6.key;
          r5 = r5.key;
          r3 = r6 > r5;
          r0 = 0;
          if (r3) {
            r0 = 1;
          }
          r1 = r0;
        }
        r4 = r1;
      }
      return r4;
    }, env);
  }

  // F28917
  function make28917(env) {
    return H.capture(function fn28917(arg1) {
      const get_session = arg1.session;
      return get_session.pinned;
    }, env);
  }

  // F28918
  function make28918(env) {
    return H.capture(function fn28918(arg1) {
      const get_session = arg1.session;
      const get_pinned = get_session.pinned;
      return !get_pinned;
    }, env);
  }

  // F28919
  function make28919(env) {
    return H.capture(function fn28919(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.tagMatches;
      r5 = r2[0];
      r3 = arg1;
      r3 = r3.key;
      r3 = r5[r3];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = [];
      }
      r2 = r2[1];
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F28920
  function make28920(env) {
    return H.capture(function fn28920(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.session;
      r3 = r2.workspace;
      r2 = r1.blank;
      if (!(r2)) {
        r2 = r1.title;
        if (!(r2)) {
          r2 = "";
        }
        r4 = env;
        r1 = r2.toLowerCase;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.includes;
        r4 = r4[0];
        r1 = Reflect.apply(r1, r2, [r4]);
        if (!(r1)) {
          r2 = r3.toLowerCase;
          r3 = Reflect.apply(r2, r3, []);
          r2 = r3.includes;
          r1 = Reflect.apply(r2, r3, [r4]);
        }
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F28921
  function make28921(env) {
    return H.capture(function fn28921(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.deviceId;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = env;
      r1 = r1[0];
      r1 = r1.deviceId;
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F28922
  function make28922(env) {
    return H.capture(function fn28922(arg1) {
      const get_key = arg1.key;
      const value = env[0];
      const get_key2 = value.key;
      return get_key === get_key2;
    }, env);
  }

  // F35071
  function make35071(env) {
    return H.capture(function fn35071(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r1 = r1.workspaceId;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F35072
  function make35072(env) {
    return H.capture(function fn35072(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = env.p;
      r4 = r1[1];
      r3 = r4.set;
      r1 = env;
      r8 = r1[0];
      r1 = arg1;
      r7 = r1.workspaceId;
      r0 = null;
      if (!(!(r7 == r0))) {
        r7 = "";
      }
      r2 = arg2;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r6 = r1.concat;
      r5 = ":";
      r1 = "";
      r1 = Reflect.apply(r6, r1, [r8, r5, r7]);
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F35073
  function make35073(env) {
    return H.capture(function fn35073(arg1) {
      return arg1.sessionId;
    }, env);
  }

  // F35074
  function make35074(env) {
    return H.capture(function fn35074(arg1) {
      return arg1.pinned;
    }, env);
  }

  // F35075
  function make35075(env) {
    return H.capture(function fn35075(arg1) {
      const get_pinned = arg1.pinned;
      return !get_pinned;
    }, env);
  }

  return make2760(void 0);
};

// Metro 2967 · newChatTarget
module.exports = function(H) {
  // F2968
  function make2968(env) {
    return H.capture(function module2967(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.newChatTarget = make19023(scope);
      return void 0;
    }, env);
  }

  // F19023 · newChatTarget
  function make19023(env) {
    return H.capture(function newChatTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.scope(env);
            r4 = arg1;
            r7 = r4.cwd;
            r6 = r4.workspaceId;
            r5 = r4.deviceId;
            r14 = r4.activeChat;
            r10[0] = r14;
            r15 = r4.activeChatSummary;
            r8 = r4.currentDeviceId;
            r13 = r4.deviceGroups;
            r9 = r4.drawerGroups;
            r12 = r4.workspaces;
            r2 = null;
            r3 = r14 == r2;
            r1 = void 0;
            r4 = void 0;
            if (r3) { block = 81; continue; }
            r4 = r14.deviceId;
          case 81:
            if (!r4) { block = 93; continue; }
            r4 = r14.deviceId;
            if (!(r4 === r8)) { block = 121; continue; }
          case 93:
            if (r9) { block = 100; continue; }
            r9 = [];
          case 100:
            r4 = [];
            r19 = 0;
            r21 = r4;
            r20 = r9;
            r0 = H.append(r21, r20, r19);
            r18 = r4;
            block = 170; continue;
          case 121:
            r3 = r13 == r2;
            r4 = void 0;
            if (r3) { block = 160; continue; }
            r11 = r13.find;
            r9 = make29946(r10);
            r9 = Reflect.apply(r11, r13, [r9]);
            r3 = r9 == r2;
            r4 = void 0;
            if (r3) { block = 160; continue; }
            r4 = r9.groups;
          case 160:
            if (r4) { block = 167; continue; }
            r4 = [];
          case 167:
            r18 = r4;
          case 170:
            r3 = r15 == r2;
            r9 = void 0;
            if (r3) { block = 185; continue; }
            r9 = r15.cwd;
          case 185:
            r4 = env;
            r11 = void 0;
            if (!r9) { block = 244; continue; }
            r16 = r4[0];
            r9 = r4[1];
            r9 = r9[0];
            r9 = Reflect.apply(r16, r1, [r9]);
            r17 = r9.workspaceGroupForCwd;
            r16 = r15.cwd;
            r9 = [];
            r19 = 0;
            r21 = r9;
            r20 = r18;
            r0 = H.append(r21, r20, r19);
            r11 = Reflect.apply(r17, r1, [r16, r9]);
          case 244:
            if (r7) { block = 332; continue; }
            if (r6) { block = 332; continue; }
            r3 = r15 == r2;
            r9 = void 0;
            if (r3) { block = 265; continue; }
            r9 = r15.cwd;
          case 265:
            if (!r9) { block = 332; continue; }
            if (!r11) { block = 332; continue; }
            r9 = {cwd: null, workspaceId: null, deviceId: null};
            r15 = r15.cwd;
            r9.cwd = r15;
            r11 = r11.workspaceId;
            r9.workspaceId = r11;
            r3 = r14 == r2;
            r11 = void 0;
            if (r3) { block = 315; continue; }
            r11 = r14.deviceId;
          case 315:
            if (r11) { block = 321; continue; }
            r11 = r8;
          case 321:
            if (r11) { block = 326; continue; }
            r11 = void 0;
          case 326:
            r9.deviceId = r11;
            return r9;
          case 332:
            if (r5) { block = 365; continue; }
            r9 = void 0;
            if (r7) { block = 362; continue; }
            r9 = void 0;
            if (r6) { block = 362; continue; }
            r3 = r14 == r2;
            r11 = void 0;
            if (r3) { block = 359; continue; }
            r11 = r14.deviceId;
          case 359:
            r9 = r11;
          case 362:
            r5 = r9;
          case 365:
            if (r5) { block = 371; continue; }
            r5 = r8;
          case 371:
            if (r5) { block = 376; continue; }
            r5 = void 0;
          case 376:
            r10[1] = r5;
            r3 = r13 == r2;
            r11 = void 0;
            if (r3) { block = 419; continue; }
            r9 = r13.find;
            r8 = make29947(r10);
            r8 = Reflect.apply(r9, r13, [r8]);
            r3 = r8 == r2;
            r11 = void 0;
            if (r3) { block = 419; continue; }
            r11 = r8.groups;
          case 419:
            if (r11) { block = 426; continue; }
            r11 = [];
          case 426:
            r8 = void 0;
            if (r7) { block = 451; continue; }
            r8 = void 0;
            if (r6) { block = 451; continue; }
            r9 = r11.find;
            r4 = make29948(r4);
            r8 = Reflect.apply(r9, r11, [r4]);
          case 451:
            r9 = void 0;
            if (r7) { block = 488; continue; }
            r9 = void 0;
            if (r6) { block = 488; continue; }
            r3 = r12 == r2;
            r4 = void 0;
            if (r3) { block = 485; continue; }
            r11 = r12.find;
            r10 = make29949(r10);
            r4 = Reflect.apply(r11, r12, [r10]);
          case 485:
            r9 = r4;
          case 488:
            if (r7) { block = 508; continue; }
            r3 = r9 == r2;
            r4 = void 0;
            if (r3) { block = 505; continue; }
            r4 = r9.path;
          case 505:
            r7 = r4;
          case 508:
            if (r7) { block = 529; continue; }
            r3 = r8 == r2;
            r4 = void 0;
            if (r3) { block = 526; continue; }
            r4 = r8.cwd;
          case 526:
            r7 = r4;
          case 529:
            if (r7) { block = 534; continue; }
            r7 = null;
          case 534:
            r4 = {cwd: null, workspaceId: null, deviceId: null};
            r4.cwd = r7;
            if (r6) { block = 569; continue; }
            r3 = r9 == r2;
            r7 = void 0;
            if (r3) { block = 566; continue; }
            r7 = r9.workspaceId;
          case 566:
            r6 = r7;
          case 569:
            if (r6) { block = 590; continue; }
            r2 = r8 == r2;
            r7 = void 0;
            if (r2) { block = 587; continue; }
            r7 = r8.workspaceId;
          case 587:
            r6 = r7;
          case 590:
            r4.workspaceId = r6;
            r4.deviceId = r5;
            return r4;
        }
      }
    }, env);
  }

  // F29946
  function make29946(env) {
    return H.capture(function fn29946(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F29947
  function make29947(env) {
    return H.capture(function fn29947(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[1];
      return get_deviceId === value;
    }, env);
  }

  // F29948
  function make29948(env) {
    return H.capture(function fn29948(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = r4.registered;
      if (r1) {
        r2 = env;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.isDefaultWorkspace;
        r2 = {path: null, title: null};
        r5 = r4.cwd;
        r2.path = r5;
        r4 = r4.name;
        r2.title = r4;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F29949
  function make29949(env) {
    return H.capture(function fn29949(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.isDefaultWorkspace;
      r2 = Reflect.apply(r2, r0, [r3]);
      if (r2) {
        r4 = env;
        r4 = r4[1];
        r0 = !r4;
        if (r4) {
          r5 = r3.deviceId;
          r0 = !r5;
        }
        if (!(r0)) {
          r3 = r3.deviceId;
          r0 = r3 === r4;
        }
        r2 = r0;
      }
      return r2;
    }, env);
  }

  return make2968(void 0);
};

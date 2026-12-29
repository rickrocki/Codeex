// Metro 1813 · normalizePath
module.exports = function(H) {
  // F1814
  function make1814(env) {
    return H.capture(function module1813(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_normalizePath = make12623(void 0);
      scope[3] = fn_normalizePath;
      const fn_workspaceNameOf = make12626(scope);
      scope[7] = fn_workspaceNameOf;
      const fn_workspaceNameKeyOf = make12627(scope);
      scope[8] = fn_workspaceNameKeyOf;
      scope[9] = make12628(void 0);
      const fn_owningParentKey = make12629(scope);
      scope[10] = fn_owningParentKey;
      scope[12] = make12630(scope);
      scope[13] = make12632(scope);
      const fn_applyLineage = make12634(scope);
      scope[14] = fn_applyLineage;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.WORKSPACE_TREE_INDENT = void 0;
      exports.applyLineage = fn_applyLineage;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make12635(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "attentionVisibleByDefault", value2]);
      const global_Object3 = H.globalValue("Object");
      const get_defineProperty3 = global_Object3.defineProperty;
      const value3 = {enumerable: true, get: null};
      value3.get = make12636(scope);
      Reflect.apply(get_defineProperty3, global_Object3, [exports, "buildAttentionSessions", value3]);
      const global_Object4 = H.globalValue("Object");
      const get_defineProperty4 = global_Object4.defineProperty;
      const value4 = {enumerable: true, get: null};
      value4.get = make12637(scope);
      Reflect.apply(get_defineProperty4, global_Object4, [exports, "buildDrawerDeviceGroups", value4]);
      exports.buildDrawerGroups = make12633(scope);
      const global_Object5 = H.globalValue("Object");
      const get_defineProperty5 = global_Object5.defineProperty;
      const value5 = {enumerable: true, get: null};
      value5.get = make12638(scope);
      Reflect.apply(get_defineProperty5, global_Object5, [exports, "deviceDropTarget", value5]);
      const global_Object6 = H.globalValue("Object");
      const get_defineProperty6 = global_Object6.defineProperty;
      const value6 = {enumerable: true, get: null};
      value6.get = make12639(scope);
      Reflect.apply(get_defineProperty6, global_Object6, [exports, "deviceIconKind", value6]);
      exports.isDefaultWorkspace = make12624(scope);
      const global_Object7 = H.globalValue("Object");
      const get_defineProperty7 = global_Object7.defineProperty;
      const value7 = {enumerable: true, get: null};
      value7.get = make12640(scope);
      Reflect.apply(get_defineProperty7, global_Object7, [exports, "isTapWithinSlop", value7]);
      exports.nestDrawerGroups = make12631(scope);
      const global_Object8 = H.globalValue("Object");
      const get_defineProperty8 = global_Object8.defineProperty;
      const value8 = {enumerable: true, get: null};
      value8.get = make12641(scope);
      Reflect.apply(get_defineProperty8, global_Object8, [exports, "normalizeGeometry", value8]);
      exports.normalizePath = fn_normalizePath;
      exports.owningParentKey = fn_owningParentKey;
      const global_Object9 = H.globalValue("Object");
      const get_defineProperty9 = global_Object9.defineProperty;
      const value9 = {enumerable: true, get: null};
      value9.get = make12642(scope);
      Reflect.apply(get_defineProperty9, global_Object9, [exports, "pinnedFirst", value9]);
      const global_Object10 = H.globalValue("Object");
      const get_defineProperty10 = global_Object10.defineProperty;
      const value10 = {enumerable: true, get: null};
      value10.get = make12643(scope);
      Reflect.apply(get_defineProperty10, global_Object10, [exports, "platformLabel", value10]);
      const global_Object11 = H.globalValue("Object");
      const get_defineProperty11 = global_Object11.defineProperty;
      const value11 = {enumerable: true, get: null};
      value11.get = make12644(scope);
      Reflect.apply(get_defineProperty11, global_Object11, [exports, "reorderAnchor", value11]);
      const global_Object12 = H.globalValue("Object");
      const get_defineProperty12 = global_Object12.defineProperty;
      const value12 = {enumerable: true, get: null};
      value12.get = make12645(scope);
      Reflect.apply(get_defineProperty12, global_Object12, [exports, "sessionLineageShare", value12]);
      const global_Object13 = H.globalValue("Object");
      const get_defineProperty13 = global_Object13.defineProperty;
      const value13 = {enumerable: true, get: null};
      value13.get = make12646(scope);
      Reflect.apply(get_defineProperty13, global_Object13, [exports, "sourceDrawerText", value13]);
      const global_Object14 = H.globalValue("Object");
      const get_defineProperty14 = global_Object14.defineProperty;
      const value14 = {enumerable: true, get: null};
      value14.get = make12647(scope);
      Reflect.apply(get_defineProperty14, global_Object14, [exports, "sourceLineageText", value14]);
      const global_Object15 = H.globalValue("Object");
      const get_defineProperty15 = global_Object15.defineProperty;
      const value15 = {enumerable: true, get: null};
      value15.get = make12648(scope);
      Reflect.apply(get_defineProperty15, global_Object15, [exports, "waitingLabel", value15]);
      exports.workspaceGroupForCwd = make12625(void 0);
      exports.workspaceNameKeyOf = fn_workspaceNameKeyOf;
      exports.workspaceNameOf = fn_workspaceNameOf;
      scope[2] = "__ungrouped__";
      scope[4] = "default-workspace";
      scope[5] = "默认工作区";
      scope[6] = "未分组";
      exports.WORKSPACE_TREE_INDENT = 12;
      const global_WeakMap = H.globalValue("WeakMap");
      const value16 = Reflect.construct(global_WeakMap, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[11] = value17;
      return void 0;
    }, env);
  }

  // F12623 · normalizePath
  function make12623(env) {
    return H.capture(function normalizePath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.trim;
      r3 = Reflect.apply(r0, r1, []);
      r2 = r3.replace;
      r1 = "";
      r0 = new RegExp("[/\\\\]+$", "");
      r0 = Reflect.apply(r2, r3, [r0, r1]);
      return r0;
    }, env);
  }

  // F12624 · isDefaultWorkspace
  function make12624(env) {
    return H.capture(function isDefaultWorkspace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r4 = r2.title;
      if (!(r4)) {
        r4 = "";
      }
      r3 = r4.trim;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r2.path;
      if (!(r3)) {
        r3 = "";
      }
      r2 = r3.trim;
      r6 = Reflect.apply(r2, r3, []);
      r5 = r6.replace;
      r2 = "";
      r3 = new RegExp("[/\\\\]+$", "");
      r6 = Reflect.apply(r5, r6, [r3, r2]);
      r5 = r6.split;
      r3 = new RegExp("[\\\\/]", "");
      r5 = Reflect.apply(r5, r6, [r3]);
      r3 = r5.pop;
      r3 = Reflect.apply(r3, r5, []);
      if (!(r3)) {
        r3 = r2;
      }
      r2 = env;
      r2 = r2[4];
      r0 = r4 === r2;
      if (!(r0)) {
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F12625 · workspaceGroupForCwd
  function make12625(env) {
    return H.capture(function workspaceGroupForCwd(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (!(r2)) {
        r2 = "";
      }
      r1 = H.scope(env);
      r0 = r2.trim;
      r4 = Reflect.apply(r0, r2, []);
      r3 = r4.replace;
      r2 = "";
      r0 = new RegExp("[/\\\\]+$", "");
      r2 = Reflect.apply(r3, r4, [r0, r2]);
      r1[0] = r2;
      r0 = void 0;
      if (r2) {
        r3 = arg2;
        r2 = r3.find;
        r1 = make23838(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F12626 · workspaceNameOf
  function make12626(env) {
    return H.capture(function workspaceNameOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg2;
      if (!(r1)) {
        r1 = "";
      }
      r2 = arg1;
      r0 = r1.trim;
      r0 = Reflect.apply(r0, r1, []);
      if (!(r2)) {
        r2 = "";
      }
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("[/\\\\]+$", "");
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      if (!(r0)) {
        r3 = r1.split;
        r2 = new RegExp("[/\\\\]", "");
        r3 = Reflect.apply(r3, r1, [r2]);
        r2 = r3.pop;
        r0 = Reflect.apply(r2, r3, []);
      }
      if (!(r0)) {
        r0 = r1;
      }
      r1 = env;
      r2 = r1[4];
      if (!(!(r0 === r2))) {
        r0 = r1[5];
      }
      return r0;
    }, env);
  }

  // F12627 · workspaceNameKeyOf
  function make12627(env) {
    return H.capture(function workspaceNameKeyOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg2;
      if (!(r1)) {
        r1 = "";
      }
      r2 = arg1;
      r0 = r1.trim;
      r1 = Reflect.apply(r0, r1, []);
      if (!(r2)) {
        r2 = "";
      }
      r0 = r2.trim;
      r4 = Reflect.apply(r0, r2, []);
      r3 = r4.replace;
      r2 = "";
      r0 = new RegExp("[/\\\\]+$", "");
      r0 = Reflect.apply(r3, r4, [r0, r2]);
      r2 = r1;
      if (!(r2)) {
        r3 = r0.split;
        r1 = new RegExp("[/\\\\]", "");
        r3 = Reflect.apply(r3, r0, [r1]);
        r1 = r3.pop;
        r2 = Reflect.apply(r1, r3, []);
      }
      if (!(r2)) {
        r2 = r0;
      }
      r0 = env;
      r1 = r0[4];
      r0 = void 0;
      if (!(!(r2 === r1))) {
        r0 = "sessions.defaultWorkspace";
      }
      return r0;
    }, env);
  }

  // F12628 · treePath
  function make12628(env) {
    return H.capture(function treePath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.trim;
      r4 = Reflect.apply(r0, r1, []);
      if (!(r4)) {
        r0 = "";
        return r0;
      }
      r1 = new RegExp("^[A-Za-z]:[/\\\\]", "");
      r0 = r1.test;
      r0 = Reflect.apply(r0, r1, [r4]);
      if (!(r0)) {
        r2 = r4.startsWith;
        r1 = "\\\\";
        r0 = Reflect.apply(r2, r4, [r1]);
      }
      r3 = r4;
      if (r0) {
        r2 = r4.replace;
        r1 = "/";
        r0 = new RegExp("\\\\", "g");
        r3 = Reflect.apply(r2, r4, [r0, r1]);
      }
      r2 = r3.replace;
      r1 = "";
      r0 = new RegExp("\\/+$", "");
      r0 = Reflect.apply(r2, r3, [r0, r1]);
      return r0;
    }, env);
  }

  // F12629 · owningParentKey
  function make12629(env) {
    return H.capture(function owningParentKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r8 = arg1;
              r7 = void 0;
              r0 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = r12[9];
              r1 = r8.cwd;
              r6 = Reflect.apply(r2, r7, [r1]);
              if (r6) { block = 36; continue; }
              return r7;
            case 36:
              handler = -1;
              r1 = arg2;
              r11 = -1;
              r5 = r1;
              r2 = H.begin(r5);
              r4 = globalThis;
              r3 = "/";
              r1 = "";
            case 61:
              handler = -1;
              r13 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r7) { block = 212; continue; }
              handler = 205;
              r10 = r13;
              r14 = r13.key;
              r13 = r8.key;
              if (r14 === r13) { block = 200; continue; }
              r14 = r12[9];
              r13 = r10;
              r13 = r13.cwd;
              r13 = Reflect.apply(r14, r7, [r13]);
              r9 = r13;
              if (!r13) { block = 195; continue; }
              r13 = r9;
              r14 = r13.length;
              r13 = r11;
              if (r14 <= r13) { block = 195; continue; }
              r13 = r9;
              if (r6 === r13) { block = 190; continue; }
              r14 = r6.startsWith;
              r15 = r9;
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r13 = Reflect.apply(r13, r1, [r15, r3]);
              r13 = Reflect.apply(r14, r6, [r13]);
              if (!r13) { block = 190; continue; }
              r13 = r10;
              r0 = r13.key;
              r13 = r9;
              r11 = r13.length;
            case 190:
              handler = 205;
              block = 61; continue;
            case 195:
              handler = 205;
              block = 61; continue;
            case 200:
              handler = 205;
              block = 61; continue;
            case 205:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 212:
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

  // F12630 · depthShell
  function make12630(env) {
    return H.capture(function depthShell(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r7 = arg2;
            r6 = arg3;
            r0 = env;
            r4 = r0[11];
            r0 = r4.get;
            r0 = Reflect.apply(r0, r4, [r5]);
            if (!r0) { block = 49; continue; }
            r1 = r0.depth;
            if (!(r1 === r7)) { block = 49; continue; }
            r1 = r0.parentKey;
            if (r1 === r6) { block = 108; continue; }
          case 49:
            r1 = {};
            r9 = r1;
            r8 = r5;
            r2 = H.spread(r9, r8);
            H.own(r1, "depth", r7);
            H.own(r1, "parentKey", r6);
            r3 = r4.set;
            r2 = {depth: null, parentKey: null, shell: null};
            r2.depth = r7;
            r2.parentKey = r6;
            r2.shell = r1;
            r2 = Reflect.apply(r3, r4, [r5, r2]);
            return r1;
          case 108:
            r0 = r0.shell;
            return r0;
        }
      }
    }, env);
  }

  // F12631 · nestDrawerGroups
  function make12631(env) {
    return H.capture(function nestDrawerGroups(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_measureSync = value4.measureSync;
      const value5 = make23839(scope);
      return get_measureSync("render.drawer", value5);
    }, env);
  }

  // F12632 · nestDrawerGroupsInner
  function make12632(env) {
    return H.capture(function nestDrawerGroupsInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r0 = arg1;
              r6 = void 0;
              r16 = void 0;
              r15 = void 0;
              r12 = void 0;
              r4 = void 0;
              r13 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r2 = r0.length;
              r1 = 2;
              if (r2 < r1) { block = 522; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r23 = r3;
              r2 = Reflect.construct(r2, []);
              r11 = H.isObject(r2) ? r2 : r3;
              r7 = r0;
              r5 = H.begin(r7);
              r2 = "";
              r3 = null;
            case 74:
              handler = -1;
              r17 = r7;
              step = H.next(r5); if (step) { r17 = step.value; } else { r5 = r17 = void 0; };
              r18 = r5;
              if (r18 === r6) { block = 174; continue; }
              handler = 167;
              r16 = r17;
              r18 = r17.deviceId;
              if (!(r18 == r3)) { block = 103; continue; }
              r18 = r2;
            case 103:
              handler = 167;
              r15 = r18;
              r17 = r11.get;
              r17 = Reflect.apply(r17, r11, [r18]);
              r12 = r17;
              if (r17) { block = 149; continue; }
              r19 = r11.set;
              r18 = r15;
              r20 = r16;
              r17 = [];
              r17[0] = r20;
              r17 = Reflect.apply(r19, r11, [r18, r17]);
              block = 165; continue;
            case 149:
              handler = 167;
              r19 = r12;
              r18 = r19.push;
              r17 = r16;
              r17 = Reflect.apply(r18, r19, [r17]);
            case 165:
              handler = 167;
              block = 74; continue;
            case 167:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 174:
              handler = -1;
              r2 = H.scope(env);
              r5 = H.globalValue("Map");
              r7 = void 0;
              r23 = r7;
              r5 = Reflect.construct(r5, []);
              r7 = H.isObject(r5) ? r5 : r7;
              r2[0] = r7;
              r4 = false;
              r5 = r11.values;
              r5 = Reflect.apply(r5, r11, []);
              r12 = r5;
              r11 = H.begin(r12);
            case 219:
              handler = -1;
              r15 = r12;
              step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
              r15 = r11;
              if (r15 === r6) { block = 309; continue; }
              handler = 302;
              r13 = r17;
              r15 = r17;
              r16 = H.begin(r15);
            case 242:
              handler = 302;
              r17 = r15;
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r17 = r16;
              if (r17 === r6) { block = 300; continue; }
              handler = 293;
              r19 = r14[10];
              r17 = r13;
              r17 = Reflect.apply(r19, r6, [r18, r17]);
              r19 = r7.set;
              r18 = r18.key;
              r18 = Reflect.apply(r19, r7, [r18, r17]);
              if (r17 === r6) { block = 291; continue; }
              r4 = true;
            case 291:
              handler = 293;
              block = 242; continue;
            case 293:
              handler = 302;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 300:
              handler = 302;
              block = 219; continue;
            case 302:
              handler = -1;
              r5 = caught;
              H.close(r11, true);
              throw r5;
            case 309:
              handler = -1;
              if (r4) { block = 314; continue; }
              return r0;
            case 314:
              handler = -1;
              r1 = H.globalValue("Map");
              r4 = void 0;
              r23 = r4;
              r1 = Reflect.construct(r1, []);
              r4 = H.isObject(r1) ? r1 : r4;
              r2[1] = r4;
              r1 = r0;
              r5 = H.begin(r1);
            case 345:
              handler = -1;
              r11 = r1;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r12 = r5;
              if (r12 === r6) { block = 448; continue; }
              handler = 441;
              r10 = r11;
              r12 = r7.get;
              r11 = r11.key;
              r12 = Reflect.apply(r12, r7, [r11]);
              r9 = r12;
              r11 = r4.get;
              r11 = Reflect.apply(r11, r4, [r12]);
              r8 = r11;
              if (r11) { block = 423; continue; }
              r13 = r4.set;
              r12 = r9;
              r14 = r10;
              r11 = [];
              r11[0] = r14;
              r11 = Reflect.apply(r13, r4, [r12, r11]);
              block = 439; continue;
            case 423:
              handler = 441;
              r13 = r8;
              r12 = r13.push;
              r11 = r10;
              r11 = Reflect.apply(r12, r13, [r11]);
            case 439:
              handler = 441;
              block = 345; continue;
            case 441:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 448:
              handler = -1;
              r1 = [];
              r2[2] = r1;
              r5 = make23840(r2);
              r2[3] = r5;
              r2 = r4.get;
              r2 = Reflect.apply(r2, r4, [r6]);
              if (!(r2 == r3)) { block = 483; continue; }
              r2 = [];
            case 483:
              handler = -1;
              r4 = r2;
              r3 = H.begin(r4);
              r2 = 0;
            case 491:
              handler = -1;
              r7 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r6) { block = 520; continue; }
              handler = 513;
              r7 = Reflect.apply(r5, r6, [r7, r2]);
              block = 491; continue;
            case 513:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 520:
              handler = -1;
              return r1;
            case 522:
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

  // F12633 · buildDrawerGroups
  function make12633(env) {
    return H.capture(function buildDrawerGroups(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r11 = arguments[1];
              r6 = void 0;
              if (!(r11 === r6)) { block = 16; continue; }
              r11 = [];
            case 16:
              handler = -1;
              r14 = H.scope(env);
              r12 = arg1;
              r5 = arguments[2];
              r14[0] = r5;
              r18 = arguments[3];
              r22 = void 0;
              r21 = void 0;
              r16 = void 0;
              r9 = void 0;
              r8 = void 0;
              r20 = void 0;
              r19 = void 0;
              r14[1] = r6;
              r14[2] = r6;
              r13 = void 0;
              r14[3] = r6;
              r0 = [];
              r2 = globalThis;
              r3 = H.globalValue("Map");
              r4 = void 0;
              r33 = r4;
              r3 = Reflect.construct(r3, []);
              r17 = H.isObject(r3) ? r3 : r4;
              r10 = [];
              r4 = r12;
              if (!r5) { block = 112; continue; }
              r7 = r12.filter;
              r3 = make23841(r14);
              r4 = Reflect.apply(r7, r12, [r3]);
            case 112:
              handler = -1;
              r15 = r11;
              if (!r5) { block = 133; continue; }
              r7 = r11.filter;
              r3 = make23842(r14);
              r15 = Reflect.apply(r7, r11, [r3]);
            case 133:
              handler = -1;
              r3 = r15;
              r7 = H.begin(r3);
              r12 = ":";
              r11 = "";
            case 147:
              handler = -1;
              r23 = r3;
              step = H.next(r7); if (step) { r23 = step.value; } else { r7 = r23 = void 0; };
              r24 = r7;
              if (r24 === r6) { block = 415; continue; }
              handler = 408;
              r22 = r23;
              r24 = r23.path;
              if (r24) { block = 178; continue; }
              r24 = r11;
            case 178:
              handler = 408;
              r23 = r24.trim;
              r24 = Reflect.apply(r23, r24, []);
              r21 = r24;
              r23 = r1[3];
              r16 = Reflect.apply(r23, r6, [r24]);
              if (!r16) { block = 403; continue; }
              r24 = H.pilot.codeexGroupKey;
              r16 = Reflect.apply(r24, r6, [r17, r16, r22]);
              if (!r16) { block = 403; continue; }
              r24 = void 0;
              r24 = void 0;
              r25 = r16;
              if (r5) { block = 238; continue; }
              r23 = r25;
              block = 256; continue;
            case 238:
              handler = 408;
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r23 = Reflect.apply(r24, r11, [r5, r12, r25]);
            case 256:
              handler = 408;
              r26 = {key: null, deviceId: null, name: null, nameKey: null, cwd: null, workspaceId: null, sessions: null, registered: true, git: null};
              r26.key = r23;
              r26.deviceId = r5;
              r27 = r1[7];
              r23 = r21;
              r25 = r22;
              r24 = r25.title;
              r24 = Reflect.apply(r27, r6, [r23, r24]);
              r26.name = r24;
              r27 = r1[8];
              r24 = r25.title;
              r24 = Reflect.apply(r27, r6, [r23, r24]);
              r26.nameKey = r24;
              r26.cwd = r23;
              r23 = r25.workspaceId;
              r26.workspaceId = r23;
              r23 = [];
              r26.sessions = r23;
              r23 = r25.git;
              r26.git = r23;
              r23 = r0.push;
              r23 = Reflect.apply(r23, r0, [r26]);
              r24 = r17.set;
              r23 = r16;
              r23 = Reflect.apply(r24, r17, [r23, r26]);
              r24 = r10.push;
              r23 = {group: null, workspace: null};
              r23.group = r26;
              r23.workspace = r25;
              r23 = Reflect.apply(r24, r10, [r23]);
              block = 147; continue;
            case 403:
              handler = 408;
              block = 147; continue;
            case 408:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 415:
              handler = -1;
              r3 = H.globalValue("Map");
              r7 = void 0;
              r33 = r7;
              r3 = Reflect.construct(r3, []);
              r16 = H.isObject(r3) ? r3 : r7;
              r3 = r10;
              r7 = H.begin(r3);
            case 442:
              handler = -1;
              r10 = r3;
              step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
              r21 = r7;
              if (r21 === r6) { block = 552; continue; }
              handler = 545;
              r9 = r10.group;
              r10 = r10.workspace;
              r22 = r10.sessionIds;
              if (r22) { block = 481; continue; }
              r22 = [];
            case 481:
              handler = 545;
              r10 = r22;
              r21 = H.begin(r10);
            case 487:
              handler = 545;
              r22 = r10;
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r22 = r21;
              if (r22 === r6) { block = 543; continue; }
              handler = 536;
              r8 = r23;
              r22 = r16.has;
              r22 = Reflect.apply(r22, r16, [r23]);
              if (r22) { block = 534; continue; }
              r24 = r16.set;
              r23 = r8;
              r22 = r9;
              r22 = Reflect.apply(r24, r16, [r23, r22]);
            case 534:
              handler = 536;
              block = 487; continue;
            case 536:
              handler = 545;
              r10 = caught;
              H.close(r21, true);
              throw r10;
            case 543:
              handler = 545;
              block = 442; continue;
            case 545:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 552:
              handler = -1;
              r10 = [];
              r9 = r4;
              r7 = H.begin(r9);
              r8 = null;
              r3 = "subagent";
            case 568:
              handler = -1;
              r21 = r9;
              step = H.next(r7); if (step) { r21 = step.value; } else { r7 = r21 = void 0; };
              r22 = r7;
              if (r22 === r6) { block = 740; continue; }
              handler = 733;
              r20 = r21;
              r21 = r21.origin;
              if (r21 === r3) { block = 728; continue; }
              r21 = r20;
              r21 = r21.blank;
              if (!r21) { block = 625; continue; }
              r21 = r20;
              r21 = r21.sessionId;
              if (!(r21 === r18)) { block = 723; continue; }
            case 625:
              handler = 733;
              r23 = r16.get;
              r22 = r20;
              r22 = r22.sessionId;
              r21 = Reflect.apply(r23, r16, [r22]);
              if (!(r21 == r8)) { block = 675; continue; }
              r22 = r17.get;
              r23 = r1[3];
              r21 = r20;
              r21 = r21.cwd;
              r21 = Reflect.apply(r23, r6, [r21]);
              r21 = Reflect.apply(r22, r17, [r21]);
            case 675:
              handler = 733;
              r19 = r21;
              if (r21) { block = 696; continue; }
              r22 = r10.push;
              r21 = r20;
              r21 = Reflect.apply(r22, r10, [r21]);
              block = 718; continue;
            case 696:
              handler = 733;
              r21 = r19;
              r23 = r21.sessions;
              r22 = r23.push;
              r21 = r20;
              r21 = Reflect.apply(r22, r23, [r21]);
            case 718:
              handler = 733;
              block = 568; continue;
            case 723:
              handler = 733;
              block = 568; continue;
            case 728:
              handler = 733;
              block = 568; continue;
            case 733:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 740:
              handler = -1;
              r9 = make23843(r6);
              r14[1] = r9;
              r3 = H.globalValue("Map");
              r7 = void 0;
              r33 = r7;
              r3 = Reflect.construct(r3, []);
              r8 = H.isObject(r3) ? r3 : r7;
              r14[2] = r8;
              r3 = r15;
              r7 = H.begin(r3);
            case 780:
              handler = -1;
              r15 = r3;
              step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
              r16 = r7;
              if (r16 === r6) { block = 857; continue; }
              handler = 850;
              r13 = r15;
              r15 = r15.workspaceId;
              if (!r15) { block = 848; continue; }
              r16 = r8.has;
              r15 = r13;
              r15 = r15.workspaceId;
              r15 = Reflect.apply(r16, r8, [r15]);
              if (r15) { block = 848; continue; }
              r17 = r8.set;
              r16 = r13;
              r15 = r16.workspaceId;
              r15 = Reflect.apply(r17, r8, [r15, r16]);
            case 848:
              handler = 850;
              block = 780; continue;
            case 850:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 857:
              handler = -1;
              r13 = make23844(r14);
              r3 = r0;
              r8 = H.begin(r3);
              r7 = 0;
            case 870:
              handler = -1;
              r15 = r3;
              step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
              r16 = r8;
              if (r16 === r6) { block = 907; continue; }
              handler = 900;
              r14[3] = r15;
              r15 = Reflect.apply(r13, r6, []);
              if (r15 === r7) { block = 898; continue; }
              block = 870; continue;
            case 898:
              handler = 900;
              block = 870; continue;
            case 900:
              handler = -1;
              r3 = caught;
              H.close(r8, true);
              throw r3;
            case 907:
              handler = -1;
              r3 = r10.length;
              if (!(r3 > r7)) { block = 1024; continue; }
              r3 = r0.push;
              r8 = r1[2];
              if (r5) { block = 933; continue; }
              r7 = r8;
              block = 951; continue;
            case 933:
              handler = -1;
              r2 = H.globalValue("HermesInternal");
              r2 = r2.concat;
              r7 = Reflect.apply(r2, r11, [r5, r12, r8]);
            case 951:
              handler = -1;
              r2 = {key: null, deviceId: null, name: null, nameKey: "sessions.ungrouped", cwd: "", sessions: null, registered: false};
              r2.key = r7;
              r2.deviceId = r5;
              r7 = r1[6];
              r2.name = r7;
              r8 = r1[0];
              r7 = r1[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r6, [r7]);
              r8 = r7.pinnedFirst;
              r7 = r10.sort;
              r7 = Reflect.apply(r7, r10, [r9]);
              r7 = Reflect.apply(r8, r6, [r7]);
              r2.sessions = r7;
              r2 = Reflect.apply(r3, r0, [r2]);
            case 1024:
              handler = -1;
              r3 = arguments[4];
              if (!r3) { block = 1055; continue; }
              r28 = arguments[5];
              r1 = r1[14];
              r33 = void 0;
              r32 = r0;
              r31 = r4;
              r30 = r5;
              r29 = r3;
              r1 = Reflect.apply(r1, r33, [r32, r31, r30, r29, r28]);
            case 1055:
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

  // F12634 · applyLineage
  function make12634(env) {
    return H.capture(function applyLineage(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r4 = arg2;
              r7 = arg3;
              r6 = arg4;
              r5 = arg5;
              r0 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r1 = globalThis;
              r3 = H.globalValue("Map");
              r2 = r4.map;
              r1 = make23845(r0);
              r18 = Reflect.apply(r2, r4, [r1]);
              r2 = void 0;
              r19 = r2;
              r1 = Reflect.construct(r3, [r18]);
              r4 = H.isObject(r1) ? r1 : r2;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = null;
            case 71:
              handler = -1;
              r13 = r3;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r0) { block = 291; continue; }
              handler = 284;
              r11 = r13;
              r10 = void 0;
              r15 = r13.sessions;
              r13 = r15;
              r14 = H.begin(r13);
            case 105:
              handler = 284;
              r15 = r13;
              step = H.next(r14); if (step) { r17 = step.value; } else { r14 = r17 = void 0; };
              r15 = r14;
              if (r15 === r0) { block = 261; continue; }
              handler = 254;
              r9 = r17;
              r16 = r12[0];
              r15 = r12[1];
              r15 = r15[4];
              r15 = Reflect.apply(r16, r0, [r15]);
              r16 = r15.sessionLineageShare;
              r15 = {map: null, deviceId: null, sessionId: null, titleIndex: null, text: null};
              r15.map = r6;
              r17 = r17.deviceId;
              if (r17) { block = 173; continue; }
              r17 = r7;
            case 173:
              handler = 254;
              r15.deviceId = r17;
              r17 = r9;
              r17 = r17.sessionId;
              r15.sessionId = r17;
              r15.titleIndex = r4;
              r15.text = r5;
              r15 = Reflect.apply(r16, r0, [r15]);
              r8 = r15;
              r15 = r15.caption;
              if (r15) { block = 216; continue; }
              block = 105; continue;
            case 216:
              handler = 254;
              r17 = r10;
              if (!(r17 == r1)) { block = 225; continue; }
              r17 = {};
            case 225:
              handler = 254;
              r10 = r17;
              r15 = r9;
              r16 = r15.sessionId;
              r15 = r8;
              r15 = r15.caption;
              r17[r16] = r15;
              block = 105; continue;
            case 254:
              handler = 284;
              r13 = caught;
              H.close(r14, true);
              throw r13;
            case 261:
              handler = 284;
              r13 = r10;
              if (!r13) { block = 279; continue; }
              r14 = r11;
              r13 = r10;
              r14.lineageCaptions = r13;
            case 279:
              handler = 284;
              block = 71; continue;
            case 284:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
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

  // F12635 · get
  function make12635(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.attentionVisibleByDefault;
    }, env);
  }

  // F12636 · get
  function make12636(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.buildAttentionSessions;
    }, env);
  }

  // F12637 · get
  function make12637(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.buildDrawerDeviceGroups;
    }, env);
  }

  // F12638 · get
  function make12638(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.deviceDropTarget;
    }, env);
  }

  // F12639 · get
  function make12639(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.deviceIconKind;
    }, env);
  }

  // F12640 · get
  function make12640(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.isTapWithinSlop;
    }, env);
  }

  // F12641 · get
  function make12641(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.normalizeGeometry;
    }, env);
  }

  // F12642 · get
  function make12642(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.pinnedFirst;
    }, env);
  }

  // F12643 · get
  function make12643(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.platformLabel;
    }, env);
  }

  // F12644 · get
  function make12644(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.reorderAnchor;
    }, env);
  }

  // F12645 · get
  function make12645(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.sessionLineageShare;
    }, env);
  }

  // F12646 · get
  function make12646(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.sourceDrawerText;
    }, env);
  }

  // F12647 · get
  function make12647(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.sourceLineageText;
    }, env);
  }

  // F12648 · get
  function make12648(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.waitingLabel;
    }, env);
  }

  // F23838
  function make23838(env) {
    return H.capture(function fn23838(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r1 = r2.registered;
      if (r1) {
        r4 = r2.cwd;
        if (!(r4)) {
          r4 = "";
        }
        r2 = env;
        r3 = r4.trim;
        r6 = Reflect.apply(r3, r4, []);
        r5 = r6.replace;
        r4 = "";
        r3 = new RegExp("[/\\\\]+$", "");
        r3 = Reflect.apply(r5, r6, [r3, r4]);
        r2 = r2[0];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F23839
  function make23839(env) {
    return H.capture(function fn23839() {
      const get_p = env.p;
      const value = get_p[13];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F23840 · emit
  function make23840(env) {
    return H.capture(function emit(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r1 = arg1;
              r4 = arg2;
              r6 = r5[2];
              r3 = r6.push;
              r0 = env.p;
              r7 = r0[12];
              r8 = r5[0];
              r2 = r8.get;
              r0 = r1.key;
              r2 = Reflect.apply(r2, r8, [r0]);
              r0 = void 0;
              r2 = Reflect.apply(r7, r0, [r1, r4, r2]);
              r2 = Reflect.apply(r3, r6, [r2]);
              r3 = r5[1];
              r2 = r3.get;
              r1 = r1.key;
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = null;
              if (!(r1 == r2)) { block = 87; continue; }
              r1 = [];
            case 87:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 1;
            case 96:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 133; continue; }
              handler = 126;
              r7 = r5[3];
              r6 = r4 + r1;
              r6 = Reflect.apply(r7, r0, [r8, r6]);
              block = 96; continue;
            case 126:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 133:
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

  // F23841
  function make23841(env) {
    return H.capture(function fn23841(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F23842
  function make23842(env) {
    return H.capture(function fn23842(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F23843 · byUpdated
  function make23843(env) {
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

  // F23844 · _loop
  function make23844(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[3];
      r4 = r3.workspaceId;
      if (!(r4)) {
        r0 = 0;
        return r0;
      }
      r5 = r2[2];
      r4 = r5.get;
      r2 = r3.workspaceId;
      r4 = Reflect.apply(r4, r5, [r2]);
      if (!(r4)) {
        r0 = 0;
        return r0;
      }
      r2 = H.scope(env);
      r5 = globalThis;
      r6 = H.globalValue("Map");
      r7 = r4.sessionIds;
      r5 = r7.map;
      r1 = void 0;
      r4 = make32398(r1);
      r8 = Reflect.apply(r5, r7, [r4]);
      r5 = void 0;
      r9 = r5;
      r4 = Reflect.construct(r6, [r8]);
      r4 = H.isObject(r4) ? r4 : r5;
      r2[0] = r4;
      r5 = r3.sessions;
      r4 = r5.sort;
      r2 = make32399(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r2 = Reflect.apply(r4, r1, [r2]);
      r4 = r2.pinnedFirst;
      r2 = r3.sessions;
      r2 = Reflect.apply(r4, r1, [r2]);
      r3.sessions = r2;
      return r1;
    }, env);
  }

  // F23845
  function make23845(env) {
    return H.capture(function fn23845(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = [];
      value[0] = get_sessionId;
      const get_title = arg1.title;
      value[1] = get_title;
      return value;
    }, env);
  }

  // F32398
  function make32398(env) {
    return H.capture(function fn32398(arg1, arg2) {
      const value = [];
      value[0] = arg1;
      value[1] = arg2;
      return value;
    }, env);
  }

  // F32399
  function make32399(env) {
    return H.capture(function fn32399(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = arg2;
            r5 = env;
            r10 = r5[0];
            r6 = r10.get;
            r5 = r9.sessionId;
            r6 = Reflect.apply(r6, r10, [r5]);
            r7 = r10.get;
            r5 = r8.sessionId;
            r5 = Reflect.apply(r7, r10, [r5]);
            r3 = void 0;
            r4 = r6 !== r3;
            if (!r4) { block = 56; continue; }
            if (!(r5 === r3)) { block = 173; continue; }
          case 56:
            if (r4) { block = 165; continue; }
            if (!(r5 === r3)) { block = 160; continue; }
            r7 = env.p;
            r7 = r7[1];
            if (typeof r7 === "function") { block = 88; continue; }
            r12 = "Trying to call a non-function";
            r7 = H.invalid(r12);
          case 88:
            r10 = r8.updatedAt;
            r7 = r9.updatedAt;
            r7 = r10 - r7;
            if (r7) { block = 158; continue; }
            r11 = r9.sessionId;
            r10 = r8.sessionId;
            r3 = r11 < r10;
            r0 = -1;
            if (r3) { block = 155; continue; }
            r9 = r9.sessionId;
            r8 = r8.sessionId;
            r3 = r9 > r8;
            r1 = 0;
            if (!r3) { block = 152; continue; }
            r1 = 1;
          case 152:
            r0 = r1;
          case 155:
            r7 = r0;
          case 158:
            return r7;
          case 160:
            r0 = 1;
            return r0;
          case 165:
            r0 = -1;
            return r0;
          case 173:
            r5 = r6 - r5;
            return r5;
        }
      }
    }, env);
  }

  return make1814(void 0);
};

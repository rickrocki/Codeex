// Metro 1795 · workspaceDomain
module.exports = function(H) {
  // F1796
  function make1796(env) {
    return H.capture(function module1795(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make12455(scope);
      scope[4] = make12456(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.workspaceDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {workspacesPage: null, workspaces: null, listDirectory: null, directoryRoots: null, browseDirectory: null, createDirectory: null, deleteFile: null, renameFile: null, createWorkspace: null, renameWorkspace: null, deleteWorkspace: null, moveWorkspace: null, moveSession: null, projectWrites: null, setProjectWrites: null};
      value5.workspacesPage = make12457(scope);
      value5.workspaces = make12458(scope);
      value5.listDirectory = make12459(scope);
      value5.directoryRoots = make12460(scope);
      value5.browseDirectory = make12461(scope);
      value5.createDirectory = make12462(scope);
      value5.deleteFile = make12463(scope);
      value5.renameFile = make12464(scope);
      value5.createWorkspace = make12465(scope);
      value5.renameWorkspace = make12466(scope);
      value5.deleteWorkspace = make12467(scope);
      value5.moveWorkspace = make12468(scope);
      value5.moveSession = make12469(scope);
      value5.projectWrites = make12470(scope);
      value5.setProjectWrites = make12471(scope);
      exports.workspaceDomain = value5;
      return void 0;
    }, env);
  }

  // F12455 · loadWorkspaceListPage
  function make12455(env) {
    return H.capture(function loadWorkspaceListPage(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F12456 · _loadWorkspaceListPage
  function make12456(env) {
    return H.capture(function _loadWorkspaceListPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23732(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F12457 · workspacesPage
  function make12457(env) {
    return H.capture(function workspacesPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23733(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F12458 · workspaces
  function make12458(env) {
    return H.capture(function workspaces() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = H.scope(env);
      r2[0] = r3;
      r4 = env;
      r4 = r4[2];
      r4 = r4.default;
      r2 = make23734(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F12459 · listDirectory
  function make12459(env) {
    return H.capture(function listDirectory(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23735(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12460 · directoryRoots
  function make12460(env) {
    return H.capture(function directoryRoots() {
      const scope = H.scope(env);
      const value = H.thisArg(this);
      scope[0] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23736(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12461 · browseDirectory
  function make12461(env) {
    return H.capture(function browseDirectory(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23737(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12462 · createDirectory
  function make12462(env) {
    return H.capture(function createDirectory(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23738(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12463 · deleteFile
  function make12463(env) {
    return H.capture(function deleteFile(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23739(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12464 · renameFile
  function make12464(env) {
    return H.capture(function renameFile(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23740(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12465 · createWorkspace
  function make12465(env) {
    return H.capture(function createWorkspace(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23741(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12466 · renameWorkspace
  function make12466(env) {
    return H.capture(function renameWorkspace(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23742(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12467 · deleteWorkspace
  function make12467(env) {
    return H.capture(function deleteWorkspace(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23743(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12468 · moveWorkspace
  function make12468(env) {
    return H.capture(function moveWorkspace(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23744(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12469 · moveSession
  function make12469(env) {
    return H.capture(function moveSession(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23745(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12470 · projectWrites
  function make12470(env) {
    return H.capture(function projectWrites(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23746(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12471 · setProjectWrites
  function make12471(env) {
    return H.capture(function setProjectWrites(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23747(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23732
  function make23732(env) {
    return H.capture(function fn23732(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[6] = 0;
      scope[7] = 0;
      const value2 = H.generator(make32310(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23733
  function make23733(env) {
    return H.capture(function fn23733() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      const value3 = arguments[2];
      scope[2] = value3;
      scope[5] = 0;
      scope[6] = 0;
      const value4 = H.generator(make32311(scope));
      const get_next = value4.next;
      Reflect.apply(get_next, value4, []);
      return value4;
    }, env);
  }

  // F23734
  function make23734(env) {
    return H.capture(function fn23734() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32312(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23735
  function make23735(env) {
    return H.capture(function fn23735() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32313(scope));
    }, env);
  }

  // F23736
  function make23736(env) {
    return H.capture(function fn23736() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32314(scope));
    }, env);
  }

  // F23737
  function make23737(env) {
    return H.capture(function fn23737() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32315(scope));
    }, env);
  }

  // F23738
  function make23738(env) {
    return H.capture(function fn23738() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32316(scope));
    }, env);
  }

  // F23739
  function make23739(env) {
    return H.capture(function fn23739() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32317(scope));
    }, env);
  }

  // F23740
  function make23740(env) {
    return H.capture(function fn23740() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32318(scope));
    }, env);
  }

  // F23741
  function make23741(env) {
    return H.capture(function fn23741() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32319(scope));
    }, env);
  }

  // F23742
  function make23742(env) {
    return H.capture(function fn23742() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32320(scope));
    }, env);
  }

  // F23743
  function make23743(env) {
    return H.capture(function fn23743() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32321(scope));
    }, env);
  }

  // F23744
  function make23744(env) {
    return H.capture(function fn23744() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32322(scope));
    }, env);
  }

  // F23745
  function make23745(env) {
    return H.capture(function fn23745() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32323(scope));
    }, env);
  }

  // F23746
  function make23746(env) {
    return H.capture(function fn23746() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32324(scope));
    }, env);
  }

  // F23747
  function make23747(env) {
    return H.capture(function fn23747() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32325(scope));
    }, env);
  }

  // F32310 · ?anon_0_
  function make32310(env) {
    return H.capture(function fn32310(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1320; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1283; continue; }
              handler = 1272;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r10 = 0;
              if (r10 === r7) { block = 1122; continue; }
              r5 = 1;
              if (r5 === r7) { block = 784; continue; }
              if (r4 === r7) { block = 646; continue; }
              if (r3 === r5) { block = 637; continue; }
              if (r3 === r4) { block = 618; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r7[7] = r0;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[2];
              r12 = void 0;
              r9 = Reflect.apply(r11, r12, [r9]);
              r11 = r9.throwIfAborted;
              r9 = r7[5];
              r9 = Reflect.apply(r11, r12, [r9]);
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r12, [r8]);
              r9 = r8.mirrorEnvelopeOf;
              r8 = r7[7];
              r8 = Reflect.apply(r9, r12, [r8]);
              r7[8] = r8;
              r9 = globalThis;
              r11 = H.globalValue("Array");
              r8 = r11.isArray;
              r7 = r7[7];
              r7 = r7.items;
              r7 = Reflect.apply(r8, r11, [r7]);
              if (r7) { block = 497; continue; }
              r7 = r1[4];
              r8 = r7[8];
              if (!r8) { block = 497; continue; }
              r7 = r7[0];
              r7 = r7.session;
              r7 = r7.historyKey;
              r8 = null;
              if (!r7) { block = 313; continue; }
              r7 = r1[4];
              r11 = r1[5];
              r13 = r11[0];
              r11 = r11[1];
              r11 = r11[4];
              r11 = Reflect.apply(r13, r12, [r11]);
              r15 = r11.openMirrorList;
              r11 = r7[0];
              r11 = r11.session;
              r20 = r11.historyKey;
              r11 = r7[0];
              r11 = r11.session;
              r18 = r11.instanceId;
              r17 = r7[8];
              r19 = "workspaces";
              r21 = void 0;
              r8 = Reflect.apply(r15, r21, [r20, r19, r18, r17]);
            case 313:
              handler = 1272;
              r7 = r1[4];
              r7[9] = r8;
              r8 = r7[9];
              r11 = r1[5];
              r13 = r11[0];
              r11 = r11[1];
              if (r8) { block = 388; continue; }
              r8 = r11[5];
              r8 = Reflect.apply(r13, r12, [r8]);
              r16 = r8.ApiError;
              r14 = void 0;
              r20 = "mirror-envelope-unreadable";
              r19 = {key: "err.e2ee.mirrorEnvelopeUnreadable"};
              r21 = r14;
              r8 = Reflect.construct(r16, [r20, r19]);
              r8 = H.isObject(r8) ? r8 : r14;
              throw r8;
            case 388:
              handler = 1272;
              r8 = {};
              r11 = r11[6];
              r11 = Reflect.apply(r13, r12, [r11]);
              r13 = r11.readListMeta;
              r11 = r7[7];
              r19 = Reflect.apply(r13, r12, [r11]);
              r20 = r8;
              r11 = H.spread(r20, r19);
              r11 = r7[9];
              r11 = r11.items;
              H.own(r8, "items", r11);
              r7 = r7[9];
              r7 = r7.items;
              r7 = r7.length;
              if (r7 === r10) { block = 458; continue; }
              r7 = {};
              block = 468; continue;
            case 458:
              handler = 1272;
              r7 = {emptyConfirmed: true};
            case 468:
              handler = 1272;
              r20 = r8;
              r19 = r7;
              r7 = H.spread(r20, r19);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 497:
              handler = 1272;
              r7 = r1[4];
              r10 = r1[5];
              r8 = {};
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[6];
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r10.readListMeta;
              r10 = r7[7];
              r19 = Reflect.apply(r11, r12, [r10]);
              r20 = r8;
              r10 = H.spread(r20, r19);
              r10 = H.globalValue("Array");
              r9 = r10.isArray;
              r7 = r7[7];
              r7 = r7.items;
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 580; continue; }
              r7 = [];
              block = 593; continue;
            case 580:
              handler = 1272;
              r9 = r1[4];
              r9 = r9[7];
              r7 = r9.items;
            case 593:
              handler = 1272;
              H.own(r8, "items", r7);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 618:
              handler = 1272;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 637:
              handler = 1272;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 646:
              handler = 1272;
              if (r3 === r5) { block = 775; continue; }
              if (r3 === r4) { block = 756; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r7[6] = r0;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.throwIfAborted;
              r8 = r7[5];
              r8 = Reflect.apply(r9, r10, [r8]);
              r11 = r7[0];
              r10 = r11.unwrap;
              r9 = r7[6];
              r8 = r7[5];
              r7 = false;
              r8 = Reflect.apply(r10, r11, [r9, r7, r8]);
              r1[6] = r6;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 756:
              handler = 1272;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 775:
              handler = 1272;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 784:
              handler = 1272;
              if (r3 === r5) { block = 1113; continue; }
              if (r3 === r4) { block = 1094; continue; }
              r10 = r1[4];
              r7 = r10[1];
              r8 = "?fresh=1";
              if (r7) { block = 870; continue; }
              r9 = r10[2];
              r7 = "";
              if (!r9) { block = 867; continue; }
              r9 = globalThis;
              r12 = H.globalValue("encodeURIComponent");
              r11 = r10[2];
              r10 = void 0;
              r11 = Reflect.apply(r12, r10, [r11]);
              r9 = H.globalValue("HermesInternal");
              r10 = r9.concat;
              r9 = "?rev=";
              r7 = Reflect.apply(r10, r9, [r11]);
            case 867:
              handler = 1272;
              r8 = r7;
            case 870:
              handler = 1272;
              r11 = r1[4];
              r7 = r1[5];
              r11[4] = r8;
              r8 = r11[3];
              r8 = r8.signal;
              r11[5] = r8;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[2];
              r14 = void 0;
              r8 = Reflect.apply(r9, r14, [r8]);
              r9 = r8.throwIfAborted;
              r8 = r11[5];
              r8 = Reflect.apply(r9, r14, [r8]);
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r15 = r7[0];
              r13 = r7[1];
              r13 = r13[3];
              r13 = Reflect.apply(r15, r14, [r13]);
              r16 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.workspaces;
              r14 = r11[4];
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null, signal: null};
              r13 = r11[0];
              r12 = r13.headers;
              r12 = Reflect.apply(r12, r13, []);
              r7.headers = r12;
              r11 = r11[5];
              r7.signal = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1094:
              handler = 1272;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1113:
              handler = 1272;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1122:
              handler = 1272;
              r5 = 1;
              if (r3 === r5) { block = 1263; continue; }
              if (r3 === r4) { block = 1244; continue; }
              r7 = env.p;
              r1[5] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = void 0;
              r8[3] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              if (!(r9 === r7)) { block = 1193; continue; }
              r9 = {};
            case 1193:
              handler = 1272;
              r8[3] = r9;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1244:
              handler = 1272;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1263:
              handler = 1272;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1272:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 1283:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1318; continue; }
              if (r3 === r4) { block = 1306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1318:
              handler = -1;
              throw r0;
            case 1320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32311 · ?anon_0_
  function make32311(env) {
    return H.capture(function fn32311() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 323; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 286; continue; }
              handler = 275;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 152; continue; }
              r5 = 1;
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 124; continue; }
              r5 = r1[3];
              r7 = r1[4];
              r8 = r7.p;
              r11 = r8[3];
              r15 = r7[0];
              r14 = r5[0];
              r13 = r5[1];
              r12 = r5[2];
              r16 = void 0;
              r7 = Reflect.apply(r11, r16, [r15, r14, r13, r12]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 124:
              handler = 275;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 143:
              handler = 275;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 152:
              handler = 275;
              r5 = 1;
              if (r3 === r5) { block = 266; continue; }
              if (r3 === r4) { block = 247; continue; }
              r7 = env.p;
              r1[4] = r7;
              r8 = H.scope(null);
              r1[3] = r8;
              r9 = void 0;
              r8[0] = r9;
              r8[1] = r9;
              r8[2] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 204; continue; }
              r7 = false;
            case 204:
              handler = 275;
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 247:
              handler = 275;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 266:
              handler = 275;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 275:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 286:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 309; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 309:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 321:
              handler = -1;
              throw r0;
            case 323:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32312 · ?anon_0_
  function make32312(env) {
    return H.capture(function fn32312() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 368; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 331; continue; }
              handler = 320;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 221; continue; }
              r5 = 1;
              if (r5 === r7) { block = 126; continue; }
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 98; continue; }
              r8 = r0.items;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 98:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 117:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 126:
              handler = 320;
              if (r3 === r5) { block = 212; continue; }
              if (r3 === r4) { block = 193; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8.p;
              r10 = r9[3];
              r9 = r8[0];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r10, r7, [r9, r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 193:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 212:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 221:
              handler = 320;
              r5 = 1;
              if (r3 === r5) { block = 311; continue; }
              if (r3 === r4) { block = 292; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 265; continue; }
              r7 = false;
            case 265:
              handler = 320;
              r8[0] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 292:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 311:
              handler = 320;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 320:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 331:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 366; continue; }
              if (r3 === r4) { block = 354; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 354:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 366:
              handler = -1;
              throw r0;
            case 368:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32313 · ?anon_0_
  function make32313(env) {
    return H.capture(function fn32313() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 561; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 524; continue; }
              handler = 513;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 232; continue; }
              r5 = 1;
              if (r5 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = r7.listing;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 111:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 139:
              handler = 513;
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 204; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 204:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 223:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 232:
              handler = 513;
              r5 = 1;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 485; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r17 = void 0;
              r7[0] = r17;
              r7[1] = r17;
              r9 = r11[0];
              r16 = "";
              r15 = r16;
              if (!r9) { block = 340; continue; }
              r7 = r9.trim;
              r7 = Reflect.apply(r7, r9, []);
              r15 = r16;
              if (!r7) { block = 340; continue; }
              r7 = globalThis;
              r8 = H.globalValue("encodeURIComponent");
              r9 = Reflect.apply(r8, r17, [r9]);
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "?path=";
              r15 = Reflect.apply(r8, r7, [r9]);
            case 340:
              handler = 513;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[3];
              r14 = Reflect.apply(r13, r17, [r14]);
              r14 = r14.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r13, r17, [r7]);
              r7 = r7.PATH;
              r13 = r7.directoryList;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r7 = Reflect.apply(r7, r16, [r14, r13, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 485:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 504:
              handler = 513;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 513:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 524:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 559; continue; }
              if (r3 === r4) { block = 547; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 547:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 559:
              handler = -1;
              throw r0;
            case 561:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32314 · ?anon_0_
  function make32314(env) {
    return H.capture(function fn32314() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 541; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 504; continue; }
              handler = 493;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 273; continue; }
              r5 = 1;
              if (r5 === r7) { block = 180; continue; }
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 152; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = r7.roots;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 119; continue; }
              r8 = [];
              block = 133; continue;
            case 119:
              handler = 493;
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.roots;
            case 133:
              handler = 493;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 152:
              handler = 493;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 171:
              handler = 493;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 180:
              handler = 493;
              if (r3 === r5) { block = 264; continue; }
              if (r3 === r4) { block = 245; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[0];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 245:
              handler = 493;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 264:
              handler = 493;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 273:
              handler = 493;
              r5 = 1;
              if (r3 === r5) { block = 484; continue; }
              if (r3 === r4) { block = 465; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r7[1] = r14;
              r10 = r11[0];
              r9 = r10.request;
              r12 = r11[0];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r13, r14, [r15]);
              r15 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = r7.PATH;
              r14 = r7.directoryRoots;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[0];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 465:
              handler = 493;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 484:
              handler = 493;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 493:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 504:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 539; continue; }
              if (r3 === r4) { block = 527; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 527:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 539:
              handler = -1;
              throw r0;
            case 541:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32315 · ?anon_0_
  function make32315(env) {
    return H.capture(function fn32315() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 672; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 635; continue; }
              handler = 624;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 232; continue; }
              r5 = 1;
              if (r5 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = r7.listing;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 111:
              handler = 624;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 624;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 139:
              handler = 624;
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 204; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 204:
              handler = 624;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 223:
              handler = 624;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 232:
              handler = 624;
              r5 = 1;
              if (r3 === r5) { block = 615; continue; }
              if (r3 === r4) { block = 596; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r17 = void 0;
              r7[0] = r17;
              r7[1] = r17;
              r9 = [];
              r12 = r11[0];
              if (!r12) { block = 344; continue; }
              r7 = r12.trim;
              r7 = Reflect.apply(r7, r12, []);
              if (!r7) { block = 344; continue; }
              r8 = r9.push;
              r7 = globalThis;
              r10 = H.globalValue("encodeURIComponent");
              r12 = Reflect.apply(r10, r17, [r12]);
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              r7 = "path=";
              r7 = Reflect.apply(r10, r7, [r12]);
              r7 = Reflect.apply(r8, r9, [r7]);
            case 344:
              handler = 624;
              r12 = r11[1];
              if (!r12) { block = 396; continue; }
              r8 = r9.push;
              r7 = globalThis;
              r10 = H.globalValue("encodeURIComponent");
              r12 = Reflect.apply(r10, r17, [r12]);
              r7 = H.globalValue("HermesInternal");
              r10 = r7.concat;
              r7 = "sessionId=";
              r7 = Reflect.apply(r10, r7, [r12]);
              r7 = Reflect.apply(r8, r9, [r7]);
            case 396:
              handler = 624;
              r7 = r9.length;
              r16 = "";
              r15 = r16;
              if (!r7) { block = 451; continue; }
              r8 = r9.join;
              r7 = "&";
              r9 = Reflect.apply(r8, r9, [r7]);
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r8 = r7.concat;
              r7 = "?";
              r15 = Reflect.apply(r8, r7, [r9]);
            case 451:
              handler = 624;
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[3];
              r14 = Reflect.apply(r13, r17, [r14]);
              r14 = r14.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r13, r17, [r7]);
              r7 = r7.PATH;
              r13 = r7.directoryListing;
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r7 = Reflect.apply(r7, r16, [r14, r13, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 596:
              handler = 624;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 615:
              handler = 624;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 624:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 635:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 670; continue; }
              if (r3 === r4) { block = 658; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 658:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 670:
              handler = -1;
              throw r0;
            case 672:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32316 · ?anon_0_
  function make32316(env) {
    return H.capture(function fn32316() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 548; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 511; continue; }
              handler = 500;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 231; continue; }
              r5 = 1;
              if (r5 === r7) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 110; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = r7.path;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 110:
              handler = 500;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 129:
              handler = 500;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 138:
              handler = 500;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 203:
              handler = 500;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 222:
              handler = 500;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 231:
              handler = 500;
              r5 = 1;
              if (r3 === r5) { block = 491; continue; }
              if (r3 === r4) { block = 472; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.directoryCreate;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {path: null, name: null};
              r15 = r14[0];
              r11.path = r15;
              r14 = r14[1];
              r11.name = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 472:
              handler = 500;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 491:
              handler = 500;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 500:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 511:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 546; continue; }
              if (r3 === r4) { block = 534; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 534:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 546:
              handler = -1;
              throw r0;
            case 548:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32317 · ?anon_0_
  function make32317(env) {
    return H.capture(function fn32317() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 549; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 512; continue; }
              handler = 501;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 501;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 501;
              r5 = 1;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 473; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r8 = r12[1];
              if (r8) { block = 277; continue; }
              r13 = {path: null};
              r7 = r12[0];
              r13.path = r7;
              block = 298; continue;
            case 277:
              handler = 501;
              r7 = {path: null, sessionId: null};
              r9 = r12[0];
              r7.path = r9;
              r7.sessionId = r8;
              r13 = r7;
            case 298:
              handler = 501;
              r10 = r12[2];
              r9 = r10.request;
              r14 = r12[2];
              r8 = r14.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r16 = r7[3];
              r16 = Reflect.apply(r11, r15, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.fileDelete;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r14, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r12[2];
              r14 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r14, r15, [r12]);
              r7.headers = r12;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r11 = Reflect.apply(r11, r12, [r13]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 473:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 492:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 501:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 512:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 547; continue; }
              if (r3 === r4) { block = 535; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 535:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 547:
              handler = -1;
              throw r0;
            case 549:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32318 · ?anon_0_
  function make32318(env) {
    return H.capture(function fn32318() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 590; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 553; continue; }
              handler = 542;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 231; continue; }
              r5 = 1;
              if (r5 === r7) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 110; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = r7.path;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 110:
              handler = 542;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 129:
              handler = 542;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 138:
              handler = 542;
              if (r3 === r5) { block = 222; continue; }
              if (r3 === r4) { block = 203; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[3];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 203:
              handler = 542;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 222:
              handler = 542;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 231:
              handler = 542;
              r5 = 1;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 514; continue; }
              r12 = env.p;
              r1[1] = r12;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r8 = r12[2];
              if (r8) { block = 306; continue; }
              r13 = {path: null, name: null};
              r7 = r12[0];
              r13.path = r7;
              r7 = r12[1];
              r13.name = r7;
              block = 339; continue;
            case 306:
              handler = 542;
              r7 = {path: null, name: null, sessionId: null};
              r9 = r12[0];
              r7.path = r9;
              r9 = r12[1];
              r7.name = r9;
              r7.sessionId = r8;
              r13 = r7;
            case 339:
              handler = 542;
              r10 = r12[3];
              r9 = r10.request;
              r14 = r12[3];
              r8 = r14.base;
              r7 = r12.p;
              r11 = r7[0];
              r7 = r7[1];
              r16 = r7[3];
              r16 = Reflect.apply(r11, r15, [r16]);
              r17 = r16.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r15, [r7]);
              r7 = r7.PATH;
              r16 = r7.fileRename;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r15, r7, [r17, r16]);
              r8 = Reflect.apply(r8, r14, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r12[3];
              r14 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r14, r15, [r12]);
              r7.headers = r12;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r11 = Reflect.apply(r11, r12, [r13]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 514:
              handler = 542;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 533:
              handler = 542;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 542:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 553:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 588; continue; }
              if (r3 === r4) { block = 576; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 576:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 588:
              handler = -1;
              throw r0;
            case 590:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32319 · ?anon_0_
  function make32319(env) {
    return H.capture(function fn32319() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 565; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 528; continue; }
              handler = 517;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 256; continue; }
              r5 = 1;
              if (r5 === r7) { block = 163; continue; }
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 135; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = {workspace: null, created: null};
              r9 = r7[1];
              r9 = r9.workspace;
              r8.workspace = r9;
              r7 = r7[1];
              r7 = r7.created;
              r8.created = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 135:
              handler = 517;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 154:
              handler = 517;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 163:
              handler = 517;
              if (r3 === r5) { block = 247; continue; }
              if (r3 === r4) { block = 228; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 228:
              handler = 517;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 247:
              handler = 517;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 256:
              handler = 517;
              r5 = 1;
              if (r3 === r5) { block = 508; continue; }
              if (r3 === r4) { block = 489; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.workspaceCreate;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {path: null};
              r14 = r14[0];
              r11.path = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 489:
              handler = 517;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 508:
              handler = 517;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 517:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 528:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 563; continue; }
              if (r3 === r4) { block = 551; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 551:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 563:
              handler = -1;
              throw r0;
            case 565:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32320 · ?anon_0_
  function make32320(env) {
    return H.capture(function fn32320() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 533; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 496; continue; }
              handler = 485;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 220; continue; }
              r5 = 1;
              if (r5 === r7) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 99; continue; }
              r8 = r0.workspace;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 99:
              handler = 485;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 118:
              handler = 485;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 127:
              handler = 485;
              if (r3 === r5) { block = 211; continue; }
              if (r3 === r4) { block = 192; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 192:
              handler = 485;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 211:
              handler = 485;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 220:
              handler = 485;
              r5 = 1;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 457; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.workspaceRename;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {workspaceId: null, title: null};
              r15 = r14[0];
              r11.workspaceId = r15;
              r14 = r14[1];
              r11.title = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 457:
              handler = 485;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 476:
              handler = 485;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 485:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 496:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 519; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 519:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 531:
              handler = -1;
              throw r0;
            case 533:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32321 · ?anon_0_
  function make32321(env) {
    return H.capture(function fn32321() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 519; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 482; continue; }
              handler = 471;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 471;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 471;
              r5 = 1;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[1];
              r9 = r10.request;
              r12 = r14[1];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.workspaceDelete;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[1];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {workspaceId: null};
              r14 = r14[0];
              r11.workspaceId = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 443:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 462:
              handler = 471;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 471:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 482:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 517:
              handler = -1;
              throw r0;
            case 519:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32322 · ?anon_0_
  function make32322(env) {
    return H.capture(function fn32322() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 553; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 516; continue; }
              handler = 505;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 505;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 505;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 505;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 505;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 505;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 505;
              r5 = 1;
              if (r3 === r5) { block = 496; continue; }
              if (r3 === r4) { block = 477; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.workspaceMove;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {workspaceId: null};
              r15 = r14[0];
              r11.workspaceId = r15;
              r16 = r14[1];
              if (r16) { block = 412; continue; }
              r14 = {};
              block = 425; continue;
            case 412:
              handler = 505;
              r15 = {beforeWorkspaceId: null};
              r15.beforeWorkspaceId = r16;
              r14 = r15;
            case 425:
              handler = 505;
              r18 = r11;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 477:
              handler = 505;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 496:
              handler = 505;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 505:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 516:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 551; continue; }
              if (r3 === r4) { block = 539; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 539:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 551:
              handler = -1;
              throw r0;
            case 553:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32323 · ?anon_0_
  function make32323(env) {
    return H.capture(function fn32323() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 567; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 530; continue; }
              handler = 519;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 220; continue; }
              r5 = 1;
              if (r5 === r7) { block = 127; continue; }
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 99; continue; }
              r8 = r0.workspace;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 99:
              handler = 519;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 118:
              handler = 519;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 127:
              handler = 519;
              if (r3 === r5) { block = 211; continue; }
              if (r3 === r4) { block = 192; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[3];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 192:
              handler = 519;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 211:
              handler = 519;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 220:
              handler = 519;
              r5 = 1;
              if (r3 === r5) { block = 510; continue; }
              if (r3 === r4) { block = 491; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[3];
              r9 = r10.request;
              r12 = r14[3];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.workspaceMoveSession;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[3];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {workspaceId: null, sessionId: null};
              r15 = r14[0];
              r11.workspaceId = r15;
              r15 = r14[1];
              r11.sessionId = r15;
              r16 = r14[2];
              if (r16) { block = 426; continue; }
              r14 = {};
              block = 439; continue;
            case 426:
              handler = 519;
              r15 = {beforeSessionId: null};
              r15.beforeSessionId = r16;
              r14 = r15;
            case 439:
              handler = 519;
              r18 = r11;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 491:
              handler = 519;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 510:
              handler = 519;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 519:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 530:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 565; continue; }
              if (r3 === r4) { block = 553; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 553:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 565:
              handler = -1;
              throw r0;
            case 567:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32324 · ?anon_0_
  function make32324(env) {
    return H.capture(function fn32324() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 602; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p;
              r11 = globalThis;
              r10 = "?path=";
              r9 = "";
              r8 = null;
              if (r6 === r7) { block = 568; continue; }
            case 67:
              handler = 540;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r15 === r6) { block = 312; continue; }
              if (r5 === r6) { block = 289; continue; }
              if (r4 === r6) { block = 192; continue; }
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 160; continue; }
              r6 = r1[0];
              r6[1] = r0;
              r6 = r6[1];
              r17 = r6 == r8;
              r16 = void 0;
              if (r17) { block = 131; continue; }
              r16 = r6.paused;
            case 131:
              handler = 540;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = true;
              r16 = r16 === r6;
              r6 = {value: null, done: true};
              r6.value = r16;
              return r6;
            case 160:
              handler = 540;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 183:
              handler = 540;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 192:
              handler = 540;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 257; continue; }
              r6 = r1[0];
              r16 = r1[1];
              r6[0] = r0;
              r17 = r16[1];
              r16 = r17.unwrap;
              r6 = r6[0];
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 257:
              handler = 540;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 280:
              handler = 540;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 289:
              handler = 540;
              r1[2] = r15;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 312:
              handler = 540;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 512; continue; }
              r1[1] = r14;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r13;
              r6[1] = r13;
              r1[2] = r5;
              r18 = r14[1];
              r17 = r18.request;
              r19 = r14[1];
              r16 = r19.base;
              r20 = r12[0];
              r6 = r12[1];
              r21 = r6[3];
              r21 = Reflect.apply(r20, r13, [r21]);
              r22 = r21.API_BASE;
              r6 = r6[3];
              r6 = Reflect.apply(r20, r13, [r6]);
              r6 = r6.PATH;
              r25 = r6.projectWrites;
              r20 = H.globalValue("encodeURIComponent");
              r6 = r14[0];
              r23 = Reflect.apply(r20, r13, [r6]);
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r27 = r9;
              r26 = r22;
              r24 = r10;
              r6 = Reflect.apply(r6, r27, [r26, r25, r24, r23]);
              r16 = Reflect.apply(r16, r19, [r6]);
              r6 = {headers: null};
              r20 = r14[1];
              r19 = r20.headers;
              r19 = Reflect.apply(r19, r20, []);
              r6.headers = r19;
              r16 = Reflect.apply(r17, r18, [r16, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 512:
              handler = 540;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 531:
              handler = 540;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 540:
              handler = -1;
              r6 = caught;
              r16 = r1[2];
              if (r15 === r16) { block = 559; continue; }
              r1[3] = r5;
              block = 67; continue;
            case 559:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 568:
              handler = -1;
              if (r3 === r5) { block = 600; continue; }
              if (r3 === r4) { block = 588; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 588:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 600:
              handler = -1;
              throw r0;
            case 602:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32325 · ?anon_0_
  function make32325(env) {
    return H.capture(function fn32325() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 566; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 529; continue; }
              handler = 518;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 249; continue; }
              r5 = 1;
              if (r5 === r7) { block = 156; continue; }
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 128; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = null;
              r9 = r7 == r8;
              r8 = void 0;
              if (r9) { block = 103; continue; }
              r8 = r7.paused;
            case 103:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = true;
              r8 = r8 === r7;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 128:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 147:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 156:
              handler = 518;
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 221; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 221:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 240:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 249:
              handler = 518;
              r5 = 1;
              if (r3 === r5) { block = 509; continue; }
              if (r3 === r4) { block = 490; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[3];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[3];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.projectWrites;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {path: null, paused: null};
              r15 = r14[0];
              r11.path = r15;
              r14 = r14[1];
              r11.paused = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 490:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 509:
              handler = 518;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 518:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 529:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 564; continue; }
              if (r3 === r4) { block = 552; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 552:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 564:
              handler = -1;
              throw r0;
            case 566:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1796(void 0);
};

// Metro 2965 · applyPendingNewSessionModel
module.exports = function(H) {
  // F2966
  function make2966(env) {
    return H.capture(function module2965(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_applyPendingNewSessionModel = make19018(scope);
      scope[3] = fn_applyPendingNewSessionModel;
      scope[4] = make19019(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyPendingNewSessionModel = fn_applyPendingNewSessionModel;
      exports.configureNewSessionAfterHandoff = make19021(scope);
      exports.seedPendingNewSessionModel = make19020(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F19018 · applyPendingNewSessionModel
  function make19018(env) {
    return H.capture(function applyPendingNewSessionModel(arg1, arg2, arg3) {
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

  // F19019 · _applyPendingNewSessionModel
  function make19019(env) {
    return H.capture(function _applyPendingNewSessionModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29942(r4);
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

  // F19020 · seedPendingNewSessionModel
  function make19020(env) {
    return H.capture(function seedPendingNewSessionModel(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = env;
      r5 = arg1;
      r6 = r3[0];
      r4 = r3[1];
      r3 = r4[3];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r7 = r3.peekPendingNewSessionModel;
      r3 = arg3;
      r3 = Reflect.apply(r7, r0, [r5, r3]);
      r1 = null;
      if (!(!(r3 == r1))) {
        r7 = r4[2];
        r7 = Reflect.apply(r6, r0, [r7]);
        r7 = r7.appModelDefault;
        r3 = Reflect.apply(r7, r0, [r5]);
      }
      if (r3) {
        r10 = arg2;
        r7 = r4[3];
        r7 = Reflect.apply(r6, r0, [r7]);
        r7 = r7.seedPendingSendSelection;
        r7 = Reflect.apply(r7, r0, [r5, r10, r3]);
        r7 = r4[3];
        r7 = Reflect.apply(r6, r0, [r7]);
        r7 = r7.getModelCatalogCache;
        r9 = Reflect.apply(r7, r0, [r5]);
        if (r9) {
          r7 = r4[3];
          r7 = Reflect.apply(r6, r0, [r7]);
          r8 = r7.seedModelSelectionMemoryCache;
          r7 = globalThis;
          r11 = H.globalValue("Date");
          r7 = r11.now;
          r13 = Reflect.apply(r7, r11, []);
          r12 = true;
          r18 = void 0;
          r17 = r5;
          r16 = r10;
          r15 = r3;
          r14 = r9;
          r7 = Reflect.apply(r8, r18, [r17, r16, r15, r14, r13, r12]);
        }
      }
      if (!(!(r3 == r1))) {
        r4 = r4[3];
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.getModelCatalogCache;
        r5 = Reflect.apply(r4, r0, [r5]);
        r1 = r5 == r1;
        r4 = void 0;
        if (!(r1)) {
          r4 = r5.current;
        }
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F19021 · configureNewSessionAfterHandoff
  function make19021(env) {
    return H.capture(function configureNewSessionAfterHandoff(arg1, arg2, arg3, arg4) {
      const scope = H.scope(null);
      scope[0] = arg4;
      const value = env[3];
      const value2 = value(arg1, arg2, arg3);
      const get_catch = value2.catch;
      const value3 = make29943(scope);
      const value4 = Reflect.apply(get_catch, value2, [value3]);
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[5];
      const value8 = value5(value7);
      const get_applyPendingNewSessionTeam = value8.applyPendingNewSessionTeam;
      const get_onTeamError = arg4.onTeamError;
      const value9 = get_applyPendingNewSessionTeam(arg1, arg2, arg3, get_onTeamError);
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const value10 = [];
      value10[0] = value4;
      value10[1] = value9;
      const value11 = Reflect.apply(get_all, global_Promise, [value10]);
      const get_finally = value11.finally;
      const value12 = make29944(scope);
      Reflect.apply(get_finally, value11, [value12]);
      return void 0;
    }, env);
  }

  // F29942
  function make29942(env) {
    return H.capture(function fn29942(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make35615(scope));
    }, env);
  }

  // F29943
  function make29943(env) {
    return H.capture(function fn29943(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r3.onModelError;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29944
  function make29944(env) {
    return H.capture(function fn29944() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[0];
      r1 = r2.onDone;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35615 · ?anon_0_
  function make35615(env) {
    return H.capture(function fn35615(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 823; continue; }
              r0 = arg2;
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r5 = 1;
              r14 = "iterator.next() did not return an object";
              r13 = Symbol;
              r12 = "iterator is not an object";
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r18 === r7) { block = 789; continue; }
            case 84:
              handler = 754;
              r2 = r4;
              r1[11] = r4;
              r18 = r1[10];
              if (r17 === r18) { block = 608; continue; }
              if (r5 === r18) { block = 378; continue; }
              if (r4 === r18) { block = 228; continue; }
              r23 = r1[6];
              r20 = r1[9];
              r6 = r20;
              r1[8] = r17;
              r22 = r8;
              r19 = H.method(r23, r22);
              if (r19 === r15) { block = 188; continue; }
              r18 = r1[6];
              r18 = Reflect.apply(r19, r18, [r20]);
              r23 = r18;
              r22 = r9;
              r19 = H.verify(r23, r22);
              r19 = r18.done;
              if (r19) { block = 179; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r18;
            case 179:
              handler = 754;
              r1[4] = r18;
              block = 512; continue;
            case 188:
              handler = 754;
              r23 = r1[6];
              r22 = r10;
              r19 = H.method(r23, r22);
              if (r19 === r15) { block = 218; continue; }
              r18 = r1[6];
              r23 = Reflect.apply(r19, r18, []);
              r22 = r11;
              r18 = H.verify(r23, r22);
            case 218:
              handler = 754;
              r23 = "yield* delegate must have a .throw() method";
              r18 = H.invalid(r23);
            case 228:
              handler = 754;
              r1[8] = r5;
              if (r3 === r5) { block = 369; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 259; continue; }
              r1[8] = r17;
              r20 = r0;
              block = 464; continue;
            case 259:
              handler = 754;
              r1[3] = r0;
              r1[8] = r17;
              r23 = r1[6];
              r22 = r10;
              r21 = H.method(r23, r22);
              if (r21 === r15) { block = 350; continue; }
              r19 = r1[6];
              r18 = r1[3];
              r18 = Reflect.apply(r21, r19, [r18]);
              r23 = r18;
              r22 = r11;
              r19 = H.verify(r23, r22);
              r19 = r18.done;
              if (r19) { block = 326; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r18;
            case 326:
              handler = 754;
              r19 = r18.value;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 350:
              handler = 754;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 369:
              handler = 754;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 378:
              handler = 754;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 580; continue; }
              r19 = r1[7];
              r19[3] = r0;
              r18 = make37970(r19);
              r19[4] = r18;
            case 409:
              handler = 754;
              r18 = r1[7];
              r18 = r18[4];
              r19 = Reflect.apply(r18, r15, []);
              r18 = r13.iterator;
              r18 = r19[r18];
              r18 = Reflect.apply(r18, r19, []);
              r1[6] = r18;
              r23 = r18;
              r22 = r12;
              r19 = H.verify(r23, r22);
              r18 = r18.next;
              r1[5] = r18;
              r1[3] = r15;
              r20 = void 0;
            case 464:
              handler = 754;
              r19 = r1[5];
              r18 = r1[6];
              r18 = Reflect.apply(r19, r18, [r20]);
              r23 = r18;
              r22 = r14;
              r19 = H.verify(r23, r22);
              r1[4] = r18;
              r19 = r18.done;
              if (r19) { block = 512; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r18;
            case 512:
              handler = 754;
              r18 = r1[7];
              r19 = r1[4];
              r19 = r19.value;
              r18[5] = r19;
              r18 = r18[5];
              if (r18 === r17) { block = 409; continue; }
              r18 = r1[7];
              r19 = r18[5];
              if (!r19) { block = 409; continue; }
              r18 = r18[5];
              r19 = r18.v;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 580:
              handler = 754;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 599:
              handler = 754;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 608:
              handler = 754;
              if (r3 === r5) { block = 745; continue; }
              if (r3 === r4) { block = 726; continue; }
              r19 = H.scope(r16);
              r1[7] = r19;
              r18 = r1[0];
              r19[0] = r18;
              r20 = r1[1];
              r19[1] = r20;
              r20 = r1[2];
              r19[2] = r20;
              r19[3] = r15;
              r19[4] = r15;
              r19[5] = r15;
              r20 = r16[0];
              r19 = r16[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.loadAppModelDefault;
              r18 = r18.session;
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 726:
              handler = 754;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 745:
              handler = 754;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 754:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[9] = r18;
              r18 = r1[8];
              if (r17 === r18) { block = 780; continue; }
              r1[10] = r7;
              block = 84; continue;
            case 780:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 789:
              handler = -1;
              if (r3 === r5) { block = 821; continue; }
              if (r3 === r4) { block = 809; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 809:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 821:
              handler = -1;
              throw r0;
            case 823:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37970 · _loop
  function make37970(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38786(scope));
    }, env);
  }

  // F38786 · _loop
  function make38786(env) {
    return H.capture(function _loop() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1259; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1222; continue; }
              handler = 1211;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 200; continue; }
              r5 = 1;
              if (r3 === r5) { block = 191; continue; }
              if (r3 === r4) { block = 172; continue; }
              r5 = r1[2];
              r5 = r5[4];
              r9 = void 0;
              r5 = Reflect.apply(r5, r9, []);
              if (!r5) { block = 504; continue; }
              r5 = r1[3];
              r7 = r5.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.takePendingNewSessionModel;
              r7 = r5[0];
              r7 = r7.session;
              r5 = r5[2];
              r5 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 172:
              handler = 1211;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 191:
              handler = 1211;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 200:
              handler = 1211;
              r8 = 1;
              if (r3 === r8) { block = 1202; continue; }
              if (r3 === r4) { block = 1183; continue; }
              r5 = env.p;
              r1[3] = r5;
              r7 = r5.p;
              r12 = H.scope(r7);
              r1[2] = r12;
              r9 = void 0;
              r12[0] = r9;
              r12[1] = r9;
              r12[2] = r9;
              r12[3] = r9;
              r12[4] = r9;
              r12[5] = r9;
              r12[6] = r9;
              r11 = r7[0];
              r10 = r7[1];
              r10 = r10[3];
              r10 = Reflect.apply(r11, r9, [r10]);
              r13 = r10.peekPendingNewSessionModel;
              r10 = r5[0];
              r11 = r10.session;
              r10 = r5[2];
              r11 = Reflect.apply(r13, r9, [r11, r10]);
              r12[0] = r11;
              r10 = void 0;
              if (r11) { block = 385; continue; }
              r13 = r5[3];
              r10 = void 0;
              if (r13) { block = 385; continue; }
              r14 = r7[0];
              r13 = r7[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r9, [r13]);
              r14 = r13.getModelCatalogCache;
              r13 = r5[0];
              r13 = r13.session;
              r14 = Reflect.apply(r14, r9, [r13]);
              r13 = null;
              r15 = r14 == r13;
              r13 = void 0;
              if (r15) { block = 382; continue; }
              r13 = r14.current;
            case 382:
              handler = 1211;
              r10 = r13;
            case 385:
              handler = 1211;
              r1[1] = r11;
              r14 = null;
              if (!(r11 == r14)) { block = 403; continue; }
              r13 = r5[3];
              r1[1] = r13;
            case 403:
              handler = 1211;
              r13 = r1[1];
              r1[0] = r13;
              if (!(r13 == r14)) { block = 419; continue; }
              r1[0] = r10;
            case 419:
              handler = 1211;
              r10 = r1[0];
              r12[1] = r10;
              if (r10) { block = 474; continue; }
              r14 = r7[0];
              r13 = r7[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r9, [r13]);
              r15 = r13.LocalizedError;
              r14 = void 0;
              r26 = "misc.model.choose";
              r27 = r14;
              r13 = Reflect.construct(r15, [r26]);
              r13 = H.isObject(r13) ? r13 : r14;
              throw r13;
            case 474:
              handler = 1211;
              r13 = globalThis;
              r13 = H.globalValue("Boolean");
              if (r11) { block = 489; continue; }
              r11 = r5[3];
            case 489:
              handler = 1211;
              r11 = Reflect.apply(r13, r9, [r11]);
              r12[2] = r11;
              if (r11) { block = 986; continue; }
            case 504:
              handler = 1211;
              r11 = r1[2];
              r13 = r1[3];
              r14 = r13.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r16 = void 0;
              r14 = Reflect.apply(r15, r16, [r14]);
              r15 = r14.peekPendingNewSessionModel;
              r14 = r13[0];
              r14 = r14.session;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r11 = r11[0];
              if (!(r13 === r11)) { block = 967; continue; }
              r11 = r1[2];
              r13 = r1[3];
              r14 = r13.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r15 = r14.takePendingNewSessionModel;
              r14 = r13[0];
              r14 = r14.session;
              r13 = r13[2];
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              r11 = r11[2];
              if (!r11) { block = 686; continue; }
              r11 = r1[2];
              r13 = r1[3];
              r14 = r13.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r16, [r14]);
              r14 = r14.rememberAppModelDefault;
              r13 = r13[0];
              r13 = r13.session;
              r11 = r11[1];
              r11 = Reflect.apply(r14, r16, [r13, r11]);
            case 686:
              handler = 1211;
              r11 = r1[2];
              r13 = r1[3];
              r14 = r13.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r14 = r14.getModelCatalogCache;
              r13 = r13[0];
              r13 = r13.session;
              r13 = Reflect.apply(r14, r16, [r13]);
              r11[5] = r13;
              r11 = r11[5];
              if (r11) { block = 775; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r13 = {v: void 0};
              r11 = {value: null, done: true};
              r11.value = r13;
              return r11;
            case 775:
              handler = 1211;
              r17 = r1[2];
              r11 = r1[3];
              r13 = globalThis;
              r14 = H.globalValue("Date");
              r13 = r14.now;
              r13 = Reflect.apply(r13, r14, []);
              r17[6] = r13;
              r13 = r11.p;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r16, [r14]);
              r21 = r14.seedModelSelectionMemoryCache;
              r14 = r11[0];
              r26 = r14.session;
              r25 = r11[1];
              r24 = r17[1];
              r23 = r17[5];
              r22 = r17[6];
              r27 = void 0;
              r14 = Reflect.apply(r21, r27, [r26, r25, r24, r23, r22]);
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r16, [r13]);
              r15 = r13.saveModelCache;
              r13 = r11[0];
              r14 = r13.session;
              r13 = r11[1];
              r11 = {};
              r25 = r17[5];
              r26 = r11;
              r18 = H.spread(r26, r25);
              r18 = r17[1];
              H.own(r11, "current", r18);
              r17 = r17[6];
              H.own(r11, "savedAt", r17);
              r11 = Reflect.apply(r15, r16, [r14, r13, r11]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r13 = {v: void 0};
              r11 = {value: null, done: true};
              r11.value = r13;
              return r11;
            case 967:
              handler = 1211;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r11 = {value: 0, done: true};
              return r11;
            case 986:
              handler = 1211;
              r13 = r7[0];
              r11 = r7[1];
              r11 = r11[3];
              r11 = Reflect.apply(r13, r9, [r11]);
              r14 = r11.modelSessionMemoryKey;
              r11 = r5[0];
              r13 = r11.session;
              r11 = r5[1];
              r11 = Reflect.apply(r14, r9, [r13, r11]);
              r12[3] = r11;
              r11 = make39154(r12);
              r12[4] = r11;
              r11 = Reflect.apply(r11, r9, []);
              if (r11) { block = 1112; continue; }
              r15 = r5[0];
              r14 = r15.selectModel;
              r26 = r5[1];
              r25 = r10.provider;
              r24 = r10.model;
              r23 = r10.reasoningEffort;
              r27 = r15;
              r10 = Reflect.apply(r14, r27, [r26, r25, r24, r23]);
              r1[4] = r8;
              r2 = r8;
              r1[5] = r8;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r10;
              return r8;
            case 1112:
              handler = 1211;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.takePendingNewSessionModel;
              r7 = r5[0];
              r7 = r7.session;
              r5 = r5[2];
              r5 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 1183:
              handler = 1211;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1202:
              handler = 1211;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1211:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 1222:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1257; continue; }
              if (r3 === r4) { block = 1245; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1245:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1257:
              handler = -1;
              throw r0;
            case 1259:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F39154 · userChangedSince
  function make39154(env) {
    return H.capture(function userChangedSince() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[3];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.getModelSelectionMemoryCache;
      r4 = r3[3];
      r5 = Reflect.apply(r5, r0, [r4]);
      r1 = null;
      r1 = r5 == r1;
      r4 = void 0;
      if (!(r1)) {
        r4 = r5.selection;
      }
      r1 = !r4;
      r1 = !r1;
      if (r1) {
        r6 = r4.provider;
        r3 = r3[1];
        r5 = r3.provider;
        r0 = r6 !== r5;
        if (!(r0)) {
          r6 = r4.model;
          r5 = r3.model;
          r0 = r6 !== r5;
        }
        if (!(r0)) {
          r4 = r4.reasoningEffort;
          r3 = r3.reasoningEffort;
          r0 = r4 !== r3;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  return make2966(void 0);
};

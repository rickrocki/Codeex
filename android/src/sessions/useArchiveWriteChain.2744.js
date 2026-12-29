// Metro 2744 · useArchiveWriteChain
module.exports = function(H) {
  // F2745
  function make2745(env) {
    return H.capture(function module2744(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make18174(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useArchiveWriteChain = make18173(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F18173 · useArchiveWriteChain
  function make18173(env) {
    return H.capture(function useArchiveWriteChain() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r6 = env;
      r4 = r6[0];
      r3 = r6[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 10;
      r5 = Reflect.apply(r3, r1, [r0]);
      r7 = r5[0];
      r3 = globalThis;
      r8 = H.globalValue("Symbol");
      r4 = r8.for;
      r13 = "react.memo_cache_sentinel";
      r4 = Reflect.apply(r4, r8, [r13]);
      if (!(r7 === r4)) {
        r8 = r5[0];
      } else {
        r4 = H.globalValue("Map");
        r7 = void 0;
        r16 = r7;
        r4 = Reflect.construct(r4, []);
        r4 = H.isObject(r4) ? r4 : r7;
        r0 = 0;
        r5[r0] = r4;
        r8 = r4;
      }
      r4 = H.scope(env);
      r6 = r6[3];
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r8]);
      r4[0] = r7;
      r8 = r5[1];
      r9 = H.globalValue("Symbol");
      r7 = r9.for;
      r7 = Reflect.apply(r7, r9, [r13]);
      if (!(r8 === r7)) {
        r8 = r5[1];
      } else {
        r7 = H.globalValue("Set");
        r9 = void 0;
        r16 = r9;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r9;
        r0 = 1;
        r5[r0] = r7;
        r8 = r7;
      }
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r8]);
      r4[1] = r7;
      r6 = r6.useRef;
      r2 = null;
      r6 = Reflect.apply(r6, r1, [r2]);
      r4[2] = r6;
      r7 = r5[2];
      r8 = H.globalValue("Symbol");
      r6 = r8.for;
      r6 = Reflect.apply(r6, r8, [r13]);
      if (!(r7 === r6)) {
        r11 = r5[2];
      } else {
        r6 = make28800(r4);
        r0 = 2;
        r5[r0] = r6;
        r11 = r6;
      }
      r4[3] = r11;
      r7 = r5[3];
      r8 = H.globalValue("Symbol");
      r6 = r8.for;
      r6 = Reflect.apply(r6, r8, [r13]);
      if (!(r7 === r6)) {
        r10 = r5[3];
      } else {
        r6 = make28801(r4);
        r0 = 3;
        r5[r0] = r6;
        r10 = r6;
      }
      r4[4] = r10;
      r7 = r5[4];
      r8 = H.globalValue("Symbol");
      r6 = r8.for;
      r6 = Reflect.apply(r6, r8, [r13]);
      if (!(r7 === r6)) {
        r9 = r5[4];
      } else {
        r6 = make28802(r4);
        r0 = 4;
        r5[r0] = r6;
        r9 = r6;
      }
      r7 = r5[5];
      r8 = H.globalValue("Symbol");
      r6 = r8.for;
      r6 = Reflect.apply(r6, r8, [r13]);
      if (!(r7 === r6)) {
        r8 = r5[5];
      } else {
        r6 = make28803(r4);
        r0 = 5;
        r5[r0] = r6;
        r8 = r6;
      }
      r7 = r5[6];
      r12 = H.globalValue("Symbol");
      r6 = r12.for;
      r6 = Reflect.apply(r6, r12, [r13]);
      if (!(r7 === r6)) {
        r6 = r5[6];
      } else {
        r7 = make28804(r4);
        r0 = 6;
        r5[r0] = r7;
        r6 = r7;
      }
      r4[5] = r6;
      r7 = r5[7];
      r12 = H.globalValue("Symbol");
      r6 = r12.for;
      r6 = Reflect.apply(r6, r12, [r13]);
      if (!(r7 === r6)) {
        r7 = r5[7];
      } else {
        r6 = make28805(r4);
        r0 = 7;
        r5[r0] = r6;
        r7 = r6;
      }
      r4[6] = r7;
      r12 = r5[8];
      r14 = H.globalValue("Symbol");
      r6 = r14.for;
      r6 = Reflect.apply(r6, r14, [r13]);
      if (!(r12 === r6)) {
        r6 = r5[8];
      } else {
        r4 = make28806(r4);
        r0 = 8;
        r5[r0] = r4;
        r6 = r4;
      }
      r4 = r5[9];
      r12 = H.globalValue("Symbol");
      r3 = r12.for;
      r3 = Reflect.apply(r3, r12, [r13]);
      if (!(r4 === r3)) {
        r3 = r5[9];
      } else {
        r4 = {enqueue: null, markCancelled: null, wasCancelled: null, clearCancelled: null, dismissBubble: null, showArchiveBubble: null};
        r4.enqueue = r11;
        r4.markCancelled = r10;
        r4.wasCancelled = r9;
        r4.clearCancelled = r8;
        r4.dismissBubble = r7;
        r4.showArchiveBubble = r6;
        r0 = 9;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F18174 · _temp
  function make18174(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F28800 · t2
  function make28800(env) {
    return H.capture(function t2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r5;
      r1 = env;
      r3 = r1[0];
      r4 = r3.current;
      r1 = r4.get;
      r7 = Reflect.apply(r1, r4, [r5]);
      r0 = null;
      if (!(!(r7 == r0))) {
        r1 = globalThis;
        r4 = H.globalValue("Promise");
        r1 = r4.resolve;
        r7 = Reflect.apply(r1, r4, []);
      }
      r6 = arg2;
      r4 = r7.catch;
      r1 = env.p;
      r1 = r1[4];
      r4 = Reflect.apply(r4, r7, [r1]);
      r1 = r4.then;
      r1 = Reflect.apply(r1, r4, [r6]);
      r2[1] = r1;
      r4 = r3.current;
      r3 = r4.set;
      r3 = Reflect.apply(r3, r4, [r5, r1]);
      r3 = r1.finally;
      r2 = make35007(r2);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F28801 · t3
  function make28801(env) {
    return H.capture(function t3(arg1) {
      const value = env[1];
      const get_current = value.current;
      const get_add = get_current.add;
      Reflect.apply(get_add, get_current, [arg1]);
      return void 0;
    }, env);
  }

  // F28802 · t4
  function make28802(env) {
    return H.capture(function t4(arg1) {
      const value = env[1];
      const get_current = value.current;
      const get_has = get_current.has;
      return Reflect.apply(get_has, get_current, [arg1]);
    }, env);
  }

  // F28803 · t5
  function make28803(env) {
    return H.capture(function t5(arg1) {
      const value = env[1];
      const get_current = value.current;
      const get_delete = get_current.delete;
      Reflect.apply(get_delete, get_current, [arg1]);
      return void 0;
    }, env);
  }

  // F28804 · t6
  function make28804(env) {
    return H.capture(function t6(arg1) {
      const value = env[2];
      value.current = arg1;
      return void 0;
    }, env);
  }

  // F28805 · t7
  function make28805(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[2];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[4];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.dismissToast;
        r3 = r2.current;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28806 · t8
  function make28806(env) {
    return H.capture(function t8(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg3;
      const value = env[5];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_showArchivedToast = value5.showArchivedToast;
      const value6 = {unarchive: null, refresh: null, texts: null};
      value6.unarchive = make35008(scope);
      const get_refresh = arg3.refresh;
      value6.refresh = get_refresh;
      value6.texts = arg2;
      const value7 = get_showArchivedToast(value6);
      value(value7);
      return void 0;
    }, env);
  }

  // F35007
  function make35007(env) {
    return H.capture(function fn35007() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = env.p;
      r1 = r1[0];
      r5 = r1.current;
      r4 = r5.get;
      r3 = r2[0];
      r4 = Reflect.apply(r4, r5, [r3]);
      r2 = r2[1];
      if (!(!(r4 === r2))) {
        r2 = r1.current;
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35008 · unarchive
  function make35008(env) {
    return H.capture(function unarchive() {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      value(value2);
      const value3 = env[1];
      const get_undoOptimistic = value3.undoOptimistic;
      Reflect.apply(get_undoOptimistic, value3, []);
      const value4 = get_p[6];
      value4();
      const value5 = get_p[3];
      const value6 = env.p.p;
      const value7 = value6[2];
      const get_default = value7.default;
      const value8 = make37826(env);
      const value9 = get_default(value8);
      return value5(value2, value9);
    }, env);
  }

  // F37826
  function make37826(env) {
    return H.capture(function fn37826() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38725(scope));
    }, env);
  }

  // F38725 · ?anon_0_
  function make38725(env) {
    return H.capture(function fn38725() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 378; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r11 === r7) { block = 344; continue; }
            case 49:
              handler = 309;
              r2 = r4;
              r1[5] = r4;
              r11 = r1[4];
              if (r10 === r11) { block = 210; continue; }
              if (r5 === r11) { block = 149; continue; }
              if (r3 === r5) { block = 140; continue; }
              if (r3 === r4) { block = 117; continue; }
              r11 = r1[1];
              r13 = r11[1];
              r12 = r13.undoOptimistic;
              r12 = Reflect.apply(r12, r13, []);
              r12 = r11[1];
              r11 = r12.refresh;
              r11 = Reflect.apply(r11, r12, []);
              r1[3] = r10;
              block = 191; continue;
            case 117:
              handler = 309;
              r1[3] = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 140:
              handler = 309;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 149:
              handler = 309;
              r11 = r1[0];
              r12 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r10;
              r11[0] = r13;
              r13 = r12[1];
              r12 = r13.undoFail;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
            case 191:
              handler = 309;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 210:
              handler = 309;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 281; continue; }
              r1[1] = r9;
              r11 = H.scope(null);
              r1[0] = r11;
              r11[0] = r8;
              r1[3] = r5;
              r12 = r9[1];
              r11 = r12.undoRequest;
              r12 = Reflect.apply(r11, r12, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 281:
              handler = 309;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 300:
              handler = 309;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 309:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[2] = r11;
              r11 = r1[3];
              if (r10 === r11) { block = 335; continue; }
              r1[4] = r5;
              block = 49; continue;
            case 335:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 344:
              handler = -1;
              if (r3 === r5) { block = 376; continue; }
              if (r3 === r4) { block = 364; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 364:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 376:
              handler = -1;
              throw r0;
            case 378:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2745(void 0);
};

// Metro 2072 · assertLocalChatActive
module.exports = function(H) {
  // F2073
  function make2073(env) {
    return H.capture(function module2072(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make14545(scope);
      scope[4] = make14553(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.assertLocalChatActive = make14547(scope);
      exports.drainDeletedLocalChat = make14552(scope);
      exports.isLocalAgentIdentityDeleting = make14548(scope);
      exports.isLocalChatDeleted = make14546(scope);
      exports.markLocalAgentIdentityDeleting = make14549(scope);
      exports.runLocalChatOperation = make14550(scope);
      exports.setLocalChatController = make14551(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[1] = value6;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[2] = value8;
      return void 0;
    }, env);
  }

  // F14545 · stateFor
  function make14545(env) {
    return H.capture(function stateFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r0 = env;
      r3 = r0[1];
      r0 = r3.get;
      r0 = Reflect.apply(r0, r3, [r4]);
      if (!(r0)) {
        r1 = {deleted: false, tasks: null, controller: null};
        r2 = globalThis;
        r2 = H.globalValue("Set");
        r5 = void 0;
        r8 = r5;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r5;
        r1.tasks = r2;
        r2 = r3.set;
        r2 = Reflect.apply(r2, r3, [r4, r1]);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F14546 · isLocalChatDeleted
  function make14546(env) {
    return H.capture(function isLocalChatDeleted(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[1];
      r2 = r3.get;
      r1 = arg1;
      r2 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.deleted;
      }
      r0 = true;
      r0 = r1 === r0;
      return r0;
    }, env);
  }

  // F14547 · assertLocalChatActive
  function make14547(env) {
    return H.capture(function assertLocalChatActive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[1];
      r3 = r4.get;
      r2 = arg1;
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.deleted;
      }
      r1 = true;
      if (!(r2 === r1)) {
        return r0;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r5 = "deleted";
      r6 = r3;
      r2 = Reflect.construct(r4, [r5]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F14548 · isLocalAgentIdentityDeleting
  function make14548(env) {
    return H.capture(function isLocalAgentIdentityDeleting(arg1) {
      const value = env[2];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F14549 · markLocalAgentIdentityDeleting
  function make14549(env) {
    return H.capture(function markLocalAgentIdentityDeleting(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env;
      r2 = r1[2];
      r1 = arg2;
      if (!(r1)) {
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
      } else {
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F14550 · runLocalChatOperation
  function make14550(env) {
    return H.capture(function runLocalChatOperation(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r0 = env;
      r2 = r0[1];
      r0 = r2.get;
      r4 = Reflect.apply(r0, r2, [r3]);
      if (!(r4)) {
        r0 = {deleted: false, tasks: null, controller: null};
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r5 = void 0;
        r9 = r5;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r5;
        r0.tasks = r1;
        r1 = r2.set;
        r1 = Reflect.apply(r1, r2, [r3, r0]);
        r4 = r0;
      }
      r3 = H.scope(null);
      r3[0] = r4;
      r1 = r4.deleted;
      r0 = globalThis;
      r2 = H.globalValue("Promise");
      if (!(r1)) {
        r6 = arg2;
        r1 = r2.resolve;
        r5 = Reflect.apply(r1, r2, []);
        r1 = r5.then;
        r1 = Reflect.apply(r1, r5, [r6]);
        r3[1] = r1;
        r5 = r4.tasks;
        r4 = r5.add;
        r4 = Reflect.apply(r4, r5, [r1]);
        r5 = r1.then;
        r4 = make25282(r3);
        r3 = make25281(r3);
        r3 = Reflect.apply(r5, r1, [r3, r4]);
        return r1;
      }
      r1 = r2.reject;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r8 = "deleted";
      r9 = r3;
      r0 = Reflect.construct(r4, [r8]);
      r0 = H.isObject(r0) ? r0 : r3;
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F14551 · setLocalChatController
  function make14551(env) {
    return H.capture(function setLocalChatController(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r1 = env;
      r4 = r1[1];
      r1 = r4.get;
      r1 = Reflect.apply(r1, r4, [r5]);
      if (!(r1)) {
        r2 = {deleted: false, tasks: null, controller: null};
        r3 = globalThis;
        r3 = H.globalValue("Set");
        r6 = void 0;
        r9 = r6;
        r3 = Reflect.construct(r3, []);
        r3 = H.isObject(r3) ? r3 : r6;
        r2.tasks = r3;
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        r1 = r2;
      }
      r2 = arg2;
      r1.controller = r2;
      r1 = r1.deleted;
      if (r1) {
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.abort;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F14552 · drainDeletedLocalChat
  function make14552(env) {
    return H.capture(function drainDeletedLocalChat(arg1) {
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

  // F14553 · _drainDeletedLocalChat
  function make14553(env) {
    return H.capture(function _drainDeletedLocalChat() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make25283(r4);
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

  // F25281
  function make25281(env) {
    return H.capture(function fn25281() {
      const value = env[0];
      const get_tasks = value.tasks;
      const get_delete = get_tasks.delete;
      const value2 = env[1];
      return Reflect.apply(get_delete, get_tasks, [value2]);
    }, env);
  }

  // F25282
  function make25282(env) {
    return H.capture(function fn25282() {
      const value = env[0];
      const get_tasks = value.tasks;
      const get_delete = get_tasks.delete;
      const value2 = env[1];
      return Reflect.apply(get_delete, get_tasks, [value2]);
    }, env);
  }

  // F25283
  function make25283(env) {
    return H.capture(function fn25283(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33092(scope));
    }, env);
  }

  // F33092 · ?anon_0_
  function make33092(env) {
    return H.capture(function fn33092(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 421; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 384; continue; }
              handler = 373;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r9 = 0;
              if (r9 === r5) { block = 126; continue; }
              r5 = 1;
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 98; continue; }
              r5 = r1[2];
              r5 = r5[0];
              r5 = r5.tasks;
              r5 = r5.size;
              if (r5 > r9) { block = 259; continue; }
              block = 224; continue;
            case 98:
              handler = 373;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 117:
              handler = 373;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 126:
              handler = 373;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r7 = H.scope(null);
              r1[2] = r7;
              r10 = r1[0];
              r8 = void 0;
              r7[0] = r8;
              r5 = env.p;
              r5 = r5[3];
              r5 = Reflect.apply(r5, r8, [r10]);
              r7[0] = r5;
              r7 = true;
              r5.deleted = r7;
              r8 = r5.controller;
              r7 = null;
              if (r8 == r7) { block = 209; continue; }
              r7 = r8.abort;
              r7 = Reflect.apply(r7, r8, []);
            case 209:
              handler = 373;
              r5 = r5.tasks;
              r5 = r5.size;
              if (r5 > r9) { block = 259; continue; }
            case 224:
              handler = 373;
              r5 = r1[2];
              r7 = r5[0];
              r5 = null;
              r7.controller = r5;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 259:
              handler = 373;
              r5 = r1[2];
              r7 = globalThis;
              r8 = H.globalValue("Promise");
              r7 = r8.allSettled;
              r1[1] = r9;
              r5 = r5[0];
              r12 = r5.tasks;
              r5 = [];
              r11 = r1[1];
              r13 = r5;
              r9 = H.append(r13, r12, r11);
              r1[1] = r9;
              r7 = Reflect.apply(r7, r8, [r5]);
              r5 = 1;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 345:
              handler = 373;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 364:
              handler = 373;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 373:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 384:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 407; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 407:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 419:
              handler = -1;
              throw r0;
            case 421:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2073(void 0);
};

// Metro 2758 · useDrawerLocalOrder
module.exports = function(H) {
  // F2759
  function make2759(env) {
    return H.capture(function module2758(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make18214(scope);
      scope[10] = make18215(scope);
      scope[11] = make18216(scope);
      scope[12] = make18218(void 0);
      scope[13] = make18220(scope);
      const fn_moveWorkspaceLocally = make18221(scope);
      scope[14] = fn_moveWorkspaceLocally;
      const fn_moveSessionLocally = make18222(scope);
      scope[15] = fn_moveSessionLocally;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DRAWER_LOCAL_ORDER_KEY = void 0;
      exports.clearDrawerLocalOrderForDevice = make18225(scope);
      exports.hydrateDrawerLocalOrder = make18219(scope);
      exports.localSessionOrder = make18223(scope);
      exports.localWorkspaceOrder = make18224(scope);
      exports.moveSessionLocally = fn_moveSessionLocally;
      exports.moveWorkspaceLocally = fn_moveWorkspaceLocally;
      exports.reorderSessionIn = make18227(scope);
      exports.reorderWorkspaceIn = make18226(scope);
      exports.useDrawerLocalOrder = make18217(scope);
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
      exports.DRAWER_LOCAL_ORDER_KEY = "dsh.mobile.drawer.localOrder.v1";
      scope[4] = "dsh.mobile.drawer.localOrder.v1";
      const value6 = {workspaces: null, sessions: null};
      const value7 = {};
      value6.workspaces = value7;
      const value8 = {};
      value6.sessions = value8;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[5] = value10;
      scope[6] = value6;
      scope[7] = null;
      scope[8] = false;
      return void 0;
    }, env);
  }

  // F18214 · notify
  function make18214(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[5];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F18215 · subscribe
  function make18215(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28896(scope);
    }, env);
  }

  // F18216 · snapshot
  function make18216(env) {
    return H.capture(function snapshot() {
      return env[6];
    }, env);
  }

  // F18217 · useDrawerLocalOrder
  function make18217(env) {
    return H.capture(function useDrawerLocalOrder() {
      const value = env[3];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[10];
      const value3 = env[11];
      return get_useSyncExternalStore(value2, value3, value3);
    }, env);
  }

  // F18218 · parseOrder
  function make18218(env) {
    return H.capture(function parseOrder(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r5 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              if (!r3) { block = 350; continue; }
              if (!(typeof r3 === "object")) { block = 350; continue; }
              r4 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r0 = Reflect.apply(r0, r1, [r3]);
              if (r0) { block = 350; continue; }
              r0 = {};
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r3]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 79:
              handler = -1;
              r11 = r3;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r11 = r2;
              if (r11 === r5) { block = 348; continue; }
              handler = 341;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r5;
              r13 = void 0;
              if (r12) { block = 124; continue; }
              r13 = r15;
            case 124:
              handler = 341;
              r10 = r13;
              r13 = void 0;
              if (r12) { block = 157; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r5;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 157; continue; }
              r13 = r15;
              r12 = r14;
            case 157:
              handler = 341;
              r9 = r13;
              if (r12) { block = 166; continue; }
              H.close(r11, false);
            case 166:
              handler = 341;
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r11 = r9;
              r11 = Reflect.apply(r12, r13, [r11]);
              if (r11) { block = 190; continue; }
              block = 79; continue;
            case 190:
              handler = 341;
              r11 = H.globalValue("Set");
              r12 = void 0;
              r17 = r12;
              r11 = Reflect.construct(r11, []);
              r8 = H.isObject(r11) ? r11 : r12;
              r7 = [];
              r13 = r9;
              r11 = r13;
              r12 = H.begin(r11);
            case 224:
              handler = 341;
              r13 = r11;
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r14 = r12;
              if (r14 === r5) { block = 314; continue; }
              handler = 307;
              r6 = r13;
              if (!(typeof r13 === "string")) { block = 305; continue; }
              r13 = r6;
              if (!r13) { block = 305; continue; }
              r15 = r8;
              r14 = r15.has;
              r13 = r6;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 305; continue; }
              r14 = r8;
              r13 = r14.add;
              r15 = r6;
              r13 = Reflect.apply(r13, r14, [r15]);
              r14 = r7;
              r13 = r14.push;
              r13 = Reflect.apply(r13, r14, [r15]);
              block = 224; continue;
            case 305:
              handler = 307;
              block = 224; continue;
            case 307:
              handler = 341;
              r11 = caught;
              H.close(r12, true);
              throw r11;
            case 314:
              handler = 341;
              r11 = r7;
              r11 = r11.length;
              if (!(r11 > r1)) { block = 336; continue; }
              r12 = r10;
              r11 = r7;
              r0[r12] = r11;
            case 336:
              handler = 341;
              block = 79; continue;
            case 341:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 348:
              handler = -1;
              return r0;
            case 350:
              handler = -1;
              r0 = {};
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

  // F18219 · hydrateDrawerLocalOrder
  function make18219(env) {
    return H.capture(function hydrateDrawerLocalOrder() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[7];
      if (!(r0)) {
        r1 = r2[2];
        r4 = r1.default;
        r3 = r4.getItem;
        r1 = r2[4];
        r4 = Reflect.apply(r3, r4, [r1]);
        r3 = r4.then;
        r1 = make28897(r2);
        r4 = Reflect.apply(r3, r4, [r1]);
        r3 = r4.catch;
        r1 = make28898(r2);
        r1 = Reflect.apply(r3, r4, [r1]);
        r2[7] = r1;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F18220 · persist
  function make18220(env) {
    return H.capture(function persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[8];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r2 = r1[2];
      r4 = r2.default;
      r3 = r4.setItem;
      r2 = r1[4];
      r5 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r1 = r1[6];
      r1 = Reflect.apply(r5, r6, [r1]);
      r3 = Reflect.apply(r3, r4, [r2, r1]);
      r2 = r3.catch;
      r0 = void 0;
      r1 = make28899(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F18221 · moveWorkspaceLocally
  function make18221(env) {
    return H.capture(function moveWorkspaceLocally(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = arg3;
      if (!(r9)) {
        r1 = void 0;
        return r1;
      }
      r7 = arg1;
      if (!(r7)) {
        r7 = "";
      }
      r3 = env;
      r6 = arg2;
      r11 = arg4;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[3];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.projectLocalOrder;
      r4 = r3[6];
      r4 = r4.workspaces;
      r4 = r4[r7];
      r10 = Reflect.apply(r5, r1, [r6, r4]);
      r5 = H.scope(null);
      r5[0] = r9;
      r4 = r10.indexOf;
      r4 = Reflect.apply(r4, r10, [r9]);
      r6 = r10.filter;
      r5 = make28900(r5);
      r8 = Reflect.apply(r6, r10, [r5]);
      r6 = -1;
      if (r11) {
        r5 = r8.indexOf;
        r6 = Reflect.apply(r5, r8, [r11]);
      }
      r5 = r8.slice;
      r8 = Reflect.apply(r5, r8, []);
      r5 = r8.splice;
      r0 = 0;
      if (!(!(r6 < r0))) {
        r6 = r8.length;
      }
      r5 = Reflect.apply(r5, r8, [r6, r0, r9]);
      r6 = r8;
      if (!(!(r4 >= r0))) {
        r4 = r8.join;
        r9 = "\u0001";
        r5 = Reflect.apply(r4, r8, [r9]);
        r4 = r10.join;
        r4 = Reflect.apply(r4, r10, [r9]);
        r6 = r8;
        if (!(!(r5 === r4))) {
          r6 = null;
        }
      }
      if (!(r6)) {
        return r1;
      }
      r4 = {};
      r13 = r3[6];
      r14 = r4;
      r5 = H.spread(r14, r13);
      r5 = {};
      r8 = r3[6];
      r13 = r8.workspaces;
      r14 = r5;
      r8 = H.spread(r14, r13);
      H.own(r5, r7, r6, true);
      H.own(r4, "workspaces", r5);
      r3[6] = r4;
      r4 = r3[9];
      r2 = Reflect.apply(r4, r1, []);
      r2 = r3[8];
      if (r2) {
        r4 = r3[2];
        r6 = r4.default;
        r5 = r6.setItem;
        r4 = r3[4];
        r7 = globalThis;
        r8 = H.globalValue("JSON");
        r7 = r8.stringify;
        r3 = r3[6];
        r3 = Reflect.apply(r7, r8, [r3]);
        r5 = Reflect.apply(r5, r6, [r4, r3]);
        r4 = r5.catch;
        r3 = make28899(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r1;
    }, env);
  }

  // F18222 · moveSessionLocally
  function make18222(env) {
    return H.capture(function moveSessionLocally(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r10 = arg4;
      if (!(r10)) {
        r1 = void 0;
        return r1;
      }
      r11 = arg1;
      if (!(r11)) {
        r11 = "";
      }
      r9 = arg2;
      if (!(r9)) {
        r9 = "";
      }
      r3 = env;
      r6 = arg3;
      r12 = arg5;
      r7 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r5 = ":";
      r4 = "";
      r8 = Reflect.apply(r8, r4, [r11, r5, r9]);
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[3];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.projectLocalOrder;
      r4 = r3[6];
      r4 = r4.sessions;
      r4 = r4[r8];
      r11 = Reflect.apply(r5, r1, [r6, r4]);
      r5 = H.scope(null);
      r5[0] = r10;
      r4 = r11.indexOf;
      r4 = Reflect.apply(r4, r11, [r10]);
      r6 = r11.filter;
      r5 = make28900(r5);
      r9 = Reflect.apply(r6, r11, [r5]);
      r6 = -1;
      if (r12) {
        r5 = r9.indexOf;
        r6 = Reflect.apply(r5, r9, [r12]);
      }
      r5 = r9.slice;
      r9 = Reflect.apply(r5, r9, []);
      r5 = r9.splice;
      r0 = 0;
      if (!(!(r6 < r0))) {
        r6 = r9.length;
      }
      r5 = Reflect.apply(r5, r9, [r6, r0, r10]);
      r6 = r9;
      if (!(!(r4 >= r0))) {
        r4 = r9.join;
        r10 = "\u0001";
        r5 = Reflect.apply(r4, r9, [r10]);
        r4 = r11.join;
        r4 = Reflect.apply(r4, r11, [r10]);
        r6 = r9;
        if (!(!(r5 === r4))) {
          r6 = null;
        }
      }
      if (!(r6)) {
        return r1;
      }
      r4 = {};
      r14 = r3[6];
      r15 = r4;
      r5 = H.spread(r15, r14);
      r5 = {};
      r9 = r3[6];
      r14 = r9.sessions;
      r15 = r5;
      r9 = H.spread(r15, r14);
      H.own(r5, r8, r6, true);
      H.own(r4, "sessions", r5);
      r3[6] = r4;
      r4 = r3[9];
      r2 = Reflect.apply(r4, r1, []);
      r2 = r3[8];
      if (r2) {
        r4 = r3[2];
        r6 = r4.default;
        r5 = r6.setItem;
        r4 = r3[4];
        r8 = H.globalValue("JSON");
        r7 = r8.stringify;
        r3 = r3[6];
        r3 = Reflect.apply(r7, r8, [r3]);
        r5 = Reflect.apply(r5, r6, [r4, r3]);
        r4 = r5.catch;
        r3 = make28899(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r1;
    }, env);
  }

  // F18223 · localSessionOrder
  function make18223(env) {
    return H.capture(function localSessionOrder(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r0 = env;
      r0 = r0[6];
      r1 = r0.sessions;
      if (!(r5)) {
        r5 = "";
      }
      r4 = arg2;
      if (!(r4)) {
        r4 = "";
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r3 = r0.concat;
      r2 = ":";
      r0 = "";
      r0 = Reflect.apply(r3, r0, [r5, r2, r4]);
      r0 = r1[r0];
      return r0;
    }, env);
  }

  // F18224 · localWorkspaceOrder
  function make18224(env) {
    return H.capture(function localWorkspaceOrder(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = env;
      r0 = r0[6];
      r0 = r0.workspaces;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r0[r1];
      return r0;
    }, env);
  }

  // F18225 · clearDrawerLocalOrderForDevice
  function make18225(env) {
    return H.capture(function clearDrawerLocalOrderForDevice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = arg1;
              r0 = void 0;
              r2 = void 0;
              r12 = void 0;
              if (r11) { block = 14; continue; }
              return r0;
            case 14:
              handler = -1;
              r1 = env;
              r4 = {};
              r3 = r1[6];
              r16 = r3.workspaces;
              r17 = r4;
              r3 = H.spread(r17, r16);
              r3 = {};
              r5 = r1[6];
              r16 = r5.sessions;
              r17 = r3;
              r5 = H.spread(r17, r16);
              r2 = false;
              r5 = r4[r11];
              if (!r5) { block = 71; continue; }
              r5 = delete r4[r11];
              r2 = true;
            case 71:
              handler = -1;
              r5 = arg2;
              r10 = r5;
              r6 = H.begin(r10);
              r8 = globalThis;
              r7 = ":";
              r5 = "";
            case 90:
              handler = -1;
              r13 = r10;
              step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
              r13 = r6;
              if (r13 === r0) { block = 153; continue; }
              handler = 146;
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r13 = Reflect.apply(r13, r5, [r11, r7, r14]);
              r12 = r13;
              r13 = r3[r13];
              if (r13) { block = 134; continue; }
              block = 90; continue;
            case 134:
              handler = 146;
              r13 = r12;
              r13 = delete r3[r13];
              r2 = true;
              block = 90; continue;
            case 146:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 153:
              handler = -1;
              if (r2) { block = 158; continue; }
              return r0;
            case 158:
              handler = -1;
              r2 = {workspaces: null, sessions: null};
              r2.workspaces = r4;
              r2.sessions = r3;
              r1[6] = r2;
              r2 = r1[9];
              r2 = Reflect.apply(r2, r0, []);
              r1 = r1[13];
              r1 = Reflect.apply(r1, r0, []);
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

  // F18226 · reorderWorkspaceIn
  function make18226(env) {
    return H.capture(function reorderWorkspaceIn(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = arg1;
      r0 = null;
      if (!(!(r8 == r0))) {
        r8 = [];
      }
      r2 = env;
      r6 = arg2;
      r10 = arg3;
      r9 = arg4;
      r7 = r8.map;
      r0 = void 0;
      r3 = make28901(r0);
      r8 = Reflect.apply(r7, r8, [r3]);
      r7 = r8.filter;
      r3 = globalThis;
      r3 = H.globalValue("Boolean");
      r11 = Reflect.apply(r7, r8, [r3]);
      r2 = r2[14];
      r13 = void 0;
      r12 = r6;
      r1 = Reflect.apply(r2, r13, [r12, r11, r10, r9]);
      return r0;
    }, env);
  }

  // F18227 · reorderSessionIn
  function make18227(env) {
    return H.capture(function reorderSessionIn(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = H.scope(null);
      r6 = arg1;
      r8 = arg3;
      r3[0] = r8;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = [];
      }
      r4 = env;
      r5 = r6.find;
      r3 = make28902(r3);
      r3 = Reflect.apply(r5, r6, [r3]);
      r7 = r4[15];
      r2 = r3 == r1;
      r0 = void 0;
      r10 = void 0;
      if (!(r2)) {
        r10 = r3.sessions;
      }
      if (!(!(r10 == r1))) {
        r10 = [];
      }
      r6 = arg2;
      r12 = arg4;
      r11 = arg5;
      r9 = r10.map;
      r3 = make28903(r0);
      r13 = Reflect.apply(r9, r10, [r3]);
      r16 = void 0;
      r15 = r6;
      r14 = r8;
      r1 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
      return r0;
    }, env);
  }

  // F28896
  function make28896(env) {
    return H.capture(function fn28896() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28897
  function make28897(env) {
    return H.capture(function fn28897(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg1;
              r0 = void 0;
              r5 = void 0;
              r2 = true;
              r1[8] = r2;
              if (r4) { block = 21; continue; }
              return r0;
            case 21:
              handler = 111;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r2 = Reflect.apply(r2, r3, [r4]);
              r5 = r2;
              r4 = r1[12];
              r3 = r2;
              if (!r3) { block = 61; continue; }
              r2 = r5;
              r3 = r2.workspaces;
            case 61:
              handler = 111;
              r2 = {workspaces: null, sessions: null};
              r3 = Reflect.apply(r4, r0, [r3]);
              r2.workspaces = r3;
              r3 = r5;
              if (!r3) { block = 88; continue; }
              r3 = r5.sessions;
            case 88:
              handler = 111;
              r3 = Reflect.apply(r4, r0, [r3]);
              r2.sessions = r3;
              r1[6] = r2;
              r1 = r1[9];
              r1 = Reflect.apply(r1, r0, []);
              block = 113; continue;
            case 111:
              handler = -1;
              r1 = caught;
            case 113:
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

  // F28898
  function make28898(env) {
    return H.capture(function fn28898() {
      env[8] = true;
      return void 0;
    }, env);
  }

  // F28899
  function make28899(env) {
    return H.capture(function fn28899() {
      return void 0;
    }, env);
  }

  // F28900
  function make28900(env) {
    return H.capture(function fn28900(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F28901
  function make28901(env) {
    return H.capture(function fn28901(arg1) {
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

  // F28902
  function make28902(env) {
    return H.capture(function fn28902(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.workspaceId;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = env;
      r1 = r1[0];
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F28903
  function make28903(env) {
    return H.capture(function fn28903(arg1) {
      return arg1.sessionId;
    }, env);
  }

  return make2759(void 0);
};

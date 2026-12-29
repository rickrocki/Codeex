// Metro 2746 · useTabletSidebarBatchActions
module.exports = function(H) {
  // F2747
  function make2747(env) {
    return H.capture(function module2746(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make18186(void 0);
      const fn_batchProgress = make18187(scope);
      scope[6] = fn_batchProgress;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.batchProgress = fn_batchProgress;
      exports.useTabletSidebarBatchActions = make18188(scope);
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
      scope[5] = 1200;
      return void 0;
    }, env);
  }

  // F18186 · groupByDevice
  function make18186(env) {
    return H.capture(function groupByDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r14 = r1;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r1;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = "";
            case 41:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r4) { block = 140; continue; }
              handler = 133;
              r7 = r8;
              r9 = r8.deviceId;
              if (r9) { block = 69; continue; }
              r9 = r1;
            case 69:
              handler = 133;
              r6 = r9;
              r8 = r0.get;
              r8 = Reflect.apply(r8, r0, [r9]);
              r5 = r8;
              if (r8) { block = 115; continue; }
              r10 = r0.set;
              r9 = r6;
              r11 = r7;
              r8 = [];
              r8[0] = r11;
              r8 = Reflect.apply(r10, r0, [r9, r8]);
              block = 131; continue;
            case 115:
              handler = 133;
              r10 = r5;
              r9 = r10.push;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 131:
              handler = 133;
              block = 41; continue;
            case 133:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 140:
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

  // F18187 · batchProgress
  function make18187(env) {
    return H.capture(function batchProgress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = H.scope(env);
      r3 = arg1;
      r4[0] = r3;
      r3 = arg2;
      r4[1] = r3;
      r0 = 0;
      r4[2] = r0;
      r4[3] = r0;
      r1 = false;
      r4[4] = r1;
      r3 = globalThis;
      r5 = H.globalValue("setTimeout");
      r3 = env;
      r2 = r3[5];
      r1 = void 0;
      r3 = make28812(r4);
      r3 = Reflect.apply(r5, r1, [r3, r2]);
      r4[5] = r3;
      r3 = {step: null, finish: null};
      r5 = make28813(r4);
      r3.step = r5;
      r4 = make28814(r4);
      r3.finish = r4;
      return r3;
    }, env);
  }

  // F18188 · useTabletSidebarBatchActions
  function make18188(env) {
    return H.capture(function useTabletSidebarBatchActions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r5 = make28815(r2);
      r2[19] = r5;
      r3 = make28816(r2);
      r2[20] = r3;
      r4 = make28817(r2);
      r2[21] = r4;
      r3 = make28818(r2);
      r2[22] = r3;
      r3 = make28820(r2);
      r2[23] = r3;
      r3 = make28821(r2);
      r2[24] = r3;
      r7 = r6.api;
      r2[1] = r7;
      r7 = r6.deviceGroups;
      r2[2] = r7;
      r7 = r6.soleDeviceId;
      r2[3] = r7;
      r9 = r6.activeSessionId;
      r8 = r6.activeDeviceId;
      r7 = r6.onCloseSession;
      r2[4] = r7;
      r7 = false;
      r7 = false;
      r7 = false;
      r2[5] = r7;
      r7 = r6.refreshDevice;
      r2[6] = r7;
      r7 = r6.refreshArchived;
      r2[7] = r7;
      r7 = r6.archivedDeviceApis;
      r2[8] = r7;
      r7 = r6.requireApiFor;
      r2[9] = r7;
      r7 = r6.reportActionFailure;
      r2[10] = r7;
      r7 = r6.setOptimisticArchived;
      r2[11] = r7;
      r7 = r6.setOptimisticRemovedWorkspaces;
      r2[12] = r7;
      r7 = r6.setBusy;
      r2[13] = r7;
      r7 = r6.setClearingArchived;
      r2[14] = r7;
      r6 = r6.hideArchivedForDevices;
      r2[15] = r6;
      r7 = r1[0];
      r6 = r1[1];
      r10 = r6[4];
      r0 = void 0;
      r10 = Reflect.apply(r7, r0, [r10]);
      r10 = r10.useT;
      r10 = Reflect.apply(r10, r0, []);
      r2[16] = r10;
      r6 = r6[5];
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6.useDialog;
      r6 = Reflect.apply(r6, r0, []);
      r6 = r6.confirm;
      r2[17] = r6;
      r1 = r1[3];
      r7 = r1.useRef;
      r6 = {sessionId: null, deviceId: null};
      r6.sessionId = r9;
      r6.deviceId = r8;
      r7 = Reflect.apply(r7, r0, [r6]);
      r2[18] = r7;
      r6 = {sessionId: null, deviceId: null};
      r6.sessionId = r9;
      r6.deviceId = r8;
      r7.current = r6;
      r7 = r1.useRef;
      r6 = make28822(r0);
      r6 = Reflect.apply(r7, r0, [r6]);
      r2[25] = r6;
      r7 = r1.useRef;
      r6 = make28823(r0);
      r6 = Reflect.apply(r7, r0, [r6]);
      r2[26] = r6;
      r7 = r1.useRef;
      r6 = make28824(r0);
      r6 = Reflect.apply(r7, r0, [r6]);
      r2[27] = r6;
      r7 = r1.useEffect;
      r6 = make28825(r2);
      r6 = Reflect.apply(r7, r0, [r6]);
      r7 = r1.useEffect;
      r6 = [];
      r1 = make28826(r2);
      r1 = Reflect.apply(r7, r0, [r1, r6]);
      r1 = {doArchiveMany: null, doRemoveWorkspaces: null, doMarkRead: null, doClearArchived: null};
      r1.doArchiveMany = r5;
      r1.doRemoveWorkspaces = r4;
      r1.doMarkRead = r3;
      r2 = make28819(r2);
      r1.doClearArchived = r2;
      return r1;
    }, env);
  }

  // F28812
  function make28812(env) {
    return H.capture(function fn28812() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[4];
      if (!(r1)) {
        r0 = r3[2];
        r6 = r3[0];
        if (!(r0 >= r6)) {
          r2 = env.p;
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[3];
          r1 = void 0;
          r2 = Reflect.apply(r4, r1, [r2]);
          r4 = r2.showToast;
          r2 = {text: null, holdMs: 0};
          r5 = r3[1];
          r0 = r3[2];
          r5 = Reflect.apply(r5, r1, [r0, r6]);
          r2.text = r5;
          r2 = Reflect.apply(r4, r1, [r2]);
          r3[3] = r2;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28813 · step
  function make28813(env) {
    return H.capture(function step() {
      const value = env[2];
      const value2 = value + 1;
      env[2] = value2;
      return void 0;
    }, env);
  }

  // F28814 · finish
  function make28814(env) {
    return H.capture(function finish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = true;
      r2[4] = r1;
      r3 = globalThis;
      r4 = H.globalValue("clearTimeout");
      r3 = r2[5];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r2[3];
      if (r3) {
        r3 = env.p;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[3];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.dismissToast;
        r3 = r2[3];
        r3 = Reflect.apply(r4, r1, [r3]);
        r0 = 0;
        r2[3] = r0;
      }
      return r1;
    }, env);
  }

  // F28815 · doArchiveMany
  function make28815(env) {
    return H.capture(function doArchiveMany(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[20];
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

  // F28816 · _doArchiveMany
  function make28816(env) {
    return H.capture(function _doArchiveMany() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make35011(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[20] = r2;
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

  // F28817 · doRemoveWorkspaces
  function make28817(env) {
    return H.capture(function doRemoveWorkspaces(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F28818 · _doRemoveWorkspaces
  function make28818(env) {
    return H.capture(function _doRemoveWorkspaces() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make35012(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F28819 · doClearArchived
  function make28819(env) {
    return H.capture(function doClearArchived() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F28820 · _doClearArchived
  function make28820(env) {
    return H.capture(function _doClearArchived() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make35013(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F28821 · doMarkRead
  function make28821(env) {
    return H.capture(function doMarkRead(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = r3.length;
              r1 = 0;
              if (r2 === r1) { block = 291; continue; }
              r5 = env;
              r1 = globalThis;
              r2 = H.globalValue("Set");
              r8 = r5[2];
              if (r8) { block = 45; continue; }
              r8 = [];
            case 45:
              handler = -1;
              r4 = r8.filter;
              r1 = make35014(r0);
              r8 = Reflect.apply(r4, r8, [r1]);
              r4 = r8.map;
              r1 = make35015(r0);
              r13 = Reflect.apply(r4, r8, [r1]);
              r8 = void 0;
              r14 = r8;
              r1 = Reflect.construct(r2, [r13]);
              r4 = env.p;
              r9 = r4[0];
              r2 = r4[1];
              r2 = r2[11];
              r2 = Reflect.apply(r9, r0, [r2]);
              r2 = r2.planBatchMarkRead;
              r1 = H.isObject(r1) ? r1 : r8;
              r1 = Reflect.apply(r2, r0, [r3, r1]);
              r8 = r1.entries;
              r3 = r1.offline;
              r1 = r8;
              r2 = H.begin(r1);
            case 139:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 289; continue; }
              handler = 282;
              r7 = r8;
              handler = 275;
              r9 = r4[0];
              r8 = r4[1];
              r8 = r8[12];
              r8 = Reflect.apply(r9, r0, [r8]);
              r9 = r8.getSessionStore;
              r10 = r5[9];
              r8 = r7;
              r8 = r8.deviceId;
              if (r8) { block = 199; continue; }
              r8 = void 0;
            case 199:
              handler = 275;
              r8 = Reflect.apply(r10, r0, [r8]);
              r11 = Reflect.apply(r9, r0, [r8]);
              r6 = r11;
              r10 = r11.markSessionsReadOptimistic;
              r8 = r7;
              r9 = r8.all;
              r9 = Reflect.apply(r10, r11, [r9]);
              r9 = r3.has;
              r8 = r8.deviceId;
              r8 = Reflect.apply(r9, r3, [r8]);
              if (r8) { block = 273; continue; }
              r10 = r6;
              r9 = r10.ackSessionsRead;
              r8 = r7;
              r8 = r8.unread;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 273:
              handler = 275;
              block = 277; continue;
            case 275:
              handler = 282;
              r8 = caught;
            case 277:
              handler = 282;
              block = 139; continue;
            case 282:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 289:
              handler = -1;
              return r0;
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

  // F28822
  function make28822(env) {
    return H.capture(function fn28822() {
      return void 0;
    }, env);
  }

  // F28823
  function make28823(env) {
    return H.capture(function fn28823() {
      return void 0;
    }, env);
  }

  // F28824
  function make28824(env) {
    return H.capture(function fn28824() {
      return void 0;
    }, env);
  }

  // F28825
  function make28825(env) {
    return H.capture(function fn28825() {
      const value = env[25];
      value.current = make35016(env);
      const value2 = env[26];
      value2.current = make35017(env);
      const value3 = env[27];
      value3.current = make35018(env);
      return void 0;
    }, env);
  }

  // F28826
  function make28826(env) {
    return H.capture(function fn28826() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_setArchiveManyHandler = value4.setArchiveManyHandler;
      const value5 = make35019(env);
      get_setArchiveManyHandler(value5);
      const value6 = value2[13];
      const value7 = value(value6);
      const get_setRemoveWorkspacesHandler = value7.setRemoveWorkspacesHandler;
      const value8 = make35020(env);
      get_setRemoveWorkspacesHandler(value8);
      const value9 = value2[13];
      const value10 = value(value9);
      const get_setMarkReadHandler = value10.setMarkReadHandler;
      const value11 = make35021(env);
      get_setMarkReadHandler(value11);
      return make35022(get_p);
    }, env);
  }

  // F35011
  function make35011(env) {
    return H.capture(function fn35011(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37828(scope));
    }, env);
  }

  // F35012
  function make35012(env) {
    return H.capture(function fn35012(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37829(scope));
    }, env);
  }

  // F35013
  function make35013(env) {
    return H.capture(function fn35013() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37830(scope));
    }, env);
  }

  // F35014
  function make35014(env) {
    return H.capture(function fn35014(arg1) {
      const get_online = arg1.online;
      return get_online === false;
    }, env);
  }

  // F35015
  function make35015(env) {
    return H.capture(function fn35015(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F35016
  function make35016(env) {
    return H.capture(function fn35016(arg1) {
      const value = env[19];
      value(arg1);
      return void 0;
    }, env);
  }

  // F35017
  function make35017(env) {
    return H.capture(function fn35017(arg1) {
      const value = env[21];
      value(arg1);
      return void 0;
    }, env);
  }

  // F35018
  function make35018(env) {
    return H.capture(function fn35018(arg1) {
      const value = env[24];
      value(arg1);
      return void 0;
    }, env);
  }

  // F35019
  function make35019(env) {
    return H.capture(function fn35019(arg1) {
      const value = env[25];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1]);
    }, env);
  }

  // F35020
  function make35020(env) {
    return H.capture(function fn35020(arg1) {
      const value = env[26];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1]);
    }, env);
  }

  // F35021
  function make35021(env) {
    return H.capture(function fn35021(arg1) {
      const value = env[27];
      const get_current = value.current;
      return Reflect.apply(get_current, value, [arg1]);
    }, env);
  }

  // F35022
  function make35022(env) {
    return H.capture(function fn35022() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_setArchiveManyHandler = value4.setArchiveManyHandler;
      get_setArchiveManyHandler(null);
      const value5 = value2[13];
      const value6 = value(value5);
      const get_setRemoveWorkspacesHandler = value6.setRemoveWorkspacesHandler;
      get_setRemoveWorkspacesHandler(null);
      const value7 = value2[13];
      const value8 = value(value7);
      const get_setMarkReadHandler = value8.setMarkReadHandler;
      get_setMarkReadHandler(null);
      return void 0;
    }, env);
  }

  // F37828 · ?anon_0_
  function make37828(env) {
    return H.capture(function fn37828(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1712; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r20 = "drawer.batch.archiveTitle";
              r19 = void 0;
              r18 = "drawer.batch.archiveMessage";
              r17 = "drawer.action.archive";
              r5 = 1;
              r16 = env.p;
              r15 = globalThis;
              r14 = true;
              r13 = null;
              r12 = false;
              r11 = 4;
              r10 = "drawer.batch.failed";
              r9 = "drawer.batch.partial";
              r8 = "drawer.batch.skippedOffline";
              if (r22 === r7) { block = 1678; continue; }
            case 84:
              handler = 1643;
              r2 = r4;
              r1[6] = r4;
              r22 = r1[5];
              if (r21 === r22) { block = 1389; continue; }
              if (r5 === r22) { block = 782; continue; }
              if (r4 === r22) { block = 734; continue; }
              if (r7 === r22) { block = 466; continue; }
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r22 = r1[2];
              r23 = r22[5];
              if (!r23) { block = 156; continue; }
              r22 = r22[7];
              r22 = Reflect.apply(r22, r19, []);
            case 156:
              handler = 1643;
              r22 = r1[1];
              r22 = r22[9];
              r22 = r22.length;
              if (r22 > r21) { block = 266; continue; }
              r26 = r1[1];
              r22 = r26[8];
              if (!(r22 > r21)) { block = 419; continue; }
              r24 = r1[2];
              r22 = r24.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.showToast;
              r22 = {text: null, tone: "warn"};
              r25 = r24[16];
              r24 = {count: null};
              r26 = r26[8];
              r24.count = r26;
              r24 = Reflect.apply(r25, r19, [r8, r24]);
              r22.text = r24;
              r22 = Reflect.apply(r23, r19, [r22]);
              block = 419; continue;
            case 266:
              handler = 1643;
              r24 = r1[1];
              r22 = r1[2];
              r25 = r22[16];
              r23 = {count: null};
              r26 = r24[9];
              r26 = r26.length;
              r23.count = r26;
              r23 = Reflect.apply(r25, r19, [r9, r23]);
              r24[15] = r23;
              r24 = r22[0];
              r23 = r24.softBatchError;
              if (r23 == r13) { block = 334; continue; }
              r22 = r1[1];
              r22 = r22[15];
              r22 = Reflect.apply(r23, r24, [r22]);
            case 334:
              handler = 1643;
              r26 = r1[1];
              r22 = r1[2];
              r23 = r22.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.reportError;
              r25 = H.globalValue("Error");
              r24 = r22[16];
              r22 = {message: null};
              r26 = r26[15];
              r22.message = r26;
              r30 = Reflect.apply(r24, r19, [r10, r22]);
              r24 = void 0;
              r31 = r24;
              r22 = Reflect.construct(r25, [r30]);
              r22 = H.isObject(r22) ? r22 : r24;
              r22 = Reflect.apply(r23, r19, [r22]);
            case 419:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 438:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 457:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 466:
              handler = 1643;
              if (r3 === r5) { block = 725; continue; }
              if (r3 === r4) { block = 667; continue; }
              r1[4] = r21;
              r22 = r1[1];
              r23 = r22[11];
              if (r23 == r13) { block = 506; continue; }
              r22 = r23.finish;
              r22 = Reflect.apply(r22, r23, []);
            case 506:
              handler = 1643;
              r22 = r1[2];
              r22 = r22[13];
              r22 = Reflect.apply(r22, r19, [r12]);
              r22 = r1[1];
              r23 = r1[2];
              r23 = r23[18];
              r23 = r23.current;
              r22[14] = r23;
              r24 = r22[10];
              r23 = r24.some;
              r22 = make38736(r22);
              r22 = Reflect.apply(r23, r24, [r22]);
              if (!r22) { block = 578; continue; }
              r22 = r1[2];
              r22 = r22[4];
              if (r22 == r13) { block = 578; continue; }
              r22 = Reflect.apply(r22, r19, []);
            case 578:
              handler = 1643;
              r22 = r1[1];
              r23 = r1[2];
              r24 = r23[11];
              r23 = make38737(r22);
              r23 = Reflect.apply(r24, r19, [r23]);
              r24 = H.globalValue("Promise");
              r23 = r24.all;
              r26 = r22[12];
              r25 = r26.map;
              r22 = r22.p;
              r22 = make38738(r22);
              r22 = Reflect.apply(r25, r26, [r22]);
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[5] = r11;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 667:
              handler = 1643;
              r1[4] = r21;
              r22 = r1[1];
              r23 = r22[11];
              if (r23 == r13) { block = 693; continue; }
              r22 = r23.finish;
              r22 = Reflect.apply(r22, r23, []);
            case 693:
              handler = 1643;
              r22 = r1[2];
              r22 = r22[13];
              r22 = Reflect.apply(r22, r19, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 725:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 734:
              handler = 1643;
              r23 = r1[1];
              r22 = r1[3];
              r6 = r22;
              r1[4] = r21;
              r24 = r23[11];
              if (r24 == r13) { block = 767; continue; }
              r23 = r24.finish;
              r23 = Reflect.apply(r23, r24, []);
            case 767:
              handler = 1643;
              r23 = r1[2];
              r23 = r23[13];
              r23 = Reflect.apply(r23, r19, [r12]);
              throw r22;
            case 782:
              handler = 1643;
              if (r3 === r5) { block = 1380; continue; }
              if (r3 === r4) { block = 1361; continue; }
              r24 = r1[1];
              r24[1] = r0;
              r22 = r24[1];
              if (r22) { block = 830; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 830:
              handler = 1643;
              r22 = r1[2];
              r26 = r24[0];
              r25 = r26.map;
              r23 = r24.p;
              r23 = make38726(r23);
              r23 = Reflect.apply(r25, r26, [r23]);
              r24[2] = r23;
              r27 = r24[2];
              r26 = r27.filter;
              r23 = r24.p.p;
              r25 = make38727(r23);
              r25 = Reflect.apply(r26, r27, [r25]);
              r24[3] = r25;
              r23 = make38728(r23);
              r24[4] = r23;
              r22 = r22[0];
              r23 = r22.batchOptimisticAll;
              r22 = r1[1];
              r22 = r22[3];
              if (r23) { block = 935; continue; }
              r24 = r22.filter;
              r23 = make38729(r19);
              r23 = Reflect.apply(r24, r22, [r23]);
              block = 938; continue;
            case 935:
              handler = 1643;
              r23 = r22;
            case 938:
              handler = 1643;
              r22 = r1[1];
              r22[5] = r23;
              r22 = r22[5];
              r22 = r22.length;
              if (!(r22 > r21)) { block = 981; continue; }
              r22 = r1[1];
              r23 = r1[2];
              r23 = r23[11];
              r22 = make38730(r22);
              r22 = Reflect.apply(r23, r19, [r22]);
            case 981:
              handler = 1643;
              r22 = r1[2];
              r26 = H.globalValue("Set");
              r27 = r22[2];
              if (r27) { block = 1002; continue; }
              r27 = [];
            case 1002:
              handler = 1643;
              r22 = r1[1];
              r23 = r1[2];
              r25 = r27.filter;
              r24 = make38731(r19);
              r27 = Reflect.apply(r25, r27, [r24]);
              r25 = r27.map;
              r24 = make38732(r19);
              r30 = Reflect.apply(r25, r27, [r24]);
              r25 = void 0;
              r31 = r25;
              r24 = Reflect.construct(r26, [r30]);
              r24 = H.isObject(r24) ? r24 : r25;
              r22[6] = r24;
              r26 = r22[3];
              r25 = r26.filter;
              r24 = make38733(r22);
              r24 = Reflect.apply(r25, r26, [r24]);
              r22[7] = r24;
              r24 = r22[2];
              r25 = r24.length;
              r24 = r22[7];
              r24 = r24.length;
              r24 = r25 - r24;
              r22[8] = r24;
              r23 = r23[13];
              r23 = Reflect.apply(r23, r19, [r14]);
              r23 = [];
              r22[9] = r23;
              r23 = [];
              r22[10] = r23;
              r22 = r22[7];
              r22 = r22.length;
              r22 = r22 > r5;
              r23 = null;
              if (!r22) { block = 1191; continue; }
              r22 = r1[1];
              r24 = r1[2];
              r24 = r24.p;
              r25 = r24[6];
              r24 = r22[7];
              r24 = r24.length;
              r22 = r22.p;
              r22 = make38734(r22);
              r23 = Reflect.apply(r25, r19, [r24, r22]);
            case 1191:
              handler = 1643;
              r22 = r1[1];
              r22[11] = r23;
              r23 = [];
              r22[12] = r23;
              r23 = r1[2];
              r1[4] = r5;
              r23 = r23.p;
              r24 = r23[4];
              r23 = r22[7];
              r23 = Reflect.apply(r24, r19, [r23]);
              r22[13] = r23;
              r25 = H.globalValue("Array");
              r24 = r25.from;
              r26 = r22[13];
              r23 = r26.keys;
              r23 = Reflect.apply(r23, r26, []);
              r23 = Reflect.apply(r24, r25, [r23]);
              r22[12] = r23;
              r24 = H.globalValue("Promise");
              r23 = r24.all;
              r27 = H.globalValue("Array");
              r26 = r27.from;
              r28 = r22[13];
              r25 = r28.values;
              r25 = Reflect.apply(r25, r28, []);
              r26 = Reflect.apply(r26, r27, [r25]);
              r25 = r26.map;
              r22 = make38735(r22);
              r22 = Reflect.apply(r22, r19, []);
              r22 = Reflect.apply(r25, r26, [r22]);
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1361:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1380:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1389:
              handler = 1643;
              if (r3 === r5) { block = 1634; continue; }
              if (r3 === r4) { block = 1615; continue; }
              r1[2] = r16;
              r22 = H.scope(r16);
              r1[1] = r22;
              r26 = r1[0];
              r22[0] = r26;
              r22[1] = r19;
              r22[2] = r19;
              r22[3] = r19;
              r22[4] = r19;
              r22[5] = r19;
              r22[6] = r19;
              r22[7] = r19;
              r22[8] = r19;
              r22[9] = r19;
              r22[10] = r19;
              r22[11] = r19;
              r22[12] = r19;
              r22[13] = r19;
              r22[14] = r19;
              r22[15] = r19;
              r22 = r26.length;
              if (r22 === r21) { block = 1596; continue; }
              r23 = r16[17];
              r22 = {title: null, message: null, confirmText: null, destructive: true};
              r24 = r16[16];
              r24 = Reflect.apply(r24, r19, [r20]);
              r22.title = r24;
              r25 = r16[16];
              r24 = {count: null};
              r26 = r26.length;
              r24.count = r26;
              r24 = Reflect.apply(r25, r19, [r18, r24]);
              r22.message = r24;
              r24 = r16[16];
              r24 = Reflect.apply(r24, r19, [r17]);
              r22.confirmText = r24;
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1596:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1615:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1634:
              handler = 1643;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1643:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[3] = r22;
              r22 = r1[4];
              if (r21 === r22) { block = 1669; continue; }
              r1[5] = r4;
              block = 84; continue;
            case 1669:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1678:
              handler = -1;
              if (r3 === r5) { block = 1710; continue; }
              if (r3 === r4) { block = 1698; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1698:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1710:
              handler = -1;
              throw r0;
            case 1712:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37829 · ?anon_0_
  function make37829(env) {
    return H.capture(function fn37829(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1530; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r20 = "drawer.batch.removeTitle";
              r19 = void 0;
              r18 = "drawer.batch.removeMessage";
              r17 = "drawer.select.remove";
              r5 = 1;
              r16 = env.p;
              r15 = globalThis;
              r14 = null;
              r13 = true;
              r12 = false;
              r11 = 4;
              r10 = "drawer.batch.removeFailed";
              r9 = "drawer.batch.removePartial";
              r8 = "drawer.batch.skippedOfflineRemove";
              if (r22 === r7) { block = 1496; continue; }
            case 84:
              handler = 1461;
              r2 = r4;
              r1[6] = r4;
              r22 = r1[5];
              if (r21 === r22) { block = 1239; continue; }
              if (r5 === r22) { block = 843; continue; }
              if (r4 === r22) { block = 795; continue; }
              if (r7 === r22) { block = 523; continue; }
              if (r3 === r5) { block = 514; continue; }
              if (r3 === r4) { block = 495; continue; }
              r22 = r1[2];
              r23 = r22[5];
              if (!r23) { block = 156; continue; }
              r22 = r22[7];
              r22 = Reflect.apply(r22, r19, []);
            case 156:
              handler = 1461;
              r22 = r1[1];
              r23 = r1[2];
              r24 = r23[12];
              r23 = make38748(r22);
              r23 = Reflect.apply(r24, r19, [r23]);
              r22 = r22[3];
              r22 = r22.length;
              if (r22 > r21) { block = 323; continue; }
              r22 = r1[1];
              r23 = r22[5];
              r23 = r23.length;
              r22 = r22[0];
              r22 = r22.length;
              if (!(r23 < r22)) { block = 476; continue; }
              r26 = r1[1];
              r24 = r1[2];
              r22 = r24.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.showToast;
              r22 = {text: null, tone: "warn"};
              r25 = r24[16];
              r24 = {count: null};
              r27 = r26[0];
              r27 = r27.length;
              r26 = r26[5];
              r26 = r26.length;
              r26 = r27 - r26;
              r24.count = r26;
              r24 = Reflect.apply(r25, r19, [r8, r24]);
              r22.text = r24;
              r22 = Reflect.apply(r23, r19, [r22]);
              block = 476; continue;
            case 323:
              handler = 1461;
              r24 = r1[1];
              r22 = r1[2];
              r25 = r22[16];
              r23 = {count: null};
              r26 = r24[3];
              r26 = r26.length;
              r23.count = r26;
              r23 = Reflect.apply(r25, r19, [r9, r23]);
              r24[7] = r23;
              r24 = r22[0];
              r23 = r24.softBatchError;
              if (r23 == r14) { block = 391; continue; }
              r22 = r1[1];
              r22 = r22[7];
              r22 = Reflect.apply(r23, r24, [r22]);
            case 391:
              handler = 1461;
              r26 = r1[1];
              r22 = r1[2];
              r23 = r22.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.reportError;
              r25 = H.globalValue("Error");
              r24 = r22[16];
              r22 = {message: null};
              r26 = r26[7];
              r22.message = r26;
              r30 = Reflect.apply(r24, r19, [r10, r22]);
              r24 = void 0;
              r31 = r24;
              r22 = Reflect.construct(r25, [r30]);
              r22 = H.isObject(r22) ? r22 : r24;
              r22 = Reflect.apply(r23, r19, [r22]);
            case 476:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 495:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 514:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 523:
              handler = 1461;
              if (r3 === r5) { block = 786; continue; }
              if (r3 === r4) { block = 728; continue; }
              r1[4] = r21;
              r22 = r1[1];
              r23 = r22[6];
              if (r23 == r14) { block = 563; continue; }
              r22 = r23.finish;
              r22 = Reflect.apply(r22, r23, []);
            case 563:
              handler = 1461;
              r22 = r1[2];
              r22 = r22[13];
              r22 = Reflect.apply(r22, r19, [r12]);
              r22 = r1[1];
              r22 = r22[3];
              r22 = r22.length;
              if (!(r22 > r21)) { block = 615; continue; }
              r22 = r1[1];
              r23 = r1[2];
              r23 = r23[12];
              r22 = make38746(r22);
              r22 = Reflect.apply(r23, r19, [r22]);
            case 615:
              handler = 1461;
              r22 = r1[1];
              r25 = r1[2];
              r24 = H.globalValue("Promise");
              r23 = r24.all;
              r27 = H.globalValue("Array");
              r26 = r27.from;
              r25 = r25.p;
              r28 = r25[4];
              r25 = r22[5];
              r28 = Reflect.apply(r28, r19, [r25]);
              r25 = r28.keys;
              r25 = Reflect.apply(r25, r28, []);
              r26 = Reflect.apply(r26, r27, [r25]);
              r25 = r26.map;
              r22 = r22.p;
              r22 = make38747(r22);
              r22 = Reflect.apply(r25, r26, [r22]);
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[5] = r11;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 728:
              handler = 1461;
              r1[4] = r21;
              r22 = r1[1];
              r23 = r22[6];
              if (r23 == r14) { block = 754; continue; }
              r22 = r23.finish;
              r22 = Reflect.apply(r22, r23, []);
            case 754:
              handler = 1461;
              r22 = r1[2];
              r22 = r22[13];
              r22 = Reflect.apply(r22, r19, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 786:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 795:
              handler = 1461;
              r23 = r1[1];
              r22 = r1[3];
              r6 = r22;
              r1[4] = r21;
              r24 = r23[6];
              if (r24 == r14) { block = 828; continue; }
              r23 = r24.finish;
              r23 = Reflect.apply(r23, r24, []);
            case 828:
              handler = 1461;
              r23 = r1[2];
              r23 = r23[13];
              r23 = Reflect.apply(r23, r19, [r12]);
              throw r22;
            case 843:
              handler = 1461;
              if (r3 === r5) { block = 1230; continue; }
              if (r3 === r4) { block = 1211; continue; }
              r24 = r1[1];
              r24[1] = r0;
              r22 = r24[1];
              if (r22) { block = 891; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 891:
              handler = 1461;
              r22 = r1[2];
              r23 = r24.p;
              r23 = make38739(r23);
              r24[2] = r23;
              r25 = r22[12];
              r23 = make38740(r24);
              r23 = Reflect.apply(r25, r19, [r23]);
              r23 = r22[13];
              r23 = Reflect.apply(r23, r19, [r13]);
              r23 = [];
              r24[3] = r23;
              r25 = H.globalValue("Set");
              r26 = r22[2];
              if (r26) { block = 956; continue; }
              r26 = [];
            case 956:
              handler = 1461;
              r22 = r1[1];
              r24 = r26.filter;
              r23 = make38741(r19);
              r26 = Reflect.apply(r24, r26, [r23]);
              r24 = r26.map;
              r23 = make38742(r19);
              r30 = Reflect.apply(r24, r26, [r23]);
              r24 = void 0;
              r31 = r24;
              r23 = Reflect.construct(r25, [r30]);
              r23 = H.isObject(r23) ? r23 : r24;
              r22[4] = r23;
              r25 = r22[0];
              r24 = r25.filter;
              r23 = make38743(r22);
              r23 = Reflect.apply(r24, r25, [r23]);
              r22[5] = r23;
              r22 = r22[5];
              r22 = r22.length;
              r22 = r22 > r5;
              r23 = null;
              if (!r22) { block = 1090; continue; }
              r22 = r1[1];
              r24 = r1[2];
              r24 = r24.p;
              r25 = r24[6];
              r24 = r22[5];
              r24 = r24.length;
              r22 = r22.p;
              r22 = make38744(r22);
              r23 = Reflect.apply(r25, r19, [r24, r22]);
            case 1090:
              handler = 1461;
              r22 = r1[1];
              r22[6] = r23;
              r25 = r1[2];
              r1[4] = r5;
              r24 = H.globalValue("Promise");
              r23 = r24.all;
              r27 = H.globalValue("Array");
              r26 = r27.from;
              r25 = r25.p;
              r28 = r25[4];
              r25 = r22[5];
              r28 = Reflect.apply(r28, r19, [r25]);
              r25 = r28.values;
              r25 = Reflect.apply(r25, r28, []);
              r26 = Reflect.apply(r26, r27, [r25]);
              r25 = r26.map;
              r22 = make38745(r22);
              r22 = Reflect.apply(r22, r19, []);
              r22 = Reflect.apply(r25, r26, [r22]);
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1211:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1230:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1239:
              handler = 1461;
              if (r3 === r5) { block = 1452; continue; }
              if (r3 === r4) { block = 1433; continue; }
              r1[2] = r16;
              r22 = H.scope(r16);
              r1[1] = r22;
              r26 = r1[0];
              r22[0] = r26;
              r22[1] = r19;
              r22[2] = r19;
              r22[3] = r19;
              r22[4] = r19;
              r22[5] = r19;
              r22[6] = r19;
              r22[7] = r19;
              r22 = r26.length;
              if (r22 === r21) { block = 1414; continue; }
              r23 = r16[17];
              r22 = {title: null, message: null, confirmText: null, destructive: true};
              r24 = r16[16];
              r24 = Reflect.apply(r24, r19, [r20]);
              r22.title = r24;
              r25 = r16[16];
              r24 = {count: null};
              r26 = r26.length;
              r24.count = r26;
              r24 = Reflect.apply(r25, r19, [r18, r24]);
              r22.message = r24;
              r24 = r16[16];
              r24 = Reflect.apply(r24, r19, [r17]);
              r22.confirmText = r24;
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1414:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1433:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1452:
              handler = 1461;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1461:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[3] = r22;
              r22 = r1[4];
              if (r21 === r22) { block = 1487; continue; }
              r1[5] = r4;
              block = 84; continue;
            case 1487:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1496:
              handler = -1;
              if (r3 === r5) { block = 1528; continue; }
              if (r3 === r4) { block = 1516; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1516:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1528:
              handler = -1;
              throw r0;
            case 1530:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37830 · ?anon_0_
  function make37830(env) {
    return H.capture(function fn37830() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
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
              if (r0 === r4) { block = 1449; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = env.p;
              r20 = void 0;
              r19 = "drawer.archived.clearConfirmTitle";
              r18 = "drawer.archived.clearConfirmMessage";
              r17 = "drawer.archived.clearConfirm";
              r16 = globalThis;
              r15 = 4;
              r14 = true;
              r13 = false;
              r12 = "drawer.action.clearArchived";
              r11 = 5;
              r10 = 6;
              r9 = "warn";
              r8 = "success";
              if (r23 === r7) { block = 1415; continue; }
            case 88:
              handler = 1367;
              r2 = r4;
              r1[5] = r4;
              r23 = r1[4];
              if (r22 === r23) { block = 1197; continue; }
              if (r5 === r23) { block = 954; continue; }
              if (r4 === r23) { block = 919; continue; }
              if (r7 === r23) { block = 828; continue; }
              if (r15 === r23) { block = 283; continue; }
              if (r11 === r23) { block = 200; continue; }
              if (r3 === r5) { block = 191; continue; }
              if (!(r3 === r4)) { block = 208; continue; }
              r1[3] = r22;
              r23 = r1[1];
              r24 = r23[13];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[14];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 191:
              handler = 1367;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 200:
              handler = 1367;
              if (r3 === r5) { block = 274; continue; }
              if (r3 === r4) { block = 229; continue; }
            case 208:
              handler = 1367;
              r23 = r1[1];
              r23 = r23[7];
              r23 = Reflect.apply(r23, r20, []);
              r1[3] = r5;
              block = 874; continue;
            case 229:
              handler = 1367;
              r1[3] = r22;
              r23 = r1[1];
              r24 = r23[13];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[14];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 274:
              handler = 1367;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 283:
              handler = 1367;
              if (r3 === r5) { block = 819; continue; }
              if (r3 === r4) { block = 774; continue; }
              r23 = r1[0];
              r23[1] = r0;
              r26 = r23[1];
              r25 = r26.flatMap;
              r24 = make38750(r23);
              r24 = Reflect.apply(r25, r26, [r24]);
              r23[2] = r24;
              r24 = r23[1];
              r25 = r24.length;
              r24 = r23[2];
              r24 = r24.length;
              r24 = r25 - r24;
              r23[3] = r24;
              r23 = r23[2];
              r23 = r23.length;
              if (!(r23 === r22)) { block = 405; continue; }
              r23 = r1[0];
              r26 = r23[1];
              r25 = r26.find;
              r24 = make38751(r20);
              r24 = Reflect.apply(r25, r26, [r24]);
              r23[4] = r24;
              r23 = r23[4];
              if (r23) { block = 759; continue; }
            case 405:
              handler = 1367;
              r23 = r1[0];
              r26 = r1[1];
              r27 = r23[2];
              r25 = r27.reduce;
              r24 = make38752(r20);
              r24 = Reflect.apply(r25, r27, [r24, r22]);
              r23[5] = r24;
              r24 = r26.p;
              r28 = r24[0];
              r27 = r24[1];
              r24 = r27[3];
              r24 = Reflect.apply(r28, r20, [r24]);
              r25 = r24.showToast;
              r24 = {text: null, tone: null};
              r27 = r27[10];
              r27 = Reflect.apply(r28, r20, [r27]);
              r28 = r27.archivedCleanupMessage;
              r27 = {deleted: null, failedDevices: null};
              r29 = r23[5];
              r27.deleted = r29;
              r29 = r23[3];
              r27.failedDevices = r29;
              r26 = r26[16];
              r26 = Reflect.apply(r28, r20, [r27, r26]);
              r24.text = r26;
              r23 = r23[3];
              r26 = r8;
              if (!(r23 > r22)) { block = 535; continue; }
              r26 = r9;
            case 535:
              handler = 1367;
              r23 = r1[0];
              r24.tone = r26;
              r24 = Reflect.apply(r25, r20, [r24]);
              r26 = H.globalValue("Set");
              r27 = r23[2];
              r25 = r27.map;
              r24 = make38753(r20);
              r31 = Reflect.apply(r25, r27, [r24]);
              r25 = void 0;
              r32 = r25;
              r24 = Reflect.construct(r26, [r31]);
              r24 = H.isObject(r24) ? r24 : r25;
              r23[6] = r24;
              r23 = r23[6];
              r23 = r23.size;
              if (!(r23 > r22)) { block = 626; continue; }
              r23 = r1[0];
              r24 = r1[1];
              r24 = r24[15];
              r23 = r23[6];
              r23 = Reflect.apply(r24, r20, [r23]);
            case 626:
              handler = 1367;
              r23 = r1[1];
              r23 = r23[0];
              r23 = r23.onAfterClear;
              if (r23) { block = 714; continue; }
              r23 = r1[0];
              r25 = H.globalValue("Promise");
              r24 = r25.all;
              r27 = r23[0];
              r26 = r27.map;
              r23 = r23.p;
              r23 = make38754(r23);
              r23 = Reflect.apply(r26, r27, [r23]);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 714:
              handler = 1367;
              r23 = r1[1];
              r24 = r23[0];
              r23 = r24.onAfterClear;
              r24 = Reflect.apply(r23, r24, []);
              r1[4] = r11;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 759:
              handler = 1367;
              r23 = r1[0];
              r23 = r23[4];
              r23 = r23.reason;
              throw r23;
            case 774:
              handler = 1367;
              r1[3] = r22;
              r23 = r1[1];
              r24 = r23[13];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[14];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 819:
              handler = 1367;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 828:
              handler = 1367;
              r23 = r1[0];
              r24 = r1[1];
              r25 = r1[2];
              r6 = r25;
              r1[3] = r5;
              r23[7] = r25;
              r25 = r24[10];
              r24 = r24[16];
              r24 = Reflect.apply(r24, r20, [r12]);
              r23 = r23[7];
              r23 = Reflect.apply(r25, r20, [r24, r23]);
            case 874:
              handler = 1367;
              r1[3] = r22;
              r23 = r1[1];
              r24 = r23[13];
              r24 = Reflect.apply(r24, r20, [r13]);
              r23 = r23[14];
              r23 = Reflect.apply(r23, r20, [r13]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 919:
              handler = 1367;
              r24 = r1[1];
              r23 = r1[2];
              r6 = r23;
              r1[3] = r22;
              r25 = r24[13];
              r25 = Reflect.apply(r25, r20, [r13]);
              r24 = r24[14];
              r24 = Reflect.apply(r24, r20, [r13]);
              throw r23;
            case 954:
              handler = 1367;
              if (r3 === r5) { block = 1188; continue; }
              if (r3 === r4) { block = 1169; continue; }
              if (r0) { block = 990; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 990:
              handler = 1367;
              r23 = r1[1];
              r24 = r23[13];
              r24 = Reflect.apply(r24, r20, [r14]);
              r23 = r23[14];
              r23 = Reflect.apply(r23, r20, [r14]);
              r23 = r1[1];
              r1[3] = r4;
              r23 = r23[8];
              r23 = r23.size;
              if (r23 > r22) { block = 1065; continue; }
              r23 = r1[1];
              r24 = r23[1];
              r23 = [""];
              r23[1] = r24;
              r24 = [];
              r24[0] = r23;
              block = 1098; continue;
            case 1065:
              handler = 1367;
              r23 = r1[1];
              r26 = H.globalValue("Array");
              r25 = r26.from;
              r27 = r23[8];
              r23 = r27.entries;
              r23 = Reflect.apply(r23, r27, []);
              r24 = Reflect.apply(r25, r26, [r23]);
            case 1098:
              handler = 1367;
              r23 = r1[0];
              r23[0] = r24;
              r25 = H.globalValue("Promise");
              r24 = r25.allSettled;
              r27 = r23[0];
              r26 = r27.map;
              r23 = make38749(r20);
              r23 = Reflect.apply(r26, r27, [r23]);
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[4] = r15;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1169:
              handler = 1367;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1188:
              handler = 1367;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1197:
              handler = 1367;
              if (r3 === r5) { block = 1358; continue; }
              if (r3 === r4) { block = 1339; continue; }
              r1[1] = r21;
              r23 = H.scope(r21);
              r1[0] = r23;
              r23[0] = r20;
              r23[1] = r20;
              r23[2] = r20;
              r23[3] = r20;
              r23[4] = r20;
              r23[5] = r20;
              r23[6] = r20;
              r24 = r21[17];
              r23 = {title: null, message: null, confirmText: null, destructive: true};
              r25 = r21[16];
              r25 = Reflect.apply(r25, r20, [r19]);
              r23.title = r25;
              r25 = r21[16];
              r25 = Reflect.apply(r25, r20, [r18]);
              r23.message = r25;
              r25 = r21[16];
              r25 = Reflect.apply(r25, r20, [r17]);
              r23.confirmText = r25;
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1339:
              handler = 1367;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1358:
              handler = 1367;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1367:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[2] = r23;
              r23 = r1[3];
              if (r22 === r23) { block = 1406; continue; }
              if (r5 === r23) { block = 1397; continue; }
              r1[4] = r7;
              block = 88; continue;
            case 1397:
              handler = -1;
              r1[4] = r4;
              block = 88; continue;
            case 1406:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1415:
              handler = -1;
              if (r3 === r5) { block = 1447; continue; }
              if (r3 === r4) { block = 1435; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1435:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1447:
              handler = -1;
              throw r0;
            case 1449:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r31 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r31);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38726
  function make38726(env) {
    return H.capture(function fn38726(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r7 = arg1;
      r6 = r7.deviceId;
      if (!(r6)) {
        r6 = r4[3];
      }
      r5 = H.scope(null);
      r5[0] = r6;
      r3 = {session: null, deviceId: null, optimistic: null};
      r3.session = r7;
      r3.deviceId = r6;
      r7 = r4[2];
      r0 = null;
      r2 = r7 == r0;
      r4 = void 0;
      if (!(r2)) {
        r6 = r7.find;
        r5 = make39129(r5);
        r5 = Reflect.apply(r6, r7, [r5]);
        r0 = r5 == r0;
        r4 = void 0;
        if (!(r0)) {
          r4 = r5.online;
        }
      }
      r0 = true;
      r0 = r4 === r0;
      r3.optimistic = r0;
      return r3;
    }, env);
  }

  // F38727
  function make38727(env) {
    return H.capture(function fn38727(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_isHostBackedSession = value4.isHostBackedSession;
      const get_session = arg1.session;
      return get_isHostBackedSession(get_session);
    }, env);
  }

  // F38728 · keyOf
  function make38728(env) {
    return H.capture(function keyOf(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_archiveKey = value4.archiveKey;
      const get_deviceId = arg1.deviceId;
      const get_session = arg1.session;
      const get_sessionId = get_session.sessionId;
      return get_archiveKey(get_deviceId, get_sessionId);
    }, env);
  }

  // F38729
  function make38729(env) {
    return H.capture(function fn38729(arg1) {
      return arg1.optimistic;
    }, env);
  }

  // F38730
  function make38730(env) {
    return H.capture(function fn38730(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = globalThis;
              r2 = H.globalValue("Map");
              r1 = void 0;
              r10 = arg1;
              r11 = r1;
              r0 = Reflect.construct(r2, [r10]);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r5[5];
              r4 = r1;
              r2 = H.begin(r4);
              r3 = void 0;
              r1 = false;
            case 43:
              handler = -1;
              r6 = r4;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 86; continue; }
              handler = 79;
              r7 = r0.set;
              r6 = r5[4];
              r6 = Reflect.apply(r6, r3, [r8]);
              r6 = Reflect.apply(r7, r0, [r6, r1]);
              block = 43; continue;
            case 79:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 86:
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

  // F38731
  function make38731(env) {
    return H.capture(function fn38731(arg1) {
      const get_online = arg1.online;
      return get_online === false;
    }, env);
  }

  // F38732
  function make38732(env) {
    return H.capture(function fn38732(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F38733
  function make38733(env) {
    return H.capture(function fn38733(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.deviceId;
      if (r1) {
        r3 = env;
        r4 = r3[6];
        r3 = r4.has;
        r2 = r2.deviceId;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F38734
  function make38734(env) {
    return H.capture(function fn38734(arg1, arg2) {
      const value = env[16];
      const value2 = {done: null, total: null};
      value2.done = arg1;
      value2.total = arg2;
      return value("drawer.batch.archiving", value2);
    }, env);
  }

  // F38735
  function make38735(env) {
    return H.capture(function fn38735() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39130(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39131(scope);
    }, env);
  }

  // F38736
  function make38736(env) {
    return H.capture(function fn38736(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r4 = arg1;
      r6 = r4.sessionId;
      r5 = r3[14];
      r5 = r5.sessionId;
      r1 = r6 === r5;
      if (r1) {
        r5 = r3[14];
        r5 = r5.deviceId;
        r0 = !r5;
        if (r5) {
          r5 = r4.deviceId;
          r0 = !r5;
        }
        if (!(r0)) {
          r4 = r4.deviceId;
          r3 = r3[14];
          r3 = r3.deviceId;
          r0 = r4 === r3;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  // F38737
  function make38737(env) {
    return H.capture(function fn38737(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r3 = void 0;
              r4 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Map");
              r1 = void 0;
              r9 = arg1;
              r10 = r1;
              r0 = Reflect.construct(r2, [r9]);
              r0 = H.isObject(r0) ? r0 : r1;
              r6 = r5[5];
              r1 = r6;
              r2 = H.begin(r1);
            case 43:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 124; continue; }
              handler = 117;
              r4 = r6;
              r6 = r6.deviceId;
              if (!r6) { block = 115; continue; }
              r8 = r5[6];
              r7 = r8.has;
              r6 = r4;
              r6 = r6.deviceId;
              r6 = Reflect.apply(r7, r8, [r6]);
              if (!r6) { block = 115; continue; }
              r7 = r0.delete;
              r8 = r5[4];
              r6 = r4;
              r6 = Reflect.apply(r8, r3, [r6]);
              r6 = Reflect.apply(r7, r0, [r6]);
            case 115:
              handler = 117;
              block = 43; continue;
            case 117:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 124:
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

  // F38738
  function make38738(env) {
    return H.capture(function fn38738(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = env;
      r1 = r1[6];
      if (!(r2)) {
        r2 = void 0;
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F38739 · keyOf_0
  function make38739(env) {
    return H.capture(function keyOf_0(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[9];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.drawerWorkspaceKey;
      r2 = r1.deviceId;
      if (!(r2)) {
        r4 = env;
        r2 = r4[3];
      }
      r1 = r1.workspaceId;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F38740
  function make38740(env) {
    return H.capture(function fn38740(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = globalThis;
              r2 = H.globalValue("Set");
              r1 = void 0;
              r8 = arg1;
              r9 = r1;
              r0 = Reflect.construct(r2, [r8]);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r4[0];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 41:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 83; continue; }
              handler = 76;
              r6 = r0.add;
              r5 = r4[2];
              r5 = Reflect.apply(r5, r1, [r7]);
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 41; continue;
            case 76:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 83:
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

  // F38741
  function make38741(env) {
    return H.capture(function fn38741(arg1) {
      const get_online = arg1.online;
      return get_online === false;
    }, env);
  }

  // F38742
  function make38742(env) {
    return H.capture(function fn38742(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F38743
  function make38743(env) {
    return H.capture(function fn38743(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.deviceId;
      if (r1) {
        r3 = env;
        r4 = r3[4];
        r3 = r4.has;
        r2 = r2.deviceId;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F38744
  function make38744(env) {
    return H.capture(function fn38744(arg1, arg2) {
      const value = env[16];
      const value2 = {done: null, total: null};
      value2.done = arg1;
      value2.total = arg2;
      return value("drawer.batch.removing", value2);
    }, env);
  }

  // F38745
  function make38745(env) {
    return H.capture(function fn38745() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39132(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39133(scope);
    }, env);
  }

  // F38746
  function make38746(env) {
    return H.capture(function fn38746(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = globalThis;
              r2 = H.globalValue("Set");
              r1 = void 0;
              r8 = arg1;
              r9 = r1;
              r0 = Reflect.construct(r2, [r8]);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r4[3];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 41:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 83; continue; }
              handler = 76;
              r6 = r0.delete;
              r5 = r4[2];
              r5 = Reflect.apply(r5, r1, [r7]);
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 41; continue;
            case 76:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 83:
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

  // F38747
  function make38747(env) {
    return H.capture(function fn38747(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = env;
      r1 = r1[6];
      if (!(r2)) {
        r2 = void 0;
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F38748
  function make38748(env) {
    return H.capture(function fn38748(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = globalThis;
              r2 = H.globalValue("Set");
              r1 = void 0;
              r8 = arg1;
              r9 = r1;
              r0 = Reflect.construct(r2, [r8]);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r4[0];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 41:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 83; continue; }
              handler = 76;
              r6 = r0.delete;
              r5 = r4[2];
              r5 = Reflect.apply(r5, r1, [r7]);
              r5 = Reflect.apply(r6, r0, [r5]);
              block = 41; continue;
            case 76:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 83:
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

  // F38749
  function make38749(env) {
    return H.capture(function fn38749(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r0 = r0 === r5;
      r2 = void 0;
      if (!(r0)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r2 = void 0;
        r0 = r3;
        if (!(r3)) {
          r2 = r4;
          r0 = r3;
        }
      }
      if (!(r0)) {
        r0 = r1;
        H.close(r0, false);
      }
      r0 = r2.clearArchivedSessions;
      r0 = Reflect.apply(r0, r2, []);
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F38750
  function make38750(env) {
    return H.capture(function fn38750(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r1 = r4.status;
      r0 = "fulfilled";
      if (!(r1 === r0)) {
        r0 = [];
      } else {
        r1 = env;
        r3 = arg2;
        r2 = {result: null, deviceId: null};
        r4 = r4.value;
        r2.result = r4;
        r1 = r1[0];
        r1 = r1[r3];
        r1 = r1[0];
        r2.deviceId = r1;
        r1 = [];
        r1[0] = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38751
  function make38751(env) {
    return H.capture(function fn38751(arg1) {
      const get_status = arg1.status;
      return get_status === "rejected";
    }, env);
  }

  // F38752
  function make38752(env) {
    return H.capture(function fn38752(arg1, arg2) {
      const get_result = arg2.result;
      const get_deleted = get_result.deleted;
      return arg1 + get_deleted;
    }, env);
  }

  // F38753
  function make38753(env) {
    return H.capture(function fn38753(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F38754
  function make38754(env) {
    return H.capture(function fn38754(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r3 = arg1;
      r2 = H.begin(r3);
      step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
      r3 = r2;
      r0 = void 0;
      r1 = r3 === r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4;
      }
      if (!(r1)) {
        H.close(r2, false);
      }
      r2 = env;
      r2 = r2[6];
      if (!(r3)) {
        r3 = void 0;
      }
      r2 = Reflect.apply(r2, r0, [r3]);
      return r2;
    }, env);
  }

  // F39129
  function make39129(env) {
    return H.capture(function fn39129(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F39130
  function make39130(env) {
    return H.capture(function fn39130(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make39263(scope));
    }, env);
  }

  // F39131
  function make39131(env) {
    return H.capture(function fn39131(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F39132
  function make39132(env) {
    return H.capture(function fn39132(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make39264(scope));
    }, env);
  }

  // F39133
  function make39133(env) {
    return H.capture(function fn39133(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F39263 · ?anon_0_
  function make39263(env) {
    return H.capture(function fn39263(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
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
              if (r0 === r4) { block = 770; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = "iterator.next() did not return an object";
              r15 = void 0;
              r14 = Symbol;
              r13 = "iterator is not an object";
              r8 = env.p;
              r12 = r8.p;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r18 === r7) { block = 736; continue; }
            case 88:
              handler = 688;
              r2 = r4;
              r1[11] = r4;
              r18 = r1[10];
              if (r17 === r18) { block = 424; continue; }
              if (r5 === r18) { block = 404; continue; }
              if (r4 === r18) { block = 232; continue; }
              r23 = r1[6];
              r20 = r1[9];
              r6 = r20;
              r1[8] = r5;
              r22 = r8;
              r19 = H.method(r23, r22);
              if (r19 === r15) { block = 192; continue; }
              r18 = r1[6];
              r18 = Reflect.apply(r19, r18, [r20]);
              r23 = r18;
              r22 = r9;
              r19 = H.verify(r23, r22);
              r19 = r18.done;
              if (r19) { block = 183; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r18;
            case 183:
              handler = 688;
              r1[4] = r18;
              block = 623; continue;
            case 192:
              handler = 688;
              r23 = r1[6];
              r22 = r10;
              r19 = H.method(r23, r22);
              if (r19 === r15) { block = 222; continue; }
              r18 = r1[6];
              r23 = Reflect.apply(r19, r18, []);
              r22 = r11;
              r18 = H.verify(r23, r22);
            case 222:
              handler = 688;
              r23 = "yield* delegate must have a .throw() method";
              r18 = H.invalid(r23);
            case 232:
              handler = 688;
              r1[8] = r4;
              if (r3 === r5) { block = 395; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 263; continue; }
              r1[8] = r5;
              r20 = r0;
              block = 575; continue;
            case 263:
              handler = 688;
              r1[3] = r0;
              r1[8] = r5;
              r23 = r1[6];
              r22 = r10;
              r21 = H.method(r23, r22);
              if (r21 === r15) { block = 365; continue; }
              r19 = r1[6];
              r18 = r1[3];
              r18 = Reflect.apply(r21, r19, [r18]);
              r23 = r18;
              r22 = r11;
              r19 = H.verify(r23, r22);
              r19 = r18.done;
              if (r19) { block = 330; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r18;
            case 330:
              handler = 688;
              r19 = r18.value;
              r1[8] = r17;
              r18 = r1[1];
              H.close(r18, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 365:
              handler = 688;
              r1[8] = r17;
              r18 = r1[1];
              H.close(r18, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 395:
              handler = 688;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 404:
              handler = 688;
              r18 = r1[9];
              r6 = r18;
              r1[8] = r17;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 424:
              handler = 688;
              if (r3 === r5) { block = 679; continue; }
              if (r3 === r4) { block = 660; continue; }
              r21 = H.scope(r12);
              r1[7] = r21;
              r18 = r1[0];
              r21[1] = r15;
              r19 = make39313(r21);
              r21[0] = r19;
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 484:
              handler = 688;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[1] = r18;
              if (r18 === r15) { block = 641; continue; }
              r18 = r1[7];
              r1[8] = r5;
              r18[1] = r19;
              r19 = r18[0];
              r18 = r18[1];
              r19 = Reflect.apply(r19, r15, [r18]);
              r18 = r14.iterator;
              r18 = r19[r18];
              r18 = Reflect.apply(r18, r19, []);
              r1[6] = r18;
              r23 = r18;
              r22 = r13;
              r19 = H.verify(r23, r22);
              r18 = r18.next;
              r1[5] = r18;
              r1[3] = r15;
              r20 = void 0;
            case 575:
              handler = 688;
              r19 = r1[5];
              r18 = r1[6];
              r18 = Reflect.apply(r19, r18, [r20]);
              r23 = r18;
              r22 = r16;
              r19 = H.verify(r23, r22);
              r1[4] = r18;
              r19 = r18.done;
              if (r19) { block = 623; continue; }
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r18;
            case 623:
              handler = 688;
              r18 = r1[4];
              r18 = r18.value;
              r1[8] = r17;
              block = 484; continue;
            case 641:
              handler = 688;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 660:
              handler = 688;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 679:
              handler = 688;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 688:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[9] = r18;
              r18 = r1[8];
              if (r17 === r18) { block = 727; continue; }
              if (r5 === r18) { block = 718; continue; }
              r1[10] = r7;
              block = 88; continue;
            case 718:
              handler = -1;
              r1[10] = r5;
              block = 88; continue;
            case 727:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 736:
              handler = -1;
              if (r3 === r5) { block = 768; continue; }
              if (r3 === r4) { block = 756; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 756:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 768:
              handler = -1;
              throw r0;
            case 770:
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

  // F39264 · ?anon_0_
  function make39264(env) {
    return H.capture(function fn39264(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 508; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = null;
              if (r12 === r7) { block = 474; continue; }
            case 51:
              handler = 426;
              r2 = r4;
              r1[8] = r4;
              r12 = r1[7];
              if (r11 === r12) { block = 219; continue; }
              if (r5 === r12) { block = 199; continue; }
              if (r4 === r12) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 94; continue; }
              r1[6] = r5;
              block = 167; continue;
            case 94:
              handler = 426;
              r1[6] = r11;
              r12 = r1[1];
              H.close(r12, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 124:
              handler = 426;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 133:
              handler = 426;
              r12 = r1[3];
              r13 = r1[4];
              r1[6] = r5;
              r13 = r13.p;
              r14 = r13[3];
              r13 = r14.push;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
            case 167:
              handler = 426;
              r12 = r1[4];
              r12 = r12.p;
              r13 = r12[6];
              if (r13 == r8) { block = 193; continue; }
              r12 = r13.step;
              r12 = Reflect.apply(r12, r13, []);
            case 193:
              handler = 426;
              r1[6] = r11;
              block = 273; continue;
            case 199:
              handler = 426;
              r12 = r1[5];
              r6 = r12;
              r1[6] = r11;
              r13 = r1[1];
              H.close(r13, true);
              throw r12;
            case 219:
              handler = 426;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 398; continue; }
              r1[4] = r9;
              r13 = H.scope(null);
              r1[3] = r13;
              r12 = r1[0];
              r13[0] = r10;
              r1[2] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[2] = r13;
              r1[1] = r12;
            case 273:
              handler = 426;
              r13 = r1[2];
              r12 = r1[1];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[1] = r12;
              if (r12 === r10) { block = 379; continue; }
              r12 = r1[3];
              r12[0] = r13;
              r13 = r1[4];
              r1[6] = r4;
              r13 = r13.p.p;
              r14 = r13[9];
              r13 = r12[0];
              r13 = r13.deviceId;
              r14 = Reflect.apply(r14, r10, [r13]);
              r13 = r14.deleteWorkspace;
              r12 = r12[0];
              r12 = r12.workspaceId;
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 379:
              handler = 426;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 398:
              handler = 426;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 417:
              handler = 426;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 426:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[5] = r12;
              r12 = r1[6];
              if (r11 === r12) { block = 465; continue; }
              if (r5 === r12) { block = 456; continue; }
              r1[7] = r4;
              block = 51; continue;
            case 456:
              handler = -1;
              r1[7] = r5;
              block = 51; continue;
            case 465:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 474:
              handler = -1;
              if (r3 === r5) { block = 506; continue; }
              if (r3 === r4) { block = 494; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 494:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 506:
              handler = -1;
              throw r0;
            case 508:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F39313 · _loop
  function make39313(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make39334(scope));
    }, env);
  }

  // F39334 · _loop
  function make39334(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 495; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = r12.p.p;
              r9 = void 0;
              r8 = null;
              if (r6 === r7) { block = 461; continue; }
            case 59:
              handler = 433;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 308; continue; }
              if (r5 === r6) { block = 211; continue; }
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 179; continue; }
              r6 = r1[1];
              r14 = r1[2];
              r15 = r14.p;
              r17 = r15[10];
              r16 = r17.push;
              r15 = {sessionId: null, deviceId: null};
              r18 = r6[0];
              r18 = r18.session;
              r18 = r18.sessionId;
              r15.sessionId = r18;
              r18 = r6[0];
              r18 = r18.deviceId;
              r15.deviceId = r18;
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14.p.p;
              r14 = r14[11];
              r6 = make39337(r6);
              r6 = Reflect.apply(r14, r9, [r6]);
              r1[3] = r13;
              block = 263; continue;
            case 179:
              handler = 433;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 202:
              handler = 433;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 211:
              handler = 433;
              r6 = r1[1];
              r14 = r1[2];
              r1[3] = r13;
              r15 = r14.p;
              r17 = r15[9];
              r16 = r17.push;
              r15 = r6[0];
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = r14.p.p;
              r14 = r14[11];
              r6 = make39338(r6);
              r6 = Reflect.apply(r14, r9, [r6]);
            case 263:
              handler = 433;
              r6 = r1[2];
              r6 = r6.p;
              r14 = r6[11];
              if (r14 == r8) { block = 289; continue; }
              r6 = r14.step;
              r6 = Reflect.apply(r6, r14, []);
            case 289:
              handler = 433;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 308:
              handler = 433;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 405; continue; }
              r1[2] = r12;
              r14 = H.scope(r11);
              r1[1] = r14;
              r6 = r1[0];
              r14[0] = r6;
              r1[3] = r5;
              r15 = r10[9];
              r14 = r6.deviceId;
              r15 = Reflect.apply(r15, r9, [r14]);
              r14 = r15.archiveSession;
              r6 = r6.session;
              r6 = r6.sessionId;
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 405:
              handler = 433;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 424:
              handler = 433;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 433:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 452; continue; }
              r1[4] = r5;
              block = 59; continue;
            case 452:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 461:
              handler = -1;
              if (r3 === r5) { block = 493; continue; }
              if (r3 === r4) { block = 481; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 481:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 493:
              handler = -1;
              throw r0;
            case 495:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F39337
  function make39337(env) {
    return H.capture(function fn39337(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = arg1;
      r3 = r8.has;
      r7 = env.p;
      r1 = r7[4];
      r2 = env;
      r2 = r2[0];
      if (!(typeof r1 === "function")) {
        r11 = "Trying to call a non-function";
        r1 = H.invalid(r11);
      }
      r1 = r7.p.p;
      r6 = r1[0];
      r5 = r1[1];
      r1 = r5[7];
      r0 = void 0;
      r1 = Reflect.apply(r6, r0, [r1]);
      r9 = r1.archiveKey;
      r4 = r2.deviceId;
      r1 = r2.session;
      r1 = r1.sessionId;
      r1 = Reflect.apply(r9, r0, [r4, r1]);
      r3 = Reflect.apply(r3, r8, [r1]);
      r1 = r8;
      if (r3) {
        r3 = globalThis;
        r3 = H.globalValue("Map");
        r4 = void 0;
        r12 = r4;
        r11 = r8;
        r3 = Reflect.construct(r3, [r11]);
        r4 = H.isObject(r3) ? r3 : r4;
        r3 = r4.set;
        r7 = r7[4];
        if (!(typeof r7 === "function")) {
          r11 = "Trying to call a non-function";
          r7 = H.invalid(r11);
        }
        r5 = r5[7];
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.archiveKey;
        r5 = r2.deviceId;
        r2 = r2.session;
        r2 = r2.sessionId;
        r2 = Reflect.apply(r6, r0, [r5, r2]);
        r0 = true;
        r1 = Reflect.apply(r3, r4, [r2, r0]);
      }
      return r1;
    }, env);
  }

  // F39338
  function make39338(env) {
    return H.capture(function fn39338(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = globalThis;
      r3 = H.globalValue("Map");
      r2 = void 0;
      r7 = arg1;
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      r3 = r1.delete;
      r4 = env.p;
      r5 = r4[4];
      r2 = env;
      r2 = r2[0];
      if (!(typeof r5 === "function")) {
        r7 = "Trying to call a non-function";
        r5 = H.invalid(r7);
      }
      r4 = r4.p.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[7];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.archiveKey;
      r4 = r2.deviceId;
      r2 = r2.session;
      r2 = r2.sessionId;
      r2 = Reflect.apply(r5, r0, [r4, r2]);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  return make2747(void 0);
};

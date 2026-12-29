// Metro 2220 · clearSessionTaskNotificationPreferences
module.exports = function(H) {
  // F2221
  function make2221(env) {
    return H.capture(function module2220(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[6] = make15688(scope);
      scope[7] = make15689(scope);
      scope[8] = make15690(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TASK_NOTIFICATION_EVENTS = void 0;
      exports.TASK_NOTIFICATION_PREFERENCES_KEY = void 0;
      exports.clearSessionTaskNotificationPreferences = make15698(scope);
      exports.clearWorkspaceTaskNotificationPreferences = make15697(scope);
      exports.getTaskNotificationPreferences = make15692(scope);
      exports.nativeTaskNotificationPreferences = make15700(scope);
      exports.parseTaskNotificationPreferences = make15691(scope);
      exports.resolveTaskNotificationEvent = make15699(scope);
      exports.setGlobalTaskNotificationEvent = make15694(scope);
      exports.setSessionTaskNotificationEvent = make15696(scope);
      exports.setWorkspaceTaskNotificationEvent = make15695(scope);
      exports.subscribeTaskNotificationPreferences = make15693(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      exports.TASK_NOTIFICATION_PREFERENCES_KEY = "dsh.ui.task-notification-preferences.v1";
      scope[1] = "dsh.ui.task-notification-preferences.v1";
      const value5 = ["completed", "failed", "pending"];
      exports.TASK_NOTIFICATION_EVENTS = value5;
      scope[2] = value5;
      const value6 = {workspaces: null, sessions: null};
      const value7 = {};
      value6.workspaces = value7;
      const value8 = {};
      value6.sessions = value8;
      scope[3] = value6;
      scope[4] = value6;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[5] = value10;
      const get_default2 = value4.default;
      const get_getItem = get_default2.getItem;
      const value11 = Reflect.apply(get_getItem, get_default2, ["dsh.ui.task-notification-preferences.v1"]);
      const get_then = value11.then;
      const value12 = make15701(scope);
      const value13 = Reflect.apply(get_then, value11, [value12]);
      const get_catch = value13.catch;
      const value14 = make15702(void 0);
      Reflect.apply(get_catch, value13, [value14]);
      return void 0;
    }, env);
  }

  // F15688 · emit
  function make15688(env) {
    return H.capture(function emit() {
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

  // F15689 · eventOverrides
  function make15689(env) {
    return H.capture(function eventOverrides(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = void 0;
              r5 = void 0;
              if (!r4) { block = 105; continue; }
              if (!(typeof r4 === "object")) { block = 105; continue; }
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r0 = Reflect.apply(r0, r1, [r4]);
              if (r0) { block = 105; continue; }
              r1 = env;
              r0 = {};
              r6 = r1[2];
              r1 = r6;
              r2 = H.begin(r1);
            case 54:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 103; continue; }
              handler = 96;
              r5 = r6;
              r6 = r4[r6];
              if (!(typeof r6 === "boolean")) { block = 94; continue; }
              r7 = r5;
              r6 = r4[r7];
              r0[r7] = r6;
            case 94:
              handler = 96;
              block = 54; continue;
            case 96:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 103:
              handler = -1;
              return r0;
            case 105:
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

  // F15690 · overrideMap
  function make15690(env) {
    return H.capture(function overrideMap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r3 = arg1;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              if (!r3) { block = 237; continue; }
              if (!(typeof r3 === "object")) { block = 237; continue; }
              r4 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r0 = Reflect.apply(r0, r1, [r3]);
              if (r0) { block = 237; continue; }
              r0 = {};
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r3]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 78:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 235; continue; }
              handler = 228;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r5;
              r12 = void 0;
              if (r11) { block = 123; continue; }
              r12 = r14;
            case 123:
              handler = 228;
              r8 = r12;
              r12 = void 0;
              if (r11) { block = 156; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r5;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 156; continue; }
              r12 = r14;
              r11 = r13;
            case 156:
              handler = 228;
              r7 = r12;
              if (r11) { block = 165; continue; }
              H.close(r10, false);
            case 165:
              handler = 228;
              r10 = r8;
              if (r10) { block = 173; continue; }
              block = 78; continue;
            case 173:
              handler = 228;
              r11 = r9[7];
              r10 = r7;
              r12 = Reflect.apply(r11, r5, [r10]);
              r6 = r12;
              r11 = H.globalValue("Object");
              r10 = r11.keys;
              r10 = Reflect.apply(r10, r11, [r12]);
              r10 = r10.length;
              if (!(r10 > r1)) { block = 223; continue; }
              r11 = r8;
              r10 = r6;
              r0[r11] = r10;
            case 223:
              handler = 228;
              block = 78; continue;
            case 228:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 235:
              handler = -1;
              return r0;
            case 237:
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

  // F15691 · parseTaskNotificationPreferences
  function make15691(env) {
    return H.capture(function parseTaskNotificationPreferences(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = arg1;
      if (r3) {
        if (!(!(typeof r3 === "object"))) {
          r1 = globalThis;
          r4 = H.globalValue("Array");
          r1 = r4.isArray;
          r1 = Reflect.apply(r1, r4, [r3]);
          if (!(r1)) {
            r1 = {};
            r4 = r2[7];
            r0 = void 0;
            r6 = Reflect.apply(r4, r0, [r3]);
            r7 = r1;
            r4 = H.spread(r7, r6);
            r4 = r2[8];
            r5 = r3.workspaces;
            r5 = Reflect.apply(r4, r0, [r5]);
            H.own(r1, "workspaces", r5);
            r3 = r3.sessions;
            r3 = Reflect.apply(r4, r0, [r3]);
            H.own(r1, "sessions", r3);
            return r1;
          }
        }
      }
      r1 = {};
      r6 = r2[3];
      r7 = r1;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F15692 · getTaskNotificationPreferences
  function make15692(env) {
    return H.capture(function getTaskNotificationPreferences() {
      return env[4];
    }, env);
  }

  // F15693 · subscribeTaskNotificationPreferences
  function make15693(env) {
    return H.capture(function subscribeTaskNotificationPreferences(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26120(scope);
    }, env);
  }

  // F15694 · setGlobalTaskNotificationEvent
  function make15694(env) {
    return H.capture(function setGlobalTaskNotificationEvent(arg1, arg2) {
      const value = {};
      const value2 = env[4];
      H.spread(value, value2);
      H.own(value, arg1, arg2, true);
      env[4] = value;
      const value3 = env[6];
      value3();
      const value4 = env[0];
      const get_default = value4.default;
      const get_setItem = get_default.setItem;
      const value5 = env[1];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value6 = env[4];
      const value7 = Reflect.apply(get_stringify, global_JSON, [value6]);
      const value8 = Reflect.apply(get_setItem, get_default, [value5, value7]);
      const get_catch = value8.catch;
      const value9 = make26121(void 0);
      Reflect.apply(get_catch, value8, [value9]);
      return void 0;
    }, env);
  }

  // F15695 · setWorkspaceTaskNotificationEvent
  function make15695(env) {
    return H.capture(function setWorkspaceTaskNotificationEvent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      if (r6) {
        r3 = env;
        r5 = {};
        r4 = r3[4];
        r10 = r4.workspaces;
        r11 = r5;
        r4 = H.spread(r11, r10);
        r9 = r5[r6];
        if (!(r9)) {
          r9 = {};
        }
        r7 = arg2;
        r8 = arg3;
        r4 = {};
        r11 = r4;
        r10 = r9;
        r9 = H.spread(r11, r10);
        r1 = void 0;
        if (!(r8 === r1)) {
          r4[r7] = r8;
        } else {
          r2 = delete r4[r7];
        }
        r7 = globalThis;
        r9 = H.globalValue("Object");
        r8 = r9.keys;
        r8 = Reflect.apply(r8, r9, [r4]);
        r8 = r8.length;
        r0 = 0;
        if (!(r8 > r0)) {
          r2 = delete r5[r6];
        } else {
          r5[r6] = r4;
        }
        r4 = {};
        r10 = r3[4];
        r11 = r4;
        r6 = H.spread(r11, r10);
        H.own(r4, "workspaces", r5);
        r3[4] = r4;
        r4 = r3[6];
        r2 = Reflect.apply(r4, r1, []);
        r4 = r3[0];
        r6 = r4.default;
        r5 = r6.setItem;
        r4 = r3[1];
        r8 = H.globalValue("JSON");
        r7 = r8.stringify;
        r3 = r3[4];
        r3 = Reflect.apply(r7, r8, [r3]);
        r5 = Reflect.apply(r5, r6, [r4, r3]);
        r4 = r5.catch;
        r3 = make26121(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15696 · setSessionTaskNotificationEvent
  function make15696(env) {
    return H.capture(function setSessionTaskNotificationEvent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      if (r6) {
        r3 = env;
        r5 = {};
        r4 = r3[4];
        r10 = r4.sessions;
        r11 = r5;
        r4 = H.spread(r11, r10);
        r9 = r5[r6];
        if (!(r9)) {
          r9 = {};
        }
        r7 = arg2;
        r8 = arg3;
        r4 = {};
        r11 = r4;
        r10 = r9;
        r9 = H.spread(r11, r10);
        r1 = void 0;
        if (!(r8 === r1)) {
          r4[r7] = r8;
        } else {
          r2 = delete r4[r7];
        }
        r7 = globalThis;
        r9 = H.globalValue("Object");
        r8 = r9.keys;
        r8 = Reflect.apply(r8, r9, [r4]);
        r8 = r8.length;
        r0 = 0;
        if (!(r8 > r0)) {
          r2 = delete r5[r6];
        } else {
          r5[r6] = r4;
        }
        r4 = {};
        r10 = r3[4];
        r11 = r4;
        r6 = H.spread(r11, r10);
        H.own(r4, "sessions", r5);
        r3[4] = r4;
        r4 = r3[6];
        r2 = Reflect.apply(r4, r1, []);
        r4 = r3[0];
        r6 = r4.default;
        r5 = r6.setItem;
        r4 = r3[1];
        r8 = H.globalValue("JSON");
        r7 = r8.stringify;
        r3 = r3[4];
        r3 = Reflect.apply(r7, r8, [r3]);
        r5 = Reflect.apply(r5, r6, [r4, r3]);
        r4 = r5.catch;
        r3 = make26121(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15697 · clearWorkspaceTaskNotificationPreferences
  function make15697(env) {
    return H.capture(function clearWorkspaceTaskNotificationPreferences(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 26; continue; }
            r2 = env;
            r4 = r2[4];
            r4 = r4.workspaces;
            r4 = r4[r3];
            if (r4) { block = 30; continue; }
          case 26:
            r0 = void 0;
            return r0;
          case 30:
            r4 = {};
            r5 = r2[4];
            r8 = r5.workspaces;
            r9 = r4;
            r5 = H.spread(r9, r8);
            r0 = delete r4[r3];
            r3 = {};
            r8 = r2[4];
            r9 = r3;
            r5 = H.spread(r9, r8);
            H.own(r3, "workspaces", r4);
            r2[4] = r3;
            r3 = r2[6];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, []);
            r3 = r2[0];
            r5 = r3.default;
            r4 = r5.setItem;
            r3 = r2[1];
            r6 = globalThis;
            r7 = H.globalValue("JSON");
            r6 = r7.stringify;
            r2 = r2[4];
            r2 = Reflect.apply(r6, r7, [r2]);
            r4 = Reflect.apply(r4, r5, [r3, r2]);
            r3 = r4.catch;
            r2 = make26121(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F15698 · clearSessionTaskNotificationPreferences
  function make15698(env) {
    return H.capture(function clearSessionTaskNotificationPreferences(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 26; continue; }
            r2 = env;
            r4 = r2[4];
            r4 = r4.sessions;
            r4 = r4[r3];
            if (r4) { block = 30; continue; }
          case 26:
            r0 = void 0;
            return r0;
          case 30:
            r4 = {};
            r5 = r2[4];
            r8 = r5.sessions;
            r9 = r4;
            r5 = H.spread(r9, r8);
            r0 = delete r4[r3];
            r3 = {};
            r8 = r2[4];
            r9 = r3;
            r5 = H.spread(r9, r8);
            H.own(r3, "sessions", r4);
            r2[4] = r3;
            r3 = r2[6];
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, []);
            r3 = r2[0];
            r5 = r3.default;
            r4 = r5.setItem;
            r3 = r2[1];
            r6 = globalThis;
            r7 = H.globalValue("JSON");
            r6 = r7.stringify;
            r2 = r2[4];
            r2 = Reflect.apply(r6, r7, [r2]);
            r4 = Reflect.apply(r4, r5, [r3, r2]);
            r3 = r4.catch;
            r2 = make26121(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F15699 · resolveTaskNotificationEvent
  function make15699(env) {
    return H.capture(function resolveTaskNotificationEvent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = arguments[3];
      r5 = void 0;
      if (!(!(r4 === r5))) {
        r1 = env;
        r4 = r1[4];
      }
      r3 = arg1;
      r6 = arg3;
      r1 = void 0;
      if (r6) {
        r2 = r4.sessions;
        r6 = r2[r6];
        r0 = null;
        r0 = r6 == r0;
        r2 = void 0;
        if (!(r0)) {
          r2 = r6[r3];
        }
        r1 = r2;
      }
      if (!(typeof r1 === "boolean")) {
        r7 = arg2;
        r2 = void 0;
        if (r7) {
          r6 = r4.workspaces;
          r6 = r6[r7];
          r0 = null;
          r0 = r6 == r0;
          r5 = void 0;
          if (!(r0)) {
            r5 = r6[r3];
          }
          r2 = r5;
        }
        if (!(typeof r2 === "boolean")) {
          r3 = r4[r3];
          r0 = false;
          r0 = r3 !== r0;
          return r0;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F15700 · nativeTaskNotificationPreferences
  function make15700(env) {
    return H.capture(function nativeTaskNotificationPreferences() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r1 = arguments[0];
              r5 = void 0;
              if (!(r1 === r5)) { block = 16; continue; }
              r1 = r2[4];
            case 16:
              handler = -1;
              r4 = void 0;
              r0 = {};
              r6 = r2[2];
              r2 = r6;
              r3 = H.begin(r2);
            case 30:
              handler = -1;
              r6 = r2;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r5) { block = 79; continue; }
              handler = 72;
              r4 = r6;
              r6 = r1[r6];
              if (!(typeof r6 === "boolean")) { block = 70; continue; }
              r7 = r4;
              r6 = r1[r7];
              r0[r7] = r6;
            case 70:
              handler = 72;
              block = 30; continue;
            case 72:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 79:
              handler = -1;
              r2 = globalThis;
              r5 = H.globalValue("Object");
              r4 = r5.keys;
              r3 = r1.workspaces;
              r3 = Reflect.apply(r4, r5, [r3]);
              r4 = r3.length;
              r3 = 0;
              if (!(r4 > r3)) { block = 126; continue; }
              r4 = r1.workspaces;
              r0.workspaces = r4;
            case 126:
              handler = -1;
              r5 = H.globalValue("Object");
              r4 = r5.keys;
              r2 = r1.sessions;
              r2 = Reflect.apply(r4, r5, [r2]);
              r2 = r2.length;
              if (!(r2 > r3)) { block = 169; continue; }
              r1 = r1.sessions;
              r0.sessions = r1;
            case 169:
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

  // F15701
  function make15701(env) {
    return H.capture(function fn15701(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (r6) { block = 10; continue; }
            r0 = void 0;
            return r0;
          case 10:
            r2 = env;
            r3 = globalThis;
            r5 = H.globalValue("JSON");
            r4 = r5.parse;
            r4 = Reflect.apply(r4, r5, [r6]);
            if (!r4) { block = 121; continue; }
            if (!(typeof r4 === "object")) { block = 121; continue; }
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r3 = Reflect.apply(r3, r5, [r4]);
            if (r3) { block = 121; continue; }
            r3 = {};
            r5 = r2[7];
            r0 = void 0;
            r7 = Reflect.apply(r5, r0, [r4]);
            r8 = r3;
            r5 = H.spread(r8, r7);
            r5 = r2[8];
            r6 = r4.workspaces;
            r6 = Reflect.apply(r5, r0, [r6]);
            H.own(r3, "workspaces", r6);
            r4 = r4.sessions;
            r4 = Reflect.apply(r5, r0, [r4]);
            H.own(r3, "sessions", r4);
            block = 137; continue;
          case 121:
            r4 = {};
            r7 = r2[3];
            r8 = r4;
            r5 = H.spread(r8, r7);
            r3 = r4;
          case 137:
            r2[4] = r3;
            r2 = r2[6];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, []);
            return r0;
        }
      }
    }, env);
  }

  // F15702
  function make15702(env) {
    return H.capture(function fn15702() {
      return void 0;
    }, env);
  }

  // F26120
  function make26120(env) {
    return H.capture(function fn26120() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F26121
  function make26121(env) {
    return H.capture(function fn26121() {
      return void 0;
    }, env);
  }

  return make2221(void 0);
};

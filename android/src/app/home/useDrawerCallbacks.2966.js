// Metro 2966 · useDrawerCallbacks
module.exports = function(H) {
  // F2967
  function make2967(env) {
    return H.capture(function module2966(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerCallbacks = make19022(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F19022 · useDrawerCallbacks
  function make19022(env) {
    return H.capture(function useDrawerCallbacks(arg1) {
      const scope = H.scope(env);
      const value = env[2];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg1);
      scope[0] = value2;
      value2.current = arg1;
      const get_useMemo = value.useMemo;
      const value3 = [];
      const value4 = make29945(scope);
      return get_useMemo(value4, value3);
    }, env);
  }

  // F29945
  function make29945(env) {
    return H.capture(function fn29945() {
      const value = {onSessionRead: null, onOpenSession: null, onNewInWorkspace: null, onGoHome: null, onRenameSession: null, onForkSession: null, onArchiveSession: null, onTogglePinSession: null, onUnarchiveSession: null, onLoadMoreArchived: null, onClearArchivedSessions: null, onRenameWorkspace: null, onDeleteWorkspace: null};
      value.onSessionRead = make35616(env);
      value.onOpenSession = make35617(env);
      value.onNewInWorkspace = make35618(env);
      value.onGoHome = make35619(env);
      value.onRenameSession = make35620(env);
      value.onForkSession = make35621(env);
      value.onArchiveSession = make35622(env);
      value.onTogglePinSession = make35623(env);
      value.onUnarchiveSession = make35624(env);
      value.onLoadMoreArchived = make35625(env);
      value.onClearArchivedSessions = make35626(env);
      value.onRenameWorkspace = make35627(env);
      value.onDeleteWorkspace = make35628(env);
      return value;
    }, env);
  }

  // F35616 · onSessionRead
  function make35616(env) {
    return H.capture(function onSessionRead(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r1 = r1[0];
            r1 = r1.current;
            r2 = false;
            r2 = false;
            r2 = false;
            if (r2) { block = 126; continue; }
            r3 = arg2;
            r2 = r1.apiFor;
            r2 = Reflect.apply(r2, r1, [r3]);
            if (!r3) { block = 41; continue; }
            if (!r2) { block = 122; continue; }
          case 41:
            if (r2) { block = 49; continue; }
            r2 = r1.api;
          case 49:
            r3 = arg1;
            r1 = env.p;
            r4 = r1[0];
            r1 = r1[1];
            r5 = r1[1];
            r0 = void 0;
            r5 = Reflect.apply(r4, r0, [r5]);
            r6 = r5.noteSessionOpenedFromList;
            r5 = r2.session;
            r5 = Reflect.apply(r6, r0, [r5, r3]);
            r1 = r1[2];
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = r1.getSessionStore;
            r2 = Reflect.apply(r1, r0, [r2]);
            r1 = r2.markSessionReadOptimistic;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 122:
            r0 = void 0;
            return r0;
          case 126:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F35617 · onOpenSession
  function make35617(env) {
    return H.capture(function onOpenSession(sessionId, title, deviceId, markRead) {
      const drawer = env[0].current;
      const {setHomeMode} = env.p[0](env.p[1][3]);
      if (drawer.closeDrawerOnSession) drawer.closeDrawer();
      const {sessionSwitch, activeChat} = drawer;
      const open = () => {
        setHomeMode("work");
        drawer.openChatFromList(sessionId, title, deviceId);
        if (typeof markRead === "function") markRead(sessionId, deviceId);
      };
      const device = deviceId ?? drawer.currentDeviceId;
      if (!sessionId || H.pilot.codeexMatchSession(activeChat, sessionId, device)) {
        require('../../chat/openHistory').cancel(sessionSwitch);
        sessionSwitch.reset();
        open();
        return;
      }
      const api = device ? drawer.apiFor?.(device) : drawer.api;
      let job;
      if (api && !drawer.archivedView) {
        job = require('../../chat/openHistory').begin(sessionSwitch,api,sessionId,env.p[0](1466));
      }
      sessionSwitch.select({sessionId, title, deviceId: device}, open, job?.ready);
    }, env);
  }

  // F35618 · onNewInWorkspace
  function make35618(env) {
    return H.capture(function onNewInWorkspace(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[0];
              r5 = r0.current;
              handler = 163;
              r7 = arg1;
              r6 = arg2;
              r3 = arg3;
              r9 = arg4;
              r0 = env.p;
              r8 = r0[0];
              r1 = r0[1];
              r1 = r1[3];
              r2 = void 0;
              r1 = Reflect.apply(r8, r2, [r1]);
              r8 = r1.setHomeMode;
              r1 = "work";
              r1 = Reflect.apply(r8, r2, [r1]);
              r1 = r5.closeDrawer;
              r1 = Reflect.apply(r1, r5, []);
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[4];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0.newChatTarget;
              r0 = {cwd: null, workspaceId: null, deviceId: null};
              r0.cwd = r7;
              r0.workspaceId = r6;
              r0.deviceId = r3;
              r12 = r0;
              r11 = r5;
              r3 = H.spread(r12, r11);
              r0 = Reflect.apply(r1, r2, [r0]);
              r3 = r5.openNewSession;
              r12 = r0.cwd;
              r11 = r0.workspaceId;
              r10 = r0.deviceId;
              r13 = r5;
              r0 = Reflect.apply(r3, r13, [r12, r11, r10, r9]);
              block = 198; continue;
            case 163:
              handler = -1;
              r2 = caught;
              r0 = env.p;
              r3 = r0[0];
              r0 = r0[1];
              r0 = r0[5];
              r1 = void 0;
              r0 = Reflect.apply(r3, r1, [r0]);
              r0 = r0.reportError;
              r0 = Reflect.apply(r0, r1, [r2]);
            case 198:
              handler = -1;
              r0 = void 0;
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

  // F35619 · onGoHome
  function make35619(env) {
    return H.capture(function onGoHome() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[0];
              r1 = r0.current;
              r0 = r1.createWebSession;
              if (r0) { block = 125; continue; }
              handler = 86;
              r0 = env.p;
              r2 = r0[0];
              r0 = r0[1];
              r0 = r0[3];
              r3 = void 0;
              r0 = Reflect.apply(r2, r3, [r0]);
              r2 = r0.setHomeMode;
              r0 = "work";
              r0 = Reflect.apply(r2, r3, [r0]);
              r0 = r1.closeDrawer;
              r0 = Reflect.apply(r0, r1, []);
              r0 = r1.onCloseChat;
              r2 = null;
              if (r0 == r2) { block = 84; continue; }
              r0 = Reflect.apply(r0, r1, []);
            case 84:
              handler = 86;
              block = 121; continue;
            case 86:
              handler = -1;
              r3 = caught;
              r0 = env.p;
              r4 = r0[0];
              r0 = r0[1];
              r0 = r0[5];
              r2 = void 0;
              r0 = Reflect.apply(r4, r2, [r0]);
              r0 = r0.reportError;
              r0 = Reflect.apply(r0, r2, [r3]);
            case 121:
              handler = -1;
              r0 = void 0;
              return r0;
            case 125:
              handler = 137;
              r0 = r1.createWebSession;
              r0 = Reflect.apply(r0, r1, []);
              block = 172; continue;
            case 137:
              handler = -1;
              r2 = caught;
              r0 = env.p;
              r3 = r0[0];
              r0 = r0[1];
              r0 = r0[5];
              r1 = void 0;
              r0 = Reflect.apply(r3, r1, [r0]);
              r0 = r0.reportError;
              r0 = Reflect.apply(r0, r1, [r2]);
            case 172:
              handler = -1;
              r0 = void 0;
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

  // F35620 · onRenameSession
  function make35620(env) {
    return H.capture(function onRenameSession(arg1) {
      const value = env[0];
      const get_current = value.current;
      const get_actions = get_current.actions;
      const get_openSessionRename = get_actions.openSessionRename;
      return Reflect.apply(get_openSessionRename, get_actions, [arg1]);
    }, env);
  }

  // F35621 · onForkSession
  function make35621(env) {
    return H.capture(function onForkSession(arg1) {
      const value = env[0];
      const get_current = value.current;
      const get_actions = get_current.actions;
      const get_doFork = get_actions.doFork;
      Reflect.apply(get_doFork, get_actions, [arg1]);
      return void 0;
    }, env);
  }

  // F35622 · onArchiveSession
  function make35622(env) {
    return H.capture(function onArchiveSession(arg1) {
      const value = env[0];
      const get_current = value.current;
      const get_actions = get_current.actions;
      const get_doArchive = get_actions.doArchive;
      Reflect.apply(get_doArchive, get_actions, [arg1]);
      return void 0;
    }, env);
  }

  // F35623 · onTogglePinSession
  function make35623(env) {
    return H.capture(function onTogglePinSession(arg1) {
      const value = env[0];
      const get_current = value.current;
      const get_actions = get_current.actions;
      const get_doTogglePin = get_actions.doTogglePin;
      Reflect.apply(get_doTogglePin, get_actions, [arg1]);
      return void 0;
    }, env);
  }

  // F35624 · onUnarchiveSession
  function make35624(env) {
    return H.capture(function onUnarchiveSession(arg1) {
      const value = env[0];
      const get_current = value.current;
      const get_actions = get_current.actions;
      const get_doUnarchive = get_actions.doUnarchive;
      Reflect.apply(get_doUnarchive, get_actions, [arg1]);
      return void 0;
    }, env);
  }

  // F35625 · onLoadMoreArchived
  function make35625(env) {
    return H.capture(function onLoadMoreArchived() {
      const value = env[0];
      const get_current = value.current;
      const get_loadMoreArchived = get_current.loadMoreArchived;
      Reflect.apply(get_loadMoreArchived, get_current, []);
      return void 0;
    }, env);
  }

  // F35626 · onClearArchivedSessions
  function make35626(env) {
    return H.capture(function onClearArchivedSessions() {
      const value = env[0];
      const get_current = value.current;
      const get_batchActions = get_current.batchActions;
      const get_doClearArchived = get_batchActions.doClearArchived;
      Reflect.apply(get_doClearArchived, get_batchActions, []);
      return void 0;
    }, env);
  }

  // F35627 · onRenameWorkspace
  function make35627(env) {
    return H.capture(function onRenameWorkspace(arg1) {
      const value = env[0];
      const get_current = value.current;
      const get_actions = get_current.actions;
      const get_openWorkspaceRename = get_actions.openWorkspaceRename;
      return Reflect.apply(get_openWorkspaceRename, get_actions, [arg1]);
    }, env);
  }

  // F35628 · onDeleteWorkspace
  function make35628(env) {
    return H.capture(function onDeleteWorkspace(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.workspaceId;
      if (r2) {
        r2 = env;
        r2 = r2[0];
        r2 = r2.current;
        r4 = r2.actions;
        r3 = r4.doDeleteWorkspace;
        r2 = r1.workspaceId;
        r1 = r1.deviceId;
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2967(void 0);
};

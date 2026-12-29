// Metro 3008 · LocalAgentHome
module.exports = function(H) {
  // F3009
  function make3009(env) {
    return H.capture(function module3008(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make19171(scope);
      scope[12] = make19172(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LocalAgentHome = make19170(scope);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[3];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const value19 = [];
      scope[9] = value19;
      scope[10] = make19173(void 0);
      return void 0;
    }, env);
  }

  // F19170 · LocalAgentHome
  function make19170(env) {
    return H.capture(function LocalAgentHome(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      r0 = null;
      return r0;
    }, env);
  }

  // F19171 · _temp2
  function make19171(env) {
    return H.capture(function _temp2(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_setHomeMode = value4.setHomeMode;
      get_setHomeMode(arg1);
      return void 0;
    }, env);
  }

  // F19172 · _temp
  function make19172(env) {
    return H.capture(function _temp(arg1) {
      return arg1.groups;
    }, env);
  }

  // F19173 · noop
  function make19173(env) {
    return H.capture(function noop() {
      return void 0;
    }, env);
  }

  // F30310 · t2
  function make30310(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[0];
      if (r1) {
        r1 = env.p;
        r3 = r1[0];
        r1 = r1[1];
        r2 = r1[13];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.getHomeMode;
        r4 = Reflect.apply(r2, r0, []);
        r2 = "chat";
        if (!(r4 === r2)) {
          r1 = r1[13];
          r1 = Reflect.apply(r3, r0, [r1]);
          r1 = r1.setHomeMode;
          r1 = Reflect.apply(r1, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30311 · t6
  function make30311(env) {
    return H.capture(function t6(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[15];
      const value5 = value2(value4);
      const get_DeviceGroupsView = value5.DeviceGroupsView;
      const value6 = {children: null};
      value6.children = make35813(scope);
      return get_jsx(get_DeviceGroupsView, value6);
    }, env);
  }

  // F30312 · t7
  function make30312(env) {
    return H.capture(function t7(arg1) {
      const get_p = env.p;
      const value = get_p[8];
      const get_jsx = value.jsx;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[16];
      const value5 = value2(value4);
      const get_SideDrawer = value5.SideDrawer;
      const value6 = {push: true, visible: true, side: "right", blank: true, panelWidth: null, openProgress: null, pushStyle: null, onClose: null, groups: null, onOpenSession: null, onNewInWorkspace: null, onAddWorkspace: null, customContent: null};
      const value7 = env[2];
      value6.panelWidth = value7;
      const value8 = env[3];
      const get_rightProgress = value8.rightProgress;
      value6.openProgress = get_rightProgress;
      value6.pushStyle = arg1;
      const get_closeRightDrawer = value8.closeRightDrawer;
      value6.onClose = get_closeRightDrawer;
      const value9 = get_p[9];
      value6.groups = value9;
      const value10 = get_p[10];
      value6.onOpenSession = value10;
      value6.onNewInWorkspace = value10;
      const value11 = env[1];
      value6.onAddWorkspace = value11;
      const get_jsx2 = value.jsx;
      const value12 = value3[17];
      const value13 = value2(value12);
      const get_DrawerSwipeGestureContext = value13.DrawerSwipeGestureContext;
      const get_Provider = get_DrawerSwipeGestureContext.Provider;
      const value14 = {value: null, children: null};
      const get_drawerGesture = value8.drawerGesture;
      value14.value = get_drawerGesture;
      const get_jsx3 = value.jsx;
      const value15 = value3[18];
      const value16 = value2(value15);
      const get_RightPanel = value16.RightPanel;
      const value17 = {api: null, devices: null, onNavigate: null};
      value17.devices = value9;
      const get_closeRightDrawer2 = value8.closeRightDrawer;
      value17.onNavigate = get_closeRightDrawer2;
      const value18 = get_jsx3(get_RightPanel, value17);
      value14.children = value18;
      const value19 = get_jsx2(get_Provider, value14);
      value6.customContent = value19;
      return get_jsx(get_SideDrawer, value6);
    }, env);
  }

  // F35813 · children
  function make35813(env) {
    return H.capture(function children(arg1) {
      const value = env.p.p;
      const value2 = value[8];
      const get_jsx = value2.jsx;
      const value3 = value[0];
      const value4 = value[1];
      const value5 = value4[16];
      const value6 = value3(value5);
      const get_SideDrawer = value6.SideDrawer;
      const value7 = {push: true, visible: true, panelWidth: null, openProgress: null, pushStyle: null, onClose: null, groups: null, deviceGroups: null, deviceLoading: null, onOpenSession: null, onNewInWorkspace: null, onAddWorkspace: null};
      const get_p = env.p;
      const value8 = get_p[2];
      value7.panelWidth = value8;
      const value9 = get_p[3];
      const get_progress = value9.progress;
      value7.openProgress = get_progress;
      const value10 = env[0];
      value7.pushStyle = value10;
      const get_closeDrawer = value9.closeDrawer;
      value7.onClose = get_closeDrawer;
      const get_deviceGroups = arg1.deviceGroups;
      const get_map = get_deviceGroups.map;
      const value11 = value[12];
      const value12 = Reflect.apply(get_map, get_deviceGroups, [value11]);
      const get_flat = value12.flat;
      const value13 = Reflect.apply(get_flat, value12, []);
      value7.groups = value13;
      const get_deviceGroups2 = arg1.deviceGroups;
      value7.deviceGroups = get_deviceGroups2;
      const get_deviceLoading = arg1.deviceLoading;
      value7.deviceLoading = get_deviceLoading;
      const value14 = value[10];
      value7.onOpenSession = value14;
      value7.onNewInWorkspace = value14;
      const value15 = get_p[1];
      value7.onAddWorkspace = value15;
      return get_jsx(get_SideDrawer, value7);
    }, env);
  }

  return make3009(void 0);
};

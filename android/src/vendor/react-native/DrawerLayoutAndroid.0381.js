// Metro 381 · DrawerLayoutAndroid
module.exports = function(H) {
  // F382
  function make382(env) {
    return H.capture(function module381(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r5 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r3, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r5[0];
      r7 = Reflect.apply(r6, r0, [r1]);
      r3 = r7.default;
      r1 = r5[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r3 = Reflect.apply(r3, r7, [r1]);
      r1 = r5[0];
      r8 = Reflect.apply(r6, r0, [r1]);
      r7 = r8.default;
      r1 = r5[2];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r8, [r1]);
      r4[0] = r1;
      r1 = r5[0];
      r8 = Reflect.apply(r6, r0, [r1]);
      r7 = r8.default;
      r1 = r5[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r8 = Reflect.apply(r7, r8, [r1]);
      r1 = r5[0];
      r9 = Reflect.apply(r6, r0, [r1]);
      r7 = r9.default;
      r1 = r5[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r9, [r1]);
      r4[1] = r1;
      r1 = r5[5];
      r9 = Reflect.apply(r6, r0, [r1]);
      r7 = r9.default;
      r1 = r5[6];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r9, [r1]);
      r4[2] = r1;
      r1 = r5[0];
      r9 = Reflect.apply(r6, r0, [r1]);
      r7 = r9.default;
      r1 = r5[7];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r9, [r1]);
      r4[3] = r1;
      r1 = r5[5];
      r9 = Reflect.apply(r6, r0, [r1]);
      r7 = r9.default;
      r1 = r5[8];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r9, [r1]);
      r4[4] = r1;
      r5 = r5[9];
      r5 = Reflect.apply(r6, r0, [r5]);
      r4[5] = r5;
      r5 = ["Idle", "Dragging", "Settling"];
      r4[6] = r5;
      r1 = r1.Component;
      r1 = H.derived(make5315(r4), r1); r5 = r1.prototype;
      r7 = r5;
      r6 = "positions";
      r5 = make5316(r0);
      H.accessors(r1, r6, r5, r0, false);
      r6 = "render";
      r5 = make5317(r4);
      H.own(r7, r6, r5, false);
      r6 = "openDrawer";
      r5 = make5318(r4);
      H.own(r7, r6, r5, false);
      r6 = "closeDrawer";
      r5 = make5319(r4);
      H.own(r7, r6, r5, false);
      r6 = "blur";
      r5 = make5320(r4);
      H.own(r7, r6, r5, false);
      r6 = "focus";
      r5 = make5321(r4);
      H.own(r7, r6, r5, false);
      r6 = "measure";
      r5 = make5322(r4);
      H.own(r7, r6, r5, false);
      r6 = "measureInWindow";
      r5 = make5323(r4);
      H.own(r7, r6, r5, false);
      r6 = "measureLayout";
      r5 = make5324(r4);
      H.own(r7, r6, r5, false);
      r6 = "setNativeProps";
      r5 = make5325(r4);
      H.own(r7, r6, r5, false);
      r4[8] = r1;
      r6 = r3.default;
      r5 = r6.create;
      r3 = {base: null, mainSubview: null, drawerSubview: null, statusBar: null, drawerStatusBar: null};
      r7 = {flex: 1, elevation: 16};
      r3.base = r7;
      r7 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0};
      r3.mainSubview = r7;
      r7 = {position: "absolute", top: 0, bottom: 0};
      r3.drawerSubview = r7;
      r7 = {height: null};
      r9 = r8.default;
      r9 = r9.currentHeight;
      r7.height = r9;
      r3.statusBar = r7;
      r7 = {position: "absolute", top: 0, left: 0, right: 0, height: null, backgroundColor: "rgba(0, 0, 0, 0.251)"};
      r8 = r8.default;
      r8 = r8.currentHeight;
      r7.height = r8;
      r3.drawerStatusBar = r7;
      r3 = Reflect.apply(r5, r6, [r3]);
      r4[7] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5315 · DrawerLayoutAndroid
  function make5315(env) {
    return H.capture(function DrawerLayoutAndroid() {
      "use strict";
      const value = env[8];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const value4 = env[4];
      const get_createRef = value4.createRef;
      const value5 = get_createRef();
      H.own(value3, "_nativeRef", value5);
      const value6 = {drawerOpened: false};
      H.own(value3, "state", value6);
      const fn__onDrawerSlide = make19837(scope);
      H.own(value3, "_onDrawerSlide", fn__onDrawerSlide);
      const fn__onDrawerOpen = make19838(scope);
      H.own(value3, "_onDrawerOpen", fn__onDrawerOpen);
      const fn__onDrawerClose = make19839(scope);
      H.own(value3, "_onDrawerClose", fn__onDrawerClose);
      const fn__onDrawerStateChanged = make19840(scope);
      H.own(value3, "_onDrawerStateChanged", fn__onDrawerStateChanged);
      return value3;
    }, env);
  }

  // F5316 · get positions
  function make5316(env) {
    return H.capture(function fn5316() {
      "use strict";
      return {Left: "left", Right: "right"};
    }, env);
  }

  // F5317 · render
  function make5317(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r5 = this;
      r6 = r5.props;
      r9 = r6.drawerBackgroundColor;
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r9 = "white";
      }
      r2 = env;
      r3 = r6.onDrawerStateChanged;
      r11 = r6.renderNavigationView;
      r3 = r6.onDrawerOpen;
      r3 = r6.onDrawerClose;
      r21 = {};
      r1 = null;
      r19 = Object.setPrototypeOf({drawerBackgroundColor: 0, onDrawerStateChanged: 0, renderNavigationView: 0, onDrawerOpen: 0, onDrawerClose: 0}, r1);
      r20 = r6;
      r10 = H.spread(r21, r20, r19);
      r3 = r5.props;
      r3 = r3.statusBarBackgroundColor;
      r13 = r3 != r1;
      r3 = r2[5];
      r7 = r3.jsxs;
      r12 = r2[1];
      r6 = r12.default;
      r4 = {style: null, pointerEvents: null, collapsable: false, children: null};
      r8 = r2[7];
      r15 = r8.drawerSubview;
      r14 = [];
      r14[0] = r15;
      r15 = {width: null, backgroundColor: null};
      r16 = r5.props;
      r16 = r16.drawerWidth;
      r15.width = r16;
      r15.backgroundColor = r9;
      r14[1] = r15;
      r4.style = r14;
      r14 = r5.state;
      r15 = r14.drawerOpened;
      r14 = "none";
      if (r15) {
        r14 = "auto";
      }
      r4.pointerEvents = r14;
      r14 = Reflect.apply(r11, r0, []);
      r11 = [];
      r11[0] = r14;
      r14 = r13;
      if (r13) {
        r17 = r3.jsx;
        r16 = r12.default;
        r15 = {style: null};
        r18 = r8.drawerStatusBar;
        r15.style = r18;
        r14 = Reflect.apply(r17, r0, [r16, r15]);
      }
      r11[1] = r14;
      r4.children = r11;
      r6 = Reflect.apply(r7, r0, [r6, r4]);
      r11 = r3.jsxs;
      r7 = r12.default;
      r4 = {style: null, collapsable: false, children: null};
      r14 = r8.mainSubview;
      r4.style = r14;
      if (r13) {
        r15 = r3.jsx;
        r14 = r12.default;
        r12 = {style: null};
        r17 = r8.statusBar;
        r16 = [];
        r16[0] = r17;
        r17 = {backgroundColor: null};
        r18 = r5.props;
        r18 = r18.statusBarBackgroundColor;
        r17.backgroundColor = r18;
        r16[1] = r17;
        r12.style = r16;
        r13 = Reflect.apply(r15, r0, [r14, r12]);
      }
      r12 = [];
      r12[0] = r13;
      r13 = r5.props;
      r13 = r13.children;
      r12[1] = r13;
      r4.children = r12;
      r7 = Reflect.apply(r11, r0, [r7, r4]);
      r4 = r3.jsxs;
      r2 = r2[2];
      r3 = r2.default;
      r2 = {};
      r21 = r2;
      r20 = r10;
      r10 = H.spread(r21, r20);
      r10 = r5._nativeRef;
      H.own(r2, "ref", r10);
      H.own(r2, "drawerBackgroundColor", r9);
      r9 = r5.props;
      r9 = r9.drawerWidth;
      H.own(r2, "drawerWidth", r9);
      r9 = r5.props;
      r9 = r9.drawerPosition;
      H.own(r2, "drawerPosition", r9);
      r9 = r5.props;
      r9 = r9.drawerLockMode;
      H.own(r2, "drawerLockMode", r9);
      r9 = r8.base;
      r8 = [];
      r8[0] = r9;
      r9 = r5.props;
      r9 = r9.style;
      r8[1] = r9;
      H.own(r2, "style", r8);
      r8 = r5._onDrawerSlide;
      H.own(r2, "onDrawerSlide", r8);
      r8 = r5._onDrawerOpen;
      H.own(r2, "onDrawerOpen", r8);
      r8 = r5._onDrawerClose;
      H.own(r2, "onDrawerClose", r8);
      r5 = r5._onDrawerStateChanged;
      H.own(r2, "onDrawerStateChanged", r5);
      r5 = [];
      r5[0] = r7;
      r5[1] = r6;
      H.own(r2, "children", r5);
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F5318 · openDrawer
  function make5318(env) {
    return H.capture(function openDrawer() {
      "use strict";
      const value = env[2];
      const get_Commands = value.Commands;
      const get_openDrawer = get_Commands.openDrawer;
      const value2 = env[3];
      const get_default = value2.default;
      const get__nativeRef = this._nativeRef;
      const get_current = get__nativeRef.current;
      const value3 = get_default(get_current);
      Reflect.apply(get_openDrawer, get_Commands, [value3]);
      return void 0;
    }, env);
  }

  // F5319 · closeDrawer
  function make5319(env) {
    return H.capture(function closeDrawer() {
      "use strict";
      const value = env[2];
      const get_Commands = value.Commands;
      const get_closeDrawer = get_Commands.closeDrawer;
      const value2 = env[3];
      const get_default = value2.default;
      const get__nativeRef = this._nativeRef;
      const get_current = get__nativeRef.current;
      const value3 = get_default(get_current);
      Reflect.apply(get_closeDrawer, get_Commands, [value3]);
      return void 0;
    }, env);
  }

  // F5320 · blur
  function make5320(env) {
    return H.capture(function blur() {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const get__nativeRef = this._nativeRef;
      const get_current = get__nativeRef.current;
      const value2 = get_default(get_current);
      const get_blur = value2.blur;
      Reflect.apply(get_blur, value2, []);
      return void 0;
    }, env);
  }

  // F5321 · focus
  function make5321(env) {
    return H.capture(function focus() {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const get__nativeRef = this._nativeRef;
      const get_current = get__nativeRef.current;
      const value2 = get_default(get_current);
      const get_focus = value2.focus;
      Reflect.apply(get_focus, value2, []);
      return void 0;
    }, env);
  }

  // F5322 · measure
  function make5322(env) {
    return H.capture(function measure(arg1) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const get__nativeRef = this._nativeRef;
      const get_current = get__nativeRef.current;
      const value2 = get_default(get_current);
      const get_measure = value2.measure;
      Reflect.apply(get_measure, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F5323 · measureInWindow
  function make5323(env) {
    return H.capture(function measureInWindow(arg1) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const get__nativeRef = this._nativeRef;
      const get_current = get__nativeRef.current;
      const value2 = get_default(get_current);
      const get_measureInWindow = value2.measureInWindow;
      Reflect.apply(get_measureInWindow, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F5324 · measureLayout
  function make5324(env) {
    return H.capture(function measureLayout(arg1, arg2, arg3) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const get__nativeRef = this._nativeRef;
      const get_current = get__nativeRef.current;
      const value2 = get_default(get_current);
      const get_measureLayout = value2.measureLayout;
      Reflect.apply(get_measureLayout, value2, [arg1, arg2, arg3]);
      return void 0;
    }, env);
  }

  // F5325 · setNativeProps
  function make5325(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const get__nativeRef = this._nativeRef;
      const get_current = get__nativeRef.current;
      const value2 = get_default(get_current);
      const get_setNativeProps = value2.setNativeProps;
      Reflect.apply(get_setNativeProps, value2, [arg1]);
      return void 0;
    }, env);
  }

  // F19837 · _onDrawerSlide
  function make19837(env) {
    return H.capture(function _onDrawerSlide(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[0];
      r2 = r1.props;
      r2 = r2.onDrawerSlide;
      if (r2) {
        r4 = arg1;
        r3 = r1.props;
        r2 = r3.onDrawerSlide;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = r1.props;
      r2 = r1.keyboardDismissMode;
      r1 = "on-drag";
      if (!(!(r2 === r1))) {
        r1 = env.p;
        r1 = r1[0];
        r1 = r1.default;
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19838 · _onDrawerOpen
  function make19838(env) {
    return H.capture(function _onDrawerOpen() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.setState;
      r2 = {drawerOpened: true};
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r1.props;
      r2 = r2.onDrawerOpen;
      if (r2) {
        r2 = r1.props;
        r1 = r2.onDrawerOpen;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19839 · _onDrawerClose
  function make19839(env) {
    return H.capture(function _onDrawerClose() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.setState;
      r2 = {drawerOpened: false};
      r2 = Reflect.apply(r3, r1, [r2]);
      r2 = r1.props;
      r2 = r2.onDrawerClose;
      if (r2) {
        r2 = r1.props;
        r1 = r2.onDrawerClose;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19840 · _onDrawerStateChanged
  function make19840(env) {
    return H.capture(function _onDrawerStateChanged(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r1 = r2.props;
      r1 = r1.onDrawerStateChanged;
      if (r1) {
        r1 = arg1;
        r3 = r2.props;
        r2 = r3.onDrawerStateChanged;
        r4 = env.p;
        r4 = r4[6];
        r1 = r1.nativeEvent;
        r1 = r1.drawerState;
        r1 = r4[r1];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make382(void 0);
};

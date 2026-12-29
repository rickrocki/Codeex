// Metro 407 · Modal
module.exports = function(H) {
  // F408
  function make408(env) {
    return H.capture(function module407(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = H.scope(env);
      r7 = metroRequire;
      r6[0] = r7;
      r3 = exports;
      r5 = dependencies;
      r6[1] = r5;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r4 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r3, r4, r2]);
      r1 = void 0;
      r3.default = r1;
      r2 = r5[0];
      r8 = Reflect.apply(r7, r1, [r2]);
      r4 = r8.default;
      r2 = r5[1];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r4, r8, [r2]);
      r2 = r5[0];
      r8 = Reflect.apply(r7, r1, [r2]);
      r4 = r8.default;
      r2 = r5[2];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r4, r8, [r2]);
      r6[2] = r2;
      r2 = r5[0];
      r8 = Reflect.apply(r7, r1, [r2]);
      r4 = r8.default;
      r2 = r5[3];
      r2 = Reflect.apply(r7, r1, [r2]);
      r4 = Reflect.apply(r4, r8, [r2]);
      r2 = r5[4];
      r9 = Reflect.apply(r7, r1, [r2]);
      r8 = r9.default;
      r2 = r5[5];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r8, r9, [r2]);
      r8 = r5[6];
      r8 = Reflect.apply(r7, r1, [r8]);
      r6[3] = r8;
      r4 = r4.default;
      r4 = r4.VirtualizedListContextResetter;
      r6[4] = r4;
      r0 = 0;
      r6[5] = r0;
      r2 = r2.Component;
      r2 = H.derived(make5401(r6), r2); r8 = r2.prototype;
      r10 = r8;
      r9 = "componentWillUnmount";
      r8 = make5402(r1);
      H.own(r10, r9, r8, false);
      r9 = "componentDidUpdate";
      r8 = make5403(r1);
      H.own(r10, r9, r8, false);
      r9 = "_shouldShowModal";
      r8 = make5404(r1);
      H.own(r10, r9, r8, false);
      r9 = "render";
      r8 = make5405(r6);
      H.own(r10, r9, r8, false);
      r9 = "_shouldSetResponder";
      r8 = make5406(r1);
      H.own(r10, r9, r8, false);
      r6[8] = r2;
      r8 = {visible: true, hardwareAccelerated: false};
      H.own(r2, "defaultProps", r8);
      r8 = r5[7];
      r8 = Reflect.apply(r7, r1, [r8]);
      r8 = r8.RootTagContext;
      H.own(r2, "contextType", r8);
      r6[6] = r2;
      r2 = r5[10];
      r2 = Reflect.apply(r7, r1, [r2]);
      r8 = r2.default;
      r2 = r8.getConstants;
      r2 = Reflect.apply(r2, r8, []);
      r2 = r2.isRTL;
      r10 = "left";
      if (r2) {
        r10 = "right";
      }
      r2 = make5400(r6);
      r5 = r5[11];
      r5 = Reflect.apply(r7, r1, [r5]);
      r8 = r5.default;
      r7 = r8.create;
      r5 = {modal: null, container: null};
      r9 = {position: "absolute"};
      r5.modal = r9;
      r9 = {};
      H.own(r9, r10, r0, true);
      H.own(r9, "top", r0);
      r0 = 1;
      H.own(r9, "flex", r0);
      r10 = "white";
      H.own(r9, "backgroundColor", r10);
      r5.container = r9;
      r5 = Reflect.apply(r7, r8, [r5]);
      r6[7] = r5;
      r5 = "Modal";
      r2.displayName = r5;
      r2.Context = r4;
      r3.default = r2;
      return r1;
    }, env);
  }

  // F5400 · Wrapper
  function make5400(env) {
    return H.capture(function Wrapper(arg1) {
      const get_ref = arg1.ref;
      const value = {};
      const value2 = Object.setPrototypeOf({ref: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[3];
      const get_jsx = value4.jsx;
      const value5 = env[6];
      const value6 = {};
      H.spread(value6, value3);
      H.own(value6, "modalRef", get_ref);
      return get_jsx(value5, value6);
    }, env);
  }

  // F5401 · Modal
  function make5401(env) {
    return H.capture(function Modal(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[8];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = env[5];
      const value6 = H.numeric(value5);
      const value7 = H.inc(value6);
      env[5] = value7;
      value4._identifier = value6;
      const value8 = {isRendered: null};
      const get_visible = arg1.visible;
      const value9 = get_visible === true;
      value8.isRendered = value9;
      value4.state = value8;
      return value4;
    }, env);
  }

  // F5402 · componentWillUnmount
  function make5402(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      return void 0;
    }, env);
  }

  // F5403 · componentDidUpdate
  function make5403(env) {
    return H.capture(function componentDidUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r1 = r1.visible;
      r0 = false;
      if (!(!(r1 === r0))) {
        r3 = this;
        r1 = r3.props;
        r1 = r1.visible;
        r0 = true;
        if (!(!(r1 === r0))) {
          r2 = r3.setState;
          r1 = {isRendered: true};
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5404 · _shouldShowModal
  function make5404(env) {
    return H.capture(function _shouldShowModal() {
      "use strict";
      const get_props = this.props;
      const get_visible = get_props.visible;
      return get_visible === true;
    }, env);
  }

  // F5405 · render
  function make5405(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = this;
            r2 = r17._shouldShowModal;
            r2 = Reflect.apply(r2, r17, []);
            if (r2) { block = 20; continue; }
            r0 = null;
            return r0;
          case 20:
            r16 = {};
            r2 = r17.props;
            r2 = r2.transparent;
            r0 = true;
            if (r2 === r0) { block = 75; continue; }
            r2 = r17.props;
            r2 = r2.backdropColor;
            r1 = null;
            if (r2 == r1) { block = 85; continue; }
            r2 = r17.props;
            r2 = r2.backdropColor;
            r16.backgroundColor = r2;
            block = 85; continue;
          case 75:
            r2 = "transparent";
            r16.backgroundColor = r2;
          case 85:
            r2 = r17.props;
            r6 = r2.animationType;
            if (r6) { block = 103; continue; }
            r6 = "none";
          case 103:
            r2 = r17.props;
            r5 = r2.presentationStyle;
            if (r5) { block = 144; continue; }
            r2 = r17.props;
            r2 = r2.transparent;
            r5 = "fullScreen";
            if (!(r2 === r0)) { block = 144; continue; }
            r5 = "overFullScreen";
          case 144:
            r8 = env;
            r2 = r17.props;
            r14 = r2.children;
            r13 = r8[3];
            r4 = r13.jsx;
            r2 = r8[2];
            r3 = r2.default;
            r2 = {animationType: null, presentationStyle: null, transparent: null, hardwareAccelerated: null, onRequestClose: null, onShow: null, onDismiss: null, ref: null, visible: null, statusBarTranslucent: null, navigationBarTranslucent: null, identifier: null, style: null, onStartShouldSetResponder: null, supportedOrientations: null, onOrientationChange: null, allowSwipeDismissal: null, testID: null, children: null};
            r2.animationType = r6;
            r2.presentationStyle = r5;
            r5 = r17.props;
            r5 = r5.transparent;
            r2.transparent = r5;
            r5 = r17.props;
            r5 = r5.hardwareAccelerated;
            r2.hardwareAccelerated = r5;
            r5 = r17.props;
            r5 = r5.onRequestClose;
            r2.onRequestClose = r5;
            r5 = r17.props;
            r5 = r5.onShow;
            r2.onShow = r5;
            r0 = void 0;
            r5 = make19869(r0);
            r2.onDismiss = r5;
            r5 = r17.props;
            r5 = r5.modalRef;
            r2.ref = r5;
            r5 = r17.props;
            r5 = r5.visible;
            r2.visible = r5;
            r5 = r17.props;
            r5 = r5.statusBarTranslucent;
            r2.statusBarTranslucent = r5;
            r5 = r17.props;
            r5 = r5.navigationBarTranslucent;
            r2.navigationBarTranslucent = r5;
            r5 = r17._identifier;
            r2.identifier = r5;
            r15 = r8[7];
            r5 = r15.modal;
            r2.style = r5;
            r5 = r17._shouldSetResponder;
            r2.onStartShouldSetResponder = r5;
            r5 = r17.props;
            r5 = r5.supportedOrientations;
            r2.supportedOrientations = r5;
            r5 = r17.props;
            r5 = r5.onOrientationChange;
            r2.onOrientationChange = r5;
            r5 = r17.props;
            r5 = r5.allowSwipeDismissal;
            r2.allowSwipeDismissal = r5;
            r5 = r17.props;
            r5 = r5.testID;
            r2.testID = r5;
            r7 = r13.jsx;
            r6 = r8[4];
            r5 = {children: null};
            r10 = r13.jsx;
            r12 = r8[0];
            r11 = r8[1];
            r8 = r11[8];
            r8 = Reflect.apply(r12, r0, [r8]);
            r8 = r8.default;
            r8 = r8.Context;
            r9 = r8.Provider;
            r8 = {value: null, children: null};
            r13 = r13.jsx;
            r11 = r11[9];
            r11 = Reflect.apply(r12, r0, [r11]);
            r12 = r11.default;
            r11 = {style: null, collapsable: false, children: null};
            r18 = r15.container;
            r15 = [];
            r15[0] = r18;
            r17 = r17.props;
            r17 = r17.style;
            r15[1] = r17;
            r15[2] = r16;
            r11.style = r15;
            r11.children = r14;
            r11 = Reflect.apply(r13, r0, [r12, r11]);
            r8.children = r11;
            r8 = Reflect.apply(r10, r0, [r9, r8]);
            r5.children = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            r2.children = r5;
            r2 = Reflect.apply(r4, r0, [r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F5406 · _shouldSetResponder
  function make5406(env) {
    return H.capture(function _shouldSetResponder() {
      "use strict";
      return true;
    }, env);
  }

  // F19869 · onDismiss
  function make19869(env) {
    return H.capture(function onDismiss() {
      "use strict";
      return void 0;
    }, env);
  }

  return make408(void 0);
};

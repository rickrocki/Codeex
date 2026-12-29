// Metro 806 · AnimatedComponent
module.exports = function(H) {
  // F807
  function make807(env) {
    return H.capture(function module806(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = H.scope(env);
      r6 = metroRequire;
      r8[0] = r6;
      r4 = exports;
      r5 = dependencies;
      r8[1] = r5;
      r3 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r9, r10, [r4, r7, r3]);
      r1 = void 0;
      r4.default = r1;
      r3 = r5[0];
      r3 = Reflect.apply(r6, r1, [r3]);
      r8[2] = r3;
      r3 = r5[1];
      r9 = Reflect.apply(r6, r1, [r3]);
      r7 = r9.default;
      r3 = r5[2];
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = Reflect.apply(r7, r9, [r3]);
      r7 = r5[1];
      r10 = Reflect.apply(r6, r1, [r7]);
      r9 = r10.default;
      r7 = r5[3];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = Reflect.apply(r9, r10, [r7]);
      r8[3] = r7;
      r7 = r5[4];
      r7 = Reflect.apply(r6, r1, [r7]);
      r8[4] = r7;
      r0 = 0;
      r8[5] = r0;
      r7 = r5[5];
      r7 = Reflect.apply(r6, r1, [r7]);
      r9 = r7.getStaticFeatureFlag;
      r7 = "FORCE_REACT_RENDER_FOR_SETTLED_ANIMATIONS";
      r7 = Reflect.apply(r9, r1, [r7]);
      if (r7) {
        r9 = r5[5];
        r9 = Reflect.apply(r6, r1, [r9]);
        r10 = r9.getStaticFeatureFlag;
        r9 = "USE_ANIMATION_BACKEND";
        r9 = Reflect.apply(r10, r1, [r9]);
        r7 = !r9;
      }
      r8[6] = r7;
      r3 = r3.default;
      r3 = H.derived(make7047(r8), r3); r7 = r3.prototype;
      r10 = "componentDidMount";
      r9 = make7048(r8);
      H.own(r7, r10, r9, false);
      r10 = "componentWillUnmount";
      r9 = make7049(r8);
      H.own(r7, r10, r9, false);
      r10 = "_syncStylePropsBackToReact";
      r9 = make7050(r8);
      H.own(r7, r10, r9, false);
      r10 = "_detachHostBindings";
      r9 = make7051(r8);
      H.own(r7, r10, r9, false);
      r10 = "_attachHostBindings";
      r9 = make7052(r8);
      H.own(r7, r10, r9, false);
      r10 = "_detachStyles";
      r9 = make7053(r1);
      H.own(r7, r10, r9, false);
      r10 = "setNativeProps";
      r9 = make7054(r1);
      H.own(r7, r10, r9, false);
      r10 = "_handleAnimatedStylesUpdate";
      r9 = make7055(r8);
      H.own(r7, r10, r9, false);
      r10 = "_updateAnimatedStylesAndProps";
      r9 = make7056(r1);
      H.own(r7, r10, r9, false);
      r10 = "componentDidUpdate";
      r9 = make7057(r1);
      H.own(r7, r10, r9, false);
      r10 = "_updateStyles";
      r9 = make7058(r8);
      H.own(r7, r10, r9, false);
      r10 = "_configureEnteringAnimation";
      r9 = make7059(r8);
      H.own(r7, r10, r9, false);
      r10 = "_configureLayoutAnimation";
      r9 = make7060(r8);
      H.own(r7, r10, r9, false);
      r10 = "_syncReducedMotionListener";
      r9 = make7061(r8);
      H.own(r7, r10, r9, false);
      r10 = "_configureSharedTransition";
      r9 = make7062(r8);
      H.own(r7, r10, r9, false);
      r10 = "getSnapshotBeforeUpdate";
      r9 = make7063(r8);
      H.own(r7, r10, r9, false);
      r10 = "render";
      r9 = make7064(r8);
      H.own(r7, r10, r9, false);
      r8[8] = r3;
      r8[7] = r7;
      r5 = r5[8];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.SkipEnteringContext;
      H.own(r3, "contextType", r5);
      r4.default = r3;
      return r1;
    }, env);
  }

  // F7047 · AnimatedComponent
  function make7047(env) {
    return H.capture(function AnimatedComponent(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r7 = new.target;
      r2 = r5[8];
      r6 = H.proto(r2);
      r3 = void 0;
      r9 = arg2;
      r10 = arg1;
      r11 = r3;
      r2 = Reflect.construct(r6, [r10, r9], r7);
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r6 = H.scope(null);
      r6[0] = r2;
      r3 = [];
      H.own(r2, "_animatedStyles", r3);
      r3 = [];
      H.own(r2, "_prevAnimatedStyles", r3);
      r3 = [];
      H.own(r2, "_animatedProps", r3);
      r3 = [];
      H.own(r2, "_prevAnimatedProps", r3);
      r1 = true;
      H.own(r2, "_isFirstRender", r1);
      r3 = {value: null};
      r4 = {};
      r3.value = r4;
      H.own(r2, "jestAnimatedStyle", r3);
      r3 = {value: null};
      r4 = {};
      r3.value = r4;
      H.own(r2, "jestAnimatedProps", r3);
      r4 = r5[0];
      r3 = r5[1];
      r7 = r3[6];
      r0 = void 0;
      r7 = Reflect.apply(r4, r0, [r7]);
      r7 = r7.InlinePropManager;
      r8 = void 0;
      r11 = r8;
      r7 = Reflect.construct(r7, []);
      r7 = H.isObject(r7) ? r7 : r8;
      H.own(r2, "_InlinePropManager", r7);
      r7 = r3[7];
      r7 = Reflect.apply(r4, r0, [r7]);
      r7 = r7.PropsFilter;
      r8 = void 0;
      r11 = r8;
      r7 = Reflect.construct(r7, []);
      r7 = H.isObject(r7) ? r7 : r8;
      H.own(r2, "_PropsFilter", r7);
      r7 = r5[5];
      r7 = H.numeric(r7);
      r8 = H.inc(r7);
      r5[5] = r8;
      H.own(r2, "reanimatedID", r7);
      r6 = make20831(r6);
      H.own(r2, "_onReducedMotionChange", r6);
      r6 = arg4;
      r2._options = r6;
      r6 = arg3;
      r2._displayName = r6;
      r5 = r5[6];
      if (r5) {
        r5 = {};
        r2.state = r5;
      }
      r3 = r3[9];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.IS_JEST;
      if (r3) {
        r3 = {value: null};
        r4 = {};
        r3.value = r4;
        r2.jestAnimatedStyle = r3;
        r3 = {value: null};
        r4 = {};
        r3.value = r4;
        r2.jestAnimatedProps = r3;
      }
      r3 = r2.props;
      r3 = r3.nativeID;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = r2._configureSharedTransition;
        r3 = Reflect.apply(r3, r2, [r1]);
      }
      r4 = arg5;
      r3 = r2._configureEnteringAnimation;
      r3 = Reflect.apply(r3, r2, [r4]);
      return r2;
    }, env);
  }

  // F7048 · componentDidMount
  function make7048(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = this;
      r7 = env;
      r4 = r7[7];
      r4 = H.proto(r4);
      r4 = Reflect.get(r4, "componentDidMount", r5);
      r4 = Reflect.apply(r4, r5, []);
      r6 = r7[0];
      r4 = r7[1];
      r8 = r4[10];
      r1 = void 0;
      r8 = Reflect.apply(r6, r1, [r8]);
      r10 = r8.NativeEventsManager;
      r11 = r5._options;
      r9 = void 0;
      r13 = r9;
      r12 = r5;
      r8 = Reflect.construct(r10, [r12, r11]);
      r8 = H.isObject(r8) ? r8 : r9;
      r5._NativeEventsManager = r8;
      r9 = r5._NativeEventsManager;
      r2 = null;
      if (!(r9 == r2)) {
        r8 = r9.attachEvents;
        r8 = Reflect.apply(r8, r9, []);
      }
      r8 = r5._updateAnimatedStylesAndProps;
      r8 = Reflect.apply(r8, r5, []);
      r10 = r5._InlinePropManager;
      r9 = r10.attachInlineProps;
      r8 = r5._getViewInfo;
      r8 = Reflect.apply(r8, r5, []);
      r8 = Reflect.apply(r9, r10, [r5, r8]);
      r8 = r7[6];
      if (r8) {
        r8 = r5.getComponentViewTag;
        r10 = Reflect.apply(r8, r5, []);
        r0 = -1;
        if (!(r10 === r0)) {
          r8 = r4[11];
          r8 = Reflect.apply(r6, r1, [r8]);
          r9 = r8.PropsRegistryGarbageCollector;
          r8 = r9.registerView;
          r8 = Reflect.apply(r8, r9, [r10, r5]);
        }
      }
      r9 = r5._options;
      r3 = r9 == r2;
      r8 = void 0;
      if (!(r3)) {
        r9 = r9.jsProps;
        r2 = r9 == r2;
        r8 = void 0;
        if (!(r2)) {
          r8 = r9.length;
        }
      }
      if (r8) {
        r7 = r7[3];
        r9 = r7.default;
        r8 = r9.registerComponent;
        r7 = r5._options;
        r7 = r7.jsProps;
        r7 = Reflect.apply(r8, r9, [r5, r7]);
      }
      r7 = r4[9];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.IS_IOS;
      if (r7) {
        r7 = r5._isFirstRender;
        if (!(r7)) {
          r7 = r5._configureEnteringAnimation;
          r7 = Reflect.apply(r7, r5, []);
        }
      }
      r9 = r5._configureLayoutAnimation;
      r7 = r4[12];
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.LayoutAnimationType;
      r8 = r7.LAYOUT;
      r7 = r5.props;
      r7 = r7.layout;
      r7 = Reflect.apply(r9, r5, [r8, r7]);
      r7 = r5._configureLayoutAnimation;
      r4 = r4[12];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.LayoutAnimationType;
      r6 = r4.EXITING;
      r4 = r5.props;
      r4 = r4.exiting;
      r4 = Reflect.apply(r7, r5, [r6, r4]);
      r2 = false;
      r5._isFirstRender = r2;
      r4 = r5._syncReducedMotionListener;
      r4 = Reflect.apply(r4, r5, []);
      return r1;
    }, env);
  }

  // F7049 · componentWillUnmount
  function make7049(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = this;
      r4 = env;
      r7 = r4[0];
      r5 = r4[1];
      r8 = r5[13];
      r1 = void 0;
      r8 = Reflect.apply(r7, r1, [r8]);
      r8 = r8.ReducedMotionManager;
      r10 = r8.listeners;
      r9 = r10.delete;
      r8 = r6._onReducedMotionChange;
      r8 = Reflect.apply(r9, r10, [r8]);
      r8 = r4[7];
      r8 = H.proto(r8);
      r8 = Reflect.get(r8, "componentWillUnmount", r6);
      r8 = Reflect.apply(r8, r6, []);
      r9 = r6._NativeEventsManager;
      r2 = null;
      if (!(r9 == r2)) {
        r8 = r9.detachEvents;
        r8 = Reflect.apply(r8, r9, []);
      }
      r8 = r6._detachStyles;
      r8 = Reflect.apply(r8, r6, []);
      r9 = r6._InlinePropManager;
      r8 = r9.detachInlineProps;
      r8 = Reflect.apply(r8, r9, []);
      r8 = r4[6];
      if (r8) {
        r8 = r6.getComponentViewTag;
        r8 = Reflect.apply(r8, r6, []);
        r0 = -1;
        if (!(r8 === r0)) {
          r5 = r5[11];
          r5 = Reflect.apply(r7, r1, [r5]);
          r7 = r5.PropsRegistryGarbageCollector;
          r5 = r7.unregisterView;
          r5 = Reflect.apply(r5, r7, [r8]);
        }
      }
      r7 = r6._options;
      r3 = r7 == r2;
      r5 = void 0;
      if (!(r3)) {
        r7 = r7.jsProps;
        r2 = r7 == r2;
        r5 = void 0;
        if (!(r2)) {
          r5 = r7.length;
        }
      }
      if (r5) {
        r4 = r4[3];
        r5 = r4.default;
        r4 = r5.unregisterComponent;
        r4 = Reflect.apply(r4, r5, [r6]);
      }
      return r1;
    }, env);
  }

  // F7050 · _syncStylePropsBackToReact
  function make7050(env) {
    return H.capture(function _syncStylePropsBackToReact(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r2 = arg2;
      r1[1] = r2;
      r2 = env;
      r2 = r2[6];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r3 = this;
      r2 = r3.setState;
      r1 = make20832(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F7051 · _detachHostBindings
  function make7051(env) {
    return H.capture(function _detachHostBindings(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = this;
      r3 = env;
      r4 = arg1;
      r7 = r4.viewTag;
      r4 = r5._detachStyles;
      r4 = Reflect.apply(r4, r5, [r7]);
      r6 = r5._InlinePropManager;
      r4 = r6.detachInlineProps;
      r4 = Reflect.apply(r4, r6, []);
      r4 = r3[6];
      if (r4) {
        r6 = r3[0];
        r4 = r3[1];
        r8 = r4[11];
        r0 = void 0;
        r8 = Reflect.apply(r6, r0, [r8]);
        r8 = r8.PropsRegistryGarbageCollector;
        r9 = r8.viewsMap;
        r8 = r9.get;
        r8 = Reflect.apply(r8, r9, [r7]);
        if (!(!(r8 === r5))) {
          r4 = r4[11];
          r4 = Reflect.apply(r6, r0, [r4]);
          r6 = r4.PropsRegistryGarbageCollector;
          r4 = r6.unregisterView;
          r4 = Reflect.apply(r4, r6, [r7]);
        }
      }
      r6 = r5._options;
      r1 = null;
      r2 = r6 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r6 = r6.jsProps;
        r1 = r6 == r1;
        r4 = void 0;
        if (!(r1)) {
          r4 = r6.length;
        }
      }
      if (r4) {
        r3 = r3[3];
        r4 = r3.default;
        r3 = r4.unregisterComponent;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r0;
    }, env);
  }

  // F7052 · _attachHostBindings
  function make7052(env) {
    return H.capture(function _attachHostBindings() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = this;
      r5 = r7._NativeEventsManager;
      r2 = null;
      if (!(r5 == r2)) {
        r4 = r5.updateEvents;
        r4 = Reflect.apply(r4, r5, []);
      }
      r4 = env;
      r10 = r7._configureLayoutAnimation;
      r6 = r4[0];
      r5 = r4[1];
      r8 = r5[12];
      r1 = void 0;
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.LayoutAnimationType;
      r9 = r8.LAYOUT;
      r8 = r7.props;
      r8 = r8.layout;
      r8 = Reflect.apply(r10, r7, [r9, r8]);
      r10 = r7._configureLayoutAnimation;
      r8 = r5[12];
      r8 = Reflect.apply(r6, r1, [r8]);
      r8 = r8.LayoutAnimationType;
      r9 = r8.EXITING;
      r8 = r7.props;
      r8 = r8.exiting;
      r8 = Reflect.apply(r10, r7, [r9, r8]);
      r7._sharedTransition = r1;
      r8 = r7._configureSharedTransition;
      r8 = Reflect.apply(r8, r7, []);
      r8 = r4[6];
      if (r8) {
        r8 = r7.getComponentViewTag;
        r8 = Reflect.apply(r8, r7, []);
        r0 = -1;
        if (!(r8 === r0)) {
          r5 = r5[11];
          r5 = Reflect.apply(r6, r1, [r5]);
          r6 = r5.PropsRegistryGarbageCollector;
          r5 = r6.registerView;
          r5 = Reflect.apply(r5, r6, [r8, r7]);
        }
      }
      r6 = r7._options;
      r3 = r6 == r2;
      r5 = void 0;
      if (!(r3)) {
        r6 = r6.jsProps;
        r2 = r6 == r2;
        r5 = void 0;
        if (!(r2)) {
          r5 = r6.length;
        }
      }
      if (r5) {
        r4 = r4[3];
        r6 = r4.default;
        r5 = r6.registerComponent;
        r4 = r7._options;
        r4 = r4.jsProps;
        r4 = Reflect.apply(r5, r6, [r7, r4]);
      }
      r4 = r7._updateAnimatedStylesAndProps;
      r4 = Reflect.apply(r4, r7, []);
      r6 = r7._InlinePropManager;
      r5 = r6.attachInlineProps;
      r4 = r7._getViewInfo;
      r4 = Reflect.apply(r4, r7, []);
      r4 = Reflect.apply(r5, r6, [r7, r4]);
      return r1;
    }, env);
  }

  // F7053 · _detachStyles
  function make7053(env) {
    return H.capture(function _detachStyles() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r4 = arguments[0];
              r0 = void 0;
              if (!(r4 === r0)) { block = 22; continue; }
              r1 = r2.getComponentViewTag;
              r4 = Reflect.apply(r1, r2, []);
            case 22:
              handler = -1;
              r1 = -1;
              if (r4 === r1) { block = 203; continue; }
              r9 = r2._prevAnimatedStyles;
              r6 = [];
              r10 = r6;
              r8 = 0;
              r8 = H.append(r10, r9, r8);
              r9 = r2._animatedStyles;
              r10 = r6;
              r1 = H.append(r10, r9, r8);
              r1 = r6;
              r3 = H.begin(r1);
            case 73:
              handler = -1;
              r6 = r1;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r7 = r3;
              if (r7 === r0) { block = 113; continue; }
              handler = 106;
              r7 = r6.viewDescriptors;
              r6 = r7.remove;
              r6 = Reflect.apply(r6, r7, [r4]);
              block = 73; continue;
            case 106:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 113:
              handler = -1;
              r9 = r2._prevAnimatedProps;
              r1 = [];
              r10 = r1;
              r8 = 0;
              r8 = H.append(r10, r9, r8);
              r9 = r2._animatedProps;
              r10 = r1;
              r2 = H.append(r10, r9, r8);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = null;
            case 153:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 201; continue; }
              handler = 194;
              if (r5 == r1) { block = 192; continue; }
              r6 = r5.viewDescriptors;
              if (r6 == r1) { block = 192; continue; }
              r5 = r6.remove;
              r5 = Reflect.apply(r5, r6, [r4]);
            case 192:
              handler = 194;
              block = 153; continue;
            case 194:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 201:
              handler = -1;
              return r0;
            case 203:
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

  // F7054 · setNativeProps
  function make7054(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r5 = r3._options;
            r0 = null;
            r2 = r5 == r0;
            r1 = void 0;
            r4 = void 0;
            if (r2) { block = 28; continue; }
            r4 = r5.setNativeProps;
          case 28:
            r6 = arg1;
            if (r4) { block = 61; continue; }
            r5 = r3._componentRef;
            if (r5 == r0) { block = 85; continue; }
            r4 = r5.setNativeProps;
            if (r4 == r0) { block = 85; continue; }
            r4 = Reflect.apply(r4, r5, [r6]);
            block = 85; continue;
          case 61:
            r5 = r3._options;
            r4 = r5.setNativeProps;
            r3 = r3._componentRef;
            r3 = Reflect.apply(r4, r5, [r3, r6]);
          case 85:
            return r1;
        }
      }
    }, env);
  }

  // F7055 · _handleAnimatedStylesUpdate
  function make7055(env) {
    return H.capture(function _handleAnimatedStylesUpdate(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r0 = H.scope(env);
              r1 = arg1;
              r4 = arg2;
              r0[0] = r4;
              r2 = arg3;
              r0[1] = r2;
              r2 = r3._getViewInfo;
              r2 = Reflect.apply(r2, r3, []);
              r3 = r2.viewTag;
              r0[2] = r3;
              r2 = r2.shadowNodeWrapper;
              r0[3] = r2;
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r10 = r3;
              r9 = r4;
              r2 = Reflect.construct(r2, [r9]);
              r2 = H.isObject(r2) ? r2 : r3;
              r0[4] = r2;
              r5 = make20833(r0);
              r0[5] = r5;
              if (!r1) { block = 194; continue; }
              r3 = r4.length;
              r7 = 1;
              r3 = r3 === r7;
              if (!r3) { block = 119; continue; }
              r6 = r1.length;
              r3 = r6 === r7;
            case 119:
              handler = -1;
              if (!r3) { block = 134; continue; }
              r6 = r4[0];
              r4 = r1[0];
              r3 = r6 === r4;
            case 134:
              handler = -1;
              if (!r3) { block = 151; continue; }
              r4 = r1[0];
              r3 = 0;
              r3 = Reflect.apply(r5, r3, [r4]);
              if (r3) { block = 213; continue; }
            case 151:
              handler = -1;
              r6 = make20834(r0);
              r5 = r1;
              r3 = H.begin(r5);
              r4 = 0;
              r1 = void 0;
            case 166:
              handler = -1;
              r7 = r5;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r1) { block = 194; continue; }
              handler = 187;
              r7 = Reflect.apply(r6, r4, [r7]);
              block = 166; continue;
            case 187:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 194:
              handler = -1;
              r1 = r2.forEach;
              r0 = make20835(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              r0 = void 0;
              return r0;
            case 213:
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

  // F7056 · _updateAnimatedStylesAndProps
  function make7056(env) {
    return H.capture(function _updateAnimatedStylesAndProps() {
      "use strict";
      const get__handleAnimatedStylesUpdate = this._handleAnimatedStylesUpdate;
      const get__prevAnimatedStyles = this._prevAnimatedStyles;
      const get__animatedStyles = this._animatedStyles;
      const get_jestAnimatedStyle = this.jestAnimatedStyle;
      Reflect.apply(get__handleAnimatedStylesUpdate, this, [get__prevAnimatedStyles, get__animatedStyles, get_jestAnimatedStyle]);
      const get__handleAnimatedStylesUpdate2 = this._handleAnimatedStylesUpdate;
      const get__prevAnimatedProps = this._prevAnimatedProps;
      const get__animatedProps = this._animatedProps;
      const get_jestAnimatedProps = this.jestAnimatedProps;
      Reflect.apply(get__handleAnimatedStylesUpdate2, this, [get__prevAnimatedProps, get__animatedProps, get_jestAnimatedProps]);
      return void 0;
    }, env);
  }

  // F7057 · componentDidUpdate
  function make7057(env) {
    return H.capture(function componentDidUpdate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r1 = r2._refreshComponentRef;
      r1 = Reflect.apply(r1, r2, []);
      r3 = r2._NativeEventsManager;
      r0 = null;
      if (!(r3 == r0)) {
        r1 = r3.updateEvents;
        r1 = Reflect.apply(r1, r3, []);
      }
      r1 = r2._updateAnimatedStylesAndProps;
      r1 = Reflect.apply(r1, r2, []);
      r4 = r2._InlinePropManager;
      r3 = r4.attachInlineProps;
      r1 = r2._getViewInfo;
      r1 = Reflect.apply(r1, r2, []);
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      r1 = r2._syncReducedMotionListener;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7058 · _updateStyles
  function make7058(env) {
    return H.capture(function _updateStyles(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r5 = arg1;
      r7 = r2[0];
      r4 = r2[1];
      r2 = r4[14];
      r0 = void 0;
      r2 = Reflect.apply(r7, r0, [r2]);
      r6 = r2.filterStyles;
      r2 = r4[14];
      r2 = Reflect.apply(r7, r0, [r2]);
      r8 = r2.flattenArray;
      r2 = r5.style;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = [];
      }
      r3 = this;
      r2 = Reflect.apply(r8, r0, [r2]);
      r2 = Reflect.apply(r6, r0, [r2]);
      r6 = r3._animatedStyles;
      r3._prevAnimatedStyles = r6;
      r6 = r2.animatedStyles;
      r3._animatedStyles = r6;
      r6 = r4[14];
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r6.filterStyles;
      r4 = r4[14];
      r4 = Reflect.apply(r7, r0, [r4]);
      r7 = r4.flattenArray;
      r4 = r5.animatedProps;
      if (!(!(r4 == r1))) {
        r4 = [];
      }
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r6, r0, [r4]);
      r6 = r3._animatedProps;
      r3._prevAnimatedProps = r6;
      r6 = r4.animatedStyles;
      r3._animatedProps = r6;
      r6 = r4.cssStyle;
      if (!(r6)) {
        r2 = r2.cssStyle;
        if (!(!(r2 == r1))) {
          r2 = {};
        }
        r3._cssStyle = r2;
      } else {
        r2 = {};
        r10 = r2;
        r9 = r5;
        r5 = H.spread(r10, r9);
        r9 = r4.cssStyle;
        r10 = r2;
        r4 = H.spread(r10, r9);
        r4 = "style";
        r1 = delete r2[r4];
        r4 = "animatedProps";
        r1 = delete r2[r4];
        r3._cssStyle = r2;
      }
      return r0;
    }, env);
  }

  // F7059 · _configureEnteringAnimation
  function make7059(env) {
    return H.capture(function _configureEnteringAnimation() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = this;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r6.context;
      }
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r4.current;
      }
      if (!(r3)) {
        r3 = r6.props;
        r3 = r3.nativeID;
        if (!(!(r3 == r1))) {
          r3 = env;
          r5 = r6._configureLayoutAnimation;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[12];
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = r3.LayoutAnimationType;
          r4 = r3.ENTERING;
          r3 = r6.props;
          r3 = r3.entering;
          r3 = Reflect.apply(r5, r6, [r4, r3]);
        }
      }
      return r0;
    }, env);
  }

  // F7060 · _configureLayoutAnimation
  function make7060(env) {
    return H.capture(function _configureLayoutAnimation(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg2;
      r1 = arg3;
      if (!(r6 === r1)) {
        r1 = this;
        r2 = env;
        r4 = arg1;
        r7 = r2[0];
        r5 = r2[1];
        r2 = r5[15];
        r0 = void 0;
        r2 = Reflect.apply(r7, r0, [r2]);
        r3 = r2.updateLayoutAnimations;
        r2 = r5[12];
        r2 = Reflect.apply(r7, r0, [r2]);
        r2 = r2.LayoutAnimationType;
        r2 = r2.ENTERING;
        if (!(r4 === r2)) {
          r2 = r1.getComponentViewTag;
          r2 = Reflect.apply(r2, r1, []);
        } else {
          r2 = r1.reanimatedID;
        }
        r1 = r6;
        if (r1) {
          r5 = r5[16];
          r5 = Reflect.apply(r7, r0, [r5]);
          r5 = r5.maybeBuild;
          r1 = Reflect.apply(r5, r0, [r6]);
        }
        r1 = Reflect.apply(r3, r0, [r2, r4, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7061 · _syncReducedMotionListener
  function make7061(env) {
    return H.capture(function _syncReducedMotionListener() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r1 = env;
            r3 = r1[0];
            r1 = r1[1];
            r4 = r1[5];
            r0 = void 0;
            r4 = Reflect.apply(r3, r0, [r4]);
            r5 = r4.getStaticFeatureFlag;
            r4 = "ENABLE_SHARED_ELEMENT_TRANSITIONS";
            r4 = Reflect.apply(r5, r0, [r4]);
            if (!r4) { block = 59; continue; }
            r4 = r2.props;
            r4 = r4.sharedTransitionTag;
            if (r4) { block = 98; continue; }
          case 59:
            r4 = r1[13];
            r4 = Reflect.apply(r3, r0, [r4]);
            r4 = r4.ReducedMotionManager;
            r6 = r4.listeners;
            r5 = r6.delete;
            r4 = r2._onReducedMotionChange;
            r4 = Reflect.apply(r5, r6, [r4]);
            block = 185; continue;
          case 98:
            r4 = r1[13];
            r4 = Reflect.apply(r3, r0, [r4]);
            r4 = r4.ReducedMotionManager;
            r6 = r4.listeners;
            r5 = r6.has;
            r4 = r2._onReducedMotionChange;
            r4 = Reflect.apply(r5, r6, [r4]);
            if (r4) { block = 185; continue; }
            r1 = r1[13];
            r1 = Reflect.apply(r3, r0, [r1]);
            r1 = r1.ReducedMotionManager;
            r4 = r1.listeners;
            r3 = r4.add;
            r1 = r2._onReducedMotionChange;
            r1 = Reflect.apply(r3, r4, [r1]);
            r1 = r2._configureSharedTransition;
            r1 = Reflect.apply(r1, r2, []);
          case 185:
            return r0;
        }
      }
    }, env);
  }

  // F7062 · _configureSharedTransition
  function make7062(env) {
    return H.capture(function _configureSharedTransition(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r0 = void 0;
              r10 = void 0;
              r2 = r11[0];
              r8 = r2;
              r1 = r11[1];
              r4 = r1;
              r1 = r1[5];
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.getStaticFeatureFlag;
              r1 = "ENABLE_SHARED_ELEMENT_TRANSITIONS";
              r1 = Reflect.apply(r2, r0, [r1]);
              if (r1) { block = 52; continue; }
              return r0;
            case 52:
              handler = -1;
              r2 = this;
              r1 = r2.props;
              r3 = r1.sharedTransitionTag;
              r1 = void 0;
              if (!r3) { block = 151; continue; }
              r3 = r2.props;
              r3 = r3.sharedTransitionStyle;
              r6 = null;
              if (!(r3 == r6)) { block = 148; continue; }
              r5 = r2._defaultSharedTransition;
              if (!(r5 == r6)) { block = 145; continue; }
              r7 = r8;
              r6 = r4;
              r6 = r6[17];
              r6 = Reflect.apply(r7, r0, [r6]);
              r6 = r6.SharedTransition;
              r7 = void 0;
              r25 = r7;
              r6 = Reflect.construct(r6, []);
              r6 = H.isObject(r6) ? r6 : r7;
              r2._defaultSharedTransition = r6;
              r5 = r6;
            case 145:
              handler = -1;
              r3 = r5;
            case 148:
              handler = -1;
              r1 = r3;
            case 151:
              handler = -1;
              r6 = null;
              r3 = r1 == r6;
              r7 = void 0;
              if (r3) { block = 172; continue; }
              r3 = r1.getReduceMotion;
              r7 = Reflect.apply(r3, r1, []);
            case 172:
              handler = -1;
              r5 = r8;
              r3 = r4;
              r3 = r3[12];
              r3 = Reflect.apply(r5, r0, [r3]);
              r3 = r3.ReduceMotion;
              r5 = r3.Always;
              r3 = void 0;
              if (r7 === r5) { block = 279; continue; }
              r9 = r8;
              r5 = r4;
              r5 = r5[12];
              r5 = Reflect.apply(r9, r0, [r5]);
              r5 = r5.ReduceMotion;
              r5 = r5.System;
              if (!(r7 === r5)) { block = 268; continue; }
              r7 = r8;
              r5 = r4;
              r5 = r5[13];
              r5 = Reflect.apply(r7, r0, [r5]);
              r5 = r5.ReducedMotionManager;
              r5 = r5.jsValue;
              r3 = void 0;
              if (r5) { block = 279; continue; }
            case 268:
              handler = -1;
              r5 = r2.props;
              r3 = r5.sharedTransitionTag;
            case 279:
              handler = -1;
              r5 = arg1;
              if (!r3) { block = 291; continue; }
              if (r1) { block = 595; continue; }
            case 291:
              handler = -1;
              r2._sharedTransition = r1;
              r7 = r2._sharedTransitionTag;
              if (!r7) { block = 593; continue; }
              if (r5) { block = 324; continue; }
              r12 = [true, false];
              block = 334; continue;
            case 324:
              handler = -1;
              r12 = [true];
            case 334:
              handler = -1;
              r7 = r12;
              r9 = H.begin(r7);
            case 340:
              handler = -1;
              r12 = r7;
              step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
              r13 = r9;
              if (r13 === r0) { block = 587; continue; }
              handler = 580;
              r10 = r12;
              r14 = r11[0];
              r8 = r14;
              r13 = r11[1];
              r4 = r13;
              r13 = r13[15];
              r13 = Reflect.apply(r14, r0, [r13]);
              r14 = r13.updateLayoutAnimations;
              if (r12) { block = 404; continue; }
              r12 = r2.getComponentViewTag;
              r13 = Reflect.apply(r12, r2, []);
              block = 410; continue;
            case 404:
              handler = 580;
              r13 = r2.reanimatedID;
            case 410:
              handler = 580;
              r12 = r10;
              r16 = r8;
              r15 = r4;
              r15 = r15[12];
              r15 = Reflect.apply(r16, r0, [r15]);
              r15 = r15.LayoutAnimationType;
              if (r12) { block = 445; continue; }
              r12 = r15.SHARED_ELEMENT_TRANSITION;
              block = 451; continue;
            case 445:
              handler = 580;
              r12 = r15.SHARED_ELEMENT_TRANSITION_NATIVE_ID;
            case 451:
              handler = 580;
              r12 = Reflect.apply(r14, r0, [r13, r12, r0]);
              r13 = r8;
              r12 = r4;
              r12 = r12[9];
              r12 = Reflect.apply(r13, r0, [r12]);
              r12 = r12.IS_ANDROID;
              if (r12) { block = 575; continue; }
              r13 = r8;
              r12 = r4;
              r12 = r12[15];
              r12 = Reflect.apply(r13, r0, [r12]);
              r14 = r12.updateLayoutAnimations;
              r12 = r10;
              if (r12) { block = 521; continue; }
              r12 = r2.getComponentViewTag;
              r13 = Reflect.apply(r12, r2, []);
              block = 527; continue;
            case 521:
              handler = 580;
              r13 = r2.reanimatedID;
            case 527:
              handler = 580;
              r12 = r10;
              r16 = r8;
              r15 = r4;
              r15 = r15[12];
              r15 = Reflect.apply(r16, r0, [r15]);
              r15 = r15.LayoutAnimationType;
              if (r12) { block = 562; continue; }
              r12 = r15.SHARED_ELEMENT_TRANSITION_PROGRESS;
              block = 568; continue;
            case 562:
              handler = 580;
              r12 = r15.SHARED_ELEMENT_TRANSITION_PROGRESS_NATIVE_ID;
            case 568:
              handler = 580;
              r12 = Reflect.apply(r14, r0, [r13, r12, r0]);
            case 575:
              handler = 580;
              block = 340; continue;
            case 580:
              handler = -1;
              r7 = caught;
              H.close(r9, true);
              throw r7;
            case 587:
              handler = -1;
              r2._sharedTransitionTag = r0;
            case 593:
              handler = -1;
              return r0;
            case 595:
              handler = -1;
              r7 = r2._sharedTransition;
              if (!(r7 === r1)) { block = 634; continue; }
              r7 = r2._sharedTransitionTag;
              if (!(r7 === r3)) { block = 634; continue; }
              r9 = r2._sharedTransitionFadeContent;
              r7 = r1.fadeContentV;
              if (r9 === r7) { block = 963; continue; }
            case 634:
              handler = -1;
              r9 = r8;
              r7 = r4;
              r7 = r7[15];
              r7 = Reflect.apply(r9, r0, [r7]);
              r13 = r7.updateLayoutAnimations;
              if (r5) { block = 670; continue; }
              r7 = r2.getComponentViewTag;
              r12 = Reflect.apply(r7, r2, []);
              block = 676; continue;
            case 670:
              handler = -1;
              r12 = r2.reanimatedID;
            case 676:
              handler = -1;
              r9 = r8;
              r7 = r4;
              r7 = r7[12];
              r7 = Reflect.apply(r9, r0, [r7]);
              r7 = r7.LayoutAnimationType;
              if (r5) { block = 708; continue; }
              r11 = r7.SHARED_ELEMENT_TRANSITION;
              block = 714; continue;
            case 708:
              handler = -1;
              r11 = r7.SHARED_ELEMENT_TRANSITION_NATIVE_ID;
            case 714:
              handler = -1;
              r9 = r8;
              r7 = r4;
              r7 = r7[16];
              r7 = Reflect.apply(r9, r0, [r7]);
              r7 = r7.maybeBuild;
              r10 = Reflect.apply(r7, r0, [r1]);
              r7 = r1.buildContentFade;
              r14 = r7 == r6;
              r9 = void 0;
              if (r14) { block = 759; continue; }
              r9 = Reflect.apply(r7, r1, []);
            case 759:
              handler = -1;
              r7 = r1.callbackV;
              r14 = r1.followsTarget;
              r15 = r14 == r6;
              r6 = void 0;
              if (r15) { block = 784; continue; }
              r6 = Reflect.apply(r14, r1, []);
            case 784:
              handler = -1;
              r25 = void 0;
              r24 = r12;
              r23 = r11;
              r22 = r10;
              r21 = void 0;
              r20 = r3;
              r19 = r9;
              r18 = r7;
              r17 = r6;
              r6 = Reflect.apply(r13, r25, [r24, r23, r22, r21, r20, r19, r18, r17]);
              r7 = r8;
              r6 = r4;
              r6 = r6[9];
              r6 = Reflect.apply(r7, r0, [r6]);
              r6 = r6.IS_ANDROID;
              if (r6) { block = 937; continue; }
              r7 = r8;
              r6 = r4;
              r6 = r6[15];
              r6 = Reflect.apply(r7, r0, [r6]);
              r7 = r6.updateLayoutAnimations;
              if (r5) { block = 873; continue; }
              r6 = r2.getComponentViewTag;
              r6 = Reflect.apply(r6, r2, []);
              block = 879; continue;
            case 873:
              handler = -1;
              r6 = r2.reanimatedID;
            case 879:
              handler = -1;
              r4 = r4[12];
              r4 = Reflect.apply(r8, r0, [r4]);
              r4 = r4.LayoutAnimationType;
              if (r5) { block = 905; continue; }
              r5 = r4.SHARED_ELEMENT_TRANSITION_PROGRESS;
              block = 911; continue;
            case 905:
              handler = -1;
              r5 = r4.SHARED_ELEMENT_TRANSITION_PROGRESS_NATIVE_ID;
            case 911:
              handler = -1;
              r4 = r1.getProgressAnimation;
              r22 = Reflect.apply(r4, r1, []);
              r25 = void 0;
              r24 = r6;
              r23 = r5;
              r21 = void 0;
              r20 = void 0;
              r4 = Reflect.apply(r7, r25, [r24, r23, r22, r21, r20]);
            case 937:
              handler = -1;
              r2._sharedTransition = r1;
              r2._sharedTransitionTag = r3;
              r1 = r1.fadeContentV;
              r2._sharedTransitionFadeContent = r1;
              return r0;
            case 963:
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

  // F7063 · getSnapshotBeforeUpdate
  function make7063(env) {
    return H.capture(function getSnapshotBeforeUpdate(arg1) {
      "use strict";
      const get__configureLayoutAnimation = this._configureLayoutAnimation;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_LayoutAnimationType = value4.LayoutAnimationType;
      const get_LAYOUT = get_LayoutAnimationType.LAYOUT;
      const get_props = this.props;
      const get_layout = get_props.layout;
      const get_layout2 = arg1.layout;
      Reflect.apply(get__configureLayoutAnimation, this, [get_LAYOUT, get_layout, get_layout2]);
      const get__configureLayoutAnimation2 = this._configureLayoutAnimation;
      const value5 = value2[12];
      const value6 = value(value5);
      const get_LayoutAnimationType2 = value6.LayoutAnimationType;
      const get_EXITING = get_LayoutAnimationType2.EXITING;
      const get_props2 = this.props;
      const get_exiting = get_props2.exiting;
      const get_exiting2 = arg1.exiting;
      Reflect.apply(get__configureLayoutAnimation2, this, [get_EXITING, get_exiting, get_exiting2]);
      const get__configureSharedTransition = this._configureSharedTransition;
      Reflect.apply(get__configureSharedTransition, this, []);
      return null;
    }, env);
  }

  // F7064 · render
  function make7064(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r4 = env;
            r7 = r6._PropsFilter;
            r5 = r7.filterNonAnimatedProps;
            r8 = Reflect.apply(r5, r7, [r6]);
            r10 = r4[0];
            r9 = r4[1];
            r5 = r9[9];
            r1 = void 0;
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.IS_JEST;
            if (!r5) { block = 75; continue; }
            r5 = r6.jestAnimatedStyle;
            r8.jestAnimatedStyle = r5;
            r5 = r6.jestAnimatedProps;
            r8.jestAnimatedProps = r5;
          case 75:
            r7 = r6.context;
            r2 = null;
            r3 = r7 == r2;
            r5 = void 0;
            if (r3) { block = 97; continue; }
            r5 = r7.current;
          case 97:
            r7 = r9[9];
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.IS_JEST;
            if (r7) { block = 169; continue; }
            if (!r5) { block = 134; continue; }
            r5 = r6._sharedTransitionTag;
            r7 = void 0;
            r12 = void 0;
            if (!r5) { block = 319; continue; }
          case 134:
            r13 = r6.reanimatedID;
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r11 = r5.concat;
            r5 = "";
            r12 = Reflect.apply(r11, r5, [r13]);
            r7 = void 0;
            block = 319; continue;
          case 169:
            r5 = r6.props;
            r11 = r5.style;
            if (!r11) { block = 280; continue; }
            r5 = r6.props;
            r15 = r5.style;
            r5 = r15;
            if (!r5) { block = 277; continue; }
            r13 = globalThis;
            r14 = H.globalValue("Array");
            r13 = r14.isArray;
            r13 = Reflect.apply(r13, r14, [r15]);
            if (r13) { block = 247; continue; }
            r3 = r15 == r2;
            r14 = void 0;
            if (r3) { block = 234; continue; }
            r14 = r15.viewDescriptors;
          case 234:
            r13 = r15;
            if (!r14) { block = 242; continue; }
            r13 = {};
          case 242:
            r5 = r13;
            block = 277; continue;
          case 247:
            r14 = r15.filter;
            r13 = make20829(r1);
            r15 = Reflect.apply(r14, r15, [r13]);
            r14 = r15.map;
            r13 = make20830(r4);
            r5 = Reflect.apply(r14, r15, [r13]);
          case 277:
            r11 = r5;
          case 280:
            r5 = {jestInlineStyle: null, jestAnimatedStyle: null, jestAnimatedProps: null};
            r5.jestInlineStyle = r11;
            r11 = r6.jestAnimatedStyle;
            r5.jestAnimatedStyle = r11;
            r11 = r6.jestAnimatedProps;
            r5.jestAnimatedProps = r11;
            r7 = r5;
            r12 = void 0;
          case 319:
            r5 = r6.ChildComponent;
            r11 = r5.displayName;
            r5 = "Text";
            if (!(r11 === r5)) { block = 403; continue; }
            r5 = r9[18];
            r5 = Reflect.apply(r10, r1, [r5]);
            r11 = r5.isSharedValue;
            r5 = r6.props;
            r5 = r5.children;
            r5 = Reflect.apply(r11, r1, [r5]);
            if (!r5) { block = 403; continue; }
            r5 = r9[14];
            r5 = Reflect.apply(r10, r1, [r5]);
            r11 = r5.normalizeTextProp;
            r5 = r8.children;
            r5 = Reflect.apply(r11, r1, [r5]);
            r8.children = r5;
          case 403:
            r5 = r6.ChildComponent;
            r11 = r5.displayName;
            r5 = "RadialGradient";
            if (r11 === r5) { block = 443; continue; }
            r5 = r6.ChildComponent;
            r11 = r5.displayName;
            r5 = "LinearGradient";
            if (!(r11 === r5)) { block = 484; continue; }
          case 443:
            r5 = r8.children;
            if (!(r5 === r1)) { block = 484; continue; }
            r5 = r4[4];
            r13 = r5.jsx;
            r5 = r4[2];
            r11 = r5.Fragment;
            r5 = {};
            r5 = Reflect.apply(r13, r1, [r11, r5]);
            r8.children = r5;
          case 484:
            r5 = r4[6];
            if (!r5) { block = 505; continue; }
            r5 = r6.state;
            r5 = r5.settledStyle;
            if (r5) { block = 569; continue; }
          case 505:
            r5 = r4[7];
            r5 = H.proto(r5);
            r11 = Reflect.get(r5, "render", r6);
            r5 = {};
            r18 = r5;
            r17 = r8;
            r13 = H.spread(r18, r17);
            r13 = r8.nativeID;
            if (!(r13 == r2)) { block = 546; continue; }
            r13 = r12;
          case 546:
            H.own(r5, "nativeID", r13);
            r18 = r5;
            r17 = r7;
            r13 = H.spread(r18, r17);
            r5 = Reflect.apply(r11, r6, [r5]);
            return r5;
          case 569:
            r4 = r4[7];
            r4 = H.proto(r4);
            r5 = Reflect.get(r4, "render", r6);
            r4 = {};
            r18 = r4;
            r17 = r8;
            r11 = H.spread(r18, r17);
            r11 = r8.nativeID;
            if (!(r11 == r2)) { block = 610; continue; }
            r11 = r12;
          case 610:
            H.own(r4, "nativeID", r11);
            r11 = r6.state;
            r17 = r11.settledProps;
            r18 = r4;
            r11 = H.spread(r18, r17);
            r9 = r9[14];
            r9 = Reflect.apply(r10, r1, [r9]);
            r9 = r9.flattenArray;
            r8 = r8.style;
            r17 = Reflect.apply(r9, r1, [r8]);
            r8 = [];
            r16 = 0;
            r18 = r8;
            r0 = H.append(r18, r17, r16);
            r9 = r6.state;
            r9 = r9.settledStyle;
            H.own(r8, r0, r9, true);
            H.own(r4, "style", r8);
            r18 = r4;
            r17 = r7;
            r7 = H.spread(r18, r17);
            r4 = Reflect.apply(r5, r6, [r4]);
            return r4;
        }
      }
    }, env);
  }

  // F20829
  function make20829(env) {
    return H.capture(function fn20829(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = "viewDescriptors";
        r1 = r2 in r3;
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F20830
  function make20830(env) {
    return H.capture(function fn20830(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r5]);
      if (!(r1)) {
        return r5;
      }
      r1 = r5;
      if (r1) {
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r5]);
        if (!(r2)) {
          r0 = null;
          r0 = r5 == r0;
          r3 = void 0;
          if (!(r0)) {
            r3 = r5.viewDescriptors;
          }
          r2 = r5;
          if (r3) {
            r2 = {};
          }
          r1 = r2;
        } else {
          r2 = env;
          r4 = r5.filter;
          r0 = void 0;
          r3 = make20829(r0);
          r4 = Reflect.apply(r4, r5, [r3]);
          r3 = r4.map;
          r2 = make20830(r2);
          r1 = Reflect.apply(r3, r4, [r2]);
        }
      }
      return r1;
    }, env);
  }

  // F20831 · _onReducedMotionChange
  function make20831(env) {
    return H.capture(function _onReducedMotionChange() {
      "use strict";
      const value = env[0];
      const get__configureSharedTransition = value._configureSharedTransition;
      return Reflect.apply(get__configureSharedTransition, value, []);
    }, env);
  }

  // F20832
  function make20832(env) {
    return H.capture(function fn20832(arg1) {
      "use strict";
      const value = {settledProps: null, settledStyle: null};
      const value2 = {};
      const get_settledProps = arg1.settledProps;
      H.spread(value2, get_settledProps);
      const value3 = env[0];
      H.spread(value2, value3);
      value.settledProps = value2;
      const value4 = {};
      const get_settledStyle = arg1.settledStyle;
      H.spread(value4, get_settledStyle);
      const value5 = env[1];
      H.spread(value4, value5);
      value.settledStyle = value4;
      return value;
    }, env);
  }

  // F20833 · isStyleAttached
  function make20833(env) {
    return H.capture(function isStyleAttached(arg1) {
      "use strict";
      const get_viewDescriptors = arg1.viewDescriptors;
      const get_has = get_viewDescriptors.has;
      const value = env[2];
      return Reflect.apply(get_has, get_viewDescriptors, [value]);
    }, env);
  }

  // F20834 · _loop
  function make20834(env) {
    return H.capture(function _loop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r5 = r1[0];
      r4 = r5.some;
      r3 = make30990(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r3 = r2.viewDescriptors;
        r2 = r3.remove;
        r1 = r1[2];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20835
  function make20835(env) {
    return H.capture(function fn20835(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r1 = arg1;
      r6 = r1.viewDescriptors;
      r5 = r6.add;
      r4 = {tag: null, shadowNodeWrapper: null};
      r3 = r2[2];
      r4.tag = r3;
      r3 = r2[3];
      r4.shadowNodeWrapper = r3;
      r3 = r1.styleUpdaterContainer;
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[9];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.IS_JEST;
      if (r3) {
        r3 = globalThis;
        r6 = H.globalValue("Object");
        r5 = r6.assign;
        r2 = r2[1];
        r4 = r2.value;
        r3 = r1.initial;
        r3 = r3.value;
        r3 = Reflect.apply(r5, r6, [r4, r3]);
        r1 = r1.jestAnimatedValues;
        r1.current = r2;
      }
      return r0;
    }, env);
  }

  // F30990
  function make30990(env) {
    return H.capture(function fn30990(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r1 = env;
            r1 = r1[0];
            if (!(r3 === r1)) { block = 62; continue; }
            r1 = env.p;
            r2 = r1[5];
            if (typeof r2 === "function") { block = 39; continue; }
            r6 = "Trying to call a non-function";
            r2 = H.invalid(r6);
          case 39:
            r5 = r3.viewDescriptors;
            r4 = r5.has;
            r2 = r1[2];
            r2 = Reflect.apply(r4, r5, [r2]);
            if (r2) { block = 66; continue; }
          case 62:
            r0 = false;
            return r0;
          case 66:
            r2 = r1[4];
            r1 = r2.delete;
            r1 = Reflect.apply(r1, r2, [r3]);
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  return make807(void 0);
};

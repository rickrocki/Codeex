// Metro 807 · AnimatedComponent
module.exports = function(H) {
  // F808
  function make808(env) {
    return H.capture(function module807(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r2 = exports;
      r4 = dependencies;
      r3[1] = r4;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r4[0];
      r1 = Reflect.apply(r5, r0, [r1]);
      r6 = r4[1];
      r6 = Reflect.apply(r5, r0, [r6]);
      r3[2] = r6;
      r4 = r4[2];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[3] = r4;
      r1 = r1.Component;
      r1 = H.derived(make7065(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "getComponentViewTag";
      r4 = make7066(r0);
      H.own(r6, r5, r4, false);
      r5 = "_onSetLocalRef";
      r4 = make7067(r0);
      H.own(r6, r5, r4, false);
      r5 = "_getViewInfo";
      r4 = make7068(r0);
      H.own(r6, r5, r4, false);
      r5 = "_resolveViewInfo";
      r4 = make7069(r3);
      H.own(r6, r5, r4, false);
      r5 = "_refreshComponentRef";
      r4 = make7070(r0);
      H.own(r6, r5, r4, false);
      r5 = "_updateComponentRef";
      r4 = make7071(r3);
      H.own(r6, r5, r4, false);
      r5 = "_detachHostBindings";
      r4 = make7072(r0);
      H.own(r6, r5, r4, false);
      r5 = "_attachHostBindings";
      r4 = make7073(r0);
      H.own(r6, r5, r4, false);
      r5 = "_createCSSManager";
      r4 = make7074(r3);
      H.own(r6, r5, r4, false);
      r5 = "_updateStyles";
      r4 = make7075(r3);
      H.own(r6, r5, r4, false);
      r5 = "componentDidMount";
      r4 = make7076(r3);
      H.own(r6, r5, r4, false);
      r5 = "componentWillUnmount";
      r4 = make7077(r3);
      H.own(r6, r5, r4, false);
      r5 = "shouldComponentUpdate";
      r4 = make7078(r0);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make7079(r3);
      H.own(r6, r5, r4, false);
      r3[4] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7065 · AnimatedComponent
  function make7065(env) {
    return H.capture(function AnimatedComponent(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[4];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg2], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const scope = H.scope(env);
      scope[0] = value4;
      const value5 = {};
      H.own(value4, "_cssStyle", value5);
      H.own(value4, "_componentRef", null);
      H.own(value4, "_rawComponentRef", null);
      H.own(value4, "_componentDOMRef", null);
      H.own(value4, "_willUnmount", false);
      const fn__setComponentRef = make20836(scope);
      H.own(value4, "_setComponentRef", fn__setComponentRef);
      const fn__resolveComponentRef = make20837(void 0);
      H.own(value4, "_resolveComponentRef", fn__resolveComponentRef);
      value4.ChildComponent = arg1;
      return value4;
    }, env);
  }

  // F7066 · getComponentViewTag
  function make7066(env) {
    return H.capture(function getComponentViewTag() {
      "use strict";
      const get__getViewInfo = this._getViewInfo;
      const value = Reflect.apply(get__getViewInfo, this, []);
      return value.viewTag;
    }, env);
  }

  // F7067 · _onSetLocalRef
  function make7067(env) {
    return H.capture(function _onSetLocalRef() {
      "use strict";
      return void 0;
    }, env);
  }

  // F7068 · _getViewInfo
  function make7068(env) {
    return H.capture(function _getViewInfo() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = this;
      r2 = r1._viewInfo;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = r1._resolveViewInfo;
        r2 = Reflect.apply(r2, r1, []);
        r1._viewInfo = r2;
        r2 = r1._viewInfo;
        return r2;
      }
      r1 = r1._viewInfo;
      return r1;
    }, env);
  }

  // F7069 · _resolveViewInfo
  function make7069(env) {
    return H.capture(function _resolveViewInfo() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = this;
      r3 = env;
      r8 = r3[0];
      r3 = r3[1];
      r4 = r3[3];
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.findHostInstance;
      r5 = Reflect.apply(r4, r1, [r7]);
      if (!(r5)) {
        r4 = globalThis;
        r9 = H.globalValue("Error");
        r6 = void 0;
        r11 = "[Reanimated] Cannot find host instance for this component. Maybe it renders nothing?";
        r12 = r6;
        r4 = Reflect.construct(r9, [r11]);
        r4 = H.isObject(r4) ? r4 : r6;
        throw r4;
      }
      r4 = r3[4];
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = r4.getViewInfo;
      r4 = Reflect.apply(r4, r1, [r5]);
      r6 = r4.viewTag;
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = -1;
      }
      r4 = r4.reactViewName;
      r3 = r3[5];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = r3.getShadowNodeWrapperFromRef;
      r5 = Reflect.apply(r3, r1, [r7, r5]);
      r3 = {viewTag: null, shadowNodeWrapper: null, reactViewName: null};
      r3.viewTag = r6;
      r3.shadowNodeWrapper = r5;
      r3.reactViewName = r4;
      return r3;
    }, env);
  }

  // F7070 · _refreshComponentRef
  function make7070(env) {
    return H.capture(function _refreshComponentRef() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r3 = r4._rawComponentRef;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.getAnimatableRef;
      }
      if (!(r2)) {
        return r0;
      }
      r2 = r4._resolveComponentRef;
      r3 = Reflect.apply(r2, r4, [r3]);
      r2 = r4._componentRef;
      if (!(r3 === r2)) {
        r2 = r4._updateComponentRef;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      return r0;
    }, env);
  }

  // F7071 · _updateComponentRef
  function make7071(env) {
    return H.capture(function _updateComponentRef(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r3 = r2._viewInfo;
      r1 = arg1;
      r2._componentRef = r1;
      r0 = void 0;
      if (!(r3 === r0)) {
        r1 = r2._resolveViewInfo;
        r1 = Reflect.apply(r1, r2, []);
        r5 = r1.viewTag;
        r4 = r3.viewTag;
        if (!(r5 === r4)) {
          r4 = r2._detachHostBindings;
          r4 = Reflect.apply(r4, r2, [r3]);
          r4 = r3.shadowNodeWrapper;
          if (r4) {
            r3 = env;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[7];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.markNodeAsRemovable;
            r3 = Reflect.apply(r3, r0, [r4]);
          }
          r2._viewInfo = r1;
          r3 = r2._CSSManager;
          if (r3) {
            r4 = r2._CSSManager;
            r3 = r4.unmountCleanup;
            r3 = Reflect.apply(r3, r4, []);
            r3 = r2._createCSSManager;
            r3 = Reflect.apply(r3, r2, []);
            r2._CSSManager = r3;
            r6 = r2._CSSManager;
            r5 = r6.update;
            r4 = r2._cssStyle;
            r3 = r2.props;
            r3 = Reflect.apply(r5, r6, [r4, r3]);
          }
          r3 = r2._attachHostBindings;
          r3 = Reflect.apply(r3, r2, []);
          return r0;
        }
        r2._viewInfo = r1;
        return r0;
      }
      return r0;
    }, env);
  }

  // F7072 · _detachHostBindings
  function make7072(env) {
    return H.capture(function _detachHostBindings(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F7073 · _attachHostBindings
  function make7073(env) {
    return H.capture(function _attachHostBindings() {
      "use strict";
      return void 0;
    }, env);
  }

  // F7074 · _createCSSManager
  function make7074(env) {
    return H.capture(function _createCSSManager() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r1 = env;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[8];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r4 = r1.CSSManager;
      r1 = r2._getViewInfo;
      r3 = Reflect.apply(r1, r2, []);
      r1 = r2.ChildComponent;
      r1 = r1.displayName;
      r0 = null;
      if (!(!(r1 == r0))) {
        r2 = r2.ChildComponent;
        r1 = r2.name;
      }
      r2 = void 0;
      r7 = r2;
      r6 = r3;
      r5 = r1;
      r1 = Reflect.construct(r4, [r6, r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      return r1;
    }, env);
  }

  // F7075 · _updateStyles
  function make7075(env) {
    return H.capture(function _updateStyles(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[2];
      r3 = r1.StyleSheet;
      r2 = r3.flatten;
      r1 = arg1;
      r1 = r1.style;
      r2 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = {};
      }
      r1 = this;
      r1._cssStyle = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7076 · componentDidMount
  function make7076(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = this;
      r5 = r3._updateStyles;
      r4 = r3.props;
      r4 = Reflect.apply(r5, r3, [r4]);
      r4 = r3._viewInfo;
      r1 = null;
      r2 = r4 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r4.viewTag;
      }
      r4 = r3._willUnmount;
      if (r4) {
        if (!(!(typeof r5 === "number"))) {
          r4 = env;
          r6 = r4[0];
          r4 = r4[1];
          r4 = r4[7];
          r4 = Reflect.apply(r6, r0, [r4]);
          r4 = r4.unmarkNodeAsRemovable;
          r4 = Reflect.apply(r4, r0, [r5]);
        }
      }
      r4 = r3._CSSManager;
      if (!(!(r4 == r1))) {
        r4 = r3._createCSSManager;
        r4 = Reflect.apply(r4, r3, []);
        r3._CSSManager = r4;
      }
      r7 = r3._CSSManager;
      if (!(r7 == r1)) {
        r6 = r7.update;
        r5 = r3._cssStyle;
        r4 = r3.props;
        r4 = Reflect.apply(r6, r7, [r5, r4]);
      }
      r1 = false;
      r3._willUnmount = r1;
      return r0;
    }, env);
  }

  // F7077 · componentWillUnmount
  function make7077(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r3 = r2._CSSManager;
      if (r3) {
        r4 = r2._CSSManager;
        r3 = r4.unmountCleanup;
        r3 = Reflect.apply(r3, r4, []);
      }
      r3 = r2._viewInfo;
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r3.shadowNodeWrapper;
      }
      if (r4) {
        r3 = env;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[7];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.markNodeAsRemovable;
        r3 = Reflect.apply(r3, r0, [r4]);
      }
      r1 = true;
      r2._willUnmount = r1;
      return r0;
    }, env);
  }

  // F7078 · shouldComponentUpdate
  function make7078(env) {
    return H.capture(function shouldComponentUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = this;
      r4 = arg1;
      r2 = r1._updateStyles;
      r2 = Reflect.apply(r2, r1, [r4]);
      r2 = r1._CSSManager;
      if (r2) {
        r3 = r1._CSSManager;
        r2 = r3.update;
        r1 = r1._cssStyle;
        r1 = Reflect.apply(r2, r3, [r1, r4]);
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F7079 · render
  function make7079(env) {
    return H.capture(function render(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = this;
      r2 = env;
      r8 = arg1;
      r4 = r5.ChildComponent;
      r3 = r2[3];
      r3 = r3.jsx;
      r6 = r2[0];
      r2 = r2[1];
      r2 = r2[9];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r7 = r2.filterCSSProps;
      r1 = null;
      if (!(!(r8 == r1))) {
        r8 = r5.props;
      }
      r6 = {collapsable: false};
      r2 = {};
      r9 = Reflect.apply(r7, r0, [r8]);
      r10 = r2;
      r7 = H.spread(r10, r9);
      r10 = r2;
      r9 = r6;
      r6 = H.spread(r10, r9);
      r5 = r5._setComponentRef;
      H.own(r2, "ref", r5);
      r2 = Reflect.apply(r3, r0, [r4, r2]);
      return r2;
    }, env);
  }

  // F20836 · _setComponentRef
  function make20836(env) {
    return H.capture(function _setComponentRef(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r2 = env;
      r3 = r2[0];
      r2 = r3.props;
      r5 = r2.forwardedRef;
      if (!(r4)) {
        r2 = r3._forwardedRefCleanup;
        if (!(r2)) {
          r2 = env.p;
          r6 = r2[0];
          r2 = r2[1];
          r2 = r2[6];
          r1 = void 0;
          r2 = Reflect.apply(r6, r1, [r2]);
          r2 = r2.assignRef;
          r0 = null;
          r2 = Reflect.apply(r2, r1, [r5, r0]);
        } else {
          r2 = r3._forwardedRefCleanup;
          r2 = Reflect.apply(r2, r3, []);
          r0 = void 0;
          r3._forwardedRefCleanup = r0;
        }
        r0 = void 0;
        return r0;
      }
      r2 = env.p;
      r6 = r2[0];
      r2 = r2[1];
      r2 = r2[6];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.assignRef;
      r2 = Reflect.apply(r2, r0, [r5, r4]);
      r3._forwardedRefCleanup = r2;
      r2 = r3._rawComponentRef;
      if (!(r4 === r2)) {
        r3._rawComponentRef = r4;
        r2 = r3._resolveComponentRef;
        r4 = Reflect.apply(r2, r3, [r4]);
        r2 = r3._componentRef;
        if (!(r4 === r2)) {
          r2 = r3._updateComponentRef;
          r2 = Reflect.apply(r2, r3, [r4]);
        }
      }
      r2 = r3._onSetLocalRef;
      r2 = Reflect.apply(r2, r3, []);
      return r0;
    }, env);
  }

  // F20837 · _resolveComponentRef
  function make20837(env) {
    return H.capture(function _resolveComponentRef(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!r1) { block = 15; continue; }
            r0 = r1.getAnimatableRef;
            if (r0) { block = 17; continue; }
          case 15:
            return r1;
          case 17:
            r0 = r1.getAnimatableRef;
            r0 = Reflect.apply(r0, r1, []);
            return r0;
        }
      }
    }, env);
  }

  return make808(void 0);
};

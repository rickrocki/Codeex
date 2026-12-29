// Metro 398 · KeyboardAvoidingView
module.exports = function(H) {
  // F399
  function make399(env) {
    return H.capture(function module398(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r2 = exports;
      r4 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[0] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[2];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[1] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[2] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[5];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[6];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[3] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[7];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[4] = r1;
      r1 = r4[8];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[9];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[5] = r1;
      r4 = r4[10];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[6] = r4;
      r1 = r1.Component;
      r1 = H.derived(make5370(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "_relativeKeyboardHeight";
      r4 = make5371(r3);
      H.own(r6, r5, r4, false);
      r5 = "componentDidUpdate";
      r4 = make5372(r0);
      H.own(r6, r5, r4, false);
      r5 = "componentDidMount";
      r4 = make5373(r3);
      H.own(r6, r5, r4, false);
      r5 = "componentWillUnmount";
      r4 = make5374(r0);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make5375(r3);
      H.own(r6, r5, r4, false);
      r3[7] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5370 · KeyboardAvoidingView
  function make5370(env) {
    return H.capture(function KeyboardAvoidingView(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[7];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const scope = H.scope(env);
      scope[0] = value4;
      H.own(value4, "_frame", null);
      H.own(value4, "_keyboardEvent", null);
      const value5 = [];
      H.own(value4, "_subscriptions", value5);
      H.own(value4, "_initialFrameHeight", 0);
      H.own(value4, "_bottom", 0);
      const fn__onKeyboardChange = make19854(scope);
      H.own(value4, "_onKeyboardChange", fn__onKeyboardChange);
      const fn__onKeyboardHide = make19855(scope);
      H.own(value4, "_onKeyboardHide", fn__onKeyboardHide);
      const scope2 = H.scope(null);
      scope2[0] = value4;
      const scope3 = H.scope(scope2);
      scope3[0] = void 0;
      const value6 = env[0];
      const get_default = value6.default;
      const value7 = make35931(scope3);
      const value8 = get_default(value7);
      scope3[0] = value8;
      const value9 = make35932(scope3);
      H.own(value4, "_onLayout", value9);
      const fn__setBottom = make19856(scope);
      H.own(value4, "_setBottom", fn__setBottom);
      const scope4 = H.scope(env);
      scope4[0] = value4;
      const get_default2 = value6.default;
      const value10 = make30562(scope4);
      const value11 = get_default2(value10);
      H.own(value4, "_updateBottomIfNecessary", value11);
      const value12 = {bottom: 0};
      value4.state = value12;
      const value13 = env[5];
      const get_createRef = value13.createRef;
      const value14 = get_createRef();
      value4.viewRef = value14;
      return value4;
    }, env);
  }

  // F5371 · _relativeKeyboardHeight
  function make5371(env) {
    return H.capture(function _relativeKeyboardHeight(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[0];
      const get_default = value.default;
      const value2 = make19857(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F5372 · componentDidUpdate
  function make5372(env) {
    return H.capture(function componentDidUpdate(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r1 = r3.props;
      r1 = r1.enabled;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = true;
      }
      if (r1) {
        r1 = arg2;
        r2 = r3._bottom;
        r1 = r1.bottom;
        if (!(r2 === r1)) {
          r2 = r3.setState;
          r1 = {bottom: null};
          r4 = r3._bottom;
          r1.bottom = r4;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5373 · componentDidMount
  function make5373(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = this;
      r2 = env;
      r4 = r2[4];
      r5 = r4.default;
      r2 = r5.isVisible;
      r2 = Reflect.apply(r2, r5, []);
      if (!(r2)) {
        r1 = null;
        r3._keyboardEvent = r1;
        r2 = r3._setBottom;
        r0 = 0;
        r2 = Reflect.apply(r2, r3, [r0]);
      }
      r7 = r4.default;
      r6 = r7.addListener;
      r5 = r3._onKeyboardHide;
      r2 = "keyboardDidHide";
      r5 = Reflect.apply(r6, r7, [r2, r5]);
      r2 = [];
      r2[0] = r5;
      r7 = r4.default;
      r6 = r7.addListener;
      r5 = r3._onKeyboardChange;
      r4 = "keyboardDidShow";
      r4 = Reflect.apply(r6, r7, [r4, r5]);
      r2[1] = r4;
      r3._subscriptions = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5374 · componentWillUnmount
  function make5374(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      const get__subscriptions = this._subscriptions;
      const get_forEach = get__subscriptions.forEach;
      const value = make19858(void 0);
      Reflect.apply(get_forEach, get__subscriptions, [value]);
      return void 0;
    }, env);
  }

  // F5375 · render
  function make5375(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r9 = this;
      r10 = r9.props;
      r5 = r10.behavior;
      r7 = r10.children;
      r19 = r10.contentContainerStyle;
      r4 = r10.enabled;
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = true;
      }
      r6 = r10.keyboardVerticalOffset;
      r13 = r10.style;
      r6 = r10.onLayout;
      r22 = {};
      r2 = null;
      r20 = Object.setPrototypeOf({behavior: 0, children: 0, contentContainerStyle: 0, enabled: 0, keyboardVerticalOffset: 0, style: 0, onLayout: 0}, r2);
      r21 = r10;
      r8 = H.spread(r22, r21, r20);
      r0 = 0;
      r3 = true;
      r6 = 0;
      if (!(!(r4 === r3))) {
        r4 = r9.state;
        r6 = r4.bottom;
      }
      r10 = env;
      r4 = "height";
      if (!(r4 === r5)) {
        r4 = "position";
        if (!(r4 === r5)) {
          r4 = "padding";
          if (!(r4 === r5)) {
            r4 = r10[6];
            r11 = r4.jsx;
            r4 = r10[3];
            r5 = r4.default;
            r4 = {ref: null, onLayout: null, style: null};
            r12 = r9.viewRef;
            r4.ref = r12;
            r12 = r9._onLayout;
            r4.onLayout = r12;
            r4.style = r13;
            r22 = r4;
            r21 = r8;
            r12 = H.spread(r22, r21);
            H.own(r4, "children", r7);
            r4 = Reflect.apply(r11, r1, [r5, r4]);
            return r4;
          }
          r4 = r10[6];
          r11 = r4.jsx;
          r4 = r10[3];
          r5 = r4.default;
          r4 = {ref: null, style: null, onLayout: null};
          r12 = r9.viewRef;
          r4.ref = r12;
          r12 = r10[2];
          r15 = r12.default;
          r14 = r15.compose;
          r12 = {paddingBottom: null};
          r12.paddingBottom = r6;
          r12 = Reflect.apply(r14, r15, [r13, r12]);
          r4.style = r12;
          r12 = r9._onLayout;
          r4.onLayout = r12;
          r22 = r4;
          r21 = r8;
          r12 = H.spread(r22, r21);
          H.own(r4, "children", r7);
          r4 = Reflect.apply(r11, r1, [r5, r4]);
          return r4;
        }
        r14 = r10[6];
        r11 = r14.jsx;
        r12 = r10[3];
        r5 = r12.default;
        r4 = {ref: null, style: null, onLayout: null};
        r15 = r9.viewRef;
        r4.ref = r15;
        r4.style = r13;
        r15 = r9._onLayout;
        r4.onLayout = r15;
        r22 = r4;
        r21 = r8;
        r15 = H.spread(r22, r21);
        r15 = r14.jsx;
        r14 = r12.default;
        r12 = {style: null, children: null};
        r16 = r10[2];
        r18 = r16.default;
        r17 = r18.compose;
        r16 = {bottom: null};
        r16.bottom = r6;
        r16 = Reflect.apply(r17, r18, [r19, r16]);
        r12.style = r16;
        r12.children = r7;
        r12 = Reflect.apply(r15, r1, [r14, r12]);
        H.own(r4, "children", r12);
        r4 = Reflect.apply(r11, r1, [r5, r4]);
        return r4;
      }
      r4 = r9._frame;
      r2 = r4 != r2;
      r12 = void 0;
      if (r2) {
        r4 = r9.state;
        r4 = r4.bottom;
        r2 = r4 > r0;
        r12 = void 0;
        if (r2) {
          r4 = {height: null, flex: 0};
          r5 = r9._initialFrameHeight;
          r5 = r5 - r6;
          r4.height = r5;
          r12 = r4;
        }
      }
      r4 = r10[6];
      r6 = r4.jsx;
      r4 = r10[3];
      r5 = r4.default;
      r4 = {ref: null, style: null, onLayout: null};
      r11 = r9.viewRef;
      r4.ref = r11;
      r10 = r10[2];
      r11 = r10.default;
      r10 = r11.compose;
      r10 = Reflect.apply(r10, r11, [r13, r12]);
      r4.style = r10;
      r9 = r9._onLayout;
      r4.onLayout = r9;
      r22 = r4;
      r21 = r8;
      r8 = H.spread(r22, r21);
      H.own(r4, "children", r7);
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F19854 · _onKeyboardChange
  function make19854(env) {
    return H.capture(function _onKeyboardChange(arg1) {
      "use strict";
      const value = env[0];
      value._keyboardEvent = arg1;
      const get__updateBottomIfNecessary = value._updateBottomIfNecessary;
      Reflect.apply(get__updateBottomIfNecessary, value, []);
      return void 0;
    }, env);
  }

  // F19855 · _onKeyboardHide
  function make19855(env) {
    return H.capture(function _onKeyboardHide(arg1) {
      "use strict";
      const value = env[0];
      value._keyboardEvent = null;
      const get__updateBottomIfNecessary = value._updateBottomIfNecessary;
      Reflect.apply(get__updateBottomIfNecessary, value, []);
      return void 0;
    }, env);
  }

  // F19856 · _setBottom
  function make19856(env) {
    return H.capture(function _setBottom(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      r1 = r3.props;
      r1 = r1.enabled;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = true;
      }
      r4 = arg1;
      r3._bottom = r4;
      if (r1) {
        r2 = r3.setState;
        r1 = {bottom: null};
        r1.bottom = r4;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19857
  function make19857(env) {
    return H.capture(function fn19857() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      return H.generator(make30563(scope));
    }, env);
  }

  // F19858
  function make19858(env) {
    return H.capture(function fn19858(arg1) {
      "use strict";
      const get_remove = arg1.remove;
      Reflect.apply(get_remove, arg1, []);
      return void 0;
    }, env);
  }

  // F30562
  function make30562(env) {
    return H.capture(function fn30562() {
      "use strict";
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make35933(scope));
    }, env);
  }

  // F30563 · ?anon_0_
  function make30563(env) {
    return H.capture(function fn30563() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 371; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 334; continue; }
              handler = 323;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 314; continue; }
              if (r3 === r4) { block = 295; continue; }
              r7 = env.p;
              r10 = r7[1];
              r5 = r10._frame;
              if (!r5) { block = 86; continue; }
              r7 = r7[0];
              if (r7) { block = 105; continue; }
            case 86:
              handler = 323;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r8 = {value: 0, done: true};
              return r8;
            case 105:
              handler = 323;
              r8 = r7.screenY;
              r7 = r10.props;
              r9 = r7.keyboardVerticalOffset;
              r1[0] = r9;
              r7 = null;
              if (!(r9 == r7)) { block = 138; continue; }
              r7 = 0;
              r1[0] = r7;
            case 138:
              handler = 323;
              r7 = r1[0];
              r7 = r8 - r7;
              r8 = r10.props;
              r9 = r8.behavior;
              r8 = "height";
              if (r9 === r8) { block = 223; continue; }
              r8 = globalThis;
              r12 = H.globalValue("Math");
              r11 = r12.max;
              r9 = r5.y;
              r8 = r5.height;
              r8 = r9 + r8;
              r9 = r8 - r7;
              r8 = 0;
              r9 = Reflect.apply(r11, r12, [r9, r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r8 = {value: null, done: true};
              r8.value = r9;
              return r8;
            case 223:
              handler = 323;
              r8 = globalThis;
              r9 = H.globalValue("Math");
              r8 = r9.max;
              r10 = r10.state;
              r11 = r10.bottom;
              r10 = r5.y;
              r10 = r11 + r10;
              r5 = r5.height;
              r5 = r10 + r5;
              r7 = r5 - r7;
              r5 = 0;
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 295:
              handler = 323;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 314:
              handler = 323;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 323:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 334:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 369; continue; }
              if (r3 === r4) { block = 357; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 357:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 369:
              handler = -1;
              throw r0;
            case 371:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35931
  function make35931(env) {
    return H.capture(function fn35931(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38054(scope));
    }, env);
  }

  // F35932
  function make35932(env) {
    return H.capture(function fn35932(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F35933 · ?anon_0_
  function make35933(env) {
    return H.capture(function fn35933() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 675; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 638; continue; }
              handler = 627;
              r2 = r4;
              r1[4] = r4;
              r5 = r1[3];
              r8 = 0;
              if (r8 === r5) { block = 420; continue; }
              r5 = 1;
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 392; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r5[2] = r0;
              r7 = r7[0];
              r7 = r7._bottom;
              r5 = r5[2];
              if (r7 === r5) { block = 373; continue; }
              r7 = r1[1];
              r5 = r1[2];
              r10 = r5[0];
              r9 = r10._setBottom;
              r7 = r7[2];
              r7 = Reflect.apply(r9, r10, [r7]);
              r5 = r5[0];
              r5 = r5.props;
              r7 = r5.enabled;
              r1[0] = r7;
              r5 = null;
              if (!(r7 == r5)) { block = 166; continue; }
              r5 = true;
              r1[0] = r5;
            case 166:
              handler = 627;
              r5 = r1[1];
              r7 = r1[0];
              r5[3] = r7;
              r7 = r5[3];
              if (!r7) { block = 354; continue; }
              r7 = r5[0];
              if (!r7) { block = 354; continue; }
              r7 = r5[1];
              if (!r7) { block = 354; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r7 = r7[1];
              r9 = r7.default;
              r7 = r9.configureNext;
              r5 = r5[0];
              r13 = 10;
              r5 = r5 > r13;
              r11 = r13;
              if (!r5) { block = 256; continue; }
              r5 = r1[1];
              r11 = r5[0];
            case 256:
              handler = 627;
              r5 = {duration: null, update: null};
              r10 = r1[1];
              r5.duration = r11;
              r10 = r10[0];
              r10 = r10 > r13;
              if (!r10) { block = 289; continue; }
              r10 = r1[1];
              r13 = r10[0];
            case 289:
              handler = 627;
              r10 = {duration: null, type: null};
              r11 = r1[1];
              r12 = r1[2];
              r10.duration = r13;
              r12 = r12.p;
              r12 = r12[1];
              r12 = r12.default;
              r12 = r12.Types;
              r11 = r11[1];
              r11 = r12[r11];
              if (r11) { block = 341; continue; }
              r11 = "keyboard";
            case 341:
              handler = 627;
              r10.type = r11;
              r5.update = r10;
              r5 = Reflect.apply(r7, r9, [r5]);
            case 354:
              handler = 627;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 373:
              handler = 627;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 392:
              handler = 627;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 411:
              handler = 627;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 420:
              handler = 627;
              r7 = 1;
              if (r3 === r7) { block = 618; continue; }
              if (r3 === r4) { block = 599; continue; }
              r5 = env.p;
              r1[2] = r5;
              r11 = H.scope(null);
              r1[1] = r11;
              r9 = void 0;
              r11[0] = r9;
              r11[1] = r9;
              r11[2] = r9;
              r11[3] = r9;
              r9 = r5[0];
              r10 = r9._keyboardEvent;
              r9 = null;
              if (r10 == r9) { block = 565; continue; }
              r9 = r5[0];
              r9 = r9._keyboardEvent;
              r10 = r9.duration;
              r11[0] = r10;
              r10 = r9.easing;
              r11[1] = r10;
              r11 = r9.endCoordinates;
              r10 = r5[0];
              r9 = r10._relativeKeyboardHeight;
              r9 = Reflect.apply(r9, r10, [r11]);
              r1[3] = r7;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 565:
              handler = 627;
              r7 = r5[0];
              r5 = r7._setBottom;
              r5 = Reflect.apply(r5, r7, [r8]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 599:
              handler = 627;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 618:
              handler = 627;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 627:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 638:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 673; continue; }
              if (r3 === r4) { block = 661; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 661:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 673:
              handler = -1;
              throw r0;
            case 675:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38054 · ?anon_0_
  function make38054(env) {
    return H.capture(function fn38054(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 446; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 409; continue; }
              handler = 398;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 98; continue; }
              r5 = 1;
              if (r3 === r5) { block = 89; continue; }
              if (!(r3 === r4)) { block = 250; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 89:
              handler = 398;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 98:
              handler = 398;
              r5 = 1;
              if (r3 === r5) { block = 389; continue; }
              if (r3 === r4) { block = 370; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r8 = r9.persist;
              r8 = Reflect.apply(r8, r9, []);
              r7 = r7.p;
              r8 = r7[0];
              r8 = r8._frame;
              r10 = r7[0];
              r9 = r9.nativeEvent;
              r9 = r9.layout;
              r10._frame = r9;
              r9 = r7[0];
              r9 = r9._initialFrameHeight;
              if (r9) { block = 223; continue; }
              r10 = r7[0];
              r9 = r7[0];
              r9 = r9._frame;
              r9 = r9.height;
              r10._initialFrameHeight = r9;
            case 223:
              handler = 398;
              if (!r8) { block = 329; continue; }
              r9 = r8.height;
              r8 = r7[0];
              r8 = r8._frame;
              r8 = r8.height;
              if (!(r9 === r8)) { block = 329; continue; }
            case 250:
              handler = 398;
              r8 = r1[2];
              r8 = r8.p;
              r8 = r8[0];
              r8 = r8.props;
              r8 = r8.onLayout;
              if (!r8) { block = 310; continue; }
              r8 = r1[1];
              r9 = r1[2];
              r9 = r9.p;
              r9 = r9[0];
              r10 = r9.props;
              r9 = r10.onLayout;
              r8 = r8[0];
              r8 = Reflect.apply(r9, r10, [r8]);
            case 310:
              handler = 398;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 329:
              handler = 398;
              r8 = r7[0];
              r7 = r8._updateBottomIfNecessary;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 370:
              handler = 398;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 389:
              handler = 398;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 398:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 409:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 444; continue; }
              if (r3 === r4) { block = 432; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 432:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 444:
              handler = -1;
              throw r0;
            case 446:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make399(void 0);
};

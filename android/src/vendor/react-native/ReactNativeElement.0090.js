// Metro 90 · ReactNativeElement
module.exports = function(H) {
  // F91
  function make91(env) {
    return H.capture(function module90(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r3 = exports;
      r6 = dependencies;
      r5[1] = r6;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r4 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r3, r4, r2]);
      r1 = void 0;
      r3.ReactNativeElement_public = r1;
      r3.default = r1;
      r2 = r6[0];
      r8 = Reflect.apply(r7, r1, [r2]);
      r4 = r8.default;
      r2 = r6[1];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r4, r8, [r2]);
      r5[2] = r2;
      r2 = r6[0];
      r8 = Reflect.apply(r7, r1, [r2]);
      r4 = r8.default;
      r2 = r6[2];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r4, r8, [r2]);
      r2 = r6[3];
      r8 = Reflect.apply(r7, r1, [r2]);
      r4 = r8.default;
      r2 = r6[4];
      r2 = Reflect.apply(r7, r1, [r2]);
      r4 = Reflect.apply(r4, r8, [r2]);
      r5[3] = r4;
      r2 = r6[3];
      r9 = Reflect.apply(r7, r1, [r2]);
      r8 = r9.default;
      r2 = r6[5];
      r2 = Reflect.apply(r7, r1, [r2]);
      r2 = Reflect.apply(r8, r9, [r2]);
      r5[4] = r2;
      r8 = r6[0];
      r10 = Reflect.apply(r7, r1, [r8]);
      r9 = r10.default;
      r8 = r6[6];
      r8 = Reflect.apply(r7, r1, [r8]);
      r8 = Reflect.apply(r9, r10, [r8]);
      r5[5] = r8;
      r8 = make3902(r1);
      r5[6] = r8;
      r5[7] = r1;
      r2 = r2.default;
      r2 = H.derived(make3903(r5), r2); r8 = r2.prototype;
      r10 = "offsetHeight";
      r9 = make3904(r5);
      H.accessors(r8, r10, r9, r1, false);
      r10 = "offsetLeft";
      r9 = make3905(r5);
      H.accessors(r8, r10, r9, r1, false);
      r10 = "offsetParent";
      r9 = make3906(r5);
      H.accessors(r8, r10, r9, r1, false);
      r10 = "offsetTop";
      r9 = make3907(r5);
      H.accessors(r8, r10, r9, r1, false);
      r10 = "offsetWidth";
      r9 = make3908(r5);
      H.accessors(r8, r10, r9, r1, false);
      r10 = "blur";
      r9 = make3909(r5);
      H.own(r8, r10, r9, false);
      r10 = "focus";
      r9 = make3910(r5);
      H.own(r8, r10, r9, false);
      r10 = "measure";
      r9 = make3911(r5);
      H.own(r8, r10, r9, false);
      r10 = "measureInWindow";
      r9 = make3912(r5);
      H.own(r8, r10, r9, false);
      r10 = "measureLayout";
      r9 = make3913(r5);
      H.own(r8, r10, r9, false);
      r10 = "setNativeProps";
      r9 = make3914(r5);
      H.own(r8, r10, r9, false);
      r6 = r6[10];
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r6.EVENT_TARGET_GET_DECLARATIVE_LISTENER_KEY;
      r7 = H.keyOf(r6);
      r6 = make3915(r5);
      r11 = 0;
      r13 = r6;
      r12 = r7;
      r9 = H.nameFunction(r13, r12, r11);
      H.own(r8, r7, r6, false);
      r5[7] = r2;
      r5[8] = r2;
      r5 = make19366(r5);
      r6 = r2.prototype;
      r5.prototype = r6;
      r3.default = r5;
      r5 = make3916(r1);
      r3.ReactNativeElement_public = r5;
      r3 = r2.prototype;
      r5.prototype = r3;
      r3 = r4.enableNativeEventTargetEventDispatching;
      r3 = Reflect.apply(r3, r4, []);
      if (r3) {
        r3 = r4.enableImperativeEvents;
        r3 = Reflect.apply(r3, r4, []);
        if (!(r3)) {
          r2 = r2.prototype;
          r2.addEventListener = r1;
          r2.removeEventListener = r1;
          r2.dispatchEvent = r1;
        }
      }
      return r1;
    }, env);
  }

  // F3902 · noop
  function make3902(env) {
    return H.capture(function noop() {
      return void 0;
    }, env);
  }

  // F3903 · ReactNativeElement
  function make3903(env) {
    return H.capture(function ReactNativeElement(arg1, arg2, arg3, arg4) {
      "use strict";
      const get_target = new.target;
      const value = env[8];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg3, arg4], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.__nativeTag = arg1;
      value4.__internalInstanceHandle = arg3;
      value4.__viewConfig = arg2;
      return value4;
    }, env);
  }

  // F3904 · get offsetHeight
  function make3904(env) {
    return H.capture(function fn3904() {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = env[4];
      const get_getBoundingClientRect = value.getBoundingClientRect;
      const value2 = {includeTransform: false};
      const value3 = get_getBoundingClientRect(this, value2);
      const get_height = value3.height;
      return Reflect.apply(get_round, global_Math, [get_height]);
    }, env);
  }

  // F3905 · get offsetLeft
  function make3905(env) {
    return H.capture(function fn3905() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[7];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[5];
      r3 = r2.default;
      r2 = r3.getOffset;
      r2 = Reflect.apply(r2, r3, [r4]);
      r3 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.round;
      r2 = r2[2];
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F3906 · get offsetParent
  function make3906(env) {
    return H.capture(function fn3906() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[0];
            r2 = r3[1];
            r5 = r2[7];
            r0 = void 0;
            r5 = Reflect.apply(r4, r0, [r5]);
            r6 = r5.getNativeElementReference;
            r5 = this;
            r6 = Reflect.apply(r6, r0, [r5]);
            r1 = null;
            if (r6 == r1) { block = 70; continue; }
            r3 = r3[5];
            r5 = r3.default;
            r3 = r5.getOffset;
            r3 = Reflect.apply(r3, r5, [r6]);
            r5 = r3[0];
            if (!(r5 == r1)) { block = 72; continue; }
          case 70:
            return r1;
          case 72:
            r3 = r3[0];
            r2 = r2[7];
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.getPublicInstanceFromInstanceHandle;
            r2 = Reflect.apply(r2, r0, [r3]);
            return r2;
        }
      }
    }, env);
  }

  // F3907 · get offsetTop
  function make3907(env) {
    return H.capture(function fn3907() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[7];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[5];
      r3 = r2.default;
      r2 = r3.getOffset;
      r2 = Reflect.apply(r2, r3, [r4]);
      r3 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.round;
      r2 = r2[1];
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F3908 · get offsetWidth
  function make3908(env) {
    return H.capture(function fn3908() {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = env[4];
      const get_getBoundingClientRect = value.getBoundingClientRect;
      const value2 = {includeTransform: false};
      const value3 = get_getBoundingClientRect(this, value2);
      const get_width = value3.width;
      return Reflect.apply(get_round, global_Math, [get_width]);
    }, env);
  }

  // F3909 · blur
  function make3909(env) {
    return H.capture(function blur() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r2 = env;
            r1 = r2[2];
            r5 = r1.default;
            r4 = r5.isTextInput;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 84; continue; }
            r5 = r2[3];
            r4 = r5.enableImperativeFocus;
            r4 = Reflect.apply(r4, r5, []);
            if (!r4) { block = 100; continue; }
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[8];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r2.Commands;
            r2 = r4.blur;
            r2 = Reflect.apply(r2, r4, [r3]);
            block = 100; continue;
          case 84:
            r2 = r1.default;
            r1 = r2.blurTextInput;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 100:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F3910 · focus
  function make3910(env) {
    return H.capture(function focus() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r2 = env;
            r1 = r2[2];
            r5 = r1.default;
            r4 = r5.isTextInput;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 84; continue; }
            r5 = r2[3];
            r4 = r5.enableImperativeFocus;
            r4 = Reflect.apply(r4, r5, []);
            if (!r4) { block = 100; continue; }
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[8];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r2.Commands;
            r2 = r4.focus;
            r2 = Reflect.apply(r2, r4, [r3]);
            block = 100; continue;
          case 84:
            r2 = r1.default;
            r1 = r2.focusTextInput;
            r1 = Reflect.apply(r1, r2, [r3]);
          case 100:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F3911 · measure
  function make3911(env) {
    return H.capture(function measure(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[7];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r5 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(r5 == r1)) {
        r4 = arg1;
        r2 = r2[5];
        r3 = r2.default;
        r2 = r3.measure;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
      }
      return r0;
    }, env);
  }

  // F3912 · measureInWindow
  function make3912(env) {
    return H.capture(function measureInWindow(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[7];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r5 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(r5 == r1)) {
        r4 = arg1;
        r2 = r2[5];
        r3 = r2.default;
        r2 = r3.measureInWindow;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
      }
      return r0;
    }, env);
  }

  // F3913 · measureLayout
  function make3913(env) {
    return H.capture(function measureLayout(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = env;
      r3 = arg1;
      r2 = r8[7];
      r1 = r3 instanceof r2;
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r6 = this;
      r4 = r8[0];
      r2 = r8[1];
      r5 = r2[7];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.getNativeElementReference;
      r7 = Reflect.apply(r5, r0, [r6]);
      r2 = r2[7];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.getNativeElementReference;
      r6 = Reflect.apply(r2, r0, [r3]);
      r1 = null;
      if (!(r7 == r1)) {
        if (!(r6 == r1)) {
          r5 = arg3;
          r2 = r8[5];
          r4 = r2.default;
          r3 = r4.measureLayout;
          if (!(!(r5 == r1))) {
            r5 = r8[6];
          }
          r2 = arg2;
          if (!(!(r2 == r1))) {
            r2 = r8[6];
          }
          r13 = r4;
          r12 = r7;
          r11 = r6;
          r10 = r5;
          r9 = r2;
          r2 = Reflect.apply(r3, r13, [r12, r11, r10, r9]);
        }
      }
      return r0;
    }, env);
  }

  // F3914 · setNativeProps
  function make3914(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = this;
      r2 = env;
      r6 = r2[0];
      r3 = r2[1];
      r5 = r3[9];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r8 = r5.create;
      r5 = r4.__viewConfig;
      r7 = r5.validAttributes;
      r5 = arg1;
      r5 = Reflect.apply(r8, r0, [r5, r7]);
      r3 = r3[7];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.getNativeElementReference;
      r4 = Reflect.apply(r3, r0, [r4]);
      r1 = null;
      if (!(r4 == r1)) {
        if (!(r5 == r1)) {
          r2 = r2[5];
          r3 = r2.default;
          r2 = r3.setNativeProps;
          r2 = Reflect.apply(r2, r3, [r4, r5]);
        }
      }
      return r0;
    }, env);
  }

  // F3915
  function make3915(env) {
    return H.capture(function fn3915(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r7 = r2[0];
      r5 = r2[1];
      r2 = r5[7];
      r0 = void 0;
      r2 = Reflect.apply(r7, r0, [r2]);
      r3 = r2.getCurrentProps;
      r2 = this;
      r3 = Reflect.apply(r3, r0, [r2]);
      r1 = null;
      if (!(r3 == r1)) {
        r4 = arg1;
        r6 = arg2;
        r2 = r5[11];
        r8 = Reflect.apply(r7, r0, [r2]);
        if (!(r6)) {
          r2 = r8.getBubbledPropName;
          r2 = Reflect.apply(r2, r0, [r4]);
        } else {
          r8 = r8.getCapturedPropName;
          r2 = Reflect.apply(r8, r0, [r4]);
        }
        if (!(!(r2 === r0))) {
          r5 = r5[12];
          r5 = Reflect.apply(r7, r0, [r5]);
          r5 = r5.getEventTypePropName;
          r4 = r4.type;
          r2 = Reflect.apply(r5, r0, [r4, r6]);
        }
        if (!(r2 == r1)) {
          r3 = r3[r2];
          r2 = null;
          if (!(!(typeof r3 === "function"))) {
            r2 = r3;
          }
          return r2;
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F3916 · HTMLElement
  function make3916(env) {
    return H.capture(function HTMLElement() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'HTMLElement': Nodes cannot be imperatively created in React Native"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F19366 · ReactNativeElement
  function make19366(env) {
    return H.capture(function ReactNativeElement(arg1, arg2, arg3, arg4) {
      const value = H.thisArg(this);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[7];
      const value5 = value2(value4);
      const get_setOwnerDocument = value5.setOwnerDocument;
      get_setOwnerDocument(value, arg4);
      const value6 = value3[7];
      const value7 = value2(value6);
      const get_setInstanceHandle = value7.setInstanceHandle;
      get_setInstanceHandle(value, arg3);
      value.__nativeTag = arg1;
      value.__internalInstanceHandle = arg3;
      value.__viewConfig = arg2;
      return void 0;
    }, env);
  }

  return make91(void 0);
};

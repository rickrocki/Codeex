// Metro 303 · AnimatedEvent
module.exports = function(H) {
  // F304
  function make304(env) {
    return H.capture(function module303(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r4 = make4905(r3);
      r3[6] = r4;
      r5 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r9, [r2, r7, r5]);
      r0 = void 0;
      r2.AnimatedEvent = r0;
      r2.attachNativeEventImpl = r4;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[2] = r4;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[2];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[3] = r4;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[3];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[4] = r4;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[5] = r1;
      r1 = make4906(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "__addListener";
      r4 = make4907(r0);
      H.own(r5, r6, r4, false);
      r6 = "__removeListener";
      r4 = make4908(r0);
      H.own(r5, r6, r4, false);
      r6 = "__attach";
      r4 = make4909(r3);
      H.own(r5, r6, r4, false);
      r6 = "__detach";
      r4 = make4910(r3);
      H.own(r5, r6, r4, false);
      r4 = "__getHandler";
      r3 = make4911(r3);
      H.own(r5, r4, r3, false);
      r2.AnimatedEvent = r1;
      return r0;
    }, env);
  }

  // F4905 · attachNativeEventImpl
  function make4905(env) {
    return H.capture(function attachNativeEventImpl(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r9 = H.scope(env);
            r10 = arg2;
            r9[0] = r10;
            r12 = arg4;
            r9[1] = r12;
            r11 = [];
            r9[2] = r11;
            r18 = make19642(r9);
            r9[3] = r18;
            r10 = arg3;
            r10 = r10[0];
            r7 = null;
            r6 = r10 != r7;
            r14 = null;
            if (!r6) { block = 96; continue; }
            r13 = r8[3];
            r13 = r13.default;
            r6 = r10 instanceof r13;
            r14 = null;
            if (r6) { block = 96; continue; }
            r13 = r8[4];
            r13 = r13.default;
            r6 = r10 instanceof r13;
            r14 = null;
            if (r6) { block = 96; continue; }
            r14 = r10.nativeEvent;
          case 96:
            r10 = r8[5];
            r13 = r10.default;
            r5 = r14 != r7;
            r10 = "Native driven events only support animated values contained inside `nativeEvent`.";
            r6 = void 0;
            r10 = Reflect.apply(r13, r6, [r5, r10]);
            r13 = [];
            r15 = r8[3];
            r10 = r15.default;
            r5 = r14 instanceof r10;
            if (r5) { block = 812; continue; }
            r10 = r8[4];
            r16 = r10.default;
            r5 = r14 instanceof r16;
            if (r5) { block = 408; continue; }
            if (!(typeof r14 === "object")) { block = 857; continue; }
            r20 = r14;
            r17 = "x";
            r0 = 0;
            r16 = "y";
            r21 = H.keys(r20); r3 = 0; r4 = r21 && r21.length;
            if (r21 === void 0) { block = 857; continue; }
          case 197:
            r19 = r21[r3++];
            if (r19 === void 0) { block = 857; continue; }
            r23 = r19;
            r25 = r14[r23];
            r22 = r13.concat;
            r24 = Reflect.apply(r22, r13, [r23]);
            r22 = r8[3];
            r22 = r22.default;
            r5 = r25 instanceof r22;
            if (r5) { block = 358; continue; }
            r22 = r8[4];
            r22 = r22.default;
            r5 = r25 instanceof r22;
            if (r5) { block = 311; continue; }
            if (!(typeof r25 === "object")) { block = 197; continue; }
            r23 = r25;
            r26 = H.keys(r23); r1 = 0; r2 = r26 && r26.length;
            if (r26 === void 0) { block = 197; continue; }
          case 277:
            r22 = r26[r1++];
            if (r22 === void 0) { block = 197; continue; }
            r29 = r22;
            r28 = r25[r29];
            r27 = r24.concat;
            r27 = Reflect.apply(r27, r24, [r29]);
            r5 = Reflect.apply(r18, r0, [r28, r27]);
            block = 277; continue;
          case 311:
            r23 = r25.x;
            r22 = r24.concat;
            r22 = Reflect.apply(r22, r24, [r17]);
            r5 = Reflect.apply(r18, r0, [r23, r22]);
            r23 = r25.y;
            r22 = r24.concat;
            r22 = Reflect.apply(r22, r24, [r16]);
            r5 = Reflect.apply(r18, r0, [r23, r22]);
            block = 197; continue;
          case 358:
            r22 = r25.__makeNative;
            r22 = Reflect.apply(r22, r25, [r12]);
            r23 = r11.push;
            r22 = {nativeEventPath: null, animatedValueTag: null};
            r22.nativeEventPath = r24;
            r24 = r25.__getNativeTag;
            r24 = Reflect.apply(r24, r25, []);
            r22.animatedValueTag = r24;
            r22 = Reflect.apply(r23, r11, [r22]);
            block = 197; continue;
          case 408:
            r17 = r14.x;
            r16 = r13.concat;
            r20 = "x";
            r16 = Reflect.apply(r16, r13, [r20]);
            r15 = r15.default;
            r5 = r17 instanceof r15;
            if (r5) { block = 559; continue; }
            r10 = r10.default;
            r5 = r17 instanceof r10;
            if (r5) { block = 509; continue; }
            if (!(typeof r17 === "object")) { block = 604; continue; }
            r15 = r17;
            r0 = 0;
            r19 = H.keys(r15); r3 = 0; r4 = r19 && r19.length;
            if (r19 === void 0) { block = 604; continue; }
          case 475:
            r10 = r19[r3++];
            if (r10 === void 0) { block = 604; continue; }
            r23 = r10;
            r22 = r17[r23];
            r21 = r16.concat;
            r21 = Reflect.apply(r21, r16, [r23]);
            r5 = Reflect.apply(r18, r0, [r22, r21]);
            block = 475; continue;
          case 509:
            r15 = r17.x;
            r10 = r16.concat;
            r10 = Reflect.apply(r10, r16, [r20]);
            r0 = 0;
            r5 = Reflect.apply(r18, r0, [r15, r10]);
            r15 = r17.y;
            r19 = r16.concat;
            r10 = "y";
            r10 = Reflect.apply(r19, r16, [r10]);
            r5 = Reflect.apply(r18, r0, [r15, r10]);
            block = 604; continue;
          case 559:
            r10 = r17.__makeNative;
            r10 = Reflect.apply(r10, r17, [r12]);
            r15 = r11.push;
            r10 = {nativeEventPath: null, animatedValueTag: null};
            r10.nativeEventPath = r16;
            r16 = r17.__getNativeTag;
            r16 = Reflect.apply(r16, r17, []);
            r10.animatedValueTag = r16;
            r10 = Reflect.apply(r15, r11, [r10]);
          case 604:
            r17 = r14.y;
            r10 = r13.concat;
            r19 = "y";
            r16 = Reflect.apply(r10, r13, [r19]);
            r10 = r8[3];
            r10 = r10.default;
            r5 = r17 instanceof r10;
            if (r5) { block = 765; continue; }
            r10 = r8[4];
            r10 = r10.default;
            r5 = r17 instanceof r10;
            if (r5) { block = 719; continue; }
            if (!(typeof r17 === "object")) { block = 857; continue; }
            r15 = r17;
            r0 = 0;
            r21 = H.keys(r15); r3 = 0; r4 = r21 && r21.length;
            if (r21 === void 0) { block = 857; continue; }
          case 682:
            r10 = r21[r3++];
            if (r10 === void 0) { block = 857; continue; }
            r24 = r10;
            r23 = r17[r24];
            r22 = r16.concat;
            r22 = Reflect.apply(r22, r16, [r24]);
            r5 = Reflect.apply(r18, r0, [r23, r22]);
            block = 682; continue;
          case 719:
            r15 = r17.x;
            r10 = r16.concat;
            r10 = Reflect.apply(r10, r16, [r20]);
            r0 = 0;
            r5 = Reflect.apply(r18, r0, [r15, r10]);
            r15 = r17.y;
            r10 = r16.concat;
            r10 = Reflect.apply(r10, r16, [r19]);
            r5 = Reflect.apply(r18, r0, [r15, r10]);
            block = 857; continue;
          case 765:
            r10 = r17.__makeNative;
            r10 = Reflect.apply(r10, r17, [r12]);
            r15 = r11.push;
            r10 = {nativeEventPath: null, animatedValueTag: null};
            r10.nativeEventPath = r16;
            r16 = r17.__getNativeTag;
            r16 = Reflect.apply(r16, r17, []);
            r10.animatedValueTag = r16;
            r10 = Reflect.apply(r15, r11, [r10]);
            block = 857; continue;
          case 812:
            r10 = r14.__makeNative;
            r10 = Reflect.apply(r10, r14, [r12]);
            r12 = r11.push;
            r10 = {nativeEventPath: null, animatedValueTag: null};
            r10.nativeEventPath = r13;
            r13 = r14.__getNativeTag;
            r13 = Reflect.apply(r13, r14, []);
            r10.animatedValueTag = r13;
            r10 = Reflect.apply(r12, r11, [r10]);
          case 857:
            r10 = arg1;
            r12 = r8[0];
            r8 = r8[1];
            r8 = r8[5];
            r8 = Reflect.apply(r12, r6, [r8]);
            r8 = r8.findNodeHandle;
            r8 = Reflect.apply(r8, r6, [r10]);
            r9[4] = r8;
            if (r8 == r7) { block = 911; continue; }
            r10 = r11.forEach;
            r8 = make19643(r9);
            r8 = Reflect.apply(r10, r11, [r8]);
          case 911:
            r8 = {detach: null};
            r9 = make19644(r9);
            r8.detach = r9;
            return r8;
        }
      }
    }, env);
  }

  // F4906 · AnimatedEvent
  function make4906(env) {
    return H.capture(function AnimatedEvent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r2 = H.scope(null);
      r2[0] = r1;
      r3 = [];
      H.own(r1, "_listeners", r3);
      r2 = make19645(r2);
      H.own(r1, "_callListeners", r2);
      r2 = arg2;
      r3 = arg1;
      r1._argMapping = r3;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = {useNativeDriver: false};
      }
      r3 = r2.listener;
      if (r3) {
        r4 = r1.__addListener;
        r3 = r2.listener;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r3 = env;
      r1._attachedEvent = r0;
      r3 = r3[2];
      r4 = r3.default;
      r3 = r4.shouldUseNativeDriver;
      r3 = Reflect.apply(r3, r4, [r2]);
      r1.__isNative = r3;
      r2 = r2.platformConfig;
      r1.__platformConfig = r2;
      return r1;
    }, env);
  }

  // F4907 · __addListener
  function make4907(env) {
    return H.capture(function __addListener(arg1) {
      "use strict";
      const get__listeners = this._listeners;
      const get_push = get__listeners.push;
      Reflect.apply(get_push, get__listeners, [arg1]);
      return void 0;
    }, env);
  }

  // F4908 · __removeListener
  function make4908(env) {
    return H.capture(function __removeListener(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get__listeners = this._listeners;
      const get_filter = get__listeners.filter;
      const value = make19646(scope);
      const value2 = Reflect.apply(get_filter, get__listeners, [value]);
      this._listeners = value2;
      return void 0;
    }, env);
  }

  // F4909 · __attach
  function make4909(env) {
    return H.capture(function __attach(arg1, arg2) {
      "use strict";
      const value = env[5];
      const get_default = value.default;
      const get___isNative = this.__isNative;
      get_default(get___isNative, "Only native driven events need to be attached.");
      const value2 = env[6];
      const get__argMapping = this._argMapping;
      const get___platformConfig = this.__platformConfig;
      const value3 = value2(arg1, arg2, get__argMapping, get___platformConfig);
      this._attachedEvent = value3;
      return void 0;
    }, env);
  }

  // F4910 · __detach
  function make4910(env) {
    return H.capture(function __detach(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = this;
      r2 = env;
      r2 = r2[5];
      r4 = r2.default;
      r3 = r1.__isNative;
      r2 = "Only native driven events need to be detached.";
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      r2 = r1._attachedEvent;
      if (r2) {
        r2 = r1._attachedEvent;
        r1 = r2.detach;
        r1 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F4911 · __getHandler
  function make4911(env) {
    return H.capture(function __getHandler() {
      "use strict";
      var r0, r1, r2;
      r0 = this;
      r1 = H.scope(env);
      r1[0] = r0;
      r2 = r0.__isNative;
      if (!(r2)) {
        r1 = make19647(r1);
        return r1;
      }
      r0 = r0._callListeners;
      return r0;
    }, env);
  }

  // F19642 · traverse
  function make19642(env) {
    return H.capture(function traverse(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = arg1;
            r7 = arg2;
            r5 = env.p;
            r6 = r5[3];
            r6 = r6.default;
            r3 = r8 instanceof r6;
            if (r3) { block = 170; continue; }
            r5 = r5[4];
            r5 = r5.default;
            r3 = r8 instanceof r5;
            if (r3) { block = 112; continue; }
            if (!(typeof r8 === "object")) { block = 223; continue; }
            r6 = r8;
            r0 = 0;
            r9 = H.keys(r6); r1 = 0; r2 = r9 && r9.length;
            if (r9 === void 0) { block = 223; continue; }
          case 71:
            r5 = r9[r1++];
            if (r5 === void 0) { block = 223; continue; }
            r13 = r5;
            r12 = r4[3];
            r11 = r8[r13];
            r10 = r7.concat;
            r10 = Reflect.apply(r10, r7, [r13]);
            r3 = Reflect.apply(r12, r0, [r11, r10]);
            block = 71; continue;
          case 112:
            r9 = r4[3];
            r6 = r8.x;
            r10 = r7.concat;
            r5 = "x";
            r5 = Reflect.apply(r10, r7, [r5]);
            r0 = 0;
            r3 = Reflect.apply(r9, r0, [r6, r5]);
            r6 = r8.y;
            r10 = r7.concat;
            r5 = "y";
            r5 = Reflect.apply(r10, r7, [r5]);
            r3 = Reflect.apply(r9, r0, [r6, r5]);
            block = 223; continue;
          case 170:
            r6 = r8.__makeNative;
            r5 = r4[1];
            r5 = Reflect.apply(r6, r8, [r5]);
            r6 = r4[2];
            r5 = r6.push;
            r4 = {nativeEventPath: null, animatedValueTag: null};
            r4.nativeEventPath = r7;
            r7 = r8.__getNativeTag;
            r7 = Reflect.apply(r7, r8, []);
            r4.animatedValueTag = r7;
            r4 = Reflect.apply(r5, r6, [r4]);
          case 223:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F19643
  function make19643(env) {
    return H.capture(function fn19643(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const get_API = get_default.API;
      const get_addAnimatedEventToView = get_API.addAnimatedEventToView;
      const value2 = env[4];
      const value3 = env[0];
      Reflect.apply(get_addAnimatedEventToView, get_API, [value2, value3, arg1]);
      return void 0;
    }, env);
  }

  // F19644 · detach
  function make19644(env) {
    return H.capture(function detach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[4];
      r0 = null;
      if (!(r2 == r0)) {
        r3 = r1[2];
        r2 = r3.forEach;
        r1 = make30509(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19645 · _callListeners
  function make19645(env) {
    return H.capture(function _callListeners() {
      "use strict";
      const scope = H.scope(null);
      const value = H.rest(arguments, 0);
      scope[0] = value;
      const value2 = env[0];
      const get__listeners = value2._listeners;
      const get_forEach = get__listeners.forEach;
      const value3 = make30510(scope);
      Reflect.apply(get_forEach, get__listeners, [value3]);
      return void 0;
    }, env);
  }

  // F19646
  function make19646(env) {
    return H.capture(function fn19646(arg1) {
      "use strict";
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F19647
  function make19647(env) {
    return H.capture(function fn19647() {
      "use strict";
      const get_p = env.p;
      const scope = H.scope(get_p);
      const value = H.rest(arguments, 0);
      scope[0] = value;
      scope[1] = make30511(scope);
      const value2 = env[0];
      const get__argMapping = value2._argMapping;
      const get_forEach = get__argMapping.forEach;
      const value3 = make30512(scope);
      Reflect.apply(get_forEach, get__argMapping, [value3]);
      const get__callListeners = value2._callListeners;
      const value4 = [];
      H.append(value4, value, 0);
      Reflect.apply(get__callListeners, value2, value4);
      return void 0;
    }, env);
  }

  // F30509
  function make30509(env) {
    return H.capture(function fn30509(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const get_API = get_default.API;
      const get_removeAnimatedEventFromView = get_API.removeAnimatedEventFromView;
      const value2 = env[4];
      const value3 = env[0];
      const get_animatedValueTag = arg1.animatedValueTag;
      Reflect.apply(get_removeAnimatedEventFromView, get_API, [value2, value3, get_animatedValueTag]);
      return void 0;
    }, env);
  }

  // F30510
  function make30510(env) {
    return H.capture(function fn30510(arg1) {
      "use strict";
      const value = env[0];
      const value2 = [];
      H.append(value2, value, 0);
      return Reflect.apply(arg1, void 0, value2);
    }, env);
  }

  // F30511 · traverse
  function make30511(env) {
    return H.capture(function traverse(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = arg2;
            r7 = env.p;
            r4 = r7[3];
            r4 = r4.default;
            r3 = r6 instanceof r4;
            if (r3) { block = 145; continue; }
            r4 = env;
            r7 = r7[4];
            r7 = r7.default;
            r3 = r6 instanceof r7;
            if (r3) { block = 97; continue; }
            if (!(typeof r6 === "object")) { block = 164; continue; }
            r8 = r6;
            r0 = 0;
            r9 = H.keys(r8); r1 = 0; r2 = r9 && r9.length;
            if (r9 === void 0) { block = 164; continue; }
          case 65:
            r7 = r9[r1++];
            if (r7 === void 0) { block = 164; continue; }
            r10 = r7;
            r12 = r4[1];
            r11 = r6[r10];
            r10 = r5[r10];
            r3 = Reflect.apply(r12, r0, [r11, r10]);
            block = 65; continue;
          case 97:
            if (!(typeof r5 === "object")) { block = 164; continue; }
            r8 = r4[1];
            r7 = r6.x;
            r4 = r5.x;
            r0 = 0;
            r3 = Reflect.apply(r8, r0, [r7, r4]);
            r7 = r6.y;
            r4 = r5.y;
            r3 = Reflect.apply(r8, r0, [r7, r4]);
            block = 164; continue;
          case 145:
            if (!(typeof r5 === "number")) { block = 164; continue; }
            r4 = r6.setValue;
            r4 = Reflect.apply(r4, r6, [r5]);
          case 164:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F30512
  function make30512(env) {
    return H.capture(function fn30512(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = arg1;
            r9 = r6[0];
            r7 = arg2;
            r7 = r9[r7];
            r11 = env.p;
            r13 = r11[3];
            r9 = r13.default;
            r5 = r8 instanceof r9;
            if (r5) { block = 587; continue; }
            r9 = r11[4];
            r10 = r9.default;
            r5 = r8 instanceof r10;
            if (r5) { block = 261; continue; }
            if (!(typeof r8 === "object")) { block = 606; continue; }
            r12 = r8;
            r0 = 0;
            r14 = H.keys(r12); r3 = 0; r4 = r14 && r14.length;
            if (r14 === void 0) { block = 606; continue; }
          case 82:
            r10 = r14[r3++];
            if (r10 === void 0) { block = 606; continue; }
            r15 = r10;
            r17 = r8[r15];
            r16 = r7[r15];
            r15 = r11[3];
            r15 = r15.default;
            r5 = r17 instanceof r15;
            if (r5) { block = 237; continue; }
            r15 = r11[4];
            r15 = r15.default;
            r5 = r17 instanceof r15;
            if (r5) { block = 188; continue; }
            if (!(typeof r17 === "object")) { block = 82; continue; }
            r18 = r17;
            r19 = H.keys(r18); r1 = 0; r2 = r19 && r19.length;
            if (r19 === void 0) { block = 82; continue; }
          case 156:
            r15 = r19[r1++];
            if (r15 === void 0) { block = 82; continue; }
            r20 = r15;
            r22 = r6[1];
            r21 = r17[r20];
            r20 = r16[r20];
            r5 = Reflect.apply(r22, r0, [r21, r20]);
            block = 156; continue;
          case 188:
            if (!(typeof r16 === "object")) { block = 82; continue; }
            r19 = r6[1];
            r18 = r17.x;
            r15 = r16.x;
            r5 = Reflect.apply(r19, r0, [r18, r15]);
            r18 = r17.y;
            r15 = r16.y;
            r5 = Reflect.apply(r19, r0, [r18, r15]);
            block = 82; continue;
          case 237:
            if (!(typeof r16 === "number")) { block = 82; continue; }
            r15 = r17.setValue;
            r15 = Reflect.apply(r15, r17, [r16]);
            block = 82; continue;
          case 261:
            if (!(typeof r7 === "object")) { block = 606; continue; }
            r12 = r8.x;
            r10 = r7.x;
            r13 = r13.default;
            r5 = r12 instanceof r13;
            if (r5) { block = 404; continue; }
            r9 = r9.default;
            r5 = r12 instanceof r9;
            if (r5) { block = 356; continue; }
            if (!(typeof r12 === "object")) { block = 423; continue; }
            r13 = r12;
            r0 = 0;
            r14 = H.keys(r13); r3 = 0; r4 = r14 && r14.length;
            if (r14 === void 0) { block = 423; continue; }
          case 324:
            r9 = r14[r3++];
            if (r9 === void 0) { block = 423; continue; }
            r15 = r9;
            r17 = r6[1];
            r16 = r12[r15];
            r15 = r10[r15];
            r5 = Reflect.apply(r17, r0, [r16, r15]);
            block = 324; continue;
          case 356:
            if (!(typeof r10 === "object")) { block = 423; continue; }
            r14 = r6[1];
            r13 = r12.x;
            r9 = r10.x;
            r0 = 0;
            r5 = Reflect.apply(r14, r0, [r13, r9]);
            r13 = r12.y;
            r9 = r10.y;
            r5 = Reflect.apply(r14, r0, [r13, r9]);
            block = 423; continue;
          case 404:
            if (!(typeof r10 === "number")) { block = 423; continue; }
            r9 = r12.setValue;
            r9 = Reflect.apply(r9, r12, [r10]);
          case 423:
            r10 = r8.y;
            r9 = r7.y;
            r12 = r11[3];
            r12 = r12.default;
            r5 = r10 instanceof r12;
            if (r5) { block = 566; continue; }
            r11 = r11[4];
            r11 = r11.default;
            r5 = r10 instanceof r11;
            if (r5) { block = 518; continue; }
            if (!(typeof r10 === "object")) { block = 606; continue; }
            r12 = r10;
            r0 = 0;
            r13 = H.keys(r12); r3 = 0; r4 = r13 && r13.length;
            if (r13 === void 0) { block = 606; continue; }
          case 486:
            r11 = r13[r3++];
            if (r11 === void 0) { block = 606; continue; }
            r14 = r11;
            r16 = r6[1];
            r15 = r10[r14];
            r14 = r9[r14];
            r5 = Reflect.apply(r16, r0, [r15, r14]);
            block = 486; continue;
          case 518:
            if (!(typeof r9 === "object")) { block = 606; continue; }
            r12 = r6[1];
            r11 = r10.x;
            r6 = r9.x;
            r0 = 0;
            r5 = Reflect.apply(r12, r0, [r11, r6]);
            r11 = r10.y;
            r6 = r9.y;
            r5 = Reflect.apply(r12, r0, [r11, r6]);
            block = 606; continue;
          case 566:
            if (!(typeof r9 === "number")) { block = 606; continue; }
            r6 = r10.setValue;
            r6 = Reflect.apply(r6, r10, [r9]);
            block = 606; continue;
          case 587:
            if (!(typeof r7 === "number")) { block = 606; continue; }
            r6 = r8.setValue;
            r6 = Reflect.apply(r6, r8, [r7]);
          case 606:
            r5 = void 0;
            return r5;
        }
      }
    }, env);
  }

  return make304(void 0);
};

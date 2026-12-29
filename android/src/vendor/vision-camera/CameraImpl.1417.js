// Metro 1417 · CameraImpl
module.exports = function(H) {
  // F1418
  function make1418(env) {
    return H.capture(function module1417(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.Camera = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const get_default3 = value7.default;
      const get_memo = get_default3.memo;
      const fn_CameraImpl = make10005(scope);
      const value9 = Reflect.apply(get_memo, get_default3, [fn_CameraImpl]);
      exports.Camera = value9;
      return void 0;
    }, env);
  }

  // F10005 · CameraImpl
  function make10005(env) {
    return H.capture(function CameraImpl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r14 = r7.implementationMode;
            r13 = r7.resizeMode;
            r12 = r7.onPreviewStarted;
            r9 = r7.onPreviewStopped;
            r18 = r7.outputs;
            r1 = void 0;
            if (!(r18 === r1)) { block = 43; continue; }
            r18 = [];
          case 43:
            r16 = r7.enableNativeZoomGesture;
            if (!(r16 === r1)) { block = 55; continue; }
            r16 = false;
          case 55:
            r11 = r7.enableNativeTapToFocusGesture;
            if (!(r11 === r1)) { block = 67; continue; }
            r11 = false;
          case 67:
            r3 = env;
            r4 = H.scope(env);
            r19 = r7.ref;
            r23 = {};
            r2 = null;
            r21 = Object.setPrototypeOf({implementationMode: 0, resizeMode: 0, onPreviewStarted: 0, onPreviewStopped: 0, outputs: 0, enableNativeZoomGesture: 0, enableNativeTapToFocusGesture: 0, ref: 0}, r2);
            r22 = r7;
            r15 = H.spread(r23, r22, r21);
            r4[0] = r1;
            r4[1] = r1;
            r10 = r3[0];
            r8 = r3[1];
            r5 = r8[5];
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.usePreviewOutput;
            r6 = Reflect.apply(r5, r1, []);
            r5 = r8[6];
            r5 = Reflect.apply(r10, r1, [r5]);
            r7 = r5.useCamera;
            r5 = {};
            r23 = r5;
            r22 = r15;
            r17 = H.spread(r23, r22);
            r17 = [];
            r17[0] = r6;
            r21 = 1;
            r23 = r17;
            r22 = r18;
            r0 = H.append(r23, r22, r21);
            H.own(r5, "outputs", r17);
            r17 = Reflect.apply(r7, r1, [r5]);
            r4[0] = r17;
            r5 = r3[3];
            r7 = r5.useRef;
            r7 = Reflect.apply(r7, r1, [r2]);
            r4[1] = r7;
            r20 = r5.useMemo;
            r18 = [];
            r7 = make22449(r4);
            r7 = Reflect.apply(r20, r1, [r7, r18]);
            r18 = r5.useImperativeHandle;
            r5 = [];
            r5[0] = r17;
            r4 = make22450(r4);
            r4 = Reflect.apply(r18, r1, [r19, r4, r5]);
            if (!r16) { block = 278; continue; }
            r4 = r15.zoom;
            if (!(r4 == r2)) { block = 444; continue; }
          case 278:
            r4 = r8[8];
            r4 = Reflect.apply(r10, r1, [r4]);
            r5 = r4.useGestureControllers;
            r4 = {controller: null, enableNativeZoomGesture: null, enableNativeTapToFocusGesture: null};
            r4.controller = r17;
            r4.enableNativeZoomGesture = r16;
            r4.enableNativeTapToFocusGesture = r11;
            r11 = Reflect.apply(r5, r1, [r4]);
            r3 = r3[4];
            r5 = r3.jsx;
            r3 = r8[9];
            r3 = Reflect.apply(r10, r1, [r3]);
            r4 = r3.NativePreviewView;
            r3 = {};
            r23 = r3;
            r22 = r15;
            r15 = H.spread(r23, r22);
            H.own(r3, "implementationMode", r14);
            H.own(r3, "resizeMode", r13);
            H.own(r3, "gestureControllers", r11);
            r11 = r8[7];
            r11 = Reflect.apply(r10, r1, [r11]);
            r11 = r11.callback;
            r11 = Reflect.apply(r11, r1, [r12]);
            H.own(r3, "onPreviewStarted", r11);
            r8 = r8[7];
            r8 = Reflect.apply(r10, r1, [r8]);
            r8 = r8.callback;
            r8 = Reflect.apply(r8, r1, [r9]);
            H.own(r3, "onPreviewStopped", r8);
            H.own(r3, "hybridRef", r7);
            H.own(r3, "previewOutput", r6);
            r3 = Reflect.apply(r5, r1, [r4, r3]);
            return r3;
          case 444:
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r4 = void 0;
            r23 = "`zoom` must not be set if `enableNativeZoomGesture` is enabled!";
            r24 = r4;
            r3 = Reflect.construct(r5, [r23]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
        }
      }
    }, env);
  }

  // F22449
  function make22449(env) {
    return H.capture(function fn22449() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_callback = value4.callback;
      const value5 = make31623(env);
      return get_callback(value5);
    }, env);
  }

  // F22450
  function make22450(env) {
    return H.capture(function fn22450() {
      const value = {startZoomAnimation: null, cancelZoomAnimation: null, focusTo: null, resetFocus: null, createMeteringPoint: null, takeSnapshot: null, convertCameraPointToViewPoint: null, convertViewPointToCameraPoint: null, convertScannedObjectCoordinatesToViewCoordinates: null};
      value.startZoomAnimation = make31624(env);
      value.cancelZoomAnimation = make31625(env);
      value.focusTo = make31626(env);
      value.resetFocus = make31627(env);
      value.createMeteringPoint = make31628(env);
      value.takeSnapshot = make31629(env);
      value.convertCameraPointToViewPoint = make31630(env);
      value.convertViewPointToCameraPoint = make31631(env);
      value.convertScannedObjectCoordinatesToViewCoordinates = make31632(env);
      const fn_getcontroller = make31633(env);
      H.accessors(value, "controller", fn_getcontroller, void 0, true);
      const fn_getpreview = make31634(env);
      H.accessors(value, "preview", fn_getpreview, void 0, true);
      return value;
    }, env);
  }

  // F31623
  function make31623(env) {
    return H.capture(function fn31623(arg1) {
      const value = env[1];
      value.current = arg1;
      return void 0;
    }, env);
  }

  // F31624 · startZoomAnimation
  function make31624(env) {
    return H.capture(function startZoomAnimation(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = r1[0];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = arg1;
        r2 = arg2;
        r1 = r4.startZoomAnimation;
        r1 = Reflect.apply(r1, r4, [r3, r2]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r6 = "Camera is not yet ready!";
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31625 · cancelZoomAnimation
  function make31625(env) {
    return H.capture(function cancelZoomAnimation() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.cancelZoomAnimation;
        r1 = Reflect.apply(r1, r2, []);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "Camera is not yet ready!";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31626 · focusTo
  function make31626(env) {
    return H.capture(function focusTo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env.p;
      r2 = r2[2];
      r4 = r2.default;
      r2 = env;
      r2 = make36444(r2);
      r2 = Reflect.apply(r4, r0, [r2]);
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

  // F31627 · resetFocus
  function make31627(env) {
    return H.capture(function resetFocus() {
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make36445(env);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F31628 · createMeteringPoint
  function make31628(env) {
    return H.capture(function createMeteringPoint(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r1 = r1[1];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r5 = arg1;
        r4 = arg2;
        r3 = arg3;
        r2 = r1.current;
        r1 = r2.createMeteringPoint;
        r1 = Reflect.apply(r1, r2, [r5, r4, r3]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r8 = "Camera Preview is not yet ready!";
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31629 · takeSnapshot
  function make31629(env) {
    return H.capture(function takeSnapshot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[1];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = r1.current;
        r1 = r2.takeSnapshot;
        r1 = Reflect.apply(r1, r2, []);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "Camera Preview is not yet ready!";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31630 · convertCameraPointToViewPoint
  function make31630(env) {
    return H.capture(function convertCameraPointToViewPoint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[1];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = arg1;
        r2 = r1.current;
        r1 = r2.convertCameraPointToViewPoint;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "Camera Preview is not yet ready!";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31631 · convertViewPointToCameraPoint
  function make31631(env) {
    return H.capture(function convertViewPointToCameraPoint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[1];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = arg1;
        r2 = r1.current;
        r1 = r2.convertViewPointToCameraPoint;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "Camera Preview is not yet ready!";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31632 · convertScannedObjectCoordinatesToViewCoordinates
  function make31632(env) {
    return H.capture(function convertScannedObjectCoordinatesToViewCoordinates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[1];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = arg1;
        r2 = r1.current;
        r1 = r2.convertScannedObjectCoordinatesToViewCoordinates;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r4 = "Camera Preview is not yet ready!";
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31633 · get controller
  function make31633(env) {
    return H.capture(function fn31633() {
      return env[0];
    }, env);
  }

  // F31634 · get preview
  function make31634(env) {
    return H.capture(function fn31634() {
      var r0, r1;
      r1 = env;
      r1 = r1[1];
      r1 = r1.current;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = void 0;
      }
      return r1;
    }, env);
  }

  // F36444
  function make36444(env) {
    return H.capture(function fn36444(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make38227(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F36445
  function make36445(env) {
    return H.capture(function fn36445() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make38228(scope));
    }, env);
  }

  // F38227 · ?anon_0_
  function make38227(env) {
    return H.capture(function fn38227(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 520; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 483; continue; }
              handler = 472;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 361; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 472;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 472;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 472;
              if (r3 === r5) { block = 352; continue; }
              if (r3 === r4) { block = 333; continue; }
              r7 = r1[3];
              r7 = r7[0];
              r8 = null;
              if (r7 == r8) { block = 302; continue; }
              r7 = r1[3];
              r7 = r7[1];
              r7 = r7.current;
              if (r7 == r8) { block = 271; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[1];
              r12 = r9.current;
              r11 = r12.createMeteringPoint;
              r9 = r7[0];
              r10 = r9.x;
              r9 = r7[0];
              r9 = r9.y;
              r9 = Reflect.apply(r11, r12, [r10, r9]);
              r7[2] = r9;
              r10 = r8[0];
              r9 = r10.focusTo;
              r8 = r7[2];
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 271:
              handler = 472;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r14 = "Camera Preview is not yet ready!";
              r15 = r7;
              r5 = Reflect.construct(r8, [r14]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 302:
              handler = 472;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r14 = "Camera is not yet ready!";
              r15 = r7;
              r5 = Reflect.construct(r8, [r14]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 333:
              handler = 472;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 352:
              handler = 472;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 361:
              handler = 472;
              r5 = 1;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 444; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 413; continue; }
              r9 = {};
            case 413:
              handler = 472;
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 444:
              handler = 472;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 463:
              handler = 472;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 472:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 483:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 506; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 506:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 518:
              handler = -1;
              throw r0;
            case 520:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38228 · ?anon_0_
  function make38228(env) {
    return H.capture(function fn38228() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 282; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 245; continue; }
              handler = 234;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 234;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 234;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 234;
              r5 = 1;
              if (r3 === r5) { block = 225; continue; }
              if (r3 === r4) { block = 206; continue; }
              r7 = env.p;
              r8 = r7[0];
              r7 = null;
              if (r8 == r7) { block = 175; continue; }
              r7 = r8.resetFocus;
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 175:
              handler = 234;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r9 = "Camera is not yet ready!";
              r10 = r7;
              r5 = Reflect.construct(r8, [r9]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 206:
              handler = 234;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 225:
              handler = 234;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 234:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 245:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 268; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 268:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 280:
              handler = -1;
              throw r0;
            case 282:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1418(void 0);
};

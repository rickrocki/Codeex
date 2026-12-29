// Metro 1337 · useFrameOutput
module.exports = function(H) {
  // F1338
  function make1338(env) {
    return H.capture(function module1337(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useFrameOutput = make9993(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9993 · useFrameOutput
  function make9993(env) {
    return H.capture(function useFrameOutput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env;
      r5 = arg1;
      r8 = r5.targetResolution;
      r0 = void 0;
      if (!(!(r8 === r0))) {
        r3 = r4[0];
        r2 = r4[1];
        r2 = r2[1];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.CommonResolutions;
        r8 = r2.HD_16_9;
      }
      r13 = r5.pixelFormat;
      if (!(!(r13 === r0))) {
        r13 = "native";
      }
      r3 = H.scope(env);
      r3[0] = r13;
      r12 = r5.dropFramesWhileBusy;
      if (!(!(r12 === r0))) {
        r12 = true;
      }
      r3[1] = r12;
      r11 = r5.enableCameraMatrixDelivery;
      if (!(!(r11 === r0))) {
        r11 = false;
      }
      r3[2] = r11;
      r10 = r5.enablePhysicalBufferRotation;
      if (!(!(r10 === r0))) {
        r10 = false;
      }
      r3[3] = r10;
      r9 = r5.enablePreviewSizedOutputBuffers;
      if (!(!(r9 === r0))) {
        r9 = false;
      }
      r3[4] = r9;
      r2 = r5.allowDeferredStart;
      if (!(!(r2 === r0))) {
        r2 = true;
      }
      r3[5] = r2;
      r6 = r5.onFrame;
      r3[6] = r6;
      r7 = r5.onFrameDropped;
      r3[7] = r0;
      r3[8] = r0;
      r3[9] = r0;
      r3[10] = r0;
      r14 = r4[0];
      r5 = r4[1];
      r5 = r5[2];
      r5 = Reflect.apply(r14, r0, [r5]);
      r5 = r5.useMemoizedSize;
      r14 = Reflect.apply(r5, r0, [r8]);
      r3[7] = r14;
      r4 = r4[2];
      r8 = r4.useMemo;
      r5 = [];
      r5[0] = r14;
      r5[1] = r13;
      r5[2] = r12;
      r5[3] = r11;
      r5[4] = r10;
      r5[5] = r9;
      r5[6] = r2;
      r2 = make22438(r3);
      r2 = Reflect.apply(r8, r0, [r2, r5]);
      r3[8] = r2;
      r5 = r4.useRef;
      r5 = Reflect.apply(r5, r0, [r7]);
      r3[9] = r5;
      r5.current = r7;
      r8 = r4.useEffect;
      r7 = [];
      r7[0] = r2;
      r5 = make22439(r3);
      r5 = Reflect.apply(r8, r0, [r5, r7]);
      r8 = r4.useMemo;
      r5 = r2.thread;
      r7 = [];
      r7[0] = r5;
      r5 = make22440(r3);
      r7 = Reflect.apply(r8, r0, [r5, r7]);
      r3[10] = r7;
      r5 = r4.useEffect;
      r4 = [];
      r4[0] = r7;
      r4[1] = r2;
      r4[2] = r6;
      r3 = make22441(r3);
      r3 = Reflect.apply(r5, r0, [r3, r4]);
      return r2;
    }, env);
  }

  // F22438
  function make22438(env) {
    return H.capture(function fn22438() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_createFrameOutput = get_VisionCamera.createFrameOutput;
      const value5 = {targetResolution: null, pixelFormat: null, enablePhysicalBufferRotation: null, enableCameraMatrixDelivery: null, enablePreviewSizedOutputBuffers: null, allowDeferredStart: null, dropFramesWhileBusy: null};
      const value6 = env[7];
      value5.targetResolution = value6;
      const value7 = env[0];
      value5.pixelFormat = value7;
      const value8 = env[3];
      value5.enablePhysicalBufferRotation = value8;
      const value9 = env[2];
      value5.enableCameraMatrixDelivery = value9;
      const value10 = env[4];
      value5.enablePreviewSizedOutputBuffers = value10;
      const value11 = env[5];
      value5.allowDeferredStart = value11;
      const value12 = env[1];
      value5.dropFramesWhileBusy = value12;
      return Reflect.apply(get_createFrameOutput, get_VisionCamera, [value5]);
    }, env);
  }

  // F22439
  function make22439(env) {
    return H.capture(function fn22439() {
      const value = env[8];
      const get_setOnFrameDroppedCallback = value.setOnFrameDroppedCallback;
      const value2 = make31620(env);
      Reflect.apply(get_setOnFrameDroppedCallback, value, [value2]);
      return void 0;
    }, env);
  }

  // F22440
  function make22440(env) {
    return H.capture(function fn22440() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_VisionCameraWorkletsProxy = value4.VisionCameraWorkletsProxy;
      const get_createRuntimeForThread = get_VisionCameraWorkletsProxy.createRuntimeForThread;
      const value5 = env[8];
      const get_thread = value5.thread;
      return Reflect.apply(get_createRuntimeForThread, get_VisionCameraWorkletsProxy, [get_thread]);
    }, env);
  }

  // F22441
  function make22441(env) {
    return H.capture(function fn22441() {
      const value = env[10];
      const get_setOnFrameCallback = value.setOnFrameCallback;
      const value2 = env[8];
      const value3 = env[6];
      Reflect.apply(get_setOnFrameCallback, value, [value2, value3]);
      return void 0;
    }, env);
  }

  // F31620
  function make31620(env) {
    return H.capture(function fn31620(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[9];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1338(void 0);
};

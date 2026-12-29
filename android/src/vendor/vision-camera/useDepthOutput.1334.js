// Metro 1334 · useDepthOutput
module.exports = function(H) {
  // F1335
  function make1335(env) {
    return H.capture(function module1334(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDepthOutput = make9991(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F9991 · useDepthOutput
  function make9991(env) {
    return H.capture(function useDepthOutput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r2 = arg1;
      r8 = r2.targetResolution;
      r0 = void 0;
      if (!(!(r8 === r0))) {
        r5 = r4[0];
        r3 = r4[1];
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.CommonResolutions;
        r8 = r3.VGA_16_9;
      }
      r10 = r2.enableFiltering;
      if (!(!(r10 === r0))) {
        r10 = true;
      }
      r3 = H.scope(env);
      r3[0] = r10;
      r6 = r2.onDepth;
      r3[1] = r6;
      r7 = r2.onDepthFrameDropped;
      r9 = r2.dropFramesWhileBusy;
      if (!(!(r9 === r0))) {
        r9 = true;
      }
      r3[2] = r9;
      r2 = r2.allowDeferredStart;
      if (!(!(r2 === r0))) {
        r2 = true;
      }
      r3[3] = r2;
      r3[4] = r0;
      r3[5] = r0;
      r3[6] = r0;
      r3[7] = r0;
      r11 = r4[0];
      r5 = r4[1];
      r5 = r5[2];
      r5 = Reflect.apply(r11, r0, [r5]);
      r5 = r5.useMemoizedSize;
      r11 = Reflect.apply(r5, r0, [r8]);
      r3[4] = r11;
      r4 = r4[2];
      r8 = r4.useMemo;
      r5 = [];
      r5[0] = r11;
      r5[1] = r10;
      r5[2] = r9;
      r5[3] = r2;
      r2 = make22433(r3);
      r2 = Reflect.apply(r8, r0, [r2, r5]);
      r3[5] = r2;
      r5 = r4.useRef;
      r5 = Reflect.apply(r5, r0, [r7]);
      r3[6] = r5;
      r5.current = r7;
      r8 = r4.useEffect;
      r7 = [];
      r7[0] = r2;
      r5 = make22434(r3);
      r5 = Reflect.apply(r8, r0, [r5, r7]);
      r8 = r4.useMemo;
      r5 = r2.thread;
      r7 = [];
      r7[0] = r5;
      r5 = make22435(r3);
      r7 = Reflect.apply(r8, r0, [r5, r7]);
      r3[7] = r7;
      r5 = r4.useEffect;
      r4 = [];
      r4[0] = r7;
      r4[1] = r2;
      r4[2] = r6;
      r3 = make22436(r3);
      r3 = Reflect.apply(r5, r0, [r3, r4]);
      return r2;
    }, env);
  }

  // F22433
  function make22433(env) {
    return H.capture(function fn22433() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_createDepthFrameOutput = get_VisionCamera.createDepthFrameOutput;
      const value5 = {targetResolution: null, enableFiltering: null, enablePhysicalBufferRotation: false, dropFramesWhileBusy: null, allowDeferredStart: null};
      const value6 = env[4];
      value5.targetResolution = value6;
      const value7 = env[0];
      value5.enableFiltering = value7;
      const value8 = env[2];
      value5.dropFramesWhileBusy = value8;
      const value9 = env[3];
      value5.allowDeferredStart = value9;
      return Reflect.apply(get_createDepthFrameOutput, get_VisionCamera, [value5]);
    }, env);
  }

  // F22434
  function make22434(env) {
    return H.capture(function fn22434() {
      const value = env[5];
      const get_setOnDepthFrameDroppedCallback = value.setOnDepthFrameDroppedCallback;
      const value2 = make31619(env);
      Reflect.apply(get_setOnDepthFrameDroppedCallback, value, [value2]);
      return void 0;
    }, env);
  }

  // F22435
  function make22435(env) {
    return H.capture(function fn22435() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_VisionCameraWorkletsProxy = value4.VisionCameraWorkletsProxy;
      const get_createRuntimeForThread = get_VisionCameraWorkletsProxy.createRuntimeForThread;
      const value5 = env[5];
      const get_thread = value5.thread;
      return Reflect.apply(get_createRuntimeForThread, get_VisionCameraWorkletsProxy, [get_thread]);
    }, env);
  }

  // F22436
  function make22436(env) {
    return H.capture(function fn22436() {
      const value = env[7];
      const get_setOnDepthFrameCallback = value.setOnDepthFrameCallback;
      const value2 = env[5];
      const value3 = env[1];
      Reflect.apply(get_setOnDepthFrameCallback, value, [value2, value3]);
      return void 0;
    }, env);
  }

  // F31619
  function make31619(env) {
    return H.capture(function fn31619(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[6];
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

  return make1335(void 0);
};

// Metro 1343 · useVideoOutput
module.exports = function(H) {
  // F1344
  function make1344(env) {
    return H.capture(function module1343(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useVideoOutput = make10002(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F10002 · useVideoOutput
  function make10002(env) {
    return H.capture(function useVideoOutput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = {};
      }
      r2 = env;
      r5 = r3.targetResolution;
      if (!(!(r5 === r0))) {
        r4 = r2[0];
        r1 = r2[1];
        r1 = r1[1];
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = r1.CommonResolutions;
        r5 = r1.FHD_16_9;
      }
      r1 = H.scope(env);
      r7 = r3.targetBitRate;
      r1[0] = r7;
      r8 = r3.enablePersistentRecorder;
      r1[1] = r8;
      r6 = r3.enableAudio;
      r1[2] = r6;
      r4 = r3.fileType;
      r1[3] = r4;
      r1[4] = r0;
      r9 = r2[0];
      r3 = r2[1];
      r3 = r3[2];
      r3 = Reflect.apply(r9, r0, [r3]);
      r3 = r3.useMemoizedSize;
      r5 = Reflect.apply(r3, r0, [r5]);
      r1[4] = r5;
      r2 = r2[2];
      r3 = r2.useMemo;
      r2 = [];
      r2[0] = r8;
      r2[1] = r7;
      r2[2] = r6;
      r2[3] = r5;
      r2[4] = r4;
      r1 = make22448(r1);
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F22448
  function make22448(env) {
    return H.capture(function fn22448() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_createVideoOutput = get_VisionCamera.createVideoOutput;
      const value5 = {targetResolution: null, targetBitRate: null, enablePersistentRecorder: null, enableAudio: null, fileType: null};
      const value6 = env[4];
      value5.targetResolution = value6;
      const value7 = env[0];
      value5.targetBitRate = value7;
      const value8 = env[1];
      value5.enablePersistentRecorder = value8;
      const value9 = env[2];
      value5.enableAudio = value9;
      const value10 = env[3];
      value5.fileType = value10;
      return Reflect.apply(get_createVideoOutput, get_VisionCamera, [value5]);
    }, env);
  }

  return make1344(void 0);
};

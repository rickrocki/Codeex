// Metro 1341 · usePhotoOutput
module.exports = function(H) {
  // F1342
  function make1342(env) {
    return H.capture(function module1341(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.usePhotoOutput = make10000(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F10000 · usePhotoOutput
  function make10000(env) {
    return H.capture(function usePhotoOutput() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = {};
      }
      r3 = env;
      r11 = r4.targetResolution;
      if (!(!(r11 === r1))) {
        r5 = r3[0];
        r2 = r3[1];
        r2 = r2[1];
        r2 = Reflect.apply(r5, r1, [r2]);
        r2 = r2.CommonResolutions;
        r11 = r2.UHD_4_3;
      }
      r8 = r4.containerFormat;
      if (!(!(r8 === r1))) {
        r8 = "native";
      }
      r2 = H.scope(env);
      r2[0] = r8;
      r7 = r4.quality;
      if (!(!(r7 === r1))) {
        r7 = 0.9;
      }
      r2[1] = r7;
      r6 = r4.qualityPrioritization;
      if (!(!(r6 === r1))) {
        r6 = "balanced";
      }
      r2[2] = r6;
      r5 = r4.previewImageTargetSize;
      if (!(!(r5 === r1))) {
        r5 = void 0;
      }
      r2[3] = r1;
      r2[4] = r1;
      r10 = r3[0];
      r4 = r3[1];
      r9 = r4[2];
      r9 = Reflect.apply(r10, r1, [r9]);
      r9 = r9.useMemoizedSize;
      r9 = Reflect.apply(r9, r1, [r11]);
      r2[3] = r9;
      r4 = r4[2];
      r4 = Reflect.apply(r10, r1, [r4]);
      r4 = r4.useMemoizedSize;
      r5 = Reflect.apply(r4, r1, [r5]);
      r2[4] = r5;
      r3 = r3[2];
      r4 = r3.useMemo;
      r3 = [];
      r3[0] = r9;
      r3[1] = r8;
      r3[2] = r7;
      r3[3] = r6;
      r3[4] = r5;
      r2 = make22446(r2);
      r2 = Reflect.apply(r4, r1, [r2, r3]);
      return r2;
    }, env);
  }

  // F22446
  function make22446(env) {
    return H.capture(function fn22446() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_createPhotoOutput = get_VisionCamera.createPhotoOutput;
      const value5 = {targetResolution: null, containerFormat: null, quality: null, qualityPrioritization: null, previewImageTargetSize: null};
      const value6 = env[3];
      value5.targetResolution = value6;
      const value7 = env[0];
      value5.containerFormat = value7;
      const value8 = env[1];
      value5.quality = value8;
      const value9 = env[2];
      value5.qualityPrioritization = value9;
      const value10 = env[4];
      value5.previewImageTargetSize = value10;
      return Reflect.apply(get_createPhotoOutput, get_VisionCamera, [value5]);
    }, env);
  }

  return make1342(void 0);
};

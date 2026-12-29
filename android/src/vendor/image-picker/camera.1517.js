// Metro 1517 · camera
module.exports = function(H) {
  // F1518
  function make1518(env) {
    return H.capture(function module1517(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = H.scope(env);
      r5 = metroRequire;
      r6 = exports;
      r4 = dependencies;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r6, r7, r2]);
      r2 = make10954(r3);
      r6.camera = r2;
      r2 = make10955(r3);
      r6.imageLibrary = r2;
      r2 = r4[0];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r6 = {mediaType: "photo", restrictMimeTypes: null, videoQuality: "high", quality: 1, maxWidth: 0, maxHeight: 0, includeBase64: false, cameraType: "back", selectionLimit: 1, saveToPhotos: false, durationLimit: 0, includeExtra: false, presentationStyle: "pageSheet", assetRepresentationMode: "auto"};
      r7 = [];
      r6.restrictMimeTypes = r7;
      r3[0] = r6;
      r6 = global;
      r6 = r6.__turboModuleProxy;
      r1 = null;
      if (!(!(r6 == r1))) {
        r2 = r2.NativeModules;
        r2 = r2.ImagePicker;
      } else {
        r4 = r4[1];
        r4 = Reflect.apply(r5, r0, [r4]);
        r2 = r4.default;
      }
      r3[1] = r2;
      return r0;
    }, env);
  }

  // F10954 · camera
  function make10954(env) {
    return H.capture(function camera(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const global_Promise = H.globalValue("Promise");
      const value = make22846(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F10955 · imageLibrary
  function make10955(env) {
    return H.capture(function imageLibrary(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const global_Promise = H.globalValue("Promise");
      const value = make22847(scope);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F22846
  function make22846(env) {
    return H.capture(function fn22846(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[1];
      const get_launchCamera = value.launchCamera;
      const value2 = {};
      const value3 = get_p[0];
      H.spread(value2, value3);
      const value4 = env[0];
      H.spread(value2, value4);
      const value5 = make31814(scope);
      Reflect.apply(get_launchCamera, value, [value2, value5]);
      return void 0;
    }, env);
  }

  // F22847
  function make22847(env) {
    return H.capture(function fn22847(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[1];
      const get_launchImageLibrary = value.launchImageLibrary;
      const value2 = {};
      const value3 = get_p[0];
      H.spread(value2, value3);
      const value4 = env[0];
      H.spread(value2, value4);
      const value5 = make31815(scope);
      Reflect.apply(get_launchImageLibrary, value, [value2, value5]);
      return void 0;
    }, env);
  }

  // F31814
  function make31814(env) {
    return H.capture(function fn31814(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = env.p;
      r1 = r1[1];
      if (r1) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r1 = env;
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F31815
  function make31815(env) {
    return H.capture(function fn31815(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = env.p;
      r1 = r1[1];
      if (r1) {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r1 = env;
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  return make1518(void 0);
};

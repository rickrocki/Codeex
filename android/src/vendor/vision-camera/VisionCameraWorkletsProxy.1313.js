// Metro 1313 · VisionCameraWorkletsProxy
module.exports = function(H) {
  // F1314
  function make1314(env) {
    return H.capture(function module1313(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make9964(void 0);
      scope[4] = make9965(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VisionCameraWorkletsProxy = void 0;
      const value2 = {createAsyncRunner: null, createRuntimeForThread: null, bindUIUpdatesToController: null};
      value2.createAsyncRunner = make9966(scope);
      value2.createRuntimeForThread = make9967(scope);
      value2.bindUIUpdatesToController = make9968(scope);
      exports.VisionCameraWorkletsProxy = value2;
      return void 0;
    }, env);
  }

  // F9964 · isRuntimeThreadProvider
  function make9964(env) {
    return H.capture(function isRuntimeThreadProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r0 = null;
      if (!(r5 == r0)) {
        if (!(!(typeof r5 === "object"))) {
          r2 = globalThis;
          r4 = H.globalValue("Object");
          r3 = r4.hasOwn;
          r1 = "createAsyncRunner";
          r1 = Reflect.apply(r3, r4, [r5, r1]);
          if (r1) {
            r4 = H.globalValue("Object");
            r3 = r4.hasOwn;
            r2 = "createRuntimeForThread";
            r1 = Reflect.apply(r3, r4, [r5, r2]);
          }
          return r1;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F9965 · getProvider
  function make9965(env) {
    return H.capture(function getProvider() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = void 0;
              r1 = void 0;
              r3 = r0[3];
              r2 = null;
              if (!(r3 == r2)) { block = 89; continue; }
              handler = 95;
              r3 = r0[0];
              r2 = r0[1];
              r2 = r2[0];
              r2 = Reflect.apply(r3, r4, [r2]);
              r3 = r2.provider;
              r1 = r3;
              r2 = r0[2];
              r2 = Reflect.apply(r2, r4, [r3]);
              if (r2) { block = 85; continue; }
              r2 = globalThis;
              r4 = H.globalValue("Error");
              r3 = void 0;
              r5 = "The module `react-native-vision-camera-worklets` does not export a `provider: RuntimeThreadProvider`!";
              r6 = r3;
              r2 = Reflect.construct(r4, [r5]);
              r2 = H.isObject(r2) ? r2 : r3;
              throw r2;
            case 85:
              handler = 95;
              r0[3] = r1;
            case 89:
              handler = -1;
              r0 = r0[3];
              return r0;
            case 95:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r5 = "Cannot use Frame Processors - `react-native-vision-camera-worklets` is not installed!";
              r6 = r1;
              r0 = Reflect.construct(r2, [r5]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9966 · createAsyncRunner
  function make9966(env) {
    return H.capture(function createAsyncRunner() {
      const value = env[4];
      const value2 = value();
      const get_createAsyncRunner = value2.createAsyncRunner;
      return Reflect.apply(get_createAsyncRunner, value2, []);
    }, env);
  }

  // F9967 · createRuntimeForThread
  function make9967(env) {
    return H.capture(function createRuntimeForThread(arg1) {
      const value = env[4];
      const value2 = value();
      const get_createRuntimeForThread = value2.createRuntimeForThread;
      return Reflect.apply(get_createRuntimeForThread, value2, [arg1]);
    }, env);
  }

  // F9968 · bindUIUpdatesToController
  function make9968(env) {
    return H.capture(function bindUIUpdatesToController(arg1, arg2, arg3) {
      const value = env[4];
      const value2 = value();
      const get_bindUIUpdatesToController = value2.bindUIUpdatesToController;
      return Reflect.apply(get_bindUIUpdatesToController, value2, [arg1, arg2, arg3]);
    }, env);
  }

  return make1314(void 0);
};

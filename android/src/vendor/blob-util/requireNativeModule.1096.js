// Metro 1096 · requireNativeModule
module.exports = function(H) {
  // F1097
  function make1097(env) {
    return H.capture(function module1096(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_requireNativeModule = make8166(scope);
      scope[3] = fn_requireNativeModule;
      scope[6] = make8167(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.getEventEmitter = make8168(scope);
      exports.getNativeModule = make8165(scope);
      exports.requireNativeModule = fn_requireNativeModule;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = null;
      scope[2] = null;
      scope[4] = null;
      scope[5] = null;
      exports.default = fn_requireNativeModule;
      return void 0;
    }, env);
  }

  // F8165 · getNativeModule
  function make8165(env) {
    return H.capture(function getNativeModule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1[0];
        r4 = r2.TurboModuleRegistry;
        r3 = r4.get;
        r2 = "ReactNativeBlobUtil";
        r2 = Reflect.apply(r3, r4, [r2]);
        r1[1] = r2;
      }
      r1 = r1[1];
      return r1;
    }, env);
  }

  // F8166 · requireNativeModule
  function make8166(env) {
    return H.capture(function requireNativeModule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[1];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1[0];
        r4 = r2.TurboModuleRegistry;
        r3 = r4.get;
        r2 = "ReactNativeBlobUtil";
        r2 = Reflect.apply(r3, r4, [r2]);
        r1[1] = r2;
      }
      r2 = r1[1];
      if (!(r2 == r0)) {
        r3 = r1[2];
        if (!(!(r3 == r0))) {
          r3 = r1[0];
          r3 = r3.NativeEventEmitter;
          r4 = void 0;
          r9 = r4;
          r8 = r2;
          r3 = Reflect.construct(r3, [r8]);
          r6 = H.isObject(r3) ? r3 : r4;
          r1[2] = r6;
          r5 = r6.addListener;
          r4 = "ReactNativeBlobUtilMessage";
          r0 = void 0;
          r3 = make21262(r0);
          r3 = Reflect.apply(r5, r6, [r4, r3]);
        }
        r3 = r1[5];
        if (!(r3 === r2)) {
          r3 = globalThis;
          r5 = H.globalValue("Proxy");
          r3 = {get: null};
          r4 = make21261(r1);
          r3.get = r4;
          r4 = void 0;
          r9 = r4;
          r8 = r2;
          r7 = r3;
          r3 = Reflect.construct(r5, [r8, r7]);
          r3 = H.isObject(r3) ? r3 : r4;
          r1[4] = r3;
          r1[5] = r2;
        }
        r1 = r1[4];
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r8 = "react-native-blob-util: the native module is not available. Rebuild the app after installing the package and make sure autolinking picked it up - a JS-only reload is not enough.";
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8167 · asError
  function make8167(env) {
    return H.capture(function asError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r5 = void 0;
              r6 = void 0;
              r3 = null;
              if (r0 == r3) { block = 167; continue; }
              if (!(typeof r0 === "object")) { block = 167; continue; }
              r2 = globalThis;
              r1 = H.globalValue("Error");
              r1 = r0 instanceof r1;
              if (r1) { block = 167; continue; }
              r4 = H.globalValue("Error");
              r1 = r0.message;
              r3 = r1 == r3;
              r1 = "";
              if (r3) { block = 80; continue; }
              r7 = H.globalValue("String");
              r3 = r0.message;
              r1 = Reflect.apply(r7, r5, [r3]);
            case 80:
              handler = -1;
              r3 = void 0;
              r10 = r3;
              r9 = r1;
              r1 = Reflect.construct(r4, [r9]);
              r1 = H.isObject(r1) ? r1 : r3;
              r3 = H.globalValue("Object");
              r2 = r3.keys;
              r2 = Reflect.apply(r2, r3, [r0]);
              r4 = r2;
              r3 = H.begin(r4);
              r2 = "message";
            case 124:
              handler = -1;
              r7 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r5) { block = 165; continue; }
              handler = 158;
              r6 = r7;
              if (r7 === r2) { block = 156; continue; }
              r8 = r6;
              r7 = r0[r8];
              r1[r8] = r7;
            case 156:
              handler = 158;
              block = 124; continue;
            case 158:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 165:
              handler = -1;
              return r1;
            case 167:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F8168 · getEventEmitter
  function make8168(env) {
    return H.capture(function getEventEmitter() {
      const value = env[3];
      value();
      return env[2];
    }, env);
  }

  // F21261 · get
  function make21261(env) {
    return H.capture(function get(arg1, arg2) {
      var r0, r1, r2;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r0 = arg2;
      r0 = r2[r0];
      r1[1] = r0;
      if (!(!(typeof r0 === "function"))) {
        r1 = make31123(r1);
        return r1;
      }
      return r0;
    }, env);
  }

  // F21262
  function make21262(env) {
    return H.capture(function fn21262(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = r4;
      if (!(!(typeof r1 === "string"))) {
        r2 = globalThis;
        r3 = H.globalValue("JSON");
        r2 = r3.parse;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      r3 = r1.event;
      r2 = "warn";
      if (!(r3 === r2)) {
        r1 = r1.event;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31123
  function make31123(env) {
    return H.capture(function fn31123() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r7 = 0;
      r5 = H.rest(arguments, r7);
      r4 = r2[1];
      r3 = r4.apply;
      r2 = r2[0];
      r5 = Reflect.apply(r3, r4, [r2, r5]);
      r1 = null;
      r2 = r5;
      if (!(r5 == r1)) {
        r3 = r5.then;
        r2 = r5;
        if (!(!(typeof r3 === "function"))) {
          r4 = r5.then;
          r1 = void 0;
          r3 = env.p;
          r3 = make36239(r3);
          r2 = Reflect.apply(r4, r5, [r1, r3]);
        }
      }
      return r2;
    }, env);
  }

  // F36239
  function make36239(env) {
    return H.capture(function fn36239(arg1) {
      const value = env[6];
      const value2 = value(arg1);
      throw value2;
    }, env);
  }

  return make1097(void 0);
};

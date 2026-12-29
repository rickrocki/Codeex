// Metro 1288 · addOnCameraDevicesChangedListener
module.exports = function(H) {
  // F1289
  function make1289(env) {
    return H.capture(function module1288(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make9925(scope);
      scope[5] = make9928(scope);
      scope[6] = make9931(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.addOnCameraDevicesChangedListener = make9929(scope);
      exports.getAllCameraDevices = make9926(scope);
      exports.getDefaultCameraDevice = make9927(scope);
      exports.getSupportedExtensions = make9930(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = [];
      scope[1] = value5;
      const value6 = [];
      scope[2] = value6;
      const value7 = dependencies[2];
      const imported3 = metroRequire(value7);
      const get_VisionCamera = imported3.VisionCamera;
      const get_createDeviceFactory = get_VisionCamera.createDeviceFactory;
      const value8 = Reflect.apply(get_createDeviceFactory, get_VisionCamera, []);
      scope[4] = value8;
      const get_then = value8.then;
      const value9 = make9932(scope);
      const value10 = Reflect.apply(get_then, value8, [value9]);
      const get_catch = value10.catch;
      const value11 = make9933(void 0);
      Reflect.apply(get_catch, value10, [value11]);
      return void 0;
    }, env);
  }

  // F9925 · setCameraDevices
  function make9925(env) {
    return H.capture(function setCameraDevices(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r0[1] = r3;
              r0 = r0[2];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 50; continue; }
              handler = 43;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 22; continue;
            case 43:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 50:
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

  // F9926 · getAllCameraDevices
  function make9926(env) {
    return H.capture(function getAllCameraDevices() {
      return env[1];
    }, env);
  }

  // F9927 · getDefaultCameraDevice
  function make9927(env) {
    return H.capture(function getDefaultCameraDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F9928 · _getDefaultCameraDevice
  function make9928(env) {
    return H.capture(function _getDefaultCameraDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22365(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F9929 · addOnCameraDevicesChangedListener
  function make9929(env) {
    return H.capture(function addOnCameraDevicesChangedListener(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_push = value.push;
      Reflect.apply(get_push, value, [arg1]);
      const value2 = {remove: null};
      value2.remove = make22366(scope);
      return value2;
    }, env);
  }

  // F9930 · getSupportedExtensions
  function make9930(env) {
    return H.capture(function getSupportedExtensions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F9931 · _getSupportedExtensions
  function make9931(env) {
    return H.capture(function _getSupportedExtensions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22367(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F9932
  function make9932(env) {
    return H.capture(function fn9932(arg1) {
      const value = env[3];
      const get_cameraDevices = arg1.cameraDevices;
      value(get_cameraDevices);
      const get_addOnCameraDevicesChangedListener = arg1.addOnCameraDevicesChangedListener;
      const value2 = make22368(env);
      Reflect.apply(get_addOnCameraDevicesChangedListener, arg1, [value2]);
      return void 0;
    }, env);
  }

  // F9933
  function make9933(env) {
    return H.capture(function fn9933(arg1) {
      return void 0;
    }, env);
  }

  // F22365
  function make22365(env) {
    return H.capture(function fn22365(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31595(scope));
    }, env);
  }

  // F22366 · remove
  function make22366(env) {
    return H.capture(function remove() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env.p;
      r4 = r2[2];
      r3 = r4.indexOf;
      r2 = env;
      r2 = r2[0];
      r3 = Reflect.apply(r3, r4, [r2]);
      r0 = -1;
      if (!(r3 === r0)) {
        r2 = r4.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r4, [r3, r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22367
  function make22367(env) {
    return H.capture(function fn22367(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31596(scope));
    }, env);
  }

  // F22368
  function make22368(env) {
    return H.capture(function fn22368(arg1) {
      const value = env[3];
      value(arg1);
      return void 0;
    }, env);
  }

  // F31595 · ?anon_0_
  function make31595(env) {
    return H.capture(function fn31595(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 286; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 249; continue; }
              handler = 238;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 141; continue; }
              r5 = 1;
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 113; continue; }
              r5 = r1[1];
              r5[1] = r0;
              r8 = r5[1];
              r7 = r8.getDefaultCamera;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 113:
              handler = 238;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 132:
              handler = 238;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 141:
              handler = 238;
              r5 = 1;
              if (r3 === r5) { block = 229; continue; }
              if (r3 === r4) { block = 210; continue; }
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = r1[0];
              r8[0] = r7;
              r7 = void 0;
              r8[1] = r7;
              r7 = env.p;
              r7 = r7[4];
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 210:
              handler = 238;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 229:
              handler = 238;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 238:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 249:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 272; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 272:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 284:
              handler = -1;
              throw r0;
            case 286:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31596 · ?anon_0_
  function make31596(env) {
    return H.capture(function fn31596(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 286; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 249; continue; }
              handler = 238;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 141; continue; }
              r5 = 1;
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 113; continue; }
              r5 = r1[1];
              r5[1] = r0;
              r8 = r5[1];
              r7 = r8.getSupportedExtensions;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 113:
              handler = 238;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 132:
              handler = 238;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 141:
              handler = 238;
              r5 = 1;
              if (r3 === r5) { block = 229; continue; }
              if (r3 === r4) { block = 210; continue; }
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = r1[0];
              r8[0] = r7;
              r7 = void 0;
              r8[1] = r7;
              r7 = env.p;
              r7 = r7[4];
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 210:
              handler = 238;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 229:
              handler = 238;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 238:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 249:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 272; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 272:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 284:
              handler = -1;
              throw r0;
            case 286:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1289(void 0);
};

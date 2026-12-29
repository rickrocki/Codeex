// Metro 1332 · useCameraDeviceExtensions
module.exports = function(H) {
  // F1333
  function make1333(env) {
    return H.capture(function module1332(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useCameraDeviceExtensions = make9989(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F9989 · useCameraDeviceExtensions
  function make9989(env) {
    return H.capture(function useCameraDeviceExtensions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r3 = env;
      r4 = H.scope(env);
      r8 = arg1;
      r4[0] = r8;
      r6 = r3[0];
      r5 = r3[1];
      r5 = r5[3];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.useCameraDeviceFactory;
      r7 = Reflect.apply(r5, r1, []);
      r4[1] = r7;
      r5 = r3[3];
      r6 = r5.useState;
      r3 = [];
      r3 = Reflect.apply(r6, r1, [r3]);
      r10 = r3;
      r6 = H.begin(r10);
      r3 = r10;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r3 = r6;
      r0 = r3 === r1;
      r3 = void 0;
      if (!(r0)) {
        r3 = r9;
      }
      r9 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r11 = r6;
        r2 = r11 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r10;
          r0 = r2;
        }
      }
      r4[2] = r9;
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = r5.useEffect;
      r5 = [];
      r5[0] = r8;
      r5[1] = r7;
      r4 = make22430(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r3;
    }, env);
  }

  // F22430
  function make22430(env) {
    return H.capture(function fn22430() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r1[1];
        if (!(r1 == r0)) {
          r1 = H.scope(env);
          r2 = env.p;
          r2 = r2[2];
          r3 = r2.default;
          r0 = void 0;
          r2 = make36439(r1);
          r2 = Reflect.apply(r3, r0, [r2]);
          r1[0] = r2;
          r1 = make36440(r1);
          r1 = Reflect.apply(r1, r0, []);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36439
  function make36439(env) {
    return H.capture(function fn36439() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38226(scope));
    }, env);
  }

  // F36440 · load
  function make36440(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F38226 · ?anon_0_
  function make38226(env) {
    return H.capture(function fn38226() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 305; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 268; continue; }
              handler = 257;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 145; continue; }
              r5 = 1;
              if (r3 === r5) { block = 136; continue; }
              if (r3 === r4) { block = 117; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r7 = r7.p;
              r8 = r7[2];
              r7 = r5[0];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 117:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 136:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 145:
              handler = 257;
              r5 = 1;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 229; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r9 = r7[1];
              r8 = r9.getSupportedExtensions;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 229:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 248:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 257:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 268:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 291; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 291:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 303:
              handler = -1;
              throw r0;
            case 305:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1333(void 0);
};

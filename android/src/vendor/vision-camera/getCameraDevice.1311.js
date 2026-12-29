// Metro 1311 · getCameraDevice
module.exports = function(H) {
  // F1312
  function make1312(env) {
    return H.capture(function module1311(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getCameraDevice = make9962(void 0);
      return void 0;
    }, env);
  }

  // F9962 · getCameraDevice
  function make9962(env) {
    return H.capture(function getCameraDevice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r6 = arg2;
            r4[0] = r6;
            r8 = arguments[2];
            r1 = void 0;
            if (!(r8 === r1)) { block = 21; continue; }
            r8 = {};
          case 21:
            r5 = arg1;
            r4[1] = r8;
            r3 = globalThis;
            r7 = H.globalValue("Object");
            r3 = r7.values;
            r3 = Reflect.apply(r3, r7, [r8]);
            r3 = r3.length;
            r0 = 0;
            if (!(r3 === r0)) { block = 74; continue; }
            r3 = r5.getDefaultCamera;
            r3 = Reflect.apply(r3, r5, [r6]);
            r2 = null;
            if (!(r3 == r2)) { block = 114; continue; }
          case 74:
            r7 = r5.cameraDevices;
            r6 = r7.filter;
            r5 = make22392(r4);
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r6.reduce;
            r4 = make22393(r4);
            r4 = Reflect.apply(r5, r6, [r4, r1]);
            return r4;
          case 114:
            return r3;
        }
      }
    }, env);
  }

  // F22392
  function make22392(env) {
    return H.capture(function fn22392(arg1) {
      const get_position = arg1.position;
      const value = env[0];
      return get_position === value;
    }, env);
  }

  // F22393
  function make22393(env) {
    return H.capture(function fn22393(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = arg2;
              r8 = void 0;
              r2 = void 0;
              r3 = void 0;
              r4 = null;
              if (r1 == r4) { block = 195; continue; }
              r5 = env;
              r2 = 0;
              r3 = 0;
              r5 = r5[1];
              r7 = r5.physicalDevices;
              if (!(r7 == r4)) { block = 52; continue; }
              r7 = ["wide-angle"];
            case 52:
              handler = -1;
              r6 = r1.physicalDevices;
              r4 = r6;
              r5 = H.begin(r4);
              r6 = 1;
            case 67:
              handler = -1;
              r9 = r4;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r8) { block = 121; continue; }
              handler = 114;
              r10 = r7.includes;
              r9 = r9.type;
              r10 = Reflect.apply(r10, r7, [r9]);
              r9 = r2;
              if (r10) { block = 108; continue; }
              r2 = r9 - r6;
              block = 112; continue;
            case 108:
              handler = 114;
              r2 = r9 + r6;
            case 112:
              handler = 114;
              block = 67; continue;
            case 114:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 121:
              handler = -1;
              r9 = r0.physicalDevices;
              r4 = r9;
              r5 = H.begin(r4);
            case 133:
              handler = -1;
              r9 = r4;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r8) { block = 187; continue; }
              handler = 180;
              r10 = r7.includes;
              r9 = r9.type;
              r10 = Reflect.apply(r10, r7, [r9]);
              r9 = r3;
              if (r10) { block = 174; continue; }
              r3 = r9 - r6;
              block = 178; continue;
            case 174:
              handler = 180;
              r3 = r9 + r6;
            case 178:
              handler = 180;
              block = 133; continue;
            case 180:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 187:
              handler = -1;
              if (r3 > r2) { block = 193; continue; }
              return r1;
            case 193:
              handler = -1;
              return r0;
            case 195:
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

  return make1312(void 0);
};

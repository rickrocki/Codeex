// Metro 2500 · moveDeviceBefore
module.exports = function(H) {
  // F2501
  function make2501(env) {
    return H.capture(function module2500(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.moveDeviceBefore = make17148(void 0);
      return void 0;
    }, env);
  }

  // F17148 · moveDeviceBefore
  function make17148(env) {
    return H.capture(function moveDeviceBefore(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r7 = arg1;
      r2[0] = r7;
      r3 = arg2;
      r2[1] = r3;
      r3 = arg3;
      r2[2] = r3;
      r5 = r7.findIndex;
      r4 = make27468(r2);
      r4 = Reflect.apply(r5, r7, [r4]);
      r0 = 0;
      if (!(r4 < r0)) {
        r6 = r7.filter;
        r5 = make27469(r2);
        r5 = Reflect.apply(r6, r7, [r5]);
        r6 = -1;
        if (r3) {
          r8 = r5.findIndex;
          r3 = make27470(r2);
          r6 = Reflect.apply(r8, r5, [r3]);
        }
        r3 = r5.slice;
        r3 = Reflect.apply(r3, r5, []);
        r5 = r3.splice;
        if (!(!(r6 < r0))) {
          r6 = r3.length;
        }
        r4 = r7[r4];
        r4 = Reflect.apply(r5, r3, [r6, r0, r4]);
        r4 = r3.every;
        r2 = make27471(r2);
        r4 = Reflect.apply(r4, r3, [r2]);
        r2 = null;
        if (!(r4)) {
          r2 = r3;
        }
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F27468
  function make27468(env) {
    return H.capture(function fn27468(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[1];
      return get_deviceId === value;
    }, env);
  }

  // F27469
  function make27469(env) {
    return H.capture(function fn27469(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[1];
      return get_deviceId !== value;
    }, env);
  }

  // F27470
  function make27470(env) {
    return H.capture(function fn27470(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[2];
      return get_deviceId === value;
    }, env);
  }

  // F27471
  function make27471(env) {
    return H.capture(function fn27471(arg1, arg2) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      const value2 = value[arg2];
      const get_deviceId2 = value2.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  return make2501(void 0);
};

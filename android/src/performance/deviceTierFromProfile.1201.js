// Metro 1201 · deviceTierFromProfile
module.exports = function(H) {
  // F1202
  function make1202(env) {
    return H.capture(function module1201(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOW_MEMORY_THRESHOLD_BYTES = void 0;
      exports.deviceTierFromProfile = make9226(scope);
      exports.tierLimits = make9227(scope);
      const get_0 = 3221225472.0;
      exports.LOW_MEMORY_THRESHOLD_BYTES = get_0;
      scope[0] = get_0;
      const value2 = {initialWindow: 400, chunkSize: 50, sliceMs: 8, dimConcurrency: 8, dimMax: 40, imagePrefetch: true, deferRenderHost: false, residentRows: 1400, resumeChannelLimit: 32};
      scope[1] = value2;
      const value3 = {initialWindow: 120, chunkSize: 20, sliceMs: 5, dimConcurrency: 3, dimMax: 12, imagePrefetch: false, deferRenderHost: true, residentRows: 360, resumeChannelLimit: 8};
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F9226 · deviceTierFromProfile
  function make9226(env) {
    return H.capture(function deviceTierFromProfile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (r2) { block = 12; continue; }
            r3 = "standard";
            return r3;
          case 12:
            r3 = r2.lowRamDevice;
            r1 = true;
            if (r3 === r1) { block = 88; continue; }
            r2 = r2.totalMemoryBytes;
            if (!(typeof r2 === "number")) { block = 76; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isFinite;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (!r3) { block = 76; continue; }
            r0 = 0;
            if (!(r2 > r0)) { block = 76; continue; }
            r3 = env;
            r1 = r3[0];
            if (r2 < r1) { block = 82; continue; }
          case 76:
            r2 = "standard";
            return r2;
          case 82:
            r2 = "low";
            return r2;
          case 88:
            r2 = "low";
            return r2;
        }
      }
    }, env);
  }

  // F9227 · tierLimits
  function make9227(env) {
    return H.capture(function tierLimits(arg1) {
      var r0, r1, r2;
      r1 = env;
      r2 = "low";
      r0 = arg1;
      if (!(r0 === r2)) {
        r0 = r1[1];
      } else {
        r0 = r1[2];
      }
      return r0;
    }, env);
  }

  return make1202(void 0);
};

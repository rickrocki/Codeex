// Metro 1200 · loadBudget
module.exports = function(H) {
  // F1201
  function make1201(env) {
    return H.capture(function module1200(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_loadBudget = make9222(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MIN_LOAD_LIMITS = void 0;
      exports.activeLoadBudget = make9223(scope);
      exports.loadBudget = fn_loadBudget;
      exports.sameLoadBudget = make9225(void 0);
      exports.setActiveLoadBudget = make9224(scope);
      const value2 = {initialWindow: 40, chunkSize: 10, sliceMs: 3, dimConcurrency: 1, dimMax: 2, residentRows: 80, resumeChannelLimit: 1};
      exports.MIN_LOAD_LIMITS = value2;
      scope[2] = value2;
      const value3 = {good: null, shaky: null, dead: null};
      const value4 = {initialWindow: 10000, chunkSize: 1000, sliceMs: 1000, dimConcurrency: 1000, dimMax: 10000, imagePrefetch: true, backgroundDownload: true, probeCadence: 1, residentRows: 10000, resumeChannelLimit: 10000};
      value3.good = value4;
      const value5 = {initialWindow: 300, chunkSize: 40, sliceMs: 6, dimConcurrency: 4, dimMax: 20, imagePrefetch: false, backgroundDownload: false, probeCadence: 2, residentRows: 10000, resumeChannelLimit: 8};
      value3.shaky = value5;
      const value6 = {initialWindow: 120, chunkSize: 20, sliceMs: 4, dimConcurrency: 1, dimMax: 4, imagePrefetch: false, backgroundDownload: false, probeCadence: 3, residentRows: 10000, resumeChannelLimit: 4};
      value3.dead = value6;
      scope[3] = value3;
      const value7 = {network: "good", device: "standard", foreground: true, running: false, metered: false};
      const value8 = fn_loadBudget(value7);
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F9222 · loadBudget
  function make9222(env) {
    return H.capture(function loadBudget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r5 = env;
      r10 = arg1;
      r4 = r5[0];
      r3 = r5[1];
      r3 = r3[0];
      r2 = void 0;
      r3 = Reflect.apply(r4, r2, [r3]);
      r4 = r3.tierLimits;
      r3 = r10.device;
      r7 = Reflect.apply(r4, r2, [r3]);
      r3 = r5[3];
      r4 = r10.network;
      r6 = r3[r4];
      r2 = null;
      if (!(!(r6 == r2))) {
        r6 = r3.good;
      }
      r4 = globalThis;
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r12 = H.globalValue("Math");
      r11 = r12.max;
      r3 = r6.probeCadence;
      r13 = r10.foreground;
      r0 = 2;
      if (r13) {
        r0 = 1;
      }
      r3 = Reflect.apply(r11, r12, [r3, r0]);
      r0 = 3;
      r8 = Reflect.apply(r8, r9, [r0, r3]);
      r3 = {initialWindow: null, chunkSize: null, sliceMs: null, dimConcurrency: null, dimMax: null, imagePrefetch: null, allowBackgroundDownload: null, probeCadence: null, residentRows: null, resumeChannelLimit: null};
      r16 = r7.initialWindow;
      r15 = r6.initialWindow;
      r5 = r5[2];
      r13 = r5.initialWindow;
      r12 = H.globalValue("Math");
      r11 = r12.max;
      r14 = H.globalValue("Math");
      r9 = r14.min;
      r9 = Reflect.apply(r9, r14, [r16, r15]);
      r9 = Reflect.apply(r11, r12, [r13, r9]);
      r3.initialWindow = r9;
      r16 = r7.chunkSize;
      r15 = r6.chunkSize;
      r13 = r5.chunkSize;
      r12 = H.globalValue("Math");
      r11 = r12.max;
      r14 = H.globalValue("Math");
      r9 = r14.min;
      r9 = Reflect.apply(r9, r14, [r16, r15]);
      r9 = Reflect.apply(r11, r12, [r13, r9]);
      r3.chunkSize = r9;
      r16 = r7.sliceMs;
      r15 = r6.sliceMs;
      r13 = r5.sliceMs;
      r12 = H.globalValue("Math");
      r11 = r12.max;
      r14 = H.globalValue("Math");
      r9 = r14.min;
      r9 = Reflect.apply(r9, r14, [r16, r15]);
      r9 = Reflect.apply(r11, r12, [r13, r9]);
      r3.sliceMs = r9;
      r16 = r7.dimConcurrency;
      r15 = r6.dimConcurrency;
      r13 = r5.dimConcurrency;
      r12 = H.globalValue("Math");
      r11 = r12.max;
      r14 = H.globalValue("Math");
      r9 = r14.min;
      r9 = Reflect.apply(r9, r14, [r16, r15]);
      r9 = Reflect.apply(r11, r12, [r13, r9]);
      r3.dimConcurrency = r9;
      r16 = r7.dimMax;
      r15 = r6.dimMax;
      r13 = r5.dimMax;
      r12 = H.globalValue("Math");
      r11 = r12.max;
      r14 = H.globalValue("Math");
      r9 = r14.min;
      r9 = Reflect.apply(r9, r14, [r16, r15]);
      r9 = Reflect.apply(r11, r12, [r13, r9]);
      r3.dimMax = r9;
      r9 = r7.imagePrefetch;
      if (r9) {
        r9 = r6.imagePrefetch;
      }
      if (r9) {
        r9 = r10.foreground;
      }
      r3.imagePrefetch = r9;
      r9 = r6.backgroundDownload;
      if (r9) {
        r12 = r10.device;
        r11 = "low";
        r9 = r12 !== r11;
      }
      if (r9) {
        r9 = r10.foreground;
      }
      if (r9) {
        r11 = r10.running;
        r9 = !r11;
      }
      if (r9) {
        r10 = r10.metered;
        r9 = !r10;
      }
      r3.allowBackgroundDownload = r9;
      r3.probeCadence = r8;
      r14 = r7.residentRows;
      r13 = r6.residentRows;
      r11 = r5.residentRows;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r12 = H.globalValue("Math");
      r8 = r12.min;
      r8 = Reflect.apply(r8, r12, [r14, r13]);
      r8 = Reflect.apply(r9, r10, [r11, r8]);
      r3.residentRows = r8;
      r10 = r7.resumeChannelLimit;
      r9 = r6.resumeChannelLimit;
      r7 = r5.resumeChannelLimit;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r8 = H.globalValue("Math");
      r4 = r8.min;
      r4 = Reflect.apply(r4, r8, [r10, r9]);
      r4 = Reflect.apply(r5, r6, [r7, r4]);
      r3.resumeChannelLimit = r4;
      return r3;
    }, env);
  }

  // F9223 · activeLoadBudget
  function make9223(env) {
    return H.capture(function activeLoadBudget() {
      return env[4];
    }, env);
  }

  // F9224 · setActiveLoadBudget
  function make9224(env) {
    return H.capture(function setActiveLoadBudget(arg1) {
      env[4] = arg1;
      return void 0;
    }, env);
  }

  // F9225 · sameLoadBudget
  function make9225(env) {
    return H.capture(function sameLoadBudget(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r5 = r3.initialWindow;
      r4 = r2.initialWindow;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.chunkSize;
        r4 = r2.chunkSize;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.sliceMs;
        r4 = r2.sliceMs;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.dimConcurrency;
        r4 = r2.dimConcurrency;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.dimMax;
        r4 = r2.dimMax;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.imagePrefetch;
        r4 = r2.imagePrefetch;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.allowBackgroundDownload;
        r4 = r2.allowBackgroundDownload;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.residentRows;
        r4 = r2.residentRows;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.resumeChannelLimit;
        r4 = r2.resumeChannelLimit;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.probeCadence;
        r2 = r2.probeCadence;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make1201(void 0);
};

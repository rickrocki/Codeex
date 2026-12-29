// Metro 2554 · carryVoiceOnNextSend
module.exports = function(H) {
  // F2555
  function make2555(env) {
    return H.capture(function module2554(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.carryVoiceOnNextSend = make17393(scope);
      exports.resetCarriedVoice = make17395(scope);
      exports.takeCarriedVoice = make17394(scope);
      scope[0] = 2000;
      scope[1] = null;
      return void 0;
    }, env);
  }

  // F17393 · carryVoiceOnNextSend
  function make17393(env) {
    return H.capture(function carryVoiceOnNextSend(arg1) {
      const value = {voice: null, at: null};
      value.voice = arg1;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value.at = value2;
      env[1] = value;
      return void 0;
    }, env);
  }

  // F17394 · takeCarriedVoice
  function make17394(env) {
    return H.capture(function takeCarriedVoice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r5 = arguments[0];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r2 = globalThis;
        r3 = H.globalValue("Date");
        r2 = r3.now;
        r5 = Reflect.apply(r2, r3, []);
      }
      r4 = env;
      r3 = r4[1];
      if (!(r3)) {
        return r1;
      }
      r2 = r3.voice;
      r3 = r3.at;
      r0 = null;
      r4[1] = r0;
      r3 = r5 - r3;
      r0 = r4[0];
      if (!(r3 > r0)) {
        return r2;
      }
      return r1;
    }, env);
  }

  // F17395 · resetCarriedVoice
  function make17395(env) {
    return H.capture(function resetCarriedVoice() {
      env[1] = null;
      return void 0;
    }, env);
  }

  return make2555(void 0);
};

// Metro 2843 · useVoiceInputMode
module.exports = function(H) {
  // F2844
  function make2844(env) {
    return H.capture(function module2843(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make18495(scope);
      scope[5] = make18496(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.VOICE_MESSAGE_MODE_AVAILABLE = void 0;
      exports.resetVoiceInputMode = make18499(scope);
      exports.setVoiceInputMode = make18498(scope);
      exports.useVoiceInputMode = make18497(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      exports.VOICE_MESSAGE_MODE_AVAILABLE = false;
      scope[1] = false;
      scope[2] = "transcribe";
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      return void 0;
    }, env);
  }

  // F18495 · subscribe
  function make18495(env) {
    return H.capture(function subscribe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make29315(scope);
    }, env);
  }

  // F18496 · snapshot
  function make18496(env) {
    return H.capture(function snapshot() {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[2];
            r3 = "message";
            if (!(r2 === r3)) { block = 28; continue; }
            r0 = r1[1];
            r1 = "transcribe";
            if (!r0) { block = 31; continue; }
          case 28:
            r1 = r2;
          case 31:
            return r1;
        }
      }
    }, env);
  }

  // F18497 · useVoiceInputMode
  function make18497(env) {
    return H.capture(function useVoiceInputMode() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = false;
      return r0;
    }, env);
  }

  // F18498 · setVoiceInputMode
  function make18498(env) {
    return H.capture(function setVoiceInputMode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r2 = "message";
              if (!(r1 === r2)) { block = 25; continue; }
              r2 = r0[1];
              if (r2) { block = 25; continue; }
              r2 = void 0;
              return r2;
            case 25:
              handler = -1;
              r2 = r0[2];
              if (r2 === r1) { block = 96; continue; }
              r0[2] = r1;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.from;
              r0 = r0[3];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 67:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 94; continue; }
              handler = 87;
              r3 = Reflect.apply(r3, r0, []);
              block = 67; continue;
            case 87:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 94:
              handler = -1;
              return r0;
            case 96:
              handler = -1;
              r0 = void 0;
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

  // F18499 · resetVoiceInputMode
  function make18499(env) {
    return H.capture(function resetVoiceInputMode() {
      env[2] = "transcribe";
      return void 0;
    }, env);
  }

  // F29315
  function make29315(env) {
    return H.capture(function fn29315() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2844(void 0);
};

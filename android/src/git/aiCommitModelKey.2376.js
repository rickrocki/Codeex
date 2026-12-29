// Metro 2376 · aiCommitModelKey
module.exports = function(H) {
  // F2377
  function make2377(env) {
    return H.capture(function module2376(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.aiCommitModelKey = make16490(void 0);
      exports.aiCommitModelLabel = make16492(void 0);
      exports.defaultAiCommitModel = make16491(void 0);
      return void 0;
    }, env);
  }

  // F16490 · aiCommitModelKey
  function make16490(env) {
    return H.capture(function aiCommitModelKey(arg1) {
      const get_provider = arg1.provider;
      const get_model = arg1.model;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_provider, ":", get_model]);
    }, env);
  }

  // F16491 · defaultAiCommitModel
  function make16491(env) {
    return H.capture(function defaultAiCommitModel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r3 = void 0;
              r2 = void 0;
              r0 = arg1;
              r1 = H.begin(r0);
            case 12:
              handler = -1;
              r5 = r0;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r6 = r1;
              if (r6 === r4) { block = 86; continue; }
              handler = 79;
              r3 = r5;
              r5 = r5.models;
              r5 = r5[0];
              r2 = r5;
              if (r5) { block = 47; continue; }
              block = 12; continue;
            case 47:
              handler = 79;
              r0 = {provider: null, model: null};
              r3 = r3.provider;
              r0.provider = r3;
              r2 = r2.id;
              r0.model = r2;
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 79:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 86:
              handler = -1;
              r0 = null;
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

  // F16492 · aiCommitModelLabel
  function make16492(env) {
    return H.capture(function aiCommitModelLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r3 = arg2;
            r4[0] = r3;
            if (r3) { block = 19; continue; }
            r1 = "";
            return r1;
          case 19:
            r5 = arg1;
            r2 = r5.find;
            r1 = make27038(r4);
            r2 = Reflect.apply(r2, r5, [r1]);
            r0 = null;
            r0 = r2 == r0;
            r1 = void 0;
            if (r0) { block = 69; continue; }
            r6 = r2.models;
            r5 = r6.find;
            r4 = make27039(r4);
            r1 = Reflect.apply(r5, r6, [r4]);
          case 69:
            if (!r2) { block = 75; continue; }
            if (r1) { block = 115; continue; }
          case 75:
            r7 = r3.provider;
            r6 = r3.model;
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r5 = r3.concat;
            r4 = " · ";
            r3 = "";
            r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
            return r3;
          case 115:
            r5 = r2.displayName;
            r4 = r1.name;
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r3 = r1.concat;
            r2 = " · ";
            r1 = "";
            r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
            return r1;
        }
      }
    }, env);
  }

  // F27038
  function make27038(env) {
    return H.capture(function fn27038(arg1) {
      const get_provider = arg1.provider;
      const value = env[0];
      const get_provider2 = value.provider;
      return get_provider === get_provider2;
    }, env);
  }

  // F27039
  function make27039(env) {
    return H.capture(function fn27039(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_model = value.model;
      return get_id === get_model;
    }, env);
  }

  return make2377(void 0);
};

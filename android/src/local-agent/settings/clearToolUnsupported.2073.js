// Metro 2073 · clearToolUnsupported
module.exports = function(H) {
  // F2074
  function make2074(env) {
    return H.capture(function module2073(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make14554(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearToolUnsupported = make14557(scope);
      exports.isToolUnsupported = make14555(scope);
      exports.markToolUnsupported = make14556(scope);
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F14554 · ledgerKey
  function make14554(env) {
    return H.capture(function ledgerKey(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "::", arg2]);
    }, env);
  }

  // F14555 · isToolUnsupported
  function make14555(env) {
    return H.capture(function isToolUnsupported(arg1, arg2) {
      const value = env[0];
      const get_has = value.has;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "", [arg1, "::", arg2]);
      return Reflect.apply(get_has, value, [value2]);
    }, env);
  }

  // F14556 · markToolUnsupported
  function make14556(env) {
    return H.capture(function markToolUnsupported(arg1, arg2) {
      const value = env[0];
      const get_add = value.add;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "", [arg1, "::", arg2]);
      Reflect.apply(get_add, value, [value2]);
      return void 0;
    }, env);
  }

  // F14557 · clearToolUnsupported
  function make14557(env) {
    return H.capture(function clearToolUnsupported(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = arg1;
              r4 = arg2;
              r0 = void 0;
              r7 = void 0;
              if (r4) { block = 113; continue; }
              r2 = globalThis;
              r2 = H.globalValue("HermesInternal");
              r6 = r2.concat;
              r3 = "::";
              r2 = "";
              r6 = Reflect.apply(r6, r2, [r5, r3]);
              r8 = r1[0];
              r2 = r8;
              r3 = H.begin(r2);
            case 55:
              handler = -1;
              r8 = r2;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r8 = r3;
              if (r8 === r0) { block = 111; continue; }
              handler = 104;
              r7 = r9;
              r8 = r9.startsWith;
              r8 = Reflect.apply(r8, r9, [r6]);
              if (!r8) { block = 102; continue; }
              r10 = r1[0];
              r9 = r10.delete;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 102:
              handler = 104;
              block = 55; continue;
            case 104:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 111:
              handler = -1;
              return r0;
            case 113:
              handler = -1;
              r3 = r1[0];
              r2 = r3.delete;
              r1 = r1[1];
              r1 = Reflect.apply(r1, r0, [r5, r4]);
              r1 = Reflect.apply(r2, r3, [r1]);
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

  return make2074(void 0);
};

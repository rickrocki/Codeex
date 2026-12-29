// Metro 2330 · closeStepDetailSheet
module.exports = function(H) {
  // F2331
  function make2331(env) {
    return H.capture(function module2330(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeStepDetailSheet = make16267(scope);
      exports.getStepDetailSheetRevision = make16269(scope);
      exports.getStepDetailSheetTarget = make16268(scope);
      exports.openStepDetailSheet = make16266(scope);
      exports.subscribeStepDetailSheet = make16270(scope);
      scope[0] = null;
      scope[1] = 0;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F16266 · openStepDetailSheet
  function make16266(env) {
    return H.capture(function openStepDetailSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = arg1;
              r3[0] = r0;
              r1 = r3[1];
              r0 = 1;
              r0 = r1 + r0;
              r3[1] = r0;
              r0 = r3[2];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 37:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 69; continue; }
              handler = 62;
              r4 = r3[0];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 37; continue;
            case 62:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 69:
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

  // F16267 · closeStepDetailSheet
  function make16267(env) {
    return H.capture(function closeStepDetailSheet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[0];
              r3 = null;
              if (r1 === r3) { block = 74; continue; }
              r0[0] = r3;
              r2 = r0[1];
              r1 = 1;
              r1 = r2 + r1;
              r0[1] = r1;
              r0 = r0[2];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 44:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 72; continue; }
              handler = 65;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 44; continue;
            case 65:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 72:
              handler = -1;
              return r0;
            case 74:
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

  // F16268 · getStepDetailSheetTarget
  function make16268(env) {
    return H.capture(function getStepDetailSheetTarget() {
      return env[0];
    }, env);
  }

  // F16269 · getStepDetailSheetRevision
  function make16269(env) {
    return H.capture(function getStepDetailSheetRevision() {
      return env[1];
    }, env);
  }

  // F16270 · subscribeStepDetailSheet
  function make16270(env) {
    return H.capture(function subscribeStepDetailSheet(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26783(scope);
    }, env);
  }

  // F26783
  function make26783(env) {
    return H.capture(function fn26783() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2331(void 0);
};

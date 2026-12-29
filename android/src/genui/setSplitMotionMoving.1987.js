// Metro 1987 · setSplitMotionMoving
module.exports = function(H) {
  // F1988
  function make1988(env) {
    return H.capture(function module1987(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.setSplitMotionMoving = make13909(scope);
      exports.splitMotionMoving = make13908(scope);
      exports.subscribeSplitMotion = make13910(scope);
      scope[0] = false;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F13908 · splitMotionMoving
  function make13908(env) {
    return H.capture(function splitMotionMoving() {
      return env[0];
    }, env);
  }

  // F13909 · setSplitMotionMoving
  function make13909(env) {
    return H.capture(function setSplitMotionMoving(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = arg1;
              r2 = r0[0];
              if (r1 === r2) { block = 72; continue; }
              r0[0] = r1;
              r6 = r0[1];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 43:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 70; continue; }
              handler = 63;
              r3 = Reflect.apply(r3, r0, []);
              block = 43; continue;
            case 63:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 70:
              handler = -1;
              return r0;
            case 72:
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

  // F13910 · subscribeSplitMotion
  function make13910(env) {
    return H.capture(function subscribeSplitMotion(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[1];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24685(scope);
    }, env);
  }

  // F24685
  function make24685(env) {
    return H.capture(function fn24685() {
      const get_p = env.p;
      const value = get_p[1];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1988(void 0);
};

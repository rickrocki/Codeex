// Metro 2399 · layoutProbeVersion
module.exports = function(H) {
  // F2400
  function make2400(env) {
    return H.capture(function module2399(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.layoutProbeVersion = make16595(scope);
      exports.readLayoutProbe = make16594(scope);
      exports.recordLayout = make16593(scope);
      exports.subscribeLayoutProbe = make16596(scope);
      const value2 = {};
      scope[0] = value2;
      scope[1] = 0;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F16593 · recordLayout
  function make16593(env) {
    return H.capture(function recordLayout(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = {};
              r6 = r0[0];
              r7 = r1;
              r2 = H.spread(r7, r6);
              r6 = arg1;
              r7 = r1;
              r2 = H.spread(r7, r6);
              r0[0] = r1;
              r2 = r0[1];
              r1 = 1;
              r1 = r2 + r1;
              r0[1] = r1;
              r6 = r0[2];
              r0 = [];
              r5 = 0;
              r7 = r0;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 70:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 97; continue; }
              handler = 90;
              r3 = Reflect.apply(r3, r0, []);
              block = 70; continue;
            case 90:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 97:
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

  // F16594 · readLayoutProbe
  function make16594(env) {
    return H.capture(function readLayoutProbe() {
      return env[0];
    }, env);
  }

  // F16595 · layoutProbeVersion
  function make16595(env) {
    return H.capture(function layoutProbeVersion() {
      return env[1];
    }, env);
  }

  // F16596 · subscribeLayoutProbe
  function make16596(env) {
    return H.capture(function subscribeLayoutProbe(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27154(scope);
    }, env);
  }

  // F27154
  function make27154(env) {
    return H.capture(function fn27154() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2400(void 0);
};

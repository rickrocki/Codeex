// Metro 1939 · anchorLayoutLiftSnapshot
module.exports = function(H) {
  // F1940
  function make1940(env) {
    return H.capture(function module1939(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.anchorLayoutLiftSnapshot = make13657(scope);
      exports.setAnchorLayoutLift = make13658(scope);
      exports.subscribeAnchorLayoutLift = make13659(scope);
      const get_5 = 0.5;
      scope[0] = get_5;
      scope[1] = 0;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F13657 · anchorLayoutLiftSnapshot
  function make13657(env) {
    return H.capture(function anchorLayoutLiftSnapshot() {
      return env[1];
    }, env);
  }

  // F13658 · setAnchorLayoutLift
  function make13658(env) {
    return H.capture(function setAnchorLayoutLift(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r3 = globalThis;
              r2 = H.globalValue("Number");
              r1 = r2.isFinite;
              r4 = Reflect.apply(r1, r2, [r0]);
              r2 = 0;
              r1 = 0;
              if (!r4) { block = 40; continue; }
              r4 = r0 > r2;
              r1 = 0;
              if (!r4) { block = 40; continue; }
              r1 = r0;
            case 40:
              handler = -1;
              r0 = env;
              r5 = H.globalValue("Math");
              r4 = r5.abs;
              r3 = r0[1];
              r3 = r1 - r3;
              r4 = Reflect.apply(r4, r5, [r3]);
              r3 = r0[0];
              if (r4 < r3) { block = 133; continue; }
              r0[1] = r1;
              r7 = r0[2];
              r0 = [];
              r8 = r0;
              r6 = 0;
              r1 = H.append(r8, r7, r6);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 104:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 131; continue; }
              handler = 124;
              r3 = Reflect.apply(r3, r0, []);
              block = 104; continue;
            case 124:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 131:
              handler = -1;
              return r0;
            case 133:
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

  // F13659 · subscribeAnchorLayoutLift
  function make13659(env) {
    return H.capture(function subscribeAnchorLayoutLift(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24554(scope);
    }, env);
  }

  // F24554
  function make24554(env) {
    return H.capture(function fn24554() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1940(void 0);
};

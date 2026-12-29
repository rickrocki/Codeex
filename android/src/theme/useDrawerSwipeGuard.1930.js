// Metro 1930 · useDrawerSwipeGuard
module.exports = function(H) {
  // F1931
  function make1931(env) {
    return H.capture(function module1930(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDrawerSwipeGuard = make13607(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F13607 · useDrawerSwipeGuard
  function make13607(env) {
    return H.capture(function useDrawerSwipeGuard(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg2;
              r6 = true;
              r5 = void 0;
              r1 = true;
              if (r0 === r5) { block = 16; continue; }
              r1 = r0;
            case 16:
              handler = -1;
              r2 = env;
              r0 = arg1;
              r3 = r2[2];
              r7 = r3.useContext;
              r3 = r2[0];
              r2 = r2[1];
              r4 = r2[1];
              r4 = Reflect.apply(r3, r5, [r4]);
              r4 = r4.DrawerSwipeGestureContext;
              r4 = Reflect.apply(r7, r5, [r4]);
              r2 = r2[2];
              r2 = Reflect.apply(r3, r5, [r2]);
              r2 = r2.IS_HARMONY;
              if (!r2) { block = 151; continue; }
              if (!r4) { block = 151; continue; }
              if (!r1) { block = 151; continue; }
              r1 = r0.toGestureArray;
              r1 = Reflect.apply(r1, r0, []);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = null;
            case 102:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r5) { block = 151; continue; }
              handler = 144;
              r7 = r8.blocksExternalGesture;
              r7 = Reflect.apply(r7, r8, [r4]);
              r7 = r8.disallowInterruption;
              if (r7 == r1) { block = 142; continue; }
              r7 = Reflect.apply(r7, r8, [r6]);
            case 142:
              handler = 144;
              block = 102; continue;
            case 144:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 151:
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

  return make1931(void 0);
};

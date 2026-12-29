// Metro 1624 · useMountReactions
module.exports = function(H) {
  // F1625
  function make1625(env) {
    return H.capture(function module1624(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make11569(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useMountReactions = make11570(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F11569 · shouldUpdateDetector
  function make11569(env) {
    return H.capture(function shouldUpdateDetector(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r5 = arg2;
              r4 = void 0;
              r6 = void 0;
              if (r0 === r4) { block = 146; continue; }
              r3 = r0;
              r1 = H.begin(r3);
              r2 = null;
              r0 = "current";
            case 29:
              handler = -1;
              r7 = r3;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r8 = r1;
              if (r8 === r4) { block = 142; continue; }
              handler = 135;
              r6 = r7;
              if (r7 === r5) { block = 125; continue; }
              r7 = r6;
              if (r7 === r2) { block = 123; continue; }
              r7 = r6;
              if (!(typeof r7 === "object")) { block = 123; continue; }
              r7 = r6;
              r7 = r0 in r7;
              if (!r7) { block = 123; continue; }
              r7 = r6;
              r7 = r7.current;
              r9 = r7 == r2;
              r8 = void 0;
              if (r9) { block = 101; continue; }
              r8 = r7.handlerTag;
            case 101:
              handler = 135;
              r7 = r5.handlerTag;
              if (r8 === r7) { block = 113; continue; }
              block = 29; continue;
            case 113:
              handler = -1;
              r7 = r1;
              H.close(r7, false);
              r7 = true;
              return r7;
            case 123:
              handler = 135;
              block = 29; continue;
            case 125:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = true;
              return r0;
            case 135:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 142:
              handler = -1;
              r0 = false;
              return r0;
            case 146:
              handler = -1;
              r0 = false;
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

  // F11570 · useMountReactions
  function make11570(env) {
    return H.capture(function useMountReactions(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[2];
      const get_useEffect = value.useEffect;
      const value2 = [];
      value2[0] = arg1;
      value2[1] = arg2;
      const value3 = make23189(scope);
      get_useEffect(value3, value2);
      return void 0;
    }, env);
  }

  // F23189
  function make23189(env) {
    return H.capture(function fn23189() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_MountRegistry = value4.MountRegistry;
      const get_addMountListener = get_MountRegistry.addMountListener;
      const value5 = make32023(env);
      return Reflect.apply(get_addMountListener, get_MountRegistry, [value5]);
    }, env);
  }

  // F32023
  function make32023(env) {
    return H.capture(function fn32023(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = r1[1];
              r3 = r2.isMounted;
              if (r3) { block = 24; continue; }
              return r0;
            case 24:
              handler = -1;
              r3 = r2.hasExternalRelations;
              if (r3) { block = 35; continue; }
              return r0;
            case 35:
              handler = -1;
              r5 = arg1;
              r4 = r2.attachedGestures;
              r3 = r4.includes;
              r3 = Reflect.apply(r3, r4, [r5]);
              if (r3) { block = 189; continue; }
              r3 = r2.attachedGestures;
              r4 = r3;
              r2 = H.begin(r4);
              r3 = env.p;
            case 75:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 187; continue; }
              handler = 180;
              r8 = r9.config;
              r8 = r8.blocksHandlers;
              r10 = r9.config;
              r7 = r10.requireToFail;
              r9 = r9.config;
              r6 = r9.simultaneousWith;
              r9 = r3[3];
              r8 = Reflect.apply(r9, r0, [r8, r5]);
              if (r8) { block = 164; continue; }
              r8 = r7;
              r8 = Reflect.apply(r9, r0, [r8, r5]);
              if (r8) { block = 164; continue; }
              r8 = r6;
              r8 = Reflect.apply(r9, r0, [r8, r5]);
              if (r8) { block = 164; continue; }
              block = 75; continue;
            case 164:
              handler = 180;
              r1 = r1[0];
              r1 = Reflect.apply(r1, r0, []);
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              return r0;
            case 180:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 187:
              handler = -1;
              return r0;
            case 189:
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

  return make1625(void 0);
};

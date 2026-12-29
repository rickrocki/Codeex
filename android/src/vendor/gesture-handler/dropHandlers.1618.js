// Metro 1618 · dropHandlers
module.exports = function(H) {
  // F1619
  function make1619(env) {
    return H.capture(function module1618(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dropHandlers = make11564(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F11564 · dropHandlers
  function make11564(env) {
    return H.capture(function dropHandlers(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r0 = r0.attachedGestures;
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 20:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 142; continue; }
              handler = 135;
              r4 = r1[2];
              r7 = r4.default;
              r5 = r7.dropGestureHandler;
              r4 = r6.handlerTag;
              r4 = Reflect.apply(r5, r7, [r4]);
              r5 = r1[0];
              r4 = r1[1];
              r7 = r4[2];
              r7 = Reflect.apply(r5, r0, [r7]);
              r9 = r7.unregisterHandler;
              r8 = r6.handlerTag;
              r7 = r6.config;
              r7 = r7.testId;
              r7 = Reflect.apply(r9, r0, [r8, r7]);
              r4 = r4[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              r5 = r4.MountRegistry;
              r4 = r5.gestureWillUnmount;
              r4 = Reflect.apply(r4, r5, [r6]);
              block = 20; continue;
            case 135:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 142:
              handler = -1;
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[4];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.scheduleFlushOperations;
              r1 = Reflect.apply(r1, r0, []);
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

  return make1619(void 0);
};

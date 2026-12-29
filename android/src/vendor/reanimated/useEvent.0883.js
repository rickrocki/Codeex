// Metro 883 · useEvent
module.exports = function(H) {
  // F884
  function make884(env) {
    return H.capture(function module883(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useEvent = make7369(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F7369 · useEvent
  function make7369(env) {
    return H.capture(function useEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[1];
            r0 = void 0;
            if (!(r6 === r0)) { block = 13; continue; }
            r6 = [];
          case 13:
            r5 = arguments[2];
            if (!(r5 === r0)) { block = 22; continue; }
            r5 = false;
          case 22:
            r3 = env;
            r4 = arg1;
            r2 = r3[2];
            r2 = r2.useRef;
            r1 = null;
            r2 = Reflect.apply(r2, r0, [r1]);
            r7 = r2.current;
            if (r7 === r1) { block = 97; continue; }
            if (!r5) { block = 157; continue; }
            r5 = r2.current;
            r7 = r5.workletEventHandler;
            r5 = r7.updateEventHandler;
            r5 = Reflect.apply(r5, r7, [r4, r6]);
            r5 = {workletEventHandler: null};
            r5.workletEventHandler = r7;
            r2.current = r5;
            block = 157; continue;
          case 97:
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[1];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.WorkletEventHandler;
            r5 = void 0;
            r10 = r5;
            r9 = r4;
            r8 = r6;
            r4 = Reflect.construct(r3, [r9, r8]);
            r3 = {workletEventHandler: null};
            r4 = H.isObject(r4) ? r4 : r5;
            r3.workletEventHandler = r4;
            r2.current = r3;
          case 157:
            r2 = r2.current;
            return r2;
        }
      }
    }, env);
  }

  return make884(void 0);
};

// Metro 881 · useHandler
module.exports = function(H) {
  // F882
  function make882(env) {
    return H.capture(function module881(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useHandler = make7364(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F7364 · useHandler
  function make7364(env) {
    return H.capture(function useHandler(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r2 = r5[2];
      r4 = r2.useRef;
      r1 = null;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r1]);
      r7 = r4.current;
      if (!(!(r7 === r1))) {
        r7 = {context: void 0, prevHandlers: void 0};
        r4.current = r7;
      }
      r4 = r4.current;
      r3[1] = r4;
      r7 = r5[0];
      r5 = r5[1];
      r5 = r5[1];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = r5.areWorkletHandlersEqual;
      r4 = r4.prevHandlers;
      r4 = Reflect.apply(r5, r0, [r6, r4]);
      r1 = !r4;
      r4 = r2.useEffect;
      r2 = make20939(r3);
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = {};
      r4 = "context";
      r3 = make20940(r3);
      H.accessors(r2, r4, r3, r0, true);
      H.own(r2, "doDependenciesDiffer", r1);
      return r2;
    }, env);
  }

  // F20939
  function make20939(env) {
    return H.capture(function fn20939() {
      "use strict";
      const value = env[1];
      const value2 = env[0];
      value.prevHandlers = value2;
      return void 0;
    }, env);
  }

  // F20940 · get context
  function make20940(env) {
    return H.capture(function fn20940() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[1];
      r2 = r1.context;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.makeShareable;
        r2 = {};
        r2 = Reflect.apply(r3, r0, [r2]);
        r1.context = r2;
      }
      r1 = r1.context;
      return r1;
    }, env);
  }

  return make882(void 0);
};

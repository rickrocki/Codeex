// Metro 256 · ConditionallyIgnoredEventHandlers
module.exports = function(H) {
  // F257
  function make257(env) {
    return H.capture(function module256(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ConditionallyIgnoredEventHandlers = make4653(void 0);
      exports.DynamicallyInjectedByGestureHandler = make4652(scope);
      exports.isIgnored = make4654(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const global_WeakSet = H.globalValue("WeakSet");
      const value4 = Reflect.construct(global_WeakSet, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[0] = value5;
      return void 0;
    }, env);
  }

  // F4652 · DynamicallyInjectedByGestureHandler
  function make4652(env) {
    return H.capture(function DynamicallyInjectedByGestureHandler(arg1) {
      const value = env[0];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return arg1;
    }, env);
  }

  // F4653 · ConditionallyIgnoredEventHandlers
  function make4653(env) {
    return H.capture(function ConditionallyIgnoredEventHandlers(arg1) {
      return void 0;
    }, env);
  }

  // F4654 · isIgnored
  function make4654(env) {
    return H.capture(function isIgnored(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!(typeof r3 === "object")) { block = 17; continue; }
            r0 = null;
            if (!(r3 == r0)) { block = 21; continue; }
          case 17:
            r0 = false;
            return r0;
          case 21:
            r1 = env;
            r2 = r1[0];
            r1 = r2.has;
            r1 = Reflect.apply(r1, r2, [r3]);
            return r1;
        }
      }
    }, env);
  }

  return make257(void 0);
};

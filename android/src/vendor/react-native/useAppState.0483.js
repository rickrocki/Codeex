// Metro 483 · useAppState
module.exports = function(H) {
  // F484
  function make484(env) {
    return H.capture(function module483(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make5561(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      scope[2] = make5562(scope);
      scope[3] = make5563(scope);
      return void 0;
    }, env);
  }

  // F5561 · useAppState
  function make5561(env) {
    return H.capture(function useAppState() {
      "use strict";
      const value = env[1];
      const get_useSyncExternalStore = value.useSyncExternalStore;
      const value2 = env[2];
      const value3 = env[3];
      return get_useSyncExternalStore(value2, value3);
    }, env);
  }

  // F5562 · subscribe
  function make5562(env) {
    return H.capture(function subscribe(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      const get_default = value.default;
      const get_addEventListener = get_default.addEventListener;
      const value2 = Reflect.apply(get_addEventListener, get_default, ["change", arg1]);
      scope[0] = value2;
      return make19940(scope);
    }, env);
  }

  // F5563 · getSnapshot
  function make5563(env) {
    return H.capture(function getSnapshot() {
      "use strict";
      var r0, r1, r2;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = env;
            r0 = r0[0];
            r0 = r0.default;
            r1 = r0.currentState;
            r0 = "active";
            if (r1 === r0) { block = 54; continue; }
            r0 = "background";
            if (r1 === r0) { block = 54; continue; }
            r0 = "inactive";
            if (r1 === r0) { block = 54; continue; }
            r0 = "unknown";
            r2 = "extension";
            if (!(r1 === r2)) { block = 57; continue; }
          case 54:
            r0 = r1;
          case 57:
            return r0;
        }
      }
    }, env);
  }

  // F19940
  function make19940(env) {
    return H.capture(function fn19940() {
      "use strict";
      const value = env[0];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  return make484(void 0);
};

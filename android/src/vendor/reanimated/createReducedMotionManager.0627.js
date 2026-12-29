// Metro 627 · createReducedMotionManager
module.exports = function(H) {
  // F628
  function make628(env) {
    return H.capture(function module627(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createReducedMotionManager = make6130(scope);
      return void 0;
    }, env);
  }

  // F6130 · createReducedMotionManager
  function make6130(env) {
    return H.capture(function createReducedMotionManager(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = {jsValue: null, uiValue: null, listeners: null, setEnabled: null};
      value.jsValue = arg1;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[0];
      const value5 = value2(value4);
      const get_makeMutable = value5.makeMutable;
      const value6 = get_makeMutable(arg1);
      value.uiValue = value6;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      value.listeners = value8;
      value.setEnabled = make20292(scope);
      scope[0] = value;
      return value;
    }, env);
  }

  // F20292 · setEnabled
  function make20292(env) {
    return H.capture(function setEnabled(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = env;
            r3 = r1[0];
            r1 = r3.jsValue;
            r3.jsValue = r2;
            r4 = r3.uiValue;
            r4.value = r2;
            if (r1 === r2) { block = 81; continue; }
            r2 = H.scope(null);
            r1 = [];
            r2[0] = r1;
            r4 = r3.listeners;
            r3 = r4.forEach;
            r2 = make30823(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            r2 = r1.length;
            if (r2) { block = 85; continue; }
          case 81:
            r0 = void 0;
            return r0;
          case 85:
            r1 = r1[0];
            throw r1;
        }
      }
    }, env);
  }

  // F30823
  function make30823(env) {
    return H.capture(function fn30823(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 11;
              r1 = arg1;
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, []);
              block = 30; continue;
            case 11:
              handler = -1;
              r2 = caught;
              r0 = env;
              r1 = r0[0];
              r0 = r1.push;
              r0 = Reflect.apply(r0, r1, [r2]);
            case 30:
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

  return make628(void 0);
};

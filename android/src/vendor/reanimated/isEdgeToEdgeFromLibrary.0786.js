// Metro 786 · isEdgeToEdgeFromLibrary
module.exports = function(H) {
  // F787
  function make787(env) {
    return H.capture(function module786(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const value = dependencies[0];
      const imported = metroRequire(value);
      scope[0] = imported;
      const global_Set = H.globalValue("Set");
      Reflect.construct(global_Set, []);
      const fn_isEdgeToEdgeFromLibrary = make6942(scope);
      scope[1] = fn_isEdgeToEdgeFromLibrary;
      const fn_isEdgeToEdgeFromProperty = make6943(scope);
      scope[2] = fn_isEdgeToEdgeFromProperty;
      exports.controlEdgeToEdgeValues = make6945(void 0);
      exports.isEdgeToEdge = make6944(scope);
      exports.isEdgeToEdgeFromLibrary = fn_isEdgeToEdgeFromLibrary;
      exports.isEdgeToEdgeFromProperty = fn_isEdgeToEdgeFromProperty;
      return void 0;
    }, env);
  }

  // F6942 · isEdgeToEdgeFromLibrary
  function make6942(env) {
    return H.capture(function isEdgeToEdgeFromLibrary() {
      "use strict";
      const value = env[0];
      const get_TurboModuleRegistry = value.TurboModuleRegistry;
      const get_get = get_TurboModuleRegistry.get;
      const value2 = Reflect.apply(get_get, get_TurboModuleRegistry, ["RNEdgeToEdge"]);
      return value2 != null;
    }, env);
  }

  // F6943 · isEdgeToEdgeFromProperty
  function make6943(env) {
    return H.capture(function isEdgeToEdgeFromProperty() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r2 = r2[0];
      r4 = r2.TurboModuleRegistry;
      r3 = r4.get;
      r2 = "DeviceInfo";
      r5 = Reflect.apply(r3, r4, [r2]);
      r0 = null;
      r1 = r5 == r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r5.getConstants;
      }
      r0 = r4 == r0;
      r2 = void 0;
      if (!(r0)) {
        r3 = r4.call;
        if (!(r3 === Function.prototype.call)) {
          r3 = Reflect.apply(r3, r4, [r5]);
        } else {
          r3 = Reflect.apply(r4, r5, []);
        }
        r2 = r3.isEdgeToEdge;
      }
      r0 = true;
      r0 = r2 === r0;
      return r0;
    }, env);
  }

  // F6944 · isEdgeToEdge
  function make6944(env) {
    return H.capture(function isEdgeToEdge() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[1];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r3 = r4[0];
      r7 = r3.TurboModuleRegistry;
      r6 = r7.get;
      r5 = "RNEdgeToEdge";
      r5 = Reflect.apply(r6, r7, [r5]);
      r1 = null;
      r0 = r5 != r1;
      if (!(r0)) {
        r4 = r4[2];
        if (!(typeof r4 === "function")) {
          r8 = "Trying to call a non-function";
          r4 = H.invalid(r8);
        }
        r5 = r3.TurboModuleRegistry;
        r4 = r5.get;
        r3 = "DeviceInfo";
        r6 = Reflect.apply(r4, r5, [r3]);
        r2 = r6 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r6.getConstants;
        }
        r1 = r5 == r1;
        r3 = void 0;
        if (!(r1)) {
          r4 = r5.call;
          if (!(r4 === Function.prototype.call)) {
            r4 = Reflect.apply(r4, r5, [r6]);
          } else {
            r4 = Reflect.apply(r5, r6, []);
          }
          r3 = r4.isEdgeToEdge;
        }
        r1 = true;
        r0 = r3 === r1;
      }
      return r0;
    }, env);
  }

  // F6945 · controlEdgeToEdgeValues
  function make6945(env) {
    return H.capture(function controlEdgeToEdgeValues(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  return make787(void 0);
};

// Metro 273 · PressabilityDebugView
module.exports = function(H) {
  // F274
  function make274(env) {
    return H.capture(function module273(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PressabilityDebugView = make4687(scope);
      exports.isEnabled = make4688(void 0);
      exports.setEnabled = make4689(void 0);
      exports.useIsEnabled = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const get_default3 = imported5.default;
      const value7 = dependencies[4];
      const imported6 = metroRequire(value7);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value8 = dependencies[5];
      metroRequire(value8);
      const global_Set = H.globalValue("Set");
      Reflect.construct(global_Set, []);
      const value9 = make4690(void 0);
      exports.useIsEnabled = value9;
      scope[0] = value9;
      return void 0;
    }, env);
  }

  // F4687 · PressabilityDebugView
  function make4687(env) {
    return H.capture(function PressabilityDebugView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[0];
      if (!(typeof r1 === "function")) {
        r2 = "Trying to call a non-function";
        r1 = H.invalid(r2);
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F4688 · isEnabled
  function make4688(env) {
    return H.capture(function isEnabled() {
      return false;
    }, env);
  }

  // F4689 · setEnabled
  function make4689(env) {
    return H.capture(function setEnabled(arg1) {
      return void 0;
    }, env);
  }

  // F4690
  function make4690(env) {
    return H.capture(function fn4690() {
      return false;
    }, env);
  }

  return make274(void 0);
};

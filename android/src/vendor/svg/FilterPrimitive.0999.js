// Metro 999 · FilterPrimitive
module.exports = function(H) {
  // F1000
  function make1000(env) {
    return H.capture(function module999(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_Component = imported.Component;
      const value3 = H.derived(make7812(scope), get_Component);
      scope[0] = value3;
      const value4 = {};
      H.own(value3, "defaultPrimitiveProps", value4);
      exports.default = value3;
      return void 0;
    }, env);
  }

  // F7812 · FilterPrimitive
  function make7812(env) {
    return H.capture(function FilterPrimitive() {
      "use strict";
      const value = env[0];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      H.own(value3, "root", null);
      const fn_refMethod = make21063(scope);
      H.own(value3, "refMethod", fn_refMethod);
      const fn_setNativeProps = make21064(scope);
      H.own(value3, "setNativeProps", fn_setNativeProps);
      return value3;
    }, env);
  }

  // F21063 · refMethod
  function make21063(env) {
    return H.capture(function refMethod(arg1) {
      "use strict";
      const value = env[0];
      value.root = arg1;
      return void 0;
    }, env);
  }

  // F21064 · setNativeProps
  function make21064(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.root;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = arg1;
        r1 = r3.setNativeProps;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1000(void 0);
};

// Metro 243 · processColorArray
module.exports = function(H) {
  // F244
  function make244(env) {
    return H.capture(function module243(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[2] = make4622(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      scope[1] = 0;
      exports.default = make4621(scope);
      return void 0;
    }, env);
  }

  // F4621 · processColorArray
  function make4621(env) {
    return H.capture(function processColorArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = null;
      r0 = r4 == r1;
      if (!(r0)) {
        r2 = env;
        r3 = r4.map;
        r2 = r2[2];
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F4622 · processColorElement
  function make4622(env) {
    return H.capture(function processColorElement(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r3 = r2.default;
      r0 = void 0;
      r2 = arg1;
      r2 = Reflect.apply(r3, r0, [r2]);
      r0 = null;
      if (!(r2 == r0)) {
        return r2;
      }
      r0 = r1[1];
      return r0;
    }, env);
  }

  return make244(void 0);
};

// Metro 241 · pointsDiffer
module.exports = function(H) {
  // F242
  function make242(env) {
    return H.capture(function module241(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {x: void 0, y: void 0};
      scope[0] = value2;
      exports.default = make4619(scope);
      return void 0;
    }, env);
  }

  // F4619 · pointsDiffer
  function make4619(env) {
    return H.capture(function pointsDiffer(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      r5 = env;
      r4 = arg1;
      if (!(r4)) {
        r4 = r5[0];
      }
      r3 = arg2;
      if (!(r3)) {
        r3 = r5[0];
      }
      r0 = r4 !== r3;
      if (r0) {
        r6 = r4.x;
        r5 = r3.x;
        r1 = r6 !== r5;
        if (!(r1)) {
          r4 = r4.y;
          r3 = r3.y;
          r1 = r4 !== r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make242(void 0);
};

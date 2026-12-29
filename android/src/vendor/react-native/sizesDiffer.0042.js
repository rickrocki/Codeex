// Metro 42 · sizesDiffer
module.exports = function(H) {
  // F43
  function make43(env) {
    return H.capture(function module42(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {width: void 0, height: void 0};
      scope[0] = value2;
      exports.default = make3265(scope);
      return void 0;
    }, env);
  }

  // F3265 · sizesDiffer
  function make3265(env) {
    return H.capture(function sizesDiffer(arg1, arg2) {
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
        r6 = r4.width;
        r5 = r3.width;
        r1 = r6 !== r5;
        if (!(r1)) {
          r4 = r4.height;
          r3 = r3.height;
          r1 = r4 !== r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make43(void 0);
};

// Metro 242 · insetsDiffer
module.exports = function(H) {
  // F243
  function make243(env) {
    return H.capture(function module242(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = {top: void 0, left: void 0, right: void 0, bottom: void 0};
      scope[0] = value2;
      exports.default = make4620(scope);
      return void 0;
    }, env);
  }

  // F4620 · insetsDiffer
  function make4620(env) {
    return H.capture(function insetsDiffer(arg1, arg2) {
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
      r1 = r4 !== r3;
      if (r1) {
        r6 = r4.top;
        r5 = r3.top;
        r0 = r6 !== r5;
        if (!(r0)) {
          r6 = r4.left;
          r5 = r3.left;
          r0 = r6 !== r5;
        }
        if (!(r0)) {
          r6 = r4.right;
          r5 = r3.right;
          r0 = r6 !== r5;
        }
        if (!(r0)) {
          r4 = r4.bottom;
          r3 = r3.bottom;
          r0 = r4 !== r3;
        }
        r1 = r0;
      }
      return r1;
    }, env);
  }

  return make243(void 0);
};

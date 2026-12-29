// Metro 2048 · normalizeMarkdownShortcuts
module.exports = function(H) {
  // F2049
  function make2049(env) {
    return H.capture(function module2048(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.normalizeMarkdownShortcuts = void 0;
      const value2 = {heading: false, unorderedList: false, orderedList: false};
      scope[0] = value2;
      scope[1] = make14447(void 0);
      exports.normalizeMarkdownShortcuts = make14448(scope);
      return void 0;
    }, env);
  }

  // F14447 · flag
  function make14447(env) {
    return H.capture(function flag(arg1) {
      "use strict";
    }, env);
  }

  // F14448 · normalizeMarkdownShortcuts
  function make14448(env) {
    return H.capture(function normalizeMarkdownShortcuts(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      if (!(typeof r2 === "boolean")) {
        r1 = env;
        if (!(!(typeof r2 === "object"))) {
          r0 = null;
          if (!(r2 === r0)) {
            r6 = r1[1];
            r3 = r2.heading;
            if (!(typeof r6 === "function")) {
              r8 = "Trying to call a non-function";
              r4 = H.invalid(r8);
            }
            r5 = false;
            if (!(!(typeof r3 === "boolean"))) {
              r5 = r3;
            }
            r3 = {heading: null, unorderedList: null, orderedList: null};
            r3.heading = r5;
            r7 = r2.unorderedList;
            if (!(typeof r6 === "function")) {
              r8 = "Trying to call a non-function";
              r5 = H.invalid(r8);
            }
            r5 = false;
            if (!(!(typeof r7 === "boolean"))) {
              r5 = r7;
            }
            r3.unorderedList = r5;
            r5 = r2.orderedList;
            if (!(typeof r6 === "function")) {
              r8 = "Trying to call a non-function";
              r6 = H.invalid(r8);
            }
            r4 = false;
            if (!(!(typeof r5 === "boolean"))) {
              r4 = r5;
            }
            r3.orderedList = r4;
            return r3;
          }
        }
        r1 = r1[0];
        return r1;
      }
      r1 = {heading: null, unorderedList: null, orderedList: null};
      r1.heading = r2;
      r1.unorderedList = r2;
      r1.orderedList = r2;
      return r1;
    }, env);
  }

  return make2049(void 0);
};

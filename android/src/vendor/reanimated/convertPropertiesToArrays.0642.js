// Metro 642 · convertPropertiesToArrays
module.exports = function(H) {
  // F643
  function make643(env) {
    return H.capture(function module642(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.camelizeKebabCase = r1;
      r3 = make6155(r1);
      r4.convertPropertiesToArrays = r3;
      r3 = make6154(r1);
      r4.convertPropertyToArray = r3;
      r3 = make6156(r1);
      r4.kebabizeCamelCase = r3;
      r6 = [];
      r3 = {code: "(function camelizeKebabCase_Pnpm_conversionsTs1(property){return property.replace(/-./g,function(x){return x[1].toUpperCase();});})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20326(r1);
      r0 = 12347046558413.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.camelizeKebabCase = r3;
      return r1;
    }, env);
  }

  // F6154 · convertPropertyToArray
  function make6154(env) {
    return H.capture(function convertPropertyToArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = [];
      } else {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r3 = Reflect.apply(r2, r3, [r4]);
        r2 = r4;
        if (!(r3)) {
          r3 = [];
          r3[0] = r4;
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F6155 · convertPropertiesToArrays
  function make6155(env) {
    return H.capture(function convertPropertiesToArrays(arg1) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_fromEntries = global_Object.fromEntries;
      const global_Object2 = H.globalValue("Object");
      const get_entries = global_Object2.entries;
      const value = Reflect.apply(get_entries, global_Object2, [arg1]);
      const get_map = value.map;
      const value2 = make20324(void 0);
      const value3 = Reflect.apply(get_map, value, [value2]);
      return Reflect.apply(get_fromEntries, global_Object, [value3]);
    }, env);
  }

  // F6156 · kebabizeCamelCase
  function make6156(env) {
    return H.capture(function kebabizeCamelCase(arg1) {
      "use strict";
      const get_replace = arg1.replace;
      const value = make20325(void 0);
      const value2 = new RegExp("[A-Z]", "g");
      return Reflect.apply(get_replace, arg1, [value2, value]);
    }, env);
  }

  // F20324
  function make20324(env) {
    return H.capture(function fn20324(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r4 = r3;
      r1 = void 0;
      r0 = r4 === r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r6;
      }
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = [];
      r3[0] = r4;
      if (!(!(r7 === r1))) {
        r4 = [];
      } else {
        r5 = globalThis;
        r6 = H.globalValue("Array");
        r5 = r6.isArray;
        r6 = Reflect.apply(r5, r6, [r7]);
        r5 = r7;
        if (!(r6)) {
          r6 = [];
          r6[0] = r7;
          r5 = r6;
        }
        r4 = r5;
      }
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F20325
  function make20325(env) {
    return H.capture(function fn20325(arg1) {
      "use strict";
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "-", [value]);
    }, env);
  }

  // F20326 · camelizeKebabCase
  function make20326(env) {
    return H.capture(function camelizeKebabCase(arg1) {
      "use strict";
      const get_replace = arg1.replace;
      const value = make30849(void 0);
      const value2 = new RegExp("-.", "g");
      return Reflect.apply(get_replace, arg1, [value2, value]);
    }, env);
  }

  // F30849
  function make30849(env) {
    return H.capture(function fn30849(arg1) {
      "use strict";
      const value = arg1[1];
      const get_toUpperCase = value.toUpperCase;
      return Reflect.apply(get_toUpperCase, value, []);
    }, env);
  }

  return make643(void 0);
};

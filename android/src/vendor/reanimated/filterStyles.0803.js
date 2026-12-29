// Metro 803 · filterStyles
module.exports = function(H) {
  // F804
  function make804(env) {
    return H.capture(function module803(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r3 = make7039(r1);
      r4.filterStyles = r3;
      r3 = make7038(r1);
      r4.flattenArray = r3;
      r4.has = r1;
      r4.normalizeTextProp = r1;
      r6 = [];
      r3 = {code: "(function normalizeTextProp_Pnpm_utilsTs1(text){if(typeof text==='number'){return String(text);}if(typeof text==='string'&&text!==''){return text;}return'\\u200b';})"};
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
      r3 = make20823(r1);
      r0 = 9918485389967.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.normalizeTextProp = r3;
      r3 = make7040(r1);
      r4.has = r3;
      return r1;
    }, env);
  }

  // F7038 · flattenArray
  function make7038(env) {
    return H.capture(function flattenArray(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = globalThis;
      r1 = H.globalValue("Array");
      r0 = r1.isArray;
      r0 = Reflect.apply(r0, r1, [r3]);
      if (!(r0)) {
        r0 = [];
        r0[0] = r3;
        return r0;
      }
      r1 = H.scope(env);
      r0 = [];
      r1[0] = r0;
      r2 = make20821(r1);
      r1[1] = r2;
      r2 = r3.forEach;
      r1 = make30989(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F7039 · filterStyles
  function make7039(env) {
    return H.capture(function filterStyles(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = {animatedStyles: null, cssStyle: null};
      r1 = [];
      if (!(r4)) {
        r3.animatedStyles = r1;
        return r3;
      }
      r2 = r4.reduce;
      r3.animatedStyles = r1;
      r0 = void 0;
      r1 = make20822(r0);
      r1 = Reflect.apply(r2, r4, [r1, r3]);
      return r1;
    }, env);
  }

  // F7040 · has
  function make7040(env) {
    return H.capture(function has(arg1, arg2) {
      "use strict";
      var r0, r1, r2;
      r2 = arg2;
      if (!(typeof r2 === "function")) {
        if (!(typeof r2 === "object")) {
          r0 = false;
          return r0;
        }
      }
      r0 = null;
      if (!(r2 === r0)) {
        r0 = void 0;
        if (!(r2 === r0)) {
          r1 = arg1;
          r0 = r1 in r2;
          return r0;
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F20821 · _flattenArray
  function make20821(env) {
    return H.capture(function _flattenArray(arg1) {
      "use strict";
    }, env);
  }

  // F20822
  function make20822(env) {
    return H.capture(function fn20822(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = r1.animatedStyles;
      r1 = r1.cssStyle;
      r5 = arg2;
      r0 = null;
      r0 = r5 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r5.viewDescriptors;
      }
      if (!(r2)) {
        r2 = {};
        r7 = r2;
        r6 = r1;
        r4 = H.spread(r7, r6);
        r7 = r2;
        r6 = r5;
        r4 = H.spread(r7, r6);
      } else {
        r4 = r3.push;
        r4 = Reflect.apply(r4, r3, [r5]);
        r2 = r1;
      }
      r1 = {animatedStyles: null, cssStyle: null};
      r1.animatedStyles = r3;
      r1.cssStyle = r2;
      return r1;
    }, env);
  }

  // F20823 · normalizeTextProp
  function make20823(env) {
    return H.capture(function normalizeTextProp(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (typeof r2 === "number") { block = 37; continue; }
            if (!(typeof r2 === "string")) { block = 27; continue; }
            r1 = "";
            if (!(r2 === r1)) { block = 35; continue; }
          case 27:
            r1 = "​";
            return r1;
          case 35:
            return r2;
          case 37:
            r1 = globalThis;
            r1 = H.globalValue("String");
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
            return r1;
        }
      }
    }, env);
  }

  // F30989
  function make30989(env) {
    return H.capture(function fn30989(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r2 = r4.isArray;
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r4 = r1[0];
        r2 = r4.push;
        r2 = Reflect.apply(r2, r4, [r3]);
      } else {
        r2 = r1[1];
        if (!(typeof r2 === "function")) {
          r5 = "Trying to call a non-function";
          r2 = H.invalid(r5);
        }
        r2 = r3.forEach;
        r1 = make30989(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make804(void 0);
};

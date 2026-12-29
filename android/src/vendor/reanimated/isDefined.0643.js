// Metro 643 · isDefined
module.exports = function(H) {
  // F644
  function make644(env) {
    return H.capture(function module643(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r1 = void 0;
      r5.hasValueProcessor = r1;
      r5.isAngle = r1;
      r5.isConfigPropertyAlias = r1;
      r5.isDefined = r1;
      r5.isEmptyObject = r1;
      r5.isLength = r1;
      r5.isNumber = r1;
      r5.isNumberArray = r1;
      r5.isPercentage = r1;
      r5.isRecord = r1;
      r4 = make6157(r1);
      r5.isDefined = r4;
      r7 = [];
      r4 = {code: "(function pnpm_guardsTs1(value){return typeof value==='string'&&/^-?\\d+(\\.\\d+)?(deg|rad)$/.test(value);})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make20327(r1);
      r0 = 15415465767309.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isAngle = r4;
      r7 = [];
      r4 = {code: "(function pnpm_guardsTs2(value){return typeof value==='number'&&!isNaN(value);})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make20328(r1);
      r0 = 9230504808626.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isNumber = r4;
      r6 = [];
      r7 = {code: "(function pnpm_guardsTs3(value){let[isNumber]=this.__closure;return Array.isArray(value)&&value.every(isNumber);})"};
      r6[0] = r7;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r1;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r1;
        r8 = void 0;
        r2 = r3;
        if (!(r3)) {
          r8 = r9;
          r2 = r3;
        }
      }
      r4[0] = r8;
      if (!(r2)) {
        H.close(r7, false);
      }
      r4 = make20329(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 3894501263460.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isNumberArray = r4;
      r7 = [];
      r4 = {code: "(function pnpm_guardsTs4(value){return value.endsWith('px')||!isNaN(Number(value));})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make20330(r1);
      r0 = 11082395374208.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isLength = r4;
      r7 = [];
      r4 = {code: "(function pnpm_guardsTs5(value){return typeof value==='string'&&/^-?\\d+(\\.\\d+)?%$/.test(value);})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = make20331(r1);
      r0 = 1496107320448.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.isPercentage = r4;
      r7 = [];
      r4 = {code: "(function pnpm_guardsTs6(value){return typeof value==='object'&&value!==null&&!Array.isArray(value);})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r6;
      }
      if (!(r2)) {
        H.close(r4, false);
      }
      r4 = H.scope(env);
      r6 = make20332(r1);
      r0 = 4924885652062.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.isRecord = r6;
      r4[0] = r6;
      r7 = [];
      r8 = {code: "(function pnpm_guardsTs7(value){let[isRecord]=this.__closure;return isRecord(value)&&Object.keys(value).length===0;})"};
      r7[0] = r8;
      r7[1] = r6;
      r6 = H.scope(env);
      r6[0] = r1;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r10;
          r2 = r3;
        }
      }
      r6[0] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r6 = make20333(r6);
      r8 = [];
      r8[0] = r9;
      r6.__closure = r8;
      r0 = 11918161535111.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.isEmptyObject = r6;
      r6 = make6158(r1);
      r5.isConfigPropertyAlias = r6;
      r4 = make6159(r4);
      r5.hasValueProcessor = r4;
      return r1;
    }, env);
  }

  // F6157 · isDefined
  function make6157(env) {
    return H.capture(function isDefined(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r0 = void 0;
      r0 = r2 !== r0;
      if (r0) {
        r1 = null;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F6158 · isConfigPropertyAlias
  function make6158(env) {
    return H.capture(function isConfigPropertyAlias(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = !r2;
      r0 = !r0;
      if (r0) {
        r0 = typeof r2 === "object";
      }
      if (r0) {
        r3 = "as";
        r0 = r3 in r2;
      }
      if (r0) {
        r2 = r2.as;
        r0 = typeof r2 === "string";
      }
      return r0;
    }, env);
  }

  // F6159 · hasValueProcessor
  function make6159(env) {
    return H.capture(function hasValueProcessor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[0];
      if (!(typeof r2 === "function")) {
        r5 = "Trying to call a non-function";
        r2 = H.invalid(r5);
      }
      r3 = arg1;
      r0 = typeof r3 === "object";
      if (!(!(typeof r3 === "object"))) {
        r1 = null;
        r0 = r3 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r4 = H.globalValue("Array");
        r2 = r4.isArray;
        r2 = Reflect.apply(r2, r4, [r3]);
        r0 = !r2;
      }
      if (r0) {
        r2 = "process";
        r0 = r2 in r3;
      }
      return r0;
    }, env);
  }

  // F20327 · pnpm_guardsTs1
  function make20327(env) {
    return H.capture(function pnpm_guardsTs1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = new RegExp("^-?\\d+(\\.\\d+)?(deg|rad)$", "");
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F20328 · pnpm_guardsTs2
  function make20328(env) {
    return H.capture(function pnpm_guardsTs2(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "number";
      if (!(!(typeof r3 === "number"))) {
        r2 = globalThis;
        r2 = H.globalValue("isNaN");
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F20329 · pnpm_guardsTs3
  function make20329(env) {
    return H.capture(function pnpm_guardsTs3(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = globalThis;
      r1 = H.globalValue("Array");
      r0 = r1.isArray;
      r0 = Reflect.apply(r0, r1, [r3]);
      if (r0) {
        r1 = env;
        r2 = r3.every;
        r1 = r1[0];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F20330 · pnpm_guardsTs4
  function make20330(env) {
    return H.capture(function pnpm_guardsTs4(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = r4.endsWith;
      r1 = "px";
      r1 = Reflect.apply(r2, r4, [r1]);
      if (!(r1)) {
        r2 = globalThis;
        r3 = H.globalValue("isNaN");
        r2 = H.globalValue("Number");
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r4]);
        r2 = Reflect.apply(r3, r0, [r2]);
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F20331 · pnpm_guardsTs5
  function make20331(env) {
    return H.capture(function pnpm_guardsTs5(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r2 = new RegExp("^-?\\d+(\\.\\d+)?%$", "");
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F20332 · pnpm_guardsTs6
  function make20332(env) {
    return H.capture(function pnpm_guardsTs6(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F20333 · pnpm_guardsTs7
  function make20333(env) {
    return H.capture(function pnpm_guardsTs7(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r2 = env;
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r5]);
      if (r2) {
        r3 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.keys;
        r3 = Reflect.apply(r3, r4, [r5]);
        r3 = r3.length;
        r0 = 0;
        r2 = r3 === r0;
      }
      return r2;
    }, env);
  }

  return make644(void 0);
};

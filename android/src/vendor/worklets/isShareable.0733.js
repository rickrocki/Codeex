// Metro 733 · isShareable
module.exports = function(H) {
  // F734
  function make734(env) {
    return H.capture(function module733(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.isShareable = r1;
      r6 = [];
      r3 = {code: "(function isShareable_Pnpm_isShareableTs1(value){return typeof value==='object'&&value!==null&&!!value.__shareableRef;})"};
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
      r3 = make20587(r1);
      r0 = 12626032708700.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.isShareable = r3;
      return r1;
    }, env);
  }

  // F20587 · isShareable
  function make20587(env) {
    return H.capture(function isShareable(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r0 = typeof r2 === "object";
      if (!(!(typeof r2 === "object"))) {
        r1 = null;
        r0 = r2 !== r1;
      }
      if (r0) {
        r2 = r2.__shareableRef;
        r1 = !r2;
        r0 = !r1;
      }
      return r0;
    }, env);
  }

  return make734(void 0);
};

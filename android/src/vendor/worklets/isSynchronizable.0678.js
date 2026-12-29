// Metro 678 · isSynchronizable
module.exports = function(H) {
  // F679
  function make679(env) {
    return H.capture(function module678(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.isSynchronizable = r1;
      r6 = [];
      r3 = {code: "(function isSynchronizable_Pnpm_isSynchronizableTs1(value){return typeof value==='object'&&value!==null&&!!value.__synchronizableRef;})"};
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
      r3 = make20485(r1);
      r0 = 15473062699358.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.isSynchronizable = r3;
      return r1;
    }, env);
  }

  // F20485 · isSynchronizable
  function make20485(env) {
    return H.capture(function isSynchronizable(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r0 = typeof r2 === "object";
      if (!(!(typeof r2 === "object"))) {
        r1 = null;
        r0 = r2 !== r1;
      }
      if (r0) {
        r2 = r2.__synchronizableRef;
        r1 = !r2;
        r0 = !r1;
      }
      return r0;
    }, env);
  }

  return make679(void 0);
};

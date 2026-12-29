// Metro 655 · processInset
module.exports = function(H) {
  // F656
  function make656(env) {
    return H.capture(function module655(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.processInset = r1;
      r4.processInsetBlock = r1;
      r4.processInsetInline = r1;
      r6 = [];
      r3 = {code: "(function pnpm_insetsTs1(value){return{top:value,bottom:value,left:value,right:value};})"};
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
      r3 = make20419(r1);
      r0 = 11197232689488.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.processInset = r3;
      r6 = [];
      r3 = {code: "(function pnpm_insetsTs2(value){return{top:value,bottom:value};})"};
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
      r3 = make20420(r1);
      r0 = 10851053591080.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.processInsetBlock = r3;
      r6 = [];
      r3 = {code: "(function pnpm_insetsTs3(value){return{left:value,right:value};})"};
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
      r3 = make20421(r1);
      r0 = 13728621516086.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.processInsetInline = r3;
      return r1;
    }, env);
  }

  // F20419 · pnpm_insetsTs1
  function make20419(env) {
    return H.capture(function pnpm_insetsTs1(arg1) {
      "use strict";
      const value = {top: null, bottom: null, left: null, right: null};
      value.top = arg1;
      value.bottom = arg1;
      value.left = arg1;
      value.right = arg1;
      return value;
    }, env);
  }

  // F20420 · pnpm_insetsTs2
  function make20420(env) {
    return H.capture(function pnpm_insetsTs2(arg1) {
      "use strict";
      const value = {top: null, bottom: null};
      value.top = arg1;
      value.bottom = arg1;
      return value;
    }, env);
  }

  // F20421 · pnpm_insetsTs3
  function make20421(env) {
    return H.capture(function pnpm_insetsTs3(arg1) {
      "use strict";
      const value = {left: null, right: null};
      value.left = arg1;
      value.right = arg1;
      return value;
    }, env);
  }

  return make656(void 0);
};

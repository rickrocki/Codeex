// Metro 681 · installShareableHostUnpacker
module.exports = function(H) {
  // F682
  function make682(env) {
    return H.capture(function module681(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.installShareableHostUnpacker = r1;
      r6 = [];
      r3 = {code: "(function installShareableHostUnpacker_Pnpm_shareableHostUnpackerNativeTs1(){function shareableHostUnpacker(initial,hostDecorator){let hostShareable={isHost:true,__shareableRef:true,value:initial};if(hostDecorator){hostShareable=hostDecorator(hostShareable);}const shareable=hostShareable;return shareable;}globalThis.__shareableHostUnpacker=shareableHostUnpacker;})"};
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
      r3 = make20487(r1);
      r0 = 6370281244802.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.installShareableHostUnpacker = r3;
      return r1;
    }, env);
  }

  // F20487 · installShareableHostUnpacker
  function make20487(env) {
    return H.capture(function installShareableHostUnpacker() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.__shareableHostUnpacker = make30884(void 0);
      return void 0;
    }, env);
  }

  // F30884 · shareableHostUnpacker
  function make30884(env) {
    return H.capture(function shareableHostUnpacker(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg2;
      r2 = {isHost: true, __shareableRef: true, value: null};
      r1 = arg1;
      r2.value = r1;
      r1 = r2;
      if (r3) {
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  return make682(void 0);
};

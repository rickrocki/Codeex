// Metro 1573 · ghQueueMicrotask
module.exports = function(H) {
  // F1574
  function make1574(env) {
    return H.capture(function module1573(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = exports;
      r4 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r6, r7, [r3, r5, r2]);
      r1 = void 0;
      r3.ghQueueMicrotask = r1;
      r2 = r4.setImmediate;
      if (!(typeof r2 === "function")) {
        r2 = r4.requestAnimationFrame;
        if (!(typeof r2 === "function")) {
          r5 = H.globalValue("queueMicrotask");
          r2 = r5.bind;
          r0 = null;
          r2 = Reflect.apply(r2, r5, [r0]);
        } else {
          r6 = H.globalValue("requestAnimationFrame");
          r5 = r6.bind;
          r0 = null;
          r2 = Reflect.apply(r5, r6, [r0]);
        }
      } else {
        r5 = H.globalValue("setImmediate");
        r4 = r5.bind;
        r0 = null;
        r2 = Reflect.apply(r4, r5, [r0]);
      }
      r3.ghQueueMicrotask = r2;
      return r1;
    }, env);
  }

  return make1574(void 0);
};

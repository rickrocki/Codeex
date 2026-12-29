// Metro 1623 · useIsomorphicLayoutEffect
module.exports = function(H) {
  // F1624
  function make1624(env) {
    return H.capture(function module1623(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = metroRequire;
            r5 = exports;
            r6 = dependencies;
            r4 = globalThis;
            r11 = H.globalValue("Object");
            r10 = r11.defineProperty;
            r8 = "__esModule";
            r7 = {value: true};
            r7 = Reflect.apply(r10, r11, [r5, r8, r7]);
            r2 = void 0;
            r5.useIsomorphicLayoutEffect = r2;
            r7 = r6[0];
            r8 = Reflect.apply(r9, r2, [r7]);
            r7 = r8.default;
            r6 = r6[1];
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = Reflect.apply(r7, r8, [r6]);
            r7 = r4.window;
            r0 = !(typeof r7 === "undefined");
            if (typeof r7 === "undefined") { block = 115; continue; }
            r7 = H.globalValue("window");
            r7 = r7.document;
            r0 = !(typeof r7 === "undefined");
          case 115:
            if (!r0) { block = 141; continue; }
            r7 = H.globalValue("window");
            r7 = r7.document;
            r7 = r7.createElement;
            r0 = !(typeof r7 === "undefined");
          case 141:
            r7 = r4.navigator;
            r1 = !(typeof r7 === "undefined");
            if (typeof r7 === "undefined") { block = 180; continue; }
            r4 = H.globalValue("navigator");
            r7 = r4.product;
            r4 = "ReactNative";
            r1 = r7 === r4;
          case 180:
            r0 = !r0;
            r0 = !r0;
            if (r0) { block = 204; continue; }
            if (r1) { block = 204; continue; }
            r4 = r6.default;
            r4 = r4.useEffect;
            block = 215; continue;
          case 204:
            r6 = r6.default;
            r4 = r6.useLayoutEffect;
          case 215:
            r5.useIsomorphicLayoutEffect = r4;
            return r2;
        }
      }
    }, env);
  }

  return make1624(void 0);
};

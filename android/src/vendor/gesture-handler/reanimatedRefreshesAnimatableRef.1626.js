// Metro 1626 · reanimatedRefreshesAnimatableRef
module.exports = function(H) {
  // F1627
  function make1627(env) {
    return H.capture(function module1626(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r2 = exports;
              r0 = globalThis;
              r5 = H.globalValue("Object");
              r4 = r5.defineProperty;
              r3 = "__esModule";
              r0 = {value: true};
              r0 = Reflect.apply(r4, r5, [r2, r3, r0]);
              r0 = make11578(r1);
              r2.reanimatedRefreshesAnimatableRef = r0;
              r0 = false;
              r1[0] = r0;
              handler = 121;
              r2 = metroRequire;
              r0 = dependencies;
              r0 = r0[0];
              r4 = void 0;
              r0 = Reflect.apply(r2, r4, [r0]);
              r2 = r0.default;
              r3 = null;
              r5 = r2 == r3;
              r0 = void 0;
              if (r5) { block = 110; continue; }
              r2 = r2.prototype;
              r3 = r2 == r3;
              r0 = void 0;
              if (r3) { block = 110; continue; }
              r0 = r2._refreshComponentRef;
            case 110:
              handler = 121;
              r0 = typeof r0 === "function";
              r1[0] = r0;
              block = 123; continue;
            case 121:
              handler = -1;
              r0 = caught;
            case 123:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F11578 · reanimatedRefreshesAnimatableRef
  function make11578(env) {
    return H.capture(function reanimatedRefreshesAnimatableRef() {
      return env[0];
    }, env);
  }

  return make1627(void 0);
};

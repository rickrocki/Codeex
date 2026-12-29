// Metro 912 · getRelativeCoords
module.exports = function(H) {
  // F913
  function make913(env) {
    return H.capture(function module912(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.getRelativeCoords = r2;
      r6 = [];
      r4 = {code: "(function getRelativeCoords_Pnpm_getRelativeCoordsTs1(animatedRef,absoluteX,absoluteY){let[measure]=this.__closure;const parentCoords=measure(animatedRef);if(parentCoords===null){return null;}return{x:absoluteX-parentCoords.pageX,y:absoluteY-parentCoords.pageY};})"};
      r6[0] = r4;
      r4 = dependencies;
      r7 = r4[0];
      r4 = metroRequire;
      r4 = Reflect.apply(r4, r2, [r7]);
      r4 = r4.measure;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make21002(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 12536215291759.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.getRelativeCoords = r4;
      return r2;
    }, env);
  }

  // F21002 · getRelativeCoords
  function make21002(env) {
    return H.capture(function getRelativeCoords(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r0 = void 0;
      r1 = arg1;
      r2 = Reflect.apply(r2, r0, [r1]);
      r0 = null;
      if (!(r2 === r0)) {
        r5 = arg2;
        r3 = arg3;
        r1 = {x: null, y: null};
        r4 = r2.pageX;
        r4 = r5 - r4;
        r1.x = r4;
        r2 = r2.pageY;
        r2 = r3 - r2;
        r1.y = r2;
        return r1;
      }
      return r0;
    }, env);
  }

  return make913(void 0);
};

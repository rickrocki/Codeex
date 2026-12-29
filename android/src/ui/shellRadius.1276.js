// Metro 1276 · shellRadius
module.exports = function(H) {
  // F1277
  function make1277(env) {
    return H.capture(function module1276(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.shellRadius = r2;
      r6 = [];
      r4 = {code: "(function shellRadius_shellRadiusTs1(compact,drawerProgress=0){let[PAGE_CARD_RADIUS,FLOAT_START]=this.__closure;if(!compact)return PAGE_CARD_RADIUS;if(drawerProgress<=FLOAT_START)return 0;const fraction=Math.min(1,(drawerProgress-FLOAT_START)/(1-FLOAT_START));return PAGE_CARD_RADIUS*fraction;})"};
      r6[0] = r4;
      r4 = dependencies;
      r7 = r4[0];
      r4 = metroRequire;
      r4 = Reflect.apply(r4, r2, [r7]);
      r4 = r4.PAGE_CARD_RADIUS;
      r6[1] = r4;
      r0 = 0.5;
      r6[2] = r0;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r10 = r6;
      r7 = H.begin(r10);
      r6 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r9 = void 0;
      if (!(r1)) {
        r8 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[0] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r4[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make22189(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 9704284547240.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.shellRadius = r4;
      return r2;
    }, env);
  }

  // F22189 · shellRadius
  function make22189(env) {
    return H.capture(function shellRadius(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arguments[1];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = 0;
      }
      r3 = env;
      r4 = arg1;
      if (!(r4)) {
        r4 = r3[0];
        return r4;
      }
      r7 = r3[1];
      if (!(r6 <= r7)) {
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r6 = r6 - r7;
        r1 = 1;
        r0 = r1 - r7;
        r0 = r6 / r0;
        r4 = Reflect.apply(r4, r5, [r1, r0]);
        r3 = r3[0];
        r3 = r3 * r4;
        return r3;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  return make1277(void 0);
};

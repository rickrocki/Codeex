// Metro 606 · pushRing
module.exports = function(H) {
  // F607
  function make607(env) {
    return H.capture(function module606(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DIAGNOSTIC_MESSAGE_MAX = void 0;
      exports.DIAGNOSTIC_RING_MAX = void 0;
      exports.DIAGNOSTIC_STACK_MAX = void 0;
      exports.pushRing = make5823(void 0);
      exports.trimText = make5822(scope);
      exports.DIAGNOSTIC_RING_MAX = 40;
      exports.DIAGNOSTIC_MESSAGE_MAX = 300;
      exports.DIAGNOSTIC_STACK_MAX = 2000;
      scope[0] = "…";
      return void 0;
    }, env);
  }

  // F5822 · trimText
  function make5822(env) {
    return H.capture(function trimText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r3 = r2.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r7 = arg2;
          r3 = globalThis;
          r4 = H.globalValue("Number");
          r3 = r4.isFinite;
          r3 = Reflect.apply(r3, r4, [r7]);
          if (r3) {
            if (!(r7 <= r0)) {
              r3 = r2.length;
              if (!(r3 <= r7)) {
                r3 = env;
                r1 = 1;
                if (!(r7 === r1)) {
                  r6 = r2.slice;
                  r5 = r3[0];
                  r4 = r5.length;
                  r4 = r7 - r4;
                  r4 = Reflect.apply(r6, r2, [r0, r4]);
                  r4 = r4 + r5;
                  return r4;
                }
                r3 = r3[0];
                return r3;
              }
              return r2;
            }
          }
          r2 = "";
          return r2;
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F5823 · pushRing
  function make5823(env) {
    return H.capture(function pushRing(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg3;
      r1 = globalThis;
      r2 = H.globalValue("Number");
      r1 = r2.isFinite;
      r1 = Reflect.apply(r1, r2, [r5]);
      if (r1) {
        r0 = 0;
        if (!(r5 <= r0)) {
          r3 = arg1;
          r1 = r3.length;
          if (!(r1 >= r5)) {
            r1 = r3.slice;
            r1 = Reflect.apply(r1, r3, []);
          } else {
            r2 = r3.slice;
            r4 = r3.length;
            r4 = r4 - r5;
            r0 = 1;
            r0 = r4 + r0;
            r1 = Reflect.apply(r2, r3, [r0]);
          }
          r3 = arg2;
          r2 = r1.push;
          r2 = Reflect.apply(r2, r1, [r3]);
          return r1;
        }
      }
      r1 = [];
      return r1;
    }, env);
  }

  return make607(void 0);
};

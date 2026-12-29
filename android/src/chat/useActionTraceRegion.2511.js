// Metro 2511 · useActionTraceRegion
module.exports = function(H) {
  // F2512
  function make2512(env) {
    return H.capture(function module2511(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useActionTraceRegion = make17192(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17192 · useActionTraceRegion
  function make17192(env) {
    return H.capture(function useActionTraceRegion(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(env);
      r6 = arg1;
      r1[0] = r6;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = "";
      }
      r1[1] = r2;
      r1[2] = r0;
      r4 = "left";
      r2 = "left-drawer";
      if (!(r6 === r2)) {
        r3 = r6.startsWith;
        r2 = "right-";
        r3 = Reflect.apply(r3, r6, [r2]);
        r2 = "right";
        if (!(r3)) {
          r3 = "center";
          r5 = "tablet";
          if (!(!(r6 === r5))) {
            r3 = void 0;
          }
          r2 = r3;
        }
        r4 = r2;
      }
      r2 = env;
      r5 = r2[0];
      r3 = r2[1];
      r3 = r3[1];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.beginActionWork;
      r3 = Reflect.apply(r3, r0, [r4]);
      r1[2] = r3;
      r2 = r2[2];
      r2 = r2.useLayoutEffect;
      r1 = make27620(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F27620
  function make27620(env) {
    return H.capture(function fn27620() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.endActionWork;
      r6 = r1[0];
      r7 = r1[1];
      r5 = "";
      if (r7) {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r2 = ":";
        r5 = Reflect.apply(r4, r2, [r7]);
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r2 = "render:";
      r2 = Reflect.apply(r4, r2, [r6, r5]);
      r1 = r1[2];
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  return make2512(void 0);
};

// Metro 990 · RNSVGFeComposite
module.exports = function(H) {
  // F991
  function make991(env) {
    return H.capture(function module990(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = H.scope(env);
      r4 = metroRequire;
      r2 = exports;
      r3 = dependencies;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
      r0 = void 0;
      r2.__INTERNAL_VIEW_CONFIG = r0;
      r2.default = r0;
      r5 = r3[0];
      r5 = Reflect.apply(r4, r0, [r5]);
      r3 = r3[1];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.NativeComponentRegistry;
      r3 = {uiViewClassName: "RNSVGFeComposite", validAttributes: null};
      r4 = {x: true, y: true, width: true, height: true, result: true, in1: true, in2: true, operator1: true, k1: true, k2: true, k3: true, k4: true};
      r3.validAttributes = r4;
      r2.__INTERNAL_VIEW_CONFIG = r3;
      r1[0] = r3;
      r4 = r5.get;
      r3 = "RNSVGFeComposite";
      r1 = make7730(r1);
      r1 = Reflect.apply(r4, r5, [r3, r1]);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7730
  function make7730(env) {
    return H.capture(function fn7730() {
      return env[0];
    }, env);
  }

  return make991(void 0);
};

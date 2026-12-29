// Metro 1445 · announceForScreenReader
module.exports = function(H) {
  // F1446
  function make1446(env) {
    return H.capture(function module1445(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.announceForScreenReader = make10056(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F10056 · announceForScreenReader
  function make10056(env) {
    return H.capture(function announceForScreenReader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r4 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r4 = Reflect.apply(r1, r2, []);
      }
      if (!(r4)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r1 = r1[0];
      r2 = r1.AccessibilityInfo;
      r3 = r2.announceForAccessibilityWithOptions;
      if (!(typeof r3 === "function")) {
        r5 = r1.AccessibilityInfo;
        r2 = r5.announceForAccessibility;
        r2 = Reflect.apply(r2, r5, [r4]);
        r0 = void 0;
        return r0;
      }
      r5 = r3.call;
      r2 = r1.AccessibilityInfo;
      r1 = {queue: false, priority: "default"};
      if (!(r5 === Function.prototype.call)) {
        r5 = Reflect.apply(r5, r3, [r2, r4, r1]);
      } else {
        r1 = Reflect.apply(r3, r2, [r4, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1446(void 0);
};

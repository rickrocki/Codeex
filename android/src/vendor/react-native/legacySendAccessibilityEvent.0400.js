// Metro 400 · legacySendAccessibilityEvent
module.exports = function(H) {
  // F401
  function make401(env) {
    return H.capture(function module400(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      exports.default = make5393(scope);
      return void 0;
    }, env);
  }

  // F5393 · legacySendAccessibilityEvent
  function make5393(env) {
    return H.capture(function legacySendAccessibilityEvent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = arg1;
      r4 = arg2;
      r2 = "focus";
      if (!(!(r4 === r2))) {
        r2 = r1[1];
        r6 = r2.default;
        r2 = r1[0];
        r5 = r2.default;
        r5 = r5.sendAccessibilityEvent;
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r2.default;
        r2 = r6.getConstants;
        r2 = Reflect.apply(r2, r6, []);
        r2 = r2.AccessibilityEventTypes;
        r2 = r2.typeViewFocused;
        r2 = Reflect.apply(r5, r0, [r3, r2]);
      }
      r2 = "click";
      if (!(!(r4 === r2))) {
        r2 = r1[1];
        r4 = r2.default;
        r1 = r1[0];
        r2 = r1.default;
        r2 = r2.sendAccessibilityEvent;
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r1.default;
        r1 = r4.getConstants;
        r1 = Reflect.apply(r1, r4, []);
        r1 = r1.AccessibilityEventTypes;
        r1 = r1.typeViewClicked;
        r1 = Reflect.apply(r2, r0, [r3, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make401(void 0);
};

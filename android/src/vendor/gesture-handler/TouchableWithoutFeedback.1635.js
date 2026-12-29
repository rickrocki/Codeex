// Metro 1635 · TouchableWithoutFeedback
module.exports = function(H) {
  // F1636
  function make1636(env) {
    return H.capture(function module1635(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[0] = value6;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      scope[1] = imported5;
      exports.default = make11602(scope);
      return void 0;
    }, env);
  }

  // F11602 · TouchableWithoutFeedback
  function make11602(env) {
    return H.capture(function TouchableWithoutFeedback(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r8 = r6.delayLongPress;
      r2 = void 0;
      if (!(!(r8 === r2))) {
        r8 = 600;
      }
      r7 = r6.extraButtonProps;
      if (!(!(r7 === r2))) {
        r7 = {rippleColor: "transparent", exclusive: true};
      }
      r3 = env;
      r11 = {};
      r1 = null;
      r9 = Object.setPrototypeOf({delayLongPress: 0, extraButtonProps: 0}, r1);
      r10 = r6;
      r10 = H.spread(r11, r10, r9);
      r4 = r3[1];
      r5 = r4.jsx;
      r3 = r3[0];
      r4 = r3.default;
      r3 = {delayLongPress: null, extraButtonProps: null};
      r3.delayLongPress = r8;
      r3.extraButtonProps = r7;
      r11 = r3;
      r6 = H.spread(r11, r10);
      r3 = Reflect.apply(r5, r2, [r4, r3]);
      return r3;
    }, env);
  }

  return make1636(void 0);
};

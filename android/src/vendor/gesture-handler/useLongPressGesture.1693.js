// Metro 1693 · useLongPressGesture
module.exports = function(H) {
  // F1694
  function make1694(env) {
    return H.capture(function module1693(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make11758(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useLongPressGesture = make11759(scope);
      const global_Map = H.globalValue("Map");
      const value2 = [];
      const value3 = ["minDuration", "minDurationMs"];
      value2[0] = value3;
      const value4 = ["maxDistance", "maxDist"];
      value2[1] = value4;
      const value5 = Reflect.construct(global_Map, [value2]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[2] = value6;
      const value7 = {};
      scope[4] = value7;
      return void 0;
    }, env);
  }

  // F11758 · transformLongPressProps
  function make11758(env) {
    return H.capture(function transformLongPressProps(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.shouldCancelWhenOutside;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r0 = true;
        r1.shouldCancelWhenOutside = r0;
      }
      return r1;
    }, env);
  }

  // F11759 · useLongPressGesture
  function make11759(env) {
    return H.capture(function useLongPressGesture() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = arguments[0];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = r2[4];
      }
      r4 = r2[0];
      r1 = r2[1];
      r3 = r1[0];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.useClonedAndRemappedConfig;
      r3 = r2[2];
      r2 = r2[3];
      r3 = Reflect.apply(r5, r0, [r6, r3, r2]);
      r2 = r1[1];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.useGesture;
      r1 = r1[2];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.SingleGestureName;
      r1 = r1.LongPress;
      r1 = Reflect.apply(r2, r0, [r1, r3]);
      return r1;
    }, env);
  }

  return make1694(void 0);
};

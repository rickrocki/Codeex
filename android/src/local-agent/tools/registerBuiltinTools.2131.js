// Metro 2131 · registerBuiltinTools
module.exports = function(H) {
  // F2132
  function make2132(env) {
    return H.capture(function module2131(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.registerBuiltinTools = make14994(scope);
      return void 0;
    }, env);
  }

  // F14994 · registerBuiltinTools
  function make14994(env) {
    return H.capture(function registerBuiltinTools() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r4 = r1[0];
        r3 = r1[1];
        r3 = r3[0];
        r3 = Reflect.apply(r4, r0, [r3]);
        r2 = r3.sourceLocalAgentText;
      }
      r3 = r1[0];
      r1 = r1[1];
      r4 = r1[1];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.registerDeviceTools;
      r4 = Reflect.apply(r4, r0, [r2]);
      r4 = r1[2];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.registerBatchTools;
      r4 = Reflect.apply(r4, r0, [r2]);
      r4 = r1[3];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.registerMediaTools;
      r4 = Reflect.apply(r4, r0, [r2]);
      r4 = r1[4];
      r4 = Reflect.apply(r3, r0, [r4]);
      r4 = r4.registerLearningTools;
      r4 = Reflect.apply(r4, r0, [r2]);
      r1 = r1[5];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.registerWebSearchTool;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  return make2132(void 0);
};

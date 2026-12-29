// Metro 1766 · noteNet
module.exports = function(H) {
  // F1767
  function make1767(env) {
    return H.capture(function module1766(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.noteNet = void 0;
      scope[2] = 4000;
      const value2 = [];
      scope[3] = value2;
      exports.noteNet = make12196(scope);
      return void 0;
    }, env);
  }

  // F12196 · noteNet
  function make12196(env) {
    return H.capture(function noteNet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = r3[0];
              r1 = r3[1];
              r4 = r1[0];
              r0 = void 0;
              r4 = Reflect.apply(r2, r0, [r4]);
              r4 = r4.devCaptureEnabled;
              r4 = Reflect.apply(r4, r0, []);
              if (r4) { block = 59; continue; }
              r1 = r1[1];
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r1.actionTraceActive;
              r1 = Reflect.apply(r1, r0, []);
              if (r1) { block = 59; continue; }
              return r0;
            case 59:
              handler = 128;
              r4 = arg1;
              r2 = r3[3];
              r1 = r2.push;
              r1 = Reflect.apply(r1, r2, [r4]);
              r1 = r2.length;
              r3 = r3[2];
              if (!(r1 > r3)) { block = 112; continue; }
              r4 = r2.splice;
              r1 = r2.length;
              r3 = r1 - r3;
              r1 = 0;
              r1 = Reflect.apply(r4, r2, [r1, r3]);
            case 112:
              handler = 128;
              r1 = globalThis;
              r1 = H.globalValue("globalThis");
              r1.__dshNetLog = r2;
              block = 130; continue;
            case 128:
              handler = -1;
              r1 = caught;
            case 130:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1767(void 0);
};

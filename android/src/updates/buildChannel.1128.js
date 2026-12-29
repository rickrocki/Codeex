// Metro 1128 · buildChannel
module.exports = function(H) {
  // F1129
  function make1129(env) {
    return H.capture(function module1128(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make8355(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildChannel = make8356(scope);
      exports.channelIsPaid = make8357(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = null;
      return void 0;
    }, env);
  }

  // F8355 · readMeta
  function make8355(env) {
    return H.capture(function readMeta() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r1 = void 0;
              r0 = void 0;
              handler = 109;
              r2 = env;
              r2 = r2[2];
              r2 = r2.NativeModules;
              r2 = r2.DSHAppMeta;
              r3 = r2;
              r5 = null;
              r5 = r2 == r5;
              r4 = void 0;
              if (r5) { block = 44; continue; }
              r4 = r2.getBuildMetadata;
            case 44:
              handler = 109;
              r2 = "";
              if (!r4) { block = 64; continue; }
              r4 = r3;
              r3 = r4.getBuildMetadata;
              r2 = Reflect.apply(r3, r4, []);
            case 64:
              handler = 109;
              r1 = r2;
              if (!r2) { block = 105; continue; }
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = Reflect.apply(r2, r3, [r1]);
              r0 = r1;
              if (!r1) { block = 105; continue; }
              r1 = r0;
              if (typeof r1 === "object") { block = 107; continue; }
            case 105:
              handler = 109;
              block = 111; continue;
            case 107:
              handler = -1;
              return r0;
            case 109:
              handler = -1;
              r0 = caught;
            case 111:
              handler = -1;
              r0 = {};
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

  // F8356 · buildChannel
  function make8356(env) {
    return H.capture(function buildChannel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[3];
      if (!(r1)) {
        r6 = r3[0];
        r2 = r3[1];
        r4 = r2[1];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r5 = r4.resolveChannel;
        r4 = r3[4];
        r4 = Reflect.apply(r4, r0, []);
        r2 = r2[2];
        r2 = Reflect.apply(r6, r0, [r2]);
        r6 = r2.runtimePlatform;
        r2 = "android";
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = Reflect.apply(r5, r0, [r4, r2]);
        r3[3] = r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F8357 · channelIsPaid
  function make8357(env) {
    return H.capture(function channelIsPaid() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r7 = r4[0];
      r3 = r4[1];
      r1 = r3[1];
      r0 = void 0;
      r1 = Reflect.apply(r7, r0, [r1]);
      r2 = r1.isPaidChannel;
      r1 = r4[3];
      if (!(r1)) {
        r5 = r3[1];
        r5 = Reflect.apply(r7, r0, [r5]);
        r6 = r5.resolveChannel;
        r5 = r4[4];
        r5 = Reflect.apply(r5, r0, []);
        r3 = r3[2];
        r3 = Reflect.apply(r7, r0, [r3]);
        r7 = r3.runtimePlatform;
        r3 = "android";
        r3 = Reflect.apply(r7, r0, [r3]);
        r3 = Reflect.apply(r6, r0, [r5, r3]);
        r4[3] = r3;
        r1 = r3;
      }
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make1129(void 0);
};

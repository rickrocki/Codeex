// Metro 1127 · buildPackageName
module.exports = function(H) {
  // F1128
  function make1128(env) {
    return H.capture(function module1127(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make8352(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildPackageName = make8354(scope);
      exports.isDevBuildPackage = make8353(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = null;
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F8352 · readMeta
  function make8352(env) {
    return H.capture(function readMeta() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = void 0;
              r2 = void 0;
              r1 = void 0;
              r3 = r0[2];
              if (r3) { block = 143; continue; }
              r3 = true;
              r0[2] = r3;
              handler = 127;
              r3 = r0[0];
              r3 = r3.NativeModules;
              r3 = r3.DSHAppMeta;
              r4 = r3;
              r6 = null;
              r6 = r3 == r6;
              r5 = void 0;
              if (r6) { block = 60; continue; }
              r5 = r3.getBuildMetadata;
            case 60:
              handler = 127;
              r3 = "";
              if (!r5) { block = 80; continue; }
              r5 = r4;
              r4 = r5.getBuildMetadata;
              r3 = Reflect.apply(r4, r5, []);
            case 80:
              handler = 127;
              r2 = r3;
              if (!r3) { block = 125; continue; }
              r3 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r2 = Reflect.apply(r3, r4, [r2]);
              r1 = r2;
              if (!r2) { block = 125; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 125; continue; }
              r0[1] = r1;
            case 125:
              handler = 127;
              block = 129; continue;
            case 127:
              handler = -1;
              r1 = caught;
            case 129:
              handler = -1;
              r1 = r0[1];
              r2 = null;
              if (!(r1 == r2)) { block = 141; continue; }
              r1 = {};
            case 141:
              handler = -1;
              return r1;
            case 143:
              handler = -1;
              r0 = r0[1];
              r1 = null;
              if (!(r0 == r1)) { block = 155; continue; }
              r0 = {};
            case 155:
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

  // F8353 · isDevBuildPackage
  function make8353(env) {
    return H.capture(function isDevBuildPackage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[3];
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, []);
      r1 = r2.debuggable;
      r0 = true;
      if (!(r1 === r0)) {
        r3 = r2.packageName;
        r1 = typeof r3 === "string";
        if (!(!(typeof r3 === "string"))) {
          r4 = r2.packageName;
          r3 = r4.endsWith;
          r2 = ".debug";
          r1 = Reflect.apply(r3, r4, [r2]);
        }
        return r1;
      }
      return r0;
    }, env);
  }

  // F8354 · buildPackageName
  function make8354(env) {
    return H.capture(function buildPackageName() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r3 = r3[3];
      r2 = void 0;
      r3 = Reflect.apply(r3, r2, []);
      r4 = r3.packageName;
      r3 = null;
      if (!(!(typeof r4 === "string"))) {
        r5 = r4.length;
        r0 = 0;
        r2 = r5 > r0;
        r3 = null;
        if (r2) {
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  return make1128(void 0);
};

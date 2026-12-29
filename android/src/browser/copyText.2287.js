// Metro 2287 · copyText
module.exports = function(H) {
  // F2288
  function make2288(env) {
    return H.capture(function module2287(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.copyText = make16083(scope);
      exports.openInSystemBrowser = make16082(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F16082 · openInSystemBrowser
  function make16082(env) {
    return H.capture(function openInSystemBrowser(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = r2.trim;
      r3 = Reflect.apply(r1, r2, []);
      r2 = new RegExp("^https?:\\/\\/", "i");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = env;
      r1 = r1[0];
      r2 = r1.Linking;
      r1 = r2.openURL;
      r3 = Reflect.apply(r1, r2, [r3]);
      r2 = r3.catch;
      r0 = void 0;
      r1 = make26530(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F16083 · copyText
  function make16083(env) {
    return H.capture(function copyText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r1 = r2.length;
              r0 = 0;
              if (r1 === r0) { block = 46; continue; }
              handler = 40;
              r0 = env;
              r0 = r0[0];
              r1 = r0.Clipboard;
              r0 = r1.setString;
              r0 = Reflect.apply(r0, r1, [r2]);
              block = 42; continue;
            case 40:
              handler = -1;
              r0 = caught;
            case 42:
              handler = -1;
              r0 = void 0;
              return r0;
            case 46:
              handler = -1;
              r0 = void 0;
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

  // F26530
  function make26530(env) {
    return H.capture(function fn26530() {
      return void 0;
    }, env);
  }

  return make2288(void 0);
};

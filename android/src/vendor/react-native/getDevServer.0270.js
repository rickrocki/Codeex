// Metro 270 · getDevServer
module.exports = function(H) {
  // F271
  function make271(env) {
    return H.capture(function module270(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4685(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      scope[3] = "http://localhost:8081/";
      return void 0;
    }, env);
  }

  // F4685 · getDevServer
  function make4685(env) {
    return H.capture(function getDevServer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = r2[0];
        r4 = r1.default;
        r1 = r4.getConstants;
        r1 = Reflect.apply(r1, r4, []);
        r5 = r1.scriptURL;
        r4 = r5.match;
        r1 = new RegExp("^https?:\\/\\/.*?\\/", "");
        r6 = Reflect.apply(r4, r5, [r1]);
        r1 = null;
        if (r6) {
          r1 = r6[0];
        }
        r2[1] = r1;
        r4 = null;
        if (r6) {
          r4 = r5;
        }
        r2[2] = r4;
        r3 = r1;
      }
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = r2[3];
      }
      r1 = {url: null, fullBundleUrl: null, bundleLoadedFromServer: null};
      r1.url = r3;
      r3 = r2[2];
      r1.fullBundleUrl = r3;
      r2 = r2[1];
      r0 = r2 !== r0;
      r1.bundleLoadedFromServer = r0;
      return r1;
    }, env);
  }

  return make271(void 0);
};

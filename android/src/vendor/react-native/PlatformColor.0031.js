// Metro 31 · PlatformColor
module.exports = function(H) {
  // F32
  function make32(env) {
    return H.capture(function module31(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PlatformColor = void 0;
      exports.normalizeColorObject = void 0;
      exports.processColorObject = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      exports.PlatformColor = make3239(scope);
      exports.normalizeColorObject = make3240(void 0);
      exports.processColorObject = make3241(void 0);
      return void 0;
    }, env);
  }

  // F3239 · PlatformColor
  function make3239(env) {
    return H.capture(function PlatformColor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r5 = 0;
      r3 = H.rest(arguments, r5);
      r2 = env;
      r2 = r2[0];
      r2 = r2.default;
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r3]);
      r4 = r2.names;
      r3 = r2.fallback;
      r1 = null;
      if (!(r3 == r1)) {
        r2 = {resource_paths: null, fallback: null};
        r2.resource_paths = r4;
        r2.fallback = r3;
      } else {
        r3 = {resource_paths: null};
        r3.resource_paths = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F3240 · normalizeColorObject
  function make3240(env) {
    return H.capture(function normalizeColorObject(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = "resource_paths";
      r0 = r2 in r1;
      if (!(r0)) {
        r0 = null;
        return r0;
      }
      return r1;
    }, env);
  }

  // F3241 · processColorObject
  function make3241(env) {
    return H.capture(function processColorObject(arg1) {
      return arg1;
    }, env);
  }

  return make32(void 0);
};

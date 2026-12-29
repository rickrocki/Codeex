// Metro 1242 · imageDecodeResizeMethod
module.exports = function(H) {
  // F1243
  function make1243(env) {
    return H.capture(function module1242(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.imageDecodeResizeMethod = make9564(scope);
      exports.isAnimatedImageUri = make9563(scope);
      const value2 = new RegExp("^(?:data:image\\/gif[;,]|.*\\.gif(?:[?#]|$))", "i");
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F9563 · isAnimatedImageUri
  function make9563(env) {
    return H.capture(function isAnimatedImageUri(arg1) {
      const value = env[0];
      const get_test = value.test;
      return Reflect.apply(get_test, value, [arg1]);
    }, env);
  }

  // F9564 · imageDecodeResizeMethod
  function make9564(env) {
    return H.capture(function imageDecodeResizeMethod(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arguments[1];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = true;
      }
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r2 = r3.test;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        if (!(r1)) {
          r1 = "auto";
          return r1;
        }
        r1 = "resize";
        return r1;
      }
      r1 = "none";
      return r1;
    }, env);
  }

  return make1243(void 0);
};

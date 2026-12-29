// Metro 317 · isPublicInstance
module.exports = function(H) {
  // F318
  function make318(env) {
    return H.capture(function module317(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isPublicInstance = make5022(void 0);
      return void 0;
    }, env);
  }

  // F5022 · isPublicInstance
  function make5022(env) {
    return H.capture(function isPublicInstance(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r5 = arg1;
      r3 = null;
      r1 = r5 != r3;
      if (r1) {
        r6 = r5.__nativeTag;
        r2 = r6 != r3;
        if (!(r2)) {
          r0 = r5 != r3;
          if (r0) {
            r6 = r5._internalInstanceHandle;
            r0 = r6 != r3;
          }
          if (r0) {
            r6 = r5._internalInstanceHandle;
            r6 = r6.stateNode;
            r0 = r6 != r3;
          }
          if (r0) {
            r5 = r5._internalInstanceHandle;
            r5 = r5.stateNode;
            r5 = r5.canonical;
            r0 = r5 != r3;
          }
          r2 = r0;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make318(void 0);
};

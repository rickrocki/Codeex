// Metro 2313 · previewFrameOf
module.exports = function(H) {
  // F2314
  function make2314(env) {
    return H.capture(function module2313(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.previewFrameOf = make16212(void 0);
      exports.previewViewportScript = make16213(void 0);
      return void 0;
    }, env);
  }

  // F16212 · previewFrameOf
  function make16212(env) {
    return H.capture(function previewFrameOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r5 = arg3;
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = r3;
      }
      r1 = 0;
      r2 = r5 > r1;
      r0 = 1;
      r4 = r0;
      if (r2) {
        r6 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r3 = r3 / r5;
        r4 = Reflect.apply(r6, r7, [r0, r3]);
      }
      r6 = arg2;
      r3 = {width: null, height: null, scale: null};
      r3.width = r5;
      r5 = r6;
      if (!(!(r4 > r1))) {
        r5 = r6 / r4;
      }
      r3.height = r5;
      r3.scale = r4;
      return r3;
    }, env);
  }

  // F16213 · previewViewportScript
  function make16213(env) {
    return H.capture(function previewViewportScript(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r9 = arg1;
      r0 = null;
      r1 = r9 == r0;
      r5 = "null";
      if (!(r1)) {
        r8 = arg2;
        r6 = globalThis;
        r4 = H.globalValue("JSON");
        r3 = r4.stringify;
        r2 = {width: null, height: null};
        r10 = H.globalValue("Math");
        r7 = r10.round;
        r7 = Reflect.apply(r7, r10, [r9]);
        r2.width = r7;
        r7 = H.globalValue("Math");
        r6 = r7.round;
        if (!(!(r8 == r0))) {
          r8 = r9;
        }
        r6 = Reflect.apply(r6, r7, [r8]);
        r2.height = r6;
        r5 = Reflect.apply(r3, r4, [r2]);
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = H.text[43];
      r2 = "(function () {\n  var target = ";
      r2 = Reflect.apply(r4, r2, [r5, r3]);
      return r2;
    }, env);
  }

  return make2314(void 0);
};

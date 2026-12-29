// Metro 1119 · isFileURI
module.exports = function(H) {
  // F1120
  function make1120(env) {
    return H.capture(function module1119(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = new RegExp("^ReactNativeBlobUtil-(file|content):\\/\\/", "");
      scope[0] = value2;
      const value3 = {isFileURI: null, removeURIScheme: null, unwrapFileURI: null, wrap: null};
      value3.isFileURI = make8274(scope);
      value3.removeURIScheme = make8275(void 0);
      value3.unwrapFileURI = make8276(scope);
      value3.wrap = make8277(void 0);
      exports.default = value3;
      return void 0;
    }, env);
  }

  // F8274 · isFileURI
  function make8274(env) {
    return H.capture(function isFileURI(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r1 = env;
        r2 = r1[0];
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F8275 · removeURIScheme
  function make8275(env) {
    return H.capture(function removeURIScheme(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg2;
            if (r9) { block = 9; continue; }
            r9 = 1;
          case 9:
            r7 = arg1;
            r0 = 0;
            r4 = r0 < r9;
            r5 = globalThis;
            r3 = void 0;
            r8 = "";
            r1 = 1;
            r6 = r7;
            if (!r4) { block = 82; continue; }
          case 35:
            r10 = H.globalValue("String");
            r12 = Reflect.apply(r10, r3, [r7]);
            r11 = r12.replace;
            r10 = new RegExp("^[^:]+:\\/\\/", "");
            r7 = Reflect.apply(r11, r12, [r10, r8]);
            r0 = r0 + r1;
            r6 = r7;
            if (r0 < r9) { block = 35; continue; }
          case 82:
            r5 = H.globalValue("String");
            r5 = Reflect.apply(r5, r3, [r6]);
            return r5;
        }
      }
    }, env);
  }

  // F8276 · unwrapFileURI
  function make8276(env) {
    return H.capture(function unwrapFileURI(arg1) {
      const global_String = H.globalValue("String");
      const value = global_String(arg1);
      const get_replace = value.replace;
      const value2 = env[0];
      return Reflect.apply(get_replace, value, [value2, ""]);
    }, env);
  }

  // F8277 · wrap
  function make8277(env) {
    return H.capture(function wrap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r2 = r1.startsWith;
      r0 = "content://";
      r2 = Reflect.apply(r2, r1, [r0]);
      r0 = "ReactNativeBlobUtil-file://";
      if (r2) {
        r0 = "ReactNativeBlobUtil-content://";
      }
      r0 = r0 + r1;
      return r0;
    }, env);
  }

  return make1120(void 0);
};

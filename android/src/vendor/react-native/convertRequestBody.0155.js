// Metro 155 · convertRequestBody
module.exports = function(H) {
  // F156
  function make156(env) {
    return H.capture(function module155(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.default = make4271(scope);
      return void 0;
    }, env);
  }

  // F4271 · convertRequestBody
  function make4271(env) {
    return H.capture(function convertRequestBody(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (!(typeof r5 === "string")) {
        r4 = env;
        r7 = r4[0];
        r6 = r4[1];
        r4 = r6[0];
        r2 = void 0;
        r4 = Reflect.apply(r7, r2, [r4]);
        r4 = r4.default;
        r1 = r5 instanceof r4;
        if (!(r1)) {
          r4 = r6[1];
          r4 = Reflect.apply(r7, r2, [r4]);
          r4 = r4.default;
          r1 = r5 instanceof r4;
          if (!(r1)) {
            r4 = globalThis;
            r8 = H.globalValue("ArrayBuffer");
            r1 = r5 instanceof r8;
            if (!(r1)) {
              r8 = H.globalValue("ArrayBuffer");
              r4 = r8.isView;
              r4 = Reflect.apply(r4, r8, [r5]);
              if (!(r4)) {
                r1 = null;
                r0 = r5 != r1;
                if (r0) {
                  r0 = typeof r5 === "object";
                }
                if (!(r0)) {
                  return r1;
                }
                return r5;
              }
            }
            r4 = {base64: null};
            r6 = r6[2];
            r7 = Reflect.apply(r7, r2, [r6]);
            r6 = r7.default;
            r6 = Reflect.apply(r6, r7, [r5]);
            r4.base64 = r6;
            return r4;
          }
          r4 = {formData: null};
          r6 = r5.getParts;
          r6 = Reflect.apply(r6, r5, []);
          r4.formData = r6;
          return r4;
        }
        r4 = {blob: null};
        r6 = r5.data;
        r4.blob = r6;
        return r4;
      }
      r4 = {string: null};
      r4.string = r5;
      return r4;
    }, env);
  }

  return make156(void 0);
};

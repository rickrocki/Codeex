// Metro 1789 · extensionHttpsUrl
module.exports = function(H) {
  // F1790
  function make1790(env) {
    return H.capture(function module1789(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_extensionHttpsUrl = make12423(scope);
      scope[1] = fn_extensionHttpsUrl;
      const fn_parseExtensionAgeRating = make12424(scope);
      scope[2] = fn_parseExtensionAgeRating;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.extensionHttpsUrl = fn_extensionHttpsUrl;
      exports.parseExtensionAgeRating = fn_parseExtensionAgeRating;
      exports.parseExtensionMetadata = make12425(scope);
      scope[0] = make12426(void 0);
      return void 0;
    }, env);
  }

  // F12423 · extensionHttpsUrl
  function make12423(env) {
    return H.capture(function extensionHttpsUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[0];
              r1 = void 0;
              r0 = arg1;
              r1 = Reflect.apply(r2, r1, [r0]);
              if (r1) { block = 24; continue; }
              r0 = null;
              return r0;
            case 24:
              handler = 73;
              r0 = globalThis;
              r0 = H.globalValue("URL");
              r2 = void 0;
              r5 = r2;
              r4 = r1;
              r0 = Reflect.construct(r0, [r4]);
              r0 = H.isObject(r0) ? r0 : r2;
              r3 = r0.protocol;
              r2 = "https:";
              r0 = null;
              if (!(r3 === r2)) { block = 71; continue; }
              r0 = r1;
            case 71:
              handler = -1;
              return r0;
            case 73:
              handler = -1;
              r0 = caught;
              r0 = null;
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

  // F12424 · parseExtensionAgeRating
  function make12424(env) {
    return H.capture(function parseExtensionAgeRating(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r3 = globalThis;
          r6 = H.globalValue("Array");
          r4 = r6.isArray;
          r4 = Reflect.apply(r4, r6, [r5]);
          if (!(r4)) {
            r6 = env;
            r4 = r6[0];
            r8 = r5.system;
            if (!(typeof r4 === "function")) {
              r11 = "Trying to call a non-function";
              r7 = H.invalid(r11);
            }
            r9 = null;
            if (!(!(typeof r8 === "string"))) {
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              r9 = null;
              if (r7) {
                r7 = r8.trim;
                r9 = Reflect.apply(r7, r8, []);
              }
            }
            r7 = r5.value;
            if (!(typeof r4 === "function")) {
              r11 = "Trying to call a non-function";
              r4 = H.invalid(r11);
            }
            r8 = null;
            if (!(!(typeof r7 === "string"))) {
              r4 = r7.trim;
              r4 = Reflect.apply(r4, r7, []);
              r8 = null;
              if (r4) {
                r4 = r7.trim;
                r8 = Reflect.apply(r4, r7, []);
              }
            }
            r4 = r5.minAge;
            r7 = null;
            if (!(!(typeof r4 === "number"))) {
              r10 = H.globalValue("Number");
              r4 = r10.isInteger;
              r3 = r5.minAge;
              r3 = Reflect.apply(r4, r10, [r3]);
              r7 = null;
              if (r3) {
                r3 = r5.minAge;
                r0 = 0;
                r2 = r3 >= r0;
                r7 = null;
                if (r2) {
                  r3 = r5.minAge;
                  r0 = 21;
                  r2 = r3 <= r0;
                  r7 = null;
                  if (r2) {
                    r7 = r5.minAge;
                  }
                }
              }
            }
            r3 = null;
            if (r9) {
              r3 = null;
              if (r8) {
                r4 = {system: null, value: null, minAge: null, url: null};
                r4.system = r9;
                r4.value = r8;
                r4.minAge = r7;
                r6 = r6[1];
                r5 = r5.url;
                r1 = void 0;
                r5 = Reflect.apply(r6, r1, [r5]);
                r4.url = r5;
                r3 = r4;
              }
            }
            return r3;
          }
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F12425 · parseExtensionMetadata
  function make12425(env) {
    return H.capture(function parseExtensionMetadata(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 14; continue; }
            if (typeof r4 === "object") { block = 16; continue; }
          case 14:
            r4 = {};
          case 16:
            r5 = env;
            r3 = r5[0];
            r7 = r4.purpose;
            if (typeof r3 === "function") { block = 47; continue; }
            r9 = "Trying to call a non-function";
            r2 = H.invalid(r9);
          case 47:
            r0 = null;
            r6 = null;
            if (!(typeof r7 === "string")) { block = 82; continue; }
            r2 = r7.trim;
            r2 = Reflect.apply(r2, r7, []);
            r6 = null;
            if (!r2) { block = 82; continue; }
            r2 = r7.trim;
            r6 = Reflect.apply(r2, r7, []);
          case 82:
            if (!(r6 == r0)) { block = 145; continue; }
            r8 = r4.description;
            if (typeof r3 === "function") { block = 109; continue; }
            r9 = "Trying to call a non-function";
            r2 = H.invalid(r9);
          case 109:
            r2 = null;
            if (!(typeof r8 === "string")) { block = 142; continue; }
            r7 = r8.trim;
            r7 = Reflect.apply(r7, r8, []);
            r2 = null;
            if (!r7) { block = 142; continue; }
            r7 = r8.trim;
            r2 = Reflect.apply(r7, r8, []);
          case 142:
            r6 = r2;
          case 145:
            r2 = {purpose: null, sourceUrl: null, publicUrl: null, ageRating: null, sourcePackage: null};
            r2.purpose = r6;
            r7 = r5[1];
            r6 = r4.sourceUrl;
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r2.sourceUrl = r6;
            r6 = r4.publicUrl;
            r6 = Reflect.apply(r7, r1, [r6]);
            r2.publicUrl = r6;
            r6 = r5[2];
            r5 = r4.ageRating;
            r5 = Reflect.apply(r6, r1, [r5]);
            r2.ageRating = r5;
            r5 = r4.sourcePackage;
            if (typeof r3 === "function") { block = 238; continue; }
            r9 = "Trying to call a non-function";
            r3 = H.invalid(r9);
          case 238:
            r3 = null;
            if (!(typeof r5 === "string")) { block = 271; continue; }
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            r3 = null;
            if (!r4) { block = 271; continue; }
            r4 = r5.trim;
            r3 = Reflect.apply(r4, r5, []);
          case 271:
            r2.sourcePackage = r3;
            return r2;
        }
      }
    }, env);
  }

  // F12426 · text
  function make12426(env) {
    return H.capture(function text(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r1 = null;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r2 = Reflect.apply(r2, r3, []);
        r1 = null;
        if (r2) {
          r2 = r3.trim;
          r1 = Reflect.apply(r2, r3, []);
        }
      }
      return r1;
    }, env);
  }

  return make1790(void 0);
};

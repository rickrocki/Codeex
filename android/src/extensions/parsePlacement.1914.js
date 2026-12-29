// Metro 1914 · parsePlacement
module.exports = function(H) {
  // F1915
  function make1915(env) {
    return H.capture(function module1914(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.parsePlacement = make13541(scope);
      exports.placementOfManifest = make13542(scope);
      exports.placementOfRecord = make13543(scope);
      const value2 = ["screen", "panel", "sidebar"];
      scope[0] = value2;
      scope[1] = make13544(void 0);
      return void 0;
    }, env);
  }

  // F13541 · parsePlacement
  function make13541(env) {
    return H.capture(function parsePlacement(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r0 = env;
        r1 = r2.trim;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.toLowerCase;
        r1 = Reflect.apply(r1, r2, []);
        r2 = r0[0];
        r0 = r2.includes;
        r2 = Reflect.apply(r0, r2, [r1]);
        r0 = "screen";
        if (r2) {
          r0 = r1;
        }
        return r0;
      }
      r0 = "screen";
      return r0;
    }, env);
  }

  // F13542 · placementOfManifest
  function make13542(env) {
    return H.capture(function placementOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = r5[1];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = arg1;
      r0 = typeof r2 === "object";
      if (!(!(typeof r2 === "object"))) {
        r1 = null;
        r0 = r2 !== r1;
      }
      if (r0) {
        r3 = globalThis;
        r4 = H.globalValue("Array");
        r3 = r4.isArray;
        r3 = Reflect.apply(r3, r4, [r2]);
        r0 = !r3;
      }
      r3 = "screen";
      if (!(r0)) {
        return r3;
      }
      r6 = r2.placement;
      r2 = r3;
      if (!(!(typeof r6 === "string"))) {
        r4 = r6.trim;
        r6 = Reflect.apply(r4, r6, []);
        r4 = r6.toLowerCase;
        r4 = Reflect.apply(r4, r6, []);
        r6 = r5[0];
        r5 = r6.includes;
        r5 = Reflect.apply(r5, r6, [r4]);
        if (r5) {
          r3 = r4;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13543 · placementOfRecord
  function make13543(env) {
    return H.capture(function placementOfRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = "screen";
      r0 = r1;
      if (!(!(typeof r4 === "string"))) {
        r3 = env;
        r2 = r4.trim;
        r4 = Reflect.apply(r2, r4, []);
        r2 = r4.toLowerCase;
        r2 = Reflect.apply(r2, r4, []);
        r4 = r3[0];
        r3 = r4.includes;
        r3 = Reflect.apply(r3, r4, [r2]);
        if (r3) {
          r1 = r2;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F13544 · isRecord
  function make13544(env) {
    return H.capture(function isRecord(arg1) {
    }, env);
  }

  return make1915(void 0);
};

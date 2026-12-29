// Metro 1912 · chromeOfManifest
module.exports = function(H) {
  // F1913
  function make1913(env) {
    return H.capture(function module1912(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.chromeOfManifest = make13533(scope);
      exports.chromeOfRecord = make13534(scope);
      exports.parseChrome = make13532(scope);
      exports.parseSwipe = make13529(scope);
      exports.swipeOfManifest = make13530(scope);
      exports.swipeOfRecord = make13531(scope);
      const value2 = ["frame", "bare"];
      scope[0] = value2;
      const value3 = ["on", "off"];
      scope[1] = value3;
      scope[2] = make13535(void 0);
      return void 0;
    }, env);
  }

  // F13529 · parseSwipe
  function make13529(env) {
    return H.capture(function parseSwipe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r0 = env;
        r1 = r2.trim;
        r2 = Reflect.apply(r1, r2, []);
        r1 = r2.toLowerCase;
        r1 = Reflect.apply(r1, r2, []);
        r2 = r0[1];
        r0 = r2.includes;
        r2 = Reflect.apply(r0, r2, [r1]);
        r0 = "on";
        if (r2) {
          r0 = r1;
        }
        return r0;
      }
      r0 = "on";
      return r0;
    }, env);
  }

  // F13530 · swipeOfManifest
  function make13530(env) {
    return H.capture(function swipeOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = r5[2];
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
      r3 = "on";
      if (!(r0)) {
        return r3;
      }
      r6 = r2.swipe;
      r2 = r3;
      if (!(!(typeof r6 === "string"))) {
        r4 = r6.trim;
        r6 = Reflect.apply(r4, r6, []);
        r4 = r6.toLowerCase;
        r4 = Reflect.apply(r4, r6, []);
        r6 = r5[1];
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

  // F13531 · swipeOfRecord
  function make13531(env) {
    return H.capture(function swipeOfRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = "on";
      r0 = r1;
      if (!(!(typeof r4 === "string"))) {
        r3 = env;
        r2 = r4.trim;
        r4 = Reflect.apply(r2, r4, []);
        r2 = r4.toLowerCase;
        r2 = Reflect.apply(r2, r4, []);
        r4 = r3[1];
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

  // F13532 · parseChrome
  function make13532(env) {
    return H.capture(function parseChrome(arg1) {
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
        r0 = "frame";
        if (r2) {
          r0 = r1;
        }
        return r0;
      }
      r0 = "frame";
      return r0;
    }, env);
  }

  // F13533 · chromeOfManifest
  function make13533(env) {
    return H.capture(function chromeOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = r5[2];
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
      r3 = "frame";
      if (!(r0)) {
        return r3;
      }
      r6 = r2.chrome;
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

  // F13534 · chromeOfRecord
  function make13534(env) {
    return H.capture(function chromeOfRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = "frame";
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

  // F13535 · isRecord
  function make13535(env) {
    return H.capture(function isRecord(arg1) {
    }, env);
  }

  return make1913(void 0);
};

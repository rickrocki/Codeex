// Metro 2762 · collapseWhitespace
module.exports = function(H) {
  // F2763
  function make2763(env) {
    return H.capture(function module2762(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MIN_BODY_QUERY_LENGTH = void 0;
      exports.SNIPPET_RADIUS = void 0;
      exports.collapseWhitespace = make18248(void 0);
      exports.snippetAround = make18249(scope);
      exports.MIN_BODY_QUERY_LENGTH = 2;
      exports.SNIPPET_RADIUS = 18;
      scope[0] = 18;
      return void 0;
    }, env);
  }

  // F18248 · collapseWhitespace
  function make18248(env) {
    return H.capture(function collapseWhitespace(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\s+", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, " "]);
      const get_trim = value2.trim;
      return Reflect.apply(get_trim, value2, []);
    }, env);
  }

  // F18249 · snippetAround
  function make18249(env) {
    return H.capture(function snippetAround(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = arguments[2];
      r1 = void 0;
      if (!(!(r9 === r1))) {
        r2 = env;
        r9 = r2[0];
      }
      r6 = arg1;
      r4 = arg2;
      r5 = r6.replace;
      r3 = " ";
      r2 = new RegExp("\\s+", "g");
      r3 = Reflect.apply(r5, r6, [r2, r3]);
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.toLowerCase;
      r6 = Reflect.apply(r2, r3, []);
      r5 = r6.indexOf;
      r2 = r4.toLowerCase;
      r2 = Reflect.apply(r2, r4, []);
      r10 = Reflect.apply(r5, r6, [r2]);
      r0 = 0;
      if (!(r10 < r0)) {
        r2 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r5 = r10 - r9;
        r8 = Reflect.apply(r6, r7, [r0, r5]);
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r5 = r3.length;
        r4 = r4.length;
        r4 = r10 + r4;
        r4 = r4 + r9;
        r7 = Reflect.apply(r6, r7, [r5, r4]);
        r1 = r8 > r0;
        r6 = "";
        r5 = r6;
        if (r1) {
          r5 = "…";
        }
        r4 = r3.slice;
        r4 = Reflect.apply(r4, r3, [r8, r7]);
        r3 = r3.length;
        r1 = r7 < r3;
        r3 = r6;
        if (r1) {
          r3 = "…";
        }
        r2 = H.globalValue("HermesInternal");
        r2 = r2.concat;
        r2 = Reflect.apply(r2, r6, [r5, r4, r3]);
        return r2;
      }
      r2 = "";
      return r2;
    }, env);
  }

  return make2763(void 0);
};

// Metro 2624 · splitLongText
module.exports = function(H) {
  // F2625
  function make2625(env) {
    return H.capture(function module2624(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LONG_TEXT_HEAD = void 0;
      exports.LONG_TEXT_LIMIT = void 0;
      exports.splitLongText = make17700(scope);
      exports.LONG_TEXT_LIMIT = 4000;
      scope[0] = 4000;
      exports.LONG_TEXT_HEAD = 1500;
      scope[1] = 1500;
      return void 0;
    }, env);
  }

  // F17700 · splitLongText
  function make17700(env) {
    return H.capture(function splitLongText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arguments[1];
            r2 = void 0;
            if (!(r5 === r2)) { block = 16; continue; }
            r5 = r4[0];
          case 16:
            r9 = arguments[2];
            if (!(r9 === r2)) { block = 27; continue; }
            r9 = r4[1];
          case 27:
            r6 = arg1;
            if (!(typeof r6 === "string")) { block = 181; continue; }
            r4 = r6.length;
            if (r4 <= r5) { block = 181; continue; }
            r4 = globalThis;
            r8 = H.globalValue("Math");
            r7 = r8.min;
            r5 = r6.length;
            r7 = Reflect.apply(r7, r8, [r9, r5]);
            r5 = r6.length;
            if (r7 >= r5) { block = 138; continue; }
            r5 = H.globalValue("Math");
            r4 = r5.max;
            r0 = 200;
            r1 = r7 - r0;
            r0 = 0;
            r5 = Reflect.apply(r4, r5, [r0, r1]);
            r8 = r6.lastIndexOf;
            r4 = "\n";
            r4 = Reflect.apply(r8, r6, [r4, r7]);
            if (!(r4 > r5)) { block = 143; continue; }
            r0 = 1;
            r7 = r4 + r0;
            block = 143; continue;
          case 138:
            r7 = r6.length;
          case 143:
            r4 = {head: null, total: null, folded: true};
            r5 = r6.slice;
            r0 = 0;
            r5 = Reflect.apply(r5, r6, [r0, r7]);
            r4.head = r5;
            r5 = r6.length;
            r4.total = r5;
            return r4;
          case 181:
            r5 = "";
            if (!(typeof r6 === "string")) { block = 196; continue; }
            r5 = r6;
          case 196:
            r4 = {head: null, total: null, folded: false};
            r4.head = r5;
            r5 = 0;
            if (!(typeof r6 === "string")) { block = 225; continue; }
            r5 = r6.length;
          case 225:
            r4.total = r5;
            return r4;
        }
      }
    }, env);
  }

  return make2625(void 0);
};

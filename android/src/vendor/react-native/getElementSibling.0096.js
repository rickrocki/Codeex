// Metro 96 · getElementSibling
module.exports = function(H) {
  // F97
  function make97(env) {
    return H.capture(function module96(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getElementSibling = make3959(scope);
      return void 0;
    }, env);
  }

  // F3959 · getElementSibling
  function make3959(env) {
    return H.capture(function getElementSibling(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = r9.parentNode;
            r3 = null;
            if (r8 == r3) { block = 200; continue; }
            r7 = env;
            r6 = r7[0];
            r4 = r7[1];
            r5 = r4[0];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.getChildNodes;
            r5 = Reflect.apply(r5, r2, [r8]);
            r8 = r5.indexOf;
            r8 = Reflect.apply(r8, r5, [r9]);
            r0 = -1;
            if (r8 === r0) { block = 198; continue; }
            r10 = arg2;
            r9 = "next";
            if (!(r10 === r9)) { block = 88; continue; }
            r0 = 1;
          case 88:
            r8 = r8 + r0;
            r9 = r7[2];
            if (!(r9 == r3)) { block = 118; continue; }
            r4 = r4[1];
            r4 = Reflect.apply(r6, r2, [r4]);
            r4 = r4.default;
            r7[2] = r4;
          case 118:
            r6 = r5[r8];
            r4 = r8;
            if (r6 == r3) { block = 186; continue; }
            r9 = r5[r8];
            r6 = r7[2];
            r2 = r9 instanceof r6;
            r6 = r8;
            r4 = r6;
            if (r2) { block = 186; continue; }
          case 150:
            r8 = r6 + r0;
            r9 = r5[r8];
            r4 = r8;
            if (r9 == r3) { block = 186; continue; }
            r10 = r5[r8];
            r9 = r7[2];
            r2 = r10 instanceof r9;
            r6 = r8;
            r4 = r6;
            if (!r2) { block = 150; continue; }
          case 186:
            r4 = r5[r4];
            if (!(r4 == r3)) { block = 196; continue; }
            r4 = null;
          case 196:
            return r4;
          case 198:
            return r3;
          case 200:
            return r3;
        }
      }
    }, env);
  }

  return make97(void 0);
};

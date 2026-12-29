// Metro 196 · jsxRuntimeProduction
module.exports = function(H) {
  // F197
  function make197(env) {
    return H.capture(function module196(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const fn_jsxProd = make4448(scope);
      const global_Symbol = H.globalValue("Symbol");
      const get_for = global_Symbol.for;
      const value = Reflect.apply(get_for, global_Symbol, ["react.transitional.element"]);
      scope[0] = value;
      const global_Symbol2 = H.globalValue("Symbol");
      const get_for2 = global_Symbol2.for;
      const value2 = Reflect.apply(get_for2, global_Symbol2, ["react.fragment"]);
      exports.Fragment = value2;
      exports.jsx = fn_jsxProd;
      exports.jsxs = fn_jsxProd;
      return void 0;
    }, env);
  }

  // F4448 · jsxProd
  function make4448(env) {
    return H.capture(function jsxProd(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg3;
            r3 = void 0;
            r8 = null;
            if (r3 === r4) { block = 14; continue; }
            r8 = r4 + "";
          case 14:
            r12 = arg2;
            r4 = r12.key;
            if (r3 === r4) { block = 34; continue; }
            r4 = r12.key;
            r8 = r4 + "";
          case 34:
            r11 = "key";
            r2 = r11 in r12;
            r5 = r12;
            if (!r2) { block = 93; continue; }
            r10 = {};
            r7 = r12;
            r5 = r10;
            r9 = H.keys(r7); r0 = 0; r1 = r9 && r9.length;
            if (r9 === void 0) { block = 93; continue; }
          case 64:
            r5 = r10;
            r4 = r9[r0++];
            if (r4 === void 0) { block = 93; continue; }
            r14 = r4;
            if (r11 === r14) { block = 64; continue; }
            r13 = r12[r14];
            r10[r14] = r13;
            block = 64; continue;
          case 93:
            r10 = env;
            r9 = arg1;
            r7 = r5.ref;
            r4 = {$$typeof: null, type: null, key: null, ref: null, props: null};
            r10 = r10[0];
            r4.$$typeof = r10;
            r4.type = r9;
            r4.key = r8;
            r6 = null;
            if (r3 === r7) { block = 139; continue; }
            r6 = r7;
          case 139:
            r4.ref = r6;
            r4.props = r5;
            return r4;
        }
      }
    }, env);
  }

  return make197(void 0);
};

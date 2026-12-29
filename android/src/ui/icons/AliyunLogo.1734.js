// Metro 1734 · AliyunLogo
module.exports = function(H) {
  // F1735
  function make1735(env) {
    return H.capture(function module1734(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11931(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      return void 0;
    }, env);
  }

  // F11931 · AliyunLogo
  function make11931(env) {
    return H.capture(function AliyunLogo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 4;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r2 = r2.size;
      r5 = 28;
      if (!(r2 === r1)) {
        r5 = r2;
      }
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r10 = r4[0];
        r9 = r4[1];
      } else {
        r7 = r3[3];
        r11 = r7.jsx;
        r6 = r3[2];
        r8 = r6.Path;
        r2 = {d: "M14.752 4.64h5.274C22.242 4.64 24 6.475 24 8.691V15.8a3.947 3.947 0 01-3.974 3.975h-5.274l1.299-1.835 3.822-1.222c.688-.23 1.146-.918 1.146-1.605v-5.81c0-.687-.458-1.375-1.146-1.605L16.05 6.475l-1.3-1.835zM2.98 15.111c0 .688.46 1.376 1.147 1.606l3.822 1.146 1.3 1.835H3.974A3.947 3.947 0 010 15.723V8.69c0-2.216 1.758-4.05 3.975-4.05h5.273L7.95 6.474 4.127 7.697c-.688.23-1.146.918-1.146 1.606v5.808z", fill: "#FF6A00"};
        r2 = Reflect.apply(r11, r1, [r8, r2]);
        r8 = r7.jsx;
        r7 = r6.Path;
        r6 = {d: "M16.051 11.213H8.025v1.835h8.026v-1.835z", fill: "#FF6A00"};
        r6 = Reflect.apply(r8, r1, [r7, r6]);
        r0 = 0;
        r4[r0] = r2;
        r0 = 1;
        r4[r0] = r6;
        r9 = r6;
        r10 = r2;
      }
      r2 = r4[2];
      if (!(!(r2 === r5))) {
        r2 = r4[3];
      } else {
        r6 = r3[3];
        r7 = r6.jsxs;
        r3 = r3[2];
        r6 = r3.default;
        r3 = {width: null, height: null, viewBox: "0 0 24 24", accessibilityIgnoresInvertColors: true, children: null};
        r3.width = r5;
        r3.height = r5;
        r8 = [];
        r8[0] = r10;
        r8[1] = r9;
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 2;
        r4[r0] = r5;
        r0 = 3;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  return make1735(void 0);
};

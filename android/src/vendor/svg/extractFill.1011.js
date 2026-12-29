// Metro 1011 · extractFill
module.exports = function(H) {
  // F1012
  function make1012(env) {
    return H.capture(function module1011(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7884(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const value9 = {evenodd: 0, nonzero: 1};
      scope[2] = value9;
      const value10 = {type: 0, payload: null};
      const get_processColor = imported5.processColor;
      const value11 = get_processColor("black");
      value10.payload = value11;
      scope[3] = value10;
      return void 0;
    }, env);
  }

  // F7884 · extractFill
  function make7884(env) {
    return H.capture(function extractFill(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r8 = arg2;
            r10 = arg3;
            r12 = r8.fill;
            r7 = r8.fillRule;
            r9 = r8.fillOpacity;
            r4 = null;
            if (!(r12 == r4)) { block = 47; continue; }
            r8 = r6[3];
            r5.fill = r8;
            block = 100; continue;
          case 47:
            r11 = r10.push;
            r8 = "fill";
            r8 = Reflect.apply(r11, r10, [r8]);
            if (r12) { block = 78; continue; }
            if (typeof r12 === "number") { block = 78; continue; }
            r8 = r6[3];
            block = 94; continue;
          case 78:
            r11 = r6[0];
            r11 = r11.default;
            r3 = void 0;
            r8 = Reflect.apply(r11, r3, [r12]);
          case 94:
            r5.fill = r8;
          case 100:
            if (r9 == r4) { block = 140; continue; }
            r11 = r10.push;
            r8 = "fillOpacity";
            r8 = Reflect.apply(r11, r10, [r8]);
            r8 = r6[1];
            r8 = r8.default;
            r3 = void 0;
            r8 = Reflect.apply(r8, r3, [r9]);
            r5.fillOpacity = r8;
          case 140:
            if (r7 == r4) { block = 192; continue; }
            r9 = r10.push;
            r8 = "fillRule";
            r8 = Reflect.apply(r9, r10, [r8]);
            r1 = 1;
            r0 = r1;
            if (!r7) { block = 186; continue; }
            r6 = r6[2];
            r6 = r6[r7];
            r2 = 0;
            r0 = r1;
            if (!(r6 === r2)) { block = 186; continue; }
            r0 = 0;
          case 186:
            r5.fillRule = r0;
          case 192:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  return make1012(void 0);
};

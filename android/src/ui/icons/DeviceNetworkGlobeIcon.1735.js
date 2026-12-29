// Metro 1735 · DeviceNetworkGlobeIcon
module.exports = function(H) {
  // F1736
  function make1736(env) {
    return H.capture(function module1735(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11932(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F11932 · DeviceNetworkGlobeIcon
  function make11932(env) {
    return H.capture(function DeviceNetworkGlobeIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 7;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.size;
            r9 = r5.color;
            r7 = 16;
            if (r2 === r1) { block = 58; continue; }
            r7 = r2;
          case 58:
            r2 = r4[0];
            if (!(r2 === r9)) { block = 76; continue; }
            r6 = r4[1];
            r5 = r4[2];
            block = 171; continue;
          case 76:
            r10 = r3[3];
            r12 = r10.jsx;
            r8 = r3[2];
            r11 = r8.Circle;
            r2 = {cx: 8, cy: 8, r: 6.3, stroke: null, strokeWidth: 1.3};
            r2.stroke = r9;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r11 = r10.jsx;
            r10 = r8.Path;
            r8 = {d: "M1.7 8h12.6M8 1.7c-2 1.75-3 3.85-3 6.3s1 4.55 3 6.3c2-1.75 3-3.85 3-6.3s-1-4.55-3-6.3Z", stroke: null, strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round"};
            r8.stroke = r9;
            r8 = Reflect.apply(r11, r1, [r10, r8]);
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r2;
            r0 = 2;
            r4[r0] = r8;
            r5 = r8;
            r6 = r2;
          case 171:
            r2 = r4[3];
            if (!(r2 === r7)) { block = 201; continue; }
            r2 = r4[4];
            if (!(r2 === r6)) { block = 201; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 201; continue; }
            r2 = r4[6];
            block = 290; continue;
          case 201:
            r8 = r3[3];
            r9 = r8.jsxs;
            r3 = r3[2];
            r8 = r3.default;
            r3 = {width: null, height: null, viewBox: "0 0 16 16", fill: "none", children: null};
            r3.width = r7;
            r3.height = r7;
            r10 = [];
            r10[0] = r6;
            r10[1] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r3;
            r2 = r3;
          case 290:
            return r2;
        }
      }
    }, env);
  }

  return make1736(void 0);
};

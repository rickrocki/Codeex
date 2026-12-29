// Metro 3009 · PageShell
module.exports = function(H) {
  // F3010
  function make3010(env) {
    return H.capture(function module3009(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PageShell = make19174(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      scope[3] = imported4;
      return void 0;
    }, env);
  }

  // F19174 · PageShell
  function make19174(env) {
    return H.capture(function PageShell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = r3[0];
            r2 = r3[1];
            r4 = r2[4];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 7;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = arg1;
            r5 = r5.shadow;
            r7 = true;
            if (r5 === r1) { block = 53; continue; }
            r7 = r5;
          case 53:
            r5 = r2[5];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r9 = r5.colors;
            r6 = r4[0];
            r5 = r9.sidebarBackground;
            if (!(r6 === r5)) { block = 96; continue; }
            r6 = r4[1];
            block = 161; continue;
          case 96:
            r5 = r3[2];
            r5 = r5.StyleSheet;
            r10 = r5.absoluteFill;
            r5 = [];
            r5[0] = r10;
            r10 = {backgroundColor: null};
            r11 = r9.sidebarBackground;
            r10.backgroundColor = r11;
            r5[1] = r10;
            r9 = r9.sidebarBackground;
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r5;
            r6 = r5;
          case 161:
            r5 = r4[2];
            if (!(r5 === r7)) { block = 175; continue; }
            r5 = r4[3];
            block = 232; continue;
          case 175:
            r9 = r3[3];
            r9 = r9.jsx;
            r2 = r2[6];
            r2 = Reflect.apply(r8, r1, [r2]);
            r8 = r2.PageCard;
            r2 = {shadow: null};
            r2.shadow = r7;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r2;
            r5 = r2;
          case 232:
            r2 = r4[4];
            if (!(r2 === r6)) { block = 254; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 254; continue; }
            r2 = r4[6];
            block = 320; continue;
          case 254:
            r7 = r3[3];
            r8 = r7.jsx;
            r3 = r3[2];
            r7 = r3.View;
            r3 = {pointerEvents: "none", style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r3;
            r2 = r3;
          case 320:
            return r2;
        }
      }
    }, env);
  }

  return make3010(void 0);
};

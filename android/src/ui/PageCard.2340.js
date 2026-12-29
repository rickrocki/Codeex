// Metro 2340 · PageCard
module.exports = function(H) {
  // F2341
  function make2341(env) {
    return H.capture(function module2340(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PageCard = make16302(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[4] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {card: null, noShadow: null};
      const value10 = {borderRadius: null, borderCurve: "continuous", shadowColor: null, shadowOffset: null, shadowOpacity: null, shadowRadius: null, elevation: null};
      const value11 = dependencies[9];
      const imported7 = metroRequire(value11);
      const get_PAGE_CARD_RADIUS = imported7.PAGE_CARD_RADIUS;
      value10.borderRadius = get_PAGE_CARD_RADIUS;
      const value12 = dependencies[10];
      const imported8 = metroRequire(value12);
      const get_ink = imported8.ink;
      const get_shadow = get_ink.shadow;
      value10.shadowColor = get_shadow;
      const value13 = {width: 0, height: 8};
      value10.shadowOffset = value13;
      const value14 = dependencies[9];
      const imported9 = metroRequire(value14);
      const get_PAGE_CARD_SHADOW_OPACITY = imported9.PAGE_CARD_SHADOW_OPACITY;
      value10.shadowOpacity = get_PAGE_CARD_SHADOW_OPACITY;
      const value15 = dependencies[9];
      const imported10 = metroRequire(value15);
      const get_PAGE_CARD_SHADOW_RADIUS = imported10.PAGE_CARD_SHADOW_RADIUS;
      value10.shadowRadius = get_PAGE_CARD_SHADOW_RADIUS;
      const value16 = dependencies[9];
      const imported11 = metroRequire(value16);
      const get_PAGE_CARD_ELEVATION = imported11.PAGE_CARD_ELEVATION;
      value10.elevation = get_PAGE_CARD_ELEVATION;
      value9.card = value10;
      const value17 = {elevation: 0, shadowOpacity: 0};
      value9.noShadow = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[5] = value18;
      return void 0;
    }, env);
  }

  // F16302 · PageCard
  function make16302(env) {
    return H.capture(function PageCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r8 = r10[0];
            r3 = r10[1];
            r2 = r3[5];
            r1 = void 0;
            r2 = Reflect.apply(r8, r1, [r2]);
            r2 = r2.c;
            r0 = 8;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = arg1;
            r5 = r2.shadow;
            r2 = true;
            if (r5 === r1) { block = 53; continue; }
            r2 = r5;
          case 53:
            r5 = r3[6];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r7 = r5.colors;
            r5 = r3[7];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.useShellCompact;
            r6 = Reflect.apply(r5, r1, []);
            r5 = r4[0];
            if (!(r5 === r6)) { block = 109; continue; }
            r5 = r4[1];
            block = 145; continue;
          case 109:
            r3 = r3[8];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.shellRadius;
            r3 = Reflect.apply(r3, r1, [r6]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r3;
            r5 = r3;
          case 145:
            r6 = r4[2];
            r3 = r7.background;
            if (!(r6 === r3)) { block = 173; continue; }
            r3 = r4[3];
            if (!(r3 === r5)) { block = 173; continue; }
            r6 = r4[4];
            block = 223; continue;
          case 173:
            r3 = {backgroundColor: null, borderRadius: null};
            r8 = r7.background;
            r3.backgroundColor = r8;
            r3.borderRadius = r5;
            r7 = r7.background;
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r6 = r3;
          case 223:
            r5 = null;
            if (r2) { block = 238; continue; }
            r2 = r10[5];
            r5 = r2.noShadow;
          case 238:
            r2 = r4[5];
            if (!(r2 === r6)) { block = 260; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 260; continue; }
            r2 = r4[7];
            block = 371; continue;
          case 260:
            r3 = r10[4];
            r8 = r3.jsx;
            r3 = r10[3];
            r3 = r3.default;
            r7 = r3.View;
            r3 = {pointerEvents: "none", style: null};
            r9 = r10[2];
            r9 = r9.StyleSheet;
            r11 = r9.absoluteFill;
            r9 = [];
            r9[0] = r11;
            r10 = r10[5];
            r10 = r10.card;
            r9[1] = r10;
            r9[2] = r6;
            r9[3] = r5;
            r3.style = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 371:
            return r2;
        }
      }
    }, env);
  }

  return make2341(void 0);
};

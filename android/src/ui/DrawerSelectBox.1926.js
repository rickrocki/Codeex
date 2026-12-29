// Metro 1926 · DrawerSelectBox
module.exports = function(H) {
  // F1927
  function make1927(env) {
    return H.capture(function module1926(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerSelectBox = make13589(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value6 = {box: null};
      const value7 = {width: 14, height: 14, borderRadius: 4, borderWidth: null, alignItems: "center", justifyContent: "center"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value7.borderWidth = get_hairlineWidth;
      value6.box = value7;
      const value8 = Reflect.apply(get_create, get_StyleSheet, [value6]);
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F13589 · DrawerSelectBox
  function make13589(env) {
    return H.capture(function DrawerSelectBox(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r10 = r3[0];
            r9 = r3[1];
            r4 = r9[4];
            r1 = void 0;
            r4 = Reflect.apply(r10, r1, [r4]);
            r4 = r4.c;
            r0 = 8;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r2.checked;
            r7 = r2.palette;
            if (r8) { block = 61; continue; }
            r5 = r7.tertiary;
            block = 66; continue;
          case 61:
            r5 = r7.primary;
          case 66:
            r2 = r4[0];
            if (!(r2 === r5)) { block = 80; continue; }
            r6 = r4[1];
            block = 128; continue;
          case 80:
            r2 = r3[4];
            r11 = r2.box;
            r2 = [];
            r2[0] = r11;
            r11 = {borderColor: null};
            r11.borderColor = r5;
            r2[1] = r11;
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 128:
            r2 = r4[2];
            if (!(r2 === r8)) { block = 155; continue; }
            r5 = r4[3];
            r2 = r7.primary;
            if (!(r5 === r2)) { block = 155; continue; }
            r5 = r4[4];
            block = 234; continue;
          case 155:
            r2 = null;
            if (!r8) { block = 205; continue; }
            r11 = r3[3];
            r11 = r11.jsx;
            r9 = r9[5];
            r9 = Reflect.apply(r10, r1, [r9]);
            r10 = r9.IconCheckOutline16;
            r9 = {size: 12, color: null};
            r12 = r7.primary;
            r9.color = r12;
            r2 = Reflect.apply(r11, r1, [r10, r9]);
          case 205:
            r0 = 2;
            r4[r0] = r8;
            r7 = r7.primary;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 234:
            r2 = r4[5];
            if (!(r2 === r6)) { block = 256; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 256; continue; }
            r2 = r4[7];
            block = 318; continue;
          case 256:
            r7 = r3[3];
            r8 = r7.jsx;
            r3 = r3[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 318:
            return r2;
        }
      }
    }, env);
  }

  return make1927(void 0);
};

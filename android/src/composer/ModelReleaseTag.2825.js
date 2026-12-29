// Metro 2825 · ModelReleaseTag
module.exports = function(H) {
  // F2826
  function make2826(env) {
    return H.capture(function module2825(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18437(scope);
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
      const value9 = {tag: null, text: null, tagSmall: null, textSmall: null};
      const value10 = {alignSelf: "center", flexShrink: 0, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 1};
      value9.tag = value10;
      const value11 = {fontSize: 11, lineHeight: 17, fontWeight: "500"};
      value9.text = value11;
      const value12 = {paddingHorizontal: 6, paddingVertical: 0};
      value9.tagSmall = value12;
      const value13 = {fontSize: 9, lineHeight: 13};
      value9.textSmall = value13;
      const value14 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[5] = value14;
      return void 0;
    }, env);
  }

  // F18437 · ModelReleaseTag
  function make18437(env) {
    return H.capture(function ModelReleaseTag(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r7 = r3[0];
            r2 = r3[1];
            r4 = r2[5];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 19;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r5.label;
            r6 = r5.tone;
            r5 = r5.size;
            r2 = r2[6];
            r2 = Reflect.apply(r7, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r9 = r2.colors;
            r2 = r4[0];
            if (!(r2 === r9)) { block = 101; continue; }
            r2 = r4[1];
            if (!(r2 === r6)) { block = 101; continue; }
            r7 = r4[2];
            block = 228; continue;
          case 101:
            r2 = "success";
            if (r2 === r6) { block = 176; continue; }
            r2 = "warning";
            if (r2 === r6) { block = 145; continue; }
            r2 = {bg: null, text: null};
            r10 = r9.releaseTagBg;
            r2.bg = r10;
            r10 = r9.releaseTagText;
            r2.text = r10;
            block = 205; continue;
          case 145:
            r10 = {bg: null, text: null};
            r11 = r9.planChipBg;
            r10.bg = r11;
            r11 = r9.planChipText;
            r10.text = r11;
            r2 = r10;
            block = 205; continue;
          case 176:
            r10 = {bg: null, text: null};
            r11 = r9.successBannerBg;
            r10.bg = r11;
            r11 = r9.successBannerText;
            r10.text = r11;
            r2 = r10;
          case 205:
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r6;
            r0 = 2;
            r4[r0] = r2;
            r7 = r2;
          case 228:
            r2 = "small";
            r9 = r5 === r2;
            r10 = r9;
            if (!r9) { block = 252; continue; }
            r2 = r3[5];
            r10 = r2.tagSmall;
          case 252:
            r5 = r4[3];
            r2 = r7.bg;
            if (!(r5 === r2)) { block = 272; continue; }
            r5 = r4[4];
            block = 311; continue;
          case 272:
            r2 = {backgroundColor: null};
            r6 = r7.bg;
            r2.backgroundColor = r6;
            r6 = r7.bg;
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 311:
            r2 = r4[5];
            if (!(r2 === r10)) { block = 333; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 333; continue; }
            r6 = r4[7];
            block = 382; continue;
          case 333:
            r2 = r3[5];
            r11 = r2.tag;
            r2 = [];
            r2[0] = r11;
            r2[1] = r10;
            r2[2] = r5;
            r0 = 5;
            r4[r0] = r10;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r2;
            r6 = r2;
          case 382:
            if (!r9) { block = 395; continue; }
            r2 = r3[5];
            r9 = r2.textSmall;
          case 395:
            r5 = r4[8];
            r2 = r7.text;
            if (!(r5 === r2)) { block = 414; continue; }
            r5 = r4[9];
            block = 451; continue;
          case 414:
            r2 = {color: null};
            r10 = r7.text;
            r2.color = r10;
            r7 = r7.text;
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 451:
            r2 = r4[10];
            if (!(r2 === r9)) { block = 473; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 473; continue; }
            r7 = r4[12];
            block = 522; continue;
          case 473:
            r2 = r3[5];
            r10 = r2.text;
            r2 = [];
            r2[0] = r10;
            r2[1] = r9;
            r2[2] = r5;
            r0 = 10;
            r4[r0] = r9;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r2;
            r7 = r2;
          case 522:
            r2 = r4[13];
            if (!(r2 === r8)) { block = 544; continue; }
            r2 = r4[14];
            if (!(r2 === r7)) { block = 544; continue; }
            r5 = r4[15];
            block = 606; continue;
          case 544:
            r2 = r3[4];
            r10 = r2.jsx;
            r2 = r3[3];
            r9 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r7;
            r2.children = r8;
            r2 = Reflect.apply(r10, r1, [r9, r2]);
            r0 = 13;
            r4[r0] = r8;
            r0 = 14;
            r4[r0] = r7;
            r0 = 15;
            r4[r0] = r2;
            r5 = r2;
          case 606:
            r2 = r4[16];
            if (!(r2 === r6)) { block = 628; continue; }
            r2 = r4[17];
            if (!(r2 === r5)) { block = 628; continue; }
            r2 = r4[18];
            block = 690; continue;
          case 628:
            r7 = r3[4];
            r8 = r7.jsx;
            r3 = r3[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 16;
            r4[r0] = r6;
            r0 = 17;
            r4[r0] = r5;
            r0 = 18;
            r4[r0] = r3;
            r2 = r3;
          case 690:
            return r2;
        }
      }
    }, env);
  }

  return make2826(void 0);
};

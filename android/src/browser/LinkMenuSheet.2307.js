// Metro 2307 · LinkMenuSheet
module.exports = function(H) {
  // F2308
  function make2308(env) {
    return H.capture(function module2307(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16194(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16193(scope);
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
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      return void 0;
    }, env);
  }

  // F16193 · LinkMenuSheet
  function make16193(env) {
    return H.capture(function LinkMenuSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r11 = H.scope(env);
            r7 = arg1;
            r9 = r10[0];
            r5 = r10[1];
            r4 = r5[6];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.c;
            r0 = 69;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r7.target;
            r20 = r7.onOpenTab;
            r11[0] = r20;
            r8 = r7.onClose;
            r11[1] = r8;
            r7 = r5[7];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r12 = r7.colors;
            r11[2] = r12;
            r7 = r5[8];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.useT;
            r18 = Reflect.apply(r7, r1, []);
            r2 = null;
            r3 = r4 == r2;
            r15 = void 0;
            if (r3) { block = 127; continue; }
            r15 = r4.url;
          case 127:
            if (!(r15 == r2)) { block = 135; continue; }
            r15 = "";
          case 135:
            r11[3] = r15;
            r3 = r4 == r2;
            r19 = void 0;
            if (r3) { block = 154; continue; }
            r19 = r4.imageUrl;
          case 154:
            if (!(r19 == r2)) { block = 160; continue; }
            r19 = null;
          case 160:
            r11[4] = r19;
            r7 = r6[0];
            if (!(r7 === r15)) { block = 178; continue; }
            r16 = r6[1];
            block = 214; continue;
          case 178:
            r7 = r5[9];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.originalPreviewUrl;
            r7 = Reflect.apply(r7, r1, [r15]);
            r0 = 0;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r7;
            r16 = r7;
          case 214:
            r11[5] = r16;
            r7 = r6[2];
            if (!(r7 === r18)) { block = 232; continue; }
            r17 = r6[3];
            block = 258; continue;
          case 232:
            r7 = "browser.link.openNewTab";
            r7 = Reflect.apply(r18, r1, [r7]);
            r0 = 2;
            r6[r0] = r18;
            r0 = 3;
            r6[r0] = r7;
            r17 = r7;
          case 258:
            r13 = r6[4];
            r7 = r12.textSecondary;
            if (!(r13 === r7)) { block = 277; continue; }
            r14 = r6[5];
            block = 348; continue;
          case 277:
            r7 = r10[5];
            r21 = r7.jsx;
            r7 = r5[10];
            r7 = Reflect.apply(r9, r1, [r7]);
            r13 = r7.IconPlusOutline16;
            r7 = {size: 16, color: null};
            r22 = r12.textSecondary;
            r7.color = r22;
            r7 = Reflect.apply(r21, r1, [r13, r7]);
            r13 = r12.textSecondary;
            r0 = 4;
            r6[r0] = r13;
            r0 = 5;
            r6[r0] = r7;
            r14 = r7;
          case 348:
            r7 = r6[6];
            if (!(r7 === r20)) { block = 370; continue; }
            r7 = r6[7];
            if (!(r7 === r15)) { block = 370; continue; }
            r13 = r6[8];
            block = 399; continue;
          case 370:
            r7 = make26623(r11);
            r0 = 6;
            r6[r0] = r20;
            r0 = 7;
            r6[r0] = r15;
            r0 = 8;
            r6[r0] = r7;
            r13 = r7;
          case 399:
            r7 = r6[9];
            if (!(r7 === r17)) { block = 429; continue; }
            r7 = r6[10];
            if (!(r7 === r14)) { block = 429; continue; }
            r7 = r6[11];
            if (!(r7 === r13)) { block = 429; continue; }
            r15 = r6[12];
            block = 482; continue;
          case 429:
            r7 = {key: "openNewTab", label: null, icon: null, run: null};
            r7.label = r17;
            r7.icon = r14;
            r7.run = r13;
            r0 = 9;
            r6[r0] = r17;
            r0 = 10;
            r6[r0] = r14;
            r0 = 11;
            r6[r0] = r13;
            r0 = 12;
            r6[r0] = r7;
            r15 = r7;
          case 482:
            r7 = r6[13];
            if (!(r7 === r18)) { block = 496; continue; }
            r20 = r6[14];
            block = 522; continue;
          case 496:
            r7 = "browser.link.copy";
            r7 = Reflect.apply(r18, r1, [r7]);
            r0 = 13;
            r6[r0] = r18;
            r0 = 14;
            r6[r0] = r7;
            r20 = r7;
          case 522:
            r13 = r6[15];
            r7 = r12.textSecondary;
            if (!(r13 === r7)) { block = 541; continue; }
            r17 = r6[16];
            block = 612; continue;
          case 541:
            r7 = r10[5];
            r14 = r7.jsx;
            r7 = r5[10];
            r7 = Reflect.apply(r9, r1, [r7]);
            r13 = r7.IconCopyOutline16;
            r7 = {size: 16, color: null};
            r21 = r12.textSecondary;
            r7.color = r21;
            r7 = Reflect.apply(r14, r1, [r13, r7]);
            r13 = r12.textSecondary;
            r0 = 15;
            r6[r0] = r13;
            r0 = 16;
            r6[r0] = r7;
            r17 = r7;
          case 612:
            r7 = r6[17];
            if (!(r7 === r16)) { block = 626; continue; }
            r13 = r6[18];
            block = 648; continue;
          case 626:
            r7 = make26624(r11);
            r0 = 17;
            r6[r0] = r16;
            r0 = 18;
            r6[r0] = r7;
            r13 = r7;
          case 648:
            r7 = r6[19];
            if (!(r7 === r20)) { block = 678; continue; }
            r7 = r6[20];
            if (!(r7 === r17)) { block = 678; continue; }
            r7 = r6[21];
            if (!(r7 === r13)) { block = 678; continue; }
            r14 = r6[22];
            block = 731; continue;
          case 678:
            r7 = {key: "copy", label: null, icon: null, run: null};
            r7.label = r20;
            r7.icon = r17;
            r7.run = r13;
            r0 = 19;
            r6[r0] = r20;
            r0 = 20;
            r6[r0] = r17;
            r0 = 21;
            r6[r0] = r13;
            r0 = 22;
            r6[r0] = r7;
            r14 = r7;
          case 731:
            r7 = r6[23];
            if (!(r7 === r18)) { block = 745; continue; }
            r21 = r6[24];
            block = 771; continue;
          case 745:
            r7 = "browser.menu.share";
            r7 = Reflect.apply(r18, r1, [r7]);
            r0 = 23;
            r6[r0] = r18;
            r0 = 24;
            r6[r0] = r7;
            r21 = r7;
          case 771:
            r13 = r6[25];
            r7 = r12.textSecondary;
            if (!(r13 === r7)) { block = 790; continue; }
            r20 = r6[26];
            block = 861; continue;
          case 790:
            r7 = r10[5];
            r17 = r7.jsx;
            r7 = r5[10];
            r7 = Reflect.apply(r9, r1, [r7]);
            r13 = r7.IconShareOutline16;
            r7 = {size: 16, color: null};
            r22 = r12.textSecondary;
            r7.color = r22;
            r7 = Reflect.apply(r17, r1, [r13, r7]);
            r13 = r12.textSecondary;
            r0 = 25;
            r6[r0] = r13;
            r0 = 26;
            r6[r0] = r7;
            r20 = r7;
          case 861:
            r7 = r6[27];
            if (!(r7 === r16)) { block = 875; continue; }
            r13 = r6[28];
            block = 897; continue;
          case 875:
            r7 = make26625(r11);
            r0 = 27;
            r6[r0] = r16;
            r0 = 28;
            r6[r0] = r7;
            r13 = r7;
          case 897:
            r7 = r6[29];
            if (!(r7 === r21)) { block = 927; continue; }
            r7 = r6[30];
            if (!(r7 === r20)) { block = 927; continue; }
            r7 = r6[31];
            if (!(r7 === r13)) { block = 927; continue; }
            r17 = r6[32];
            block = 980; continue;
          case 927:
            r7 = {key: "share", label: null, icon: null, run: null};
            r7.label = r21;
            r7.icon = r20;
            r7.run = r13;
            r0 = 29;
            r6[r0] = r21;
            r0 = 30;
            r6[r0] = r20;
            r0 = 31;
            r6[r0] = r13;
            r0 = 32;
            r6[r0] = r7;
            r17 = r7;
          case 980:
            r7 = r6[33];
            if (!(r7 === r18)) { block = 994; continue; }
            r21 = r6[34];
            block = 1020; continue;
          case 994:
            r7 = "browser.openInSystem";
            r7 = Reflect.apply(r18, r1, [r7]);
            r0 = 33;
            r6[r0] = r18;
            r0 = 34;
            r6[r0] = r7;
            r21 = r7;
          case 1020:
            r13 = r6[35];
            r7 = r12.textSecondary;
            if (!(r13 === r7)) { block = 1039; continue; }
            r20 = r6[36];
            block = 1110; continue;
          case 1039:
            r7 = r10[5];
            r22 = r7.jsx;
            r7 = r5[10];
            r7 = Reflect.apply(r9, r1, [r7]);
            r13 = r7.IconBrowseOutline14;
            r7 = {size: 16, color: null};
            r23 = r12.textSecondary;
            r7.color = r23;
            r7 = Reflect.apply(r22, r1, [r13, r7]);
            r13 = r12.textSecondary;
            r0 = 35;
            r6[r0] = r13;
            r0 = 36;
            r6[r0] = r7;
            r20 = r7;
          case 1110:
            r7 = r6[37];
            if (!(r7 === r16)) { block = 1124; continue; }
            r13 = r6[38];
            block = 1146; continue;
          case 1124:
            r7 = make26626(r11);
            r0 = 37;
            r6[r0] = r16;
            r0 = 38;
            r6[r0] = r7;
            r13 = r7;
          case 1146:
            r7 = r6[39];
            if (!(r7 === r21)) { block = 1176; continue; }
            r7 = r6[40];
            if (!(r7 === r20)) { block = 1176; continue; }
            r7 = r6[41];
            if (!(r7 === r13)) { block = 1176; continue; }
            r16 = r6[42];
            block = 1229; continue;
          case 1176:
            r7 = {key: "openSystem", label: null, icon: null, run: null};
            r7.label = r21;
            r7.icon = r20;
            r7.run = r13;
            r0 = 39;
            r6[r0] = r21;
            r0 = 40;
            r6[r0] = r20;
            r0 = 41;
            r6[r0] = r13;
            r0 = 42;
            r6[r0] = r7;
            r16 = r7;
          case 1229:
            r13 = r6[43];
            r7 = r12.textSecondary;
            if (!(r13 === r7)) { block = 1299; continue; }
            r7 = r6[44];
            if (!(r7 === r19)) { block = 1299; continue; }
            r7 = r6[45];
            if (!(r7 === r18)) { block = 1299; continue; }
            r7 = r6[46];
            if (!(r7 === r17)) { block = 1299; continue; }
            r7 = r6[47];
            if (!(r7 === r16)) { block = 1299; continue; }
            r7 = r6[48];
            if (!(r7 === r15)) { block = 1299; continue; }
            r7 = r6[49];
            if (!(r7 === r14)) { block = 1299; continue; }
            r13 = r6[50];
            block = 1663; continue;
          case 1299:
            r7 = [];
            r7[0] = r15;
            r7[1] = r14;
            r7[2] = r17;
            r7[3] = r16;
            if (r19 === r2) { block = 1599; continue; }
            r20 = r19.length;
            r0 = 0;
            if (!(r20 > r0)) { block = 1599; continue; }
            r20 = r6[51];
            if (!(r20 === r18)) { block = 1354; continue; }
            r24 = r6[52];
            block = 1380; continue;
          case 1354:
            r20 = "browser.link.saveImage";
            r20 = Reflect.apply(r18, r1, [r20]);
            r0 = 51;
            r6[r0] = r18;
            r0 = 52;
            r6[r0] = r20;
            r24 = r20;
          case 1380:
            r21 = r6[53];
            r20 = r12.textSecondary;
            if (!(r21 === r20)) { block = 1399; continue; }
            r23 = r6[54];
            block = 1470; continue;
          case 1399:
            r20 = r10[5];
            r22 = r20.jsx;
            r20 = r5[10];
            r20 = Reflect.apply(r9, r1, [r20]);
            r21 = r20.IconDownloadOutline16;
            r20 = {size: 16, color: null};
            r25 = r12.textSecondary;
            r20.color = r25;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r21 = r12.textSecondary;
            r0 = 53;
            r6[r0] = r21;
            r0 = 54;
            r6[r0] = r20;
            r23 = r20;
          case 1470:
            r20 = r6[55];
            if (!(r20 === r19)) { block = 1484; continue; }
            r22 = r6[56];
            block = 1506; continue;
          case 1484:
            r20 = make26627(r11);
            r0 = 55;
            r6[r0] = r19;
            r0 = 56;
            r6[r0] = r20;
            r22 = r20;
          case 1506:
            r20 = r6[57];
            if (!(r20 === r24)) { block = 1536; continue; }
            r20 = r6[58];
            if (!(r20 === r23)) { block = 1536; continue; }
            r20 = r6[59];
            if (!(r20 === r22)) { block = 1536; continue; }
            r21 = r6[60];
            block = 1589; continue;
          case 1536:
            r20 = {key: "saveImage", label: null, icon: null, run: null};
            r20.label = r24;
            r20.icon = r23;
            r20.run = r22;
            r0 = 57;
            r6[r0] = r24;
            r0 = 58;
            r6[r0] = r23;
            r0 = 59;
            r6[r0] = r22;
            r0 = 60;
            r6[r0] = r20;
            r21 = r20;
          case 1589:
            r20 = r7.push;
            r20 = Reflect.apply(r20, r7, [r21]);
          case 1599:
            r20 = r12.textSecondary;
            r0 = 43;
            r6[r0] = r20;
            r0 = 44;
            r6[r0] = r19;
            r0 = 45;
            r6[r0] = r18;
            r0 = 46;
            r6[r0] = r17;
            r0 = 47;
            r6[r0] = r16;
            r0 = 48;
            r6[r0] = r15;
            r0 = 49;
            r6[r0] = r14;
            r0 = 50;
            r6[r0] = r7;
            r13 = r7;
          case 1663:
            r7 = r6[61];
            if (!(r7 === r13)) { block = 1698; continue; }
            r14 = r6[62];
            r7 = r12.text;
            if (!(r14 === r7)) { block = 1698; continue; }
            r7 = r6[63];
            if (!(r7 === r8)) { block = 1698; continue; }
            r7 = r6[64];
            block = 1749; continue;
          case 1698:
            r14 = r13.map;
            r11 = make26628(r11);
            r11 = Reflect.apply(r14, r13, [r11]);
            r0 = 61;
            r6[r0] = r13;
            r12 = r12.text;
            r0 = 62;
            r6[r0] = r12;
            r0 = 63;
            r6[r0] = r8;
            r0 = 64;
            r6[r0] = r11;
            r7 = r11;
          case 1749:
            r2 = r4 !== r2;
            r4 = r6[65];
            if (!(r4 === r8)) { block = 1783; continue; }
            r4 = r6[66];
            if (!(r4 === r2)) { block = 1783; continue; }
            r4 = r6[67];
            if (!(r4 === r7)) { block = 1783; continue; }
            r4 = r6[68];
            block = 1866; continue;
          case 1783:
            r10 = r10[5];
            r10 = r10.jsx;
            r5 = r5[14];
            r5 = Reflect.apply(r9, r1, [r5]);
            r9 = r5.BottomActionSheet;
            r5 = {visible: null, onClose: null, children: null};
            r5.visible = r2;
            r5.onClose = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 65;
            r6[r0] = r8;
            r0 = 66;
            r6[r0] = r2;
            r0 = 67;
            r6[r0] = r7;
            r0 = 68;
            r6[r0] = r5;
            r4 = r5;
          case 1866:
            return r4;
        }
      }
    }, env);
  }

  // F16194 · _temp
  function make16194(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F26623 · t4
  function make26623(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[3];
      r4 = r3.length;
      r0 = 0;
      if (!(!(r4 > r0))) {
        r2 = r2[0];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26624 · t8
  function make26624(env) {
    return H.capture(function t8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[5];
      r2 = r3.length;
      r0 = 0;
      if (!(!(r2 > r0))) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[11];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r2 = r2.copyText;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26625 · t12
  function make26625(env) {
    return H.capture(function t12() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r6 = r2[5];
      r2 = r6.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = env.p;
        r3 = r2[2];
        r5 = r3.Share;
        r4 = r5.share;
        r3 = {message: null, url: null};
        r3.message = r6;
        r3.url = r6;
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.catch;
        r2 = r2[6];
        r2 = Reflect.apply(r3, r4, [r2]);
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26626 · t16
  function make26626(env) {
    return H.capture(function t16() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[5];
      r2 = r3.length;
      r0 = 0;
      if (!(!(r2 > r0))) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[11];
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r2]);
        r2 = r2.openInSystemBrowser;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F26627 · _t3
  function make26627(env) {
    return H.capture(function _t3() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_downloadWithReceipt = value4.downloadWithReceipt;
      const value5 = env[4];
      get_downloadWithReceipt(value5);
      return void 0;
    }, env);
  }

  // F26628
  function make26628(env) {
    return H.capture(function fn26628(arg1) {
      const scope = H.scope(env);
      const get_key = arg1.key;
      const get_label = arg1.label;
      const get_icon = arg1.icon;
      const get_run = arg1.run;
      scope[0] = get_run;
      const get_p = env.p;
      const value = get_p[5];
      const get_jsxs = value.jsxs;
      const value2 = get_p[4];
      const get_default = value2.default;
      const value3 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[13];
      const value7 = value4(value6);
      const get_styles = value7.styles;
      const get_menuRow = get_styles.menuRow;
      value3.style = get_menuRow;
      value3.accessibilityLabel = get_label;
      value3.onPress = make33822(scope);
      const value8 = [];
      value8[0] = get_icon;
      const get_jsx = value.jsx;
      const value9 = get_p[3];
      const get_default2 = value9.default;
      const value10 = {numberOfLines: 1, style: null, children: null};
      const value11 = value5[13];
      const value12 = value4(value11);
      const get_styles2 = value12.styles;
      const get_menuLabel = get_styles2.menuLabel;
      const value13 = [];
      value13[0] = get_menuLabel;
      const value14 = {color: null};
      const value15 = env[2];
      const get_text = value15.text;
      value14.color = get_text;
      value13[1] = value14;
      value10.style = value13;
      value10.children = get_label;
      const value16 = get_jsx(get_default2, value10);
      value8[1] = value16;
      value3.children = value8;
      return get_jsxs(get_default, value3, get_key);
    }, env);
  }

  // F33822 · onPress
  function make33822(env) {
    return H.capture(function onPress() {
      const value = env[0];
      value();
      const get_p = env.p;
      const value2 = get_p[1];
      value2();
      return void 0;
    }, env);
  }

  return make2308(void 0);
};

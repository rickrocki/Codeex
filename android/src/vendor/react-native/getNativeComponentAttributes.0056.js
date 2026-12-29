// Metro 56 · getNativeComponentAttributes
module.exports = function(H) {
  // F57
  function make57(env) {
    return H.capture(function module56(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make3346(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const global_Object2 = H.globalValue("Object");
      const get_prototype = global_Object2.prototype;
      const get_hasOwnProperty = get_prototype.hasOwnProperty;
      scope[3] = get_hasOwnProperty;
      exports.default = make3345(scope);
      return void 0;
    }, env);
  }

  // F3345 · getNativeComponentAttributes
  function make3345(env) {
    return H.capture(function getNativeComponentAttributes(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r19 = arg1;
            r10 = r17[0];
            r9 = r17[1];
            r9 = r9[2];
            r5 = void 0;
            r9 = Reflect.apply(r10, r5, [r9]);
            r10 = r9.default;
            r9 = r10.getViewManagerConfig;
            r16 = Reflect.apply(r9, r10, [r19]);
            r6 = null;
            if (r16 == r6) { block = 2130; continue; }
            r12 = r16.baseModuleName;
            r13 = r16.bubblingEventTypes;
            r14 = r16.directEventTypes;
            r15 = r16.NativeProps;
            if (!(r13 == r6)) { block = 80; continue; }
            r13 = {};
          case 80:
            if (!(r14 == r6)) { block = 86; continue; }
            r14 = {};
          case 86:
            r10 = r14;
            r11 = r15;
            r9 = r13;
            r25 = r11;
            r14 = r10;
            r15 = r9;
            if (!r12) { block = 283; continue; }
          case 110:
            r18 = r17[0];
            r13 = r17[1];
            r13 = r13[2];
            r13 = Reflect.apply(r18, r5, [r13]);
            r18 = r13.default;
            r13 = r18.getViewManagerConfig;
            r22 = Reflect.apply(r13, r18, [r12]);
            r27 = r11;
            r26 = r10;
            r24 = r9;
            r21 = r27;
            r20 = r26;
            r18 = r24;
            r13 = null;
            if (!r22) { block = 256; continue; }
            r23 = {};
            r33 = r22.bubblingEventTypes;
            r34 = r23;
            r28 = H.spread(r34, r33);
            r34 = r23;
            r33 = r24;
            r24 = H.spread(r34, r33);
            r24 = {};
            r33 = r22.directEventTypes;
            r34 = r24;
            r28 = H.spread(r34, r33);
            r34 = r24;
            r33 = r26;
            r26 = H.spread(r34, r33);
            r26 = {};
            r33 = r22.NativeProps;
            r34 = r26;
            r28 = H.spread(r34, r33);
            r34 = r26;
            r33 = r27;
            r27 = H.spread(r34, r33);
            r13 = r22.baseModuleName;
            r21 = r26;
            r20 = r24;
            r18 = r23;
          case 256:
            r11 = r21;
            r10 = r20;
            r9 = r18;
            r12 = r13;
            r25 = r11;
            r14 = r10;
            r15 = r9;
            if (r12) { block = 110; continue; }
          case 283:
            r18 = {};
            r23 = r25;
            r21 = "fontVariationSettings";
            r20 = "EdgeInsets";
            r13 = "Point";
            r12 = "UIEdgeInsets";
            r11 = "CGSize";
            r10 = "CGPoint";
            r9 = "CATransform3D";
            r24 = H.keys(r23); r3 = 0; r0 = r24 && r24.length;
            if (r24 === void 0) { block = 989; continue; }
          case 337:
            r22 = r24[r3++];
            if (r22 === void 0) { block = 989; continue; }
            r27 = r22;
            r26 = r25[r27];
            if (r9 === r26) { block = 508; continue; }
            if (r10 === r26) { block = 484; continue; }
            if (r11 === r26) { block = 460; continue; }
            if (r12 === r26) { block = 436; continue; }
            if (r13 === r26) { block = 412; continue; }
            r29 = null;
            if (!(r20 === r26)) { block = 530; continue; }
            r30 = r17[0];
            r28 = r17[1];
            r28 = r28[8];
            r28 = Reflect.apply(r30, r5, [r28]);
            r29 = r28.default;
            block = 530; continue;
          case 412:
            r30 = r17[0];
            r28 = r17[1];
            r28 = r28[6];
            r28 = Reflect.apply(r30, r5, [r28]);
            r29 = r28.default;
            block = 530; continue;
          case 436:
            r30 = r17[0];
            r28 = r17[1];
            r28 = r28[8];
            r28 = Reflect.apply(r30, r5, [r28]);
            r29 = r28.default;
            block = 530; continue;
          case 460:
            r30 = r17[0];
            r28 = r17[1];
            r28 = r28[7];
            r28 = Reflect.apply(r30, r5, [r28]);
            r29 = r28.default;
            block = 530; continue;
          case 484:
            r30 = r17[0];
            r28 = r17[1];
            r28 = r28[6];
            r28 = Reflect.apply(r30, r5, [r28]);
            r29 = r28.default;
            block = 530; continue;
          case 508:
            r30 = r17[0];
            r28 = r17[1];
            r28 = r28[5];
            r28 = Reflect.apply(r30, r5, [r28]);
            r29 = r28.default;
          case 530:
            if (r27 === r21) { block = 894; continue; }
            r30 = null;
            switch (r26) {
              case "CGColor": block = 870; break;
              case "UIColor": block = 870; break;
              case "CGColorArray": block = 846; break;
              case "UIColorArray": block = 846; break;
              case "CGImage": block = 822; break;
              case "UIImage": block = 822; break;
              case "RCTImageSource": block = 822; break;
              case "BoxShadowArray": block = 811; break;
              case "FilterArray": block = 787; break;
              case "Color": block = 760; break;
              case "ColorArray": block = 733; break;
              case "Filter": block = 706; break;
              case "BackgroundImage": block = 679; break;
              case "BackgroundPosition": block = 652; break;
              case "BackgroundRepeat": block = 625; break;
              case "BackgroundSize": block = 598; break;
              case "ImageSource": block = 571; break;
              case "BoxShadow": block = 557; break;
              default: block = 916;
            }
            continue;
          case 557:
            r26 = r17[2];
            r30 = r26.default;
            block = 916; continue;
          case 571:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[12];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 598:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[17];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 625:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[16];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 652:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[15];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 679:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[14];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 706:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[13];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 733:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[11];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 760:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[10];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 787:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[13];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 811:
            r26 = r17[2];
            r30 = r26.default;
            block = 916; continue;
          case 822:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[12];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 846:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[11];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 870:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[10];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
            block = 916; continue;
          case 894:
            r28 = r17[0];
            r26 = r17[1];
            r26 = r26[9];
            r26 = Reflect.apply(r28, r5, [r26]);
            r30 = r26.default;
          case 916:
            if (r29 == r6) { block = 955; continue; }
            if (r30 == r6) { block = 940; continue; }
            r26 = {diff: null, process: null};
            r26.diff = r29;
            r26.process = r30;
            block = 953; continue;
          case 940:
            r28 = {diff: null};
            r28.diff = r29;
            r26 = r28;
          case 953:
            block = 980; continue;
          case 955:
            r8 = r30 == r6;
            r28 = true;
            if (r8) { block = 977; continue; }
            r29 = {process: null};
            r29.process = r30;
            r28 = r29;
          case 977:
            r26 = r28;
          case 980:
            r18[r27] = r26;
            block = 337; continue;
          case 989:
            r13 = r17[0];
            r10 = r17[1];
            r9 = r10[3];
            r9 = Reflect.apply(r13, r5, [r9]);
            r9 = r9.default;
            r18.style = r9;
            r9 = globalThis;
            r12 = H.globalValue("Object");
            r11 = r12.assign;
            r9 = {uiViewClassName: null, validAttributes: null, bubblingEventTypes: null, directEventTypes: null};
            r9.uiViewClassName = r19;
            r9.validAttributes = r18;
            r9.bubblingEventTypes = r15;
            r9.directEventTypes = r14;
            r9 = Reflect.apply(r11, r12, [r16, r9]);
            r9 = r10[2];
            r9 = Reflect.apply(r13, r5, [r9]);
            r11 = r9.default;
            r9 = r11.getConstants;
            r9 = Reflect.apply(r9, r11, []);
            r11 = r9.ViewManagerNames;
            if (r11) { block = 1769; continue; }
            r11 = r9.LazyViewManagersEnabled;
            if (r11) { block = 1769; continue; }
            r19 = r16.bubblingEventTypes;
            r18 = r9.genericBubblingEventTypes;
            r11 = r19;
            if (!r18) { block = 1430; continue; }
            r11 = r18;
            if (!r19) { block = 1430; continue; }
            r14 = r18;
            r0 = 0;
            r11 = r19;
            r15 = H.keys(r14); r4 = 0; r3 = r15 && r15.length;
            if (r15 === void 0) { block = 1430; continue; }
          case 1160:
            r11 = r19;
            r12 = r15[r4++];
            if (r12 === void 0) { block = 1430; continue; }
            r21 = r12;
            r20 = r17[3];
            r22 = r20.call;
            if (r22 === Function.prototype.call) { block = 1199; continue; }
            r22 = Reflect.apply(r22, r20, [r18, r21]);
            block = 1204; continue;
          case 1199:
            r22 = Reflect.apply(r20, r18, [r21]);
          case 1204:
            if (!r22) { block = 1160; continue; }
            r27 = r18[r21];
            r22 = r20.call;
            if (r22 === Function.prototype.call) { block = 1228; continue; }
            r22 = Reflect.apply(r22, r20, [r19, r21]);
            block = 1233; continue;
          case 1228:
            r22 = Reflect.apply(r20, r19, [r21]);
          case 1233:
            r20 = r27;
            if (!r22) { block = 1421; continue; }
            r26 = r19[r21];
            r20 = r27;
            if (!(typeof r20 === "object")) { block = 1421; continue; }
            r20 = r27;
            if (!(typeof r26 === "object")) { block = 1421; continue; }
            r22 = r26;
            if (!r27) { block = 1418; continue; }
            r22 = r27;
            if (!r26) { block = 1418; continue; }
            r24 = r27;
            r22 = r26;
            r25 = H.keys(r24); r1 = 0; r2 = r25 && r25.length;
            if (r25 === void 0) { block = 1418; continue; }
          case 1300:
            r22 = r26;
            r23 = r25[r1++];
            if (r23 === void 0) { block = 1418; continue; }
            r29 = r23;
            r28 = r17[3];
            r30 = r28.call;
            if (r30 === Function.prototype.call) { block = 1336; continue; }
            r30 = Reflect.apply(r30, r28, [r27, r29]);
            block = 1341; continue;
          case 1336:
            r30 = Reflect.apply(r28, r27, [r29]);
          case 1341:
            if (!r30) { block = 1300; continue; }
            r32 = r27[r29];
            r30 = r28.call;
            if (r30 === Function.prototype.call) { block = 1365; continue; }
            r30 = Reflect.apply(r30, r28, [r26, r29]);
            block = 1370; continue;
          case 1365:
            r30 = Reflect.apply(r28, r26, [r29]);
          case 1370:
            r28 = r32;
            if (!r30) { block = 1412; continue; }
            r31 = r26[r29];
            r28 = r32;
            if (!(typeof r28 === "object")) { block = 1412; continue; }
            r28 = r32;
            if (!(typeof r31 === "object")) { block = 1412; continue; }
            r30 = r17[4];
            r28 = Reflect.apply(r30, r0, [r31, r32]);
          case 1412:
            r26[r29] = r28;
            block = 1300; continue;
          case 1418:
            r20 = r22;
          case 1421:
            r19[r21] = r20;
            block = 1160; continue;
          case 1430:
            r16.bubblingEventTypes = r11;
            r18 = r16.directEventTypes;
            r15 = r9.genericDirectEventTypes;
            r9 = r18;
            if (!r15) { block = 1755; continue; }
            r9 = r15;
            if (!r18) { block = 1755; continue; }
            r12 = r15;
            r0 = 0;
            r9 = r18;
            r14 = H.keys(r12); r4 = 0; r3 = r14 && r14.length;
            if (r14 === void 0) { block = 1755; continue; }
          case 1485:
            r9 = r18;
            r11 = r14[r4++];
            if (r11 === void 0) { block = 1755; continue; }
            r20 = r11;
            r19 = r17[3];
            r21 = r19.call;
            if (r21 === Function.prototype.call) { block = 1524; continue; }
            r21 = Reflect.apply(r21, r19, [r15, r20]);
            block = 1529; continue;
          case 1524:
            r21 = Reflect.apply(r19, r15, [r20]);
          case 1529:
            if (!r21) { block = 1485; continue; }
            r26 = r15[r20];
            r21 = r19.call;
            if (r21 === Function.prototype.call) { block = 1553; continue; }
            r21 = Reflect.apply(r21, r19, [r18, r20]);
            block = 1558; continue;
          case 1553:
            r21 = Reflect.apply(r19, r18, [r20]);
          case 1558:
            r19 = r26;
            if (!r21) { block = 1746; continue; }
            r25 = r18[r20];
            r19 = r26;
            if (!(typeof r19 === "object")) { block = 1746; continue; }
            r19 = r26;
            if (!(typeof r25 === "object")) { block = 1746; continue; }
            r21 = r25;
            if (!r26) { block = 1743; continue; }
            r21 = r26;
            if (!r25) { block = 1743; continue; }
            r23 = r26;
            r21 = r25;
            r24 = H.keys(r23); r1 = 0; r2 = r24 && r24.length;
            if (r24 === void 0) { block = 1743; continue; }
          case 1625:
            r21 = r25;
            r22 = r24[r1++];
            if (r22 === void 0) { block = 1743; continue; }
            r28 = r22;
            r27 = r17[3];
            r29 = r27.call;
            if (r29 === Function.prototype.call) { block = 1661; continue; }
            r29 = Reflect.apply(r29, r27, [r26, r28]);
            block = 1666; continue;
          case 1661:
            r29 = Reflect.apply(r27, r26, [r28]);
          case 1666:
            if (!r29) { block = 1625; continue; }
            r31 = r26[r28];
            r29 = r27.call;
            if (r29 === Function.prototype.call) { block = 1690; continue; }
            r29 = Reflect.apply(r29, r27, [r25, r28]);
            block = 1695; continue;
          case 1690:
            r29 = Reflect.apply(r27, r25, [r28]);
          case 1695:
            r27 = r31;
            if (!r29) { block = 1737; continue; }
            r30 = r25[r28];
            r27 = r31;
            if (!(typeof r27 === "object")) { block = 1737; continue; }
            r27 = r31;
            if (!(typeof r30 === "object")) { block = 1737; continue; }
            r29 = r17[4];
            r27 = Reflect.apply(r29, r0, [r30, r31]);
          case 1737:
            r25[r28] = r27;
            block = 1625; continue;
          case 1743:
            r19 = r21;
          case 1746:
            r18[r20] = r19;
            block = 1485; continue;
          case 1755:
            r16.directEventTypes = r9;
            r9 = r16;
            block = 2128; continue;
          case 1769:
            r11 = r10[4];
            r11 = Reflect.apply(r13, r5, [r11]);
            r12 = r10[4];
            r12 = Reflect.apply(r13, r5, [r12]);
            r10 = r10[2];
            r10 = Reflect.apply(r13, r5, [r10]);
            r10 = r10.default;
            r10 = r10.getDefaultEventTypes;
            r10 = Reflect.apply(r12, r5, [r10]);
            r15 = Reflect.apply(r10, r5, []);
            r10 = r16;
            if (!r15) { block = 2123; continue; }
            r10 = r15;
            if (!r16) { block = 2123; continue; }
            r13 = r15;
            r0 = 0;
            r10 = r16;
            r14 = H.keys(r13); r4 = 0; r3 = r14 && r14.length;
            if (r14 === void 0) { block = 2123; continue; }
          case 1853:
            r10 = r16;
            r12 = r14[r4++];
            if (r12 === void 0) { block = 2123; continue; }
            r19 = r12;
            r18 = r17[3];
            r20 = r18.call;
            if (r20 === Function.prototype.call) { block = 1892; continue; }
            r20 = Reflect.apply(r20, r18, [r15, r19]);
            block = 1897; continue;
          case 1892:
            r20 = Reflect.apply(r18, r15, [r19]);
          case 1897:
            if (!r20) { block = 1853; continue; }
            r25 = r15[r19];
            r20 = r18.call;
            if (r20 === Function.prototype.call) { block = 1921; continue; }
            r20 = Reflect.apply(r20, r18, [r16, r19]);
            block = 1926; continue;
          case 1921:
            r20 = Reflect.apply(r18, r16, [r19]);
          case 1926:
            r18 = r25;
            if (!r20) { block = 2114; continue; }
            r24 = r16[r19];
            r18 = r25;
            if (!(typeof r18 === "object")) { block = 2114; continue; }
            r18 = r25;
            if (!(typeof r24 === "object")) { block = 2114; continue; }
            r20 = r24;
            if (!r25) { block = 2111; continue; }
            r20 = r25;
            if (!r24) { block = 2111; continue; }
            r22 = r25;
            r20 = r24;
            r23 = H.keys(r22); r1 = 0; r2 = r23 && r23.length;
            if (r23 === void 0) { block = 2111; continue; }
          case 1993:
            r20 = r24;
            r21 = r23[r1++];
            if (r21 === void 0) { block = 2111; continue; }
            r27 = r21;
            r26 = r17[3];
            r28 = r26.call;
            if (r28 === Function.prototype.call) { block = 2029; continue; }
            r28 = Reflect.apply(r28, r26, [r25, r27]);
            block = 2034; continue;
          case 2029:
            r28 = Reflect.apply(r26, r25, [r27]);
          case 2034:
            if (!r28) { block = 1993; continue; }
            r30 = r25[r27];
            r28 = r26.call;
            if (r28 === Function.prototype.call) { block = 2058; continue; }
            r28 = Reflect.apply(r28, r26, [r24, r27]);
            block = 2063; continue;
          case 2058:
            r28 = Reflect.apply(r26, r24, [r27]);
          case 2063:
            r26 = r30;
            if (!r28) { block = 2105; continue; }
            r29 = r24[r27];
            r26 = r30;
            if (!(typeof r26 === "object")) { block = 2105; continue; }
            r26 = r30;
            if (!(typeof r29 === "object")) { block = 2105; continue; }
            r28 = r17[4];
            r26 = Reflect.apply(r28, r0, [r29, r30]);
          case 2105:
            r24[r27] = r26;
            block = 1993; continue;
          case 2111:
            r18 = r20;
          case 2114:
            r16[r19] = r18;
            block = 1853; continue;
          case 2123:
            r9 = Reflect.apply(r11, r5, [r10]);
          case 2128:
            return r9;
          case 2130:
            return r6;
        }
      }
    }, env);
  }

  // F3346 · merge
  function make3346(env) {
    return H.capture(function merge(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r3 = arg1;
            r7 = arg2;
            if (r7) { block = 14; continue; }
            return r3;
          case 14:
            if (r3) { block = 19; continue; }
            return r7;
          case 19:
            r5 = r7;
            r0 = 0;
            r6 = H.keys(r5); r1 = 0; r2 = r6 && r6.length;
            if (r6 === void 0) { block = 147; continue; }
          case 32:
            r4 = r6[r1++];
            if (r4 === void 0) { block = 147; continue; }
            r10 = r4;
            r9 = r8[3];
            r11 = r9.call;
            if (r11 === Function.prototype.call) { block = 65; continue; }
            r11 = Reflect.apply(r11, r9, [r7, r10]);
            block = 70; continue;
          case 65:
            r11 = Reflect.apply(r9, r7, [r10]);
          case 70:
            if (!r11) { block = 32; continue; }
            r13 = r7[r10];
            r11 = r9.call;
            if (r11 === Function.prototype.call) { block = 94; continue; }
            r11 = Reflect.apply(r11, r9, [r3, r10]);
            block = 99; continue;
          case 94:
            r11 = Reflect.apply(r9, r3, [r10]);
          case 99:
            r9 = r13;
            if (!r11) { block = 141; continue; }
            r12 = r3[r10];
            r9 = r13;
            if (!(typeof r9 === "object")) { block = 141; continue; }
            r9 = r13;
            if (!(typeof r12 === "object")) { block = 141; continue; }
            r11 = r8[4];
            r9 = Reflect.apply(r11, r0, [r12, r13]);
          case 141:
            r3[r10] = r9;
            block = 32; continue;
          case 147:
            return r3;
        }
      }
    }, env);
  }

  return make57(void 0);
};

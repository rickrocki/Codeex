// Metro 2081 · ModelVendorBadge
module.exports = function(H) {
  // F2082
  function make2082(env) {
    return H.capture(function module2081(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14620(scope);
      exports.modelVendorColorKey = make14619(scope);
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
      const value9 = ["accent", "primary", "success", "reasoningEffortHigh"];
      scope[5] = value9;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {badge: null, plain: null, letter: null, letterPlain: null};
      const value11 = {width: 22, height: 22, borderRadius: 6, alignItems: "center", justifyContent: "center"};
      value10.badge = value11;
      const value12 = {backgroundColor: "transparent"};
      value10.plain = value12;
      const value13 = {fontSize: 11, fontWeight: "700"};
      value10.letter = value13;
      const value14 = {fontSize: 15};
      value10.letterPlain = value14;
      const value15 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[6] = value15;
      return void 0;
    }, env);
  }

  // F14619 · modelVendorColorKey
  function make14619(env) {
    return H.capture(function modelVendorColorKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r4 = r7.length;
            r2 = 0;
            r3 = r2 < r4;
            r1 = 1;
            r0 = 0;
            r5 = 0;
            r6 = 0;
            if (!r3) { block = 57; continue; }
          case 26:
            r4 = r7.charCodeAt;
            r4 = Reflect.apply(r4, r7, [r0]);
            r5 = r5 + r4;
            r0 = r0 + r1;
            r4 = r7.length;
            r6 = r5;
            if (r0 < r4) { block = 26; continue; }
          case 57:
            r4 = env;
            r4 = r4[5];
            r5 = r4.length;
            r0 = r6 % r5;
            r4 = r4[r0];
            return r4;
        }
      }
    }, env);
  }

  // F14620 · ModelVendorBadge
  function make14620(env) {
    return H.capture(function ModelVendorBadge(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = arg1;
            r17 = r7[0];
            r16 = r7[1];
            r8 = r16[5];
            r4 = void 0;
            r8 = Reflect.apply(r17, r4, [r8]);
            r8 = r8.c;
            r2 = 17;
            r8 = Reflect.apply(r8, r4, [r2]);
            r13 = r6.provider;
            r12 = r6.modelName;
            r10 = r6.vendor;
            r9 = r6.vendors;
            r6 = r6.plain;
            r11 = false;
            if (r6 === r4) { block = 76; continue; }
            r11 = r6;
          case 76:
            r6 = r16[6];
            r6 = Reflect.apply(r17, r4, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r4, []);
            r14 = r6.colors;
            r6 = r8[0];
            if (!(r6 === r13)) { block = 113; continue; }
            r15 = r8[1];
            block = 195; continue;
          case 113:
            r6 = r13.length;
            r1 = 0;
            r5 = r1 < r6;
            r2 = 1;
            r0 = 0;
            r18 = 0;
            r19 = 0;
            if (!r5) { block = 167; continue; }
          case 136:
            r6 = r13.charCodeAt;
            r6 = Reflect.apply(r6, r13, [r0]);
            r18 = r18 + r6;
            r0 = r0 + r2;
            r6 = r13.length;
            r19 = r18;
            if (r0 < r6) { block = 136; continue; }
          case 167:
            r6 = r7[5];
            r18 = r6.length;
            r0 = r19 % r18;
            r6 = r6[r0];
            r8[r1] = r13;
            r8[r2] = r6;
            r15 = r6;
          case 195:
            r13 = void 0;
            if (!r10) { block = 218; continue; }
            r5 = null;
            r5 = r9 == r5;
            r6 = void 0;
            if (r5) { block = 215; continue; }
            r6 = r9[r10];
          case 215:
            r13 = r6;
          case 218:
            r2 = 15;
            r0 = r2;
            if (!r11) { block = 230; continue; }
            r0 = 22;
          case 230:
            r9 = r8[2];
            r6 = r14.innerBlockBg;
            if (!(r9 === r6)) { block = 258; continue; }
            r6 = r8[3];
            if (!(r6 === r11)) { block = 258; continue; }
            r9 = r8[4];
            block = 319; continue;
          case 258:
            if (r11) { block = 279; continue; }
            r6 = {backgroundColor: null};
            r10 = r14.innerBlockBg;
            r6.backgroundColor = r10;
            block = 289; continue;
          case 279:
            r10 = r7[6];
            r6 = r10.plain;
          case 289:
            r10 = r14.innerBlockBg;
            r1 = 2;
            r8[r1] = r10;
            r1 = 3;
            r8[r1] = r11;
            r1 = 4;
            r8[r1] = r6;
            r9 = r6;
          case 319:
            r6 = r8[5];
            if (!(r6 === r9)) { block = 333; continue; }
            r10 = r8[6];
            block = 372; continue;
          case 333:
            r6 = r7[6];
            r18 = r6.badge;
            r6 = [];
            r6[0] = r18;
            r6[1] = r9;
            r1 = 5;
            r8[r1] = r9;
            r1 = 6;
            r8[r1] = r6;
            r10 = r6;
          case 372:
            r6 = r8[7];
            if (!(r6 === r15)) { block = 429; continue; }
            r6 = r8[8];
            if (!(r6 === r14)) { block = 429; continue; }
            r6 = r8[9];
            if (!(r6 === r13)) { block = 429; continue; }
            r6 = r8[10];
            if (!(r6 === r12)) { block = 429; continue; }
            r6 = r8[11];
            if (!(r6 === r11)) { block = 429; continue; }
            r6 = r8[12];
            if (!(r6 === r0)) { block = 429; continue; }
            r9 = r8[13];
            block = 735; continue;
          case 429:
            r6 = r7[4];
            r18 = r6.jsx;
            if (r13) { block = 575; continue; }
            r6 = r7[3];
            r19 = r6.default;
            r6 = r7[6];
            r21 = r6.letter;
            r20 = [];
            r20[0] = r21;
            r21 = r11;
            if (!r21) { block = 483; continue; }
            r21 = r6.letterPlain;
          case 483:
            r6 = {style: null, numberOfLines: 1, children: null};
            r20[1] = r21;
            r21 = {color: null};
            r22 = r14[r15];
            r21.color = r22;
            r20[2] = r21;
            r6.style = r20;
            r20 = r12.trim;
            r22 = Reflect.apply(r20, r12, []);
            r20 = "?";
            if (!r22) { block = 563; continue; }
            r21 = r22.slice;
            r3 = 1;
            r1 = 0;
            r22 = Reflect.apply(r21, r22, [r1, r3]);
            r21 = r22.toUpperCase;
            r20 = Reflect.apply(r21, r22, []);
          case 563:
            r6.children = r20;
            r6 = Reflect.apply(r18, r4, [r19, r6]);
            block = 683; continue;
          case 575:
            r16 = r16[7];
            r16 = Reflect.apply(r17, r4, [r16]);
            r17 = r16.SvgXml;
            r16 = {xml: null, width: null, height: null};
            r22 = r13.icon;
            r24 = r14[r15];
            r21 = r22.replace;
            r19 = globalThis;
            r19 = H.globalValue("HermesInternal");
            r23 = r19.concat;
            r20 = "\" ";
            r19 = "<path fill=\"";
            r20 = Reflect.apply(r23, r19, [r24, r20]);
            r19 = new RegExp("<path ", "g");
            r19 = Reflect.apply(r21, r22, [r19, r20]);
            r16.xml = r19;
            r16.width = r0;
            r16.height = r0;
            r6 = Reflect.apply(r18, r4, [r17, r16]);
          case 683:
            r1 = 7;
            r8[r1] = r15;
            r1 = 8;
            r8[r1] = r14;
            r1 = 9;
            r8[r1] = r13;
            r1 = 10;
            r8[r1] = r12;
            r1 = 11;
            r8[r1] = r11;
            r1 = 12;
            r8[r1] = r0;
            r1 = 13;
            r8[r1] = r6;
            r9 = r6;
          case 735:
            r6 = r8[14];
            if (!(r6 === r10)) { block = 757; continue; }
            r6 = r8[15];
            if (!(r6 === r9)) { block = 757; continue; }
            r6 = r8[16];
            block = 816; continue;
          case 757:
            r11 = r7[4];
            r12 = r11.jsx;
            r7 = r7[2];
            r11 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r10;
            r7.children = r9;
            r7 = Reflect.apply(r12, r4, [r11, r7]);
            r1 = 14;
            r8[r1] = r10;
            r8[r2] = r9;
            r2 = 16;
            r8[r2] = r7;
            r6 = r7;
          case 816:
            return r6;
        }
      }
    }, env);
  }

  return make2082(void 0);
};

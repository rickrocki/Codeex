// Metro 2069 · BrandLogo
module.exports = function(H) {
  // F2070
  function make2070(env) {
    return H.capture(function module2069(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BrandLogo = make14494(scope);
      exports.brandLogoRadius = make14493(void 0);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const value10 = {position: "absolute", top: 0, left: 0};
      scope[6] = value10;
      const value11 = {opacity: 0};
      scope[7] = value11;
      return void 0;
    }, env);
  }

  // F14493 · brandLogoRadius
  function make14493(env) {
    return H.capture(function brandLogoRadius(arg1) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = arg1 / 4;
      return Reflect.apply(get_round, global_Math, [value]);
    }, env);
  }

  // F14494 · BrandLogo
  function make14494(env) {
    return H.capture(function BrandLogo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r18 = H.scope(env);
            r9 = arg1;
            r15 = r7[0];
            r6 = r7[1];
            r8 = r6[6];
            r2 = void 0;
            r8 = Reflect.apply(r15, r2, [r8]);
            r8 = r8.c;
            r0 = 27;
            r8 = Reflect.apply(r8, r2, [r0]);
            r17 = r9.size;
            r13 = r9.tone;
            r9 = r6[7];
            r9 = Reflect.apply(r15, r2, [r9]);
            r9 = r9.useBrand;
            r11 = Reflect.apply(r9, r2, []);
            r18[0] = r11;
            r9 = r6[8];
            r9 = Reflect.apply(r15, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r9 = r9.mode;
            r5 = null;
            if (!(r13 == r5)) { block = 106; continue; }
            r13 = r9;
          case 106:
            r18[1] = r13;
            r10 = r7[2];
            r9 = r10.useState;
            r9 = Reflect.apply(r9, r2, [r5]);
            r16 = r9;
            r12 = H.begin(r16);
            r9 = r16;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r9 = r12;
            r3 = r9 === r2;
            r9 = void 0;
            if (r3) { block = 152; continue; }
            r9 = r14;
          case 152:
            r14 = void 0;
            if (r3) { block = 182; continue; }
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r19 = r12;
            r4 = r19 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 182; continue; }
            r14 = r16;
            r3 = r4;
          case 182:
            r18[2] = r14;
            if (r3) { block = 192; continue; }
            H.close(r12, false);
          case 192:
            r12 = r10.useState;
            r3 = false;
            r14 = Reflect.apply(r12, r2, [r3]);
            r19 = r14;
            r12 = H.begin(r19);
            r14 = r19;
            step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
            r14 = r12;
            r3 = r14 === r2;
            r14 = void 0;
            if (r3) { block = 232; continue; }
            r14 = r16;
          case 232:
            r16 = void 0;
            if (r3) { block = 262; continue; }
            step = H.next(r12); if (step) { r19 = step.value; } else { r12 = r19 = void 0; };
            r20 = r12;
            r4 = r20 === r2;
            r16 = void 0;
            r3 = r4;
            if (r4) { block = 262; continue; }
            r16 = r19;
            r3 = r4;
          case 262:
            r18[3] = r16;
            if (r3) { block = 272; continue; }
            H.close(r12, false);
          case 272:
            r16 = r8[0];
            r12 = r11.logoUri;
            if (!(r16 === r12)) { block = 304; continue; }
            r12 = r8[1];
            if (!(r12 === r13)) { block = 304; continue; }
            r16 = r8[2];
            r12 = r8[3];
            block = 366; continue;
          case 304:
            r19 = make25243(r18);
            r21 = r11.logoUri;
            r20 = [];
            r20[0] = r21;
            r20[1] = r13;
            r21 = r11.logoUri;
            r0 = 0;
            r8[r0] = r21;
            r0 = 1;
            r8[r0] = r13;
            r0 = 2;
            r8[r0] = r19;
            r0 = 3;
            r8[r0] = r20;
            r12 = r20;
            r16 = r19;
          case 366:
            r10 = r10.useEffect;
            r10 = Reflect.apply(r10, r2, [r16, r12]);
            r10 = r8[4];
            if (!(r10 === r17)) { block = 391; continue; }
            r16 = r8[5];
            block = 430; continue;
          case 391:
            r10 = globalThis;
            r12 = H.globalValue("Math");
            r10 = r12.round;
            r0 = 4;
            r1 = r17 / r0;
            r10 = Reflect.apply(r10, r12, [r1]);
            r8[r0] = r17;
            r0 = 5;
            r8[r0] = r10;
            r16 = r10;
          case 430:
            r10 = r8[6];
            if (!(r10 === r17)) { block = 452; continue; }
            r10 = r8[7];
            if (!(r10 === r16)) { block = 452; continue; }
            r10 = r8[8];
            block = 498; continue;
          case 452:
            r12 = {width: null, height: null, borderRadius: null, overflow: "hidden"};
            r12.width = r17;
            r12.height = r17;
            r12.borderRadius = r16;
            r0 = 6;
            r8[r0] = r17;
            r0 = 7;
            r8[r0] = r16;
            r0 = 8;
            r8[r0] = r12;
            r10 = r12;
          case 498:
            r12 = r11.logoUri;
            if (r12) { block = 931; continue; }
            r12 = r8[14];
            if (!(r12 === r13)) { block = 524; continue; }
            r12 = r8[15];
            block = 561; continue;
          case 524:
            r6 = r6[10];
            r6 = Reflect.apply(r15, r2, [r6]);
            r6 = r6.bundledBrandLogo;
            r6 = Reflect.apply(r6, r2, [r13]);
            r0 = 14;
            r8[r0] = r13;
            r0 = 15;
            r8[r0] = r6;
            r12 = r6;
          case 561:
            r6 = r8[16];
            if (!(r6 === r10)) { block = 583; continue; }
            r6 = r8[17];
            if (!(r6 === r12)) { block = 583; continue; }
            r13 = r8[18];
            block = 650; continue;
          case 583:
            r6 = r7[5];
            r16 = r6.jsx;
            r6 = r7[3];
            r15 = r6.Image;
            r6 = {source: null, style: null, resizeMode: "contain"};
            r6.source = r12;
            r6.style = r10;
            r6 = Reflect.apply(r16, r2, [r15, r6]);
            r0 = 16;
            r8[r0] = r10;
            r0 = 17;
            r8[r0] = r12;
            r0 = 18;
            r8[r0] = r6;
            r13 = r6;
          case 650:
            r6 = r8[19];
            if (!(r6 === r10)) { block = 683; continue; }
            r6 = r8[20];
            if (!(r6 === r14)) { block = 683; continue; }
            r6 = r8[21];
            if (!(r6 === r9)) { block = 683; continue; }
            r12 = r8[22];
            block = 818; continue;
          case 683:
            r6 = null;
            if (!r9) { block = 787; continue; }
            r15 = r7[5];
            r17 = r15.jsx;
            r15 = r7[4];
            r16 = r15.default;
            r15 = {source: null, style: null, resizeMode: "contain", onLoad: null, onError: null};
            r19 = {uri: null};
            r19.uri = r9;
            r15.source = r19;
            r19 = [];
            r19[0] = r10;
            r20 = r7[6];
            r19[1] = r20;
            r20 = null;
            if (r14) { block = 755; continue; }
            r20 = r7[7];
          case 755:
            r19[2] = r20;
            r15.style = r19;
            r19 = make25244(r18);
            r15.onLoad = r19;
            r18 = make25245(r18);
            r15.onError = r18;
            r6 = Reflect.apply(r17, r2, [r16, r15]);
          case 787:
            r0 = 19;
            r8[r0] = r10;
            r0 = 20;
            r8[r0] = r14;
            r0 = 21;
            r8[r0] = r9;
            r0 = 22;
            r8[r0] = r6;
            r12 = r6;
          case 818:
            r6 = r8[23];
            if (!(r6 === r10)) { block = 848; continue; }
            r6 = r8[24];
            if (!(r6 === r13)) { block = 848; continue; }
            r6 = r8[25];
            if (!(r6 === r12)) { block = 848; continue; }
            r6 = r8[26];
            block = 929; continue;
          case 848:
            r9 = r7[5];
            r15 = r9.jsxs;
            r9 = r7[3];
            r14 = r9.View;
            r9 = {style: null, children: null};
            r9.style = r10;
            r16 = [];
            r16[0] = r13;
            r16[1] = r12;
            r9.children = r16;
            r9 = Reflect.apply(r15, r2, [r14, r9]);
            r0 = 23;
            r8[r0] = r10;
            r0 = 24;
            r8[r0] = r13;
            r0 = 25;
            r8[r0] = r12;
            r0 = 26;
            r8[r0] = r9;
            r6 = r9;
          case 929:
            return r6;
          case 931:
            r9 = r8[9];
            r6 = r11.logoUri;
            if (!(r9 === r6)) { block = 951; continue; }
            r9 = r8[10];
            block = 990; continue;
          case 951:
            r6 = {uri: null};
            r12 = r11.logoUri;
            r6.uri = r12;
            r11 = r11.logoUri;
            r0 = 9;
            r8[r0] = r11;
            r0 = 10;
            r8[r0] = r6;
            r9 = r6;
          case 990:
            r6 = r8[11];
            if (!(r6 === r10)) { block = 1012; continue; }
            r6 = r8[12];
            if (!(r6 === r9)) { block = 1012; continue; }
            r6 = r8[13];
            block = 1078; continue;
          case 1012:
            r11 = r7[5];
            r12 = r11.jsx;
            r7 = r7[4];
            r11 = r7.default;
            r7 = {source: null, style: null, resizeMode: "contain"};
            r7.source = r9;
            r7.style = r10;
            r7 = Reflect.apply(r12, r2, [r11, r7]);
            r0 = 11;
            r8[r0] = r10;
            r0 = 12;
            r8[r0] = r9;
            r0 = 13;
            r8[r0] = r7;
            r6 = r7;
          case 1078:
            return r6;
        }
      }
    }, env);
  }

  // F25243 · t1
  function make25243(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[0];
      r2 = r2.logoUri;
      r0 = void 0;
      if (!(r2)) {
        r2 = H.scope(env);
        r1 = false;
        r2[0] = r1;
        r4 = r3[3];
        r4 = Reflect.apply(r4, r0, [r1]);
        r4 = env.p;
        r6 = r4[0];
        r5 = r4[1];
        r4 = r5[9];
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.getCurrentOtaAssetUri;
        r5 = r5[10];
        r5 = Reflect.apply(r6, r0, [r5]);
        r5 = r5.otaBrandLogoPath;
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = Reflect.apply(r4, r0, [r3]);
        r4 = r5.then;
        r3 = make33070(r2);
        r3 = Reflect.apply(r4, r5, [r3]);
        r2 = make33071(r2);
        return r2;
      }
      return r0;
    }, env);
  }

  // F25244 · onLoad
  function make25244(env) {
    return H.capture(function onLoad() {
      const value = env[3];
      return value(true);
    }, env);
  }

  // F25245 · onError
  function make25245(env) {
    return H.capture(function onError() {
      const value = env[3];
      return value(false);
    }, env);
  }

  // F33070
  function make33070(env) {
    return H.capture(function fn33070(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[2];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33071
  function make33071(env) {
    return H.capture(function fn33071() {
      env[0] = true;
      return void 0;
    }, env);
  }

  return make2070(void 0);
};

// Metro 2877 · RecentPhotoStrip
module.exports = function(H) {
  // F2878
  function make2878(env) {
    return H.capture(function module2877(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make18619(void 0);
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
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_default3 = value7.default;
      const get_memo = get_default3.memo;
      const fn_RecentPhotoStrip = make18620(scope);
      const value10 = Reflect.apply(get_memo, get_default3, [fn_RecentPhotoStrip]);
      exports.default = value10;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value11 = {strip: null, thumb: null, image: null, preparing: null};
      const value12 = {flexDirection: "row", alignItems: "center"};
      value11.strip = value12;
      const value13 = {width: 52, height: 52, borderRadius: 8, borderWidth: 1, borderStyle: "dashed", overflow: "hidden", padding: 1};
      value11.thumb = value13;
      const value14 = {width: "100%", height: "100%", borderRadius: 6};
      value11.image = value14;
      const value15 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: 8, alignItems: "center", justifyContent: "center"};
      value11.preparing = value15;
      const value16 = Reflect.apply(get_create, get_StyleSheet, [value11]);
      scope[6] = value16;
      return void 0;
    }, env);
  }

  // F18619 · _temp
  function make18619(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F18620 · RecentPhotoStrip
  function make18620(env) {
    return H.capture(function RecentPhotoStrip(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r5 = H.scope(env);
            r6 = arg1;
            r24 = r15[0];
            r23 = r15[1];
            r7 = r23[6];
            r1 = void 0;
            r7 = Reflect.apply(r24, r1, [r7]);
            r7 = r7.c;
            r0 = 30;
            r7 = Reflect.apply(r7, r1, [r0]);
            r10 = r6.photo;
            r9 = r6.onAttach;
            r5[0] = r9;
            r6 = r23[7];
            r6 = Reflect.apply(r24, r1, [r6]);
            r6 = r6.useT;
            r6 = Reflect.apply(r6, r1, []);
            r8 = r23[8];
            r8 = Reflect.apply(r24, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r8 = r8.colors;
            r13 = r10.uri;
            r11 = r13.startsWith;
            r12 = "file://";
            r11 = Reflect.apply(r11, r13, [r12]);
            r10 = r10.uri;
            if (r11) { block = 147; continue; }
            r11 = globalThis;
            r11 = H.globalValue("HermesInternal");
            r11 = r11.concat;
            r13 = Reflect.apply(r11, r12, [r10]);
            block = 150; continue;
          case 147:
            r13 = r10;
          case 150:
            r10 = r15[3];
            r10 = r10.useState;
            r4 = false;
            r11 = Reflect.apply(r10, r1, [r4]);
            r14 = r11;
            r10 = H.begin(r14);
            r11 = r14;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r2 = r12 === r1;
            r12 = void 0;
            if (r2) { block = 194; continue; }
            r12 = r11;
          case 194:
            r5[1] = r12;
            r11 = void 0;
            if (r2) { block = 228; continue; }
            step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
            r16 = r10;
            r3 = r16 === r1;
            r11 = void 0;
            r2 = r3;
            if (r3) { block = 228; continue; }
            r11 = r14;
            r2 = r3;
          case 228:
            r5[2] = r11;
            if (r2) { block = 238; continue; }
            H.close(r10, false);
          case 238:
            r10 = r7[0];
            if (!(r10 === r12)) { block = 260; continue; }
            r10 = r7[1];
            if (!(r10 === r9)) { block = 260; continue; }
            r11 = r7[2];
            block = 288; continue;
          case 260:
            r5 = make29429(r5);
            r0 = 0;
            r7[r0] = r12;
            r0 = 1;
            r7[r0] = r9;
            r0 = 2;
            r7[r0] = r5;
            r11 = r5;
          case 288:
            r5 = r7[3];
            if (!(r5 === r12)) { block = 302; continue; }
            r10 = r7[4];
            block = 333; continue;
          case 302:
            r5 = {disabled: null, busy: null};
            r5.disabled = r12;
            r5.busy = r12;
            r0 = 3;
            r7[r0] = r12;
            r0 = 4;
            r7[r0] = r5;
            r10 = r5;
          case 333:
            r5 = r7[5];
            if (!(r5 === r6)) { block = 347; continue; }
            r9 = r7[6];
            block = 373; continue;
          case 347:
            r5 = "inbox.recent.a11y";
            r5 = Reflect.apply(r6, r1, [r5]);
            r0 = 5;
            r7[r0] = r6;
            r0 = 6;
            r7[r0] = r5;
            r9 = r5;
          case 373:
            r6 = r7[7];
            r5 = r8.border;
            if (!(r6 === r5)) { block = 406; continue; }
            r6 = r7[8];
            r5 = r8.innerBlockBg;
            if (!(r6 === r5)) { block = 406; continue; }
            r14 = r7[9];
            block = 488; continue;
          case 406:
            r5 = r15[6];
            r6 = r5.thumb;
            r5 = [];
            r5[0] = r6;
            r6 = {backgroundColor: null, borderColor: null};
            r16 = r8.innerBlockBg;
            r6.backgroundColor = r16;
            r16 = r8.border;
            r6.borderColor = r16;
            r5[1] = r6;
            r6 = r8.border;
            r0 = 7;
            r7[r0] = r6;
            r6 = r8.innerBlockBg;
            r0 = 8;
            r7[r0] = r6;
            r0 = 9;
            r7[r0] = r5;
            r14 = r5;
          case 488:
            r5 = r7[10];
            if (!(r5 === r13)) { block = 502; continue; }
            r16 = r7[11];
            block = 529; continue;
          case 502:
            r5 = {uri: null};
            r5.uri = r13;
            r0 = 10;
            r7[r0] = r13;
            r0 = 11;
            r7[r0] = r5;
            r16 = r5;
          case 529:
            r5 = r7[12];
            if (!(r5 === r13)) { block = 543; continue; }
            r6 = r7[13];
            block = 581; continue;
          case 543:
            r5 = r23[9];
            r5 = Reflect.apply(r24, r1, [r5]);
            r5 = r5.imageDecodeResizeMethod;
            r5 = Reflect.apply(r5, r1, [r13, r4]);
            r0 = 12;
            r7[r0] = r13;
            r0 = 13;
            r7[r0] = r5;
            r6 = r5;
          case 581:
            r5 = r7[14];
            if (!(r5 === r16)) { block = 603; continue; }
            r5 = r7[15];
            if (!(r5 === r6)) { block = 603; continue; }
            r13 = r7[16];
            block = 684; continue;
          case 603:
            r5 = r15[5];
            r18 = r5.jsx;
            r5 = r15[4];
            r17 = r5.Image;
            r5 = {source: null, style: null, resizeMethod: null};
            r5.source = r16;
            r19 = r15[6];
            r19 = r19.image;
            r5.style = r19;
            r5.resizeMethod = r6;
            r5 = Reflect.apply(r18, r1, [r17, r5]);
            r0 = 14;
            r7[r0] = r16;
            r0 = 15;
            r7[r0] = r6;
            r0 = 16;
            r7[r0] = r5;
            r13 = r5;
          case 684:
            r5 = r7[17];
            if (!(r5 === r12)) { block = 715; continue; }
            r6 = r7[18];
            r5 = r8.white;
            if (!(r6 === r5)) { block = 715; continue; }
            r6 = r7[19];
            block = 885; continue;
          case 715:
            r5 = null;
            if (!r12) { block = 855; continue; }
            r20 = r15[5];
            r18 = r20.jsx;
            r19 = r15[4];
            r17 = r19.View;
            r16 = {pointerEvents: "none", style: null, children: null};
            r21 = r15[6];
            r22 = r21.preparing;
            r21 = [];
            r21[0] = r22;
            r22 = {backgroundColor: null};
            r23 = r23[10];
            r23 = Reflect.apply(r24, r1, [r23]);
            r23 = r23.overlay;
            r23 = r23.dim;
            r22.backgroundColor = r23;
            r21[1] = r22;
            r16.style = r21;
            r21 = r20.jsx;
            r20 = r19.ActivityIndicator;
            r19 = {size: "small", color: null};
            r22 = r8.white;
            r19.color = r22;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r16.children = r19;
            r5 = Reflect.apply(r18, r1, [r17, r16]);
          case 855:
            r0 = 17;
            r7[r0] = r12;
            r8 = r8.white;
            r0 = 18;
            r7[r0] = r8;
            r0 = 19;
            r7[r0] = r5;
            r6 = r5;
          case 885:
            r5 = r7[20];
            if (!(r5 === r14)) { block = 915; continue; }
            r5 = r7[21];
            if (!(r5 === r13)) { block = 915; continue; }
            r5 = r7[22];
            if (!(r5 === r6)) { block = 915; continue; }
            r8 = r7[23];
            block = 996; continue;
          case 915:
            r5 = r15[5];
            r17 = r5.jsxs;
            r5 = r15[4];
            r16 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r14;
            r18 = [];
            r18[0] = r13;
            r18[1] = r6;
            r5.children = r18;
            r5 = Reflect.apply(r17, r1, [r16, r5]);
            r0 = 20;
            r7[r0] = r14;
            r0 = 21;
            r7[r0] = r13;
            r0 = 22;
            r7[r0] = r6;
            r0 = 23;
            r7[r0] = r5;
            r8 = r5;
          case 996:
            r5 = r7[24];
            if (!(r5 === r12)) { block = 1045; continue; }
            r5 = r7[25];
            if (!(r5 === r11)) { block = 1045; continue; }
            r5 = r7[26];
            if (!(r5 === r10)) { block = 1045; continue; }
            r5 = r7[27];
            if (!(r5 === r9)) { block = 1045; continue; }
            r5 = r7[28];
            if (!(r5 === r8)) { block = 1045; continue; }
            r5 = r7[29];
            block = 1188; continue;
          case 1045:
            r16 = r15[5];
            r14 = r16.jsx;
            r6 = r15[4];
            r13 = r6.View;
            r6 = {style: null, children: null};
            r17 = r15[6];
            r17 = r17.strip;
            r6.style = r17;
            r17 = r16.jsx;
            r15 = r15[2];
            r16 = r15.default;
            r15 = {activeOpacity: 0.8, onPress: null, disabled: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r15.onPress = r11;
            r15.disabled = r12;
            r15.accessibilityState = r10;
            r15.accessibilityLabel = r9;
            r15.children = r8;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r6.children = r15;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 24;
            r7[r0] = r12;
            r0 = 25;
            r7[r0] = r11;
            r0 = 26;
            r7[r0] = r10;
            r0 = 27;
            r7[r0] = r9;
            r0 = 28;
            r7[r0] = r8;
            r0 = 29;
            r7[r0] = r6;
            r5 = r6;
          case 1188:
            return r5;
        }
      }
    }, env);
  }

  // F29429 · t1
  function make29429(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[1];
      r1 = void 0;
      if (!(r3)) {
        r3 = r2[2];
        r0 = true;
        r3 = Reflect.apply(r3, r1, [r0]);
        r3 = globalThis;
        r4 = H.globalValue("Promise");
        r3 = r4.resolve;
        r5 = Reflect.apply(r3, r4, []);
        r4 = r5.then;
        r3 = r2[0];
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.catch;
        r3 = env.p;
        r3 = r3[7];
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.finally;
        r2 = make35287(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r1;
      }
      return r1;
    }, env);
  }

  // F35287
  function make35287(env) {
    return H.capture(function fn35287() {
      const value = env[2];
      return value(false);
    }, env);
  }

  return make2878(void 0);
};

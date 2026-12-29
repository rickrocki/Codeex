// Metro 1937 · WallpaperImageView
module.exports = function(H) {
  // F1938
  function make1938(env) {
    return H.capture(function module1937(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatBackground = void 0;
      exports.ComposerCardWallpaper = void 0;
      exports.ComposerWallpaper = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[2] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[5] = imported8;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_WallpaperImageView = make13648(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_WallpaperImageView]);
      scope[6] = value13;
      const get_default5 = value4.default;
      const get_memo2 = get_default5.memo;
      const fn_WallpaperScrimView = make13649(scope);
      const value14 = Reflect.apply(get_memo2, get_default5, [fn_WallpaperScrimView]);
      scope[7] = value14;
      const get_default6 = value4.default;
      const get_memo3 = get_default6.memo;
      const fn_ChatBackgroundView = make13650(scope);
      const value15 = Reflect.apply(get_memo3, get_default6, [fn_ChatBackgroundView]);
      exports.ChatBackground = value15;
      const get_default7 = value4.default;
      const get_memo4 = get_default7.memo;
      const fn_ComposerWallpaperView = make13651(scope);
      const value16 = Reflect.apply(get_memo4, get_default7, [fn_ComposerWallpaperView]);
      exports.ComposerWallpaper = value16;
      scope[8] = 1;
      const value17 = {code: "(function ChatBackgroundTsx1(){let[belowCardHeight,anchorBottomInset,clipInset]=this.__closure;return{transform:[{translateY:belowCardHeight.value+anchorBottomInset+clipInset}]};})"};
      scope[9] = value17;
      const get_default8 = value4.default;
      const get_memo5 = get_default8.memo;
      const fn_ComposerCardWallpaperView = make13652(scope);
      const value18 = Reflect.apply(get_memo5, get_default8, [fn_ComposerCardWallpaperView]);
      exports.ComposerCardWallpaper = value18;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {composerImage: null, cardClip: null, cardClipCard: null, cardClipRect: null, cardWindow: null};
      const value20 = {position: "absolute", left: 0, right: 0};
      value19.composerImage = value20;
      const value21 = {position: "absolute", overflow: "hidden"};
      value19.cardClip = value21;
      const value22 = {top: 1, right: 1, bottom: 1, left: 1, borderRadius: 21, borderCurve: "continuous"};
      value19.cardClipCard = value22;
      const value23 = {top: 0, right: 0, bottom: 0, left: 0, borderRadius: 0};
      value19.cardClipRect = value23;
      const value24 = {position: "absolute", left: 0, right: 0, bottom: 0};
      value19.cardWindow = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[10] = value25;
      return void 0;
    }, env);
  }

  // F13648 · WallpaperImageView
  function make13648(env) {
    return H.capture(function WallpaperImageView() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r10 = r4[0];
            r8 = r4[1];
            r3 = r8[7];
            r1 = void 0;
            r3 = Reflect.apply(r10, r1, [r3]);
            r3 = r3.c;
            r0 = 7;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = r8[9];
            r3 = Reflect.apply(r10, r1, [r3]);
            r3 = r3.useBrand;
            r9 = Reflect.apply(r3, r1, []);
            r3 = r9.backgroundUri;
            r2 = null;
            r11 = r3;
            if (!(r11 == r2)) { block = 73; continue; }
            r11 = "";
          case 73:
            r6 = r5[0];
            if (!(r6 === r11)) { block = 87; continue; }
            r6 = r5[1];
            block = 113; continue;
          case 87:
            r7 = {uri: null};
            r7.uri = r11;
            r0 = 0;
            r5[r0] = r11;
            r0 = 1;
            r5[r0] = r7;
            r6 = r7;
          case 113:
            r11 = r5[2];
            r7 = r9.backgroundFit;
            if (!(r11 === r7)) { block = 133; continue; }
            r7 = r5[3];
            block = 182; continue;
          case 133:
            r8 = r8[10];
            r8 = Reflect.apply(r10, r1, [r8]);
            r10 = r8.backgroundResizeMode;
            r8 = r9.backgroundFit;
            r8 = Reflect.apply(r10, r1, [r8]);
            r9 = r9.backgroundFit;
            r0 = 2;
            r5[r0] = r9;
            r0 = 3;
            r5[r0] = r8;
            r7 = r8;
          case 182:
            if (r3) { block = 187; continue; }
            return r2;
          case 187:
            r3 = r5[4];
            if (!(r3 === r7)) { block = 209; continue; }
            r3 = r5[5];
            if (!(r3 === r6)) { block = 209; continue; }
            r3 = r5[6];
            block = 291; continue;
          case 209:
            r8 = r4[5];
            r9 = r8.jsx;
            r10 = r4[2];
            r8 = r10.Image;
            r4 = {source: null, style: null, resizeMode: null};
            r4.source = r6;
            r10 = r10.StyleSheet;
            r10 = r10.absoluteFill;
            r4.style = r10;
            r4.resizeMode = r7;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 4;
            r5[r0] = r7;
            r0 = 5;
            r5[r0] = r6;
            r0 = 6;
            r5[r0] = r4;
            r3 = r4;
          case 291:
            return r3;
        }
      }
    }, env);
  }

  // F13649 · WallpaperScrimView
  function make13649(env) {
    return H.capture(function WallpaperScrimView() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r10 = r3[0];
            r2 = r3[1];
            r4 = r2[7];
            r1 = void 0;
            r4 = Reflect.apply(r10, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2[8];
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r6 = r5.colors;
            r5 = r2[7];
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.c;
            r7 = Reflect.apply(r5, r1, [r0]);
            r5 = r2[8];
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r8 = r5.mode;
            r5 = r2[9];
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.useBrand;
            r9 = Reflect.apply(r5, r1, []);
            r11 = r7[0];
            r5 = r9.backgroundDim;
            if (!(r11 === r5)) { block = 147; continue; }
            r5 = r7[1];
            if (!(r5 === r8)) { block = 147; continue; }
            r5 = r7[2];
            block = 203; continue;
          case 147:
            r2 = r2[10];
            r2 = Reflect.apply(r10, r1, [r2]);
            r10 = r2.resolveBackgroundScrim;
            r2 = r9.backgroundDim;
            r2 = Reflect.apply(r10, r1, [r2, r8]);
            r9 = r9.backgroundDim;
            r0 = 0;
            r7[r0] = r9;
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r2;
            r5 = r2;
          case 203:
            r7 = r4[0];
            r2 = r6.background;
            if (!(r7 === r2)) { block = 231; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 231; continue; }
            r2 = r4[2];
            block = 337; continue;
          case 231:
            r7 = r3[5];
            r8 = r7.jsx;
            r9 = r3[2];
            r7 = r9.View;
            r3 = {style: null};
            r9 = r9.StyleSheet;
            r10 = r9.absoluteFill;
            r9 = [];
            r9[0] = r10;
            r10 = {backgroundColor: null, opacity: null};
            r11 = r6.background;
            r10.backgroundColor = r11;
            r10.opacity = r5;
            r9[1] = r10;
            r3.style = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r6 = r6.background;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 337:
            return r2;
        }
      }
    }, env);
  }

  // F13650 · ChatBackgroundView
  function make13650(env) {
    return H.capture(function ChatBackgroundView() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r9 = env;
      r4 = r9[0];
      r3 = r9[1];
      r5 = r3[7];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r5 = r5.c;
      r0 = 1;
      r5 = Reflect.apply(r5, r1, [r0]);
      r3 = r3[9];
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.useBrand;
      r3 = Reflect.apply(r3, r1, []);
      r3 = r3.backgroundUri;
      if (!(r3)) {
        r2 = null;
        return r2;
      }
      r4 = r5[0];
      r3 = globalThis;
      r7 = H.globalValue("Symbol");
      r6 = r7.for;
      r3 = "react.memo_cache_sentinel";
      r3 = Reflect.apply(r6, r7, [r3]);
      if (!(r4 === r3)) {
        r3 = r5[0];
      } else {
        r10 = r9[5];
        r7 = r10.jsxs;
        r8 = r9[2];
        r6 = r8.View;
        r4 = {pointerEvents: "none", style: null, children: null};
        r8 = r8.StyleSheet;
        r8 = r8.absoluteFill;
        r4.style = r8;
        r12 = r10.jsx;
        r11 = r9[6];
        r8 = {};
        r11 = Reflect.apply(r12, r1, [r11, r8]);
        r8 = [];
        r8[0] = r11;
        r11 = r10.jsx;
        r10 = r9[7];
        r9 = {};
        r9 = Reflect.apply(r11, r1, [r10, r9]);
        r8[1] = r9;
        r4.children = r8;
        r4 = Reflect.apply(r7, r1, [r6, r4]);
        r0 = 0;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F13651 · ComposerWallpaperView
  function make13651(env) {
    return H.capture(function ComposerWallpaperView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r13 = r3[0];
            r6 = r3[1];
            r4 = r6[7];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r2.pageHeight;
            r8 = r2.overscan;
            r12 = r2.anchorBottomInset;
            r9 = r2.shiftStyle;
            r11 = r2.coveredShared;
            r10 = r2.paused;
            r2 = r6[9];
            r2 = Reflect.apply(r13, r1, [r2]);
            r2 = r2.useBrand;
            r2 = Reflect.apply(r2, r1, []);
            r2 = r2.backgroundUri;
            r5 = r4[0];
            if (!(r5 === r12)) { block = 129; continue; }
            r5 = r4[1];
            if (!(r5 === r8)) { block = 129; continue; }
            r5 = r4[2];
            if (!(r5 === r7)) { block = 129; continue; }
            r5 = r4[3];
            block = 181; continue;
          case 129:
            r6 = r6[10];
            r6 = Reflect.apply(r13, r1, [r6]);
            r6 = r6.composerWallpaperBox;
            r6 = Reflect.apply(r6, r1, [r7, r8, r12]);
            r0 = 0;
            r4[r0] = r12;
            r0 = 1;
            r4[r0] = r8;
            r0 = 2;
            r4[r0] = r7;
            r0 = 3;
            r4[r0] = r6;
            r5 = r6;
          case 181:
            if (!r2) { block = 665; continue; }
            r2 = r5.height;
            r0 = 0;
            if (r2 <= r0) { block = 665; continue; }
            r6 = r4[4];
            r2 = r5.bottom;
            if (!(r6 === r2)) { block = 233; continue; }
            r6 = r4[5];
            r2 = r5.height;
            if (!(r6 === r2)) { block = 233; continue; }
            r7 = r4[6];
            block = 313; continue;
          case 233:
            r2 = r3[10];
            r6 = r2.composerImage;
            r2 = [];
            r2[0] = r6;
            r6 = {height: null, bottom: null};
            r8 = r5.height;
            r6.height = r8;
            r8 = r5.bottom;
            r6.bottom = r8;
            r2[1] = r6;
            r6 = r5.bottom;
            r0 = 4;
            r4[r0] = r6;
            r5 = r5.height;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r7 = r2;
          case 313:
            r6 = r4[7];
            r2 = globalThis;
            r13 = H.globalValue("Symbol");
            r5 = r13.for;
            r8 = "react.memo_cache_sentinel";
            r5 = Reflect.apply(r5, r13, [r8]);
            if (r6 === r5) { block = 349; continue; }
            r15 = r4[7];
            block = 380; continue;
          case 349:
            r5 = r3[5];
            r13 = r5.jsx;
            r6 = r3[6];
            r5 = {};
            r5 = Reflect.apply(r13, r1, [r6, r5]);
            r0 = 7;
            r4[r0] = r5;
            r15 = r5;
          case 380:
            r5 = r4[8];
            if (!(r5 === r12)) { block = 426; continue; }
            r5 = r4[9];
            if (!(r5 === r11)) { block = 426; continue; }
            r5 = r4[10];
            if (!(r5 === r10)) { block = 426; continue; }
            r5 = r4[11];
            if (!(r5 === r9)) { block = 426; continue; }
            r5 = r4[12];
            if (!(r5 === r7)) { block = 426; continue; }
            r5 = r4[13];
            block = 529; continue;
          case 426:
            r6 = r3[5];
            r14 = r6.jsx;
            r6 = r3[4];
            r13 = r6.default;
            r6 = {mode: "counter", closedInset: null, coveredShared: null, paused: null, style: null, animatedFallback: null, pointerEvents: "none", children: null};
            r6.closedInset = r12;
            r6.coveredShared = r11;
            r6.paused = r10;
            r6.style = r7;
            r6.animatedFallback = r9;
            r6.children = r15;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 8;
            r4[r0] = r12;
            r0 = 9;
            r4[r0] = r11;
            r0 = 10;
            r4[r0] = r10;
            r0 = 11;
            r4[r0] = r9;
            r0 = 12;
            r4[r0] = r7;
            r0 = 13;
            r4[r0] = r6;
            r5 = r6;
          case 529:
            r6 = r4[14];
            r7 = H.globalValue("Symbol");
            r2 = r7.for;
            r2 = Reflect.apply(r2, r7, [r8]);
            if (r6 === r2) { block = 559; continue; }
            r9 = r4[14];
            block = 590; continue;
          case 559:
            r2 = r3[5];
            r7 = r2.jsx;
            r6 = r3[7];
            r2 = {};
            r2 = Reflect.apply(r7, r1, [r6, r2]);
            r0 = 14;
            r4[r0] = r2;
            r9 = r2;
          case 590:
            r2 = r4[15];
            if (!(r2 === r5)) { block = 604; continue; }
            r2 = r4[16];
            block = 663; continue;
          case 604:
            r3 = r3[5];
            r7 = r3.jsxs;
            r6 = r3.Fragment;
            r3 = {children: null};
            r8 = [];
            r8[0] = r5;
            r8[1] = r9;
            r3.children = r8;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r3;
            r2 = r3;
          case 663:
            return r2;
          case 665:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F13652 · ComposerCardWallpaperView
  function make13652(env) {
    return H.capture(function ComposerCardWallpaperView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r10 = arg1;
            r11 = r7[0];
            r6 = r7[1];
            r8 = r6[7];
            r3 = void 0;
            r8 = Reflect.apply(r11, r3, [r8]);
            r8 = r8.c;
            r0 = 23;
            r8 = Reflect.apply(r8, r3, [r0]);
            r19 = r10.surfaceHeight;
            r17 = r10.belowCardHeight;
            r18 = r10.anchorBottomInset;
            r15 = r10.shiftStyle;
            r9 = r10.paused;
            r12 = r10.shape;
            r16 = false;
            if (r9 === r3) { block = 83; continue; }
            r16 = r9;
          case 83:
            r10 = "card";
            r9 = r10;
            if (r12 === r3) { block = 97; continue; }
            r9 = r12;
          case 97:
            r6 = r6[9];
            r6 = Reflect.apply(r11, r3, [r6]);
            r6 = r6.useBrand;
            r6 = Reflect.apply(r6, r3, []);
            r6 = r6.backgroundUri;
            r5 = r9 === r10;
            r0 = 0;
            r2 = 0;
            if (!r5) { block = 137; continue; }
            r2 = r7[8];
          case 137:
            r10 = r7[3];
            r11 = r10.useAnimatedStyle;
            r9 = r7[9];
            r12 = [];
            r12[0] = r9;
            r12[1] = r17;
            r12[2] = r18;
            r12[3] = r2;
            r9 = H.scope(null);
            r9[0] = r3;
            r9[1] = r3;
            r9[2] = r3;
            r22 = r12;
            r13 = H.begin(r22);
            r12 = r22;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r12 = r13;
            r2 = r12 === r3;
            r12 = void 0;
            if (r2) { block = 217; continue; }
            r12 = r14;
          case 217:
            r21 = void 0;
            if (r2) { block = 250; continue; }
            r14 = r22;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r20 = r13;
            r4 = r20 === r3;
            r21 = void 0;
            r2 = r4;
            if (r4) { block = 250; continue; }
            r21 = r14;
            r2 = r4;
          case 250:
            r9[0] = r21;
            r20 = void 0;
            if (r2) { block = 287; continue; }
            r14 = r22;
            step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
            r23 = r13;
            r4 = r23 === r3;
            r20 = void 0;
            r2 = r4;
            if (r4) { block = 287; continue; }
            r20 = r14;
            r2 = r4;
          case 287:
            r9[1] = r20;
            r14 = void 0;
            if (r2) { block = 321; continue; }
            step = H.next(r13); if (step) { r22 = step.value; } else { r13 = r22 = void 0; };
            r23 = r13;
            r4 = r23 === r3;
            r14 = void 0;
            r2 = r4;
            if (r4) { block = 321; continue; }
            r14 = r22;
            r2 = r4;
          case 321:
            r9[2] = r14;
            if (r2) { block = 331; continue; }
            H.close(r13, false);
          case 331:
            r9 = make32799(r9);
            r13 = [];
            r13[0] = r21;
            r13[1] = r20;
            r13[2] = r14;
            r9.__closure = r13;
            r1 = 874503398232.0;
            r9.__workletHash = r1;
            r9.__initData = r12;
            r13 = Reflect.apply(r11, r3, [r9]);
            if (!r6) { block = 1103; continue; }
            if (r19 <= r0) { block = 1103; continue; }
            r11 = r7[10];
            if (r5) { block = 416; continue; }
            r12 = r11.cardClipRect;
            r6 = r11;
            block = 425; continue;
          case 416:
            r12 = r11.cardClipCard;
            r6 = r11;
          case 425:
            r9 = r8[0];
            if (!(r9 === r12)) { block = 439; continue; }
            r9 = r8[1];
            block = 471; continue;
          case 439:
            r14 = r6.cardClip;
            r11 = [];
            r11[0] = r14;
            r11[1] = r12;
            r8[r0] = r12;
            r0 = 1;
            r8[r0] = r11;
            r9 = r11;
          case 471:
            r11 = r8[2];
            if (!(r11 === r19)) { block = 485; continue; }
            r14 = r8[3];
            block = 530; continue;
          case 485:
            r12 = r6.cardWindow;
            r11 = [];
            r11[0] = r12;
            r12 = {height: null};
            r12.height = r19;
            r11[1] = r12;
            r0 = 2;
            r8[r0] = r19;
            r0 = 3;
            r8[r0] = r11;
            r14 = r11;
          case 530:
            r11 = r8[4];
            if (!(r11 === r19)) { block = 544; continue; }
            r12 = r8[5];
            block = 571; continue;
          case 544:
            r11 = {height: null};
            r11.height = r19;
            r0 = 4;
            r8[r0] = r19;
            r0 = 5;
            r8[r0] = r11;
            r12 = r11;
          case 571:
            r11 = r8[6];
            if (!(r11 === r13)) { block = 593; continue; }
            r11 = r8[7];
            if (!(r11 === r12)) { block = 593; continue; }
            r11 = r8[8];
            block = 639; continue;
          case 593:
            r19 = r6.cardWindow;
            r6 = [];
            r6[0] = r19;
            r6[1] = r12;
            r6[2] = r13;
            r0 = 6;
            r8[r0] = r13;
            r0 = 7;
            r8[r0] = r12;
            r0 = 8;
            r8[r0] = r6;
            r11 = r6;
          case 639:
            r19 = r8[9];
            r6 = globalThis;
            r20 = H.globalValue("Symbol");
            r12 = r20.for;
            r13 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r12, r20, [r13]);
            if (r19 === r12) { block = 675; continue; }
            r21 = r8[9];
            block = 706; continue;
          case 675:
            r12 = r7[5];
            r20 = r12.jsx;
            r19 = r7[6];
            r12 = {};
            r12 = Reflect.apply(r20, r3, [r19, r12]);
            r0 = 9;
            r8[r0] = r12;
            r21 = r12;
          case 706:
            r12 = r8[10];
            if (!(r12 === r11)) { block = 720; continue; }
            r12 = r8[11];
            block = 776; continue;
          case 720:
            r19 = r7[5];
            r20 = r19.jsx;
            r10 = r10.default;
            r19 = r10.View;
            r10 = {style: null, children: null};
            r10.style = r11;
            r10.children = r21;
            r10 = Reflect.apply(r20, r3, [r19, r10]);
            r0 = 10;
            r8[r0] = r11;
            r0 = 11;
            r8[r0] = r10;
            r12 = r10;
          case 776:
            r10 = r8[12];
            if (!(r10 === r18)) { block = 830; continue; }
            r10 = r8[13];
            if (!(r10 === r17)) { block = 830; continue; }
            r10 = r8[14];
            if (!(r10 === r16)) { block = 830; continue; }
            r10 = r8[15];
            if (!(r10 === r15)) { block = 830; continue; }
            r10 = r8[16];
            if (!(r10 === r14)) { block = 830; continue; }
            r10 = r8[17];
            if (!(r10 === r12)) { block = 830; continue; }
            r10 = r8[18];
            block = 940; continue;
          case 830:
            r11 = r7[5];
            r20 = r11.jsx;
            r11 = r7[4];
            r19 = r11.default;
            r11 = {mode: "counter", closedInset: null, coveredShared: null, paused: null, style: null, animatedFallback: null, pointerEvents: "none", children: null};
            r11.closedInset = r18;
            r11.coveredShared = r17;
            r11.paused = r16;
            r11.style = r14;
            r11.animatedFallback = r15;
            r11.children = r12;
            r11 = Reflect.apply(r20, r3, [r19, r11]);
            r0 = 12;
            r8[r0] = r18;
            r0 = 13;
            r8[r0] = r17;
            r0 = 14;
            r8[r0] = r16;
            r0 = 15;
            r8[r0] = r15;
            r0 = 16;
            r8[r0] = r14;
            r0 = 17;
            r8[r0] = r12;
            r0 = 18;
            r8[r0] = r11;
            r10 = r11;
          case 940:
            r11 = r8[19];
            r12 = H.globalValue("Symbol");
            r6 = r12.for;
            r6 = Reflect.apply(r6, r12, [r13]);
            if (r11 === r6) { block = 970; continue; }
            r14 = r8[19];
            block = 1001; continue;
          case 970:
            r6 = r7[5];
            r12 = r6.jsx;
            r11 = r7[7];
            r6 = {};
            r6 = Reflect.apply(r12, r3, [r11, r6]);
            r0 = 19;
            r8[r0] = r6;
            r14 = r6;
          case 1001:
            r6 = r8[20];
            if (!(r6 === r10)) { block = 1023; continue; }
            r6 = r8[21];
            if (!(r6 === r9)) { block = 1023; continue; }
            r6 = r8[22];
            block = 1101; continue;
          case 1023:
            r11 = r7[5];
            r12 = r11.jsxs;
            r7 = r7[2];
            r11 = r7.View;
            r7 = {pointerEvents: "none", style: null, children: null};
            r7.style = r9;
            r13 = [];
            r13[0] = r10;
            r13[1] = r14;
            r7.children = r13;
            r7 = Reflect.apply(r12, r3, [r11, r7]);
            r0 = 20;
            r8[r0] = r10;
            r0 = 21;
            r8[r0] = r9;
            r0 = 22;
            r8[r0] = r7;
            r6 = r7;
          case 1101:
            return r6;
          case 1103:
            r3 = null;
            return r3;
        }
      }
    }, env);
  }

  // F32799 · ChatBackgroundTsx1
  function make32799(env) {
    return H.capture(function ChatBackgroundTsx1() {
      const value = {transform: null};
      const value2 = {translateY: null};
      const value3 = env[0];
      const get_value = value3.value;
      const value4 = env[1];
      const value5 = get_value + value4;
      const value6 = env[2];
      const value7 = value5 + value6;
      value2.translateY = value7;
      const value8 = [];
      value8[0] = value2;
      value.transform = value8;
      return value;
    }, env);
  }

  return make1938(void 0);
};

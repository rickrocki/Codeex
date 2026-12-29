// Metro 2613 · ImageTileGrid
module.exports = function(H) {
  // F2614
  function make2614(env) {
    return H.capture(function module2613(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_entryDisplayUri = make17629(scope);
      scope[8] = fn_entryDisplayUri;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make17630(scope);
      exports.entryDisplayUri = fn_entryDisplayUri;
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[9] = 4;
      scope[10] = 150;
      const get_default5 = value4.default;
      const get_memo = get_default5.memo;
      const fn_ImageTile = make17631(scope);
      const value16 = Reflect.apply(get_memo, get_default5, [fn_ImageTile]);
      scope[11] = value16;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {wrap: null, grid: null, frame: null, image: null, imageContainer: null, cropTop: null, cropLeft: null, cropCenter: null, tileUnavailable: null, more: null, morePressed: null, moreCount: null, moreText: null, collapse: null, collapseText: null, selectMark: null};
      const value18 = {alignSelf: "stretch"};
      value17.wrap = value18;
      const value19 = {flexDirection: "row", flexWrap: "wrap", alignItems: "flex-end"};
      value17.grid = value19;
      const value20 = {borderRadius: 16, borderCurve: "continuous", borderWidth: null, overflow: "hidden", alignItems: "center", justifyContent: "center"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value20.borderWidth = get_hairlineWidth;
      value17.frame = value20;
      const value21 = {position: "absolute"};
      value17.image = value21;
      const value22 = {position: "absolute", top: 0, left: 0};
      value17.imageContainer = value22;
      const value23 = {top: 0};
      value17.cropTop = value23;
      const value24 = {left: 0};
      value17.cropLeft = value24;
      const value25 = {top: 0, left: 0};
      value17.cropCenter = value25;
      const value26 = {width: null, height: null};
      const value27 = dependencies[12];
      const imported11 = metroRequire(value27);
      const get_MESSAGE_IMAGE_TILE_SIZE = imported11.MESSAGE_IMAGE_TILE_SIZE;
      value26.width = get_MESSAGE_IMAGE_TILE_SIZE;
      const value28 = dependencies[12];
      const imported12 = metroRequire(value28);
      const get_MESSAGE_IMAGE_TILE_SIZE2 = imported12.MESSAGE_IMAGE_TILE_SIZE;
      value26.height = get_MESSAGE_IMAGE_TILE_SIZE2;
      value17.tileUnavailable = value26;
      const value29 = {borderRadius: 16, borderCurve: "continuous", borderWidth: null, alignItems: "center", justifyContent: "center", gap: 2};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value29.borderWidth = get_hairlineWidth2;
      value17.more = value29;
      const value30 = {opacity: 0.6};
      value17.morePressed = value30;
      const value31 = {fontSize: 15, fontWeight: "500"};
      value17.moreCount = value31;
      const value32 = {fontSize: 11};
      value17.moreText = value32;
      const value33 = {alignSelf: "flex-end", marginTop: 6, paddingHorizontal: 10, paddingVertical: 3, borderWidth: null, borderRadius: 10};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value33.borderWidth = get_hairlineWidth3;
      value17.collapse = value33;
      const value34 = {fontSize: 11};
      value17.collapseText = value34;
      const value35 = {position: "absolute", top: 4, left: 4};
      value17.selectMark = value35;
      const value36 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[12] = value36;
      return void 0;
    }, env);
  }

  // F17629 · entryDisplayUri
  function make17629(env) {
    return H.capture(function entryDisplayUri(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = r3.uri;
            if (r4) { block = 307; continue; }
            r4 = r3.image;
            if (r4) { block = 29; continue; }
            r5 = "";
            return r5;
          case 29:
            r5 = r4.uri;
            if (r5) { block = 300; continue; }
            r5 = r4.attachmentId;
            if (!r5) { block = 209; continue; }
            r9 = arg2;
            if (!r9) { block = 209; continue; }
            r5 = arg3;
            if (!r5) { block = 209; continue; }
            r6 = env;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[8];
            r0 = void 0;
            r6 = Reflect.apply(r7, r0, [r6]);
            r8 = r6.attachmentResource;
            r7 = r8.peek;
            r6 = {session: null, sessionId: null};
            r9 = r9.session;
            r6.session = r9;
            r6.sessionId = r5;
            r5 = {attachmentId: null, mediaType: null, width: null, height: null, seedData: null};
            r9 = r4.attachmentId;
            r5.attachmentId = r9;
            r9 = r4.mediaType;
            r5.mediaType = r9;
            r9 = r4.width;
            r5.width = r9;
            r9 = r4.height;
            r5.height = r9;
            r9 = r4.data;
            r5.seedData = r9;
            r5 = Reflect.apply(r7, r8, [r6, r5]);
            r1 = null;
            r2 = r5 == r1;
            r7 = void 0;
            if (r2) { block = 201; continue; }
            r7 = r5.phase;
          case 201:
            r6 = "ready";
            if (r7 === r6) { block = 285; continue; }
          case 209:
            r6 = r4.data;
            if (!(typeof r6 === "string")) { block = 279; continue; }
            r7 = r4.data;
            r6 = "";
            if (r7 === r6) { block = 279; continue; }
            r10 = r4.mediaType;
            r9 = r4.data;
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r8 = r6.concat;
            r7 = ";base64,";
            r6 = "data:";
            r6 = Reflect.apply(r8, r6, [r10, r7, r9]);
            return r6;
          case 279:
            r6 = "";
            return r6;
          case 285:
            r5 = r5.uri;
            if (!(r5 == r1)) { block = 298; continue; }
            r5 = "";
          case 298:
            return r5;
          case 300:
            r4 = r4.uri;
            return r4;
          case 307:
            r3 = r3.uri;
            return r3;
        }
      }
    }, env);
  }

  // F17630 · ImageTileGrid
  function make17630(env) {
    return H.capture(function ImageTileGrid(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = H.scope(env);
            r9 = arg1;
            r5 = r9.entries;
            r14[0] = r5;
            r6 = r9.box;
            r14[1] = r6;
            r7 = r9.fill;
            r14[2] = r7;
            r21 = r9.availableWidth;
            r13 = r9.align;
            r2 = void 0;
            if (!(r13 === r2)) { block = 56; continue; }
            r13 = "start";
          case 56:
            r22 = r9.gap;
            if (!(r22 === r2)) { block = 68; continue; }
            r22 = 10;
          case 68:
            r14[3] = r22;
            r8 = r9.marginTop;
            if (!(r8 === r2)) { block = 83; continue; }
            r8 = 0;
          case 83:
            r14[4] = r8;
            r7 = r9.onSize;
            r14[5] = r7;
            r7 = r9.hideUntilSize;
            if (!(r7 === r2)) { block = 109; continue; }
            r7 = false;
          case 109:
            r14[6] = r7;
            r20 = r9.onPressImage;
            r7 = r9.onRetryImage;
            r14[7] = r7;
            r7 = r9.singleUnavailableStyle;
            r14[8] = r7;
            r7 = r9.collapsible;
            if (!(r7 === r2)) { block = 151; continue; }
            r7 = true;
          case 151:
            r18 = r9.onLongPressImage;
            r14[9] = r18;
            r10 = r9.selectMode;
            if (!(r10 === r2)) { block = 173; continue; }
            r10 = false;
          case 173:
            r16 = env;
            r14[10] = r10;
            r10 = r9.isSelected;
            r14[11] = r10;
            r15 = r9.onToggleSelect;
            r14[12] = r15;
            r14[13] = r2;
            r14[14] = r2;
            r14[15] = r2;
            r14[16] = r2;
            r14[17] = r2;
            r14[18] = r2;
            r14[19] = r2;
            r14[20] = r2;
            r14[21] = r2;
            r14[22] = r2;
            r14[23] = r2;
            r10 = r16[0];
            r9 = r16[1];
            r11 = r9[10];
            r11 = Reflect.apply(r10, r2, [r11]);
            r11 = r11.useTheme;
            r11 = Reflect.apply(r11, r2, []);
            r19 = r11.colors;
            r14[13] = r19;
            r11 = r9[14];
            r11 = Reflect.apply(r10, r2, [r11]);
            r11 = r11.useT;
            r17 = Reflect.apply(r11, r2, []);
            r9 = r9[15];
            r9 = Reflect.apply(r10, r2, [r9]);
            r9 = r9.useReduceMotionPreference;
            r9 = Reflect.apply(r9, r2, []);
            r14[14] = r9;
            r9 = r16[2];
            r10 = r9.useState;
            r3 = false;
            r11 = Reflect.apply(r10, r2, [r3]);
            r23 = r11;
            r10 = H.begin(r23);
            r11 = r23;
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r11 = r10;
            r3 = r11 === r2;
            r11 = void 0;
            if (r3) { block = 364; continue; }
            r11 = r12;
          case 364:
            r14[15] = r11;
            r12 = void 0;
            if (r3) { block = 398; continue; }
            step = H.next(r10); if (step) { r23 = step.value; } else { r10 = r23 = void 0; };
            r24 = r10;
            r4 = r24 === r2;
            r12 = void 0;
            r3 = r4;
            if (r4) { block = 398; continue; }
            r12 = r23;
            r3 = r4;
          case 398:
            r14[16] = r12;
            if (r3) { block = 408; continue; }
            H.close(r10, false);
          case 408:
            r12 = r9.useRef;
            r10 = {onPressImage: null, onLongPressImage: null, onToggleSelect: null};
            r10.onPressImage = r20;
            r10.onLongPressImage = r18;
            r10.onToggleSelect = r15;
            r12 = Reflect.apply(r12, r2, [r10]);
            r14[17] = r12;
            r10 = {onPressImage: null, onLongPressImage: null, onToggleSelect: null};
            r10.onPressImage = r20;
            r10.onLongPressImage = r18;
            r10.onToggleSelect = r15;
            r12.current = r10;
            r15 = r9.useCallback;
            r12 = [];
            r10 = make28085(r14);
            r10 = Reflect.apply(r15, r2, [r10, r12]);
            r14[18] = r10;
            r15 = r9.useCallback;
            r12 = [];
            r10 = make28086(r14);
            r10 = Reflect.apply(r15, r2, [r10, r12]);
            r14[19] = r10;
            r15 = r9.useCallback;
            r12 = [];
            r10 = make28087(r14);
            r10 = Reflect.apply(r15, r2, [r10, r12]);
            r14[20] = r10;
            r12 = r9.useMemo;
            r10 = [];
            r10[0] = r8;
            r8 = make28088(r14);
            r8 = Reflect.apply(r12, r2, [r8, r10]);
            r10 = "flex-start";
            r12 = "end";
            if (!(r13 === r12)) { block = 588; continue; }
            r10 = "flex-end";
          case 588:
            r14[21] = r10;
            r13 = r9.useMemo;
            r12 = [];
            r12[0] = r22;
            r12[1] = r10;
            r10 = make28089(r14);
            r18 = Reflect.apply(r13, r2, [r10, r12]);
            r10 = r6.width;
            r1 = 0;
            if (!(r21 > r1)) { block = 635; continue; }
            if (r10 > r1) { block = 641; continue; }
          case 635:
            r6 = r16[9];
            block = 691; continue;
          case 641:
            r15 = globalThis;
            r13 = H.globalValue("Math");
            r12 = r13.max;
            r20 = H.globalValue("Math");
            r15 = r20.floor;
            r21 = r21 + r22;
            r10 = r10 + r22;
            r10 = r21 / r10;
            r10 = Reflect.apply(r15, r20, [r10]);
            r0 = 2;
            r6 = Reflect.apply(r12, r13, [r0, r10]);
          case 691:
            r14[22] = r6;
            r10 = r5.length;
            r3 = r10 > r6;
            r14[23] = r3;
            r12 = r5.length;
            r10 = "";
            if (r12 === r1) { block = 730; continue; }
            r12 = r5[0];
            r10 = r12.key;
          case 730:
            r13 = r9.useEffect;
            r12 = [];
            r12[0] = r10;
            r10 = make28090(r14);
            r10 = Reflect.apply(r13, r2, [r10, r12]);
            r10 = r9.useMemo;
            r9 = [];
            r9[0] = r5;
            r9[1] = r3;
            r9[2] = r11;
            r9[3] = r6;
            r6 = make28091(r14);
            r6 = Reflect.apply(r10, r2, [r6, r9]);
            r21 = r5;
            if (!r7) { block = 799; continue; }
            r21 = r6;
          case 799:
            r6 = r5.length;
            r5 = r21.length;
            r12 = r6 - r5;
            r13 = r16[7];
            r7 = r13.jsxs;
            r10 = r16[3];
            r6 = r10.View;
            r5 = {style: null, children: null};
            r5.style = r8;
            r15 = r13.jsxs;
            r9 = r10.View;
            r8 = {style: null, children: null};
            r8.style = r18;
            r20 = r21.map;
            r18 = make28092(r14);
            r20 = Reflect.apply(r20, r21, [r18]);
            r18 = [];
            r18[0] = r20;
            r20 = null;
            if (!(r12 > r1)) { block = 1144; continue; }
            r23 = r13.jsxs;
            r22 = r10.Pressable;
            r21 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r24 = make28093(r14);
            r21.onPress = r24;
            r25 = {count: null};
            r25.count = r12;
            r24 = "chat.image.more";
            r24 = Reflect.apply(r17, r2, [r24, r25]);
            r21.accessibilityLabel = r24;
            r24 = make28094(r14);
            r21.style = r24;
            r27 = r13.jsx;
            r25 = r16[6];
            r26 = r25.default;
            r24 = {style: null, children: null};
            r28 = r16[12];
            r30 = r28.moreCount;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null};
            r31 = r19.text;
            r30.color = r31;
            r29[1] = r30;
            r24.style = r29;
            r29 = globalThis;
            r29 = H.globalValue("HermesInternal");
            r30 = r29.concat;
            r29 = "+";
            r29 = Reflect.apply(r30, r29, [r12]);
            r24.children = r29;
            r26 = Reflect.apply(r27, r2, [r26, r24]);
            r24 = [];
            r24[0] = r26;
            r27 = r13.jsx;
            r26 = r25.default;
            r25 = {style: null, children: null};
            r29 = r28.moreText;
            r28 = [];
            r28[0] = r29;
            r29 = {color: null};
            r30 = r19.textSecondary;
            r29.color = r30;
            r28[1] = r29;
            r25.style = r28;
            r28 = "chat.image.expand";
            r28 = Reflect.apply(r17, r2, [r28]);
            r25.children = r28;
            r25 = Reflect.apply(r27, r2, [r26, r25]);
            r24[1] = r25;
            r21.children = r24;
            r20 = Reflect.apply(r23, r2, [r22, r21]);
          case 1144:
            r18[1] = r20;
            r8.children = r18;
            r9 = Reflect.apply(r15, r2, [r9, r8]);
            r8 = [];
            r8[0] = r9;
            r9 = null;
            if (!(r12 === r1)) { block = 1332; continue; }
            r9 = null;
            if (!r11) { block = 1332; continue; }
            r9 = null;
            if (!r3) { block = 1332; continue; }
            r12 = r13.jsx;
            r11 = r10.Pressable;
            r10 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 8, style: null, children: null};
            r15 = make28095(r14);
            r10.onPress = r15;
            r15 = "chat.image.collapseA11y";
            r15 = Reflect.apply(r17, r2, [r15]);
            r10.accessibilityLabel = r15;
            r14 = make28096(r14);
            r10.style = r14;
            r15 = r13.jsx;
            r13 = r16[6];
            r14 = r13.default;
            r13 = {style: null, children: null};
            r16 = r16[12];
            r18 = r16.collapseText;
            r16 = [];
            r16[0] = r18;
            r18 = {color: null};
            r19 = r19.textSecondary;
            r18.color = r19;
            r16[1] = r18;
            r13.style = r16;
            r16 = "chat.image.collapse";
            r16 = Reflect.apply(r17, r2, [r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r2, [r14, r13]);
            r10.children = r13;
            r9 = Reflect.apply(r12, r2, [r11, r10]);
          case 1332:
            r8[1] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r2, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F17631 · ImageTile
  function make17631(env) {
    return H.capture(function ImageTile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r12 = H.scope(env);
            r10 = arg1;
            r23 = r5[0];
            r22 = r5[1];
            r4 = r22[9];
            r1 = void 0;
            r4 = Reflect.apply(r23, r1, [r4]);
            r4 = r4.c;
            r0 = 70;
            r6 = Reflect.apply(r4, r1, [r0]);
            r11 = r10.entry;
            r12[0] = r11;
            r18 = r10.box;
            r24 = r10.fill;
            r29 = r10.onSize;
            r30 = r10.hideUntilSize;
            r8 = r10.onPressImage;
            r12[1] = r8;
            r7 = r10.onLongPressImage;
            r12[2] = r7;
            r9 = r10.selectMode;
            r4 = r10.selected;
            r16 = r10.onToggleSelect;
            r12[3] = r16;
            r14 = false;
            if (r9 === r1) { block = 124; continue; }
            r14 = r9;
          case 124:
            r12[4] = r14;
            r13 = false;
            if (r4 === r1) { block = 137; continue; }
            r13 = r4;
          case 137:
            r4 = r22[10];
            r4 = Reflect.apply(r23, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r17 = r4.colors;
            r4 = r22[11];
            r4 = Reflect.apply(r23, r1, [r4]);
            r4 = r4.useAttachmentScope;
            r19 = Reflect.apply(r4, r1, []);
            r12[5] = r19;
            r4 = r5[2];
            r4 = r4.useRef;
            r2 = null;
            r15 = Reflect.apply(r4, r1, [r2]);
            r12[6] = r15;
            r4 = r6[0];
            if (!(r4 === r11)) { block = 225; continue; }
            r4 = r6[1];
            if (!(r4 === r8)) { block = 225; continue; }
            r10 = r6[2];
            block = 253; continue;
          case 225:
            r4 = make28097(r12);
            r0 = 0;
            r6[r0] = r11;
            r0 = 1;
            r6[r0] = r8;
            r0 = 2;
            r6[r0] = r4;
            r10 = r4;
          case 253:
            r12[7] = r10;
            r4 = r6[3];
            if (!(r4 === r11)) { block = 279; continue; }
            r4 = r6[4];
            if (!(r4 === r7)) { block = 279; continue; }
            r4 = r6[5];
            block = 308; continue;
          case 279:
            r8 = make28098(r12);
            r0 = 3;
            r6[r0] = r11;
            r0 = 4;
            r6[r0] = r7;
            r0 = 5;
            r6[r0] = r8;
            r4 = r8;
          case 308:
            r9 = globalThis;
            r8 = H.globalValue("Boolean");
            r8 = Reflect.apply(r8, r1, [r7]);
            if (r8) { block = 335; continue; }
            r9 = H.globalValue("Boolean");
            r8 = Reflect.apply(r9, r1, [r16]);
          case 335:
            if (r8) { block = 361; continue; }
            if (!r19) { block = 361; continue; }
            r20 = r11.image;
            if (!r20) { block = 361; continue; }
            r20 = r20.attachmentId;
            if (!r20) { block = 361; continue; }
            r8 = true;
          case 361:
            r9 = r6[6];
            if (!(r9 === r11)) { block = 443; continue; }
            r9 = r6[7];
            if (!(r9 === r16)) { block = 443; continue; }
            r9 = r6[8];
            if (!(r9 === r10)) { block = 443; continue; }
            r20 = r6[9];
            r3 = r19 == r2;
            r9 = void 0;
            if (r3) { block = 403; continue; }
            r9 = r19.api;
          case 403:
            if (!(r20 === r9)) { block = 443; continue; }
            r20 = r6[10];
            r3 = r19 == r2;
            r9 = void 0;
            if (r3) { block = 425; continue; }
            r9 = r19.sessionId;
          case 425:
            if (!(r20 === r9)) { block = 443; continue; }
            r9 = r6[11];
            if (!(r9 === r14)) { block = 443; continue; }
            r9 = r6[12];
            block = 528; continue;
          case 443:
            r0 = 6;
            r6[r0] = r11;
            r0 = 7;
            r6[r0] = r16;
            r0 = 8;
            r6[r0] = r10;
            r3 = r19 == r2;
            r16 = void 0;
            if (r3) { block = 478; continue; }
            r16 = r19.api;
          case 478:
            r0 = 9;
            r6[r0] = r16;
            r3 = r19 == r2;
            r16 = void 0;
            if (r3) { block = 499; continue; }
            r16 = r19.sessionId;
          case 499:
            r12 = make28099(r12);
            r0 = 10;
            r6[r0] = r16;
            r0 = 11;
            r6[r0] = r14;
            r0 = 12;
            r6[r0] = r12;
            r9 = r12;
          case 528:
            if (r19 == r2) { block = 537; continue; }
            r12 = r19.api;
          case 537:
            if (r19 == r2) { block = 546; continue; }
            r12 = r19.sessionId;
          case 546:
            if (r19 == r2) { block = 555; continue; }
            r12 = r19.api;
          case 555:
            if (r19 == r2) { block = 564; continue; }
            r12 = r19.sessionId;
          case 564:
            r21 = r11.width;
            if (!(r21 == r2)) { block = 596; continue; }
            r16 = r11.image;
            r3 = r16 == r2;
            r12 = void 0;
            if (r3) { block = 593; continue; }
            r12 = r16.width;
          case 593:
            r21 = r12;
          case 596:
            r20 = r11.height;
            if (!(r20 == r2)) { block = 628; continue; }
            r16 = r11.image;
            r3 = r16 == r2;
            r12 = void 0;
            if (r3) { block = 625; continue; }
            r12 = r16.height;
          case 625:
            r20 = r12;
          case 628:
            r3 = r19 == r2;
            r16 = void 0;
            if (r3) { block = 642; continue; }
            r16 = r19.api;
          case 642:
            r3 = r19 == r2;
            r12 = void 0;
            if (r3) { block = 656; continue; }
            r12 = r19.sessionId;
          case 656:
            r25 = r6[13];
            r19 = r24.height;
            if (!(r25 === r19)) { block = 688; continue; }
            r25 = r6[14];
            r19 = r24.width;
            if (!(r25 === r19)) { block = 688; continue; }
            r31 = r6[15];
            block = 746; continue;
          case 688:
            r19 = {width: null, height: null};
            r25 = r24.width;
            r19.width = r25;
            r25 = r24.height;
            r19.height = r25;
            r25 = r24.height;
            r0 = 13;
            r6[r0] = r25;
            r25 = r24.width;
            r0 = 14;
            r6[r0] = r25;
            r0 = 15;
            r6[r0] = r19;
            r31 = r19;
          case 746:
            r25 = r18.crop;
            r19 = "top";
            r27 = r25 === r19;
            if (!r27) { block = 773; continue; }
            r19 = r5[12];
            r27 = r19.cropTop;
          case 773:
            r25 = r18.crop;
            r19 = "left";
            r26 = r25 === r19;
            if (!r26) { block = 800; continue; }
            r19 = r5[12];
            r26 = r19.cropLeft;
          case 800:
            r25 = r18.crop;
            r19 = "center";
            r25 = r25 === r19;
            if (!r25) { block = 827; continue; }
            r19 = r5[12];
            r25 = r19.cropCenter;
          case 827:
            r19 = r6[16];
            if (!(r19 === r31)) { block = 865; continue; }
            r19 = r6[17];
            if (!(r19 === r27)) { block = 865; continue; }
            r19 = r6[18];
            if (!(r19 === r26)) { block = 865; continue; }
            r19 = r6[19];
            if (!(r19 === r25)) { block = 865; continue; }
            r28 = r6[20];
            block = 937; continue;
          case 865:
            r19 = r5[12];
            r32 = r19.image;
            r19 = [];
            r19[0] = r32;
            r19[1] = r31;
            r19[2] = r27;
            r19[3] = r26;
            r19[4] = r25;
            r0 = 16;
            r6[r0] = r31;
            r0 = 17;
            r6[r0] = r27;
            r0 = 18;
            r6[r0] = r26;
            r0 = 19;
            r6[r0] = r25;
            r0 = 20;
            r6[r0] = r19;
            r28 = r19;
          case 937:
            r19 = r18.crop;
            r27 = "contain";
            if (!r19) { block = 954; continue; }
            r27 = "cover";
          case 954:
            r25 = r6[21];
            r19 = r24.height;
            if (!(r25 === r19)) { block = 986; continue; }
            r25 = r6[22];
            r19 = r24.width;
            if (!(r25 === r19)) { block = 986; continue; }
            r26 = r6[23];
            block = 1066; continue;
          case 986:
            r19 = r5[12];
            r25 = r19.imageContainer;
            r19 = [];
            r19[0] = r25;
            r25 = {width: null, height: null};
            r31 = r24.width;
            r25.width = r31;
            r31 = r24.height;
            r25.height = r31;
            r19[1] = r25;
            r25 = r24.height;
            r0 = 21;
            r6[r0] = r25;
            r24 = r24.width;
            r0 = 22;
            r6[r0] = r24;
            r0 = 23;
            r6[r0] = r19;
            r26 = r19;
          case 1066:
            r24 = r6[24];
            r19 = r18.height;
            if (!(r24 === r19)) { block = 1098; continue; }
            r24 = r6[25];
            r19 = r18.width;
            if (!(r24 === r19)) { block = 1098; continue; }
            r25 = r6[26];
            block = 1156; continue;
          case 1098:
            r19 = {width: null, height: null};
            r24 = r18.width;
            r19.width = r24;
            r24 = r18.height;
            r19.height = r24;
            r24 = r18.height;
            r0 = 24;
            r6[r0] = r24;
            r24 = r18.width;
            r0 = 25;
            r6[r0] = r24;
            r0 = 26;
            r6[r0] = r19;
            r25 = r19;
          case 1156:
            r24 = r18.width;
            r19 = r22[12];
            r19 = Reflect.apply(r23, r1, [r19]);
            r19 = r19.MESSAGE_IMAGE_TILE_SIZE;
            r3 = r24 <= r19;
            r24 = void 0;
            if (r8) { block = 1188; continue; }
            r24 = r10;
          case 1188:
            r19 = r6[27];
            r10 = r11.image;
            if (!(r19 === r10)) { block = 1352; continue; }
            r19 = r6[28];
            r10 = r11.label;
            if (!(r19 === r10)) { block = 1352; continue; }
            r19 = r6[29];
            r10 = r11.phase;
            if (!(r19 === r10)) { block = 1352; continue; }
            r19 = r6[30];
            r10 = r11.uri;
            if (!(r19 === r10)) { block = 1352; continue; }
            r10 = r6[31];
            if (!(r10 === r30)) { block = 1352; continue; }
            r10 = r6[32];
            if (!(r10 === r29)) { block = 1352; continue; }
            r10 = r6[33];
            if (!(r10 === r28)) { block = 1352; continue; }
            r10 = r6[34];
            if (!(r10 === r27)) { block = 1352; continue; }
            r10 = r6[35];
            if (!(r10 === r26)) { block = 1352; continue; }
            r10 = r6[36];
            if (!(r10 === r25)) { block = 1352; continue; }
            r10 = r6[37];
            if (!(r10 === r3)) { block = 1352; continue; }
            r10 = r6[38];
            if (!(r10 === r24)) { block = 1352; continue; }
            r10 = r6[39];
            if (!(r10 === r21)) { block = 1352; continue; }
            r10 = r6[40];
            if (!(r10 === r20)) { block = 1352; continue; }
            r10 = r6[41];
            if (!(r10 === r16)) { block = 1352; continue; }
            r10 = r6[42];
            if (!(r10 === r12)) { block = 1352; continue; }
            r19 = r6[43];
            block = 1614; continue;
          case 1352:
            r10 = r5[7];
            r32 = r10.jsx;
            r10 = r5[5];
            r31 = r10.default;
            r10 = {image: null, uri: null, phase: null, width: null, height: null, api: null, sessionId: null, style: null, resizeMode: null, containerStyle: null, overlayStyle: null, accessibilityLabel: null, onSize: null, hideUntilSize: null, compact: null, onPress: null};
            r33 = r11.image;
            r10.image = r33;
            r33 = r11.uri;
            r10.uri = r33;
            r33 = r11.phase;
            r10.phase = r33;
            r10.width = r21;
            r10.height = r20;
            r10.api = r16;
            r10.sessionId = r12;
            r10.style = r28;
            r10.resizeMode = r27;
            r10.containerStyle = r26;
            r10.overlayStyle = r25;
            r33 = r11.label;
            r10.accessibilityLabel = r33;
            r10.onSize = r29;
            r10.hideUntilSize = r30;
            r10.compact = r3;
            r10.onPress = r24;
            r10 = Reflect.apply(r32, r1, [r31, r10]);
            r31 = r11.image;
            r0 = 27;
            r6[r0] = r31;
            r31 = r11.label;
            r0 = 28;
            r6[r0] = r31;
            r31 = r11.phase;
            r0 = 29;
            r6[r0] = r31;
            r31 = r11.uri;
            r0 = 30;
            r6[r0] = r31;
            r0 = 31;
            r6[r0] = r30;
            r0 = 32;
            r6[r0] = r29;
            r0 = 33;
            r6[r0] = r28;
            r0 = 34;
            r6[r0] = r27;
            r0 = 35;
            r6[r0] = r26;
            r0 = 36;
            r6[r0] = r25;
            r0 = 37;
            r6[r0] = r3;
            r0 = 38;
            r6[r0] = r24;
            r0 = 39;
            r6[r0] = r21;
            r0 = 40;
            r6[r0] = r20;
            r0 = 41;
            r6[r0] = r16;
            r0 = 42;
            r6[r0] = r12;
            r0 = 43;
            r6[r0] = r10;
            r19 = r10;
          case 1614:
            r12 = r6[44];
            r10 = r17.text;
            if (!(r12 === r10)) { block = 1665; continue; }
            r12 = r6[45];
            r10 = r17.textMuted;
            if (!(r12 === r10)) { block = 1665; continue; }
            r10 = r6[46];
            if (!(r10 === r14)) { block = 1665; continue; }
            r10 = r6[47];
            if (!(r10 === r13)) { block = 1665; continue; }
            r16 = r6[48];
            block = 1834; continue;
          case 1665:
            r10 = null;
            if (!r14) { block = 1786; continue; }
            r24 = r5[7];
            r21 = r24.jsx;
            r12 = r5[3];
            r20 = r12.View;
            r12 = {pointerEvents: "none", style: null, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null};
            r25 = r5[12];
            r25 = r25.selectMark;
            r12.style = r25;
            r24 = r24.jsx;
            r22 = r22[13];
            r22 = Reflect.apply(r23, r1, [r22]);
            r23 = r22.DrawerSelectBox;
            r22 = {checked: null, palette: null};
            r22.checked = r13;
            r25 = {primary: null, tertiary: null};
            r26 = r17.text;
            r25.primary = r26;
            r26 = r17.textMuted;
            r25.tertiary = r26;
            r22.palette = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r12.children = r22;
            r10 = Reflect.apply(r21, r1, [r20, r12]);
          case 1786:
            r12 = r17.text;
            r0 = 44;
            r6[r0] = r12;
            r12 = r17.textMuted;
            r0 = 45;
            r6[r0] = r12;
            r0 = 46;
            r6[r0] = r14;
            r0 = 47;
            r6[r0] = r13;
            r0 = 48;
            r6[r0] = r10;
            r16 = r10;
          case 1834:
            r10 = r6[49];
            if (!(r10 === r19)) { block = 1856; continue; }
            r10 = r6[50];
            if (!(r10 === r16)) { block = 1856; continue; }
            r12 = r6[51];
            block = 1922; continue;
          case 1856:
            r10 = r5[7];
            r21 = r10.jsxs;
            r20 = r10.Fragment;
            r10 = {children: null};
            r22 = [];
            r22[0] = r19;
            r22[1] = r16;
            r10.children = r22;
            r10 = Reflect.apply(r21, r1, [r20, r10]);
            r0 = 49;
            r6[r0] = r19;
            r0 = 50;
            r6[r0] = r16;
            r0 = 51;
            r6[r0] = r10;
            r12 = r10;
          case 1922:
            r16 = r6[52];
            r10 = r18.height;
            if (!(r16 === r10)) { block = 1983; continue; }
            r16 = r6[53];
            r10 = r18.width;
            if (!(r16 === r10)) { block = 1983; continue; }
            r16 = r6[54];
            r10 = r17.border;
            if (!(r16 === r10)) { block = 1983; continue; }
            r16 = r6[55];
            r10 = r17.cardBg;
            if (!(r16 === r10)) { block = 1983; continue; }
            r10 = r6[56];
            block = 2109; continue;
          case 1983:
            r16 = r5[12];
            r19 = r16.frame;
            r16 = [];
            r16[0] = r19;
            r19 = {width: null, height: null, borderColor: null, backgroundColor: null};
            r20 = r18.width;
            r19.width = r20;
            r20 = r18.height;
            r19.height = r20;
            r20 = r17.border;
            r19.borderColor = r20;
            r20 = r17.cardBg;
            r19.backgroundColor = r20;
            r16[1] = r19;
            r19 = r18.height;
            r0 = 52;
            r6[r0] = r19;
            r18 = r18.width;
            r0 = 53;
            r6[r0] = r18;
            r18 = r17.border;
            r0 = 54;
            r6[r0] = r18;
            r17 = r17.cardBg;
            r0 = 55;
            r6[r0] = r17;
            r0 = 56;
            r6[r0] = r16;
            r10 = r16;
          case 2109:
            if (r8) { block = 2206; continue; }
            r8 = r6[57];
            if (!(r8 === r12)) { block = 2134; continue; }
            r8 = r6[58];
            if (!(r8 === r10)) { block = 2134; continue; }
            r8 = r6[59];
            block = 2204; continue;
          case 2134:
            r16 = r5[7];
            r18 = r16.jsx;
            r16 = r5[3];
            r17 = r16.View;
            r16 = {ref: null, collapsable: false, style: null, children: null};
            r16.ref = r15;
            r16.style = r10;
            r16.children = r12;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r0 = 57;
            r6[r0] = r12;
            r0 = 58;
            r6[r0] = r10;
            r0 = 59;
            r6[r0] = r16;
            r8 = r16;
          case 2204:
            return r8;
          case 2206:
            r8 = void 0;
            if (!r7) { block = 2214; continue; }
            r8 = r4;
          case 2214:
            r4 = r6[60];
            if (!(r4 === r14)) { block = 2236; continue; }
            r4 = r6[61];
            if (!(r4 === r13)) { block = 2236; continue; }
            r7 = r6[62];
            block = 2278; continue;
          case 2236:
            r4 = void 0;
            if (!r14) { block = 2254; continue; }
            r16 = {selected: null};
            r16.selected = r13;
            r4 = r16;
          case 2254:
            r0 = 60;
            r6[r0] = r14;
            r0 = 61;
            r6[r0] = r13;
            r0 = 62;
            r6[r0] = r4;
            r7 = r4;
          case 2278:
            r4 = r6[63];
            if (!(r4 === r12)) { block = 2340; continue; }
            r13 = r6[64];
            r4 = r11.label;
            if (!(r13 === r4)) { block = 2340; continue; }
            r4 = r6[65];
            if (!(r4 === r10)) { block = 2340; continue; }
            r4 = r6[66];
            if (!(r4 === r9)) { block = 2340; continue; }
            r4 = r6[67];
            if (!(r4 === r8)) { block = 2340; continue; }
            r4 = r6[68];
            if (!(r4 === r7)) { block = 2340; continue; }
            r4 = r6[69];
            block = 2464; continue;
          case 2340:
            r13 = r5[7];
            r14 = r13.jsx;
            r5 = r5[3];
            r13 = r5.Pressable;
            r5 = {ref: null, collapsable: false, onPress: null, onLongPress: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, style: null, children: null};
            r5.ref = r15;
            r5.onPress = r9;
            r5.onLongPress = r8;
            r15 = r11.label;
            r5.accessibilityLabel = r15;
            r5.accessibilityState = r7;
            r5.style = r10;
            r5.children = r12;
            r5 = Reflect.apply(r14, r1, [r13, r5]);
            r0 = 63;
            r6[r0] = r12;
            r11 = r11.label;
            r0 = 64;
            r6[r0] = r11;
            r0 = 65;
            r6[r0] = r10;
            r0 = 66;
            r6[r0] = r9;
            r0 = 67;
            r6[r0] = r8;
            r0 = 68;
            r6[r0] = r7;
            r0 = 69;
            r6[r0] = r5;
            r4 = r5;
          case 2464:
            return r4;
        }
      }
    }, env);
  }

  // F28085
  function make28085(env) {
    return H.capture(function fn28085(arg1, arg2) {
      const value = env[17];
      const get_current = value.current;
      const get_onPressImage = get_current.onPressImage;
      return Reflect.apply(get_onPressImage, get_current, [arg1, arg2]);
    }, env);
  }

  // F28086
  function make28086(env) {
    return H.capture(function fn28086(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[17];
      r4 = r1.current;
      r3 = r4.onLongPressImage;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = arg1;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F28087
  function make28087(env) {
    return H.capture(function fn28087(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[17];
      r4 = r1.current;
      r3 = r4.onToggleSelect;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = arg1;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F28088
  function make28088(env) {
    return H.capture(function fn28088() {
      const get_p = env.p;
      const value = get_p[12];
      const get_wrap = value.wrap;
      const value2 = [];
      value2[0] = get_wrap;
      const value3 = {marginTop: null};
      const value4 = env[4];
      value3.marginTop = value4;
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F28089
  function make28089(env) {
    return H.capture(function fn28089() {
      const get_p = env.p;
      const value = get_p[12];
      const get_grid = value.grid;
      const value2 = [];
      value2[0] = get_grid;
      const value3 = {gap: null, justifyContent: null};
      const value4 = env[3];
      value3.gap = value4;
      const value5 = env[21];
      value3.justifyContent = value5;
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F28090
  function make28090(env) {
    return H.capture(function fn28090() {
      const value = env[16];
      value(false);
      return void 0;
    }, env);
  }

  // F28091
  function make28091(env) {
    return H.capture(function fn28091() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r2 = r4[23];
            if (!r2) { block = 47; continue; }
            r3 = r4[15];
            if (r3) { block = 47; continue; }
            r5 = r4[0];
            r3 = r5.slice;
            r6 = r4[22];
            r0 = 1;
            r1 = r6 - r0;
            r0 = 0;
            r3 = Reflect.apply(r3, r5, [r0, r1]);
            block = 51; continue;
          case 47:
            r3 = r4[0];
          case 51:
            return r3;
        }
      }
    }, env);
  }

  // F28092
  function make28092(env) {
    return H.capture(function fn28092(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r10 = H.scope(env);
            r4 = arg1;
            r10[0] = r4;
            r5 = r4.uri;
            if (r5) { block = 181; continue; }
            r5 = r4.image;
            if (r5) { block = 181; continue; }
            r11 = env.p;
            r5 = r11[7];
            r7 = r5.jsx;
            r6 = r11[0];
            r5 = r11[1];
            r5 = r5[16];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.ImageUnavailable;
            r5 = {label: null, style: null, compact: null, onRetry: null};
            r8 = r4.label;
            r5.label = r8;
            r8 = r9[0];
            r12 = r8.length;
            r0 = 1;
            if (r12 === r0) { block = 120; continue; }
            r11 = r11[12];
            r11 = r11.tileUnavailable;
            block = 124; continue;
          case 120:
            r11 = r9[8];
          case 124:
            r5.style = r11;
            r8 = r8.length;
            r2 = r8 > r0;
            r5.compact = r2;
            r11 = r9[7];
            r8 = void 0;
            if (!r11) { block = 166; continue; }
            r11 = r4.attachmentId;
            r8 = void 0;
            if (!r11) { block = 166; continue; }
            r8 = make34633(r10);
          case 166:
            r5.onRetry = r8;
            r8 = Reflect.apply(r7, r1, [r6, r5]);
            block = 372; continue;
          case 181:
            r5 = env.p;
            r6 = r5[7];
            r7 = r6.jsx;
            r6 = r5[11];
            r5 = {entry: null, box: null, fill: null, onSize: null, hideUntilSize: null, onPressImage: null, onLongPressImage: null, selectMode: null, selected: null, onToggleSelect: null};
            r5.entry = r4;
            r10 = r9[1];
            r5.box = r10;
            r10 = r9[2];
            r5.fill = r10;
            r10 = r9[0];
            r12 = r10.length;
            r1 = void 0;
            r0 = 1;
            r11 = void 0;
            if (!(r12 === r0)) { block = 251; continue; }
            r11 = r9[5];
          case 251:
            r5.onSize = r11;
            r10 = r10.length;
            r10 = r10 === r0;
            if (!r10) { block = 271; continue; }
            r10 = r9[6];
          case 271:
            r5.hideUntilSize = r10;
            r10 = r9[18];
            r5.onPressImage = r10;
            r11 = r9[9];
            r10 = void 0;
            if (!r11) { block = 296; continue; }
            r10 = r9[19];
          case 296:
            r5.onLongPressImage = r10;
            r10 = r9[10];
            r5.selectMode = r10;
            if (!r10) { block = 345; continue; }
            r13 = r9[11];
            r2 = null;
            r3 = r13 == r2;
            r11 = void 0;
            if (r3) { block = 336; continue; }
            r12 = r4.key;
            r11 = Reflect.apply(r13, r1, [r12]);
          case 336:
            if (!(r11 == r2)) { block = 342; continue; }
            r11 = false;
          case 342:
            r10 = r11;
          case 345:
            r5.selected = r10;
            r11 = r9[12];
            r10 = void 0;
            if (!r11) { block = 362; continue; }
            r10 = r9[20];
          case 362:
            r5.onToggleSelect = r10;
            r8 = Reflect.apply(r7, r1, [r6, r5]);
          case 372:
            r5 = r9[15];
            if (!r5) { block = 404; continue; }
            r1 = r9[23];
            if (!r1) { block = 404; continue; }
            r5 = arg2;
            r6 = r9[22];
            r0 = 1;
            r0 = r6 - r0;
            if (r5 >= r0) { block = 456; continue; }
          case 404:
            r5 = env.p;
            r6 = r5[7];
            r10 = r6.jsx;
            r5 = r5[2];
            r5 = r5.default;
            r7 = r5.Fragment;
            r6 = {children: null};
            r6.children = r8;
            r5 = r4.key;
            r1 = void 0;
            r5 = Reflect.apply(r10, r1, [r7, r6, r5]);
            return r5;
          case 456:
            r11 = env.p;
            r5 = r11[7];
            r7 = r5.jsx;
            r5 = r11[4];
            r6 = r5.default;
            r6 = r6.View;
            r10 = r9[14];
            r1 = void 0;
            r2 = false;
            r9 = void 0;
            if (!(r10 === r2)) { block = 516; continue; }
            r10 = r5.FadeIn;
            r5 = r10.duration;
            r2 = r11[10];
            r9 = Reflect.apply(r5, r10, [r2]);
          case 516:
            r5 = {entering: null, children: null};
            r5.entering = r9;
            r5.children = r8;
            r4 = r4.key;
            r4 = Reflect.apply(r7, r1, [r6, r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F28093 · onPress
  function make28093(env) {
    return H.capture(function onPress() {
      const value = env[16];
      return value(true);
    }, env);
  }

  // F28094 · style
  function make28094(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[12];
      r3 = r2.more;
      r0 = [];
      r0[0] = r3;
      r3 = {width: null, height: null, borderColor: null, backgroundColor: null};
      r5 = r4[1];
      r6 = r5.width;
      r3.width = r6;
      r5 = r5.height;
      r3.height = r5;
      r4 = r4[13];
      r5 = r4.border;
      r3.borderColor = r5;
      r4 = r4.cardBg;
      r3.backgroundColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.morePressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F28095 · onPress
  function make28095(env) {
    return H.capture(function onPress() {
      const value = env[16];
      return value(false);
    }, env);
  }

  // F28096 · style
  function make28096(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[12];
      r3 = r2.collapse;
      r0 = [];
      r0[0] = r3;
      r3 = {borderColor: null};
      r4 = env;
      r4 = r4[13];
      r4 = r4.border;
      r3.borderColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.morePressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F28097 · t3
  function make28097(env) {
    return H.capture(function t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = H.scope(env);
      r4 = {};
      r5 = r2[0];
      r6 = r4;
      r3 = H.spread(r6, r5);
      r3 = arg1;
      H.own(r4, "uri", r3);
      r1[0] = r4;
      r3 = r2[6];
      r3 = r3.current;
      if (!(r3)) {
        r2 = r2[1];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r4]);
        return r0;
      }
      r2 = r3.measureInWindow;
      r1 = make34634(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28098 · t4
  function make28098(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[2];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = r3[0];
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F28099 · t5
  function make28099(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = r3[4];
      if (!(r4)) {
        r4 = env.p;
        r7 = r4[8];
        r6 = r3[0];
        r8 = r3[5];
        r1 = null;
        r2 = r8 == r1;
        r0 = void 0;
        r5 = void 0;
        if (!(r2)) {
          r5 = r8.api;
        }
        r1 = r8 == r1;
        r4 = void 0;
        if (!(r1)) {
          r4 = r8.sessionId;
        }
        r5 = Reflect.apply(r7, r0, [r6, r5, r4]);
        if (!(r5)) {
          r4 = env.p;
          r7 = r4[0];
          r9 = r4[1];
          r9 = r9[8];
          r11 = Reflect.apply(r7, r0, [r9]);
          r11 = r11.attachmentResource;
          r10 = r3[5];
          r9 = r3[0];
          r8 = r3[7];
          r12 = void 0;
          r7 = H.pilot.codeexOpenTile;
          r4 = Reflect.apply(r7, r12, [r11, r10, r9, r8]);
          return r0;
        }
        r4 = r3[7];
        r4 = Reflect.apply(r4, r0, [r5]);
        return r0;
      }
      r4 = r3[3];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r3[0];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34633
  function make34633(env) {
    return H.capture(function fn34633() {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[0];
      const get_attachmentId = value2.attachmentId;
      return value(get_attachmentId);
    }, env);
  }

  // F34634
  function make34634(env) {
    return H.capture(function fn34634(arg1, arg2, arg3, arg4) {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const value3 = {x: null, y: null, width: null, height: null};
      value3.x = arg1;
      value3.y = arg2;
      value3.width = arg3;
      value3.height = arg4;
      return value(value2, value3);
    }, env);
  }

  return make2614(void 0);
};

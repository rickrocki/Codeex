// Metro 1961 · MarkdownImageMemo
module.exports = function(H) {
  // F1962
  function make1962(env) {
    return H.capture(function module1961(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MarkdownImage = void 0;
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      scope[7] = 240;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_MarkdownImageMemo = make13746(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_MarkdownImageMemo]);
      exports.MarkdownImage = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {imageBox: null, image: null, imagePending: null, imagePendingHint: null, imageFallback: null};
      const value15 = {alignSelf: "flex-start"};
      value14.imageBox = value15;
      const value16 = {borderRadius: 10, backgroundColor: null, marginVertical: 4};
      const value17 = dependencies[18];
      const imported9 = metroRequire(value17);
      const get_colors = imported9.colors;
      const get_innerBlockBg = get_colors.innerBlockBg;
      value16.backgroundColor = get_innerBlockBg;
      value14.image = value16;
      const value18 = {width: 240, height: 160};
      value14.imagePending = value18;
      const value19 = {fontSize: 12, textAlign: "center", paddingHorizontal: 8};
      value14.imagePendingHint = value19;
      const value20 = {fontSize: 13, lineHeight: 22, paddingVertical: 8};
      value14.imageFallback = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[8] = value21;
      return void 0;
    }, env);
  }

  // F13746 · MarkdownImageMemo
  function make13746(env) {
    return H.capture(function MarkdownImageMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      r8 = env;
      r11 = H.scope(env);
      r4 = arg1;
      r13 = r4.alt;
      r11[0] = r13;
      r10 = r4.url;
      r11[1] = r10;
      r20 = r4.selectionColor;
      r0 = void 0;
      r11[2] = r0;
      r11[3] = r0;
      r11[4] = r0;
      r11[5] = r0;
      r11[6] = r0;
      r11[7] = r0;
      r11[8] = r0;
      r11[9] = r0;
      r11[10] = r0;
      r11[11] = r0;
      r11[12] = r0;
      r11[13] = r0;
      r11[14] = r0;
      r17 = r8[0];
      r9 = r8[1];
      r4 = r9[7];
      r4 = Reflect.apply(r17, r0, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r0, []);
      r18 = r4.colors;
      r4 = r9[8];
      r4 = Reflect.apply(r17, r0, [r4]);
      r4 = r4.useChatImagePreview;
      r4 = Reflect.apply(r4, r0, []);
      r11[2] = r4;
      r4 = r9[9];
      r4 = Reflect.apply(r17, r0, [r4]);
      r4 = r4.useT;
      r24 = Reflect.apply(r4, r0, []);
      r19 = r8[2];
      r4 = r19.useRef;
      r2 = null;
      r16 = Reflect.apply(r4, r0, [r2]);
      r11[3] = r16;
      r4 = r9[10];
      r4 = Reflect.apply(r17, r0, [r4]);
      r4 = r4.parseLocalImageUrl;
      r12 = Reflect.apply(r4, r0, [r10]);
      r11[4] = r12;
      r4 = r9[11];
      r4 = Reflect.apply(r17, r0, [r4]);
      r4 = r4.useRetryFeedback;
      r4 = Reflect.apply(r4, r0, [r10]);
      r25 = r4.pending;
      r4 = r4.run;
      r11[5] = r4;
      r4 = r9[12];
      r4 = Reflect.apply(r17, r0, [r4]);
      r7 = r4.useChatLocalImage;
      r1 = r12 == r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r12.id;
      }
      r1 = r12 == r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r12.width;
      }
      r1 = r12 == r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r12.height;
      }
      r14 = Reflect.apply(r7, r0, [r6, r5, r4]);
      r11[6] = r14;
      r6 = r19.useMemo;
      r5 = [];
      r5[0] = r10;
      r4 = make24594(r11);
      r6 = Reflect.apply(r6, r0, [r4, r5]);
      r11[7] = r6;
      r5 = r19.useState;
      r4 = make24595(r11);
      r5 = Reflect.apply(r5, r0, [r4]);
      r15 = r5;
      r4 = H.begin(r15);
      r5 = r15;
      step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
      r7 = r4;
      r1 = r7 === r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r5;
      }
      r11[8] = r7;
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
        r21 = r4;
        r3 = r21 === r0;
        r5 = void 0;
        r1 = r3;
        if (!(r3)) {
          r5 = r15;
          r1 = r3;
        }
      }
      r11[9] = r5;
      if (!(r1)) {
        H.close(r4, false);
      }
      r5 = r19.useState;
      r4 = make24596(r11);
      r5 = Reflect.apply(r5, r0, [r4]);
      r21 = r5;
      r4 = H.begin(r21);
      r5 = r21;
      step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
      r5 = r4;
      r1 = r5 === r0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r15;
      }
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r21 = step.value; } else { r4 = r21 = void 0; };
        r22 = r4;
        r3 = r22 === r0;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r21;
          r1 = r3;
        }
      }
      r11[10] = r15;
      if (!(r1)) {
        H.close(r4, false);
      }
      r21 = r19.useEffect;
      r15 = [];
      r15[0] = r10;
      r15[1] = r6;
      r4 = make24597(r11);
      r4 = Reflect.apply(r21, r0, [r4, r15]);
      r21 = r19.useMemo;
      r1 = r12 == r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r12.width;
      }
      r15 = [];
      r15[0] = r4;
      r1 = r12 == r2;
      r22 = void 0;
      if (!(r1)) {
        r22 = r12.height;
      }
      r4 = make24599(r11);
      r15[1] = r22;
      r27 = Reflect.apply(r21, r0, [r4, r15]);
      r11[11] = r27;
      r21 = r19.useMemo;
      r15 = r14.view;
      r1 = r15 == r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r15.width;
      }
      r15 = [];
      r15[0] = r4;
      r4 = r14.view;
      r1 = r4 == r2;
      r22 = void 0;
      if (!(r1)) {
        r22 = r4.height;
      }
      r4 = make24600(r11);
      r15[1] = r22;
      r15[2] = r27;
      r4 = Reflect.apply(r21, r0, [r4, r15]);
      r21 = r19.useState;
      r15 = make24601(r11);
      r15 = Reflect.apply(r21, r0, [r15]);
      r23 = r15;
      r21 = H.begin(r23);
      r15 = r23;
      step = H.next(r21); if (step) { r22 = step.value; } else { r21 = r22 = void 0; };
      r15 = r21;
      r1 = r15 === r0;
      r15 = void 0;
      if (!(r1)) {
        r15 = r22;
      }
      r22 = void 0;
      if (!(r1)) {
        step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
        r26 = r21;
        r3 = r26 === r0;
        r22 = void 0;
        r1 = r3;
        if (!(r3)) {
          r22 = r23;
          r1 = r3;
        }
      }
      r11[12] = r22;
      if (!(r1)) {
        H.close(r21, false);
      }
      r26 = !r6;
      if (r6) {
        r26 = r5;
      }
      r11[13] = r26;
      r23 = r7;
      if (!(!(r7 == r2))) {
        r23 = r10;
      }
      r11[14] = r23;
      r22 = r19.useEffect;
      r21 = [];
      r21[0] = r10;
      r1 = r12 == r2;
      r28 = void 0;
      if (!(r1)) {
        r28 = r12.id;
      }
      r19 = make24602(r11);
      r21[1] = r28;
      r21[2] = r27;
      r21[3] = r26;
      r21[4] = r23;
      r19 = Reflect.apply(r22, r0, [r19, r21]);
      r9 = r9[10];
      r9 = Reflect.apply(r17, r0, [r9]);
      r9 = r9.isRenderableImageUrl;
      r9 = Reflect.apply(r9, r0, [r10]);
      if (!(r9)) {
        r9 = r8[6];
        r19 = r9.jsx;
        r9 = r8[4];
        r17 = r9.default;
        if (!(!(r20 == r2))) {
          r20 = r18.accent;
        }
        r9 = {selectable: true, selectionColor: null, style: null, children: null};
        r9.selectionColor = r20;
        r20 = r8[8];
        r21 = r20.imageFallback;
        r20 = [];
        r20[0] = r21;
        r21 = {color: null};
        r22 = r18.textMuted;
        r21.color = r22;
        r20[1] = r21;
        r9.style = r20;
        r20 = r13;
        if (!(r13)) {
          r20 = r10;
        }
        r9.children = r20;
        r9 = Reflect.apply(r19, r0, [r17, r9]);
        return r9;
      }
      if (r12) {
        r9 = r14.uri;
        if (!(r9)) {
          r22 = r4;
          if (!(!(r4 == r2))) {
            r9 = r8[8];
            r22 = r9.imagePending;
          }
          r9 = r14.tooLarge;
          if (!(r9)) {
            r9 = r14.failed;
            r20 = r8[6];
            r19 = r20.jsx;
            if (!(r9)) {
              r9 = r8[5];
              r17 = r9.default;
              r9 = r14.view;
              r1 = r9 == r2;
              r21 = void 0;
              if (!(r1)) {
                r21 = r9.phase;
              }
              r9 = {uri: "", phase: null, retrying: null, style: null, containerStyle: null, accessibilityLabel: null};
              r9.phase = r21;
              r21 = r25;
              if (!(r21)) {
                r21 = r14.retrying;
              }
              r9.retrying = r21;
              r21 = r8[8];
              r26 = r21.image;
              r23 = [];
              r23[0] = r26;
              r26 = {backgroundColor: null};
              r27 = r18.surface;
              r26.backgroundColor = r27;
              r23[1] = r26;
              r23[2] = r22;
              r9.style = r23;
              r23 = r21.image;
              r21 = [];
              r21[0] = r23;
              r23 = {backgroundColor: null};
              r26 = r18.surface;
              r23.backgroundColor = r26;
              r21[1] = r23;
              r21[2] = r22;
              r9.containerStyle = r21;
              r21 = r13;
              if (!(r13)) {
                r21 = r10;
              }
              r9.accessibilityLabel = r21;
              r9 = Reflect.apply(r19, r0, [r17, r9]);
              r17 = r8[3];
              r17 = r17.Pressable;
              r21 = {};
              r22 = make24598(r11);
              r21.onPress = r22;
              r21.children = r9;
              r9 = Reflect.apply(r19, r0, [r17, r21]);
              return r9;
            }
            r9 = r8[3];
            r17 = r9.Pressable;
            r21 = r13;
            if (!(r13)) {
              r21 = r10;
            }
            r9 = {accessibilityRole: "button", accessibilityLabel: null, disabled: null, accessibilityState: null, onPress: null, style: null, children: null};
            r9.accessibilityLabel = r21;
            r9.disabled = r25;
            r21 = {busy: null, disabled: null};
            r21.busy = r25;
            r21.disabled = r25;
            r9.accessibilityState = r21;
            r21 = make24603(r11);
            r9.onPress = r21;
            r26 = r8[8];
            r23 = r26.image;
            r21 = [];
            r21[0] = r23;
            r23 = {backgroundColor: null};
            r27 = r18.surface;
            r23.backgroundColor = r27;
            r21[1] = r23;
            r21[2] = r22;
            r9.style = r21;
            r23 = r20.jsx;
            r20 = r8[4];
            r21 = r20.default;
            r20 = {style: null, children: null};
            r27 = r26.imagePendingHint;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r18.textMuted;
            r27.color = r28;
            r26[1] = r27;
            r20.style = r26;
            if (!(r25)) {
              r25 = "chat.image.receiveFailedBare";
              r25 = Reflect.apply(r24, r0, [r25]);
            } else {
              r26 = "common.retrying";
              r25 = Reflect.apply(r24, r0, [r26]);
            }
            r20.children = r25;
            r20 = Reflect.apply(r23, r0, [r21, r20]);
            r9.children = r20;
            r9 = Reflect.apply(r19, r0, [r17, r9]);
            return r9;
          }
          r20 = r8[6];
          r19 = r20.jsx;
          r9 = r8[3];
          r17 = r9.View;
          r21 = r13;
          if (!(r13)) {
            r21 = r10;
          }
          r9 = {accessibilityRole: "image", accessibilityLabel: null, style: null, children: null};
          r9.accessibilityLabel = r21;
          r23 = r8[8];
          r25 = r23.image;
          r21 = [];
          r21[0] = r25;
          r25 = {backgroundColor: null};
          r26 = r18.surface;
          r25.backgroundColor = r26;
          r21[1] = r25;
          r21[2] = r22;
          r9.style = r21;
          r22 = r20.jsx;
          r20 = r8[4];
          r21 = r20.default;
          r20 = {style: null, children: null};
          r25 = r23.imagePendingHint;
          r23 = [];
          r23[0] = r25;
          r25 = {color: null};
          r26 = r18.textMuted;
          r25.color = r26;
          r23[1] = r25;
          r20.style = r23;
          r23 = "chat.image.tooLarge";
          r23 = Reflect.apply(r24, r0, [r23]);
          r20.children = r23;
          r20 = Reflect.apply(r22, r0, [r21, r20]);
          r9.children = r20;
          r9 = Reflect.apply(r19, r0, [r17, r9]);
          return r9;
        }
      }
      if (r6) {
        if (!(r5)) {
          if (!(!(r15 === r2))) {
            r5 = r8[6];
            r9 = r5.jsx;
            r5 = r8[3];
            r6 = r5.View;
            r17 = r13;
            if (!(r13)) {
              r17 = r10;
            }
            r5 = {accessibilityRole: "image", accessibilityLabel: null, style: null};
            r5.accessibilityLabel = r17;
            r19 = r8[8];
            r20 = r19.image;
            r17 = [];
            r17[0] = r20;
            r20 = {backgroundColor: null};
            r21 = r18.surface;
            r20.backgroundColor = r21;
            r17[1] = r20;
            r19 = r19.imagePending;
            r17[2] = r19;
            r5.style = r17;
            r5 = Reflect.apply(r9, r0, [r6, r5]);
            return r5;
          }
        }
      }
      if (r12) {
        r15 = r4;
      }
      r9 = r8[6];
      r6 = r9.jsx;
      r4 = r8[3];
      r5 = r4.View;
      r4 = {ref: null, collapsable: false, style: null, children: null};
      r4.ref = r16;
      r16 = r8[8];
      r17 = r16.imageBox;
      r4.style = r17;
      r9 = r9.jsx;
      r8 = r8[5];
      r8 = r8.default;
      r17 = r14.uri;
      if (!(!(r17 == r2))) {
        r17 = r7;
      }
      if (!(!(r17 == r2))) {
        r17 = r10;
      }
      r7 = {uri: null, phase: null, style: null, accessibilityLabel: null, downsample: true, hideUntilSize: false, onPress: null, onSize: null};
      r7.uri = r17;
      r17 = r14.view;
      r1 = r17 == r2;
      r14 = void 0;
      if (!(r1)) {
        r14 = r17.phase;
      }
      r7.phase = r14;
      r17 = r16.image;
      r14 = [];
      r14[0] = r17;
      r17 = {backgroundColor: null};
      r18 = r18.surface;
      r17.backgroundColor = r18;
      r14[1] = r17;
      if (!(!(r15 == r2))) {
        r15 = r16.imagePending;
      }
      r14[2] = r15;
      r7.style = r14;
      if (!(r13)) {
        r13 = r10;
      }
      r10 = make24598(r11);
      if (r11[6]?.openOriginal) {
        const open = r10, image = r11[6];
        r10 = () => image.openOriginal(() => open());
      }
      r7.accessibilityLabel = r13;
      r7.onPress = r10;
      r10 = void 0;
      if (!(r12)) {
        r10 = make24604(r11);
      }
      r7.onSize = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F24594
  function make24594(env) {
    return H.capture(function fn24594() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_parseInlineImage = value4.parseInlineImage;
      const value5 = env[1];
      return get_parseInlineImage(value5);
    }, env);
  }

  // F24595
  function make24595(env) {
    return H.capture(function fn24595() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[7];
      r1 = null;
      r2 = null;
      if (r4) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[14];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r4.peekInlineImageFile;
        r3 = r3[1];
        r3 = Reflect.apply(r4, r0, [r3]);
        if (!(!(r3 == r1))) {
          r3 = null;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F24596
  function make24596(env) {
    return H.capture(function fn24596() {
      var r0, r1, r2, r3;
      r2 = env;
      r3 = r2[7];
      r0 = !r3;
      if (r3) {
        r2 = r2[8];
        r1 = null;
        r0 = r2 !== r1;
      }
      return r0;
    }, env);
  }

  // F24597
  function make24597(env) {
    return H.capture(function fn24597() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[7];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = H.scope(env);
      r0 = true;
      r1[0] = r0;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[14];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.ensureInlineImageFile;
      r2 = r2[1];
      r4 = Reflect.apply(r3, r0, [r2]);
      r3 = r4.then;
      r2 = make32827(r1);
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.catch;
      r2 = make32828(r1);
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = make32829(r1);
      return r1;
    }, env);
  }

  // F24598 · openWithOrigin
  function make24598(env) {
    return H.capture(function openWithOrigin() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = H.scope(env);
      r5 = r2[1];
      r1[0] = r5;
      r4 = r2[0];
      if (!(r4)) {
        r4 = r5;
      }
      r1[1] = r4;
      r3 = r2[3];
      r3 = r3.current;
      if (!(r3)) {
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r5, r4]);
        return r0;
      }
      r2 = r3.measureInWindow;
      r1 = make32830(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24599
  function make24599(env) {
    return H.capture(function fn24599() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r5 = r4[4];
      r2 = null;
      r3 = r5 == r2;
      r6 = void 0;
      if (!(r3)) {
        r6 = r5.width;
      }
      r4 = null;
      if (r6) {
        r6 = r5.height;
        r4 = null;
        if (r6) {
          r8 = r5.width;
          r9 = r5.height;
          r7 = globalThis;
          r6 = H.globalValue("Math");
          r5 = r6.min;
          r10 = env.p;
          r2 = r10[7];
          r11 = H.globalValue("Math");
          r10 = r11.max;
          r10 = Reflect.apply(r10, r11, [r8, r9]);
          r0 = r2 / r10;
          r1 = 1;
          r6 = Reflect.apply(r5, r6, [r1, r0]);
          r5 = {width: null, height: null};
          r11 = H.globalValue("Math");
          r10 = r11.round;
          r8 = r8 * r6;
          r8 = Reflect.apply(r10, r11, [r8]);
          r5.width = r8;
          r8 = H.globalValue("Math");
          r7 = r8.round;
          r6 = r9 * r6;
          r6 = Reflect.apply(r7, r8, [r6]);
          r5.height = r6;
          r4 = r5;
        }
      }
      return r4;
    }, env);
  }

  // F24600
  function make24600(env) {
    return H.capture(function fn24600() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[6];
            r6 = r4.view;
            r2 = null;
            r2 = r6 == r2;
            r5 = void 0;
            if (r2) { block = 29; continue; }
            r5 = r6.width;
          case 29:
            if (!r5) { block = 46; continue; }
            r5 = r4.view;
            r5 = r5.height;
            if (r5) { block = 55; continue; }
          case 46:
            r3 = r3[11];
            block = 184; continue;
          case 55:
            r5 = r4.view;
            r7 = r5.width;
            r4 = r4.view;
            r8 = r4.height;
            r6 = globalThis;
            r5 = H.globalValue("Math");
            r4 = r5.min;
            r9 = env.p;
            r2 = r9[7];
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r9 = Reflect.apply(r9, r10, [r7, r8]);
            r0 = r2 / r9;
            r1 = 1;
            r5 = Reflect.apply(r4, r5, [r1, r0]);
            r4 = {width: null, height: null};
            r10 = H.globalValue("Math");
            r9 = r10.round;
            r7 = r7 * r5;
            r7 = Reflect.apply(r9, r10, [r7]);
            r4.width = r7;
            r7 = H.globalValue("Math");
            r6 = r7.round;
            r5 = r8 * r5;
            r5 = Reflect.apply(r6, r7, [r5]);
            r4.height = r5;
            r3 = r4;
          case 184:
            return r3;
        }
      }
    }, env);
  }

  // F24601
  function make24601(env) {
    return H.capture(function fn24601() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r3 = r4[11];
      if (!(r3)) {
        r10 = env.p;
        r6 = r10[0];
        r5 = r10[1];
        r5 = r5[15];
        r2 = void 0;
        r5 = Reflect.apply(r6, r2, [r5]);
        r5 = r5.knownImageSize;
        r4 = r4[1];
        r5 = Reflect.apply(r5, r2, [r4]);
        r4 = null;
        if (r5) {
          r8 = r5.width;
          r9 = r5.height;
          r7 = globalThis;
          r6 = H.globalValue("Math");
          r5 = r6.min;
          r2 = r10[7];
          r11 = H.globalValue("Math");
          r10 = r11.max;
          r10 = Reflect.apply(r10, r11, [r8, r9]);
          r0 = r2 / r10;
          r1 = 1;
          r6 = Reflect.apply(r5, r6, [r1, r0]);
          r5 = {width: null, height: null};
          r11 = H.globalValue("Math");
          r10 = r11.round;
          r8 = r8 * r6;
          r8 = Reflect.apply(r10, r11, [r8]);
          r5.width = r8;
          r8 = H.globalValue("Math");
          r7 = r8.round;
          r6 = r9 * r6;
          r6 = Reflect.apply(r7, r8, [r6]);
          r5.height = r6;
          r4 = r5;
        }
        return r4;
      }
      return r3;
    }, env);
  }

  // F24602
  function make24602(env) {
    return H.capture(function fn24602() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r4 = env;
      r6 = r4[4];
      r11 = null;
      r3 = r6 == r11;
      r2 = void 0;
      r5 = void 0;
      if (!(r3)) {
        r5 = r6.id;
      }
      if (!(r5)) {
        r5 = r4[11];
        if (!(r5)) {
          r17 = env.p;
          r7 = r17[0];
          r6 = r17[1];
          r8 = r6[15];
          r8 = Reflect.apply(r7, r2, [r8]);
          r8 = r8.knownImageSize;
          r9 = r4[1];
          r8 = Reflect.apply(r8, r2, [r9]);
          r10 = r4[12];
          r11 = null;
          if (r8) {
            r15 = r8.width;
            r16 = r8.height;
            r14 = globalThis;
            r13 = H.globalValue("Math");
            r12 = r13.min;
            r3 = r17[7];
            r18 = H.globalValue("Math");
            r17 = r18.max;
            r17 = Reflect.apply(r17, r18, [r15, r16]);
            r0 = r3 / r17;
            r1 = 1;
            r13 = Reflect.apply(r12, r13, [r1, r0]);
            r12 = {width: null, height: null};
            r18 = H.globalValue("Math");
            r17 = r18.round;
            r15 = r15 * r13;
            r15 = Reflect.apply(r17, r18, [r15]);
            r12.width = r15;
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r13 = r16 * r13;
            r13 = Reflect.apply(r14, r15, [r13]);
            r12.height = r13;
            r11 = r12;
          }
          r10 = Reflect.apply(r10, r2, [r11]);
          if (!(r8)) {
            r8 = r6[10];
            r8 = Reflect.apply(r7, r2, [r8]);
            r8 = r8.isRenderableImageUrl;
            r8 = Reflect.apply(r8, r2, [r9]);
            if (r8) {
              r8 = r4[13];
              if (!(r8)) {
                return r2;
              }
              r8 = r6[16];
              r8 = Reflect.apply(r7, r2, [r8]);
              r8 = r8.isAnimatedImageUri;
              r9 = r4[14];
              r8 = Reflect.apply(r8, r2, [r9]);
              if (!(r8)) {
                r6 = r6[17];
                r6 = Reflect.apply(r7, r2, [r6]);
                r8 = r6.measureImageSize;
                r7 = "android";
                r6 = make32831(r4);
                r6 = Reflect.apply(r8, r2, [r9, r7, r6]);
                return r2;
              }
              return r2;
            }
          }
          return r2;
        }
        r4 = r4[12];
        r4 = Reflect.apply(r4, r2, [r5]);
        return r2;
      }
      return r2;
    }, env);
  }

  // F24603 · onPress
  function make24603(env) {
    return H.capture(function onPress() {
      const value = env[5];
      const value2 = make32832(env);
      value(value2);
      return void 0;
    }, env);
  }

  // F24604
  function make24604(env) {
    return H.capture(function fn24604(arg1, arg2) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[12];
      const value2 = make32833(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F32827
  function make32827(env) {
    return H.capture(function fn32827(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r4 = arg1;
      r2 = env.p;
      r3 = r2[9];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = null;
      }
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r4]);
      r2 = r2[10];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F32828
  function make32828(env) {
    return H.capture(function fn32828() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (r0) {
        r2 = env.p;
        r2 = r2[10];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32829
  function make32829(env) {
    return H.capture(function fn32829() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F32830
  function make32830(env) {
    return H.capture(function fn32830(arg1, arg2, arg3, arg4) {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = {x: null, y: null, width: null, height: null};
      value4.x = arg1;
      value4.y = arg2;
      value4.width = arg3;
      value4.height = arg4;
      return value(value2, value3, value4);
    }, env);
  }

  // F32831
  function make32831(env) {
    return H.capture(function fn32831(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = arg1;
      if (!(!(typeof r8 === "number"))) {
        r9 = arg2;
        if (!(!(typeof r9 === "number"))) {
          r0 = 0;
          if (!(!(r8 > r0))) {
            if (!(!(r9 > r0))) {
              r4 = env;
              r10 = env.p;
              r6 = r10[0];
              r5 = r10[1];
              r5 = r5[15];
              r2 = void 0;
              r5 = Reflect.apply(r6, r2, [r5]);
              r6 = r5.rememberImageSize;
              r5 = r4[1];
              r5 = Reflect.apply(r6, r2, [r5, r8, r9]);
              r5 = r4[12];
              r7 = globalThis;
              r6 = H.globalValue("Math");
              r4 = r6.min;
              r3 = r10[7];
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r10 = Reflect.apply(r10, r11, [r8, r9]);
              r1 = r3 / r10;
              r0 = 1;
              r6 = Reflect.apply(r4, r6, [r0, r1]);
              r4 = {width: null, height: null};
              r11 = H.globalValue("Math");
              r10 = r11.round;
              r8 = r8 * r6;
              r8 = Reflect.apply(r10, r11, [r8]);
              r4.width = r8;
              r8 = H.globalValue("Math");
              r7 = r8.round;
              r6 = r9 * r6;
              r6 = Reflect.apply(r7, r8, [r6]);
              r4.height = r6;
              r4 = Reflect.apply(r5, r2, [r4]);
            }
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F32832
  function make32832(env) {
    return H.capture(function fn32832() {
      const value = env[6];
      const get_retry = value.retry;
      return Reflect.apply(get_retry, value, [false]);
    }, env);
  }

  // F32833
  function make32833(env) {
    return H.capture(function fn32833(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = arg1;
      r2 = null;
      if (!(!(r3 == r2))) {
        r4 = env;
        r7 = r4[0];
        r8 = r4[1];
        r6 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.min;
        r9 = env.p;
        r2 = r9[7];
        r10 = H.globalValue("Math");
        r9 = r10.max;
        r9 = Reflect.apply(r9, r10, [r7, r8]);
        r0 = r2 / r9;
        r1 = 1;
        r5 = Reflect.apply(r4, r5, [r1, r0]);
        r4 = {width: null, height: null};
        r10 = H.globalValue("Math");
        r9 = r10.round;
        r7 = r7 * r5;
        r7 = Reflect.apply(r9, r10, [r7]);
        r4.width = r7;
        r7 = H.globalValue("Math");
        r6 = r7.round;
        r5 = r8 * r5;
        r5 = Reflect.apply(r6, r7, [r5]);
        r4.height = r5;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  return make1962(void 0);
};

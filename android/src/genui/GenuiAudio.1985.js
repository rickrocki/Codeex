// Metro 1985 · GenuiAudio
module.exports = function(H) {
  // F1986
  function make1986(env) {
    return H.capture(function module1985(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make13898(scope);
      scope[9] = make13899(scope);
      scope[10] = make13904(scope);
      scope[11] = make13905(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiAudio = make13900(scope);
      exports.GenuiCompare = make13897(scope);
      exports.GenuiImage = make13895(scope);
      exports.GenuiImageGroup = make13896(scope);
      exports.GenuiSvg = make13903(scope);
      exports.GenuiVideo = make13901(scope);
      exports.countSvgElements = make13902(scope);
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
      scope[7] = 200;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {mediaWrap: null, altLabel: null, groupTitle: null, caption: null, image: null, imageFrame: null, groupTrack: null, groupItem: null, groupImage: null, groupFrame: null, comparePane: null, compareLabel: null, compareImage: null, sliderFrame: null, sliderImage: null, sliderLayer: null, sliderClip: null, sliderSeam: null, sliderKnob: null, mediaCard: null, mediaCardKind: null, mediaCardReason: null, mediaCardAction: null, svgBox: null, missing: null, missingFixed: null, missingCompact: null, missingText: null, missingToggle: null, missingSource: null};
      const value14 = {rowGap: 6};
      value13.mediaWrap = value14;
      const value15 = {fontSize: 12};
      value13.altLabel = value15;
      const value16 = {fontSize: 14, fontWeight: "600"};
      value13.groupTitle = value16;
      const value17 = {marginTop: 2};
      value13.caption = value17;
      const value18 = {width: "100%", height: 320};
      value13.image = value18;
      const value19 = {borderWidth: null, borderRadius: 12, overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value19.borderWidth = get_hairlineWidth;
      value13.imageFrame = value19;
      const value20 = {columnGap: 10, paddingRight: 10};
      value13.groupTrack = value20;
      const value21 = {width: 200, rowGap: 4};
      value13.groupItem = value21;
      const value22 = {width: "100%", height: 140};
      value13.groupImage = value22;
      const value23 = {borderWidth: null, borderRadius: 12, overflow: "hidden"};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value23.borderWidth = get_hairlineWidth2;
      value13.groupFrame = value23;
      const value24 = {rowGap: 4};
      value13.comparePane = value24;
      const value25 = {fontSize: 12, fontWeight: "600"};
      value13.compareLabel = value25;
      const value26 = {width: "100%", height: 220};
      value13.compareImage = value26;
      const value27 = {borderWidth: null, borderRadius: 12, overflow: "hidden", position: "relative"};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value27.borderWidth = get_hairlineWidth3;
      value13.sliderFrame = value27;
      const value28 = {width: "100%"};
      value13.sliderImage = value28;
      const value29 = {position: "absolute", left: 0, top: 0};
      value13.sliderLayer = value29;
      const value30 = {position: "absolute", left: 0, top: 0, bottom: 0, overflow: "hidden"};
      value13.sliderClip = value30;
      const value31 = {position: "absolute", top: 0, bottom: 0, width: 2};
      value13.sliderSeam = value31;
      const value32 = {position: "absolute", left: -9, top: "50%", marginTop: -9, width: 18, height: 18, borderRadius: 9, borderWidth: 2};
      value13.sliderKnob = value32;
      const value33 = {borderWidth: null, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, rowGap: 4};
      const get_StyleSheet5 = imported3.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value33.borderWidth = get_hairlineWidth4;
      value13.mediaCard = value33;
      const value34 = {fontSize: 13, fontWeight: "600"};
      value13.mediaCardKind = value34;
      const value35 = {fontSize: 12};
      value13.mediaCardReason = value35;
      const value36 = {fontSize: 13, fontWeight: "500", paddingVertical: 4};
      value13.mediaCardAction = value36;
      const value37 = {borderWidth: null, borderRadius: 12, overflow: "hidden", padding: 8};
      const get_StyleSheet6 = imported3.StyleSheet;
      const get_hairlineWidth5 = get_StyleSheet6.hairlineWidth;
      value37.borderWidth = get_hairlineWidth5;
      value13.svgBox = value37;
      const value38 = {borderRadius: 12, borderWidth: null, paddingHorizontal: 12, paddingVertical: 10, rowGap: 6};
      const get_StyleSheet7 = imported3.StyleSheet;
      const get_hairlineWidth6 = get_StyleSheet7.hairlineWidth;
      value38.borderWidth = get_hairlineWidth6;
      value13.missing = value38;
      const value39 = {justifyContent: "center"};
      value13.missingFixed = value39;
      const value40 = {width: 200, height: 140, justifyContent: "center"};
      value13.missingCompact = value40;
      const value41 = {fontSize: 12};
      value13.missingText = value41;
      const value42 = {fontSize: 12};
      value13.missingToggle = value42;
      const value43 = {fontSize: 11, lineHeight: 16};
      value13.missingSource = value43;
      const value44 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[12] = value44;
      return void 0;
    }, env);
  }

  // F13895 · GenuiImage
  function make13895(env) {
    return H.capture(function GenuiImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r14 = r11[0];
            r13 = r11[1];
            r3 = r13[9];
            r1 = void 0;
            r3 = Reflect.apply(r14, r1, [r3]);
            r3 = r3.c;
            r0 = 17;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r7 = r3.node;
            r3 = r13[10];
            r3 = Reflect.apply(r14, r1, [r3]);
            r3 = r3.useT;
            r9 = Reflect.apply(r3, r1, []);
            r3 = r13[11];
            r3 = Reflect.apply(r14, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r15 = r3.colors;
            r3 = r13[7];
            r3 = Reflect.apply(r14, r1, [r3]);
            r4 = r3.asString;
            r3 = r7.props;
            r3 = r3.src;
            r10 = Reflect.apply(r4, r1, [r3]);
            r3 = null;
            if (!(r10 == r3)) { block = 149; continue; }
            r4 = r13[7];
            r4 = Reflect.apply(r14, r1, [r4]);
            r6 = r4.asString;
            r4 = r7.props;
            r4 = r4.url;
            r10 = Reflect.apply(r6, r1, [r4]);
          case 149:
            if (!(r10 == r3)) { block = 157; continue; }
            r10 = "";
          case 157:
            r4 = r13[7];
            r4 = Reflect.apply(r14, r1, [r4]);
            r6 = r4.asString;
            r4 = r7.props;
            r4 = r4.alt;
            r16 = Reflect.apply(r6, r1, [r4]);
            if (!(r16 == r3)) { block = 195; continue; }
            r16 = "";
          case 195:
            r2 = !r10;
            r12 = !r2;
            if (!r12) { block = 224; continue; }
            r4 = r13[8];
            r4 = Reflect.apply(r14, r1, [r4]);
            r4 = r4.isRenderableImageUrl;
            r12 = Reflect.apply(r4, r1, [r10]);
          case 224:
            r6 = r5[0];
            r4 = r7.props;
            r4 = r4.caption;
            if (!(r6 === r4)) { block = 249; continue; }
            r4 = r5[1];
            block = 306; continue;
          case 249:
            r6 = r13[7];
            r6 = Reflect.apply(r14, r1, [r6]);
            r8 = r6.asString;
            r6 = r7.props;
            r6 = r6.caption;
            r6 = Reflect.apply(r8, r1, [r6]);
            r7 = r7.props;
            r7 = r7.caption;
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r6;
            r4 = r6;
          case 306:
            r6 = r5[2];
            if (!(r6 === r16)) { block = 328; continue; }
            r6 = r5[3];
            if (!(r6 === r15)) { block = 328; continue; }
            r8 = r5[4];
            block = 432; continue;
          case 328:
            r6 = null;
            if (!r16) { block = 408; continue; }
            r7 = r11[6];
            r18 = r7.jsx;
            r7 = r11[4];
            r17 = r7.default;
            r7 = {style: null, children: null};
            r19 = r11[12];
            r20 = r19.altLabel;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r15.textMuted;
            r20.color = r21;
            r19[1] = r20;
            r7.style = r19;
            r7.children = r16;
            r6 = Reflect.apply(r18, r1, [r17, r7]);
          case 408:
            r0 = 2;
            r5[r0] = r16;
            r0 = 3;
            r5[r0] = r15;
            r0 = 4;
            r5[r0] = r6;
            r8 = r6;
          case 432:
            r6 = r5[5];
            if (!(r6 === r16)) { block = 481; continue; }
            r6 = r5[6];
            if (!(r6 === r15)) { block = 481; continue; }
            r6 = r5[7];
            if (!(r6 === r12)) { block = 481; continue; }
            r6 = r5[8];
            if (!(r6 === r10)) { block = 481; continue; }
            r6 = r5[9];
            if (!(r6 === r9)) { block = 481; continue; }
            r7 = r5[10];
            block = 677; continue;
          case 481:
            if (!r12) { block = 487; continue; }
            if (r10) { block = 531; continue; }
          case 487:
            r6 = r11[6];
            r18 = r6.jsx;
            r17 = r11[10];
            r6 = {reason: null, source: null};
            r19 = "genui.imageDesktopOnly";
            r19 = Reflect.apply(r9, r1, [r19]);
            r6.reason = r19;
            r6.source = r10;
            r6 = Reflect.apply(r18, r1, [r17, r6]);
            block = 632; continue;
          case 531:
            r17 = r11[6];
            r19 = r17.jsx;
            r17 = r11[5];
            r18 = r17.default;
            r17 = {uri: null, accessibilityLabel: null, style: null, containerStyle: null};
            r17.uri = r10;
            r20 = r16;
            if (r20) { block = 571; continue; }
            r20 = void 0;
          case 571:
            r17.accessibilityLabel = r20;
            r20 = r11[12];
            r21 = r20.image;
            r17.style = r21;
            r21 = r20.imageFrame;
            r20 = [];
            r20[0] = r21;
            r21 = {borderColor: null};
            r22 = r15.border;
            r21.borderColor = r22;
            r20[1] = r21;
            r17.containerStyle = r20;
            r6 = Reflect.apply(r19, r1, [r18, r17]);
          case 632:
            r0 = 5;
            r5[r0] = r16;
            r0 = 6;
            r5[r0] = r15;
            r0 = 7;
            r5[r0] = r12;
            r0 = 8;
            r5[r0] = r10;
            r0 = 9;
            r5[r0] = r9;
            r0 = 10;
            r5[r0] = r6;
            r7 = r6;
          case 677:
            r6 = r5[11];
            if (!(r6 === r4)) { block = 691; continue; }
            r6 = r5[12];
            block = 801; continue;
          case 691:
            r3 = null;
            if (!r4) { block = 784; continue; }
            r15 = r11[6];
            r12 = r15.jsx;
            r9 = r11[3];
            r10 = r9.View;
            r9 = {style: null, children: null};
            r16 = r11[12];
            r16 = r16.caption;
            r9.style = r16;
            r15 = r15.jsx;
            r13 = r13[12];
            r13 = Reflect.apply(r14, r1, [r13]);
            r14 = r13.GenuiRichText;
            r13 = {content: null, size: 12};
            r13.content = r4;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r9.children = r13;
            r3 = Reflect.apply(r12, r1, [r10, r9]);
          case 784:
            r0 = 11;
            r5[r0] = r4;
            r0 = 12;
            r5[r0] = r3;
            r6 = r3;
          case 801:
            r3 = r5[13];
            if (!(r3 === r8)) { block = 831; continue; }
            r3 = r5[14];
            if (!(r3 === r7)) { block = 831; continue; }
            r3 = r5[15];
            if (!(r3 === r6)) { block = 831; continue; }
            r3 = r5[16];
            block = 926; continue;
          case 831:
            r4 = r11[6];
            r10 = r4.jsxs;
            r4 = r11[3];
            r9 = r4.View;
            r4 = {style: null, children: null};
            r11 = r11[12];
            r11 = r11.mediaWrap;
            r4.style = r11;
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r11[2] = r6;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 13;
            r5[r0] = r8;
            r0 = 14;
            r5[r0] = r7;
            r0 = 15;
            r5[r0] = r6;
            r0 = 16;
            r5[r0] = r4;
            r3 = r4;
          case 926:
            return r3;
        }
      }
    }, env);
  }

  // F13896 · GenuiImageGroup
  function make13896(env) {
    return H.capture(function GenuiImageGroup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r31 = H.scope(env);
            r11 = r9[0];
            r8 = r9[1];
            r7 = r8[9];
            r2 = void 0;
            r7 = Reflect.apply(r11, r2, [r7]);
            r7 = r7.c;
            r0 = 32;
            r10 = Reflect.apply(r7, r2, [r0]);
            r7 = arg1;
            r26 = r7.node;
            r7 = r8[10];
            r7 = Reflect.apply(r11, r2, [r7]);
            r7 = r7.useT;
            r25 = Reflect.apply(r7, r2, []);
            r31[0] = r25;
            r7 = r8[11];
            r7 = Reflect.apply(r11, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r27 = r7.colors;
            r31[1] = r27;
            r7 = r10[0];
            if (!(r7 === r27)) { block = 188; continue; }
            r12 = r10[1];
            r7 = r26.props;
            r7 = r7.items;
            if (!(r12 === r7)) { block = 188; continue; }
            r12 = r10[2];
            r7 = r26.props;
            r7 = r7.title;
            if (!(r12 === r7)) { block = 188; continue; }
            r7 = r10[3];
            if (!(r7 === r25)) { block = 188; continue; }
            r19 = r10[4];
            r14 = r10[5];
            r18 = r10[6];
            r17 = r10[7];
            r16 = r10[8];
            r15 = r10[9];
            r13 = r10[10];
            r12 = r10[11];
            r7 = r10[12];
            block = 739; continue;
          case 188:
            r20 = globalThis;
            r22 = H.globalValue("Symbol");
            r21 = r22.for;
            r20 = "react.early_return_sentinel";
            r34 = Reflect.apply(r21, r22, [r20]);
            r20 = r8[7];
            r20 = Reflect.apply(r11, r2, [r20]);
            r21 = r20.asArray;
            r20 = r26.props;
            r20 = r20.items;
            r21 = Reflect.apply(r21, r2, [r20]);
            r20 = r21.slice;
            r1 = 24;
            r0 = 0;
            r36 = Reflect.apply(r20, r21, [r0, r1]);
            r21 = r10[13];
            r20 = r26.props;
            r20 = r20.title;
            if (!(r21 === r20)) { block = 282; continue; }
            r37 = r10[14];
            block = 338; continue;
          case 282:
            r8 = r8[7];
            r8 = Reflect.apply(r11, r2, [r8]);
            r11 = r8.asString;
            r8 = r26.props;
            r8 = r8.title;
            r8 = Reflect.apply(r11, r2, [r8]);
            r11 = r26.props;
            r11 = r11.title;
            r1 = 13;
            r10[r1] = r11;
            r1 = 14;
            r10[r1] = r8;
            r37 = r8;
          case 338:
            r28 = r36.length;
            r24 = null;
            r23 = void 0;
            r22 = void 0;
            r21 = void 0;
            r20 = void 0;
            r3 = void 0;
            r4 = void 0;
            r11 = void 0;
            r8 = void 0;
            if (r28 === r0) { block = 604; continue; }
            r28 = r9[3];
            r29 = r28.View;
            r30 = r9[12];
            r32 = r30.mediaWrap;
            r33 = r10[15];
            if (!(r33 === r27)) { block = 409; continue; }
            r33 = r10[16];
            if (!(r33 === r37)) { block = 409; continue; }
            r33 = r10[17];
            block = 509; continue;
          case 409:
            r35 = null;
            if (!r37) { block = 485; continue; }
            r38 = r9[6];
            r40 = r38.jsx;
            r38 = r9[4];
            r39 = r38.default;
            r38 = {style: null, children: null};
            r42 = r30.groupTitle;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r43 = r27.text;
            r42.color = r43;
            r41[1] = r42;
            r38.style = r41;
            r38.children = r37;
            r35 = Reflect.apply(r40, r2, [r39, r38]);
          case 485:
            r1 = 15;
            r10[r1] = r27;
            r1 = 16;
            r10[r1] = r37;
            r1 = 17;
            r10[r1] = r35;
            r33 = r35;
          case 509:
            r28 = r28.ScrollView;
            r30 = r30.groupTrack;
            r35 = r10[18];
            if (!(r35 === r27)) { block = 543; continue; }
            r35 = r10[19];
            if (!(r35 === r25)) { block = 543; continue; }
            r35 = r10[20];
            block = 572; continue;
          case 543:
            r31 = make24672(r31);
            r1 = 18;
            r10[r1] = r27;
            r1 = 19;
            r10[r1] = r25;
            r1 = 20;
            r10[r1] = r31;
            r35 = r31;
          case 572:
            r31 = r36.map;
            r21 = Reflect.apply(r31, r36, [r35]);
            r3 = false;
            r4 = true;
            r24 = r34;
            r23 = r33;
            r22 = r32;
            r20 = r30;
            r11 = r29;
            r8 = r28;
          case 604:
            r10[r0] = r27;
            r27 = r26.props;
            r27 = r27.items;
            r0 = 1;
            r10[r0] = r27;
            r26 = r26.props;
            r26 = r26.title;
            r0 = 2;
            r10[r0] = r26;
            r0 = 3;
            r10[r0] = r25;
            r0 = 4;
            r10[r0] = r8;
            r0 = 5;
            r10[r0] = r11;
            r0 = 6;
            r10[r0] = r4;
            r0 = 7;
            r10[r0] = r3;
            r0 = 8;
            r10[r0] = r20;
            r0 = 9;
            r10[r0] = r21;
            r0 = 10;
            r10[r0] = r22;
            r0 = 11;
            r10[r0] = r23;
            r0 = 12;
            r10[r0] = r24;
            r7 = r24;
            r12 = r23;
            r13 = r22;
            r15 = r21;
            r16 = r20;
            r17 = r3;
            r18 = r4;
            r14 = r11;
            r19 = r8;
          case 739:
            r8 = globalThis;
            r20 = H.globalValue("Symbol");
            r11 = r20.for;
            r8 = "react.early_return_sentinel";
            r8 = Reflect.apply(r11, r20, [r8]);
            if (!(r7 === r8)) { block = 1021; continue; }
            r8 = r10[21];
            if (!(r8 === r19)) { block = 816; continue; }
            r8 = r10[22];
            if (!(r8 === r18)) { block = 816; continue; }
            r8 = r10[23];
            if (!(r8 === r17)) { block = 816; continue; }
            r8 = r10[24];
            if (!(r8 === r16)) { block = 816; continue; }
            r8 = r10[25];
            if (!(r8 === r15)) { block = 816; continue; }
            r11 = r10[26];
            block = 902; continue;
          case 816:
            r8 = r9[6];
            r20 = r8.jsx;
            r8 = {horizontal: null, showsHorizontalScrollIndicator: null, contentContainerStyle: null, children: null};
            r8.horizontal = r18;
            r8.showsHorizontalScrollIndicator = r17;
            r8.contentContainerStyle = r16;
            r8.children = r15;
            r8 = Reflect.apply(r20, r2, [r19, r8]);
            r0 = 21;
            r10[r0] = r19;
            r0 = 22;
            r10[r0] = r18;
            r0 = 23;
            r10[r0] = r17;
            r0 = 24;
            r10[r0] = r16;
            r0 = 25;
            r10[r0] = r15;
            r0 = 26;
            r10[r0] = r8;
            r11 = r8;
          case 902:
            r8 = r10[27];
            if (!(r8 === r14)) { block = 940; continue; }
            r8 = r10[28];
            if (!(r8 === r13)) { block = 940; continue; }
            r8 = r10[29];
            if (!(r8 === r12)) { block = 940; continue; }
            r8 = r10[30];
            if (!(r8 === r11)) { block = 940; continue; }
            r8 = r10[31];
            block = 1019; continue;
          case 940:
            r9 = r9[6];
            r15 = r9.jsxs;
            r9 = {style: null, children: null};
            r9.style = r13;
            r16 = [];
            r16[0] = r12;
            r16[1] = r11;
            r9.children = r16;
            r9 = Reflect.apply(r15, r2, [r14, r9]);
            r0 = 27;
            r10[r0] = r14;
            r0 = 28;
            r10[r0] = r13;
            r0 = 29;
            r10[r0] = r12;
            r0 = 30;
            r10[r0] = r11;
            r0 = 31;
            r10[r0] = r9;
            r8 = r9;
          case 1019:
            return r8;
          case 1021:
            return r7;
        }
      }
    }, env);
  }

  // F13897 · GenuiCompare
  function make13897(env) {
    return H.capture(function GenuiCompare(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r17 = H.scope(env);
            r13 = r15[0];
            r5 = r15[1];
            r3 = r5[9];
            r1 = void 0;
            r3 = Reflect.apply(r13, r1, [r3]);
            r3 = r3.c;
            r0 = 19;
            r7 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r9 = r3.node;
            r3 = r5[10];
            r3 = Reflect.apply(r13, r1, [r3]);
            r3 = r3.useT;
            r8 = Reflect.apply(r3, r1, []);
            r17[0] = r8;
            r3 = r5[11];
            r3 = Reflect.apply(r13, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r10 = r3.colors;
            r17[1] = r10;
            r3 = r7[0];
            if (!(r3 === r10)) { block = 216; continue; }
            r4 = r7[1];
            r3 = r9.props;
            r3 = r3.after;
            if (!(r4 === r3)) { block = 216; continue; }
            r4 = r7[2];
            r3 = r9.props;
            r3 = r3.before;
            if (!(r4 === r3)) { block = 216; continue; }
            r4 = r7[3];
            r3 = r9.props;
            r3 = r3.height;
            if (!(r4 === r3)) { block = 216; continue; }
            r4 = r7[4];
            r3 = r9.props;
            r3 = r3.mode;
            if (!(r4 === r3)) { block = 216; continue; }
            r4 = r7[5];
            r3 = r9.props;
            r3 = r3.title;
            if (!(r4 === r3)) { block = 216; continue; }
            r3 = r7[6];
            if (!(r3 === r8)) { block = 216; continue; }
            r4 = r7[7];
            r3 = r7[8];
            block = 1345; continue;
          case 216:
            r19 = globalThis;
            r12 = H.globalValue("Symbol");
            r11 = r12.for;
            r6 = "react.early_return_sentinel";
            r6 = Reflect.apply(r11, r12, [r6]);
            r11 = r9.props;
            r18 = r11.before;
            r11 = null;
            if (!(r18 == r11)) { block = 259; continue; }
            r18 = {};
          case 259:
            r12 = r9.props;
            r14 = r12.after;
            if (!(r14 == r11)) { block = 276; continue; }
            r14 = {};
          case 276:
            r16 = r7[9];
            r12 = r9.props;
            r12 = r12.title;
            if (!(r16 === r12)) { block = 300; continue; }
            r12 = r7[10];
            block = 356; continue;
          case 300:
            r16 = r5[7];
            r16 = Reflect.apply(r13, r1, [r16]);
            r20 = r16.asString;
            r16 = r9.props;
            r16 = r16.title;
            r16 = Reflect.apply(r20, r1, [r16]);
            r20 = r9.props;
            r20 = r20.title;
            r0 = 9;
            r7[r0] = r20;
            r0 = 10;
            r7[r0] = r16;
            r12 = r16;
          case 356:
            r16 = r5[7];
            r16 = Reflect.apply(r13, r1, [r16]);
            r20 = r16.asString;
            r16 = r9.props;
            r16 = r16.mode;
            r21 = Reflect.apply(r20, r1, [r16]);
            r2 = r21 == r11;
            r16 = void 0;
            if (r2) { block = 403; continue; }
            r20 = r21.toLowerCase;
            r16 = Reflect.apply(r20, r21, []);
          case 403:
            r21 = r7[11];
            r20 = r9.props;
            r20 = r20.height;
            if (!(r21 === r20)) { block = 427; continue; }
            r23 = r7[12];
            block = 494; continue;
          case 427:
            r20 = r5[7];
            r20 = Reflect.apply(r13, r1, [r20]);
            r21 = r20.asNumber;
            r20 = r9.props;
            r20 = r20.height;
            r20 = Reflect.apply(r21, r1, [r20]);
            if (!(r20 == r11)) { block = 467; continue; }
            r20 = 260;
          case 467:
            r21 = r9.props;
            r21 = r21.height;
            r0 = 11;
            r7[r0] = r21;
            r0 = 12;
            r7[r0] = r20;
            r23 = r20;
          case 494:
            r21 = H.globalValue("Math");
            r20 = r21.max;
            r22 = H.globalValue("Math");
            r19 = r22.min;
            r0 = 640;
            r19 = Reflect.apply(r19, r22, [r0, r23]);
            r0 = 120;
            r20 = Reflect.apply(r20, r21, [r0, r19]);
            r17[2] = r20;
            r19 = r5[7];
            r19 = Reflect.apply(r13, r1, [r19]);
            r21 = r19.asString;
            r19 = r18.src;
            r22 = Reflect.apply(r21, r1, [r19]);
            if (!(r22 == r11)) { block = 574; continue; }
            r22 = "";
          case 574:
            r19 = r5[7];
            r19 = Reflect.apply(r13, r1, [r19]);
            r21 = r19.asString;
            r19 = r14.src;
            r21 = Reflect.apply(r21, r1, [r19]);
            if (!(r21 == r11)) { block = 607; continue; }
            r21 = "";
          case 607:
            r19 = r5[7];
            r19 = Reflect.apply(r13, r1, [r19]);
            r19 = r19.asString;
            r18 = r18.label;
            r19 = Reflect.apply(r19, r1, [r18]);
            if (!(r19 == r11)) { block = 644; continue; }
            r18 = "genui.compareBefore";
            r19 = Reflect.apply(r8, r1, [r18]);
          case 644:
            r18 = r5[7];
            r18 = Reflect.apply(r13, r1, [r18]);
            r18 = r18.asString;
            r14 = r14.label;
            r18 = Reflect.apply(r18, r1, [r14]);
            if (!(r18 == r11)) { block = 681; continue; }
            r14 = "genui.compareAfter";
            r18 = Reflect.apply(r8, r1, [r14]);
          case 681:
            r14 = {key: "before", label: null, src: null};
            r14.label = r19;
            r14.src = r22;
            r24 = [];
            r24[0] = r14;
            r14 = {key: "after", label: null, src: null};
            r14.label = r18;
            r14.src = r21;
            r24[1] = r14;
            r14 = "slider";
            if (!(r16 === r14)) { block = 786; continue; }
            r14 = r5[8];
            r14 = Reflect.apply(r13, r1, [r14]);
            r14 = r14.isRenderableImageUrl;
            r14 = Reflect.apply(r14, r1, [r22]);
            if (!r14) { block = 786; continue; }
            r5 = r5[8];
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.isRenderableImageUrl;
            r5 = Reflect.apply(r5, r1, [r21]);
            if (r5) { block = 992; continue; }
          case 786:
            r5 = r7[16];
            if (!(r5 === r10)) { block = 808; continue; }
            r5 = r7[17];
            if (!(r5 === r12)) { block = 808; continue; }
            r23 = r7[18];
            block = 912; continue;
          case 808:
            r5 = null;
            if (!r12) { block = 888; continue; }
            r13 = r15[6];
            r16 = r13.jsx;
            r13 = r15[4];
            r14 = r13.default;
            r13 = {style: null, children: null};
            r25 = r15[12];
            r26 = r25.groupTitle;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r10.text;
            r26.color = r27;
            r25[1] = r26;
            r13.style = r25;
            r13.children = r12;
            r5 = Reflect.apply(r16, r1, [r14, r13]);
          case 888:
            r0 = 16;
            r7[r0] = r10;
            r0 = 17;
            r7[r0] = r12;
            r0 = 18;
            r7[r0] = r5;
            r23 = r5;
          case 912:
            r5 = r15[6];
            r14 = r5.jsxs;
            r5 = r15[3];
            r13 = r5.View;
            r5 = {style: null, children: null};
            r16 = r15[12];
            r16 = r16.mediaWrap;
            r5.style = r16;
            r16 = [];
            r16[0] = r23;
            r23 = r24.map;
            r17 = make24673(r17);
            r17 = Reflect.apply(r23, r24, [r17]);
            r16[1] = r17;
            r5.children = r16;
            r5 = Reflect.apply(r14, r1, [r13, r5]);
            block = 1225; continue;
          case 992:
            r13 = r7[13];
            if (!(r13 === r10)) { block = 1014; continue; }
            r13 = r7[14];
            if (!(r13 === r12)) { block = 1014; continue; }
            r17 = r7[15];
            block = 1118; continue;
          case 1014:
            r11 = null;
            if (!r12) { block = 1094; continue; }
            r13 = r15[6];
            r16 = r13.jsx;
            r13 = r15[4];
            r14 = r13.default;
            r13 = {style: null, children: null};
            r23 = r15[12];
            r24 = r23.groupTitle;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r10.text;
            r24.color = r25;
            r23[1] = r24;
            r13.style = r23;
            r13.children = r12;
            r11 = Reflect.apply(r16, r1, [r14, r13]);
          case 1094:
            r0 = 13;
            r7[r0] = r10;
            r0 = 14;
            r7[r0] = r12;
            r0 = 15;
            r7[r0] = r11;
            r17 = r11;
          case 1118:
            r16 = r15[6];
            r13 = r16.jsxs;
            r11 = r15[3];
            r12 = r11.View;
            r11 = {style: null, children: null};
            r14 = r15[12];
            r14 = r14.mediaWrap;
            r11.style = r14;
            r14 = [];
            r14[0] = r17;
            r17 = r16.jsx;
            r16 = r15[8];
            r15 = {beforeSrc: null, afterSrc: null, height: null, beforeLabel: null, afterLabel: null};
            r15.beforeSrc = r22;
            r15.afterSrc = r21;
            r15.height = r20;
            r15.beforeLabel = r19;
            r15.afterLabel = r18;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r14[1] = r15;
            r11.children = r14;
            r6 = Reflect.apply(r13, r1, [r12, r11]);
            r5 = void 0;
          case 1225:
            r0 = 0;
            r7[r0] = r10;
            r10 = r9.props;
            r10 = r10.after;
            r0 = 1;
            r7[r0] = r10;
            r10 = r9.props;
            r10 = r10.before;
            r0 = 2;
            r7[r0] = r10;
            r10 = r9.props;
            r10 = r10.height;
            r0 = 3;
            r7[r0] = r10;
            r10 = r9.props;
            r10 = r10.mode;
            r0 = 4;
            r7[r0] = r10;
            r9 = r9.props;
            r9 = r9.title;
            r0 = 5;
            r7[r0] = r9;
            r0 = 6;
            r7[r0] = r8;
            r0 = 7;
            r7[r0] = r5;
            r0 = 8;
            r7[r0] = r6;
            r3 = r6;
            r4 = r5;
          case 1345:
            r5 = globalThis;
            r7 = H.globalValue("Symbol");
            r6 = r7.for;
            r5 = "react.early_return_sentinel";
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!(r3 === r5)) { block = 1375; continue; }
            return r4;
          case 1375:
            return r3;
        }
      }
    }, env);
  }

  // F13898 · CompareSlider
  function make13898(env) {
    return H.capture(function CompareSlider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      r11 = env;
      r8 = H.scope(null);
      r5 = arg1;
      r21 = r5.beforeSrc;
      r20 = r5.afterSrc;
      r22 = r5.height;
      r25 = r5.beforeLabel;
      r24 = r5.afterLabel;
      r2 = void 0;
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r8[3] = r2;
      r8[4] = r2;
      r8[5] = r2;
      r8[6] = r2;
      r6 = r11[0];
      r5 = r11[1];
      r7 = r5[11];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r2, []);
      r17 = r7.colors;
      r5 = r5[13];
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.useSettledMeasured;
      r1 = 0;
      r5 = Reflect.apply(r5, r2, [r1]);
      r8[0] = r5;
      r23 = r5.value;
      r5 = r11[2];
      r6 = r5.useState;
      r0 = 0.5;
      r7 = Reflect.apply(r6, r2, [r0]);
      r9 = r7;
      r6 = H.begin(r9);
      r7 = r9;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r10 = r6;
      r3 = r10 === r2;
      r16 = void 0;
      if (!(r3)) {
        r16 = r7;
      }
      r7 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r4 = r10 === r2;
        r7 = void 0;
        r3 = r4;
        if (!(r4)) {
          r7 = r9;
          r3 = r4;
        }
      }
      r8[1] = r7;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r2, [r1]);
      r8[2] = r6;
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r2, [r0]);
      r8[3] = r6;
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r2, [r0]);
      r8[4] = r6;
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r2, [r1]);
      r8[5] = r6;
      r6 = r5.useRef;
      r12 = r11[3];
      r9 = r12.PanResponder;
      r7 = r9.create;
      r5 = {onStartShouldSetPanResponder: null, onMoveShouldSetPanResponder: null, onPanResponderGrant: null, onPanResponderMove: null};
      r10 = make24674(r2);
      r5.onStartShouldSetPanResponder = r10;
      r10 = make24675(r2);
      r5.onMoveShouldSetPanResponder = r10;
      r10 = make24676(r8);
      r5.onPanResponderGrant = r10;
      r10 = make24677(r8);
      r5.onPanResponderMove = r10;
      r5 = Reflect.apply(r7, r9, [r5]);
      r5 = Reflect.apply(r6, r2, [r5]);
      r9 = r5.current;
      r5 = make24678(r8);
      r8[6] = r5;
      r18 = r23 * r16;
      r13 = r11[6];
      r7 = r13.jsxs;
      r6 = r12.View;
      r5 = {style: null, onLayout: null};
      r15 = r11[12];
      r14 = r15.sliderFrame;
      r10 = [];
      r10[0] = r14;
      r14 = {height: null, borderColor: null};
      r14.height = r22;
      r19 = r17.border;
      r14.borderColor = r19;
      r10[1] = r14;
      r5.style = r10;
      r10 = make24679(r8);
      r5.onLayout = r10;
      r27 = r9.panHandlers;
      r28 = r5;
      r9 = H.spread(r28, r27);
      r10 = globalThis;
      r9 = H.globalValue("HermesInternal");
      r19 = r9.concat;
      r14 = " / ";
      r9 = "";
      r9 = Reflect.apply(r19, r9, [r25, r14, r24]);
      H.own(r5, "accessibilityLabel", r9);
      r9 = "adjustable";
      H.own(r5, "accessibilityRole", r9);
      r9 = {min: 0, max: 100, now: null};
      r14 = H.globalValue("Math");
      r10 = r14.round;
      r0 = 100;
      r0 = r16 * r0;
      r10 = Reflect.apply(r10, r14, [r0]);
      r9.now = r10;
      H.own(r5, "accessibilityValue", r9);
      r9 = [];
      r10 = {name: "increment"};
      r9[0] = r10;
      r10 = {name: "decrement"};
      r9[1] = r10;
      H.own(r5, "accessibilityActions", r9);
      r8 = make24680(r8);
      H.own(r5, "onAccessibilityAction", r8);
      r10 = r13.jsx;
      r9 = r12.View;
      r8 = {style: null, children: null};
      r14 = r12.StyleSheet;
      r14 = r14.absoluteFill;
      r8.style = r14;
      r19 = r13.jsx;
      r16 = r11[5];
      r14 = r16.default;
      r11 = {uri: null, style: null, containerStyle: null};
      r11.uri = r20;
      r24 = r15.sliderImage;
      r20 = [];
      r20[0] = r24;
      r24 = {height: null};
      r24.height = r22;
      r20[1] = r24;
      r11.style = r20;
      r20 = r15.sliderLayer;
      r11.containerStyle = r20;
      r11 = Reflect.apply(r19, r2, [r14, r11]);
      r8.children = r11;
      r9 = Reflect.apply(r10, r2, [r9, r8]);
      r8 = [];
      r8[0] = r9;
      r11 = r13.jsx;
      r10 = r12.View;
      r9 = {style: null, children: null};
      r19 = r15.sliderClip;
      r14 = [];
      r14[0] = r19;
      r19 = {width: null};
      r19.width = r18;
      r14[1] = r19;
      r9.style = r14;
      r3 = r23 > r1;
      r14 = null;
      if (r3) {
        r20 = r13.jsx;
        r19 = r16.default;
        r16 = {uri: null, style: null, containerStyle: null};
        r16.uri = r21;
        r21 = {width: null, height: null};
        r21.width = r23;
        r21.height = r22;
        r16.style = r21;
        r21 = r15.sliderLayer;
        r16.containerStyle = r21;
        r14 = Reflect.apply(r20, r2, [r19, r16]);
      }
      r9.children = r14;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r8[1] = r9;
      r11 = r13.jsx;
      r10 = r12.View;
      r9 = {pointerEvents: "none", style: null, children: null};
      r16 = r15.sliderSeam;
      r14 = [];
      r14[0] = r16;
      r16 = {left: null, backgroundColor: null};
      r1 = 1;
      r1 = r18 - r1;
      r16.left = r1;
      r18 = r17.white;
      r16.backgroundColor = r18;
      r14[1] = r16;
      r9.style = r14;
      r14 = r13.jsx;
      r13 = r12.View;
      r12 = {style: null};
      r16 = r15.sliderKnob;
      r15 = [];
      r15[0] = r16;
      r16 = {borderColor: null, backgroundColor: null};
      r18 = r17.white;
      r16.borderColor = r18;
      r17 = r17.primary;
      r16.backgroundColor = r17;
      r15[1] = r16;
      r12.style = r15;
      r12 = Reflect.apply(r14, r2, [r13, r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r8[2] = r9;
      H.own(r5, "children", r8);
      r5 = Reflect.apply(r7, r2, [r6, r5]);
      return r5;
    }, env);
  }

  // F13899 · GenuiMediaCard
  function make13899(env) {
    return H.capture(function GenuiMediaCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r19 = H.scope(env);
            r8 = arg1;
            r6 = r4[0];
            r3 = r4[1];
            r5 = r3[9];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 26;
            r5 = Reflect.apply(r5, r1, [r0]);
            r11 = r8.src;
            r19[0] = r11;
            r7 = r8.kindLabel;
            r15 = r8.reason;
            r8 = r3[14];
            r8 = Reflect.apply(r6, r1, [r8]);
            r8 = r8.useAttachmentScope;
            r12 = Reflect.apply(r8, r1, []);
            r19[1] = r12;
            r8 = r3[11];
            r8 = Reflect.apply(r6, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r14 = r8.colors;
            r3 = r3[10];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.useT;
            r10 = Reflect.apply(r3, r1, []);
            r3 = r5[0];
            if (!(r3 === r11)) { block = 140; continue; }
            r13 = r5[1];
            block = 189; continue;
          case 140:
            r2 = !r11;
            r3 = !r2;
            if (!r3) { block = 173; continue; }
            r8 = new RegExp("^https?:\\/\\/", "i");
            r6 = r8.test;
            r3 = Reflect.apply(r6, r8, [r11]);
          case 173:
            r0 = 0;
            r5[r0] = r11;
            r0 = 1;
            r5[r0] = r3;
            r13 = r3;
          case 189:
            r6 = r5[2];
            r3 = r14.border;
            if (!(r6 === r3)) { block = 222; continue; }
            r6 = r5[3];
            r3 = r14.sunkenBg;
            if (!(r6 === r3)) { block = 222; continue; }
            r9 = r5[4];
            block = 304; continue;
          case 222:
            r3 = r4[12];
            r6 = r3.mediaCard;
            r3 = [];
            r3[0] = r6;
            r6 = {borderColor: null, backgroundColor: null};
            r8 = r14.border;
            r6.borderColor = r8;
            r8 = r14.sunkenBg;
            r6.backgroundColor = r8;
            r3[1] = r6;
            r6 = r14.border;
            r0 = 2;
            r5[r0] = r6;
            r6 = r14.sunkenBg;
            r0 = 3;
            r5[r0] = r6;
            r0 = 4;
            r5[r0] = r3;
            r9 = r3;
          case 304:
            r6 = r5[5];
            r3 = r14.text;
            if (!(r6 === r3)) { block = 323; continue; }
            r6 = r5[6];
            block = 382; continue;
          case 323:
            r3 = r4[12];
            r8 = r3.mediaCardKind;
            r3 = [];
            r3[0] = r8;
            r8 = {color: null};
            r16 = r14.text;
            r8.color = r16;
            r3[1] = r8;
            r8 = r14.text;
            r0 = 5;
            r5[r0] = r8;
            r0 = 6;
            r5[r0] = r3;
            r6 = r3;
          case 382:
            r3 = r5[7];
            if (!(r3 === r7)) { block = 404; continue; }
            r3 = r5[8];
            if (!(r3 === r6)) { block = 404; continue; }
            r8 = r5[9];
            block = 466; continue;
          case 404:
            r3 = r4[6];
            r17 = r3.jsx;
            r3 = r4[4];
            r16 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r7;
            r3 = Reflect.apply(r17, r1, [r16, r3]);
            r0 = 7;
            r5[r0] = r7;
            r0 = 8;
            r5[r0] = r6;
            r0 = 9;
            r5[r0] = r3;
            r8 = r3;
          case 466:
            r6 = r5[10];
            r3 = r14.textSecondary;
            if (!(r6 === r3)) { block = 485; continue; }
            r6 = r5[11];
            block = 544; continue;
          case 485:
            r3 = r4[12];
            r7 = r3.mediaCardReason;
            r3 = [];
            r3[0] = r7;
            r7 = {color: null};
            r16 = r14.textSecondary;
            r7.color = r16;
            r3[1] = r7;
            r7 = r14.textSecondary;
            r0 = 10;
            r5[r0] = r7;
            r0 = 11;
            r5[r0] = r3;
            r6 = r3;
          case 544:
            r3 = r5[12];
            if (!(r3 === r15)) { block = 566; continue; }
            r3 = r5[13];
            if (!(r3 === r6)) { block = 566; continue; }
            r7 = r5[14];
            block = 628; continue;
          case 566:
            r3 = r4[6];
            r17 = r3.jsx;
            r3 = r4[4];
            r16 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r15;
            r3 = Reflect.apply(r17, r1, [r16, r3]);
            r0 = 12;
            r5[r0] = r15;
            r0 = 13;
            r5[r0] = r6;
            r0 = 14;
            r5[r0] = r3;
            r7 = r3;
          case 628:
            r6 = r5[15];
            r3 = r14.accent;
            if (!(r6 === r3)) { block = 682; continue; }
            r3 = r5[16];
            if (!(r3 === r13)) { block = 682; continue; }
            r3 = r5[17];
            if (!(r3 === r12)) { block = 682; continue; }
            r3 = r5[18];
            if (!(r3 === r11)) { block = 682; continue; }
            r3 = r5[19];
            if (!(r3 === r10)) { block = 682; continue; }
            r6 = r5[20];
            block = 867; continue;
          case 682:
            r3 = null;
            if (!r13) { block = 817; continue; }
            r18 = r4[6];
            r17 = r18.jsx;
            r15 = r4[3];
            r16 = r15.Pressable;
            r15 = {onPress: null, accessibilityRole: "link", children: null};
            r19 = make24681(r19);
            r15.onPress = r19;
            r20 = r18.jsx;
            r18 = r4[4];
            r19 = r18.default;
            r18 = {style: null, children: null};
            r21 = r4[12];
            r22 = r21.mediaCardAction;
            r21 = [];
            r21[0] = r22;
            r22 = {color: null};
            r23 = r14.accent;
            r22.color = r23;
            r21[1] = r22;
            r18.style = r21;
            r21 = "genui.openInBrowser";
            r21 = Reflect.apply(r10, r1, [r21]);
            r18.children = r21;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r15.children = r18;
            r3 = Reflect.apply(r17, r1, [r16, r15]);
          case 817:
            r14 = r14.accent;
            r0 = 15;
            r5[r0] = r14;
            r0 = 16;
            r5[r0] = r13;
            r0 = 17;
            r5[r0] = r12;
            r0 = 18;
            r5[r0] = r11;
            r0 = 19;
            r5[r0] = r10;
            r0 = 20;
            r5[r0] = r3;
            r6 = r3;
          case 867:
            r3 = r5[21];
            if (!(r3 === r9)) { block = 905; continue; }
            r3 = r5[22];
            if (!(r3 === r8)) { block = 905; continue; }
            r3 = r5[23];
            if (!(r3 === r7)) { block = 905; continue; }
            r3 = r5[24];
            if (!(r3 === r6)) { block = 905; continue; }
            r3 = r5[25];
            block = 997; continue;
          case 905:
            r10 = r4[6];
            r11 = r10.jsxs;
            r4 = r4[3];
            r10 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r9;
            r12 = [];
            r12[0] = r8;
            r12[1] = r7;
            r12[2] = r6;
            r4.children = r12;
            r4 = Reflect.apply(r11, r1, [r10, r4]);
            r0 = 21;
            r5[r0] = r9;
            r0 = 22;
            r5[r0] = r8;
            r0 = 23;
            r5[r0] = r7;
            r0 = 24;
            r5[r0] = r6;
            r0 = 25;
            r5[r0] = r4;
            r3 = r4;
          case 997:
            return r3;
        }
      }
    }, env);
  }

  // F13900 · GenuiAudio
  function make13900(env) {
    return H.capture(function GenuiAudio(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = r8[0];
            r4 = r8[1];
            r3 = r4[9];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.c;
            r0 = 12;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r6 = r3.node;
            r3 = r4[10];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.useT;
            r9 = Reflect.apply(r3, r1, []);
            r3 = r4[7];
            r3 = Reflect.apply(r7, r1, [r3]);
            r10 = r3.asString;
            r3 = r6.props;
            r3 = r3.src;
            r13 = Reflect.apply(r10, r1, [r3]);
            r2 = !r13;
            r3 = !r2;
            if (!r3) { block = 133; continue; }
            r12 = new RegExp("^https?:\\/\\/", "i");
            r11 = r12.test;
            r10 = r13.trim;
            r10 = Reflect.apply(r10, r13, []);
            r3 = Reflect.apply(r11, r12, [r10]);
          case 133:
            if (r3) { block = 459; continue; }
            r10 = r5[2];
            r3 = r6.props;
            r3 = r3.src;
            if (!(r10 === r3)) { block = 164; continue; }
            r12 = r5[3];
            block = 222; continue;
          case 164:
            r3 = r4[7];
            r3 = Reflect.apply(r7, r1, [r3]);
            r10 = r3.asString;
            r3 = r6.props;
            r3 = r3.src;
            r3 = Reflect.apply(r10, r1, [r3]);
            r10 = r6.props;
            r10 = r10.src;
            r0 = 2;
            r5[r0] = r10;
            r0 = 3;
            r5[r0] = r3;
            r12 = r3;
          case 222:
            r10 = r5[4];
            r3 = r6.props;
            r3 = r3.alt;
            if (!(r10 === r3)) { block = 247; continue; }
            r11 = r5[5];
            block = 315; continue;
          case 247:
            r3 = r4[7];
            r3 = Reflect.apply(r7, r1, [r3]);
            r10 = r3.asString;
            r3 = r6.props;
            r3 = r3.alt;
            r3 = Reflect.apply(r10, r1, [r3]);
            r2 = null;
            if (!(r3 == r2)) { block = 287; continue; }
            r3 = "audio";
          case 287:
            r10 = r6.props;
            r10 = r10.alt;
            r0 = 4;
            r5[r0] = r10;
            r0 = 5;
            r5[r0] = r3;
            r11 = r3;
          case 315:
            r3 = r5[6];
            if (!(r3 === r9)) { block = 329; continue; }
            r10 = r5[7];
            block = 355; continue;
          case 329:
            r3 = "genui.audioUnsupported";
            r3 = Reflect.apply(r9, r1, [r3]);
            r0 = 6;
            r5[r0] = r9;
            r0 = 7;
            r5[r0] = r3;
            r10 = r3;
          case 355:
            r3 = r5[8];
            if (!(r3 === r12)) { block = 385; continue; }
            r3 = r5[9];
            if (!(r3 === r11)) { block = 385; continue; }
            r3 = r5[10];
            if (!(r3 === r10)) { block = 385; continue; }
            r3 = r5[11];
            block = 457; continue;
          case 385:
            r9 = r8[6];
            r14 = r9.jsx;
            r13 = r8[9];
            r9 = {src: null, kindLabel: null, reason: null};
            r9.src = r12;
            r9.kindLabel = r11;
            r9.reason = r10;
            r9 = Reflect.apply(r14, r1, [r13, r9]);
            r0 = 8;
            r5[r0] = r12;
            r0 = 9;
            r5[r0] = r11;
            r0 = 10;
            r5[r0] = r10;
            r0 = 11;
            r5[r0] = r9;
            r3 = r9;
          case 457:
            return r3;
          case 459:
            r3 = r5[0];
            if (!(r3 === r6)) { block = 473; continue; }
            r3 = r5[1];
            block = 529; continue;
          case 473:
            r8 = r8[6];
            r8 = r8.jsx;
            r4 = r4[16];
            r4 = Reflect.apply(r7, r1, [r4]);
            r7 = r4.GenuiAudioInline;
            r4 = {node: null};
            r4.node = r6;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r4;
            r3 = r4;
          case 529:
            return r3;
        }
      }
    }, env);
  }

  // F13901 · GenuiVideo
  function make13901(env) {
    return H.capture(function GenuiVideo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = r8[0];
            r4 = r8[1];
            r3 = r4[9];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.c;
            r0 = 12;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r6 = r3.node;
            r3 = r4[10];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.useT;
            r9 = Reflect.apply(r3, r1, []);
            r3 = r4[7];
            r3 = Reflect.apply(r7, r1, [r3]);
            r10 = r3.asString;
            r3 = r6.props;
            r3 = r3.src;
            r13 = Reflect.apply(r10, r1, [r3]);
            r2 = !r13;
            r3 = !r2;
            if (!r3) { block = 133; continue; }
            r12 = new RegExp("^https?:\\/\\/", "i");
            r11 = r12.test;
            r10 = r13.trim;
            r10 = Reflect.apply(r10, r13, []);
            r3 = Reflect.apply(r11, r12, [r10]);
          case 133:
            if (r3) { block = 459; continue; }
            r10 = r5[2];
            r3 = r6.props;
            r3 = r3.src;
            if (!(r10 === r3)) { block = 164; continue; }
            r12 = r5[3];
            block = 222; continue;
          case 164:
            r3 = r4[7];
            r3 = Reflect.apply(r7, r1, [r3]);
            r10 = r3.asString;
            r3 = r6.props;
            r3 = r3.src;
            r3 = Reflect.apply(r10, r1, [r3]);
            r10 = r6.props;
            r10 = r10.src;
            r0 = 2;
            r5[r0] = r10;
            r0 = 3;
            r5[r0] = r3;
            r12 = r3;
          case 222:
            r10 = r5[4];
            r3 = r6.props;
            r3 = r3.alt;
            if (!(r10 === r3)) { block = 247; continue; }
            r11 = r5[5];
            block = 315; continue;
          case 247:
            r3 = r4[7];
            r3 = Reflect.apply(r7, r1, [r3]);
            r10 = r3.asString;
            r3 = r6.props;
            r3 = r3.alt;
            r3 = Reflect.apply(r10, r1, [r3]);
            r2 = null;
            if (!(r3 == r2)) { block = 287; continue; }
            r3 = "video";
          case 287:
            r10 = r6.props;
            r10 = r10.alt;
            r0 = 4;
            r5[r0] = r10;
            r0 = 5;
            r5[r0] = r3;
            r11 = r3;
          case 315:
            r3 = r5[6];
            if (!(r3 === r9)) { block = 329; continue; }
            r10 = r5[7];
            block = 355; continue;
          case 329:
            r3 = "genui.videoUnsupported";
            r3 = Reflect.apply(r9, r1, [r3]);
            r0 = 6;
            r5[r0] = r9;
            r0 = 7;
            r5[r0] = r3;
            r10 = r3;
          case 355:
            r3 = r5[8];
            if (!(r3 === r12)) { block = 385; continue; }
            r3 = r5[9];
            if (!(r3 === r11)) { block = 385; continue; }
            r3 = r5[10];
            if (!(r3 === r10)) { block = 385; continue; }
            r3 = r5[11];
            block = 457; continue;
          case 385:
            r9 = r8[6];
            r14 = r9.jsx;
            r13 = r8[9];
            r9 = {src: null, kindLabel: null, reason: null};
            r9.src = r12;
            r9.kindLabel = r11;
            r9.reason = r10;
            r9 = Reflect.apply(r14, r1, [r13, r9]);
            r0 = 8;
            r5[r0] = r12;
            r0 = 9;
            r5[r0] = r11;
            r0 = 10;
            r5[r0] = r10;
            r0 = 11;
            r5[r0] = r9;
            r3 = r9;
          case 457:
            return r3;
          case 459:
            r3 = r5[0];
            if (!(r3 === r6)) { block = 473; continue; }
            r3 = r5[1];
            block = 529; continue;
          case 473:
            r8 = r8[6];
            r8 = r8.jsx;
            r4 = r4[16];
            r4 = Reflect.apply(r7, r1, [r4]);
            r7 = r4.GenuiVideoInline;
            r4 = {node: null};
            r4.node = r6;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r4;
            r3 = r4;
          case 529:
            return r3;
        }
      }
    }, env);
  }

  // F13902 · countSvgElements
  function make13902(env) {
    return H.capture(function countSvgElements(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r6 = r8.indexOf;
            r7 = "<";
            r6 = Reflect.apply(r6, r8, [r7]);
            r0 = 0;
            r4 = -1;
            r1 = 1;
            r3 = 0;
            if (r6 === r4) { block = 79; continue; }
          case 39:
            r2 = r0 + r1;
            r5 = r9[7];
            r10 = r6;
            if (r2 > r5) { block = 81; continue; }
            r11 = r8.indexOf;
            r10 = r10 + r1;
            r6 = Reflect.apply(r11, r8, [r7, r10]);
            r0 = r2;
            r3 = r0;
            if (!(r6 === r4)) { block = 39; continue; }
          case 79:
            return r3;
          case 81:
            return r2;
        }
      }
    }, env);
  }

  // F13903 · GenuiSvg
  function make13903(env) {
    return H.capture(function GenuiSvg(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r22 = r15[0];
            r21 = r15[1];
            r8 = r21[9];
            r6 = void 0;
            r8 = Reflect.apply(r22, r6, [r8]);
            r8 = r8.c;
            r1 = 24;
            r10 = Reflect.apply(r8, r6, [r1]);
            r8 = arg1;
            r12 = r8.node;
            r8 = r21[10];
            r8 = Reflect.apply(r22, r6, [r8]);
            r8 = r8.useT;
            r9 = Reflect.apply(r8, r6, []);
            r8 = r21[11];
            r8 = Reflect.apply(r22, r6, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r6, []);
            r16 = r8.colors;
            r11 = r10[0];
            r8 = r12.props;
            r8 = r8.code;
            if (!(r11 === r8)) { block = 108; continue; }
            r17 = r10[1];
            block = 173; continue;
          case 108:
            r8 = r21[7];
            r8 = Reflect.apply(r22, r6, [r8]);
            r11 = r8.asString;
            r8 = r12.props;
            r8 = r8.code;
            r8 = Reflect.apply(r11, r6, [r8]);
            r7 = null;
            if (!(r8 == r7)) { block = 147; continue; }
            r8 = "";
          case 147:
            r11 = r12.props;
            r11 = r11.code;
            r1 = 0;
            r10[r1] = r11;
            r1 = 1;
            r10[r1] = r8;
            r17 = r8;
          case 173:
            r11 = r10[2];
            r8 = r12.props;
            r8 = r8.title;
            if (!(r11 === r8)) { block = 197; continue; }
            r11 = r10[3];
            block = 253; continue;
          case 197:
            r8 = r21[7];
            r8 = Reflect.apply(r22, r6, [r8]);
            r13 = r8.asString;
            r8 = r12.props;
            r8 = r8.title;
            r8 = Reflect.apply(r13, r6, [r8]);
            r13 = r12.props;
            r13 = r13.title;
            r1 = 2;
            r10[r1] = r13;
            r1 = 3;
            r10[r1] = r8;
            r11 = r8;
          case 253:
            r13 = r10[4];
            r8 = r12.props;
            r8 = r8.height;
            if (!(r13 === r8)) { block = 277; continue; }
            r18 = r10[5];
            block = 343; continue;
          case 277:
            r8 = r21[7];
            r8 = Reflect.apply(r22, r6, [r8]);
            r13 = r8.asNumber;
            r8 = r12.props;
            r8 = r8.height;
            r8 = Reflect.apply(r13, r6, [r8]);
            r7 = null;
            if (!(r8 == r7)) { block = 316; continue; }
            r8 = 240;
          case 316:
            r12 = r12.props;
            r12 = r12.height;
            r1 = 4;
            r10[r1] = r12;
            r1 = 5;
            r10[r1] = r8;
            r18 = r8;
          case 343:
            r8 = globalThis;
            r13 = H.globalValue("Math");
            r12 = r13.max;
            r14 = H.globalValue("Math");
            r8 = r14.min;
            r1 = 800;
            r8 = Reflect.apply(r8, r14, [r1, r18]);
            r1 = 100;
            r14 = Reflect.apply(r12, r13, [r1, r8]);
            r8 = r17.indexOf;
            r12 = "<";
            r8 = Reflect.apply(r8, r17, [r12]);
            r0 = 0;
            r5 = -1;
            r3 = 1;
            r1 = 0;
            if (r8 === r5) { block = 464; continue; }
          case 421:
            r2 = r0 + r3;
            r7 = r15[7];
            r13 = r8;
            r4 = r2;
            if (r4 > r7) { block = 467; continue; }
            r18 = r17.indexOf;
            r13 = r13 + r3;
            r8 = Reflect.apply(r18, r17, [r12, r13]);
            r0 = r2;
            r1 = r0;
            if (!(r8 === r5)) { block = 421; continue; }
          case 464:
            r4 = r1;
          case 467:
            r8 = r10[6];
            if (!(r8 === r17)) { block = 481; continue; }
            r12 = r10[7];
            block = 536; continue;
          case 481:
            r8 = r17.trim;
            r13 = Reflect.apply(r8, r17, []);
            r8 = r13.startsWith;
            r18 = "<svg";
            r8 = Reflect.apply(r8, r13, [r18]);
            if (r8) { block = 519; continue; }
            r13 = r17.includes;
            r8 = Reflect.apply(r13, r17, [r18]);
          case 519:
            r1 = 6;
            r10[r1] = r17;
            r1 = 7;
            r10[r1] = r8;
            r12 = r8;
          case 536:
            if (!r12) { block = 547; continue; }
            r7 = r15[7];
            r12 = r4 <= r7;
          case 547:
            r8 = r10[8];
            if (!(r8 === r4)) { block = 569; continue; }
            r8 = r10[9];
            if (!(r8 === r12)) { block = 569; continue; }
            r13 = r10[10];
            block = 607; continue;
          case 569:
            r8 = {elements: null, ok: null};
            r8.elements = r4;
            r8.ok = r12;
            r1 = 8;
            r10[r1] = r4;
            r1 = 9;
            r10[r1] = r12;
            r1 = 10;
            r10[r1] = r8;
            r13 = r8;
          case 607:
            r8 = r10[11];
            if (!(r8 === r16)) { block = 629; continue; }
            r8 = r10[12];
            if (!(r8 === r11)) { block = 629; continue; }
            r12 = r10[13];
            block = 733; continue;
          case 629:
            r8 = null;
            if (!r11) { block = 709; continue; }
            r18 = r15[6];
            r20 = r18.jsx;
            r18 = r15[4];
            r19 = r18.default;
            r18 = {style: null, children: null};
            r23 = r15[12];
            r24 = r23.groupTitle;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r16.text;
            r24.color = r25;
            r23[1] = r24;
            r18.style = r23;
            r18.children = r11;
            r8 = Reflect.apply(r20, r6, [r19, r18]);
          case 709:
            r1 = 11;
            r10[r1] = r16;
            r1 = 12;
            r10[r1] = r11;
            r1 = 13;
            r10[r1] = r8;
            r12 = r8;
          case 733:
            r8 = r10[14];
            if (!(r8 === r17)) { block = 801; continue; }
            r8 = r10[15];
            if (!(r8 === r16)) { block = 801; continue; }
            r8 = r10[16];
            if (!(r8 === r14)) { block = 801; continue; }
            r11 = r10[17];
            r8 = r13.elements;
            if (!(r11 === r8)) { block = 801; continue; }
            r11 = r10[18];
            r8 = r13.ok;
            if (!(r11 === r8)) { block = 801; continue; }
            r8 = r10[19];
            if (!(r8 === r9)) { block = 801; continue; }
            r11 = r10[20];
            block = 1125; continue;
          case 801:
            r8 = r13.ok;
            if (r8) { block = 929; continue; }
            r8 = r13.elements;
            r7 = r15[7];
            if (r8 > r7) { block = 867; continue; }
            r8 = r15[6];
            r19 = r8.jsx;
            r18 = r15[10];
            r8 = {reason: null, source: null};
            r20 = "genui.svgInvalid";
            r20 = Reflect.apply(r9, r6, [r20]);
            r8.reason = r20;
            r8.source = r17;
            r8 = Reflect.apply(r19, r6, [r18, r8]);
            block = 924; continue;
          case 867:
            r18 = r15[6];
            r20 = r18.jsx;
            r19 = r15[10];
            r18 = {reason: null, source: null, expandable: true};
            r24 = {count: null};
            r24.count = r7;
            r23 = "genui.svgTooMany";
            r23 = Reflect.apply(r9, r6, [r23, r24]);
            r18.reason = r23;
            r18.source = r17;
            r8 = Reflect.apply(r20, r6, [r19, r18]);
          case 924:
            block = 1062; continue;
          case 929:
            r23 = r15[6];
            r20 = r23.jsx;
            r18 = r15[3];
            r19 = r18.View;
            r18 = {style: null, children: null};
            r24 = r15[12];
            r25 = r24.svgBox;
            r24 = [];
            r24[0] = r25;
            r25 = {height: null, borderColor: null, backgroundColor: null};
            r25.height = r14;
            r26 = r16.border;
            r25.borderColor = r26;
            r26 = r16.sunkenBg;
            r25.backgroundColor = r26;
            r24[1] = r25;
            r18.style = r24;
            r23 = r23.jsx;
            r21 = r21[17];
            r21 = Reflect.apply(r22, r6, [r21]);
            r22 = r21.SvgXml;
            r21 = {xml: null, width: "100%", height: "100%"};
            r21.xml = r17;
            r21 = Reflect.apply(r23, r6, [r22, r21]);
            r18.children = r21;
            r8 = Reflect.apply(r20, r6, [r19, r18]);
          case 1062:
            r1 = 14;
            r10[r1] = r17;
            r1 = 15;
            r10[r1] = r16;
            r1 = 16;
            r10[r1] = r14;
            r14 = r13.elements;
            r1 = 17;
            r10[r1] = r14;
            r13 = r13.ok;
            r1 = 18;
            r10[r1] = r13;
            r1 = 19;
            r10[r1] = r9;
            r1 = 20;
            r10[r1] = r8;
            r11 = r8;
          case 1125:
            r8 = r10[21];
            if (!(r8 === r12)) { block = 1147; continue; }
            r8 = r10[22];
            if (!(r8 === r11)) { block = 1147; continue; }
            r8 = r10[23];
            block = 1231; continue;
          case 1147:
            r9 = r15[6];
            r14 = r9.jsxs;
            r9 = r15[3];
            r13 = r9.View;
            r9 = {style: null, children: null};
            r15 = r15[12];
            r15 = r15.mediaWrap;
            r9.style = r15;
            r15 = [];
            r15[0] = r12;
            r15[1] = r11;
            r9.children = r15;
            r9 = Reflect.apply(r14, r6, [r13, r9]);
            r1 = 21;
            r10[r1] = r12;
            r1 = 22;
            r10[r1] = r11;
            r1 = 23;
            r10[r1] = r9;
            r8 = r9;
          case 1231:
            return r8;
        }
      }
    }, env);
  }

  // F13904 · MissingMedia
  function make13904(env) {
    return H.capture(function MissingMedia(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r9 = arg1;
            r8 = r6[0];
            r5 = r6[1];
            r7 = r5[9];
            r2 = void 0;
            r7 = Reflect.apply(r8, r2, [r7]);
            r7 = r7.c;
            r0 = 30;
            r7 = Reflect.apply(r7, r2, [r0]);
            r20 = r9.reason;
            r14 = r9.source;
            r18 = r9.compact;
            r17 = r9.expandable;
            r9 = r9.height;
            r10 = r5[10];
            r10 = Reflect.apply(r8, r2, [r10]);
            r10 = r10.useT;
            r15 = Reflect.apply(r10, r2, []);
            r5 = r5[11];
            r5 = Reflect.apply(r8, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r13 = r5.colors;
            r5 = r6[2];
            r8 = r5.default;
            r5 = r8.useState;
            r3 = false;
            r8 = Reflect.apply(r5, r8, [r3]);
            r10 = r8;
            r5 = H.begin(r10);
            r8 = r10;
            step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
            r11 = r5;
            r3 = r11 === r2;
            r16 = void 0;
            if (r3) { block = 155; continue; }
            r16 = r8;
          case 155:
            r8 = void 0;
            if (r3) { block = 185; continue; }
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r11 = r5;
            r4 = r11 === r2;
            r8 = void 0;
            r3 = r4;
            if (r4) { block = 185; continue; }
            r8 = r10;
            r3 = r4;
          case 185:
            r19 = H.scope(env);
            r19[0] = r8;
            if (r3) { block = 198; continue; }
            H.close(r5, false);
          case 198:
            r5 = null;
            if (!(r14 == r5)) { block = 208; continue; }
            r14 = "";
          case 208:
            r21 = "";
            r12 = r21;
            if (!r17) { block = 230; continue; }
            r8 = r21;
            if (!r16) { block = 227; continue; }
            r8 = r14;
          case 227:
            r12 = r8;
          case 230:
            r23 = null;
            if (!r18) { block = 245; continue; }
            r8 = r6[12];
            r23 = r8.missingCompact;
          case 245:
            r3 = r9 !== r2;
            r22 = null;
            if (!r3) { block = 264; continue; }
            r8 = r6[12];
            r22 = r8.missingFixed;
          case 264:
            r8 = r7[0];
            if (!(r8 === r9)) { block = 278; continue; }
            r10 = r7[1];
            block = 312; continue;
          case 278:
            r8 = null;
            if (!r3) { block = 296; continue; }
            r11 = {height: null};
            r11.height = r9;
            r8 = r11;
          case 296:
            r0 = 0;
            r7[r0] = r9;
            r0 = 1;
            r7[r0] = r8;
            r10 = r8;
          case 312:
            r9 = r7[2];
            r8 = r13.border;
            if (!(r9 === r8)) { block = 345; continue; }
            r9 = r7[3];
            r8 = r13.sunkenBg;
            if (!(r9 === r8)) { block = 345; continue; }
            r9 = r7[4];
            block = 405; continue;
          case 345:
            r8 = {borderColor: null, backgroundColor: null};
            r11 = r13.border;
            r8.borderColor = r11;
            r11 = r13.sunkenBg;
            r8.backgroundColor = r11;
            r11 = r13.border;
            r0 = 2;
            r7[r0] = r11;
            r11 = r13.sunkenBg;
            r0 = 3;
            r7[r0] = r11;
            r0 = 4;
            r7[r0] = r8;
            r9 = r8;
          case 405:
            r8 = r7[5];
            if (!(r8 === r23)) { block = 443; continue; }
            r8 = r7[6];
            if (!(r8 === r22)) { block = 443; continue; }
            r8 = r7[7];
            if (!(r8 === r10)) { block = 443; continue; }
            r8 = r7[8];
            if (!(r8 === r9)) { block = 443; continue; }
            r11 = r7[9];
            block = 515; continue;
          case 443:
            r8 = r6[12];
            r24 = r8.missing;
            r8 = [];
            r8[0] = r24;
            r8[1] = r23;
            r8[2] = r22;
            r8[3] = r10;
            r8[4] = r9;
            r0 = 5;
            r7[r0] = r23;
            r0 = 6;
            r7[r0] = r22;
            r0 = 7;
            r7[r0] = r10;
            r0 = 8;
            r7[r0] = r9;
            r0 = 9;
            r7[r0] = r8;
            r11 = r8;
          case 515:
            r9 = r7[10];
            r8 = r13.textSecondary;
            if (!(r9 === r8)) { block = 534; continue; }
            r9 = r7[11];
            block = 593; continue;
          case 534:
            r8 = r6[12];
            r10 = r8.missingText;
            r8 = [];
            r8[0] = r10;
            r10 = {color: null};
            r22 = r13.textSecondary;
            r10.color = r22;
            r8[1] = r10;
            r10 = r13.textSecondary;
            r0 = 10;
            r7[r0] = r10;
            r0 = 11;
            r7[r0] = r8;
            r9 = r8;
          case 593:
            r8 = r7[12];
            if (!(r8 === r20)) { block = 615; continue; }
            r8 = r7[13];
            if (!(r8 === r9)) { block = 615; continue; }
            r10 = r7[14];
            block = 677; continue;
          case 615:
            r8 = r6[6];
            r23 = r8.jsx;
            r8 = r6[4];
            r22 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r9;
            r8.children = r20;
            r8 = Reflect.apply(r23, r2, [r22, r8]);
            r0 = 12;
            r7[r0] = r20;
            r0 = 13;
            r7[r0] = r9;
            r0 = 14;
            r7[r0] = r8;
            r10 = r8;
          case 677:
            r9 = r7[15];
            r8 = r13.accent;
            if (!(r9 === r8)) { block = 739; continue; }
            r8 = r7[16];
            if (!(r8 === r18)) { block = 739; continue; }
            r8 = r7[17];
            if (!(r8 === r17)) { block = 739; continue; }
            r8 = r7[18];
            if (!(r8 === r16)) { block = 739; continue; }
            r8 = r7[19];
            if (!(r8 === r15)) { block = 739; continue; }
            r8 = r7[20];
            if (!(r8 === r14)) { block = 739; continue; }
            r9 = r7[21];
            block = 936; continue;
          case 739:
            r8 = null;
            if (!r14) { block = 879; continue; }
            r8 = null;
            if (r18) { block = 879; continue; }
            r20 = r6[6];
            r22 = r20.jsx;
            r20 = r6[4];
            r20 = r20.default;
            r23 = void 0;
            if (!r17) { block = 783; continue; }
            r23 = make24682(r19);
          case 783:
            r19 = {onPress: null, style: null, children: null};
            r19.onPress = r23;
            r23 = r6[12];
            r24 = r23.missingToggle;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r13.accent;
            r24.color = r25;
            r23[1] = r24;
            r19.style = r23;
            r23 = null;
            if (!r17) { block = 869; continue; }
            if (r16) { block = 857; continue; }
            r24 = "genui.showSource";
            r24 = Reflect.apply(r15, r2, [r24]);
            block = 866; continue;
          case 857:
            r25 = "genui.hideSource";
            r24 = Reflect.apply(r15, r2, [r25]);
          case 866:
            r23 = r24;
          case 869:
            r19.children = r23;
            r8 = Reflect.apply(r22, r2, [r20, r19]);
          case 879:
            r19 = r13.accent;
            r0 = 15;
            r7[r0] = r19;
            r0 = 16;
            r7[r0] = r18;
            r0 = 17;
            r7[r0] = r17;
            r0 = 18;
            r7[r0] = r16;
            r0 = 19;
            r7[r0] = r15;
            r0 = 20;
            r7[r0] = r14;
            r0 = 21;
            r7[r0] = r8;
            r9 = r8;
          case 936:
            r14 = r7[22];
            r8 = r13.text;
            if (!(r14 === r8)) { block = 966; continue; }
            r8 = r7[23];
            if (!(r8 === r12)) { block = 966; continue; }
            r8 = r7[24];
            block = 1134; continue;
          case 966:
            r5 = null;
            if (!r12) { block = 1105; continue; }
            r14 = r6[6];
            r16 = r14.jsx;
            r14 = r6[4];
            r15 = r14.default;
            r14 = {selectable: true, style: null, children: null};
            r17 = r6[12];
            r18 = r17.missingSource;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r13.text;
            r18.color = r19;
            r17[1] = r18;
            r14.style = r17;
            r18 = r12.length;
            r1 = 4000;
            r17 = r12;
            if (!(r18 > r1)) { block = 1095; continue; }
            r18 = r12.slice;
            r0 = 0;
            r20 = Reflect.apply(r18, r12, [r0, r1]);
            r18 = globalThis;
            r18 = H.globalValue("HermesInternal");
            r19 = r18.concat;
            r18 = "…";
            r17 = Reflect.apply(r19, r21, [r20, r18]);
          case 1095:
            r14.children = r17;
            r5 = Reflect.apply(r16, r2, [r15, r14]);
          case 1105:
            r13 = r13.text;
            r0 = 22;
            r7[r0] = r13;
            r0 = 23;
            r7[r0] = r12;
            r0 = 24;
            r7[r0] = r5;
            r8 = r5;
          case 1134:
            r5 = r7[25];
            if (!(r5 === r11)) { block = 1172; continue; }
            r5 = r7[26];
            if (!(r5 === r10)) { block = 1172; continue; }
            r5 = r7[27];
            if (!(r5 === r9)) { block = 1172; continue; }
            r5 = r7[28];
            if (!(r5 === r8)) { block = 1172; continue; }
            r5 = r7[29];
            block = 1264; continue;
          case 1172:
            r12 = r6[6];
            r13 = r12.jsxs;
            r6 = r6[3];
            r12 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r11;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r14[2] = r8;
            r6.children = r14;
            r6 = Reflect.apply(r13, r2, [r12, r6]);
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
          case 1264:
            return r5;
        }
      }
    }, env);
  }

  // F13905 · _temp
  function make13905(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F24672 · _t2
  function make24672(env) {
    return H.capture(function _t2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 14; continue; }
            if (typeof r5 === "object") { block = 16; continue; }
          case 14:
            r5 = {};
          case 16:
            r2 = env.p;
            r4 = r2[0];
            r3 = r2[1];
            r6 = r3[7];
            r0 = void 0;
            r6 = Reflect.apply(r4, r0, [r6]);
            r7 = r6.asString;
            r6 = r5.src;
            r15 = Reflect.apply(r7, r0, [r6]);
            r7 = null;
            if (!(r15 == r7)) { block = 64; continue; }
            r15 = "";
          case 64:
            r6 = r3[7];
            r6 = Reflect.apply(r4, r0, [r6]);
            r8 = r6.asString;
            r6 = r5.alt;
            r16 = Reflect.apply(r8, r0, [r6]);
            if (!(r16 == r7)) { block = 97; continue; }
            r16 = "";
          case 97:
            r6 = r3[7];
            r6 = Reflect.apply(r4, r0, [r6]);
            r6 = r6.asString;
            r5 = r5.caption;
            r10 = Reflect.apply(r6, r0, [r5]);
            r1 = !r15;
            r6 = !r1;
            if (!r6) { block = 151; continue; }
            r3 = r3[8];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.isRenderableImageUrl;
            r6 = Reflect.apply(r3, r0, [r15]);
          case 151:
            r13 = env;
            r8 = r2[6];
            r5 = r8.jsxs;
            r3 = r2[3];
            r4 = r3.View;
            r3 = {style: null, children: null};
            r11 = r2[12];
            r9 = r11.groupItem;
            r3.style = r9;
            r14 = r8.jsx;
            if (r6) { block = 239; continue; }
            r9 = r2[10];
            r6 = {compact: true, reason: null, source: null};
            r17 = r13[0];
            r12 = "genui.imageDesktopOnlyShort";
            r12 = Reflect.apply(r17, r0, [r12]);
            r6.reason = r12;
            r6.source = r15;
            r9 = Reflect.apply(r14, r0, [r9, r6]);
            block = 331; continue;
          case 239:
            r6 = r2[5];
            r12 = r6.default;
            r6 = {uri: null, accessibilityLabel: null, style: null, containerStyle: null};
            r6.uri = r15;
            r15 = r16;
            if (r15) { block = 270; continue; }
            r15 = void 0;
          case 270:
            r6.accessibilityLabel = r15;
            r15 = r11.groupImage;
            r6.style = r15;
            r17 = r11.groupFrame;
            r15 = [];
            r15[0] = r17;
            r17 = {borderColor: null};
            r18 = r13[1];
            r18 = r18.border;
            r17.borderColor = r18;
            r15[1] = r17;
            r6.containerStyle = r15;
            r9 = Reflect.apply(r14, r0, [r12, r6]);
          case 331:
            r6 = [];
            r6[0] = r9;
            r9 = null;
            if (!r16) { block = 419; continue; }
            r15 = r8.jsx;
            r12 = r2[4];
            r14 = r12.default;
            r12 = {style: null, numberOfLines: 1, children: null};
            r18 = r11.altLabel;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r13[1];
            r19 = r19.textMuted;
            r18.color = r19;
            r17[1] = r18;
            r12.style = r17;
            r12.children = r16;
            r9 = Reflect.apply(r15, r0, [r14, r12]);
          case 419:
            r6[1] = r9;
            r7 = null;
            if (!r10) { block = 503; continue; }
            r9 = r8.jsx;
            r2 = r2[4];
            r8 = r2.default;
            r2 = {style: null, numberOfLines: 2, children: null};
            r12 = r11.altLabel;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r13 = r13[1];
            r13 = r13.textMuted;
            r12.color = r13;
            r11[1] = r12;
            r2.style = r11;
            r2.children = r10;
            r7 = Reflect.apply(r9, r0, [r8, r2]);
          case 503:
            r2 = arg2;
            r6[2] = r7;
            r3.children = r6;
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F24673
  function make24673(env) {
    return H.capture(function fn24673(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r1 = arg1;
            r7 = env.p;
            r8 = r7[6];
            r4 = r8.jsxs;
            r2 = r7[3];
            r3 = r2.View;
            r2 = {style: null, children: null};
            r10 = r7[12];
            r5 = r10.comparePane;
            r2.style = r5;
            r9 = r8.jsx;
            r5 = r7[4];
            r6 = r5.default;
            r5 = {style: null, children: null};
            r12 = r10.compareLabel;
            r11 = [];
            r11[0] = r12;
            r13 = {color: null};
            r12 = r14[1];
            r15 = r12.textSecondary;
            r13.color = r15;
            r11[1] = r13;
            r5.style = r11;
            r11 = r1.label;
            r5.children = r11;
            r0 = void 0;
            r6 = Reflect.apply(r9, r0, [r6, r5]);
            r5 = [];
            r5[0] = r6;
            r6 = r1.src;
            if (!r6) { block = 179; continue; }
            r9 = r7[0];
            r6 = r7[1];
            r6 = r6[8];
            r6 = Reflect.apply(r9, r0, [r6]);
            r9 = r6.isRenderableImageUrl;
            r6 = r1.src;
            r6 = Reflect.apply(r9, r0, [r6]);
            if (r6) { block = 241; continue; }
          case 179:
            r11 = r8.jsx;
            r9 = r7[10];
            r6 = {reason: null, source: null, height: null};
            r15 = r14[0];
            r13 = "genui.imageDesktopOnlyBrief";
            r13 = Reflect.apply(r15, r0, [r13]);
            r6.reason = r13;
            r13 = r1.src;
            r6.source = r13;
            r13 = r14[2];
            r6.height = r13;
            r6 = Reflect.apply(r11, r0, [r9, r6]);
            block = 354; continue;
          case 241:
            r9 = r8.jsx;
            r7 = r7[5];
            r8 = r7.default;
            r7 = {uri: null, style: null, containerStyle: null};
            r11 = r1.src;
            r7.uri = r11;
            r13 = r10.compareImage;
            r11 = [];
            r11[0] = r13;
            r13 = {height: null};
            r14 = r14[2];
            r13.height = r14;
            r11[1] = r13;
            r7.style = r11;
            r11 = r10.imageFrame;
            r10 = [];
            r10[0] = r11;
            r11 = {borderColor: null};
            r12 = r12.border;
            r11.borderColor = r12;
            r10[1] = r11;
            r7.containerStyle = r10;
            r6 = Reflect.apply(r9, r0, [r8, r7]);
          case 354:
            r5[1] = r6;
            r2.children = r5;
            r1 = r1.key;
            r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
            return r1;
        }
      }
    }, env);
  }

  // F24674 · onStartShouldSetPanResponder
  function make24674(env) {
    return H.capture(function onStartShouldSetPanResponder() {
      return false;
    }, env);
  }

  // F24675 · onMoveShouldSetPanResponder
  function make24675(env) {
    return H.capture(function onMoveShouldSetPanResponder(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg2;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.abs;
      r5 = r3.dx;
      r5 = Reflect.apply(r6, r7, [r5]);
      r8 = H.globalValue("Math");
      r7 = r8.abs;
      r6 = r3.dy;
      r6 = Reflect.apply(r7, r8, [r6]);
      r0 = 1.5;
      r0 = r6 * r0;
      r1 = r5 > r0;
      if (r1) {
        r5 = H.globalValue("Math");
        r4 = r5.abs;
        r3 = r3.dx;
        r3 = Reflect.apply(r4, r5, [r3]);
        r0 = 4;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F24676 · onPanResponderGrant
  function make24676(env) {
    return H.capture(function onPanResponderGrant(arg1, arg2) {
      const value = env[4];
      const value2 = env[3];
      const get_current = value2.current;
      value.current = get_current;
      const value3 = env[5];
      const get_dx = arg2.dx;
      value3.current = get_dx;
      return void 0;
    }, env);
  }

  // F24677 · onPanResponderMove
  function make24677(env) {
    return H.capture(function onPanResponderMove(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = r2[2];
      r9 = r3.current;
      r0 = 0;
      if (!(r9 <= r0)) {
        r3 = arg2;
        r6 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.max;
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r8 = r2[4];
        r8 = r8.current;
        r10 = r3.dx;
        r3 = r2[5];
        r3 = r3.current;
        r3 = r10 - r3;
        r3 = r3 / r9;
        r3 = r8 + r3;
        r0 = 0.98;
        r3 = Reflect.apply(r6, r7, [r0, r3]);
        r0 = 0.02;
        r3 = Reflect.apply(r4, r5, [r0, r3]);
        r4 = r2[3];
        r4.current = r3;
        r2 = r2[1];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24678 · nudge
  function make24678(env) {
    return H.capture(function nudge(arg1) {
    }, env);
  }

  // F24679 · onLayout
  function make24679(env) {
    return H.capture(function onLayout(arg1) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value = Reflect.apply(get_round, global_Math, [get_width]);
      const value2 = env[2];
      value2.current = value;
      const value3 = env[0];
      const get_report = value3.report;
      Reflect.apply(get_report, value3, [value]);
      return void 0;
    }, env);
  }

  // F24680 · onAccessibilityAction
  function make24680(env) {
    return H.capture(function onAccessibilityAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = r3[6];
      r5 = arg1;
      r5 = r5.nativeEvent;
      r6 = r5.actionName;
      r0 = -1;
      r5 = "increment";
      if (!(!(r6 === r5))) {
        r0 = 1;
      }
      if (!(typeof r4 === "function")) {
        r11 = "Trying to call a non-function";
        r4 = H.invalid(r11);
      }
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r5 = r3[3];
      r4 = r5.current;
      r1 = 0.05;
      r1 = r0 * r1;
      r4 = r4 + r1;
      r1 = 0.98;
      r4 = Reflect.apply(r8, r9, [r1, r4]);
      r1 = 0.02;
      r4 = Reflect.apply(r6, r7, [r1, r4]);
      r5.current = r4;
      r3 = r3[1];
      r2 = void 0;
      r3 = Reflect.apply(r3, r2, [r4]);
      return r2;
    }, env);
  }

  // F24681 · onPress
  function make24681(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[15];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.openAddress;
      r2 = r4[0];
      r5 = r4[1];
      r1 = void 0;
      if (r5) {
        r1 = make32862(r4);
      }
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r0;
    }, env);
  }

  // F24682
  function make24682(env) {
    return H.capture(function fn24682() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[11];
      return value(value2);
    }, env);
  }

  // F32862
  function make32862(env) {
    return H.capture(function fn32862() {
      const value = env[1];
      const get_api = value.api;
      return get_api.session;
    }, env);
  }

  return make1986(void 0);
};

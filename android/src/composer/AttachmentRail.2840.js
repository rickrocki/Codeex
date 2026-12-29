// Metro 2840 · AttachmentRail
module.exports = function(H) {
  // F2841
  function make2841(env) {
    return H.capture(function module2840(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_default4 = value7.default;
      const get_memo = get_default4.memo;
      const fn_AttachmentRail = make18489(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_AttachmentRail]);
      exports.default = value13;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {fileMount: null, fileRow: null, fileName: null, fileSize: null, fileRemove: null, attachmentRail: null, attachmentCell: null, attachmentThumb: null, attachmentImage: null, attachmentFailedRing: null, attachmentPreparing: null, attachmentRawBadge: null, attachmentRawBadgeText: null, attachmentRemove: null};
      const value15 = {maxWidth: "100%", flexShrink: 1};
      value14.fileMount = value15;
      const value16 = {flexDirection: "row", alignItems: "center", gap: 8, maxWidth: "100%", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8};
      value14.fileRow = value16;
      const value17 = {flexShrink: 1, fontSize: 13};
      value14.fileName = value17;
      const value18 = {fontSize: 11};
      value14.fileSize = value18;
      const value19 = {width: 20, height: 20, alignItems: "center", justifyContent: "center"};
      value14.fileRemove = value19;
      const value20 = {flexDirection: "row", flexWrap: "wrap", gap: 8, paddingHorizontal: 16, paddingBottom: 2};
      value14.attachmentRail = value20;
      const value21 = {width: 48};
      value14.attachmentCell = value21;
      const value22 = {width: 48, height: 48, borderRadius: 8, overflow: "visible", position: "relative"};
      value14.attachmentThumb = value22;
      const value23 = {width: 48, height: 48, borderRadius: 8};
      value14.attachmentImage = value23;
      const value24 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: 8, borderWidth: 2, alignItems: "center", justifyContent: "center"};
      value14.attachmentFailedRing = value24;
      const value25 = {position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: 8, alignItems: "center", justifyContent: "center"};
      value14.attachmentPreparing = value25;
      const value26 = {position: "absolute", top: 2, left: 2, borderRadius: 4, paddingHorizontal: 3};
      value14.attachmentRawBadge = value26;
      const value27 = {};
      const value28 = dependencies[17];
      const imported9 = metroRequire(value28);
      const get_TYPE_SCALE = imported9.TYPE_SCALE;
      const get_caption = get_TYPE_SCALE.caption;
      H.spread(value27, get_caption);
      value14.attachmentRawBadgeText = value27;
      const value29 = {position: "absolute", top: -6, right: -6, width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value14.attachmentRemove = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[7] = value30;
      return void 0;
    }, env);
  }

  // F18489 · AttachmentRail
  function make18489(env) {
    return H.capture(function AttachmentRail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r7 = arg1;
            r6 = r3[0];
            r5 = r3[1];
            r4 = r5[7];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r9 = r7.attachments;
            r2[0] = r9;
            r8 = r7.onRemove;
            r2[1] = r8;
            r8 = r7.onPreview;
            r2[2] = r8;
            r7 = r7.onRetryOne;
            r2[3] = r7;
            r7 = r5[8];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.useT;
            r7 = Reflect.apply(r7, r1, []);
            r2[4] = r7;
            r5 = r5[9];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.colors;
            r2[5] = r5;
            r5 = r3[3];
            r7 = r5.useRef;
            r6 = globalThis;
            r6 = H.globalValue("Map");
            r8 = void 0;
            r13 = r8;
            r6 = Reflect.construct(r6, []);
            r6 = H.isObject(r6) ? r6 : r8;
            r6 = Reflect.apply(r7, r1, [r6]);
            r2[6] = r6;
            r6 = r4[0];
            if (!(r6 === r9)) { block = 189; continue; }
            r7 = r4[1];
            r6 = r4[2];
            block = 228; continue;
          case 189:
            r8 = make29297(r2);
            r10 = [];
            r10[0] = r9;
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r8;
            r0 = 2;
            r4[r0] = r10;
            r6 = r10;
            r7 = r8;
          case 228:
            r5 = r5.useLayoutEffect;
            r5 = Reflect.apply(r5, r1, [r7, r6]);
            r5 = r9.length;
            r0 = 0;
            if (r5 === r0) { block = 451; continue; }
            r5 = r3[4];
            r8 = r5.View;
            r7 = r3[7];
            r5 = r4[3];
            if (!(r5 === r9)) { block = 281; continue; }
            r6 = r4[4];
            block = 303; continue;
          case 281:
            r5 = make29298(r2);
            r0 = 3;
            r4[r0] = r9;
            r0 = 4;
            r4[r0] = r5;
            r6 = r5;
          case 303:
            r5 = r9.map;
            r2 = make29299(r2);
            r5 = Reflect.apply(r5, r9, [r2]);
            r2 = r4[5];
            if (!(r2 === r8)) { block = 362; continue; }
            r9 = r4[6];
            r2 = r7.attachmentRail;
            if (!(r9 === r2)) { block = 362; continue; }
            r2 = r4[7];
            if (!(r2 === r6)) { block = 362; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 362; continue; }
            r2 = r4[9];
            block = 449; continue;
          case 362:
            r3 = r3[6];
            r9 = r3.jsx;
            r3 = {style: null, onLayout: null, children: null};
            r10 = r7.attachmentRail;
            r3.style = r10;
            r3.onLayout = r6;
            r3.children = r5;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 5;
            r4[r0] = r8;
            r7 = r7.attachmentRail;
            r0 = 6;
            r4[r0] = r7;
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 449:
            return r2;
          case 451:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F29297 · t1
  function make29297(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[0];
              r7 = r0;
              r2 = H.begin(r7);
              r5 = "thumb-commit";
              r0 = void 0;
              r4 = "placeholder";
              r3 = env.p;
              r1 = "ready";
            case 32:
              handler = -1;
              r8 = r7;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 130; continue; }
              handler = 123;
              r11 = r3[0];
              r9 = r3[1];
              r10 = r9[10];
              r10 = Reflect.apply(r11, r0, [r10]);
              r10 = r10.mediaTraceMark;
              r9 = r9[10];
              r9 = Reflect.apply(r11, r0, [r9]);
              r9 = r9.mediaTraceOf;
              r9 = Reflect.apply(r9, r0, [r8]);
              r11 = r8.preparing;
              r8 = r1;
              if (!r11) { block = 104; continue; }
              r8 = r4;
            case 104:
              handler = 123;
              r16 = void 0;
              r15 = r9;
              r14 = r5;
              r13 = 0;
              r12 = r8;
              r8 = Reflect.apply(r10, r16, [r15, r14, r13, r12]);
              block = 32; continue;
            case 123:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 130:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F29298 · t4
  function make29298(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r0 = r0.nativeEvent;
              r0 = r0.layout;
              r10 = r0.width;
              r9 = r0.height;
              r0 = env;
              r0 = r0[0];
              r8 = r0;
              r2 = H.begin(r8);
              r7 = env.p;
              r0 = void 0;
              r6 = globalThis;
              r5 = " height=";
              r4 = "width=";
              r1 = "rail-layout-js";
            case 62:
              handler = -1;
              r11 = r8;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r11 = r2;
              if (r11 === r0) { block = 160; continue; }
              handler = 153;
              r14 = r7[0];
              r11 = r7[1];
              r13 = r11[10];
              r13 = Reflect.apply(r14, r0, [r13]);
              r13 = r13.mediaTraceMark;
              r11 = r11[10];
              r11 = Reflect.apply(r14, r0, [r11]);
              r11 = r11.mediaTraceOf;
              r12 = Reflect.apply(r11, r0, [r12]);
              r11 = H.globalValue("HermesInternal");
              r11 = r11.concat;
              r15 = Reflect.apply(r11, r4, [r10, r5, r9]);
              r19 = void 0;
              r18 = r12;
              r17 = r1;
              r16 = 0;
              r11 = Reflect.apply(r13, r19, [r18, r17, r16, r15]);
              block = 62; continue;
            case 153:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 160:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F29299
  function make29299(env) {
    return H.capture(function fn29299(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = H.scope(env);
            r7 = arg1;
            r24[0] = r7;
            r14 = arg2;
            r24[1] = r14;
            r9 = r7.mediaType;
            r8 = typeof r9 === "string";
            if (!(typeof r9 === "string")) { block = 65; continue; }
            r10 = r7.mediaType;
            r9 = r10.toLowerCase;
            r11 = Reflect.apply(r9, r10, []);
            r10 = r11.startsWith;
            r9 = "image/";
            r8 = Reflect.apply(r10, r11, [r9]);
          case 65:
            r25 = env;
            if (r8) { block = 688; continue; }
            r8 = r7.size;
            r15 = "";
            r22 = r15;
            if (!(typeof r8 === "number")) { block = 149; continue; }
            r8 = r7.size;
            r0 = 0;
            r1 = r8 > r0;
            r22 = r15;
            if (!r1) { block = 149; continue; }
            r8 = env.p;
            r9 = r8[0];
            r8 = r8[1];
            r8 = r8[11];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.fmtBytes;
            r8 = r7.size;
            r22 = Reflect.apply(r9, r1, [r8]);
          case 149:
            r20 = env.p;
            r8 = r20[6];
            r11 = r8.jsx;
            r9 = r20[0];
            r8 = r20[1];
            r8 = r8[12];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r10 = r8.SpringMount;
            r9 = {fromY: 4, fromScale: 0.98, style: null, children: null};
            r8 = r20[7];
            r8 = r8.fileMount;
            r9.style = r8;
            r8 = r20[6];
            r13 = r8.jsxs;
            r8 = r20[4];
            r12 = r8.View;
            r8 = {style: null, children: null};
            r16 = r20[7];
            r17 = r16.fileRow;
            r16 = [];
            r16[0] = r17;
            r17 = {backgroundColor: null};
            r23 = r25[5];
            r18 = r23.innerBlockBg;
            r17.backgroundColor = r18;
            r16[1] = r17;
            r8.style = r16;
            r16 = r20[6];
            r18 = r16.jsx;
            r16 = r20[5];
            r17 = r16.default;
            r16 = {style: null, numberOfLines: 1, children: null};
            r19 = r20[7];
            r21 = r19.fileName;
            r19 = [];
            r19[0] = r21;
            r21 = {color: null};
            r26 = r23.text;
            r21.color = r26;
            r19[1] = r21;
            r16.style = r19;
            r19 = r7.name;
            r16.children = r19;
            r17 = Reflect.apply(r18, r1, [r17, r16]);
            r16 = [];
            r16[0] = r17;
            r17 = null;
            if (!r22) { block = 452; continue; }
            r18 = r20[6];
            r21 = r18.jsx;
            r18 = r20[5];
            r19 = r18.default;
            r18 = {style: null, children: null};
            r26 = r20[7];
            r27 = r26.fileSize;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r23.textMuted;
            r27.color = r28;
            r26[1] = r27;
            r18.style = r26;
            r18.children = r22;
            r17 = Reflect.apply(r21, r1, [r19, r18]);
          case 452:
            r16[1] = r17;
            r17 = r20[6];
            r19 = r17.jsx;
            r17 = r20[2];
            r18 = r17.default;
            r17 = {style: null, feedbackDisabled: null, onPress: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r21 = r20[7];
            r21 = r21.fileRemove;
            r17.style = r21;
            r21 = r25[1];
            r3 = !r21;
            r17.feedbackDisabled = r3;
            r21 = make35213(r24);
            r17.onPress = r21;
            r21 = {top: 12, bottom: 12, left: 12, right: 12};
            r17.hitSlop = r21;
            r26 = r25[4];
            r22 = {name: null};
            r21 = r7.name;
            r22.name = r21;
            r21 = "chat.composer.removeAttachment";
            r21 = Reflect.apply(r26, r1, [r21, r22]);
            r17.accessibilityLabel = r21;
            r21 = r20[6];
            r22 = r21.jsx;
            r21 = r20[0];
            r20 = r20[1];
            r20 = r20[13];
            r20 = Reflect.apply(r21, r1, [r20]);
            r21 = r20.IconCloseOutline16;
            r20 = {size: 14, color: null};
            r23 = r23.text;
            r20.color = r23;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r17.children = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r16[2] = r17;
            r8.children = r16;
            r8 = Reflect.apply(r13, r1, [r12, r8]);
            r9.children = r8;
            r13 = r7.name;
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r12 = r8.concat;
            r8 = "-";
            r8 = Reflect.apply(r12, r15, [r13, r8, r14]);
            r8 = Reflect.apply(r11, r1, [r10, r9, r8]);
            return r8;
          case 688:
            r8 = r7.uri;
            if (r8) { block = 750; continue; }
            r8 = r7.data;
            r30 = null;
            if (!r8) { block = 805; continue; }
            r12 = r7.mediaType;
            r11 = r7.data;
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r9 = ";base64,";
            r8 = "data:";
            r30 = Reflect.apply(r10, r8, [r12, r9, r11]);
            block = 805; continue;
          case 750:
            r9 = r7.uri;
            r8 = r9.startsWith;
            r10 = "file://";
            r8 = Reflect.apply(r8, r9, [r10]);
            r9 = r7.uri;
            if (r8) { block = 799; continue; }
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r8 = r8.concat;
            r8 = Reflect.apply(r8, r10, [r9]);
            block = 802; continue;
          case 799:
            r8 = r9;
          case 802:
            r30 = r8;
          case 805:
            r24[2] = r30;
            r13 = "";
            r31 = r13;
            if (!r30) { block = 857; continue; }
            r8 = env.p;
            r9 = r8[0];
            r8 = r8[1];
            r8 = r8[14];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.imageSourceUri;
            r8 = "android";
            r31 = Reflect.apply(r9, r1, [r30, r8]);
          case 857:
            r8 = r7.failed;
            r4 = true;
            r3 = r8 === r4;
            r24[3] = r3;
            r8 = r7.preparing;
            r5 = r8 === r4;
            r24[4] = r5;
            r23 = env.p;
            r8 = r23[6];
            r10 = r8.jsx;
            r9 = r23[0];
            r8 = r23[1];
            r8 = r8[12];
            r1 = void 0;
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.SpringMount;
            r8 = r23[6];
            r15 = r8.jsx;
            r8 = r23[4];
            r12 = r8.View;
            r11 = {style: null, children: null};
            r8 = r23[7];
            r8 = r8.attachmentCell;
            r11.style = r8;
            r8 = r23[6];
            r18 = r8.jsxs;
            r8 = r23[4];
            r17 = r8.View;
            r16 = {ref: null, style: null, children: null};
            r8 = make35214(r24);
            r16.ref = r8;
            r8 = r23[7];
            r19 = r8.attachmentThumb;
            r8 = [];
            r8[0] = r19;
            r19 = {backgroundColor: null};
            r26 = r25[5];
            r20 = r26.innerBlockBg;
            r19.backgroundColor = r20;
            r8[1] = r19;
            r16.style = r8;
            r8 = r23[6];
            r21 = r8.jsx;
            r8 = r23[2];
            r19 = r8.default;
            r2 = !r30;
            if (r30) { block = 1082; continue; }
            r8 = r3;
            if (!r8) { block = 1079; continue; }
            r8 = r25[3];
          case 1079:
            r2 = !r8;
          case 1082:
            r8 = {activeOpacity: 0.8, feedbackDisabled: null, disabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r8.feedbackDisabled = r2;
            r2 = !r30;
            if (r30) { block = 1105; continue; }
            r2 = !r3;
          case 1105:
            r8.disabled = r2;
            r20 = make35215(r24);
            r8.onPress = r20;
            r28 = r25[4];
            if (r3) { block = 1155; continue; }
            r22 = {name: null};
            r20 = r7.name;
            r22.name = r20;
            r20 = "chat.composer.viewImage";
            r20 = Reflect.apply(r28, r1, [r20, r22]);
            r27 = r28;
            block = 1167; continue;
          case 1155:
            r22 = "chat.image.retryLoad";
            r20 = Reflect.apply(r28, r1, [r22]);
            r27 = r28;
          case 1167:
            r8.accessibilityLabel = r20;
            r20 = r23[6];
            r29 = r20.jsx;
            r20 = r23[4];
            r28 = r20.Image;
            r22 = {source: null, onLoadStart: null, onLoad: null, onError: null, onLoadEnd: null, style: null, resizeMethod: null};
            r20 = {uri: null};
            r20.uri = r31;
            r22.source = r20;
            r20 = make35216(r24);
            r22.onLoadStart = r20;
            r20 = make35217(r24);
            r22.onLoad = r20;
            r20 = make35218(r24);
            r22.onError = r20;
            r20 = make35219(r24);
            r22.onLoadEnd = r20;
            r20 = r23[7];
            r20 = r20.attachmentImage;
            r22.style = r20;
            r31 = r23[0];
            r20 = r23[1];
            r20 = r20[15];
            r20 = Reflect.apply(r31, r1, [r20]);
            r31 = r20.imageDecodeResizeMethod;
            r20 = null;
            if (!(r30 == r20)) { block = 1296; continue; }
            r30 = r13;
          case 1296:
            r2 = false;
            r30 = Reflect.apply(r31, r1, [r30, r2]);
            r22.resizeMethod = r30;
            r22 = Reflect.apply(r29, r1, [r28, r22]);
            r8.children = r22;
            r8 = Reflect.apply(r21, r1, [r19, r8]);
            r19 = [];
            r19[0] = r8;
            r8 = null;
            if (!r5) { block = 1488; continue; }
            r21 = r23[6];
            r28 = r21.jsx;
            r21 = r23[4];
            r22 = r21.View;
            r21 = {pointerEvents: "none", style: null, children: null};
            r29 = r23[7];
            r30 = r29.attachmentPreparing;
            r29 = [];
            r29[0] = r30;
            r30 = {backgroundColor: null};
            r32 = r23[0];
            r31 = r23[1];
            r31 = r31[16];
            r31 = Reflect.apply(r32, r1, [r31]);
            r31 = r31.overlay;
            r31 = r31.dim;
            r30.backgroundColor = r31;
            r29[1] = r30;
            r21.style = r29;
            r29 = r23[6];
            r31 = r29.jsx;
            r29 = r23[4];
            r30 = r29.ActivityIndicator;
            r29 = {size: "small", color: null};
            r32 = r26.white;
            r29.color = r32;
            r29 = Reflect.apply(r31, r1, [r30, r29]);
            r21.children = r29;
            r8 = Reflect.apply(r28, r1, [r22, r21]);
          case 1488:
            r19[1] = r8;
            r21 = r7.raw;
            r8 = null;
            if (!(r21 === r4)) { block = 1720; continue; }
            r8 = null;
            if (r5) { block = 1720; continue; }
            r21 = r23[6];
            r28 = r21.jsx;
            r21 = r23[4];
            r22 = r21.View;
            r21 = {pointerEvents: "none", style: null, children: null};
            r29 = r23[7];
            r30 = r29.attachmentRawBadge;
            r29 = [];
            r29[0] = r30;
            r30 = {backgroundColor: null};
            r32 = r23[0];
            r31 = r23[1];
            r31 = r31[16];
            r31 = Reflect.apply(r32, r1, [r31]);
            r31 = r31.overlay;
            r31 = r31.dimMedium;
            r30.backgroundColor = r31;
            r29[1] = r30;
            r21.style = r29;
            r29 = r23[6];
            r31 = r29.jsx;
            r29 = r23[5];
            r30 = r29.default;
            r29 = {style: null, numberOfLines: 1, accessibilityLabel: null, children: null};
            r32 = r23[7];
            r33 = r32.attachmentRawBadgeText;
            r32 = [];
            r32[0] = r33;
            r33 = {color: null};
            r34 = r26.white;
            r33.color = r34;
            r32[1] = r33;
            r29.style = r32;
            r32 = "chat.photo.rawBadge";
            r32 = Reflect.apply(r27, r1, [r32]);
            r29.accessibilityLabel = r32;
            r32 = "chat.photo.rawBadgeShort";
            r32 = Reflect.apply(r27, r1, [r32]);
            r29.children = r32;
            r29 = Reflect.apply(r31, r1, [r30, r29]);
            r21.children = r29;
            r8 = Reflect.apply(r28, r1, [r22, r21]);
          case 1720:
            r19[2] = r8;
            r20 = null;
            if (!r3) { block = 1870; continue; }
            r8 = r23[6];
            r22 = r8.jsx;
            r8 = r23[4];
            r21 = r8.View;
            r8 = {pointerEvents: "none", style: null, children: null};
            r28 = r23[7];
            r29 = r28.attachmentFailedRing;
            r28 = [];
            r28[0] = r29;
            r29 = {borderColor: null};
            r30 = r26.danger;
            r29.borderColor = r30;
            r28[1] = r29;
            r8.style = r28;
            r28 = r23[6];
            r30 = r28.jsx;
            r29 = r23[0];
            r28 = r23[1];
            r28 = r28[13];
            r28 = Reflect.apply(r29, r1, [r28]);
            r29 = r28.IconWarningOutline16;
            r28 = {size: 14, color: null};
            r31 = r26.danger;
            r28.color = r31;
            r28 = Reflect.apply(r30, r1, [r29, r28]);
            r8.children = r28;
            r20 = Reflect.apply(r22, r1, [r21, r8]);
          case 1870:
            r8 = {fromY: 4, fromScale: 0.98, children: null};
            r19[3] = r20;
            r20 = r23[6];
            r22 = r20.jsx;
            r20 = r23[2];
            r21 = r20.default;
            r20 = {style: null, feedbackDisabled: null, onPress: null, hitSlop: null, accessibilityLabel: null, children: null};
            r28 = r23[7];
            r29 = r28.attachmentRemove;
            r28 = [];
            r28[0] = r29;
            r29 = {backgroundColor: null};
            r30 = r26.innerBlockBg;
            r29.backgroundColor = r30;
            r28[1] = r29;
            r20.style = r28;
            r25 = r25[1];
            r3 = !r25;
            r20.feedbackDisabled = r3;
            r24 = make35220(r24);
            r20.onPress = r24;
            r24 = {top: 12, bottom: 12, left: 12, right: 12};
            r20.hitSlop = r24;
            r25 = {name: null};
            r24 = r7.name;
            r25.name = r24;
            r24 = "chat.composer.removeAttachment";
            r24 = Reflect.apply(r27, r1, [r24, r25]);
            r20.accessibilityLabel = r24;
            r24 = r23[6];
            r25 = r24.jsx;
            r24 = r23[0];
            r23 = r23[1];
            r23 = r23[13];
            r23 = Reflect.apply(r24, r1, [r23]);
            r24 = r23.IconCloseOutline16;
            r23 = {size: 14, color: null};
            r26 = r26.text;
            r23.color = r26;
            r23 = Reflect.apply(r25, r1, [r24, r23]);
            r20.children = r23;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r19[4] = r20;
            r16.children = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r11.children = r16;
            r11 = Reflect.apply(r15, r1, [r12, r11]);
            r8.children = r11;
            r12 = r7.name;
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r11 = r7.concat;
            r7 = "-";
            r7 = Reflect.apply(r11, r13, [r12, r7, r14]);
            r7 = Reflect.apply(r10, r1, [r9, r8, r7]);
            return r7;
        }
      }
    }, env);
  }

  // F35213 · onPress
  function make35213(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r4 = r2[1];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = env;
        r3 = r3[1];
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F35214 · ref
  function make35214(env) {
    return H.capture(function ref(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r4 = arg1;
      r2 = env.p;
      r2 = r2[6];
      r3 = r2.current;
      if (!(r4)) {
        r5 = r3.delete;
        r2 = r1[1];
        r2 = Reflect.apply(r5, r3, [r2]);
      } else {
        r2 = r3.set;
        r1 = r1[1];
        r1 = Reflect.apply(r2, r3, [r1, r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35215 · onPress
  function make35215(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r0 = r1[3];
            if (!r0) { block = 20; continue; }
            r2 = env.p;
            r2 = r2[3];
            if (r2) { block = 91; continue; }
          case 20:
            r4 = r1[2];
            if (r4) { block = 31; continue; }
            r0 = void 0;
            return r0;
          case 31:
            r3 = env.p;
            r5 = r3[6];
            r7 = r5.current;
            r6 = r7.get;
            r5 = r1[1];
            r5 = Reflect.apply(r6, r7, [r5]);
            if (r5) { block = 73; continue; }
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r4]);
            return r0;
          case 73:
            r4 = r5.measureInWindow;
            r3 = make37869(r1);
            r3 = Reflect.apply(r4, r5, [r3]);
            block = 102; continue;
          case 91:
            r1 = r1[1];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 102:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F35216 · onLoadStart
  function make35216(env) {
    return H.capture(function onLoadStart() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = env.p.p;
      r5 = r4[0];
      r4 = r4[1];
      r6 = r4[10];
      r1 = void 0;
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.mediaTraceMark;
      r4 = r4[10];
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.mediaTraceOf;
      r4 = r3[0];
      r5 = Reflect.apply(r5, r1, [r4]);
      r2 = r3[4];
      r4 = "ready";
      if (r2) {
        r4 = "placeholder";
      }
      r8 = 0;
      r9 = "thumb-load-start-js";
      r11 = void 0;
      r10 = r5;
      r7 = r4;
      r3 = Reflect.apply(r6, r11, [r10, r9, r8, r7]);
      return r3;
    }, env);
  }

  // F35217 · onLoad
  function make35217(env) {
    return H.capture(function onLoad(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg1;
      r5 = env.p.p;
      r6 = r5[0];
      r5 = r5[1];
      r7 = r5[10];
      r1 = void 0;
      r7 = Reflect.apply(r6, r1, [r7]);
      r7 = r7.mediaTraceMark;
      r5 = r5[10];
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.mediaTraceOf;
      r5 = env;
      r5 = r5[0];
      r6 = Reflect.apply(r6, r1, [r5]);
      r5 = r4.nativeEvent;
      r5 = r5.source;
      r2 = null;
      r3 = r5 == r2;
      r10 = void 0;
      if (!(r3)) {
        r10 = r5.width;
      }
      r4 = r4.nativeEvent;
      r4 = r4.source;
      r2 = r4 == r2;
      r9 = void 0;
      if (!(r2)) {
        r9 = r4.height;
      }
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r5 = " height=";
      r4 = "width=";
      r11 = Reflect.apply(r8, r4, [r10, r5, r9]);
      r12 = 0;
      r13 = "thumb-load-js";
      r15 = void 0;
      r14 = r6;
      r4 = Reflect.apply(r7, r15, [r14, r13, r12, r11]);
      return r4;
    }, env);
  }

  // F35218 · onError
  function make35218(env) {
    return H.capture(function onError() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[10];
      const value5 = value2(value4);
      const get_mediaTraceMark = value5.mediaTraceMark;
      const value6 = value3[10];
      const value7 = value2(value6);
      const get_mediaTraceOf = value7.mediaTraceOf;
      const value8 = env[0];
      const value9 = get_mediaTraceOf(value8);
      return get_mediaTraceMark(value9, "thumb-error-js");
    }, env);
  }

  // F35219 · onLoadEnd
  function make35219(env) {
    return H.capture(function onLoadEnd() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[10];
      const value5 = value2(value4);
      const get_mediaTraceMark = value5.mediaTraceMark;
      const value6 = value3[10];
      const value7 = value2(value6);
      const get_mediaTraceOf = value7.mediaTraceOf;
      const value8 = env[0];
      const value9 = get_mediaTraceOf(value8);
      return get_mediaTraceMark(value9, "thumb-load-end-js");
    }, env);
  }

  // F35220 · onPress
  function make35220(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r4 = r2[1];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = env;
        r3 = r3[1];
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F37869
  function make37869(env) {
    return H.capture(function fn37869(arg1, arg2, arg3, arg4) {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[2];
      const value3 = {x: null, y: null, width: null, height: null};
      value3.x = arg1;
      value3.y = arg2;
      value3.width = arg3;
      value3.height = arg4;
      return value(value2, value3);
    }, env);
  }

  return make2841(void 0);
};

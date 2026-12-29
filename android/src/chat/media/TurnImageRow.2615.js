// Metro 2615 · TurnImageRow
module.exports = function(H) {
  // F2616
  function make2616(env) {
    return H.capture(function module2615(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make17635(void 0);
      scope[10] = make17636(scope);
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
      const value13 = dependencies[7];
      const imported9 = metroRequire(value13);
      const get_messageImageCoverFill = imported9.messageImageCoverFill;
      const value14 = dependencies[8];
      const imported10 = metroRequire(value14);
      const get_MESSAGE_IMAGE_TILE_BOX = imported10.MESSAGE_IMAGE_TILE_BOX;
      const value15 = get_messageImageCoverFill(get_MESSAGE_IMAGE_TILE_BOX);
      scope[7] = value15;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_TurnImageRow = make17637(scope);
      const value16 = Reflect.apply(get_memo, get_default4, [fn_TurnImageRow]);
      exports.default = value16;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value17 = {row: null, singleUnavailable: null, viewAll: null, viewAllText: null, pressed: null};
      const value18 = {alignSelf: "stretch"};
      value17.row = value18;
      const value19 = {width: null, height: null};
      const value20 = dependencies[7];
      const imported11 = metroRequire(value20);
      const get_MESSAGE_IMAGE_TILE_SIZE = imported11.MESSAGE_IMAGE_TILE_SIZE;
      value19.width = get_MESSAGE_IMAGE_TILE_SIZE;
      const value21 = dependencies[7];
      const imported12 = metroRequire(value21);
      const get_MESSAGE_IMAGE_TILE_SIZE2 = imported12.MESSAGE_IMAGE_TILE_SIZE;
      value19.height = get_MESSAGE_IMAGE_TILE_SIZE2;
      value17.singleUnavailable = value19;
      const value22 = {alignSelf: "flex-end", marginTop: 6, paddingHorizontal: 10, paddingVertical: 3, borderWidth: null, borderRadius: 10};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value22.borderWidth = get_hairlineWidth;
      value17.viewAll = value22;
      const value23 = {fontSize: 11, lineHeight: 16};
      value17.viewAllText = value23;
      const value24 = {opacity: 0.6};
      value17.pressed = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value17]);
      scope[9] = value25;
      return void 0;
    }, env);
  }

  // F17635 · turnImageEntries
  function make17635(env) {
    return H.capture(function turnImageEntries(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r5 = arg1;
      r1 = arg3;
      r2[0] = r1;
      r1 = [];
      r2[1] = r1;
      r0 = null;
      if (!(r5 == r0)) {
        r4 = r5.forEach;
        r3 = make28102(r2);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r4 = arg2;
      if (!(r4 == r0)) {
        r3 = r4.forEach;
        r2 = make28103(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F17636 · _temp
  function make17636(env) {
    return H.capture(function _temp(arg1) {
      const value = env[6];
      const get_jsx = value.jsx;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[18];
      const value5 = value2(value4);
      const get_ImageCandidateStrip = value5.ImageCandidateStrip;
      const value6 = {group: null};
      value6.group = arg1;
      const get_id = arg1.id;
      return get_jsx(get_ImageCandidateStrip, value6, get_id);
    }, env);
  }

  // F17637 · TurnImageRow
  function make17637(env) {
    return H.capture(function TurnImageRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r14 = H.scope(env);
              r0 = arg1;
              r5 = r12[0];
              r2 = r12[1];
              r1 = r2[10];
              r11 = void 0;
              r1 = Reflect.apply(r5, r11, [r1]);
              r3 = r1.c;
              r1 = 46;
              r4 = Reflect.apply(r3, r11, [r1]);
              r15 = r0.images;
              r10 = r0.unavailableImages;
              r16 = r0.onRetryImage;
              r6 = r0.turn;
              r0 = r2[11];
              r0 = Reflect.apply(r5, r11, [r0]);
              r0 = r0.useSettledMeasured;
              r17 = 0;
              r8 = Reflect.apply(r0, r11, [r17]);
              r14[0] = r8;
              r0 = r2[12];
              r0 = Reflect.apply(r5, r11, [r0]);
              r0 = r0.useChatImagePreview;
              r9 = Reflect.apply(r0, r11, []);
              r14[1] = r9;
              r0 = r2[13];
              r0 = Reflect.apply(r5, r11, [r0]);
              r0 = r0.useAttachmentScope;
              r1 = Reflect.apply(r0, r11, []);
              r14[2] = r1;
              r0 = r2[14];
              r0 = Reflect.apply(r5, r11, [r0]);
              r0 = r0.useTheme;
              r0 = Reflect.apply(r0, r11, []);
              r13 = r0.colors;
              r14[3] = r13;
              r0 = r2[15];
              r0 = Reflect.apply(r5, r11, [r0]);
              r0 = r0.useT;
              r7 = Reflect.apply(r0, r11, []);
              r0 = r12[2];
              r3 = r0.useState;
              r0 = null;
              r3 = Reflect.apply(r3, r11, [r0]);
              r21 = r3;
              r18 = H.begin(r21);
              r3 = r21;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r3 = r18;
              r19 = r3 === r11;
              r3 = void 0;
              if (r19) { block = 225; continue; }
              r3 = r20;
            case 225:
              handler = -1;
              r20 = void 0;
              if (r19) { block = 255; continue; }
              step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
              r21 = r18;
              r21 = r21 === r11;
              r20 = void 0;
              r19 = r21;
              if (r21) { block = 255; continue; }
              r20 = r22;
              r19 = r21;
            case 255:
              handler = -1;
              r14[4] = r20;
              if (r19) { block = 265; continue; }
              H.close(r18, false);
            case 265:
              handler = -1;
              r18 = r4[0];
              if (!(r18 === r15)) { block = 287; continue; }
              r18 = r4[1];
              if (!(r18 === r6)) { block = 287; continue; }
              r19 = r4[2];
              block = 360; continue;
            case 287:
              handler = -1;
              if (r15 === r11) { block = 335; continue; }
              r2 = r2[16];
              r2 = Reflect.apply(r5, r11, [r2]);
              r5 = r2.multiCandidateGroupsOf;
              r18 = {turn: null, images: null};
              r18.turn = r6;
              r18.images = r15;
              r2 = [];
              r2[0] = r18;
              r2 = Reflect.apply(r5, r11, [r2]);
              block = 339; continue;
            case 335:
              handler = -1;
              r2 = [];
            case 339:
              handler = -1;
              r4[r17] = r15;
              r5 = 1;
              r4[r5] = r6;
              r5 = 2;
              r4[r5] = r2;
              r19 = r2;
            case 360:
              handler = -1;
              r2 = r4[3];
              if (!(r2 === r19)) { block = 374; continue; }
              r18 = r4[4];
              block = 488; continue;
            case 374:
              handler = -1;
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r5 = void 0;
              r28 = r5;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r5;
              r5 = r19;
              r6 = H.begin(r5);
            case 403:
              handler = -1;
              r20 = r5;
              step = H.next(r6); if (step) { r20 = step.value; } else { r6 = r20 = void 0; };
              r21 = r6;
              if (r21 === r11) { block = 471; continue; }
              handler = 464;
              r22 = r20.images;
              r20 = r22;
              r21 = H.begin(r20);
            case 429:
              handler = 464;
              r22 = r20;
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r22 = r21;
              if (r22 === r11) { block = 462; continue; }
              handler = 455;
              r22 = r2.add;
              r22 = Reflect.apply(r22, r2, [r23]);
              block = 429; continue;
            case 455:
              handler = 464;
              r20 = caught;
              H.close(r21, true);
              throw r20;
            case 462:
              handler = 464;
              block = 403; continue;
            case 464:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 471:
              handler = -1;
              r5 = 3;
              r4[r5] = r19;
              r5 = 4;
              r4[r5] = r2;
              r18 = r2;
            case 488:
              handler = -1;
              r14[5] = r18;
              r2 = r4[5];
              if (!(r2 === r18)) { block = 514; continue; }
              r2 = r4[6];
              if (!(r2 === r15)) { block = 514; continue; }
              r6 = r4[7];
              block = 562; continue;
            case 514:
              handler = -1;
              r5 = r15 == r0;
              r2 = void 0;
              if (r5) { block = 538; continue; }
              r20 = r15.filter;
              r5 = make28104(r14);
              r2 = Reflect.apply(r20, r15, [r5]);
            case 538:
              handler = -1;
              r5 = 5;
              r4[r5] = r18;
              r5 = 6;
              r4[r5] = r15;
              r5 = 7;
              r4[r5] = r2;
              r6 = r2;
            case 562:
              handler = -1;
              r2 = r4[8];
              if (!(r2 === r7)) { block = 576; continue; }
              r20 = r4[9];
              block = 602; continue;
            case 576:
              handler = -1;
              r2 = "chat.image.entry";
              r2 = Reflect.apply(r7, r11, [r2]);
              r5 = 8;
              r4[r5] = r7;
              r5 = 9;
              r4[r5] = r2;
              r20 = r2;
            case 602:
              handler = -1;
              r2 = r4[10];
              if (!(r2 === r20)) { block = 632; continue; }
              r2 = r4[11];
              if (!(r2 === r6)) { block = 632; continue; }
              r2 = r4[12];
              if (!(r2 === r10)) { block = 632; continue; }
              r18 = r4[13];
              block = 674; continue;
            case 632:
              handler = -1;
              r2 = r12[8];
              r2 = Reflect.apply(r2, r11, [r6, r10, r20]);
              r5 = 10;
              r4[r5] = r20;
              r5 = 11;
              r4[r5] = r6;
              r5 = 12;
              r4[r5] = r10;
              r5 = 13;
              r4[r5] = r2;
              r18 = r2;
            case 674:
              handler = -1;
              r2 = r4[14];
              if (!(r2 === r20)) { block = 704; continue; }
              r2 = r4[15];
              if (!(r2 === r15)) { block = 704; continue; }
              r2 = r4[16];
              if (!(r2 === r10)) { block = 704; continue; }
              r2 = r4[17];
              block = 746; continue;
            case 704:
              handler = -1;
              r5 = r12[8];
              r5 = Reflect.apply(r5, r11, [r15, r10, r20]);
              r6 = 14;
              r4[r6] = r20;
              r6 = 15;
              r4[r6] = r15;
              r6 = 16;
              r4[r6] = r10;
              r6 = 17;
              r4[r6] = r5;
              r2 = r5;
            case 746:
              handler = -1;
              r14[6] = r2;
              r5 = r4[18];
              if (!(r5 === r9)) { block = 764; continue; }
              r15 = r4[19];
              block = 786; continue;
            case 764:
              handler = -1;
              r5 = make28105(r14);
              r6 = 18;
              r4[r6] = r9;
              r6 = 19;
              r4[r6] = r5;
              r15 = r5;
            case 786:
              handler = -1;
              r5 = r4[20];
              if (!(r5 === r2)) { block = 844; continue; }
              r6 = r4[21];
              r9 = r1 == r0;
              r5 = void 0;
              if (r9) { block = 812; continue; }
              r5 = r1.api;
            case 812:
              handler = -1;
              if (!(r6 === r5)) { block = 844; continue; }
              r6 = r4[22];
              r9 = r1 == r0;
              r5 = void 0;
              if (r9) { block = 834; continue; }
              r5 = r1.sessionId;
            case 834:
              handler = -1;
              if (!(r6 === r5)) { block = 844; continue; }
              r10 = r4[23];
              block = 908; continue;
            case 844:
              handler = -1;
              r5 = 20;
              r4[r5] = r2;
              r5 = r1 == r0;
              r6 = void 0;
              if (r5) { block = 865; continue; }
              r6 = r1.api;
            case 865:
              handler = -1;
              r5 = 21;
              r4[r5] = r6;
              r5 = r1 == r0;
              r9 = void 0;
              if (r5) { block = 886; continue; }
              r9 = r1.sessionId;
            case 886:
              handler = -1;
              r5 = make28106(r14);
              r6 = 22;
              r4[r6] = r9;
              r6 = 23;
              r4[r6] = r5;
              r10 = r5;
            case 908:
              handler = -1;
              if (r1 == r0) { block = 917; continue; }
              r5 = r1.api;
            case 917:
              handler = -1;
              if (r1 == r0) { block = 926; continue; }
              r1 = r1.sessionId;
            case 926:
              handler = -1;
              r1 = r18.length;
              if (!(r1 === r17)) { block = 947; continue; }
              r1 = r19.length;
              if (r1 === r17) { block = 1778; continue; }
            case 947:
              handler = -1;
              r1 = r4[24];
              if (!(r1 === r8)) { block = 961; continue; }
              r6 = r4[25];
              block = 983; continue;
            case 961:
              handler = -1;
              r1 = make28107(r14);
              r5 = 24;
              r4[r5] = r8;
              r5 = 25;
              r4[r5] = r1;
              r6 = r1;
            case 983:
              handler = -1;
              r1 = r4[26];
              if (!(r1 === r19)) { block = 997; continue; }
              r5 = r4[27];
              block = 1028; continue;
            case 997:
              handler = -1;
              r9 = r19.map;
              r1 = r12[10];
              r1 = Reflect.apply(r9, r19, [r1]);
              r9 = 26;
              r4[r9] = r19;
              r9 = 27;
              r4[r9] = r1;
              r5 = r1;
            case 1028:
              handler = -1;
              r1 = r4[28];
              if (!(r1 === r18)) { block = 1074; continue; }
              r9 = r4[29];
              r1 = r8.value;
              if (!(r9 === r1)) { block = 1074; continue; }
              r1 = r4[30];
              if (!(r1 === r16)) { block = 1074; continue; }
              r1 = r4[31];
              if (!(r1 === r15)) { block = 1074; continue; }
              r9 = r4[32];
              block = 1235; continue;
            case 1074:
              handler = -1;
              r1 = r18.length;
              r17 = r1 > r17;
              r1 = null;
              if (!r17) { block = 1192; continue; }
              r17 = r12[6];
              r20 = r17.jsx;
              r17 = r12[4];
              r19 = r17.default;
              r17 = {entries: null, box: null, fill: null, availableWidth: null, onPressImage: null, onRetryImage: null, singleUnavailableStyle: null};
              r17.entries = r18;
              r22 = r12[0];
              r21 = r12[1];
              r21 = r21[8];
              r21 = Reflect.apply(r22, r11, [r21]);
              r21 = r21.MESSAGE_IMAGE_TILE_BOX;
              r17.box = r21;
              r21 = r12[7];
              r17.fill = r21;
              r21 = r8.value;
              r17.availableWidth = r21;
              r17.onPressImage = r15;
              r17.onRetryImage = r16;
              r21 = r12[9];
              r21 = r21.singleUnavailable;
              r17.singleUnavailableStyle = r21;
              r1 = Reflect.apply(r20, r11, [r19, r17]);
            case 1192:
              handler = -1;
              r17 = 28;
              r4[r17] = r18;
              r17 = r8.value;
              r8 = 29;
              r4[r8] = r17;
              r8 = 30;
              r4[r8] = r16;
              r8 = 31;
              r4[r8] = r15;
              r8 = 32;
              r4[r8] = r1;
              r9 = r1;
            case 1235:
              handler = -1;
              r8 = r4[33];
              r1 = r2.length;
              if (!(r8 === r1)) { block = 1281; continue; }
              r1 = r4[34];
              if (!(r1 === r13)) { block = 1281; continue; }
              r1 = r4[35];
              if (!(r1 === r10)) { block = 1281; continue; }
              r1 = r4[36];
              if (!(r1 === r7)) { block = 1281; continue; }
              r8 = r4[37];
              block = 1516; continue;
            case 1281:
              handler = -1;
              r15 = r2.length;
              r1 = 1;
              r15 = r15 > r1;
              r1 = null;
              if (!r15) { block = 1473; continue; }
              r18 = r12[6];
              r17 = r18.jsx;
              r15 = r12[3];
              r16 = r15.Pressable;
              r15 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 8, style: null, children: null};
              r15.onPress = r10;
              r19 = {count: null};
              r20 = r2.length;
              r19.count = r20;
              r22 = "imgver.viewAll";
              r19 = Reflect.apply(r7, r11, [r22, r19]);
              r15.accessibilityLabel = r19;
              r19 = make28108(r14);
              r15.style = r19;
              r20 = r18.jsx;
              r18 = r12[5];
              r19 = r18.default;
              r18 = {style: null, children: null};
              r21 = r12[9];
              r23 = r21.viewAllText;
              r21 = [];
              r21[0] = r23;
              r23 = {color: null};
              r24 = r13.textSecondary;
              r23.color = r24;
              r21[1] = r23;
              r18.style = r21;
              r21 = {count: null};
              r23 = r2.length;
              r21.count = r23;
              r21 = Reflect.apply(r7, r11, [r22, r21]);
              r18.children = r21;
              r18 = Reflect.apply(r20, r11, [r19, r18]);
              r15.children = r18;
              r1 = Reflect.apply(r17, r11, [r16, r15]);
            case 1473:
              handler = -1;
              r15 = r2.length;
              r2 = 33;
              r4[r2] = r15;
              r2 = 34;
              r4[r2] = r13;
              r2 = 35;
              r4[r2] = r10;
              r2 = 36;
              r4[r2] = r7;
              r2 = 37;
              r4[r2] = r1;
              r8 = r1;
            case 1516:
              handler = -1;
              r1 = r4[38];
              if (!(r1 === r3)) { block = 1530; continue; }
              r7 = r4[39];
              block = 1610; continue;
            case 1530:
              handler = -1;
              r1 = null;
              if (r3 === r1) { block = 1593; continue; }
              r2 = r12[6];
              r13 = r2.jsx;
              r10 = r12[0];
              r2 = r12[1];
              r2 = r2[17];
              r2 = Reflect.apply(r10, r11, [r2]);
              r10 = r2.ImagePickSheet;
              r2 = {entries: null, onClose: null};
              r2.entries = r3;
              r14 = make28109(r14);
              r2.onClose = r14;
              r1 = Reflect.apply(r13, r11, [r10, r2]);
            case 1593:
              handler = -1;
              r2 = 38;
              r4[r2] = r3;
              r2 = 39;
              r4[r2] = r1;
              r7 = r1;
            case 1610:
              handler = -1;
              r1 = r4[40];
              if (!(r1 === r9)) { block = 1656; continue; }
              r1 = r4[41];
              if (!(r1 === r8)) { block = 1656; continue; }
              r1 = r4[42];
              if (!(r1 === r7)) { block = 1656; continue; }
              r1 = r4[43];
              if (!(r1 === r6)) { block = 1656; continue; }
              r1 = r4[44];
              if (!(r1 === r5)) { block = 1656; continue; }
              r1 = r4[45];
              block = 1776; continue;
            case 1656:
              handler = -1;
              r2 = r12[6];
              r10 = r2.jsxs;
              r2 = r12[3];
              r3 = r2.View;
              r2 = {style: null, onLayout: null, children: null};
              r12 = r12[9];
              r12 = r12.row;
              r2.style = r12;
              r2.onLayout = r6;
              r12 = [];
              r12[0] = r5;
              r12[1] = r9;
              r12[2] = r8;
              r12[3] = r7;
              r2.children = r12;
              r2 = Reflect.apply(r10, r11, [r3, r2]);
              r3 = 40;
              r4[r3] = r9;
              r3 = 41;
              r4[r3] = r8;
              r3 = 42;
              r4[r3] = r7;
              r3 = 43;
              r4[r3] = r6;
              r3 = 44;
              r4[r3] = r5;
              r3 = 45;
              r4[r3] = r2;
              r1 = r2;
            case 1776:
              handler = -1;
              return r1;
            case 1778:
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

  // F28102
  function make28102(env) {
    return H.capture(function fn28102(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r6 = arg1;
      r3 = r5[1];
      r2 = r3.push;
      r1 = {key: null, label: null, image: null};
      r4 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = "turn-img-";
      r4 = arg2;
      r4 = Reflect.apply(r8, r7, [r4]);
      r1.key = r4;
      r4 = r6.name;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = r5[0];
      }
      r1.label = r4;
      r1.image = r6;
      r4 = r6.attachmentId;
      if (!(r4)) {
        r4 = {};
      } else {
        r5 = {attachmentId: null};
        r6 = r6.attachmentId;
        r5.attachmentId = r6;
        r4 = r5;
      }
      r10 = r1;
      r9 = r4;
      r4 = H.spread(r10, r9);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28103
  function make28103(env) {
    return H.capture(function fn28103(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r4 = arg1;
      r3 = r6[1];
      r2 = r3.push;
      r1 = {key: null, label: null, image: null, attachmentId: null};
      r5 = r4.attachmentId;
      r1.key = r5;
      r5 = r4.name;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = r6[0];
      }
      r1.label = r5;
      r6 = r4.mediaType;
      if (!(!(r6 == r0))) {
        r6 = "image/jpeg";
      }
      r5 = {mediaType: null, attachmentId: null};
      r5.mediaType = r6;
      r6 = r4.attachmentId;
      r5.attachmentId = r6;
      r6 = r4.name;
      if (!(r6)) {
        r6 = {};
      } else {
        r7 = {name: null};
        r8 = r4.name;
        r7.name = r8;
        r6 = r7;
      }
      r10 = r5;
      r9 = r6;
      r6 = H.spread(r10, r9);
      r1.image = r5;
      r4 = r4.attachmentId;
      r1.attachmentId = r4;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28104
  function make28104(env) {
    return H.capture(function fn28104(arg1) {
      const value = env[5];
      const get_has = value.has;
      const value2 = Reflect.apply(get_has, value, [arg1]);
      return !value2;
    }, env);
  }

  // F28105 · t6
  function make28105(env) {
    return H.capture(function t6(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = env;
      r4 = r2[1];
      r3 = r1.uri;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = "";
      }
      r2 = arg2;
      r1 = r1.label;
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r1, r2]);
      return r0;
    }, env);
  }

  // F28106 · t7
  function make28106(env) {
    return H.capture(function t7() {
      const value = env[4];
      const value2 = env[6];
      const get_map = value2.map;
      const value3 = make34635(env);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      value(value4);
      return void 0;
    }, env);
  }

  // F28107 · t8
  function make28107(env) {
    return H.capture(function t8(arg1) {
      const value = env[0];
      const get_report = value.report;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      return Reflect.apply(get_report, value, [get_width]);
    }, env);
  }

  // F28108 · style
  function make28108(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r2 = r0[9];
      r3 = r2.viewAll;
      r0 = [];
      r0[0] = r3;
      r3 = {borderColor: null};
      r4 = env;
      r4 = r4[3];
      r4 = r4.border;
      r3.borderColor = r4;
      r0[1] = r3;
      if (r1) {
        r1 = r2.pressed;
      }
      r0[2] = r1;
      return r0;
    }, env);
  }

  // F28109 · onClose
  function make28109(env) {
    return H.capture(function onClose() {
      const value = env[4];
      return value(null);
    }, env);
  }

  // F34635
  function make34635(env) {
    return H.capture(function fn34635(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r5 = r3.image;
            r4 = r3.uri;
            r0 = void 0;
            if (!(r4 === r0)) { block = 379; continue; }
            if (r5 === r0) { block = 379; continue; }
            r4 = env;
            r6 = r4[2];
            r1 = null;
            r2 = r6 == r1;
            r10 = void 0;
            if (r2) { block = 53; continue; }
            r10 = r6.api;
          case 53:
            r2 = r6 == r1;
            r4 = void 0;
            if (r2) { block = 67; continue; }
            r4 = r6.sessionId;
          case 67:
            r6 = r5.uri;
            if (!r6) { block = 94; continue; }
            r6 = r5.attachmentId;
            if (r6) { block = 94; continue; }
            r6 = r5.uri;
            block = 345; continue;
          case 94:
            r7 = r5.attachmentId;
            if (!r7) { block = 253; continue; }
            if (!r10) { block = 253; continue; }
            if (!r4) { block = 253; continue; }
            r7 = env.p;
            r8 = r7[0];
            r7 = r7[1];
            r7 = r7[9];
            r7 = Reflect.apply(r8, r0, [r7]);
            r9 = r7.attachmentResource;
            r8 = r9.peek;
            r7 = {session: null, sessionId: null};
            r10 = r10.session;
            r7.session = r10;
            r7.sessionId = r4;
            r4 = {attachmentId: null, mediaType: null, width: null, height: null, seedData: null};
            r10 = r5.attachmentId;
            r4.attachmentId = r10;
            r10 = r5.mediaType;
            r4.mediaType = r10;
            r10 = r5.width;
            r4.width = r10;
            r10 = r5.height;
            r4.height = r10;
            r10 = r5.data;
            r4.seedData = r10;
            r4 = Reflect.apply(r8, r9, [r7, r4]);
            r2 = r4 == r1;
            r8 = void 0;
            if (r2) { block = 245; continue; }
            r8 = r4.phase;
          case 245:
            r7 = "ready";
            if (r8 === r7) { block = 329; continue; }
          case 253:
            r7 = r5.data;
            r8 = "";
            r6 = r8;
            if (!(typeof r7 === "string")) { block = 345; continue; }
            r7 = r5.data;
            r6 = r8;
            if (r7 === r6) { block = 345; continue; }
            r10 = r5.mediaType;
            r9 = r5.data;
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = ";base64,";
            r5 = "data:";
            r6 = Reflect.apply(r8, r5, [r10, r7, r9]);
            block = 345; continue;
          case 329:
            r4 = r4.uri;
            if (!(r4 == r1)) { block = 342; continue; }
            r4 = "";
          case 342:
            r6 = r4;
          case 345:
            r5 = "";
            r4 = r3;
            if (r6 === r5) { block = 377; continue; }
            r5 = {};
            r13 = r5;
            r12 = r3;
            r7 = H.spread(r13, r12);
            H.own(r5, "uri", r6);
            r4 = r5;
          case 377:
            return r4;
          case 379:
            return r3;
        }
      }
    }, env);
  }

  return make2616(void 0);
};

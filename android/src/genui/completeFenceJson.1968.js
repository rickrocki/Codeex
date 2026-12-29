// Metro 1968 · completeFenceJson
module.exports = function(H) {
  // F1969
  function make1969(env) {
    return H.capture(function module1968(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make13782(void 0);
      scope[3] = make13783(void 0);
      scope[4] = make13784(scope);
      scope[5] = make13785(scope);
      scope[6] = make13786(scope);
      scope[7] = make13787(scope);
      scope[8] = make13789(void 0);
      scope[9] = make13790(scope);
      scope[10] = make13791(void 0);
      const fn_completeFenceJson = make13792(scope);
      scope[11] = fn_completeFenceJson;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.completeFenceJson = fn_completeFenceJson;
      exports.isCompleteJson = make13780(void 0);
      exports.repairFenceJson = make13781(scope);
      exports.trimToBalancedRoot = make13788(void 0);
      scope[0] = 32;
      scope[1] = 4096;
      return void 0;
    }, env);
  }

  // F13780 · isCompleteJson
  function make13780(env) {
    return H.capture(function isCompleteJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 25;
              r2 = arg1;
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r0 = Reflect.apply(r0, r1, [r2]);
              handler = -1;
              r0 = true;
              return r0;
            case 25:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F13781 · repairFenceJson
  function make13781(env) {
    return H.capture(function repairFenceJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              handler = 25;
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r0 = Reflect.apply(r0, r1, [r3]);
              handler = -1;
              r0 = null;
              return r0;
            case 25:
              handler = -1;
              r0 = caught;
              r0 = env;
              r2 = r0[7];
              r1 = false;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r3, r1]);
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

  // F13782 · isJsonSpace
  function make13782(env) {
    return H.capture(function isJsonSpace(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = " ";
      r0 = r3 === r2;
      if (!(r0)) {
        r2 = "\t";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "\n";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "\r";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F13783 · jsonStructureAt
  function make13783(env) {
    return H.capture(function jsonStructureAt(arg1, arg2) {
      var r0, r1, r2;
      r2 = arg2;
      r1 = arg1;
      r1 = r1[r2];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "\u0000";
      }
      r2 = "：";
      if (!(r1 === r2)) {
        r2 = "，";
        if (!(r1 === r2)) {
          r2 = "、";
          if (!(r1 === r2)) {
            r2 = "；";
            if (!(r1 === r2)) {
              return r1;
            }
          }
        }
        r1 = ",";
        return r1;
      }
      r1 = ":";
      return r1;
    }, env);
  }

  // F13784 · skipValuelessKeys
  function make13784(env) {
    return H.capture(function skipValuelessKeys(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = env;
              r15 = arg1;
              r14 = arguments[2];
              r13 = void 0;
              if (!(r14 === r13)) { block = 20; continue; }
              r14 = r15.length;
            case 20:
              handler = -1;
              r12 = arg2;
              if (!(r12 < r14)) { block = 354; continue; }
              r0 = r15[r12];
              r1 = 0;
              r11 = "\"";
              r10 = 1;
              r9 = ",";
              r8 = ":";
              r7 = globalThis;
              r6 = 2;
              r5 = "\\";
              r4 = 0;
              if (!(r0 === r11)) { block = 354; continue; }
            case 75:
              handler = -1;
              r3 = H.numeric(r12);
              r19 = H.inc(r3);
              r2 = r4;
              r0 = r19;
              if (!(r19 < r14)) { block = 146; continue; }
              r17 = r15[r19];
              r18 = r19;
              r0 = r18;
              if (r17 === r11) { block = 146; continue; }
            case 105:
              handler = -1;
              r19 = r15[r18];
              r17 = r18;
              if (r19 === r5) { block = 121; continue; }
              r19 = H.inc(r17);
              block = 125; continue;
            case 121:
              handler = -1;
              r19 = r17 + r6;
            case 125:
              handler = -1;
              r0 = r19;
              if (!(r19 < r14)) { block = 146; continue; }
              r17 = r15[r19];
              r18 = r19;
              r0 = r18;
              if (!(r17 === r11)) { block = 105; continue; }
            case 146:
              handler = -1;
              if (r0 >= r14) { block = 393; continue; }
              handler = 387;
              r19 = H.inc(r0);
              r18 = H.globalValue("JSON");
              r17 = r18.parse;
              r0 = r15.slice;
              r0 = Reflect.apply(r0, r15, [r3, r19]);
              r0 = Reflect.apply(r17, r18, [r0]);
              handler = -1;
              r0 = r19;
              if (!(r19 < r14)) { block = 244; continue; }
              r18 = r16[2];
              r17 = r15[r19];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r19;
              r0 = r18;
              if (!r17) { block = 244; continue; }
            case 212:
              handler = -1;
              r19 = H.inc(r18);
              r0 = r19;
              if (!(r19 < r14)) { block = 244; continue; }
              r20 = r16[2];
              r17 = r15[r19];
              r17 = Reflect.apply(r20, r13, [r17]);
              r18 = r19;
              r0 = r18;
              if (r17) { block = 212; continue; }
            case 244:
              handler = -1;
              r17 = r16[3];
              r18 = Reflect.apply(r17, r13, [r15, r0]);
              if (r18 === r8) { block = 362; continue; }
              r17 = Reflect.apply(r17, r13, [r15, r0]);
              if (!(r17 === r9)) { block = 358; continue; }
              r19 = H.inc(r0);
              r17 = r19;
              if (!(r19 < r14)) { block = 332; continue; }
              r18 = r16[2];
              r0 = r15[r19];
              r0 = Reflect.apply(r18, r13, [r0]);
              r18 = r19;
              r17 = r18;
              if (!r0) { block = 332; continue; }
            case 300:
              handler = -1;
              r19 = H.inc(r18);
              r17 = r19;
              if (!(r17 < r14)) { block = 332; continue; }
              r20 = r16[2];
              r0 = r15[r19];
              r0 = Reflect.apply(r20, r13, [r0]);
              r18 = r19;
              r17 = r18;
              if (r0) { block = 300; continue; }
            case 332:
              handler = -1;
              if (!(r17 < r14)) { block = 354; continue; }
              r4 = r2 + r10;
              r0 = r15[r17];
              r12 = r17;
              if (r0 === r11) { block = 75; continue; }
            case 354:
              handler = -1;
              r0 = null;
              return r0;
            case 358:
              handler = -1;
              r0 = null;
              return r0;
            case 362:
              handler = -1;
              r0 = null;
              if (!(r1 < r2)) { block = 385; continue; }
              r1 = {start: null, repairs: null};
              r1.start = r3;
              r1.repairs = r2;
              r0 = r1;
            case 385:
              handler = -1;
              return r0;
            case 387:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 393:
              handler = -1;
              r0 = null;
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

  // F13785 · scanFenceCandidate
  function make13785(env) {
    return H.capture(function scanFenceCandidate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, r86, r87, r88, r89, r90, r91, r92, r93, r94, r95, r96, r97;
      var r98, r99, r100, r101, r102, r103, r104, r105, r106, r107, r108;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r81 = env;
            r80 = arg1;
            r52 = arg2;
            r79 = arg3;
            r51 = [];
            r45 = [];
            r44 = r80.length;
            r13 = 0;
            r21 = r13 < r44;
            r48 = "";
            r6 = 1;
            r50 = "\"";
            r78 = "\\\"";
            r77 = "colon";
            r36 = void 0;
            r76 = "comma";
            r75 = ":";
            r74 = ",";
            r73 = "；";
            r72 = "、";
            r71 = "，";
            r70 = "：";
            r69 = "\u0000";
            r40 = null;
            r68 = "\r";
            r67 = "\n";
            r66 = "\t";
            r65 = " ";
            r14 = 2;
            r15 = 32;
            r64 = "\\";
            r63 = "]";
            r62 = "}";
            r61 = globalThis;
            r60 = ",}]:";
            r59 = "key";
            r58 = "value";
            r57 = "{}[],:\"";
            r56 = "[";
            r55 = "{";
            r17 = 0;
            r34 = false;
            r18 = 0;
            r54 = 0;
            r53 = 0;
            r37 = false;
            r38 = false;
            r39 = false;
            r35 = false;
            r41 = false;
            r19 = 0;
            r46 = 0;
            r49 = 0;
            r42 = false;
            r44 = r48;
            if (!r21) { block = 3184; continue; }
          case 213:
            r87 = r80[r17];
            r10 = r17;
            r30 = r34;
            r11 = r18;
            r86 = r54;
            r85 = r53;
            r27 = r37;
            r29 = r38;
            r32 = r39;
            r33 = r35;
            r47 = r48;
            if (r27) { block = 3078; continue; }
            if (r33) { block = 1490; continue; }
            r83 = r80[r10];
            if (!(r83 == r40)) { block = 270; continue; }
            r83 = r69;
          case 270:
            r82 = r75;
            if (r83 === r70) { block = 295; continue; }
            if (r83 === r71) { block = 292; continue; }
            if (r83 === r72) { block = 292; continue; }
            r82 = r83;
            if (!(r82 === r73)) { block = 295; continue; }
          case 292:
            r82 = r74;
          case 295:
            r90 = r85;
            r88 = r87;
            if (r82 === r88) { block = 311; continue; }
            r90 = H.inc(r85);
            r88 = r82;
          case 311:
            if (r88 === r50) { block = 1359; continue; }
            r20 = r88 === r55;
            if (r20) { block = 1258; continue; }
            if (r88 === r56) { block = 1258; continue; }
            if (r88 === r62) { block = 1021; continue; }
            if (r88 === r63) { block = 1021; continue; }
            if (r88 === r74) { block = 778; continue; }
            if (r88 === r75) { block = 747; continue; }
            r21 = r88 === r65;
            if (r21) { block = 374; continue; }
            r21 = r88 === r66;
          case 374:
            if (r21) { block = 381; continue; }
            r21 = r88 === r67;
          case 381:
            if (r21) { block = 388; continue; }
            r21 = r88 === r68;
          case 388:
            if (r21) { block = 950; continue; }
            r82 = r51.length;
            r5 = r82 - r6;
            r83 = r51[r5];
            r21 = r83 == r40;
            r82 = void 0;
            if (r21) { block = 422; continue; }
            r82 = r83.expecting;
          case 422:
            if (!(r82 === r58)) { block = 950; continue; }
            r1 = r10 + r6;
            r82 = r80.length;
            r5 = r1;
            if (!(r1 < r82)) { block = 647; continue; }
            r82 = r80[r1];
            r21 = r82 === r65;
            if (r21) { block = 463; continue; }
            r21 = r82 === r66;
          case 463:
            if (r21) { block = 470; continue; }
            r21 = r82 === r67;
          case 470:
            if (r21) { block = 477; continue; }
            r21 = r82 === r68;
          case 477:
            r5 = r1;
            if (r21) { block = 647; continue; }
            r83 = r57.includes;
            r84 = r80[r1];
            if (!(r84 == r40)) { block = 502; continue; }
            r84 = r69;
          case 502:
            r82 = r75;
            if (r84 === r70) { block = 527; continue; }
            if (r84 === r71) { block = 524; continue; }
            if (r84 === r72) { block = 524; continue; }
            r82 = r84;
            if (!(r82 === r73)) { block = 527; continue; }
          case 524:
            r82 = r74;
          case 527:
            r82 = Reflect.apply(r83, r57, [r82]);
            r3 = r1;
            r5 = r3;
            if (r82) { block = 647; continue; }
          case 541:
            r1 = r3 + r6;
            r82 = r80.length;
            r5 = r1;
            if (!(r1 < r82)) { block = 647; continue; }
            r82 = r80[r1];
            r21 = r82 === r65;
            if (r21) { block = 572; continue; }
            r21 = r82 === r66;
          case 572:
            if (r21) { block = 579; continue; }
            r21 = r82 === r67;
          case 579:
            if (r21) { block = 586; continue; }
            r21 = r82 === r68;
          case 586:
            r5 = r1;
            if (r21) { block = 647; continue; }
            r83 = r57.includes;
            r84 = r80[r1];
            if (!(r84 == r40)) { block = 608; continue; }
            r84 = r69;
          case 608:
            r82 = r75;
            if (r84 === r70) { block = 633; continue; }
            if (r84 === r71) { block = 630; continue; }
            if (r84 === r72) { block = 630; continue; }
            r82 = r84;
            if (!(r82 === r73)) { block = 633; continue; }
          case 630:
            r82 = r74;
          case 633:
            r82 = Reflect.apply(r83, r57, [r82]);
            r3 = r1;
            r5 = r3;
            if (!r82) { block = 541; continue; }
          case 647:
            r82 = r80.slice;
            r82 = Reflect.apply(r82, r80, [r10, r5]);
            r84 = new RegExp("^(?:true|false|null|-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)$", "");
            r83 = r84.test;
            r83 = Reflect.apply(r83, r84, [r82]);
            r23 = r30;
            if (r83) { block = 690; continue; }
            r23 = true;
          case 690:
            r83 = r51.length;
            r3 = r83 - r6;
            r83 = r51[r3];
            if (r83 === r36) { block = 713; continue; }
            r83.expecting = r76;
          case 713:
            r82 = r47 + r82;
            r5 = r5 - r6;
            r3 = r11;
            r84 = r86;
            r83 = r90;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            block = 3123; continue;
          case 747:
            r89 = r51.length;
            r1 = r89 - r6;
            r89 = r51[r1];
            if (r89 === r36) { block = 950; continue; }
            r89.expecting = r58;
            block = 950; continue;
          case 778:
            r2 = r10 + r6;
            r89 = r80.length;
            r1 = r2;
            if (!(r2 < r89)) { block = 886; continue; }
            r89 = r80[r2];
            r22 = r89 === r65;
            if (r22) { block = 809; continue; }
            r22 = r89 === r66;
          case 809:
            if (r22) { block = 816; continue; }
            r22 = r89 === r67;
          case 816:
            if (r22) { block = 823; continue; }
            r22 = r89 === r68;
          case 823:
            r0 = r2;
            r1 = r0;
            if (!r22) { block = 886; continue; }
          case 832:
            r2 = r0 + r6;
            r89 = r80.length;
            r1 = r2;
            if (!(r2 < r89)) { block = 886; continue; }
            r89 = r80[r2];
            r22 = r89 === r65;
            if (r22) { block = 863; continue; }
            r22 = r89 === r66;
          case 863:
            if (r22) { block = 870; continue; }
            r22 = r89 === r67;
          case 870:
            if (r22) { block = 877; continue; }
            r22 = r89 === r68;
          case 877:
            r0 = r2;
            r1 = r0;
            if (r22) { block = 832; continue; }
          case 886:
            r89 = r80.length;
            if (r1 === r89) { block = 986; continue; }
            r89 = r80[r1];
            if (r89 === r62) { block = 986; continue; }
            r89 = r80[r1];
            if (r89 === r63) { block = 986; continue; }
            r89 = r51.length;
            r1 = r89 - r6;
            r91 = r51[r1];
            if (r91 === r36) { block = 950; continue; }
            r92 = r91.closer;
            r89 = r58;
            if (!(r92 === r62)) { block = 944; continue; }
            r89 = r59;
          case 944:
            r91.expecting = r89;
          case 950:
            r82 = r47 + r88;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r90;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            block = 3123; continue;
          case 986:
            r83 = H.inc(r90);
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            r82 = r47;
            block = 3123; continue;
          case 1021:
            r89 = r51.length;
            r1 = r89 - r6;
            r91 = r51[r1];
            r22 = r91 == r40;
            r89 = void 0;
            if (r22) { block = 1049; continue; }
            r89 = r91.closer;
          case 1049:
            if (r89 === r88) { block = 1127; continue; }
            if (r52) { block = 1092; continue; }
            r82 = r47 + r88;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r90;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            block = 3123; continue;
          case 1092:
            r83 = H.inc(r90);
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            r82 = r47;
            block = 3123; continue;
          case 1127:
            r89 = r51.pop;
            r89 = Reflect.apply(r89, r51, []);
            r89 = r47 + r88;
            r91 = r51.length;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r90;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            r82 = r89;
            if (!(r91 === r13)) { block = 3123; continue; }
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r90;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            r82 = r89;
            if (!(r86 === r13)) { block = 3123; continue; }
            r84 = r89.length;
            r3 = r10 + r6;
            r5 = r10;
            r23 = r30;
            r83 = r90;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            r82 = r89;
            block = 3123; continue;
          case 1258:
            r89 = r51.length;
            r1 = r89 - r6;
            r89 = r51[r1];
            if (r89 === r36) { block = 1281; continue; }
            r89.expecting = r76;
          case 1281:
            r91 = r51.push;
            r92 = r63;
            if (!r20) { block = 1295; continue; }
            r92 = r62;
          case 1295:
            r89 = {closer: null, expecting: null};
            r89.closer = r92;
            r92 = r58;
            if (!r20) { block = 1314; continue; }
            r92 = r59;
          case 1314:
            r89.expecting = r92;
            r89 = Reflect.apply(r91, r51, [r89]);
            r82 = r47 + r88;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r90;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            block = 3123; continue;
          case 1359:
            r89 = r51.length;
            r1 = r89 - r6;
            r91 = r51[r1];
            r20 = r91 == r40;
            r89 = void 0;
            if (r20) { block = 1387; continue; }
            r89 = r91.expecting;
          case 1387:
            r20 = r89 === r59;
            if (!r20) { block = 1408; continue; }
            r89 = r81[4];
            r89 = Reflect.apply(r89, r36, [r80, r10]);
            if (!(r89 === r40)) { block = 1442; continue; }
          case 1408:
            r82 = r47 + r88;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r90;
            r24 = r27;
            r25 = false;
            r26 = r20;
            r21 = true;
            block = 3123; continue;
          case 1442:
            r88 = r89.repairs;
            r83 = r90 + r88;
            r89 = r89.start;
            r5 = r89 - r6;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r24 = r27;
            r25 = r29;
            r26 = r20;
            r21 = r33;
            r82 = r47;
            block = 3123; continue;
          case 1490:
            if (r87 === r64) { block = 3046; continue; }
            if (!(r87 === r50)) { block = 3013; continue; }
            r2 = r10 + r6;
            r88 = r80.length;
            r1 = r2;
            if (!(r2 < r88)) { block = 1612; continue; }
            r88 = r80[r2];
            r20 = r88 === r65;
            if (r20) { block = 1535; continue; }
            r20 = r88 === r66;
          case 1535:
            if (r20) { block = 1542; continue; }
            r20 = r88 === r67;
          case 1542:
            if (r20) { block = 1549; continue; }
            r20 = r88 === r68;
          case 1549:
            r0 = r2;
            r1 = r0;
            if (!r20) { block = 1612; continue; }
          case 1558:
            r4 = r0 + r6;
            r88 = r80.length;
            r1 = r4;
            if (!(r4 < r88)) { block = 1612; continue; }
            r88 = r80[r4];
            r20 = r88 === r65;
            if (r20) { block = 1589; continue; }
            r20 = r88 === r66;
          case 1589:
            if (r20) { block = 1596; continue; }
            r20 = r88 === r67;
          case 1596:
            if (r20) { block = 1603; continue; }
            r20 = r88 === r68;
          case 1603:
            r0 = r4;
            r1 = r0;
            if (r20) { block = 1558; continue; }
          case 1612:
            r88 = !r32;
            if (r32) { block = 1697; continue; }
            r89 = !r29;
            if (r29) { block = 1645; continue; }
            r91 = r60.includes;
            r90 = r80[r1];
            if (!(r90 == r40)) { block = 1640; continue; }
            r90 = r69;
          case 1640:
            r89 = Reflect.apply(r91, r60, [r90]);
          case 1645:
            if (r89) { block = 1694; continue; }
            r90 = r51.length;
            r0 = r90 - r6;
            r91 = r51[r0];
            r20 = r91 == r40;
            r90 = void 0;
            if (r20) { block = 1676; continue; }
            r90 = r91.closer;
          case 1676:
            r20 = r90 === r63;
            if (!r20) { block = 1691; continue; }
            r90 = r80[r1];
            r20 = r90 === r74;
          case 1691:
            r89 = r20;
          case 1694:
            r88 = r89;
          case 1697:
            r89 = r79.has;
            r89 = Reflect.apply(r89, r79, [r10]);
            if (r89) { block = 2981; continue; }
            if (r88) { block = 2721; continue; }
            r90 = H.globalValue("Math");
            r89 = r90.min;
            r88 = r80.length;
            r20 = r81[1];
            r1 = r10 + r20;
            r90 = Reflect.apply(r89, r90, [r88, r1]);
            r1 = r2;
            if (!(r2 < r90)) { block = 1843; continue; }
            r88 = r80[r2];
            r20 = r88 === r65;
            if (r20) { block = 1771; continue; }
            r20 = r88 === r66;
          case 1771:
            if (r20) { block = 1778; continue; }
            r20 = r88 === r67;
          case 1778:
            if (r20) { block = 1785; continue; }
            r20 = r88 === r68;
          case 1785:
            r0 = r2;
            r1 = r0;
            if (!r20) { block = 1843; continue; }
          case 1794:
            r2 = r0 + r6;
            r1 = r2;
            if (!(r2 < r90)) { block = 1843; continue; }
            r88 = r80[r2];
            r20 = r88 === r65;
            if (r20) { block = 1820; continue; }
            r20 = r88 === r66;
          case 1820:
            if (r20) { block = 1827; continue; }
            r20 = r88 === r67;
          case 1827:
            if (r20) { block = 1834; continue; }
            r20 = r88 === r68;
          case 1834:
            r0 = r2;
            r1 = r0;
            if (r20) { block = 1794; continue; }
          case 1843:
            r20 = r1 >= r90;
            r88 = true;
            if (r20) { block = 2715; continue; }
            if (r32) { block = 2675; continue; }
            r89 = r51.length;
            r2 = r89 - r6;
            r91 = r80[r1];
            if (!(r91 == r40)) { block = 1881; continue; }
            r91 = r69;
          case 1881:
            r89 = r75;
            if (r91 === r70) { block = 1906; continue; }
            if (r91 === r71) { block = 1903; continue; }
            if (r91 === r72) { block = 1903; continue; }
            r89 = r91;
            if (!(r89 === r73)) { block = 1906; continue; }
          case 1903:
            r89 = r74;
          case 1906:
            r88 = false;
            if (r89 === r75) { block = 2715; continue; }
            r89 = r80[r1];
            r12 = r1;
            r4 = r2;
            if (r89 === r62) { block = 1952; continue; }
            r89 = r80[r1];
            r12 = r1;
            r4 = r2;
            r0 = r12;
            r2 = r4;
            if (!(r89 === r63)) { block = 2162; continue; }
          case 1952:
            r89 = r51[r4];
            r9 = r12;
            r7 = r4;
            r88 = false;
            if (r89 === r36) { block = 2715; continue; }
            r91 = r80[r9];
            r89 = r89.closer;
            if (r91 === r89) { block = 1998; continue; }
            r16 = r7;
            r88 = false;
            if (r52) { block = 2002; continue; }
            block = 2715; continue;
          case 1998:
            r16 = r7 - r6;
          case 2002:
            r8 = r9 + r6;
            r9 = r8;
            if (!(r8 < r90)) { block = 2100; continue; }
            r89 = r80[r8];
            r20 = r89 === r65;
            if (r20) { block = 2028; continue; }
            r20 = r89 === r66;
          case 2028:
            if (r20) { block = 2035; continue; }
            r20 = r89 === r67;
          case 2035:
            if (r20) { block = 2042; continue; }
            r20 = r89 === r68;
          case 2042:
            r7 = r8;
            r9 = r7;
            if (!r20) { block = 2100; continue; }
          case 2051:
            r8 = r7 + r6;
            r9 = r8;
            if (!(r8 < r90)) { block = 2100; continue; }
            r89 = r80[r8];
            r20 = r89 === r65;
            if (r20) { block = 2077; continue; }
            r20 = r89 === r66;
          case 2077:
            if (r20) { block = 2084; continue; }
            r20 = r89 === r67;
          case 2084:
            if (r20) { block = 2091; continue; }
            r20 = r89 === r68;
          case 2091:
            r7 = r8;
            r9 = r7;
            if (r20) { block = 2051; continue; }
          case 2100:
            r20 = r9 >= r90;
            r88 = true;
            if (r20) { block = 2715; continue; }
            r88 = r52;
            if (r16 < r13) { block = 2715; continue; }
            r89 = r80[r9];
            r12 = r9;
            r4 = r16;
            if (r89 === r62) { block = 1952; continue; }
            r89 = r80[r9];
            r12 = r9;
            r4 = r16;
            r0 = r12;
            r2 = r4;
            if (r89 === r63) { block = 1952; continue; }
          case 2162:
            r91 = r80[r0];
            if (!(r91 == r40)) { block = 2173; continue; }
            r91 = r69;
          case 2173:
            r89 = r75;
            if (r91 === r70) { block = 2198; continue; }
            if (r91 === r71) { block = 2195; continue; }
            if (r91 === r72) { block = 2195; continue; }
            r89 = r91;
            if (!(r89 === r73)) { block = 2198; continue; }
          case 2195:
            r89 = r74;
          case 2198:
            r88 = false;
            if (!(r89 === r74)) { block = 2715; continue; }
            r89 = r51[r2];
            r88 = false;
            if (r89 === r36) { block = 2715; continue; }
            r4 = r0 + r6;
            r0 = r4;
            if (!(r4 < r90)) { block = 2318; continue; }
            r91 = r80[r4];
            r20 = r91 === r65;
            if (r20) { block = 2246; continue; }
            r20 = r91 === r66;
          case 2246:
            if (r20) { block = 2253; continue; }
            r20 = r91 === r67;
          case 2253:
            if (r20) { block = 2260; continue; }
            r20 = r91 === r68;
          case 2260:
            r2 = r4;
            r0 = r2;
            if (!r20) { block = 2318; continue; }
          case 2269:
            r4 = r2 + r6;
            r0 = r4;
            if (!(r4 < r90)) { block = 2318; continue; }
            r91 = r80[r4];
            r20 = r91 === r65;
            if (r20) { block = 2295; continue; }
            r20 = r91 === r66;
          case 2295:
            if (r20) { block = 2302; continue; }
            r20 = r91 === r67;
          case 2302:
            if (r20) { block = 2309; continue; }
            r20 = r91 === r68;
          case 2309:
            r2 = r4;
            r0 = r2;
            if (r20) { block = 2269; continue; }
          case 2318:
            r20 = r0 >= r90;
            r88 = true;
            if (r20) { block = 2715; continue; }
            r92 = r80[r0];
            r91 = r89.closer;
            r88 = true;
            if (r92 === r91) { block = 2715; continue; }
            r89 = r89.closer;
            if (r89 === r63) { block = 2645; continue; }
            r89 = r80[r0];
            r88 = false;
            if (!(r89 === r50)) { block = 2715; continue; }
            r89 = r81[4];
            r91 = Reflect.apply(r89, r36, [r80, r0, r90]);
            r89 = r0;
            if (r91 === r40) { block = 2398; continue; }
            r89 = r91.start;
          case 2398:
            r89 = H.inc(r89);
            r20 = r89 < r90;
            r88 = true;
            if (!r20) { block = 2715; continue; }
          case 2413:
            r91 = r80[r89];
            r93 = r89;
            if (r91 === r64) { block = 2621; continue; }
            r91 = r80[r93];
            if (r91 === r50) { block = 2473; continue; }
            r92 = r80[r93];
            r91 = r92.charCodeAt;
            r91 = Reflect.apply(r91, r92, [r13]);
            r20 = r91 < r15;
            r88 = false;
            if (r20) { block = 2715; continue; }
            r91 = H.inc(r93);
            r92 = r91;
            block = 2628; continue;
          case 2473:
            r96 = H.inc(r93);
            r94 = r96;
            if (!(r96 < r90)) { block = 2569; continue; }
            r95 = r80[r96];
            r20 = r95 === r65;
            if (r20) { block = 2498; continue; }
            r20 = r95 === r66;
          case 2498:
            if (r20) { block = 2505; continue; }
            r20 = r95 === r67;
          case 2505:
            if (r20) { block = 2512; continue; }
            r20 = r95 === r68;
          case 2512:
            r95 = r96;
            r94 = r95;
            if (!r20) { block = 2569; continue; }
          case 2521:
            r96 = H.inc(r95);
            r94 = r96;
            if (!(r96 < r90)) { block = 2569; continue; }
            r97 = r80[r96];
            r20 = r97 === r65;
            if (r20) { block = 2546; continue; }
            r20 = r97 === r66;
          case 2546:
            if (r20) { block = 2553; continue; }
            r20 = r97 === r67;
          case 2553:
            if (r20) { block = 2560; continue; }
            r20 = r97 === r68;
          case 2560:
            r95 = r96;
            r94 = r95;
            if (r20) { block = 2521; continue; }
          case 2569:
            r20 = r94 >= r90;
            if (r20) { block = 2616; continue; }
            r95 = r80[r94];
            if (!(r95 == r40)) { block = 2587; continue; }
            r95 = r69;
          case 2587:
            r94 = r75;
            if (r95 === r70) { block = 2612; continue; }
            if (r95 === r71) { block = 2609; continue; }
            if (r95 === r72) { block = 2609; continue; }
            r94 = r95;
            if (!(r94 === r73)) { block = 2612; continue; }
          case 2609:
            r94 = r74;
          case 2612:
            r20 = r94 === r75;
          case 2616:
            r88 = r20;
            block = 2715; continue;
          case 2621:
            r91 = r93 + r14;
            r92 = r91;
          case 2628:
            r20 = r92 < r90;
            r89 = r91;
            r88 = true;
            if (r20) { block = 2413; continue; }
            block = 2715; continue;
          case 2645:
            r91 = new RegExp("[\"[{tfn\\-0-9]", "");
            r90 = r91.test;
            r89 = r80[r0];
            r88 = Reflect.apply(r90, r91, [r89]);
            block = 2715; continue;
          case 2675:
            r90 = r80[r1];
            if (!(r90 == r40)) { block = 2686; continue; }
            r90 = r69;
          case 2686:
            r89 = r75;
            if (r90 === r70) { block = 2711; continue; }
            if (r90 === r71) { block = 2708; continue; }
            if (r90 === r72) { block = 2708; continue; }
            r89 = r90;
            if (!(r89 === r73)) { block = 2711; continue; }
          case 2708:
            r89 = r74;
          case 2711:
            r88 = r89 === r75;
          case 2715:
            if (!r88) { block = 2981; continue; }
          case 2721:
            r88 = r47 + r87;
            r89 = r51.length;
            r1 = r89 - r6;
            r89 = r51[r1];
            if (r32) { block = 2905; continue; }
            r90 = r51.length;
            r1 = r90 - r6;
            r90 = r51[r1];
            if (r90 === r36) { block = 2767; continue; }
            r90.expecting = r76;
          case 2767:
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r85;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = false;
            r82 = r88;
            if (r89 === r36) { block = 3123; continue; }
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r85;
            r24 = r27;
            r26 = r32;
            r21 = false;
            r82 = r88;
            r25 = r29;
            if (!r25) { block = 3123; continue; }
            r90 = r45.length;
            r20 = r81[0];
            if (!(r90 === r20)) { block = 2861; continue; }
            r90 = r45.shift;
            r90 = Reflect.apply(r90, r45, []);
          case 2861:
            r90 = r45.push;
            r90 = Reflect.apply(r90, r45, [r10]);
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r85;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = false;
            r82 = r88;
            block = 3123; continue;
          case 2905:
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r85;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = false;
            r82 = r88;
            if (r89 === r36) { block = 3123; continue; }
            r89.expecting = r77;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r85;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = false;
            r82 = r88;
            block = 3123; continue;
          case 2981:
            r82 = r47 + r78;
            r83 = H.inc(r85);
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r24 = r27;
            r25 = true;
            r26 = r32;
            r21 = r33;
            block = 3123; continue;
          case 3013:
            r82 = r47 + r87;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r85;
            r24 = r27;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            block = 3123; continue;
          case 3046:
            r82 = r47 + r87;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r85;
            r24 = true;
            r25 = r29;
            r26 = r32;
            r21 = r33;
            block = 3123; continue;
          case 3078:
            r27 = r29;
            if (!r33) { block = 3093; continue; }
            r27 = r29;
            if (!(r87 === r50)) { block = 3093; continue; }
            r27 = true;
          case 3093:
            r82 = r47 + r87;
            r25 = r27;
            r5 = r10;
            r23 = r30;
            r3 = r11;
            r84 = r86;
            r83 = r85;
            r24 = false;
            r26 = r32;
            r21 = r33;
          case 3123:
            r17 = r5 + r6;
            r47 = r80.length;
            r34 = r23;
            r18 = r3;
            r54 = r84;
            r53 = r83;
            r37 = r24;
            r38 = r25;
            r39 = r26;
            r35 = r21;
            r48 = r82;
            r41 = r34;
            r19 = r18;
            r46 = r54;
            r49 = r53;
            r42 = r35;
            r44 = r48;
            if (r17 < r47) { block = 213; continue; }
          case 3184:
            r47 = r49;
            r48 = r44;
            if (!r52) { block = 3268; continue; }
            r53 = r49;
            r52 = r44;
            if (!r42) { block = 3209; continue; }
            r52 = r44 + r50;
            r53 = H.inc(r49);
          case 3209:
            r44 = r51.length;
            r50 = r53;
            r49 = r52;
            r47 = r50;
            r48 = r49;
            if (!(r44 > r13)) { block = 3268; continue; }
          case 3230:
            r44 = r51.pop;
            r44 = Reflect.apply(r44, r51, []);
            r44 = r44.closer;
            r49 = r49 + r44;
            r50 = H.inc(r50);
            r44 = r51.length;
            r47 = r50;
            r48 = r49;
            if (r44 > r13) { block = 3230; continue; }
          case 3268:
            r44 = {text: null, repairs: null, rootEnd: null, rawRootEnd: null, choices: null, unfinishedString: null, invalidValue: null};
            r44.text = r48;
            r44.repairs = r47;
            r44.rootEnd = r46;
            r44.rawRootEnd = r19;
            r44.choices = r45;
            r44.unfinishedString = r42;
            r44.invalidValue = r41;
            return r44;
        }
      }
    }, env);
  }

  // F13786 · originalJsonPrefix
  function make13786(env) {
    return H.capture(function originalJsonPrefix(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r18 = env;
              r17 = arg1;
              r16 = [];
              r0 = r17.length;
              r15 = 0;
              r0 = r15 < r0;
              r13 = 1;
              r12 = "\"";
              r10 = "\\";
              r9 = "}";
              r8 = "]";
              r7 = "[";
              r6 = "{";
              r5 = void 0;
              r4 = 0;
              r3 = false;
              r2 = false;
              r1 = false;
              if (!r0) { block = 375; continue; }
            case 72:
              handler = -1;
              r24 = r17[r4];
              r0 = r4;
              r23 = r3;
              r19 = r2;
              r25 = r1;
              r22 = r23;
              r21 = false;
              r20 = r25;
              if (r19) { block = 350; continue; }
              if (r25) { block = 317; continue; }
              r26 = r23;
              if (r23) { block = 154; continue; }
              r27 = r18[2];
              r27 = Reflect.apply(r27, r5, [r24]);
              r22 = r23;
              r21 = r19;
              r20 = r25;
              if (r27) { block = 350; continue; }
              r26 = true;
              if (r24 === r6) { block = 154; continue; }
              r26 = true;
              if (r24 === r7) { block = 154; continue; }
              r27 = null;
              return r27;
            case 154:
              handler = -1;
              r22 = r26;
              r21 = r19;
              r20 = true;
              if (r24 === r12) { block = 350; continue; }
              r29 = r24 === r6;
              if (r29) { block = 287; continue; }
              if (r24 === r7) { block = 287; continue; }
              if (r24 === r9) { block = 200; continue; }
              r22 = r26;
              r21 = r19;
              r20 = r25;
              if (!(r24 === r8)) { block = 350; continue; }
            case 200:
              handler = -1;
              r27 = r16.pop;
              r27 = Reflect.apply(r27, r16, []);
              if (!(r27 === r24)) { block = 283; continue; }
              r27 = r16.length;
              r22 = r26;
              r21 = r19;
              r20 = r25;
              if (!(r27 === r15)) { block = 350; continue; }
              r28 = r17.slice;
              r27 = r0 + r13;
              r28 = Reflect.apply(r28, r17, [r15, r27]);
              r27 = r28.trimEnd;
              r27 = Reflect.apply(r27, r28, []);
              handler = 277;
              r28 = globalThis;
              r30 = H.globalValue("JSON");
              r28 = r30.parse;
              r28 = Reflect.apply(r28, r30, [r27]);
              handler = -1;
              return r27;
            case 277:
              handler = -1;
              r27 = caught;
              r27 = null;
              return r27;
            case 283:
              handler = -1;
              r27 = null;
              return r27;
            case 287:
              handler = -1;
              r28 = r16.push;
              r27 = r8;
              if (!r29) { block = 301; continue; }
              r27 = r9;
            case 301:
              handler = -1;
              r27 = Reflect.apply(r28, r16, [r27]);
              r22 = r26;
              r21 = r19;
              r20 = r25;
              block = 350; continue;
            case 317:
              handler = -1;
              r22 = r23;
              r21 = true;
              r20 = r25;
              if (r24 === r10) { block = 350; continue; }
              r22 = r23;
              r21 = r19;
              r20 = r25;
              if (!(r24 === r12)) { block = 350; continue; }
              r22 = r23;
              r21 = r19;
              r20 = false;
            case 350:
              handler = -1;
              r4 = r0 + r13;
              r0 = r17.length;
              r3 = r22;
              r2 = r21;
              r1 = r20;
              if (r4 < r0) { block = 72; continue; }
            case 375:
              handler = -1;
              r0 = null;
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

  // F13787 · scanFenceJson
  function make13787(env) {
    return H.capture(function scanFenceJson(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r12 = arg1;
              r1 = arg2;
              r11 = void 0;
              r4 = void 0;
              r13 = void 0;
              r0 = r14[6];
              r2 = Reflect.apply(r0, r11, [r12]);
              r0 = null;
              if (!(r2 === r0)) { block = 554; continue; }
              r10 = [];
              r3 = [];
              r10[0] = r3;
              r4 = null;
              r3 = r14[0];
              r9 = 0;
              if (!(r9 < r3)) { block = 518; continue; }
              r3 = r10.length;
              r3 = r3 > r9;
              r8 = 1;
              r7 = -1;
              r6 = globalThis;
              r5 = 0;
              if (!r3) { block = 518; continue; }
            case 88:
              handler = -1;
              r3 = r10.pop;
              r18 = Reflect.apply(r3, r10, []);
              r15 = r14[5];
              r3 = H.globalValue("Set");
              r16 = void 0;
              r26 = r16;
              r25 = r18;
              r3 = Reflect.construct(r3, [r25]);
              r3 = H.isObject(r3) ? r3 : r16;
              r15 = Reflect.apply(r15, r11, [r12, r1, r3]);
              r16 = r15.repairs;
              r3 = r5;
              if (!(r16 > r9)) { block = 214; continue; }
              r16 = r18.length;
              if (!(r16 > r9)) { block = 164; continue; }
              r16 = r15.unfinishedString;
              if (r16) { block = 214; continue; }
            case 164:
              handler = 212;
              r19 = H.globalValue("JSON");
              r17 = r19.parse;
              r16 = r15.text;
              r16 = Reflect.apply(r17, r19, [r16]);
              r16 = {text: null, repairs: null};
              r17 = r15.text;
              r16.text = r17;
              r17 = r15.repairs;
              r16.repairs = r17;
              handler = -1;
              return r16;
            case 212:
              handler = -1;
              r16 = caught;
            case 214:
              handler = -1;
              if (!r1) { block = 349; continue; }
              r16 = r15.rootEnd;
              if (!(r16 > r9)) { block = 349; continue; }
              r16 = r4;
              if (r16 === r0) { block = 256; continue; }
              r17 = r15.rawRootEnd;
              r16 = r4;
              r16 = r16.rawEnd;
              if (!(r17 > r16)) { block = 349; continue; }
            case 256:
              handler = -1;
              r19 = r15.text;
              r17 = r19.slice;
              r16 = r15.rootEnd;
              r17 = Reflect.apply(r17, r19, [r9, r16]);
              r16 = r17.trimEnd;
              r17 = Reflect.apply(r16, r17, []);
              handler = 347;
              r19 = H.globalValue("JSON");
              r16 = r19.parse;
              r16 = Reflect.apply(r16, r19, [r17]);
              r16 = {text: null, repairs: null, rawEnd: null};
              r16.text = r17;
              r17 = r15.repairs;
              r17 = r17 + r8;
              r16.repairs = r17;
              r17 = r15.rawRootEnd;
              r16.rawEnd = r17;
              r4 = r16;
              block = 349; continue;
            case 347:
              handler = -1;
              r16 = caught;
            case 349:
              handler = -1;
              r16 = r15.invalidValue;
              if (r16) { block = 491; continue; }
              r16 = r18.length;
              r16 = r16 - r8;
              r17 = r18[r16];
              if (!(r17 == r0)) { block = 381; continue; }
              r17 = r7;
            case 381:
              handler = -1;
              r19 = r15.choices;
              r15 = r19;
              r16 = H.begin(r15);
            case 393:
              handler = -1;
              r19 = r15;
              step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
              r20 = r16;
              if (r20 === r11) { block = 457; continue; }
              handler = 450;
              r13 = r19;
              if (!(r19 > r17)) { block = 448; continue; }
              r20 = r10.push;
              r19 = [];
              r25 = r19;
              r24 = r18;
              r23 = 0;
              r22 = H.append(r25, r24, r23);
              r21 = r13;
              H.own(r19, r22, r21, true);
              r19 = Reflect.apply(r20, r10, [r19]);
            case 448:
              handler = 450;
              block = 393; continue;
            case 450:
              handler = -1;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 457:
              handler = -1;
              r15 = r10.length;
              r17 = r14[0];
              if (!(r15 > r17)) { block = 491; continue; }
              r16 = r10.splice;
              r15 = r10.length;
              r15 = r15 - r17;
              r15 = Reflect.apply(r16, r10, [r9, r15]);
            case 491:
              handler = -1;
              r15 = r3 + r8;
              r3 = r14[0];
              if (!(r15 < r3)) { block = 518; continue; }
              r3 = r10.length;
              r5 = r15;
              if (r3 > r9) { block = 88; continue; }
            case 518:
              handler = -1;
              r3 = r4;
              if (!(r3 === r0)) { block = 527; continue; }
              return r0;
            case 527:
              handler = -1;
              r3 = {text: null, repairs: null};
              r5 = r4.text;
              r3.text = r5;
              r4 = r4.repairs;
              r3.repairs = r4;
              return r3;
            case 554:
              handler = -1;
              r0 = null;
              if (!r1) { block = 576; continue; }
              r1 = {text: null, repairs: 1};
              r1.text = r2;
              r0 = r1;
            case 576:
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

  // F13788 · trimToBalancedRoot
  function make13788(env) {
    return H.capture(function trimToBalancedRoot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r25 = arg1;
            r24 = [];
            r17 = r25.length;
            r4 = 0;
            r6 = r4 < r17;
            r2 = 1;
            r23 = "\"";
            r22 = "\\";
            r21 = "}";
            r20 = "]";
            r19 = "[";
            r18 = "{";
            r0 = 0;
            r11 = false;
            r12 = false;
            r13 = false;
            if (!r6) { block = 352; continue; }
          case 67:
            r17 = r25[r0];
            r3 = r0;
            r10 = r11;
            r9 = r12;
            r8 = r13;
            r5 = r10;
            r7 = false;
            r6 = r8;
            if (r9) { block = 327; continue; }
            if (r8) { block = 294; continue; }
            r5 = true;
            r7 = r9;
            r6 = true;
            if (r17 === r23) { block = 327; continue; }
            if (r17 === r18) { block = 274; continue; }
            if (r17 === r19) { block = 254; continue; }
            if (r17 === r21) { block = 151; continue; }
            r5 = r10;
            r7 = r9;
            r6 = r8;
            if (!(r17 === r20)) { block = 327; continue; }
          case 151:
            r26 = r24.length;
            r1 = r26 - r2;
            r26 = r24[r1];
            if (!(r26 === r17)) { block = 250; continue; }
            r26 = r24.pop;
            r26 = Reflect.apply(r26, r24, []);
            r26 = r24.length;
            r5 = r10;
            r7 = r9;
            r6 = r8;
            if (!(r26 === r4)) { block = 327; continue; }
            r5 = r10;
            r7 = r9;
            r6 = r8;
            if (!r10) { block = 327; continue; }
            r1 = r3 + r2;
            r26 = r25.length;
            if (r1 >= r26) { block = 246; continue; }
            r26 = r25.slice;
            r27 = Reflect.apply(r26, r25, [r4, r1]);
            r26 = r27.trim;
            r26 = Reflect.apply(r26, r27, []);
            return r26;
          case 246:
            r16 = null;
            return r16;
          case 250:
            r16 = null;
            return r16;
          case 254:
            r26 = r24.push;
            r26 = Reflect.apply(r26, r24, [r20]);
            r5 = true;
            r7 = r9;
            r6 = r8;
            block = 327; continue;
          case 274:
            r26 = r24.push;
            r26 = Reflect.apply(r26, r24, [r21]);
            r5 = true;
            r7 = r9;
            r6 = r8;
            block = 327; continue;
          case 294:
            r5 = r10;
            r7 = true;
            r6 = r8;
            if (r17 === r22) { block = 327; continue; }
            r5 = r10;
            r7 = r9;
            r6 = r8;
            if (!(r17 === r23)) { block = 327; continue; }
            r5 = r10;
            r7 = r9;
            r6 = false;
          case 327:
            r0 = r3 + r2;
            r17 = r25.length;
            r11 = r5;
            r12 = r7;
            r13 = r6;
            if (r0 < r17) { block = 67; continue; }
          case 352:
            r13 = null;
            return r13;
        }
      }
    }, env);
  }

  // F13789 · repairWrappedMemberKey
  function make13789(env) {
    return H.capture(function repairWrappedMemberKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r7 = void 0;
              r10 = void 0;
              r1 = void 0;
              r3 = void 0;
              r2 = new RegExp("\\[\\s*\"", "");
              r0 = r2.test;
              r0 = Reflect.apply(r0, r2, [r6]);
              if (r0) { block = 42; continue; }
              r0 = null;
              return r0;
            case 42:
              handler = -1;
              r21 = [];
              r0 = r6.length;
              r4 = 0;
              r0 = r4 < r0;
              r22 = -1;
              r20 = 1;
              r13 = "\"";
              r11 = "\\";
              r19 = ":";
              r18 = ",";
              r17 = "]";
              r16 = "[";
              r9 = "}";
              r15 = "{";
              r8 = 0;
              r5 = false;
              r2 = false;
              if (!r0) { block = 338; continue; }
            case 120:
              handler = -1;
              r28 = r6[r8];
              r0 = r8;
              r27 = r22;
              r23 = r5;
              r29 = r2;
              if (r29) { block = 237; continue; }
              r26 = r0;
              r25 = r23;
              r24 = true;
              if (r28 === r13) { block = 313; continue; }
              if (r28 === r15) { block = 190; continue; }
              if (r28 === r9) { block = 190; continue; }
              if (r28 === r16) { block = 190; continue; }
              if (r28 === r17) { block = 190; continue; }
              if (r28 === r18) { block = 190; continue; }
              r26 = r27;
              r25 = r23;
              r24 = r29;
              if (!(r28 === r19)) { block = 313; continue; }
            case 190:
              handler = -1;
              r31 = r21.push;
              r30 = {kind: null, start: null, end: null};
              r30.kind = r28;
              r30.start = r0;
              r32 = r0 + r20;
              r30.end = r32;
              r30 = Reflect.apply(r31, r21, [r30]);
              r26 = r27;
              r25 = r23;
              r24 = r29;
              block = 313; continue;
            case 237:
              handler = -1;
              r26 = r27;
              r25 = false;
              r24 = r29;
              if (r23) { block = 313; continue; }
              r26 = r27;
              r25 = true;
              r24 = r29;
              if (r28 === r11) { block = 313; continue; }
              r26 = r27;
              r25 = r23;
              r24 = r29;
              if (!(r28 === r13)) { block = 313; continue; }
              r29 = r21.push;
              r28 = {kind: "string", start: null, end: null};
              r28.start = r27;
              r30 = r0 + r20;
              r28.end = r30;
              r28 = Reflect.apply(r29, r21, [r28]);
              r26 = r27;
              r25 = r23;
              r24 = false;
            case 313:
              handler = -1;
              r8 = r0 + r20;
              r0 = r6.length;
              r22 = r26;
              r5 = r25;
              r2 = r24;
              if (r8 < r0) { block = 120; continue; }
            case 338:
              handler = -1;
              r14 = [];
              r8 = [];
              r2 = r21;
              r5 = H.begin(r2);
              r0 = null;
            case 354:
              handler = -1;
              r11 = r2;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r12 = r5;
              if (r12 === r7) { block = 506; continue; }
              handler = 499;
              r10 = r11;
              r11 = r11.kind;
              if (r11 === r9) { block = 468; continue; }
              r11 = r10;
              r11 = r11.kind;
              if (r11 === r17) { block = 468; continue; }
              r12 = r14.push;
              r11 = r8.length;
              r11 = r11 - r20;
              r11 = r8[r11];
              if (!(r11 == r0)) { block = 419; continue; }
              r11 = null;
            case 419:
              handler = 499;
              r11 = Reflect.apply(r12, r14, [r11]);
              r11 = r10;
              r11 = r11.kind;
              if (r11 === r15) { block = 448; continue; }
              r11 = r10;
              r11 = r11.kind;
              if (!(r11 === r16)) { block = 466; continue; }
            case 448:
              handler = 499;
              r12 = r8.push;
              r11 = r10;
              r11 = r11.kind;
              r11 = Reflect.apply(r12, r8, [r11]);
            case 466:
              handler = 499;
              block = 354; continue;
            case 468:
              handler = 499;
              r12 = r14.push;
              r11 = r8.pop;
              r11 = Reflect.apply(r11, r8, []);
              if (!(r11 == r0)) { block = 489; continue; }
              r11 = null;
            case 489:
              handler = 499;
              r11 = Reflect.apply(r12, r14, [r11]);
              block = 354; continue;
            case 499:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 506:
              handler = -1;
              r2 = [];
              r5 = r21.length;
              r13 = 2;
              r8 = r13 < r5;
              r12 = 3;
              r5 = "";
              r11 = "string";
              r10 = 0;
              if (!r8) { block = 855; continue; }
            case 541:
              handler = -1;
              r26 = r21[r10];
              r8 = r10 + r20;
              r24 = r21[r8];
              r9 = r10 + r13;
              r25 = r21[r9];
              r22 = r26.kind;
              r23 = r10;
              r8 = r23;
              if (!(r22 === r16)) { block = 832; continue; }
              r22 = r24.kind;
              r8 = r23;
              if (!(r22 === r11)) { block = 832; continue; }
              r22 = r25.kind;
              r8 = r23;
              if (!(r22 === r17)) { block = 832; continue; }
              r28 = r6.slice;
              r27 = r26.end;
              r22 = r24.start;
              r27 = Reflect.apply(r28, r6, [r27, r22]);
              r22 = r27.trim;
              r22 = Reflect.apply(r22, r27, []);
              r8 = r23;
              if (!(r22 === r5)) { block = 832; continue; }
              r28 = r6.slice;
              r27 = r24.end;
              r22 = r25.start;
              r27 = Reflect.apply(r28, r6, [r27, r22]);
              r22 = r27.trim;
              r22 = Reflect.apply(r22, r27, []);
              r8 = r23;
              if (!(r22 === r5)) { block = 832; continue; }
              r22 = r23 - r20;
              r22 = r21[r22];
              r8 = r23;
              if (r22 === r7) { block = 832; continue; }
              r27 = r22.kind;
              if (r27 === r15) { block = 728; continue; }
              r22 = r22.kind;
              r8 = r23;
              if (!(r22 === r18)) { block = 832; continue; }
            case 728:
              handler = -1;
              r22 = r14[r23];
              r8 = r23;
              if (!(r22 === r15)) { block = 832; continue; }
              r22 = r23 + r12;
              r22 = r21[r22];
              r8 = r23;
              if (r22 === r7) { block = 832; continue; }
              r22 = r22.kind;
              r8 = r23;
              if (!(r22 === r19)) { block = 832; continue; }
              r23 = r2.push;
              r22 = {from: null, to: null, key: null};
              r26 = r26.start;
              r22.from = r26;
              r25 = r25.end;
              r22.to = r25;
              r26 = r6.slice;
              r25 = r24.start;
              r24 = r24.end;
              r24 = Reflect.apply(r26, r6, [r25, r24]);
              r22.key = r24;
              r22 = Reflect.apply(r23, r2, [r22]);
              r8 = r9;
            case 832:
              handler = -1;
              r22 = r8 + r20;
              r9 = r21.length;
              r8 = r22 + r13;
              r10 = r22;
              if (r8 < r9) { block = 541; continue; }
            case 855:
              handler = -1;
              r8 = r2.length;
              if (r8 === r4) { block = 980; continue; }
              r1 = r5;
              r3 = 0;
              r4 = r2;
              r5 = H.begin(r4);
            case 875:
              handler = -1;
              r8 = r4;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r7) { block = 939; continue; }
              handler = 932;
              r10 = r1;
              r12 = r6.slice;
              r11 = r3;
              r9 = r8.from;
              r11 = Reflect.apply(r12, r6, [r11, r9]);
              r9 = r8.key;
              r9 = r11 + r9;
              r1 = r10 + r9;
              r3 = r8.to;
              block = 875; continue;
            case 932:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 939:
              handler = -1;
              r4 = r1;
              r5 = r6.slice;
              r3 = Reflect.apply(r5, r6, [r3]);
              r3 = r4 + r3;
              r1 = r3;
              r1 = {text: null, repairs: null};
              r1.text = r3;
              r2 = r2.length;
              r1.repairs = r2;
              return r1;
            case 980:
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

  // F13790 · rewriteFenceShapes
  function make13790(env) {
    return H.capture(function rewriteFenceShapes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = arg1;
      r2 = r4[8];
      r1 = void 0;
      r6 = Reflect.apply(r2, r1, [r3]);
      r0 = 0;
      r2 = null;
      r7 = 0;
      if (!(r6 === r2)) {
        r3 = r6.text;
        r6 = r6.repairs;
        r7 = r0 + r6;
      }
      r4 = r4[10];
      r6 = Reflect.apply(r4, r1, [r3]);
      r5 = r3;
      r4 = r7;
      if (!(r6 === r2)) {
        r5 = r6.text;
        r6 = r6.repairs;
        r4 = r7 + r6;
      }
      r2 = null;
      if (!(r4 === r0)) {
        r3 = {text: null, repairs: null};
        r3.text = r5;
        r3.repairs = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13791 · rewriteTetrisTableColumns
  function make13791(env) {
    return H.capture(function rewriteTetrisTableColumns(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r15 = void 0;
              r2 = void 0;
              r3 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r4 = new RegExp("\"columns\"\\s*:\\s*\\[", "");
              r0 = r4.test;
              r0 = Reflect.apply(r0, r4, [r1]);
              if (r0) { block = 48; continue; }
              r0 = null;
              return r0;
            case 48:
              handler = -1;
              r6 = 0;
              r2 = 0;
              r4 = "";
              r14 = 1;
              r24 = globalThis;
              r23 = ",\"rows\":[";
              r22 = ", \"rows\": [";
              r0 = null;
              r21 = -1;
              r12 = "\"";
              r10 = "\\";
              r9 = "]";
              r8 = "[";
              r20 = r1;
              r7 = r4;
            case 109:
              handler = -1;
              r5 = new RegExp("\"columns\"\\s*:\\s*\\[", "");
              r1 = r5.exec;
              r25 = Reflect.apply(r1, r5, [r20]);
              r5 = r20;
              r1 = r7;
              if (r25 === r0) { block = 608; continue; }
              r26 = r25.index;
              r25 = r25[0];
              r25 = r25.length;
              r30 = r26 + r25;
              r25 = r5.length;
              r26 = r30 < r25;
              r29 = false;
              r28 = false;
              r27 = r14;
              r25 = r21;
              if (!r26) { block = 345; continue; }
            case 189:
              handler = -1;
              r36 = r5[r30];
              r26 = r30;
              r35 = r29;
              r37 = r28;
              r34 = r27;
              r33 = false;
              r32 = r37;
              r31 = r34;
              if (r35) { block = 312; continue; }
              if (r37) { block = 279; continue; }
              r33 = r35;
              r32 = true;
              r31 = r34;
              if (r36 === r12) { block = 312; continue; }
              if (r36 === r8) { block = 267; continue; }
              r33 = r35;
              r32 = r37;
              r31 = r34;
              if (!(r36 === r9)) { block = 312; continue; }
              r31 = r34 - r14;
              r33 = r35;
              r32 = r37;
              r25 = r26;
              if (r31 === r6) { block = 345; continue; }
              block = 312; continue;
            case 267:
              handler = -1;
              r31 = r34 + r14;
              r33 = r35;
              r32 = r37;
              block = 312; continue;
            case 279:
              handler = -1;
              r33 = true;
              r32 = r37;
              r31 = r34;
              if (r36 === r10) { block = 312; continue; }
              r33 = r35;
              r32 = r37;
              r31 = r34;
              if (!(r36 === r12)) { block = 312; continue; }
              r33 = r35;
              r32 = false;
              r31 = r34;
            case 312:
              handler = -1;
              r34 = H.inc(r26);
              r26 = r5.length;
              r26 = r34 < r26;
              r29 = r33;
              r28 = r32;
              r27 = r31;
              r30 = r34;
              r25 = r21;
              if (r26) { block = 189; continue; }
            case 345:
              handler = -1;
              if (r25 < r6) { block = 606; continue; }
              r27 = r5.slice;
              r26 = r25 + r14;
              r28 = Reflect.apply(r27, r5, [r26]);
              r27 = new RegExp("^\\s*,\\s*\\[\\s*\"rows\"\\s*:\\s*\\[", "");
              r26 = r27.exec;
              r26 = Reflect.apply(r26, r27, [r28]);
              if (!(r26 === r0)) { block = 531; continue; }
              r29 = new RegExp("^\\s*,\\s*\\[", "");
              r27 = r29.exec;
              r27 = Reflect.apply(r27, r29, [r28]);
              if (r27 === r0) { block = 504; continue; }
              r29 = r25 + r14;
              r27 = r27[0];
              r27 = r27.length;
              r30 = r29 + r27;
              r27 = r5.slice;
              r31 = Reflect.apply(r27, r5, [r6, r30]);
              r29 = r31.replace;
              r27 = new RegExp(",\\s*\\[$", "");
              r27 = Reflect.apply(r29, r31, [r27, r22]);
              r7 = r1 + r27;
              r29 = r5.slice;
              r20 = Reflect.apply(r29, r5, [r30]);
              r30 = r2;
              r2 = r30 + r14;
              block = 109; continue;
            case 504:
              handler = -1;
              r29 = r5.slice;
              r27 = r25 + r14;
              r27 = Reflect.apply(r29, r5, [r6, r27]);
              r7 = r1 + r27;
              r20 = r28;
              block = 109; continue;
            case 531:
              handler = -1;
              r27 = r25 + r14;
              r26 = r26[0];
              r26 = r26.length;
              r27 = r27 + r26;
              r26 = r5.slice;
              r25 = r25 + r14;
              r26 = Reflect.apply(r26, r5, [r6, r25]);
              r25 = H.globalValue("HermesInternal");
              r25 = r25.concat;
              r25 = Reflect.apply(r25, r4, [r26, r23]);
              r7 = r1 + r25;
              r26 = r5.slice;
              r20 = Reflect.apply(r26, r5, [r27]);
              r27 = r2;
              r2 = r27 + r14;
              block = 109; continue;
            case 606:
              handler = -1;
              return r0;
            case 608:
              handler = -1;
              r1 = r1 + r5;
              r5 = r2;
              if (r5 === r6) { block = 926; continue; }
              r7 = [];
              r3 = r4;
              r19 = false;
              r18 = false;
              r6 = r1;
              r4 = H.begin(r6);
              r5 = "{";
              r1 = "}";
            case 649:
              handler = -1;
              r20 = r6;
              step = H.next(r4); if (step) { r20 = step.value; } else { r4 = r20 = void 0; };
              r21 = r4;
              if (r21 === r15) { block = 910; continue; }
              handler = 903;
              r17 = r20;
              r20 = r18;
              if (r20) { block = 886; continue; }
              r20 = r19;
              if (r20) { block = 854; continue; }
              r20 = r17;
              if (r20 === r12) { block = 837; continue; }
              r20 = r17;
              if (r20 === r5) { block = 812; continue; }
              r20 = r17;
              if (r20 === r8) { block = 812; continue; }
              r20 = r17;
              if (r20 === r1) { block = 737; continue; }
              r20 = r17;
              if (r20 === r9) { block = 737; continue; }
              r21 = r3;
              r20 = r17;
              r3 = r21 + r20;
              block = 649; continue;
            case 737:
              handler = 903;
              r20 = r7.length;
              r20 = r20 - r14;
              r16 = r7[r20];
              r20 = r17;
              if (!(r20 === r1)) { block = 764; continue; }
              r20 = r16;
              if (r20 === r5) { block = 787; continue; }
            case 764:
              handler = 903;
              r20 = r17;
              if (!(r20 === r9)) { block = 778; continue; }
              r20 = r16;
              if (r20 === r8) { block = 787; continue; }
            case 778:
              handler = 903;
              r20 = r2;
              r2 = r20 + r14;
              block = 807; continue;
            case 787:
              handler = 903;
              r20 = r7.pop;
              r20 = Reflect.apply(r20, r7, []);
              r21 = r3;
              r20 = r17;
              r3 = r21 + r20;
            case 807:
              handler = 903;
              block = 649; continue;
            case 812:
              handler = 903;
              r20 = r7.push;
              r21 = r17;
              r20 = Reflect.apply(r20, r7, [r21]);
              r20 = r3;
              r3 = r20 + r21;
              block = 649; continue;
            case 837:
              handler = 903;
              r19 = true;
              r21 = r3;
              r20 = r17;
              r3 = r21 + r20;
              block = 649; continue;
            case 854:
              handler = 903;
              r21 = r3;
              r20 = r17;
              r3 = r21 + r20;
              if (r20 === r10) { block = 879; continue; }
              r20 = r17;
              if (!(r20 === r12)) { block = 881; continue; }
              r19 = false;
              block = 881; continue;
            case 879:
              handler = 903;
              r18 = true;
            case 881:
              handler = 903;
              block = 649; continue;
            case 886:
              handler = 903;
              r21 = r3;
              r20 = r17;
              r3 = r21 + r20;
              r18 = false;
              block = 649; continue;
            case 903:
              handler = -1;
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 910:
              handler = -1;
              r1 = {text: null, repairs: null};
              r1.text = r3;
              r1.repairs = r2;
              return r1;
            case 926:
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

  // F13792 · completeFenceJson
  function make13792(env) {
    return H.capture(function completeFenceJson(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              handler = 25;
              r0 = globalThis;
              r1 = H.globalValue("JSON");
              r0 = r1.parse;
              r0 = Reflect.apply(r0, r1, [r6]);
              handler = -1;
              r0 = null;
              return r0;
            case 25:
              handler = -1;
              r0 = caught;
              r1 = env;
              r0 = r1[9];
              r4 = void 0;
              r2 = Reflect.apply(r0, r4, [r6]);
              r0 = null;
              if (!(r2 === r0)) { block = 61; continue; }
              r5 = r1[7];
              r3 = true;
              r3 = Reflect.apply(r5, r4, [r6, r3]);
              return r3;
            case 61:
              handler = 86;
              r3 = globalThis;
              r6 = H.globalValue("JSON");
              r5 = r6.parse;
              r3 = r2.text;
              r3 = Reflect.apply(r5, r6, [r3]);
              handler = -1;
              return r2;
            case 86:
              handler = -1;
              r3 = caught;
              r3 = r1[11];
              r1 = r2.text;
              r3 = Reflect.apply(r3, r4, [r1]);
              if (r3 === r0) { block = 143; continue; }
              r1 = {text: null, repairs: null};
              r4 = r3.text;
              r1.text = r4;
              r3 = r3.repairs;
              r2 = r2.repairs;
              r2 = r3 + r2;
              r1.repairs = r2;
              return r1;
            case 143:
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

  return make1969(void 0);
};

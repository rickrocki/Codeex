// Metro 2541 · artifactGroupOf
module.exports = function(H) {
  // F2542
  function make2542(env) {
    return H.capture(function module2541(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_artifactGroupOf = make17343(scope);
      scope[4] = fn_artifactGroupOf;
      scope[5] = make17345(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ARTIFACT_GROUP_ORDER = void 0;
      exports.artifactGroupCounts = make17344(scope);
      exports.artifactGroupOf = fn_artifactGroupOf;
      exports.artifactItems = make17346(scope);
      exports.artifactSizeLabel = make17347(scope);
      exports.artifactTimeLabel = make17348(scope);
      exports.sourceArtifactText = void 0;
      const fn_sourceArtifactText = make17349(scope);
      scope[2] = fn_sourceArtifactText;
      exports.sourceArtifactText = fn_sourceArtifactText;
      const value2 = ["doc", "sheet", "image", "media", "web", "other"];
      exports.ARTIFACT_GROUP_ORDER = value2;
      scope[3] = value2;
      return void 0;
    }, env);
  }

  // F17343 · artifactGroupOf
  function make17343(env) {
    return H.capture(function artifactGroupOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r5 = r4.lastIndexOf;
            r3 = ".";
            r3 = Reflect.apply(r5, r4, [r3]);
            r0 = 0;
            r2 = r3 <= r0;
            r6 = "";
            r5 = r6;
            if (r2) { block = 78; continue; }
            r7 = r4.length;
            r0 = 1;
            r1 = r7 - r0;
            r5 = r6;
            if (r3 === r1) { block = 78; continue; }
            r6 = r4.slice;
            r3 = r3 + r0;
            r6 = Reflect.apply(r6, r4, [r3]);
            r3 = r6.toLowerCase;
            r5 = Reflect.apply(r3, r6, []);
          case 78:
            r3 = "csv";
            if (r5 === r3) { block = 271; continue; }
            r3 = "tsv";
            if (r5 === r3) { block = 271; continue; }
            r3 = "xls";
            if (r5 === r3) { block = 271; continue; }
            r3 = "xlsm";
            if (r5 === r3) { block = 271; continue; }
            r3 = env;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[3];
            r2 = void 0;
            r3 = Reflect.apply(r5, r2, [r3]);
            r3 = r3.deliverableKindOf;
            r6 = Reflect.apply(r3, r2, [r4]);
            r3 = "xlsx";
            if (r6 === r3) { block = 265; continue; }
            r3 = "image";
            if (r6 === r3) { block = 263; continue; }
            r4 = "svg";
            if (r6 === r4) { block = 263; continue; }
            r4 = "video";
            if (r6 === r4) { block = 257; continue; }
            r4 = "audio";
            if (r6 === r4) { block = 257; continue; }
            r4 = "web";
            if (r6 === r4) { block = 255; continue; }
            r5 = "docx";
            if (r6 === r5) { block = 249; continue; }
            r5 = "pptx";
            if (r6 === r5) { block = 249; continue; }
            r5 = "pdf";
            if (r6 === r5) { block = 249; continue; }
            r5 = "text";
            if (r6 === r5) { block = 249; continue; }
            r5 = "other";
            return r5;
          case 249:
            r5 = "doc";
            return r5;
          case 255:
            return r4;
          case 257:
            r4 = "media";
            return r4;
          case 263:
            return r3;
          case 265:
            r3 = "sheet";
            return r3;
          case 271:
            r3 = "sheet";
            return r3;
        }
      }
    }, env);
  }

  // F17344 · artifactGroupCounts
  function make17344(env) {
    return H.capture(function artifactGroupCounts(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r15 = r1;
              r0 = Reflect.construct(r0, []);
              r4 = H.isObject(r0) ? r0 : r1;
              r8 = arg1;
              r1 = H.begin(r8);
              r2 = 1;
              r3 = 0;
              r0 = null;
            case 42:
              handler = -1;
              r9 = r8;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r10 = r1;
              if (r10 === r5) { block = 108; continue; }
              handler = 101;
              r11 = r4.set;
              r10 = r9.group;
              r12 = r4.get;
              r9 = r9.group;
              r9 = Reflect.apply(r12, r4, [r9]);
              if (!(r9 == r0)) { block = 89; continue; }
              r9 = 0;
            case 89:
              handler = 101;
              r9 = r9 + r2;
              r9 = Reflect.apply(r11, r4, [r10, r9]);
              block = 42; continue;
            case 101:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 108:
              handler = -1;
              r1 = env;
              r0 = [];
              r8 = r1[3];
              r1 = r8;
              r2 = H.begin(r1);
            case 125:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 205; continue; }
              handler = 198;
              r7 = r9;
              r8 = r4.get;
              r8 = Reflect.apply(r8, r4, [r9]);
              r6 = r8;
              if (r8 === r5) { block = 196; continue; }
              r8 = r6;
              if (!(r8 > r3)) { block = 196; continue; }
              r9 = r0.push;
              r8 = {group: null, count: null};
              r10 = r7;
              r8.group = r10;
              r10 = r6;
              r8.count = r10;
              r8 = Reflect.apply(r9, r0, [r8]);
            case 196:
              handler = 198;
              block = 125; continue;
            case 198:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 205:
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

  // F17345 · pathsOf
  function make17345(env) {
    return H.capture(function pathsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r6 = void 0;
              r0 = [];
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r10 = r3;
              r2 = Reflect.construct(r2, []);
              r4 = H.isObject(r2) ? r2 : r3;
              r2 = null;
              if (!(r1 == r2)) { block = 44; continue; }
              r1 = [];
            case 44:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "";
            case 54:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 145; continue; }
              handler = 138;
              r6 = r7;
              if (!(typeof r7 === "string")) { block = 136; continue; }
              r8 = r6;
              r7 = r8.trim;
              r7 = Reflect.apply(r7, r8, []);
              if (r7 === r1) { block = 136; continue; }
              r8 = r4.has;
              r7 = r6;
              r7 = Reflect.apply(r8, r4, [r7]);
              if (r7) { block = 136; continue; }
              r7 = r4.add;
              r8 = r6;
              r7 = Reflect.apply(r7, r4, [r8]);
              r7 = r0.push;
              r7 = Reflect.apply(r7, r0, [r8]);
              block = 54; continue;
            case 136:
              handler = 138;
              block = 54; continue;
            case 138:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 145:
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

  // F17346 · artifactItems
  function make17346(env) {
    return H.capture(function artifactItems(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r16 = arguments[2];
              r1 = void 0;
              if (!(r16 === r1)) { block = 35; continue; }
              r3 = r0[0];
              r2 = r0[1];
              r2 = r2[4];
              r2 = Reflect.apply(r3, r1, [r2]);
              r16 = r2.EMPTY_TURN_FACTS;
            case 35:
              handler = -1;
              r3 = H.scope(env);
              r2 = arg1;
              r10 = arg2;
              r26 = arguments[3];
              r3[0] = r1;
              r9 = void 0;
              r5 = void 0;
              r38 = void 0;
              r37 = void 0;
              r36 = void 0;
              r25 = void 0;
              r24 = void 0;
              r6 = void 0;
              r15 = void 0;
              r7 = void 0;
              r35 = void 0;
              r34 = void 0;
              r33 = void 0;
              r32 = void 0;
              r31 = void 0;
              r30 = void 0;
              r29 = void 0;
              r28 = void 0;
              r27 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r14 = void 0;
              r12 = void 0;
              r13 = void 0;
              r11 = void 0;
              r17 = r0[0];
              r4 = r0[1];
              r8 = r4[4];
              r8 = Reflect.apply(r17, r1, [r8]);
              r8 = r8.turnFactsByTurnOf;
              r16 = Reflect.apply(r8, r1, [r2, r16]);
              r8 = r4[5];
              r8 = Reflect.apply(r17, r1, [r8]);
              r8 = r8.mergePresented;
              r4 = r4[5];
              r4 = Reflect.apply(r17, r1, [r4]);
              r4 = r4.presentedFromMessages;
              r4 = Reflect.apply(r4, r1, [r2]);
              r23 = Reflect.apply(r8, r1, [r4, r10]);
              r10 = globalThis;
              r4 = H.globalValue("Map");
              r8 = void 0;
              r47 = r8;
              r4 = Reflect.construct(r4, []);
              r18 = H.isObject(r4) ? r4 : r8;
              r3[0] = r18;
              r4 = H.globalValue("Map");
              r8 = void 0;
              r47 = r8;
              r4 = Reflect.construct(r4, []);
              r17 = H.isObject(r4) ? r4 : r8;
              r8 = make27788(r3);
              r3 = r16;
              r4 = H.begin(r3);
            case 234:
              handler = -1;
              r16 = r3;
              step = H.next(r4); if (step) { r39 = step.value; } else { r4 = r39 = void 0; };
              r16 = r4;
              if (r16 === r1) { block = 405; continue; }
              handler = 398;
              r41 = r39;
              r16 = H.begin(r41);
              r39 = r41;
              step = H.next(r16); if (step) { r42 = step.value; } else { r16 = r42 = void 0; };
              r39 = r16;
              r39 = r39 === r1;
              r40 = void 0;
              if (r39) { block = 279; continue; }
              r40 = r42;
            case 279:
              handler = 398;
              r9 = r40;
              r40 = void 0;
              if (r39) { block = 312; continue; }
              step = H.next(r16); if (step) { r42 = step.value; } else { r16 = r42 = void 0; };
              r41 = r16;
              r41 = r41 === r1;
              r40 = void 0;
              r39 = r41;
              if (r41) { block = 312; continue; }
              r40 = r42;
              r39 = r41;
            case 312:
              handler = 398;
              r5 = r40;
              if (r39) { block = 321; continue; }
              H.close(r16, false);
            case 321:
              handler = 398;
              if (r26 === r1) { block = 332; continue; }
              r16 = r9;
              if (!(r16 === r26)) { block = 393; continue; }
            case 332:
              handler = 398;
              r39 = r0[5];
              r16 = r5;
              r16 = r16.producedFiles;
              r40 = Reflect.apply(r39, r1, [r16]);
              r16 = r40;
              r39 = H.begin(r16);
            case 356:
              handler = 398;
              r40 = r16;
              step = H.next(r39); if (step) { r41 = step.value; } else { r39 = r41 = void 0; };
              r40 = r39;
              if (r40 === r1) { block = 388; continue; }
              handler = 381;
              r40 = r9;
              r40 = Reflect.apply(r8, r1, [r40, r41]);
              block = 356; continue;
            case 381:
              handler = 398;
              r16 = caught;
              H.close(r39, true);
              throw r16;
            case 388:
              handler = 398;
              block = 234; continue;
            case 393:
              handler = 398;
              block = 234; continue;
            case 398:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 405:
              handler = -1;
              r3 = r23.keys;
              r45 = Reflect.apply(r3, r23, []);
              r9 = [];
              r46 = r9;
              r44 = 0;
              r3 = H.append(r46, r45, r44);
              r4 = r9.sort;
              r3 = make27789(r1);
              r9 = Reflect.apply(r4, r9, [r3]);
              r3 = r9;
              r4 = H.begin(r3);
              r16 = "";
              r9 = null;
            case 454:
              handler = -1;
              r39 = r3;
              step = H.next(r4); if (step) { r39 = step.value; } else { r4 = r39 = void 0; };
              r40 = r4;
              if (r40 === r1) { block = 653; continue; }
              handler = 646;
              r38 = r39;
              if (r26 === r1) { block = 488; continue; }
              r39 = r38;
              if (!(r39 === r26)) { block = 641; continue; }
            case 488:
              handler = 646;
              r40 = r23.get;
              r39 = r38;
              r41 = Reflect.apply(r40, r23, [r39]);
              if (!(r41 == r9)) { block = 509; continue; }
              r41 = [];
            case 509:
              handler = 646;
              r39 = r41;
              r40 = H.begin(r39);
            case 515:
              handler = 646;
              r41 = r39;
              step = H.next(r40); if (step) { r41 = step.value; } else { r40 = r41 = void 0; };
              r42 = r40;
              if (r42 === r1) { block = 636; continue; }
              handler = 629;
              r37 = r41;
              r42 = r41.path;
              r41 = r42.trim;
              r41 = Reflect.apply(r41, r42, []);
              if (r41 === r16) { block = 627; continue; }
              r43 = r38;
              r41 = r37;
              r42 = r41.path;
              r42 = Reflect.apply(r8, r1, [r43, r42]);
              r41 = r41.description;
              if (!(typeof r41 === "string")) { block = 625; continue; }
              r41 = r37;
              r42 = r41.description;
              r41 = r42.trim;
              r41 = Reflect.apply(r41, r42, []);
              if (r41 === r16) { block = 625; continue; }
              r43 = r17.set;
              r41 = r37;
              r42 = r41.path;
              r41 = r41.description;
              r41 = Reflect.apply(r43, r17, [r42, r41]);
            case 625:
              handler = 629;
              block = 515; continue;
            case 627:
              handler = 629;
              block = 515; continue;
            case 629:
              handler = 646;
              r39 = caught;
              H.close(r40, true);
              throw r39;
            case 636:
              handler = 646;
              block = 454; continue;
            case 641:
              handler = 646;
              block = 454; continue;
            case 646:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 653:
              handler = -1;
              r3 = H.globalValue("Map");
              r4 = void 0;
              r47 = r4;
              r3 = Reflect.construct(r3, []);
              r8 = H.isObject(r3) ? r3 : r4;
              r3 = r18;
              r4 = H.begin(r3);
            case 680:
              handler = -1;
              r37 = r3;
              step = H.next(r4); if (step) { r38 = step.value; } else { r4 = r38 = void 0; };
              r37 = r4;
              if (r37 === r1) { block = 858; continue; }
              handler = 851;
              r40 = r38;
              r37 = H.begin(r40);
              r38 = r40;
              step = H.next(r37); if (step) { r41 = step.value; } else { r37 = r41 = void 0; };
              r38 = r37;
              r38 = r38 === r1;
              r39 = void 0;
              if (r38) { block = 725; continue; }
              r39 = r41;
            case 725:
              handler = 851;
              r36 = r39;
              r39 = void 0;
              if (r38) { block = 758; continue; }
              step = H.next(r37); if (step) { r41 = step.value; } else { r37 = r41 = void 0; };
              r40 = r37;
              r40 = r40 === r1;
              r39 = void 0;
              r38 = r40;
              if (r40) { block = 758; continue; }
              r39 = r41;
              r38 = r40;
            case 758:
              handler = 851;
              r25 = r39;
              if (r38) { block = 767; continue; }
              H.close(r37, false);
            case 767:
              handler = 851;
              r39 = r25;
              r37 = r39;
              r38 = H.begin(r37);
            case 776:
              handler = 851;
              r39 = r37;
              step = H.next(r38); if (step) { r40 = step.value; } else { r38 = r40 = void 0; };
              r39 = r38;
              if (r39 === r1) { block = 846; continue; }
              handler = 839;
              r24 = r40;
              r39 = r8.get;
              r39 = Reflect.apply(r39, r8, [r40]);
              r6 = r39;
              if (r39 === r1) { block = 820; continue; }
              r40 = r36;
              r39 = r6;
              if (!(r40 > r39)) { block = 837; continue; }
            case 820:
              handler = 839;
              r41 = r8.set;
              r40 = r24;
              r39 = r36;
              r39 = Reflect.apply(r41, r8, [r40, r39]);
            case 837:
              handler = 839;
              block = 776; continue;
            case 839:
              handler = 851;
              r37 = caught;
              H.close(r38, true);
              throw r37;
            case 846:
              handler = 851;
              block = 680; continue;
            case 851:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 858:
              handler = -1;
              r3 = H.globalValue("Set");
              r4 = void 0;
              r47 = r4;
              r3 = Reflect.construct(r3, []);
              r4 = H.isObject(r3) ? r3 : r4;
              r3 = r23;
              r6 = H.begin(r3);
            case 885:
              handler = -1;
              r23 = r3;
              step = H.next(r6); if (step) { r24 = step.value; } else { r6 = r24 = void 0; };
              r23 = r6;
              if (r23 === r1) { block = 1047; continue; }
              handler = 1040;
              r36 = r24;
              r23 = H.begin(r36);
              r24 = r36;
              step = H.next(r23); if (step) { r37 = step.value; } else { r23 = r37 = void 0; };
              r24 = r23;
              r24 = r24 === r1;
              r25 = void 0;
              if (r24) { block = 930; continue; }
              r25 = r37;
            case 930:
              handler = 1040;
              r15 = r25;
              r25 = void 0;
              if (r24) { block = 963; continue; }
              step = H.next(r23); if (step) { r37 = step.value; } else { r23 = r37 = void 0; };
              r36 = r23;
              r36 = r36 === r1;
              r25 = void 0;
              r24 = r36;
              if (r36) { block = 963; continue; }
              r25 = r37;
              r24 = r36;
            case 963:
              handler = 1040;
              r7 = r25;
              if (r24) { block = 972; continue; }
              H.close(r23, false);
            case 972:
              handler = 1040;
              if (r26 === r1) { block = 983; continue; }
              r23 = r15;
              if (!(r23 === r26)) { block = 1035; continue; }
            case 983:
              handler = 1040;
              r25 = r7;
              r23 = r25;
              r24 = H.begin(r23);
            case 992:
              handler = 1040;
              r25 = r23;
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r36 = r24;
              if (r36 === r1) { block = 1030; continue; }
              handler = 1023;
              r36 = r4.add;
              r25 = r25.path;
              r25 = Reflect.apply(r36, r4, [r25]);
              block = 992; continue;
            case 1023:
              handler = 1040;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 1030:
              handler = 1040;
              block = 885; continue;
            case 1035:
              handler = 1040;
              block = 885; continue;
            case 1040:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 1047:
              handler = -1;
              r3 = H.globalValue("Map");
              r6 = void 0;
              r47 = r6;
              r3 = Reflect.construct(r3, []);
              r7 = H.isObject(r3) ? r3 : r6;
              r3 = H.globalValue("Map");
              r6 = void 0;
              r47 = r6;
              r3 = Reflect.construct(r3, []);
              r6 = H.isObject(r3) ? r3 : r6;
              r35 = 0;
              r25 = make27790(r1);
              r24 = r2;
              r3 = H.begin(r24);
              r23 = 1;
              r15 = "tool-call";
              r2 = "assistant";
            case 1115:
              handler = -1;
              r36 = r24;
              step = H.next(r3); if (step) { r36 = step.value; } else { r3 = r36 = void 0; };
              r37 = r3;
              if (r37 === r1) { block = 1970; continue; }
              handler = 1963;
              r34 = r36;
              r36 = r36.role;
              if (!(r36 === r2)) { block = 1958; continue; }
              r36 = r34;
              r36 = r36.turn;
              if (r36 === r1) { block = 1958; continue; }
              if (r26 === r1) { block = 1181; continue; }
              r36 = r34;
              r36 = r36.turn;
              if (!(r36 === r26)) { block = 1953; continue; }
            case 1181:
              handler = 1963;
              r36 = r34;
              r33 = r36.turn;
              r38 = r36.images;
              if (!(r38 == r9)) { block = 1203; continue; }
              r38 = [];
            case 1203:
              handler = 1963;
              r36 = r38;
              r37 = H.begin(r36);
            case 1209:
              handler = 1963;
              r38 = r36;
              step = H.next(r37); if (step) { r39 = step.value; } else { r37 = r39 = void 0; };
              r38 = r37;
              if (r38 === r1) { block = 1386; continue; }
              handler = 1379;
              r32 = r39;
              r40 = r0[0];
              r38 = r0[1];
              r38 = r38[3];
              r38 = Reflect.apply(r40, r1, [r38]);
              r38 = r38.outlistImageOf;
              r38 = Reflect.apply(r38, r1, [r39]);
              r31 = r38;
              if (r38 === r1) { block = 1374; continue; }
              r38 = r32;
              r38 = r38.attachmentId;
              if (!(typeof r38 === "string")) { block = 1294; continue; }
              r38 = r32;
              r38 = r38.attachmentId;
              if (!(r38 === r16)) { block = 1304; continue; }
            case 1294:
              handler = 1379;
              r38 = r31;
              r40 = r38.uri;
              block = 1313; continue;
            case 1304:
              handler = 1379;
              r38 = r32;
              r40 = r38.attachmentId;
            case 1313:
              handler = 1379;
              r39 = {turn: null, name: null, order: null, uri: null};
              r38 = r33;
              r39.turn = r38;
              r41 = r31;
              r38 = r41.name;
              r39.name = r38;
              r38 = r35;
              r39.order = r38;
              r41 = r41.uri;
              r39.uri = r41;
              r39 = Reflect.apply(r25, r1, [r6, r40, r39]);
              r35 = r38 + r23;
              block = 1209; continue;
            case 1374:
              handler = 1379;
              block = 1209; continue;
            case 1379:
              handler = 1963;
              r36 = caught;
              H.close(r37, true);
              throw r36;
            case 1386:
              handler = 1963;
              r36 = r34;
              r38 = r36.blocks;
              if (!(r38 == r9)) { block = 1403; continue; }
              r38 = [];
            case 1403:
              handler = 1963;
              r36 = r38;
              r37 = H.begin(r36);
            case 1409:
              handler = 1963;
              r38 = r36;
              step = H.next(r37); if (step) { r38 = step.value; } else { r37 = r38 = void 0; };
              r39 = r37;
              if (r39 === r1) { block = 1948; continue; }
              handler = 1941;
              r30 = r38;
              r38 = r38.type;
              if (!(r38 === r15)) { block = 1936; continue; }
              r39 = r0[0];
              r38 = r0[1];
              r38 = r38[3];
              r38 = Reflect.apply(r39, r1, [r38]);
              r39 = r38.outlistPageOfCall;
              r38 = r30;
              r38 = r38.callId;
              if (!(r38 === r1)) { block = 1481; continue; }
              r40 = {};
              block = 1503; continue;
            case 1481:
              handler = 1941;
              r38 = {callId: null};
              r41 = r30;
              r41 = r41.callId;
              r38.callId = r41;
              r40 = r38;
            case 1503:
              handler = 1941;
              r38 = {};
              r46 = r38;
              r45 = r40;
              r40 = H.spread(r46, r45);
              r40 = r30;
              r40 = r40.name;
              if (!(r40 === r1)) { block = 1531; continue; }
              r40 = {};
              block = 1552; continue;
            case 1531:
              handler = 1941;
              r41 = {name: null};
              r42 = r30;
              r42 = r42.name;
              r41.name = r42;
              r40 = r41;
            case 1552:
              handler = 1941;
              r46 = r38;
              r45 = r40;
              r40 = H.spread(r46, r45);
              r40 = r30;
              r40 = r40.state;
              if (!(r40 === r1)) { block = 1578; continue; }
              r40 = {};
              block = 1599; continue;
            case 1578:
              handler = 1941;
              r41 = {state: null};
              r42 = r30;
              r42 = r42.state;
              r41.state = r42;
              r40 = r41;
            case 1599:
              handler = 1941;
              r46 = r38;
              r45 = r40;
              r40 = H.spread(r46, r45);
              r40 = r30;
              r40 = r40.argsRaw;
              if (!(r40 === r1)) { block = 1626; continue; }
              r40 = {};
              block = 1648; continue;
            case 1626:
              handler = 1941;
              r41 = {argsRaw: null};
              r42 = r30;
              r42 = r42.argsRaw;
              r41.argsRaw = r42;
              r40 = r41;
            case 1648:
              handler = 1941;
              r46 = r38;
              r45 = r40;
              r40 = H.spread(r46, r45);
              r38 = Reflect.apply(r39, r1, [r38]);
              r29 = r38;
              if (r38 === r1) { block = 1731; continue; }
              r41 = r29;
              r40 = r41.url;
              r39 = {turn: null, name: null, order: null, url: null};
              r38 = r33;
              r39.turn = r38;
              r38 = r41.title;
              r39.name = r38;
              r38 = r35;
              r39.order = r38;
              r41 = r41.url;
              r39.url = r41;
              r39 = Reflect.apply(r25, r1, [r7, r40, r39]);
              r35 = r38 + r23;
            case 1731:
              handler = 1941;
              r38 = r30;
              r40 = r38.images;
              if (!(r40 == r9)) { block = 1748; continue; }
              r40 = [];
            case 1748:
              handler = 1941;
              r38 = r40;
              r39 = H.begin(r38);
            case 1754:
              handler = 1941;
              r40 = r38;
              step = H.next(r39); if (step) { r41 = step.value; } else { r39 = r41 = void 0; };
              r40 = r39;
              if (r40 === r1) { block = 1931; continue; }
              handler = 1924;
              r28 = r41;
              r42 = r0[0];
              r40 = r0[1];
              r40 = r40[3];
              r40 = Reflect.apply(r42, r1, [r40]);
              r40 = r40.outlistImageOf;
              r40 = Reflect.apply(r40, r1, [r41]);
              r27 = r40;
              if (r40 === r1) { block = 1919; continue; }
              r40 = r28;
              r40 = r40.attachmentId;
              if (!(typeof r40 === "string")) { block = 1839; continue; }
              r40 = r28;
              r40 = r40.attachmentId;
              if (!(r40 === r16)) { block = 1849; continue; }
            case 1839:
              handler = 1924;
              r40 = r27;
              r42 = r40.uri;
              block = 1858; continue;
            case 1849:
              handler = 1924;
              r40 = r28;
              r42 = r40.attachmentId;
            case 1858:
              handler = 1924;
              r41 = {turn: null, name: null, order: null, uri: null};
              r40 = r33;
              r41.turn = r40;
              r43 = r27;
              r40 = r43.name;
              r41.name = r40;
              r40 = r35;
              r41.order = r40;
              r43 = r43.uri;
              r41.uri = r43;
              r41 = Reflect.apply(r25, r1, [r6, r42, r41]);
              r35 = r40 + r23;
              block = 1754; continue;
            case 1919:
              handler = 1924;
              block = 1754; continue;
            case 1924:
              handler = 1941;
              r38 = caught;
              H.close(r39, true);
              throw r38;
            case 1931:
              handler = 1941;
              block = 1409; continue;
            case 1936:
              handler = 1941;
              block = 1409; continue;
            case 1941:
              handler = 1963;
              r36 = caught;
              H.close(r37, true);
              throw r36;
            case 1948:
              handler = 1963;
              block = 1115; continue;
            case 1953:
              handler = 1963;
              block = 1115; continue;
            case 1958:
              handler = 1963;
              block = 1115; continue;
            case 1963:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 1970:
              handler = -1;
              r15 = [];
              r2 = r18.keys;
              r45 = Reflect.apply(r2, r18, []);
              r23 = [];
              r46 = r23;
              r44 = 0;
              r2 = H.append(r46, r45, r44);
              r3 = r23.sort;
              r2 = make27791(r1);
              r23 = Reflect.apply(r3, r23, [r2]);
              r2 = r23;
              r3 = H.begin(r2);
            case 2017:
              handler = -1;
              r23 = r2;
              step = H.next(r3); if (step) { r24 = step.value; } else { r3 = r24 = void 0; };
              r23 = r3;
              if (r23 === r1) { block = 2283; continue; }
              handler = 2276;
              r22 = r24;
              r23 = r18.get;
              r25 = Reflect.apply(r23, r18, [r24]);
              if (!(r25 == r9)) { block = 2055; continue; }
              r25 = [];
            case 2055:
              handler = 2276;
              r23 = r25;
              r24 = H.begin(r23);
            case 2061:
              handler = 2276;
              r25 = r23;
              step = H.next(r24); if (step) { r26 = step.value; } else { r24 = r26 = void 0; };
              r25 = r24;
              if (r25 === r1) { block = 2271; continue; }
              handler = 2264;
              r21 = r26;
              r25 = r8.get;
              r26 = Reflect.apply(r25, r8, [r26]);
              r25 = r22;
              if (!(r26 === r25)) { block = 2259; continue; }
              r26 = r0[0];
              r25 = r0[1];
              r25 = r25[3];
              r25 = Reflect.apply(r26, r1, [r25]);
              r26 = r25.deliverableFileLabel;
              r25 = r21;
              r25 = Reflect.apply(r26, r1, [r25]);
              r20 = r25;
              if (r25 === r16) { block = 2254; continue; }
              r25 = r17.get;
              r29 = r21;
              r27 = Reflect.apply(r25, r17, [r29]);
              r19 = r27;
              r26 = r15.push;
              r25 = {path: null, name: null, turn: null, declared: null};
              r25.path = r29;
              r28 = r20;
              r25.name = r28;
              r28 = r22;
              r25.turn = r28;
              r28 = r4.has;
              r28 = Reflect.apply(r28, r4, [r29]);
              r25.declared = r28;
              if (r27 === r1) { block = 2221; continue; }
              r27 = {description: null};
              r28 = r19;
              r27.description = r28;
              block = 2223; continue;
            case 2221:
              handler = 2264;
              r27 = {};
            case 2223:
              handler = 2264;
              r46 = r25;
              r45 = r27;
              r27 = H.spread(r46, r45);
              r27 = r15.length;
              H.own(r25, "order", r27);
              r25 = Reflect.apply(r26, r15, [r25]);
              block = 2061; continue;
            case 2254:
              handler = 2264;
              block = 2061; continue;
            case 2259:
              handler = 2264;
              block = 2061; continue;
            case 2264:
              handler = 2276;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 2271:
              handler = 2276;
              block = 2017; continue;
            case 2276:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 2283:
              handler = -1;
              r8 = make27792(r1);
              r2 = H.globalValue("Map");
              r3 = void 0;
              r47 = r3;
              r2 = Reflect.construct(r2, []);
              r3 = H.isObject(r2) ? r2 : r3;
              r2 = r15;
              r4 = H.begin(r2);
            case 2315:
              handler = -1;
              r15 = r2;
              step = H.next(r4); if (step) { r15 = step.value; } else { r4 = r15 = void 0; };
              r16 = r4;
              if (r16 === r1) { block = 2397; continue; }
              handler = 2390;
              r14 = r15;
              r16 = r3.get;
              r15 = r15.name;
              r15 = Reflect.apply(r16, r3, [r15]);
              r12 = r15;
              if (r15 === r1) { block = 2369; continue; }
              r16 = r14;
              r15 = r12;
              r15 = Reflect.apply(r8, r1, [r16, r15]);
              if (!r15) { block = 2388; continue; }
            case 2369:
              handler = 2390;
              r17 = r3.set;
              r16 = r14;
              r15 = r16.name;
              r15 = Reflect.apply(r17, r3, [r15, r16]);
            case 2388:
              handler = 2390;
              block = 2315; continue;
            case 2390:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 2397:
              handler = -1;
              r2 = r3.values;
              r45 = Reflect.apply(r2, r3, []);
              r4 = [];
              r46 = r4;
              r44 = 0;
              r2 = H.append(r46, r45, r44);
              r3 = r4.sort;
              r2 = make27793(r1);
              r2 = Reflect.apply(r3, r4, [r2]);
              r4 = [];
              r3 = r7.values;
              r3 = Reflect.apply(r3, r7, []);
              r12 = r3;
              r7 = H.begin(r12);
              r3 = "page:";
              r8 = 1000000;
            case 2465:
              handler = -1;
              r14 = r12;
              step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
              r15 = r7;
              if (r15 === r1) { block = 2630; continue; }
              handler = 2623;
              r13 = r14;
              r15 = r4.push;
              r17 = r14.url;
              if (!(r17 == r9)) { block = 2507; continue; }
              r14 = r13;
              r17 = r14.name;
            case 2507:
              handler = 2623;
              r14 = {path: null, name: null, turn: null, declared: true, order: null, source: "page"};
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r3, [r17]);
              r14.path = r16;
              r16 = r13;
              r17 = r16.name;
              r14.name = r17;
              r17 = r16.turn;
              r14.turn = r17;
              r17 = r16.order;
              r17 = r8 + r17;
              r14.order = r17;
              r16 = r16.url;
              if (r16 === r1) { block = 2601; continue; }
              r16 = {url: null};
              r17 = r13;
              r17 = r17.url;
              r16.url = r17;
              block = 2603; continue;
            case 2601:
              handler = 2623;
              r16 = {};
            case 2603:
              handler = 2623;
              r46 = r14;
              r45 = r16;
              r16 = H.spread(r46, r45);
              r14 = Reflect.apply(r15, r4, [r14]);
              block = 2465; continue;
            case 2623:
              handler = -1;
              r3 = caught;
              H.close(r7, true);
              throw r3;
            case 2630:
              handler = -1;
              r3 = r6.values;
              r3 = Reflect.apply(r3, r6, []);
              r7 = r3;
              r6 = H.begin(r7);
              r3 = "image:";
            case 2651:
              handler = -1;
              r12 = r7;
              step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
              r13 = r6;
              if (r13 === r1) { block = 2816; continue; }
              handler = 2809;
              r11 = r12;
              r15 = r12.uri;
              if (!(r15 == r9)) { block = 2688; continue; }
              r12 = r11;
              r15 = r12.name;
            case 2688:
              handler = 2809;
              r13 = r4.push;
              r12 = {path: null, name: null, turn: null, declared: true, order: null, source: "image"};
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r14 = Reflect.apply(r14, r3, [r15]);
              r12.path = r14;
              r14 = r11;
              r15 = r14.name;
              r12.name = r15;
              r15 = r14.turn;
              r12.turn = r15;
              r15 = r14.order;
              r15 = r8 + r15;
              r12.order = r15;
              r14 = r14.uri;
              if (r14 === r1) { block = 2787; continue; }
              r14 = {uri: null};
              r15 = r11;
              r15 = r15.uri;
              r14.uri = r15;
              block = 2789; continue;
            case 2787:
              handler = 2809;
              r14 = {};
            case 2789:
              handler = 2809;
              r46 = r12;
              r45 = r14;
              r14 = H.spread(r46, r45);
              r12 = Reflect.apply(r13, r4, [r12]);
              block = 2651; continue;
            case 2809:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 2816:
              handler = -1;
              r3 = [];
              r46 = r3;
              r45 = r2;
              r44 = 0;
              r44 = H.append(r46, r45, r44);
              r46 = r3;
              r45 = r4;
              r2 = H.append(r46, r45, r44);
              r2 = r3.sort;
              r1 = make27794(r1);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.map;
              r0 = make27795(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F17347 · artifactSizeLabel
  function make17347(env) {
    return H.capture(function artifactSizeLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = r2[2];
      }
      r4 = arg1;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r5 = Reflect.apply(r5, r6, [r4]);
        if (r5) {
          r0 = 0;
          if (!(r4 <= r0)) {
            r0 = 1024;
            if (!(r4 < r0)) {
              r5 = r2[0];
              r2 = r2[1];
              r2 = r2[6];
              r2 = Reflect.apply(r5, r1, [r2]);
              r2 = r2.fmtBytes;
              r2 = Reflect.apply(r2, r1, [r4]);
              return r2;
            }
            r2 = "artifacts.size.tiny";
            r2 = Reflect.apply(r3, r1, [r2]);
            return r2;
          }
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F17348 · artifactTimeLabel
  function make17348(env) {
    return H.capture(function artifactTimeLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r11 = arguments[1];
      r3 = void 0;
      if (!(!(r11 === r3))) {
        r4 = globalThis;
        r5 = H.globalValue("Date");
        r4 = r5.now;
        r11 = Reflect.apply(r4, r5, []);
      }
      r6 = arguments[2];
      if (!(!(r6 === r3))) {
        r4 = env;
        r6 = r4[2];
      }
      r10 = arg1;
      if (!(!(typeof r10 === "number"))) {
        r5 = globalThis;
        r7 = H.globalValue("Number");
        r4 = r7.isFinite;
        r4 = Reflect.apply(r4, r7, [r10]);
        if (r4) {
          r4 = H.globalValue("Date");
          r7 = void 0;
          r22 = r7;
          r21 = r10;
          r4 = Reflect.construct(r4, [r21]);
          r9 = H.isObject(r4) ? r4 : r7;
          r8 = H.globalValue("Number");
          r7 = r8.isNaN;
          r4 = r9.getTime;
          r4 = Reflect.apply(r4, r9, []);
          r4 = Reflect.apply(r7, r8, [r4]);
          if (!(r4)) {
            r7 = H.globalValue("String");
            r4 = r9.getHours;
            r4 = Reflect.apply(r4, r9, []);
            r7 = Reflect.apply(r7, r3, [r4]);
            r4 = r7.padStart;
            r16 = "0";
            r0 = 2;
            r12 = Reflect.apply(r4, r7, [r0, r16]);
            r7 = H.globalValue("String");
            r4 = r9.getMinutes;
            r4 = Reflect.apply(r4, r9, []);
            r7 = Reflect.apply(r7, r3, [r4]);
            r4 = r7.padStart;
            r8 = Reflect.apply(r4, r7, [r0, r16]);
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r4 = ":";
            r15 = "";
            r4 = Reflect.apply(r7, r15, [r12, r4, r8]);
            r7 = H.globalValue("Date");
            r8 = void 0;
            r22 = r8;
            r21 = r10;
            r7 = Reflect.construct(r7, [r21]);
            r8 = H.isObject(r7) ? r7 : r8;
            r10 = H.globalValue("String");
            r7 = r8.getMonth;
            r7 = Reflect.apply(r7, r8, []);
            r1 = 1;
            r7 = r7 + r1;
            r10 = Reflect.apply(r10, r3, [r7]);
            r7 = r10.padStart;
            r19 = Reflect.apply(r7, r10, [r0, r16]);
            r10 = H.globalValue("String");
            r7 = r8.getDate;
            r7 = Reflect.apply(r7, r8, []);
            r10 = Reflect.apply(r10, r3, [r7]);
            r7 = r10.padStart;
            r17 = Reflect.apply(r7, r10, [r0, r16]);
            r7 = r8.getFullYear;
            r21 = Reflect.apply(r7, r8, []);
            r7 = H.globalValue("HermesInternal");
            r7 = r7.concat;
            r14 = "-";
            r22 = r15;
            r20 = r14;
            r18 = r14;
            r8 = Reflect.apply(r7, r22, [r21, r20, r19, r18, r17]);
            r7 = H.globalValue("Date");
            r10 = void 0;
            r22 = r10;
            r21 = r11;
            r7 = Reflect.construct(r7, [r21]);
            r10 = H.isObject(r7) ? r7 : r10;
            r12 = H.globalValue("String");
            r7 = r10.getMonth;
            r7 = Reflect.apply(r7, r10, []);
            r7 = r7 + r1;
            r12 = Reflect.apply(r12, r3, [r7]);
            r7 = r12.padStart;
            r19 = Reflect.apply(r7, r12, [r0, r16]);
            r12 = H.globalValue("String");
            r7 = r10.getDate;
            r7 = Reflect.apply(r7, r10, []);
            r12 = Reflect.apply(r12, r3, [r7]);
            r7 = r12.padStart;
            r17 = Reflect.apply(r7, r12, [r0, r16]);
            r7 = r10.getFullYear;
            r21 = Reflect.apply(r7, r10, []);
            r7 = H.globalValue("HermesInternal");
            r7 = r7.concat;
            r22 = r15;
            r20 = r14;
            r7 = Reflect.apply(r7, r22, [r21, r20, r19, r18, r17]);
            if (!(r8 === r7)) {
              r7 = H.globalValue("Date");
              r10 = void 0;
              r22 = r10;
              r21 = r11;
              r7 = Reflect.construct(r7, [r21]);
              r10 = H.isObject(r7) ? r7 : r10;
              r7 = r10.setDate;
              r12 = r10.getDate;
              r12 = Reflect.apply(r12, r10, []);
              r2 = r12 - r1;
              r7 = Reflect.apply(r7, r10, [r2]);
              r7 = r10.getTime;
              r21 = Reflect.apply(r7, r10, []);
              r7 = H.globalValue("Date");
              r10 = void 0;
              r22 = r10;
              r7 = Reflect.construct(r7, [r21]);
              r10 = H.isObject(r7) ? r7 : r10;
              r12 = H.globalValue("String");
              r7 = r10.getMonth;
              r7 = Reflect.apply(r7, r10, []);
              r7 = r7 + r1;
              r12 = Reflect.apply(r12, r3, [r7]);
              r7 = r12.padStart;
              r19 = Reflect.apply(r7, r12, [r0, r16]);
              r12 = H.globalValue("String");
              r7 = r10.getDate;
              r7 = Reflect.apply(r7, r10, []);
              r12 = Reflect.apply(r12, r3, [r7]);
              r7 = r12.padStart;
              r17 = Reflect.apply(r7, r12, [r0, r16]);
              r7 = r10.getFullYear;
              r21 = Reflect.apply(r7, r10, []);
              r7 = H.globalValue("HermesInternal");
              r7 = r7.concat;
              r22 = r15;
              r20 = r14;
              r18 = r14;
              r7 = Reflect.apply(r7, r22, [r21, r20, r19, r18, r17]);
              if (!(r8 === r7)) {
                r8 = {month: null, day: null, clock: null};
                r7 = r9.getMonth;
                r7 = Reflect.apply(r7, r9, []);
                r7 = r7 + r1;
                r8.month = r7;
                r7 = r9.getDate;
                r7 = Reflect.apply(r7, r9, []);
                r8.day = r7;
                r8.clock = r4;
                r7 = r9.getFullYear;
                r7 = Reflect.apply(r7, r9, []);
                r5 = H.globalValue("Date");
                r10 = void 0;
                r22 = r10;
                r21 = r11;
                r5 = Reflect.construct(r5, [r21]);
                r10 = H.isObject(r5) ? r5 : r10;
                r5 = r10.getFullYear;
                r5 = Reflect.apply(r5, r10, []);
                if (!(r7 === r5)) {
                  r7 = {};
                  r21 = r7;
                  r20 = r8;
                  r5 = H.spread(r21, r20);
                  r5 = r9.getFullYear;
                  r5 = Reflect.apply(r5, r9, []);
                  H.own(r7, "year", r5);
                  r5 = "artifacts.time.otherYear";
                  r5 = Reflect.apply(r6, r3, [r5, r7]);
                } else {
                  r7 = "artifacts.time.sameYear";
                  r5 = Reflect.apply(r6, r3, [r7, r8]);
                }
                return r5;
              }
              r7 = {clock: null};
              r7.clock = r4;
              r5 = "artifacts.time.yesterday";
              r5 = Reflect.apply(r6, r3, [r5, r7]);
              return r5;
            }
            r5 = {clock: null};
            r5.clock = r4;
            r4 = "artifacts.time.today";
            r4 = Reflect.apply(r6, r3, [r4, r5]);
            return r4;
          }
          r4 = "";
          return r4;
        }
      }
      r4 = "";
      return r4;
    }, env);
  }

  // F17349 · sourceArtifactText
  function make17349(env) {
    return H.capture(function sourceArtifactText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F27788 · addPath
  function make27788(env) {
    return H.capture(function addPath(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = env;
      r4 = r1[0];
      r1 = r4.get;
      r2 = Reflect.apply(r1, r4, [r5]);
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = [];
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r1]);
        r2 = r1;
      }
      r3 = arg2;
      r1 = r2.includes;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F27789
  function make27789(env) {
    return H.capture(function fn27789(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F27790 · rememberScan
  function make27790(env) {
    return H.capture(function rememberScan(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r2 = arg3;
            r1 = r4.get;
            r1 = Reflect.apply(r1, r4, [r3]);
            r0 = void 0;
            if (r1 === r0) { block = 39; continue; }
            r5 = r2.turn;
            r1 = r1.turn;
            if (!(r5 > r1)) { block = 50; continue; }
          case 39:
            r1 = r4.set;
            r1 = Reflect.apply(r1, r4, [r3, r2]);
          case 50:
            return r0;
        }
      }
    }, env);
  }

  // F27791
  function make27791(env) {
    return H.capture(function fn27791(arg1, arg2) {
      return arg2 - arg1;
    }, env);
  }

  // F27792 · better
  function make27792(env) {
    return H.capture(function better(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r2 = arg2;
      r4 = r1.declared;
      r3 = r2.declared;
      if (!(!(r4 === r3))) {
        r4 = r1.turn;
        r3 = r2.turn;
        if (!(!(r4 === r3))) {
          r3 = r1.path;
          r4 = r3.length;
          r3 = r2.path;
          r3 = r3.length;
          if (!(!(r4 === r3))) {
            r4 = r1.order;
            r3 = r2.order;
            r0 = r4 < r3;
            return r0;
          }
          r3 = r1.path;
          r4 = r3.length;
          r3 = r2.path;
          r3 = r3.length;
          r0 = r4 > r3;
          return r0;
        }
        r3 = r1.turn;
        r2 = r2.turn;
        r0 = r3 > r2;
        return r0;
      }
      r1 = r1.declared;
      return r1;
    }, env);
  }

  // F27793
  function make27793(env) {
    return H.capture(function fn27793(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = arg2;
      r3 = r1.turn;
      r0 = r2.turn;
      if (!(!(r3 === r0))) {
        r3 = r1.order;
        r0 = r2.order;
        r0 = r3 - r0;
      } else {
        r2 = r2.turn;
        r1 = r1.turn;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F27794
  function make27794(env) {
    return H.capture(function fn27794(arg1, arg2) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = arg2;
      r3 = r1.turn;
      r0 = r2.turn;
      if (!(!(r3 === r0))) {
        r3 = r1.order;
        r0 = r2.order;
        r0 = r3 - r0;
      } else {
        r2 = r2.turn;
        r1 = r1.turn;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F27795
  function make27795(env) {
    return H.capture(function fn27795(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r4 = arg1;
      r2 = {path: null, name: null, turn: null, declared: null, kind: null, group: null};
      r3 = r4.path;
      r2.path = r3;
      r3 = r4.name;
      r2.name = r3;
      r3 = r4.turn;
      r0 = 1;
      r3 = r3 + r0;
      r2.turn = r3;
      r3 = r4.declared;
      r2.declared = r3;
      r8 = r4.source;
      r3 = "web";
      r7 = "page";
      r5 = r3;
      if (!(r8 === r7)) {
        r9 = r4.source;
        r8 = "image";
        if (!(r9 === r8)) {
          r10 = r6[0];
          r9 = r6[1];
          r9 = r9[3];
          r1 = void 0;
          r9 = Reflect.apply(r10, r1, [r9]);
          r10 = r9.deliverableKindOf;
          r9 = r4.name;
          r8 = Reflect.apply(r10, r1, [r9]);
        }
        r5 = r8;
      }
      r2.kind = r5;
      r5 = r4.source;
      if (!(r5 === r7)) {
        r7 = r4.source;
        r5 = "image";
        if (!(r7 === r5)) {
          r7 = r6[4];
          r6 = r4.name;
          r1 = void 0;
          r5 = Reflect.apply(r7, r1, [r6]);
        }
        r3 = r5;
      }
      r2.group = r3;
      r3 = r4.description;
      r1 = void 0;
      if (!(r3 === r1)) {
        r3 = {description: null};
        r5 = r4.description;
        r3.description = r5;
      } else {
        r3 = {};
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      r3 = r4.source;
      if (!(r3 === r1)) {
        r3 = {source: null};
        r5 = r4.source;
        r3.source = r5;
      } else {
        r3 = {};
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      r3 = r4.url;
      if (!(r3 === r1)) {
        r3 = {url: null};
        r5 = r4.url;
        r3.url = r5;
      } else {
        r3 = {};
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      r3 = r4.uri;
      if (!(r3 === r1)) {
        r3 = {uri: null};
        r4 = r4.uri;
        r3.uri = r4;
      } else {
        r3 = {};
      }
      r12 = r2;
      r11 = r3;
      r3 = H.spread(r12, r11);
      return r2;
    }, env);
  }

  return make2542(void 0);
};

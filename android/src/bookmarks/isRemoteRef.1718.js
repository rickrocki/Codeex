// Metro 1718 · isRemoteRef
module.exports = function(H) {
  // F1719
  function make1719(env) {
    return H.capture(function module1718(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make11810(void 0);
      const fn_isRemoteRef = make11814(void 0);
      scope[1] = fn_isRemoteRef;
      const fn_resolveRefAgainstDoc = make11815(scope);
      scope[2] = fn_resolveRefAgainstDoc;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.baseNameOf = make11819(void 0);
      exports.cssAssetRefs = make11812(void 0);
      exports.docAssetCandidates = make11816(scope);
      exports.htmlAssetRefs = make11811(scope);
      exports.isRemoteRef = fn_isRemoteRef;
      exports.markdownAssetRefs = make11813(void 0);
      exports.mirrorDirOf = make11818(void 0);
      exports.mirrorPathOf = make11817(void 0);
      exports.resolveRefAgainstDoc = fn_resolveRefAgainstDoc;
      exports.rewriteMarkdownImages = make11820(scope);
      return void 0;
    }, env);
  }

  // F11810 · srcsetFirst
  function make11810(env) {
    return H.capture(function srcsetFirst(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = r2.split;
      r0 = ",";
      r0 = Reflect.apply(r1, r2, [r0]);
      r1 = r0[0];
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.trim;
      r2 = Reflect.apply(r0, r1, []);
      r1 = r2.split;
      r0 = new RegExp("\\s+", "u");
      r0 = Reflect.apply(r1, r2, [r0]);
      r1 = r0[0];
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.trim;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F11811 · htmlAssetRefs
  function make11811(env) {
    return H.capture(function htmlAssetRefs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r22 = env;
              r1 = H.scope(null);
              r3 = arg1;
              r5 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r8 = void 0;
              r0 = [];
              r1[0] = r0;
              r16 = globalThis;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r32 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r1[1] = r2;
              r4 = make23381(r1);
              r2 = {tag: "img", attrs: null};
              r1 = ["src", "srcset"];
              r2.attrs = r1;
              r1 = [];
              r1[0] = r2;
              r2 = {tag: "script", attrs: null};
              r6 = ["src"];
              r2.attrs = r6;
              r1[1] = r2;
              r2 = {tag: "link", attrs: null};
              r6 = ["href"];
              r2.attrs = r6;
              r1[2] = r2;
              r2 = {tag: "source", attrs: null};
              r6 = ["src", "srcset"];
              r2.attrs = r6;
              r1[3] = r2;
              r2 = {tag: "video", attrs: null};
              r6 = ["src", "poster"];
              r2.attrs = r6;
              r1[4] = r2;
              r2 = {tag: "audio", attrs: null};
              r6 = ["src"];
              r2.attrs = r6;
              r1[5] = r2;
              r2 = {tag: "iframe", attrs: null};
              r6 = ["src"];
              r2.attrs = r6;
              r1[6] = r2;
              r2 = {tag: "embed", attrs: null};
              r6 = ["src"];
              r2.attrs = r6;
              r1[7] = r2;
              r2 = {tag: "object", attrs: null};
              r6 = ["data"];
              r2.attrs = r6;
              r1[8] = r2;
              r2 = {tag: "track", attrs: null};
              r6 = ["src"];
              r2.attrs = r6;
              r1[9] = r2;
              r15 = r1;
              r2 = H.begin(r15);
              r14 = "\\b[^>]*>";
              r13 = "<";
              r12 = "giu";
              r11 = "srcset";
              r7 = "";
              r6 = null;
              r10 = "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))";
              r9 = "\\b";
              r1 = "iu";
            case 404:
              handler = -1;
              r23 = r15;
              step = H.next(r2); if (step) { r23 = step.value; } else { r2 = r23 = void 0; };
              r24 = r2;
              if (r24 === r5) { block = 736; continue; }
              handler = 729;
              r25 = r23.tag;
              r21 = r23.attrs;
              r24 = H.globalValue("RegExp");
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r31 = Reflect.apply(r23, r13, [r25, r14]);
              r25 = void 0;
              r32 = r25;
              r30 = r12;
              r23 = Reflect.construct(r24, [r31, r30]);
              r24 = r3.matchAll;
              r23 = H.isObject(r23) ? r23 : r25;
              r25 = Reflect.apply(r24, r3, [r23]);
              r23 = r25;
              r24 = H.begin(r23);
            case 490:
              handler = 729;
              r25 = r23;
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r26 = r24;
              if (r26 === r5) { block = 724; continue; }
              handler = 717;
              r20 = r25[0];
              r27 = r21;
              r25 = r27;
              r26 = H.begin(r25);
            case 520:
              handler = 717;
              r27 = r25;
              step = H.next(r26); if (step) { r28 = step.value; } else { r26 = r28 = void 0; };
              r27 = r26;
              if (r27 === r5) { block = 712; continue; }
              handler = 705;
              r19 = r28;
              r29 = H.globalValue("RegExp");
              r27 = H.globalValue("HermesInternal");
              r27 = r27.concat;
              r31 = Reflect.apply(r27, r9, [r28, r10]);
              r28 = void 0;
              r32 = r28;
              r30 = r1;
              r27 = Reflect.construct(r29, [r31, r30]);
              r29 = H.isObject(r27) ? r27 : r28;
              r28 = r29.exec;
              r27 = r20;
              r27 = Reflect.apply(r28, r29, [r27]);
              r18 = r27;
              if (r27) { block = 602; continue; }
              block = 520; continue;
            case 602:
              handler = 705;
              r27 = r18;
              r27 = r27[1];
              if (!(r27 == r6)) { block = 620; continue; }
              r28 = r18;
              r27 = r28[2];
            case 620:
              handler = 705;
              if (!(r27 == r6)) { block = 631; continue; }
              r28 = r18;
              r27 = r28[3];
            case 631:
              handler = 705;
              if (!(r27 == r6)) { block = 638; continue; }
              r27 = r7;
            case 638:
              handler = 705;
              r17 = r27;
              r27 = r19;
              if (r27 === r11) { block = 683; continue; }
              r28 = r17;
              r29 = new RegExp("\\.css(\\?|#|$)", "iu");
              r27 = r29.test;
              r27 = Reflect.apply(r27, r29, [r28]);
              r27 = Reflect.apply(r4, r5, [r28, r27]);
              block = 700; continue;
            case 683:
              handler = 705;
              r28 = r22[0];
              r27 = r17;
              r27 = Reflect.apply(r28, r5, [r27]);
              r27 = Reflect.apply(r4, r5, [r27]);
            case 700:
              handler = 705;
              block = 520; continue;
            case 705:
              handler = 717;
              r25 = caught;
              H.close(r26, true);
              throw r25;
            case 712:
              handler = 717;
              block = 490; continue;
            case 717:
              handler = 729;
              r23 = caught;
              H.close(r24, true);
              throw r23;
            case 724:
              handler = 729;
              block = 404; continue;
            case 729:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 736:
              handler = -1;
              r2 = r3.matchAll;
              r1 = new RegExp("url\\(\\s*(?:\"([^\"]*)\"|'([^']*)'|([^)]*))\\s*\\)", "giu");
              r9 = Reflect.apply(r2, r3, [r1]);
              r1 = r9;
              r2 = H.begin(r1);
            case 767:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 831; continue; }
              handler = 824;
              r8 = r9;
              r9 = r9[1];
              if (!(r9 == r6)) { block = 799; continue; }
              r10 = r8;
              r9 = r10[2];
            case 799:
              handler = 824;
              if (!(r9 == r6)) { block = 810; continue; }
              r10 = r8;
              r9 = r10[3];
            case 810:
              handler = 824;
              if (!(r9 == r6)) { block = 817; continue; }
              r9 = r7;
            case 817:
              handler = 824;
              r9 = Reflect.apply(r4, r5, [r9]);
              block = 767; continue;
            case 824:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 831:
              handler = -1;
              r2 = r3.matchAll;
              r1 = new RegExp("@import\\s+(?:url\\(\\s*)?[\"']([^\"']+)[\"']", "giu");
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = true;
            case 864:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r5) { block = 897; continue; }
              handler = 890;
              r6 = r6[1];
              r6 = Reflect.apply(r4, r5, [r6, r1]);
              block = 864; continue;
            case 890:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 897:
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

  // F11812 · cssAssetRefs
  function make11812(env) {
    return H.capture(function cssAssetRefs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r3 = arg1;
              r5 = void 0;
              r8 = void 0;
              r0 = [];
              r1[0] = r0;
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r13 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r1[1] = r2;
              r4 = make23382(r1);
              r2 = r3.matchAll;
              r1 = new RegExp("url\\(\\s*(?:\"([^\"]*)\"|'([^']*)'|([^)]*))\\s*\\)", "giu");
              r1 = Reflect.apply(r2, r3, [r1]);
              r7 = r1;
              r2 = H.begin(r7);
              r6 = "";
              r1 = null;
            case 87:
              handler = -1;
              r9 = r7;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 151; continue; }
              handler = 144;
              r8 = r9;
              r9 = r9[1];
              if (!(r9 == r1)) { block = 119; continue; }
              r10 = r8;
              r9 = r10[2];
            case 119:
              handler = 144;
              if (!(r9 == r1)) { block = 130; continue; }
              r10 = r8;
              r9 = r10[3];
            case 130:
              handler = 144;
              if (!(r9 == r1)) { block = 137; continue; }
              r9 = r6;
            case 137:
              handler = 144;
              r9 = Reflect.apply(r4, r5, [r9]);
              block = 87; continue;
            case 144:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 151:
              handler = -1;
              r2 = r3.matchAll;
              r1 = new RegExp("@import\\s+(?:url\\(\\s*)?[\"']([^\"']+)[\"']", "giu");
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = true;
            case 184:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r5) { block = 217; continue; }
              handler = 210;
              r6 = r6[1];
              r6 = Reflect.apply(r4, r5, [r6, r1]);
              block = 184; continue;
            case 210:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 217:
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

  // F11813 · markdownAssetRefs
  function make11813(env) {
    return H.capture(function markdownAssetRefs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r3 = arg1;
              r6 = void 0;
              r10 = void 0;
              r7 = void 0;
              r0 = [];
              r1[0] = r0;
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r4 = void 0;
              r16 = r4;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r4;
              r1[1] = r2;
              r5 = make23383(r1);
              r2 = r3.matchAll;
              r1 = new RegExp("!\\[[^\\]]*\\]\\(\\s*(?:(<[^>]*>)|([^)\\s]+))", "gu");
              r1 = Reflect.apply(r2, r3, [r1]);
              r9 = r1;
              r2 = H.begin(r9);
              r8 = -1;
              r1 = 1;
              r4 = "";
            case 96:
              handler = -1;
              r11 = r9;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r6) { block = 164; continue; }
              handler = 157;
              r10 = r11;
              r11 = r11[1];
              r12 = r10;
              if (r11) { block = 135; continue; }
              r11 = r12[2];
              if (r11) { block = 133; continue; }
              r11 = r4;
            case 133:
              handler = 157;
              block = 150; continue;
            case 135:
              handler = 157;
              r13 = r12[1];
              r12 = r13.slice;
              r11 = Reflect.apply(r12, r13, [r1, r8]);
            case 150:
              handler = 157;
              r11 = Reflect.apply(r5, r6, [r11]);
              block = 96; continue;
            case 157:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 164:
              handler = -1;
              r2 = r3.matchAll;
              r1 = new RegExp("<img\\b[^>]*\\bsrc\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)')", "giu");
              r1 = Reflect.apply(r2, r3, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = null;
            case 197:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r6) { block = 250; continue; }
              handler = 243;
              r7 = r8;
              r8 = r8[1];
              if (!(r8 == r1)) { block = 229; continue; }
              r9 = r7;
              r8 = r9[2];
            case 229:
              handler = 243;
              if (!(r8 == r1)) { block = 236; continue; }
              r8 = r4;
            case 236:
              handler = 243;
              r8 = Reflect.apply(r5, r6, [r8]);
              block = 197; continue;
            case 243:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 250:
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

  // F11814 · isRemoteRef
  function make11814(env) {
    return H.capture(function isRemoteRef(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = r2.trim;
      r3 = Reflect.apply(r1, r2, []);
      if (!(r3)) {
        r0 = true;
        return r0;
      }
      r2 = r3.startsWith;
      r1 = "#";
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r2 = r3.startsWith;
        r1 = "//";
        r1 = Reflect.apply(r2, r3, [r1]);
        if (!(r1)) {
          r2 = new RegExp("^[a-zA-Z][a-zA-Z0-9+.-]*:", "u");
          r1 = r2.test;
          r1 = Reflect.apply(r1, r2, [r3]);
          return r1;
        }
        r0 = true;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F11815 · resolveRefAgainstDoc
  function make11815(env) {
    return H.capture(function resolveRefAgainstDoc(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg2;
              r8 = void 0;
              r9 = void 0;
              r0 = env;
              r0 = r0[1];
              r0 = Reflect.apply(r0, r8, [r1]);
              if (r0) { block = 412; continue; }
              r0 = r1.trim;
              r3 = Reflect.apply(r0, r1, []);
              r1 = r3.replace;
              r2 = "/";
              r0 = new RegExp("\\\\", "gu");
              r4 = Reflect.apply(r1, r3, [r0, r2]);
              r1 = r4.search;
              r0 = new RegExp("[?#]", "u");
              r1 = Reflect.apply(r1, r4, [r0]);
              r5 = 0;
              r3 = r4;
              if (!(r1 >= r5)) { block = 108; continue; }
              r0 = r4.slice;
              r3 = Reflect.apply(r0, r4, [r5, r1]);
            case 108:
              handler = -1;
              if (r3) { block = 115; continue; }
              r0 = null;
              return r0;
            case 115:
              handler = -1;
              r4 = arg1;
              r1 = r4.replace;
              r0 = new RegExp("\\\\", "gu");
              r6 = Reflect.apply(r1, r4, [r0, r2]);
              r0 = r6.includes;
              r0 = Reflect.apply(r0, r6, [r2]);
              r4 = "";
              r10 = r4;
              if (!r0) { block = 185; continue; }
              r1 = r6.slice;
              r0 = r6.lastIndexOf;
              r0 = Reflect.apply(r0, r6, [r2]);
              r10 = Reflect.apply(r1, r6, [r5, r0]);
            case 185:
              handler = -1;
              r0 = r3.startsWith;
              r0 = Reflect.apply(r0, r3, [r2]);
              if (r0) { block = 219; continue; }
              if (r10) { block = 207; continue; }
              r1 = [];
              block = 217; continue;
            case 207:
              handler = -1;
              r6 = r10.split;
              r1 = Reflect.apply(r6, r10, [r2]);
            case 217:
              handler = -1;
              block = 229; continue;
            case 219:
              handler = -1;
              r1 = [""];
            case 229:
              handler = -1;
              if (r0) { block = 242; continue; }
              r6 = r10.startsWith;
              r0 = Reflect.apply(r6, r10, [r2]);
            case 242:
              handler = -1;
              if (r0) { block = 269; continue; }
              r7 = new RegExp("^[A-Za-z]:\\/", "u");
              r6 = r7.test;
              r0 = Reflect.apply(r6, r7, [r10]);
            case 269:
              handler = -1;
              r7 = 0;
              if (!r0) { block = 277; continue; }
              r7 = 1;
            case 277:
              handler = -1;
              r0 = r3.split;
              r0 = Reflect.apply(r0, r3, [r2]);
              r6 = r0;
              r3 = H.begin(r6);
              r5 = "..";
              r0 = ".";
            case 305:
              handler = -1;
              r10 = r6;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r8) { block = 385; continue; }
              handler = 378;
              r9 = r10;
              if (r10 === r4) { block = 376; continue; }
              r10 = r9;
              if (r10 === r0) { block = 376; continue; }
              r10 = r9;
              if (r10 === r5) { block = 355; continue; }
              r11 = r1.push;
              r10 = r9;
              r10 = Reflect.apply(r11, r1, [r10]);
              block = 305; continue;
            case 355:
              handler = 378;
              r10 = r1.length;
              if (!(r10 > r7)) { block = 374; continue; }
              r10 = r1.pop;
              r10 = Reflect.apply(r10, r1, []);
            case 374:
              handler = 378;
              block = 305; continue;
            case 376:
              handler = 378;
              block = 305; continue;
            case 378:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 385:
              handler = -1;
              r0 = r1.join;
              r1 = Reflect.apply(r0, r1, [r2]);
              r0 = null;
              if (r1 === r4) { block = 410; continue; }
              r0 = null;
              if (r1 === r2) { block = 410; continue; }
              r0 = r1;
            case 410:
              handler = -1;
              return r0;
            case 412:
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

  // F11816 · docAssetCandidates
  function make11816(env) {
    return H.capture(function docAssetCandidates(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_map = arg2.map;
      const value = make23384(scope);
      return Reflect.apply(get_map, arg2, [value]);
    }, env);
  }

  // F11817 · mirrorPathOf
  function make11817(env) {
    return H.capture(function mirrorPathOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = arg2;
      r1 = r3.replace;
      r5 = "/";
      r0 = new RegExp("\\\\", "gu");
      r3 = Reflect.apply(r1, r3, [r0, r5]);
      r1 = r3.replace;
      r0 = new RegExp("\\/{2,}", "gu");
      r4 = Reflect.apply(r1, r3, [r0, r5]);
      r1 = r2.replace;
      r3 = "";
      r0 = new RegExp("\\/+$", "u");
      r2 = Reflect.apply(r1, r2, [r0, r3]);
      r0 = r4.startsWith;
      r0 = Reflect.apply(r0, r4, [r5]);
      r1 = r4;
      if (!(r0)) {
        r0 = globalThis;
        r0 = H.globalValue("HermesInternal");
        r0 = r0.concat;
        r1 = Reflect.apply(r0, r5, [r4]);
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r0 = r0.concat;
      r0 = Reflect.apply(r0, r3, [r2, r1]);
      return r0;
    }, env);
  }

  // F11818 · mirrorDirOf
  function make11818(env) {
    return H.capture(function mirrorDirOf(arg1) {
      const get_slice = arg1.slice;
      const get_lastIndexOf = arg1.lastIndexOf;
      const value = Reflect.apply(get_lastIndexOf, arg1, ["/"]);
      return Reflect.apply(get_slice, arg1, [0, value]);
    }, env);
  }

  // F11819 · baseNameOf
  function make11819(env) {
    return H.capture(function baseNameOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.slice;
      r4 = r2.lastIndexOf;
      r1 = "/";
      r1 = Reflect.apply(r4, r2, [r1]);
      r0 = 1;
      r1 = r1 + r0;
      r1 = Reflect.apply(r3, r2, [r1]);
      if (!(r1)) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F11820 · rewriteMarkdownImages
  function make11820(env) {
    return H.capture(function rewriteMarkdownImages(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r3 = arg1;
              r1 = arg2;
              r0[0] = r1;
              r1 = arg3;
              r0[1] = r1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r5 = make23385(r0);
              r2 = [];
              r4 = null;
              r9 = null;
              r0 = r3.split;
              r1 = "\n";
              r10 = Reflect.apply(r0, r3, [r1]);
              r0 = r10;
              r3 = H.begin(r0);
            case 59:
              handler = -1;
              r10 = r0;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r10 = r3;
              if (r10 === r6) { block = 205; continue; }
              handler = 198;
              r8 = r12;
              r11 = new RegExp("^\\s*(```|~~~)", "u");
              r10 = r11.exec;
              r7 = Reflect.apply(r10, r11, [r12]);
              r10 = r9;
              if (!(r10 === r4)) { block = 158; continue; }
              r10 = r7;
              if (r10) { block = 136; continue; }
              r11 = r2.push;
              r10 = r8;
              r10 = Reflect.apply(r5, r6, [r10]);
              r10 = Reflect.apply(r11, r2, [r10]);
              block = 59; continue;
            case 136:
              handler = 198;
              r10 = r7;
              r9 = r10[1];
              r11 = r2.push;
              r10 = r8;
              r10 = Reflect.apply(r11, r2, [r10]);
              block = 59; continue;
            case 158:
              handler = 198;
              r11 = r2.push;
              r10 = r8;
              r10 = Reflect.apply(r11, r2, [r10]);
              r10 = r7;
              if (!r10) { block = 193; continue; }
              r10 = r7;
              r11 = r10[1];
              r10 = r9;
              if (!(r11 === r10)) { block = 193; continue; }
              r9 = null;
            case 193:
              handler = 198;
              block = 59; continue;
            case 198:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 205:
              handler = -1;
              r0 = r2.join;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F23381 · push
  function make23381(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r6 = arg1;
      r4 = r6.replace;
      r3 = "&";
      r2 = new RegExp("&amp;", "giu");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      r4 = r6.replace;
      r3 = "<";
      r2 = new RegExp("&lt;", "giu");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      r4 = r6.replace;
      r3 = ">";
      r2 = new RegExp("&gt;", "giu");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      r4 = r6.replace;
      r3 = "\"";
      r2 = new RegExp("&quot;", "giu");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      r4 = r6.replace;
      r3 = "'";
      r2 = new RegExp("&#39;", "gu");
      r3 = Reflect.apply(r4, r6, [r2, r3]);
      r2 = r3.trim;
      r6 = Reflect.apply(r2, r3, []);
      r4 = r6.replace;
      r3 = "$1";
      r2 = new RegExp("^<(.*)>$", "u");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      if (r6) {
        r2 = env;
        r4 = r2[1];
        r3 = r4.has;
        r3 = Reflect.apply(r3, r4, [r6]);
        if (!(r3)) {
          r3 = r4.add;
          r3 = Reflect.apply(r3, r4, [r6]);
          r4 = r2[0];
          r3 = r4.push;
          r2 = {raw: null, isCss: null};
          r2.raw = r6;
          r2.isCss = r5;
          r2 = Reflect.apply(r3, r4, [r2]);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F23382 · push
  function make23382(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = false;
      }
      r6 = arg1;
      r4 = r6.replace;
      r3 = "&";
      r2 = new RegExp("&amp;", "giu");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      r4 = r6.replace;
      r3 = "<";
      r2 = new RegExp("&lt;", "giu");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      r4 = r6.replace;
      r3 = ">";
      r2 = new RegExp("&gt;", "giu");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      r4 = r6.replace;
      r3 = "\"";
      r2 = new RegExp("&quot;", "giu");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      r4 = r6.replace;
      r3 = "'";
      r2 = new RegExp("&#39;", "gu");
      r3 = Reflect.apply(r4, r6, [r2, r3]);
      r2 = r3.trim;
      r6 = Reflect.apply(r2, r3, []);
      r4 = r6.replace;
      r3 = "$1";
      r2 = new RegExp("^<(.*)>$", "u");
      r6 = Reflect.apply(r4, r6, [r2, r3]);
      if (r6) {
        r2 = env;
        r4 = r2[1];
        r3 = r4.has;
        r3 = Reflect.apply(r3, r4, [r6]);
        if (!(r3)) {
          r3 = r4.add;
          r3 = Reflect.apply(r3, r4, [r6]);
          r4 = r2[0];
          r3 = r4.push;
          r2 = {raw: null, isCss: null};
          r2.raw = r6;
          r2.isCss = r5;
          r2 = Reflect.apply(r3, r4, [r2]);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F23383 · push
  function make23383(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = r4.replace;
      r2 = "&";
      r1 = new RegExp("&amp;", "giu");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r3 = r4.replace;
      r2 = "<";
      r1 = new RegExp("&lt;", "giu");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r3 = r4.replace;
      r2 = ">";
      r1 = new RegExp("&gt;", "giu");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r3 = r4.replace;
      r2 = "\"";
      r1 = new RegExp("&quot;", "giu");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r3 = r4.replace;
      r2 = "'";
      r1 = new RegExp("&#39;", "gu");
      r2 = Reflect.apply(r3, r4, [r1, r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "$1";
      r1 = new RegExp("^<(.*)>$", "u");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      if (r4) {
        r1 = env;
        r3 = r1[1];
        r2 = r3.has;
        r2 = Reflect.apply(r2, r3, [r4]);
        if (!(r2)) {
          r2 = r3.add;
          r2 = Reflect.apply(r2, r3, [r4]);
          r3 = r1[0];
          r2 = r3.push;
          r1 = {raw: null};
          r1.raw = r4;
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23384
  function make23384(env) {
    return H.capture(function fn23384(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = {raw: null, target: null, isCss: null};
      r2 = r3.raw;
      r1.raw = r2;
      r2 = env.p;
      r5 = r2[2];
      r2 = env;
      r4 = r2[0];
      r2 = r3.raw;
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r4, r2]);
      r1.target = r2;
      r2 = globalThis;
      r4 = H.globalValue("Boolean");
      r2 = r3.isCss;
      r2 = Reflect.apply(r4, r0, [r2]);
      if (!(r2)) {
        r5 = new RegExp("\\.css(\\?|#|$)", "iu");
        r4 = r5.test;
        r6 = r3.raw;
        r3 = r6.trim;
        r3 = Reflect.apply(r3, r6, []);
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      r1.isCss = r2;
      return r1;
    }, env);
  }

  // F23385 · rewriteLine
  function make23385(env) {
    return H.capture(function rewriteLine(arg1) {
      const get_split = arg1.split;
      const value = new RegExp("(`+[^`]*`+)", "u");
      const value2 = Reflect.apply(get_split, arg1, [value]);
      const get_map = value2.map;
      const value3 = make32091(env);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, [""]);
    }, env);
  }

  // F32089
  function make32089(env) {
    return H.capture(function fn32089(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arg3;
      if (!(r4)) {
        r6 = arg4;
        if (!(r6)) {
          r6 = "";
        }
      } else {
        r3 = r4.slice;
        r0 = -1;
        r1 = 1;
        r6 = Reflect.apply(r3, r4, [r1, r0]);
      }
      r3 = env;
      r4 = env.p;
      r5 = r4[2];
      r4 = r3[0];
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r4, r6]);
      r10 = null;
      if (r4) {
        r3 = r3[1];
        r10 = Reflect.apply(r3, r2, [r4]);
      }
      r3 = arg1;
      if (r10) {
        r9 = arg5;
        if (!(r9)) {
          r9 = "";
        }
        r15 = arg2;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r11 = ")";
        r14 = "](";
        r16 = "![";
        r13 = r10;
        r12 = r9;
        r3 = Reflect.apply(r7, r16, [r15, r14, r13, r12, r11]);
      }
      return r3;
    }, env);
  }

  // F32090
  function make32090(env) {
    return H.capture(function fn32090(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arg3;
      r9 = null;
      if (!(!(r4 == r9))) {
        r4 = arg4;
      }
      if (!(!(r4 == r9))) {
        r4 = "";
      }
      r1 = env;
      r2 = env.p;
      r3 = r2[2];
      r2 = r1[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2, r4]);
      r9 = null;
      if (r2) {
        r1 = r1[1];
        r9 = Reflect.apply(r1, r0, [r2]);
      }
      r1 = arg1;
      if (r9) {
        r8 = arg5;
        if (!(r8)) {
          r8 = "";
        }
        r15 = arg2;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r10 = ">";
        r12 = "\"";
        r14 = "src=\"";
        r16 = "<img";
        r13 = r9;
        r11 = r8;
        r1 = Reflect.apply(r6, r16, [r15, r14, r13, r12, r11, r10]);
      }
      return r1;
    }, env);
  }

  // F32091
  function make32091(env) {
    return H.capture(function fn32091(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r0 = 2;
      r2 = arg2;
      r1 = r2 % r0;
      r0 = 1;
      r2 = r7;
      if (!(r1 === r0)) {
        r3 = env;
        r6 = r7.replace;
        r5 = make32089(r3);
        r4 = new RegExp("!\\[([^\\]]*)\\]\\(\\s*(?:(<[^>]*>)|([^)\\s]+))([^)]*)\\)", "gu");
        r6 = Reflect.apply(r6, r7, [r4, r5]);
        r5 = r6.replace;
        r4 = make32090(r3);
        r3 = new RegExp("<img\\b([^>]*?)\\bsrc\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)')([^>]*)>", "giu");
        r2 = Reflect.apply(r5, r6, [r3, r4]);
      }
      return r2;
    }, env);
  }

  return make1719(void 0);
};

// Metro 33 · processBackgroundPosition
module.exports = function(H) {
  // F34
  function make34(env) {
    return H.capture(function module33(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = make3244(void 0);
      scope[2] = make3245(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3243(scope);
      scope[0] = make3246(scope);
      return void 0;
    }, env);
  }

  // F3243 · processBackgroundPosition
  function make3243(env) {
    return H.capture(function processBackgroundPosition(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r1 = null;
            if (r7 == r1) { block = 92; continue; }
            if (typeof r7 === "string") { block = 47; continue; }
            r2 = [];
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r7]);
            if (!r3) { block = 90; continue; }
            r2 = r7;
            block = 90; continue;
          case 47:
            r3 = env;
            r4 = r3[0];
            r6 = r7.replace;
            r5 = " ";
            r3 = new RegExp("\\n", "g");
            r3 = Reflect.apply(r6, r7, [r3, r5]);
            r0 = 0;
            r2 = Reflect.apply(r4, r0, [r3]);
          case 90:
            return r2;
          case 92:
            r2 = [];
            return r2;
        }
      }
    }, env);
  }

  // F3244 · getPositionFromCSSValue
  function make3244(env) {
    return H.capture(function getPositionFromCSSValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r4 = r3.endsWith;
      r2 = "px";
      r2 = Reflect.apply(r4, r3, [r2]);
      if (!(r2)) {
        r4 = r3.endsWith;
        r2 = "%";
        r2 = Reflect.apply(r4, r3, [r2]);
        if (!(r2)) {
          r2 = "0";
          if (!(r3 === r2)) {
            r1 = void 0;
            return r1;
          }
          r0 = 0;
          return r0;
        }
        return r3;
      }
      r2 = globalThis;
      r2 = H.globalValue("parseFloat");
      r1 = void 0;
      r2 = Reflect.apply(r2, r1, [r3]);
      return r2;
    }, env);
  }

  // F3245 · isValidPosition
  function make3245(env) {
    return H.capture(function isValidPosition(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r3 = r2.endsWith;
      r1 = "px";
      r1 = Reflect.apply(r3, r2, [r1]);
      if (!(r1)) {
        r3 = r2.endsWith;
        r1 = "%";
        r1 = Reflect.apply(r3, r2, [r1]);
        if (!(r1)) {
          r1 = "0";
          if (!(r2 === r1)) {
            r0 = false;
            return r0;
          }
        }
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F3246 · parseBackgroundPositionCSSString
  function make3246(env) {
    return H.capture(function parseBackgroundPositionCSSString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r53 = env;
              r3 = arg1;
              r17 = void 0;
              r52 = void 0;
              r51 = void 0;
              r50 = void 0;
              r49 = void 0;
              r48 = void 0;
              r47 = void 0;
              r46 = void 0;
              r45 = void 0;
              r44 = void 0;
              r43 = void 0;
              r42 = void 0;
              r41 = void 0;
              r40 = void 0;
              r39 = void 0;
              r38 = void 0;
              r37 = void 0;
              r36 = void 0;
              r35 = void 0;
              r34 = void 0;
              r33 = void 0;
              r32 = void 0;
              r31 = void 0;
              r30 = void 0;
              r29 = void 0;
              r28 = void 0;
              r27 = void 0;
              r26 = void 0;
              r25 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r0 = [];
              r2 = r3.split;
              r1 = ",";
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r3.map;
              r1 = make19265(r17);
              r1 = Reflect.apply(r2, r3, [r1]);
              r16 = r1;
              r2 = H.begin(r16);
              r15 = null;
              r14 = "bottom";
              r13 = "top";
              r12 = "right";
              r11 = "left";
              r10 = 0;
              r9 = 4;
              r8 = "50%";
              r7 = 1;
              r6 = "0%";
              r5 = "center";
              r4 = 3;
              r3 = "100%";
              r1 = 2;
            case 169:
              handler = -1;
              r54 = r16;
              step = H.next(r2); if (step) { r56 = step.value; } else { r2 = r56 = void 0; };
              r54 = r2;
              if (r54 === r17) { block = 1779; continue; }
              handler = 1772;
              r52 = void 0;
              r51 = void 0;
              r50 = void 0;
              r49 = void 0;
              r55 = r56.split;
              r54 = new RegExp("\\s+", "");
              r56 = Reflect.apply(r55, r56, [r54]);
              r55 = r56.filter;
              r54 = make19266(r17);
              r54 = Reflect.apply(r55, r56, [r54]);
              r48 = r54;
              r54 = r54.length;
              if (!(r54 === r7)) { block = 413; continue; }
              r54 = r48;
              r54 = r54[0];
              r47 = r54;
              if (r54 == r15) { block = 1760; continue; }
              r55 = r47;
              r54 = r55.toLowerCase;
              r55 = Reflect.apply(r54, r55, []);
              r54 = r55.trim;
              r54 = Reflect.apply(r54, r55, []);
              r46 = r54;
              if (r54 === r11) { block = 407; continue; }
              r54 = r46;
              if (r54 === r5) { block = 399; continue; }
              r54 = r46;
              if (r54 === r12) { block = 391; continue; }
              r54 = r46;
              if (r54 === r13) { block = 383; continue; }
              r54 = r46;
              if (r54 === r14) { block = 375; continue; }
              r55 = r53[2];
              r54 = r46;
              r54 = Reflect.apply(r55, r10, [r54]);
              if (!r54) { block = 413; continue; }
              r55 = r53[1];
              r54 = r46;
              r54 = Reflect.apply(r55, r10, [r54]);
              r45 = r54;
              if (r54 == r15) { block = 363; continue; }
              r51 = r45;
              r52 = r8;
              block = 413; continue;
            case 363:
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 375:
              handler = 1772;
              r51 = r8;
              r52 = r3;
              block = 413; continue;
            case 383:
              handler = 1772;
              r51 = r8;
              r52 = r6;
              block = 413; continue;
            case 391:
              handler = 1772;
              r51 = r3;
              r52 = r8;
              block = 413; continue;
            case 399:
              handler = 1772;
              r51 = r8;
              r52 = r8;
              block = 413; continue;
            case 407:
              handler = 1772;
              r51 = r6;
              r52 = r8;
            case 413:
              handler = 1772;
              r54 = r48;
              r54 = r54.length;
              if (!(r54 === r1)) { block = 719; continue; }
              r55 = r48;
              r54 = r55[0];
              r44 = r54;
              r43 = r55[1];
              if (r54 == r15) { block = 1748; continue; }
              r54 = r43;
              if (r54 == r15) { block = 1748; continue; }
              r55 = r44;
              r54 = r55.toLowerCase;
              r55 = Reflect.apply(r54, r55, []);
              r54 = r55.trim;
              r54 = Reflect.apply(r54, r55, []);
              r42 = r54;
              if (r54 === r11) { block = 586; continue; }
              r54 = r42;
              if (r54 === r5) { block = 581; continue; }
              r54 = r42;
              if (r54 === r12) { block = 576; continue; }
              r54 = r42;
              if (r54 === r13) { block = 571; continue; }
              r54 = r42;
              if (r54 === r14) { block = 566; continue; }
              r55 = r53[2];
              r54 = r42;
              r54 = Reflect.apply(r55, r10, [r54]);
              if (!r54) { block = 589; continue; }
              r55 = r53[1];
              r54 = r42;
              r54 = Reflect.apply(r55, r10, [r54]);
              r41 = r54;
              if (r54 == r15) { block = 554; continue; }
              r51 = r41;
              block = 589; continue;
            case 554:
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 566:
              handler = 1772;
              r52 = r3;
              block = 589; continue;
            case 571:
              handler = 1772;
              r52 = r6;
              block = 589; continue;
            case 576:
              handler = 1772;
              r51 = r3;
              block = 589; continue;
            case 581:
              handler = 1772;
              r51 = r8;
              block = 589; continue;
            case 586:
              handler = 1772;
              r51 = r6;
            case 589:
              handler = 1772;
              r55 = r43;
              r54 = r55.toLowerCase;
              r55 = Reflect.apply(r54, r55, []);
              r54 = r55.trim;
              r54 = Reflect.apply(r54, r55, []);
              r40 = r54;
              if (r54 === r13) { block = 716; continue; }
              r54 = r40;
              if (r54 === r5) { block = 711; continue; }
              r54 = r40;
              if (r54 === r14) { block = 706; continue; }
              r54 = r40;
              if (r54 === r11) { block = 701; continue; }
              r54 = r40;
              if (r54 === r12) { block = 696; continue; }
              r55 = r53[2];
              r54 = r40;
              r54 = Reflect.apply(r55, r10, [r54]);
              if (!r54) { block = 719; continue; }
              r55 = r53[1];
              r54 = r40;
              r54 = Reflect.apply(r55, r10, [r54]);
              r39 = r54;
              if (r54 == r15) { block = 684; continue; }
              r52 = r39;
              block = 719; continue;
            case 684:
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 696:
              handler = 1772;
              r51 = r3;
              block = 719; continue;
            case 701:
              handler = 1772;
              r51 = r6;
              block = 719; continue;
            case 706:
              handler = 1772;
              r52 = r3;
              block = 719; continue;
            case 711:
              handler = 1772;
              r52 = r8;
              block = 719; continue;
            case 716:
              handler = 1772;
              r52 = r6;
            case 719:
              handler = 1772;
              r54 = r48;
              r54 = r54.length;
              if (!(r54 === r4)) { block = 1238; continue; }
              r55 = r48;
              r54 = r55[0];
              r38 = r54;
              r37 = r55[1];
              r36 = r55[2];
              if (r54 == r15) { block = 1736; continue; }
              r54 = r37;
              if (r54 == r15) { block = 1736; continue; }
              r54 = r36;
              if (r54 == r15) { block = 1736; continue; }
              r55 = r38;
              r54 = r55.toLowerCase;
              r55 = Reflect.apply(r54, r55, []);
              r54 = r55.trim;
              r54 = Reflect.apply(r54, r55, []);
              r35 = r54;
              r56 = r37;
              r55 = r56.toLowerCase;
              r56 = Reflect.apply(r55, r56, []);
              r55 = r56.trim;
              r34 = Reflect.apply(r55, r56, []);
              r56 = r36;
              r55 = r56.toLowerCase;
              r56 = Reflect.apply(r55, r56, []);
              r55 = r56.trim;
              r33 = Reflect.apply(r55, r56, []);
              if (r54 === r5) { block = 1179; continue; }
              r54 = r33;
              if (r54 === r5) { block = 1109; continue; }
              r55 = r35;
              r54 = [];
              r54[0] = r55;
              r55 = r34;
              r54[1] = r55;
              r55 = r33;
              r54[2] = r55;
              r30 = r54;
              r29 = 0;
              r54 = r54.length;
              if (!(r10 < r54)) { block = 1238; continue; }
            case 904:
              handler = 1772;
              r55 = r30;
              r54 = r29;
              r55 = r55[r54];
              r28 = r55;
              r54 = r53[2];
              r54 = Reflect.apply(r54, r10, [r55]);
              if (r54) { block = 989; continue; }
              r54 = r28;
              if (r54 === r11) { block = 984; continue; }
              r54 = r28;
              if (r54 === r12) { block = 979; continue; }
              r54 = r28;
              if (r54 === r13) { block = 974; continue; }
              r54 = r28;
              if (r54 === r14) { block = 969; continue; }
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 969:
              handler = 1772;
              r49 = r6;
              block = 1068; continue;
            case 974:
              handler = 1772;
              r52 = r6;
              block = 1068; continue;
            case 979:
              handler = 1772;
              r50 = r6;
              block = 1068; continue;
            case 984:
              handler = 1772;
              r51 = r6;
              block = 1068; continue;
            case 989:
              handler = 1772;
              r55 = r53[1];
              r54 = r28;
              r54 = Reflect.apply(r55, r10, [r54]);
              r27 = r54;
              if (r54 == r15) { block = 1097; continue; }
              r55 = r30;
              r54 = r29;
              r54 = r54 - r7;
              r54 = r55[r54];
              r26 = r54;
              if (r54 === r11) { block = 1065; continue; }
              r54 = r26;
              if (r54 === r12) { block = 1060; continue; }
              r54 = r26;
              if (r54 === r13) { block = 1055; continue; }
              r54 = r26;
              if (!(r54 === r14)) { block = 1068; continue; }
              r49 = r27;
              block = 1068; continue;
            case 1055:
              handler = 1772;
              r52 = r27;
              block = 1068; continue;
            case 1060:
              handler = 1772;
              r50 = r27;
              block = 1068; continue;
            case 1065:
              handler = 1772;
              r51 = r27;
            case 1068:
              handler = 1772;
              r54 = r29;
              r55 = H.inc(r54);
              r29 = r55;
              r54 = r30;
              r54 = r54.length;
              if (r55 < r54) { block = 904; continue; }
              block = 1238; continue;
            case 1097:
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 1109:
              handler = 1772;
              r52 = r8;
              r55 = r53[1];
              r54 = r34;
              r54 = Reflect.apply(r55, r10, [r54]);
              r31 = r54;
              if (r54 == r15) { block = 1167; continue; }
              r54 = r35;
              if (r54 === r11) { block = 1162; continue; }
              r54 = r35;
              if (r54 === r12) { block = 1157; continue; }
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 1157:
              handler = 1772;
              r50 = r31;
              block = 1238; continue;
            case 1162:
              handler = 1772;
              r51 = r31;
              block = 1238; continue;
            case 1167:
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 1179:
              handler = 1772;
              r51 = r8;
              r55 = r53[1];
              r54 = r33;
              r54 = Reflect.apply(r55, r10, [r54]);
              r32 = r54;
              if (r54 == r15) { block = 1724; continue; }
              r54 = r34;
              if (r54 === r13) { block = 1235; continue; }
              r54 = r34;
              if (r54 === r14) { block = 1230; continue; }
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 1230:
              handler = 1772;
              r49 = r32;
              block = 1238; continue;
            case 1235:
              handler = 1772;
              r52 = r32;
            case 1238:
              handler = 1772;
              r54 = r48;
              r54 = r54.length;
              if (!(r54 === r9)) { block = 1498; continue; }
              r56 = r48;
              r54 = r56.shift;
              r54 = Reflect.apply(r54, r56, []);
              r25 = r54;
              r55 = r56.shift;
              r24 = Reflect.apply(r55, r56, []);
              r55 = r56.shift;
              r23 = Reflect.apply(r55, r56, []);
              r55 = r56.shift;
              r22 = Reflect.apply(r55, r56, []);
              if (r54 == r15) { block = 1712; continue; }
              r54 = r24;
              if (r54 == r15) { block = 1712; continue; }
              r54 = r23;
              if (r54 == r15) { block = 1712; continue; }
              r54 = r22;
              if (r54 == r15) { block = 1712; continue; }
              r55 = r25;
              r54 = r55.toLowerCase;
              r55 = Reflect.apply(r54, r55, []);
              r54 = r55.trim;
              r21 = Reflect.apply(r54, r55, []);
              r56 = r24;
              r54 = r56.toLowerCase;
              r56 = Reflect.apply(r54, r56, []);
              r54 = r56.trim;
              r54 = Reflect.apply(r54, r56, []);
              r57 = r23;
              r56 = r57.toLowerCase;
              r57 = Reflect.apply(r56, r57, []);
              r56 = r57.trim;
              r19 = Reflect.apply(r56, r57, []);
              r58 = r22;
              r56 = r58.toLowerCase;
              r58 = Reflect.apply(r56, r58, []);
              r56 = r58.trim;
              r56 = Reflect.apply(r56, r58, []);
              r55 = r53[1];
              r54 = Reflect.apply(r55, r10, [r54]);
              r20 = r54;
              r18 = Reflect.apply(r55, r10, [r56]);
              if (r54 == r15) { block = 1700; continue; }
              r54 = r18;
              if (r54 == r15) { block = 1700; continue; }
              r54 = r21;
              if (r54 === r11) { block = 1473; continue; }
              r54 = r21;
              if (!(r54 === r12)) { block = 1476; continue; }
              r50 = r20;
              block = 1476; continue;
            case 1473:
              handler = 1772;
              r51 = r20;
            case 1476:
              handler = 1772;
              r54 = r19;
              if (r54 === r13) { block = 1495; continue; }
              r54 = r19;
              if (!(r54 === r14)) { block = 1498; continue; }
              r49 = r18;
              block = 1498; continue;
            case 1495:
              handler = 1772;
              r52 = r18;
            case 1498:
              handler = 1772;
              r54 = r52;
              if (r54 == r15) { block = 1515; continue; }
              r54 = r51;
              if (!(r54 == r15)) { block = 1665; continue; }
            case 1515:
              handler = 1772;
              r54 = r49;
              if (r54 == r15) { block = 1529; continue; }
              r54 = r50;
              if (!(r54 == r15)) { block = 1633; continue; }
            case 1529:
              handler = 1772;
              r54 = r52;
              if (r54 == r15) { block = 1543; continue; }
              r54 = r50;
              if (!(r54 == r15)) { block = 1601; continue; }
            case 1543:
              handler = 1772;
              r54 = r49;
              if (r54 == r15) { block = 1557; continue; }
              r54 = r51;
              if (!(r54 == r15)) { block = 1569; continue; }
            case 1557:
              handler = -1;
              r54 = [];
              r55 = r2;
              H.close(r55, false);
              return r54;
            case 1569:
              handler = 1772;
              r55 = r0.push;
              r54 = {bottom: null, left: null};
              r56 = r49;
              r54.bottom = r56;
              r56 = r51;
              r54.left = r56;
              r54 = Reflect.apply(r55, r0, [r54]);
              block = 1695; continue;
            case 1601:
              handler = 1772;
              r55 = r0.push;
              r54 = {top: null, right: null};
              r56 = r52;
              r54.top = r56;
              r56 = r50;
              r54.right = r56;
              r54 = Reflect.apply(r55, r0, [r54]);
              block = 1695; continue;
            case 1633:
              handler = 1772;
              r55 = r0.push;
              r54 = {bottom: null, right: null};
              r56 = r49;
              r54.bottom = r56;
              r56 = r50;
              r54.right = r56;
              r54 = Reflect.apply(r55, r0, [r54]);
              block = 1695; continue;
            case 1665:
              handler = 1772;
              r55 = r0.push;
              r54 = {top: null, left: null};
              r56 = r52;
              r54.top = r56;
              r56 = r51;
              r54.left = r56;
              r54 = Reflect.apply(r55, r0, [r54]);
            case 1695:
              handler = 1772;
              block = 169; continue;
            case 1700:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 1712:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 1724:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 1736:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 1748:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 1760:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 1772:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 1779:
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

  // F19265
  function make19265(env) {
    return H.capture(function fn19265(arg1) {
      "use strict";
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F19266
  function make19266(env) {
    return H.capture(function fn19266(arg1) {
      "use strict";
      const get_length = arg1.length;
      return get_length > 0;
    }, env);
  }

  return make34(void 0);
};

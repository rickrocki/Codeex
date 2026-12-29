// Metro 2938 · readAloudText
module.exports = function(H) {
  // F2939
  function make2939(env) {
    return H.capture(function module2938(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make18884(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.readAloudText = make18883(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 0;
      scope[4] = 0;
      return void 0;
    }, env);
  }

  // F18883 · readAloudText
  function make18883(env) {
    return H.capture(function readAloudText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F18884 · _readAloudText
  function make18884(env) {
    return H.capture(function _readAloudText() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make29754(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F29754
  function make29754(env) {
    return H.capture(function fn29754(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[16] = 0;
      scope[17] = 0;
      scope[14] = 0;
      const value2 = H.generator(make35509(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F35509 · ?anon_0_
  function make35509(env) {
    return H.capture(function fn35509(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[17];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2548; continue; }
              r0 = arg2;
              r3 = arg1;
              r37 = r2;
              r35 = 3;
              r34 = 24;
              r33 = 4;
              r32 = 5;
              r31 = 7;
              r30 = 10;
              r29 = 12;
              r28 = 14;
              r27 = 16;
              r26 = 18;
              r25 = 20;
              r24 = 22;
              r23 = 0;
              r5 = 1;
              r22 = void 0;
              r21 = env.p;
              r20 = 6;
              r19 = null;
              r18 = false;
              r17 = 26;
              r16 = 19;
              r15 = 23;
              r14 = true;
              r13 = 25;
              r12 = 13;
              r11 = 9;
              r10 = 11;
              r9 = 8;
              r8 = 17;
              r7 = 15;
              r6 = 21;
              if (r37 === r35) { block = 2514; continue; }
            case 124:
              handler = 2354;
              r2 = r4;
              r1[17] = r4;
              r37 = r1[16];
              switch (r37) {
                case 0: block = 2162; break;
                case 1: block = 2017; break;
                case 2: block = 1939; break;
                case 3: block = 1930; break;
                case 4: block = 1477; break;
                case 5: block = 1240; break;
                case 6: block = 1138; break;
                case 7: block = 1111; break;
                case 8: block = 1065; break;
                case 9: block = 770; break;
                case 10: block = 743; break;
                case 11: block = 697; break;
                case 12: block = 670; break;
                case 13: block = 624; break;
                case 14: block = 597; break;
                case 15: block = 551; break;
                case 16: block = 524; break;
                case 17: block = 478; break;
                case 18: block = 469; break;
                case 19: block = 372; break;
                case 20: block = 345; break;
                case 21: block = 299; break;
                case 22: block = 272; break;
                case 23: block = 226; break;
                case 24: block = 199; break;
                case 25: block = 153; break;
                default: block = 2304;
              }
              continue;
            case 153:
              handler = 2354;
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 167; continue; }
              r1[14] = r23;
              block = 203; continue;
            case 167:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 190:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 199:
              handler = 2354;
              r1[14] = r23;
            case 203:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r38 = r1[6];
              r37 = {value: null, done: true};
              r37.value = r38;
              return r37;
            case 226:
              handler = 2354;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 240; continue; }
              r1[14] = r23;
              block = 276; continue;
            case 240:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 263:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 272:
              handler = 2354;
              r1[14] = r23;
            case 276:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r38 = r1[13];
              r37 = {value: null, done: true};
              r37.value = r38;
              return r37;
            case 299:
              handler = 2354;
              if (r3 === r5) { block = 336; continue; }
              if (r3 === r4) { block = 313; continue; }
              r1[14] = r23;
              block = 349; continue;
            case 313:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 336:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 345:
              handler = 2354;
              r1[14] = r23;
            case 349:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r38 = r1[3];
              r37 = {value: null, done: true};
              r37.value = r38;
              return r37;
            case 372:
              handler = 2354;
              if (r3 === r5) { block = 460; continue; }
              r1[3] = r0;
              if (r3 === r4) { block = 393; continue; }
              r1[14] = r5;
              block = 1523; continue;
            case 393:
              handler = 2354;
              r37 = r1[8];
              r1[14] = r10;
              r40 = r37[1];
              r39 = r40.endSession;
              r37 = r39 == r19;
              r38 = void 0;
              if (r37) { block = 433; continue; }
              r37 = r1[8];
              r37 = r37[5];
              r38 = Reflect.apply(r39, r40, [r37]);
            case 433:
              handler = 2354;
              r1[16] = r6;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 460:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 469:
              handler = 2354;
              r1[14] = r5;
              block = 1523; continue;
            case 478:
              handler = 2354;
              if (r3 === r5) { block = 515; continue; }
              if (r3 === r4) { block = 492; continue; }
              r1[14] = r23;
              block = 528; continue;
            case 492:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 515:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 524:
              handler = 2354;
              r1[14] = r23;
            case 528:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r38 = r1[12];
              r37 = {value: null, done: true};
              r37.value = r38;
              return r37;
            case 551:
              handler = 2354;
              if (r3 === r5) { block = 588; continue; }
              if (r3 === r4) { block = 565; continue; }
              r1[14] = r23;
              block = 601; continue;
            case 565:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 588:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 597:
              handler = 2354;
              r1[14] = r23;
            case 601:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r38 = r1[11];
              r37 = {value: null, done: true};
              r37.value = r38;
              return r37;
            case 624:
              handler = 2354;
              if (r3 === r5) { block = 661; continue; }
              if (r3 === r4) { block = 638; continue; }
              r1[14] = r23;
              block = 674; continue;
            case 638:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 661:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 670:
              handler = 2354;
              r1[14] = r23;
            case 674:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r38 = r1[4];
              r37 = {value: null, done: true};
              r37.value = r38;
              return r37;
            case 697:
              handler = 2354;
              if (r3 === r5) { block = 734; continue; }
              if (r3 === r4) { block = 711; continue; }
              r1[14] = r23;
              block = 747; continue;
            case 711:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 734:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 743:
              handler = 2354;
              r1[14] = r23;
            case 747:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r38 = r1[10];
              r37 = {value: null, done: true};
              r37.value = r38;
              return r37;
            case 770:
              handler = 2354;
              if (r3 === r5) { block = 1056; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 989; continue; }
              r37 = r1[8];
              r37 = r37[4];
              r39 = Reflect.apply(r37, r22, []);
              r37 = r1[8];
              r38 = {};
              if (r39) { block = 902; continue; }
              r1[11] = r38;
              H.own(r38, "ok", r18);
              r39 = r37[6];
              H.own(r38, "pieces", r39);
              H.own(r38, "superseded", r14);
              r39 = r1[8];
              r1[14] = r9;
              r42 = r39[1];
              r41 = r42.endSession;
              r39 = r41 == r19;
              r40 = void 0;
              if (r39) { block = 875; continue; }
              r39 = r1[8];
              r39 = r39[5];
              r40 = Reflect.apply(r41, r42, [r39]);
            case 875:
              handler = 2354;
              r1[16] = r7;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r39 = {value: null, done: false};
              r39.value = r40;
              return r39;
            case 902:
              handler = 2354;
              r1[12] = r38;
              H.own(r38, "ok", r14);
              r37 = r37[6];
              H.own(r38, "pieces", r37);
              r37 = r1[8];
              r1[14] = r11;
              r40 = r37[1];
              r39 = r40.endSession;
              r37 = r39 == r19;
              r38 = void 0;
              if (r37) { block = 962; continue; }
              r37 = r1[8];
              r37 = r37[5];
              r38 = Reflect.apply(r39, r40, [r37]);
            case 962:
              handler = 2354;
              r1[16] = r8;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 989:
              handler = 2354;
              r37 = r1[8];
              r1[14] = r31;
              r40 = r37[1];
              r39 = r40.endSession;
              r37 = r39 == r19;
              r38 = void 0;
              if (r37) { block = 1029; continue; }
              r37 = r1[8];
              r37 = r37[5];
              r38 = Reflect.apply(r39, r40, [r37]);
            case 1029:
              handler = 2354;
              r1[16] = r12;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 1056:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 1065:
              handler = 2354;
              if (r3 === r5) { block = 1102; continue; }
              if (r3 === r4) { block = 1079; continue; }
              r1[14] = r23;
              block = 1115; continue;
            case 1079:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 1102:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 1111:
              handler = 2354;
              r1[14] = r23;
            case 1115:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r38 = r1[5];
              r37 = {value: null, done: true};
              r37.value = r38;
              return r37;
            case 1138:
              handler = 2354;
              if (r3 === r5) { block = 1231; continue; }
              r1[5] = r0;
              if (r3 === r4) { block = 1164; continue; }
              r37 = r1[8];
              r37[5] = r0;
              r1[14] = r35;
              block = 1244; continue;
            case 1164:
              handler = 2354;
              r37 = r1[8];
              r1[14] = r32;
              r40 = r37[1];
              r39 = r40.endSession;
              r37 = r39 == r19;
              r38 = void 0;
              if (r37) { block = 1204; continue; }
              r37 = r1[8];
              r37 = r37[5];
              r38 = Reflect.apply(r39, r40, [r37]);
            case 1204:
              handler = 2354;
              r1[16] = r9;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 1231:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 1240:
              handler = 2354;
              r1[14] = r35;
            case 1244:
              handler = 2354;
              r37 = r1[8];
              r37 = r37[4];
              r37 = Reflect.apply(r37, r22, []);
              r42 = r1[8];
              if (r37) { block = 1358; continue; }
              r42[8] = r14;
              r37 = {};
              r1[10] = r37;
              H.own(r37, "ok", r18);
              H.own(r37, "pieces", r23);
              H.own(r37, "superseded", r14);
              r37 = r1[8];
              r1[14] = r20;
              r40 = r37[1];
              r39 = r40.endSession;
              r37 = r39 == r19;
              r38 = void 0;
              if (r37) { block = 1331; continue; }
              r37 = r1[8];
              r37 = r37[5];
              r38 = Reflect.apply(r39, r40, [r37]);
            case 1331:
              handler = 2354;
              r1[16] = r10;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 1358:
              handler = 2354;
              r37 = r1[7];
              r38 = r37[0];
              r37 = r37[1];
              r37 = r37[2];
              r37 = Reflect.apply(r38, r22, [r37]);
              r41 = r37.speakAll;
              r37 = r42[1];
              r47 = r37.transport;
              r46 = r42[0];
              r37 = make37950(r42);
              r45 = Reflect.apply(r37, r22, []);
              r37 = {voice: null, signal: null};
              r43 = r42[1];
              r43 = r43.voice;
              r37.voice = r43;
              r42 = r42[1];
              r42 = r42.signal;
              r37.signal = r42;
              r48 = void 0;
              r44 = r37;
              r38 = Reflect.apply(r41, r48, [r47, r46, r45, r44]);
              r1[16] = r11;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 1477:
              handler = 2354;
              r37 = r1[8];
              r38 = r1[15];
              r36 = r38;
              r1[14] = r5;
              r37[10] = r38;
              r37 = r37[1];
              r37 = r37.cleanWav;
              if (!r37) { block = 1523; continue; }
              r37 = r1[8];
              r38 = r37[7];
              if (r38) { block = 1880; continue; }
            case 1523:
              handler = 2354;
              r38 = r1[8];
              r39 = r38[8];
              if (r39) { block = 1781; continue; }
              r38 = r38[4];
              r38 = Reflect.apply(r38, r22, []);
              if (!r38) { block = 1781; continue; }
              r38 = r1[8];
              r39 = r38[10];
              if (!r39) { block = 1574; continue; }
              r39 = r38[10];
              if (typeof r39 === "object") { block = 1578; continue; }
            case 1574:
              handler = 2354;
              r39 = {};
              block = 1582; continue;
            case 1578:
              handler = 2354;
              r39 = r38[10];
            case 1582:
              handler = 2354;
              r40 = r1[7];
              r38[9] = r39;
              r39 = {};
              r1[6] = r39;
              H.own(r39, "ok", r18);
              r41 = r38[6];
              H.own(r39, "pieces", r41);
              r41 = r40[0];
              r40 = r40[1];
              r40 = r40[4];
              r40 = Reflect.apply(r41, r22, [r40]);
              r41 = r40.readAloudFailureOf;
              r40 = r38[9];
              r40 = r40.code;
              r40 = Reflect.apply(r41, r22, [r40]);
              H.own(r39, "failure", r40);
              r38 = r38[9];
              r38 = r38.piece;
              if (typeof r38 === "number") { block = 1677; continue; }
              r38 = {};
              block = 1704; continue;
            case 1677:
              handler = 2354;
              r41 = r1[8];
              r40 = {failedPiece: null};
              r41 = r41[9];
              r41 = r41.piece;
              r40.failedPiece = r41;
              r38 = r40;
            case 1704:
              handler = 2354;
              r47 = r39;
              r46 = r38;
              r38 = H.spread(r47, r46);
              r38 = r1[8];
              r1[14] = r12;
              r41 = r38[1];
              r40 = r41.endSession;
              r38 = r40 == r19;
              r39 = void 0;
              if (r38) { block = 1754; continue; }
              r38 = r1[8];
              r38 = r38[5];
              r39 = Reflect.apply(r40, r41, [r38]);
            case 1754:
              handler = 2354;
              r1[16] = r13;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1781:
              handler = 2354;
              r39 = r1[8];
              r38 = {};
              r1[13] = r38;
              H.own(r38, "ok", r18);
              r39 = r39[6];
              H.own(r38, "pieces", r39);
              H.own(r38, "superseded", r14);
              r38 = r1[8];
              r1[14] = r29;
              r41 = r38[1];
              r40 = r41.endSession;
              r38 = r40 == r19;
              r39 = void 0;
              if (r38) { block = 1853; continue; }
              r38 = r1[8];
              r38 = r38[5];
              r39 = Reflect.apply(r40, r41, [r38]);
            case 1853:
              handler = 2354;
              r1[16] = r15;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1880:
              handler = 2354;
              r1[14] = r30;
              r39 = r37[1];
              r38 = r39.cleanWav;
              r37 = r37[7];
              r38 = Reflect.apply(r38, r39, [r37]);
              r1[16] = r16;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 1930:
              handler = 2354;
              r1[14] = r23;
              block = 2316; continue;
            case 1939:
              handler = 2354;
              r37 = r1[15];
              r36 = r37;
              r1[9] = r37;
              r37 = r1[8];
              r1[14] = r4;
              r40 = r37[1];
              r39 = r40.endSession;
              r37 = r39 == r19;
              r38 = void 0;
              if (r37) { block = 1990; continue; }
              r37 = r1[8];
              r37 = r37[5];
              r38 = Reflect.apply(r39, r40, [r37]);
            case 1990:
              handler = 2354;
              r1[16] = r17;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 2017:
              handler = 2354;
              if (r3 === r5) { block = 2153; continue; }
              if (r3 === r4) { block = 2134; continue; }
              r37 = r1[8];
              r39 = r1[7];
              r38 = r39[3];
              r38 = H.inc(r38);
              r39[3] = r38;
              r37[3] = r38;
              r38 = r37[3];
              r39[4] = r38;
              r38 = make37949(r37);
              r37[4] = r38;
              r37[6] = r23;
              r37[7] = r19;
              r37[8] = r18;
              r1[14] = r33;
              r39 = r37[1];
              r37 = r39.beginSession;
              r40 = r37 == r19;
              r38 = void 0;
              if (r40) { block = 2107; continue; }
              r38 = Reflect.apply(r37, r39, []);
            case 2107:
              handler = 2354;
              r1[16] = r20;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: null, done: false};
              r37.value = r38;
              return r37;
            case 2134:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 2153:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 2162:
              handler = 2354;
              if (r3 === r5) { block = 2295; continue; }
              if (r3 === r4) { block = 2276; continue; }
              r1[7] = r21;
              r37 = H.scope(r21);
              r1[8] = r37;
              r37[2] = r22;
              r38 = r1[0];
              r37[0] = r38;
              r38 = r1[1];
              r37[1] = r38;
              r38 = r1[2];
              if (!(r38 === r22)) { block = 2221; continue; }
              r38 = make37948(r22);
            case 2221:
              handler = 2354;
              r37[2] = r38;
              r37[3] = r22;
              r37[4] = r22;
              r37[5] = r22;
              r37[6] = r22;
              r37[7] = r22;
              r37[8] = r22;
              r37[9] = r22;
              r1[16] = r5;
              r2 = r5;
              r1[17] = r5;
              handler = -1;
              r37 = {value: void 0, done: false};
              return r37;
            case 2276:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 2295:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 2304:
              handler = 2354;
              if (r3 === r5) { block = 2345; continue; }
              if (r3 === r4) { block = 2322; continue; }
              r1[14] = r23;
            case 2316:
              handler = 2354;
              r37 = r1[9];
              throw r37;
            case 2322:
              handler = 2354;
              r1[14] = r23;
              r2 = r35;
              r1[17] = r35;
              handler = -1;
              r37 = {value: null, done: true};
              r37.value = r0;
              return r37;
            case 2345:
              handler = 2354;
              r2 = r35;
              r1[17] = r35;
              throw r0;
            case 2354:
              handler = -1;
              r37 = caught;
              r36 = r37;
              r1[15] = r37;
              r37 = r1[14];
              switch (r37) {
                case 0: block = 2493; break;
                case 1: block = 2484; break;
                case 2: block = 2475; break;
                case 3: block = 2466; break;
                case 4: block = 2457; break;
                case 5: block = 2448; break;
                case 6: block = 2439; break;
                case 7: block = 2430; break;
                case 8: block = 2421; break;
                case 9: block = 2412; break;
                case 10: block = 2403; break;
                case 11: block = 2394; break;
                case 12: block = 2385; break;
                default: block = 2505;
              }
              continue;
            case 2385:
              handler = -1;
              r1[16] = r24;
              block = 124; continue;
            case 2394:
              handler = -1;
              r1[16] = r25;
              block = 124; continue;
            case 2403:
              handler = -1;
              r1[16] = r26;
              block = 124; continue;
            case 2412:
              handler = -1;
              r1[16] = r27;
              block = 124; continue;
            case 2421:
              handler = -1;
              r1[16] = r28;
              block = 124; continue;
            case 2430:
              handler = -1;
              r1[16] = r29;
              block = 124; continue;
            case 2439:
              handler = -1;
              r1[16] = r30;
              block = 124; continue;
            case 2448:
              handler = -1;
              r1[16] = r31;
              block = 124; continue;
            case 2457:
              handler = -1;
              r1[16] = r32;
              block = 124; continue;
            case 2466:
              handler = -1;
              r1[16] = r33;
              block = 124; continue;
            case 2475:
              handler = -1;
              r1[16] = r35;
              block = 124; continue;
            case 2484:
              handler = -1;
              r1[16] = r4;
              block = 124; continue;
            case 2493:
              handler = -1;
              r2 = r35;
              r1[17] = r35;
              r37 = r36;
              throw r37;
            case 2505:
              handler = -1;
              r1[16] = r34;
              block = 124; continue;
            case 2514:
              handler = -1;
              if (r3 === r5) { block = 2546; continue; }
              if (r3 === r4) { block = 2534; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2534:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2546:
              handler = -1;
              throw r0;
            case 2548:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[17] = r0;
              r47 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r47);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37948 · stamp
  function make37948(env) {
    return H.capture(function stamp() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value2 = Reflect.apply(get_random, global_Math, []);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "-", value2]);
    }, env);
  }

  // F37949 · current
  function make37949(env) {
    return H.capture(function current() {
      const value = env[3];
      const get_p = env.p;
      const value2 = get_p[4];
      return value === value2;
    }, env);
  }

  // F37950
  function make37950(env) {
    return H.capture(function fn37950() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38779(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38780(scope);
    }, env);
  }

  // F38779
  function make38779(env) {
    return H.capture(function fn38779(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make39153(scope));
    }, env);
  }

  // F38780
  function make38780(env) {
    return H.capture(function fn38780(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F39153 · ?anon_0_
  function make39153(env) {
    return H.capture(function fn39153(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 885; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r18 = 0;
              r17 = void 0;
              r16 = globalThis;
              r15 = "-";
              r14 = "read-aloud-";
              r5 = 1;
              r13 = true;
              r12 = "superseded";
              r11 = env.p;
              r10 = r11.p;
              r9 = 4;
              r8 = null;
              if (r6 === r7) { block = 851; continue; }
            case 76:
              handler = 823;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[2];
              if (r18 === r6) { block = 592; continue; }
              if (r5 === r6) { block = 415; continue; }
              if (r4 === r6) { block = 167; continue; }
              if (r7 === r6) { block = 158; continue; }
              if (r3 === r5) { block = 149; continue; }
              if (r3 === r4) { block = 126; continue; }
              r1[3] = r18;
              block = 306; continue;
            case 126:
              handler = 823;
              r1[3] = r18;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 149:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 158:
              handler = 823;
              r1[3] = r18;
              block = 306; continue;
            case 167:
              handler = 823;
              if (r3 === r5) { block = 406; continue; }
              if (r3 === r4) { block = 387; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[4];
              r19 = Reflect.apply(r6, r17, []);
              r6 = r1[1];
              r6 = r6.p;
              if (r19) { block = 266; continue; }
              r6[8] = r13;
              r22 = H.globalValue("Object");
              r21 = r22.assign;
              r19 = H.globalValue("Error");
              r23 = void 0;
              r27 = r23;
              r26 = r12;
              r19 = Reflect.construct(r19, [r26]);
              r20 = {code: "superseded"};
              r19 = H.isObject(r19) ? r19 : r23;
              r19 = Reflect.apply(r21, r22, [r19, r20]);
              throw r19;
            case 266:
              handler = 823;
              r19 = r6[6];
              r19 = r19 + r5;
              r6[6] = r19;
              r6 = r6[1];
              r6 = r6.cleanWav;
              if (!r6) { block = 306; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r19 = r6[7];
              if (r19) { block = 337; continue; }
            case 306:
              handler = 823;
              r19 = r1[1];
              r19 = r19.p;
              r19[7] = r8;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 337:
              handler = 823;
              r1[3] = r5;
              r20 = r6[1];
              r19 = r20.cleanWav;
              r6 = r6[7];
              r19 = Reflect.apply(r19, r20, [r6]);
              r1[2] = r9;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 387:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 406:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 415:
              handler = 823;
              if (r3 === r5) { block = 583; continue; }
              if (r3 === r4) { block = 564; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6[7] = r0;
              r6 = r6[4];
              r19 = Reflect.apply(r6, r17, []);
              r6 = r1[1];
              r6 = r6.p;
              if (r19) { block = 518; continue; }
              r6[8] = r13;
              r22 = H.globalValue("Object");
              r21 = r22.assign;
              r19 = H.globalValue("Error");
              r23 = void 0;
              r27 = r23;
              r26 = r12;
              r19 = Reflect.construct(r19, [r26]);
              r20 = {code: "superseded"};
              r19 = H.isObject(r19) ? r19 : r23;
              r19 = Reflect.apply(r21, r22, [r19, r20]);
              throw r19;
            case 518:
              handler = 823;
              r20 = r6[1];
              r19 = r20.playWav;
              r6 = r6[7];
              r19 = Reflect.apply(r19, r20, [r6]);
              r1[2] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 564:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 583:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 592:
              handler = 823;
              if (r3 === r5) { block = 814; continue; }
              if (r3 === r4) { block = 795; continue; }
              r1[1] = r11;
              r6 = r1[0];
              r19 = r10[4];
              r19 = Reflect.apply(r19, r17, []);
              if (r19) { block = 683; continue; }
              r10[8] = r13;
              r22 = H.globalValue("Object");
              r21 = r22.assign;
              r19 = H.globalValue("Error");
              r23 = void 0;
              r27 = r23;
              r26 = r12;
              r19 = Reflect.construct(r19, [r26]);
              r20 = {code: "superseded"};
              r19 = H.isObject(r19) ? r19 : r23;
              r19 = Reflect.apply(r21, r22, [r19, r20]);
              throw r19;
            case 683:
              handler = 823;
              r19 = r10[2];
              r21 = Reflect.apply(r19, r17, []);
              r20 = r6.index;
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r21 = Reflect.apply(r19, r14, [r21, r15, r20]);
              r20 = r10[1];
              r19 = r20.writeWav;
              r22 = r11.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.bytesToBase64;
              r6 = r6.wav;
              r6 = Reflect.apply(r22, r17, [r6]);
              r19 = Reflect.apply(r19, r20, [r21, r6]);
              r1[2] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r19;
              return r6;
            case 795:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 814:
              handler = 823;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 823:
              handler = -1;
              r6 = caught;
              r19 = r1[3];
              if (r18 === r19) { block = 842; continue; }
              r1[2] = r7;
              block = 76; continue;
            case 842:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 851:
              handler = -1;
              if (r3 === r5) { block = 883; continue; }
              if (r3 === r4) { block = 871; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 871:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 883:
              handler = -1;
              throw r0;
            case 885:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2939(void 0);
};

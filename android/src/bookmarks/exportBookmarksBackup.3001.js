// Metro 3001 · exportBookmarksBackup
module.exports = function(H) {
  // F3002
  function make3002(env) {
    return H.capture(function module3001(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make19146(scope);
      scope[7] = make19147(scope);
      scope[8] = make19148(scope);
      scope[9] = make19149(scope);
      scope[10] = make19150(scope);
      scope[11] = make19152(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.exportBookmarksBackup = make19145(scope);
      exports.restoreBookmarksBackup = make19151(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "bookmarks.json";
      scope[5] = "dsh-bookmarks";
      return void 0;
    }, env);
  }

  // F19145 · exportBookmarksBackup
  function make19145(env) {
    return H.capture(function exportBookmarksBackup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F19146 · _exportBookmarksBackup
  function make19146(env) {
    return H.capture(function _exportBookmarksBackup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30243(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F19147 · zipEntryCount
  function make19147(env) {
    return H.capture(function zipEntryCount(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F19148 · _zipEntryCount
  function make19148(env) {
    return H.capture(function _zipEntryCount() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30244(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F19149 · extractBackup
  function make19149(env) {
    return H.capture(function extractBackup(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F19150 · _extractBackup
  function make19150(env) {
    return H.capture(function _extractBackup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30245(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F19151 · restoreBookmarksBackup
  function make19151(env) {
    return H.capture(function restoreBookmarksBackup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F19152 · _restoreBookmarksBackup
  function make19152(env) {
    return H.capture(function _restoreBookmarksBackup() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make30246(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F30243
  function make30243(env) {
    return H.capture(function fn30243(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[17] = 0;
      scope[18] = 0;
      scope[15] = 0;
      const value3 = H.generator(make35768(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F30244
  function make30244(env) {
    return H.capture(function fn30244(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make35769(scope));
    }, env);
  }

  // F30245
  function make30245(env) {
    return H.capture(function fn30245(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[20] = 0;
      scope[21] = 0;
      scope[18] = 0;
      return H.generator(make35770(scope));
    }, env);
  }

  // F30246
  function make30246(env) {
    return H.capture(function fn30246(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[18] = 0;
      scope[19] = 0;
      scope[16] = 0;
      const value2 = H.generator(make35771(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F35768 · ?anon_0_
  function make35768(env) {
    return H.capture(function fn35768(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[18];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 3082; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r44 = r2;
              r7 = 3;
              r43 = 5;
              r42 = 9;
              r41 = 11;
              r40 = 13;
              r5 = 1;
              r39 = 0;
              r38 = void 0;
              r37 = env.p;
              r36 = globalThis;
              r35 = "/export-";
              r34 = "";
              r33 = null;
              r32 = "Bookmark storage unavailable";
              r31 = "ready";
              r30 = 10;
              r29 = ".zip";
              r28 = "dsh-bookmarks-";
              r27 = "/";
              r26 = false;
              r25 = "base64";
              r24 = 4;
              r23 = true;
              r22 = 7;
              r21 = 6;
              r20 = 16;
              r19 = 15;
              r18 = 8;
              r17 = 12;
              r16 = "iterator.next() did not return an object";
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = 14;
              r12 = "Incomplete bookmark backup";
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r44 === r7) { block = 3048; continue; }
            case 177:
              handler = 2974;
              r2 = r4;
              r1[18] = r4;
              r44 = r1[17];
              switch (r44) {
                case 0: block = 2742; break;
                case 1: block = 2648; break;
                case 2: block = 2332; break;
                case 3: block = 2112; break;
                case 4: block = 1755; break;
                case 5: block = 1676; break;
                case 6: block = 1500; break;
                case 7: block = 853; break;
                case 8: block = 813; break;
                case 9: block = 793; break;
                case 10: block = 675; break;
                case 11: block = 655; break;
                case 12: block = 453; break;
                case 13: block = 338; break;
                case 14: block = 245; break;
                case 15: block = 206; break;
                default: block = 2928;
              }
              continue;
            case 206:
              handler = 2974;
              if (r3 === r5) { block = 236; continue; }
              if (!(r3 === r4)) { block = 1581; continue; }
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 236:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 245:
              handler = 2974;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 306; continue; }
              r44 = r1[13];
              r44[9] = r23;
              r45 = {path: null, fileName: null};
              r46 = r44[6];
              r45.path = r46;
              r44 = r44[5];
              r45.fileName = r44;
              r1[15] = r39;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r45;
              return r44;
            case 306:
              handler = 2974;
              r1[15] = r39;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 329:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 338:
              handler = 2974;
              r54 = r1[12];
              r46 = r1[16];
              r6 = r46;
              r1[15] = r7;
              r53 = r8;
              r45 = H.method(r54, r53);
              if (r45 === r38) { block = 413; continue; }
              r44 = r1[12];
              r44 = Reflect.apply(r45, r44, [r46]);
              r54 = r44;
              r53 = r9;
              r45 = H.verify(r54, r53);
              r45 = r44.done;
              if (r45) { block = 404; continue; }
              r1[17] = r17;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              return r44;
            case 404:
              handler = 2974;
              r1[10] = r44;
              block = 1187; continue;
            case 413:
              handler = 2974;
              r54 = r1[12];
              r53 = r10;
              r45 = H.method(r54, r53);
              if (r45 === r38) { block = 443; continue; }
              r44 = r1[12];
              r54 = Reflect.apply(r45, r44, []);
              r53 = r11;
              r44 = H.verify(r54, r53);
            case 443:
              handler = 2974;
              r54 = "yield* delegate must have a .throw() method";
              r44 = H.invalid(r54);
            case 453:
              handler = 2974;
              r1[15] = r24;
              if (r3 === r5) { block = 646; continue; }
              r1[9] = r0;
              if (r3 === r4) { block = 484; continue; }
              r1[15] = r7;
              r47 = r0;
              block = 1139; continue;
            case 484:
              handler = 2974;
              r1[9] = r0;
              r1[15] = r7;
              r54 = r1[12];
              r53 = r10;
              r46 = H.method(r54, r53);
              if (r46 === r38) { block = 601; continue; }
              r45 = r1[12];
              r44 = r1[9];
              r44 = Reflect.apply(r46, r45, [r44]);
              r54 = r44;
              r53 = r11;
              r45 = H.verify(r54, r53);
              r45 = r44.done;
              if (r45) { block = 551; continue; }
              r1[17] = r17;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              return r44;
            case 551:
              handler = 2974;
              r45 = r44.value;
              r1[15] = r4;
              r44 = r1[7];
              H.close(r44, false);
              r1[15] = r5;
              r44 = r1[4];
              H.close(r44, false);
              r1[15] = r39;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r45;
              return r44;
            case 601:
              handler = 2974;
              r1[15] = r4;
              r44 = r1[7];
              H.close(r44, false);
              r1[15] = r5;
              r44 = r1[4];
              H.close(r44, false);
              r1[15] = r39;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 646:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 655:
              handler = 2974;
              r44 = r1[16];
              r6 = r44;
              r1[15] = r4;
              r45 = r1[7];
              H.close(r45, true);
              throw r44;
            case 675:
              handler = 2974;
              if (r3 === r5) { block = 784; continue; }
              if (r3 === r4) { block = 761; continue; }
              r44 = r1[13];
              r45 = r44[10];
              if (r45) { block = 720; continue; }
              r45 = H.globalValue("Error");
              r46 = void 0;
              r55 = r46;
              r54 = r12;
              r45 = Reflect.construct(r45, [r54]);
              r45 = H.isObject(r45) ? r45 : r46;
              throw r45;
            case 720:
              handler = 2974;
              r45 = r44[7];
              r44 = r45.close;
              r45 = Reflect.apply(r44, r45, []);
              r1[17] = r13;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 761:
              handler = 2974;
              r1[15] = r39;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 784:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 793:
              handler = 2974;
              r44 = r1[16];
              r6 = r44;
              r1[15] = r5;
              r45 = r1[4];
              H.close(r45, true);
              throw r44;
            case 813:
              handler = 2974;
              if (r3 === r5) { block = 844; continue; }
              if (!(r3 === r4)) { block = 881; continue; }
              r1[15] = r39;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 844:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 853:
              handler = 2974;
              if (r3 === r5) { block = 1491; continue; }
              if (r3 === r4) { block = 1468; continue; }
              r44 = r1[13];
              r45 = r44[2];
              if (r45) { block = 1311; continue; }
            case 881:
              handler = 2974;
              r45 = r1[13];
              r46 = H.globalValue("Set");
              r48 = void 0;
              r55 = r48;
              r46 = Reflect.construct(r46, []);
              r46 = H.isObject(r46) ? r46 : r48;
              r45[14] = r46;
              r45[15] = r39;
              r49 = r45[3];
              r48 = r49.reduce;
              r46 = make38011(r38);
              r46 = Reflect.apply(r48, r49, [r46, r39]);
              r45[16] = r46;
              r45 = r45[3];
              r1[5] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[5] = r46;
              r1[4] = r45;
            case 961:
              handler = 2974;
              r46 = r1[5];
              r45 = r1[4];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[4] = r45;
              if (r45 === r38) { block = 1222; continue; }
              r45 = r1[13];
              r1[15] = r4;
              r45[17] = r46;
              r46 = make38012(r45);
              r45[18] = r46;
              r45 = r45[17];
              r45 = r45.assets;
              r1[6] = r45;
              if (!(r45 == r33)) { block = 1031; continue; }
              r45 = [];
              r1[6] = r45;
            case 1031:
              handler = 2974;
              r45 = r1[6];
              r1[8] = r45;
              r46 = r45;
              r45 = H.begin(r46);
              r1[8] = r46;
              r1[7] = r45;
            case 1053:
              handler = 2974;
              r46 = r1[8];
              r45 = r1[7];
              step = H.next(r45); if (step) { r46 = step.value; } else { r45 = r46 = void 0; };
              r1[7] = r45;
              if (r45 === r38) { block = 1213; continue; }
              r45 = r1[13];
              r1[15] = r7;
              r45[19] = r46;
              r45 = r45[18];
              r46 = Reflect.apply(r45, r38, []);
              r45 = r15.iterator;
              r45 = r46[r45];
              r45 = Reflect.apply(r45, r46, []);
              r1[12] = r45;
              r54 = r45;
              r53 = r14;
              r46 = H.verify(r54, r53);
              r45 = r45.next;
              r1[11] = r45;
              r1[9] = r38;
              r47 = void 0;
            case 1139:
              handler = 2974;
              r46 = r1[11];
              r45 = r1[12];
              r45 = Reflect.apply(r46, r45, [r47]);
              r54 = r45;
              r53 = r16;
              r46 = H.verify(r54, r53);
              r1[10] = r45;
              r46 = r45.done;
              if (r46) { block = 1187; continue; }
              r1[17] = r17;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              return r45;
            case 1187:
              handler = 2974;
              r45 = r1[10];
              r45 = r45.value;
              r1[15] = r4;
              if (r45) { block = 1208; continue; }
              block = 1053; continue;
            case 1208:
              handler = 2974;
              block = 1053; continue;
            case 1213:
              handler = 2974;
              r1[15] = r5;
              block = 961; continue;
            case 1222:
              handler = 2974;
              r45 = r1[13];
              r46 = r1[14];
              r47 = r46[0];
              r46 = r46[1];
              r46 = r46[4];
              r46 = Reflect.apply(r47, r38, [r46]);
              r47 = r46.bookmarkAbort;
              r46 = r45[1];
              r46 = r46.signal;
              r46 = Reflect.apply(r47, r38, [r46]);
              r47 = r45[11];
              r46 = r47.end;
              r46 = Reflect.apply(r46, r47, []);
              r46 = r45[8];
              r1[17] = r30;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r45 = {value: null, done: false};
              r45.value = r46;
              return r45;
            case 1311:
              handler = 2974;
              r45 = r1[14];
              r47 = r45[0];
              r46 = r45[1];
              r46 = r46[5];
              r46 = Reflect.apply(r47, r38, [r46]);
              r48 = r46.ZipPassThrough;
              r46 = r44[2];
              r54 = r46.fileName;
              r47 = void 0;
              r55 = r47;
              r46 = Reflect.construct(r48, [r54]);
              r46 = H.isObject(r46) ? r46 : r47;
              r44[13] = r46;
              r48 = r44[11];
              r47 = r48.add;
              r46 = r44[13];
              r46 = Reflect.apply(r47, r48, [r46]);
              r47 = r44[13];
              r46 = r47.push;
              r48 = r45[0];
              r45 = r45[1];
              r45 = r45[5];
              r45 = Reflect.apply(r48, r38, [r45]);
              r48 = r45.strToU8;
              r45 = r44[2];
              r45 = r45.text;
              r45 = Reflect.apply(r48, r38, [r45]);
              r45 = Reflect.apply(r46, r47, [r45, r23]);
              r45 = r44[8];
              r1[17] = r18;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1468:
              handler = 2974;
              r1[15] = r39;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 1491:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1500:
              handler = 2974;
              if (r3 === r5) { block = 1667; continue; }
              if (r3 === r4) { block = 1648; continue; }
              r44 = r1[13];
              r45 = r44[9];
              if (r45) { block = 1581; continue; }
              r45 = r44[7];
              r44 = r45.close;
              r46 = Reflect.apply(r44, r45, []);
              r45 = r46.catch;
              r44 = make38014(r38);
              r45 = Reflect.apply(r45, r46, [r44]);
              r1[17] = r19;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1581:
              handler = 2974;
              r44 = r1[13];
              r45 = r1[14];
              r46 = r45[0];
              r45 = r45[1];
              r45 = r45[4];
              r45 = Reflect.apply(r46, r38, [r45]);
              r45 = r45.discardBookmarkFiles;
              r44 = r44[4];
              r45 = Reflect.apply(r45, r38, [r44]);
              r1[17] = r20;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1648:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 1667:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 1676:
              handler = 2974;
              r44 = r1[13];
              r45 = r1[16];
              r6 = r45;
              r1[15] = r39;
              r44[20] = r45;
              r46 = r44[11];
              r45 = r46.terminate;
              r45 = Reflect.apply(r45, r46, []);
              r46 = r44[8];
              r45 = r46.catch;
              r44 = make38013(r38);
              r45 = Reflect.apply(r45, r46, [r44]);
              r1[17] = r21;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 1755:
              handler = 2974;
              if (r3 === r5) { block = 2103; continue; }
              if (r3 === r4) { block = 2084; continue; }
              r45 = r1[13];
              r44 = r1[14];
              r45[7] = r0;
              r47 = H.globalValue("Promise");
              r46 = r47.resolve;
              r46 = Reflect.apply(r46, r47, []);
              r45[8] = r46;
              r45[9] = r26;
              r45[10] = r26;
              r46 = r44[0];
              r44 = r44[1];
              r44 = r44[5];
              r44 = Reflect.apply(r46, r38, [r44]);
              r47 = r44.Zip;
              r46 = void 0;
              r54 = make38010(r45);
              r55 = r46;
              r44 = Reflect.construct(r47, [r54]);
              r44 = H.isObject(r44) ? r44 : r46;
              r45[11] = r44;
              r44 = r1[13];
              r51 = r1[14];
              r1[15] = r5;
              r46 = r51[0];
              r45 = r51[1];
              r45 = r45[4];
              r45 = Reflect.apply(r46, r38, [r45]);
              r46 = r45.bookmarkAbort;
              r45 = r44[1];
              r45 = r45.signal;
              r45 = Reflect.apply(r46, r38, [r45]);
              r46 = r51[0];
              r45 = r51[1];
              r45 = r45[5];
              r45 = Reflect.apply(r46, r38, [r45]);
              r47 = r45.ZipPassThrough;
              r54 = r51[4];
              r46 = void 0;
              r55 = r46;
              r45 = Reflect.construct(r47, [r54]);
              r45 = H.isObject(r45) ? r45 : r46;
              r44[12] = r45;
              r47 = r44[11];
              r46 = r47.add;
              r45 = r44[12];
              r45 = Reflect.apply(r46, r47, [r45]);
              r47 = r44[12];
              r46 = r47.push;
              r48 = r51[0];
              r45 = r51[1];
              r45 = r45[5];
              r45 = Reflect.apply(r48, r38, [r45]);
              r48 = r45.strToU8;
              r50 = H.globalValue("JSON");
              r49 = r50.stringify;
              r45 = {format: null, version: 1, entries: null};
              r51 = r51[5];
              r45.format = r51;
              r51 = r44[3];
              r45.entries = r51;
              r45 = Reflect.apply(r49, r50, [r45]);
              r45 = Reflect.apply(r48, r38, [r45]);
              r45 = Reflect.apply(r46, r47, [r45, r23]);
              r45 = r44[8];
              r1[17] = r22;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2084:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2103:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2112:
              handler = 2974;
              if (r3 === r5) { block = 2323; continue; }
              if (r3 === r4) { block = 2304; continue; }
              r44 = r1[13];
              r45 = r1[14];
              r46 = H.globalValue("Date");
              r47 = void 0;
              r55 = r47;
              r46 = Reflect.construct(r46, []);
              r47 = H.isObject(r46) ? r46 : r47;
              r46 = r47.toISOString;
              r47 = Reflect.apply(r46, r47, []);
              r46 = r47.slice;
              r47 = Reflect.apply(r46, r47, [r39, r30]);
              r46 = H.globalValue("HermesInternal");
              r46 = r46.concat;
              r46 = Reflect.apply(r46, r28, [r47, r29]);
              r44[5] = r46;
              r48 = r44[4];
              r47 = r44[5];
              r46 = H.globalValue("HermesInternal");
              r46 = r46.concat;
              r46 = Reflect.apply(r46, r34, [r48, r27, r47]);
              r44[6] = r46;
              r45 = r45[3];
              r45 = r45.default;
              r47 = r45.fs;
              r46 = r47.writeStream;
              r45 = r44[6];
              r46 = Reflect.apply(r46, r47, [r45, r25, r26]);
              r45 = r46.catch;
              r44 = make38009(r44);
              r44 = Reflect.apply(r44, r38, []);
              r45 = Reflect.apply(r45, r46, [r44]);
              r1[17] = r24;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2304:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2323:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2332:
              handler = 2974;
              if (r3 === r5) { block = 2639; continue; }
              if (r3 === r4) { block = 2620; continue; }
              r44 = r1[13];
              r44 = r44[0];
              if (r44) { block = 2418; continue; }
              r44 = r1[14];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[3];
              r44 = Reflect.apply(r45, r38, [r44]);
              r44 = r44.bookmarksLoadState;
              r44 = Reflect.apply(r44, r38, []);
              if (r44 === r31) { block = 2418; continue; }
              r44 = H.globalValue("Error");
              r45 = void 0;
              r55 = r45;
              r54 = r32;
              r44 = Reflect.construct(r44, [r54]);
              r44 = H.isObject(r44) ? r44 : r45;
              throw r44;
            case 2418:
              handler = 2974;
              r44 = r1[13];
              r44 = r44[0];
              r1[3] = r44;
              if (!(r44 == r33)) { block = 2469; continue; }
              r44 = r1[14];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[3];
              r44 = Reflect.apply(r45, r38, [r44]);
              r44 = r44.getBookmarks;
              r44 = Reflect.apply(r44, r38, []);
              r1[3] = r44;
            case 2469:
              handler = 2974;
              r44 = r1[13];
              r45 = r1[14];
              r46 = r1[3];
              r44[3] = r46;
              r47 = r45[0];
              r46 = r45[1];
              r46 = r46[4];
              r46 = Reflect.apply(r47, r38, [r46]);
              r46 = r46.bookmarkTemporaryDirectory;
              r48 = Reflect.apply(r46, r38, []);
              r47 = r45[0];
              r46 = r45[1];
              r46 = r46[4];
              r46 = Reflect.apply(r47, r38, [r46]);
              r46 = r46.bookmarkOperationId;
              r47 = Reflect.apply(r46, r38, []);
              r46 = H.globalValue("HermesInternal");
              r46 = r46.concat;
              r46 = Reflect.apply(r46, r34, [r48, r35, r47]);
              r44[4] = r46;
              r46 = r45[0];
              r45 = r45[1];
              r45 = r45[4];
              r45 = Reflect.apply(r46, r38, [r45]);
              r45 = r45.ensureBookmarkDirectory;
              r44 = r44[4];
              r45 = Reflect.apply(r45, r38, [r44]);
              r1[17] = r7;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2620:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2639:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2648:
              handler = 2974;
              if (r3 === r5) { block = 2733; continue; }
              if (r3 === r4) { block = 2714; continue; }
              r44 = r1[14];
              r45 = r44[0];
              r44 = r44[1];
              r44 = r44[3];
              r44 = Reflect.apply(r45, r38, [r44]);
              r44 = r44.ensureBookmarksLoaded;
              r45 = Reflect.apply(r44, r38, []);
              r1[17] = r4;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: null, done: false};
              r44.value = r45;
              return r44;
            case 2714:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2733:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2742:
              handler = 2974;
              if (r3 === r5) { block = 2919; continue; }
              if (r3 === r4) { block = 2900; continue; }
              r1[14] = r37;
              r44 = H.scope(r37);
              r1[13] = r44;
              r44[1] = r38;
              r44[2] = r38;
              r45 = r1[0];
              r44[0] = r45;
              r45 = r1[1];
              if (!(r45 === r38)) { block = 2797; continue; }
              r45 = {};
            case 2797:
              handler = 2974;
              r44[1] = r45;
              r45 = r1[2];
              r44[2] = r45;
              r44[3] = r38;
              r44[4] = r38;
              r44[5] = r38;
              r44[6] = r38;
              r44[7] = r38;
              r44[8] = r38;
              r44[9] = r38;
              r44[10] = r38;
              r44[11] = r38;
              r44[12] = r38;
              r44[13] = r38;
              r44[14] = r38;
              r44[15] = r38;
              r44[16] = r38;
              r44[17] = r38;
              r44[18] = r38;
              r44[19] = r38;
              r1[17] = r5;
              r2 = r5;
              r1[18] = r5;
              handler = -1;
              r44 = {value: void 0, done: false};
              return r44;
            case 2900:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2919:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2928:
              handler = 2974;
              if (r3 === r5) { block = 2965; continue; }
              if (r3 === r4) { block = 2946; continue; }
              r44 = r1[13];
              r44 = r44[20];
              throw r44;
            case 2946:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              handler = -1;
              r44 = {value: null, done: true};
              r44.value = r0;
              return r44;
            case 2965:
              handler = 2974;
              r2 = r7;
              r1[18] = r7;
              throw r0;
            case 2974:
              handler = -1;
              r44 = caught;
              r6 = r44;
              r1[16] = r44;
              r44 = r1[15];
              if (r39 === r44) { block = 3039; continue; }
              if (r5 === r44) { block = 3030; continue; }
              if (r4 === r44) { block = 3021; continue; }
              if (r7 === r44) { block = 3012; continue; }
              r1[17] = r40;
              block = 177; continue;
            case 3012:
              handler = -1;
              r1[17] = r41;
              block = 177; continue;
            case 3021:
              handler = -1;
              r1[17] = r42;
              block = 177; continue;
            case 3030:
              handler = -1;
              r1[17] = r43;
              block = 177; continue;
            case 3039:
              handler = -1;
              r2 = r7;
              r1[18] = r7;
              throw r6;
            case 3048:
              handler = -1;
              if (r3 === r5) { block = 3080; continue; }
              if (r3 === r4) { block = 3068; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3068:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3080:
              handler = -1;
              throw r0;
            case 3082:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[18] = r0;
              r54 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r54);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35769 · ?anon_0_
  function make35769(env) {
    return H.capture(function fn35769(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1178; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1141; continue; }
              handler = 1130;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r15 = 0;
              if (r15 === r7) { block = 962; continue; }
              r5 = 1;
              if (r5 === r7) { block = 704; continue; }
              if (r4 === r7) { block = 567; continue; }
              if (r3 === r5) { block = 558; continue; }
              if (r3 === r4) { block = 539; continue; }
              r8 = r1[2];
              r7 = r1[5];
              r11 = void 0;
              r8 = Reflect.apply(r8, r11, [r0]);
              r7[4] = r8;
              r8 = make38015(r7);
              r7[5] = r8;
              r8 = make38016(r7);
              r7[6] = r8;
              r8 = r7[4];
              r8 = r8.length;
              r10 = 22;
              r8 = r8 - r10;
              r7[7] = r8;
              r7 = r7[7];
              r9 = 20;
              r8 = 101010256;
              if (!(r7 >= r15)) { block = 508; continue; }
            case 167:
              handler = 1130;
              r7 = r1[5];
              r12 = r7[6];
              r7 = r7[7];
              r7 = Reflect.apply(r12, r11, [r7]);
              if (!(r7 === r8)) { block = 481; continue; }
              r12 = r1[5];
              r7 = r12[7];
              r14 = r12[5];
              r13 = r12[7];
              r13 = r13 + r9;
              r13 = Reflect.apply(r14, r11, [r13]);
              r12 = r12[4];
              r12 = r12.length;
              r7 = r7 + r10;
              r7 = r7 + r13;
              if (!(r7 === r12)) { block = 481; continue; }
              r7 = r1[5];
              r12 = r7[5];
              r13 = r7[7];
              r7 = 4;
              r7 = r13 + r7;
              r7 = Reflect.apply(r12, r11, [r7]);
              if (!(r7 === r15)) { block = 450; continue; }
              r7 = r1[5];
              r12 = r7[5];
              r13 = r7[7];
              r7 = 6;
              r7 = r13 + r7;
              r7 = Reflect.apply(r12, r11, [r7]);
              if (!(r7 === r15)) { block = 450; continue; }
              r7 = r1[5];
              r13 = r7[5];
              r14 = r7[7];
              r12 = 8;
              r12 = r14 + r12;
              r12 = Reflect.apply(r13, r11, [r12]);
              r14 = r7[5];
              r7 = r7[7];
              r13 = 10;
              r7 = r7 + r13;
              r7 = Reflect.apply(r14, r11, [r7]);
              if (!(r12 === r7)) { block = 450; continue; }
              r12 = r1[5];
              r14 = r12[6];
              r16 = r12[7];
              r7 = 12;
              r7 = r16 + r7;
              r14 = Reflect.apply(r14, r11, [r7]);
              r16 = r12[6];
              r17 = r12[7];
              r7 = 16;
              r7 = r17 + r7;
              r7 = Reflect.apply(r16, r11, [r7]);
              r12 = r12[2];
              r12 = r12 - r10;
              r7 = r14 + r7;
              if (r7 > r12) { block = 450; continue; }
              r7 = r1[5];
              r12 = r7[5];
              r7 = r7[7];
              r7 = r7 + r13;
              r12 = Reflect.apply(r12, r11, [r7]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r12;
              return r7;
            case 450:
              handler = 1130;
              r7 = globalThis;
              r13 = H.globalValue("Error");
              r12 = void 0;
              r21 = "Invalid bookmark backup";
              r22 = r12;
              r7 = Reflect.construct(r13, [r21]);
              r7 = H.isObject(r7) ? r7 : r12;
              throw r7;
            case 481:
              handler = 1130;
              r7 = r1[5];
              r12 = r7[7];
              r12 = r12 - r5;
              r7[7] = r12;
              r7 = r7[7];
              if (r7 >= r15) { block = 167; continue; }
            case 508:
              handler = 1130;
              r7 = globalThis;
              r9 = H.globalValue("Error");
              r8 = void 0;
              r21 = "Incomplete bookmark backup";
              r22 = r8;
              r7 = Reflect.construct(r9, [r21]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 539:
              handler = 1130;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 558:
              handler = 1130;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 567:
              handler = 1130;
              if (r3 === r5) { block = 695; continue; }
              if (r3 === r4) { block = 676; continue; }
              r7 = r1[5];
              r8 = r1[4];
              r11 = r8[0];
              r9 = r8[1];
              r10 = r9[7];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r10]);
              r9 = r9.base64ToBytes;
              r1[2] = r9;
              r8 = r8[3];
              r8 = r8.default;
              r10 = r8.fs;
              r9 = r10.readFile;
              r8 = r7[3];
              r7 = "base64";
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r1[6] = r6;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 676:
              handler = 1130;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 695:
              handler = 1130;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 704:
              handler = 1130;
              if (r3 === r5) { block = 953; continue; }
              if (r3 === r4) { block = 934; continue; }
              r10 = r1[3];
              r7 = r1[5];
              r9 = r0.size;
              r8 = void 0;
              r8 = Reflect.apply(r10, r8, [r9]);
              r7[2] = r8;
              r8 = r7[2];
              r7 = 22;
              if (r8 < r7) { block = 903; continue; }
              r7 = r1[5];
              r9 = r1[4];
              r13 = r7[1];
              r8 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r12 = r10.concat;
              r11 = "/tail";
              r10 = "";
              r10 = Reflect.apply(r12, r10, [r13, r11]);
              r7[3] = r10;
              r9 = r9[3];
              r9 = r9.default;
              r12 = r9.fs;
              r11 = r12.slice;
              r10 = r7[0];
              r9 = r7[3];
              r14 = H.globalValue("Math");
              r13 = r14.max;
              r16 = r7[2];
              r8 = 65557;
              r8 = r16 - r8;
              r19 = Reflect.apply(r13, r14, [r15, r8]);
              r18 = r7[2];
              r22 = r12;
              r21 = r10;
              r20 = r9;
              r7 = Reflect.apply(r11, r22, [r21, r20, r19, r18]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 903:
              handler = 1130;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r21 = "Invalid bookmark backup";
              r22 = r7;
              r5 = Reflect.construct(r8, [r21]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 934:
              handler = 1130;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 953:
              handler = 1130;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 962:
              handler = 1130;
              r5 = 1;
              if (r3 === r5) { block = 1121; continue; }
              if (r3 === r4) { block = 1102; continue; }
              r7 = env.p;
              r1[4] = r7;
              r10 = H.scope(null);
              r1[5] = r10;
              r9 = r1[0];
              r10[0] = r9;
              r8 = r1[1];
              r10[1] = r8;
              r8 = void 0;
              r10[2] = r8;
              r10[3] = r8;
              r10[4] = r8;
              r10[5] = r8;
              r10[6] = r8;
              r10[7] = r8;
              r8 = globalThis;
              r8 = H.globalValue("Number");
              r1[3] = r8;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.stat;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1102:
              handler = 1130;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1121:
              handler = 1130;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1130:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 1141:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1176; continue; }
              if (r3 === r4) { block = 1164; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1164:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1176:
              handler = -1;
              throw r0;
            case 1178:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35770 · ?anon_0_
  function make35770(env) {
    return H.capture(function fn35770(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[21];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2114; continue; }
              r0 = arg2;
              r3 = arg1;
              r28 = r2;
              r7 = 3;
              r27 = 7;
              r26 = 10;
              r25 = 13;
              r24 = 15;
              r23 = 4;
              r5 = 1;
              r22 = 0;
              r21 = 5;
              r20 = void 0;
              r19 = 16;
              r18 = env.p;
              r17 = globalThis;
              r16 = "/chunk";
              r15 = "";
              r14 = 6;
              r13 = 9;
              r12 = "Incomplete bookmark backup";
              r11 = 12;
              r10 = 8;
              r9 = 11;
              r8 = 14;
              if (r28 === r7) { block = 2080; continue; }
            case 106:
              handler = 1993;
              r2 = r4;
              r1[21] = r4;
              r28 = r1[20];
              switch (r28) {
                case 0: block = 1702; break;
                case 1: block = 1417; break;
                case 2: block = 1352; break;
                case 3: block = 1285; break;
                case 4: block = 1175; break;
                case 5: block = 911; break;
                case 6: block = 732; break;
                case 7: block = 712; break;
                case 8: block = 659; break;
                case 9: block = 480; break;
                case 10: block = 460; break;
                case 11: block = 407; break;
                case 12: block = 228; break;
                case 13: block = 208; break;
                case 14: block = 155; break;
                case 15: block = 135; break;
                default: block = 1845;
              }
              continue;
            case 135:
              handler = 1993;
              r28 = r1[19];
              r6 = r28;
              r1[18] = r22;
              r29 = r1[10];
              H.close(r29, true);
              throw r28;
            case 155:
              handler = 1993;
              if (r3 === r5) { block = 199; continue; }
              if (r3 === r4) { block = 169; continue; }
              r1[18] = r22;
              block = 268; continue;
            case 169:
              handler = 1993;
              r1[18] = r22;
              r28 = r1[8];
              H.close(r28, false);
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 199:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 208:
              handler = 1993;
              r28 = r1[19];
              r6 = r28;
              r1[18] = r22;
              r29 = r1[8];
              H.close(r29, true);
              throw r28;
            case 228:
              handler = 1993;
              if (r3 === r5) { block = 398; continue; }
              if (r3 === r4) { block = 379; continue; }
              r28 = r1[17];
              r28 = r28[5];
              r1[9] = r28;
              r29 = r28;
              r28 = H.begin(r29);
              r1[9] = r29;
              r1[8] = r28;
            case 268:
              handler = 1993;
              r29 = r1[9];
              r28 = r1[8];
              step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
              r1[8] = r28;
              if (r28 === r20) { block = 356; continue; }
              r28 = r1[17];
              r1[18] = r23;
              r28[9] = r29;
              r29 = r28[9];
              r28 = r29.close;
              r30 = Reflect.apply(r28, r29, []);
              r29 = r30.catch;
              r28 = make38020(r20);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[20] = r8;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 356:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = r1[14];
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 379:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 398:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 407:
              handler = 1993;
              if (r3 === r5) { block = 451; continue; }
              if (r3 === r4) { block = 421; continue; }
              r1[18] = r22;
              block = 520; continue;
            case 421:
              handler = 1993;
              r1[18] = r22;
              r28 = r1[5];
              H.close(r28, false);
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 451:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 460:
              handler = 1993;
              r28 = r1[19];
              r6 = r28;
              r1[18] = r22;
              r29 = r1[5];
              H.close(r29, true);
              throw r28;
            case 480:
              handler = 1993;
              if (r3 === r5) { block = 650; continue; }
              if (r3 === r4) { block = 631; continue; }
              r28 = r1[17];
              r28 = r28[5];
              r1[6] = r28;
              r29 = r28;
              r28 = H.begin(r29);
              r1[6] = r29;
              r1[5] = r28;
            case 520:
              handler = 1993;
              r29 = r1[6];
              r28 = r1[5];
              step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
              r1[5] = r28;
              if (r28 === r20) { block = 608; continue; }
              r28 = r1[17];
              r1[18] = r7;
              r28[9] = r29;
              r29 = r28[9];
              r28 = r29.close;
              r30 = Reflect.apply(r28, r29, []);
              r29 = r30.catch;
              r28 = make38020(r20);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[20] = r9;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 608:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = r1[12];
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 631:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 650:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 659:
              handler = 1993;
              if (r3 === r5) { block = 703; continue; }
              if (r3 === r4) { block = 673; continue; }
              r1[18] = r22;
              block = 772; continue;
            case 673:
              handler = 1993;
              r1[18] = r22;
              r28 = r1[3];
              H.close(r28, false);
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 703:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 712:
              handler = 1993;
              r28 = r1[19];
              r6 = r28;
              r1[18] = r22;
              r29 = r1[3];
              H.close(r29, true);
              throw r28;
            case 732:
              handler = 1993;
              if (r3 === r5) { block = 902; continue; }
              if (r3 === r4) { block = 883; continue; }
              r28 = r1[17];
              r28 = r28[5];
              r1[4] = r28;
              r29 = r28;
              r28 = H.begin(r29);
              r1[4] = r29;
              r1[3] = r28;
            case 772:
              handler = 1993;
              r29 = r1[4];
              r28 = r1[3];
              step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
              r1[3] = r28;
              if (r28 === r20) { block = 860; continue; }
              r28 = r1[17];
              r1[18] = r4;
              r28[9] = r29;
              r29 = r28[9];
              r28 = r29.close;
              r30 = Reflect.apply(r28, r29, []);
              r29 = r30.catch;
              r28 = make38020(r20);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[20] = r10;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 860:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r29 = r1[13];
              r28 = {value: null, done: true};
              r28.value = r29;
              return r28;
            case 883:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 902:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 911:
              handler = 1993;
              if (r3 === r5) { block = 1166; continue; }
              r1[12] = r0;
              if (r3 === r4) { block = 1112; continue; }
              r28 = r1[17];
              r29 = r28[7];
              if (r29) { block = 1106; continue; }
              r29 = r28[4];
              r30 = r29.size;
              r29 = r28[3];
              if (!(r30 === r29)) { block = 1080; continue; }
              r29 = r1[17];
              r1[7] = r22;
              r30 = r29[4];
              r29 = r30.values;
              r38 = Reflect.apply(r29, r30, []);
              r31 = [];
              r37 = r1[7];
              r39 = r31;
              r29 = H.append(r39, r38, r37);
              r1[7] = r29;
              r30 = r31.some;
              r29 = make38021(r20);
              r29 = Reflect.apply(r30, r31, [r29]);
              if (r29) { block = 1080; continue; }
              r29 = r1[17];
              r30 = r29[4];
              r1[14] = r30;
              r1[18] = r22;
              r31 = r29[6];
              r30 = r31.catch;
              r29 = make38019(r20);
              r30 = Reflect.apply(r30, r31, [r29]);
              r1[20] = r11;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 1080:
              handler = 1993;
              r29 = H.globalValue("Error");
              r30 = void 0;
              r40 = r30;
              r39 = r12;
              r29 = Reflect.construct(r29, [r39]);
              r29 = H.isObject(r29) ? r29 : r30;
              throw r29;
            case 1106:
              handler = 1993;
              r28 = r28[7];
              throw r28;
            case 1112:
              handler = 1993;
              r1[18] = r22;
              r28 = r1[17];
              r30 = r28[6];
              r29 = r30.catch;
              r28 = make38019(r20);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[20] = r13;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1166:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1175:
              handler = 1993;
              if (r3 === r5) { block = 1276; continue; }
              r1[13] = r0;
              if (r3 === r4) { block = 1222; continue; }
              r28 = r1[17];
              r29 = r28[6];
              r1[20] = r21;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1222:
              handler = 1993;
              r1[18] = r22;
              r28 = r1[17];
              r30 = r28[6];
              r29 = r30.catch;
              r28 = make38019(r20);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[20] = r14;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1276:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1285:
              handler = 1993;
              if (r3 === r5) { block = 1343; continue; }
              if (r3 === r4) { block = 1324; continue; }
              r28 = r1[17];
              r28 = r28[5];
              r1[11] = r28;
              r29 = r28;
              r28 = H.begin(r29);
              r1[11] = r29;
              r1[10] = r28;
              block = 1860; continue;
            case 1324:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1343:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1352:
              handler = 1993;
              r28 = r1[17];
              r29 = r1[19];
              r6 = r29;
              r1[15] = r29;
              r1[18] = r22;
              r30 = r28[6];
              r29 = r30.catch;
              r28 = make38019(r20);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[20] = r7;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1417:
              handler = 1993;
              if (r3 === r5) { block = 1693; continue; }
              if (r3 === r4) { block = 1674; continue; }
              r29 = r1[17];
              r28 = r1[16];
              r29[3] = r0;
              r30 = H.globalValue("Map");
              r31 = void 0;
              r40 = r31;
              r30 = Reflect.construct(r30, []);
              r30 = H.isObject(r30) ? r30 : r31;
              r29[4] = r30;
              r30 = [];
              r29[5] = r30;
              r31 = H.globalValue("Promise");
              r30 = r31.resolve;
              r30 = Reflect.apply(r30, r31, []);
              r29[6] = r30;
              r30 = r28[0];
              r28 = r28[1];
              r28 = r28[5];
              r28 = Reflect.apply(r30, r20, [r28]);
              r31 = r28.Unzip;
              r30 = void 0;
              r39 = make38017(r29);
              r40 = r30;
              r28 = Reflect.construct(r31, [r39]);
              r28 = H.isObject(r28) ? r28 : r30;
              r29[8] = r28;
              r28 = r1[17];
              r29 = r1[16];
              r1[18] = r5;
              r31 = r29[0];
              r30 = r29[1];
              r30 = r30[4];
              r30 = Reflect.apply(r31, r20, [r30]);
              r33 = r30.readBookmarkFileChunks;
              r32 = r28[0];
              r31 = r28[1];
              r30 = H.globalValue("HermesInternal");
              r30 = r30.concat;
              r38 = Reflect.apply(r30, r15, [r31, r16]);
              r30 = make38018(r28);
              r37 = Reflect.apply(r30, r20, []);
              r34 = r29[0];
              r29 = r29[1];
              r29 = r29[7];
              r29 = Reflect.apply(r34, r20, [r29]);
              r36 = r29.base64ToBytes;
              r35 = r28[2];
              r40 = void 0;
              r39 = r32;
              r29 = Reflect.apply(r33, r40, [r39, r38, r37, r36, r35]);
              r1[20] = r23;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1674:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1693:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1702:
              handler = 1993;
              if (r3 === r5) { block = 1836; continue; }
              if (r3 === r4) { block = 1817; continue; }
              r1[16] = r18;
              r28 = H.scope(r18);
              r1[17] = r28;
              r30 = r1[0];
              r28[0] = r30;
              r29 = r1[1];
              r28[1] = r29;
              r31 = r1[2];
              r28[2] = r31;
              r28[3] = r20;
              r28[4] = r20;
              r28[5] = r20;
              r28[6] = r20;
              r28[7] = r20;
              r28[8] = r20;
              r28[9] = r20;
              r28 = r18[7];
              r29 = Reflect.apply(r28, r20, [r30, r29]);
              r1[20] = r5;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1817:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1836:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1845:
              handler = 1993;
              if (r3 === r5) { block = 1984; continue; }
              if (r3 === r4) { block = 1954; continue; }
              r1[18] = r22;
            case 1860:
              handler = 1993;
              r29 = r1[11];
              r28 = r1[10];
              step = H.next(r28); if (step) { r29 = step.value; } else { r28 = r29 = void 0; };
              r1[10] = r28;
              if (r28 === r20) { block = 1948; continue; }
              r28 = r1[17];
              r1[18] = r21;
              r28[9] = r29;
              r29 = r28[9];
              r28 = r29.close;
              r30 = Reflect.apply(r28, r29, []);
              r29 = r30.catch;
              r28 = make38020(r20);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[20] = r19;
              r2 = r5;
              r1[21] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1948:
              handler = 1993;
              r28 = r1[15];
              throw r28;
            case 1954:
              handler = 1993;
              r1[18] = r22;
              r28 = r1[10];
              H.close(r28, false);
              r2 = r7;
              r1[21] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1984:
              handler = 1993;
              r2 = r7;
              r1[21] = r7;
              throw r0;
            case 1993:
              handler = -1;
              r28 = caught;
              r6 = r28;
              r1[19] = r28;
              r28 = r1[18];
              if (r22 === r28) { block = 2071; continue; }
              if (r5 === r28) { block = 2062; continue; }
              if (r4 === r28) { block = 2053; continue; }
              if (r7 === r28) { block = 2044; continue; }
              if (r23 === r28) { block = 2035; continue; }
              r1[20] = r24;
              block = 106; continue;
            case 2035:
              handler = -1;
              r1[20] = r25;
              block = 106; continue;
            case 2044:
              handler = -1;
              r1[20] = r26;
              block = 106; continue;
            case 2053:
              handler = -1;
              r1[20] = r27;
              block = 106; continue;
            case 2062:
              handler = -1;
              r1[20] = r4;
              block = 106; continue;
            case 2071:
              handler = -1;
              r2 = r7;
              r1[21] = r7;
              throw r6;
            case 2080:
              handler = -1;
              if (r3 === r5) { block = 2112; continue; }
              if (r3 === r4) { block = 2100; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2100:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2112:
              handler = -1;
              throw r0;
            case 2114:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[21] = r0;
              r39 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r39);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35771 · ?anon_0_
  function make35771(env) {
    return H.capture(function fn35771(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[19];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2452; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r32 = r2;
              r7 = 3;
              r31 = 11;
              r30 = 13;
              r5 = 1;
              r29 = 0;
              r28 = void 0;
              r27 = env.p;
              r26 = globalThis;
              r25 = "/restore-";
              r24 = "";
              r23 = "/backup.zip";
              r22 = 5;
              r21 = 4;
              r20 = 7;
              r19 = 6;
              r18 = 8;
              r17 = "utf8";
              r16 = 9;
              r15 = "Bookmark backup manifest missing";
              r14 = 10;
              r13 = "Invalid bookmark backup format";
              r12 = 12;
              r11 = "Bookmark backup asset missing";
              r10 = null;
              r9 = 14;
              r8 = 15;
              if (r32 === r7) { block = 2418; continue; }
            case 129:
              handler = 2357;
              r2 = r4;
              r1[19] = r4;
              r32 = r1[18];
              switch (r32) {
                case 0: block = 2156; break;
                case 1: block = 1971; break;
                case 2: block = 1766; break;
                case 3: block = 1684; break;
                case 4: block = 1642; break;
                case 5: block = 1452; break;
                case 6: block = 1198; break;
                case 7: block = 1139; break;
                case 8: block = 1080; break;
                case 9: block = 482; break;
                case 10: block = 423; break;
                case 11: block = 403; break;
                case 12: block = 237; break;
                case 13: block = 217; break;
                case 14: block = 158; break;
                default: block = 2298;
              }
              continue;
            case 158:
              handler = 2357;
              if (r3 === r5) { block = 208; continue; }
              if (r3 === r4) { block = 189; continue; }
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r33 = r1[7];
              r32 = {value: null, done: true};
              r32.value = r33;
              return r32;
            case 189:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 208:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 217:
              handler = 2357;
              r32 = r1[17];
              r6 = r32;
              r1[16] = r4;
              r33 = r1[5];
              H.close(r33, true);
              throw r32;
            case 237:
              handler = 2357;
              if (r3 === r5) { block = 394; continue; }
              r1[7] = r0;
              if (r3 === r4) { block = 323; continue; }
              r1[16] = r29;
              r32 = r1[12];
              r33 = r1[11];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[4];
              r33 = Reflect.apply(r34, r28, [r33]);
              r33 = r33.discardBookmarkFiles;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r28, [r32]);
              r1[18] = r8;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 323:
              handler = 2357;
              r1[16] = r29;
              r32 = r1[12];
              r33 = r1[11];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[4];
              r33 = Reflect.apply(r34, r28, [r33]);
              r33 = r33.discardBookmarkFiles;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r28, [r32]);
              r1[18] = r9;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 394:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 403:
              handler = 2357;
              r32 = r1[17];
              r6 = r32;
              r1[16] = r5;
              r33 = r1[2];
              H.close(r33, true);
              throw r32;
            case 423:
              handler = 2357;
              if (r3 === r5) { block = 473; continue; }
              if (r3 === r4) { block = 454; continue; }
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r33 = r1[8];
              r32 = {value: null, done: true};
              r32.value = r33;
              return r32;
            case 454:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 473:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 482:
              handler = 2357;
              if (r3 === r5) { block = 1071; continue; }
              r1[8] = r0;
              if (r3 === r4) { block = 1000; continue; }
              r35 = r1[15];
              r34 = r1[14];
              r33 = r1[12];
              r32 = r1[11];
              r34 = Reflect.apply(r35, r34, [r0]);
              r33[6] = r34;
              r33 = r33[6];
              r33 = r33.format;
              r32 = r32[5];
              if (!(r33 === r32)) { block = 974; continue; }
              r32 = r1[12];
              r32 = r32[6];
              r32 = r32.version;
              if (!(r32 === r5)) { block = 974; continue; }
              r32 = r1[12];
              r33 = r1[11];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[3];
              r33 = Reflect.apply(r34, r28, [r33]);
              r34 = r33.parseBookmarkEntries;
              r33 = r32[6];
              r33 = r33.entries;
              r33 = Reflect.apply(r34, r28, [r33]);
              r32[7] = r33;
              r33 = {};
              r32[8] = r33;
              r32 = r32[7];
              r1[3] = r32;
              r33 = r32;
              r32 = H.begin(r33);
              r1[3] = r33;
              r1[2] = r32;
            case 643:
              handler = 2357;
              r33 = r1[3];
              r32 = r1[2];
              step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
              r1[2] = r32;
              if (r32 === r28) { block = 897; continue; }
              r32 = r1[12];
              r1[16] = r4;
              r32[9] = r33;
              r32 = r32[9];
              r32 = r32.assets;
              r1[4] = r32;
              if (!(r32 == r10)) { block = 704; continue; }
              r32 = [];
              r1[4] = r32;
            case 704:
              handler = 2357;
              r32 = r1[4];
              r1[6] = r32;
              r33 = r32;
              r32 = H.begin(r33);
              r1[6] = r33;
              r1[5] = r32;
            case 726:
              handler = 2357;
              r33 = r1[6];
              r32 = r1[5];
              step = H.next(r32); if (step) { r33 = step.value; } else { r32 = r33 = void 0; };
              r1[5] = r32;
              if (r32 === r28) { block = 888; continue; }
              r32 = r1[12];
              r1[16] = r7;
              r32[10] = r33;
              r35 = r32[4];
              r34 = r35.get;
              r33 = r32[10];
              r33 = r33.relativePath;
              r33 = Reflect.apply(r34, r35, [r33]);
              r32[11] = r33;
              r32 = r32[11];
              if (!r32) { block = 862; continue; }
              r32 = r1[12];
              r33 = r32[11];
              r33 = r33.size;
              r32 = r32[10];
              r32 = r32.size;
              if (!(r33 === r32)) { block = 862; continue; }
              r32 = r1[12];
              r34 = r32[8];
              r33 = r32[10];
              r33 = r33.relativePath;
              r32 = r32[11];
              r32 = r32.path;
              r34[r33] = r32;
              r1[16] = r4;
              block = 726; continue;
            case 862:
              handler = 2357;
              r32 = H.globalValue("Error");
              r33 = void 0;
              r40 = r33;
              r39 = r11;
              r32 = Reflect.construct(r32, [r39]);
              r32 = H.isObject(r32) ? r32 : r33;
              throw r32;
            case 888:
              handler = 2357;
              r1[16] = r5;
              block = 643; continue;
            case 897:
              handler = 2357;
              r32 = r1[12];
              r33 = r1[11];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[3];
              r33 = Reflect.apply(r34, r28, [r33]);
              r35 = r33.importBookmarks;
              r34 = r32[7];
              r33 = r32[8];
              r32 = r32[1];
              r33 = Reflect.apply(r35, r28, [r34, r33, r32]);
              r1[18] = r12;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 974:
              handler = 2357;
              r32 = H.globalValue("Error");
              r33 = void 0;
              r40 = r33;
              r39 = r13;
              r32 = Reflect.construct(r32, [r39]);
              r32 = H.isObject(r32) ? r32 : r33;
              throw r32;
            case 1000:
              handler = 2357;
              r1[16] = r29;
              r32 = r1[12];
              r33 = r1[11];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[4];
              r33 = Reflect.apply(r34, r28, [r33]);
              r33 = r33.discardBookmarkFiles;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r28, [r32]);
              r1[18] = r14;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1071:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1080:
              handler = 2357;
              if (r3 === r5) { block = 1130; continue; }
              if (r3 === r4) { block = 1111; continue; }
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r33 = r1[9];
              r32 = {value: null, done: true};
              r32.value = r33;
              return r32;
            case 1111:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 1130:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1139:
              handler = 2357;
              if (r3 === r5) { block = 1189; continue; }
              if (r3 === r4) { block = 1170; continue; }
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r33 = r1[10];
              r32 = {value: null, done: true};
              r32.value = r33;
              return r32;
            case 1170:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 1189:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1198:
              handler = 2357;
              if (r3 === r5) { block = 1443; continue; }
              r1[9] = r0;
              if (r3 === r4) { block = 1372; continue; }
              r32 = r1[12];
              r33 = r1[11];
              r32[4] = r0;
              r35 = r32[4];
              r34 = r35.get;
              r33 = r33[4];
              r33 = Reflect.apply(r34, r35, [r33]);
              r32[5] = r33;
              r32 = r32[5];
              if (r32) { block = 1283; continue; }
              r32 = H.globalValue("Error");
              r33 = void 0;
              r40 = r33;
              r39 = r15;
              r32 = Reflect.construct(r32, [r39]);
              r32 = H.isObject(r32) ? r32 : r33;
              throw r32;
            case 1283:
              handler = 2357;
              r32 = r1[12];
              r33 = r1[11];
              r34 = H.globalValue("JSON");
              r1[14] = r34;
              r34 = r34.parse;
              r1[15] = r34;
              r33 = r33[3];
              r33 = r33.default;
              r34 = r33.fs;
              r33 = r34.readFile;
              r32 = r32[5];
              r32 = r32.path;
              r33 = Reflect.apply(r33, r34, [r32, r17]);
              r1[18] = r16;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1372:
              handler = 2357;
              r1[16] = r29;
              r32 = r1[12];
              r33 = r1[11];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[4];
              r33 = Reflect.apply(r34, r28, [r33]);
              r33 = r33.discardBookmarkFiles;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r28, [r32]);
              r1[18] = r18;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1443:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1452:
              handler = 2357;
              if (r3 === r5) { block = 1633; continue; }
              r1[10] = r0;
              if (r3 === r4) { block = 1562; continue; }
              r32 = r1[12];
              r33 = r1[11];
              r35 = r33[0];
              r34 = r33[1];
              r34 = r34[4];
              r34 = Reflect.apply(r35, r28, [r34]);
              r35 = r34.bookmarkAbort;
              r34 = r32[1];
              r34 = r34.signal;
              r34 = Reflect.apply(r35, r28, [r34]);
              r35 = r33[9];
              r34 = r32[3];
              r33 = r32[2];
              r32 = r32[1];
              r33 = Reflect.apply(r35, r28, [r34, r33, r32]);
              r1[18] = r19;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1562:
              handler = 2357;
              r1[16] = r29;
              r32 = r1[12];
              r33 = r1[11];
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[4];
              r33 = Reflect.apply(r34, r28, [r33]);
              r33 = r33.discardBookmarkFiles;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r28, [r32]);
              r1[18] = r20;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1633:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1642:
              handler = 2357;
              if (r3 === r5) { block = 1675; continue; }
              if (r3 === r4) { block = 1656; continue; }
              r32 = r1[13];
              throw r32;
            case 1656:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 1675:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1684:
              handler = 2357;
              r32 = r1[12];
              r33 = r1[11];
              r34 = r1[17];
              r6 = r34;
              r1[13] = r34;
              r1[16] = r29;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[4];
              r33 = Reflect.apply(r34, r28, [r33]);
              r33 = r33.discardBookmarkFiles;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r28, [r32]);
              r1[18] = r21;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1766:
              handler = 2357;
              if (r3 === r5) { block = 1962; continue; }
              if (r3 === r4) { block = 1943; continue; }
              r32 = r1[12];
              r33 = r1[11];
              r1[16] = r5;
              r35 = r33[0];
              r34 = r33[1];
              r34 = r34[4];
              r34 = Reflect.apply(r35, r28, [r34]);
              r35 = r34.bookmarkAbort;
              r34 = r32[1];
              r34 = r34.signal;
              r34 = Reflect.apply(r35, r28, [r34]);
              r35 = r32[2];
              r34 = H.globalValue("HermesInternal");
              r34 = r34.concat;
              r34 = Reflect.apply(r34, r24, [r35, r23]);
              r32[3] = r34;
              r34 = r33[3];
              r34 = r34.default;
              r35 = r34.fs;
              r34 = r35.cp;
              r36 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r36, r28, [r33]);
              r36 = r33.localPathOf;
              r33 = r32[0];
              r33 = Reflect.apply(r36, r28, [r33]);
              r32 = r32[3];
              r33 = Reflect.apply(r34, r35, [r33, r32]);
              r1[18] = r22;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 1943:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 1962:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1971:
              handler = 2357;
              if (r3 === r5) { block = 2147; continue; }
              if (r3 === r4) { block = 2128; continue; }
              r32 = r1[12];
              r33 = r1[11];
              r35 = r33[0];
              r34 = r33[1];
              r34 = r34[4];
              r34 = Reflect.apply(r35, r28, [r34]);
              r34 = r34.bookmarkTemporaryDirectory;
              r36 = Reflect.apply(r34, r28, []);
              r35 = r33[0];
              r34 = r33[1];
              r34 = r34[4];
              r34 = Reflect.apply(r35, r28, [r34]);
              r34 = r34.bookmarkOperationId;
              r35 = Reflect.apply(r34, r28, []);
              r34 = H.globalValue("HermesInternal");
              r34 = r34.concat;
              r34 = Reflect.apply(r34, r24, [r36, r25, r35]);
              r32[2] = r34;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[4];
              r33 = Reflect.apply(r34, r28, [r33]);
              r33 = r33.ensureBookmarkDirectory;
              r32 = r32[2];
              r33 = Reflect.apply(r33, r28, [r32]);
              r1[18] = r4;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: null, done: false};
              r32.value = r33;
              return r32;
            case 2128:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 2147:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 2156:
              handler = 2357;
              if (r3 === r5) { block = 2289; continue; }
              if (r3 === r4) { block = 2270; continue; }
              r1[11] = r27;
              r32 = H.scope(null);
              r1[12] = r32;
              r32[1] = r28;
              r33 = r1[0];
              r32[0] = r33;
              r33 = r1[1];
              if (!(r33 === r28)) { block = 2203; continue; }
              r33 = {};
            case 2203:
              handler = 2357;
              r32[1] = r33;
              r32[2] = r28;
              r32[3] = r28;
              r32[4] = r28;
              r32[5] = r28;
              r32[6] = r28;
              r32[7] = r28;
              r32[8] = r28;
              r32[9] = r28;
              r32[10] = r28;
              r32[11] = r28;
              r1[18] = r5;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r32 = {value: void 0, done: false};
              return r32;
            case 2270:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 2289:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 2298:
              handler = 2357;
              if (r3 === r5) { block = 2348; continue; }
              if (r3 === r4) { block = 2329; continue; }
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r33 = r1[7];
              r32 = {value: null, done: true};
              r32.value = r33;
              return r32;
            case 2329:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r32 = {value: null, done: true};
              r32.value = r0;
              return r32;
            case 2348:
              handler = 2357;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 2357:
              handler = -1;
              r32 = caught;
              r6 = r32;
              r1[17] = r32;
              r32 = r1[16];
              if (r29 === r32) { block = 2409; continue; }
              if (r5 === r32) { block = 2400; continue; }
              if (r4 === r32) { block = 2391; continue; }
              r1[18] = r30;
              block = 129; continue;
            case 2391:
              handler = -1;
              r1[18] = r31;
              block = 129; continue;
            case 2400:
              handler = -1;
              r1[18] = r7;
              block = 129; continue;
            case 2409:
              handler = -1;
              r2 = r7;
              r1[19] = r7;
              throw r6;
            case 2418:
              handler = -1;
              if (r3 === r5) { block = 2450; continue; }
              if (r3 === r4) { block = 2438; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2438:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2450:
              handler = -1;
              throw r0;
            case 2452:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[19] = r0;
              r39 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r39);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38009
  function make38009(env) {
    return H.capture(function fn38009() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38797(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38798(scope);
    }, env);
  }

  // F38010
  function make38010(env) {
    return H.capture(function fn38010(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.scope(env);
      r1 = arg1;
      r4 = arg2;
      r3[0] = r4;
      if (!(r1)) {
        r2 = env;
        r4 = r4.length;
        if (r4) {
          r5 = r2[8];
          r4 = r5.then;
          r3 = make38799(r3);
          r5 = Reflect.apply(r4, r5, [r3]);
          r4 = r5.then;
          r0 = void 0;
          r3 = make38800(r0);
          r3 = Reflect.apply(r4, r5, [r3]);
          r2[8] = r3;
        }
        r3 = arg3;
        if (r3) {
          r0 = true;
          r2[10] = r0;
        }
        r0 = void 0;
        return r0;
      }
      throw r1;
    }, env);
  }

  // F38011
  function make38011(env) {
    return H.capture(function fn38011(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg2;
      r5 = r2.assets;
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = [];
      }
      r3 = arg1;
      r4 = r5.reduce;
      r0 = 0;
      r1 = void 0;
      r2 = make38801(r1);
      r2 = Reflect.apply(r4, r5, [r2, r0]);
      r2 = r3 + r2;
      return r2;
    }, env);
  }

  // F38012 · _loop
  function make38012(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38802(scope));
    }, env);
  }

  // F38013
  function make38013(env) {
    return H.capture(function fn38013() {
      return void 0;
    }, env);
  }

  // F38014
  function make38014(env) {
    return H.capture(function fn38014() {
      return void 0;
    }, env);
  }

  // F38015 · u16
  function make38015(env) {
    return H.capture(function u16(arg1) {
      const value = env[4];
      const value2 = value[arg1];
      const value3 = env[4];
      const value4 = arg1 + 1;
      const value5 = value3[value4];
      const value6 = value5 * 256;
      return value2 + value6;
    }, env);
  }

  // F38016 · u32
  function make38016(env) {
    return H.capture(function u32(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r3 = r6[5];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r5 = arg1;
      r3 = r6[4];
      r3 = r3[r5];
      r7 = r6[4];
      r2 = 1;
      r4 = r5 + r2;
      r4 = r7[r4];
      r0 = 256;
      r1 = r4 * r0;
      r3 = r3 + r1;
      r4 = r6[5];
      r1 = 2;
      r5 = r5 + r1;
      if (!(typeof r4 === "function")) {
        r8 = "Trying to call a non-function";
        r4 = H.invalid(r8);
      }
      r4 = r6[4];
      r4 = r4[r5];
      r6 = r6[4];
      r5 = r5 + r2;
      r5 = r6[r5];
      r0 = r5 * r0;
      r4 = r4 + r0;
      r0 = 65536;
      r0 = r4 * r0;
      r3 = r3 + r0;
      return r3;
    }, env);
  }

  // F38017
  function make38017(env) {
    return H.capture(function fn38017(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(env);
            r3 = arg1;
            r2[0] = r3;
            r5 = r3.name;
            r4 = env.p;
            r7 = r4[4];
            if (r5 === r7) { block = 110; continue; }
            r6 = r3.name;
            r5 = "bookmarks.md";
            if (r6 === r5) { block = 110; continue; }
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[4];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.validBookmarkRelativePath;
            r5 = r3.name;
            r5 = Reflect.apply(r6, r1, [r5]);
            if (r5) { block = 110; continue; }
            r5 = globalThis;
            r8 = H.globalValue("Error");
            r6 = void 0;
            r13 = "Invalid bookmark backup entry";
            r14 = r6;
            r5 = Reflect.construct(r8, [r13]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 110:
            r5 = env;
            r9 = r5[4];
            r8 = r9.has;
            r6 = r3.name;
            r6 = Reflect.apply(r8, r9, [r6]);
            if (r6) { block = 386; continue; }
            r6 = r3.compression;
            r0 = 0;
            if (!(r6 === r0)) { block = 386; continue; }
            r6 = r3.name;
            if (r6 === r7) { block = 208; continue; }
            r6 = r3.originalSize;
            r1 = null;
            if (!(r6 == r1)) { block = 176; continue; }
            r6 = 0;
          case 176:
            r7 = r4[0];
            r4 = r4[1];
            r4 = r4[4];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.MAX_BOOKMARK_ASSET_BYTES;
            if (r6 > r4) { block = 355; continue; }
          case 208:
            r8 = {path: null, size: 0, complete: false};
            r10 = r5[1];
            r4 = r5[4];
            r9 = r4.size;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r6 = "/file-";
            r4 = "";
            r4 = Reflect.apply(r7, r4, [r10, r6, r9]);
            r8.path = r4;
            r2[1] = r8;
            r7 = r5[4];
            r6 = r7.set;
            r4 = r3.name;
            r4 = Reflect.apply(r6, r7, [r4, r8]);
            r7 = r5[6];
            r6 = r7.then;
            r4 = make38803(r2);
            r7 = Reflect.apply(r6, r7, [r4]);
            r2[2] = r7;
            r6 = r7.then;
            r4 = make38804(r5);
            r4 = Reflect.apply(r6, r7, [r4]);
            r5[6] = r4;
            r2 = make38805(r2);
            r3.ondata = r2;
            r2 = r3.start;
            r2 = Reflect.apply(r2, r3, []);
            r1 = void 0;
            return r1;
          case 355:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r13 = "Bookmark file exceeds 200 MiB";
            r14 = r3;
            r2 = Reflect.construct(r4, [r13]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          case 386:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r13 = "Invalid bookmark backup entry";
            r14 = r3;
            r2 = Reflect.construct(r4, [r13]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F38018
  function make38018(env) {
    return H.capture(function fn38018() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38806(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38807(scope);
    }, env);
  }

  // F38019
  function make38019(env) {
    return H.capture(function fn38019() {
      return void 0;
    }, env);
  }

  // F38020
  function make38020(env) {
    return H.capture(function fn38020() {
      return void 0;
    }, env);
  }

  // F38021
  function make38021(env) {
    return H.capture(function fn38021(arg1) {
      const get_complete = arg1.complete;
      return !get_complete;
    }, env);
  }

  // F38797
  function make38797(env) {
    return H.capture(function fn38797(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make39157(scope));
    }, env);
  }

  // F38798
  function make38798(env) {
    return H.capture(function fn38798(arg1) {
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

  // F38799
  function make38799(env) {
    return H.capture(function fn38799() {
      const get_p = env.p;
      const value = get_p[7];
      const get_write = value.write;
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[6];
      const value6 = value3(value5);
      const get_bytesToBase64 = value6.bytesToBase64;
      const value7 = env[0];
      const value8 = get_bytesToBase64(value7);
      return Reflect.apply(get_write, value, [value8]);
    }, env);
  }

  // F38800
  function make38800(env) {
    return H.capture(function fn38800() {
      return void 0;
    }, env);
  }

  // F38801
  function make38801(env) {
    return H.capture(function fn38801(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F38802 · _loop
  function make38802(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 846; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 809; continue; }
              handler = 798;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 465; continue; }
              r5 = 1;
              if (r5 === r7) { block = 170; continue; }
              if (r3 === r5) { block = 161; continue; }
              if (r3 === r4) { block = 142; continue; }
              r7 = r1[2];
              r9 = r7[15];
              r8 = r7[19];
              r8 = r8.size;
              r8 = r9 + r8;
              r7[15] = r8;
              r9 = r7[14];
              r8 = r9.add;
              r7 = r7[19];
              r7 = r7.relativePath;
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 142:
              handler = 798;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 161:
              handler = 798;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 170:
              handler = 798;
              if (r3 === r5) { block = 456; continue; }
              if (r3 === r4) { block = 437; continue; }
              r10 = r1[0];
              r8 = r1[1];
              r7 = r1[2];
              r9 = r0.size;
              r13 = void 0;
              r9 = Reflect.apply(r10, r13, [r9]);
              r8[2] = r9;
              r8 = r8[2];
              r7 = r7[19];
              r7 = r7.size;
              if (!(r8 === r7)) { block = 406; continue; }
              r14 = r1[1];
              r15 = r1[2];
              r7 = r15.p;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r13, [r8]);
              r12 = r8.readBookmarkFileChunks;
              r11 = r14[1];
              r16 = r15[4];
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r10 = r8.concat;
              r9 = "/chunk";
              r8 = "";
              r10 = Reflect.apply(r10, r8, [r16, r9]);
              r8 = make39158(r14);
              r19 = Reflect.apply(r8, r13, []);
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[7];
              r7 = Reflect.apply(r8, r13, [r7]);
              r18 = r7.base64ToBytes;
              r7 = {};
              r20 = r15[1];
              r21 = r7;
              r15 = H.spread(r21, r20);
              r14 = r14.p;
              r14 = make39159(r14);
              H.own(r7, "onProgress", r14);
              r22 = void 0;
              r21 = r11;
              r20 = r10;
              r17 = r7;
              r7 = Reflect.apply(r12, r22, [r21, r20, r19, r18, r17]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 406:
              handler = 798;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r21 = "Bookmark asset size changed";
              r22 = r7;
              r5 = Reflect.construct(r8, [r21]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 437:
              handler = 798;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 456:
              handler = 798;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 465:
              handler = 798;
              r5 = 1;
              if (r3 === r5) { block = 789; continue; }
              if (r3 === r4) { block = 770; continue; }
              r9 = env.p;
              r1[2] = r9;
              r8 = H.scope(r9);
              r1[1] = r8;
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8[2] = r11;
              r12 = r9[14];
              r10 = r12.has;
              r7 = r9[19];
              r7 = r7.relativePath;
              r7 = Reflect.apply(r10, r12, [r7]);
              if (r7) { block = 751; continue; }
              r7 = r9.p;
              r12 = r7[0];
              r10 = r7[1];
              r10 = r10[4];
              r10 = Reflect.apply(r12, r11, [r10]);
              r12 = r10.bookmarkAbort;
              r10 = r9[1];
              r10 = r10.signal;
              r10 = Reflect.apply(r12, r11, [r10]);
              r12 = r7[0];
              r10 = r7[1];
              r10 = r10[5];
              r10 = Reflect.apply(r12, r11, [r10]);
              r13 = r10.ZipPassThrough;
              r10 = r9[19];
              r21 = r10.relativePath;
              r12 = void 0;
              r22 = r12;
              r10 = Reflect.construct(r13, [r21]);
              r13 = H.isObject(r10) ? r10 : r12;
              r8[0] = r13;
              r12 = r9[11];
              r10 = r12.add;
              r10 = Reflect.apply(r10, r12, [r13]);
              r12 = r7[0];
              r10 = r7[1];
              r10 = r10[4];
              r10 = Reflect.apply(r12, r11, [r10]);
              r10 = r10.bookmarkAssetPath;
              r9 = r9[19];
              r9 = Reflect.apply(r10, r11, [r9]);
              r8[1] = r9;
              r8 = globalThis;
              r8 = H.globalValue("Number");
              r1[0] = r8;
              r7 = r7[3];
              r7 = r7.default;
              r8 = r7.fs;
              r7 = r8.stat;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 751:
              handler = 798;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: 1, done: true};
              return r5;
            case 770:
              handler = 798;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 789:
              handler = 798;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 798:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 809:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 844; continue; }
              if (r3 === r4) { block = 832; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 832:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 844:
              handler = -1;
              throw r0;
            case 846:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38803
  function make38803(env) {
    return H.capture(function fn38803() {
      const value = env.p.p;
      const value2 = value[3];
      const get_default = value2.default;
      const get_fs = get_default.fs;
      const get_writeStream = get_fs.writeStream;
      const value3 = env[1];
      const get_path = value3.path;
      return Reflect.apply(get_writeStream, get_fs, [get_path, "base64", false]);
    }, env);
  }

  // F38804
  function make38804(env) {
    return H.capture(function fn38804(arg1) {
      const value = env[5];
      const get_push = value.push;
      Reflect.apply(get_push, value, [arg1]);
      return void 0;
    }, env);
  }

  // F38805
  function make38805(env) {
    return H.capture(function fn38805(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(env);
            r3 = arg1;
            r4 = arg2;
            r2[0] = r4;
            if (r3) { block = 240; continue; }
            r6 = env;
            r5 = r6[1];
            r8 = r5.size;
            r7 = r4.length;
            r7 = r8 + r7;
            r5.size = r7;
            r6 = r6[0];
            r8 = r6.name;
            r7 = env.p.p;
            r6 = r7[4];
            if (r8 === r6) { block = 100; continue; }
            r6 = r5.size;
            r8 = r7[0];
            r5 = r7[1];
            r5 = r5[4];
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.MAX_BOOKMARK_ASSET_BYTES;
            if (r6 > r5) { block = 202; continue; }
          case 100:
            r4 = r4.length;
            if (!r4) { block = 150; continue; }
            r5 = env.p;
            r8 = r5[6];
            r6 = r8.then;
            r4 = r7[2];
            r9 = r4.default;
            r0 = void 0;
            r4 = make39160(r2);
            r4 = Reflect.apply(r9, r0, [r4]);
            r4 = Reflect.apply(r6, r8, [r4]);
            r5[6] = r4;
          case 150:
            r4 = arg3;
            if (!r4) { block = 198; continue; }
            r4 = env.p;
            r6 = r4[6];
            r5 = r6.then;
            r7 = r7[2];
            r7 = r7.default;
            r0 = void 0;
            r2 = make39161(r2);
            r2 = Reflect.apply(r7, r0, [r2]);
            r2 = Reflect.apply(r5, r6, [r2]);
            r4[6] = r2;
          case 198:
            r0 = void 0;
            return r0;
          case 202:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r5 = void 0;
            r10 = "Bookmark file exceeds 200 MiB";
            r11 = r5;
            r2 = Reflect.construct(r4, [r10]);
            r4 = env.p;
            r2 = H.isObject(r2) ? r2 : r5;
            r4[7] = r2;
            return r1;
          case 240:
            r2 = env.p;
            r2[7] = r3;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F38806
  function make38806(env) {
    return H.capture(function fn38806(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39162(scope));
    }, env);
  }

  // F38807
  function make38807(env) {
    return H.capture(function fn38807(arg1, arg2) {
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

  // F39157 · ?anon_0_
  function make39157(env) {
    return H.capture(function fn39157(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 282; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 245; continue; }
              handler = 234;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 105; continue; }
              r5 = 1;
              if (r3 === r5) { block = 96; continue; }
              if (r3 === r4) { block = 77; continue; }
              r5 = r1[1];
              r5 = r5[0];
              throw r5;
            case 77:
              handler = 234;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 96:
              handler = 234;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 105:
              handler = 234;
              r5 = 1;
              if (r3 === r5) { block = 225; continue; }
              if (r3 === r4) { block = 206; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = r7.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.discardBookmarkFiles;
              r7 = r7.p;
              r7 = r7[4];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 206:
              handler = 234;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 225:
              handler = 234;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 234:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 245:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 268; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 268:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 280:
              handler = -1;
              throw r0;
            case 282:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39158
  function make39158(env) {
    return H.capture(function fn39158() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make39269(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make39270(scope);
    }, env);
  }

  // F39159 · onProgress
  function make39159(env) {
    return H.capture(function onProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r5 = r2[1];
      r4 = r5.onProgress;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r6 = arg1;
        r3 = r2[15];
        r3 = r3 + r6;
        r2 = r2[16];
        r1 = Reflect.apply(r4, r5, [r3, r2]);
      }
      return r1;
    }, env);
  }

  // F39160
  function make39160(env) {
    return H.capture(function fn39160() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make39271(scope));
    }, env);
  }

  // F39161
  function make39161(env) {
    return H.capture(function fn39161() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make39272(scope));
    }, env);
  }

  // F39162 · ?anon_0_
  function make39162(env) {
    return H.capture(function fn39162(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 283; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 246; continue; }
              handler = 235;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 131; continue; }
              r5 = 1;
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r5 = r1[2];
              r5 = r5.p;
              r5 = r5[7];
              if (r5) { block = 101; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 101:
              handler = 235;
              throw r5;
            case 103:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 122:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 131:
              handler = 235;
              r5 = 1;
              if (r3 === r5) { block = 226; continue; }
              if (r3 === r4) { block = 207; continue; }
              r7 = env.p;
              r1[2] = r7;
              r11 = r1[0];
              r10 = r1[1];
              r7 = r7.p;
              r9 = r7[8];
              r8 = r9.push;
              r8 = Reflect.apply(r8, r9, [r11, r10]);
              r7 = r7[6];
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 207:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 226:
              handler = 235;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 235:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 246:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 281; continue; }
              if (r3 === r4) { block = 269; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 269:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 281:
              handler = -1;
              throw r0;
            case 283:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39269
  function make39269(env) {
    return H.capture(function fn39269(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make39314(scope));
    }, env);
  }

  // F39270
  function make39270(env) {
    return H.capture(function fn39270(arg1, arg2) {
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

  // F39271 · ?anon_0_
  function make39271(env) {
    return H.capture(function fn39271() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 366; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 329; continue; }
              handler = 318;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 237; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 318;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              r7 = r1[0];
              r8 = r0.write;
              r9 = r7.p.p.p;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[6];
              r10 = void 0;
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.bytesToBase64;
              r7 = r7[0];
              r7 = Reflect.apply(r9, r10, [r7]);
              r7 = Reflect.apply(r8, r0, [r7]);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 209:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 228:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 237:
              handler = 318;
              r5 = 1;
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 290; continue; }
              r7 = env.p;
              r1[0] = r7;
              r7 = r7.p;
              r7 = r7[2];
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 290:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 309:
              handler = 318;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 318:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 329:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 352; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 352:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 364:
              handler = -1;
              throw r0;
            case 366:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39272 · ?anon_0_
  function make39272(env) {
    return H.capture(function fn39272() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 413; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 376; continue; }
              handler = 365;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 268; continue; }
              r5 = 1;
              if (r5 === r7) { block = 183; continue; }
              if (r3 === r5) { block = 174; continue; }
              if (r3 === r4) { block = 155; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r11 = r7.p.p;
              r10 = r11[5];
              r9 = r10.splice;
              r12 = r11[5];
              r11 = r12.indexOf;
              r8 = r8[0];
              r8 = Reflect.apply(r11, r12, [r8]);
              r8 = Reflect.apply(r9, r10, [r8, r5]);
              r7 = r7.p;
              r8 = r7[1];
              r7 = true;
              r8.complete = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 155:
              handler = 365;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 174:
              handler = 365;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 183:
              handler = 365;
              if (r3 === r5) { block = 259; continue; }
              if (r3 === r4) { block = 240; continue; }
              r7 = r1[0];
              r7[0] = r0;
              r8 = r7[0];
              r7 = r8.close;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 240:
              handler = 365;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 259:
              handler = 365;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 268:
              handler = 365;
              r5 = 1;
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 337; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r7 = r7[2];
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 337:
              handler = 365;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 356:
              handler = 365;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 365:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 376:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 399; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 399:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 411:
              handler = -1;
              throw r0;
            case 413:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39314 · ?anon_0_
  function make39314(env) {
    return H.capture(function fn39314(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 266; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 229; continue; }
              handler = 218;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 218;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 218;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 218;
              r5 = 1;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r7 = env.p;
              r11 = r1[0];
              r10 = r1[1];
              r8 = r7.p;
              r9 = r8[0];
              r8 = r9.push;
              r8 = Reflect.apply(r8, r9, [r11, r10]);
              r7 = r7.p.p;
              r7 = r7[8];
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 218;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 218;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 218:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 229:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 264; continue; }
              if (r3 === r4) { block = 252; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 252:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 264:
              handler = -1;
              throw r0;
            case 266:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make3002(void 0);
};

// Metro 698 · parseWebSocketUrl
module.exports = function(H) {
  // F699
  function make699(env) {
    return H.capture(function module698(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make6482(void 0);
      scope[3] = make6483(scope);
      scope[5] = make6484(void 0);
      scope[6] = make6485(scope);
      scope[7] = make6486(scope);
      scope[8] = make6487(scope);
      scope[9] = make6488(void 0);
      scope[10] = make6489(void 0);
      scope[11] = make6490(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.parseWebSocketUrl = make6481(scope);
      scope[4] = "#%/:<>?@[\\]^|";
      return void 0;
    }, env);
  }

  // F6481 · parseWebSocketUrl
  function make6481(env) {
    return H.capture(function parseWebSocketUrl(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r26 = arg1;
            r25 = r26.length;
            r12 = 0;
            r21 = r12 < r25;
            r4 = 0;
            if (!r21) { block = 79; continue; }
            r22 = r26.charCodeAt;
            r22 = Reflect.apply(r22, r26, [r12]);
            r1 = 32;
            r21 = r22 <= r1;
            r0 = 1;
            r8 = 0;
            r4 = 0;
            if (!r21) { block = 79; continue; }
          case 47:
            r7 = r8 + r0;
            r4 = r7;
            if (!(r7 < r25)) { block = 79; continue; }
            r22 = r26.charCodeAt;
            r22 = Reflect.apply(r22, r26, [r7]);
            r8 = r7;
            r4 = r8;
            if (r22 <= r1) { block = 47; continue; }
          case 79:
            r23 = r25;
            if (!(r25 > r4)) { block = 152; continue; }
            r22 = r26.charCodeAt;
            r0 = 1;
            r8 = r25 - r0;
            r22 = Reflect.apply(r22, r26, [r8]);
            r8 = 32;
            r24 = r25;
            r23 = r24;
            if (!(r22 <= r8)) { block = 152; continue; }
          case 117:
            r25 = H.dec(r24);
            r23 = r25;
            if (!(r25 > r4)) { block = 152; continue; }
            r22 = r26.charCodeAt;
            r1 = r25 - r0;
            r22 = Reflect.apply(r22, r26, [r1]);
            r24 = r25;
            r23 = r24;
            if (r22 <= r8) { block = 117; continue; }
          case 152:
            r22 = r26.slice;
            r24 = Reflect.apply(r22, r26, [r4, r23]);
            r23 = r24.replace;
            r28 = "";
            r22 = new RegExp("[\\t\\n\\r]", "g");
            r24 = Reflect.apply(r23, r24, [r22, r28]);
            r23 = new RegExp("^([A-Za-z][A-Za-z0-9+\\-.]*):", "");
            r22 = r23.exec;
            r22 = Reflect.apply(r22, r23, [r24]);
            r21 = null;
            r19 = r22 == r21;
            r17 = void 0;
            r29 = void 0;
            if (r19) { block = 251; continue; }
            r25 = r22[1];
            r19 = r25 == r21;
            r29 = void 0;
            if (r19) { block = 251; continue; }
            r23 = r25.toLowerCase;
            r29 = Reflect.apply(r23, r25, []);
          case 251:
            r23 = "ws";
            if (r23 === r29) { block = 299; continue; }
            r25 = "http";
            if (r25 === r29) { block = 299; continue; }
            r30 = "wss";
            r27 = r30;
            if (r27 === r29) { block = 302; continue; }
            r25 = "https";
            r27 = r30;
            if (r25 === r29) { block = 302; continue; }
            r27 = null;
            block = 302; continue;
          case 299:
            r27 = r23;
          case 302:
            if (r27 === r21) { block = 2999; continue; }
            r25 = r24.includes;
            r23 = "#";
            r23 = Reflect.apply(r25, r24, [r23]);
            if (r23) { block = 2912; continue; }
            r23 = r24.slice;
            r22 = r22[0];
            r22 = r22.length;
            r24 = Reflect.apply(r23, r24, [r22]);
            r23 = r24.replace;
            r22 = new RegExp("^[/\\\\]+", "");
            r24 = Reflect.apply(r23, r24, [r22, r28]);
            r23 = r24.search;
            r22 = new RegExp("[/\\\\?]", "");
            r23 = Reflect.apply(r23, r24, [r22]);
            r8 = -1;
            r19 = r23 === r8;
            r25 = r24;
            if (r19) { block = 427; continue; }
            r22 = r24.slice;
            r25 = Reflect.apply(r22, r24, [r12, r23]);
          case 427:
            r37 = r28;
            if (r19) { block = 443; continue; }
            r22 = r24.slice;
            r37 = Reflect.apply(r22, r24, [r23]);
          case 443:
            r22 = r25.lastIndexOf;
            r31 = "@";
            r23 = Reflect.apply(r22, r25, [r31]);
            r38 = r28;
            if (r23 === r8) { block = 478; continue; }
            r22 = r25.slice;
            r38 = Reflect.apply(r22, r25, [r12, r23]);
          case 478:
            r22 = env;
            r32 = r28;
            if (r38 === r28) { block = 640; continue; }
            r24 = r38.indexOf;
            r33 = ":";
            r24 = Reflect.apply(r24, r38, [r33]);
            r35 = r22[8];
            r19 = r24 === r8;
            r29 = r38;
            if (r19) { block = 530; continue; }
            r30 = r38.slice;
            r29 = Reflect.apply(r30, r38, [r12, r24]);
          case 530:
            r34 = r22[11];
            r30 = Reflect.apply(r35, r12, [r29, r34]);
            r29 = r28;
            if (r19) { block = 569; continue; }
            r36 = r38.slice;
            r4 = 1;
            r24 = r24 + r4;
            r24 = Reflect.apply(r36, r38, [r24]);
            r29 = Reflect.apply(r35, r12, [r24, r34]);
          case 569:
            if (!(r30 === r28)) { block = 580; continue; }
            r32 = r28;
            if (r29 === r28) { block = 640; continue; }
          case 580:
            if (r29 === r28) { block = 618; continue; }
            r24 = globalThis;
            r24 = H.globalValue("HermesInternal");
            r24 = r24.concat;
            r46 = r28;
            r45 = r30;
            r44 = r33;
            r43 = r29;
            r42 = r31;
            r24 = Reflect.apply(r24, r46, [r45, r44, r43, r42]);
            block = 637; continue;
          case 618:
            r29 = globalThis;
            r29 = H.globalValue("HermesInternal");
            r29 = r29.concat;
            r24 = Reflect.apply(r29, r28, [r30, r31]);
          case 637:
            r32 = r24;
          case 640:
            r24 = r25.slice;
            r4 = 1;
            r23 = r23 + r4;
            r25 = Reflect.apply(r24, r25, [r23]);
            r23 = r25.lastIndexOf;
            r33 = ":";
            r24 = Reflect.apply(r23, r25, [r33]);
            if (r24 === r8) { block = 968; continue; }
            r29 = r25.lastIndexOf;
            r23 = "]";
            r23 = Reflect.apply(r29, r25, [r23]);
            if (r24 < r23) { block = 968; continue; }
            r29 = r25.slice;
            r23 = r24 + r4;
            r30 = Reflect.apply(r29, r25, [r23]);
            r23 = r25.slice;
            r29 = Reflect.apply(r23, r25, [r12, r24]);
            if (r30 === r28) { block = 953; continue; }
            r24 = new RegExp("^[0-9]+$", "");
            r23 = r24.test;
            r23 = Reflect.apply(r23, r24, [r30]);
            r24 = globalThis;
            if (r23) { block = 826; continue; }
            r35 = H.globalValue("DOMException");
            r23 = H.globalValue("HermesInternal");
            r36 = r23.concat;
            r34 = ".";
            r31 = "the URL has an invalid port";
            r23 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r36, r23, [r31, r34]);
            r31 = void 0;
            r44 = "SyntaxError";
            r46 = r31;
            r23 = Reflect.construct(r35, [r45, r44]);
            r23 = H.isObject(r23) ? r23 : r31;
            throw r23;
          case 826:
            r23 = H.globalValue("Number");
            r31 = Reflect.apply(r23, r17, [r30]);
            r0 = 65535;
            if (r31 > r0) { block = 891; continue; }
            r0 = 80;
            r23 = "wss";
            if (!(r27 === r23)) { block = 866; continue; }
            r0 = 443;
          case 866:
            r23 = {rawHost: null, port: null};
            r23.rawHost = r29;
            r30 = null;
            if (r31 === r0) { block = 885; continue; }
            r30 = r31;
          case 885:
            r23.port = r30;
            block = 981; continue;
          case 891:
            r34 = H.globalValue("DOMException");
            r24 = H.globalValue("HermesInternal");
            r35 = r24.concat;
            r31 = ".";
            r30 = "the URL has a port above 65535";
            r24 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r35, r24, [r30, r31]);
            r30 = void 0;
            r44 = "SyntaxError";
            r46 = r30;
            r24 = Reflect.construct(r34, [r45, r44]);
            r24 = H.isObject(r24) ? r24 : r30;
            throw r24;
          case 953:
            r24 = {rawHost: null, port: null};
            r24.rawHost = r29;
            r23 = r24;
            block = 981; continue;
          case 968:
            r24 = {rawHost: null, port: null};
            r24.rawHost = r25;
            r23 = r24;
          case 981:
            r34 = r23.rawHost;
            r29 = r23.port;
            if (r34 === r28) { block = 2848; continue; }
            r23 = r34.startsWith;
            r31 = "[";
            r23 = Reflect.apply(r23, r34, [r31]);
            if (r23) { block = 2185; continue; }
            r24 = r34.includes;
            r23 = "%";
            r24 = Reflect.apply(r24, r34, [r23]);
            r23 = r34;
            if (!r24) { block = 1282; continue; }
            r35 = [];
            r25 = r22[0];
            r24 = r22[1];
            r24 = r24[0];
            r24 = Reflect.apply(r25, r17, [r24]);
            r24 = r24.utf8Encode;
            r30 = Reflect.apply(r24, r17, [r34]);
            r24 = r30.length;
            r19 = r12 < r24;
            r24 = globalThis;
            r5 = 16;
            r7 = 2;
            r1 = 37;
            r0 = 0;
            if (!r19) { block = 1230; continue; }
          case 1104:
            r39 = H.globalValue("String");
            r38 = r39.fromCharCode;
            r6 = r0 + r4;
            r36 = r30[r6];
            r2 = r0 + r7;
            r25 = r30[r2];
            r38 = Reflect.apply(r38, r39, [r36, r25]);
            r25 = r30[r0];
            r6 = r0;
            if (!(r25 === r1)) { block = 1176; continue; }
            r36 = new RegExp("^[0-9A-Fa-f]{2}$", "");
            r25 = r36.test;
            r25 = Reflect.apply(r25, r36, [r38]);
            if (r25) { block = 1192; continue; }
          case 1176:
            r36 = r35.push;
            r25 = r30[r6];
            r25 = Reflect.apply(r36, r35, [r25]);
            block = 1217; continue;
          case 1192:
            r36 = r35.push;
            r25 = H.globalValue("parseInt");
            r25 = Reflect.apply(r25, r17, [r38, r5]);
            r25 = Reflect.apply(r36, r35, [r25]);
            r6 = r2;
          case 1217:
            r0 = r6 + r4;
            r25 = r30.length;
            if (r0 < r25) { block = 1104; continue; }
          case 1230:
            r30 = r22[0];
            r25 = r22[1];
            r25 = r25[0];
            r25 = Reflect.apply(r30, r17, [r25]);
            r25 = r25.utf8Decode;
            r24 = H.globalValue("Uint8Array");
            r30 = void 0;
            r46 = r30;
            r45 = r35;
            r24 = Reflect.construct(r24, [r45]);
            r24 = H.isObject(r24) ? r24 : r30;
            r23 = Reflect.apply(r25, r17, [r24]);
          case 1282:
            r24 = r23.toLowerCase;
            r24 = Reflect.apply(r24, r23, []);
            r25 = r24.length;
            r18 = r12 < r25;
            r1 = 127;
            r36 = r23;
            r0 = 0;
            r19 = true;
            if (!r18) { block = 1357; continue; }
          case 1313:
            r23 = r24.charCodeAt;
            r23 = Reflect.apply(r23, r24, [r0]);
            r18 = r23 > r1;
            r7 = r0;
            r19 = false;
            if (r18) { block = 1357; continue; }
            r7 = r7 + r4;
            r23 = r24.length;
            r18 = r7 < r23;
            r0 = r7;
            r19 = true;
            if (r18) { block = 1313; continue; }
          case 1357:
            if (!r19) { block = 2098; continue; }
            r23 = r24.split;
            r38 = ".";
            r30 = Reflect.apply(r23, r24, [r38]);
            r25 = r30.some;
            r23 = make20523(r17);
            r23 = Reflect.apply(r25, r30, [r23]);
            if (r23) { block = 2098; continue; }
            if (r24 === r28) { block = 2017; continue; }
            r23 = r22[3];
            r17 = Reflect.apply(r23, r12, [r24]);
            if (r17) { block = 2017; continue; }
            r23 = r24.split;
            r23 = Reflect.apply(r23, r24, [r38]);
            r25 = r23.length;
            r0 = r25 - r4;
            r25 = r23[r0];
            if (!(r25 === r28)) { block = 1468; continue; }
            r25 = r23.length;
            if (!(r25 > r4)) { block = 1468; continue; }
            r25 = r23.pop;
            r25 = Reflect.apply(r25, r23, []);
          case 1468:
            r25 = r23.length;
            r0 = r25 - r4;
            r35 = r23[r0];
            r25 = new RegExp("^[0-9]+$", "");
            r23 = r25.test;
            r23 = Reflect.apply(r23, r25, [r35]);
            if (r23) { block = 1532; continue; }
            r30 = new RegExp("^0[xX][0-9A-Fa-f]*$", "");
            r25 = r30.test;
            r23 = Reflect.apply(r25, r30, [r35]);
          case 1532:
            r25 = r24;
            if (!r23) { block = 2538; continue; }
            r23 = r24.split;
            r30 = Reflect.apply(r23, r24, [r38]);
            r23 = r30.length;
            r0 = r23 - r4;
            r23 = r30[r0];
            if (!(r23 === r28)) { block = 1587; continue; }
            r23 = r30.length;
            if (!(r23 > r4)) { block = 1587; continue; }
            r23 = r30.pop;
            r23 = Reflect.apply(r23, r30, []);
          case 1587:
            r23 = r30.length;
            r7 = 4;
            if (r23 > r7) { block = 1959; continue; }
            r24 = r30.map;
            r23 = r22[5];
            r24 = Reflect.apply(r24, r30, [r23]);
            r23 = r24.length;
            r0 = r23 - r4;
            r5 = 255;
            r1 = 0;
            if (!(r12 < r0)) { block = 1665; continue; }
          case 1634:
            r23 = r24[r1];
            r0 = r1;
            if (r23 > r5) { block = 1901; continue; }
            r1 = r0 + r4;
            r23 = r24.length;
            r0 = r23 - r4;
            if (r1 < r0) { block = 1634; continue; }
          case 1665:
            r23 = r24.length;
            r0 = r23 - r4;
            r30 = r24[r0];
            r23 = r24.length;
            r0 = 5;
            r44 = r0 - r23;
            r1 = 256;
            r45 = r1;
            r0 = r45 ** r44;
            if (r30 >= r0) { block = 1843; continue; }
            r23 = r24.length;
            r0 = r23 - r4;
            r6 = 3;
            r5 = 0;
            r23 = r30;
            r30 = r23;
            if (!(r12 < r0)) { block = 1777; continue; }
          case 1734:
            r35 = r24[r5];
            r44 = r6 - r5;
            r45 = r1;
            r0 = r45 ** r44;
            r0 = r35 * r0;
            r23 = r23 + r0;
            r5 = r5 + r4;
            r39 = r24.length;
            r0 = r39 - r4;
            r30 = r23;
            if (r5 < r0) { block = 1734; continue; }
          case 1777:
            r24 = [];
            r23 = globalThis;
            r0 = 0;
          case 1785:
            r35 = r24.unshift;
            r5 = r30 % r1;
            r35 = Reflect.apply(r35, r24, [r5]);
            r39 = H.globalValue("Math");
            r35 = r39.floor;
            r5 = r30 / r1;
            r30 = Reflect.apply(r35, r39, [r5]);
            r0 = r0 + r4;
            if (r0 < r7) { block = 1785; continue; }
            r23 = r24.join;
            r25 = Reflect.apply(r23, r24, [r38]);
            block = 2538; continue;
          case 1843:
            r23 = globalThis;
            r35 = H.globalValue("DOMException");
            r23 = H.globalValue("HermesInternal");
            r30 = r23.concat;
            r24 = "the URL has an invalid IPv4 address";
            r23 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r30, r23, [r24, r38]);
            r24 = void 0;
            r44 = "SyntaxError";
            r46 = r24;
            r23 = Reflect.construct(r35, [r45, r44]);
            r23 = H.isObject(r23) ? r23 : r24;
            throw r23;
          case 1901:
            r23 = globalThis;
            r35 = H.globalValue("DOMException");
            r23 = H.globalValue("HermesInternal");
            r30 = r23.concat;
            r24 = "the URL has an invalid IPv4 address";
            r23 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r30, r23, [r24, r38]);
            r24 = void 0;
            r44 = "SyntaxError";
            r46 = r24;
            r23 = Reflect.construct(r35, [r45, r44]);
            r23 = H.isObject(r23) ? r23 : r24;
            throw r23;
          case 1959:
            r23 = globalThis;
            r35 = H.globalValue("DOMException");
            r23 = H.globalValue("HermesInternal");
            r30 = r23.concat;
            r24 = "the URL has an invalid IPv4 address";
            r23 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r30, r23, [r24, r38]);
            r24 = void 0;
            r44 = "SyntaxError";
            r46 = r24;
            r23 = Reflect.construct(r35, [r45, r44]);
            r23 = H.isObject(r23) ? r23 : r24;
            throw r23;
          case 2017:
            r23 = globalThis;
            r24 = H.globalValue("HermesInternal");
            r35 = r24.concat;
            r30 = "'";
            r24 = "the URL has an invalid host '";
            r30 = Reflect.apply(r35, r24, [r34, r30]);
            r35 = H.globalValue("DOMException");
            r23 = H.globalValue("HermesInternal");
            r24 = r23.concat;
            r23 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r24, r23, [r30, r38]);
            r24 = void 0;
            r44 = "SyntaxError";
            r46 = r24;
            r23 = Reflect.construct(r35, [r45, r44]);
            r23 = H.isObject(r23) ? r23 : r24;
            throw r23;
          case 2098:
            r23 = globalThis;
            r24 = H.globalValue("HermesInternal");
            r35 = r24.concat;
            r30 = "'";
            r24 = "internationalized host names are not supported, got '";
            r36 = Reflect.apply(r35, r24, [r36, r30]);
            r35 = H.globalValue("DOMException");
            r23 = H.globalValue("HermesInternal");
            r30 = r23.concat;
            r24 = ".";
            r23 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r30, r23, [r36, r24]);
            r24 = void 0;
            r44 = "SyntaxError";
            r46 = r24;
            r23 = Reflect.construct(r35, [r45, r44]);
            r23 = H.isObject(r23) ? r23 : r24;
            throw r23;
          case 2185:
            r23 = r34.endsWith;
            r30 = "]";
            r23 = Reflect.apply(r23, r34, [r30]);
            if (r23) { block = 2269; continue; }
            r23 = globalThis;
            r36 = H.globalValue("DOMException");
            r23 = H.globalValue("HermesInternal");
            r38 = r23.concat;
            r35 = ".";
            r24 = "the URL has an invalid IPv6 address";
            r23 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r38, r23, [r24, r35]);
            r24 = void 0;
            r44 = "SyntaxError";
            r46 = r24;
            r23 = Reflect.construct(r36, [r45, r44]);
            r23 = H.isObject(r23) ? r23 : r24;
            throw r23;
          case 2269:
            r24 = r22[6];
            r23 = r34.slice;
            r23 = Reflect.apply(r23, r34, [r4, r8]);
            r35 = Reflect.apply(r24, r12, [r23]);
            r6 = 8;
            r34 = "::";
            r5 = 16;
            r7 = 7;
            r10 = 0;
            r11 = r4;
            r2 = r8;
          case 2312:
            r23 = r35[r10];
            r9 = r10;
            r13 = r11;
            r14 = r2;
            if (!(r23 === r12)) { block = 2397; continue; }
            r3 = r9;
            if (!(r9 < r6)) { block = 2375; continue; }
            r23 = r35[r9];
            r0 = r9;
            r3 = r0;
            if (!(r23 === r12)) { block = 2375; continue; }
          case 2350:
            r1 = r0 + r4;
            r3 = r1;
            if (!(r1 < r6)) { block = 2375; continue; }
            r23 = r35[r1];
            r0 = r1;
            r3 = r0;
            if (r23 === r12) { block = 2350; continue; }
          case 2375:
            r15 = r3 - r9;
            r0 = r13;
            r1 = r14;
            if (!(r13 < r15)) { block = 2395; continue; }
            r0 = r15;
            r1 = r9;
          case 2395:
            block = 2407; continue;
          case 2397:
            r3 = r9 + r4;
            r0 = r13;
            r1 = r14;
          case 2407:
            r10 = r3;
            r11 = r0;
            r2 = r1;
            r0 = 0;
            r17 = false;
            r23 = r28;
            if (r10 < r6) { block = 2312; continue; }
          case 2427:
            r2 = r0;
            r16 = r17;
            r38 = r23;
            if (!r16) { block = 2450; continue; }
            r36 = r35[r2];
            r24 = r38;
            if (r36 === r12) { block = 2505; continue; }
          case 2450:
            if (r2 === r1) { block = 2489; continue; }
            r39 = r35[r2];
            r36 = r39.toString;
            r36 = Reflect.apply(r36, r39, [r5]);
            r36 = r38 + r36;
            r16 = false;
            r24 = r36;
            if (r2 === r7) { block = 2505; continue; }
            r24 = r36 + r33;
            r16 = false;
            block = 2505; continue;
          case 2489:
            r36 = r33;
            if (!(r2 === r12)) { block = 2499; continue; }
            r36 = r34;
          case 2499:
            r24 = r38 + r36;
            r16 = true;
          case 2505:
            r0 = r2 + r4;
            r17 = r16;
            r23 = r24;
            if (r0 < r6) { block = 2427; continue; }
            r23 = globalThis;
            r23 = H.globalValue("HermesInternal");
            r23 = r23.concat;
            r25 = Reflect.apply(r23, r31, [r24, r30]);
          case 2538:
            r23 = r37.indexOf;
            r34 = "?";
            r24 = Reflect.apply(r23, r37, [r34]);
            r17 = r24 === r8;
            r36 = r37;
            if (r17) { block = 2575; continue; }
            r23 = r37.slice;
            r36 = Reflect.apply(r23, r37, [r12, r24]);
          case 2575:
            r23 = H.scope(env);
            r31 = r36.replace;
            r35 = "/";
            r30 = new RegExp("\\\\", "g");
            r31 = Reflect.apply(r31, r36, [r30, r35]);
            r30 = r31.split;
            r31 = Reflect.apply(r30, r31, [r35]);
            r30 = r31.slice;
            r36 = Reflect.apply(r30, r31, [r4]);
            r23[0] = r36;
            r30 = [];
            r23[1] = r30;
            r31 = r36.forEach;
            r23 = make20525(r23);
            r23 = Reflect.apply(r31, r36, [r23]);
            r23 = r30.join;
            r31 = Reflect.apply(r23, r30, [r35]);
            r23 = globalThis;
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r31 = Reflect.apply(r30, r35, [r31]);
            r30 = r28;
            if (r17) { block = 2732; continue; }
            r35 = r22[8];
            r36 = r37.slice;
            r24 = r24 + r4;
            r24 = Reflect.apply(r36, r37, [r24]);
            r22 = r22[9];
            r24 = Reflect.apply(r35, r12, [r24, r22]);
            r22 = H.globalValue("HermesInternal");
            r22 = r22.concat;
            r30 = Reflect.apply(r22, r34, [r24]);
          case 2732:
            r24 = r28;
            if (r29 === r21) { block = 2755; continue; }
            r22 = H.globalValue("HermesInternal");
            r22 = r22.concat;
            r24 = Reflect.apply(r22, r33, [r29]);
          case 2755:
            r22 = H.globalValue("HermesInternal");
            r22 = r22.concat;
            r25 = Reflect.apply(r22, r28, [r25, r24]);
            r22 = {href: null, origin: null};
            r24 = H.globalValue("HermesInternal");
            r29 = r24.concat;
            r24 = "://";
            r46 = r28;
            r45 = r27;
            r44 = r24;
            r43 = r32;
            r42 = r25;
            r41 = r31;
            r40 = r30;
            r29 = Reflect.apply(r29, r46, [r45, r44, r43, r42, r41, r40]);
            r22.href = r29;
            r23 = H.globalValue("HermesInternal");
            r23 = r23.concat;
            r23 = Reflect.apply(r23, r28, [r27, r24, r25]);
            r22.origin = r23;
            return r22;
          case 2848:
            r22 = globalThis;
            r25 = H.globalValue("DOMException");
            r22 = H.globalValue("HermesInternal");
            r27 = r22.concat;
            r24 = ".";
            r23 = "the URL has no host";
            r22 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r27, r22, [r23, r24]);
            r23 = void 0;
            r44 = "SyntaxError";
            r46 = r23;
            r22 = Reflect.construct(r25, [r45, r44]);
            r22 = H.isObject(r22) ? r22 : r23;
            throw r22;
          case 2912:
            r22 = globalThis;
            r23 = H.globalValue("HermesInternal");
            r25 = r23.concat;
            r24 = "'";
            r23 = "the URL must not have a fragment, got '";
            r27 = Reflect.apply(r25, r23, [r26, r24]);
            r25 = H.globalValue("DOMException");
            r22 = H.globalValue("HermesInternal");
            r24 = r22.concat;
            r23 = ".";
            r22 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r24, r22, [r27, r23]);
            r23 = void 0;
            r44 = "SyntaxError";
            r46 = r23;
            r22 = Reflect.construct(r25, [r45, r44]);
            r22 = H.isObject(r22) ? r22 : r23;
            throw r22;
          case 2999:
            r22 = globalThis;
            r23 = H.globalValue("HermesInternal");
            r25 = r23.concat;
            r24 = "'";
            r23 = "only ws and wss URLs are supported, got '";
            r26 = Reflect.apply(r25, r23, [r26, r24]);
            r25 = H.globalValue("DOMException");
            r22 = H.globalValue("HermesInternal");
            r24 = r22.concat;
            r23 = ".";
            r22 = "[Worklets] Failed to construct 'WebSocket': ";
            r45 = Reflect.apply(r24, r22, [r26, r23]);
            r23 = void 0;
            r44 = "SyntaxError";
            r46 = r23;
            r22 = Reflect.construct(r25, [r45, r44]);
            r22 = H.isObject(r22) ? r22 : r23;
            throw r22;
        }
      }
    }, env);
  }

  // F6482 · fail
  function make6482(env) {
    return H.capture(function fail(arg1) {
      "use strict";
      const global_DOMException = H.globalValue("DOMException");
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value = Reflect.apply(get_concat, "[Worklets] Failed to construct 'WebSocket': ", ["the URL has an invalid IPv6 address", "."]);
      const value2 = Reflect.construct(global_DOMException, [value, "SyntaxError"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      throw value3;
    }, env);
  }

  // F6483 · hasForbiddenDomainCodePoint
  function make6483(env) {
    return H.capture(function hasForbiddenDomainCodePoint(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r4 = arg1;
              r1 = H.begin(r4);
              r3 = 127;
              r2 = 0;
              r0 = 32;
            case 23:
              handler = -1;
              r9 = r4;
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r9 = r1;
              if (r9 === r5) { block = 104; continue; }
              handler = 97;
              r7 = r10;
              r9 = r10.charCodeAt;
              r9 = Reflect.apply(r9, r10, [r2]);
              r6 = r9;
              if (r9 <= r0) { block = 87; continue; }
              r9 = r6;
              if (r9 === r3) { block = 87; continue; }
              r11 = r8[4];
              r10 = r11.includes;
              r9 = r7;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 87; continue; }
              block = 23; continue;
            case 87:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = true;
              return r0;
            case 97:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 104:
              handler = -1;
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

  // F6484 · parseIpv4Number
  function make6484(env) {
    return H.capture(function parseIpv4Number(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r4 = "";
            if (r7 === r4) { block = 285; continue; }
            r6 = new RegExp("^0[xX]", "");
            r5 = r6.test;
            r5 = Reflect.apply(r5, r6, [r7]);
            if (r5) { block = 105; continue; }
            r5 = r7.length;
            r1 = 1;
            r3 = r5 > r1;
            r2 = 10;
            r0 = r2;
            r5 = r7;
            if (!r3) { block = 121; continue; }
            r8 = r7.startsWith;
            r6 = "0";
            r6 = Reflect.apply(r8, r7, [r6]);
            r0 = r2;
            r5 = r7;
            if (!r6) { block = 121; continue; }
            r6 = r7.slice;
            r5 = Reflect.apply(r6, r7, [r1]);
            r0 = 8;
            block = 121; continue;
          case 105:
            r6 = r7.slice;
            r1 = 2;
            r5 = Reflect.apply(r6, r7, [r1]);
            r0 = 16;
          case 121:
            if (r5 === r4) { block = 281; continue; }
            r1 = 16;
            if (r0 === r1) { block = 174; continue; }
            r1 = 8;
            if (r0 === r1) { block = 158; continue; }
            r6 = new RegExp("^[0-9]+$", "");
            block = 172; continue;
          case 158:
            r6 = new RegExp("^[0-7]+$", "");
          case 172:
            block = 188; continue;
          case 174:
            r6 = new RegExp("^[0-9A-Fa-f]+$", "");
          case 188:
            r4 = r6.test;
            r6 = Reflect.apply(r4, r6, [r5]);
            r4 = globalThis;
            if (r6) { block = 265; continue; }
            r9 = H.globalValue("DOMException");
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r8 = ".";
            r7 = "the URL has an invalid IPv4 address";
            r6 = "[Worklets] Failed to construct 'WebSocket': ";
            r12 = Reflect.apply(r10, r6, [r7, r8]);
            r7 = void 0;
            r11 = "SyntaxError";
            r13 = r7;
            r6 = Reflect.construct(r9, [r12, r11]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 265:
            r4 = H.globalValue("parseInt");
            r3 = void 0;
            r4 = Reflect.apply(r4, r3, [r5, r0]);
            return r4;
          case 281:
            r0 = 0;
            return r0;
          case 285:
            r4 = globalThis;
            r7 = H.globalValue("DOMException");
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r6 = ".";
            r5 = "the URL has an invalid IPv4 address";
            r4 = "[Worklets] Failed to construct 'WebSocket': ";
            r12 = Reflect.apply(r8, r4, [r5, r6]);
            r5 = void 0;
            r11 = "SyntaxError";
            r13 = r5;
            r4 = Reflect.construct(r7, [r12, r11]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F6485 · parseIpv6
  function make6485(env) {
    return H.capture(function parseIpv6(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r19 = arg1;
              r5 = void 0;
              r1 = make20524(r5);
              r2 = r19[0];
              r0 = 0;
              r6 = null;
              r18 = ":";
              r17 = 0;
              r9 = null;
              r3 = 0;
              if (!(r2 === r18)) { block = 52; continue; }
              r2 = r19[1];
              r17 = 2;
              r9 = 1;
              r3 = r9;
              if (!(r2 === r18)) { block = 690; continue; }
            case 52:
              handler = -1;
              r2 = [0, 0, 0, 0, 0, 0, 0, 0];
              r7 = r19.length;
              r10 = 1;
              r16 = ".";
              r15 = "";
              r14 = globalThis;
              r13 = 16;
              r12 = 4;
              r4 = 8;
              r11 = r9;
              r8 = r3;
              r9 = r11;
              r3 = r8;
              if (!(r17 < r7)) { block = 497; continue; }
            case 110:
              handler = -1;
              r23 = r17;
              r24 = r11;
              r7 = r8;
              if (r7 === r4) { block = 686; continue; }
              r20 = r19[r23];
              if (r20 === r18) { block = 452; continue; }
              r22 = new RegExp("[0-9A-Fa-f]", "");
              r21 = r22.test;
              r20 = r19[r23];
              if (!(r20 == r6)) { block = 167; continue; }
              r20 = r15;
            case 167:
              handler = -1;
              r20 = Reflect.apply(r21, r22, [r20]);
              r27 = 0;
              r26 = 0;
              r22 = r23;
              r28 = 0;
              r21 = 0;
              r25 = r22;
              if (!r20) { block = 290; continue; }
            case 189:
              handler = -1;
              r29 = H.globalValue("parseInt");
              r20 = r19[r22];
              r29 = Reflect.apply(r29, r5, [r20, r13]);
              r20 = r26 * r13;
              r30 = r20 + r29;
              r29 = r22 + r10;
              r31 = r27 + r10;
              r28 = r31;
              r21 = r30;
              r25 = r29;
              if (!(r31 < r12)) { block = 290; continue; }
              r33 = new RegExp("[0-9A-Fa-f]", "");
              r32 = r33.test;
              r20 = r19[r29];
              if (!(r20 == r6)) { block = 264; continue; }
              r20 = r15;
            case 264:
              handler = -1;
              r20 = Reflect.apply(r32, r33, [r20]);
              r27 = r31;
              r26 = r30;
              r22 = r29;
              r28 = r27;
              r21 = r26;
              r25 = r22;
              if (r20) { block = 189; continue; }
            case 290:
              handler = -1;
              r20 = r19[r25];
              if (r20 === r16) { block = 352; continue; }
              r20 = r19[r25];
              if (r20 === r18) { block = 322; continue; }
              r22 = r19.length;
              r20 = r25;
              if (!(r20 < r22)) { block = 335; continue; }
              r22 = Reflect.apply(r1, r0, []);
            case 322:
              handler = -1;
              r20 = r25 + r10;
              r22 = r19.length;
              if (r20 === r22) { block = 348; continue; }
            case 335:
              handler = -1;
              r2[r7] = r21;
              r21 = r7 + r10;
              r22 = r24;
              block = 470; continue;
            case 348:
              handler = -1;
              r26 = Reflect.apply(r1, r0, []);
            case 352:
              handler = -1;
              if (r28 === r0) { block = 448; continue; }
              r26 = 6;
              if (r26 < r7) { block = 448; continue; }
              r26 = env;
              r26 = r26[7];
              r27 = r19.slice;
              r25 = r25 - r28;
              r25 = Reflect.apply(r27, r19, [r25]);
              r26 = Reflect.apply(r26, r0, [r25]);
              r29 = H.globalValue("Math");
              r28 = r29.floor;
              r25 = 65536;
              r27 = r26 / r25;
              r27 = Reflect.apply(r28, r29, [r27]);
              r2[r7] = r27;
              r26 = r26 % r25;
              r25 = r7 + r10;
              r2[r25] = r26;
              r25 = 2;
              r3 = r7 + r25;
              r26 = r19.length;
              r9 = r24;
              block = 497; continue;
            case 448:
              handler = -1;
              r25 = Reflect.apply(r1, r0, []);
            case 452:
              handler = -1;
              if (!(r24 === r6)) { block = 682; continue; }
              r20 = r23 + r10;
              r22 = r7 + r10;
              r21 = r22;
            case 470:
              handler = -1;
              r7 = r19.length;
              r17 = r20;
              r11 = r22;
              r8 = r21;
              r9 = r11;
              r3 = r8;
              if (r17 < r7) { block = 110; continue; }
            case 497:
              handler = -1;
              if (!(r9 === r6)) { block = 512; continue; }
              if (r3 === r4) { block = 657; continue; }
              r4 = Reflect.apply(r1, r0, []);
            case 512:
              handler = -1;
              r8 = r3 - r9;
              r7 = 7;
              if (!(r0 < r8)) { block = 657; continue; }
            case 526:
              handler = -1;
              r3 = r9 + r8;
              r14 = r3 - r10;
              r3 = r2[r14];
              r4 = [];
              r4[0] = r3;
              r3 = r2[r7];
              r4[1] = r3;
              r15 = r4;
              r3 = H.begin(r15);
              r11 = r8;
              r12 = r7;
              r4 = r15;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r4 = r3;
              r6 = r4 === r5;
              r4 = void 0;
              if (r6) { block = 588; continue; }
              r4 = r13;
            case 588:
              handler = 663;
              r2[r12] = r4;
              handler = -1;
              r13 = void 0;
              r4 = r6;
              if (r6) { block = 625; continue; }
              step = H.next(r3); if (step) { r16 = step.value; } else { r3 = r16 = void 0; };
              r15 = r3;
              r15 = r15 === r5;
              r13 = void 0;
              r4 = r15;
              if (r15) { block = 625; continue; }
              r13 = r16;
              r4 = r15;
            case 625:
              handler = 659;
              r2[r14] = r13;
              handler = -1;
              if (r4) { block = 638; continue; }
              r13 = r3;
              H.close(r13, false);
            case 638:
              handler = -1;
              r12 = r12 - r10;
              if (r12 === r0) { block = 657; continue; }
              r8 = r11 - r10;
              r7 = r12;
              if (r0 < r8) { block = 526; continue; }
            case 657:
              handler = -1;
              return r2;
            case 659:
              handler = -1;
              r2 = caught;
              block = 674; continue;
            case 663:
              handler = -1;
              r2 = caught;
              r4 = r6;
              block = 674; continue;
              r2 = caught;
              r4 = void 0;
            case 674:
              handler = -1;
              if (r4) { block = 680; continue; }
              H.close(r3, true);
            case 680:
              handler = -1;
              throw r2;
            case 682:
              handler = -1;
              r2 = Reflect.apply(r1, r0, []);
            case 686:
              handler = -1;
              r2 = Reflect.apply(r1, r0, []);
            case 690:
              handler = -1;
              r0 = Reflect.apply(r1, r0, []);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F6486 · parseIpv6EmbeddedIpv4
  function make6486(env) {
    return H.capture(function parseIpv6EmbeddedIpv4(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = arg1;
              r8 = void 0;
              r1 = void 0;
              r9 = void 0;
              r3 = r4.split;
              r2 = ".";
              r2 = Reflect.apply(r3, r4, [r2]);
              r4 = r2.length;
              r3 = 4;
              if (!(r4 === r3)) { block = 177; continue; }
              r5 = 0;
              r1 = 0;
              r7 = r2;
              r3 = H.begin(r7);
              r6 = globalThis;
              r4 = 256;
              r2 = 255;
            case 64:
              handler = -1;
              r10 = r7;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r10 = r3;
              if (r10 === r8) { block = 175; continue; }
              handler = 168;
              r9 = r12;
              r11 = new RegExp("^(0|[1-9][0-9]{0,2})$", "");
              r10 = r11.test;
              r10 = Reflect.apply(r10, r11, [r12]);
              if (!r10) { block = 153; continue; }
              r11 = H.globalValue("Number");
              r10 = r9;
              r10 = Reflect.apply(r11, r8, [r10]);
              if (r10 > r2) { block = 153; continue; }
              r10 = r1;
              r12 = H.globalValue("Number");
              r11 = r9;
              r11 = Reflect.apply(r12, r8, [r11]);
              r10 = r10 * r4;
              r1 = r10 + r11;
              block = 64; continue;
            case 153:
              handler = 168;
              r4 = r0[2];
              r2 = "the URL has an invalid IPv6 address";
              r2 = Reflect.apply(r4, r5, [r2]);
            case 168:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 175:
              handler = -1;
              return r1;
            case 177:
              handler = -1;
              r2 = r0[2];
              r1 = "the URL has an invalid IPv6 address";
              r0 = 0;
              r0 = Reflect.apply(r2, r0, [r1]);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F6487 · percentEncode
  function make6487(env) {
    return H.capture(function percentEncode(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r9 = arg2;
              r8 = void 0;
              r10 = void 0;
              r0 = "";
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[0];
              r1 = Reflect.apply(r2, r8, [r1]);
              r2 = r1.utf8Encode;
              r1 = arg1;
              r1 = Reflect.apply(r2, r8, [r1]);
              r7 = r1;
              r2 = H.begin(r7);
              r6 = 16;
              r5 = "0";
              r4 = 2;
              r3 = globalThis;
              r1 = "%";
            case 71:
              handler = -1;
              r11 = r7;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r8) { block = 185; continue; }
              handler = 178;
              r10 = r11;
              r12 = r0;
              r11 = Reflect.apply(r9, r8, [r11]);
              if (r11) { block = 121; continue; }
              r14 = H.globalValue("String");
              r13 = r14.fromCharCode;
              r11 = r10;
              r11 = Reflect.apply(r13, r14, [r11]);
              block = 172; continue;
            case 121:
              handler = 178;
              r14 = r10;
              r13 = r14.toString;
              r14 = Reflect.apply(r13, r14, [r6]);
              r13 = r14.toUpperCase;
              r14 = Reflect.apply(r13, r14, []);
              r13 = r14.padStart;
              r14 = Reflect.apply(r13, r14, [r4, r5]);
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r11 = Reflect.apply(r13, r1, [r14]);
            case 172:
              handler = 178;
              r0 = r12 + r11;
              block = 71; continue;
            case 178:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 185:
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

  // F6488 · isSpecialQueryByte
  function make6488(env) {
    return H.capture(function isSpecialQueryByte(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r0 = 32;
      r2 = r3 < r0;
      if (!(r2)) {
        r0 = 126;
        r2 = r3 > r0;
      }
      if (!(r2)) {
        r5 = [32, 34, 35, 60, 62];
        r4 = r5.includes;
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      if (!(r2)) {
        r0 = 39;
        r2 = r3 === r0;
      }
      return r2;
    }, env);
  }

  // F6489 · isPathByte
  function make6489(env) {
    return H.capture(function isPathByte(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r0 = 32;
      r2 = r5 < r0;
      if (!(r2)) {
        r0 = 126;
        r2 = r5 > r0;
      }
      if (!(r2)) {
        r4 = [32, 34, 35, 60, 62];
        r3 = r4.includes;
        r2 = Reflect.apply(r3, r4, [r5]);
      }
      if (!(r2)) {
        r4 = [63, 94, 96, 123, 125];
        r3 = r4.includes;
        r2 = Reflect.apply(r3, r4, [r5]);
      }
      return r2;
    }, env);
  }

  // F6490 · isUserinfoByte
  function make6490(env) {
    return H.capture(function isUserinfoByte(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r0 = 32;
      r2 = r5 < r0;
      if (!(r2)) {
        r0 = 126;
        r2 = r5 > r0;
      }
      if (!(r2)) {
        r4 = [32, 34, 35, 60, 62];
        r3 = r4.includes;
        r2 = Reflect.apply(r3, r4, [r5]);
      }
      if (!(r2)) {
        r4 = [63, 94, 96, 123, 125];
        r3 = r4.includes;
        r2 = Reflect.apply(r3, r4, [r5]);
      }
      if (!(r2)) {
        r4 = [47, 58, 59, 61, 64, 91, 92, 93, 124];
        r3 = r4.includes;
        r2 = Reflect.apply(r3, r4, [r5]);
      }
      return r2;
    }, env);
  }

  // F20523
  function make20523(env) {
    return H.capture(function fn20523(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = r2.startsWith;
      r0 = "xn--";
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F20524 · invalid
  function make20524(env) {
    return H.capture(function invalid() {
      "use strict";
      const global_DOMException = H.globalValue("DOMException");
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value = Reflect.apply(get_concat, "[Worklets] Failed to construct 'WebSocket': ", ["the URL has an invalid IPv6 address", "."]);
      const value2 = Reflect.construct(global_DOMException, [value, "SyntaxError"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      throw value3;
    }, env);
  }

  // F20525
  function make20525(env) {
    return H.capture(function fn20525(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r8 = arg1;
      r4 = r3[0];
      r4 = r4.length;
      r0 = 1;
      r0 = r4 - r0;
      r4 = arg2;
      r2 = r4 === r0;
      r4 = r8.toLowerCase;
      r5 = Reflect.apply(r4, r8, []);
      r4 = "..";
      if (!(r5 === r4)) {
        r4 = ".%2e";
        if (!(r5 === r4)) {
          r4 = "%2e.";
          if (!(r5 === r4)) {
            r4 = "%2e%2e";
            if (!(r5 === r4)) {
              r4 = ".";
              if (!(r5 === r4)) {
                r4 = "%2e";
                if (!(r5 === r4)) {
                  r6 = r3[1];
                  r5 = r6.push;
                  r4 = env.p;
                  r7 = r4[8];
                  r4 = r4[10];
                  r0 = 0;
                  r4 = Reflect.apply(r7, r0, [r8, r4]);
                  r4 = Reflect.apply(r5, r6, [r4]);
                  r1 = void 0;
                  return r1;
                }
              }
              if (r2) {
                r6 = r3[1];
                r5 = r6.push;
                r4 = "";
                r4 = Reflect.apply(r5, r6, [r4]);
              }
              r1 = void 0;
              return r1;
            }
          }
        }
      }
      r5 = r3[1];
      r3 = r5.pop;
      r3 = Reflect.apply(r3, r5, []);
      if (r2) {
        r4 = r5.push;
        r3 = "";
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  return make699(void 0);
};

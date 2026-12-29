// Metro 137 · parseHermesStack
module.exports = function(H) {
  // F138
  function make138(env) {
    return H.capture(function module137(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4143(scope);
      const value2 = new RegExp("^ {4}at (.+?)(?: \\((native)\\)?| \\((address at )?(.*?):(\\d+):(\\d+)\\))$", "");
      scope[0] = value2;
      const value3 = new RegExp("^ {4}... skipping (\\d+) frames$", "");
      scope[1] = value3;
      const value4 = new RegExp("^ {4}at .*$", "");
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F4143 · parseHermesStack
  function make4143(env) {
    return H.capture(function parseHermesStack(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r13 = arg1;
            r12 = r13.split;
            r11 = new RegExp("\\n", "");
            r13 = Reflect.apply(r12, r13, [r11]);
            r14 = [];
            r12 = r13.length;
            r8 = 0;
            r10 = r8 < r12;
            r2 = -1;
            r7 = 1;
            r18 = globalThis;
            r1 = 10;
            r17 = "InternalBytecode.js";
            r16 = "address at ";
            r15 = "native";
            r3 = 0;
            r6 = r2;
            r12 = r14;
            if (!r10) { block = 565; continue; }
          case 89:
            r24 = r13[r3];
            r5 = r3;
            r4 = r2;
            r11 = r14;
            r0 = r4;
            r20 = r11;
            if (!r24) { block = 537; continue; }
            r22 = r24.match;
            r21 = r19[0];
            r27 = Reflect.apply(r22, r24, [r21]);
            if (r27) { block = 199; continue; }
            r22 = r24.match;
            r21 = r19[1];
            r23 = Reflect.apply(r22, r24, [r21]);
            r22 = void 0;
            if (!r23) { block = 486; continue; }
            r21 = {type: "SKIPPED", count: null};
            r26 = H.globalValue("Number");
            r25 = r26.parseInt;
            r23 = r23[1];
            r23 = Reflect.apply(r25, r26, [r23, r1]);
            r21.count = r23;
            r22 = r21;
            block = 486; continue;
          case 199:
            r21 = {type: "FRAME", functionName: null, location: null};
            r23 = r27[1];
            r21.functionName = r23;
            r23 = r27[2];
            if (r23 === r15) { block = 469; continue; }
            r23 = r27[3];
            if (r23 === r16) { block = 311; continue; }
            r23 = {type: "SOURCE", sourceUrl: null, line1Based: null, column1Based: null};
            r25 = r27[4];
            r23.sourceUrl = r25;
            r28 = H.globalValue("Number");
            r26 = r28.parseInt;
            r25 = r27[5];
            r25 = Reflect.apply(r26, r28, [r25, r1]);
            r23.line1Based = r25;
            r28 = H.globalValue("Number");
            r26 = r28.parseInt;
            r25 = r27[6];
            r25 = Reflect.apply(r26, r28, [r25, r1]);
            r23.column1Based = r25;
            block = 467; continue;
          case 311:
            r25 = r27[4];
            if (r25 === r17) { block = 391; continue; }
            r25 = {type: "BYTECODE", sourceUrl: null, line1Based: null, virtualOffset0Based: null};
            r26 = r27[4];
            r25.sourceUrl = r26;
            r29 = H.globalValue("Number");
            r28 = r29.parseInt;
            r26 = r27[5];
            r26 = Reflect.apply(r28, r29, [r26, r1]);
            r25.line1Based = r26;
            r29 = H.globalValue("Number");
            r28 = r29.parseInt;
            r26 = r27[6];
            r26 = Reflect.apply(r28, r29, [r26, r1]);
            r25.virtualOffset0Based = r26;
            block = 464; continue;
          case 391:
            r26 = {type: "INTERNAL_BYTECODE", sourceUrl: null, line1Based: null, virtualOffset0Based: null};
            r28 = r27[4];
            r26.sourceUrl = r28;
            r30 = H.globalValue("Number");
            r29 = r30.parseInt;
            r28 = r27[5];
            r28 = Reflect.apply(r29, r30, [r28, r1]);
            r26.line1Based = r28;
            r29 = H.globalValue("Number");
            r28 = r29.parseInt;
            r27 = r27[6];
            r27 = Reflect.apply(r28, r29, [r27, r1]);
            r26.virtualOffset0Based = r27;
            r25 = r26;
          case 464:
            r23 = r25;
          case 467:
            block = 479; continue;
          case 469:
            r23 = {type: "NATIVE"};
          case 479:
            r21.location = r23;
            r22 = r21;
          case 486:
            if (r22) { block = 521; continue; }
            r23 = r19[2];
            r21 = r23.test;
            r21 = Reflect.apply(r21, r23, [r24]);
            r0 = r4;
            r20 = r11;
            if (r21) { block = 537; continue; }
            r20 = [];
            r0 = r5;
            block = 537; continue;
          case 521:
            r21 = r11.push;
            r21 = Reflect.apply(r21, r11, [r22]);
            r0 = r4;
            r20 = r11;
          case 537:
            r3 = r5 + r7;
            r11 = r13.length;
            r2 = r0;
            r14 = r20;
            r6 = r2;
            r12 = r14;
            if (r3 < r11) { block = 89; continue; }
          case 565:
            r11 = r13.slice;
            r6 = r6 + r7;
            r14 = Reflect.apply(r11, r13, [r8, r6]);
            r13 = r14.join;
            r11 = "\n";
            r13 = Reflect.apply(r13, r14, [r11]);
            r11 = {message: null, entries: null};
            r11.message = r13;
            r11.entries = r12;
            return r11;
        }
      }
    }, env);
  }

  return make138(void 0);
};

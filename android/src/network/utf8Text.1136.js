// Metro 1136 · utf8Text
module.exports = function(H) {
  // F1137
  function make1137(env) {
    return H.capture(function module1136(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TEXT_PREVIEW_MAX_BYTES = void 0;
      exports.utf8Text = make8428(scope);
      exports.TEXT_PREVIEW_MAX_BYTES = 524288;
      scope[0] = 524288;
      return void 0;
    }, env);
  }

  // F8428 · utf8Text
  function make8428(env) {
    return H.capture(function utf8Text(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r32 = arguments[1];
            r26 = void 0;
            if (!(r32 === r26)) { block = 16; continue; }
            r27 = env;
            r32 = r27[0];
          case 16:
            r31 = arg1;
            r27 = r31.byteLength;
            r26 = r27 > r32;
            if (r26) { block = 38; continue; }
            r32 = r31.byteLength;
          case 38:
            r13 = 0;
            r23 = r13 < r32;
            r27 = "";
            r30 = globalThis;
            r6 = 1;
            r29 = "�";
            r10 = 63;
            r11 = 6;
            r12 = 192;
            r22 = 128;
            r14 = 31;
            r15 = 15;
            r16 = 2;
            r17 = 7;
            r18 = 3;
            r19 = 248;
            r20 = 240;
            r21 = 224;
            r28 = r27;
            if (!r23) { block = 349; continue; }
          case 104:
            r37 = r31[r13];
            r7 = r13;
            r35 = r27;
            if (r37 < r22) { block = 308; continue; }
            r8 = r37 & r21;
            if (r8 === r12) { block = 176; continue; }
            r8 = r37 & r20;
            if (r8 === r21) { block = 167; continue; }
            r8 = r37 & r19;
            if (r8 === r20) { block = 158; continue; }
            r33 = r35 + r29;
            r8 = r7 + r6;
            block = 333; continue;
          case 158:
            r4 = r37 & r17;
            r9 = r18;
            block = 183; continue;
          case 167:
            r4 = r37 & r15;
            r9 = r16;
            block = 183; continue;
          case 176:
            r4 = r37 & r14;
            r9 = r6;
          case 183:
            r1 = r7 + r9;
            if (r1 >= r32) { block = 302; continue; }
            r0 = r4;
            r23 = true;
            r4 = r0;
            r1 = r6;
            if (!(r1 <= r9)) { block = 258; continue; }
          case 206:
            r3 = r7 + r1;
            r34 = r31[r3];
            r5 = r34 & r12;
            r3 = r1;
            r2 = r0;
            r23 = false;
            r4 = r2;
            if (!(r5 === r22)) { block = 258; continue; }
            r5 = r34 & r10;
            r2 = r2 << r11;
            r0 = r2 | r5;
            r1 = r3 + r6;
            r23 = true;
            r4 = r0;
            if (r1 <= r9) { block = 206; continue; }
          case 258:
            if (r23) { block = 271; continue; }
            r33 = r35 + r29;
            r8 = r7 + r6;
            block = 333; continue;
          case 271:
            r36 = H.globalValue("String");
            r34 = r36.fromCodePoint;
            r34 = Reflect.apply(r34, r36, [r4]);
            r33 = r35 + r34;
            r9 = r9 + r6;
            r8 = r7 + r9;
            block = 333; continue;
          case 302:
            r28 = r35 + r29;
            block = 349; continue;
          case 308:
            r36 = H.globalValue("String");
            r34 = r36.fromCharCode;
            r34 = Reflect.apply(r34, r36, [r37]);
            r33 = r35 + r34;
            r8 = r7 + r6;
          case 333:
            r13 = r8;
            r27 = r33;
            r28 = r27;
            if (r13 < r32) { block = 104; continue; }
          case 349:
            r27 = {text: null, truncated: null};
            r27.text = r28;
            r27.truncated = r26;
            return r27;
        }
      }
    }, env);
  }

  return make1137(void 0);
};

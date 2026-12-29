// Metro 1215 · deliverableFileName
module.exports = function(H) {
  // F1216
  function make1216(env) {
    return H.capture(function module1215(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deliverableFileName = make9301(void 0);
      return void 0;
    }, env);
  }

  // F9301 · deliverableFileName
  function make9301(env) {
    return H.capture(function deliverableFileName(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r4 = r3.trim;
            r8 = Reflect.apply(r4, r3, []);
            r5 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r6 = r8.lastIndexOf;
            r4 = "/";
            r6 = Reflect.apply(r6, r8, [r4]);
            r10 = r8.lastIndexOf;
            r4 = "\\";
            r4 = Reflect.apply(r10, r8, [r4]);
            r6 = Reflect.apply(r7, r9, [r6, r4]);
            r0 = 0;
            r4 = r8;
            if (!(r6 >= r0)) { block = 89; continue; }
            r7 = r8.slice;
            r1 = 1;
            r6 = r6 + r1;
            r4 = Reflect.apply(r7, r8, [r6]);
          case 89:
            r7 = r4.lastIndexOf;
            r6 = ".";
            r8 = Reflect.apply(r7, r4, [r6]);
            r7 = r4;
            if (r8 <= r0) { block = 166; continue; }
            r4 = r7.length;
            r1 = 1;
            r1 = r4 - r1;
            if (r8 === r1) { block = 166; continue; }
            r4 = {stem: null, suffix: null};
            r6 = r7.slice;
            r6 = Reflect.apply(r6, r7, [r0, r8]);
            r4.stem = r6;
            r6 = r7.slice;
            r6 = Reflect.apply(r6, r7, [r8]);
            r4.suffix = r6;
            block = 183; continue;
          case 166:
            r6 = {stem: null, suffix: ""};
            r6.stem = r7;
            r4 = r6;
          case 183:
            r8 = r4.stem;
            r7 = r4.suffix;
            r6 = "";
            if (r8 === r6) { block = 446; continue; }
            r4 = arg2;
            r12 = 0;
            if (!(typeof r4 === "number")) { block = 253; continue; }
            r10 = H.globalValue("Number");
            r9 = r10.isInteger;
            r9 = Reflect.apply(r9, r10, [r4]);
            r12 = 0;
            if (!r9) { block = 253; continue; }
            r2 = r4 > r0;
            r12 = 0;
            if (!r2) { block = 253; continue; }
            r12 = r4;
          case 253:
            r9 = [];
            if (!(r12 > r0)) { block = 291; continue; }
            r10 = r9.push;
            r4 = H.globalValue("HermesInternal");
            r11 = r4.concat;
            r4 = "turn";
            r4 = Reflect.apply(r11, r4, [r12]);
            r4 = Reflect.apply(r10, r9, [r4]);
          case 291:
            r4 = arg3;
            r12 = 0;
            if (!(typeof r4 === "number")) { block = 341; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isInteger;
            r10 = Reflect.apply(r10, r11, [r4]);
            r12 = 0;
            if (!r10) { block = 341; continue; }
            r1 = 1;
            r2 = r4 > r1;
            r12 = 0;
            if (!r2) { block = 341; continue; }
            r12 = r4;
          case 341:
            if (!(r12 > r0)) { block = 375; continue; }
            r10 = r9.push;
            r4 = H.globalValue("HermesInternal");
            r11 = r4.concat;
            r4 = "v";
            r4 = Reflect.apply(r11, r4, [r12]);
            r4 = Reflect.apply(r10, r9, [r4]);
          case 375:
            r4 = r9.length;
            if (r4 === r0) { block = 427; continue; }
            r4 = r9.join;
            r10 = "-";
            r14 = Reflect.apply(r4, r9, [r10]);
            r4 = H.globalValue("HermesInternal");
            r4 = r4.concat;
            r17 = r6;
            r16 = r8;
            r15 = r10;
            r13 = r7;
            r4 = Reflect.apply(r4, r17, [r16, r15, r14, r13]);
            block = 444; continue;
          case 427:
            r5 = H.globalValue("HermesInternal");
            r5 = r5.concat;
            r4 = Reflect.apply(r5, r6, [r8, r7]);
          case 444:
            return r4;
          case 446:
            return r3;
        }
      }
    }, env);
  }

  return make1216(void 0);
};

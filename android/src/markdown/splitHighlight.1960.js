// Metro 1960 · splitHighlight
module.exports = function(H) {
  // F1961
  function make1961(env) {
    return H.capture(function module1960(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.splitHighlight = make13745(void 0);
      return void 0;
    }, env);
  }

  // F13745 · splitHighlight
  function make13745(env) {
    return H.capture(function splitHighlight(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r7 = arg2;
            if (r7) { block = 33; continue; }
            r3 = {text: null, hit: false};
            r3.text = r2;
            r1 = [];
            r1[0] = r3;
            return r1;
          case 33:
            r1 = r2.toLowerCase;
            r5 = Reflect.apply(r1, r2, []);
            r1 = r7.toLowerCase;
            r4 = Reflect.apply(r1, r7, []);
            r1 = [];
            r0 = 0;
            r3 = 0;
          case 59:
            r6 = r5.indexOf;
            r9 = Reflect.apply(r6, r5, [r4, r3]);
            r6 = r3;
            if (r9 < r0) { block = 167; continue; }
            if (!(r9 > r6)) { block = 116; continue; }
            r10 = r1.push;
            r8 = {text: null, hit: false};
            r11 = r2.slice;
            r11 = Reflect.apply(r11, r2, [r6, r9]);
            r8.text = r11;
            r8 = Reflect.apply(r10, r1, [r8]);
          case 116:
            r10 = r1.push;
            r8 = {text: null, hit: true};
            r12 = r2.slice;
            r11 = r7.length;
            r11 = r9 + r11;
            r11 = Reflect.apply(r12, r2, [r9, r11]);
            r8.text = r11;
            r8 = Reflect.apply(r10, r1, [r8]);
            r8 = r7.length;
            r3 = r9 + r8;
            block = 59; continue;
          case 167:
            r3 = r2.length;
            if (!(r6 < r3)) { block = 210; continue; }
            r4 = r1.push;
            r3 = {text: null, hit: false};
            r5 = r2.slice;
            r5 = Reflect.apply(r5, r2, [r6]);
            r3.text = r5;
            r3 = Reflect.apply(r4, r1, [r3]);
          case 210:
            r3 = r1.length;
            if (r3 > r0) { block = 244; continue; }
            r3 = {text: null, hit: false};
            r3.text = r2;
            r2 = [];
            r2[0] = r3;
            r1 = r2;
          case 244:
            return r1;
        }
      }
    }, env);
  }

  return make1961(void 0);
};

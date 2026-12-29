// Metro 2839 · draftEchoTail
module.exports = function(H) {
  // F2840
  function make2840(env) {
    return H.capture(function module2839(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DRAFT_ECHO_TAIL_SLACK = void 0;
      exports.DRAFT_ECHO_WINDOW_MS = void 0;
      exports.draftEchoTail = make18488(scope);
      exports.DRAFT_ECHO_WINDOW_MS = 600;
      scope[0] = 600;
      exports.DRAFT_ECHO_TAIL_SLACK = 8;
      scope[1] = 8;
      return void 0;
    }, env);
  }

  // F18488 · draftEchoTail
  function make18488(env) {
    return H.capture(function draftEchoTail(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r7 = arguments[3];
            r4 = void 0;
            if (!(r7 === r4)) { block = 16; continue; }
            r7 = r10[0];
          case 16:
            r5 = arg1;
            if (!r5) { block = 30; continue; }
            r6 = r5.text;
            if (r6) { block = 34; continue; }
          case 30:
            r4 = null;
            return r4;
          case 34:
            r8 = arg3;
            r6 = r5.at;
            r6 = r8 - r6;
            if (r6 > r7) { block = 261; continue; }
            r6 = arg2;
            r8 = r6.length;
            r7 = r5.text;
            r7 = r7.length;
            if (r8 < r7) { block = 257; continue; }
            r7 = r5.text;
            r7 = r7.length;
            r1 = 0;
            r4 = r1 < r7;
            r2 = 0;
            if (!r4) { block = 167; continue; }
            r8 = r6[0];
            r7 = r5.text;
            r7 = r7[0];
            r3 = 1;
            r0 = 0;
            r2 = 0;
            if (!(r8 === r7)) { block = 167; continue; }
          case 123:
            r1 = r0 + r3;
            r7 = r5.text;
            r7 = r7.length;
            r2 = r1;
            if (!(r1 < r7)) { block = 167; continue; }
            r8 = r6[r1];
            r7 = r5.text;
            r7 = r7[r1];
            r0 = r1;
            r2 = r0;
            if (r8 === r7) { block = 123; continue; }
          case 167:
            r7 = globalThis;
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r4 = r10[1];
            r10 = H.globalValue("Math");
            r7 = r10.floor;
            r11 = r5.text;
            r11 = r11.length;
            r0 = 2;
            r0 = r11 / r0;
            r7 = Reflect.apply(r7, r10, [r0]);
            r7 = Reflect.apply(r8, r9, [r4, r7]);
            r5 = r5.text;
            r5 = r5.length;
            r5 = r5 - r7;
            if (r2 < r5) { block = 253; continue; }
            r5 = r6.slice;
            r5 = Reflect.apply(r5, r6, [r2]);
            return r5;
          case 253:
            r4 = null;
            return r4;
          case 257:
            r4 = null;
            return r4;
          case 261:
            r4 = null;
            return r4;
        }
      }
    }, env);
  }

  return make2840(void 0);
};

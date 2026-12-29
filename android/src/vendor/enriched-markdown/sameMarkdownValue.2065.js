// Metro 2065 · sameMarkdownValue
module.exports = function(H) {
  // F2066
  function make2066(env) {
    return H.capture(function module2065(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_sameMarkdownValue = make14481(scope);
      scope[2] = fn_sameMarkdownValue;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.parseBlocksAppended = make14483(scope);
      exports.reusableBlockCount = make14482(scope);
      exports.sameMarkdownValue = fn_sameMarkdownValue;
      return void 0;
    }, env);
  }

  // F14481 · sameMarkdownValue
  function make14481(env) {
    return H.capture(function sameMarkdownValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = arg2;
              r6 = void 0;
              r7 = void 0;
              if (r4 === r3) { block = 418; continue; }
              if (!(typeof r4 === "number")) { block = 33; continue; }
              if (typeof r3 === "number") { block = 377; continue; }
            case 33:
              handler = -1;
              if (!r4) { block = 373; continue; }
              if (!r3) { block = 373; continue; }
              if (!(typeof r4 === "object")) { block = 373; continue; }
              if (!(typeof r3 === "object")) { block = 373; continue; }
              r2 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r1 = Reflect.apply(r0, r1, [r4]);
              r5 = H.globalValue("Array");
              r0 = r5.isArray;
              r0 = Reflect.apply(r0, r5, [r3]);
              if (!(r1 === r0)) { block = 369; continue; }
              r5 = env;
              if (!r1) { block = 114; continue; }
              if (r0) { block = 289; continue; }
            case 114:
              handler = -1;
              r1 = H.globalValue("Object");
              r0 = r1.keys;
              r8 = Reflect.apply(r0, r1, [r4]);
              r1 = H.globalValue("Object");
              r0 = r1.keys;
              r0 = Reflect.apply(r0, r1, [r3]);
              r1 = r8.length;
              r0 = r0.length;
              if (!(r1 === r0)) { block = 285; continue; }
              r0 = r8;
              r1 = H.begin(r0);
            case 169:
              handler = -1;
              r8 = r0;
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r8 = r1;
              if (r8 === r6) { block = 281; continue; }
              handler = 274;
              r7 = r10;
              r8 = H.globalValue("Object");
              r8 = r8.prototype;
              r9 = r8.hasOwnProperty;
              r8 = r9.call;
              if (r8 === Function.prototype.call) { block = 220; continue; }
              r8 = Reflect.apply(r8, r9, [r3, r10]);
              block = 225; continue;
            case 220:
              handler = 274;
              r8 = Reflect.apply(r9, r3, [r10]);
            case 225:
              handler = 274;
              if (r8) { block = 238; continue; }
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              r8 = false;
              return r8;
            case 238:
              handler = 274;
              r10 = r5[2];
              r8 = r7;
              r9 = r4[r8];
              r8 = r3[r8];
              r8 = Reflect.apply(r10, r6, [r9, r8]);
              if (r8) { block = 272; continue; }
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              r8 = false;
              return r8;
            case 272:
              handler = 274;
              block = 169; continue;
            case 274:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 281:
              handler = -1;
              r0 = true;
              return r0;
            case 285:
              handler = -1;
              r0 = false;
              return r0;
            case 289:
              handler = -1;
              r1 = r4.length;
              r0 = r3.length;
              if (!(r1 === r0)) { block = 365; continue; }
              r0 = r4.length;
              r2 = 0;
              r0 = r2 < r0;
              r1 = 1;
              if (!r0) { block = 361; continue; }
            case 320:
              handler = -1;
              r8 = r5[2];
              r7 = r4[r2];
              r0 = r3[r2];
              r7 = Reflect.apply(r8, r6, [r7, r0]);
              r0 = r2;
              if (r7) { block = 348; continue; }
              r7 = false;
              return r7;
            case 348:
              handler = -1;
              r2 = r0 + r1;
              r0 = r4.length;
              if (r2 < r0) { block = 320; continue; }
            case 361:
              handler = -1;
              r0 = true;
              return r0;
            case 365:
              handler = -1;
              r0 = false;
              return r0;
            case 369:
              handler = -1;
              r0 = false;
              return r0;
            case 373:
              handler = -1;
              r0 = false;
              return r0;
            case 377:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Number");
              r0 = r2.isNaN;
              r0 = Reflect.apply(r0, r2, [r4]);
              if (!r0) { block = 416; continue; }
              r2 = H.globalValue("Number");
              r1 = r2.isNaN;
              r0 = Reflect.apply(r1, r2, [r3]);
            case 416:
              handler = -1;
              return r0;
            case 418:
              handler = -1;
              r0 = true;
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

  // F14482 · reusableBlockCount
  function make14482(env) {
    return H.capture(function reusableBlockCount(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            r8 = arg2;
            r5 = globalThis;
            r10 = H.globalValue("Math");
            r7 = r10.min;
            r6 = r9.length;
            r5 = r8.length;
            r7 = Reflect.apply(r7, r10, [r6, r5]);
            r1 = 0;
            r4 = r1 < r7;
            r2 = 0;
            if (!r4) { block = 117; continue; }
            r6 = env;
            r11 = r6[2];
            r10 = r9[0];
            r5 = r8[0];
            r4 = void 0;
            r5 = Reflect.apply(r11, r4, [r10, r5]);
            r3 = 1;
            r0 = 0;
            r2 = 0;
            if (!r5) { block = 117; continue; }
          case 79:
            r1 = r0 + r3;
            r2 = r1;
            if (!(r1 < r7)) { block = 117; continue; }
            r11 = r6[2];
            r10 = r9[r1];
            r5 = r8[r1];
            r5 = Reflect.apply(r11, r4, [r10, r5]);
            r0 = r1;
            r2 = r0;
            if (r5) { block = 79; continue; }
          case 117:
            return r2;
        }
      }
    }, env);
  }

  // F14483 · parseBlocksAppended
  function make14483(env) {
    return H.capture(function parseBlocksAppended(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r5 = env;
      r9 = arg1;
      r7 = arg2;
      if (r9) {
        r6 = r9.text;
        if (!(r6 === r7)) {
          r6 = r9.text;
          if (r6) {
            r8 = r7.length;
            r6 = r9.text;
            r6 = r6.length;
            if (!(!(r8 > r6))) {
              r8 = r7.startsWith;
              r6 = r9.text;
              r6 = Reflect.apply(r8, r7, [r6]);
              if (r6) {
                r6 = r9.starts;
                r6 = r6.length;
                r1 = 2;
                if (!(!(r6 >= r1))) {
                  r10 = H.scope(null);
                  r6 = r9.starts;
                  r6 = r6.length;
                  r0 = r6 - r1;
                  r6 = r9.starts;
                  r11 = r6[r0];
                  r10[0] = r11;
                  r1 = 0;
                  r3 = r0 > r1;
                  if (!(!(r1 < r0))) {
                    r6 = r9.starts;
                    r2 = 1;
                    r2 = r0 - r2;
                    r6 = r6[r2];
                    r3 = r6 === r11;
                  }
                  if (!(r3)) {
                    r8 = r5[0];
                    r6 = r5[1];
                    r6 = r6[0];
                    r3 = void 0;
                    r6 = Reflect.apply(r8, r3, [r6]);
                    r8 = r6.parseBlocksWithOffsets;
                    r6 = r7.slice;
                    r6 = Reflect.apply(r6, r7, [r11]);
                    r8 = Reflect.apply(r8, r3, [r6]);
                    r6 = r8.blocks;
                    r12 = r6[0];
                    if (r12) {
                      r11 = r5[2];
                      r6 = r9.blocks;
                      r6 = r6[r0];
                      r6 = Reflect.apply(r11, r3, [r12, r6]);
                      if (r6) {
                        r6 = {text: null, starts: null, blocks: null};
                        r6.text = r7;
                        r12 = r9.starts;
                        r11 = r12.slice;
                        r12 = Reflect.apply(r11, r12, [r1, r0]);
                        r11 = r12.concat;
                        r14 = r8.starts;
                        r13 = r14.map;
                        r10 = make25227(r10);
                        r10 = Reflect.apply(r13, r14, [r10]);
                        r10 = Reflect.apply(r11, r12, [r10]);
                        r6.starts = r10;
                        r10 = r9.blocks;
                        r9 = r10.slice;
                        r10 = Reflect.apply(r9, r10, [r1, r0]);
                        r9 = r10.concat;
                        r8 = r8.blocks;
                        r8 = Reflect.apply(r9, r10, [r8]);
                        r6.blocks = r8;
                        return r6;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[0];
      r3 = void 0;
      r5 = Reflect.apply(r6, r3, [r5]);
      r5 = r5.parseBlocksWithOffsets;
      r6 = Reflect.apply(r5, r3, [r7]);
      r5 = {text: null, starts: null, blocks: null};
      r5.text = r7;
      r7 = r6.starts;
      r5.starts = r7;
      r6 = r6.blocks;
      r5.blocks = r6;
      return r5;
    }, env);
  }

  // F25227
  function make25227(env) {
    return H.capture(function fn25227(arg1) {
      const value = env[0];
      return arg1 + value;
    }, env);
  }

  return make2066(void 0);
};

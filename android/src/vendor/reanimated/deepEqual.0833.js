// Metro 833 · deepEqual
module.exports = function(H) {
  // F834
  function make834(env) {
    return H.capture(function module833(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const fn_deepEqual = make7172(scope);
      scope[0] = fn_deepEqual;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deepEqual = fn_deepEqual;
      return void 0;
    }, env);
  }

  // F7172 · deepEqual
  function make7172(env) {
    return H.capture(function deepEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r5 = arg2;
              r4 = void 0;
              r7 = void 0;
              if (r6 === r5) { block = 394; continue; }
              if (!(typeof r6 === "object")) { block = 390; continue; }
              if (!(typeof r5 === "object")) { block = 390; continue; }
              r0 = null;
              if (r6 === r0) { block = 390; continue; }
              if (r5 === r0) { block = 390; continue; }
              r3 = env;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r6]);
              if (!r1) { block = 95; continue; }
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r5]);
              if (r1) { block = 310; continue; }
            case 95:
              handler = -1;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r6]);
              if (r1) { block = 306; continue; }
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r5]);
              if (r1) { block = 306; continue; }
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r8 = Reflect.apply(r1, r2, [r6]);
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r2 = Reflect.apply(r1, r2, [r5]);
              r9 = r8.length;
              r1 = r2.length;
              if (!(r9 === r1)) { block = 302; continue; }
              r0 = H.globalValue("Set");
              r1 = void 0;
              r13 = r1;
              r12 = r2;
              r0 = Reflect.construct(r0, [r12]);
              r2 = H.isObject(r0) ? r0 : r1;
              r0 = r8;
              r1 = H.begin(r0);
            case 215:
              handler = -1;
              r8 = r0;
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r8 = r1;
              if (r8 === r4) { block = 298; continue; }
              handler = 291;
              r7 = r9;
              r8 = r2.has;
              r8 = Reflect.apply(r8, r2, [r9]);
              if (r8) { block = 255; continue; }
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              r8 = false;
              return r8;
            case 255:
              handler = 291;
              r10 = r3[0];
              r8 = r7;
              r9 = r6[r8];
              r8 = r5[r8];
              r8 = Reflect.apply(r10, r4, [r9, r8]);
              if (r8) { block = 289; continue; }
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              r8 = false;
              return r8;
            case 289:
              handler = 291;
              block = 215; continue;
            case 291:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 298:
              handler = -1;
              r0 = true;
              return r0;
            case 302:
              handler = -1;
              r0 = false;
              return r0;
            case 306:
              handler = -1;
              r0 = false;
              return r0;
            case 310:
              handler = -1;
              r1 = r6.length;
              r0 = r5.length;
              if (!(r1 === r0)) { block = 386; continue; }
              r0 = r6.length;
              r2 = 0;
              r0 = r2 < r0;
              r1 = 1;
              if (!r0) { block = 382; continue; }
            case 341:
              handler = -1;
              r8 = r3[0];
              r7 = r6[r2];
              r0 = r5[r2];
              r7 = Reflect.apply(r8, r4, [r7, r0]);
              r0 = r2;
              if (r7) { block = 369; continue; }
              r7 = false;
              return r7;
            case 369:
              handler = -1;
              r2 = r0 + r1;
              r0 = r6.length;
              if (r2 < r0) { block = 341; continue; }
            case 382:
              handler = -1;
              r0 = true;
              return r0;
            case 386:
              handler = -1;
              r0 = false;
              return r0;
            case 390:
              handler = -1;
              r0 = false;
              return r0;
            case 394:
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

  return make834(void 0);
};

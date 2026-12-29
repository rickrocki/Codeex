// Metro 2599 · attachmentsOfRow
module.exports = function(H) {
  // F2600
  function make2600(env) {
    return H.capture(function module2599(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_attachmentsOfRow = make17578(void 0);
      scope[0] = fn_attachmentsOfRow;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PREFETCH_AHEAD_ROWS = void 0;
      exports.PREFETCH_MAX_PER_ROUND = void 0;
      exports.attachmentsOfRow = fn_attachmentsOfRow;
      exports.nextPrefetchTargets = make17579(scope);
      exports.previousPrefetchTargets = make17580(scope);
      exports.PREFETCH_AHEAD_ROWS = 8;
      exports.PREFETCH_MAX_PER_ROUND = 6;
      return void 0;
    }, env);
  }

  // F17578 · attachmentsOfRow
  function make17578(env) {
    return H.capture(function attachmentsOfRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r3 = void 0;
              r4 = void 0;
              if (!r1) { block = 152; continue; }
              r2 = r1.kind;
              r0 = "message";
              if (!(r2 === r0)) { block = 152; continue; }
              r0 = [];
              r1 = r1.item;
              r5 = r1.images;
              r1 = null;
              if (!(r5 == r1)) { block = 54; continue; }
              r5 = [];
            case 54:
              handler = -1;
              r1 = r5;
              r2 = H.begin(r1);
            case 60:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 150; continue; }
              handler = 143;
              r4 = r5;
              r5 = r5.attachmentId;
              if (!(typeof r5 === "string")) { block = 141; continue; }
              r5 = r4;
              r5 = r5.attachmentId;
              if (!r5) { block = 141; continue; }
              r6 = r0.push;
              r5 = {id: null, mediaType: null};
              r7 = r4;
              r8 = r7.attachmentId;
              r5.id = r8;
              r7 = r7.mediaType;
              r5.mediaType = r7;
              r5 = Reflect.apply(r6, r0, [r5]);
            case 141:
              handler = 143;
              block = 60; continue;
            case 143:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 150:
              handler = -1;
              return r0;
            case 152:
              handler = -1;
              r0 = [];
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

  // F17579 · nextPrefetchTargets
  function make17579(env) {
    return H.capture(function nextPrefetchTargets(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r0 = arg2;
              r6 = void 0;
              r7 = void 0;
              r1 = r0;
              if (typeof r1 === "number") { block = 26; continue; }
              r1 = r0.max;
            case 26:
              handler = -1;
              r5 = arg1;
              r4 = arg3;
              r0 = [];
              r3 = 1;
              r2 = r1 + r3;
              r1 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.min;
              r9 = r5.length;
              r1 = r4.ahead;
              r1 = r2 + r1;
              r1 = Reflect.apply(r10, r11, [r9, r1]);
              if (!(r2 < r1)) { block = 196; continue; }
            case 81:
              handler = -1;
              r10 = r8[0];
              r9 = r5[r2];
              r9 = Reflect.apply(r10, r6, [r9]);
              r10 = r9;
              r11 = H.begin(r10);
              r9 = r2;
            case 103:
              handler = -1;
              r12 = r10;
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r13 = r11;
              if (r13 === r6) { block = 188; continue; }
              handler = 181;
              r7 = r12;
              r13 = r0.length;
              r12 = r4.max;
              if (r13 >= r12) { block = 173; continue; }
              r13 = r4.isReady;
              r12 = r7;
              r12 = r12.id;
              r12 = Reflect.apply(r13, r4, [r12]);
              if (r12) { block = 171; continue; }
              r13 = r0.push;
              r12 = r7;
              r12 = Reflect.apply(r13, r0, [r12]);
              block = 103; continue;
            case 171:
              handler = 181;
              block = 103; continue;
            case 173:
              handler = -1;
              r10 = r11;
              H.close(r10, false);
              return r0;
            case 181:
              handler = -1;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 188:
              handler = -1;
              r2 = r9 + r3;
              if (r2 < r1) { block = 81; continue; }
            case 196:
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

  // F17580 · previousPrefetchTargets
  function make17580(env) {
    return H.capture(function previousPrefetchTargets(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r6 = arg1;
              r5 = arg3;
              r4 = void 0;
              r7 = void 0;
              r0 = [];
              r1 = arg2;
              r1 = r1.min;
              r3 = 1;
              r2 = r1 - r3;
              r1 = globalThis;
              r11 = H.globalValue("Math");
              r10 = r11.max;
              r1 = r5.ahead;
              r9 = r2 - r1;
              r1 = -1;
              r1 = Reflect.apply(r10, r11, [r1, r9]);
              if (!(r2 > r1)) { block = 186; continue; }
            case 71:
              handler = -1;
              r10 = r8[0];
              r9 = r6[r2];
              r9 = Reflect.apply(r10, r4, [r9]);
              r10 = r9;
              r11 = H.begin(r10);
              r9 = r2;
            case 93:
              handler = -1;
              r12 = r10;
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r13 = r11;
              if (r13 === r4) { block = 178; continue; }
              handler = 171;
              r7 = r12;
              r13 = r0.length;
              r12 = r5.max;
              if (r13 >= r12) { block = 163; continue; }
              r13 = r5.isReady;
              r12 = r7;
              r12 = r12.id;
              r12 = Reflect.apply(r13, r5, [r12]);
              if (r12) { block = 161; continue; }
              r13 = r0.push;
              r12 = r7;
              r12 = Reflect.apply(r13, r0, [r12]);
              block = 93; continue;
            case 161:
              handler = 171;
              block = 93; continue;
            case 163:
              handler = -1;
              r10 = r11;
              H.close(r10, false);
              return r0;
            case 171:
              handler = -1;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 178:
              handler = -1;
              r2 = r9 - r3;
              if (r2 > r1) { block = 71; continue; }
            case 186:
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

  return make2600(void 0);
};

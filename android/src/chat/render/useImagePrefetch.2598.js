// Metro 2598 · useImagePrefetch
module.exports = function(H) {
  // F2599
  function make2599(env) {
    return H.capture(function module2598(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useImagePrefetch = make17577(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 420;
      return void 0;
    }, env);
  }

  // F17577 · useImagePrefetch
  function make17577(env) {
    return H.capture(function useImagePrefetch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = H.scope(env);
      r3 = arg1;
      r7 = r3.api;
      r4 = r3.sessionId;
      r5[0] = r4;
      r8 = r3.rows;
      r4 = r3.enabled;
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = true;
      }
      r3 = env;
      r5[1] = r4;
      r5[2] = r1;
      r5[3] = r1;
      r5[4] = r1;
      r5[5] = r1;
      r5[6] = r1;
      r5[7] = r1;
      r5[8] = r1;
      r5[9] = r1;
      r5[10] = r1;
      r5[11] = r1;
      r5[12] = r1;
      r3 = r3[2];
      r6 = r3.useRef;
      r6 = Reflect.apply(r6, r1, [r8]);
      r5[2] = r6;
      r6.current = r8;
      r6 = r3.useRef;
      r6 = Reflect.apply(r6, r1, [r7]);
      r5[3] = r6;
      r6.current = r7;
      r6 = r3.useRef;
      r6 = Reflect.apply(r6, r1, [r4]);
      r5[4] = r6;
      r6.current = r4;
      r6 = r3.useRef;
      r0 = 0;
      r6 = Reflect.apply(r6, r1, [r0]);
      r5[5] = r6;
      r6 = r3.useRef;
      r2 = null;
      r6 = Reflect.apply(r6, r1, [r2]);
      r5[6] = r6;
      r7 = r3.useRef;
      r6 = {min: 0, max: 0};
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[7] = r6;
      r6 = r3.useRef;
      r0 = 1;
      r6 = Reflect.apply(r6, r1, [r0]);
      r5[8] = r6;
      r7 = r3.useRef;
      r6 = [];
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[9] = r6;
      r6 = make27998(r5);
      r5[10] = r6;
      r6 = make27999(r5);
      r5[11] = r6;
      r6 = make28000(r5);
      r5[12] = r6;
      r7 = r3.useEffect;
      r6 = [];
      r6[0] = r4;
      r4 = make28001(r5);
      r4 = Reflect.apply(r7, r1, [r4, r6]);
      r7 = r3.useEffect;
      r6 = [];
      r4 = make28002(r5);
      r4 = Reflect.apply(r7, r1, [r4, r6]);
      r3 = r3.useRef;
      r3 = Reflect.apply(r3, r1, [r2]);
      r4 = r3.current;
      if (!(r4)) {
        r4 = {onViewableItemsChanged: null, viewabilityConfig: null};
        r5 = make28003(r5);
        r4.onViewableItemsChanged = r5;
        r5 = {itemVisiblePercentThreshold: 10};
        r4.viewabilityConfig = r5;
        r3.current = r4;
      }
      r3 = r3.current;
      return r3;
    }, env);
  }

  // F27998 · abortPending
  function make27998(env) {
    return H.capture(function abortPending() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r0 = r0.current;
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 20:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r4 = r3;
              if (r4 === r0) { block = 53; continue; }
              handler = 46;
              r4 = r5.abort;
              r4 = Reflect.apply(r4, r5, []);
              block = 20; continue;
            case 46:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 53:
              handler = -1;
              r2 = r1[9];
              r1 = [];
              r2.current = r1;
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

  // F27999 · run
  function make27999(env) {
    return H.capture(function run() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r0 = void 0;
              r10 = void 0;
              r1 = r11[3];
              r9 = r1.current;
              if (!r9) { block = 31; continue; }
              r1 = r11[4];
              r1 = r1.current;
              if (r1) { block = 33; continue; }
            case 31:
              handler = -1;
              return r0;
            case 33:
              handler = -1;
              r6 = env.p;
              r14 = H.scope(r6);
              r1 = r11[2];
              r13 = r1.current;
              r1 = r11[5];
              r2 = r1.current;
              r5 = H.inc(r2);
              r1.current = r5;
              r1 = r11[10];
              r1 = Reflect.apply(r1, r0, []);
              r4 = {session: null, sessionId: null};
              r1 = r9.session;
              r4.session = r1;
              r1 = r11[0];
              r4.sessionId = r1;
              r14[0] = r4;
              r1 = r11[7];
              r12 = r1.current;
              r1 = r11[8];
              r1 = r1.current;
              r3 = 0;
              if (r1 < r3) { block = 160; continue; }
              r2 = r6[0];
              r8 = r2;
              r1 = r6[1];
              r7 = r1;
              r1 = r1[1];
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.nextPrefetchTargets;
              block = 189; continue;
            case 160:
              handler = -1;
              r15 = r6[0];
              r8 = r15;
              r1 = r6[1];
              r7 = r1;
              r1 = r1[1];
              r1 = Reflect.apply(r15, r0, [r1]);
              r2 = r1.previousPrefetchTargets;
            case 189:
              handler = -1;
              r1 = {ahead: null, max: null, isReady: null};
              r16 = r8;
              r15 = r7;
              r17 = r15[1];
              r17 = Reflect.apply(r16, r0, [r17]);
              r17 = r17.PREFETCH_AHEAD_ROWS;
              r1.ahead = r17;
              r15 = r15[1];
              r15 = Reflect.apply(r16, r0, [r15]);
              r15 = r15.PREFETCH_MAX_PER_ROUND;
              r1.max = r15;
              r14 = make34599(r14);
              r1.isReady = r14;
              r1 = Reflect.apply(r2, r0, [r13, r12, r1]);
              r2 = r1.length;
              if (r2 === r3) { block = 488; continue; }
              r3 = r1;
              r2 = H.begin(r3);
              r1 = globalThis;
            case 279:
              handler = -1;
              r12 = r3;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r0) { block = 486; continue; }
              handler = 479;
              r10 = r12;
              r12 = r11[5];
              r12 = r12.current;
              if (!(r5 === r12)) { block = 471; continue; }
              r12 = H.globalValue("AbortController");
              r13 = void 0;
              r22 = r13;
              r12 = Reflect.construct(r12, []);
              r16 = H.isObject(r12) ? r12 : r13;
              r12 = r11[9];
              r13 = r12.current;
              r12 = r13.push;
              r12 = Reflect.apply(r12, r13, [r16]);
              r13 = r6[0];
              r8 = r13;
              r12 = r6[1];
              r7 = r12;
              r12 = r12[2];
              r12 = Reflect.apply(r13, r0, [r12]);
              r15 = require('../../pilotThumbnails').previewFor(r12.attachmentResource, r9);
              r14 = r15.ensure;
              r13 = {attachmentId: null, mediaType: null};
              r12 = r10;
              r17 = r12.id;
              r13.attachmentId = r17;
              r12 = r12.mediaType;
              r13.mediaType = r12;
              r12 = {signal: null, keepStartedOnCancel: true};
              r16 = r16.signal;
              r12.signal = r16;
              r22 = r15;
              r21 = r4;
              r20 = r13;
              r19 = r9;
              r18 = r12;
              r14 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r13 = r14.catch;
              r12 = make34600(r0);
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 279; continue;
            case 471:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 486; continue;
            case 479:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 486:
              handler = -1;
              return r0;
            case 488:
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

  // F28000 · schedule
  function make28000(env) {
    return H.capture(function schedule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[6];
      r4 = r3.current;
      if (r4) {
        r4 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r3.current;
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
      }
      r4 = globalThis;
      r4 = H.globalValue("setTimeout");
      r5 = env.p;
      r1 = r5[3];
      r0 = void 0;
      r2 = make34601(r2);
      r2 = Reflect.apply(r4, r0, [r2, r1]);
      r3.current = r2;
      return r0;
    }, env);
  }

  // F28001
  function make28001(env) {
    return H.capture(function fn28001() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[1];
      if (!(r4)) {
        r5 = r3[5];
        r4 = r5.current;
        r0 = 1;
        r4 = r4 + r0;
        r5.current = r4;
        r4 = r3[6];
        r5 = r4.current;
        if (r5) {
          r5 = globalThis;
          r6 = H.globalValue("clearTimeout");
          r5 = r4.current;
          r1 = void 0;
          r5 = Reflect.apply(r6, r1, [r5]);
        }
        r1 = null;
        r4.current = r1;
        r3 = r3[10];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28002
  function make28002(env) {
    return H.capture(function fn28002() {
      return make34602(env);
    }, env);
  }

  // F28003 · onViewableItemsChanged
  function make28003(env) {
    return H.capture(function onViewableItemsChanged(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r2 = void 0;
              r6 = void 0;
              r4 = void 0;
              r7 = globalThis;
              r1 = H.globalValue("Number");
              r2 = r1.POSITIVE_INFINITY;
              r5 = -1;
              r6 = r5;
              r1 = arg1;
              r8 = r1.viewableItems;
              r1 = r8;
              r3 = H.begin(r1);
            case 46:
              handler = -1;
              r8 = r1;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 113; continue; }
              handler = 106;
              r8 = r8.index;
              r4 = r8;
              if (!(typeof r8 === "number")) { block = 104; continue; }
              r9 = r4;
              r8 = r2;
              if (!(r9 < r8)) { block = 89; continue; }
              r2 = r4;
            case 89:
              handler = 106;
              r9 = r4;
              r8 = r6;
              if (!(r9 > r8)) { block = 102; continue; }
              r6 = r4;
            case 102:
              handler = 106;
              block = 46; continue;
            case 104:
              handler = 106;
              block = 46; continue;
            case 106:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 113:
              handler = -1;
              r1 = env;
              r3 = r1[7];
              r4 = r3.current;
              r9 = r6;
              r8 = 0;
              if (!(r9 >= r8)) { block = 237; continue; }
              r9 = H.globalValue("Number");
              r8 = r9.isFinite;
              r7 = r2;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 161; continue; }
              r7 = r6;
              block = 164; continue;
            case 161:
              handler = -1;
              r7 = r2;
            case 164:
              handler = -1;
              r2 = {min: null, max: null};
              r2.min = r7;
              r2.max = r6;
              r7 = r2.max;
              r6 = r4.max;
              if (r7 > r6) { block = 218; continue; }
              r6 = r2.min;
              r4 = r4.min;
              if (!(r6 < r4)) { block = 231; continue; }
              r4 = r1[8];
              r4.current = r5;
              block = 231; continue;
            case 218:
              handler = -1;
              r5 = r1[8];
              r4 = 1;
              r5.current = r4;
            case 231:
              handler = -1;
              r3.current = r2;
            case 237:
              handler = -1;
              r3 = r1[5];
              r4 = r3.current;
              r2 = 1;
              r2 = r4 + r2;
              r3.current = r2;
              r2 = r1[10];
              r2 = Reflect.apply(r2, r0, []);
              r2 = r1[4];
              r2 = r2.current;
              if (!r2) { block = 287; continue; }
              r1 = r1[12];
              r1 = Reflect.apply(r1, r0, []);
            case 287:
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

  // F34599 · isReady
  function make34599(env) {
    return H.capture(function isReady(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r5 = r2.attachmentResource;
      r4 = r5.peek;
      r2 = env;
      r3 = r2[0];
      r2 = {attachmentId: null};
      r6 = arg1;
      r2.attachmentId = r6;
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.phase;
      }
      r2 = "ready";
      r0 = r3 === r2;
      return r0;
    }, env);
  }

  // F34600
  function make34600(env) {
    return H.capture(function fn34600() {
      return void 0;
    }, env);
  }

  // F34601
  function make34601(env) {
    return H.capture(function fn34601() {
      const value = env[6];
      value.current = null;
      const value2 = env[11];
      value2();
      return void 0;
    }, env);
  }

  // F34602
  function make34602(env) {
    return H.capture(function fn34602() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r5 = r3[5];
      r4 = r5.current;
      r0 = 1;
      r4 = r4 + r0;
      r5.current = r4;
      r4 = r3[6];
      r5 = r4.current;
      if (r5) {
        r5 = globalThis;
        r5 = H.globalValue("clearTimeout");
        r4 = r4.current;
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r3 = r3[10];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  return make2599(void 0);
};

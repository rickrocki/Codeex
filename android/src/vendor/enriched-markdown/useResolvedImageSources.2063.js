// Metro 2063 · useResolvedImageSources
module.exports = function(H) {
  // F2064
  function make2064(env) {
    return H.capture(function module2063(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[3] = make14474(scope);
      scope[4] = make14475(void 0);
      scope[5] = make14476(void 0);
      scope[6] = make14477(void 0);
      scope[7] = make14479(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useResolvedImageSources = make14478(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = {state: "pending"};
      scope[1] = value3;
      const value4 = {state: "markdown"};
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F14474 · resolution
  function make14474(env) {
    return H.capture(function resolution(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {state: "resolved", source: null};
        r1.source = r2;
      } else {
        r2 = env;
        r1 = r2[2];
      }
      return r1;
    }, env);
  }

  // F14475 · isPromise
  function make14475(env) {
    return H.capture(function isPromise(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r0 = null;
      r0 = r2 != r0;
      if (r0) {
        r2 = r2.then;
        r0 = typeof r2 === "function";
      }
      return r0;
    }, env);
  }

  // F14476 · sameImage
  function make14476(env) {
    return H.capture(function sameImage(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r5 = r3.url;
      r4 = r2.url;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.altText;
        r4 = r2.altText;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.title;
        r2 = r2.title;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F14477 · sameOccurrence
  function make14477(env) {
    return H.capture(function sameOccurrence(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = arg2;
      r5 = r3.url;
      r4 = r2.url;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.altText;
        r4 = r2.altText;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.title;
        r4 = r2.title;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.placement;
        r2 = r2.placement;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F14478 · useResolvedImageSources
  function make14478(env) {
    return H.capture(function useResolvedImageSources(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = H.scope(env);
      r9 = arg1;
      r5[0] = r9;
      r7 = arg2;
      r5[1] = r7;
      r4 = env;
      r6 = r4[0];
      r4 = r6.useRef;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r7]);
      r5[2] = r4;
      r8 = r6.useLayoutEffect;
      r4 = make25219(r5);
      r4 = Reflect.apply(r8, r1, [r4]);
      r10 = r6.useRef;
      r4 = globalThis;
      r8 = H.globalValue("Map");
      r11 = void 0;
      r15 = r11;
      r8 = Reflect.construct(r8, []);
      r8 = H.isObject(r8) ? r8 : r11;
      r8 = Reflect.apply(r10, r1, [r8]);
      r5[3] = r8;
      r8 = r6.useRef;
      r4 = H.globalValue("Map");
      r10 = void 0;
      r15 = r10;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r10;
      r4 = Reflect.apply(r8, r1, [r4]);
      r5[4] = r4;
      r4 = r6.useState;
      r0 = 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r11 = r4;
      r8 = H.begin(r11);
      r4 = r11;
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r4 = r8;
      r2 = r4 === r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r5[5] = r10;
      if (!(r2)) {
        H.close(r8, false);
      }
      r10 = arg3;
      r8 = r6.useRef;
      r2 = true;
      r8 = Reflect.apply(r8, r1, [r2]);
      r5[6] = r8;
      r12 = r6.useEffect;
      r11 = [];
      r8 = make25220(r5);
      r8 = Reflect.apply(r12, r1, [r8, r11]);
      if (r10) {
        r2 = null;
        r10 = r7 != r2;
      }
      r5[7] = r10;
      r11 = r6.useLayoutEffect;
      r8 = [];
      r8[0] = r9;
      r8[1] = r10;
      r7 = make25221(r5);
      r7 = Reflect.apply(r11, r1, [r7, r8]);
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r1]);
      r5[8] = r7;
      r8 = r6.useMemo;
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r4;
      r4 = make25222(r5);
      r4 = Reflect.apply(r8, r1, [r4, r7]);
      r5[9] = r4;
      r6 = r6.useLayoutEffect;
      r5 = make25223(r5);
      r5 = Reflect.apply(r6, r1, [r5]);
      return r4;
    }, env);
  }

  // F14479 · sameEntries
  function make14479(env) {
    return H.capture(function sameEntries(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r6 = arg2;
              r2 = void 0;
              r5 = void 0;
              r4 = void 0;
              r1 = r3.size;
              r0 = r6.size;
              if (!(r1 === r0)) { block = 181; continue; }
              r0 = r6;
              r1 = H.begin(r0);
            case 35:
              handler = -1;
              r6 = r0;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r6 = r1;
              if (r6 === r2) { block = 177; continue; }
              handler = 170;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r2;
              r8 = void 0;
              if (r7) { block = 80; continue; }
              r8 = r10;
            case 80:
              handler = 170;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 113; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r2;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 113; continue; }
              r8 = r10;
              r7 = r9;
            case 113:
              handler = 170;
              r4 = r8;
              if (r7) { block = 122; continue; }
              H.close(r6, false);
            case 122:
              handler = 170;
              r7 = r3.has;
              r6 = r5;
              r6 = Reflect.apply(r7, r3, [r6]);
              if (!r6) { block = 160; continue; }
              r7 = r3.get;
              r6 = r5;
              r7 = Reflect.apply(r7, r3, [r6]);
              r6 = r4;
              if (!(r7 === r6)) { block = 160; continue; }
              block = 35; continue;
            case 160:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = false;
              return r0;
            case 170:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 177:
              handler = -1;
              r0 = true;
              return r0;
            case 181:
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

  // F25219
  function make25219(env) {
    return H.capture(function fn25219() {
      "use strict";
      const value = env[2];
      const value2 = env[1];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F25220
  function make25220(env) {
    return H.capture(function fn25220() {
      "use strict";
      const value = env[6];
      value.current = true;
      return make33056(env);
    }, env);
  }

  // F25221
  function make25221(env) {
    return H.capture(function fn25221() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = H.scope(env);
              r0 = void 0;
              r9 = void 0;
              r7 = void 0;
              r3 = r1[2];
              r3 = r3.current;
              r2[0] = r3;
              r4 = r1[7];
              if (!r4) { block = 35; continue; }
              if (r3) { block = 37; continue; }
            case 35:
              handler = -1;
              return r0;
            case 37:
              handler = -1;
              r3 = r1[3];
              r8 = r3.current;
              r2[1] = r8;
              r3 = r1[4];
              r6 = r3.current;
              r2[2] = r6;
              r3 = globalThis;
              r3 = H.globalValue("Set");
              r4 = void 0;
              r15 = r4;
              r3 = Reflect.construct(r3, []);
              r5 = H.isObject(r3) ? r3 : r4;
              r2[3] = r5;
              r3 = false;
              r2[4] = r3;
              r3 = make33057(r1);
              r2[5] = r3;
              r11 = make33058(r2);
              r3 = r1[0];
              r10 = r3;
              r4 = H.begin(r10);
              r3 = 0;
            case 122:
              handler = -1;
              r12 = r10;
              step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
              r13 = r4;
              if (r13 === r0) { block = 156; continue; }
              handler = 149;
              r12 = Reflect.apply(r11, r3, [r12]);
              if (r12 === r3) { block = 147; continue; }
              block = 122; continue;
            case 147:
              handler = 149;
              block = 122; continue;
            case 149:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 156:
              handler = -1;
              r3 = r8.keys;
              r10 = Reflect.apply(r3, r8, []);
              r3 = r10;
              r4 = H.begin(r3);
            case 171:
              handler = -1;
              r10 = r3;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 223; continue; }
              handler = 216;
              r9 = r11;
              r10 = r5.has;
              r10 = Reflect.apply(r10, r5, [r11]);
              if (r10) { block = 214; continue; }
              r11 = r8.delete;
              r10 = r9;
              r10 = Reflect.apply(r11, r8, [r10]);
            case 214:
              handler = 216;
              block = 171; continue;
            case 216:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 223:
              handler = -1;
              r3 = r6.keys;
              r8 = Reflect.apply(r3, r6, []);
              r3 = r8;
              r4 = H.begin(r3);
            case 238:
              handler = -1;
              r8 = r3;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r8 = r4;
              if (r8 === r0) { block = 290; continue; }
              handler = 283;
              r7 = r9;
              r8 = r5.has;
              r8 = Reflect.apply(r8, r5, [r9]);
              if (r8) { block = 281; continue; }
              r9 = r6.delete;
              r8 = r7;
              r8 = Reflect.apply(r9, r6, [r8]);
            case 281:
              handler = 283;
              block = 238; continue;
            case 283:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 290:
              handler = -1;
              r2 = r2[4];
              if (!r2) { block = 311; continue; }
              r2 = r1[5];
              r1 = make33059(r0);
              r1 = Reflect.apply(r2, r0, [r1]);
            case 311:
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

  // F25222
  function make25222(env) {
    return H.capture(function fn25222() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = r0[7];
              if (r1) { block = 18; continue; }
              return r6;
            case 18:
              handler = -1;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r15 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r2 = r0[0];
              r1 = r2;
              r5 = H.begin(r1);
              r2 = env.p;
              r4 = 0;
            case 56:
              handler = -1;
              r9 = r1;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r10 = r5;
              if (r10 === r6) { block = 170; continue; }
              handler = 163;
              r8 = r9;
              r10 = r0[3];
              r11 = r10.current;
              r10 = r11.get;
              r9 = r9.id;
              r9 = Reflect.apply(r10, r11, [r9]);
              r7 = r9;
              if (!r9) { block = 125; continue; }
              r12 = r2[5];
              r10 = r7;
              r11 = r10.image;
              r10 = r8;
              r9 = Reflect.apply(r12, r4, [r11, r10]);
            case 125:
              handler = 163;
              r11 = r3.set;
              r10 = r8;
              r10 = r10.id;
              if (r9) { block = 147; continue; }
              r9 = r2[1];
              block = 155; continue;
            case 147:
              handler = 163;
              r12 = r7;
              r9 = r12.source;
            case 155:
              handler = 163;
              r9 = Reflect.apply(r11, r3, [r10, r9]);
              block = 56; continue;
            case 163:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 170:
              handler = -1;
              r0 = r0[8];
              r1 = r0.current;
              r0 = r3;
              if (!r1) { block = 204; continue; }
              r2 = r2[7];
              r2 = Reflect.apply(r2, r4, [r1, r3]);
              r0 = r3;
              if (!r2) { block = 204; continue; }
              r0 = r1;
            case 204:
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

  // F25223
  function make25223(env) {
    return H.capture(function fn25223() {
      "use strict";
      const value = env[8];
      const value2 = env[9];
      value.current = value2;
      return void 0;
    }, env);
  }

  // F33056
  function make33056(env) {
    return H.capture(function fn33056() {
      "use strict";
      const value = env[6];
      value.current = false;
      return void 0;
    }, env);
  }

  // F33057 · settle
  function make33057(env) {
    return H.capture(function settle(arg1, arg2, arg3) {
      "use strict";
    }, env);
  }

  // F33058 · _loop
  function make33058(env) {
    return H.capture(function _loop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r4 = H.scope(env);
              r7 = arg1;
              r4[0] = r7;
              r2 = void 0;
              r5 = void 0;
              r6 = r3[3];
              r1 = r6.add;
              r0 = r7.id;
              r0 = Reflect.apply(r1, r6, [r0]);
              r6 = r3[1];
              r1 = r6.get;
              r0 = r7.id;
              r8 = Reflect.apply(r1, r6, [r0]);
              if (!r8) { block = 85; continue; }
              r0 = env.p.p;
              r9 = r0[6];
              r1 = r8.image;
              r0 = 0;
              r1 = Reflect.apply(r9, r0, [r1, r7]);
              if (r1) { block = 381; continue; }
            case 85:
              handler = -1;
              r11 = r3[2];
              r9 = r11.get;
              r1 = r7.id;
              r1 = Reflect.apply(r9, r11, [r1]);
              if (!r1) { block = 134; continue; }
              r9 = env.p.p;
              r10 = r9[6];
              r9 = r1.image;
              r1 = 0;
              r9 = Reflect.apply(r10, r1, [r9, r7]);
              if (r9) { block = 379; continue; }
            case 134:
              handler = -1;
              if (!r8) { block = 176; continue; }
              r9 = env.p.p;
              r10 = r9[5];
              r9 = r8.image;
              r8 = 0;
              r8 = Reflect.apply(r10, r8, [r9, r7]);
              if (r8) { block = 176; continue; }
              r9 = r6.delete;
              r8 = r7.id;
              r8 = Reflect.apply(r9, r6, [r8]);
            case 176:
              handler = -1;
              r9 = r11.delete;
              r8 = r7.id;
              r8 = Reflect.apply(r9, r11, [r8]);
              handler = 330;
              r8 = r3[0];
              r5 = Reflect.apply(r8, r2, [r7]);
              handler = -1;
              r12 = env.p.p;
              r9 = r12[4];
              r8 = r5;
              r14 = 0;
              r8 = Reflect.apply(r9, r14, [r8]);
              if (r8) { block = 270; continue; }
              r10 = r6.set;
              r9 = r7.id;
              r8 = {image: null, source: null};
              r8.image = r7;
              r13 = r12[3];
              r12 = r5;
              r12 = Reflect.apply(r13, r14, [r12]);
              r8.source = r12;
              r8 = Reflect.apply(r10, r6, [r9, r8]);
              r8 = true;
              r3[4] = r8;
              block = 328; continue;
            case 270:
              handler = -1;
              r10 = {image: null, promise: null};
              r10.image = r7;
              r9 = r5;
              r10.promise = r9;
              r4[1] = r10;
              r8 = r11.set;
              r5 = r7.id;
              r5 = Reflect.apply(r8, r11, [r5, r10]);
              r8 = r9.then;
              r5 = make37067(r4);
              r4 = make37066(r4);
              r4 = Reflect.apply(r8, r9, [r4, r5]);
            case 328:
              handler = -1;
              return r2;
            case 330:
              handler = -1;
              r2 = caught;
              r5 = r6.set;
              r4 = r7.id;
              r2 = {image: null, source: null};
              r2.image = r7;
              r7 = env.p.p;
              r7 = r7[1];
              r2.source = r7;
              r2 = Reflect.apply(r5, r6, [r4, r2]);
              r2 = true;
              r3[4] = r2;
              r2 = 0;
              return r2;
            case 379:
              handler = -1;
              return r1;
            case 381:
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

  // F33059
  function make33059(env) {
    return H.capture(function fn33059(arg1) {
      "use strict";
      return arg1 + 1;
    }, env);
  }

  // F37065
  function make37065(env) {
    return H.capture(function fn37065(arg1) {
      "use strict";
      return arg1 + 1;
    }, env);
  }

  // F37066
  function make37066(env) {
    return H.capture(function fn37066(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r3 = arg1;
      r1 = env.p;
      r2 = r1[5];
      r5 = r4[0];
      r5 = r5.id;
      r7 = r4[1];
      r0 = null;
      if (!(r3 == r0)) {
        r6 = {state: "resolved", source: null};
        r6.source = r3;
      } else {
        r3 = env.p.p.p;
        r6 = r3[2];
      }
      if (!(typeof r2 === "function")) {
        r9 = "Trying to call a non-function";
        r2 = H.invalid(r9);
      }
      r1 = r1.p;
      r2 = r1[4];
      r4 = r2.current;
      r3 = r4.get;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(!(r3 === r7))) {
        r3 = r2.current;
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r5]);
        r2 = r1[3];
        r4 = r2.current;
        r3 = r4.set;
        r2 = {image: null, source: null};
        r7 = r7.image;
        r2.image = r7;
        r2.source = r6;
        r2 = Reflect.apply(r3, r4, [r5, r2]);
        r2 = r1[6];
        r2 = r2.current;
        if (r2) {
          r2 = r1[5];
          r0 = void 0;
          r1 = make37065(r0);
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37067
  function make37067(env) {
    return H.capture(function fn37067(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r1 = env.p;
      r2 = r1[5];
      r4 = r3[0];
      r5 = r4.id;
      r7 = r3[1];
      r3 = env.p.p.p;
      r6 = r3[1];
      if (!(typeof r2 === "function")) {
        r9 = "Trying to call a non-function";
        r2 = H.invalid(r9);
      }
      r1 = r1.p;
      r2 = r1[4];
      r4 = r2.current;
      r3 = r4.get;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(!(r3 === r7))) {
        r3 = r2.current;
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r5]);
        r2 = r1[3];
        r4 = r2.current;
        r3 = r4.set;
        r2 = {image: null, source: null};
        r7 = r7.image;
        r2.image = r7;
        r2.source = r6;
        r2 = Reflect.apply(r3, r4, [r5, r2]);
        r2 = r1[6];
        r2 = r2.current;
        if (r2) {
          r2 = r1[5];
          r0 = void 0;
          r1 = make37065(r0);
          r1 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2064(void 0);
};

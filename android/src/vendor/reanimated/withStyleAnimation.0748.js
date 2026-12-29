// Metro 748 · withStyleAnimation
module.exports = function(H) {
  // F749
  function make749(env) {
    return H.capture(function module748(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.withStyleAnimation = r2;
      r7 = [];
      r4 = {code: "(function resolvePath_Pnpm_styleAnimationTs1(obj,path){const keys=Array.isArray(path)?path:[path];return keys.reduce(function(acc,current){if(Array.isArray(acc)&&typeof current==='number'){return acc[current];}else if(acc!==null&&typeof acc==='object'&&current in acc){return acc[current];}return undefined;},obj);})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r8 = make20635(r2);
      r0 = 2597273838254.0;
      r8.__workletHash = r0;
      r8.__initData = r4;
      r7 = [];
      r4 = {code: "(function setPath_Pnpm_styleAnimationTs2(obj,path,value){const keys=Array.isArray(path)?path:[path];let currObj=obj;for(let i=0;i<keys.length-1;i++){currObj=currObj;if(!(keys[i]in currObj)){if(typeof keys[i+1]==='number'){currObj[keys[i]]=[];}else{currObj[keys[i]]={};}}currObj=currObj[keys[i]];}currObj[keys[keys.length-1]]=value;})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r7 = metroRequire;
      r4 = dependencies;
      r9 = make20636(r2);
      r0 = 10689147226077.0;
      r9.__workletHash = r0;
      r9.__initData = r6;
      r6 = [];
      r10 = {code: H.text[9]};
      r6[0] = r10;
      r10 = r4[0];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.defineAnimation;
      r6[1] = r10;
      r10 = {code: H.text[10]};
      r6[2] = r10;
      r10 = r4[1];
      r10 = Reflect.apply(r7, r2, [r10]);
      r10 = r10.ColorProperties;
      r6[3] = r10;
      r6[4] = r9;
      r9 = r4[2];
      r9 = Reflect.apply(r7, r2, [r9]);
      r9 = r9.processColor;
      r6[5] = r9;
      r6[6] = r8;
      r1 = false;
      r6[7] = r1;
      r8 = r4[2];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.logger;
      r6[8] = r8;
      r4 = r4[3];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.withTiming;
      r6[9] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r4[7] = r2;
      r4[8] = r2;
      r17 = r6;
      r7 = H.begin(r17);
      r6 = r17;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r16 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r8;
          r1 = r3;
        }
      }
      r4[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r8;
          r1 = r3;
        }
      }
      r4[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r4[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r4[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r4[4] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r4[5] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[6] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r17;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r18 = r7;
        r3 = r18 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[7] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
        r18 = r7;
        r3 = r18 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r17;
          r1 = r3;
        }
      }
      r4[8] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20637(r4);
      r7 = [];
      r7[0] = r16;
      r7[1] = r15;
      r7[2] = r14;
      r7[3] = r13;
      r7[4] = r12;
      r7[5] = r11;
      r7[6] = r10;
      r7[7] = r9;
      r7[8] = r8;
      r4.__closure = r7;
      r0 = 3058007163108.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.withStyleAnimation = r4;
      return r2;
    }, env);
  }

  // F20635 · resolvePath
  function make20635(env) {
    return H.capture(function resolvePath(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg2;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r1 = Reflect.apply(r1, r3, [r2]);
      r4 = r2;
      if (!(r1)) {
        r1 = [];
        r1[0] = r2;
        r4 = r1;
      }
      r3 = arg1;
      r2 = r4.reduce;
      r0 = void 0;
      r1 = make30947(r0);
      r1 = Reflect.apply(r2, r4, [r1, r3]);
      return r1;
    }, env);
  }

  // F20636 · setPath
  function make20636(env) {
    return H.capture(function setPath(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg2;
            r5 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r6 = Reflect.apply(r5, r6, [r7]);
            r5 = r7;
            if (r6) { block = 38; continue; }
            r6 = [];
            r6[0] = r7;
            r5 = r6;
          case 38:
            r7 = arg1;
            r6 = r5.length;
            r2 = 1;
            r0 = r6 - r2;
            r6 = r7;
            r7 = r6;
            r1 = 0;
            if (!(r1 < r0)) { block = 150; continue; }
          case 65:
            r8 = r5[r1];
            r4 = r8 in r6;
            r0 = r1;
            r9 = r6;
            if (r4) { block = 122; continue; }
            r3 = r0 + r2;
            r8 = r5[r3];
            if (typeof r8 === "number") { block = 110; continue; }
            r10 = r5[r0];
            r8 = {};
            r9[r10] = r8;
            block = 122; continue;
          case 110:
            r10 = r5[r0];
            r8 = [];
            r9[r10] = r8;
          case 122:
            r8 = r5[r0];
            r6 = r9[r8];
            r1 = r0 + r2;
            r9 = r5.length;
            r0 = r9 - r2;
            r7 = r6;
            if (r1 < r0) { block = 65; continue; }
          case 150:
            r6 = arg3;
            r8 = r5.length;
            r2 = r8 - r2;
            r5 = r5[r2];
            r7[r5] = r6;
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F20637 · withStyleAnimation
  function make20637(env) {
    return H.capture(function withStyleAnimation(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r8 = arguments[2];
      r2 = void 0;
      if (!(!(r8 === r2))) {
        r8 = false;
      }
      r7 = env;
      r9 = arg1;
      r5 = arg2;
      r6 = r7[0];
      r10 = r7[1];
      r4 = [];
      r4[0] = r10;
      r10 = r7[2];
      r4[1] = r10;
      r10 = r7[3];
      r4[2] = r10;
      r10 = r7[4];
      r4[3] = r10;
      r4[4] = r9;
      r9 = r7[5];
      r4[5] = r9;
      r4[6] = r8;
      r8 = r7[6];
      r4[7] = r8;
      r8 = r7[7];
      r4[8] = r8;
      r7 = r7[8];
      r4[9] = r7;
      r4[10] = r5;
      r8 = r4;
      r5 = H.begin(r8);
      r4 = r8;
      step = H.next(r5); if (step) { r4 = step.value; } else { r5 = r4 = void 0; };
      r7 = r5;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r4;
      }
      r18 = void 0;
      if (!(r1)) {
        r4 = r8;
        step = H.next(r5); if (step) { r4 = step.value; } else { r5 = r4 = void 0; };
        r9 = r5;
        r3 = r9 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r9 = r8;
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r10 = r5;
        r3 = r10 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r9;
          r1 = r3;
        }
      }
      r4[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        r9 = r8;
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r10 = r5;
        r3 = r10 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r9;
          r1 = r3;
        }
      }
      r4[2] = r16;
      r15 = void 0;
      if (!(r1)) {
        r9 = r8;
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r10 = r5;
        r3 = r10 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r9;
          r1 = r3;
        }
      }
      r4[3] = r15;
      r14 = void 0;
      if (!(r1)) {
        r9 = r8;
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r10 = r5;
        r3 = r10 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r9;
          r1 = r3;
        }
      }
      r4[4] = r14;
      r13 = void 0;
      if (!(r1)) {
        r9 = r8;
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r10 = r5;
        r3 = r10 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r9;
          r1 = r3;
        }
      }
      r4[5] = r13;
      r12 = void 0;
      if (!(r1)) {
        r9 = r8;
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r10 = r5;
        r3 = r10 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r9;
          r1 = r3;
        }
      }
      r4[6] = r12;
      r11 = void 0;
      if (!(r1)) {
        r9 = r8;
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r10 = r5;
        r3 = r10 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r9;
          r1 = r3;
        }
      }
      r4[7] = r11;
      r10 = void 0;
      if (!(r1)) {
        r9 = r8;
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r19 = r5;
        r3 = r19 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[8] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
        r19 = r5;
        r3 = r19 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[9] = r9;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = {};
      r4 = make36080(r4);
      r8 = [];
      r8[0] = r18;
      r8[1] = r17;
      r8[2] = r16;
      r8[3] = r15;
      r8[4] = r14;
      r8[5] = r13;
      r8[6] = r12;
      r8[7] = r11;
      r8[8] = r10;
      r8[9] = r9;
      r4.__closure = r8;
      r0 = 9049155244936.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      return r4;
    }, env);
  }

  // F30947
  function make30947(env) {
    return H.capture(function fn30947(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = arg2;
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (!r3) { block = 35; continue; }
            if (typeof r1 === "number") { block = 66; continue; }
          case 35:
            r0 = null;
            if (r2 === r0) { block = 56; continue; }
            if (!(typeof r2 === "object")) { block = 56; continue; }
            r0 = r1 in r2;
            if (r0) { block = 60; continue; }
          case 56:
            r0 = void 0;
            return r0;
          case 60:
            r3 = r2[r1];
            return r3;
          case 66:
            r1 = r2[r1];
            return r1;
        }
      }
    }, env);
  }

  // F36080 · pnpm_styleAnimationTs3
  function make36080(env) {
    return H.capture(function pnpm_styleAnimationTs3() {
      "use strict";
      const value = {isHigherOrder: true, onFrame: null, onStart: null, current: null, styleAnimations: null, callback: null};
      value.onFrame = make38147(env);
      value.onStart = make38148(env);
      const value2 = {};
      value.current = value2;
      const value3 = env[3];
      value.styleAnimations = value3;
      value.callback = make38149(env);
      return value;
    }, env);
  }

  // F38147 · onFrame
  function make38147(env) {
    return H.capture(function onFrame(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r13 = arg1;
              r12 = arg2;
              r0 = {value: null, path: null};
              r1 = r13.styleAnimations;
              r0.value = r1;
              r1 = [];
              r0.path = r1;
              r11 = [];
              r11[0] = r0;
              r0 = r11.length;
              r10 = 0;
              r1 = r0 > r10;
              r2 = false;
              r9 = 1;
              r8 = globalThis;
              r7 = void 0;
              r6 = "color";
              r5 = 2;
              r4 = "boxShadow";
              r3 = true;
              r0 = false;
              if (!r1) { block = 556; continue; }
            case 82:
              handler = -1;
              r1 = r11.pop;
              r18 = Reflect.apply(r1, r11, []);
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r1 = r18.value;
              r15 = Reflect.apply(r15, r16, [r1]);
              r1 = r18.value;
              r17 = r2;
              if (r15) { block = 452; continue; }
              if (!(typeof r1 === "object")) { block = 153; continue; }
              r15 = r18.value;
              r15 = r15.onFrame;
              if (r15 === r7) { block = 348; continue; }
            case 153:
              handler = -1;
              r23 = r18.value;
              r16 = r23.finished;
              r15 = r17;
              if (r16) { block = 538; continue; }
              r16 = r23.onFrame;
              r19 = Reflect.apply(r16, r23, [r23, r12]);
              r16 = true;
              if (!r19) { block = 220; continue; }
              r23.finished = r3;
              r19 = r23.callback;
              r16 = r17;
              if (!r19) { block = 220; continue; }
              r19 = r23.callback;
              r19 = Reflect.apply(r19, r23, [r3]);
              r16 = r17;
            case 220:
              handler = -1;
              r21 = r14[0];
              r20 = r21.includes;
              r19 = r18.path;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 295; continue; }
              r20 = r18.path;
              r20 = r20[0];
              r20 = r20 === r4;
              if (!r20) { block = 276; continue; }
              r21 = r18.path;
              r21 = r21.length;
              r20 = r21 > r5;
            case 276:
              handler = -1;
              if (!r20) { block = 292; continue; }
              r21 = r18.path;
              r21 = r21[2];
              r20 = r21 === r6;
            case 292:
              handler = -1;
              r19 = r20;
            case 295:
              handler = -1;
              r22 = r14[1];
              r21 = r13.current;
              r20 = r18.path;
              if (r19) { block = 319; continue; }
              r19 = r23.current;
              block = 333; continue;
            case 319:
              handler = -1;
              r24 = r14[2];
              r23 = r23.current;
              r19 = Reflect.apply(r24, r7, [r23]);
            case 333:
              handler = -1;
              r19 = Reflect.apply(r22, r7, [r21, r20, r19]);
              r15 = r16;
              block = 538; continue;
            case 348:
              handler = -1;
              r20 = H.globalValue("Object");
              r19 = r20.keys;
              r16 = r18.value;
              r20 = Reflect.apply(r19, r20, [r16]);
              r16 = r20;
              r19 = H.begin(r16);
            case 375:
              handler = -1;
              r20 = r16;
              step = H.next(r19); if (step) { r24 = step.value; } else { r19 = r24 = void 0; };
              r20 = r19;
              r15 = r17;
              if (r20 === r7) { block = 538; continue; }
              handler = 445;
              r21 = r11.push;
              r20 = {value: null, path: null};
              r22 = r18.value;
              r22 = r22[r24];
              r20.value = r22;
              r23 = r18.path;
              r22 = r23.concat;
              r22 = Reflect.apply(r22, r23, [r24]);
              r20.path = r22;
              r20 = Reflect.apply(r21, r11, [r20]);
              block = 375; continue;
            case 445:
              handler = -1;
              r16 = caught;
              H.close(r19, true);
              throw r16;
            case 452:
              handler = -1;
              r1 = r1.length;
              r1 = r10 < r1;
              r16 = 0;
              r15 = r17;
              if (!r1) { block = 538; continue; }
            case 469:
              handler = -1;
              r19 = r11.push;
              r1 = {value: null, path: null};
              r20 = r18.value;
              r20 = r20[r16];
              r1.value = r20;
              r21 = r18.path;
              r20 = r21.concat;
              r20 = Reflect.apply(r20, r21, [r16]);
              r1.path = r20;
              r1 = Reflect.apply(r19, r11, [r1]);
              r16 = r16 + r9;
              r1 = r18.value;
              r1 = r1.length;
              r15 = r17;
              if (r16 < r1) { block = 469; continue; }
            case 538:
              handler = -1;
              r1 = r11.length;
              r2 = r15;
              r0 = r2;
              if (r1 > r10) { block = 82; continue; }
            case 556:
              handler = -1;
              r0 = !r0;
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

  // F38148 · onStart
  function make38148(env) {
    return H.capture(function onStart(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r12 = arg1;
              r11 = arg2;
              r10 = arg3;
              r9 = arg4;
              r0 = {value: null, path: null};
              r1 = r13[3];
              r0.value = r1;
              r1 = [];
              r0.path = r1;
              r8 = [];
              r8[0] = r0;
              r1 = r8.length;
              r7 = 0;
              r6 = 1;
              r5 = globalThis;
              r0 = void 0;
              r4 = ".";
              r3 = "Initial values for animation are missing for property ";
              r2 = null;
              if (!(r1 > r7)) { block = 608; continue; }
            case 80:
              handler = -1;
              r1 = r8.pop;
              r15 = Reflect.apply(r1, r8, []);
              r16 = H.globalValue("Array");
              r14 = r16.isArray;
              r1 = r15.value;
              r14 = Reflect.apply(r14, r16, [r1]);
              r1 = r15.value;
              if (r14) { block = 516; continue; }
              if (!(typeof r1 === "object")) { block = 148; continue; }
              r14 = r15.value;
              r14 = r14.onStart;
              if (r14 === r0) { block = 415; continue; }
            case 148:
              handler = -1;
              r16 = r13[4];
              r14 = r9 == r2;
              r17 = void 0;
              if (r14) { block = 167; continue; }
              r17 = r9.styleAnimations;
            case 167:
              handler = -1;
              r14 = r15.path;
              r18 = Reflect.apply(r16, r0, [r17, r14]);
              r14 = r15.path;
              r16 = Reflect.apply(r16, r0, [r11, r14]);
              r17 = r16;
              if (!r18) { block = 227; continue; }
              if (r16 === r0) { block = 222; continue; }
              r14 = r13[5];
              r17 = r16;
              if (!r14) { block = 227; continue; }
              r14 = r18.onStart;
              r17 = r16;
              if (r14 === r0) { block = 227; continue; }
            case 222:
              handler = -1;
              r17 = r18.current;
            case 227:
              handler = -1;
              r14 = r13[6];
              if (!r14) { block = 284; continue; }
              if (!(r17 === r0)) { block = 284; continue; }
              r19 = r13[7];
              r16 = r19.warn;
              r20 = r15.path;
              r14 = r20.join;
              r20 = Reflect.apply(r14, r20, [r4]);
              r14 = H.globalValue("HermesInternal");
              r14 = r14.concat;
              r14 = Reflect.apply(r14, r3, [r20]);
              r14 = Reflect.apply(r16, r19, [r14]);
            case 284:
              handler = -1;
              r21 = r13[1];
              r16 = r12.current;
              r14 = r15.path;
              r14 = Reflect.apply(r21, r0, [r16, r14, r17]);
              r14 = r15.value;
              if (!(typeof r14 === "object")) { block = 339; continue; }
              r14 = r15.value;
              r14 = r14.onStart;
              if (!r14) { block = 339; continue; }
              r16 = r15.value;
              block = 385; continue;
            case 339:
              handler = -1;
              r20 = r13[8];
              r19 = r15.value;
              r14 = {duration: 0};
              r14 = Reflect.apply(r20, r0, [r19, r14]);
              r20 = r12.styleAnimations;
              r19 = r15.path;
              r19 = Reflect.apply(r21, r0, [r20, r19, r14]);
              r16 = r14;
            case 385:
              handler = -1;
              r14 = r16.onStart;
              r26 = r16;
              r25 = r16;
              r24 = r17;
              r23 = r10;
              r22 = r18;
              r14 = Reflect.apply(r14, r26, [r25, r24, r23, r22]);
              block = 596; continue;
            case 415:
              handler = -1;
              r17 = H.globalValue("Object");
              r16 = r17.keys;
              r14 = r15.value;
              r17 = Reflect.apply(r16, r17, [r14]);
              r14 = r17;
              r16 = H.begin(r14);
            case 442:
              handler = -1;
              r17 = r14;
              step = H.next(r16); if (step) { r21 = step.value; } else { r16 = r21 = void 0; };
              r17 = r16;
              if (r17 === r0) { block = 596; continue; }
              handler = 509;
              r18 = r8.push;
              r17 = {value: null, path: null};
              r19 = r15.value;
              r19 = r19[r21];
              r17.value = r19;
              r20 = r15.path;
              r19 = r20.concat;
              r19 = Reflect.apply(r19, r20, [r21]);
              r17.path = r19;
              r17 = Reflect.apply(r18, r8, [r17]);
              block = 442; continue;
            case 509:
              handler = -1;
              r14 = caught;
              H.close(r16, true);
              throw r14;
            case 516:
              handler = -1;
              r1 = r1.length;
              r1 = r7 < r1;
              r14 = 0;
              if (!r1) { block = 596; continue; }
            case 530:
              handler = -1;
              r16 = r8.push;
              r1 = {value: null, path: null};
              r17 = r15.value;
              r17 = r17[r14];
              r1.value = r17;
              r18 = r15.path;
              r17 = r18.concat;
              r17 = Reflect.apply(r17, r18, [r14]);
              r1.path = r17;
              r1 = Reflect.apply(r16, r8, [r1]);
              r14 = r14 + r6;
              r1 = r15.value;
              r1 = r1.length;
              if (r14 < r1) { block = 530; continue; }
            case 596:
              handler = -1;
              r1 = r8.length;
              if (r1 > r7) { block = 80; continue; }
            case 608:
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

  // F38149 · styleAnimationCallback
  function make38149(env) {
    return H.capture(function styleAnimationCallback(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = arg1;
              if (r2) { block = 226; continue; }
              r1 = r0[3];
              r7 = [];
              r7[0] = r1;
              r1 = r7.length;
              r6 = 0;
              r5 = void 0;
              r4 = globalThis;
              r3 = false;
              if (!(r1 > r6)) { block = 226; continue; }
            case 44:
              handler = -1;
              r1 = r7.pop;
              r9 = Reflect.apply(r1, r7, []);
              r8 = H.globalValue("Array");
              r1 = r8.isArray;
              r1 = Reflect.apply(r1, r8, [r9]);
              if (r1) { block = 175; continue; }
              if (!(typeof r9 === "object")) { block = 91; continue; }
              r1 = r9.onStart;
              if (r1 === r5) { block = 120; continue; }
            case 91:
              handler = -1;
              r1 = r9.finished;
              if (r1) { block = 214; continue; }
              r1 = r9.callback;
              if (!r1) { block = 214; continue; }
              r1 = r9.callback;
              r1 = Reflect.apply(r1, r9, [r3]);
              block = 214; continue;
            case 120:
              handler = -1;
              r8 = H.globalValue("Object");
              r1 = r8.values;
              r10 = Reflect.apply(r1, r8, [r9]);
              r1 = r10;
              r8 = H.begin(r1);
            case 142:
              handler = -1;
              r10 = r1;
              step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
              r10 = r8;
              if (r10 === r5) { block = 214; continue; }
              handler = 168;
              r10 = r7.push;
              r10 = Reflect.apply(r10, r7, [r11]);
              block = 142; continue;
            case 168:
              handler = -1;
              r1 = caught;
              H.close(r8, true);
              throw r1;
            case 175:
              handler = -1;
              r1 = r9;
              r8 = H.begin(r1);
            case 181:
              handler = -1;
              r9 = r1;
              step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
              r9 = r8;
              if (r9 === r5) { block = 214; continue; }
              handler = 207;
              r9 = r7.push;
              r9 = Reflect.apply(r9, r7, [r10]);
              block = 181; continue;
            case 207:
              handler = -1;
              r1 = caught;
              H.close(r8, true);
              throw r1;
            case 214:
              handler = -1;
              r1 = r7.length;
              if (r1 > r6) { block = 44; continue; }
            case 226:
              handler = -1;
              r1 = r0[9];
              r0 = null;
              if (r1 == r0) { block = 243; continue; }
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
            case 243:
              handler = -1;
              r0 = void 0;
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

  return make749(void 0);
};

// Metro 37 · processFilter
module.exports = function(H) {
  // F38
  function make38(env) {
    return H.capture(function module37(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[6] = make3257(scope);
      scope[7] = make3258(scope);
      scope[8] = make3259(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3256(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = new RegExp("\\n", "g");
      scope[1] = value5;
      const value6 = new RegExp("([\\w-]+)\\(([^()]*|\\([^()]*\\)|[^()]*\\([^()]*\\)[^()]*)\\)", "g");
      scope[2] = value6;
      const value7 = new RegExp("([+-]?\\d*(\\.\\d+)?)([a-zA-Z%]+)?", "g");
      scope[3] = value7;
      const value8 = new RegExp("\\s+(?![^(]*\\))", "");
      scope[4] = value8;
      const value9 = new RegExp("([+-]?\\d*(\\.\\d+)?)([\\w\\W]+)?", "g");
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F3256 · processFilter
  function make3256(env) {
    return H.capture(function processFilter(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r7 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r0 = [];
              r9 = null;
              if (r4 == r9) { block = 578; continue; }
              r8 = env;
              if (typeof r4 === "string") { block = 362; continue; }
              r6 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r4]);
              if (r1) { block = 111; continue; }
              r3 = H.globalValue("TypeError");
              r1 = H.globalValue("HermesInternal");
              r14 = r1.concat;
              r5 = " filter is not a string or array";
              r2 = "";
              r1 = typeof r4;
              r20 = Reflect.apply(r14, r2, [r1, r5]);
              r2 = void 0;
              r21 = r2;
              r1 = Reflect.construct(r3, [r20]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 111:
              handler = -1;
              r5 = r4;
              r2 = H.begin(r5);
              r3 = 0;
              r1 = "dropShadow";
            case 123:
              handler = -1;
              r14 = r5;
              step = H.next(r2); if (step) { r16 = step.value; } else { r2 = r16 = void 0; };
              r14 = r2;
              if (r14 === r7) { block = 576; continue; }
              handler = 355;
              r15 = H.globalValue("Object");
              r14 = r15.entries;
              r14 = Reflect.apply(r14, r15, [r16]);
              r15 = r14[0];
              r17 = r15;
              r14 = H.begin(r17);
              r15 = r17;
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r15 = r14;
              r15 = r15 === r7;
              r16 = void 0;
              if (r15) { block = 188; continue; }
              r16 = r18;
            case 188:
              handler = 355;
              r13 = r16;
              r16 = void 0;
              if (r15) { block = 221; continue; }
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r17 = r14;
              r17 = r17 === r7;
              r16 = void 0;
              r15 = r17;
              if (r17) { block = 221; continue; }
              r16 = r18;
              r15 = r17;
            case 221:
              handler = 355;
              r12 = r16;
              if (r15) { block = 230; continue; }
              H.close(r14, false);
            case 230:
              handler = 355;
              r14 = r13;
              if (r14 === r1) { block = 296; continue; }
              r16 = r8[6];
              r15 = r13;
              r14 = r12;
              r14 = Reflect.apply(r16, r3, [r15, r14]);
              r10 = r14;
              if (!(r14 == r9)) { block = 272; continue; }
              handler = -1;
              r14 = [];
              r15 = r2;
              H.close(r15, false);
              return r14;
            case 272:
              handler = 355;
              r15 = {};
              r16 = r13;
              r14 = r10;
              r15[r16] = r14;
              r14 = r0.push;
              r14 = Reflect.apply(r14, r0, [r15]);
              block = 338; continue;
            case 296:
              handler = 355;
              r15 = r8[7];
              r14 = r12;
              r14 = Reflect.apply(r15, r3, [r14]);
              r11 = r14;
              if (r14 == r9) { block = 343; continue; }
              r15 = r0.push;
              r14 = {dropShadow: null};
              r16 = r11;
              r14.dropShadow = r16;
              r14 = Reflect.apply(r15, r0, [r14]);
            case 338:
              handler = 355;
              block = 123; continue;
            case 343:
              handler = -1;
              r1 = [];
              r3 = r2;
              H.close(r3, false);
              return r1;
            case 355:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 362:
              handler = -1;
              r3 = r4.replace;
              r2 = r8[1];
              r1 = " ";
              r7 = Reflect.apply(r3, r4, [r2, r1]);
              r2 = r8[2];
              r6 = 0;
              r2.lastIndex = r6;
              r1 = r2.exec;
              r1 = Reflect.apply(r1, r2, [r7]);
              r5 = "hueRotate";
              r4 = "hue-rotate";
              r3 = "dropShadow";
              r2 = "drop-shadow";
              if (!r1) { block = 576; continue; }
            case 429:
              handler = -1;
              r11 = r1[1];
              r10 = r11.toLowerCase;
              r13 = Reflect.apply(r10, r11, []);
              r12 = r13 === r2;
              r10 = r1;
              if (r12) { block = 513; continue; }
              r11 = r3;
              if (r12) { block = 471; continue; }
              r12 = r5;
              if (r13 === r4) { block = 468; continue; }
              r12 = r13;
            case 468:
              handler = -1;
              r11 = r12;
            case 471:
              handler = -1;
              r13 = r8[6];
              r12 = r10[2];
              r13 = Reflect.apply(r13, r6, [r11, r12]);
              if (!(r13 == r9)) { block = 495; continue; }
              r12 = [];
              return r12;
            case 495:
              handler = -1;
              r12 = {};
              r12[r11] = r13;
              r11 = r0.push;
              r11 = Reflect.apply(r11, r0, [r12]);
              block = 556; continue;
            case 513:
              handler = -1;
              r11 = r8[7];
              r10 = r10[2];
              r12 = Reflect.apply(r11, r6, [r10]);
              if (!(r12 == r9)) { block = 536; continue; }
              r10 = [];
              return r10;
            case 536:
              handler = -1;
              r11 = r0.push;
              r10 = {dropShadow: null};
              r10.dropShadow = r12;
              r10 = Reflect.apply(r11, r0, [r10]);
            case 556:
              handler = -1;
              r11 = r8[2];
              r10 = r11.exec;
              r1 = Reflect.apply(r10, r11, [r7]);
              if (r1) { block = 429; continue; }
            case 576:
              handler = -1;
              return r0;
            case 578:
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

  // F3257 · _getFilterAmount
  function make3257(env) {
    return H.capture(function _getFilterAmount(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg2;
            if (typeof r5 === "string") { block = 28; continue; }
            r2 = void 0;
            r6 = void 0;
            r4 = r5;
            if (typeof r4 === "number") { block = 114; continue; }
            return r2;
          case 28:
            r3 = env;
            r7 = r3[3];
            r0 = 0;
            r7.lastIndex = r0;
            r3 = r7.exec;
            r7 = Reflect.apply(r3, r7, [r5]);
            if (!r7) { block = 403; continue; }
            r3 = globalThis;
            r9 = H.globalValue("isNaN");
            r10 = H.globalValue("Number");
            r8 = r7[1];
            r2 = void 0;
            r8 = Reflect.apply(r10, r2, [r8]);
            r8 = Reflect.apply(r9, r2, [r8]);
            if (r8) { block = 403; continue; }
            r8 = H.globalValue("Number");
            r3 = r7[1];
            r4 = Reflect.apply(r8, r2, [r3]);
            r6 = r7[3];
          case 114:
            r7 = arg1;
            r3 = "hueRotate";
            if (r3 === r7) { block = 331; continue; }
            r3 = "blur";
            if (r3 === r7) { block = 293; continue; }
            r3 = "brightness";
            if (r3 === r7) { block = 205; continue; }
            r3 = "contrast";
            if (r3 === r7) { block = 205; continue; }
            r3 = "grayscale";
            if (r3 === r7) { block = 205; continue; }
            r3 = "invert";
            if (r3 === r7) { block = 205; continue; }
            r3 = "opacity";
            if (r3 === r7) { block = 205; continue; }
            r3 = "saturate";
            if (r3 === r7) { block = 205; continue; }
            r3 = "sepia";
            if (r3 === r7) { block = 205; continue; }
            r2 = void 0;
            return r2;
          case 205:
            if (!(typeof r5 === "string")) { block = 230; continue; }
            r3 = r5.trim;
            r5 = Reflect.apply(r3, r5, []);
            r3 = "";
            if (r5 === r3) { block = 288; continue; }
          case 230:
            r3 = globalThis;
            r3 = H.globalValue("Boolean");
            r2 = void 0;
            r3 = Reflect.apply(r3, r2, [r6]);
            if (!r3) { block = 258; continue; }
            r3 = "%";
            if (!(r6 === r3)) { block = 286; continue; }
          case 258:
            r0 = 0;
            if (r4 < r0) { block = 286; continue; }
            r5 = "%";
            r3 = r4;
            if (!(r6 === r5)) { block = 284; continue; }
            r0 = 100;
            r3 = r4 / r0;
          case 284:
            return r3;
          case 286:
            return r2;
          case 288:
            r0 = 1;
            return r0;
          case 293:
            r3 = globalThis;
            r3 = H.globalValue("Boolean");
            r2 = void 0;
            r3 = Reflect.apply(r3, r2, [r6]);
            if (!r3) { block = 321; continue; }
            r3 = "px";
            if (!(r6 === r3)) { block = 329; continue; }
          case 321:
            r0 = 0;
            if (r4 < r0) { block = 329; continue; }
            return r4;
          case 329:
            return r2;
          case 331:
            r0 = 0;
            if (r4 === r0) { block = 401; continue; }
            r3 = "deg";
            if (r6 === r3) { block = 357; continue; }
            r3 = "rad";
            if (!(r6 === r3)) { block = 397; continue; }
          case 357:
            r5 = "rad";
            r3 = r4;
            if (!(r6 === r5)) { block = 395; continue; }
            r1 = 180;
            r1 = r1 * r4;
            r4 = globalThis;
            r4 = H.globalValue("Math");
            r4 = r4.PI;
            r3 = r1 / r4;
          case 395:
            return r3;
          case 397:
            r2 = void 0;
            return r2;
          case 401:
            return r0;
          case 403:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F3258 · parseDropShadow
  function make3258(env) {
    return H.capture(function parseDropShadow(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = env;
            r6 = arg1;
            r20 = r6;
            if (!(typeof r20 === "string")) { block = 28; continue; }
            r5 = r21[8];
            r0 = 0;
            r20 = Reflect.apply(r5, r0, [r6]);
          case 28:
            r5 = {offsetX: 0, offsetY: 0};
            r18 = r20;
            r4 = void 0;
            r3 = null;
            r16 = globalThis;
            r15 = "0";
            r14 = "px";
            r0 = 0;
            r13 = "color";
            r12 = "standardDeviation";
            r11 = "offsetY";
            r10 = "offsetX";
            r9 = void 0;
            r8 = void 0;
            r6 = void 0;
            r7 = void 0;
            r19 = H.keys(r18); r1 = 0; r2 = r19 && r19.length;
            if (r19 === void 0) { block = 642; continue; }
          case 96:
            r23 = r9;
            r24 = r8;
            r6 = r23;
            r7 = r24;
            r17 = r19[r1++];
            if (r17 === void 0) { block = 642; continue; }
            r22 = r17;
            if (r10 === r22) { block = 494; continue; }
            if (r11 === r22) { block = 346; continue; }
            if (r12 === r22) { block = 186; continue; }
            if (r13 === r22) { block = 147; continue; }
            return r3;
          case 147:
            r22 = r21[0];
            r25 = r22.default;
            r22 = r20.color;
            r22 = Reflect.apply(r25, r4, [r22]);
            if (r22 == r3) { block = 184; continue; }
            r5.color = r22;
            r9 = r23;
            r8 = r24;
            block = 96; continue;
          case 184:
            return r3;
          case 186:
            r22 = r20.standardDeviation;
            if (typeof r22 === "string") { block = 208; continue; }
            r22 = r20.standardDeviation;
            block = 319; continue;
          case 208:
            r27 = r20.standardDeviation;
            r26 = r21[5];
            r26.lastIndex = r0;
            r25 = r26.exec;
            r26 = Reflect.apply(r25, r26, [r27]);
            r25 = null;
            if (!r26) { block = 316; continue; }
            r29 = H.globalValue("Number");
            r28 = r29.isNaN;
            r27 = r26[1];
            r27 = Reflect.apply(r28, r29, [r27]);
            r25 = null;
            if (r27) { block = 316; continue; }
            r27 = r26[3];
            if (r27 == r3) { block = 283; continue; }
            r27 = r26[3];
            r25 = null;
            if (!(r27 === r14)) { block = 316; continue; }
          case 283:
            r27 = r26[3];
            if (!(r27 == r3)) { block = 301; continue; }
            r27 = r26[1];
            r25 = null;
            if (!(r27 === r15)) { block = 316; continue; }
          case 301:
            r27 = H.globalValue("Number");
            r26 = r26[1];
            r25 = Reflect.apply(r27, r4, [r26]);
          case 316:
            r22 = r25;
          case 319:
            if (r22 == r3) { block = 344; continue; }
            if (r22 < r0) { block = 344; continue; }
            r5.standardDeviation = r22;
            r9 = r23;
            r8 = r24;
            block = 96; continue;
          case 344:
            return r3;
          case 346:
            r22 = r20.offsetY;
            if (typeof r22 === "string") { block = 368; continue; }
            r22 = r20.offsetY;
            block = 479; continue;
          case 368:
            r27 = r20.offsetY;
            r26 = r21[5];
            r26.lastIndex = r0;
            r25 = r26.exec;
            r26 = Reflect.apply(r25, r26, [r27]);
            r25 = null;
            if (!r26) { block = 476; continue; }
            r29 = H.globalValue("Number");
            r28 = r29.isNaN;
            r27 = r26[1];
            r27 = Reflect.apply(r28, r29, [r27]);
            r25 = null;
            if (r27) { block = 476; continue; }
            r27 = r26[3];
            if (r27 == r3) { block = 443; continue; }
            r27 = r26[3];
            r25 = null;
            if (!(r27 === r14)) { block = 476; continue; }
          case 443:
            r27 = r26[3];
            if (!(r27 == r3)) { block = 461; continue; }
            r27 = r26[1];
            r25 = null;
            if (!(r27 === r15)) { block = 476; continue; }
          case 461:
            r27 = H.globalValue("Number");
            r26 = r26[1];
            r25 = Reflect.apply(r27, r4, [r26]);
          case 476:
            r22 = r25;
          case 479:
            r9 = r22;
            r8 = r24;
            if (!(r9 == r3)) { block = 96; continue; }
            return r3;
          case 494:
            r22 = r20.offsetX;
            if (typeof r22 === "string") { block = 516; continue; }
            r22 = r20.offsetX;
            block = 627; continue;
          case 516:
            r26 = r20.offsetX;
            r25 = r21[5];
            r25.lastIndex = r0;
            r24 = r25.exec;
            r25 = Reflect.apply(r24, r25, [r26]);
            r24 = null;
            if (!r25) { block = 624; continue; }
            r28 = H.globalValue("Number");
            r27 = r28.isNaN;
            r26 = r25[1];
            r26 = Reflect.apply(r27, r28, [r26]);
            r24 = null;
            if (r26) { block = 624; continue; }
            r26 = r25[3];
            if (r26 == r3) { block = 591; continue; }
            r26 = r25[3];
            r24 = null;
            if (!(r26 === r14)) { block = 624; continue; }
          case 591:
            r26 = r25[3];
            if (!(r26 == r3)) { block = 609; continue; }
            r26 = r25[1];
            r24 = null;
            if (!(r26 === r15)) { block = 624; continue; }
          case 609:
            r26 = H.globalValue("Number");
            r25 = r25[1];
            r24 = Reflect.apply(r26, r4, [r25]);
          case 624:
            r22 = r24;
          case 627:
            r8 = r22;
            r9 = r23;
            if (!(r8 == r3)) { block = 96; continue; }
            return r3;
          case 642:
            if (r7 == r3) { block = 664; continue; }
            if (r6 == r3) { block = 664; continue; }
            r5.offsetX = r7;
            r5.offsetY = r6;
            return r5;
          case 664:
            return r3;
        }
      }
    }, env);
  }

  // F3259 · parseDropShadowString
  function make3259(env) {
    return H.capture(function parseDropShadowString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r5 = arg1;
              r10 = void 0;
              r3 = void 0;
              r2 = void 0;
              r11 = void 0;
              r1 = {offsetX: 0, offsetY: 0};
              r9 = 0;
              r13 = 0;
              r12 = false;
              r4 = r5.split;
              r0 = r14[4];
              r0 = Reflect.apply(r4, r5, [r0]);
              r8 = r0;
              r5 = H.begin(r8);
              r0 = null;
              r6 = 1;
              r4 = 2;
            case 58:
              handler = -1;
              r15 = r8;
              step = H.next(r5); if (step) { r16 = step.value; } else { r5 = r16 = void 0; };
              r15 = r5;
              if (r15 === r10) { block = 239; continue; }
              handler = 232;
              r11 = r16;
              r15 = r14[0];
              r15 = r15.default;
              r15 = Reflect.apply(r15, r10, [r16]);
              if (!(r15 == r0)) { block = 192; continue; }
              r15 = r13;
              if (r9 === r15) { block = 177; continue; }
              if (r6 === r15) { block = 151; continue; }
              if (r4 === r15) { block = 119; continue; }
              handler = -1;
              r15 = r5;
              H.close(r15, false);
              return r0;
            case 119:
              handler = 232;
              r15 = r12;
              if (r15) { block = 143; continue; }
              r15 = r11;
              r1.standardDeviation = r15;
              r15 = r13;
              r13 = r15 + r6;
              block = 187; continue;
            case 143:
              handler = -1;
              r15 = r5;
              H.close(r15, false);
              return r0;
            case 151:
              handler = 232;
              r15 = r12;
              if (r15) { block = 169; continue; }
              r2 = r11;
              r15 = r13;
              r13 = r15 + r6;
              block = 187; continue;
            case 169:
              handler = -1;
              r15 = r5;
              H.close(r15, false);
              return r0;
            case 177:
              handler = 232;
              r3 = r11;
              r15 = r13;
              r13 = r15 + r6;
            case 187:
              handler = 232;
              block = 58; continue;
            case 192:
              handler = 232;
              r15 = r1.color;
              if (!(r15 == r0)) { block = 224; continue; }
              r15 = r3;
              if (r15 == r0) { block = 210; continue; }
              r12 = true;
            case 210:
              handler = 232;
              r15 = r11;
              r1.color = r15;
              block = 58; continue;
            case 224:
              handler = -1;
              r4 = r5;
              H.close(r4, false);
              return r0;
            case 232:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 239:
              handler = -1;
              r4 = r3;
              if (r4 == r0) { block = 267; continue; }
              r4 = r2;
              if (r4 == r0) { block = 267; continue; }
              r1.offsetX = r3;
              r1.offsetY = r2;
              return r1;
            case 267:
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

  return make38(void 0);
};

// Metro 24 · processBackgroundImage
module.exports = function(H) {
  // F25
  function make25(env) {
    return H.capture(function module24(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make3213(void 0);
      scope[15] = make3214(scope);
      scope[16] = make3215(scope);
      scope[17] = make3216(scope);
      scope[18] = make3217(scope);
      scope[19] = make3218(scope);
      scope[20] = make3219(scope);
      scope[21] = make3220(scope);
      scope[22] = make3221(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3212(scope);
      const value2 = new RegExp("\\n", "g");
      scope[2] = value2;
      const value3 = new RegExp("^(linear|radial)-gradient\\(((?:\\([^)]*\\)|[^()])*)\\)", "");
      scope[3] = value3;
      const value4 = new RegExp(",(?![^(]*\\))", "");
      scope[4] = value4;
      const value5 = new RegExp("\\s+", "");
      scope[5] = value5;
      const value6 = new RegExp("\\S+\\([^)]*\\)|\\S+", "g");
      scope[6] = value6;
      const value7 = new RegExp("\\s+", "g");
      scope[7] = value7;
      const value8 = new RegExp("^to\\s+(?:top|bottom|left|right)(?:\\s+(?:top|bottom|left|right))?", "i");
      scope[8] = value8;
      const value9 = new RegExp("^([+-]?\\d*\\.?\\d+)(deg|grad|rad|turn)$", "i");
      scope[9] = value9;
      const value10 = {type: "angle", value: 180};
      scope[10] = value10;
      scope[11] = "ellipse";
      scope[12] = "farthest-corner";
      const value11 = {top: "50%", left: "50%"};
      scope[13] = value11;
      return void 0;
    }, env);
  }

  // F3212 · processBackgroundImage
  function make3212(env) {
    return H.capture(function processBackgroundImage(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r15 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r21 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r0 = [];
              r14 = null;
              if (r5 == r14) { block = 832; continue; }
              r1 = env;
              if (typeof r5 === "string") { block = 797; continue; }
              r2 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r2 = Reflect.apply(r2, r3, [r5]);
              if (!r2) { block = 827; continue; }
              r13 = r5;
              r3 = H.begin(r13);
              r12 = 0;
              r11 = "farthest-corner";
              r10 = "farthest-side";
              r9 = "closest-corner";
              r8 = "closest-side";
              r7 = "ellipse";
              r6 = "circle";
              r4 = "radial-gradient";
              r2 = "linear-gradient";
            case 121:
              handler = -1;
              r25 = r13;
              step = H.next(r3); if (step) { r26 = step.value; } else { r3 = r26 = void 0; };
              r25 = r3;
              if (r25 === r15) { block = 827; continue; }
              handler = 790;
              r24 = r26;
              r25 = r1[15];
              r25 = Reflect.apply(r25, r12, [r26]);
              r23 = r25;
              if (r25 == r14) { block = 778; continue; }
              r25 = r24;
              r25 = r25.type;
              if (r25 === r2) { block = 547; continue; }
              r25 = r24;
              r25 = r25.type;
              if (!(r25 === r4)) { block = 773; continue; }
              r18 = r1[11];
              r17 = r1[12];
              r25 = {};
              r29 = r1[13];
              r30 = r25;
              r26 = H.spread(r30, r29);
              r16 = r25;
              r25 = r24;
              r25 = r25.shape;
              if (r25 == r14) { block = 274; continue; }
              r25 = r24;
              r25 = r25.shape;
              if (r25 === r6) { block = 265; continue; }
              r25 = r24;
              r25 = r25.shape;
              if (r25 === r7) { block = 265; continue; }
              handler = -1;
              r25 = [];
              r26 = r3;
              H.close(r26, false);
              return r25;
            case 265:
              handler = 790;
              r25 = r24;
              r18 = r25.shape;
            case 274:
              handler = 790;
              r25 = r24;
              r25 = r25.size;
              if (r25 == r14) { block = 471; continue; }
              r25 = r24;
              r25 = r25.size;
              if (!(typeof r25 === "string")) { block = 359; continue; }
              r25 = r24;
              r25 = r25.size;
              if (r25 === r8) { block = 463; continue; }
              r25 = r24;
              r25 = r25.size;
              if (r25 === r9) { block = 463; continue; }
              r25 = r24;
              r25 = r25.size;
              if (r25 === r10) { block = 463; continue; }
              r25 = r24;
              r25 = r25.size;
              if (r25 === r11) { block = 463; continue; }
            case 359:
              handler = 790;
              r25 = r24;
              r25 = r25.size;
              if (!(typeof r25 === "object")) { block = 409; continue; }
              r25 = r24;
              r25 = r25.size;
              r25 = r25.x;
              if (r25 == r14) { block = 409; continue; }
              r25 = r24;
              r25 = r25.size;
              r25 = r25.y;
              if (!(r25 == r14)) { block = 421; continue; }
            case 409:
              handler = -1;
              r25 = [];
              r26 = r3;
              H.close(r26, false);
              return r25;
            case 421:
              handler = 790;
              r25 = {x: null, y: null};
              r26 = r24;
              r27 = r26.size;
              r27 = r27.x;
              r25.x = r27;
              r26 = r26.size;
              r26 = r26.y;
              r25.y = r26;
              r17 = r25;
              block = 471; continue;
            case 463:
              handler = 790;
              r25 = r24;
              r17 = r25.size;
            case 471:
              handler = 790;
              r25 = r24;
              r25 = r25.position;
              if (r25 == r14) { block = 491; continue; }
              r25 = r24;
              r16 = r25.position;
            case 491:
              handler = 790;
              r27 = r0;
              r26 = r27.concat;
              r25 = {type: "radial-gradient", shape: null, size: null, position: null, colorStops: null};
              r28 = r18;
              r25.shape = r28;
              r28 = r17;
              r25.size = r28;
              r28 = r16;
              r25.position = r28;
              r28 = r23;
              r25.colorStops = r28;
              r0 = Reflect.apply(r26, r27, [r25]);
              block = 773; continue;
            case 547:
              handler = 790;
              r22 = r1[10];
              r25 = r24;
              r25 = r25.direction;
              r26 = r25 != r14;
              r25 = null;
              if (!r26) { block = 587; continue; }
              r26 = r24;
              r27 = r26.direction;
              r26 = r27.toLowerCase;
              r25 = Reflect.apply(r26, r27, []);
            case 587:
              handler = 790;
              r21 = r25;
              if (r25 == r14) { block = 736; continue; }
              r27 = r1[9];
              r26 = r27.test;
              r25 = r21;
              r25 = Reflect.apply(r26, r27, [r25]);
              if (r25) { block = 685; continue; }
              r27 = r1[8];
              r26 = r27.test;
              r25 = r21;
              r25 = Reflect.apply(r26, r27, [r25]);
              if (r25) { block = 649; continue; }
              handler = -1;
              r25 = [];
              r26 = r3;
              H.close(r26, false);
              return r25;
            case 649:
              handler = 790;
              r26 = r1[20];
              r25 = r21;
              r25 = Reflect.apply(r26, r12, [r25]);
              r19 = r25;
              if (!(r25 == r14)) { block = 680; continue; }
              handler = -1;
              r25 = [];
              r26 = r3;
              H.close(r26, false);
              return r25;
            case 680:
              handler = 790;
              r22 = r19;
              block = 736; continue;
            case 685:
              handler = 790;
              r26 = r1[21];
              r25 = r21;
              r25 = Reflect.apply(r26, r12, [r25]);
              r20 = r25;
              if (!(r25 == r14)) { block = 716; continue; }
              handler = -1;
              r25 = [];
              r26 = r3;
              H.close(r26, false);
              return r25;
            case 716:
              handler = 790;
              r25 = {type: "angle", value: null};
              r26 = r20;
              r25.value = r26;
              r22 = r25;
            case 736:
              handler = 790;
              r27 = r0;
              r26 = r27.concat;
              r25 = {type: "linear-gradient", direction: null, colorStops: null};
              r28 = r22;
              r25.direction = r28;
              r28 = r23;
              r25.colorStops = r28;
              r0 = Reflect.apply(r26, r27, [r25]);
            case 773:
              handler = 790;
              block = 121; continue;
            case 778:
              handler = -1;
              r2 = [];
              r4 = r3;
              H.close(r4, false);
              return r2;
            case 790:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 797:
              handler = -1;
              r3 = r1[16];
              r4 = r5.replace;
              r2 = r1[2];
              r1 = " ";
              r2 = Reflect.apply(r4, r5, [r2, r1]);
              r1 = 0;
              r0 = Reflect.apply(r3, r1, [r2]);
            case 827:
              handler = -1;
              r1 = r0;
              return r1;
            case 832:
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

  // F3213 · isValidColorStopPosition
  function make3213(env) {
    return H.capture(function isValidColorStopPosition(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      if (!(typeof r3 === "number")) {
        r1 = typeof r3 === "string";
        if (!(!(typeof r3 === "string"))) {
          r4 = r3.endsWith;
          r2 = "%";
          r1 = Reflect.apply(r4, r3, [r2]);
        }
        if (r1) {
          r2 = globalThis;
          r5 = H.globalValue("Number");
          r4 = r5.isFinite;
          r2 = H.globalValue("parseFloat");
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r3]);
          r1 = Reflect.apply(r4, r5, [r2]);
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Number");
      r1 = r2.isFinite;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F3214 · processColorStops
  function make3214(env) {
    return H.capture(function processColorStops(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r8 = arg1;
              r7 = void 0;
              r9 = void 0;
              r0 = [];
              r1 = r8.colorStops;
              r1 = r1.length;
              r6 = 0;
              r1 = r6 < r1;
              r5 = 1;
              r4 = null;
              r3 = globalThis;
              r2 = 0;
              if (!r1) { block = 317; continue; }
            case 46:
              handler = -1;
              r1 = r8.colorStops;
              r12 = r1[r2];
              r11 = r12.positions;
              r13 = r12.color;
              r1 = r2;
              if (!(r13 == r4)) { block = 105; continue; }
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r13 = Reflect.apply(r13, r14, [r11]);
              if (!r13) { block = 105; continue; }
              r13 = r11.length;
              if (r13 === r5) { block = 257; continue; }
            case 105:
              handler = -1;
              r14 = r10[0];
              r13 = r10[1];
              r13 = r13[0];
              r14 = Reflect.apply(r14, r7, [r13]);
              r13 = r14.default;
              r12 = r12.color;
              r14 = Reflect.apply(r13, r14, [r12]);
              if (r14 == r4) { block = 255; continue; }
              if (r11 == r4) { block = 154; continue; }
              r12 = r11.length;
              if (r12 > r6) { block = 176; continue; }
            case 154:
              handler = -1;
              r13 = r0.push;
              r12 = {color: null, position: null};
              r12.color = r14;
              r12 = Reflect.apply(r13, r0, [r12]);
              block = 295; continue;
            case 176:
              handler = -1;
              r12 = r11;
              r13 = H.begin(r12);
            case 182:
              handler = -1;
              r15 = r12;
              step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
              r15 = r13;
              if (r15 === r7) { block = 295; continue; }
              handler = 248;
              r9 = r16;
              r15 = r10[14];
              r15 = Reflect.apply(r15, r6, [r16]);
              if (r15) { block = 219; continue; }
              handler = -1;
              r15 = r13;
              H.close(r15, false);
              return r4;
            case 219:
              handler = 248;
              r16 = r0.push;
              r15 = {color: null, position: null};
              r15.color = r14;
              r17 = r9;
              r15.position = r17;
              r15 = Reflect.apply(r16, r0, [r15]);
              block = 182; continue;
            case 248:
              handler = -1;
              r12 = caught;
              H.close(r13, true);
              throw r12;
            case 255:
              handler = -1;
              return r4;
            case 257:
              handler = -1;
              r13 = r11[0];
              r11 = r10[14];
              r11 = Reflect.apply(r11, r6, [r13]);
              if (r11) { block = 275; continue; }
              return r4;
            case 275:
              handler = -1;
              r12 = r0.push;
              r11 = {color: null, position: null};
              r11.position = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
            case 295:
              handler = -1;
              r2 = r1 + r5;
              r1 = r8.colorStops;
              r1 = r1.length;
              if (r2 < r1) { block = 46; continue; }
            case 317:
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

  // F3215 · parseBackgroundImageCSSString
  function make3215(env) {
    return H.capture(function parseBackgroundImageCSSString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r7 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = [];
              r2 = r12[22];
              r6 = 0;
              r1 = arg1;
              r1 = Reflect.apply(r2, r6, [r1]);
              r5 = r1;
              r2 = H.begin(r5);
              r4 = null;
              r1 = "radial";
            case 45:
              handler = -1;
              r3 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r3 = r2;
              if (r3 === r7) { block = 288; continue; }
              handler = 281;
              r3 = r13.toLowerCase;
              r14 = Reflect.apply(r3, r13, []);
              r13 = r12[3];
              r3 = r13.exec;
              r3 = Reflect.apply(r3, r13, [r14]);
              r11 = r3;
              if (!r3) { block = 257; continue; }
              r13 = r11;
              r15 = r13;
              r3 = H.begin(r15);
              r13 = r15;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r13 = r3;
              r13 = r13 === r7;
              r14 = void 0;
              if (r13) { block = 150; continue; }
              r16 = r15;
              step = H.next(r3); if (step) { r17 = step.value; } else { r3 = r17 = void 0; };
              r16 = r3;
              r16 = r16 === r7;
              r14 = void 0;
              r13 = r16;
              if (r16) { block = 150; continue; }
              r14 = r17;
              r13 = r16;
            case 150:
              handler = 281;
              r10 = r14;
              r14 = void 0;
              if (r13) { block = 183; continue; }
              step = H.next(r3); if (step) { r16 = step.value; } else { r3 = r16 = void 0; };
              r15 = r3;
              r15 = r15 === r7;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 183; continue; }
              r14 = r16;
              r13 = r15;
            case 183:
              handler = 281;
              r9 = r14;
              if (r13) { block = 195; continue; }
              r13 = r3;
              H.close(r13, false);
            case 195:
              handler = 281;
              r14 = r10;
              r13 = r14.toLowerCase;
              r13 = Reflect.apply(r13, r14, []);
              if (r13 === r1) { block = 225; continue; }
              r14 = r12[18];
              r13 = r9;
              r13 = Reflect.apply(r14, r6, [r13]);
              block = 237; continue;
            case 225:
              handler = 281;
              r15 = r12[17];
              r14 = r9;
              r13 = Reflect.apply(r15, r6, [r14]);
            case 237:
              handler = 281;
              r8 = r13;
              if (r13 == r4) { block = 262; continue; }
              r14 = r0.push;
              r13 = r8;
              r13 = Reflect.apply(r14, r0, [r13]);
            case 257:
              handler = 281;
              block = 45; continue;
            case 262:
              handler = -1;
              r1 = [];
              r4 = r2;
              H.close(r4, false);
              return r1;
              handler = 281;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 281:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 288:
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

  // F3216 · parseRadialGradientCSSString
  function make3216(env) {
    return H.capture(function parseRadialGradientCSSString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r21 = env;
            r26 = arg1;
            r25 = r21[11];
            r30 = r21[12];
            r41 = {};
            r65 = r21[13];
            r66 = r41;
            r22 = H.spread(r66, r65);
            r23 = r26.split;
            r22 = r21[4];
            r23 = Reflect.apply(r23, r26, [r22]);
            r26 = r23[0];
            r22 = r26.trim;
            r27 = Reflect.apply(r22, r26, []);
            r22 = [];
            r0 = 0;
            r66 = r22;
            r65 = r23;
            r64 = 0;
            r1 = H.append(r66, r65, r64);
            r26 = r27.split;
            r23 = r21[5];
            r40 = Reflect.apply(r26, r27, [r23]);
            r23 = r40.length;
            r8 = r23 > r0;
            r12 = false;
            r26 = "circle";
            r28 = "ellipse";
            r16 = null;
            r39 = globalThis;
            r11 = void 0;
            r38 = "%";
            r37 = "px";
            r36 = "0";
            r35 = "at";
            r34 = "farthest-side";
            r33 = "closest-side";
            r32 = "farthest-corner";
            r31 = "closest-corner";
            r13 = false;
            r14 = false;
            r27 = r25;
            r18 = false;
            r17 = false;
            r19 = false;
            r23 = r41;
            r24 = r30;
            r29 = r27;
            if (!r8) { block = 2992; continue; }
          case 183:
            r25 = r40.shift;
            r44 = Reflect.apply(r25, r40, []);
            r5 = r12;
            r7 = r13;
            r15 = r14;
            r46 = r30;
            r45 = r27;
            r9 = r5;
            r6 = r7;
            r8 = r15;
            r43 = r46;
            r42 = r45;
            if (r44 == r16) { block = 2947; continue; }
            r25 = r44.toLowerCase;
            r44 = Reflect.apply(r25, r44, []);
            r25 = r44.trim;
            r48 = Reflect.apply(r25, r44, []);
            r20 = r48 === r26;
            if (r20) { block = 2889; continue; }
            if (r48 === r28) { block = 2889; continue; }
            r2 = r5;
            r3 = r7;
            r4 = true;
            r44 = r48;
            r25 = r45;
            if (r48 === r31) { block = 2911; continue; }
            r2 = r5;
            r3 = r7;
            r4 = true;
            r44 = r48;
            r25 = r45;
            if (r48 === r32) { block = 2911; continue; }
            r2 = r5;
            r3 = r7;
            r4 = true;
            r44 = r48;
            r25 = r45;
            if (r48 === r33) { block = 2911; continue; }
            r2 = r5;
            r3 = r7;
            r4 = true;
            r25 = r45;
            r44 = r48;
            if (r44 === r34) { block = 2911; continue; }
            r47 = r48.endsWith;
            r47 = Reflect.apply(r47, r48, [r37]);
            if (r47) { block = 2389; continue; }
            r47 = r48.endsWith;
            r47 = Reflect.apply(r47, r48, [r38]);
            if (r47) { block = 2389; continue; }
            r2 = r5;
            r3 = r7;
            r4 = r15;
            r44 = r46;
            r25 = r45;
            if (!(r48 === r35)) { block = 2911; continue; }
            r47 = r40.length;
            if (r47 === r0) { block = 2387; continue; }
            r47 = r40.length;
            r1 = 1;
            r62 = void 0;
            r61 = void 0;
            if (!(r47 === r1)) { block = 771; continue; }
            r47 = r40.shift;
            r49 = Reflect.apply(r47, r40, []);
            if (r49 == r16) { block = 2385; continue; }
            r47 = r49.toLowerCase;
            r49 = Reflect.apply(r47, r49, []);
            r47 = r49.trim;
            r51 = Reflect.apply(r47, r49, []);
            r52 = "0%";
            r47 = "50%";
            r49 = "left";
            r62 = r52;
            r61 = r47;
            if (r51 === r49) { block = 771; continue; }
            r49 = "center";
            r62 = r47;
            r61 = r62;
            if (r51 === r49) { block = 771; continue; }
            r50 = "100%";
            r49 = "right";
            r62 = r50;
            r61 = r47;
            if (r51 === r49) { block = 771; continue; }
            r49 = "top";
            r62 = r47;
            r61 = r52;
            if (r51 === r49) { block = 771; continue; }
            r49 = "bottom";
            r62 = r47;
            r61 = r50;
            if (r51 === r49) { block = 771; continue; }
            r49 = r51.endsWith;
            r49 = Reflect.apply(r49, r51, [r37]);
            if (r49) { block = 605; continue; }
            r49 = r51.endsWith;
            r49 = Reflect.apply(r49, r51, [r38]);
            r62 = void 0;
            r61 = void 0;
            if (!r49) { block = 771; continue; }
          case 605:
            r49 = 0;
            if (r51 === r36) { block = 756; continue; }
            r50 = r51.endsWith;
            r50 = Reflect.apply(r50, r51, [r37]);
            if (r50) { block = 718; continue; }
            if (typeof r51 === "number") { block = 692; continue; }
            r50 = typeof r51 === "string";
            if (!(typeof r51 === "string")) { block = 660; continue; }
            r52 = r51.endsWith;
            r50 = Reflect.apply(r52, r51, [r38]);
          case 660:
            if (!r50) { block = 690; continue; }
            r54 = H.globalValue("Number");
            r53 = r54.isFinite;
            r52 = H.globalValue("parseFloat");
            r52 = Reflect.apply(r52, r11, [r51]);
            r50 = Reflect.apply(r53, r54, [r52]);
          case 690:
            block = 708; continue;
          case 692:
            r53 = H.globalValue("Number");
            r52 = r53.isFinite;
            r50 = Reflect.apply(r52, r53, [r51]);
          case 708:
            r49 = void 0;
            if (!r50) { block = 756; continue; }
            r49 = r51;
            block = 756; continue;
          case 718:
            r50 = H.globalValue("parseFloat");
            r51 = Reflect.apply(r50, r11, [r51]);
            r52 = H.globalValue("Number");
            r50 = r52.isFinite;
            r52 = Reflect.apply(r50, r52, [r51]);
            r50 = null;
            if (!r52) { block = 753; continue; }
            r50 = r51;
          case 753:
            r49 = r50;
          case 756:
            r15 = r49 == r16;
            r62 = r49;
            r61 = r47;
            if (!r15) { block = 771; continue; }
            return r16;
          case 771:
            r47 = r40.length;
            r1 = 2;
            if (!(r47 === r1)) { block = 1563; continue; }
            r47 = r40.shift;
            r50 = Reflect.apply(r47, r40, []);
            r47 = r40.shift;
            r49 = Reflect.apply(r47, r40, []);
            if (r50 == r16) { block = 2383; continue; }
            if (r49 == r16) { block = 2383; continue; }
            r47 = r50.toLowerCase;
            r50 = Reflect.apply(r47, r50, []);
            r47 = r50.trim;
            r53 = Reflect.apply(r47, r50, []);
            r47 = r49.toLowerCase;
            r49 = Reflect.apply(r47, r49, []);
            r47 = r49.trim;
            r52 = Reflect.apply(r47, r49, []);
            r49 = ["left", "center", "right"];
            r50 = ["top", "center", "bottom"];
            r47 = r49.includes;
            r47 = Reflect.apply(r47, r49, [r53]);
            if (!r47) { block = 905; continue; }
            r47 = r50.includes;
            r47 = Reflect.apply(r47, r50, [r52]);
            if (r47) { block = 1494; continue; }
          case 905:
            r47 = r50.includes;
            r47 = Reflect.apply(r47, r50, [r53]);
            if (!r47) { block = 934; continue; }
            r47 = r49.includes;
            r47 = Reflect.apply(r47, r49, [r52]);
            if (r47) { block = 1423; continue; }
          case 934:
            r50 = "0%";
            r47 = "left";
            r49 = r50;
            if (r53 === r47) { block = 1174; continue; }
            r49 = "50%";
            r47 = "center";
            if (r53 === r47) { block = 1174; continue; }
            r49 = "100%";
            r47 = "right";
            if (r53 === r47) { block = 1174; continue; }
            r47 = r53.endsWith;
            r47 = Reflect.apply(r47, r53, [r37]);
            if (r47) { block = 1014; continue; }
            r47 = r53.endsWith;
            r47 = Reflect.apply(r47, r53, [r38]);
            if (r47) { block = 1014; continue; }
            return r16;
          case 1014:
            r47 = 0;
            if (r53 === r36) { block = 1165; continue; }
            r51 = r53.endsWith;
            r51 = Reflect.apply(r51, r53, [r37]);
            if (r51) { block = 1127; continue; }
            if (typeof r53 === "number") { block = 1101; continue; }
            r51 = typeof r53 === "string";
            if (!(typeof r53 === "string")) { block = 1069; continue; }
            r54 = r53.endsWith;
            r51 = Reflect.apply(r54, r53, [r38]);
          case 1069:
            if (!r51) { block = 1099; continue; }
            r56 = H.globalValue("Number");
            r55 = r56.isFinite;
            r54 = H.globalValue("parseFloat");
            r54 = Reflect.apply(r54, r11, [r53]);
            r51 = Reflect.apply(r55, r56, [r54]);
          case 1099:
            block = 1117; continue;
          case 1101:
            r55 = H.globalValue("Number");
            r54 = r55.isFinite;
            r51 = Reflect.apply(r54, r55, [r53]);
          case 1117:
            r47 = void 0;
            if (!r51) { block = 1165; continue; }
            r47 = r53;
            block = 1165; continue;
          case 1127:
            r51 = H.globalValue("parseFloat");
            r54 = Reflect.apply(r51, r11, [r53]);
            r55 = H.globalValue("Number");
            r51 = r55.isFinite;
            r55 = Reflect.apply(r51, r55, [r54]);
            r51 = null;
            if (!r55) { block = 1162; continue; }
            r51 = r54;
          case 1162:
            r47 = r51;
          case 1165:
            r49 = r47;
            if (!(r49 == r16)) { block = 1174; continue; }
            return r16;
          case 1174:
            r47 = "top";
            r62 = r49;
            r61 = r50;
            if (r52 === r47) { block = 1563; continue; }
            r61 = "50%";
            r47 = "center";
            r62 = r49;
            if (r52 === r47) { block = 1563; continue; }
            r61 = "100%";
            r47 = "bottom";
            r62 = r49;
            if (r52 === r47) { block = 1563; continue; }
            r47 = r52.endsWith;
            r47 = Reflect.apply(r47, r52, [r37]);
            if (r47) { block = 1257; continue; }
            r47 = r52.endsWith;
            r47 = Reflect.apply(r47, r52, [r38]);
            if (r47) { block = 1257; continue; }
            return r16;
          case 1257:
            r47 = 0;
            if (r52 === r36) { block = 1408; continue; }
            r50 = r52.endsWith;
            r50 = Reflect.apply(r50, r52, [r37]);
            if (r50) { block = 1370; continue; }
            if (typeof r52 === "number") { block = 1344; continue; }
            r50 = typeof r52 === "string";
            if (!(typeof r52 === "string")) { block = 1312; continue; }
            r51 = r52.endsWith;
            r50 = Reflect.apply(r51, r52, [r38]);
          case 1312:
            if (!r50) { block = 1342; continue; }
            r55 = H.globalValue("Number");
            r54 = r55.isFinite;
            r51 = H.globalValue("parseFloat");
            r51 = Reflect.apply(r51, r11, [r52]);
            r50 = Reflect.apply(r54, r55, [r51]);
          case 1342:
            block = 1360; continue;
          case 1344:
            r54 = H.globalValue("Number");
            r51 = r54.isFinite;
            r50 = Reflect.apply(r51, r54, [r52]);
          case 1360:
            r47 = void 0;
            if (!r50) { block = 1408; continue; }
            r47 = r52;
            block = 1408; continue;
          case 1370:
            r50 = H.globalValue("parseFloat");
            r51 = Reflect.apply(r50, r11, [r52]);
            r54 = H.globalValue("Number");
            r50 = r54.isFinite;
            r54 = Reflect.apply(r50, r54, [r51]);
            r50 = null;
            if (!r54) { block = 1405; continue; }
            r50 = r51;
          case 1405:
            r47 = r50;
          case 1408:
            r61 = r47;
            r62 = r49;
            if (!(r61 == r16)) { block = 1563; continue; }
            return r16;
          case 1423:
            r47 = "0%";
            r50 = "left";
            r49 = r47;
            if (r52 === r50) { block = 1459; continue; }
            r50 = "100%";
            r51 = "center";
            if (!(r52 === r51)) { block = 1456; continue; }
            r50 = "50%";
          case 1456:
            r49 = r50;
          case 1459:
            r50 = "top";
            if (r53 === r50) { block = 1486; continue; }
            r50 = "100%";
            r51 = "center";
            if (!(r53 === r51)) { block = 1483; continue; }
            r50 = "50%";
          case 1483:
            r47 = r50;
          case 1486:
            r61 = r47;
            r62 = r49;
            block = 1563; continue;
          case 1494:
            r47 = "0%";
            r50 = "left";
            r49 = r47;
            if (r53 === r50) { block = 1530; continue; }
            r50 = "100%";
            r51 = "center";
            if (!(r53 === r51)) { block = 1527; continue; }
            r50 = "50%";
          case 1527:
            r49 = r50;
          case 1530:
            r50 = "top";
            if (r52 === r50) { block = 1557; continue; }
            r50 = "100%";
            r51 = "center";
            if (!(r52 === r51)) { block = 1554; continue; }
            r50 = "50%";
          case 1554:
            r47 = r50;
          case 1557:
            r61 = r47;
            r62 = r49;
          case 1563:
            r47 = r40.length;
            r1 = 4;
            r52 = void 0;
            r51 = void 0;
            r49 = r62;
            r50 = r61;
            if (!(r47 === r1)) { block = 2198; continue; }
            r47 = r40.shift;
            r56 = Reflect.apply(r47, r40, []);
            r47 = r40.shift;
            r55 = Reflect.apply(r47, r40, []);
            r47 = r40.shift;
            r53 = Reflect.apply(r47, r40, []);
            r47 = r40.shift;
            r54 = Reflect.apply(r47, r40, []);
            if (r56 == r16) { block = 2381; continue; }
            if (r55 == r16) { block = 2381; continue; }
            if (r53 == r16) { block = 2381; continue; }
            if (r54 == r16) { block = 2381; continue; }
            r47 = r56.toLowerCase;
            r56 = Reflect.apply(r47, r56, []);
            r47 = r56.trim;
            r60 = Reflect.apply(r47, r56, []);
            r47 = r55.toLowerCase;
            r55 = Reflect.apply(r47, r55, []);
            r47 = r55.trim;
            r55 = Reflect.apply(r47, r55, []);
            r47 = r53.toLowerCase;
            r53 = Reflect.apply(r47, r53, []);
            r47 = r53.trim;
            r53 = Reflect.apply(r47, r53, []);
            r47 = r54.toLowerCase;
            r54 = Reflect.apply(r47, r54, []);
            r47 = r54.trim;
            r54 = Reflect.apply(r47, r54, []);
            r63 = 0;
            if (r55 === r36) { block = 1879; continue; }
            r47 = r55.endsWith;
            r47 = Reflect.apply(r47, r55, [r37]);
            if (r47) { block = 1841; continue; }
            if (typeof r55 === "number") { block = 1815; continue; }
            r47 = typeof r55 === "string";
            if (!(typeof r55 === "string")) { block = 1783; continue; }
            r56 = r55.endsWith;
            r47 = Reflect.apply(r56, r55, [r38]);
          case 1783:
            if (!r47) { block = 1813; continue; }
            r58 = H.globalValue("Number");
            r57 = r58.isFinite;
            r56 = H.globalValue("parseFloat");
            r56 = Reflect.apply(r56, r11, [r55]);
            r47 = Reflect.apply(r57, r58, [r56]);
          case 1813:
            block = 1831; continue;
          case 1815:
            r57 = H.globalValue("Number");
            r56 = r57.isFinite;
            r47 = Reflect.apply(r56, r57, [r55]);
          case 1831:
            r63 = void 0;
            if (!r47) { block = 1879; continue; }
            r63 = r55;
            block = 1879; continue;
          case 1841:
            r47 = H.globalValue("parseFloat");
            r55 = Reflect.apply(r47, r11, [r55]);
            r56 = H.globalValue("Number");
            r47 = r56.isFinite;
            r56 = Reflect.apply(r47, r56, [r55]);
            r47 = null;
            if (!r56) { block = 1876; continue; }
            r47 = r55;
          case 1876:
            r63 = r47;
          case 1879:
            r57 = 0;
            if (r54 === r36) { block = 2030; continue; }
            r47 = r54.endsWith;
            r47 = Reflect.apply(r47, r54, [r37]);
            if (r47) { block = 1992; continue; }
            if (typeof r54 === "number") { block = 1966; continue; }
            r47 = typeof r54 === "string";
            if (!(typeof r54 === "string")) { block = 1934; continue; }
            r55 = r54.endsWith;
            r47 = Reflect.apply(r55, r54, [r38]);
          case 1934:
            if (!r47) { block = 1964; continue; }
            r58 = H.globalValue("Number");
            r56 = r58.isFinite;
            r55 = H.globalValue("parseFloat");
            r55 = Reflect.apply(r55, r11, [r54]);
            r47 = Reflect.apply(r56, r58, [r55]);
          case 1964:
            block = 1982; continue;
          case 1966:
            r56 = H.globalValue("Number");
            r55 = r56.isFinite;
            r47 = Reflect.apply(r55, r56, [r54]);
          case 1982:
            r57 = void 0;
            if (!r47) { block = 2030; continue; }
            r57 = r54;
            block = 2030; continue;
          case 1992:
            r47 = H.globalValue("parseFloat");
            r54 = Reflect.apply(r47, r11, [r54]);
            r55 = H.globalValue("Number");
            r47 = r55.isFinite;
            r55 = Reflect.apply(r47, r55, [r54]);
            r47 = null;
            if (!r55) { block = 2027; continue; }
            r47 = r54;
          case 2027:
            r57 = r47;
          case 2030:
            if (r63 == r16) { block = 2379; continue; }
            if (r57 == r16) { block = 2379; continue; }
            r47 = "left";
            r58 = void 0;
            r56 = void 0;
            r55 = r63;
            r54 = r61;
            if (r60 === r47) { block = 2120; continue; }
            r59 = "right";
            r58 = void 0;
            r56 = r63;
            r55 = r62;
            r54 = r61;
            if (r60 === r59) { block = 2120; continue; }
            r59 = "top";
            r58 = void 0;
            r56 = void 0;
            r55 = r62;
            r54 = r63;
            if (r60 === r59) { block = 2120; continue; }
            r59 = "bottom";
            r58 = r63;
            r56 = void 0;
            r55 = r62;
            r54 = r61;
            if (r60 === r59) { block = 2120; continue; }
            return r16;
          case 2120:
            r52 = r58;
            r51 = r56;
            r49 = r57;
            r50 = r54;
            if (r53 === r47) { block = 2198; continue; }
            r47 = "right";
            r52 = r58;
            r51 = r57;
            r49 = r55;
            r50 = r54;
            if (r53 === r47) { block = 2198; continue; }
            r47 = "top";
            r52 = r58;
            r51 = r56;
            r49 = r55;
            r50 = r57;
            if (r53 === r47) { block = 2198; continue; }
            r47 = "bottom";
            r52 = r57;
            r51 = r56;
            r49 = r55;
            r50 = r54;
            if (r53 === r47) { block = 2198; continue; }
            return r16;
          case 2198:
            if (r50 == r16) { block = 2209; continue; }
            if (!(r49 == r16)) { block = 2343; continue; }
          case 2209:
            if (r52 == r16) { block = 2217; continue; }
            if (!(r51 == r16)) { block = 2307; continue; }
          case 2217:
            if (r50 == r16) { block = 2225; continue; }
            if (!(r51 == r16)) { block = 2271; continue; }
          case 2225:
            if (r52 == r16) { block = 2233; continue; }
            if (!(r49 == r16)) { block = 2235; continue; }
          case 2233:
            return r16;
          case 2235:
            r47 = {bottom: null, left: null};
            r47.bottom = r52;
            r47.left = r49;
            r18 = r5;
            r17 = r7;
            r19 = true;
            r23 = r47;
            r24 = r46;
            r29 = r45;
            block = 2992; continue;
          case 2271:
            r47 = {top: null, right: null};
            r47.top = r50;
            r47.right = r51;
            r18 = r5;
            r17 = r7;
            r19 = true;
            r23 = r47;
            r24 = r46;
            r29 = r45;
            block = 2992; continue;
          case 2307:
            r47 = {bottom: null, right: null};
            r47.bottom = r52;
            r47.right = r51;
            r18 = r5;
            r17 = r7;
            r19 = true;
            r23 = r47;
            r24 = r46;
            r29 = r45;
            block = 2992; continue;
          case 2343:
            r47 = {top: null, left: null};
            r47.top = r50;
            r47.left = r49;
            r18 = r5;
            r17 = r7;
            r19 = true;
            r23 = r47;
            r24 = r46;
            r29 = r45;
            block = 2992; continue;
          case 2379:
            return r16;
          case 2381:
            return r16;
          case 2383:
            return r16;
          case 2385:
            return r16;
          case 2387:
            return r16;
          case 2389:
            r49 = 0;
            if (r48 === r36) { block = 2540; continue; }
            r47 = r48.endsWith;
            r47 = Reflect.apply(r47, r48, [r37]);
            if (r47) { block = 2502; continue; }
            if (typeof r48 === "number") { block = 2476; continue; }
            r47 = typeof r48 === "string";
            if (!(typeof r48 === "string")) { block = 2444; continue; }
            r50 = r48.endsWith;
            r47 = Reflect.apply(r50, r48, [r38]);
          case 2444:
            if (!r47) { block = 2474; continue; }
            r52 = H.globalValue("Number");
            r51 = r52.isFinite;
            r50 = H.globalValue("parseFloat");
            r50 = Reflect.apply(r50, r11, [r48]);
            r47 = Reflect.apply(r51, r52, [r50]);
          case 2474:
            block = 2492; continue;
          case 2476:
            r51 = H.globalValue("Number");
            r50 = r51.isFinite;
            r47 = Reflect.apply(r50, r51, [r48]);
          case 2492:
            r49 = void 0;
            if (!r47) { block = 2540; continue; }
            r49 = r48;
            block = 2540; continue;
          case 2502:
            r47 = H.globalValue("parseFloat");
            r48 = Reflect.apply(r47, r11, [r48]);
            r50 = H.globalValue("Number");
            r47 = r50.isFinite;
            r50 = Reflect.apply(r47, r50, [r48]);
            r47 = null;
            if (!r50) { block = 2537; continue; }
            r47 = r48;
          case 2537:
            r49 = r47;
          case 2540:
            if (r49 == r16) { block = 2887; continue; }
            if (!(typeof r49 === "number")) { block = 2562; continue; }
            if (r49 < r0) { block = 2885; continue; }
          case 2562:
            r47 = {x: null, y: null};
            r47.x = r49;
            r47.y = r49;
            r48 = r40.shift;
            r51 = Reflect.apply(r48, r40, []);
            r15 = r51 == r16;
            r9 = r5;
            r6 = true;
            r8 = true;
            r43 = r47;
            r42 = r45;
            if (r15) { block = 2947; continue; }
            r48 = r51.toLowerCase;
            r50 = Reflect.apply(r48, r51, []);
            r48 = r50.trim;
            r50 = Reflect.apply(r48, r50, []);
            r48 = r50.endsWith;
            r48 = Reflect.apply(r48, r50, [r37]);
            if (r48) { block = 2684; continue; }
            r48 = r50.endsWith;
            r48 = Reflect.apply(r48, r50, [r38]);
            if (r48) { block = 2684; continue; }
            r48 = r40.unshift;
            r48 = Reflect.apply(r48, r40, [r51]);
            r2 = r5;
            r3 = true;
            r4 = true;
            r44 = r47;
            r25 = r45;
            block = 2911; continue;
          case 2684:
            r48 = 0;
            if (r50 === r36) { block = 2835; continue; }
            r47 = r50.endsWith;
            r47 = Reflect.apply(r47, r50, [r37]);
            if (r47) { block = 2797; continue; }
            if (typeof r50 === "number") { block = 2771; continue; }
            r47 = typeof r50 === "string";
            if (!(typeof r50 === "string")) { block = 2739; continue; }
            r51 = r50.endsWith;
            r47 = Reflect.apply(r51, r50, [r38]);
          case 2739:
            if (!r47) { block = 2769; continue; }
            r53 = H.globalValue("Number");
            r52 = r53.isFinite;
            r51 = H.globalValue("parseFloat");
            r51 = Reflect.apply(r51, r11, [r50]);
            r47 = Reflect.apply(r52, r53, [r51]);
          case 2769:
            block = 2787; continue;
          case 2771:
            r52 = H.globalValue("Number");
            r51 = r52.isFinite;
            r47 = Reflect.apply(r51, r52, [r50]);
          case 2787:
            r48 = void 0;
            if (!r47) { block = 2835; continue; }
            r48 = r50;
            block = 2835; continue;
          case 2797:
            r47 = H.globalValue("parseFloat");
            r50 = Reflect.apply(r47, r11, [r50]);
            r51 = H.globalValue("Number");
            r47 = r51.isFinite;
            r51 = Reflect.apply(r47, r51, [r50]);
            r47 = null;
            if (!r51) { block = 2832; continue; }
            r47 = r50;
          case 2832:
            r48 = r47;
          case 2835:
            if (r48 == r16) { block = 2883; continue; }
            if (!(typeof r48 === "number")) { block = 2851; continue; }
            if (r48 < r0) { block = 2881; continue; }
          case 2851:
            r47 = {x: null, y: null};
            r47.x = r49;
            r47.y = r48;
            r2 = r5;
            r3 = r7;
            r4 = true;
            r44 = r47;
            r25 = r45;
            block = 2911; continue;
          case 2881:
            return r16;
          case 2883:
            return r16;
          case 2885:
            return r16;
          case 2887:
            return r16;
          case 2889:
            r45 = r28;
            if (!r20) { block = 2898; continue; }
            r45 = r26;
          case 2898:
            r25 = r45;
            r2 = true;
            r3 = r7;
            r4 = true;
            r44 = r46;
          case 2911:
            r9 = r2;
            r6 = r3;
            r8 = r4;
            r43 = r44;
            r42 = r25;
            r18 = r9;
            r17 = r6;
            r23 = r41;
            r24 = r43;
            r29 = r42;
            r19 = r8;
            if (!r19) { block = 2992; continue; }
          case 2947:
            r25 = r40.length;
            r12 = r9;
            r13 = r6;
            r14 = r8;
            r30 = r43;
            r27 = r42;
            r18 = r12;
            r17 = r13;
            r19 = r14;
            r23 = r41;
            r24 = r30;
            r29 = r27;
            if (r25 > r0) { block = 183; continue; }
          case 2992:
            r25 = r29;
            if (!r19) { block = 3080; continue; }
            r27 = r22.shift;
            r27 = Reflect.apply(r27, r22, []);
            r27 = r29;
            if (r18) { block = 3023; continue; }
            r27 = r29;
            if (!r17) { block = 3023; continue; }
            r27 = r26;
          case 3023:
            if (!r17) { block = 3033; continue; }
            if (!r18) { block = 3033; continue; }
            if (r27 === r28) { block = 3125; continue; }
          case 3033:
            r25 = r27;
            if (!(r25 === r26)) { block = 3080; continue; }
            r25 = r27;
            if (!(typeof r24 === "object")) { block = 3080; continue; }
            r26 = r24.x;
            if (typeof r26 === "string") { block = 3123; continue; }
            r26 = r24.y;
            r25 = r27;
            if (typeof r26 === "string") { block = 3123; continue; }
          case 3080:
            r21 = r21[19];
            r22 = Reflect.apply(r21, r0, [r22]);
            if (r22 == r16) { block = 3121; continue; }
            r21 = {type: "radial-gradient", shape: null, size: null, position: null, colorStops: null};
            r21.shape = r25;
            r21.size = r24;
            r21.position = r23;
            r21.colorStops = r22;
            return r21;
          case 3121:
            return r16;
          case 3123:
            return r16;
          case 3125:
            return r16;
        }
      }
    }, env);
  }

  // F3217 · parseLinearGradientCSSString
  function make3217(env) {
    return H.capture(function parseLinearGradientCSSString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r5 = r6.split;
            r4 = ",";
            r4 = Reflect.apply(r5, r6, [r4]);
            r5 = r3[10];
            r7 = r4[0];
            r6 = r7.trim;
            r7 = Reflect.apply(r6, r7, []);
            r6 = r7.toLowerCase;
            r7 = Reflect.apply(r6, r7, []);
            r8 = r3[9];
            r6 = r8.test;
            r6 = Reflect.apply(r6, r8, [r7]);
            if (r6) { block = 265; continue; }
            r8 = r3[8];
            r6 = r8.test;
            r6 = Reflect.apply(r6, r8, [r7]);
            if (!r6) { block = 311; continue; }
            r1 = null;
            r2 = r7 == r1;
            r6 = null;
            if (r2) { block = 244; continue; }
            r10 = r7.replace;
            r9 = r3[7];
            r8 = " ";
            r9 = Reflect.apply(r10, r7, [r9, r8]);
            r8 = r9.toLowerCase;
            r8 = Reflect.apply(r8, r9, []);
            r6 = null;
            switch (r8) {
              case "to top": block = 234; break;
              case "to right": block = 222; break;
              case "to bottom": block = 210; break;
              case "to left": block = 198; break;
              case "to top right": block = 186; break;
              case "to right top": block = 186; break;
              case "to bottom right": block = 174; break;
              case "to right bottom": block = 174; break;
              case "to top left": block = 162; break;
              case "to left top": block = 162; break;
              case "to bottom left": block = 150; break;
              case "to left bottom": block = 150; break;
              default: block = 244;
            }
            continue;
          case 150:
            r6 = {type: "keyword", value: "to bottom left"};
            block = 244; continue;
          case 162:
            r6 = {type: "keyword", value: "to top left"};
            block = 244; continue;
          case 174:
            r6 = {type: "keyword", value: "to bottom right"};
            block = 244; continue;
          case 186:
            r6 = {type: "keyword", value: "to top right"};
            block = 244; continue;
          case 198:
            r6 = {type: "angle", value: 270};
            block = 244; continue;
          case 210:
            r6 = {type: "angle", value: 180};
            block = 244; continue;
          case 222:
            r6 = {type: "angle", value: 90};
            block = 244; continue;
          case 234:
            r6 = {type: "angle", value: 0};
          case 244:
            if (!(r6 == r1)) { block = 250; continue; }
            return r1;
          case 250:
            r8 = r4.shift;
            r8 = Reflect.apply(r8, r4, []);
            r5 = r6;
            block = 311; continue;
          case 265:
            r6 = r3[21];
            r0 = 0;
            r7 = Reflect.apply(r6, r0, [r7]);
            r1 = null;
            if (!(r7 == r1)) { block = 284; continue; }
            return r1;
          case 284:
            r6 = {type: "angle", value: null};
            r6.value = r7;
            r7 = r4.shift;
            r7 = Reflect.apply(r7, r4, []);
            r5 = r6;
          case 311:
            r3 = r3[19];
            r0 = 0;
            r4 = Reflect.apply(r3, r0, [r4]);
            r1 = null;
            if (r4 == r1) { block = 348; continue; }
            r3 = {type: "linear-gradient", direction: null, colorStops: null};
            r3.direction = r5;
            r3.colorStops = r4;
            return r3;
          case 348:
            return r1;
        }
      }
    }, env);
  }

  // F3218 · parseColorStopsCSSString
  function make3218(env) {
    return H.capture(function parseColorStopsCSSString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = env;
            r12 = arg1;
            r11 = r12.join;
            r10 = ",";
            r13 = Reflect.apply(r11, r12, [r10]);
            r10 = [];
            r12 = r13.split;
            r11 = r18[4];
            r17 = Reflect.apply(r12, r13, [r11]);
            r11 = r17.length;
            r1 = 0;
            r9 = r1 < r11;
            r8 = null;
            r2 = 1;
            r7 = void 0;
            r16 = globalThis;
            r15 = "%";
            r14 = "px";
            r13 = "0";
            r5 = 2;
            r6 = 3;
            r0 = 0;
            r12 = null;
            if (!r9) { block = 1269; continue; }
          case 94:
            r19 = r17[r0];
            r11 = r19.trim;
            r19 = Reflect.apply(r11, r19, []);
            r11 = r19.toLowerCase;
            r20 = Reflect.apply(r11, r19, []);
            r19 = r20.match;
            r11 = r18[6];
            r19 = Reflect.apply(r19, r20, [r11]);
            r3 = r0;
            r11 = r12;
            if (r19 == r8) { block = 1275; continue; }
            r20 = r19.length;
            if (r20 === r6) { block = 849; continue; }
            r20 = r19.length;
            if (r20 === r5) { block = 622; continue; }
            r20 = r19.length;
            if (r20 === r2) { block = 179; continue; }
            return r8;
          case 179:
            r22 = r19[0];
            r21 = 0;
            if (r22 === r13) { block = 334; continue; }
            r20 = r22.endsWith;
            r20 = Reflect.apply(r20, r22, [r14]);
            if (r20) { block = 296; continue; }
            if (typeof r22 === "number") { block = 270; continue; }
            r20 = typeof r22 === "string";
            if (!(typeof r22 === "string")) { block = 238; continue; }
            r23 = r22.endsWith;
            r20 = Reflect.apply(r23, r22, [r15]);
          case 238:
            if (!r20) { block = 268; continue; }
            r25 = H.globalValue("Number");
            r24 = r25.isFinite;
            r23 = H.globalValue("parseFloat");
            r23 = Reflect.apply(r23, r7, [r22]);
            r20 = Reflect.apply(r24, r25, [r23]);
          case 268:
            block = 286; continue;
          case 270:
            r24 = H.globalValue("Number");
            r23 = r24.isFinite;
            r20 = Reflect.apply(r23, r24, [r22]);
          case 286:
            r21 = void 0;
            if (!r20) { block = 334; continue; }
            r21 = r22;
            block = 334; continue;
          case 296:
            r20 = H.globalValue("parseFloat");
            r22 = Reflect.apply(r20, r7, [r22]);
            r23 = H.globalValue("Number");
            r20 = r23.isFinite;
            r23 = Reflect.apply(r20, r23, [r22]);
            r20 = null;
            if (!r23) { block = 331; continue; }
            r20 = r22;
          case 331:
            r21 = r20;
          case 334:
            if (!(r21 == r8)) { block = 400; continue; }
            r22 = r18[0];
            r20 = r18[1];
            r20 = r20[0];
            r23 = Reflect.apply(r22, r7, [r20]);
            r22 = r23.default;
            r20 = r19[0];
            r23 = Reflect.apply(r22, r23, [r20]);
            if (r23 == r8) { block = 398; continue; }
            r22 = r10.push;
            r20 = {color: null, position: null};
            r20.color = r23;
            r20 = Reflect.apply(r22, r10, [r20]);
            block = 1250; continue;
          case 398:
            return r8;
          case 400:
            if (r11 == r8) { block = 578; continue; }
            r20 = r11.length;
            if (!(r20 === r2)) { block = 578; continue; }
            r22 = r11[0];
            r11 = 0;
            if (r22 === r13) { block = 574; continue; }
            r20 = r22.endsWith;
            r20 = Reflect.apply(r20, r22, [r14]);
            if (r20) { block = 536; continue; }
            if (typeof r22 === "number") { block = 510; continue; }
            r20 = typeof r22 === "string";
            if (!(typeof r22 === "string")) { block = 478; continue; }
            r23 = r22.endsWith;
            r20 = Reflect.apply(r23, r22, [r15]);
          case 478:
            if (!r20) { block = 508; continue; }
            r25 = H.globalValue("Number");
            r24 = r25.isFinite;
            r23 = H.globalValue("parseFloat");
            r23 = Reflect.apply(r23, r7, [r22]);
            r20 = Reflect.apply(r24, r25, [r23]);
          case 508:
            block = 526; continue;
          case 510:
            r24 = H.globalValue("Number");
            r23 = r24.isFinite;
            r20 = Reflect.apply(r23, r24, [r22]);
          case 526:
            r11 = void 0;
            if (!r20) { block = 574; continue; }
            r11 = r22;
            block = 574; continue;
          case 536:
            r20 = H.globalValue("parseFloat");
            r22 = Reflect.apply(r20, r7, [r22]);
            r23 = H.globalValue("Number");
            r20 = r23.isFinite;
            r23 = Reflect.apply(r20, r23, [r22]);
            r20 = null;
            if (!r23) { block = 571; continue; }
            r20 = r22;
          case 571:
            r11 = r20;
          case 574:
            if (!(r11 == r8)) { block = 620; continue; }
          case 578:
            r11 = r17.length;
            r4 = r11 - r2;
            if (r3 === r4) { block = 620; continue; }
            if (r3 === r1) { block = 620; continue; }
            r20 = r10.push;
            r11 = {color: null, position: null};
            r11.position = r21;
            r11 = Reflect.apply(r20, r10, [r11]);
            block = 1250; continue;
          case 620:
            return r8;
          case 622:
            r22 = r19[0];
            r20 = r19[1];
            r21 = 0;
            if (r20 === r13) { block = 781; continue; }
            r11 = r20.endsWith;
            r11 = Reflect.apply(r11, r20, [r14]);
            if (r11) { block = 743; continue; }
            if (typeof r20 === "number") { block = 717; continue; }
            r11 = typeof r20 === "string";
            if (!(typeof r20 === "string")) { block = 685; continue; }
            r23 = r20.endsWith;
            r11 = Reflect.apply(r23, r20, [r15]);
          case 685:
            if (!r11) { block = 715; continue; }
            r25 = H.globalValue("Number");
            r24 = r25.isFinite;
            r23 = H.globalValue("parseFloat");
            r23 = Reflect.apply(r23, r7, [r20]);
            r11 = Reflect.apply(r24, r25, [r23]);
          case 715:
            block = 733; continue;
          case 717:
            r24 = H.globalValue("Number");
            r23 = r24.isFinite;
            r11 = Reflect.apply(r23, r24, [r20]);
          case 733:
            r21 = void 0;
            if (!r11) { block = 781; continue; }
            r21 = r20;
            block = 781; continue;
          case 743:
            r11 = H.globalValue("parseFloat");
            r20 = Reflect.apply(r11, r7, [r20]);
            r23 = H.globalValue("Number");
            r11 = r23.isFinite;
            r23 = Reflect.apply(r11, r23, [r20]);
            r11 = null;
            if (!r23) { block = 778; continue; }
            r11 = r20;
          case 778:
            r21 = r11;
          case 781:
            r20 = r18[0];
            r11 = r18[1];
            r11 = r11[0];
            r20 = Reflect.apply(r20, r7, [r11]);
            r11 = r20.default;
            r22 = Reflect.apply(r11, r20, [r22]);
            if (r22 == r8) { block = 847; continue; }
            if (r21 == r8) { block = 845; continue; }
            r20 = r10.push;
            r11 = {color: null, position: null};
            r11.color = r22;
            r11.position = r21;
            r11 = Reflect.apply(r20, r10, [r11]);
            block = 1250; continue;
          case 845:
            return r8;
          case 847:
            return r8;
          case 849:
            r22 = r19[0];
            r20 = r19[1];
            r23 = 0;
            if (r20 === r13) { block = 1008; continue; }
            r11 = r20.endsWith;
            r11 = Reflect.apply(r11, r20, [r14]);
            if (r11) { block = 970; continue; }
            if (typeof r20 === "number") { block = 944; continue; }
            r11 = typeof r20 === "string";
            if (!(typeof r20 === "string")) { block = 912; continue; }
            r21 = r20.endsWith;
            r11 = Reflect.apply(r21, r20, [r15]);
          case 912:
            if (!r11) { block = 942; continue; }
            r25 = H.globalValue("Number");
            r24 = r25.isFinite;
            r21 = H.globalValue("parseFloat");
            r21 = Reflect.apply(r21, r7, [r20]);
            r11 = Reflect.apply(r24, r25, [r21]);
          case 942:
            block = 960; continue;
          case 944:
            r24 = H.globalValue("Number");
            r21 = r24.isFinite;
            r11 = Reflect.apply(r21, r24, [r20]);
          case 960:
            r23 = void 0;
            if (!r11) { block = 1008; continue; }
            r23 = r20;
            block = 1008; continue;
          case 970:
            r11 = H.globalValue("parseFloat");
            r20 = Reflect.apply(r11, r7, [r20]);
            r21 = H.globalValue("Number");
            r11 = r21.isFinite;
            r21 = Reflect.apply(r11, r21, [r20]);
            r11 = null;
            if (!r21) { block = 1005; continue; }
            r11 = r20;
          case 1005:
            r23 = r11;
          case 1008:
            r20 = r19[2];
            r21 = 0;
            if (r20 === r13) { block = 1163; continue; }
            r11 = r20.endsWith;
            r11 = Reflect.apply(r11, r20, [r14]);
            if (r11) { block = 1125; continue; }
            if (typeof r20 === "number") { block = 1099; continue; }
            r11 = typeof r20 === "string";
            if (!(typeof r20 === "string")) { block = 1067; continue; }
            r24 = r20.endsWith;
            r11 = Reflect.apply(r24, r20, [r15]);
          case 1067:
            if (!r11) { block = 1097; continue; }
            r26 = H.globalValue("Number");
            r25 = r26.isFinite;
            r24 = H.globalValue("parseFloat");
            r24 = Reflect.apply(r24, r7, [r20]);
            r11 = Reflect.apply(r25, r26, [r24]);
          case 1097:
            block = 1115; continue;
          case 1099:
            r25 = H.globalValue("Number");
            r24 = r25.isFinite;
            r11 = Reflect.apply(r24, r25, [r20]);
          case 1115:
            r21 = void 0;
            if (!r11) { block = 1163; continue; }
            r21 = r20;
            block = 1163; continue;
          case 1125:
            r11 = H.globalValue("parseFloat");
            r20 = Reflect.apply(r11, r7, [r20]);
            r24 = H.globalValue("Number");
            r11 = r24.isFinite;
            r24 = Reflect.apply(r11, r24, [r20]);
            r11 = null;
            if (!r24) { block = 1160; continue; }
            r11 = r20;
          case 1160:
            r21 = r11;
          case 1163:
            r20 = r18[0];
            r11 = r18[1];
            r11 = r11[0];
            r20 = Reflect.apply(r20, r7, [r11]);
            r11 = r20.default;
            r22 = Reflect.apply(r11, r20, [r22]);
            if (r22 == r8) { block = 1273; continue; }
            if (r23 == r8) { block = 1271; continue; }
            if (r21 == r8) { block = 1271; continue; }
            r20 = r10.push;
            r11 = {color: null, position: null};
            r11.color = r22;
            r11.position = r23;
            r11 = Reflect.apply(r20, r10, [r11]);
            r20 = r10.push;
            r11 = {color: null, position: null};
            r11.color = r22;
            r11.position = r21;
            r11 = Reflect.apply(r20, r10, [r11]);
          case 1250:
            r0 = r3 + r2;
            r11 = r17.length;
            r12 = r19;
            if (r0 < r11) { block = 94; continue; }
          case 1269:
            return r10;
          case 1271:
            return r8;
          case 1273:
            return r8;
          case 1275:
            return r8;
        }
      }
    }, env);
  }

  // F3219 · getDirectionForKeyword
  function make3219(env) {
    return H.capture(function getDirectionForKeyword(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r0 = null;
            if (r4 == r0) { block = 159; continue; }
            r1 = env;
            r3 = r4.replace;
            r2 = r1[7];
            r1 = " ";
            r2 = Reflect.apply(r3, r4, [r2, r1]);
            r1 = r2.toLowerCase;
            r1 = Reflect.apply(r1, r2, []);
            switch (r1) {
              case "to top": block = 145; break;
              case "to right": block = 133; break;
              case "to bottom": block = 121; break;
              case "to left": block = 109; break;
              case "to top right": block = 97; break;
              case "to right top": block = 97; break;
              case "to bottom right": block = 85; break;
              case "to right bottom": block = 85; break;
              case "to top left": block = 73; break;
              case "to left top": block = 73; break;
              case "to bottom left": block = 61; break;
              case "to left bottom": block = 61; break;
              default: block = 157;
            }
            continue;
          case 61:
            r1 = {type: "keyword", value: "to bottom left"};
            return r1;
          case 73:
            r1 = {type: "keyword", value: "to top left"};
            return r1;
          case 85:
            r1 = {type: "keyword", value: "to bottom right"};
            return r1;
          case 97:
            r1 = {type: "keyword", value: "to top right"};
            return r1;
          case 109:
            r1 = {type: "angle", value: 270};
            return r1;
          case 121:
            r1 = {type: "angle", value: 180};
            return r1;
          case 133:
            r1 = {type: "angle", value: 90};
            return r1;
          case 145:
            r1 = {type: "angle", value: 0};
            return r1;
          case 157:
            return r0;
          case 159:
            return r0;
        }
      }
    }, env);
  }

  // F3220 · getAngleInDegrees
  function make3220(env) {
    return H.capture(function getAngleInDegrees(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step, caught;
      r3 = arg1;
      r0 = null;
      if (!(r3 == r0)) {
        r1 = env;
        r2 = r3.match;
        r1 = r1[9];
        r1 = Reflect.apply(r2, r3, [r1]);
        if (!(r1)) {
          return r0;
        }
        r3 = r1;
        r2 = H.begin(r3);
        r1 = r3;
        step = H.next(r2); if (step) { r1 = step.value; } else { r2 = r1 = void 0; };
        r1 = r2;
        r6 = void 0;
        r1 = r1 === r6;
        r4 = void 0;
        if (!(r1)) {
          r5 = r3;
          step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
          r5 = r2;
          r5 = r5 === r6;
          r4 = void 0;
          r1 = r5;
          if (!(r5)) {
            r4 = r7;
            r1 = r5;
          }
        }
        r5 = void 0;
        if (!(r1)) {
          step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
          r3 = r2;
          r3 = r3 === r6;
          r5 = void 0;
          r1 = r3;
          if (!(r3)) {
            r5 = r7;
            r1 = r3;
          }
        }
        if (!(r1)) {
          r1 = r2;
          H.close(r1, false);
        }
        r3 = globalThis;
        r1 = H.globalValue("parseFloat");
        r1 = Reflect.apply(r1, r6, [r4]);
        r4 = "deg";
        if (!(r4 === r5)) {
          r4 = "grad";
          if (!(r4 === r5)) {
            r4 = "rad";
            if (!(r4 === r5)) {
              r4 = "turn";
              if (!(r4 === r5)) {
                return r0;
              }
              r4 = 360;
              r4 = r1 * r4;
              return r4;
            }
            r4 = 180;
            r4 = r1 * r4;
            r3 = H.globalValue("Math");
            r3 = r3.PI;
            r3 = r4 / r3;
            return r3;
          }
          r3 = 0.9;
          r3 = r1 * r3;
          return r3;
        }
        return r1;
        r1 = caught;
        H.close(r2, true);
        throw r1;
      }
      return r0;
    }, env);
  }

  // F3221 · splitGradients
  function make3221(env) {
    return H.capture(function splitGradients(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = arg1;
            r10 = [];
            r11 = r18.length;
            r7 = 0;
            r9 = r7 < r11;
            r12 = "";
            r5 = 1;
            r17 = ",";
            r16 = ")";
            r15 = "(";
            r1 = 0;
            r4 = 0;
            r14 = r12;
            r13 = r14;
            if (!r9) { block = 155; continue; }
          case 54:
            r20 = r18[r1];
            r6 = r1;
            r2 = r4;
            r11 = r14;
            if (r20 === r15) { block = 122; continue; }
            if (r20 === r16) { block = 116; continue; }
            r0 = r2;
            if (!(r20 === r17)) { block = 126; continue; }
            r0 = r2;
            if (!(r2 === r7)) { block = 126; continue; }
            r21 = r10.push;
            r19 = r11.trim;
            r19 = Reflect.apply(r19, r11, []);
            r19 = Reflect.apply(r21, r10, [r19]);
            r3 = r2;
            r19 = r12;
            block = 133; continue;
          case 116:
            r0 = r2 - r5;
            block = 126; continue;
          case 122:
            r0 = r2 + r5;
          case 126:
            r19 = r11 + r20;
            r3 = r0;
          case 133:
            r1 = r6 + r5;
            r11 = r18.length;
            r4 = r3;
            r14 = r19;
            r13 = r14;
            if (r1 < r11) { block = 54; continue; }
          case 155:
            r11 = r13.trim;
            r11 = Reflect.apply(r11, r13, []);
            if (r11 === r12) { block = 187; continue; }
            r12 = r10.push;
            r11 = r13.trim;
            r11 = Reflect.apply(r11, r13, []);
            r11 = Reflect.apply(r12, r10, [r11]);
          case 187:
            return r10;
        }
      }
    }, env);
  }

  return make25(void 0);
};

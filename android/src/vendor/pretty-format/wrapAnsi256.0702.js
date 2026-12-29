// Metro 702 · wrapAnsi256
module.exports = function(H) {
  // F703
  function make703(env) {
    return H.capture(function module702(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make6522(void 0);
      scope[3] = make6523(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {enumerable: true, get: null};
      value.get = make6521(scope);
      Reflect.apply(get_defineProperty, global_Object, [moduleRecord, "exports", value]);
      return void 0;
    }, env);
  }

  // F6521 · assembleStyles
  function make6521(env) {
    return H.capture(function assembleStyles() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = H.scope(env);
              r7 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r1 = globalThis;
              r0 = H.globalValue("Map");
              r2 = void 0;
              r23 = r2;
              r0 = Reflect.construct(r0, []);
              r2 = H.isObject(r0) ? r0 : r2;
              r0 = {modifier: null, color: null, bgColor: null};
              r3 = {reset: null, bold: null, dim: null, italic: null, underline: null, overline: null, inverse: null, hidden: null, strikethrough: null};
              r4 = [0, 0];
              r3.reset = r4;
              r4 = [1, 22];
              r3.bold = r4;
              r4 = [2, 22];
              r3.dim = r4;
              r4 = [3, 23];
              r3.italic = r4;
              r4 = [4, 24];
              r3.underline = r4;
              r4 = [53, 55];
              r3.overline = r4;
              r4 = [7, 27];
              r3.inverse = r4;
              r4 = [8, 28];
              r3.hidden = r4;
              r4 = [9, 29];
              r3.strikethrough = r4;
              r0.modifier = r3;
              r3 = {black: null, red: null, green: null, yellow: null, blue: null, magenta: null, cyan: null, white: null, blackBright: null, redBright: null, greenBright: null, yellowBright: null, blueBright: null, magentaBright: null, cyanBright: null, whiteBright: null};
              r4 = [30, 39];
              r3.black = r4;
              r4 = [31, 39];
              r3.red = r4;
              r4 = [32, 39];
              r3.green = r4;
              r4 = [33, 39];
              r3.yellow = r4;
              r4 = [34, 39];
              r3.blue = r4;
              r4 = [35, 39];
              r3.magenta = r4;
              r4 = [36, 39];
              r3.cyan = r4;
              r4 = [37, 39];
              r3.white = r4;
              r4 = [90, 39];
              r3.blackBright = r4;
              r4 = [91, 39];
              r3.redBright = r4;
              r4 = [92, 39];
              r3.greenBright = r4;
              r4 = [93, 39];
              r3.yellowBright = r4;
              r4 = [94, 39];
              r3.blueBright = r4;
              r4 = [95, 39];
              r3.magentaBright = r4;
              r4 = [96, 39];
              r3.cyanBright = r4;
              r4 = [97, 39];
              r3.whiteBright = r4;
              r0.color = r3;
              r3 = {bgBlack: null, bgRed: null, bgGreen: null, bgYellow: null, bgBlue: null, bgMagenta: null, bgCyan: null, bgWhite: null, bgBlackBright: null, bgRedBright: null, bgGreenBright: null, bgYellowBright: null, bgBlueBright: null, bgMagentaBright: null, bgCyanBright: null, bgWhiteBright: null};
              r4 = [40, 49];
              r3.bgBlack = r4;
              r4 = [41, 49];
              r3.bgRed = r4;
              r4 = [42, 49];
              r3.bgGreen = r4;
              r4 = [43, 49];
              r3.bgYellow = r4;
              r4 = [44, 49];
              r3.bgBlue = r4;
              r4 = [45, 49];
              r3.bgMagenta = r4;
              r4 = [46, 49];
              r3.bgCyan = r4;
              r4 = [47, 49];
              r3.bgWhite = r4;
              r4 = [100, 49];
              r3.bgBlackBright = r4;
              r4 = [101, 49];
              r3.bgRedBright = r4;
              r4 = [102, 49];
              r3.bgGreenBright = r4;
              r4 = [103, 49];
              r3.bgYellowBright = r4;
              r4 = [104, 49];
              r3.bgBlueBright = r4;
              r4 = [105, 49];
              r3.bgMagentaBright = r4;
              r4 = [106, 49];
              r3.bgCyanBright = r4;
              r4 = [107, 49];
              r3.bgWhiteBright = r4;
              r0.bgColor = r3;
              r5[0] = r0;
              r4 = r0.color;
              r3 = r0.color;
              r3 = r3.blackBright;
              r4.gray = r3;
              r4 = r0.bgColor;
              r3 = r0.bgColor;
              r3 = r3.bgBlackBright;
              r4.bgGray = r3;
              r4 = r0.color;
              r3 = r0.color;
              r3 = r3.blackBright;
              r4.grey = r3;
              r4 = r0.bgColor;
              r3 = r0.bgColor;
              r3 = r3.bgBlackBright;
              r4.bgGrey = r3;
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r3 = Reflect.apply(r3, r4, [r0]);
              r8 = r3;
              r4 = H.begin(r8);
              r6 = "m";
              r3 = "\u001b[";
            case 794:
              handler = -1;
              r13 = r8;
              step = H.next(r4); if (step) { r14 = step.value; } else { r4 = r14 = void 0; };
              r13 = r4;
              if (r13 === r7) { block = 1151; continue; }
              handler = 1144;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r7;
              r15 = void 0;
              if (r14) { block = 839; continue; }
              r15 = r17;
            case 839:
              handler = 1144;
              r12 = r15;
              r15 = void 0;
              if (r14) { block = 872; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r7;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 872; continue; }
              r15 = r17;
              r14 = r16;
            case 872:
              handler = 1144;
              r11 = r15;
              if (r14) { block = 881; continue; }
              H.close(r13, false);
            case 881:
              handler = 1144;
              r15 = H.globalValue("Object");
              r14 = r15.entries;
              r13 = r11;
              r15 = Reflect.apply(r14, r15, [r13]);
              r13 = r15;
              r14 = H.begin(r13);
            case 906:
              handler = 1144;
              r15 = r13;
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r15 = r14;
              if (r15 === r7) { block = 1101; continue; }
              handler = 1094;
              r18 = r16;
              r15 = H.begin(r18);
              r16 = r18;
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r16 = r15;
              r16 = r16 === r7;
              r17 = void 0;
              if (r16) { block = 951; continue; }
              r17 = r19;
            case 951:
              handler = 1094;
              r10 = r17;
              r17 = void 0;
              if (r16) { block = 984; continue; }
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r18 = r15;
              r18 = r18 === r7;
              r17 = void 0;
              r16 = r18;
              if (r18) { block = 984; continue; }
              r17 = r19;
              r16 = r18;
            case 984:
              handler = 1094;
              r9 = r17;
              if (r16) { block = 993; continue; }
              H.close(r15, false);
            case 993:
              handler = 1094;
              r18 = r10;
              r16 = {open: null, close: null};
              r15 = r9;
              r19 = r15[0];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r3, [r19, r6]);
              r16.open = r17;
              r19 = r15[1];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r3, [r19, r6]);
              r16.close = r17;
              r0[r18] = r16;
              r17 = r11;
              r16 = r0[r18];
              r17[r18] = r16;
              r17 = r2.set;
              r16 = r15[0];
              r15 = r15[1];
              r15 = Reflect.apply(r17, r2, [r16, r15]);
              block = 906; continue;
            case 1094:
              handler = 1144;
              r13 = caught;
              H.close(r14, true);
              throw r13;
            case 1101:
              handler = 1144;
              r16 = H.globalValue("Object");
              r15 = r16.defineProperty;
              r14 = r12;
              r13 = {value: null, enumerable: false};
              r17 = r11;
              r13.value = r17;
              r13 = Reflect.apply(r15, r16, [r0, r14, r13]);
              block = 794; continue;
            case 1144:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 1151:
              handler = -1;
              r6 = env;
              r8 = H.globalValue("Object");
              r4 = r8.defineProperty;
              r3 = {value: null, enumerable: false};
              r3.value = r2;
              r2 = "codes";
              r2 = Reflect.apply(r4, r8, [r0, r2, r3]);
              r3 = r0.color;
              r2 = "\u001b[39m";
              r3.close = r2;
              r3 = r0.bgColor;
              r2 = "\u001b[49m";
              r3.close = r2;
              r4 = r0.color;
              r3 = r6[2];
              r8 = 0;
              r2 = Reflect.apply(r3, r8, []);
              r4.ansi256 = r2;
              r9 = r0.color;
              r4 = r6[3];
              r2 = Reflect.apply(r4, r8, []);
              r9.ansi16m = r2;
              r9 = r0.bgColor;
              r2 = 10;
              r3 = Reflect.apply(r3, r8, [r2]);
              r9.ansi256 = r3;
              r3 = r0.bgColor;
              r2 = Reflect.apply(r4, r8, [r2]);
              r3.ansi16m = r2;
              r3 = H.globalValue("Object");
              r2 = r3.defineProperties;
              r1 = {rgbToAnsi256: null, hexToRgb: null, hexToAnsi256: null};
              r4 = {value: null, enumerable: false};
              r7 = make20543(r7);
              r4.value = r7;
              r1.rgbToAnsi256 = r4;
              r4 = {value: null, enumerable: false};
              r6 = make20544(r6);
              r4.value = r6;
              r1.hexToRgb = r4;
              r4 = {value: null, enumerable: false};
              r5 = make20545(r5);
              r4.value = r5;
              r1.hexToAnsi256 = r4;
              r1 = Reflect.apply(r2, r3, [r0, r1]);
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

  // F6522 · wrapAnsi256
  function make6522(env) {
    return H.capture(function wrapAnsi256() {
      "use strict";
      var r0, r1, r2, r3;
      r1 = arguments[0];
      r2 = void 0;
      if (!(!(r1 === r2))) {
        r1 = 0;
      }
      r3 = H.scope(env);
      r3[0] = r1;
      r3 = make20546(r3);
      return r3;
    }, env);
  }

  // F6523 · wrapAnsi16m
  function make6523(env) {
    return H.capture(function wrapAnsi16m() {
      "use strict";
      var r0, r1, r2, r3;
      r1 = arguments[0];
      r2 = void 0;
      if (!(!(r1 === r2))) {
        r1 = 0;
      }
      r3 = H.scope(env);
      r3[0] = r1;
      r3 = make20547(r3);
      return r3;
    }, env);
  }

  // F20543 · value
  function make20543(env) {
    return H.capture(function value(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r9 = arg2;
            r7 = arg3;
            if (!(r6 === r9)) { block = 17; continue; }
            if (r9 === r7) { block = 128; continue; }
          case 17:
            r4 = globalThis;
            r8 = H.globalValue("Math");
            r5 = r8.round;
            r0 = 255;
            r1 = r6 / r0;
            r2 = 5;
            r1 = r1 * r2;
            r5 = Reflect.apply(r5, r8, [r1]);
            r1 = 36;
            r3 = r1 * r5;
            r8 = H.globalValue("Math");
            r5 = r8.round;
            r1 = r9 / r0;
            r1 = r1 * r2;
            r5 = Reflect.apply(r5, r8, [r1]);
            r1 = 6;
            r1 = r1 * r5;
            r5 = H.globalValue("Math");
            r4 = r5.round;
            r0 = r7 / r0;
            r0 = r0 * r2;
            r4 = Reflect.apply(r4, r5, [r0]);
            r0 = 16;
            r0 = r0 + r3;
            r0 = r0 + r1;
            r4 = r0 + r4;
            return r4;
          case 128:
            r0 = 8;
            if (r6 < r0) { block = 192; continue; }
            r1 = 248;
            if (r6 > r1) { block = 187; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Math");
            r4 = r5.round;
            r3 = r6 - r0;
            r1 = 24;
            r0 = 247;
            r0 = r3 / r0;
            r0 = r0 * r1;
            r4 = Reflect.apply(r4, r5, [r0]);
            r0 = 232;
            r4 = r4 + r0;
            return r4;
          case 187:
            r0 = 231;
            return r0;
          case 192:
            r0 = 16;
            return r0;
        }
      }
    }, env);
  }

  // F20544 · value
  function make20544(env) {
    return H.capture(function value(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r6 = arg1;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r2 = void 0;
      r7 = Reflect.apply(r4, r2, [r3]);
      r5 = r7.default;
      r4 = {colorString: 1};
      r3 = new RegExp("([a-f\\d]{6}|[a-f\\d]{3})", "i");
      r5 = Reflect.apply(r5, r7, [r3, r4]);
      r4 = r5.exec;
      r3 = r6.toString;
      r1 = 16;
      r3 = Reflect.apply(r3, r6, [r1]);
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r4 = [0, 0, 0];
        return r4;
      }
      r3 = r3.groups;
      r4 = r3.colorString;
      r3 = r4.length;
      r0 = 3;
      r5 = r4;
      if (!(!(r3 === r0))) {
        r3 = r4.split;
        r6 = "";
        r7 = Reflect.apply(r3, r4, [r6]);
        r4 = r7.map;
        r3 = make30895(r2);
        r4 = Reflect.apply(r4, r7, [r3]);
        r3 = r4.join;
        r5 = Reflect.apply(r3, r4, [r6]);
      }
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.parseInt;
      r4 = Reflect.apply(r3, r4, [r5, r1]);
      r0 = r4 >> r1;
      r3 = [];
      r1 = 255;
      r0 = r0 & r1;
      r3[0] = r0;
      r0 = 8;
      r0 = r4 >> r0;
      r0 = r0 & r1;
      r3[1] = r0;
      r1 = r4 & r1;
      r3[2] = r1;
      return r3;
    }, env);
  }

  // F20545 · value
  function make20545(env) {
    return H.capture(function value(arg1) {
      "use strict";
      const value = env[0];
      const get_rgbToAnsi256 = value.rgbToAnsi256;
      const get_hexToRgb = value.hexToRgb;
      const value2 = Reflect.apply(get_hexToRgb, value, [arg1]);
      const value3 = [];
      H.append(value3, value2, 0);
      return Reflect.apply(get_rgbToAnsi256, value, value3);
    }, env);
  }

  // F20546
  function make20546(env) {
    return H.capture(function fn20546(arg1) {
      "use strict";
      const value = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = 38 + value;
      return Reflect.apply(get_concat, "\u001b[", [value2, ";5;", arg1, "m"]);
    }, env);
  }

  // F20547
  function make20547(env) {
    return H.capture(function fn20547(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = 38 + value;
      return Reflect.apply(get_concat, "\u001b[", [value2, ";2;", arg1, ";", arg2, ";", arg3, "m"]);
    }, env);
  }

  // F30895
  function make30895(env) {
    return H.capture(function fn30895(arg1) {
      "use strict";
      return arg1 + arg1;
    }, env);
  }

  return make703(void 0);
};

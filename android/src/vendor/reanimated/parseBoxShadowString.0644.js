// Metro 644 · parseBoxShadowString
module.exports = function(H) {
  // F645
  function make645(env) {
    return H.capture(function module644(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r5 = exports;
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r5, r7, r6]);
      r2 = void 0;
      r5.CSS_NUMBER_PATTERN = r2;
      r5.getAngleInDegrees = r2;
      r5.parseBoxShadowString = r2;
      r5.splitByComma = r2;
      r5.splitByWhitespace = r2;
      r16 = "[-+]?d*.?d+(?:[eE][-+]?d+)?";
      r17 = "[-+]?\\d*\\.?\\d+(?:[eE][-+]?\\d+)?";
      r18 = false;
      r19 = 0;
      r8 = H.template(r19, r18, r17, r16);
      r7 = H.globalValue("String");
      r6 = r7.raw;
      r9 = Reflect.apply(r6, r7, [r8]);
      r5.CSS_NUMBER_PATTERN = r9;
      r8 = H.globalValue("RegExp");
      r4 = H.globalValue("HermesInternal");
      r7 = r4.concat;
      r6 = ")(deg|grad|rad|turn)$";
      r4 = "^(";
      r19 = Reflect.apply(r7, r4, [r9, r6]);
      r6 = void 0;
      r18 = "i";
      r20 = r6;
      r4 = Reflect.construct(r8, [r19, r18]);
      r8 = [];
      r7 = {code: "(function parseBoxShadowString_Pnpm_parsersTs1(value){let[SHADOW_SPLIT_REGEX,SHADOW_PARTS_REGEX,isLength,LENGTH_MAPPINGS]=this.__closure;if(value==='none'){return[];}const shadows=value.match(SHADOW_SPLIT_REGEX)||[];return shadows.map(function(shadow){const result={offsetX:0,offsetY:0};let foundLengthsCount=0;const parts=shadow.match(SHADOW_PARTS_REGEX)||[];parts.forEach(function(part){if(isLength(part)){result[LENGTH_MAPPINGS[foundLengthsCount++]]=part;}else if(part==='inset'){result.inset=true;}else{result.color=part.trim();}});return result;});})"};
      r8[0] = r7;
      r7 = new RegExp("(?:[^,()]+|\\([^)]*\\))+(?=\\s*,|$)", "g");
      r8[1] = r7;
      r7 = new RegExp("(?:[^\\s()]+|\\([^()]*\\))+", "g");
      r8[2] = r7;
      r7 = dependencies;
      r9 = r7[0];
      r7 = metroRequire;
      r7 = Reflect.apply(r7, r2, [r9]);
      r7 = r7.isLength;
      r8[3] = r7;
      r7 = ["offsetX", "offsetY", "blurRadius", "spreadDistance"];
      r8[4] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r14 = r8;
      r9 = H.begin(r14);
      r8 = r14;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r13 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r10;
          r1 = r3;
        }
      }
      r7[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r10;
          r1 = r3;
        }
      }
      r7[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r15 = r9;
        r3 = r15 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r7[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r15 = r9;
        r3 = r15 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r14;
          r1 = r3;
        }
      }
      r7[3] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r7 = make20334(r7);
      r9 = [];
      r9[0] = r13;
      r9[1] = r12;
      r9[2] = r11;
      r9[3] = r10;
      r7.__closure = r9;
      r0 = 7779447809774.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r5.parseBoxShadowString = r7;
      r9 = [];
      r7 = {code: "(function splitByComma_Pnpm_parsersTs2(str){const parts=[];let current='';let depth=0;for(const char of str){if(char==='('){depth++;}else if(char===')'){depth--;}else if(char===','&&depth===0){parts.push(current.trim());current='';continue;}current+=char;}parts.push(current.trim());return parts;})"};
      r9[0] = r7;
      r8 = r9;
      r7 = H.begin(r8);
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r8 = r7;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r9;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20335(r2);
      r0 = 17112463656324.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r5.splitByComma = r7;
      r9 = [];
      r7 = {code: "(function splitByWhitespace_Pnpm_parsersTs3(str){return str.split(/\\s+(?![^()]*\\))/);})"};
      r9[0] = r7;
      r7 = r9;
      r8 = H.begin(r7);
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = H.isObject(r4) ? r4 : r6;
      r6 = make20336(r2);
      r0 = 1081724409499.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.splitByWhitespace = r6;
      r6 = [];
      r7 = {code: "(function getAngleInDegrees_Pnpm_parsersTs4(angle){let[ANGLE_UNIT_REGEX]=this.__closure;const match=angle.match(ANGLE_UNIT_REGEX);if(!match){return null;}const numericValue=parseFloat(match[1]);switch(match[2].toLowerCase()){case'deg':return numericValue;case'grad':return numericValue*0.9;case'rad':return numericValue*180/Math.PI;case'turn':return numericValue*360;default:return null;}})"};
      r6[0] = r7;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20337(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 15048656404244.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.getAngleInDegrees = r4;
      return r2;
    }, env);
  }

  // F20334 · parseBoxShadowString
  function make20334(env) {
    return H.capture(function parseBoxShadowString(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = "none";
      if (!(r3 === r0)) {
        r0 = env;
        r2 = r3.match;
        r1 = r0[0];
        r2 = Reflect.apply(r2, r3, [r1]);
        if (!(r2)) {
          r2 = [];
        }
        r1 = r2.map;
        r0 = make30850(r0);
        r0 = Reflect.apply(r1, r2, [r0]);
        return r0;
      }
      r0 = [];
      return r0;
    }, env);
  }

  // F20335 · splitByComma
  function make20335(env) {
    return H.capture(function splitByComma(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = void 0;
              r11 = void 0;
              r0 = [];
              r9 = "";
              r1 = r9;
              r8 = 0;
              r12 = 0;
              r7 = arg1;
              r3 = H.begin(r7);
              r6 = 1;
              r5 = ",";
              r4 = ")";
              r2 = "(";
            case 44:
              handler = -1;
              r13 = r7;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r14 = r3;
              if (r14 === r10) { block = 148; continue; }
              handler = 141;
              r11 = r13;
              if (r13 === r2) { block = 122; continue; }
              r13 = r11;
              if (r13 === r4) { block = 113; continue; }
              r13 = r11;
              if (!(r13 === r5)) { block = 129; continue; }
              r13 = r12;
              if (!(r13 === r8)) { block = 129; continue; }
              r14 = r0.push;
              r15 = r1;
              r13 = r15.trim;
              r13 = Reflect.apply(r13, r15, []);
              r13 = Reflect.apply(r14, r0, [r13]);
              r1 = r9;
              block = 44; continue;
            case 113:
              handler = 141;
              r13 = r12;
              r12 = r13 - r6;
              block = 129; continue;
            case 122:
              handler = 141;
              r13 = r12;
              r12 = r13 + r6;
            case 129:
              handler = 141;
              r14 = r1;
              r13 = r11;
              r1 = r14 + r13;
              block = 44; continue;
            case 141:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 148:
              handler = -1;
              r2 = r0.push;
              r3 = r1;
              r1 = r3.trim;
              r1 = Reflect.apply(r1, r3, []);
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F20336 · splitByWhitespace
  function make20336(env) {
    return H.capture(function splitByWhitespace(arg1) {
      "use strict";
      const get_split = arg1.split;
      const value = new RegExp("\\s+(?![^()]*\\))", "");
      return Reflect.apply(get_split, arg1, [value]);
    }, env);
  }

  // F20337 · getAngleInDegrees
  function make20337(env) {
    return H.capture(function getAngleInDegrees(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r3 = r4.match;
      r2 = env;
      r2 = r2[0];
      r4 = Reflect.apply(r3, r4, [r2]);
      if (!(r4)) {
        r1 = null;
        return r1;
      }
      r3 = globalThis;
      r5 = H.globalValue("parseFloat");
      r2 = r4[1];
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r2]);
      r5 = r4[2];
      r4 = r5.toLowerCase;
      r5 = Reflect.apply(r4, r5, []);
      r4 = "deg";
      if (!(r4 === r5)) {
        r4 = "grad";
        if (!(r4 === r5)) {
          r4 = "rad";
          if (!(r4 === r5)) {
            r4 = "turn";
            if (!(r4 === r5)) {
              r1 = null;
              return r1;
            }
            r0 = 360;
            r0 = r2 * r0;
            return r0;
          }
          r0 = 180;
          r0 = r2 * r0;
          r3 = H.globalValue("Math");
          r3 = r3.PI;
          r0 = r0 / r3;
          return r0;
        }
        r0 = 0.9;
        r0 = r2 * r0;
        return r0;
      }
      return r2;
    }, env);
  }

  // F30850
  function make30850(env) {
    return H.capture(function fn30850(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r5 = arg1;
      r1 = {offsetX: 0, offsetY: 0};
      r2[0] = r1;
      r0 = 0;
      r2[1] = r0;
      r4 = r5.match;
      r3 = env;
      r3 = r3[1];
      r4 = Reflect.apply(r4, r5, [r3]);
      if (!(r4)) {
        r4 = [];
      }
      r3 = r4.forEach;
      r2 = make36044(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F36044
  function make36044(env) {
    return H.capture(function fn36044(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = arg1;
            r4 = env.p;
            r5 = r4[2];
            r2 = void 0;
            r5 = Reflect.apply(r5, r2, [r6]);
            if (r5) { block = 66; continue; }
            r5 = "inset";
            if (r6 === r5) { block = 52; continue; }
            r8 = r7[0];
            r5 = r6.trim;
            r5 = Reflect.apply(r5, r6, []);
            r8.color = r5;
            block = 97; continue;
          case 52:
            r5 = r7[0];
            r3 = true;
            r5.inset = r3;
            block = 97; continue;
          case 66:
            r5 = r7[0];
            r4 = r4[3];
            r1 = r7[1];
            r0 = 1;
            r0 = r1 + r0;
            r7[1] = r0;
            r4 = r4[r1];
            r5[r4] = r6;
          case 97:
            return r2;
        }
      }
    }, env);
  }

  return make645(void 0);
};

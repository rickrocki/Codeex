// Metro 2610 · InkText
module.exports = function(H) {
  // F2611
  function make2611(env) {
    return H.capture(function module2610(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_InkCaret = make17620(scope);
      scope[5] = fn_InkCaret;
      scope[6] = make17621(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.InkCaret = fn_InkCaret;
      exports.default = make17619(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {text: null, caret: null};
      const value11 = {fontSize: 16, lineHeight: 28, fontWeight: "normal", fontVariant: null, includeFontPadding: false};
      const value12 = ["proportional-nums"];
      value11.fontVariant = value12;
      value10.text = value11;
      const value13 = {fontSize: 16};
      value10.caret = value13;
      const value14 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[7] = value14;
      return void 0;
    }, env);
  }

  // F17619 · InkText
  function make17619(env) {
    return H.capture(function InkText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[8];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 9;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.text;
            r8 = r2.caretColor;
            r6 = r2.style;
            r2 = r2.caret;
            r9 = true;
            if (r2 === r1) { block = 69; continue; }
            r9 = r2;
          case 69:
            r2 = r4[0];
            if (!(r2 === r6)) { block = 83; continue; }
            r7 = r4[1];
            block = 120; continue;
          case 83:
            r2 = r3[7];
            r10 = r2.text;
            r2 = [];
            r2[0] = r10;
            r2[1] = r6;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r7 = r2;
          case 120:
            r2 = r4[2];
            if (!(r2 === r9)) { block = 142; continue; }
            r2 = r4[3];
            if (!(r2 === r8)) { block = 142; continue; }
            r6 = r4[4];
            block = 200; continue;
          case 142:
            r2 = null;
            if (!r9) { block = 176; continue; }
            r10 = r3[4];
            r12 = r10.jsx;
            r11 = r3[5];
            r10 = {color: null};
            r10.color = r8;
            r2 = Reflect.apply(r12, r1, [r11, r10]);
          case 176:
            r0 = 2;
            r4[r0] = r9;
            r0 = 3;
            r4[r0] = r8;
            r0 = 4;
            r4[r0] = r2;
            r6 = r2;
          case 200:
            r2 = r4[5];
            if (!(r2 === r7)) { block = 230; continue; }
            r2 = r4[6];
            if (!(r2 === r6)) { block = 230; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 230; continue; }
            r2 = r4[8];
            block = 311; continue;
          case 230:
            r8 = r3[4];
            r9 = r8.jsxs;
            r3 = r3[3];
            r8 = r3.default;
            r3 = {selectable: true, style: null, children: null};
            r3.style = r7;
            r10 = [];
            r10[0] = r5;
            r10[1] = r6;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 311:
            return r2;
        }
      }
    }, env);
  }

  // F17620 · InkCaret
  function make17620(env) {
    return H.capture(function InkCaret(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r13 = r11[0];
            r12 = r11[1];
            r5 = r12[8];
            r1 = void 0;
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.c;
            r0 = 3;
            r7 = Reflect.apply(r5, r1, [r0]);
            r5 = arg1;
            r5 = r5.color;
            r6 = r12[6];
            r6 = Reflect.apply(r13, r1, [r6]);
            r6 = r6.useReduceMotionPreference;
            r8 = Reflect.apply(r6, r1, []);
            r6 = r12[7];
            r6 = Reflect.apply(r13, r1, [r6]);
            r6 = r6.useStreamFrozen;
            r6 = Reflect.apply(r6, r1, []);
            r3 = false;
            r3 = r8 === r3;
            if (!r3) { block = 93; continue; }
            r3 = !r6;
          case 93:
            r6 = r11[2];
            r6 = r6.useState;
            r2 = true;
            r6 = Reflect.apply(r6, r1, [r2]);
            r8 = r6;
            r9 = H.begin(r8);
            r6 = r8;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r6 = r9;
            r2 = r6 === r1;
            r6 = void 0;
            if (r2) { block = 137; continue; }
            r6 = r10;
          case 137:
            r10 = void 0;
            if (r2) { block = 167; continue; }
            step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
            r14 = r9;
            r4 = r14 === r1;
            r10 = void 0;
            r2 = r4;
            if (r4) { block = 167; continue; }
            r10 = r8;
            r2 = r4;
          case 167:
            r8 = H.scope(env);
            r8[0] = r10;
            if (r2) { block = 180; continue; }
            H.close(r9, false);
          case 180:
            r10 = r7[0];
            r9 = globalThis;
            r15 = H.globalValue("Symbol");
            r14 = r15.for;
            r9 = "react.memo_cache_sentinel";
            r9 = Reflect.apply(r14, r15, [r9]);
            if (r10 === r9) { block = 216; continue; }
            r14 = r7[0];
            block = 230; continue;
          case 216:
            r8 = make28080(r8);
            r0 = 0;
            r7[r0] = r8;
            r14 = r8;
          case 230:
            r8 = r12[9];
            r8 = Reflect.apply(r13, r1, [r8]);
            r10 = r8.useLiveInterval;
            r9 = 0;
            if (!r3) { block = 265; continue; }
            r8 = r12[10];
            r8 = Reflect.apply(r13, r1, [r8]);
            r9 = r8.INK_CARET_BLINK_MS;
          case 265:
            r8 = "ink-caret";
            r8 = Reflect.apply(r10, r1, [r9, r14, r8]);
            if (!r3) { block = 288; continue; }
            r8 = "transparent";
            if (!r6) { block = 291; continue; }
          case 288:
            r8 = r5;
          case 291:
            r5 = r7[1];
            if (!(r5 === r8)) { block = 305; continue; }
            r5 = r7[2];
            block = 411; continue;
          case 305:
            r6 = r11[4];
            r10 = r6.jsx;
            r6 = r11[3];
            r9 = r6.default;
            r6 = {maxFontSizeMultiplier: null, style: null, children: "▏"};
            r12 = r12[11];
            r12 = Reflect.apply(r13, r1, [r12]);
            r12 = r12.MAX_FONT_SIZE_MULTIPLIER;
            r6.maxFontSizeMultiplier = r12;
            r11 = r11[7];
            r12 = r11.caret;
            r11 = [];
            r11[0] = r12;
            r12 = {color: null};
            r12.color = r8;
            r11[1] = r12;
            r6.style = r11;
            r6 = Reflect.apply(r10, r1, [r9, r6]);
            r0 = 1;
            r7[r0] = r8;
            r0 = 2;
            r7[r0] = r6;
            r5 = r6;
          case 411:
            return r5;
        }
      }
    }, env);
  }

  // F17621 · _temp
  function make17621(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F28080 · t1
  function make28080(env) {
    return H.capture(function t1() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[6];
      return value(value2);
    }, env);
  }

  return make2611(void 0);
};

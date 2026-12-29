// Metro 1963 · useMathShape
module.exports = function(H) {
  // F1964
  function make1964(env) {
    return H.capture(function module1963(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make13750(scope);
      scope[6] = make13753(scope);
      scope[7] = make13754(scope);
      scope[8] = make13755(void 0);
      scope[9] = make13756(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MathRenderHost = make13752(scope);
      exports.useMathShape = make13751(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value7 = {hidden: null, web: null};
      const value8 = {position: "absolute", left: 0, top: 0, width: 320, height: 320, opacity: 0};
      value7.hidden = value8;
      const value9 = {flex: 1, backgroundColor: "transparent"};
      value7.web = value9;
      const value10 = Reflect.apply(get_create, get_StyleSheet, [value7]);
      scope[10] = value10;
      return void 0;
    }, env);
  }

  // F13750 · injectIntoPage
  function make13750(env) {
    return H.capture(function injectIntoPage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              if (r2) { block = 10; continue; }
              r0 = void 0;
              return r0;
            case 10:
              handler = -1;
              r1 = arg2;
              r0 = r2.injectJavaScript;
              if (typeof r0 === "function") { block = 88; continue; }
              handler = 82;
              r0 = env;
              r4 = r0[0];
              r0 = r0[1];
              r3 = r0[4];
              r0 = void 0;
              r5 = Reflect.apply(r4, r0, [r3]);
              r4 = r5.dispatchCommand;
              r0 = null;
              if (r4 == r0) { block = 80; continue; }
              r3 = [];
              r3[0] = r1;
              r0 = "injectJavaScript";
              r0 = Reflect.apply(r4, r5, [r2, r0, r3]);
            case 80:
              handler = 82;
              block = 84; continue;
            case 82:
              handler = -1;
              r0 = caught;
            case 84:
              handler = -1;
              r0 = void 0;
              return r0;
            case 88:
              handler = -1;
              r0 = r2.injectJavaScript;
              r0 = Reflect.apply(r0, r2, [r1]);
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

  // F13751 · useMathShape
  function make13751(env) {
    return H.capture(function useMathShape(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = H.scope(env);
            r11 = arg1;
            r8[0] = r11;
            r13 = arg2;
            r8[1] = r13;
            r6 = r4[0];
            r5 = r4[1];
            r7 = r5[5];
            r1 = void 0;
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.c;
            r0 = 10;
            r10 = Reflect.apply(r7, r1, [r0]);
            r7 = r10[0];
            if (!(r7 === r13)) { block = 74; continue; }
            r7 = r10[1];
            if (!(r7 === r11)) { block = 74; continue; }
            r12 = r10[2];
            block = 127; continue;
          case 74:
            r5 = r5[6];
            r5 = Reflect.apply(r6, r1, [r5]);
            r6 = r5.mathKey;
            r5 = r11.trim;
            r5 = Reflect.apply(r5, r11, []);
            r5 = Reflect.apply(r6, r1, [r5, r13]);
            r0 = 0;
            r10[r0] = r13;
            r0 = 1;
            r10[r0] = r11;
            r0 = 2;
            r10[r0] = r5;
            r12 = r5;
          case 127:
            r8[2] = r12;
            r5 = r10[3];
            if (!(r5 === r12)) { block = 145; continue; }
            r6 = r10[4];
            block = 167; continue;
          case 145:
            r5 = make24607(r8);
            r0 = 3;
            r10[r0] = r12;
            r0 = 4;
            r10[r0] = r5;
            r6 = r5;
          case 167:
            r5 = r4[2];
            r4 = r5.useState;
            r4 = Reflect.apply(r4, r1, [r6]);
            r9 = r4;
            r6 = H.begin(r9);
            r4 = r9;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r4 = r6;
            r2 = r4 === r1;
            r4 = void 0;
            if (r2) { block = 209; continue; }
            r4 = r7;
          case 209:
            r7 = void 0;
            if (r2) { block = 239; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r14 = r6;
            r3 = r14 === r1;
            r7 = void 0;
            r2 = r3;
            if (r3) { block = 239; continue; }
            r7 = r9;
            r2 = r3;
          case 239:
            r8[3] = r7;
            if (r2) { block = 249; continue; }
            H.close(r6, false);
          case 249:
            r6 = r10[5];
            if (!(r6 === r13)) { block = 283; continue; }
            r6 = r10[6];
            if (!(r6 === r12)) { block = 283; continue; }
            r6 = r10[7];
            if (!(r6 === r11)) { block = 283; continue; }
            r7 = r10[8];
            r6 = r10[9];
            block = 345; continue;
          case 283:
            r8 = make24608(r8);
            r9 = [];
            r9[0] = r12;
            r9[1] = r11;
            r9[2] = r13;
            r0 = 5;
            r10[r0] = r13;
            r0 = 6;
            r10[r0] = r12;
            r0 = 7;
            r10[r0] = r11;
            r0 = 8;
            r10[r0] = r8;
            r0 = 9;
            r10[r0] = r9;
            r6 = r9;
            r7 = r8;
          case 345:
            r5 = r5.useEffect;
            r5 = Reflect.apply(r5, r1, [r7, r6]);
            return r4;
        }
      }
    }, env);
  }

  // F13752 · MathRenderHost
  function make13752(env) {
    return H.capture(function MathRenderHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r11 = env;
      r12 = H.scope(env);
      r17 = r11[0];
      r16 = r11[1];
      r5 = r16[5];
      r2 = void 0;
      r5 = Reflect.apply(r17, r2, [r5]);
      r5 = r5.c;
      r0 = 6;
      r7 = Reflect.apply(r5, r2, [r0]);
      r10 = r11[2];
      r5 = r10.useRef;
      r4 = null;
      r15 = Reflect.apply(r5, r2, [r4]);
      r12[0] = r15;
      r6 = r10.useState;
      r5 = r11[9];
      r6 = Reflect.apply(r6, r2, [r5]);
      r9 = r6;
      r5 = H.begin(r9);
      r6 = r9;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r13 = r5;
        r3 = r13 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r9;
          r1 = r3;
        }
      }
      r12[1] = r6;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = r10.useState;
      r1 = false;
      r6 = Reflect.apply(r5, r2, [r1]);
      r13 = r6;
      r5 = H.begin(r13);
      r6 = r13;
      step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
      r6 = r5;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
        r14 = r5;
        r3 = r14 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r13;
          r1 = r3;
        }
      }
      r12[2] = r9;
      if (!(r1)) {
        H.close(r5, false);
      }
      r14 = r7[0];
      r5 = globalThis;
      r18 = H.globalValue("Symbol");
      r13 = r18.for;
      r9 = "react.memo_cache_sentinel";
      r13 = Reflect.apply(r13, r18, [r9]);
      if (!(r14 === r13)) {
        r18 = r7[0];
        r14 = r7[1];
      } else {
        r13 = make24609(r12);
        r19 = [];
        r0 = 0;
        r7[r0] = r13;
        r0 = 1;
        r7[r0] = r19;
        r14 = r19;
        r18 = r13;
      }
      r13 = r10.useEffect;
      r13 = Reflect.apply(r13, r2, [r18, r14]);
      r14 = r7[2];
      r18 = H.globalValue("Symbol");
      r13 = r18.for;
      r13 = Reflect.apply(r13, r18, [r9]);
      if (!(r14 === r13)) {
        r13 = r7[2];
      } else {
        r14 = make24610(r12);
        r0 = 2;
        r7[r0] = r14;
        r13 = r14;
      }
      r12[3] = r13;
      r14 = r7[3];
      r18 = H.globalValue("Symbol");
      r13 = r18.for;
      r13 = Reflect.apply(r13, r18, [r9]);
      if (!(r14 === r13)) {
        r14 = r7[3];
      } else {
        r12 = make24611(r12);
        r0 = 3;
        r7[r0] = r12;
        r14 = r12;
      }
      r13 = r7[4];
      r18 = H.globalValue("Symbol");
      r12 = r18.for;
      r12 = Reflect.apply(r12, r18, [r9]);
      if (!(r13 === r12)) {
        r13 = r7[4];
      } else {
        r12 = [];
        r0 = 4;
        r7[r0] = r12;
        r13 = r12;
      }
      r12 = r10.useEffect;
      r10 = r11[6];
      r10 = Reflect.apply(r12, r2, [r10, r13]);
      if (r8) {
        if (!(r6)) {
          r6 = r7[5];
          r8 = H.globalValue("Symbol");
          r5 = r8.for;
          r5 = Reflect.apply(r5, r8, [r9]);
          if (!(r6 === r5)) {
            r5 = r7[5];
          } else {
            r10 = r11[4];
            r9 = r10.jsx;
            r6 = r11[3];
            r8 = r6.View;
            r6 = {style: null, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null};
            r13 = r11[10];
            r11 = r13.hidden;
            r6.style = r11;
            r12 = r10.jsx;
            r10 = r16[7];
            r10 = Reflect.apply(r17, r2, [r10]);
            r11 = r10.WebView;
            r10 = {ref: null, source: null, originWhitelist: null, onMessage: null, javaScriptEnabled: true, domStorageEnabled: false, setSupportMultipleWindows: false, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, style: null};
            r10.ref = r15;
            r15 = {html: null};
            r16 = r16[8];
            r16 = Reflect.apply(r17, r2, [r16]);
            r16 = r16.mathPageHtml;
            r16 = Reflect.apply(r16, r2, []);
            r15.html = r16;
            r10.source = r15;
            r15 = ["*"];
            r10.originWhitelist = r15;
            r10.onMessage = r14;
            r13 = r13.web;
            r10.style = r13;
            r10 = Reflect.apply(r12, r2, [r11, r10]);
            r6.children = r10;
            r6 = Reflect.apply(r9, r2, [r8, r6]);
            r0 = 5;
            r7[r0] = r6;
            r5 = r6;
          }
          return r5;
        }
      }
      return r4;
    }, env);
  }

  // F13753 · _temp4
  function make13753(env) {
    return H.capture(function _temp4() {
      return env[7];
    }, env);
  }

  // F13754 · _temp3
  function make13754(env) {
    return H.capture(function _temp3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_attachMathSender = value4.attachMathSender;
      return get_attachMathSender(null);
    }, env);
  }

  // F13755 · _temp2
  function make13755(env) {
    return H.capture(function _temp2(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F13756 · _temp
  function make13756(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_mathWanted = value4.mathWanted;
      return get_mathWanted();
    }, env);
  }

  // F24607 · t1
  function make24607(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[6];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.peekMathShape;
      r1 = env;
      r1 = r1[2];
      r1 = Reflect.apply(r2, r0, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F24608 · t2
  function make24608(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r2 = env.p;
      r5 = r2[0];
      r4 = r2[1];
      r2 = r4[6];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.peekMathShape;
      r7 = r3[2];
      r2 = Reflect.apply(r2, r0, [r7]);
      r8 = r3[3];
      r1 = null;
      r6 = r2;
      if (!(!(r6 == r1))) {
        r6 = null;
      }
      r6 = Reflect.apply(r8, r0, [r6]);
      if (!(r2)) {
        r2 = r4[6];
        r2 = Reflect.apply(r5, r0, [r2]);
        r6 = r2.subscribeMathImage;
        r2 = make32834(r3);
        r2 = Reflect.apply(r6, r0, [r7, r2]);
        r4 = r4[6];
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.requestMathShape;
        r4 = r3[0];
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r4, r3]);
        return r2;
      }
      return r0;
    }, env);
  }

  // F24609 · t0
  function make24609(env) {
    return H.capture(function t0() {
      const value = env[1];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[6];
      const value5 = value2(value4);
      const get_mathWanted = value5.mathWanted;
      const value6 = get_mathWanted();
      value(value6);
      const value7 = value3[6];
      const value8 = value2(value7);
      const get_subscribeMathWanted = value8.subscribeMathWanted;
      const value9 = make32835(env);
      return get_subscribeMathWanted(value9);
    }, env);
  }

  // F24610 · t2
  function make24610(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env.p;
      r4 = r2[5];
      r2 = env;
      r2 = r2[0];
      r3 = r2.current;
      r2 = globalThis;
      r7 = H.globalValue("JSON");
      r6 = r7.stringify;
      r5 = arg1;
      r7 = Reflect.apply(r6, r7, [r5]);
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r5 = "); true;";
      r2 = "window.__dshMath && window.__dshMath(";
      r2 = Reflect.apply(r6, r2, [r7, r5]);
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r3, r2]);
      return r0;
    }, env);
  }

  // F24611 · t3
  function make24611(env) {
    return H.capture(function t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r5 = void 0;
              handler = 591;
              r1 = arg1;
              r9 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = r1.nativeEvent;
              r1 = r1.data;
              r5 = Reflect.apply(r2, r3, [r1]);
              handler = -1;
              r1 = env;
              r2 = r5;
              r3 = r2.type;
              r2 = "ready";
              if (r3 === r2) { block = 554; continue; }
              r2 = r5;
              r3 = r2.type;
              r2 = "dead";
              if (r3 === r2) { block = 508; continue; }
              r2 = r5;
              r2 = r2.id;
              if (!(typeof r2 === "number")) { block = 506; continue; }
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r2 = r5;
              r2 = r2.items;
              r2 = Reflect.apply(r3, r4, [r2]);
              if (r2) { block = 125; continue; }
              r7 = [];
              block = 150; continue;
            case 125:
              handler = -1;
              r2 = r5;
              r4 = r2.items;
              r3 = r4.filter;
              r2 = env.p;
              r2 = r2[8];
              r7 = Reflect.apply(r3, r4, [r2]);
            case 150:
              handler = -1;
              r2 = r5;
              r2 = r2.ok;
              if (!r2) { block = 172; continue; }
              r2 = r7.length;
              r8 = 0;
              if (r2 > r8) { block = 219; continue; }
            case 172:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[6];
              r2 = Reflect.apply(r3, r0, [r2]);
              r4 = r2.resolveMathShape;
              r2 = r5;
              r3 = r2.id;
              r2 = null;
              r2 = Reflect.apply(r4, r0, [r3, r2]);
              block = 504; continue;
            case 219:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[6];
              r2 = Reflect.apply(r3, r0, [r2]);
              r4 = r2.resolveMathShape;
              r6 = r5;
              r3 = r6.id;
              r2 = {items: null, vbw: null, vbh: null, width: null, height: null, depth: null};
              r2.items = r7;
              r10 = H.globalValue("Math");
              r7 = r10.max;
              r11 = H.globalValue("Number");
              r6 = r6.vbw;
              r6 = Reflect.apply(r11, r0, [r6]);
              if (r6) { block = 301; continue; }
              r6 = 1;
            case 301:
              handler = -1;
              r11 = 1;
              r6 = Reflect.apply(r7, r10, [r11, r6]);
              r2.vbw = r6;
              r10 = H.globalValue("Math");
              r7 = r10.max;
              r12 = H.globalValue("Number");
              r6 = r5;
              r6 = r6.vbh;
              r6 = Reflect.apply(r12, r0, [r6]);
              if (r6) { block = 351; continue; }
              r6 = r11;
            case 351:
              handler = -1;
              r6 = Reflect.apply(r7, r10, [r11, r6]);
              r2.vbh = r6;
              r10 = H.globalValue("Math");
              r7 = r10.max;
              r12 = H.globalValue("Number");
              r6 = r5;
              r6 = r6.w;
              r6 = Reflect.apply(r12, r0, [r6]);
              if (r6) { block = 398; continue; }
              r6 = r11;
            case 398:
              handler = -1;
              r6 = Reflect.apply(r7, r10, [r11, r6]);
              r2.width = r6;
              r10 = H.globalValue("Math");
              r7 = r10.max;
              r12 = H.globalValue("Number");
              r6 = r5;
              r6 = r6.h;
              r6 = Reflect.apply(r12, r0, [r6]);
              if (r6) { block = 445; continue; }
              r6 = r11;
            case 445:
              handler = -1;
              r6 = Reflect.apply(r7, r10, [r11, r6]);
              r2.height = r6;
              r7 = H.globalValue("Math");
              r6 = r7.max;
              r9 = H.globalValue("Number");
              r5 = r5.depth;
              r5 = Reflect.apply(r9, r0, [r5]);
              if (r5) { block = 488; continue; }
              r5 = 0;
            case 488:
              handler = -1;
              r5 = Reflect.apply(r6, r7, [r8, r5]);
              r2.depth = r5;
              r2 = Reflect.apply(r4, r0, [r3, r2]);
            case 504:
              handler = -1;
              return r0;
            case 506:
              handler = -1;
              return r0;
            case 508:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[6];
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r2.attachMathSender;
              r2 = null;
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r1[2];
              r2 = true;
              r2 = Reflect.apply(r3, r0, [r2]);
              return r0;
            case 554:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[6];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r2.attachMathSender;
              r1 = r1[3];
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 591:
              handler = -1;
              r1 = caught;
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

  // F32834
  function make32834(env) {
    return H.capture(function fn32834() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[3];
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[6];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.peekMathShape;
      r2 = r2[2];
      r2 = Reflect.apply(r4, r0, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = null;
      }
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F32835
  function make32835(env) {
    return H.capture(function fn32835() {
      const value = env[1];
      return value(true);
    }, env);
  }

  return make1964(void 0);
};

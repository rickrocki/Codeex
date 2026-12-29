// Metro 3019 · ChartRenderHost
module.exports = function(H) {
  // F3020
  function make3020(env) {
    return H.capture(function module3019(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make19211(scope);
      scope[6] = make19212(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChartRenderHost = make19210(scope);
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
      const value8 = {position: "absolute", left: 0, top: 0, width: 1, height: 1, opacity: 0};
      value7.hidden = value8;
      const value9 = {flex: 1, backgroundColor: "transparent"};
      value7.web = value9;
      const value10 = Reflect.apply(get_create, get_StyleSheet, [value7]);
      scope[7] = value10;
      return void 0;
    }, env);
  }

  // F19210 · ChartRenderHost
  function make19210(env) {
    return H.capture(function ChartRenderHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r8 = env;
      r5 = r8[0];
      r4 = r8[1];
      r4 = r4[4];
      r2 = void 0;
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.c;
      r0 = 4;
      r6 = Reflect.apply(r4, r2, [r0]);
      r4 = r8[2];
      r7 = r4.useState;
      r5 = r8[5];
      r7 = Reflect.apply(r7, r2, [r5]);
      r10 = r7;
      r5 = H.begin(r10);
      r7 = r10;
      step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
      r7 = r5;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r11 = r5;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r10 = H.scope(env);
      r10[0] = r9;
      if (!(r1)) {
        H.close(r5, false);
      }
      r9 = r6[0];
      r5 = globalThis;
      r12 = H.globalValue("Symbol");
      r11 = r12.for;
      r5 = "react.memo_cache_sentinel";
      r5 = Reflect.apply(r11, r12, [r5]);
      if (!(r9 === r5)) {
        r9 = r6[0];
        r5 = r6[1];
      } else {
        r10 = make30395(r10);
        r11 = [];
        r0 = 0;
        r6[r0] = r10;
        r0 = 1;
        r6[r0] = r11;
        r5 = r11;
        r9 = r10;
      }
      r4 = r4.useEffect;
      r4 = Reflect.apply(r4, r2, [r9, r5]);
      r4 = r6[2];
      if (!(!(r4 === r7))) {
        r4 = r6[3];
      } else {
        r5 = null;
        if (r7) {
          r9 = r8[4];
          r10 = r9.jsx;
          r9 = r8[6];
          r8 = {};
          r5 = Reflect.apply(r10, r2, [r9, r8]);
        }
        r0 = 2;
        r6[r0] = r7;
        r0 = 3;
        r6[r0] = r5;
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F19211 · _temp
  function make19211(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_chartWanted = value4.chartWanted;
      return get_chartWanted();
    }, env);
  }

  // F19212 · ActiveChartRenderHost
  function make19212(env) {
    return H.capture(function ActiveChartRenderHost() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r10 = env;
      r6 = H.scope(env);
      r8 = r10[0];
      r7 = r10[1];
      r4 = r7[6];
      r0 = void 0;
      r4 = Reflect.apply(r8, r0, [r4]);
      r4 = r4.useTheme;
      r4 = Reflect.apply(r4, r0, []);
      r13 = r4.colors;
      r11 = r4.mode;
      r5 = r10[2];
      r4 = r5.useRef;
      r3 = null;
      r12 = Reflect.apply(r4, r0, [r3]);
      r6[0] = r12;
      r4 = r5.useState;
      r1 = false;
      r4 = Reflect.apply(r4, r0, [r1]);
      r15 = r4;
      r9 = H.begin(r15);
      r4 = r15;
      step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
      r4 = r9;
      r1 = r4 === r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r14;
      }
      r6[1] = r4;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
        r16 = r9;
        r2 = r16 === r0;
        r14 = void 0;
        r1 = r2;
        if (!(r2)) {
          r14 = r15;
          r1 = r2;
        }
      }
      r6[2] = r14;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = r7[7];
      r9 = Reflect.apply(r8, r0, [r9]);
      r9 = r9.chartThemeOf;
      r14 = Reflect.apply(r9, r0, [r11, r13]);
      r6[3] = r14;
      r11 = r5.useState;
      r9 = make30396(r6);
      r13 = Reflect.apply(r11, r0, [r9]);
      r11 = r13;
      r9 = H.begin(r11);
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r13 = r9;
      r1 = r13 === r0;
      r13 = void 0;
      if (!(r1)) {
        r13 = r11;
      }
      if (!(r1)) {
        H.close(r9, false);
      }
      r15 = r5.useCallback;
      r11 = [];
      r9 = make30397(r6);
      r15 = Reflect.apply(r15, r0, [r9, r11]);
      r6[4] = r15;
      r9 = r5.useRef;
      r9 = Reflect.apply(r9, r0, [r14]);
      r6[5] = r9;
      r9.current = r14;
      r9 = globalThis;
      r11 = H.globalValue("JSON");
      r9 = r11.stringify;
      r9 = Reflect.apply(r9, r11, [r14]);
      r16 = r5.useCallback;
      r14 = [];
      r11 = make30398(r6);
      r14 = Reflect.apply(r16, r0, [r11, r14]);
      r6[6] = r14;
      r16 = r5.useEffect;
      r11 = [];
      r11[0] = r9;
      r11[1] = r4;
      r11[2] = r14;
      r9 = make30399(r6);
      r9 = Reflect.apply(r16, r0, [r9, r11]);
      r11 = r5.useCallback;
      r9 = [];
      r9[0] = r15;
      r9[1] = r14;
      r6 = make30400(r6);
      r11 = Reflect.apply(r11, r0, [r6, r9]);
      r9 = r5.useEffect;
      r6 = [];
      r5 = make30401(r10);
      r5 = Reflect.apply(r9, r0, [r5, r6]);
      if (!(r4)) {
        r9 = r10[4];
        r6 = r9.jsx;
        r4 = r10[3];
        r5 = r4.View;
        r4 = {style: null, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null};
        r10 = r10[7];
        r14 = r10.hidden;
        r4.style = r14;
        r9 = r9.jsx;
        r7 = r7[8];
        r7 = Reflect.apply(r8, r0, [r7]);
        r8 = r7.WebView;
        r7 = {ref: null, source: null, originWhitelist: null, onMessage: null, javaScriptEnabled: true, domStorageEnabled: false, setSupportMultipleWindows: false, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, style: null};
        r7.ref = r12;
        r12 = {html: null};
        r12.html = r13;
        r7.source = r12;
        r12 = ["*"];
        r7.originWhitelist = r12;
        r7.onMessage = r11;
        r10 = r10.web;
        r7.style = r10;
        r7 = Reflect.apply(r9, r0, [r8, r7]);
        r4.children = r7;
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        return r4;
      }
      return r3;
    }, env);
  }

  // F30395 · t0
  function make30395(env) {
    return H.capture(function t0() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_chartWanted = value5.chartWanted;
      const value6 = get_chartWanted();
      value(value6);
      const value7 = value3[5];
      const value8 = value2(value7);
      const get_subscribeChartWanted = value8.subscribeChartWanted;
      const value9 = make35881(env);
      return get_subscribeChartWanted(value9);
    }, env);
  }

  // F30396
  function make30396(env) {
    return H.capture(function fn30396() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_chartPageHtml = value4.chartPageHtml;
      const value5 = env[3];
      return get_chartPageHtml(value5);
    }, env);
  }

  // F30397
  function make30397(env) {
    return H.capture(function fn30397(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r1 = r1[0];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r6 = arg1;
        r2 = r3.injectJavaScript;
        r1 = globalThis;
        r5 = H.globalValue("JSON");
        r4 = r5.stringify;
        r6 = Reflect.apply(r4, r5, [r6]);
        r1 = H.globalValue("HermesInternal");
        r5 = r1.concat;
        r4 = "); true;";
        r1 = "window.__dshChart && window.__dshChart(";
        r1 = Reflect.apply(r5, r1, [r6, r4]);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30398
  function make30398(env) {
    return H.capture(function fn30398() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r6 = {type: "theme"};
      r2 = r1[5];
      r7 = r2.current;
      r8 = r6;
      r2 = H.spread(r8, r7);
      r1 = r1[0];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.injectJavaScript;
        r1 = globalThis;
        r5 = H.globalValue("JSON");
        r4 = r5.stringify;
        r6 = Reflect.apply(r4, r5, [r6]);
        r1 = H.globalValue("HermesInternal");
        r5 = r1.concat;
        r4 = "); true;";
        r1 = "window.__dshChartTheme && window.__dshChartTheme(";
        r1 = Reflect.apply(r5, r1, [r6, r4]);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30399
  function make30399(env) {
    return H.capture(function fn30399() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[1];
      r0 = void 0;
      if (!(r2)) {
        r1 = r1[6];
        r1 = Reflect.apply(r1, r0, []);
        return r0;
      }
      return r0;
    }, env);
  }

  // F30400
  function make30400(env) {
    return H.capture(function fn30400(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r5 = void 0;
              handler = 439;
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
              if (r3 === r2) { block = 394; continue; }
              r2 = r5;
              r3 = r2.type;
              r2 = "dead";
              if (r3 === r2) { block = 348; continue; }
              r2 = r5;
              r2 = r2.id;
              if (!(typeof r2 === "number")) { block = 346; continue; }
              r2 = r5;
              r2 = r2.ok;
              if (!r2) { block = 151; continue; }
              r2 = r5;
              r2 = r2.dataUrl;
              if (!(typeof r2 === "string")) { block = 151; continue; }
              r2 = r5;
              r4 = r2.dataUrl;
              r3 = r4.indexOf;
              r2 = "data:image/";
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = 0;
              if (r3 === r2) { block = 195; continue; }
            case 151:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[5];
              r2 = Reflect.apply(r3, r0, [r2]);
              r4 = r2.resolveChartImage;
              r2 = r5;
              r3 = r2.id;
              r2 = null;
              r2 = Reflect.apply(r4, r0, [r3, r2]);
              return r0;
            case 195:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[5];
              r2 = Reflect.apply(r3, r0, [r2]);
              r4 = r2.resolveChartImage;
              r6 = r5;
              r3 = r6.id;
              r2 = {dataUrl: null, width: null, height: null};
              r7 = r6.dataUrl;
              r2.dataUrl = r7;
              r10 = H.globalValue("Math");
              r7 = r10.max;
              r8 = H.globalValue("Number");
              r6 = r6.width;
              r6 = Reflect.apply(r8, r0, [r6]);
              if (r6) { block = 282; continue; }
              r6 = 1;
            case 282:
              handler = -1;
              r8 = 1;
              r6 = Reflect.apply(r7, r10, [r8, r6]);
              r2.width = r6;
              r7 = H.globalValue("Math");
              r6 = r7.max;
              r9 = H.globalValue("Number");
              r5 = r5.height;
              r5 = Reflect.apply(r9, r0, [r5]);
              if (r5) { block = 328; continue; }
              r5 = r8;
            case 328:
              handler = -1;
              r5 = Reflect.apply(r6, r7, [r8, r5]);
              r2.height = r5;
              r2 = Reflect.apply(r4, r0, [r3, r2]);
              return r0;
            case 346:
              handler = -1;
              return r0;
            case 348:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[5];
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r2.attachChartSender;
              r2 = null;
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r1[2];
              r2 = true;
              r2 = Reflect.apply(r3, r0, [r2]);
              return r0;
            case 394:
              handler = -1;
              r2 = r1[6];
              r2 = Reflect.apply(r2, r0, []);
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[5];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r2.attachChartSender;
              r1 = r1[4];
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 439:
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

  // F30401
  function make30401(env) {
    return H.capture(function fn30401() {
      return make35882(env);
    }, env);
  }

  // F35881
  function make35881(env) {
    return H.capture(function fn35881() {
      const value = env[0];
      return value(true);
    }, env);
  }

  // F35882
  function make35882(env) {
    return H.capture(function fn35882() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_attachChartSender = value4.attachChartSender;
      return get_attachChartSender(null);
    }, env);
  }

  return make3020(void 0);
};

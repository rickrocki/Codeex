// Metro 2208 · GoogleIcon
module.exports = function(H) {
  // F2209
  function make2209(env) {
    return H.capture(function module2208(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GoogleIcon = make15599(scope);
      exports.TELEGRAM_BLUE = void 0;
      exports.TelegramIcon = make15600(scope);
      exports.TelegramPlaneIcon = make15601(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      exports.TELEGRAM_BLUE = "#2AABEE";
      scope[4] = "#2AABEE";
      scope[5] = "M10.6 23.5c6.3-2.75 10.5-4.56 12.61-5.44 6-2.5 7.25-2.93 8.07-2.95.18 0 .58.04.84.25.22.18.28.43.31.6.03.18.07.57.04.88-.32 3.42-1.72 11.72-2.43 15.55-.3 1.61-.9 2.15-1.47 2.2-1.24.12-2.18-.82-3.38-1.6-1.88-1.23-2.94-2-4.77-3.2-2.11-1.4-.74-2.16.46-3.41.32-.33 5.79-5.3 5.9-5.75.01-.06.02-.27-.1-.38-.12-.11-.3-.07-.43-.04-.18.04-3.11 1.98-8.78 5.81-.83.57-1.58.85-2.25.83-.74-.01-2.17-.42-3.23-.76-1.3-.42-2.34-.65-2.25-1.37.05-.38.55-.76 1.51-1.16z";
      return void 0;
    }, env);
  }

  // F15599 · GoogleIcon
  function make15599(env) {
    return H.capture(function GoogleIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 6;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r2 = r2.size;
      r5 = 18;
      if (!(r2 === r1)) {
        r5 = r2;
      }
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r12 = r4[0];
        r11 = r4[1];
        r10 = r4[2];
        r9 = r4[3];
      } else {
        r13 = r3[3];
        r7 = r13.jsx;
        r8 = r3[2];
        r6 = r8.Path;
        r2 = {fill: "#EA4335", d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"};
        r2 = Reflect.apply(r7, r1, [r6, r2]);
        r14 = r13.jsx;
        r7 = r8.Path;
        r6 = {fill: "#4285F4", d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"};
        r6 = Reflect.apply(r14, r1, [r7, r6]);
        r15 = r13.jsx;
        r14 = r8.Path;
        r7 = {fill: "#FBBC05", d: "M10.53 28.59A14.4 14.4 0 0 1 9.77 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.96 23.96 0 0 0 0 24c0 3.88.93 7.54 2.56 10.78l7.97-6.19z"};
        r7 = Reflect.apply(r15, r1, [r14, r7]);
        r14 = r13.jsx;
        r13 = r8.Path;
        r8 = {fill: "#34A853", d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"};
        r8 = Reflect.apply(r14, r1, [r13, r8]);
        r0 = 0;
        r4[r0] = r2;
        r0 = 1;
        r4[r0] = r6;
        r0 = 2;
        r4[r0] = r7;
        r0 = 3;
        r4[r0] = r8;
        r9 = r8;
        r10 = r7;
        r11 = r6;
        r12 = r2;
      }
      r2 = r4[4];
      if (!(!(r2 === r5))) {
        r2 = r4[5];
      } else {
        r6 = r3[3];
        r7 = r6.jsxs;
        r3 = r3[2];
        r6 = r3.default;
        r3 = {width: null, height: null, viewBox: "0 0 48 48", children: null};
        r3.width = r5;
        r3.height = r5;
        r8 = [];
        r8[0] = r12;
        r8[1] = r11;
        r8[2] = r10;
        r8[3] = r9;
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 4;
        r4[r0] = r5;
        r0 = 5;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15600 · TelegramIcon
  function make15600(env) {
    return H.capture(function TelegramIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 4;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r2 = r2.size;
      r5 = 18;
      if (!(r2 === r1)) {
        r5 = r2;
      }
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r10 = r4[0];
        r9 = r4[1];
      } else {
        r7 = r3[3];
        r11 = r7.jsx;
        r6 = r3[2];
        r8 = r6.Circle;
        r2 = {cx: "24", cy: "24", r: "24", fill: null};
        r12 = r3[4];
        r2.fill = r12;
        r2 = Reflect.apply(r11, r1, [r8, r2]);
        r8 = r7.jsx;
        r7 = r6.Path;
        r6 = {fill: "#FFFFFF", d: null};
        r11 = r3[5];
        r6.d = r11;
        r6 = Reflect.apply(r8, r1, [r7, r6]);
        r0 = 0;
        r4[r0] = r2;
        r0 = 1;
        r4[r0] = r6;
        r9 = r6;
        r10 = r2;
      }
      r2 = r4[2];
      if (!(!(r2 === r5))) {
        r2 = r4[3];
      } else {
        r6 = r3[3];
        r7 = r6.jsxs;
        r3 = r3[2];
        r6 = r3.default;
        r3 = {width: null, height: null, viewBox: "0 0 48 48", children: null};
        r3.width = r5;
        r3.height = r5;
        r8 = [];
        r8[0] = r10;
        r8[1] = r9;
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 2;
        r4[r0] = r5;
        r0 = 3;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15601 · TelegramPlaneIcon
  function make15601(env) {
    return H.capture(function TelegramPlaneIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r6 = r4[0];
            r5 = r4[1];
            r5 = r5[5];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.c;
            r0 = 6;
            r5 = Reflect.apply(r5, r2, [r0]);
            r6 = r3.size;
            r3 = r3.color;
            r7 = 18;
            if (r6 === r2) { block = 58; continue; }
            r7 = r6;
          case 58:
            r8 = "#FFFFFF";
            if (r3 === r2) { block = 71; continue; }
            r8 = r3;
          case 71:
            r0 = 0.875;
            r1 = r7 * r0;
            r3 = r5[0];
            if (!(r3 === r8)) { block = 99; continue; }
            r6 = r5[1];
            block = 157; continue;
          case 99:
            r3 = r4[3];
            r10 = r3.jsx;
            r3 = r4[2];
            r9 = r3.Path;
            r3 = {fill: null, d: null};
            r3.fill = r8;
            r11 = r4[5];
            r3.d = r11;
            r3 = Reflect.apply(r10, r2, [r9, r3]);
            r0 = 0;
            r5[r0] = r8;
            r0 = 1;
            r5[r0] = r3;
            r6 = r3;
          case 157:
            r3 = r5[2];
            if (!(r3 === r7)) { block = 187; continue; }
            r3 = r5[3];
            if (!(r3 === r1)) { block = 187; continue; }
            r3 = r5[4];
            if (!(r3 === r6)) { block = 187; continue; }
            r3 = r5[5];
            block = 264; continue;
          case 187:
            r8 = r4[3];
            r9 = r8.jsx;
            r4 = r4[2];
            r8 = r4.default;
            r4 = {width: null, height: null, viewBox: "9 14 24 21", children: null};
            r4.width = r7;
            r4.height = r1;
            r4.children = r6;
            r4 = Reflect.apply(r9, r2, [r8, r4]);
            r0 = 2;
            r5[r0] = r7;
            r0 = 3;
            r5[r0] = r1;
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r4;
            r3 = r4;
          case 264:
            return r3;
        }
      }
    }, env);
  }

  return make2209(void 0);
};

// Metro 1078 · SessionTagGlyph
module.exports = function(H) {
  // F1079
  function make1079(env) {
    return H.capture(function module1078(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make8022(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      return void 0;
    }, env);
  }

  // F8022 · SessionTagGlyph
  function make8022(env) {
    return H.capture(function SessionTagGlyph(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r2 = arg1;
            r11 = r12[0];
            r3 = r12[1];
            r4 = r3[3];
            r1 = void 0;
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.c;
            r0 = 25;
            r4 = Reflect.apply(r4, r1, [r0]);
            r14 = r2.kind;
            r13 = r2.color;
            r2 = r3[4];
            r2 = Reflect.apply(r11, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r6 = r2.colors;
            r2 = null;
            if (!(r13 == r2)) { block = 116; continue; }
            r5 = "error";
            if (r14 === r5) { block = 108; continue; }
            r5 = "max-tokens";
            if (r14 === r5) { block = 100; continue; }
            r5 = r6.textMuted;
            block = 106; continue;
          case 100:
            r5 = r6.warn;
          case 106:
            block = 113; continue;
          case 108:
            r5 = r6.error;
          case 113:
            r13 = r5;
          case 116:
            r5 = r4[0];
            if (!(r5 === r14)) { block = 141; continue; }
            r5 = r4[1];
            if (!(r5 === r13)) { block = 141; continue; }
            r10 = r4[2];
            block = 294; continue;
          case 141:
            r6 = "think";
            r5 = null;
            if (!(r14 === r6)) { block = 271; continue; }
            r15 = r12[2];
            r8 = r15.jsxs;
            r7 = r15.Fragment;
            r6 = {children: null};
            r17 = r15.jsx;
            r9 = r3[5];
            r9 = Reflect.apply(r11, r1, [r9]);
            r16 = r9.Path;
            r9 = {fill: null, d: "M8 1.2l.85 4.95L13.8 7l-4.95.85L8 12.8l-.85-4.95L2.2 7l4.95-.85L8 1.2Z"};
            r9.fill = r13;
            r16 = Reflect.apply(r17, r1, [r16, r9]);
            r9 = [];
            r9[0] = r16;
            r17 = r15.jsx;
            r15 = r3[5];
            r15 = Reflect.apply(r11, r1, [r15]);
            r16 = r15.Path;
            r15 = {fill: null, d: "M12.35 10.1l.35 2.05 2.1.35-2.1.35-.35 2.05L12 12.85l-2.1-.35 2.1-.35.35-2.05Z"};
            r15.fill = r13;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r9[1] = r15;
            r6.children = r9;
            r5 = Reflect.apply(r8, r1, [r7, r6]);
          case 271:
            r0 = 0;
            r4[r0] = r14;
            r0 = 1;
            r4[r0] = r13;
            r0 = 2;
            r4[r0] = r5;
            r10 = r5;
          case 294:
            r5 = r4[3];
            if (!(r5 === r14)) { block = 319; continue; }
            r5 = r4[4];
            if (!(r5 === r13)) { block = 319; continue; }
            r9 = r4[5];
            block = 481; continue;
          case 319:
            r5 = "compaction";
            if (r14 === r5) { block = 337; continue; }
            r6 = "command";
            r5 = null;
            if (!(r14 === r6)) { block = 457; continue; }
          case 337:
            r16 = r12[2];
            r8 = r16.jsxs;
            r7 = r16.Fragment;
            r6 = {children: null};
            r18 = r16.jsx;
            r15 = r3[5];
            r15 = Reflect.apply(r11, r1, [r15]);
            r17 = r15.Path;
            r15 = {stroke: null, strokeWidth: 1.3, d: "M3 4 7 8 3 12"};
            r15.stroke = r13;
            r17 = Reflect.apply(r18, r1, [r17, r15]);
            r15 = [];
            r15[0] = r17;
            r18 = r16.jsx;
            r16 = r3[5];
            r16 = Reflect.apply(r11, r1, [r16]);
            r17 = r16.Path;
            r16 = {stroke: null, strokeWidth: 1.3, d: "M9 12h4"};
            r16.stroke = r13;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r15[1] = r16;
            r6.children = r15;
            r5 = Reflect.apply(r8, r1, [r7, r6]);
          case 457:
            r0 = 3;
            r4[r0] = r14;
            r0 = 4;
            r4[r0] = r13;
            r0 = 5;
            r4[r0] = r5;
            r9 = r5;
          case 481:
            r5 = r4[6];
            if (!(r5 === r14)) { block = 506; continue; }
            r5 = r4[7];
            if (!(r5 === r13)) { block = 506; continue; }
            r8 = r4[8];
            block = 749; continue;
          case 506:
            r6 = "retry";
            r5 = null;
            if (!(r14 === r6)) { block = 725; continue; }
            r17 = r12[2];
            r15 = r17.jsxs;
            r7 = r17.Fragment;
            r6 = {children: null};
            r19 = r17.jsx;
            r16 = r3[5];
            r16 = Reflect.apply(r11, r1, [r16]);
            r18 = r16.Path;
            r16 = {stroke: null, strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", d: "M13.1 6.1A5.3 5.3 0 0 0 3.4 4.2"};
            r16.stroke = r13;
            r18 = Reflect.apply(r19, r1, [r18, r16]);
            r16 = [];
            r16[0] = r18;
            r20 = r17.jsx;
            r18 = r3[5];
            r18 = Reflect.apply(r11, r1, [r18]);
            r19 = r18.Path;
            r18 = {fill: null, d: "m2.2 1.9.15 4.35 4.1-1.45L2.2 1.9Z"};
            r18.fill = r13;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r16[1] = r18;
            r20 = r17.jsx;
            r18 = r3[5];
            r18 = Reflect.apply(r11, r1, [r18]);
            r19 = r18.Path;
            r18 = {stroke: null, strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", d: "M2.9 9.9a5.3 5.3 0 0 0 9.7 1.9"};
            r18.stroke = r13;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r16[2] = r18;
            r19 = r17.jsx;
            r17 = r3[5];
            r17 = Reflect.apply(r11, r1, [r17]);
            r18 = r17.Path;
            r17 = {fill: null, d: "m13.8 14.1-.15-4.35-4.1 1.45 4.25 2.9Z"};
            r17.fill = r13;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r16[3] = r17;
            r6.children = r16;
            r5 = Reflect.apply(r15, r1, [r7, r6]);
          case 725:
            r0 = 6;
            r4[r0] = r14;
            r0 = 7;
            r4[r0] = r13;
            r0 = 8;
            r4[r0] = r5;
            r8 = r5;
          case 749:
            r5 = r4[9];
            if (!(r5 === r14)) { block = 774; continue; }
            r5 = r4[10];
            if (!(r5 === r13)) { block = 774; continue; }
            r7 = r4[11];
            block = 932; continue;
          case 774:
            r6 = "error";
            r5 = null;
            if (!(r14 === r6)) { block = 908; continue; }
            r18 = r12[2];
            r16 = r18.jsxs;
            r15 = r18.Fragment;
            r6 = {children: null};
            r20 = r18.jsx;
            r17 = r3[5];
            r17 = Reflect.apply(r11, r1, [r17]);
            r19 = r17.Circle;
            r17 = {cx: 8, cy: 8, r: 6.1, stroke: null, strokeWidth: 1.3};
            r17.stroke = r13;
            r19 = Reflect.apply(r20, r1, [r19, r17]);
            r17 = [];
            r17[0] = r19;
            r20 = r18.jsx;
            r18 = r3[5];
            r18 = Reflect.apply(r11, r1, [r18]);
            r19 = r18.Path;
            r18 = {stroke: null, strokeWidth: 1.5, strokeLinecap: "round", d: "M8 4.6v4.1M8 11.55v.1"};
            r18.stroke = r13;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r17[1] = r18;
            r6.children = r17;
            r5 = Reflect.apply(r16, r1, [r15, r6]);
          case 908:
            r0 = 9;
            r4[r0] = r14;
            r0 = 10;
            r4[r0] = r13;
            r0 = 11;
            r4[r0] = r5;
            r7 = r5;
          case 932:
            r5 = r4[12];
            if (!(r5 === r14)) { block = 957; continue; }
            r5 = r4[13];
            if (!(r5 === r13)) { block = 957; continue; }
            r6 = r4[14];
            block = 1115; continue;
          case 957:
            r15 = "phase";
            r5 = null;
            if (!(r14 === r15)) { block = 1091; continue; }
            r19 = r12[2];
            r17 = r19.jsxs;
            r16 = r19.Fragment;
            r15 = {children: null};
            r21 = r19.jsx;
            r18 = r3[5];
            r18 = Reflect.apply(r11, r1, [r18]);
            r20 = r18.Path;
            r18 = {stroke: null, strokeWidth: 1.3, strokeLinecap: "round", d: "M3 4.2h6M3 8h6M3 11.8h6"};
            r18.stroke = r13;
            r20 = Reflect.apply(r21, r1, [r20, r18]);
            r18 = [];
            r18[0] = r20;
            r21 = r19.jsx;
            r19 = r3[5];
            r19 = Reflect.apply(r11, r1, [r19]);
            r20 = r19.Circle;
            r19 = {cx: 12.2, cy: 8, r: 1.7, fill: null};
            r19.fill = r13;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r18[1] = r19;
            r15.children = r18;
            r5 = Reflect.apply(r17, r1, [r16, r15]);
          case 1091:
            r0 = 12;
            r4[r0] = r14;
            r0 = 13;
            r4[r0] = r13;
            r0 = 14;
            r4[r0] = r5;
            r6 = r5;
          case 1115:
            r5 = r4[15];
            if (!(r5 === r14)) { block = 1140; continue; }
            r5 = r4[16];
            if (!(r5 === r13)) { block = 1140; continue; }
            r5 = r4[17];
            block = 1294; continue;
          case 1140:
            r15 = "max-tokens";
            r2 = null;
            if (!(r14 === r15)) { block = 1270; continue; }
            r19 = r12[2];
            r17 = r19.jsxs;
            r16 = r19.Fragment;
            r15 = {children: null};
            r21 = r19.jsx;
            r18 = r3[5];
            r18 = Reflect.apply(r11, r1, [r18]);
            r20 = r18.Path;
            r18 = {stroke: null, strokeWidth: 1.3, strokeLinecap: "round", d: "M3.1 10.6a5.2 5.2 0 1 1 9.8 0"};
            r18.stroke = r13;
            r20 = Reflect.apply(r21, r1, [r20, r18]);
            r18 = [];
            r18[0] = r20;
            r21 = r19.jsx;
            r19 = r3[5];
            r19 = Reflect.apply(r11, r1, [r19]);
            r20 = r19.Path;
            r19 = {stroke: null, strokeWidth: 1.3, strokeLinecap: "round", d: "m8 8 2.25-2.25M3.1 12.3h9.8"};
            r19.stroke = r13;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r18[1] = r19;
            r15.children = r18;
            r2 = Reflect.apply(r17, r1, [r16, r15]);
          case 1270:
            r0 = 15;
            r4[r0] = r14;
            r0 = 16;
            r4[r0] = r13;
            r0 = 17;
            r4[r0] = r2;
            r5 = r2;
          case 1294:
            r2 = r4[18];
            if (!(r2 === r10)) { block = 1351; continue; }
            r2 = r4[19];
            if (!(r2 === r9)) { block = 1351; continue; }
            r2 = r4[20];
            if (!(r2 === r8)) { block = 1351; continue; }
            r2 = r4[21];
            if (!(r2 === r7)) { block = 1351; continue; }
            r2 = r4[22];
            if (!(r2 === r6)) { block = 1351; continue; }
            r2 = r4[23];
            if (!(r2 === r5)) { block = 1351; continue; }
            r2 = r4[24];
            block = 1475; continue;
          case 1351:
            r12 = r12[2];
            r12 = r12.jsxs;
            r3 = r3[5];
            r3 = Reflect.apply(r11, r1, [r3]);
            r11 = r3.Svg;
            r3 = {width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", children: null};
            r13 = [];
            r13[0] = r10;
            r13[1] = r9;
            r13[2] = r8;
            r13[3] = r7;
            r13[4] = r6;
            r13[5] = r5;
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 18;
            r4[r0] = r10;
            r0 = 19;
            r4[r0] = r9;
            r0 = 20;
            r4[r0] = r8;
            r0 = 21;
            r4[r0] = r7;
            r0 = 22;
            r4[r0] = r6;
            r0 = 23;
            r4[r0] = r5;
            r0 = 24;
            r4[r0] = r3;
            r2 = r3;
          case 1475:
            return r2;
        }
      }
    }, env);
  }

  return make1079(void 0);
};

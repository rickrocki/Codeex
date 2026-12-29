// Metro 2245 · OnboardingFeatureIcon
module.exports = function(H) {
  // F2246
  function make2246(env) {
    return H.capture(function module2245(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15794(scope);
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
      scope[4] = "M7 14.6L6.2 17.6L10.2 14.6";
      scope[5] = "M10 3.4C6.8 3.4 5 5.9 5 8.8V12L3.8 14H16.2L15 12V8.8C15 5.9 13.2 3.4 10 3.4Z";
      scope[6] = "M8.1 15.6A1.95 1.95 0 0 0 11.9 15.6";
      const value8 = {x: 2.6, y: 4.2, width: 14.8, height: 9.6, rx: 2.4};
      scope[7] = value8;
      scope[8] = "M10 13.8V16.4M6.6 16.6H13.4";
      return void 0;
    }, env);
  }

  // F15794 · OnboardingFeatureIcon
  function make15794(env) {
    return H.capture(function OnboardingFeatureIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[5];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 14;
            r4 = Reflect.apply(r2, r1, [r0]);
            r9 = r5.kind;
            r2 = r5.size;
            r10 = r5.color;
            r8 = 16;
            if (r2 === r1) { block = 63; continue; }
            r8 = r2;
          case 63:
            r2 = r4[0];
            if (!(r2 === r10)) { block = 88; continue; }
            r2 = r4[1];
            if (!(r2 === r9)) { block = 88; continue; }
            r7 = r4[2];
            block = 236; continue;
          case 88:
            r5 = "stream";
            r2 = null;
            if (!(r9 === r5)) { block = 213; continue; }
            r14 = r3[3];
            r11 = r14.jsxs;
            r6 = r14.Fragment;
            r5 = {children: null};
            r16 = r14.jsx;
            r13 = r3[2];
            r15 = r13.Rect;
            r12 = {x: 3, y: 3.6, width: 14, height: 11, rx: 3.4, stroke: null, strokeWidth: 1.5};
            r12.stroke = r10;
            r15 = Reflect.apply(r16, r1, [r15, r12]);
            r12 = [];
            r12[0] = r15;
            r15 = r14.jsx;
            r14 = r13.Path;
            r13 = {d: null, stroke: null, strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round"};
            r16 = r3[4];
            r13.d = r16;
            r13.stroke = r10;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r12[1] = r13;
            r5.children = r12;
            r2 = Reflect.apply(r11, r1, [r6, r5]);
          case 213:
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r9;
            r0 = 2;
            r4[r0] = r2;
            r7 = r2;
          case 236:
            r2 = r4[3];
            if (!(r2 === r10)) { block = 261; continue; }
            r2 = r4[4];
            if (!(r2 === r9)) { block = 261; continue; }
            r6 = r4[5];
            block = 422; continue;
          case 261:
            r5 = "notify";
            r2 = null;
            if (!(r9 === r5)) { block = 398; continue; }
            r15 = r3[3];
            r12 = r15.jsxs;
            r11 = r15.Fragment;
            r5 = {children: null};
            r17 = r15.jsx;
            r14 = r3[2];
            r16 = r14.Path;
            r13 = {d: null, stroke: null, strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round"};
            r18 = r3[5];
            r13.d = r18;
            r13.stroke = r10;
            r16 = Reflect.apply(r17, r1, [r16, r13]);
            r13 = [];
            r13[0] = r16;
            r16 = r15.jsx;
            r15 = r14.Path;
            r14 = {d: null, stroke: null, strokeWidth: 1.5, strokeLinecap: "round"};
            r17 = r3[6];
            r14.d = r17;
            r14.stroke = r10;
            r14 = Reflect.apply(r16, r1, [r15, r14]);
            r13[1] = r14;
            r5.children = r13;
            r2 = Reflect.apply(r12, r1, [r11, r5]);
          case 398:
            r0 = 3;
            r4[r0] = r10;
            r0 = 4;
            r4[r0] = r9;
            r0 = 5;
            r4[r0] = r2;
            r6 = r2;
          case 422:
            r2 = r4[6];
            if (!(r2 === r10)) { block = 447; continue; }
            r2 = r4[7];
            if (!(r2 === r9)) { block = 447; continue; }
            r5 = r4[8];
            block = 649; continue;
          case 447:
            r11 = "local";
            r2 = null;
            if (!(r9 === r11)) { block = 625; continue; }
            r16 = r3[3];
            r13 = r16.jsxs;
            r12 = r16.Fragment;
            r11 = {children: null};
            r18 = r16.jsx;
            r15 = r3[2];
            r17 = r15.Rect;
            r14 = {x: null, y: null, width: null, height: null, rx: null, stroke: null, strokeWidth: 1.5};
            r19 = r3[7];
            r20 = r19.x;
            r14.x = r20;
            r20 = r19.y;
            r14.y = r20;
            r20 = r19.width;
            r14.width = r20;
            r20 = r19.height;
            r14.height = r20;
            r19 = r19.rx;
            r14.rx = r19;
            r14.stroke = r10;
            r17 = Reflect.apply(r18, r1, [r17, r14]);
            r14 = [];
            r14[0] = r17;
            r17 = r16.jsx;
            r16 = r15.Path;
            r15 = {d: null, stroke: null, strokeWidth: 1.5, strokeLinecap: "round"};
            r18 = r3[8];
            r15.d = r18;
            r15.stroke = r10;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r14[1] = r15;
            r11.children = r14;
            r2 = Reflect.apply(r13, r1, [r12, r11]);
          case 625:
            r0 = 6;
            r4[r0] = r10;
            r0 = 7;
            r4[r0] = r9;
            r0 = 8;
            r4[r0] = r2;
            r5 = r2;
          case 649:
            r2 = r4[9];
            if (!(r2 === r8)) { block = 687; continue; }
            r2 = r4[10];
            if (!(r2 === r7)) { block = 687; continue; }
            r2 = r4[11];
            if (!(r2 === r6)) { block = 687; continue; }
            r2 = r4[12];
            if (!(r2 === r5)) { block = 687; continue; }
            r2 = r4[13];
            block = 787; continue;
          case 687:
            r9 = r3[3];
            r10 = r9.jsxs;
            r3 = r3[2];
            r9 = r3.default;
            r3 = {width: null, height: null, viewBox: "0 0 20 20", fill: "none", children: null};
            r3.width = r8;
            r3.height = r8;
            r11 = [];
            r11[0] = r7;
            r11[1] = r6;
            r11[2] = r5;
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 9;
            r4[r0] = r8;
            r0 = 10;
            r4[r0] = r7;
            r0 = 11;
            r4[r0] = r6;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r3;
            r2 = r3;
          case 787:
            return r2;
        }
      }
    }, env);
  }

  return make2246(void 0);
};

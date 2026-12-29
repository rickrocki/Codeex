// Metro 1894 · ExtensionListSkeleton
module.exports = function(H) {
  // F1895
  function make1895(env) {
    return H.capture(function module1894(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13402(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      scope[3] = imported4;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value6 = {list: null, card: null, top: null, icon: null, lines: null, line: null, title: null, meta: null, desc: null, action: null};
      const value7 = {gap: 12};
      value6.list = value7;
      const value8 = {borderRadius: 14, borderCurve: "continuous", borderWidth: null, padding: 14, gap: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value8.borderWidth = get_hairlineWidth;
      value6.card = value8;
      const value9 = {flexDirection: "row", alignItems: "center", gap: 12};
      value6.top = value9;
      const value10 = {width: 40, height: 40, borderRadius: 10};
      value6.icon = value10;
      const value11 = {flex: 1, minWidth: 0, gap: 5};
      value6.lines = value11;
      const value12 = {borderRadius: 4};
      value6.line = value12;
      const value13 = {height: 14, width: "60%"};
      value6.title = value13;
      const value14 = {height: 11, width: "85%"};
      value6.meta = value14;
      const value15 = {height: 12, width: "90%"};
      value6.desc = value15;
      const value16 = {width: 84, height: 30, borderRadius: 999, borderWidth: 1};
      value6.action = value16;
      const value17 = Reflect.apply(get_create, get_StyleSheet, [value6]);
      scope[4] = value17;
      return void 0;
    }, env);
  }

  // F13402 · ExtensionListSkeleton
  function make13402(env) {
    return H.capture(function ExtensionListSkeleton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = H.scope(env);
            r6 = r9[0];
            r2 = r9[1];
            r4 = r2[4];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = arg1;
            r5 = r5.count;
            r2 = r2[5];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r6 = r2.colors;
            r3[0] = r6;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 98; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 98; continue; }
            r2 = r4[2];
            block = 251; continue;
          case 98:
            r7 = r4[3];
            if (!(r7 === r6)) { block = 112; continue; }
            r12 = r4[4];
            block = 134; continue;
          case 112:
            r3 = make24375(r3);
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r3;
            r12 = r3;
          case 134:
            r3 = r9[3];
            r8 = r3.jsx;
            r3 = r9[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[4];
            r9 = r9.list;
            r3.style = r9;
            r13 = globalThis;
            r11 = H.globalValue("Array");
            r10 = r11.from;
            r9 = {length: null};
            r14 = H.globalValue("Math");
            r13 = r14.max;
            r0 = 0;
            r13 = Reflect.apply(r13, r14, [r0, r5]);
            r9.length = r13;
            r9 = Reflect.apply(r10, r11, [r9, r12]);
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 251:
            return r2;
        }
      }
    }, env);
  }

  // F24375 · t2
  function make24375(env) {
    return H.capture(function t2(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[3];
      const get_jsxs = value.jsxs;
      const value2 = get_p[2];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[4];
      const get_card = value4.card;
      const value5 = [];
      value5[0] = get_card;
      const value6 = {backgroundColor: null, borderColor: null};
      const value7 = env[0];
      const get_cardBg = value7.cardBg;
      value6.backgroundColor = get_cardBg;
      const get_border = value7.border;
      value6.borderColor = get_border;
      value5[1] = value6;
      value3.style = value5;
      const get_jsxs2 = value.jsxs;
      const get_View2 = value2.View;
      const value8 = {style: null, children: null};
      const get_top = value4.top;
      value8.style = get_top;
      const get_jsx = value.jsx;
      const get_View3 = value2.View;
      const value9 = {style: null};
      const get_icon = value4.icon;
      const value10 = [];
      value10[0] = get_icon;
      const value11 = {backgroundColor: null};
      const get_surface = value7.surface;
      value11.backgroundColor = get_surface;
      value10[1] = value11;
      value9.style = value10;
      const value12 = get_jsx(get_View3, value9);
      const value13 = [];
      value13[0] = value12;
      const get_jsxs3 = value.jsxs;
      const get_View4 = value2.View;
      const value14 = {style: null, children: null};
      const get_lines = value4.lines;
      value14.style = get_lines;
      const get_jsx2 = value.jsx;
      const get_View5 = value2.View;
      const value15 = {style: null};
      const get_line = value4.line;
      const value16 = [];
      value16[0] = get_line;
      const get_title = value4.title;
      value16[1] = get_title;
      const value17 = {backgroundColor: null};
      const get_surface2 = value7.surface;
      value17.backgroundColor = get_surface2;
      value16[2] = value17;
      value15.style = value16;
      const value18 = get_jsx2(get_View5, value15);
      const value19 = [];
      value19[0] = value18;
      const get_jsx3 = value.jsx;
      const get_View6 = value2.View;
      const value20 = {style: null};
      const get_line2 = value4.line;
      const value21 = [];
      value21[0] = get_line2;
      const get_meta = value4.meta;
      value21[1] = get_meta;
      const value22 = {backgroundColor: null};
      const get_surface3 = value7.surface;
      value22.backgroundColor = get_surface3;
      value21[2] = value22;
      value20.style = value21;
      const value23 = get_jsx3(get_View6, value20);
      value19[1] = value23;
      value14.children = value19;
      const value24 = get_jsxs3(get_View4, value14);
      value13[1] = value24;
      const get_jsx4 = value.jsx;
      const get_View7 = value2.View;
      const value25 = {style: null};
      const get_action = value4.action;
      const value26 = [];
      value26[0] = get_action;
      const value27 = {backgroundColor: null, borderColor: null};
      const get_surface4 = value7.surface;
      value27.backgroundColor = get_surface4;
      const get_border2 = value7.border;
      value27.borderColor = get_border2;
      value26[1] = value27;
      value25.style = value26;
      const value28 = get_jsx4(get_View7, value25);
      value13[2] = value28;
      value8.children = value13;
      const value29 = get_jsxs2(get_View2, value8);
      const value30 = [];
      value30[0] = value29;
      const get_jsx5 = value.jsx;
      const get_View8 = value2.View;
      const value31 = {style: null};
      const get_line3 = value4.line;
      const value32 = [];
      value32[0] = get_line3;
      const get_desc = value4.desc;
      value32[1] = get_desc;
      const value33 = {backgroundColor: null};
      const get_surface5 = value7.surface;
      value33.backgroundColor = get_surface5;
      value32[2] = value33;
      value31.style = value32;
      const value34 = get_jsx5(get_View8, value31);
      value30[1] = value34;
      value3.children = value30;
      return get_jsxs(get_View, value3, arg2);
    }, env);
  }

  return make1895(void 0);
};

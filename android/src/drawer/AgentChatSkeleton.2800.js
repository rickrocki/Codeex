// Metro 2800 · AgentChatSkeleton
module.exports = function(H) {
  // F2801
  function make2801(env) {
    return H.capture(function module2800(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AgentChatSkeleton = make18354(scope);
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
      const value6 = [0.62, 0.48, 0.72, 0.4, 0.55];
      scope[4] = value6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value7 = {root: null, row: null, title: null, preview: null};
      const value8 = {flex: 1, paddingHorizontal: 22, paddingTop: 8};
      value7.root = value8;
      const value9 = {height: 56, justifyContent: "center", gap: 8};
      value7.row = value9;
      const value10 = {height: 12, borderRadius: 6};
      value7.title = value10;
      const value11 = {height: 9, borderRadius: 5, opacity: 0.7};
      value7.preview = value11;
      const value12 = Reflect.apply(get_create, get_StyleSheet, [value7]);
      scope[5] = value12;
      return void 0;
    }, env);
  }

  // F18354 · AgentChatSkeleton
  function make18354(env) {
    return H.capture(function AgentChatSkeleton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r2 = H.scope(env);
            r5 = arg1;
            r4 = r9[0];
            r3 = r9[1];
            r3 = r3[4];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.c;
            r0 = 5;
            r4 = Reflect.apply(r3, r1, [r0]);
            r3 = r5.colors;
            r2[0] = r3;
            r6 = r5.label;
            r5 = r4[0];
            if (!(r5 === r3)) { block = 69; continue; }
            r5 = r4[1];
            block = 104; continue;
          case 69:
            r8 = r9[4];
            r7 = r8.map;
            r2 = make29096(r2);
            r2 = Reflect.apply(r7, r8, [r2]);
            r0 = 0;
            r4[r0] = r3;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 104:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 126; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 126; continue; }
            r2 = r4[4];
            block = 206; continue;
          case 126:
            r3 = r9[3];
            r8 = r3.jsx;
            r3 = r9[2];
            r7 = r3.View;
            r3 = {style: null, accessibilityLabel: null, children: null};
            r9 = r9[5];
            r9 = r9.root;
            r3.style = r9;
            r3.accessibilityLabel = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 206:
            return r2;
        }
      }
    }, env);
  }

  // F29096
  function make29096(env) {
    return H.capture(function fn29096(arg1) {
      const get_p = env.p;
      const value = get_p[3];
      const get_jsxs = value.jsxs;
      const value2 = get_p[2];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[5];
      const get_row = value4.row;
      value3.style = get_row;
      const get_jsx = value.jsx;
      const get_View2 = value2.View;
      const value5 = {style: null};
      const get_title = value4.title;
      const value6 = [];
      value6[0] = get_title;
      const value7 = {backgroundColor: null, width: null};
      const value8 = env[0];
      const get_border = value8.border;
      value7.backgroundColor = get_border;
      const value9 = arg1 * 100;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value10 = Reflect.apply(get_concat, "", [value9, "%"]);
      value7.width = value10;
      value6[1] = value7;
      value5.style = value6;
      const value11 = get_jsx(get_View2, value5);
      const value12 = [];
      value12[0] = value11;
      const get_jsx2 = value.jsx;
      const get_View3 = value2.View;
      const value13 = {style: null};
      const get_preview = value4.preview;
      const value14 = [];
      value14[0] = get_preview;
      const value15 = {backgroundColor: null, width: null};
      const get_border2 = value8.border;
      value15.backgroundColor = get_border2;
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const get_2 = 0.2;
      const value16 = arg1 + get_2;
      const get_9 = 0.9;
      const value17 = Reflect.apply(get_min, global_Math, [get_9, value16]);
      const value18 = value17 * 100;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value19 = Reflect.apply(get_concat2, "", [value18, "%"]);
      value15.width = value19;
      value14[1] = value15;
      value13.style = value14;
      const value20 = get_jsx2(get_View3, value13);
      value12[1] = value20;
      value3.children = value12;
      return get_jsxs(get_View, value3, arg1);
    }, env);
  }

  return make2801(void 0);
};

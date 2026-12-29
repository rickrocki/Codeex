// Metro 2268 · RowTextCell
module.exports = function(H) {
  // F2269
  function make2269(env) {
    return H.capture(function module2268(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15954(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[2] = value7;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[3] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {cell: null};
      const value10 = {flex: 1, minWidth: 0};
      value9.cell = value10;
      const value11 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[4] = value11;
      return void 0;
    }, env);
  }

  // F15954 · RowTextCell
  function make15954(env) {
    return H.capture(function RowTextCell(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r9 = arg1;
            r5 = r4[0];
            r3 = r4[1];
            r3 = r3[5];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 8;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = r5[0];
            if (!(r3 === r9)) { block = 56; continue; }
            r7 = r5[1];
            r8 = r5[2];
            block = 109; continue;
          case 56:
            r6 = r9.style;
            r13 = {};
            r2 = null;
            r11 = Object.setPrototypeOf({style: 0}, r2);
            r12 = r9;
            r3 = H.spread(r13, r12, r11);
            r0 = 0;
            r5[r0] = r9;
            r0 = 1;
            r5[r0] = r3;
            r0 = 2;
            r5[r0] = r6;
            r8 = r6;
            r7 = r3;
          case 109:
            r3 = r5[3];
            if (!(r3 === r8)) { block = 123; continue; }
            r6 = r5[4];
            block = 162; continue;
          case 123:
            r3 = r4[4];
            r9 = r3.cell;
            r3 = [];
            r3[0] = r9;
            r3[1] = r8;
            r0 = 3;
            r5[r0] = r8;
            r0 = 4;
            r5[r0] = r3;
            r6 = r3;
          case 162:
            r3 = r5[5];
            if (!(r3 === r7)) { block = 184; continue; }
            r3 = r5[6];
            if (!(r3 === r6)) { block = 184; continue; }
            r3 = r5[7];
            block = 250; continue;
          case 184:
            r8 = r4[3];
            r9 = r8.jsx;
            r4 = r4[2];
            r8 = r4.default;
            r4 = {};
            r13 = r4;
            r12 = r7;
            r10 = H.spread(r13, r12);
            H.own(r4, "style", r6);
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 5;
            r5[r0] = r7;
            r0 = 6;
            r5[r0] = r6;
            r0 = 7;
            r5[r0] = r4;
            r3 = r4;
          case 250:
            return r3;
        }
      }
    }, env);
  }

  return make2269(void 0);
};

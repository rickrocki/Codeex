// Metro 2076 · LocalAgentAvatar
module.exports = function(H) {
  // F2077
  function make2077(env) {
    return H.capture(function module2076(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LocalAgentAvatar = make14611(scope);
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
      const value6 = {centered: null};
      const value7 = {alignItems: "center", justifyContent: "center"};
      value6.centered = value7;
      const value8 = Reflect.apply(get_create, get_StyleSheet, [value6]);
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F14611 · LocalAgentAvatar
  function make14611(env) {
    return H.capture(function LocalAgentAvatar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r8 = r3[0];
            r2 = r3[1];
            r4 = r2[4];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 13;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r5.size;
            r5 = r5.round;
            r9 = false;
            if (r5 === r1) { block = 57; continue; }
            r9 = r5;
          case 57:
            r5 = r4[0];
            if (!(r5 === r9)) { block = 79; continue; }
            r5 = r4[1];
            if (!(r5 === r7)) { block = 79; continue; }
            r6 = r4[2];
            block = 152; continue;
          case 79:
            if (r9) { block = 104; continue; }
            r5 = r2[5];
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.brandLogoRadius;
            r5 = Reflect.apply(r5, r1, [r7]);
            block = 129; continue;
          case 104:
            r10 = globalThis;
            r11 = H.globalValue("Math");
            r10 = r11.round;
            r0 = 2;
            r0 = r7 / r0;
            r5 = Reflect.apply(r10, r11, [r0]);
          case 129:
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r7;
            r0 = 2;
            r4[r0] = r5;
            r6 = r5;
          case 152:
            r5 = r4[3];
            if (!(r5 === r7)) { block = 174; continue; }
            r5 = r4[4];
            if (!(r5 === r6)) { block = 174; continue; }
            r9 = r4[5];
            block = 220; continue;
          case 174:
            r5 = {width: null, height: null, borderRadius: null, overflow: "hidden"};
            r5.width = r7;
            r5.height = r7;
            r5.borderRadius = r6;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r5;
            r9 = r5;
          case 220:
            r5 = r4[6];
            if (!(r5 === r9)) { block = 234; continue; }
            r6 = r4[7];
            block = 273; continue;
          case 234:
            r5 = [];
            r5[0] = r9;
            r10 = r3[4];
            r10 = r10.centered;
            r5[1] = r10;
            r0 = 6;
            r4[r0] = r9;
            r0 = 7;
            r4[r0] = r5;
            r6 = r5;
          case 273:
            r5 = r4[8];
            if (!(r5 === r7)) { block = 287; continue; }
            r5 = r4[9];
            block = 344; continue;
          case 287:
            r9 = r3[3];
            r9 = r9.jsx;
            r2 = r2[5];
            r2 = Reflect.apply(r8, r1, [r2]);
            r8 = r2.BrandLogo;
            r2 = {size: null};
            r2.size = r7;
            r2 = Reflect.apply(r9, r1, [r8, r2]);
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 344:
            r2 = r4[10];
            if (!(r2 === r6)) { block = 366; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 366; continue; }
            r2 = r4[12];
            block = 428; continue;
          case 366:
            r7 = r3[3];
            r8 = r7.jsx;
            r3 = r3[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 428:
            return r2;
        }
      }
    }, env);
  }

  return make2077(void 0);
};

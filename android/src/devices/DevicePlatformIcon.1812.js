// Metro 1812 · DevicePlatformIcon
module.exports = function(H) {
  // F1813
  function make1813(env) {
    return H.capture(function module1812(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DevicePlatformIcon = make12622(scope);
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

  // F12622 · DevicePlatformIcon
  function make12622(env) {
    return H.capture(function DevicePlatformIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r5 = arg1;
            r7 = r8[0];
            r3 = r8[1];
            r2 = r3[3];
            r1 = void 0;
            r2 = Reflect.apply(r7, r1, [r2]);
            r2 = r2.c;
            r0 = 12;
            r4 = Reflect.apply(r2, r1, [r0]);
            r9 = r5.kind;
            r2 = r5.size;
            r6 = r5.color;
            r5 = 16;
            if (r2 === r1) { block = 63; continue; }
            r5 = r2;
          case 63:
            r2 = "apple";
            if (r2 === r9) { block = 371; continue; }
            r2 = "windows";
            if (r2 === r9) { block = 279; continue; }
            r2 = "linux";
            if (r2 === r9) { block = 187; continue; }
            r2 = r4[9];
            if (!(r2 === r6)) { block = 117; continue; }
            r2 = r4[10];
            if (!(r2 === r5)) { block = 117; continue; }
            r2 = r4[11];
            block = 185; continue;
          case 117:
            r9 = r8[2];
            r11 = r9.jsx;
            r9 = r3[4];
            r9 = Reflect.apply(r7, r1, [r9]);
            r10 = r9.IconDeviceGeneric16;
            r9 = {size: null, color: null};
            r9.size = r5;
            r9.color = r6;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r0 = 9;
            r4[r0] = r6;
            r0 = 10;
            r4[r0] = r5;
            r0 = 11;
            r4[r0] = r9;
            r2 = r9;
          case 185:
            return r2;
          case 187:
            r2 = r4[6];
            if (!(r2 === r6)) { block = 209; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 209; continue; }
            r2 = r4[8];
            block = 277; continue;
          case 209:
            r9 = r8[2];
            r11 = r9.jsx;
            r9 = r3[4];
            r9 = Reflect.apply(r7, r1, [r9]);
            r10 = r9.IconLinux16;
            r9 = {size: null, color: null};
            r9.size = r5;
            r9.color = r6;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r9;
            r2 = r9;
          case 277:
            return r2;
          case 279:
            r2 = r4[3];
            if (!(r2 === r6)) { block = 301; continue; }
            r2 = r4[4];
            if (!(r2 === r5)) { block = 301; continue; }
            r2 = r4[5];
            block = 369; continue;
          case 301:
            r9 = r8[2];
            r11 = r9.jsx;
            r9 = r3[4];
            r9 = Reflect.apply(r7, r1, [r9]);
            r10 = r9.IconWindows16;
            r9 = {size: null, color: null};
            r9.size = r5;
            r9.color = r6;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r9;
            r2 = r9;
          case 369:
            return r2;
          case 371:
            r2 = r4[0];
            if (!(r2 === r6)) { block = 393; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 393; continue; }
            r2 = r4[2];
            block = 460; continue;
          case 393:
            r8 = r8[2];
            r8 = r8.jsx;
            r3 = r3[4];
            r3 = Reflect.apply(r7, r1, [r3]);
            r7 = r3.IconApple16;
            r3 = {size: null, color: null};
            r3.size = r5;
            r3.color = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 460:
            return r2;
        }
      }
    }, env);
  }

  return make1813(void 0);
};

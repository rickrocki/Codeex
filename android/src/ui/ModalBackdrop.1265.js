// Metro 1265 · ModalBackdrop
module.exports = function(H) {
  // F1266
  function make1266(env) {
    return H.capture(function module1265(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ModalBackdrop = make9762(scope);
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
      return void 0;
    }, env);
  }

  // F9762 · ModalBackdrop
  function make9762(env) {
    return H.capture(function ModalBackdrop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r9 = r3[0];
            r5 = r3[1];
            r4 = r5[4];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.c;
            r0 = 8;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r2.onDismiss;
            r8 = r2.dismissible;
            r10 = r2.dim;
            r7 = r2.accessibilityLabel;
            r2 = true;
            if (r8 === r1) { block = 70; continue; }
            r2 = r8;
          case 70:
            r8 = "dim";
            if (r10 === r1) { block = 81; continue; }
            r8 = r10;
          case 81:
            r5 = r5[5];
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.overlay;
            r8 = r5[r8];
            if (r2) { block = 206; continue; }
            r2 = r4[0];
            if (!(r2 === r8)) { block = 117; continue; }
            r2 = r4[1];
            block = 204; continue;
          case 117:
            r5 = r3[3];
            r10 = r5.jsx;
            r11 = r3[2];
            r9 = r11.View;
            r5 = {style: null, pointerEvents: "auto"};
            r11 = r11.StyleSheet;
            r12 = r11.absoluteFill;
            r11 = [];
            r11[0] = r12;
            r12 = {backgroundColor: null};
            r12.backgroundColor = r8;
            r11[1] = r12;
            r5.style = r11;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r5;
            r2 = r5;
          case 204:
            return r2;
          case 206:
            r2 = r4[2];
            if (!(r2 === r8)) { block = 220; continue; }
            r5 = r4[3];
            block = 274; continue;
          case 220:
            r2 = r3[2];
            r2 = r2.StyleSheet;
            r9 = r2.absoluteFill;
            r2 = [];
            r2[0] = r9;
            r9 = {backgroundColor: null};
            r9.backgroundColor = r8;
            r2[1] = r9;
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r2;
            r5 = r2;
          case 274:
            r2 = r4[4];
            if (!(r2 === r7)) { block = 304; continue; }
            r2 = r4[5];
            if (!(r2 === r6)) { block = 304; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 304; continue; }
            r2 = r4[7];
            block = 381; continue;
          case 304:
            r8 = r3[3];
            r9 = r8.jsx;
            r3 = r3[2];
            r8 = r3.Pressable;
            r3 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null};
            r3.style = r5;
            r3.onPress = r6;
            r3.accessibilityLabel = r7;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 4;
            r4[r0] = r7;
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 381:
            return r2;
        }
      }
    }, env);
  }

  return make1266(void 0);
};

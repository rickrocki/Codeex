// Metro 1212 · StartupDeviceNotice
module.exports = function(H) {
  // F1213
  function make1213(env) {
    return H.capture(function module1212(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make9265(scope);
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
      const value6 = {container: null};
      const value7 = {position: "absolute", left: 0, right: 0, top: 0, zIndex: 9999, paddingHorizontal: 12, paddingBottom: 10};
      value6.container = value7;
      const value8 = Reflect.apply(get_create, get_StyleSheet, [value6]);
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F9265 · StartupDeviceNotice
  function make9265(env) {
    return H.capture(function StartupDeviceNotice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r12 = r4[0];
            r3 = r4[1];
            r5 = r3[4];
            r2 = void 0;
            r5 = Reflect.apply(r12, r2, [r5]);
            r5 = r5.c;
            r1 = 16;
            r5 = Reflect.apply(r5, r2, [r1]);
            r6 = arg1;
            r11 = r6.onRetry;
            r6 = r3[5];
            r6 = Reflect.apply(r12, r2, [r6]);
            r6 = r6.useT;
            r13 = Reflect.apply(r6, r2, []);
            r6 = r3[6];
            r6 = Reflect.apply(r12, r2, [r6]);
            r6 = r6.useSafeAreaInsets;
            r6 = Reflect.apply(r6, r2, []);
            r7 = r3[7];
            r7 = Reflect.apply(r12, r2, [r7]);
            r7 = r7.getTopBarInset;
            r6 = r6.top;
            r6 = Reflect.apply(r7, r2, [r6]);
            r1 = 14;
            r8 = r6 + r1;
            r6 = r5[0];
            if (!(r6 === r8)) { block = 127; continue; }
            r7 = r5[1];
            block = 175; continue;
          case 127:
            r6 = r4[4];
            r9 = r6.container;
            r6 = [];
            r6[0] = r9;
            r9 = {paddingTop: null};
            r9.paddingTop = r8;
            r6[1] = r9;
            r0 = 0;
            r5[r0] = r8;
            r0 = 1;
            r5[r0] = r6;
            r7 = r6;
          case 175:
            r6 = r5[2];
            if (!(r6 === r13)) { block = 189; continue; }
            r10 = r5[3];
            block = 215; continue;
          case 189:
            r6 = "devices.load.failed";
            r6 = Reflect.apply(r13, r2, [r6]);
            r0 = 2;
            r5[r0] = r13;
            r0 = 3;
            r5[r0] = r6;
            r10 = r6;
          case 215:
            r6 = r5[4];
            if (!(r6 === r13)) { block = 229; continue; }
            r9 = r5[5];
            block = 255; continue;
          case 229:
            r6 = "devices.load.hint";
            r6 = Reflect.apply(r13, r2, [r6]);
            r0 = 4;
            r5[r0] = r13;
            r0 = 5;
            r5[r0] = r6;
            r9 = r6;
          case 255:
            r6 = r5[6];
            if (!(r6 === r13)) { block = 269; continue; }
            r8 = r5[7];
            block = 295; continue;
          case 269:
            r6 = "common.retry";
            r6 = Reflect.apply(r13, r2, [r6]);
            r0 = 6;
            r5[r0] = r13;
            r0 = 7;
            r5[r0] = r6;
            r8 = r6;
          case 295:
            r6 = r5[8];
            if (!(r6 === r11)) { block = 333; continue; }
            r6 = r5[9];
            if (!(r6 === r10)) { block = 333; continue; }
            r6 = r5[10];
            if (!(r6 === r9)) { block = 333; continue; }
            r6 = r5[11];
            if (!(r6 === r8)) { block = 333; continue; }
            r6 = r5[12];
            block = 445; continue;
          case 333:
            r13 = r4[3];
            r13 = r13.jsx;
            r3 = r3[8];
            r3 = Reflect.apply(r12, r2, [r3]);
            r12 = r3.NoticeStack;
            r3 = {notices: null};
            r15 = {id: "startup-devices", level: "error", title: null, detail: null, actionLabel: null, onAction: null};
            r15.title = r10;
            r15.detail = r9;
            r15.actionLabel = r8;
            r15.onAction = r11;
            r14 = [];
            r14[0] = r15;
            r3.notices = r14;
            r3 = Reflect.apply(r13, r2, [r12, r3]);
            r0 = 8;
            r5[r0] = r11;
            r0 = 9;
            r5[r0] = r10;
            r0 = 10;
            r5[r0] = r9;
            r0 = 11;
            r5[r0] = r8;
            r0 = 12;
            r5[r0] = r3;
            r6 = r3;
          case 445:
            r3 = r5[13];
            if (!(r3 === r7)) { block = 467; continue; }
            r3 = r5[14];
            if (!(r3 === r6)) { block = 467; continue; }
            r3 = r5[15];
            block = 526; continue;
          case 467:
            r8 = r4[3];
            r9 = r8.jsx;
            r4 = r4[2];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r2, [r8, r4]);
            r0 = 13;
            r5[r0] = r7;
            r5[r1] = r6;
            r1 = 15;
            r5[r1] = r4;
            r3 = r4;
          case 526:
            return r3;
        }
      }
    }, env);
  }

  return make1213(void 0);
};

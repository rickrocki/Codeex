// Metro 2329 · StepDetailSheet
module.exports = function(H) {
  // F2330
  function make2330(env) {
    return H.capture(function module2329(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16265(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value7 = {scroll: null, content: null};
      const value8 = {flex: 1};
      value7.scroll = value8;
      const value9 = {paddingHorizontal: 8, paddingTop: 12, paddingBottom: 24};
      value7.content = value9;
      const value10 = Reflect.apply(get_create, get_StyleSheet, [value7]);
      scope[5] = value10;
      return void 0;
    }, env);
  }

  // F16265 · StepDetailSheet
  function make16265(env) {
    return H.capture(function StepDetailSheet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r11 = r4[0];
            r10 = r4[1];
            r3 = r10[4];
            r1 = void 0;
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.c;
            r0 = 8;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = r4[2];
            r8 = r3.useSyncExternalStore;
            r3 = r10[5];
            r3 = Reflect.apply(r11, r1, [r3]);
            r7 = r3.subscribeStepDetailSheet;
            r3 = r10[5];
            r3 = Reflect.apply(r11, r1, [r3]);
            r6 = r3.getStepDetailSheetTarget;
            r3 = r10[5];
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.getStepDetailSheetTarget;
            r6 = Reflect.apply(r8, r1, [r7, r6, r3]);
            r3 = r10[6];
            r3 = Reflect.apply(r11, r1, [r3]);
            r7 = r3.useHardwareBack;
            r3 = void 0;
            if (!r6) { block = 132; continue; }
            r8 = r10[5];
            r8 = Reflect.apply(r11, r1, [r8]);
            r3 = r8.closeStepDetailSheet;
          case 132:
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = null;
            r2 = r6 == r3;
            r7 = void 0;
            if (r2) { block = 153; continue; }
            r7 = r6.title;
          case 153:
            if (!(r7 == r3)) { block = 161; continue; }
            r7 = "";
          case 161:
            r2 = r6 !== r3;
            r8 = r5[0];
            if (!(r8 === r6)) { block = 179; continue; }
            r8 = r5[1];
            block = 278; continue;
          case 179:
            r3 = null;
            if (!r2) { block = 262; continue; }
            r9 = r4[4];
            r13 = r9.jsx;
            r9 = r10[7];
            r9 = Reflect.apply(r11, r1, [r9]);
            r12 = r9.StepDetailBody;
            r9 = {api: null, sessionId: null, step: null, address: null, startWithOriginal: true};
            r14 = r6.api;
            r9.api = r14;
            r14 = r6.sessionId;
            r9.sessionId = r14;
            r14 = r6.step;
            r9.step = r14;
            r14 = r6.subagentAddress;
            r9.address = r14;
            r3 = Reflect.apply(r13, r1, [r12, r9]);
          case 262:
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r3;
            r8 = r3;
          case 278:
            r3 = r5[2];
            if (!(r3 === r8)) { block = 292; continue; }
            r6 = r5[3];
            block = 371; continue;
          case 292:
            r3 = r4[4];
            r12 = r3.jsx;
            r3 = r4[3];
            r9 = r3.ScrollView;
            r3 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r13 = r4[5];
            r14 = r13.scroll;
            r3.style = r14;
            r13 = r13.content;
            r3.contentContainerStyle = r13;
            r3.children = r8;
            r3 = Reflect.apply(r12, r1, [r9, r3]);
            r0 = 2;
            r5[r0] = r8;
            r0 = 3;
            r5[r0] = r3;
            r6 = r3;
          case 371:
            r3 = r5[4];
            if (!(r3 === r2)) { block = 401; continue; }
            r3 = r5[5];
            if (!(r3 === r7)) { block = 401; continue; }
            r3 = r5[6];
            if (!(r3 === r6)) { block = 401; continue; }
            r3 = r5[7];
            block = 503; continue;
          case 401:
            r4 = r4[4];
            r9 = r4.jsx;
            r4 = r10[8];
            r4 = Reflect.apply(r11, r1, [r4]);
            r8 = r4.ShellOverlay;
            r4 = {visible: null, title: null, onBack: null, children: null};
            r4.visible = r2;
            r4.title = r7;
            r10 = r10[5];
            r10 = Reflect.apply(r11, r1, [r10]);
            r10 = r10.closeStepDetailSheet;
            r4.onBack = r10;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 4;
            r5[r0] = r2;
            r0 = 5;
            r5[r0] = r7;
            r0 = 6;
            r5[r0] = r6;
            r0 = 7;
            r5[r0] = r4;
            r3 = r4;
          case 503:
            return r3;
        }
      }
    }, env);
  }

  return make2330(void 0);
};

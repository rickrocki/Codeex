// Metro 283 · NativeSelectableText
module.exports = function(H) {
  // F284
  function make284(env) {
    return H.capture(function module283(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r7 = metroRequire;
            r4[0] = r7;
            r3 = exports;
            r6 = dependencies;
            r4[1] = r6;
            r2 = globalThis;
            r9 = H.globalValue("Object");
            r8 = r9.defineProperty;
            r5 = "__esModule";
            r2 = {value: true};
            r2 = Reflect.apply(r8, r9, [r3, r5, r2]);
            r0 = void 0;
            r3.NativeSelectableText = r0;
            r3.NativeText = r0;
            r3.NativeVirtualText = r0;
            r2 = r6[0];
            r8 = Reflect.apply(r7, r0, [r2]);
            r5 = r8.default;
            r2 = r6[1];
            r2 = Reflect.apply(r7, r0, [r2]);
            r8 = Reflect.apply(r5, r8, [r2]);
            r2 = r6[0];
            r9 = Reflect.apply(r7, r0, [r2]);
            r5 = r9.default;
            r2 = r6[2];
            r2 = Reflect.apply(r7, r0, [r2]);
            r5 = Reflect.apply(r5, r9, [r2]);
            r2 = {validAttributes: null, directEventTypes: null, uiViewClassName: "RCTText"};
            r9 = {isHighlighted: true, isPressable: true, numberOfLines: true, ellipsizeMode: true, allowFontScaling: true, dynamicTypeRamp: true, maxFontSizeMultiplier: true, disabled: true, selectable: true, selectionColor: true, adjustsFontSizeToFit: true, minimumFontScale: true, textBreakStrategy: true, onTextLayout: true, dataDetectorType: true, android_hyphenationFrequency: true, lineBreak: true, wordBreak: true, lineBreakStrategyIOS: true};
            r2.validAttributes = r9;
            r9 = {topTextLayout: null};
            r10 = {registrationName: "onTextLayout"};
            r9.topTextLayout = r10;
            r2.directEventTypes = r9;
            r4[2] = r2;
            r2 = {validAttributes: null, uiViewClassName: "RCTVirtualText"};
            r9 = {isHighlighted: true, isPressable: true, maxFontSizeMultiplier: true};
            r2.validAttributes = r9;
            r4[3] = r2;
            r10 = r5.default;
            r9 = "RCTText";
            r2 = make4730(r4);
            r2 = Reflect.apply(r10, r0, [r9, r2]);
            r3.NativeText = r2;
            r9 = global;
            r9 = r9.RN$Bridgeless;
            r1 = true;
            if (r9 === r1) { block = 273; continue; }
            r10 = r8.default;
            r9 = r10.hasViewManagerConfig;
            r8 = "RCTVirtualText";
            r9 = Reflect.apply(r9, r10, [r8]);
            r8 = r2;
            if (!r9) { block = 293; continue; }
          case 273:
            r11 = r5.default;
            r10 = "RCTVirtualText";
            r9 = make4731(r4);
            r8 = Reflect.apply(r11, r0, [r10, r9]);
          case 293:
            r3.NativeVirtualText = r8;
            r6 = r6[4];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.enablePreparedTextLayout;
            r6 = Reflect.apply(r6, r0, []);
            if (!r6) { block = 341; continue; }
            r6 = r5.default;
            r5 = "RCTSelectableText";
            r4 = make4732(r4);
            r2 = Reflect.apply(r6, r0, [r5, r4]);
          case 341:
            r3.NativeSelectableText = r2;
            return r0;
        }
      }
    }, env);
  }

  // F4730
  function make4730(env) {
    return H.capture(function fn4730() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_createViewConfig = value4.createViewConfig;
      const value5 = env[2];
      return get_createViewConfig(value5);
    }, env);
  }

  // F4731
  function make4731(env) {
    return H.capture(function fn4731() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_createViewConfig = value4.createViewConfig;
      const value5 = env[3];
      return get_createViewConfig(value5);
    }, env);
  }

  // F4732
  function make4732(env) {
    return H.capture(function fn4732() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_createViewConfig = value4.createViewConfig;
      const value5 = {};
      const value6 = env[2];
      H.spread(value5, value6);
      H.own(value5, "uiViewClassName", "RCTSelectableText");
      return get_createViewConfig(value5);
    }, env);
  }

  return make284(void 0);
};

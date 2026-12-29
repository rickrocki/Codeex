// Metro 1607 · managePanProps
module.exports = function(H) {
  // F1608
  function make1608(env) {
    return H.capture(function module1607(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const fn_managePanProps = make11547(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PanGestureHandler = void 0;
      exports.managePanProps = fn_managePanProps;
      exports.panGestureHandlerCustomNativeProps = void 0;
      exports.panGestureHandlerProps = void 0;
      exports.panHandlerName = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = ["activeOffsetY", "activeOffsetX", "failOffsetY", "failOffsetX", "minDist", "minVelocity", "minVelocityX", "minVelocityY", "minPointers", "maxPointers", "avgTouches", "enableTrackpadTwoFingerGesture", "activateAfterLongPress"];
      exports.panGestureHandlerProps = value5;
      const value6 = ["activeOffsetYStart", "activeOffsetYEnd", "activeOffsetXStart", "activeOffsetXEnd", "failOffsetYStart", "failOffsetYEnd", "failOffsetXStart", "failOffsetXEnd"];
      exports.panGestureHandlerCustomNativeProps = value6;
      exports.panHandlerName = "PanGestureHandler";
      const get_default2 = value4.default;
      const value7 = {name: "PanGestureHandler", allowedProps: null, config: null, transformProps: null, customNativeProps: null};
      const value8 = dependencies[2];
      const imported3 = metroRequire(value8);
      const get_baseGestureHandlerProps = imported3.baseGestureHandlerProps;
      const value9 = [];
      const value10 = H.append(value9, get_baseGestureHandlerProps, 0);
      H.append(value9, value5, value10);
      value7.allowedProps = value9;
      const value11 = {};
      value7.config = value11;
      value7.transformProps = fn_managePanProps;
      value7.customNativeProps = value6;
      const value12 = get_default2(value7);
      exports.PanGestureHandler = value12;
      return void 0;
    }, env);
  }

  // F11547 · managePanProps
  function make11547(env) {
    return H.capture(function managePanProps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = {};
            r9 = r3;
            r8 = r4;
            r5 = H.spread(r9, r8);
            r5 = r4.activeOffsetX;
            r2 = void 0;
            if (r5 === r2) { block = 129; continue; }
            r5 = "activeOffsetX";
            r1 = delete r3[r5];
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r4.activeOffsetX;
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r4.activeOffsetX;
            if (r6) { block = 103; continue; }
            r0 = 0;
            if (r5 < r0) { block = 89; continue; }
            r6 = r4.activeOffsetX;
            r3.activeOffsetXEnd = r6;
            block = 129; continue;
          case 89:
            r6 = r4.activeOffsetX;
            r3.activeOffsetXStart = r6;
            block = 129; continue;
          case 103:
            r5 = r5[0];
            r3.activeOffsetXStart = r5;
            r5 = r4.activeOffsetX;
            r5 = r5[1];
            r3.activeOffsetXEnd = r5;
          case 129:
            r5 = r4.activeOffsetY;
            if (r5 === r2) { block = 241; continue; }
            r5 = "activeOffsetY";
            r1 = delete r3[r5];
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r4.activeOffsetY;
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r4.activeOffsetY;
            if (r6) { block = 215; continue; }
            r0 = 0;
            if (r5 < r0) { block = 201; continue; }
            r6 = r4.activeOffsetY;
            r3.activeOffsetYEnd = r6;
            block = 241; continue;
          case 201:
            r6 = r4.activeOffsetY;
            r3.activeOffsetYStart = r6;
            block = 241; continue;
          case 215:
            r5 = r5[0];
            r3.activeOffsetYStart = r5;
            r5 = r4.activeOffsetY;
            r5 = r5[1];
            r3.activeOffsetYEnd = r5;
          case 241:
            r5 = r4.failOffsetX;
            if (r5 === r2) { block = 353; continue; }
            r5 = "failOffsetX";
            r1 = delete r3[r5];
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r4.failOffsetX;
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r4.failOffsetX;
            if (r6) { block = 327; continue; }
            r0 = 0;
            if (r5 < r0) { block = 313; continue; }
            r6 = r4.failOffsetX;
            r3.failOffsetXEnd = r6;
            block = 353; continue;
          case 313:
            r6 = r4.failOffsetX;
            r3.failOffsetXStart = r6;
            block = 353; continue;
          case 327:
            r5 = r5[0];
            r3.failOffsetXStart = r5;
            r5 = r4.failOffsetX;
            r5 = r5[1];
            r3.failOffsetXEnd = r5;
          case 353:
            r5 = r4.failOffsetY;
            if (r5 === r2) { block = 465; continue; }
            r5 = "failOffsetY";
            r2 = delete r3[r5];
            r5 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r4.failOffsetY;
            r6 = Reflect.apply(r6, r7, [r5]);
            r5 = r4.failOffsetY;
            if (r6) { block = 439; continue; }
            r0 = 0;
            if (r5 < r0) { block = 425; continue; }
            r6 = r4.failOffsetY;
            r3.failOffsetYEnd = r6;
            block = 465; continue;
          case 425:
            r6 = r4.failOffsetY;
            r3.failOffsetYStart = r6;
            block = 465; continue;
          case 439:
            r5 = r5[0];
            r3.failOffsetYStart = r5;
            r4 = r4.failOffsetY;
            r4 = r4[1];
            r3.failOffsetYEnd = r4;
          case 465:
            return r3;
        }
      }
    }, env);
  }

  return make1608(void 0);
};

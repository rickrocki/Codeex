// Metro 2805 · forgetMenuLayer
module.exports = function(H) {
  // F2806
  function make2806(env) {
    return H.capture(function module2805(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MENU_EDGE = void 0;
      exports.forgetMenuLayer = make18368(scope);
      exports.menuBoxForPoint = make18361(scope);
      exports.menuBoxForToolbar = make18362(scope);
      exports.menuLayerFitsPoint = make18363(void 0);
      exports.menuLayerOnScreen = make18364(void 0);
      exports.menuLayerRectEstimate = make18365(scope);
      exports.recallMenuLayer = make18367(scope);
      exports.rememberMenuLayer = make18366(scope);
      exports.MENU_EDGE = 8;
      scope[2] = 8;
      scope[3] = 12;
      scope[4] = 4;
      scope[5] = 4;
      scope[6] = 12;
      scope[7] = 6;
      scope[8] = null;
      const value2 = {width: 0, height: 0};
      scope[9] = value2;
      return void 0;
    }, env);
  }

  // F18361 · menuBoxForPoint
  function make18361(env) {
    return H.capture(function menuBoxForPoint(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r10 = env;
      r12 = arg1;
      r11 = arg2;
      r9 = arg3;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r5 = r9.minWidth;
      r13 = r12.x;
      r8 = r11.x;
      r8 = r13 - r8;
      r2 = r10[4];
      r0 = r8 + r2;
      r8 = Reflect.apply(r6, r7, [r5, r0]);
      r7 = H.globalValue("Math");
      r6 = r7.min;
      r5 = r9.maxWidth;
      r5 = Reflect.apply(r6, r7, [r5, r8]);
      r7 = H.globalValue("Math");
      r6 = r7.max;
      r2 = r10[2];
      r13 = r11.width;
      r14 = r12.x;
      r8 = r11.x;
      r8 = r14 - r8;
      r8 = r13 - r8;
      r1 = r10[3];
      r0 = r8 - r1;
      r7 = Reflect.apply(r6, r7, [r2, r0]);
      r8 = r12.y;
      r6 = r11.y;
      r8 = r8 - r6;
      r6 = r9.topGap;
      r6 = r8 + r6;
      r8 = r11.height;
      r0 = 0;
      r1 = r8 > r0;
      if (r1) {
        r8 = r9.height;
        r8 = r6 + r8;
        r13 = r11.height;
        r0 = r13 - r2;
        r1 = r8 > r0;
      }
      if (r1) {
        r8 = H.globalValue("Math");
        r4 = r8.max;
        r12 = r12.y;
        r11 = r11.y;
        r11 = r12 - r11;
        r9 = r9.height;
        r9 = r11 - r9;
        r1 = r10[5];
        r0 = r9 - r1;
        r6 = Reflect.apply(r4, r8, [r2, r0]);
      }
      r4 = {right: null, top: null, maxWidth: null};
      r4.right = r7;
      r4.top = r6;
      r4.maxWidth = r5;
      return r4;
    }, env);
  }

  // F18362 · menuBoxForToolbar
  function make18362(env) {
    return H.capture(function menuBoxForToolbar(arg1, arg2, arg3) {
      const value = {left: null, top: null};
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value2 = env[2];
      const get_width = arg2.width;
      const get_width2 = arg3.width;
      const value3 = get_width - get_width2;
      const get_edge = arg3.edge;
      const value4 = value3 - get_edge;
      const value5 = Reflect.apply(get_max, global_Math, [value2, value4]);
      value.left = value5;
      const get_bottom = arg1.bottom;
      const get_y = arg2.y;
      const value6 = get_bottom - get_y;
      const get_topGap = arg3.topGap;
      const value7 = value6 + get_topGap;
      value.top = value7;
      return value;
    }, env);
  }

  // F18363 · menuLayerFitsPoint
  function make18363(env) {
    return H.capture(function menuLayerFitsPoint(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 26; continue; }
            r4 = r3.width;
            r0 = 0;
            if (!(r4 > r0)) { block = 26; continue; }
            r4 = r3.height;
            if (r4 > r0) { block = 30; continue; }
          case 26:
            r1 = false;
            return r1;
          case 30:
            r4 = arg2;
            r6 = r4.x;
            r5 = r3.x;
            r1 = r6 >= r5;
            if (!r1) { block = 73; continue; }
            r6 = r4.x;
            r7 = r3.x;
            r5 = r3.width;
            r5 = r7 + r5;
            r1 = r6 <= r5;
          case 73:
            if (!r1) { block = 90; continue; }
            r6 = r4.y;
            r5 = r3.y;
            r1 = r6 >= r5;
          case 90:
            if (!r1) { block = 116; continue; }
            r4 = r4.y;
            r5 = r3.y;
            r3 = r3.height;
            r3 = r5 + r3;
            r1 = r4 <= r3;
          case 116:
            return r1;
        }
      }
    }, env);
  }

  // F18364 · menuLayerOnScreen
  function make18364(env) {
    return H.capture(function menuLayerOnScreen(arg1) {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            if (!r2) { block = 26; continue; }
            r3 = r2.width;
            r0 = 0;
            if (!(r3 > r0)) { block = 26; continue; }
            r3 = r2.height;
            if (r3 > r0) { block = 30; continue; }
          case 26:
            r1 = false;
            return r1;
          case 30:
            r3 = r2.x;
            r2 = r2.width;
            r2 = r3 + r2;
            r1 = r2 > r0;
            return r1;
        }
      }
    }, env);
  }

  // F18365 · menuLayerRectEstimate
  function make18365(env) {
    return H.capture(function menuLayerRectEstimate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = arguments[2];
      r3 = void 0;
      if (!(!(r8 === r3))) {
        r8 = 0;
      }
      r10 = env;
      r7 = arg1;
      r1 = 0;
      r4 = r7 > r1;
      r2 = 280;
      r9 = r2;
      if (r4) {
        r11 = r10[0];
        r6 = r10[1];
        r5 = r6[0];
        r5 = Reflect.apply(r11, r3, [r5]);
        r5 = r5.isTabletLayout;
        r5 = Reflect.apply(r5, r3, [r7]);
        if (!(r5)) {
          r5 = globalThis;
          r12 = H.globalValue("Math");
          r5 = r12.min;
          r0 = 0.85;
          r0 = r7 * r0;
          r5 = Reflect.apply(r5, r12, [r0, r2]);
        } else {
          r6 = r6[0];
          r6 = Reflect.apply(r11, r3, [r6]);
          r6 = r6.sidebarWidthFor;
          r5 = Reflect.apply(r6, r3, [r7]);
        }
        r9 = r5;
      }
      r11 = arg2;
      r7 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r11 = r11 - r8;
      r3 = r10[7];
      r0 = r11 - r3;
      r6 = Reflect.apply(r5, r6, [r1, r0]);
      r5 = {x: null, y: null, width: null, height: null};
      r3 = r10[6];
      r5.x = r3;
      r5.y = r8;
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r0 = 24;
      r0 = r9 - r0;
      r7 = Reflect.apply(r7, r8, [r1, r0]);
      r5.width = r7;
      r5.height = r6;
      return r5;
    }, env);
  }

  // F18366 · rememberMenuLayer
  function make18366(env) {
    return H.capture(function rememberMenuLayer(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r3 = r2.width;
            r0 = 0;
            if (!(r3 > r0)) { block = 23; continue; }
            r3 = r2.height;
            if (r3 > r0) { block = 27; continue; }
          case 23:
            r1 = void 0;
            return r1;
          case 27:
            r3 = env;
            r4 = arg2;
            r3[8] = r2;
            r2 = {width: null, height: null};
            r5 = r4.width;
            r2.width = r5;
            r4 = r4.height;
            r2.height = r4;
            r3[9] = r2;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F18367 · recallMenuLayer
  function make18367(env) {
    return H.capture(function recallMenuLayer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[8];
      if (!(r3)) {
        r1 = null;
        return r1;
      }
      r3 = arg1;
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r6 = r7.abs;
      r8 = r3.width;
      r5 = r2[9];
      r5 = r5.width;
      r5 = r8 - r5;
      r5 = Reflect.apply(r6, r7, [r5]);
      r0 = 0.5;
      if (!(r5 > r0)) {
        r5 = H.globalValue("Math");
        r4 = r5.abs;
        r6 = r3.height;
        r3 = r2[9];
        r3 = r3.height;
        r3 = r6 - r3;
        r3 = Reflect.apply(r4, r5, [r3]);
        if (!(r3 > r0)) {
          r2 = r2[8];
          return r2;
        }
        r1 = null;
        return r1;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F18368 · forgetMenuLayer
  function make18368(env) {
    return H.capture(function forgetMenuLayer() {
      env[8] = null;
      const value = {width: 0, height: 0};
      env[9] = value;
      return void 0;
    }, env);
  }

  return make2806(void 0);
};

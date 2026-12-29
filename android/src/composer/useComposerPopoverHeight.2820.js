// Metro 2820 · useComposerPopoverHeight
module.exports = function(H) {
  // F2821
  function make2821(env) {
    return H.capture(function module2820(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerPopoverHeight = make18422(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 10;
      scope[4] = 8;
      return void 0;
    }, env);
  }

  // F18422 · useComposerPopoverHeight
  function make18422(env) {
    return H.capture(function useComposerPopoverHeight(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r18 = env;
      r9 = arg1;
      r11 = r18[0];
      r8 = r18[1];
      r4 = r8[1];
      r2 = void 0;
      r4 = Reflect.apply(r11, r2, [r4]);
      r4 = r4.useSafeAreaInsets;
      r10 = Reflect.apply(r4, r2, []);
      r4 = r8[2];
      r4 = Reflect.apply(r11, r2, [r4]);
      r6 = r4.useAnchoredMenuPlacement;
      r3 = null;
      r5 = null;
      if (r9) {
        r5 = arg2;
      }
      r4 = null;
      if (r9) {
        r4 = arg3;
      }
      r7 = Reflect.apply(r6, r2, [r5, r4]);
      r4 = r18[2];
      r4 = r4.useRef;
      r6 = Reflect.apply(r4, r2, [r3]);
      r5 = r7.rects;
      r4 = r7.attach;
      if (r9) {
        if (r5) {
          r14 = arg4;
          r16 = r5.anchor;
          r9 = r5.layer;
          if (!(!(r14 == r3))) {
            r10 = r10.top;
            r8 = r8[3];
            r8 = Reflect.apply(r11, r2, [r8]);
            r8 = r8.TOP_BAR_CONTENT_HEIGHT;
            r14 = r10 + r8;
          }
          if (!(r4)) {
            r10 = r16.y;
          } else {
            r10 = r4.y;
          }
          if (!(r4)) {
            r8 = r16.x;
            r2 = r18[3];
            r19 = r8 + r2;
          } else {
            r19 = r4.x;
          }
          r4 = {left: null, maxWidth: null, bottom: null, maxHeight: null, anchorTop: null};
          r4.left = r19;
          r8 = globalThis;
          r15 = H.globalValue("Math");
          r13 = r15.min;
          r12 = H.globalValue("Math");
          r11 = r12.max;
          r16 = r16.width;
          r1 = 20;
          r0 = r16 - r1;
          r1 = 0;
          r12 = Reflect.apply(r11, r12, [r1, r0]);
          r16 = H.globalValue("Math");
          r11 = r16.max;
          r17 = r9.width;
          r17 = r17 - r19;
          r2 = r18[4];
          r0 = r17 - r2;
          r11 = Reflect.apply(r11, r16, [r1, r0]);
          r11 = Reflect.apply(r13, r15, [r12, r11]);
          r4.maxWidth = r11;
          r9 = r9.height;
          r9 = r9 - r10;
          r4.bottom = r9;
          r12 = H.globalValue("Math");
          r11 = r12.max;
          r13 = H.globalValue("Math");
          r9 = r13.floor;
          r14 = r10 - r14;
          r0 = 16;
          r0 = r14 - r0;
          r9 = Reflect.apply(r9, r13, [r0]);
          r9 = Reflect.apply(r11, r12, [r1, r9]);
          r4.maxHeight = r9;
          r9 = H.globalValue("Math");
          r8 = r9.max;
          r8 = Reflect.apply(r8, r9, [r1, r10]);
          r4.anchorTop = r8;
          r6.current = r4;
        }
      }
      r4 = {};
      r21 = r4;
      r20 = r7;
      r7 = H.spread(r21, r20);
      r6 = r6.current;
      H.own(r4, "frame", r6);
      r3 = r5 !== r3;
      H.own(r4, "ready", r3);
      return r4;
    }, env);
  }

  return make2821(void 0);
};

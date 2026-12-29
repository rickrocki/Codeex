// Metro 880 · useAnimatedScrollHandler
module.exports = function(H) {
  // F881
  function make881(env) {
    return H.capture(function module880(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnimatedScrollHandler = make7363(scope);
      const value2 = {code: "(function pnpm_useAnimatedScrollHandlerTs1(event){let[scrollHandlers,context]=this.__closure;const{onScroll:onScroll,onBeginDrag:onBeginDrag,onEndDrag:onEndDrag,onMomentumBegin:onMomentumBegin,onMomentumEnd:onMomentumEnd}=scrollHandlers;if(onScroll&&event.eventName.endsWith('onScroll')){onScroll(event,context);}else if(onBeginDrag&&event.eventName.endsWith('onScrollBeginDrag')){onBeginDrag(event,context);}else if(onEndDrag&&event.eventName.endsWith('onScrollEndDrag')){onEndDrag(event,context);}else if(onMomentumBegin&&event.eventName.endsWith('onMomentumScrollBegin')){onMomentumBegin(event,context);}else if(onMomentumEnd&&event.eventName.endsWith('onMomentumScrollEnd')){onMomentumEnd(event,context);}})"};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F7363 · useAnimatedScrollHandler
  function make7363(env) {
    return H.capture(function useAnimatedScrollHandler(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = arg1;
      r9 = r5;
      if (!(!(typeof r9 === "function"))) {
        r4 = {onScroll: null};
        r4.onScroll = r5;
        r9 = r4;
      }
      r8 = env;
      r6 = arg2;
      r10 = r8[0];
      r5 = r8[1];
      r4 = r5[0];
      r2 = void 0;
      r4 = Reflect.apply(r10, r2, [r4]);
      r4 = r4.useHandler;
      r6 = Reflect.apply(r4, r2, [r9, r6]);
      r4 = r6.context;
      r7 = r6.doDependenciesDiffer;
      r6 = ["onScroll"];
      r11 = r9.onBeginDrag;
      if (!(r11 === r2)) {
        r12 = r6.push;
        r11 = "onScrollBeginDrag";
        r11 = Reflect.apply(r12, r6, [r11]);
      }
      r11 = r9.onEndDrag;
      if (!(r11 === r2)) {
        r12 = r6.push;
        r11 = "onScrollEndDrag";
        r11 = Reflect.apply(r12, r6, [r11]);
      }
      r11 = r9.onMomentumBegin;
      if (!(r11 === r2)) {
        r12 = r6.push;
        r11 = "onMomentumScrollBegin";
        r11 = Reflect.apply(r12, r6, [r11]);
      }
      r11 = r9.onMomentumEnd;
      if (!(r11 === r2)) {
        r12 = r6.push;
        r11 = "onMomentumScrollEnd";
        r11 = Reflect.apply(r12, r6, [r11]);
      }
      r5 = r5[1];
      r5 = Reflect.apply(r10, r2, [r5]);
      r5 = r5.useEvent;
      r10 = r8[2];
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r8[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r12 = r8;
      r9 = H.begin(r12);
      r8 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r11 = void 0;
      if (!(r1)) {
        r10 = r12;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r12;
          r1 = r3;
        }
      }
      r4[1] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make31033(r4);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r4.__closure = r9;
      r0 = 9800335867869.0;
      r4.__workletHash = r0;
      r4.__initData = r8;
      r4 = Reflect.apply(r5, r2, [r4, r6, r7]);
      return r4;
    }, env);
  }

  // F31033 · pnpm_useAnimatedScrollHandlerTs1
  function make31033(env) {
    return H.capture(function pnpm_useAnimatedScrollHandlerTs1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = arg1;
            r4 = r1[0];
            r2 = r4.onScroll;
            r5 = r4.onBeginDrag;
            r6 = r4.onEndDrag;
            r7 = r4.onMomentumBegin;
            r8 = r4.onMomentumEnd;
            if (!r2) { block = 70; continue; }
            r10 = r3.eventName;
            r9 = r10.endsWith;
            r4 = "onScroll";
            r4 = Reflect.apply(r9, r10, [r4]);
            if (r4) { block = 237; continue; }
          case 70:
            if (!r5) { block = 100; continue; }
            r10 = r3.eventName;
            r9 = r10.endsWith;
            r4 = "onScrollBeginDrag";
            r4 = Reflect.apply(r9, r10, [r4]);
            if (r4) { block = 223; continue; }
          case 100:
            if (!r6) { block = 127; continue; }
            r10 = r3.eventName;
            r9 = r10.endsWith;
            r4 = "onScrollEndDrag";
            r4 = Reflect.apply(r9, r10, [r4]);
            if (r4) { block = 209; continue; }
          case 127:
            if (!r7) { block = 154; continue; }
            r10 = r3.eventName;
            r9 = r10.endsWith;
            r4 = "onMomentumScrollBegin";
            r4 = Reflect.apply(r9, r10, [r4]);
            if (r4) { block = 195; continue; }
          case 154:
            if (!r8) { block = 249; continue; }
            r10 = r3.eventName;
            r9 = r10.endsWith;
            r4 = "onMomentumScrollEnd";
            r4 = Reflect.apply(r9, r10, [r4]);
            if (!r4) { block = 249; continue; }
            r4 = r1[1];
            r0 = void 0;
            r4 = Reflect.apply(r8, r0, [r3, r4]);
            block = 249; continue;
          case 195:
            r4 = r1[1];
            r0 = void 0;
            r4 = Reflect.apply(r7, r0, [r3, r4]);
            block = 249; continue;
          case 209:
            r4 = r1[1];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r3, r4]);
            block = 249; continue;
          case 223:
            r4 = r1[1];
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r3, r4]);
            block = 249; continue;
          case 237:
            r1 = r1[1];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r3, r1]);
          case 249:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make881(void 0);
};

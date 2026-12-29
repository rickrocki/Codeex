// Metro 780 · getViewInfo
module.exports = function(H) {
  // F781
  function make781(env) {
    return H.capture(function module780(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getViewInfo = make6904(void 0);
      exports.getViewTagFromInstance = make6905(void 0);
      return void 0;
    }, env);
  }

  // F6904 · getViewInfo
  function make6904(env) {
    return H.capture(function getViewInfo(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r0 = null;
      r1 = r4 == r0;
      r5 = void 0;
      if (!(r1)) {
        r2 = r4.__viewConfig;
        r1 = r2 == r0;
        r5 = void 0;
        if (!(r1)) {
          r5 = r2.uiViewClassName;
        }
      }
      if (!(!(r5 == r0))) {
        r1 = r4 == r0;
        r2 = void 0;
        if (!(r1)) {
          r6 = r4._viewConfig;
          r1 = r6 == r0;
          r2 = void 0;
          if (!(r1)) {
            r2 = r6.uiViewClassName;
          }
        }
        r5 = r2;
      }
      if (!(!(r5 == r0))) {
        r1 = r4 == r0;
        r2 = void 0;
        if (!(r1)) {
          r6 = r4.__internalInstanceHandle;
          r1 = r6 == r0;
          r2 = void 0;
          if (!(r1)) {
            r2 = r6.type;
          }
        }
        r5 = r2;
      }
      if (!(!(r5 == r0))) {
        r1 = r4 == r0;
        r2 = void 0;
        if (!(r1)) {
          r6 = r4.__internalInstanceHandle;
          r1 = r6 == r0;
          r2 = void 0;
          if (!(r1)) {
            r2 = r6.elementType;
          }
        }
        r5 = r2;
      }
      r2 = {reactViewName: null, viewTag: null};
      r2.reactViewName = r5;
      r0 = r4 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r4.__nativeTag;
      }
      r2.viewTag = r3;
      return r2;
    }, env);
  }

  // F6905 · getViewTagFromInstance
  function make6905(env) {
    return H.capture(function getViewTagFromInstance(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            if (r9) { block = 10; continue; }
            r1 = null;
            return r1;
          case 10:
            r3 = r9.getComponentViewTag;
            if (!(typeof r3 === "function")) { block = 47; continue; }
            r3 = r9.getComponentViewTag;
            r3 = Reflect.apply(r3, r9, []);
            r0 = -1;
            if (!(r3 === r0)) { block = 585; continue; }
          case 47:
            r1 = null;
            r2 = r9 == r1;
            r5 = void 0;
            r4 = void 0;
            if (r2) { block = 81; continue; }
            r6 = r9.__viewConfig;
            r2 = r6 == r1;
            r4 = void 0;
            if (r2) { block = 81; continue; }
            r4 = r6.uiViewClassName;
          case 81:
            if (!(r4 == r1)) { block = 118; continue; }
            r2 = r9 == r1;
            r6 = void 0;
            if (r2) { block = 115; continue; }
            r7 = r9._viewConfig;
            r2 = r7 == r1;
            r6 = void 0;
            if (r2) { block = 115; continue; }
            r6 = r7.uiViewClassName;
          case 115:
            r4 = r6;
          case 118:
            if (!(r4 == r1)) { block = 154; continue; }
            r2 = r9 == r1;
            r6 = void 0;
            if (r2) { block = 151; continue; }
            r7 = r9.__internalInstanceHandle;
            r2 = r7 == r1;
            r6 = void 0;
            if (r2) { block = 151; continue; }
            r6 = r7.type;
          case 151:
            r4 = r6;
          case 154:
            if (!(r4 == r1)) { block = 184; continue; }
            r2 = r9 == r1;
            if (r2) { block = 184; continue; }
            r4 = r9.__internalInstanceHandle;
            r2 = r4 == r1;
            if (r2) { block = 184; continue; }
            r4 = r4.elementType;
          case 184:
            r2 = r9 == r1;
            r4 = void 0;
            if (r2) { block = 199; continue; }
            r4 = r9.__nativeTag;
          case 199:
            if (!(r4 === r5)) { block = 583; continue; }
            r7 = r9.getNativeScrollRef;
            r2 = r7 == r1;
            r6 = void 0;
            if (r2) { block = 225; continue; }
            r6 = Reflect.apply(r7, r9, []);
          case 225:
            if (r6) { block = 427; continue; }
            r8 = r9.getScrollableNode;
            r2 = r8 == r1;
            r7 = void 0;
            if (r2) { block = 250; continue; }
            r7 = Reflect.apply(r8, r9, []);
          case 250:
            if (typeof r7 === "number") { block = 425; continue; }
            r8 = null;
            if (!r7) { block = 423; continue; }
            r2 = r7 == r1;
            r9 = void 0;
            if (r2) { block = 296; continue; }
            r10 = r7.__viewConfig;
            r2 = r10 == r1;
            r9 = void 0;
            if (r2) { block = 296; continue; }
            r9 = r10.uiViewClassName;
          case 296:
            if (!(r9 == r1)) { block = 333; continue; }
            r2 = r7 == r1;
            r10 = void 0;
            if (r2) { block = 330; continue; }
            r11 = r7._viewConfig;
            r2 = r11 == r1;
            r10 = void 0;
            if (r2) { block = 330; continue; }
            r10 = r11.uiViewClassName;
          case 330:
            r9 = r10;
          case 333:
            if (!(r9 == r1)) { block = 369; continue; }
            r2 = r7 == r1;
            r10 = void 0;
            if (r2) { block = 366; continue; }
            r11 = r7.__internalInstanceHandle;
            r2 = r11 == r1;
            r10 = void 0;
            if (r2) { block = 366; continue; }
            r10 = r11.type;
          case 366:
            r9 = r10;
          case 369:
            if (!(r9 == r1)) { block = 399; continue; }
            r2 = r7 == r1;
            if (r2) { block = 399; continue; }
            r9 = r7.__internalInstanceHandle;
            r2 = r9 == r1;
            if (r2) { block = 399; continue; }
            r9 = r9.elementType;
          case 399:
            r2 = r7 == r1;
            r9 = void 0;
            if (r2) { block = 414; continue; }
            r9 = r7.__nativeTag;
          case 414:
            if (!(r9 == r1)) { block = 420; continue; }
            r9 = null;
          case 420:
            r8 = r9;
          case 423:
            return r8;
          case 425:
            return r7;
          case 427:
            r2 = r6 == r1;
            r7 = void 0;
            if (r2) { block = 457; continue; }
            r8 = r6.__viewConfig;
            r2 = r8 == r1;
            r7 = void 0;
            if (r2) { block = 457; continue; }
            r7 = r8.uiViewClassName;
          case 457:
            if (!(r7 == r1)) { block = 494; continue; }
            r2 = r6 == r1;
            r8 = void 0;
            if (r2) { block = 491; continue; }
            r9 = r6._viewConfig;
            r2 = r9 == r1;
            r8 = void 0;
            if (r2) { block = 491; continue; }
            r8 = r9.uiViewClassName;
          case 491:
            r7 = r8;
          case 494:
            if (!(r7 == r1)) { block = 530; continue; }
            r2 = r6 == r1;
            r8 = void 0;
            if (r2) { block = 527; continue; }
            r9 = r6.__internalInstanceHandle;
            r2 = r9 == r1;
            r8 = void 0;
            if (r2) { block = 527; continue; }
            r8 = r9.type;
          case 527:
            r7 = r8;
          case 530:
            if (!(r7 == r1)) { block = 560; continue; }
            r2 = r6 == r1;
            if (r2) { block = 560; continue; }
            r7 = r6.__internalInstanceHandle;
            r2 = r7 == r1;
            if (r2) { block = 560; continue; }
            r7 = r7.elementType;
          case 560:
            r2 = r6 == r1;
            r5 = void 0;
            if (r2) { block = 575; continue; }
            r5 = r6.__nativeTag;
          case 575:
            if (!(r5 == r1)) { block = 581; continue; }
            r5 = null;
          case 581:
            return r5;
          case 583:
            return r4;
          case 585:
            return r3;
        }
      }
    }, env);
  }

  return make781(void 0);
};

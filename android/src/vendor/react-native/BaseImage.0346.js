// Metro 346 · BaseImage
module.exports = function(H) {
  // F347
  function make347(env) {
    return H.capture(function module346(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r6 = H.scope(env);
      r8 = metroRequire;
      r6[0] = r8;
      r4 = exports;
      r3 = dependencies;
      r6[1] = r3;
      r5 = make5255(r6);
      r6[11] = r5;
      r5 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r9, r10, [r4, r7, r5]);
      r1 = void 0;
      r4.default = r1;
      r5 = r3[0];
      r9 = Reflect.apply(r8, r1, [r5]);
      r7 = r9.default;
      r5 = r3[1];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r7, r9, [r5]);
      r6[2] = r5;
      r5 = r3[0];
      r9 = Reflect.apply(r8, r1, [r5]);
      r7 = r9.default;
      r5 = r3[2];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r7, r9, [r5]);
      r6[3] = r5;
      r5 = r3[0];
      r9 = Reflect.apply(r8, r1, [r5]);
      r7 = r9.default;
      r5 = r3[3];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r7, r9, [r5]);
      r7 = r3[0];
      r10 = Reflect.apply(r8, r1, [r7]);
      r9 = r10.default;
      r7 = r3[4];
      r7 = Reflect.apply(r8, r1, [r7]);
      r7 = Reflect.apply(r9, r10, [r7]);
      r6[4] = r7;
      r7 = r3[0];
      r10 = Reflect.apply(r8, r1, [r7]);
      r9 = r10.default;
      r7 = r3[5];
      r7 = Reflect.apply(r8, r1, [r7]);
      r7 = Reflect.apply(r9, r10, [r7]);
      r6[5] = r7;
      r7 = r3[0];
      r10 = Reflect.apply(r8, r1, [r7]);
      r9 = r10.default;
      r7 = r3[6];
      r7 = Reflect.apply(r8, r1, [r7]);
      r7 = Reflect.apply(r9, r10, [r7]);
      r6[6] = r7;
      r7 = r3[0];
      r10 = Reflect.apply(r8, r1, [r7]);
      r9 = r10.default;
      r7 = r3[7];
      r7 = Reflect.apply(r8, r1, [r7]);
      r7 = Reflect.apply(r9, r10, [r7]);
      r6[7] = r7;
      r9 = r3[8];
      r11 = Reflect.apply(r8, r1, [r9]);
      r10 = r11.default;
      r9 = r3[9];
      r9 = Reflect.apply(r8, r1, [r9]);
      r9 = Reflect.apply(r10, r11, [r9]);
      r6[8] = r9;
      r9 = r3[10];
      r9 = Reflect.apply(r8, r1, [r9]);
      r6[9] = r9;
      r0 = 1;
      r6[10] = r0;
      r9 = {uri: void 0, width: void 0, height: void 0, headers: void 0};
      r6[12] = r9;
      r9 = make5256(r6);
      r3 = r3[13];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = r3.unstable_getImageComponentDecorator;
      r8 = Reflect.apply(r3, r1, []);
      r2 = null;
      r3 = r9;
      if (!(r8 == r2)) {
        r3 = Reflect.apply(r8, r1, [r9]);
      }
      r13 = make5249(r6);
      r12 = make5250(r6);
      r10 = make5251(r6);
      r11 = make5252(r6);
      r9 = make5253(r6);
      r8 = make5254(r6);
      r14 = "Image";
      r3.displayName = r14;
      r3.getSize = r13;
      r3.getSizeWithHeaders = r12;
      r3.prefetch = r11;
      r3.prefetchWithMetadata = r10;
      r3.abortPrefetch = r9;
      r3.queryCache = r8;
      r7 = r7.default;
      r3.resolveAssetSource = r7;
      r8 = r5.default;
      r7 = r8.create;
      r5 = {base: null};
      r9 = {overflow: "hidden"};
      r5.base = r9;
      r5 = Reflect.apply(r7, r8, [r5]);
      r6[13] = r5;
      r4.default = r3;
      return r1;
    }, env);
  }

  // F5249 · getSize
  function make5249(env) {
    return H.capture(function getSize(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r3 = arg2;
      r2[0] = r3;
      r1 = env;
      r1 = r1[6];
      r5 = r1.default;
      r4 = r5.getSize;
      r1 = arg1;
      r1 = Reflect.apply(r4, r5, [r1]);
      if (!(!(typeof r3 === "function"))) {
        r4 = arg3;
        r3 = r1.then;
        r2 = make19768(r2);
        r3 = Reflect.apply(r3, r1, [r2]);
        r2 = r3.catch;
        if (!(r4)) {
          r0 = void 0;
          r4 = make19769(r0);
        }
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = void 0;
        return r0;
      }
      return r1;
    }, env);
  }

  // F5250 · getSizeWithHeaders
  function make5250(env) {
    return H.capture(function getSizeWithHeaders(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = H.scope(null);
      r3 = arg3;
      r2[0] = r3;
      r1 = env;
      r1 = r1[6];
      r6 = r1.default;
      r5 = r6.getSizeWithHeaders;
      r4 = arg2;
      r1 = arg1;
      r1 = Reflect.apply(r5, r6, [r1, r4]);
      if (!(!(typeof r3 === "function"))) {
        r4 = arg4;
        r3 = r1.then;
        r2 = make19770(r2);
        r3 = Reflect.apply(r3, r1, [r2]);
        r2 = r3.catch;
        if (!(r4)) {
          r0 = void 0;
          r4 = make19771(r0);
        }
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = void 0;
        return r0;
      }
      return r1;
    }, env);
  }

  // F5251 · prefetchWithMetadata
  function make5251(env) {
    return H.capture(function prefetchWithMetadata(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = arg4;
      r3 = r1[10];
      r4 = H.numeric(r3);
      r3 = H.inc(r4);
      r1[10] = r3;
      if (r2) {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r4]);
      }
      r3 = arg1;
      r1 = r1[6];
      r2 = r1.default;
      r1 = r2.prefetchImage;
      r1 = Reflect.apply(r1, r2, [r3, r4]);
      return r1;
    }, env);
  }

  // F5252 · prefetch
  function make5252(env) {
    return H.capture(function prefetch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = arg2;
      r3 = r1[10];
      r4 = H.numeric(r3);
      r3 = H.inc(r4);
      r1[10] = r3;
      if (r2) {
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r4]);
      }
      r3 = arg1;
      r1 = r1[6];
      r2 = r1.default;
      r1 = r2.prefetchImage;
      r1 = Reflect.apply(r1, r2, [r3, r4]);
      return r1;
    }, env);
  }

  // F5253 · abortPrefetch
  function make5253(env) {
    return H.capture(function abortPrefetch(arg1) {
      const value = env[6];
      const get_default = value.default;
      const get_abortRequest = get_default.abortRequest;
      Reflect.apply(get_abortRequest, get_default, [arg1]);
      return void 0;
    }, env);
  }

  // F5254 · queryCache
  function make5254(env) {
    return H.capture(function queryCache(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F5255 · _queryCache
  function make5255(env) {
    return H.capture(function _queryCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make19772(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F5256 · BaseImage
  function make5256(env) {
    return H.capture(function BaseImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = arg1;
            r6 = r8.ref;
            r12 = r8.alt;
            r19 = r8["aria-labelledby"];
            r18 = r8["aria-busy"];
            r17 = r8["aria-checked"];
            r16 = r8["aria-disabled"];
            r14 = r8["aria-expanded"];
            r9 = r8["aria-hidden"];
            r20 = r8["aria-label"];
            r13 = r8["aria-selected"];
            r15 = r8.accessibilityState;
            r31 = r8.defaultSource;
            r28 = r8.loadingIndicatorSource;
            r32 = r8.children;
            r27 = r8.source;
            r34 = r8.src;
            r11 = r8.style;
            r36 = r8.crossOrigin;
            r35 = r8.referrerPolicy;
            r33 = r8.srcSet;
            r26 = r8.onLoadStart;
            r25 = r8.onLoad;
            r24 = r8.onLoadEnd;
            r23 = r8.onError;
            r29 = r8.width;
            r30 = r8.height;
            r10 = r8.resizeMode;
            r39 = {};
            r3 = null;
            r37 = Object.setPrototypeOf({ref: 0, alt: 0, "aria-labelledby": 0, "aria-busy": 0, "aria-checked": 0, "aria-disabled": 0, "aria-expanded": 0, "aria-hidden": 0, "aria-label": 0, "aria-selected": 0, accessibilityState: 0, defaultSource: 0, loadingIndicatorSource: 0, children: 0, source: 0, src: 0, style: 0, crossOrigin: 0, referrerPolicy: 0, srcSet: 0, onLoadStart: 0, onLoad: 0, onLoadEnd: 0, onError: 0, width: 0, height: 0, resizeMode: 0}, r3);
            r38 = r8;
            r8 = H.spread(r39, r38, r37);
            r7 = r4[0];
            r5 = r4[1];
            r21 = r5[11];
            r1 = void 0;
            r21 = Reflect.apply(r7, r1, [r21]);
            r22 = r21.getImageSourcesFromImageProps;
            r21 = {crossOrigin: null, referrerPolicy: null, src: null, srcSet: null, width: null, height: null, source: null};
            r21.crossOrigin = r36;
            r21.referrerPolicy = r35;
            r21.src = r34;
            r21.srcSet = r33;
            r21.width = r29;
            r21.height = r30;
            r21.source = r27;
            r27 = Reflect.apply(r22, r1, [r21]);
            if (r27) { block = 258; continue; }
            r27 = r4[12];
          case 258:
            r21 = r4[7];
            r22 = r21.default;
            r22 = Reflect.apply(r22, r1, [r31]);
            r21 = r21.default;
            r21 = Reflect.apply(r21, r1, [r28]);
            if (!(r32 == r3)) { block = 1103; continue; }
            if (r31 == r3) { block = 300; continue; }
            if (!(r28 == r3)) { block = 1072; continue; }
          case 300:
            r28 = globalThis;
            r31 = H.globalValue("Array");
            r28 = r31.isArray;
            r28 = Reflect.apply(r28, r31, [r27]);
            if (r28) { block = 426; continue; }
            r28 = r27.uri;
            r31 = r27.width;
            r28 = r27.height;
            r32 = r27.headers;
            if (r32 == r3) { block = 351; continue; }
            r8.headers = r32;
          case 351:
            if (!(r31 == r3)) { block = 358; continue; }
            r31 = r29;
          case 358:
            r29 = {width: null, height: null};
            r29.width = r31;
            if (!(r28 == r3)) { block = 375; continue; }
            r28 = r30;
          case 375:
            r29.height = r28;
            r28 = [];
            r28[0] = r29;
            r29 = r4[13];
            r29 = r29.base;
            r28[1] = r29;
            r28[2] = r11;
            r8.style = r28;
            r28 = [];
            r28[0] = r27;
            r8.source = r28;
            block = 524; continue;
          case 426:
            r29 = r27[0];
            r28 = r29.headers;
            r31 = r29.width;
            r30 = r29.height;
            if (r28 == r3) { block = 455; continue; }
            r8.headers = r28;
          case 455:
            r28 = r27.length;
            r0 = 1;
            r29 = r28 === r0;
            if (!r29) { block = 487; continue; }
            r28 = {width: null, height: null};
            r28.width = r31;
            r28.height = r30;
            r29 = r28;
          case 487:
            r28 = [];
            r28[0] = r29;
            r29 = r4[13];
            r29 = r29.base;
            r28[1] = r29;
            r28[2] = r11;
            r8.style = r28;
            r8.source = r27;
          case 524:
            if (r26 == r3) { block = 542; continue; }
            r2 = true;
            r8.shouldNotifyLoadEvents = r2;
            r8.onLoadStart = r26;
          case 542:
            if (r25 == r3) { block = 560; continue; }
            r2 = true;
            r8.shouldNotifyLoadEvents = r2;
            r8.onLoad = r25;
          case 560:
            if (r24 == r3) { block = 578; continue; }
            r2 = true;
            r8.shouldNotifyLoadEvents = r2;
            r8.onLoadEnd = r24;
          case 578:
            if (r23 == r3) { block = 596; continue; }
            r2 = true;
            r8.shouldNotifyLoadEvents = r2;
            r8.onError = r23;
          case 596:
            if (r22 == r3) { block = 620; continue; }
            r23 = r22.uri;
            if (r23 == r3) { block = 620; continue; }
            r22 = r22.uri;
            r8.defaultSource = r22;
          case 620:
            if (r21 == r3) { block = 644; continue; }
            r22 = r21.uri;
            if (r22 == r3) { block = 644; continue; }
            r21 = r21.uri;
            r8.loadingIndicatorSrc = r21;
          case 644:
            if (!(r20 == r3)) { block = 669; continue; }
            if (r12 == r3) { block = 675; continue; }
            r21 = r8.accessibilityLabel;
            if (!(r21 == r3)) { block = 675; continue; }
            r8.accessibilityLabel = r12;
            block = 675; continue;
          case 669:
            r8.accessibilityLabel = r20;
          case 675:
            if (r19 == r3) { block = 685; continue; }
            r8.accessibilityLabelledBy = r19;
          case 685:
            if (r12 == r3) { block = 697; continue; }
            r2 = true;
            r8.accessible = r2;
          case 697:
            if (!(r15 == r3)) { block = 724; continue; }
            if (!(r18 == r3)) { block = 724; continue; }
            if (!(r17 == r3)) { block = 724; continue; }
            if (!(r16 == r3)) { block = 724; continue; }
            if (!(r14 == r3)) { block = 724; continue; }
            if (r13 == r3) { block = 867; continue; }
          case 724:
            if (!(r18 == r3)) { block = 745; continue; }
            r2 = r15 == r3;
            r12 = void 0;
            if (r2) { block = 742; continue; }
            r12 = r15.busy;
          case 742:
            r18 = r12;
          case 745:
            r12 = {busy: null, checked: null, disabled: null, expanded: null, selected: null};
            r12.busy = r18;
            if (!(r17 == r3)) { block = 781; continue; }
            r2 = r15 == r3;
            r18 = void 0;
            if (r2) { block = 778; continue; }
            r18 = r15.checked;
          case 778:
            r17 = r18;
          case 781:
            r12.checked = r17;
            if (!(r16 == r3)) { block = 806; continue; }
            r2 = r15 == r3;
            r17 = void 0;
            if (r2) { block = 803; continue; }
            r17 = r15.disabled;
          case 803:
            r16 = r17;
          case 806:
            r12.disabled = r16;
            if (!(r14 == r3)) { block = 832; continue; }
            r2 = r15 == r3;
            r16 = void 0;
            if (r2) { block = 829; continue; }
            r16 = r15.expanded;
          case 829:
            r14 = r16;
          case 832:
            r12.expanded = r14;
            if (!(r13 == r3)) { block = 857; continue; }
            r2 = r15 == r3;
            r14 = void 0;
            if (r2) { block = 854; continue; }
            r14 = r15.selected;
          case 854:
            r13 = r14;
          case 857:
            r12.selected = r13;
            r8.accessibilityState = r12;
          case 867:
            r2 = true;
            if (!(r9 === r2)) { block = 885; continue; }
            r9 = "no-hide-descendants";
            r8.importantForAccessibility = r9;
          case 885:
            r9 = r4[3];
            r9 = r9.default;
            r11 = Reflect.apply(r9, r1, [r11]);
            r9 = r5[12];
            r9 = Reflect.apply(r7, r1, [r9]);
            r12 = r9.convertObjectFitToResizeMode;
            r2 = r11 == r3;
            r9 = void 0;
            if (r2) { block = 929; continue; }
            r9 = r11.objectFit;
          case 929:
            r9 = Reflect.apply(r12, r1, [r9]);
            if (r9) { block = 940; continue; }
            r9 = r10;
          case 940:
            if (r9) { block = 961; continue; }
            r2 = r11 == r3;
            r10 = void 0;
            if (r2) { block = 958; continue; }
            r10 = r11.resizeMode;
          case 958:
            r9 = r10;
          case 961:
            if (r9) { block = 968; continue; }
            r9 = "cover";
          case 968:
            r8.resizeMode = r9;
            r5 = r5[13];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.useWrapRefWithImageAttachedCallbacks;
            r7 = Reflect.apply(r5, r1, [r6]);
            r5 = r4[8];
            r6 = r5.use;
            r5 = r4[4];
            r5 = r5.default;
            r5 = Reflect.apply(r6, r1, [r5]);
            if (r5 === r3) { block = 1028; continue; }
            r8.internal_analyticTag = r5;
          case 1028:
            r5 = r4[9];
            r6 = r5.jsx;
            r4 = r4[5];
            r5 = r4.default;
            r4 = {};
            r39 = r4;
            r38 = r8;
            r8 = H.spread(r39, r38);
            H.own(r4, "ref", r7);
            r4 = Reflect.apply(r6, r1, [r5, r4]);
            return r4;
          case 1072:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r39 = "The <Image> component cannot have defaultSource and loadingIndicatorSource at the same time. Please use either defaultSource or loadingIndicatorSource.";
            r40 = r5;
            r4 = Reflect.construct(r6, [r39]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          case 1103:
            r4 = globalThis;
            r6 = H.globalValue("Error");
            r5 = void 0;
            r39 = "The <Image> component cannot contain children. If you want to render content on top of the image, consider using the <ImageBackground> component or absolute positioning.";
            r40 = r5;
            r4 = Reflect.construct(r6, [r39]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F19768
  function make19768(env) {
    return H.capture(function fn19768(arg1) {
      const value = env[0];
      const get_width = arg1.width;
      const get_height = arg1.height;
      return value(get_width, get_height);
    }, env);
  }

  // F19769
  function make19769(env) {
    return H.capture(function fn19769() {
      return void 0;
    }, env);
  }

  // F19770
  function make19770(env) {
    return H.capture(function fn19770(arg1) {
      const value = env[0];
      const get_width = arg1.width;
      const get_height = arg1.height;
      return value(get_width, get_height);
    }, env);
  }

  // F19771
  function make19771(env) {
    return H.capture(function fn19771() {
      return void 0;
    }, env);
  }

  // F19772
  function make19772(env) {
    return H.capture(function fn19772(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make30548(scope));
    }, env);
  }

  // F30548 · ?anon_0_
  function make30548(env) {
    return H.capture(function fn30548(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 176; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 139; continue; }
              handler = 128;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r8 = r1[0];
              r5 = env.p;
              r5 = r5[6];
              r7 = r5.default;
              r5 = r7.queryCache;
              r7 = Reflect.apply(r5, r7, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 100:
              handler = 128;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 119:
              handler = 128;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 128:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 139:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 174; continue; }
              if (r3 === r4) { block = 162; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 162:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 174:
              handler = -1;
              throw r0;
            case 176:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make347(void 0);
};

// Metro 331 · VirtualizedList
module.exports = function(H) {
  // F332
  function make332(env) {
    return H.capture(function module331(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = H.scope(env);
      r8 = metroRequire;
      r6[0] = r8;
      r4 = exports;
      r7 = dependencies;
      r6[1] = r7;
      r3 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r9, r10, [r4, r5, r3]);
      r1 = void 0;
      r4.default = r1;
      r3 = r7[0];
      r9 = Reflect.apply(r8, r1, [r3]);
      r5 = r9.default;
      r3 = r7[1];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = Reflect.apply(r5, r9, [r3]);
      r6[2] = r3;
      r3 = r7[0];
      r9 = Reflect.apply(r8, r1, [r3]);
      r5 = r9.default;
      r3 = r7[2];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = Reflect.apply(r5, r9, [r3]);
      r6[3] = r3;
      r3 = r7[0];
      r9 = Reflect.apply(r8, r1, [r3]);
      r5 = r9.default;
      r3 = r7[3];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = Reflect.apply(r5, r9, [r3]);
      r6[4] = r3;
      r3 = r7[0];
      r9 = Reflect.apply(r8, r1, [r3]);
      r5 = r9.default;
      r3 = r7[4];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = Reflect.apply(r5, r9, [r3]);
      r6[5] = r3;
      r3 = r7[0];
      r9 = Reflect.apply(r8, r1, [r3]);
      r5 = r9.default;
      r3 = r7[5];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = Reflect.apply(r5, r9, [r3]);
      r6[6] = r3;
      r3 = r7[0];
      r9 = Reflect.apply(r8, r1, [r3]);
      r5 = r9.default;
      r3 = r7[6];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = Reflect.apply(r5, r9, [r3]);
      r5 = r7[0];
      r10 = Reflect.apply(r8, r1, [r5]);
      r9 = r10.default;
      r5 = r7[7];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r9, r10, [r5]);
      r6[7] = r5;
      r5 = r7[0];
      r10 = Reflect.apply(r8, r1, [r5]);
      r9 = r10.default;
      r5 = r7[8];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r9, r10, [r5]);
      r6[8] = r5;
      r5 = r7[0];
      r10 = Reflect.apply(r8, r1, [r5]);
      r9 = r10.default;
      r5 = r7[9];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r9, r10, [r5]);
      r6[9] = r5;
      r5 = r7[0];
      r10 = Reflect.apply(r8, r1, [r5]);
      r9 = r10.default;
      r5 = r7[10];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r9, r10, [r5]);
      r6[10] = r5;
      r5 = r7[11];
      r10 = Reflect.apply(r8, r1, [r5]);
      r9 = r10.default;
      r5 = r7[12];
      r5 = Reflect.apply(r8, r1, [r5]);
      r5 = Reflect.apply(r9, r10, [r5]);
      r6[11] = r5;
      r6[12] = r5;
      r5 = r7[13];
      r5 = Reflect.apply(r8, r1, [r5]);
      r6[13] = r5;
      r9 = r7[14];
      r9 = Reflect.apply(r8, r1, [r9]);
      r6[14] = r9;
      r0 = 0.001;
      r6[15] = r0;
      r2 = false;
      r6[16] = r2;
      r6[18] = r1;
      r3 = r3.default;
      r3 = H.derived(make5112(r6), r3); r9 = r3.prototype;
      r11 = r9;
      r10 = "scrollToEnd";
      r9 = make5113(r1);
      H.own(r11, r10, r9, false);
      r10 = "scrollToIndex";
      r9 = make5114(r6);
      H.own(r11, r10, r9, false);
      r10 = "scrollToItem";
      r9 = make5115(r1);
      H.own(r11, r10, r9, false);
      r10 = "scrollToOffset";
      r9 = make5116(r1);
      H.own(r11, r10, r9, false);
      r10 = "_scrollToParamsFromOffset";
      r9 = make5117(r1);
      H.own(r11, r10, r9, false);
      r10 = "recordInteraction";
      r9 = make5118(r1);
      H.own(r11, r10, r9, false);
      r10 = "flashScrollIndicators";
      r9 = make5119(r1);
      H.own(r11, r10, r9, false);
      r10 = "getScrollResponder";
      r9 = make5120(r1);
      H.own(r11, r10, r9, false);
      r10 = "getScrollableNode";
      r9 = make5121(r6);
      H.own(r11, r10, r9, false);
      r10 = "getScrollRef";
      r9 = make5122(r1);
      H.own(r11, r10, r9, false);
      r10 = "setNativeProps";
      r9 = make5123(r1);
      H.own(r11, r10, r9, false);
      r10 = "_getCellKey";
      r9 = make5124(r1);
      H.own(r11, r10, r9, false);
      r10 = "hasMore";
      r9 = make5125(r1);
      H.own(r11, r10, r9, false);
      r10 = "_notifyCrossOrientationChildren";
      r9 = make5126(r1);
      H.own(r11, r10, r9, false);
      r10 = "_updateChildSuppression";
      r9 = make5127(r1);
      H.own(r11, r10, r9, false);
      r10 = "_shouldSuppressViewableItems";
      r9 = make5128(r6);
      H.own(r11, r10, r9, false);
      r10 = "_checkProps";
      r9 = make5129(r6);
      H.own(r11, r10, r9, false);
      r10 = "_findItemIndexWithKey";
      r9 = make5130(r6);
      H.own(r3, r10, r9, false);
      r10 = "_getItemKey";
      r9 = make5131(r6);
      H.own(r3, r10, r9, false);
      r10 = "_computeCellsUpdate";
      r9 = make5132(r6);
      H.own(r3, r10, r9, false);
      r10 = "_createRenderMask";
      r9 = make5133(r6);
      H.own(r3, r10, r9, false);
      r10 = "_initialRenderRegion";
      r9 = make5134(r6);
      H.own(r3, r10, r9, false);
      r10 = "_ensureClosestStickyHeader";
      r9 = make5135(r1);
      H.own(r3, r10, r9, false);
      r10 = "_adjustCellsAroundViewport";
      r9 = make5136(r6);
      H.own(r11, r10, r9, false);
      r10 = "_findFirstChildWithMore";
      r9 = make5137(r1);
      H.own(r11, r10, r9, false);
      r10 = "componentDidMount";
      r9 = make5138(r1);
      H.own(r11, r10, r9, false);
      r10 = "componentWillUnmount";
      r9 = make5139(r1);
      H.own(r11, r10, r9, false);
      r10 = "getDerivedStateFromProps";
      r9 = make5140(r6);
      H.own(r3, r10, r9, false);
      r10 = "_pushCells";
      r9 = make5141(r6);
      H.own(r11, r10, r9, false);
      r10 = "_constrainToItemCount";
      r9 = make5142(r6);
      H.own(r3, r10, r9, false);
      r10 = "_isNestedWithSameOrientation";
      r9 = make5143(r6);
      H.own(r11, r10, r9, false);
      r10 = "_reconcileParentRegistration";
      r9 = make5144(r6);
      H.own(r11, r10, r9, false);
      r10 = "_unregisterFromParent";
      r9 = make5145(r1);
      H.own(r11, r10, r9, false);
      r10 = "_keyExtractor";
      r9 = make5146(r6);
      H.own(r3, r10, r9, false);
      r10 = "_renderEmptyComponent";
      r9 = make5147(r6);
      H.own(r11, r10, r9, false);
      r10 = "render";
      r9 = make5148(r6);
      H.own(r11, r10, r9, false);
      r10 = "componentDidUpdate";
      r9 = make5149(r1);
      H.own(r11, r10, r9, false);
      r10 = "_computeBlankness";
      r9 = make5150(r1);
      H.own(r11, r10, r9, false);
      r10 = "_triggerRemeasureForChildListsInCell";
      r9 = make5151(r1);
      H.own(r11, r10, r9, false);
      r10 = "measureLayoutRelativeToContainingList";
      r9 = make5152(r1);
      H.own(r11, r10, r9, false);
      r10 = "_getFooterCellKey";
      r9 = make5153(r1);
      H.own(r11, r10, r9, false);
      r10 = "_renderDebugOverlay";
      r9 = make5154(r6);
      H.own(r11, r10, r9, false);
      r10 = "_selectLength";
      r9 = make5155(r6);
      H.own(r11, r10, r9, false);
      r10 = "_selectCrossAxisLength";
      r9 = make5156(r6);
      H.own(r11, r10, r9, false);
      r10 = "_selectOffset";
      r9 = make5157(r6);
      H.own(r11, r10, r9, false);
      r10 = "_isHorizontalRTL";
      r9 = make5158(r6);
      H.own(r11, r10, r9, false);
      r10 = "_orientation";
      r9 = make5159(r6);
      H.own(r11, r10, r9, false);
      r10 = "_maybeCallOnEdgeReached";
      r9 = make5160(r6);
      H.own(r11, r10, r9, false);
      r10 = "_maybeScrollToInitialScrollIndex";
      r9 = make5161(r6);
      H.own(r11, r10, r9, false);
      r10 = "unstable_onScroll";
      r9 = make5162(r1);
      H.own(r11, r10, r9, false);
      r10 = "_offsetFromScrollEvent";
      r9 = make5163(r1);
      H.own(r11, r10, r9, false);
      r10 = "_scheduleCellsToRenderUpdate";
      r9 = make5164(r1);
      H.own(r11, r10, r9, false);
      r10 = "_shouldRenderWithPriority";
      r9 = make5165(r6);
      H.own(r11, r10, r9, false);
      r10 = "unstable_onScrollBeginDrag";
      r9 = make5166(r1);
      H.own(r11, r10, r9, false);
      r10 = "unstable_onScrollEndDrag";
      r9 = make5167(r1);
      H.own(r11, r10, r9, false);
      r10 = "unstable_onMomentumScrollBegin";
      r9 = make5168(r1);
      H.own(r11, r10, r9, false);
      r10 = "unstable_onMomentumScrollEnd";
      r9 = make5169(r1);
      H.own(r11, r10, r9, false);
      r10 = "__getListMetrics";
      r9 = make5170(r1);
      H.own(r11, r10, r9, false);
      r10 = "_updateViewableItems";
      r9 = make5171(r1);
      H.own(r11, r10, r9, false);
      r6[18] = r3;
      r6[19] = r3;
      r7 = r7[15];
      r7 = Reflect.apply(r8, r1, [r7]);
      r7 = r7.VirtualizedListContext;
      H.own(r3, "contextType", r7);
      r8 = r5.StyleSheet;
      r7 = r8.create;
      r5 = {verticallyInverted: null, horizontallyInverted: null, debug: null, debugOverlayBase: null, debugOverlay: null, debugOverlayFrame: null, debugOverlayFrameLast: null, debugOverlayFrameVis: null};
      r9 = {transform: null};
      r10 = [];
      r11 = {scale: -1};
      r10[0] = r11;
      r9.transform = r10;
      r5.verticallyInverted = r9;
      r9 = {transform: null};
      r10 = [];
      r11 = {scaleX: -1};
      r10[0] = r11;
      r9.transform = r10;
      r5.horizontallyInverted = r9;
      r9 = {flex: 1};
      r5.debug = r9;
      r9 = {position: "absolute", top: 0, right: 0};
      r5.debugOverlayBase = r9;
      r9 = {bottom: 0, width: 20, borderColor: "blue", borderWidth: 1};
      r5.debugOverlay = r9;
      r9 = {left: 0, backgroundColor: "orange"};
      r5.debugOverlayFrame = r9;
      r9 = {left: 0, borderColor: "green", borderWidth: 2};
      r5.debugOverlayFrameLast = r9;
      r9 = {left: 0, borderColor: "red", borderWidth: 2};
      r5.debugOverlayFrameVis = r9;
      r5 = Reflect.apply(r7, r8, [r5]);
      r6[17] = r5;
      r4.default = r3;
      return r1;
    }, env);
  }

  // F5112 · VirtualizedList
  function make5112(env) {
    return H.capture(function VirtualizedList(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = arg1;
            r7 = new.target;
            r4 = r5[19];
            r4 = H.proto(r4);
            r6 = void 0;
            r18 = r6;
            r17 = r8;
            r4 = Reflect.construct(r4, [r17], r7);
            r4 = H.isObject(r4) ? r4 : r6;
            r6 = H.EMPTY;
            if (r6 !== H.EMPTY) H.invalid('Repeated super call');
            r6 = H.scope(env);
            r6[0] = r4;
            r7 = make19690(r6);
            H.own(r4, "_getScrollMetrics", r7);
            r7 = make19691(r6);
            H.own(r4, "_getOutermostParentListRef", r7);
            r7 = make19692(r6);
            H.own(r4, "_registerAsNestedChild", r7);
            r7 = make19693(r6);
            H.own(r4, "_unregisterAsNestedChild", r7);
            r7 = make19694(r6);
            H.own(r4, "_getCellVisibilityByKey", r7);
            r7 = make19695(r6);
            H.own(r4, "_onParentViewportChanged", r7);
            r7 = make19696(r6);
            H.own(r4, "_onUpdateSeparators", r7);
            r10 = void 0;
            r7 = make19697(r10);
            H.own(r4, "_getSpacerKey", r7);
            r7 = {};
            H.own(r4, "_cellRefs", r7);
            r7 = r5[6];
            r7 = r7.default;
            r9 = void 0;
            r18 = r9;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r9;
            H.own(r4, "_listMetrics", r7);
            r1 = 0;
            H.own(r4, "_footerLength", r1);
            r3 = false;
            H.own(r4, "_hasTriggeredInitialScrollToIndex", r3);
            H.own(r4, "_hasInteracted", r3);
            H.own(r4, "_hasMore", r3);
            r7 = {};
            H.own(r4, "_hasWarned", r7);
            H.own(r4, "_headerLength", r1);
            H.own(r4, "_hiPriInProgress", r3);
            H.own(r4, "_hiPriUpdateId", r1);
            r7 = globalThis;
            r7 = H.globalValue("Map");
            r9 = void 0;
            r18 = r9;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r9;
            H.own(r4, "_indicesToKeys", r7);
            H.own(r4, "_isAncestorSuppressed", r3);
            r2 = null;
            H.own(r4, "_lastFocusedCellKey", r2);
            r7 = r5[4];
            r7 = r7.default;
            r9 = void 0;
            r18 = r9;
            r7 = Reflect.construct(r7, []);
            r7 = H.isObject(r7) ? r7 : r9;
            H.own(r4, "_nestedChildLists", r7);
            H.own(r4, "_crossOrientationChildLists", r2);
            H.own(r4, "_parentRegistration", r2);
            H.own(r4, "_offsetFromParentVirtualizedList", r1);
            H.own(r4, "_hasPendingStateUpdate", r3);
            H.own(r4, "_pendingViewabilityUpdate", r3);
            H.own(r4, "_prevParentOffset", r1);
            r7 = {crossAxisLength: 0, dOffset: 0, dt: 10, offset: 0, timestamp: 0, velocity: 0, visibleLength: 0, zoomScale: 1};
            H.own(r4, "_scrollMetrics", r7);
            H.own(r4, "_scrollRef", r2);
            H.own(r4, "_sentStartForContentLength", r1);
            H.own(r4, "_sentEndForContentLength", r1);
            H.own(r4, "_updateCellsToRenderTimeoutID", r2);
            r7 = [];
            H.own(r4, "_viewabilityTuples", r7);
            r7 = make19698(r6);
            H.own(r4, "_captureScrollRef", r7);
            r7 = make19699(r6);
            H.own(r4, "_defaultRenderScrollComponent", r7);
            r7 = make19700(r6);
            H.own(r4, "_onCellLayout", r7);
            r7 = make19701(r6);
            H.own(r4, "_onCellFocusCapture", r7);
            r7 = make19702(r6);
            H.own(r4, "_onCellUnmount", r7);
            r7 = make19703(r6);
            H.own(r4, "_onLayout", r7);
            r7 = make19704(r6);
            H.own(r4, "_onLayoutEmpty", r7);
            r7 = make19705(r6);
            H.own(r4, "_onLayoutFooter", r7);
            r7 = make19706(r6);
            H.own(r4, "_onLayoutHeader", r7);
            r7 = make19707(r6);
            H.own(r4, "_onContentSizeChange", r7);
            r7 = make19708(r6);
            H.own(r4, "_convertParentScrollMetrics", r7);
            r7 = make19709(r6);
            H.own(r4, "_onScroll", r7);
            r7 = make19710(r6);
            H.own(r4, "_onScrollBeginDrag", r7);
            r7 = make19711(r6);
            H.own(r4, "_onScrollEndDrag", r7);
            r7 = make19712(r6);
            H.own(r4, "_onMomentumScrollBegin", r7);
            r7 = make19713(r6);
            H.own(r4, "_onMomentumScrollEnd", r7);
            r7 = make19714(r6);
            H.own(r4, "_updateCellsToRender", r7);
            r7 = make19715(r5);
            H.own(r4, "_createViewToken", r7);
            r6 = make19716(r6);
            H.own(r4, "_getNonViewportRenderRegions", r6);
            r6 = r4._checkProps;
            r6 = Reflect.apply(r6, r4, [r8]);
            r6 = r5[5];
            r9 = r6.default;
            r17 = r4._listMetrics;
            r7 = void 0;
            r18 = r7;
            r6 = Reflect.construct(r9, [r17]);
            r6 = H.isObject(r6) ? r6 : r7;
            r4._fillRateHelper = r6;
            r6 = r4.props;
            r7 = r6.viewabilityConfigCallbackPairs;
            r6 = r4.props;
            if (r7) { block = 740; continue; }
            r12 = r6.onViewableItemsChanged;
            r15 = r6.viewabilityConfig;
            if (!r12) { block = 767; continue; }
            r11 = r4._viewabilityTuples;
            r9 = r11.push;
            r7 = {viewabilityHelper: null, onViewableItemsChanged: null};
            r13 = r5[7];
            r13 = r13.default;
            r14 = void 0;
            r18 = r14;
            r17 = r15;
            r13 = Reflect.construct(r13, [r17]);
            r13 = H.isObject(r13) ? r13 : r14;
            r7.viewabilityHelper = r13;
            r7.onViewableItemsChanged = r12;
            r7 = Reflect.apply(r9, r11, [r7]);
            block = 767; continue;
          case 740:
            r9 = r6.viewabilityConfigCallbackPairs;
            r7 = r9.map;
            r6 = make19717(r5);
            r6 = Reflect.apply(r7, r9, [r6]);
            r4._viewabilityTuples = r6;
          case 767:
            r9 = r5[18];
            r5 = r9._initialRenderRegion;
            r7 = Reflect.apply(r5, r9, [r8]);
            r5 = r4.props;
            r5 = r5.maintainVisibleContentPosition;
            r3 = r5 == r2;
            r10 = void 0;
            if (r3) { block = 808; continue; }
            r10 = r5.minIndexForVisible;
          case 808:
            if (!(r10 == r2)) { block = 814; continue; }
            r10 = 0;
          case 814:
            r5 = {cellsAroundViewport: null, renderMask: null, firstVisibleItemKey: null, pendingScrollUpdateCount: null};
            r5.cellsAroundViewport = r7;
            r6 = r9._createRenderMask;
            r6 = Reflect.apply(r6, r9, [r8, r7]);
            r5.renderMask = r6;
            r8 = r4.props;
            r7 = r8.getItemCount;
            r6 = r4.props;
            r6 = r6.data;
            r6 = Reflect.apply(r7, r8, [r6]);
            r3 = r6 > r10;
            r6 = null;
            if (!r3) { block = 896; continue; }
            r8 = r9._getItemKey;
            r7 = r4.props;
            r6 = Reflect.apply(r8, r9, [r7, r10]);
          case 896:
            r5.firstVisibleItemKey = r6;
            r6 = r4.props;
            r6 = r6.initialScrollIndex;
            r2 = r6 != r2;
            r0 = 0;
            if (!r2) { block = 943; continue; }
            r6 = r4.props;
            r6 = r6.initialScrollIndex;
            r2 = r6 > r1;
            r0 = 0;
            if (!r2) { block = 943; continue; }
            r0 = 1;
          case 943:
            r5.pendingScrollUpdateCount = r0;
            r4.state = r5;
            return r4;
        }
      }
    }, env);
  }

  // F5113 · scrollToEnd
  function make5113(env) {
    return H.capture(function scrollToEnd(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r7 = true;
      if (r3) {
        r7 = r3.animated;
      }
      r5 = this;
      r6 = r5.props;
      r4 = r6.getItemCount;
      r3 = r5.props;
      r3 = r3.data;
      r3 = Reflect.apply(r4, r6, [r3]);
      r0 = 1;
      r1 = r3 - r0;
      r0 = 0;
      if (!(r1 < r0)) {
        r6 = r5._listMetrics;
        r4 = r6.getCellMetricsApprox;
        r3 = r5.props;
        r3 = Reflect.apply(r4, r6, [r1, r3]);
        r4 = globalThis;
        r6 = H.globalValue("Math");
        r4 = r6.max;
        r8 = r3.offset;
        r3 = r3.length;
        r8 = r8 + r3;
        r3 = r5._footerLength;
        r8 = r8 + r3;
        r3 = r5._scrollMetrics;
        r3 = r3.visibleLength;
        r3 = r8 - r3;
        r6 = Reflect.apply(r4, r6, [r0, r3]);
        r4 = r5.scrollToOffset;
        r3 = {animated: null, offset: null};
        r3.animated = r7;
        r3.offset = r6;
        r3 = Reflect.apply(r4, r5, [r3]);
        r2 = void 0;
        return r2;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F5114 · scrollToIndex
  function make5114(env) {
    return H.capture(function scrollToIndex(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r6 = this;
      r4 = arg1;
      r5 = r6.props;
      r15 = r5.data;
      r12 = r5.getItemCount;
      r10 = r5.getItemLayout;
      r9 = r5.onScrollToIndexFailed;
      r7 = r4.animated;
      r14 = r4.index;
      r5 = r4.viewOffset;
      r11 = r4.viewPosition;
      r4 = env;
      r4 = r4[9];
      r17 = r4.default;
      r1 = 0;
      r2 = r14 >= r1;
      r8 = globalThis;
      r13 = H.globalValue("HermesInternal");
      r18 = r13.concat;
      r13 = " but minimum is 0";
      r16 = "scrollToIndex out of range: requested index ";
      r13 = Reflect.apply(r18, r16, [r14, r13]);
      r3 = void 0;
      r13 = Reflect.apply(r17, r3, [r2, r13]);
      r17 = r4.default;
      r13 = Reflect.apply(r12, r3, [r15]);
      r0 = 1;
      r2 = r13 >= r0;
      r20 = Reflect.apply(r12, r3, [r15]);
      r13 = H.globalValue("HermesInternal");
      r19 = r13.concat;
      r18 = " but minimum is 1";
      r13 = "scrollToIndex out of range: item length ";
      r13 = Reflect.apply(r19, r13, [r20, r18]);
      r13 = Reflect.apply(r17, r3, [r2, r13]);
      r13 = r4.default;
      r17 = Reflect.apply(r12, r3, [r15]);
      r2 = r14 < r17;
      r12 = Reflect.apply(r12, r3, [r15]);
      r0 = r12 - r0;
      r12 = H.globalValue("HermesInternal");
      r15 = r12.concat;
      r12 = " is out of 0 to ";
      r12 = Reflect.apply(r15, r16, [r14, r12, r0]);
      r12 = Reflect.apply(r13, r3, [r2, r12]);
      if (!(r10)) {
        r12 = r6._listMetrics;
        r10 = r12.getHighestMeasuredCellIndex;
        r10 = Reflect.apply(r10, r12, []);
        if (!(!(r14 > r10))) {
          r10 = r4.default;
          r2 = !r9;
          r4 = "scrollToIndex should be used in conjunction with getItemLayout or onScrollToIndexFailed, otherwise there is no way to know the location of offscreen indices or handle failures.";
          r2 = !r2;
          r4 = Reflect.apply(r10, r3, [r2, r4]);
          r4 = {averageItemLength: null, highestMeasuredFrameIndex: null, index: null};
          r12 = r6._listMetrics;
          r10 = r12.getAverageCellLength;
          r10 = Reflect.apply(r10, r12, []);
          r4.averageItemLength = r10;
          r12 = r6._listMetrics;
          r10 = r12.getHighestMeasuredCellIndex;
          r10 = Reflect.apply(r10, r12, []);
          r4.highestMeasuredFrameIndex = r10;
          r4.index = r14;
          r4 = Reflect.apply(r9, r3, [r4]);
          return r3;
        }
      }
      r12 = r6._listMetrics;
      r10 = r12.getCellMetricsApprox;
      r9 = H.globalValue("Math");
      r4 = r9.floor;
      r9 = Reflect.apply(r4, r9, [r14]);
      r4 = r6.props;
      r4 = Reflect.apply(r10, r12, [r9, r4]);
      r9 = H.globalValue("Math");
      r8 = r9.max;
      r13 = r6._listMetrics;
      r12 = r13.getCellOffsetApprox;
      r10 = r6.props;
      r10 = Reflect.apply(r12, r13, [r14, r10]);
      if (!(r11)) {
        r11 = 0;
      }
      r12 = r6._scrollMetrics;
      r12 = r12.visibleLength;
      r4 = r4.length;
      r4 = r12 - r4;
      r4 = r11 * r4;
      r4 = r10 - r4;
      r4 = Reflect.apply(r8, r9, [r1, r4]);
      if (!(r5)) {
        r5 = 0;
      }
      r8 = r4 - r5;
      r5 = r6.scrollToOffset;
      r4 = {offset: null, animated: null};
      r4.offset = r8;
      r4.animated = r7;
      r4 = Reflect.apply(r5, r6, [r4]);
      return r3;
    }, env);
  }

  // F5115 · scrollToItem
  function make5115(env) {
    return H.capture(function scrollToItem(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = this;
            r9 = arg1;
            r11 = r9.item;
            r6 = r8.props;
            r10 = r6.data;
            r7 = r6.getItem;
            r6 = r6.getItemCount;
            r4 = void 0;
            r6 = Reflect.apply(r6, r4, [r10]);
            r0 = 0;
            r5 = r0 < r6;
            r2 = 1;
            if (!r5) { block = 104; continue; }
          case 52:
            r12 = Reflect.apply(r7, r4, [r10, r0]);
            r1 = r0;
            if (r12 === r11) { block = 75; continue; }
            r0 = r1 + r2;
            if (r0 < r6) { block = 52; continue; }
            block = 104; continue;
          case 75:
            r7 = r8.scrollToIndex;
            r6 = {};
            r14 = r6;
            r13 = r9;
            r9 = H.spread(r14, r13);
            H.own(r6, "index", r1);
            r6 = Reflect.apply(r7, r8, [r6]);
          case 104:
            return r4;
        }
      }
    }, env);
  }

  // F5116 · scrollToOffset
  function make5116(env) {
    return H.capture(function scrollToOffset(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = this;
      r1 = arg1;
      r4 = r1.animated;
      r5 = r1.offset;
      r3 = r6._scrollRef;
      r0 = null;
      if (!(r3 == r0)) {
        r1 = r3.scrollTo;
        if (!(r1 == r0)) {
          r1 = r6._isHorizontalRTL;
          r1 = Reflect.apply(r1, r6, []);
          if (r1) {
            r2 = r6._listMetrics;
            r1 = r2.hasContentLength;
            r1 = Reflect.apply(r1, r2, []);
            if (!(r1)) {
              r0 = void 0;
              return r0;
            }
          }
          r2 = r3.scrollTo;
          r1 = {animated: null};
          r1.animated = r4;
          r4 = r6._scrollToParamsFromOffset;
          r7 = Reflect.apply(r4, r6, [r5]);
          r8 = r1;
          r4 = H.spread(r8, r7);
          r1 = Reflect.apply(r2, r3, [r1]);
          r0 = void 0;
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5117 · _scrollToParamsFromOffset
  function make5117(env) {
    return H.capture(function _scrollToParamsFromOffset(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = this;
            r3 = arg1;
            r1 = r0._orientation;
            r2 = Reflect.apply(r1, r0, []);
            r1 = r2.horizontal;
            r2 = r2.rtl;
            if (!r1) { block = 34; continue; }
            if (r2) { block = 64; continue; }
          case 34:
            if (r1) { block = 49; continue; }
            r1 = {y: null};
            r1.y = r3;
            block = 62; continue;
          case 49:
            r2 = {x: null};
            r2.x = r3;
            r1 = r2;
          case 62:
            return r1;
          case 64:
            r2 = r0._listMetrics;
            r1 = r2.cartesianOffset;
            r0 = r0._scrollMetrics;
            r0 = r0.visibleLength;
            r0 = r3 + r0;
            r1 = Reflect.apply(r1, r2, [r0]);
            r0 = {x: null};
            r0.x = r1;
            return r0;
        }
      }
    }, env);
  }

  // F5118 · recordInteraction
  function make5118(env) {
    return H.capture(function recordInteraction() {
      "use strict";
      const get__nestedChildLists = this._nestedChildLists;
      const get_forEach = get__nestedChildLists.forEach;
      const value = make19718(void 0);
      Reflect.apply(get_forEach, get__nestedChildLists, [value]);
      const get__viewabilityTuples = this._viewabilityTuples;
      const get_forEach2 = get__viewabilityTuples.forEach;
      const value2 = make19719(void 0);
      Reflect.apply(get_forEach2, get__viewabilityTuples, [value2]);
      const get__updateViewableItems = this._updateViewableItems;
      const get_props = this.props;
      const get_state = this.state;
      const get_cellsAroundViewport = get_state.cellsAroundViewport;
      Reflect.apply(get__updateViewableItems, this, [get_props, get_cellsAroundViewport]);
      return void 0;
    }, env);
  }

  // F5119 · flashScrollIndicators
  function make5119(env) {
    return H.capture(function flashScrollIndicators() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = this;
      r2 = r1._scrollRef;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = r1._scrollRef;
        r1 = r2.flashScrollIndicators;
        r1 = Reflect.apply(r1, r2, []);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5120 · getScrollResponder
  function make5120(env) {
    return H.capture(function getScrollResponder() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r2 = r1._scrollRef;
            if (!r2) { block = 27; continue; }
            r2 = r1._scrollRef;
            r2 = r2.getScrollResponder;
            if (r2) { block = 31; continue; }
          case 27:
            r0 = void 0;
            return r0;
          case 31:
            r2 = r1._scrollRef;
            r1 = r2.getScrollResponder;
            r1 = Reflect.apply(r1, r2, []);
            return r1;
        }
      }
    }, env);
  }

  // F5121 · getScrollableNode
  function make5121(env) {
    return H.capture(function getScrollableNode() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r2 = r1._scrollRef;
            if (!r2) { block = 27; continue; }
            r2 = r1._scrollRef;
            r2 = r2.getScrollableNode;
            if (r2) { block = 55; continue; }
          case 27:
            r2 = env;
            r2 = r2[13];
            r3 = r2.findNodeHandle;
            r2 = r1._scrollRef;
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            return r2;
          case 55:
            r2 = r1._scrollRef;
            r1 = r2.getScrollableNode;
            r1 = Reflect.apply(r1, r2, []);
            return r1;
        }
      }
    }, env);
  }

  // F5122 · getScrollRef
  function make5122(env) {
    return H.capture(function getScrollRef() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = this;
            r1 = r0._scrollRef;
            if (!r1) { block = 27; continue; }
            r1 = r0._scrollRef;
            r1 = r1.getScrollRef;
            if (r1) { block = 35; continue; }
          case 27:
            r1 = r0._scrollRef;
            return r1;
          case 35:
            r1 = r0._scrollRef;
            r0 = r1.getScrollRef;
            r0 = Reflect.apply(r0, r1, []);
            return r0;
        }
      }
    }, env);
  }

  // F5123 · setNativeProps
  function make5123(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r2 = r1._scrollRef;
      if (r2) {
        r3 = arg1;
        r2 = r1._scrollRef;
        r1 = r2.setNativeProps;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5124 · _getCellKey
  function make5124(env) {
    return H.capture(function _getCellKey() {
      "use strict";
      var r0, r1, r2;
      r1 = this;
      r2 = r1.context;
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2.cellKey;
      }
      if (!(r1)) {
        r1 = "rootList";
      }
      return r1;
    }, env);
  }

  // F5125 · hasMore
  function make5125(env) {
    return H.capture(function hasMore() {
      "use strict";
      return this._hasMore;
    }, env);
  }

  // F5126 · _notifyCrossOrientationChildren
  function make5126(env) {
    return H.capture(function _notifyCrossOrientationChildren() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r2 = H.scope(env);
      r2[3] = r3;
      r4 = arguments[0];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = false;
      }
      r2[1] = r4;
      r4 = arguments[1];
      if (!(!(r4 === r1))) {
        r5 = r3.state;
        r4 = r5.pendingScrollUpdateCount;
      }
      r2[2] = r4;
      r0 = null;
      r2[0] = r0;
      r5 = r3._crossOrientationChildLists;
      if (!(r5 == r0)) {
        r4 = r5.forEach;
        r3 = make19720(r2);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r3 = r2[0];
      if (!(!(r3 == r0))) {
        return r1;
      }
      r2 = r2[0];
      r2 = r2.value;
      throw r2;
    }, env);
  }

  // F5127 · _updateChildSuppression
  function make5127(env) {
    return H.capture(function _updateChildSuppression(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r4 = arg3;
              r0 = r2.lastSuppressed;
              if (r0 === r4) { block = 56; continue; }
              r1 = r2.lastSuppressed;
              r2.lastSuppressed = r4;
              handler = 46;
              r3 = arg2;
              r0 = r3._onParentViewportChanged;
              r0 = Reflect.apply(r0, r3, [r4]);
              handler = -1;
              r0 = void 0;
              return r0;
            case 46:
              handler = -1;
              r0 = caught;
              r2.lastSuppressed = r1;
              throw r0;
            case 56:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F5128 · _shouldSuppressViewableItems
  function make5128(env) {
    return H.capture(function _shouldSuppressViewableItems() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r4 = r3._isAncestorSuppressed;
      if (!(r4)) {
        r6 = r3.context;
        r0 = null;
        r2 = r6 == r0;
        r1 = void 0;
        r4 = void 0;
        if (!(r2)) {
          r4 = r6.cellKey;
        }
        if (!(r4 == r0)) {
          r4 = env;
          r5 = r6.horizontal;
          r2 = !r5;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[16];
          r4 = Reflect.apply(r5, r1, [r4]);
          r4 = r4.horizontalOrDefault;
          r3 = r3.props;
          r3 = r3.horizontal;
          r3 = Reflect.apply(r4, r1, [r3]);
          r2 = !r2;
          if (!(r2 === r3)) {
            r5 = r6.getCellVisibilityByKey;
            r0 = r5 == r0;
            r3 = void 0;
            if (!(r0)) {
              r4 = r6.cellKey;
              r3 = Reflect.apply(r5, r6, [r4]);
            }
            r0 = false;
            r0 = r3 === r0;
            return r0;
          }
          r0 = false;
          return r0;
        }
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F5129 · _checkProps
  function make5129(env) {
    return H.capture(function _checkProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r9 = r5.onScroll;
            r8 = r5.windowSize;
            r4 = r5.getItemCount;
            r3 = r5.data;
            r5 = r5.initialScrollIndex;
            r7 = r6[9];
            r10 = r7.default;
            r1 = !r9;
            if (!r9) { block = 59; continue; }
            r9 = r9.__isNative;
            r1 = !r9;
          case 59:
            r9 = "Components based on VirtualizedList must be wrapped with Animated.createAnimatedComponent to support native onScroll events with useNativeDriver";
            r2 = void 0;
            r9 = Reflect.apply(r10, r2, [r1, r9]);
            r7 = r7.default;
            r9 = r6[0];
            r6 = r6[1];
            r6 = r6[16];
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.windowSizeOrDefault;
            r6 = Reflect.apply(r6, r2, [r8]);
            r0 = 0;
            r1 = r6 > r0;
            r6 = "VirtualizedList: The windowSize prop must be present and set to a value greater than 0.";
            r6 = Reflect.apply(r7, r2, [r1, r6]);
            r4 = Reflect.apply(r4, r2, [r3]);
            r1 = null;
            if (r5 == r1) { block = 188; continue; }
            r3 = this;
            r6 = r3._hasTriggeredInitialScrollToIndex;
            if (r6) { block = 188; continue; }
            if (r5 < r0) { block = 159; continue; }
            if (!(r4 > r0)) { block = 188; continue; }
            if (!(r5 >= r4)) { block = 188; continue; }
          case 159:
            r4 = r3._hasWarned;
            r4 = r4.initialScrollIndex;
            if (r4) { block = 188; continue; }
            r3 = r3._hasWarned;
            r1 = true;
            r3.initialScrollIndex = r1;
          case 188:
            return r2;
        }
      }
    }, env);
  }

  // F5130 · _findItemIndexWithKey
  function make5130(env) {
    return H.capture(function _findItemIndexWithKey(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r9 = arg1;
            r8 = arg2;
            r6 = arg3;
            r11 = r9.getItemCount;
            r7 = r9.data;
            r7 = Reflect.apply(r11, r9, [r7]);
            r5 = null;
            if (r6 == r5) { block = 64; continue; }
            r1 = 0;
            if (!(r6 >= r1)) { block = 64; continue; }
            if (!(r6 < r7)) { block = 64; continue; }
            r12 = r10[18];
            r11 = r12._getItemKey;
            r11 = Reflect.apply(r11, r12, [r9, r6]);
            if (r11 === r8) { block = 111; continue; }
          case 64:
            r0 = 0;
            r4 = r0 < r7;
            r2 = 1;
            if (!r4) { block = 107; continue; }
          case 76:
            r12 = r10[18];
            r11 = r12._getItemKey;
            r11 = Reflect.apply(r11, r12, [r9, r0]);
            r1 = r0;
            if (r11 === r8) { block = 109; continue; }
            r0 = r1 + r2;
            if (r0 < r7) { block = 76; continue; }
          case 107:
            return r5;
          case 109:
            return r1;
          case 111:
            return r6;
        }
      }
    }, env);
  }

  // F5131 · _getItemKey
  function make5131(env) {
    return H.capture(function _getItemKey(arg1, arg2) {
      "use strict";
      const get_getItem = arg1.getItem;
      const get_data = arg1.data;
      const value = Reflect.apply(get_getItem, arg1, [get_data, arg2]);
      const value2 = env[18];
      const get__keyExtractor = value2._keyExtractor;
      return Reflect.apply(get__keyExtractor, value2, [value, arg2, arg1]);
    }, env);
  }

  // F5132 · _computeCellsUpdate
  function make5132(env) {
    return H.capture(function _computeCellsUpdate(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = arg2;
            r1 = arg3;
            r4 = r7._adjustCellsAroundViewport;
            r3 = r1.cellsAroundViewport;
            r2 = r1.pendingScrollUpdateCount;
            r3 = Reflect.apply(r4, r7, [r6, r3, r2]);
            r2 = env;
            r5 = r2[18];
            r4 = r5._createRenderMask;
            r2 = r7._getNonViewportRenderRegions;
            r2 = Reflect.apply(r2, r7, [r6]);
            r2 = Reflect.apply(r4, r5, [r6, r3, r2]);
            r5 = r3.first;
            r4 = r1.cellsAroundViewport;
            r4 = r4.first;
            if (!(r5 === r4)) { block = 129; continue; }
            r5 = r3.last;
            r4 = r1.cellsAroundViewport;
            r4 = r4.last;
            if (!(r5 === r4)) { block = 129; continue; }
            r4 = r2.equals;
            r1 = r1.renderMask;
            r1 = Reflect.apply(r4, r2, [r1]);
            if (r1) { block = 145; continue; }
          case 129:
            r1 = {cellsAroundViewport: null, renderMask: null};
            r1.cellsAroundViewport = r3;
            r1.renderMask = r2;
            return r1;
          case 145:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F5133 · _createRenderMask
  function make5133(env) {
    return H.capture(function _createRenderMask(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r5 = arg1;
              r1 = arg2;
              r3 = r5.getItemCount;
              r0 = r5.data;
              r3 = Reflect.apply(r3, r5, [r0]);
              r0 = r2[9];
              r7 = r0.default;
              r0 = r1.first;
              r6 = 0;
              r4 = r0 >= r6;
              if (!r4) { block = 72; continue; }
              r8 = r1.last;
              r9 = r1.first;
              r0 = 1;
              r0 = r9 - r0;
              r4 = r8 >= r0;
            case 72:
              handler = -1;
              if (!r4) { block = 85; continue; }
              r0 = r1.last;
              r4 = r0 < r3;
            case 85:
              handler = -1;
              r16 = r1.first;
              r14 = r1.last;
              r0 = globalThis;
              r0 = H.globalValue("HermesInternal");
              r10 = r0.concat;
              r13 = "]\" was passed to VirtualizedList._createRenderMask";
              r15 = ", ";
              r17 = "Invalid cells around viewport \"[";
              r0 = Reflect.apply(r10, r17, [r16, r15, r14, r13]);
              r8 = void 0;
              r0 = Reflect.apply(r7, r8, [r4, r0]);
              r4 = r2[0];
              r0 = r2[1];
              r0 = r0[17];
              r0 = Reflect.apply(r4, r8, [r0]);
              r0 = r0.CellRenderMask;
              r4 = void 0;
              r17 = r4;
              r16 = r3;
              r0 = Reflect.construct(r0, [r16]);
              r0 = H.isObject(r0) ? r0 : r4;
              if (!(r3 > r6)) { block = 357; continue; }
              r7 = arg3;
              r9 = [];
              r9[0] = r1;
              r3 = null;
              if (!(r7 == r3)) { block = 207; continue; }
              r7 = [];
            case 207:
              handler = -1;
              r14 = 1;
              r16 = r9;
              r15 = r7;
              r4 = H.append(r16, r15, r14);
              r4 = r9;
              r7 = H.begin(r4);
            case 226:
              handler = -1;
              r9 = r4;
              step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
              r9 = r7;
              if (r9 === r8) { block = 260; continue; }
              handler = 253;
              r9 = r0.addCells;
              r9 = Reflect.apply(r9, r0, [r10]);
              block = 226; continue;
            case 253:
              handler = -1;
              r4 = caught;
              H.close(r7, true);
              throw r4;
            case 260:
              handler = -1;
              r4 = r5.initialScrollIndex;
              if (r4 == r3) { block = 280; continue; }
              r4 = r5.initialScrollIndex;
              if (!(r4 <= r6)) { block = 306; continue; }
            case 280:
              handler = -1;
              r7 = r2[18];
              r4 = r7._initialRenderRegion;
              r7 = Reflect.apply(r4, r7, [r5]);
              r4 = r0.addCells;
              r4 = Reflect.apply(r4, r0, [r7]);
            case 306:
              handler = -1;
              r4 = r5.stickyHeaderIndices;
              if (r4 == r3) { block = 357; continue; }
              r3 = r4.length;
              if (!(r3 > r6)) { block = 357; continue; }
              r3 = r2[18];
              r2 = r3._ensureClosestStickyHeader;
              r13 = r1.first;
              r17 = r3;
              r16 = r5;
              r15 = r4;
              r14 = r0;
              r1 = Reflect.apply(r2, r17, [r16, r15, r14, r13]);
            case 357:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F5134 · _initialRenderRegion
  function make5134(env) {
    return H.capture(function _initialRenderRegion(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = arg1;
      r6 = r4.getItemCount;
      r5 = r4.data;
      r8 = Reflect.apply(r6, r4, [r5]);
      r6 = globalThis;
      r10 = H.globalValue("Math");
      r7 = r10.max;
      r12 = H.globalValue("Math");
      r11 = r12.min;
      r1 = 1;
      r0 = r8 - r1;
      r14 = H.globalValue("Math");
      r13 = r14.floor;
      r5 = r4.initialScrollIndex;
      r3 = null;
      if (!(!(r5 == r3))) {
        r5 = 0;
      }
      r9 = env;
      r5 = Reflect.apply(r13, r14, [r5]);
      r5 = Reflect.apply(r11, r12, [r0, r5]);
      r0 = 0;
      r5 = Reflect.apply(r7, r10, [r0, r5]);
      r7 = H.globalValue("Math");
      r6 = r7.min;
      r10 = r9[0];
      r9 = r9[1];
      r9 = r9[16];
      r3 = void 0;
      r9 = Reflect.apply(r10, r3, [r9]);
      r9 = r9.initialNumToRenderOrDefault;
      r4 = r4.initialNumToRender;
      r4 = Reflect.apply(r9, r3, [r4]);
      r4 = r5 + r4;
      r4 = Reflect.apply(r6, r7, [r8, r4]);
      r1 = r4 - r1;
      r4 = {first: null, last: null};
      r4.first = r5;
      r4.last = r1;
      return r4;
    }, env);
  }

  // F5135 · _ensureClosestStickyHeader
  function make5135(env) {
    return H.capture(function _ensureClosestStickyHeader(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r6 = r6.ListHeaderComponent;
            r0 = 0;
            r3 = 0;
            if (!r6) { block = 19; continue; }
            r3 = 1;
          case 19:
            r11 = arg2;
            r6 = arg4;
            r10 = r6 + r3;
            r6 = r11.length;
            r5 = r0 < r6;
            r4 = null;
            r2 = 1;
            r9 = globalThis;
            r0 = 0;
            r8 = null;
            r6 = null;
            if (!r5) { block = 134; continue; }
          case 54:
            r7 = r11[r0];
            r13 = H.globalValue("Number");
            r12 = r13.isInteger;
            r14 = Reflect.apply(r12, r13, [r7]);
            r1 = r0;
            r13 = r8;
            r12 = r13;
            if (!r14) { block = 115; continue; }
            r12 = r13;
            if (!(r7 < r10)) { block = 115; continue; }
            r12 = r13;
            if (!(r7 >= r3)) { block = 115; continue; }
            if (r13 == r4) { block = 112; continue; }
            r12 = r13;
            if (!(r7 > r12)) { block = 115; continue; }
          case 112:
            r12 = r7;
          case 115:
            r0 = r1 + r2;
            r7 = r11.length;
            r8 = r12;
            r6 = r8;
            if (r0 < r7) { block = 54; continue; }
          case 134:
            if (r6 == r4) { block = 170; continue; }
            r8 = arg3;
            r3 = r6 - r3;
            r7 = r8.addCells;
            r6 = {first: null, last: null};
            r6.first = r3;
            r6.last = r3;
            r6 = Reflect.apply(r7, r8, [r6]);
          case 170:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F5136 · _adjustCellsAroundViewport
  function make5136(env) {
    return H.capture(function _adjustCellsAroundViewport(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = this;
            r5 = env;
            r8 = arg1;
            r7 = arg2;
            r6 = r8.data;
            r4 = r8.getItemCount;
            r11 = r5[0];
            r10 = r5[1];
            r9 = r10[16];
            r2 = void 0;
            r9 = Reflect.apply(r11, r2, [r9]);
            r12 = r9.onEndReachedThresholdOrDefault;
            r9 = r8.onEndReachedThreshold;
            r15 = Reflect.apply(r12, r2, [r9]);
            r9 = r13._scrollMetrics;
            r16 = r9.offset;
            r12 = r9.visibleLength;
            r14 = r13._listMetrics;
            r9 = r14.getContentLength;
            r9 = Reflect.apply(r9, r14, []);
            r14 = r9 - r12;
            r14 = r14 - r16;
            r1 = 0;
            if (r12 <= r1) { block = 463; continue; }
            if (r9 <= r1) { block = 463; continue; }
            r9 = r8.disableVirtualization;
            if (r9) { block = 306; continue; }
            r9 = arg3;
            if (r9 > r1) { block = 270; continue; }
            r9 = r10[18];
            r9 = Reflect.apply(r11, r2, [r9]);
            r19 = r9.computeWindowedRenderLimits;
            r9 = r10[16];
            r9 = Reflect.apply(r11, r2, [r9]);
            r16 = r9.maxToRenderPerBatchOrDefault;
            r9 = r8.maxToRenderPerBatch;
            r24 = Reflect.apply(r16, r2, [r9]);
            r9 = r10[16];
            r9 = Reflect.apply(r11, r2, [r9]);
            r16 = r9.windowSizeOrDefault;
            r9 = r8.windowSize;
            r23 = Reflect.apply(r16, r2, [r9]);
            r21 = r13._listMetrics;
            r20 = r13._scrollMetrics;
            r26 = void 0;
            r25 = r8;
            r22 = r7;
            r9 = Reflect.apply(r19, r26, [r25, r24, r23, r22, r21, r20]);
            r16 = r5[9];
            r17 = r16.default;
            r18 = r9.last;
            r16 = Reflect.apply(r4, r2, [r6]);
            r3 = r18 < r16;
            r16 = "computeWindowedRenderLimits() should return range in-bounds";
            r16 = Reflect.apply(r17, r2, [r3, r16]);
            block = 400; continue;
          case 270:
            r18 = r7.last;
            r17 = Reflect.apply(r4, r2, [r6]);
            r16 = r7;
            if (!(r18 >= r17)) { block = 304; continue; }
            r18 = r5[18];
            r17 = r18._constrainToItemCount;
            r16 = Reflect.apply(r17, r18, [r7, r8]);
          case 304:
            return r16;
          case 306:
            r12 = r15 * r12;
            r15 = 0;
            if (!(r14 < r12)) { block = 342; continue; }
            r10 = r10[16];
            r10 = Reflect.apply(r11, r2, [r10]);
            r11 = r10.maxToRenderPerBatchOrDefault;
            r10 = r8.maxToRenderPerBatch;
            r15 = Reflect.apply(r11, r2, [r10]);
          case 342:
            r10 = {first: 0, last: null};
            r11 = globalThis;
            r14 = H.globalValue("Math");
            r12 = r14.min;
            r11 = r7.last;
            r11 = r11 + r15;
            r15 = Reflect.apply(r4, r2, [r6]);
            r0 = 1;
            r0 = r15 - r0;
            r11 = Reflect.apply(r12, r14, [r11, r0]);
            r10.last = r11;
            r9 = r10;
          case 400:
            r11 = r13._nestedChildLists;
            r10 = r11.size;
            r10 = Reflect.apply(r10, r11, []);
            if (!(r10 > r1)) { block = 461; continue; }
            r12 = r13._findFirstChildWithMore;
            r11 = r9.first;
            r10 = r9.last;
            r10 = Reflect.apply(r12, r13, [r11, r10]);
            r3 = null;
            if (!(r10 == r3)) { block = 455; continue; }
            r10 = r9.last;
          case 455:
            r9.last = r10;
          case 461:
            return r9;
          case 463:
            r9 = r7.last;
            r6 = Reflect.apply(r4, r2, [r6]);
            r4 = r7;
            if (!(r9 >= r6)) { block = 497; continue; }
            r6 = r5[18];
            r5 = r6._constrainToItemCount;
            r4 = Reflect.apply(r5, r6, [r7, r8]);
          case 497:
            return r4;
        }
      }
    }, env);
  }

  // F5137 · _findFirstChildWithMore
  function make5137(env) {
    return H.capture(function _findFirstChildWithMore(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r4 = arg1;
            r3 = arg2;
            r0 = void 0;
            r1 = null;
            if (!(r4 <= r3)) { block = 73; continue; }
          case 17:
            r6 = r5._indicesToKeys;
            r2 = r6.get;
            r9 = Reflect.apply(r2, r6, [r4]);
            r2 = r4;
            if (r9 == r1) { block = 66; continue; }
            r8 = r5._nestedChildLists;
            r7 = r8.anyInCell;
            r6 = make19721(r0);
            r6 = Reflect.apply(r7, r8, [r9, r6]);
            if (r6) { block = 75; continue; }
          case 66:
            r4 = H.inc(r2);
            if (r4 <= r3) { block = 17; continue; }
          case 73:
            return r1;
          case 75:
            return r2;
        }
      }
    }, env);
  }

  // F5138 · componentDidMount
  function make5138(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      const get__reconcileParentRegistration = this._reconcileParentRegistration;
      Reflect.apply(get__reconcileParentRegistration, this, []);
      return void 0;
    }, env);
  }

  // F5139 · componentWillUnmount
  function make5139(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      const get__unregisterFromParent = this._unregisterFromParent;
      Reflect.apply(get__unregisterFromParent, this, [false]);
      const global_clearTimeout = H.globalValue("clearTimeout");
      const get__updateCellsToRenderTimeoutID = this._updateCellsToRenderTimeoutID;
      global_clearTimeout(get__updateCellsToRenderTimeoutID);
      this._updateCellsToRenderTimeoutID = null;
      const get__viewabilityTuples = this._viewabilityTuples;
      const get_forEach = get__viewabilityTuples.forEach;
      const value = make19722(void 0);
      Reflect.apply(get_forEach, get__viewabilityTuples, [value]);
      const get__fillRateHelper = this._fillRateHelper;
      const get_deactivateAndFlush = get__fillRateHelper.deactivateAndFlush;
      Reflect.apply(get_deactivateAndFlush, get__fillRateHelper, []);
      return void 0;
    }, env);
  }

  // F5140 · getDerivedStateFromProps
  function make5140(env) {
    return H.capture(function getDerivedStateFromProps(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = arg1;
      r3 = arg2;
      r5 = r9.getItemCount;
      r4 = r9.data;
      r7 = Reflect.apply(r5, r9, [r4]);
      r5 = r3.renderMask;
      r4 = r5.numCells;
      r4 = Reflect.apply(r4, r5, []);
      if (!(r7 === r4)) {
        r12 = r3.firstVisibleItemKey;
        r4 = r9.maintainVisibleContentPosition;
        r1 = null;
        r2 = r4 == r1;
        r8 = void 0;
        if (!(r2)) {
          r8 = r4.minIndexForVisible;
        }
        if (!(!(r8 == r1))) {
          r8 = 0;
        }
        r4 = env;
        r6 = r9.getItemCount;
        r5 = r9.data;
        r5 = Reflect.apply(r6, r9, [r5]);
        r2 = r5 > r8;
        r5 = null;
        if (r2) {
          r10 = r4[18];
          r6 = r10._getItemKey;
          r5 = Reflect.apply(r6, r10, [r9, r8]);
        }
        r6 = r9.maintainVisibleContentPosition;
        r2 = r6 != r1;
        r11 = null;
        if (r2) {
          r2 = r12 != r1;
          r11 = null;
          if (r2) {
            r2 = r5 != r1;
            r11 = null;
            if (r2) {
              r11 = null;
              if (!(r5 === r12)) {
                r10 = r3.renderMask;
                r6 = r10.numCells;
                r6 = Reflect.apply(r6, r10, []);
                r6 = r7 - r6;
                r10 = r6 + r8;
                r7 = r4[18];
                r6 = r7._findItemIndexWithKey;
                r7 = Reflect.apply(r6, r7, [r9, r12, r10]);
                r2 = r7 != r1;
                r6 = null;
                if (r2) {
                  r6 = r7 - r8;
                }
                r11 = r6;
              }
            }
          }
        }
        r8 = r4[18];
        r6 = r8._constrainToItemCount;
        r1 = r11 != r1;
        r10 = r3.cellsAroundViewport;
        if (!(r1)) {
          r4 = r10;
        } else {
          r7 = {first: null, last: null};
          r10 = r10.first;
          r10 = r10 + r11;
          r7.first = r10;
          r10 = r3.cellsAroundViewport;
          r10 = r10.last;
          r10 = r10 + r11;
          r7.last = r10;
          r4 = r7;
        }
        r7 = Reflect.apply(r6, r8, [r4, r9]);
        r4 = {cellsAroundViewport: null, renderMask: null, firstVisibleItemKey: null, pendingScrollUpdateCount: null};
        r4.cellsAroundViewport = r7;
        r6 = r8._createRenderMask;
        r6 = Reflect.apply(r6, r8, [r9, r7]);
        r4.renderMask = r6;
        r4.firstVisibleItemKey = r5;
        r5 = 1;
        if (!(r1)) {
          r5 = r3.pendingScrollUpdateCount;
        }
        r4.pendingScrollUpdateCount = r5;
        return r4;
      }
      return r3;
    }, env);
  }

  // F5141 · _pushCells
  function make5141(env) {
    return H.capture(function _pushCells(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r24 = this;
            r23 = env;
            r22 = H.scope(null);
            r21 = arg1;
            r20 = arg2;
            r19 = arg3;
            r18 = arg6;
            r22[0] = r24;
            r7 = r24.props;
            r17 = r7.CellRendererComponent;
            r16 = r7.ItemSeparatorComponent;
            r5 = r7.ListHeaderComponent;
            r15 = r7.ListItemComponent;
            r14 = r7.data;
            r13 = r7.debug;
            r12 = r7.getItem;
            r6 = r7.getItemCount;
            r11 = r7.getItemLayout;
            r10 = r7.horizontal;
            r9 = r7.renderItem;
            r0 = 0;
            if (!r5) { block = 106; continue; }
            r0 = 1;
          case 106:
            r5 = arg4;
            r8 = arg5;
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, [r14]);
            r1 = 1;
            r1 = r6 - r1;
            r6 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r8 = Reflect.apply(r6, r7, [r1, r8]);
            r3 = r5 <= r8;
            r4 = null;
            r7 = r5;
            r6 = void 0;
            r5 = r7;
            if (!r3) { block = 483; continue; }
          case 165:
            r32 = H.scope(r22);
            r34 = Reflect.apply(r12, r2, [r14, r7]);
            r27 = r23[18];
            r26 = r27._keyExtractor;
            r25 = r24.props;
            r26 = Reflect.apply(r26, r27, [r34, r7, r25]);
            r32[0] = r26;
            r27 = r24._indicesToKeys;
            r25 = r27.set;
            r25 = Reflect.apply(r25, r27, [r7, r26]);
            r3 = r19 == r4;
            r35 = r7;
            r33 = r6;
            r25 = r5;
            r27 = void 0;
            if (r3) { block = 253; continue; }
            r29 = r19.has;
            r28 = r35 + r0;
            r27 = Reflect.apply(r29, r19, [r28]);
          case 253:
            if (!r27) { block = 271; continue; }
            r28 = r20.push;
            r27 = r21.length;
            r27 = Reflect.apply(r28, r20, [r27]);
          case 271:
            r31 = r11 == r4;
            if (r31) { block = 281; continue; }
            r31 = r13;
          case 281:
            if (r31) { block = 299; continue; }
            r28 = r24._fillRateHelper;
            r27 = r28.enabled;
            r31 = Reflect.apply(r27, r28, []);
          case 299:
            r28 = r21.push;
            r27 = r23[14];
            r30 = r27.jsx;
            r27 = r23[8];
            r29 = r27.default;
            r27 = {CellRendererComponent: null, ItemSeparatorComponent: null, ListItemComponent: null, cellKey: null, horizontal: null, index: null, inversionStyle: null, item: null, prevCellKey: null, onUpdateSeparators: null, onCellFocusCapture: null, onUnmount: null, ref: null, renderItem: null};
            r27.CellRendererComponent = r17;
            r3 = r35 < r1;
            r36 = void 0;
            if (!r3) { block = 348; continue; }
            r36 = r16;
          case 348:
            r27.ItemSeparatorComponent = r36;
            r27.ListItemComponent = r15;
            r27.cellKey = r26;
            r27.horizontal = r10;
            r27.index = r35;
            r27.inversionStyle = r18;
            r27.item = r34;
            r27.prevCellKey = r33;
            r33 = r24._onUpdateSeparators;
            r27.onUpdateSeparators = r33;
            r33 = r24._onCellFocusCapture;
            r27.onCellFocusCapture = r33;
            r33 = r24._onCellUnmount;
            r27.onUnmount = r33;
            r32 = make30543(r32);
            r27.ref = r32;
            r27.renderItem = r9;
            if (!r31) { block = 445; continue; }
            r32 = {onCellLayout: null};
            r33 = r24._onCellLayout;
            r32.onCellLayout = r33;
            r31 = r32;
          case 445:
            r39 = r27;
            r38 = r31;
            r31 = H.spread(r39, r38);
            r27 = Reflect.apply(r30, r2, [r29, r27, r26]);
            r27 = Reflect.apply(r28, r21, [r27]);
            r7 = H.inc(r25);
            r6 = r26;
            r5 = r7;
            if (r5 <= r8) { block = 165; continue; }
          case 483:
            return r2;
        }
      }
    }, env);
  }

  // F5142 · _constrainToItemCount
  function make5142(env) {
    return H.capture(function _constrainToItemCount(arg1, arg2) {
      "use strict";
      const get_getItemCount = arg2.getItemCount;
      const get_data = arg2.data;
      const value = Reflect.apply(get_getItemCount, arg2, [get_data]);
      const value2 = value - 1;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[16];
      const value6 = value3(value5);
      const get_maxToRenderPerBatchOrDefault = value6.maxToRenderPerBatchOrDefault;
      const get_maxToRenderPerBatch = arg2.maxToRenderPerBatch;
      const value7 = get_maxToRenderPerBatchOrDefault(get_maxToRenderPerBatch);
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const value8 = value2 - value7;
      const value9 = Reflect.apply(get_max, global_Math, [0, value8]);
      const value10 = {first: null, last: null};
      const value11 = env[2];
      const get_default = value11.default;
      const get_first = arg1.first;
      const value12 = get_default(0, get_first, value9);
      value10.first = value12;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const get_last = arg1.last;
      const value13 = Reflect.apply(get_min, global_Math2, [value2, get_last]);
      value10.last = value13;
      return value10;
    }, env);
  }

  // F5143 · _isNestedWithSameOrientation
  function make5143(env) {
    return H.capture(function _isNestedWithSameOrientation() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r5 = r3.context;
      r2 = r5;
      if (r2) {
        r4 = env;
        r5 = r5.horizontal;
        r0 = !r5;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[16];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r4.horizontalOrDefault;
        r3 = r3.props;
        r3 = r3.horizontal;
        r3 = Reflect.apply(r4, r1, [r3]);
        r0 = !r0;
        r2 = r0 === r3;
      }
      r0 = !r2;
      r0 = !r0;
      return r0;
    }, env);
  }

  // F5144 · _reconcileParentRegistration
  function make5144(env) {
    return H.capture(function _reconcileParentRegistration() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r5 = r4.context;
            r1 = null;
            r0 = r5 == r1;
            r2 = void 0;
            r7 = void 0;
            if (r0) { block = 28; continue; }
            r7 = r5.cellKey;
          case 28:
            if (r5 == r1) { block = 295; continue; }
            if (r7 == r1) { block = 295; continue; }
            r3 = env;
            r6 = r3[0];
            r3 = r3[1];
            r3 = r3[16];
            r3 = Reflect.apply(r6, r2, [r3]);
            r6 = r3.horizontalOrDefault;
            r3 = r4.props;
            r3 = r3.horizontal;
            r6 = Reflect.apply(r6, r2, [r3]);
            r3 = r5.horizontal;
            r0 = !r3;
            r0 = !r0;
            r0 = r0 === r6;
            if (r0) { block = 125; continue; }
            r3 = r5.getCellVisibilityByKey;
            if (!(r3 == r1)) { block = 125; continue; }
            r3 = r4._unregisterFromParent;
            r3 = Reflect.apply(r3, r4, []);
            return r2;
          case 125:
            r3 = r4._parentRegistration;
            if (r3 == r1) { block = 197; continue; }
            r8 = r3.cellKey;
            if (!(r8 === r7)) { block = 197; continue; }
            r8 = r3.horizontal;
            if (!(r8 === r6)) { block = 197; continue; }
            r8 = r3.sameOrientation;
            if (!(r8 === r0)) { block = 197; continue; }
            r9 = r3.register;
            r8 = r5.registerAsNestedChild;
            if (!(r9 === r8)) { block = 197; continue; }
            r8 = r3.unregister;
            r3 = r5.unregisterAsNestedChild;
            if (r8 === r3) { block = 293; continue; }
          case 197:
            r3 = r4._unregisterFromParent;
            r1 = false;
            r3 = Reflect.apply(r3, r4, [r1]);
            r8 = r5.registerAsNestedChild;
            r3 = {ref: null, cellKey: null, horizontal: null};
            r3.ref = r4;
            r3.cellKey = r7;
            r3.horizontal = r6;
            r3 = Reflect.apply(r8, r5, [r3]);
            r3 = {cellKey: null, horizontal: null, register: null, sameOrientation: null, unregister: null};
            r3.cellKey = r7;
            r3.horizontal = r6;
            r6 = r5.registerAsNestedChild;
            r3.register = r6;
            r3.sameOrientation = r0;
            r5 = r5.unregisterAsNestedChild;
            r3.unregister = r5;
            r4._parentRegistration = r3;
            return r2;
          case 293:
            return r2;
          case 295:
            r3 = r4._unregisterFromParent;
            r3 = Reflect.apply(r3, r4, []);
            return r2;
        }
      }
    }, env);
  }

  // F5145 · _unregisterFromParent
  function make5145(env) {
    return H.capture(function _unregisterFromParent() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arguments[0];
      r1 = void 0;
      if (!(!(r2 === r1))) {
        r2 = true;
      }
      r3 = this;
      r6 = r3._parentRegistration;
      r0 = null;
      if (!(r6 == r0)) {
        r3._parentRegistration = r0;
        r5 = r6.unregister;
        r4 = {ref: null};
        r4.ref = r3;
        r4 = Reflect.apply(r5, r6, [r4]);
      }
      if (r2) {
        r2 = r3._isAncestorSuppressed;
        if (r2) {
          r2 = r3._onParentViewportChanged;
          r0 = false;
          r2 = Reflect.apply(r2, r3, [r0]);
        }
      }
      return r1;
    }, env);
  }

  // F5146 · _keyExtractor
  function make5146(env) {
    return H.capture(function _keyExtractor(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = arg2;
      r2 = arg3;
      r1 = r2.keyExtractor;
      r0 = null;
      if (!(!(r1 == r0))) {
        r5 = env;
        r6 = r5[0];
        r1 = r5[1];
        r1 = r1[18];
        r0 = void 0;
        r1 = Reflect.apply(r6, r0, [r1]);
        r1 = r1.keyExtractor;
        r1 = Reflect.apply(r1, r0, [r4, r3]);
        r6 = globalThis;
        r6 = H.globalValue("String");
        r6 = Reflect.apply(r6, r0, [r3]);
        if (!(!(r1 === r6))) {
          r0 = true;
          r5[16] = r0;
          r5 = r4.type;
          if (r5) {
            r5 = r4.type;
            r5 = r5.displayName;
            if (r5) {
              r5 = r4.type;
              r5 = r5.displayName;
            }
          }
        }
        return r1;
      }
      r1 = r2.keyExtractor;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      return r1;
    }, env);
  }

  // F5147 · _renderEmptyComponent
  function make5147(env) {
    return H.capture(function _renderEmptyComponent(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = H.scope(null);
      r1 = this;
      r5[1] = r1;
      r1 = arg1;
      r5[0] = r1;
      r3 = r1.type;
      r2 = r4[12];
      r2 = r2.Fragment;
      if (!(r3 === r2)) {
        r7 = arg2;
        r2 = r4[11];
        r3 = r2.cloneElement;
        r2 = {onLayout: null, style: null};
        r5 = make19723(r5);
        r2.onLayout = r5;
        r4 = r4[13];
        r6 = r4.StyleSheet;
        r5 = r6.compose;
        r4 = r1.props;
        r4 = r4.style;
        r4 = Reflect.apply(r5, r6, [r7, r4]);
        r2.style = r4;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r1, r2]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F5148 · render
  function make5148(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = this;
              r4 = env;
              r3 = void 0;
              r19 = void 0;
              r1 = r6._checkProps;
              r0 = r6.props;
              r0 = Reflect.apply(r1, r6, [r0]);
              r0 = r6.props;
              r14 = r0.ListEmptyComponent;
              r12 = r0.ListFooterComponent;
              r13 = r0.ListHeaderComponent;
              r0 = r6.props;
              r9 = r0.data;
              r7 = r0.horizontal;
              r0 = r6.props;
              r0 = r0.inverted;
              r2 = null;
              r11 = null;
              if (!r0) { block = 146; continue; }
              r1 = r4[0];
              r0 = r4[1];
              r0 = r0[16];
              r0 = Reflect.apply(r1, r3, [r0]);
              r1 = r0.horizontalOrDefault;
              r0 = r6.props;
              r0 = r0.horizontal;
              r0 = Reflect.apply(r1, r3, [r0]);
              r1 = r4[17];
              if (r0) { block = 137; continue; }
              r0 = r1.verticallyInverted;
              block = 143; continue;
            case 137:
              handler = -1;
              r0 = r1.horizontallyInverted;
            case 143:
              handler = -1;
              r11 = r0;
            case 146:
              handler = -1;
              r0 = r6.props;
              r5 = r0.stickyHeaderIndices;
              r0 = r5 != r2;
              r18 = null;
              if (!r0) { block = 192; continue; }
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r33 = r1;
              r32 = r5;
              r0 = Reflect.construct(r0, [r32]);
              r18 = H.isObject(r0) ? r0 : r1;
            case 192:
              handler = -1;
              r10 = [];
              r1 = [];
              if (!r13) { block = 453; continue; }
              r8 = r18 == r2;
              r5 = void 0;
              if (r8) { block = 227; continue; }
              r15 = r18.has;
              r8 = 0;
              r5 = Reflect.apply(r15, r18, [r8]);
            case 227:
              handler = -1;
              if (!r5) { block = 242; continue; }
              r8 = r1.push;
              r5 = 0;
              r5 = Reflect.apply(r8, r1, [r5]);
            case 242:
              handler = -1;
              r5 = r4[11];
              r5 = r5.isValidElement;
              r5 = Reflect.apply(r5, r3, [r13]);
              r21 = r13;
              if (r5) { block = 283; continue; }
              r5 = r4[14];
              r0 = r5;
              r8 = r5.jsx;
              r5 = {};
              r21 = Reflect.apply(r8, r3, [r13, r5]);
            case 283:
              handler = -1;
              r8 = r10.push;
              r5 = r4[14];
              r0 = r5;
              r16 = r5.jsx;
              r15 = r4[0];
              r13 = r4[1];
              r13 = r13[15];
              r13 = Reflect.apply(r15, r3, [r13]);
              r15 = r13.VirtualizedListCellContextProvider;
              r13 = {cellKey: null, children: null};
              r17 = r6._getCellKey;
              r20 = Reflect.apply(r17, r6, []);
              r17 = "-header";
              r17 = r20 + r17;
              r13.cellKey = r17;
              r20 = r5.jsx;
              r22 = r4[13];
              r17 = r22.View;
              r5 = {collapsable: false, onLayout: null, style: null, children: null};
              r23 = r6._onLayoutHeader;
              r5.onLayout = r23;
              r24 = r22.StyleSheet;
              r23 = r24.compose;
              r22 = r6.props;
              r22 = r22.ListHeaderComponentStyle;
              r22 = Reflect.apply(r23, r24, [r11, r22]);
              r5.style = r22;
              r5.children = r21;
              r5 = Reflect.apply(r20, r3, [r17, r5]);
              r13.children = r5;
              r5 = "$header";
              r5 = Reflect.apply(r16, r3, [r15, r13, r5]);
              r5 = Reflect.apply(r8, r10, [r5]);
            case 453:
              handler = -1;
              r8 = r6.props;
              r5 = r8.getItemCount;
              r5 = Reflect.apply(r5, r8, [r9]);
              r9 = 0;
              if (!(r5 === r9)) { block = 629; continue; }
              if (!r14) { block = 629; continue; }
              r8 = r4[11];
              r8 = r8.isValidElement;
              r8 = Reflect.apply(r8, r3, [r14]);
              r17 = r14;
              if (r8) { block = 525; continue; }
              r8 = r4[14];
              r0 = r8;
              r13 = r8.jsx;
              r8 = {};
              r17 = Reflect.apply(r13, r3, [r14, r8]);
            case 525:
              handler = -1;
              r13 = r10.push;
              r8 = r4[14];
              r0 = r8;
              r16 = r8.jsx;
              r14 = r4[0];
              r8 = r4[1];
              r8 = r8[15];
              r8 = Reflect.apply(r14, r3, [r8]);
              r15 = r8.VirtualizedListCellContextProvider;
              r14 = {cellKey: null, children: null};
              r8 = r6._getCellKey;
              r20 = Reflect.apply(r8, r6, []);
              r8 = "-empty";
              r8 = r20 + r8;
              r14.cellKey = r8;
              r8 = r6._renderEmptyComponent;
              r8 = Reflect.apply(r8, r6, [r17, r11]);
              r14.children = r8;
              r8 = "$empty";
              r8 = Reflect.apply(r16, r3, [r15, r14, r8]);
              r8 = Reflect.apply(r13, r10, [r8]);
            case 629:
              handler = -1;
              if (!(r5 > r9)) { block = 1117; continue; }
              r8 = false;
              r4[16] = r8;
              r8 = r6._getSpacerKey;
              r7 = !r7;
              r17 = Reflect.apply(r8, r6, [r7]);
              r7 = r6.state;
              r8 = r7.renderMask;
              r7 = r8.enumerateRegions;
              r7 = Reflect.apply(r7, r8, []);
              r8 = r7.length;
              r16 = 1;
              r8 = r8 - r16;
              r8 = r7[r8];
              r14 = r8 == r2;
              r13 = void 0;
              if (r14) { block = 708; continue; }
              r13 = r8.isSpacer;
            case 708:
              handler = -1;
              r15 = null;
              if (!r13) { block = 716; continue; }
              r15 = r8;
            case 716:
              handler = -1;
              r14 = r7;
              r8 = H.begin(r14);
              r13 = globalThis;
              r7 = "$spacer-";
            case 730:
              handler = -1;
              r20 = r14;
              step = H.next(r8); if (step) { r20 = step.value; } else { r8 = r20 = void 0; };
              r21 = r8;
              if (r21 === r3) { block = 1082; continue; }
              handler = 1075;
              r19 = r20;
              r20 = r20.isSpacer;
              if (r20) { block = 804; continue; }
              r22 = r6._pushCells;
              r20 = r19;
              r29 = r20.first;
              r28 = r20.last;
              r33 = r6;
              r32 = r10;
              r31 = r1;
              r30 = r18;
              r27 = r11;
              r20 = Reflect.apply(r22, r33, [r32, r31, r30, r29, r28, r27]);
              block = 1065; continue;
            case 804:
              handler = 1075;
              r20 = r6.props;
              r20 = r20.disableVirtualization;
              if (r20) { block = 1070; continue; }
              r20 = r19;
              r20 = r20 === r15;
              if (!r20) { block = 845; continue; }
              r21 = r6.props;
              r21 = r21.getItemLayout;
              r20 = !r21;
            case 845:
              handler = 1075;
              if (r20) { block = 859; continue; }
              r20 = r19;
              r25 = r20.last;
              block = 910; continue;
            case 859:
              handler = 1075;
              r20 = r4[2];
              r23 = r20.default;
              r20 = r19;
              r21 = r20.first;
              r22 = r21 - r16;
              r21 = r20.last;
              r24 = r6._listMetrics;
              r20 = r24.getHighestMeasuredCellIndex;
              r20 = Reflect.apply(r20, r24, []);
              r25 = Reflect.apply(r23, r3, [r22, r21, r20]);
            case 910:
              handler = 1075;
              r24 = r6._listMetrics;
              r23 = r24.getCellMetricsApprox;
              r20 = r19;
              r22 = r20.first;
              r21 = r6.props;
              r21 = Reflect.apply(r23, r24, [r22, r21]);
              r24 = r6._listMetrics;
              r23 = r24.getCellMetricsApprox;
              r22 = r6.props;
              r22 = Reflect.apply(r23, r24, [r25, r22]);
              r23 = r22.offset;
              r22 = r22.length;
              r22 = r23 + r22;
              r21 = r21.offset;
              r26 = r22 - r21;
              r21 = r10.push;
              r22 = r4[14];
              r0 = r22;
              r24 = r22.jsx;
              r22 = r4[13];
              r23 = r22.View;
              r22 = {style: null};
              r25 = {};
              H.own(r25, r17, r26, true);
              r22.style = r25;
              r25 = r20.first;
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r20 = Reflect.apply(r20, r7, [r25]);
              r20 = Reflect.apply(r24, r3, [r23, r22, r20]);
              r20 = Reflect.apply(r21, r10, [r20]);
            case 1065:
              handler = 1075;
              block = 730; continue;
            case 1070:
              handler = 1075;
              block = 730; continue;
            case 1075:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 1082:
              handler = -1;
              r7 = r6._hasWarned;
              r7 = r7.keys;
              if (r7) { block = 1117; continue; }
              r7 = r4[16];
              if (!r7) { block = 1117; continue; }
              r8 = r6._hasWarned;
              r7 = true;
              r8.keys = r7;
            case 1117:
              handler = -1;
              if (!r12) { block = 1324; continue; }
              r7 = r4[11];
              r7 = r7.isValidElement;
              r7 = Reflect.apply(r7, r3, [r12]);
              r17 = r12;
              if (r7) { block = 1164; continue; }
              r7 = r4[14];
              r0 = r7;
              r8 = r7.jsx;
              r7 = {};
              r17 = Reflect.apply(r8, r3, [r12, r7]);
            case 1164:
              handler = -1;
              r8 = r10.push;
              r7 = r4[14];
              r0 = r7;
              r14 = r7.jsx;
              r13 = r4[0];
              r12 = r4[1];
              r12 = r12[15];
              r12 = Reflect.apply(r13, r3, [r12]);
              r13 = r12.VirtualizedListCellContextProvider;
              r12 = {cellKey: null, children: null};
              r15 = r6._getFooterCellKey;
              r15 = Reflect.apply(r15, r6, []);
              r12.cellKey = r15;
              r16 = r7.jsx;
              r18 = r4[13];
              r15 = r18.View;
              r7 = {onLayout: null, style: null, children: null};
              r19 = r6._onLayoutFooter;
              r7.onLayout = r19;
              r20 = r18.StyleSheet;
              r19 = r20.compose;
              r18 = r6.props;
              r18 = r18.ListFooterComponentStyle;
              r18 = Reflect.apply(r19, r20, [r11, r18]);
              r7.style = r18;
              r7.children = r17;
              r7 = Reflect.apply(r16, r3, [r15, r7]);
              r12.children = r7;
              r7 = "$footer";
              r7 = Reflect.apply(r14, r3, [r13, r12, r7]);
              r7 = Reflect.apply(r8, r10, [r7]);
            case 1324:
              handler = -1;
              r8 = {};
              r31 = r6.props;
              r32 = r8;
              r7 = H.spread(r32, r31);
              r7 = r6._onContentSizeChange;
              H.own(r8, "onContentSizeChange", r7);
              r7 = r6._onLayout;
              H.own(r8, "onLayout", r7);
              r7 = r6._onScroll;
              H.own(r8, "onScroll", r7);
              r7 = r6._onScrollBeginDrag;
              H.own(r8, "onScrollBeginDrag", r7);
              r7 = r6._onScrollEndDrag;
              H.own(r8, "onScrollEndDrag", r7);
              r7 = r6._onMomentumScrollBegin;
              H.own(r8, "onMomentumScrollBegin", r7);
              r7 = r6._onMomentumScrollEnd;
              H.own(r8, "onMomentumScrollEnd", r7);
              r7 = r6.props;
              r7 = r7.scrollEventThrottle;
              if (!(r7 == r2)) { block = 1447; continue; }
              r7 = 0.0001;
            case 1447:
              handler = -1;
              H.own(r8, "scrollEventThrottle", r7);
              r7 = r6.props;
              r7 = r7.invertStickyHeaders;
              if (!(r7 === r3)) { block = 1481; continue; }
              r7 = r6.props;
              r7 = r7.inverted;
              block = 1492; continue;
            case 1481:
              handler = -1;
              r12 = r6.props;
              r7 = r12.invertStickyHeaders;
            case 1492:
              handler = -1;
              H.own(r8, "invertStickyHeaders", r7);
              H.own(r8, "stickyHeaderIndices", r1);
              if (r11) { block = 1519; continue; }
              r1 = r6.props;
              r1 = r1.style;
              block = 1544; continue;
            case 1519:
              handler = -1;
              r7 = [];
              r7[0] = r11;
              r11 = r6.props;
              r11 = r11.style;
              r7[1] = r11;
              r1 = r7;
            case 1544:
              handler = -1;
              H.own(r8, "style", r1);
              r1 = r6.props;
              r1 = r1.inverted;
              H.own(r8, "isInvertedVirtualizedList", r1);
              r1 = r6.props;
              r1 = r1.maintainVisibleContentPosition;
              r2 = r1 != r2;
              r1 = void 0;
              if (!r2) { block = 1656; continue; }
              r2 = {};
              r7 = r6.props;
              r31 = r7.maintainVisibleContentPosition;
              r32 = r2;
              r7 = H.spread(r32, r31);
              r7 = r6.props;
              r7 = r7.maintainVisibleContentPosition;
              r7 = r7.minIndexForVisible;
              r11 = r6.props;
              r11 = r11.ListHeaderComponent;
              r9 = 0;
              if (!r11) { block = 1643; continue; }
              r9 = 1;
            case 1643:
              handler = -1;
              r7 = r7 + r9;
              H.own(r2, "minIndexForVisible", r7);
              r1 = r2;
            case 1656:
              handler = -1;
              H.own(r8, "maintainVisibleContentPosition", r1);
              r1 = r6.state;
              r1 = r1.cellsAroundViewport;
              r2 = r1.last;
              r1 = 1;
              r1 = r5 - r1;
              r1 = r2 < r1;
              r6._hasMore = r1;
              r1 = r4[14];
              r0 = r1;
              r5 = r1.jsx;
              r9 = r4[0];
              r1 = r4[1];
              r2 = r1[15];
              r2 = Reflect.apply(r9, r3, [r2]);
              r2 = r2.VirtualizedListContextProvider;
              r7 = {cellKey: null, getScrollMetrics: null, horizontal: null, getOutermostParentListRef: null, registerAsNestedChild: null, unregisterAsNestedChild: null, getCellVisibilityByKey: null};
              r11 = r6._getScrollMetrics;
              r7.getScrollMetrics = r11;
              r11 = r1[16];
              r11 = Reflect.apply(r9, r3, [r11]);
              r12 = r11.horizontalOrDefault;
              r11 = r6.props;
              r11 = r11.horizontal;
              r11 = Reflect.apply(r12, r3, [r11]);
              r7.horizontal = r11;
              r11 = r6._getOutermostParentListRef;
              r7.getOutermostParentListRef = r11;
              r11 = r6._registerAsNestedChild;
              r7.registerAsNestedChild = r11;
              r11 = r6._unregisterAsNestedChild;
              r7.unregisterAsNestedChild = r11;
              r1 = r1[19];
              r1 = Reflect.apply(r9, r3, [r1]);
              r9 = r1.ReactNativeFeatureFlags;
              r1 = r9.fixCrossOrientationNestedListViewability;
              r1 = Reflect.apply(r1, r9, []);
              r9 = void 0;
              if (!r1) { block = 1852; continue; }
              r9 = r6._getCellVisibilityByKey;
            case 1852:
              handler = -1;
              r1 = {value: null, children: null};
              r7.getCellVisibilityByKey = r9;
              r1.value = r7;
              r7 = r4[11];
              r9 = r7.cloneElement;
              r7 = r6.props;
              r7 = r7.renderScrollComponent;
              if (r7) { block = 1896; continue; }
              r7 = r6._defaultRenderScrollComponent;
            case 1896:
              handler = -1;
              r8 = Reflect.apply(r7, r3, [r8]);
              r7 = {ref: null};
              r11 = r6._captureScrollRef;
              r7.ref = r11;
              r7 = Reflect.apply(r9, r3, [r8, r7, r10]);
              r1.children = r7;
              r5 = Reflect.apply(r5, r3, [r2, r1]);
              r1 = r6.props;
              r1 = r1.debug;
              if (r1) { block = 1950; continue; }
              return r5;
            case 1950:
              handler = -1;
              r2 = r0.jsxs;
              r0 = r4[13];
              r1 = r0.View;
              r0 = {style: null, children: null};
              r4 = r4[17];
              r4 = r4.debug;
              r0.style = r4;
              r4 = [];
              r4[0] = r5;
              r5 = r6._renderDebugOverlay;
              r5 = Reflect.apply(r5, r6, []);
              r4[1] = r5;
              r0.children = r4;
              r0 = Reflect.apply(r2, r3, [r1, r0]);
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F5149 · componentDidUpdate
  function make5149(env) {
    return H.capture(function componentDidUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r3 = arg1;
            r1 = r2._reconcileParentRegistration;
            r1 = Reflect.apply(r1, r2, []);
            r1 = r2.props;
            r6 = r1.data;
            r4 = r1.extraData;
            r1 = r1.getItemLayout;
            r5 = r3.data;
            if (!(r6 === r5)) { block = 57; continue; }
            r3 = r3.extraData;
            if (r4 === r3) { block = 80; continue; }
          case 57:
            r5 = r2._viewabilityTuples;
            r4 = r5.forEach;
            r0 = void 0;
            r3 = make19724(r0);
            r3 = Reflect.apply(r4, r5, [r3]);
          case 80:
            r3 = r2._hiPriInProgress;
            r4 = r2._scheduleCellsToRenderUpdate;
            r4 = Reflect.apply(r4, r2, []);
            if (!r3) { block = 107; continue; }
            r0 = false;
            r2._hiPriInProgress = r0;
          case 107:
            r0 = null;
            if (r1 == r0) { block = 123; continue; }
            r1 = r2._maybeCallOnEdgeReached;
            r1 = Reflect.apply(r1, r2, []);
          case 123:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F5150 · _computeBlankness
  function make5150(env) {
    return H.capture(function _computeBlankness() {
      "use strict";
      const get__fillRateHelper = this._fillRateHelper;
      const get_computeBlankness = get__fillRateHelper.computeBlankness;
      const get_props = this.props;
      const get_state = this.state;
      const get_cellsAroundViewport = get_state.cellsAroundViewport;
      const get__scrollMetrics = this._scrollMetrics;
      Reflect.apply(get_computeBlankness, get__fillRateHelper, [get_props, get_cellsAroundViewport, get__scrollMetrics]);
      return void 0;
    }, env);
  }

  // F5151 · _triggerRemeasureForChildListsInCell
  function make5151(env) {
    return H.capture(function _triggerRemeasureForChildListsInCell(arg1) {
      "use strict";
      const get__nestedChildLists = this._nestedChildLists;
      const get_forEachInCell = get__nestedChildLists.forEachInCell;
      const value = make19725(void 0);
      Reflect.apply(get_forEachInCell, get__nestedChildLists, [arg1, value]);
      return void 0;
    }, env);
  }

  // F5152 · measureLayoutRelativeToContainingList
  function make5152(env) {
    return H.capture(function measureLayoutRelativeToContainingList() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = this;
              r0 = H.scope(env);
              r0[0] = r1;
              handler = 82;
              r2 = r1._scrollRef;
              if (r2) { block = 23; continue; }
              handler = -1;
              r2 = void 0;
              return r2;
            case 23:
              handler = 82;
              r4 = r1._scrollRef;
              r3 = r4.measureLayout;
              r2 = r1.context;
              r1 = r2.getOutermostParentListRef;
              r2 = Reflect.apply(r1, r2, []);
              r1 = r2.getScrollRef;
              r2 = Reflect.apply(r1, r2, []);
              r1 = void 0;
              r1 = make19727(r1);
              r0 = make19726(r0);
              r0 = Reflect.apply(r3, r4, [r2, r0, r1]);
              block = 84; continue;
            case 82:
              handler = -1;
              r0 = caught;
            case 84:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F5153 · _getFooterCellKey
  function make5153(env) {
    return H.capture(function _getFooterCellKey() {
      "use strict";
      const get__getCellKey = this._getCellKey;
      const value = Reflect.apply(get__getCellKey, this, []);
      return value + "-footer";
    }, env);
  }

  // F5154 · _renderDebugOverlay
  function make5154(env) {
    return H.capture(function _renderDebugOverlay() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r5 = r4._scrollMetrics;
            r6 = r5.visibleLength;
            r7 = r4._listMetrics;
            r5 = r7.getContentLength;
            r5 = Reflect.apply(r5, r7, []);
            if (r5) { block = 37; continue; }
            r5 = 1;
          case 37:
            r7 = H.scope(env);
            r14 = r6 / r5;
            r7[0] = r14;
            r11 = [];
            r8 = r4.props;
            r6 = r8.getItemCount;
            r5 = r4.props;
            r5 = r5.data;
            r5 = Reflect.apply(r6, r8, [r5]);
            r0 = 0;
            r3 = r0 < r5;
            r2 = 1;
            if (!r3) { block = 143; continue; }
          case 90:
            r9 = r4._listMetrics;
            r8 = r9.getCellMetricsApprox;
            r6 = r4.props;
            r8 = Reflect.apply(r8, r9, [r0, r6]);
            r6 = r8.isMounted;
            r1 = r0;
            if (!r6) { block = 135; continue; }
            r6 = r11.push;
            r6 = Reflect.apply(r6, r11, [r8]);
          case 135:
            r0 = r1 + r2;
            if (r0 < r5) { block = 90; continue; }
          case 143:
            r10 = env;
            r9 = r4._listMetrics;
            r8 = r9.getCellMetricsApprox;
            r5 = r4.state;
            r5 = r5.cellsAroundViewport;
            r6 = r5.first;
            r5 = r4.props;
            r5 = Reflect.apply(r8, r9, [r6, r5]);
            r20 = r5.offset;
            r9 = r4._listMetrics;
            r8 = r9.getCellMetricsApprox;
            r5 = r4.state;
            r5 = r5.cellsAroundViewport;
            r6 = r5.last;
            r5 = r4.props;
            r5 = Reflect.apply(r8, r9, [r6, r5]);
            r6 = r5.offset;
            r5 = r5.length;
            r5 = r6 + r5;
            r19 = r5 - r20;
            r5 = r4._scrollMetrics;
            r15 = r5.offset;
            r4 = r4._scrollMetrics;
            r13 = r4.visibleLength;
            r9 = r10[14];
            r6 = r9.jsxs;
            r8 = r10[13];
            r5 = r8.View;
            r4 = {style: null, children: null};
            r12 = r10[17];
            r16 = r12.debugOverlayBase;
            r10 = [];
            r10[0] = r16;
            r16 = r12.debugOverlay;
            r10[1] = r16;
            r4.style = r10;
            r10 = r11.map;
            r7 = make19728(r7);
            r10 = Reflect.apply(r10, r11, [r7]);
            r7 = [];
            r7[0] = r10;
            r16 = r9.jsx;
            r11 = r8.View;
            r10 = {style: null};
            r18 = r12.debugOverlayBase;
            r17 = [];
            r17[0] = r18;
            r18 = r12.debugOverlayFrameLast;
            r17[1] = r18;
            r18 = {top: null, height: null};
            r20 = r20 * r14;
            r18.top = r20;
            r19 = r19 * r14;
            r18.height = r19;
            r17[2] = r18;
            r10.style = r17;
            r3 = void 0;
            r10 = Reflect.apply(r16, r3, [r11, r10]);
            r7[1] = r10;
            r10 = r9.jsx;
            r9 = r8.View;
            r8 = {style: null};
            r16 = r12.debugOverlayBase;
            r11 = [];
            r11[0] = r16;
            r12 = r12.debugOverlayFrameVis;
            r11[1] = r12;
            r12 = {top: null, height: null};
            r15 = r15 * r14;
            r12.top = r15;
            r13 = r13 * r14;
            r12.height = r13;
            r11[2] = r12;
            r8.style = r11;
            r8 = Reflect.apply(r10, r3, [r9, r8]);
            r7[2] = r8;
            r4.children = r7;
            r4 = Reflect.apply(r6, r3, [r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F5155 · _selectLength
  function make5155(env) {
    return H.capture(function _selectLength(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.horizontalOrDefault;
      r1 = this;
      r1 = r1.props;
      r1 = r1.horizontal;
      r1 = Reflect.apply(r3, r0, [r1]);
      if (!(r1)) {
        r1 = r2.height;
      } else {
        r1 = r2.width;
      }
      return r1;
    }, env);
  }

  // F5156 · _selectCrossAxisLength
  function make5156(env) {
    return H.capture(function _selectCrossAxisLength(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.horizontalOrDefault;
      r1 = this;
      r1 = r1.props;
      r1 = r1.horizontal;
      r1 = Reflect.apply(r3, r0, [r1]);
      if (!(r1)) {
        r1 = r2.width;
      } else {
        r1 = r2.height;
      }
      return r1;
    }, env);
  }

  // F5157 · _selectOffset
  function make5157(env) {
    return H.capture(function _selectOffset(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.x;
      r1 = r1.y;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[16];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.horizontalOrDefault;
      r3 = this;
      r3 = r3.props;
      r3 = r3.horizontal;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (r3) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F5158 · _isHorizontalRTL
  function make5158(env) {
    return H.capture(function _isHorizontalRTL() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      r1 = r2[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.horizontalOrDefault;
      r1 = this;
      r1 = r1.props;
      r1 = r1.horizontal;
      r1 = Reflect.apply(r3, r0, [r1]);
      if (r1) {
        r2 = r2[13];
        r2 = r2.I18nManager;
        r1 = r2.isRTL;
      }
      return r1;
    }, env);
  }

  // F5159 · _orientation
  function make5159(env) {
    return H.capture(function _orientation() {
      "use strict";
      const value = {horizontal: null, rtl: null};
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[16];
      const value5 = value2(value4);
      const get_horizontalOrDefault = value5.horizontalOrDefault;
      const get_props = this.props;
      const get_horizontal = get_props.horizontal;
      const value6 = get_horizontalOrDefault(get_horizontal);
      value.horizontal = value6;
      const value7 = env[13];
      const get_I18nManager = value7.I18nManager;
      const get_isRTL = get_I18nManager.isRTL;
      value.rtl = get_isRTL;
      return value;
    }, env);
  }

  // F5160 · _maybeCallOnEdgeReached
  function make5160(env) {
    return H.capture(function _maybeCallOnEdgeReached() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = this;
      r7 = r6.props;
      r13 = r7.data;
      r12 = r7.getItemCount;
      r8 = r7.onStartReached;
      r17 = r7.onStartReachedThreshold;
      r10 = r7.onEndReached;
      r16 = r7.onEndReachedThreshold;
      r9 = r6._listMetrics;
      r7 = r9.hasContentLength;
      r7 = Reflect.apply(r7, r9, []);
      if (r7) {
        r7 = r6._scrollMetrics;
        r7 = r7.visibleLength;
        r1 = 0;
        if (!(r7 === r1)) {
          r7 = r6.state;
          r7 = r7.pendingScrollUpdateCount;
          if (!(r7 > r1)) {
            r7 = env;
            r9 = r6._scrollMetrics;
            r15 = r9.visibleLength;
            r9 = r9.offset;
            r14 = r6._listMetrics;
            r11 = r14.getContentLength;
            r11 = Reflect.apply(r11, r14, []);
            r11 = r11 - r15;
            r11 = r11 - r9;
            r2 = r7[15];
            if (!(!(r9 < r2))) {
              r9 = 0;
            }
            if (!(!(r11 < r2))) {
              r11 = 0;
            }
            r3 = null;
            r2 = r17 != r3;
            r7 = 2;
            r14 = r7;
            if (r2) {
              r14 = r17 * r15;
            }
            r2 = r16 != r3;
            if (r2) {
              r7 = r16 * r15;
            }
            r5 = r9 <= r14;
            r2 = r11 <= r7;
            if (r10) {
              r7 = r6.state;
              r7 = r7.cellsAroundViewport;
              r7 = r7.last;
              r4 = void 0;
              r12 = Reflect.apply(r12, r4, [r13]);
              r0 = 1;
              r0 = r12 - r0;
              if (!(!(r7 === r0))) {
                if (r2) {
                  r12 = r6._listMetrics;
                  r7 = r12.getContentLength;
                  r12 = Reflect.apply(r7, r12, []);
                  r7 = r6._sentEndForContentLength;
                  if (!(r12 === r7)) {
                    r12 = r6._listMetrics;
                    r7 = r12.getContentLength;
                    r7 = Reflect.apply(r7, r12, []);
                    r6._sentEndForContentLength = r7;
                    r7 = {distanceFromEnd: null};
                    r7.distanceFromEnd = r11;
                    r7 = Reflect.apply(r10, r4, [r7]);
                  }
                }
              }
            }
            if (!(r8 == r3)) {
              r7 = r6.state;
              r7 = r7.cellsAroundViewport;
              r7 = r7.first;
              if (!(!(r7 === r1))) {
                if (r5) {
                  r10 = r6._listMetrics;
                  r7 = r10.getContentLength;
                  r10 = Reflect.apply(r7, r10, []);
                  r7 = r6._sentStartForContentLength;
                  if (!(r10 === r7)) {
                    r10 = r6._listMetrics;
                    r7 = r10.getContentLength;
                    r7 = Reflect.apply(r7, r10, []);
                    r6._sentStartForContentLength = r7;
                    r7 = {distanceFromStart: null};
                    r7.distanceFromStart = r9;
                    r3 = void 0;
                    r7 = Reflect.apply(r8, r3, [r7]);
                  }
                }
              }
            }
            if (!(r5)) {
              r6._sentStartForContentLength = r1;
            }
            if (!(r2)) {
              r6._sentEndForContentLength = r1;
            }
            r2 = void 0;
            return r2;
          }
          r2 = void 0;
          return r2;
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F5161 · _maybeScrollToInitialScrollIndex
  function make5161(env) {
    return H.capture(function _maybeScrollToInitialScrollIndex(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = 0;
      r2 = arg1;
      if (!(!(r2 > r0))) {
        r2 = arg2;
        if (!(!(r2 > r0))) {
          r2 = this;
          r3 = r2.props;
          r3 = r3.initialScrollIndex;
          r1 = null;
          if (!(r3 == r1)) {
            r3 = r2.props;
            r3 = r3.initialScrollIndex;
            if (!(!(r3 > r0))) {
              r3 = r2._hasTriggeredInitialScrollToIndex;
              if (!(r3)) {
                r3 = r2.props;
                r3 = r3.contentOffset;
                if (!(!(r3 == r1))) {
                  r3 = r2.props;
                  r4 = r3.initialScrollIndex;
                  r6 = r2.props;
                  r5 = r6.getItemCount;
                  r3 = r2.props;
                  r3 = r3.data;
                  r3 = Reflect.apply(r5, r6, [r3]);
                  if (!(r4 < r3)) {
                    r4 = r2.scrollToEnd;
                    r3 = {animated: false};
                    r3 = Reflect.apply(r4, r2, [r3]);
                  } else {
                    r5 = env;
                    r4 = r2.scrollToIndex;
                    r3 = {animated: false, index: null};
                    r5 = r5[10];
                    r6 = r5.default;
                    r5 = r2.props;
                    r5 = r5.initialScrollIndex;
                    r1 = void 0;
                    r5 = Reflect.apply(r6, r1, [r5]);
                    r3.index = r5;
                    r3 = Reflect.apply(r4, r2, [r3]);
                  }
                }
                r1 = true;
                r2._hasTriggeredInitialScrollToIndex = r1;
              }
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5162 · unstable_onScroll
  function make5162(env) {
    return H.capture(function unstable_onScroll(arg1) {
      "use strict";
      const get__onScroll = this._onScroll;
      Reflect.apply(get__onScroll, this, [arg1]);
      return void 0;
    }, env);
  }

  // F5163 · _offsetFromScrollEvent
  function make5163(env) {
    return H.capture(function _offsetFromScrollEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = this;
      r0 = arg1;
      r0 = r0.nativeEvent;
      r2 = r0.contentOffset;
      r1 = r0.contentSize;
      r3 = r0.layoutMeasurement;
      r0 = r4._isHorizontalRTL;
      r0 = Reflect.apply(r0, r4, []);
      if (!(r0)) {
        r0 = r4._selectOffset;
        r0 = Reflect.apply(r0, r4, [r2]);
        return r0;
      }
      r0 = r4._selectLength;
      r1 = Reflect.apply(r0, r4, [r1]);
      r0 = r4._selectOffset;
      r2 = Reflect.apply(r0, r4, [r2]);
      r0 = r4._selectLength;
      r0 = Reflect.apply(r0, r4, [r3]);
      r0 = r2 + r0;
      r0 = r1 - r0;
      return r0;
    }, env);
  }

  // F5164 · _scheduleCellsToRenderUpdate
  function make5164(env) {
    return H.capture(function _scheduleCellsToRenderUpdate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r3 = H.scope(env);
            r3[1] = r4;
            r6 = r4._listMetrics;
            r5 = r6.getAverageCellLength;
            r5 = Reflect.apply(r5, r6, []);
            r0 = 0;
            if (r5 > r0) { block = 49; continue; }
            r5 = r4.props;
            r5 = r5.getItemLayout;
            r1 = null;
            if (r5 == r1) { block = 157; continue; }
          case 49:
            r5 = r4._shouldRenderWithPriority;
            r5 = Reflect.apply(r5, r4, []);
            if (!r5) { block = 157; continue; }
            r5 = r4._hiPriInProgress;
            if (r5) { block = 157; continue; }
            r1 = true;
            r4._hiPriInProgress = r1;
            r5 = r4._updateCellsToRenderTimeoutID;
            r1 = null;
            if (r5 == r1) { block = 118; continue; }
            r5 = globalThis;
            r6 = H.globalValue("clearTimeout");
            r5 = r4._updateCellsToRenderTimeoutID;
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r4._updateCellsToRenderTimeoutID = r1;
          case 118:
            r5 = r4._hiPriUpdateId;
            r5 = H.inc(r5);
            r4._hiPriUpdateId = r5;
            r3[0] = r5;
            r6 = r4._updateCellsToRender;
            r5 = make19729(r3);
            r5 = Reflect.apply(r6, r4, [r5]);
            r1 = void 0;
            return r1;
          case 157:
            r5 = r4._updateCellsToRenderTimeoutID;
            r1 = null;
            if (!(r5 == r1)) { block = 214; continue; }
            r5 = globalThis;
            r6 = H.globalValue("setTimeout");
            r5 = r4.props;
            r5 = r5.updateCellsBatchingPeriod;
            if (!(r5 == r1)) { block = 195; continue; }
            r5 = 50;
          case 195:
            r3 = make19730(r3);
            r1 = void 0;
            r3 = Reflect.apply(r6, r1, [r3, r5]);
            r4._updateCellsToRenderTimeoutID = r3;
          case 214:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F5165 · _shouldRenderWithPriority
  function make5165(env) {
    return H.capture(function _shouldRenderWithPriority() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r10 = this;
      r7 = env;
      r6 = r10.state;
      r6 = r6.cellsAroundViewport;
      r17 = r6.first;
      r13 = r6.last;
      r9 = r10._scrollMetrics;
      r6 = r9.offset;
      r8 = r9.visibleLength;
      r9 = r9.velocity;
      r14 = r10.props;
      r12 = r14.getItemCount;
      r11 = r10.props;
      r11 = r11.data;
      r11 = Reflect.apply(r12, r14, [r11]);
      r12 = r7[0];
      r7 = r7[1];
      r14 = r7[16];
      r2 = void 0;
      r14 = Reflect.apply(r12, r2, [r14]);
      r15 = r14.onStartReachedThresholdOrDefault;
      r14 = r10.props;
      r14 = r14.onStartReachedThreshold;
      r14 = Reflect.apply(r15, r2, [r14]);
      r7 = r7[16];
      r7 = Reflect.apply(r12, r2, [r7]);
      r12 = r7.onEndReachedThresholdOrDefault;
      r7 = r10.props;
      r7 = r7.onEndReachedThreshold;
      r7 = Reflect.apply(r12, r2, [r7]);
      r1 = 0;
      r2 = r17 > r1;
      r3 = false;
      if (r2) {
        r16 = r10._listMetrics;
        r15 = r16.getCellMetricsApprox;
        r12 = r10.props;
        r12 = Reflect.apply(r15, r16, [r17, r12]);
        r12 = r12.offset;
        r12 = r6 - r12;
        r2 = r12 < r1;
        if (!(r2)) {
          r0 = -2;
          r4 = r9 < r0;
          if (r4) {
            r14 = r14 * r8;
            r0 = 2;
            r0 = r14 / r0;
            r4 = r12 < r0;
          }
          r2 = r4;
        }
        r3 = r2;
      }
      r2 = r3;
      if (!(r3)) {
        r2 = r3;
        if (!(!(r13 >= r1))) {
          r0 = 1;
          r0 = r11 - r0;
          r2 = r3;
          if (!(!(r13 < r0))) {
            r12 = r10._listMetrics;
            r11 = r12.getCellMetricsApprox;
            r10 = r10.props;
            r10 = Reflect.apply(r11, r12, [r13, r10]);
            r10 = r10.offset;
            r6 = r6 + r8;
            r6 = r10 - r6;
            r3 = r6 < r1;
            if (!(r3)) {
              r1 = 2;
              r4 = r9 > r1;
              if (r4) {
                r7 = r7 * r8;
                r1 = r7 / r1;
                r4 = r6 < r1;
              }
              r3 = r4;
            }
            r2 = r3;
          }
        }
      }
      return r2;
    }, env);
  }

  // F5166 · unstable_onScrollBeginDrag
  function make5166(env) {
    return H.capture(function unstable_onScrollBeginDrag(arg1) {
      "use strict";
      const get__onScrollBeginDrag = this._onScrollBeginDrag;
      Reflect.apply(get__onScrollBeginDrag, this, [arg1]);
      return void 0;
    }, env);
  }

  // F5167 · unstable_onScrollEndDrag
  function make5167(env) {
    return H.capture(function unstable_onScrollEndDrag(arg1) {
      "use strict";
      const get__onScrollEndDrag = this._onScrollEndDrag;
      Reflect.apply(get__onScrollEndDrag, this, [arg1]);
      return void 0;
    }, env);
  }

  // F5168 · unstable_onMomentumScrollBegin
  function make5168(env) {
    return H.capture(function unstable_onMomentumScrollBegin(arg1) {
      "use strict";
      const get__onMomentumScrollBegin = this._onMomentumScrollBegin;
      Reflect.apply(get__onMomentumScrollBegin, this, [arg1]);
      return void 0;
    }, env);
  }

  // F5169 · unstable_onMomentumScrollEnd
  function make5169(env) {
    return H.capture(function unstable_onMomentumScrollEnd(arg1) {
      "use strict";
      const get__onMomentumScrollEnd = this._onMomentumScrollEnd;
      Reflect.apply(get__onMomentumScrollEnd, this, [arg1]);
      return void 0;
    }, env);
  }

  // F5170 · __getListMetrics
  function make5170(env) {
    return H.capture(function __getListMetrics() {
      "use strict";
      return this._listMetrics;
    }, env);
  }

  // F5171 · _updateViewableItems
  function make5171(env) {
    return H.capture(function _updateViewableItems(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r2 = H.scope(env);
            r2[4] = r3;
            r4 = arg1;
            r2[1] = r4;
            r4 = arg2;
            r2[2] = r4;
            r4 = arg3;
            r1 = true;
            if (r4 === r1) { block = 50; continue; }
            r5 = r3.state;
            r5 = r5.pendingScrollUpdateCount;
            r0 = 0;
            if (r5 > r0) { block = 132; continue; }
          case 50:
            r5 = r3._scrollMetrics;
            r6 = r5.crossAxisLength;
            r5 = 0;
            r1 = r6 > r5;
            if (!r1) { block = 83; continue; }
            r6 = r3._scrollMetrics;
            r5 = r6.visibleLength;
          case 83:
            r2[3] = r5;
            r1 = null;
            if (!(r4 == r1)) { block = 103; continue; }
            r5 = r3._shouldSuppressViewableItems;
            r4 = Reflect.apply(r5, r3, []);
          case 103:
            r2[0] = r4;
            r4 = r3._viewabilityTuples;
            r3 = r4.forEach;
            r2 = make19731(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            r1 = void 0;
            return r1;
          case 132:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F19690 · _getScrollMetrics
  function make19690(env) {
    return H.capture(function _getScrollMetrics() {
      "use strict";
      const value = env[0];
      return value._scrollMetrics;
    }, env);
  }

  // F19691 · _getOutermostParentListRef
  function make19691(env) {
    return H.capture(function _getOutermostParentListRef() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r0 = env;
      r0 = r0[0];
      r1 = r0._isNestedWithSameOrientation;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        return r0;
      }
      r1 = r0.context;
      r0 = r1.getOutermostParentListRef;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F19692 · _registerAsNestedChild
  function make19692(env) {
    return H.capture(function _registerAsNestedChild(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = arg1;
      r4 = r2.horizontal;
      r0 = null;
      if (!(r4 == r0)) {
        r5 = r2.horizontal;
        r4 = env.p;
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[16];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r6 = r4.horizontalOrDefault;
        r7 = r3[0];
        r4 = r7.props;
        r4 = r4.horizontal;
        r4 = Reflect.apply(r6, r1, [r4]);
        if (!(r5 === r4)) {
          r8 = r7._crossOrientationChildLists;
          if (!(!(r8 == r0))) {
            r4 = globalThis;
            r4 = H.globalValue("Map");
            r5 = void 0;
            r12 = r5;
            r4 = Reflect.construct(r4, []);
            r4 = H.isObject(r4) ? r4 : r5;
            r7._crossOrientationChildLists = r4;
            r8 = r4;
          }
          r6 = {cellKey: null, lastSuppressed: null};
          r4 = r2.cellKey;
          r6.cellKey = r4;
          r5 = r8.set;
          r4 = r2.ref;
          r4 = Reflect.apply(r5, r8, [r4, r6]);
          r5 = r7._getCellVisibilityByKey;
          r4 = r2.cellKey;
          r8 = Reflect.apply(r5, r7, [r4]);
          r5 = r7._updateChildSuppression;
          r4 = r2.ref;
          r0 = false;
          r0 = r8 === r0;
          r4 = Reflect.apply(r5, r7, [r6, r4, r0]);
          return r1;
        }
      }
      r4 = r3[0];
      r7 = r4._nestedChildLists;
      r6 = r7.add;
      r5 = r2.ref;
      r3 = r2.cellKey;
      r3 = Reflect.apply(r6, r7, [r5, r3]);
      r3 = r4._hasInteracted;
      if (r3) {
        r5 = r2.ref;
        r3 = r5.recordInteraction;
        r3 = Reflect.apply(r3, r5, []);
      }
      r3 = r4._shouldSuppressViewableItems;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r2.ref;
      r3 = r3._isAncestorSuppressed;
      if (!(r4 === r3)) {
        r3 = r2.ref;
        r2 = r3._onParentViewportChanged;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19693 · _unregisterAsNestedChild
  function make19693(env) {
    return H.capture(function _unregisterAsNestedChild(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = env;
            r2 = r2[0];
            r3 = r2._crossOrientationChildLists;
            r1 = null;
            if (r3 == r1) { block = 40; continue; }
            r6 = r3.delete;
            r5 = r4.ref;
            r5 = Reflect.apply(r6, r3, [r5]);
            if (r5) { block = 64; continue; }
          case 40:
            r6 = r2._nestedChildLists;
            r5 = r6.remove;
            r4 = r4.ref;
            r4 = Reflect.apply(r5, r6, [r4]);
            block = 81; continue;
          case 64:
            r3 = r3.size;
            r0 = 0;
            if (!(r3 === r0)) { block = 81; continue; }
            r2._crossOrientationChildLists = r1;
          case 81:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F19694 · _getCellVisibilityByKey
  function make19694(env) {
    return H.capture(function _getCellVisibilityByKey(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r4 = arguments[1];
      r2 = void 0;
      if (!(!(r4 === r2))) {
        r6 = r5[0];
        r6 = r6.state;
        r4 = r6.pendingScrollUpdateCount;
      }
      r6 = r5[0];
      r5 = r6._shouldSuppressViewableItems;
      r5 = Reflect.apply(r5, r6, []);
      if (!(r5)) {
        r0 = 0;
        if (!(r4 > r0)) {
          r5 = arg1;
          r4 = r6._cellRefs;
          r4 = r4[r5];
          r2 = null;
          if (!(r4 == r2)) {
            r4 = r4.props;
            r8 = r4.index;
            r9 = r6.props;
            r7 = r9.getItemCount;
            r4 = r6.props;
            r4 = r4.data;
            r4 = Reflect.apply(r7, r9, [r4]);
            if (!(r8 < r0)) {
              if (!(r8 >= r4)) {
                r4 = env.p;
                r9 = r4[18];
                r7 = r9._getItemKey;
                r4 = r6.props;
                r4 = Reflect.apply(r7, r9, [r4, r8]);
                if (!(!(r4 === r5))) {
                  r7 = r6._listMetrics;
                  r5 = r7.getCellMetrics;
                  r4 = r6.props;
                  r4 = Reflect.apply(r5, r7, [r8, r4]);
                  if (!(r4 == r2)) {
                    r5 = r6._getScrollMetrics;
                    r6 = Reflect.apply(r5, r6, []);
                    r5 = r6.crossAxisLength;
                    r7 = r6.offset;
                    r6 = r6.visibleLength;
                    if (!(r5 <= r0)) {
                      if (!(r6 <= r0)) {
                        r5 = r4.offset;
                        r5 = r5 - r7;
                        r4 = r4.length;
                        r4 = r5 + r4;
                        r1 = r5 < r6;
                        if (r1) {
                          r1 = r4 > r0;
                        }
                        return r1;
                      }
                    }
                    r1 = false;
                    return r1;
                  }
                  r1 = false;
                  return r1;
                }
              }
            }
            r1 = false;
            return r1;
          }
          return r2;
        }
      }
      r2 = false;
      return r2;
    }, env);
  }

  // F19695 · _onParentViewportChanged
  function make19695(env) {
    return H.capture(function _onParentViewportChanged(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      value._isAncestorSuppressed = arg1;
      const get__updateViewableItems = value._updateViewableItems;
      const get_props = value.props;
      const get_state = value.state;
      const get_cellsAroundViewport = get_state.cellsAroundViewport;
      Reflect.apply(get__updateViewableItems, value, [get_props, get_cellsAroundViewport, arg1]);
      const get__nestedChildLists = value._nestedChildLists;
      const get_forEach = get__nestedChildLists.forEach;
      const value2 = make30533(scope);
      Reflect.apply(get_forEach, get__nestedChildLists, [value2]);
      const get__notifyCrossOrientationChildren = value._notifyCrossOrientationChildren;
      Reflect.apply(get__notifyCrossOrientationChildren, value, [arg1]);
      return void 0;
    }, env);
  }

  // F19696 · _onUpdateSeparators
  function make19696(env) {
    return H.capture(function _onUpdateSeparators(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_forEach = arg1.forEach;
      const value = make30534(scope);
      Reflect.apply(get_forEach, arg1, [value]);
      return void 0;
    }, env);
  }

  // F19697 · _getSpacerKey
  function make19697(env) {
    return H.capture(function _getSpacerKey(arg1) {
      "use strict";
      var r0, r1;
      r0 = "width";
      r1 = arg1;
      if (r1) {
        r0 = "height";
      }
      return r0;
    }, env);
  }

  // F19698 · _captureScrollRef
  function make19698(env) {
    return H.capture(function _captureScrollRef(arg1) {
      "use strict";
      const value = env[0];
      value._scrollRef = arg1;
      return void 0;
    }, env);
  }

  // F19699 · _defaultRenderScrollComponent
  function make19699(env) {
    return H.capture(function _defaultRenderScrollComponent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r5 = arg1;
      r11 = r5.onRefresh;
      r3 = env;
      r4 = r3[0];
      r3 = r4._isNestedWithSameOrientation;
      r3 = Reflect.apply(r3, r4, []);
      if (!(r3)) {
        r8 = env.p;
        if (!(r11)) {
          r3 = r8[14];
          r6 = r3.jsx;
          r3 = r8[13];
          r4 = r3.ScrollView;
          r3 = {};
          r15 = r3;
          r14 = r5;
          r7 = H.spread(r15, r14);
          r0 = void 0;
          r3 = Reflect.apply(r6, r0, [r4, r3]);
          return r3;
        }
        r3 = r8[9];
        r4 = r3.default;
        r9 = r5.refreshing;
        r3 = globalThis;
        r7 = H.globalValue("JSON");
        r6 = r7.stringify;
        r3 = r5.refreshing;
        r2 = null;
        if (!(!(r3 == r2))) {
          r3 = "undefined";
        }
        r1 = typeof r9 === "boolean";
        r6 = Reflect.apply(r6, r7, [r3]);
        r3 = "`refreshing` prop must be set as a boolean in order to use `onRefresh`, but got `";
        r6 = r3 + r6;
        r0 = void 0;
        r3 = "`";
        r3 = r6 + r3;
        r3 = Reflect.apply(r4, r0, [r1, r3]);
        r3 = r8[14];
        r6 = r3.jsx;
        r3 = r8[13];
        r4 = r3.ScrollView;
        r3 = {};
        r15 = r3;
        r14 = r5;
        r7 = H.spread(r15, r14);
        r7 = r5.refreshControl;
        if (!(r7 == r2)) {
          r7 = r5.refreshControl;
        } else {
          r9 = r8[14];
          r10 = r9.jsx;
          r8 = r8[13];
          r9 = r8.RefreshControl;
          r8 = {refreshing: null, onRefresh: null, progressViewOffset: null};
          r12 = r5.refreshing;
          r8.refreshing = r12;
          r8.onRefresh = r11;
          r11 = r5.progressViewOffset;
          r8.progressViewOffset = r11;
          r7 = Reflect.apply(r10, r0, [r9, r8]);
        }
        H.own(r3, "refreshControl", r7);
        r3 = Reflect.apply(r6, r0, [r4, r3]);
        return r3;
      }
      r3 = r5.onContentSizeChange;
      r15 = {};
      r0 = null;
      r13 = Object.setPrototypeOf({onContentSizeChange: 0}, r0);
      r14 = r5;
      r14 = H.spread(r15, r14, r13);
      r3 = env.p;
      r4 = r3[14];
      r5 = r4.jsx;
      r3 = r3[13];
      r4 = r3.View;
      r3 = {};
      r15 = r3;
      r6 = H.spread(r15, r14);
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      return r3;
    }, env);
  }

  // F19700 · _onCellLayout
  function make19700(env) {
    return H.capture(function _onCellLayout(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg2;
      r1 = env;
      r2 = r1[0];
      r5 = r2._listMetrics;
      r4 = r5.notifyCellLayout;
      r1 = {cellIndex: null, cellKey: null, layout: null, orientation: null};
      r6 = arg3;
      r1.cellIndex = r6;
      r1.cellKey = r3;
      r6 = arg1;
      r6 = r6.nativeEvent;
      r6 = r6.layout;
      r1.layout = r6;
      r6 = r2._orientation;
      r6 = Reflect.apply(r6, r2, []);
      r1.orientation = r6;
      r1 = Reflect.apply(r4, r5, [r1]);
      if (r1) {
        r1 = r2._scheduleCellsToRenderUpdate;
        r1 = Reflect.apply(r1, r2, []);
      }
      r1 = r2._triggerRemeasureForChildListsInCell;
      r1 = Reflect.apply(r1, r2, [r3]);
      r1 = r2._computeBlankness;
      r1 = Reflect.apply(r1, r2, []);
      r4 = r2._updateViewableItems;
      r3 = r2.props;
      r1 = r2.state;
      r1 = r1.cellsAroundViewport;
      r1 = Reflect.apply(r4, r2, [r3, r1]);
      r1 = r2._notifyCrossOrientationChildren;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19701 · _onCellFocusCapture
  function make19701(env) {
    return H.capture(function _onCellFocusCapture(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r1 = arg1;
      r2._lastFocusedCellKey = r1;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[19];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.ReactNativeFeatureFlags;
      r1 = r3.deferFlatListFocusChangeRenderUpdate;
      r1 = Reflect.apply(r1, r3, []);
      if (!(r1)) {
        r1 = r2._updateCellsToRender;
        r1 = Reflect.apply(r1, r2, []);
      } else {
        r1 = r2._scheduleCellsToRenderUpdate;
        r1 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F19702 · _onCellUnmount
  function make19702(env) {
    return H.capture(function _onCellUnmount(arg1) {
      "use strict";
      const value = env[0];
      const get__cellRefs = value._cellRefs;
      delete get__cellRefs[arg1];
      const get__listMetrics = value._listMetrics;
      const get_notifyCellUnmounted = get__listMetrics.notifyCellUnmounted;
      Reflect.apply(get_notifyCellUnmounted, get__listMetrics, [arg1]);
      return void 0;
    }, env);
  }

  // F19703 · _onLayout
  function make19703(env) {
    return H.capture(function _onLayout(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = env;
      r2 = r1[0];
      r3 = r2._scrollMetrics;
      r5 = r2._selectCrossAxisLength;
      r1 = r4.nativeEvent;
      r1 = r1.layout;
      r1 = Reflect.apply(r5, r2, [r1]);
      r3.crossAxisLength = r1;
      r1 = r2._isNestedWithSameOrientation;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r3 = r2._scrollMetrics;
        r5 = r2._selectLength;
        r1 = r4.nativeEvent;
        r1 = r1.layout;
        r1 = Reflect.apply(r5, r2, [r1]);
        r3.visibleLength = r1;
        r1 = r2._notifyCrossOrientationChildren;
        r1 = Reflect.apply(r1, r2, []);
      } else {
        r1 = r2.measureLayoutRelativeToContainingList;
        r1 = Reflect.apply(r1, r2, []);
      }
      r1 = r2.props;
      r1 = r1.onLayout;
      if (r1) {
        r3 = r2.props;
        r1 = r3.onLayout;
        r1 = Reflect.apply(r1, r3, [r4]);
      }
      r1 = r2._scheduleCellsToRenderUpdate;
      r1 = Reflect.apply(r1, r2, []);
      r1 = r2._maybeCallOnEdgeReached;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19704 · _onLayoutEmpty
  function make19704(env) {
    return H.capture(function _onLayoutEmpty(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r2 = r1.props;
      r2 = r2.onLayout;
      if (r2) {
        r3 = arg1;
        r2 = r1.props;
        r1 = r2.onLayout;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19705 · _onLayoutFooter
  function make19705(env) {
    return H.capture(function _onLayoutFooter(arg1) {
      "use strict";
      const value = env[0];
      const get__triggerRemeasureForChildListsInCell = value._triggerRemeasureForChildListsInCell;
      const get__getFooterCellKey = value._getFooterCellKey;
      const value2 = Reflect.apply(get__getFooterCellKey, value, []);
      Reflect.apply(get__triggerRemeasureForChildListsInCell, value, [value2]);
      const get__selectLength = value._selectLength;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const value3 = Reflect.apply(get__selectLength, value, [get_layout]);
      value._footerLength = value3;
      return void 0;
    }, env);
  }

  // F19706 · _onLayoutHeader
  function make19706(env) {
    return H.capture(function _onLayoutHeader(arg1) {
      "use strict";
      const value = env[0];
      const get__selectLength = value._selectLength;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const value2 = Reflect.apply(get__selectLength, value, [get_layout]);
      value._headerLength = value2;
      return void 0;
    }, env);
  }

  // F19707 · _onContentSizeChange
  function make19707(env) {
    return H.capture(function _onContentSizeChange(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r4 = arg2;
      r1 = env;
      r2 = r1[0];
      r6 = r2._listMetrics;
      r3 = r6.notifyListContentLayout;
      r1 = {layout: null, orientation: null};
      r7 = {width: null, height: null};
      r7.width = r5;
      r7.height = r4;
      r1.layout = r7;
      r7 = r2._orientation;
      r7 = Reflect.apply(r7, r2, []);
      r1.orientation = r7;
      r1 = Reflect.apply(r3, r6, [r1]);
      r1 = r2._maybeScrollToInitialScrollIndex;
      r1 = Reflect.apply(r1, r2, [r5, r4]);
      r1 = r2.props;
      r1 = r1.onContentSizeChange;
      if (r1) {
        r3 = r2.props;
        r1 = r3.onContentSizeChange;
        r1 = Reflect.apply(r1, r3, [r5, r4]);
      }
      r1 = r2._scheduleCellsToRenderUpdate;
      r1 = Reflect.apply(r1, r2, []);
      r1 = r2._maybeCallOnEdgeReached;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19708 · _convertParentScrollMetrics
  function make19708(env) {
    return H.capture(function _convertParentScrollMetrics(arg1) {
      "use strict";
      const get_offset = arg1.offset;
      const value = env[0];
      const get__offsetFromParentVirtualizedList = value._offsetFromParentVirtualizedList;
      const value2 = get_offset - get__offsetFromParentVirtualizedList;
      const get_visibleLength = arg1.visibleLength;
      const get__scrollMetrics = value._scrollMetrics;
      const get_offset2 = get__scrollMetrics.offset;
      const value3 = value2 - get_offset2;
      const get__listMetrics = value._listMetrics;
      const get_getContentLength = get__listMetrics.getContentLength;
      const value4 = Reflect.apply(get_getContentLength, get__listMetrics, []);
      const value5 = {visibleLength: null, contentLength: null, offset: null, dOffset: null};
      value5.visibleLength = get_visibleLength;
      value5.contentLength = value4;
      value5.offset = value2;
      value5.dOffset = value3;
      return value5;
    }, env);
  }

  // F19709 · _onScroll
  function make19709(env) {
    return H.capture(function _onScroll(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = H.scope(env);
            r6 = arg1;
            r3[0] = r6;
            r4 = r5[0];
            r8 = r4._nestedChildLists;
            r7 = r8.forEach;
            r3 = make30535(r3);
            r3 = Reflect.apply(r7, r8, [r3]);
            r3 = r4.props;
            r3 = r3.onScroll;
            if (!r3) { block = 68; continue; }
            r7 = r4.props;
            r3 = r7.onScroll;
            r3 = Reflect.apply(r3, r7, [r6]);
          case 68:
            r9 = r6.timeStamp;
            r7 = r4._selectCrossAxisLength;
            r3 = r6.nativeEvent;
            r3 = r3.layoutMeasurement;
            r13 = Reflect.apply(r7, r4, [r3]);
            r7 = r4._selectLength;
            r3 = r6.nativeEvent;
            r3 = r3.layoutMeasurement;
            r15 = Reflect.apply(r7, r4, [r3]);
            r7 = r4._selectLength;
            r3 = r6.nativeEvent;
            r3 = r3.contentSize;
            r7 = Reflect.apply(r7, r4, [r3]);
            r3 = r4._offsetFromScrollEvent;
            r14 = Reflect.apply(r3, r4, [r6]);
            r3 = r4._scrollMetrics;
            r3 = r3.offset;
            r11 = r14 - r3;
            r3 = r4._isNestedWithSameOrientation;
            r3 = Reflect.apply(r3, r4, []);
            r10 = r14;
            r8 = r15;
            if (!r3) { block = 270; continue; }
            r12 = r4._listMetrics;
            r3 = r12.getContentLength;
            r3 = Reflect.apply(r3, r12, []);
            r0 = 0;
            if (r3 === r0) { block = 681; continue; }
            r12 = r4._convertParentScrollMetrics;
            r3 = {visibleLength: null, offset: null};
            r3.visibleLength = r15;
            r3.offset = r14;
            r3 = Reflect.apply(r12, r4, [r3]);
            r8 = r3.visibleLength;
            r7 = r3.contentLength;
            r10 = r3.offset;
            r11 = r3.dOffset;
            r3 = r4._scrollMetrics;
            r13 = r3.crossAxisLength;
          case 270:
            r3 = r4._scrollMetrics;
            r3 = r3.timestamp;
            r1 = 1;
            r12 = r1;
            if (!r3) { block = 326; continue; }
            r3 = globalThis;
            r15 = H.globalValue("Math");
            r14 = r15.max;
            r3 = r4._scrollMetrics;
            r3 = r3.timestamp;
            r3 = r9 - r3;
            r12 = Reflect.apply(r14, r15, [r1, r3]);
          case 326:
            r3 = r11 / r12;
            r0 = 500;
            if (!(r12 > r0)) { block = 456; continue; }
            r14 = r4._scrollMetrics;
            r14 = r14.dt;
            if (!(r14 > r0)) { block = 456; continue; }
            r0 = 5;
            r0 = r0 * r8;
            if (!(r7 > r0)) { block = 456; continue; }
            r14 = r4._hasWarned;
            r14 = r14.perf;
            if (r14) { block = 456; continue; }
            r14 = env.p;
            r14 = r14[3];
            r15 = r14.default;
            r14 = {dt: null, prevDt: null, contentLength: null};
            r14.dt = r12;
            r16 = r4._scrollMetrics;
            r16 = r16.dt;
            r14.prevDt = r16;
            r14.contentLength = r7;
            r7 = "VirtualizedList: You have a large list that is slow to update - make sure your renderItem function renders components that follow React performance best practices like PureComponent, shouldComponentUpdate, etc.";
            r2 = void 0;
            r7 = Reflect.apply(r15, r2, [r7, r14]);
            r7 = r4._hasWarned;
            r2 = true;
            r7.perf = r2;
          case 456:
            r7 = r6.nativeEvent;
            r7 = r7.zoomScale;
            r0 = 0;
            r2 = r7 < r0;
            r7 = r1;
            if (r2) { block = 490; continue; }
            r6 = r6.nativeEvent;
            r7 = r6.zoomScale;
          case 490:
            r6 = {crossAxisLength: null, dt: null, dOffset: null, offset: null, timestamp: null, velocity: null, visibleLength: null, zoomScale: null};
            r6.crossAxisLength = r13;
            r6.dt = r12;
            r6.dOffset = r11;
            r6.offset = r10;
            r6.timestamp = r9;
            r6.velocity = r3;
            r6.visibleLength = r8;
            r6.zoomScale = r7;
            r4._scrollMetrics = r6;
            r6 = r4.state;
            r6 = r6.pendingScrollUpdateCount;
            if (!(r6 > r0)) { block = 573; continue; }
            r2 = true;
            r4._hasPendingStateUpdate = r2;
            r6 = r4.setState;
            r5 = make30536(r5);
            r5 = Reflect.apply(r6, r4, [r5]);
          case 573:
            r7 = r4._updateViewableItems;
            r6 = r4.props;
            r5 = r4.state;
            r5 = r5.cellsAroundViewport;
            r5 = Reflect.apply(r7, r4, [r6, r5]);
            r5 = r4._notifyCrossOrientationChildren;
            r2 = false;
            r5 = Reflect.apply(r5, r4, [r2, r0]);
            r5 = r4.props;
            if (r5) { block = 627; continue; }
            r2 = void 0;
            return r2;
          case 627:
            r5 = r4._maybeCallOnEdgeReached;
            r5 = Reflect.apply(r5, r4, []);
            if (r3 === r0) { block = 657; continue; }
            r5 = r4._fillRateHelper;
            r3 = r5.activate;
            r3 = Reflect.apply(r3, r5, []);
          case 657:
            r3 = r4._computeBlankness;
            r3 = Reflect.apply(r3, r4, []);
            r3 = r4._scheduleCellsToRenderUpdate;
            r3 = Reflect.apply(r3, r4, []);
            r2 = void 0;
            return r2;
          case 681:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F19710 · _onScrollBeginDrag
  function make19710(env) {
    return H.capture(function _onScrollBeginDrag(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r2 = env;
      r2 = r2[0];
      r6 = r2._nestedChildLists;
      r5 = r6.forEach;
      r3 = make30537(r3);
      r3 = Reflect.apply(r5, r6, [r3]);
      r6 = r2._viewabilityTuples;
      r5 = r6.forEach;
      r0 = void 0;
      r3 = make30538(r0);
      r3 = Reflect.apply(r5, r6, [r3]);
      r1 = true;
      r2._hasInteracted = r1;
      r3 = r2.props;
      r3 = r3.onScrollBeginDrag;
      if (r3) {
        r3 = r2.props;
        r2 = r3.onScrollBeginDrag;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r0;
    }, env);
  }

  // F19711 · _onScrollEndDrag
  function make19711(env) {
    return H.capture(function _onScrollEndDrag(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r1 = env;
      r1 = r1[0];
      r5 = r1._nestedChildLists;
      r4 = r5.forEach;
      r2 = make30539(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      r2 = r3.nativeEvent;
      r5 = r2.velocity;
      if (r5) {
        r4 = r1._scrollMetrics;
        r2 = r1._selectOffset;
        r2 = Reflect.apply(r2, r1, [r5]);
        r4.velocity = r2;
      }
      r2 = r1._computeBlankness;
      r2 = Reflect.apply(r2, r1, []);
      r2 = r1.props;
      r2 = r2.onScrollEndDrag;
      if (r2) {
        r2 = r1.props;
        r1 = r2.onScrollEndDrag;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19712 · _onMomentumScrollBegin
  function make19712(env) {
    return H.capture(function _onMomentumScrollBegin(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r3 = arg1;
      r2[0] = r3;
      r1 = env;
      r1 = r1[0];
      r5 = r1._nestedChildLists;
      r4 = r5.forEach;
      r2 = make30540(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      r2 = r1.props;
      r2 = r2.onMomentumScrollBegin;
      if (r2) {
        r2 = r1.props;
        r1 = r2.onMomentumScrollBegin;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19713 · _onMomentumScrollEnd
  function make19713(env) {
    return H.capture(function _onMomentumScrollEnd(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = H.scope(null);
      r4 = arg1;
      r3[0] = r4;
      r2 = env;
      r2 = r2[0];
      r6 = r2._nestedChildLists;
      r5 = r6.forEach;
      r3 = make30541(r3);
      r3 = Reflect.apply(r5, r6, [r3]);
      r3 = r2._scrollMetrics;
      r0 = 0;
      r3.velocity = r0;
      r3 = r2._computeBlankness;
      r3 = Reflect.apply(r3, r2, []);
      r3 = r2.props;
      r3 = r3.onMomentumScrollEnd;
      if (r3) {
        r3 = r2.props;
        r2 = r3.onMomentumScrollEnd;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19714 · _updateCellsToRender
  function make19714(env) {
    return H.capture(function _updateCellsToRender(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r5 = arg1;
      r4 = r2[0];
      r7 = r4._updateViewableItems;
      r6 = r4.props;
      r3 = r4.state;
      r3 = r3.cellsAroundViewport;
      r3 = Reflect.apply(r7, r4, [r6, r3]);
      r3 = r4._notifyCrossOrientationChildren;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r4._hasPendingStateUpdate;
      if (!(r3)) {
        r3 = r4._scrollMetrics;
        r3 = r3.visibleLength;
        r0 = 0;
        if (!(!(r3 > r0))) {
          r6 = r4._listMetrics;
          r3 = r6.getContentLength;
          r3 = Reflect.apply(r3, r6, []);
          if (!(!(r3 > r0))) {
            r3 = env.p;
            r8 = r3[18];
            r7 = r8._computeCellsUpdate;
            r6 = r4.props;
            r3 = r4.state;
            r3 = Reflect.apply(r7, r8, [r4, r6, r3]);
            r1 = null;
            if (!(!(r3 == r1))) {
              if (!(r5 == r1)) {
                r1 = void 0;
                r3 = Reflect.apply(r5, r1, []);
              }
              r1 = void 0;
              return r1;
            }
          }
        }
      }
      r1 = true;
      r4._hasPendingStateUpdate = r1;
      r3 = r4.setState;
      r2 = make30542(r2);
      r2 = Reflect.apply(r3, r4, [r2, r5]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19715 · _createViewToken
  function make19715(env) {
    return H.capture(function _createViewToken(arg1, arg2, arg3) {
      "use strict";
      const get_data = arg3.data;
      const get_getItem = arg3.getItem;
      const value = get_getItem(get_data, arg1);
      const value2 = {index: null, item: null, key: null, isViewable: null};
      value2.index = arg1;
      value2.item = value;
      const value3 = env[18];
      const get__keyExtractor = value3._keyExtractor;
      const value4 = Reflect.apply(get__keyExtractor, value3, [value, arg1, arg3]);
      value2.key = value4;
      value2.isViewable = arg2;
      return value2;
    }, env);
  }

  // F19716 · _getNonViewportRenderRegions
  function make19716(env) {
    return H.capture(function _getNonViewportRenderRegions(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r4 = r12[0];
            r5 = r4._lastFocusedCellKey;
            if (!r5) { block = 35; continue; }
            r6 = r4._cellRefs;
            r5 = r4._lastFocusedCellKey;
            r5 = r6[r5];
            if (r5) { block = 41; continue; }
          case 35:
            r5 = [];
            return r5;
          case 41:
            r11 = arg1;
            r6 = r4._cellRefs;
            r5 = r4._lastFocusedCellKey;
            r5 = r6[r5];
            r5 = r5.props;
            r5 = r5.index;
            r7 = r11.getItemCount;
            r6 = r11.data;
            r10 = Reflect.apply(r7, r11, [r6]);
            if (r5 >= r10) { block = 387; continue; }
            r6 = env.p;
            r7 = r6[18];
            r6 = r7._getItemKey;
            r7 = Reflect.apply(r6, r7, [r11, r5]);
            r6 = r4._lastFocusedCellKey;
            if (!(r7 === r6)) { block = 387; continue; }
            r1 = 1;
            r0 = r5 - r1;
            r9 = 0;
            r6 = r5;
            r7 = r4;
            if (!(r9 <= r0)) { block = 253; continue; }
            r8 = r4._scrollMetrics;
            r8 = r8.visibleLength;
            r3 = r9 < r8;
            r13 = 0;
            r8 = r5;
            r6 = r8;
            r7 = r4;
            if (!r3) { block = 253; continue; }
          case 174:
            r16 = H.dec(r8);
            r15 = r12[0];
            r14 = r15._listMetrics;
            r4 = r14.getCellMetricsApprox;
            r4 = Reflect.apply(r4, r14, [r0, r11]);
            r4 = r4.length;
            r14 = r13 + r4;
            r2 = r0 - r1;
            r6 = r16;
            r7 = r15;
            if (!(r9 <= r2)) { block = 253; continue; }
            r4 = r15._scrollMetrics;
            r4 = r4.visibleLength;
            r0 = r2;
            r8 = r16;
            r6 = r8;
            r7 = r15;
            r13 = r14;
            if (r13 < r4) { block = 174; continue; }
          case 253:
            r8 = r5 + r1;
            r4 = r5;
            if (!(r8 < r10)) { block = 363; continue; }
            r7 = r7._scrollMetrics;
            r7 = r7.visibleLength;
            r3 = r9 < r7;
            r9 = 0;
            r7 = r5;
            r4 = r7;
            if (!r3) { block = 363; continue; }
          case 291:
            r14 = H.inc(r7);
            r5 = r12[0];
            r15 = r5._listMetrics;
            r13 = r15.getCellMetricsApprox;
            r13 = Reflect.apply(r13, r15, [r8, r11]);
            r13 = r13.length;
            r13 = r9 + r13;
            r1 = H.inc(r8);
            r4 = r14;
            if (!(r1 < r10)) { block = 363; continue; }
            r5 = r5._scrollMetrics;
            r5 = r5.visibleLength;
            r8 = r1;
            r7 = r14;
            r4 = r7;
            r9 = r13;
            if (r9 < r5) { block = 291; continue; }
          case 363:
            r5 = {first: null, last: null};
            r5.first = r6;
            r5.last = r4;
            r4 = [];
            r4[0] = r5;
            return r4;
          case 387:
            r4 = [];
            return r4;
        }
      }
    }, env);
  }

  // F19717
  function make19717(env) {
    return H.capture(function fn19717(arg1) {
      "use strict";
      const value = {viewabilityHelper: null, onViewableItemsChanged: null};
      const value2 = env[7];
      const get_default = value2.default;
      const get_viewabilityConfig = arg1.viewabilityConfig;
      const value3 = Reflect.construct(get_default, [get_viewabilityConfig]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value.viewabilityHelper = value4;
      const get_onViewableItemsChanged = arg1.onViewableItemsChanged;
      value.onViewableItemsChanged = get_onViewableItemsChanged;
      return value;
    }, env);
  }

  // F19718
  function make19718(env) {
    return H.capture(function fn19718(arg1) {
      "use strict";
      const get_recordInteraction = arg1.recordInteraction;
      Reflect.apply(get_recordInteraction, arg1, []);
      return void 0;
    }, env);
  }

  // F19719
  function make19719(env) {
    return H.capture(function fn19719(arg1) {
      "use strict";
      const get_viewabilityHelper = arg1.viewabilityHelper;
      const get_recordInteraction = get_viewabilityHelper.recordInteraction;
      Reflect.apply(get_recordInteraction, get_viewabilityHelper, []);
      return void 0;
    }, env);
  }

  // F19720
  function make19720(env) {
    return H.capture(function fn19720(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = arg1;
              r4 = r1[1];
              if (r4) { block = 45; continue; }
              r6 = r1[3];
              r3 = r6._getCellVisibilityByKey;
              r2 = r5.cellKey;
              r0 = r1[2];
              r2 = Reflect.apply(r3, r6, [r2, r0]);
              r0 = false;
              r4 = r2 === r0;
            case 45:
              handler = 67;
              r3 = arg2;
              r2 = r1[3];
              r0 = r2._updateChildSuppression;
              r0 = Reflect.apply(r0, r2, [r5, r3, r4]);
              block = 93; continue;
            case 67:
              handler = -1;
              r2 = caught;
              r3 = r1[0];
              r0 = null;
              if (!(r3 == r0)) { block = 93; continue; }
              r0 = {value: null};
              r0.value = r2;
              r1[0] = r0;
            case 93:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F19721
  function make19721(env) {
    return H.capture(function fn19721(arg1) {
      "use strict";
      const get_hasMore = arg1.hasMore;
      return Reflect.apply(get_hasMore, arg1, []);
    }, env);
  }

  // F19722
  function make19722(env) {
    return H.capture(function fn19722(arg1) {
      "use strict";
      const get_viewabilityHelper = arg1.viewabilityHelper;
      const get_dispose = get_viewabilityHelper.dispose;
      Reflect.apply(get_dispose, get_viewabilityHelper, []);
      return void 0;
    }, env);
  }

  // F19723 · onLayout
  function make19723(env) {
    return H.capture(function onLayout(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      r4 = r1[1];
      r2 = r4._onLayoutEmpty;
      r2 = Reflect.apply(r2, r4, [r3]);
      r1 = r1[0];
      r2 = r1.props;
      r2 = r2.onLayout;
      if (r2) {
        r2 = r1.props;
        r1 = r2.onLayout;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19724
  function make19724(env) {
    return H.capture(function fn19724(arg1) {
      "use strict";
      const get_viewabilityHelper = arg1.viewabilityHelper;
      const get_resetViewableIndices = get_viewabilityHelper.resetViewableIndices;
      Reflect.apply(get_resetViewableIndices, get_viewabilityHelper, []);
      return void 0;
    }, env);
  }

  // F19725
  function make19725(env) {
    return H.capture(function fn19725(arg1) {
      "use strict";
      const get_measureLayoutRelativeToContainingList = arg1.measureLayoutRelativeToContainingList;
      Reflect.apply(get_measureLayoutRelativeToContainingList, arg1, []);
      return void 0;
    }, env);
  }

  // F19726
  function make19726(env) {
    return H.capture(function fn19726(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r9 = arg3;
      r8 = arg4;
      r2 = env;
      r3 = r2[0];
      r4 = r3._selectOffset;
      r2 = {x: null, y: null};
      r5 = arg1;
      r2.x = r5;
      r5 = arg2;
      r2.y = r5;
      r2 = Reflect.apply(r4, r3, [r2]);
      r3._offsetFromParentVirtualizedList = r2;
      r4 = r3._selectCrossAxisLength;
      r2 = {width: null, height: null};
      r2.width = r9;
      r2.height = r8;
      r5 = Reflect.apply(r4, r3, [r2]);
      r6 = r3._listMetrics;
      r4 = r6.notifyListContentLayout;
      r2 = {layout: null, orientation: null};
      r7 = {width: null, height: null};
      r7.width = r9;
      r7.height = r8;
      r2.layout = r7;
      r7 = r3._orientation;
      r7 = Reflect.apply(r7, r3, []);
      r2.orientation = r7;
      r2 = Reflect.apply(r4, r6, [r2]);
      r4 = r3._convertParentScrollMetrics;
      r6 = r3.context;
      r2 = r6.getScrollMetrics;
      r2 = Reflect.apply(r2, r6, []);
      r2 = Reflect.apply(r4, r3, [r2]);
      r4 = r3._scrollMetrics;
      r4 = r4.crossAxisLength;
      r0 = r4 !== r5;
      if (!(r0)) {
        r4 = r3._scrollMetrics;
        r6 = r4.visibleLength;
        r4 = r2.visibleLength;
        r0 = r6 !== r4;
      }
      if (!(r0)) {
        r4 = r3._scrollMetrics;
        r6 = r4.offset;
        r4 = r2.offset;
        r0 = r6 !== r4;
      }
      if (r0) {
        r4 = r3._scrollMetrics;
        r4.crossAxisLength = r5;
        r5 = r3._scrollMetrics;
        r4 = r2.visibleLength;
        r5.visibleLength = r4;
        r4 = r3._scrollMetrics;
        r2 = r2.offset;
        r4.offset = r2;
        r5 = r3._nestedChildLists;
        r4 = r5.forEach;
        r0 = void 0;
        r2 = make30544(r0);
        r2 = Reflect.apply(r4, r5, [r2]);
        r2 = r3._notifyCrossOrientationChildren;
        r2 = Reflect.apply(r2, r3, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19727
  function make19727(env) {
    return H.capture(function fn19727(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F19728
  function make19728(env) {
    return H.capture(function fn19728(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[14];
      const get_jsx = value.jsx;
      const value2 = get_p[13];
      const get_View = value2.View;
      const value3 = {style: null};
      const value4 = get_p[17];
      const get_debugOverlayBase = value4.debugOverlayBase;
      const value5 = [];
      value5[0] = get_debugOverlayBase;
      const get_debugOverlayFrame = value4.debugOverlayFrame;
      value5[1] = get_debugOverlayFrame;
      const value6 = {top: null, height: null};
      const get_offset = arg1.offset;
      const value7 = env[0];
      const value8 = get_offset * value7;
      value6.top = value8;
      const get_length = arg1.length;
      const value9 = get_length * value7;
      value6.height = value9;
      value5[2] = value6;
      value3.style = value5;
      const value10 = "f" + arg2;
      return get_jsx(get_View, value3, value10);
    }, env);
  }

  // F19729
  function make19729(env) {
    return H.capture(function fn19729() {
      "use strict";
      var r0, r1, r2, r3;
      r2 = env;
      r1 = r2[1];
      r3 = r1._hiPriUpdateId;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = false;
        r1._hiPriInProgress = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19730
  function make19730(env) {
    return H.capture(function fn19730() {
      "use strict";
      const value = env[1];
      value._updateCellsToRenderTimeoutID = null;
      const get__updateCellsToRender = value._updateCellsToRender;
      Reflect.apply(get__updateCellsToRender, value, []);
      return void 0;
    }, env);
  }

  // F19731
  function make19731(env) {
    return H.capture(function fn19731(arg1) {
      "use strict";
      const get_viewabilityHelper = arg1.viewabilityHelper;
      const get_onUpdate = get_viewabilityHelper.onUpdate;
      const value = env[1];
      const value2 = env[4];
      const get__scrollMetrics = value2._scrollMetrics;
      const get_offset = get__scrollMetrics.offset;
      const value3 = env[3];
      const get__listMetrics = value2._listMetrics;
      const get__createViewToken = value2._createViewToken;
      const get_onViewableItemsChanged = arg1.onViewableItemsChanged;
      const value4 = env[2];
      const value5 = env[0];
      Reflect.apply(get_onUpdate, get_viewabilityHelper, [value, get_offset, value3, get__listMetrics, get__createViewToken, get_onViewableItemsChanged, value4, value5]);
      return void 0;
    }, env);
  }

  // F30533
  function make30533(env) {
    return H.capture(function fn30533(arg1) {
      "use strict";
      const get__onParentViewportChanged = arg1._onParentViewportChanged;
      const value = env[0];
      Reflect.apply(get__onParentViewportChanged, arg1, [value]);
      return void 0;
    }, env);
  }

  // F30534
  function make30534(env) {
    return H.capture(function fn30534(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r0 = null;
      r3 = r2 != r0;
      if (r3) {
        r1 = env.p;
        r1 = r1[0];
        r1 = r1._cellRefs;
        r3 = r1[r2];
      }
      if (r3) {
        r1 = env;
        r2 = r3.updateSeparatorProps;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30535
  function make30535(env) {
    return H.capture(function fn30535(arg1) {
      "use strict";
      const get__onScroll = arg1._onScroll;
      const value = env[0];
      Reflect.apply(get__onScroll, arg1, [value]);
      return void 0;
    }, env);
  }

  // F30536
  function make30536(env) {
    return H.capture(function fn30536() {
      "use strict";
      const value = env[0];
      value._hasPendingStateUpdate = false;
      return {pendingScrollUpdateCount: 0};
    }, env);
  }

  // F30537
  function make30537(env) {
    return H.capture(function fn30537(arg1) {
      "use strict";
      const get__onScrollBeginDrag = arg1._onScrollBeginDrag;
      const value = env[0];
      Reflect.apply(get__onScrollBeginDrag, arg1, [value]);
      return void 0;
    }, env);
  }

  // F30538
  function make30538(env) {
    return H.capture(function fn30538(arg1) {
      "use strict";
      const get_viewabilityHelper = arg1.viewabilityHelper;
      const get_recordInteraction = get_viewabilityHelper.recordInteraction;
      Reflect.apply(get_recordInteraction, get_viewabilityHelper, []);
      return void 0;
    }, env);
  }

  // F30539
  function make30539(env) {
    return H.capture(function fn30539(arg1) {
      "use strict";
      const get__onScrollEndDrag = arg1._onScrollEndDrag;
      const value = env[0];
      Reflect.apply(get__onScrollEndDrag, arg1, [value]);
      return void 0;
    }, env);
  }

  // F30540
  function make30540(env) {
    return H.capture(function fn30540(arg1) {
      "use strict";
      const get__onMomentumScrollBegin = arg1._onMomentumScrollBegin;
      const value = env[0];
      Reflect.apply(get__onMomentumScrollBegin, arg1, [value]);
      return void 0;
    }, env);
  }

  // F30541
  function make30541(env) {
    return H.capture(function fn30541(arg1) {
      "use strict";
      const get__onMomentumScrollEnd = arg1._onMomentumScrollEnd;
      const value = env[0];
      Reflect.apply(get__onMomentumScrollEnd, arg1, [value]);
      return void 0;
    }, env);
  }

  // F30542
  function make30542(env) {
    return H.capture(function fn30542(arg1, arg2) {
      "use strict";
      const value = env[0];
      value._hasPendingStateUpdate = false;
      const get_p = env.p;
      const value2 = get_p[18];
      const get__computeCellsUpdate = value2._computeCellsUpdate;
      return Reflect.apply(get__computeCellsUpdate, value2, [value, arg2, arg1]);
    }, env);
  }

  // F30543 · ref
  function make30543(env) {
    return H.capture(function ref(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get__cellRefs = value._cellRefs;
      const value2 = env[0];
      get__cellRefs[value2] = arg1;
      return void 0;
    }, env);
  }

  // F30544
  function make30544(env) {
    return H.capture(function fn30544(arg1) {
      "use strict";
      const get_measureLayoutRelativeToContainingList = arg1.measureLayoutRelativeToContainingList;
      Reflect.apply(get_measureLayoutRelativeToContainingList, arg1, []);
      return void 0;
    }, env);
  }

  return make332(void 0);
};

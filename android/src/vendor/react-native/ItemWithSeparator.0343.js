// Metro 343 · ItemWithSeparator
module.exports = function(H) {
  // F344
  function make344(env) {
    return H.capture(function module343(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r3[0] = r5;
      r2 = exports;
      r4 = dependencies;
      r3[1] = r4;
      r1 = make5238(r3);
      r3[7] = r1;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[2] = r1;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[2];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[3] = r1;
      r1 = r4[3];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[4] = r1;
      r3[5] = r1;
      r4 = r4[5];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[6] = r4;
      r1 = r1.PureComponent;
      r1 = H.derived(make5239(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "scrollToLocation";
      r4 = make5240(r0);
      H.own(r6, r5, r4, false);
      r5 = "getListRef";
      r4 = make5241(r0);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make5242(r3);
      H.own(r6, r5, r4, false);
      r5 = "_getItem";
      r4 = make5243(r0);
      H.own(r6, r5, r4, false);
      r5 = "_subExtractor";
      r4 = make5244(r3);
      H.own(r6, r5, r4, false);
      r5 = "_getSeparatorComponent";
      r4 = make5245(r0);
      H.own(r6, r5, r4, false);
      r3[8] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5238 · ItemWithSeparator
  function make5238(env) {
    return H.capture(function ItemWithSeparator(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r5 = env;
      r4 = H.scope(null);
      r8 = arg1;
      r12 = r8.LeadingSeparatorComponent;
      r4[0] = r12;
      r13 = r8.SeparatorComponent;
      r4[1] = r13;
      r22 = r8.cellKey;
      r4[2] = r22;
      r6 = r8.prevCellKey;
      r4[3] = r6;
      r21 = r8.setSelfHighlightCallback;
      r4[4] = r21;
      r6 = r8.updateHighlightFor;
      r4[5] = r6;
      r6 = r8.setSelfUpdatePropsCallback;
      r4[6] = r6;
      r7 = r8.updatePropsFor;
      r4[7] = r7;
      r18 = r8.item;
      r11 = r8.index;
      r10 = r8.section;
      r7 = r8.inverted;
      r9 = r5[4];
      r14 = r9.useState;
      r3 = false;
      r1 = void 0;
      r15 = Reflect.apply(r14, r1, [r3]);
      r16 = r15;
      r14 = H.begin(r16);
      r15 = r16;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r17 = r14;
      r0 = r17 === r1;
      r17 = void 0;
      if (!(r0)) {
        r17 = r15;
      }
      r15 = void 0;
      if (!(r0)) {
        step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
        r19 = r14;
        r2 = r19 === r1;
        r15 = void 0;
        r0 = r2;
        if (!(r2)) {
          r15 = r16;
          r0 = r2;
        }
      }
      r4[8] = r15;
      if (!(r0)) {
        H.close(r14, false);
      }
      r14 = r9.useState;
      r15 = Reflect.apply(r14, r1, [r3]);
      r19 = r15;
      r14 = H.begin(r19);
      r15 = r19;
      step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
      r15 = r14;
      r0 = r15 === r1;
      r15 = void 0;
      if (!(r0)) {
        r15 = r16;
      }
      r16 = void 0;
      if (!(r0)) {
        step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
        r20 = r14;
        r2 = r20 === r1;
        r16 = void 0;
        r0 = r2;
        if (!(r2)) {
          r16 = r19;
          r0 = r2;
        }
      }
      r4[9] = r16;
      if (!(r0)) {
        H.close(r14, false);
      }
      r16 = r9.useState;
      r14 = {leadingItem: null, leadingSection: null, section: null, trailingItem: null, trailingSection: null};
      r19 = r8.leadingItem;
      r14.leadingItem = r19;
      r19 = r8.leadingSection;
      r14.leadingSection = r19;
      r19 = r8.section;
      r14.section = r19;
      r19 = r8.item;
      r14.trailingItem = r19;
      r19 = r8.trailingSection;
      r14.trailingSection = r19;
      r16 = Reflect.apply(r16, r1, [r14]);
      r20 = r16;
      r14 = H.begin(r20);
      r16 = r20;
      step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
      r16 = r14;
      r0 = r16 === r1;
      r16 = void 0;
      if (!(r0)) {
        r16 = r19;
      }
      r4[10] = r16;
      r19 = void 0;
      if (!(r0)) {
        step = H.next(r14); if (step) { r20 = step.value; } else { r14 = r20 = void 0; };
        r23 = r14;
        r2 = r23 === r1;
        r19 = void 0;
        r0 = r2;
        if (!(r2)) {
          r19 = r20;
          r0 = r2;
        }
      }
      r4[11] = r19;
      if (!(r0)) {
        H.close(r14, false);
      }
      r19 = r9.useState;
      r14 = {leadingItem: null, leadingSection: null, section: null, trailingItem: null, trailingSection: null};
      r20 = r8.item;
      r14.leadingItem = r20;
      r20 = r8.leadingSection;
      r14.leadingSection = r20;
      r20 = r8.section;
      r14.section = r20;
      r20 = r8.trailingItem;
      r14.trailingItem = r20;
      r20 = r8.trailingSection;
      r14.trailingSection = r20;
      r14 = Reflect.apply(r19, r1, [r14]);
      r23 = r14;
      r19 = H.begin(r23);
      r14 = r23;
      step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
      r14 = r19;
      r0 = r14 === r1;
      r14 = void 0;
      if (!(r0)) {
        r14 = r20;
      }
      r4[12] = r14;
      r20 = void 0;
      if (!(r0)) {
        step = H.next(r19); if (step) { r23 = step.value; } else { r19 = r23 = void 0; };
        r24 = r19;
        r2 = r24 === r1;
        r20 = void 0;
        r0 = r2;
        if (!(r2)) {
          r20 = r23;
          r0 = r2;
        }
      }
      r4[13] = r20;
      if (!(r0)) {
        H.close(r19, false);
      }
      r19 = r9.useEffect;
      r9 = [];
      r9[0] = r22;
      r9[1] = r21;
      r9[2] = r20;
      r9[3] = r6;
      r6 = make19751(r4);
      r6 = Reflect.apply(r19, r1, [r6, r9]);
      r9 = {highlight: null, unhighlight: null, updateProps: null};
      r6 = make19752(r4);
      r9.highlight = r6;
      r6 = make19753(r4);
      r9.unhighlight = r6;
      r4 = make19754(r4);
      r9.updateProps = r4;
      r6 = r8.renderItem;
      r4 = {item: null, index: null, section: null, separators: null};
      r4.item = r18;
      r4.index = r11;
      r4.section = r10;
      r4.separators = r9;
      r10 = Reflect.apply(r6, r8, [r4]);
      r8 = null;
      r4 = r12 != r8;
      if (r4) {
        r9 = r5[5];
        r6 = r9.isValidElement;
        r9 = Reflect.apply(r6, r9, [r12]);
        r6 = r12;
        if (!(r9)) {
          r9 = r5[6];
          r11 = r9.jsx;
          r9 = {highlighted: null};
          r9.highlighted = r17;
          r26 = r9;
          r25 = r16;
          r16 = H.spread(r26, r25);
          r6 = Reflect.apply(r11, r1, [r12, r9]);
        }
        r4 = r6;
      }
      r6 = r13 != r8;
      if (r6) {
        r11 = r5[5];
        r9 = r11.isValidElement;
        r11 = Reflect.apply(r9, r11, [r13]);
        r9 = r13;
        if (!(r11)) {
          r11 = r5[6];
          r12 = r11.jsx;
          r11 = {highlighted: null};
          r11.highlighted = r15;
          r26 = r11;
          r25 = r14;
          r14 = H.spread(r26, r25);
          r9 = Reflect.apply(r12, r1, [r13, r11]);
        }
        r6 = r9;
      }
      r9 = r4;
      if (!(r4)) {
        r9 = r6;
      }
      r3 = r7 === r3;
      r7 = r6;
      if (r3) {
        r7 = r4;
      }
      if (r3) {
        r4 = r6;
      }
      r5 = r5[6];
      r6 = r5.jsxs;
      r5 = r5.Fragment;
      r11 = null;
      if (r9) {
        r11 = r7;
      }
      r7 = [];
      r7[0] = r11;
      r7[1] = r10;
      r8 = null;
      if (r9) {
        r8 = r4;
      }
      r4 = {children: null};
      r7[2] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F5239 · VirtualizedSectionList
  function make5239(env) {
    return H.capture(function VirtualizedSectionList() {
      "use strict";
      const value = env[8];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const fn__keyExtractor = make19755(scope);
      H.own(value3, "_keyExtractor", fn__keyExtractor);
      const fn__convertViewable = make19756(scope);
      H.own(value3, "_convertViewable", fn__convertViewable);
      const fn__onViewableItemsChanged = make19757(scope);
      H.own(value3, "_onViewableItemsChanged", fn__onViewableItemsChanged);
      const fn__renderItem = make19758(scope);
      H.own(value3, "_renderItem", fn__renderItem);
      const fn__updatePropsFor = make19759(scope);
      H.own(value3, "_updatePropsFor", fn__updatePropsFor);
      const fn__updateHighlightFor = make19760(scope);
      H.own(value3, "_updateHighlightFor", fn__updateHighlightFor);
      const fn__setUpdateHighlightFor = make19761(scope);
      H.own(value3, "_setUpdateHighlightFor", fn__setUpdateHighlightFor);
      const fn__setUpdatePropsFor = make19762(scope);
      H.own(value3, "_setUpdatePropsFor", fn__setUpdatePropsFor);
      const value4 = {};
      H.own(value3, "_updateHighlightMap", value4);
      const value5 = {};
      H.own(value3, "_updatePropsMap", value5);
      const fn__captureRef = make19763(scope);
      H.own(value3, "_captureRef", fn__captureRef);
      return value3;
    }, env);
  }

  // F5240 · scrollToLocation
  function make5240(env) {
    return H.capture(function scrollToLocation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r10 = arg1;
            r7 = r10.itemIndex;
            r1 = 1;
            r9 = r7 + r1;
            r8 = r10.sectionIndex;
            r3 = 0;
            r5 = r3 < r8;
            r2 = 2;
            r0 = 0;
            r7 = r9;
            if (!r5) { block = 103; continue; }
          case 42:
            r12 = r6.props;
            r11 = r12.getItemCount;
            r8 = r6.props;
            r8 = r8.sections;
            r8 = r8[r0];
            r8 = r8.data;
            r8 = Reflect.apply(r11, r12, [r8]);
            r8 = r8 + r2;
            r9 = r9 + r8;
            r0 = r0 + r1;
            r8 = r10.sectionIndex;
            r7 = r9;
            if (r0 < r8) { block = 42; continue; }
          case 103:
            r11 = r10.viewOffset;
            if (r11) { block = 114; continue; }
            r11 = 0;
          case 114:
            r8 = r6._listRef;
            r5 = null;
            if (r8 == r5) { block = 244; continue; }
            r8 = r6._listRef;
            r9 = r6.props;
            r12 = r9.stickySectionHeadersEnabled;
            r9 = r11;
            if (!r12) { block = 199; continue; }
            r12 = r8.__getListMetrics;
            r13 = Reflect.apply(r12, r8, []);
            r12 = r13.getCellMetricsApprox;
            r14 = r10.itemIndex;
            r3 = r7 - r14;
            r8 = r8.props;
            r3 = r3 - r1;
            r8 = Reflect.apply(r12, r13, [r3, r8]);
            r8 = r8.length;
            r9 = r11 + r8;
          case 199:
            r8 = {};
            r16 = r8;
            r15 = r10;
            r10 = H.spread(r16, r15);
            H.own(r8, "viewOffset", r9);
            H.own(r8, "index", r7);
            r7 = r6._listRef;
            r6 = r7.scrollToIndex;
            r6 = Reflect.apply(r6, r7, [r8]);
            r5 = void 0;
            return r5;
          case 244:
            r5 = void 0;
            return r5;
        }
      }
    }, env);
  }

  // F5241 · getListRef
  function make5241(env) {
    return H.capture(function getListRef() {
      "use strict";
      return this._listRef;
    }, env);
  }

  // F5242 · render
  function make5242(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = this;
              r5 = H.scope(null);
              r5[1] = r4;
              r3 = void 0;
              r1 = void 0;
              r11 = void 0;
              r6 = r4.props;
              r0 = r6.ItemSeparatorComponent;
              r0 = r6.SectionSeparatorComponent;
              r0 = r6.renderItem;
              r0 = r6.renderSectionFooter;
              r0 = r6.renderSectionHeader;
              r0 = r6.sections;
              r0 = r6.stickySectionHeadersEnabled;
              r18 = {};
              r10 = null;
              r16 = Object.setPrototypeOf({ItemSeparatorComponent: 0, SectionSeparatorComponent: 0, renderItem: 0, renderSectionFooter: 0, renderSectionHeader: 0, sections: 0, stickySectionHeadersEnabled: 0}, r10);
              r17 = r6;
              r8 = H.spread(r18, r17, r16);
              r0 = r4.props;
              r2 = r0.ListHeaderComponent;
              r0 = 0;
              r9 = 0;
              if (!r2) { block = 109; continue; }
              r9 = 1;
            case 109:
              handler = -1;
              r2 = r4.props;
              r2 = r2.stickySectionHeadersEnabled;
              r7 = void 0;
              if (!r2) { block = 129; continue; }
              r7 = [];
            case 129:
              handler = -1;
              r1 = 0;
              r5[0] = r0;
              r0 = r4.props;
              r0 = r0.sections;
              r6 = r0;
              r2 = H.begin(r6);
              r0 = 2;
            case 155:
              handler = -1;
              r12 = r6;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r3) { block = 251; continue; }
              handler = 244;
              r11 = r12;
              if (r7 == r10) { block = 193; continue; }
              r13 = r7.push;
              r12 = r1;
              r12 = r12 + r9;
              r12 = Reflect.apply(r13, r7, [r12]);
            case 193:
              handler = 244;
              r12 = r1;
              r13 = r12 + r0;
              r1 = r13;
              r5[0] = r13;
              r15 = r4.props;
              r14 = r15.getItemCount;
              r12 = r11;
              r12 = r12.data;
              r12 = Reflect.apply(r14, r15, [r12]);
              r12 = r13 + r12;
              r1 = r12;
              r5[0] = r12;
              block = 155; continue;
            case 244:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 251:
              handler = -1;
              r0 = env;
              r2 = r4._renderItem;
              r6 = Reflect.apply(r2, r4, [r1]);
              r1 = r0[6];
              r2 = r1.jsx;
              r0 = r0[2];
              r1 = r0.default;
              r0 = {};
              r18 = r0;
              r17 = r8;
              r8 = H.spread(r18, r17);
              r8 = r4._keyExtractor;
              H.own(r0, "keyExtractor", r8);
              H.own(r0, "stickyHeaderIndices", r7);
              H.own(r0, "renderItem", r6);
              r6 = r4.props;
              r6 = r6.sections;
              H.own(r0, "data", r6);
              r6 = make19764(r5);
              H.own(r0, "getItem", r6);
              r5 = make19765(r5);
              H.own(r0, "getItemCount", r5);
              r5 = r4.props;
              r6 = r5.onViewableItemsChanged;
              r5 = void 0;
              if (!r6) { block = 380; continue; }
              r5 = r4._onViewableItemsChanged;
            case 380:
              handler = -1;
              H.own(r0, "onViewableItemsChanged", r5);
              r4 = r4._captureRef;
              H.own(r0, "ref", r4);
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

  // F5243 · _getItem
  function make5243(env) {
    return H.capture(function _getItem(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r13 = arg2;
            if (r13) { block = 13; continue; }
            r8 = null;
            return r8;
          case 13:
            r9 = arg3;
            r4 = 1;
            r1 = r9 - r4;
            r9 = r13.length;
            r0 = 0;
            r8 = r0 < r9;
            r5 = 2;
            r6 = -1;
            if (!r8) { block = 105; continue; }
          case 46:
            r9 = r13[r0];
            r11 = r9.data;
            r10 = r12.getItemCount;
            r10 = Reflect.apply(r10, r12, [r11]);
            r3 = r0;
            r2 = r1;
            if (r2 === r6) { block = 123; continue; }
            if (r2 === r10) { block = 123; continue; }
            if (r2 < r10) { block = 109; continue; }
            r10 = r10 + r5;
            r1 = r2 - r10;
            r0 = r3 + r4;
            r10 = r13.length;
            if (r0 < r10) { block = 46; continue; }
          case 105:
            r8 = null;
            return r8;
          case 109:
            r10 = r12.getItem;
            r10 = Reflect.apply(r10, r12, [r11, r2]);
            return r10;
          case 123:
            return r9;
        }
      }
    }, env);
  }

  // F5244 · _subExtractor
  function make5244(env) {
    return H.capture(function _subExtractor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r7 = this;
            r7 = r7.props;
            r12 = r7.getItem;
            r11 = r7.getItemCount;
            r10 = r7.keyExtractor;
            r9 = r7.sections;
            r7 = r9.length;
            r0 = 0;
            r6 = r0 < r7;
            r5 = void 0;
            r1 = 1;
            r8 = globalThis;
            if (!r6) { block = 392; continue; }
          case 59:
            r15 = r9[r0];
            r7 = r15.data;
            r16 = r15.key;
            r2 = r0;
            r14 = r13;
            if (r16) { block = 93; continue; }
            r17 = H.globalValue("String");
            r16 = Reflect.apply(r17, r5, [r2]);
          case 93:
            r3 = r14 - r1;
            r14 = Reflect.apply(r11, r5, [r7]);
            r14 = r14 + r1;
            if (r3 >= r14) { block = 363; continue; }
            r4 = -1;
            if (r3 === r4) { block = 321; continue; }
            r14 = Reflect.apply(r11, r5, [r7]);
            if (r3 === r14) { block = 279; continue; }
            r19 = r15.keyExtractor;
            if (r19) { block = 150; continue; }
            r19 = r10;
          case 150:
            if (r19) { block = 179; continue; }
            r14 = env;
            r17 = r14[0];
            r14 = r14[1];
            r14 = r14[6];
            r14 = Reflect.apply(r17, r5, [r14]);
            r19 = r14.keyExtractor;
          case 179:
            r14 = {section: null, key: null, index: null, leadingItem: null, leadingSection: null, trailingItem: null, trailingSection: null};
            r14.section = r15;
            r17 = ":";
            r18 = r16 + r17;
            r17 = Reflect.apply(r12, r5, [r7, r3]);
            r17 = Reflect.apply(r19, r5, [r17, r3]);
            r17 = r18 + r17;
            r14.key = r17;
            r14.index = r3;
            r4 = r3 - r1;
            r17 = Reflect.apply(r12, r5, [r7, r4]);
            r14.leadingItem = r17;
            r4 = r2 - r1;
            r17 = r9[r4];
            r14.leadingSection = r17;
            r4 = r3 + r1;
            r17 = Reflect.apply(r12, r5, [r7, r4]);
            r14.trailingItem = r17;
            r4 = r2 + r1;
            r17 = r9[r4];
            r14.trailingSection = r17;
            return r14;
          case 279:
            r14 = {section: null, key: null, index: null, header: false, trailingSection: null};
            r14.section = r15;
            r17 = ":footer";
            r17 = r16 + r17;
            r14.key = r17;
            r4 = r2 + r1;
            r17 = r9[r4];
            r14.trailingSection = r17;
            return r14;
          case 321:
            r14 = {section: null, key: null, index: null, header: true, trailingSection: null};
            r14.section = r15;
            r15 = ":header";
            r15 = r16 + r15;
            r14.key = r15;
            r4 = r2 + r1;
            r15 = r9[r4];
            r14.trailingSection = r15;
            return r14;
          case 363:
            r7 = Reflect.apply(r11, r5, [r7]);
            r7 = r7 + r1;
            r13 = r3 - r7;
            r0 = r2 + r1;
            r7 = r9.length;
            if (r0 < r7) { block = 59; continue; }
          case 392:
            return r5;
        }
      }
    }, env);
  }

  // F5245 · _getSeparatorComponent
  function make5245(env) {
    return H.capture(function _getSeparatorComponent(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = this;
            r5 = arg1;
            r7 = arg2;
            if (r7) { block = 23; continue; }
            r3 = r8._subExtractor;
            r7 = Reflect.apply(r3, r8, [r5]);
          case 23:
            if (r7) { block = 30; continue; }
            r2 = null;
            return r2;
          case 30:
            r3 = r7.section;
            r4 = r3.ItemSeparatorComponent;
            if (r4) { block = 56; continue; }
            r3 = r8.props;
            r4 = r3.ItemSeparatorComponent;
          case 56:
            r6 = arg3;
            r3 = r8.props;
            r3 = r3.SectionSeparatorComponent;
            r0 = 1;
            r1 = r6 - r0;
            r6 = r7.index;
            r9 = r8.props;
            r8 = r9.getItemCount;
            r7 = r7.section;
            r7 = r7.data;
            r7 = Reflect.apply(r8, r9, [r7]);
            r0 = r7 - r0;
            r2 = r6 === r0;
            if (!r3) { block = 123; continue; }
            if (r2) { block = 139; continue; }
          case 123:
            if (!r4) { block = 135; continue; }
            if (r2) { block = 135; continue; }
            if (r5 === r1) { block = 135; continue; }
            return r4;
          case 135:
            r2 = null;
            return r2;
          case 139:
            return r3;
        }
      }
    }, env);
  }

  // F19751
  function make19751(env) {
    return H.capture(function fn19751() {
      const value = env[4];
      const value2 = env[2];
      const value3 = env[9];
      value(value2, value3);
      const value4 = env[6];
      const value5 = env[13];
      value4(value2, value5);
      return make30546(env);
    }, env);
  }

  // F19752 · highlight
  function make19752(env) {
    return H.capture(function highlight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[8];
      r0 = true;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[9];
      r4 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[3];
      r2 = null;
      if (!(r4 == r2)) {
        r3 = r3[5];
        r3 = Reflect.apply(r3, r1, [r4, r0]);
      }
      return r1;
    }, env);
  }

  // F19753 · unhighlight
  function make19753(env) {
    return H.capture(function unhighlight() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[8];
      r0 = false;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[9];
      r4 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[3];
      r2 = null;
      if (!(r4 == r2)) {
        r3 = r3[5];
        r3 = Reflect.apply(r3, r1, [r4, r0]);
      }
      return r1;
    }, env);
  }

  // F19754 · updateProps
  function make19754(env) {
    return H.capture(function updateProps(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r2 = arg1;
            r3 = arg2;
            r1 = "leading";
            if (r2 === r1) { block = 77; continue; }
            r1 = "trailing";
            if (!(r2 === r1)) { block = 166; continue; }
            r1 = r4[1];
            r0 = null;
            if (r1 == r0) { block = 166; continue; }
            r2 = r4[13];
            r1 = {};
            r7 = r4[12];
            r8 = r1;
            r5 = H.spread(r8, r7);
            r8 = r1;
            r7 = r3;
            r5 = H.spread(r8, r7);
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            block = 166; continue;
          case 77:
            r1 = r4[0];
            r0 = null;
            if (!(r1 == r0)) { block = 132; continue; }
            r5 = r4[3];
            if (r5 == r0) { block = 166; continue; }
            r2 = r4[7];
            r1 = {};
            r7 = r4[10];
            r8 = r1;
            r6 = H.spread(r8, r7);
            r8 = r1;
            r7 = r3;
            r6 = H.spread(r8, r7);
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r5, r1]);
            block = 166; continue;
          case 132:
            r2 = r4[11];
            r1 = {};
            r7 = r4[10];
            r8 = r1;
            r4 = H.spread(r8, r7);
            r8 = r1;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 166:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19755 · _keyExtractor
  function make19755(env) {
    return H.capture(function _keyExtractor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg2;
      r1 = env;
      r2 = r1[0];
      r1 = r2._subExtractor;
      r2 = Reflect.apply(r1, r2, [r3]);
      r1 = r2;
      if (r1) {
        r1 = r2.key;
      }
      if (!(r1)) {
        r2 = globalThis;
        r2 = H.globalValue("String");
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F19756 · _convertViewable
  function make19756(env) {
    return H.capture(function _convertViewable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = arg1;
      r4 = env.p;
      r5 = r4[3];
      r6 = r5.default;
      r5 = r7.index;
      r3 = null;
      r2 = r5 != r3;
      r5 = "Received a broken ViewToken";
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r2, r5]);
      r5 = env;
      r6 = r5[0];
      r8 = r6._subExtractor;
      r5 = r7.index;
      r5 = Reflect.apply(r8, r6, [r5]);
      if (!(r5)) {
        return r3;
      }
      r8 = r5.section;
      r9 = r8.keyExtractor;
      r6 = r6.props;
      r8 = r6.keyExtractor;
      if (!(r8)) {
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[6];
        r4 = Reflect.apply(r6, r1, [r4]);
        r8 = r4.keyExtractor;
      }
      if (!(!(r9 == r3))) {
        r6 = r7.item;
        r4 = r5.index;
        if (!(!(r4 == r3))) {
          r4 = 0;
        }
        r6 = Reflect.apply(r8, r1, [r6, r4]);
      } else {
        r8 = r7.item;
        r4 = r5.index;
        r6 = Reflect.apply(r9, r1, [r8, r4]);
      }
      r4 = {};
      r11 = r4;
      r10 = r7;
      r7 = H.spread(r11, r10);
      r7 = r5.index;
      H.own(r4, "index", r7);
      H.own(r4, "key", r6);
      r5 = r5.section;
      H.own(r4, "section", r5);
      return r4;
    }, env);
  }

  // F19757 · _onViewableItemsChanged
  function make19757(env) {
    return H.capture(function _onViewableItemsChanged(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r5 = r1.viewableItems;
      r7 = r1.changed;
      r1 = env;
      r6 = r1[0];
      r1 = r6.props;
      r2 = r1.onViewableItemsChanged;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {viewableItems: null, changed: null};
        r4 = r5.map;
        r3 = r6._convertViewable;
        r8 = Reflect.apply(r4, r5, [r3, r6]);
        r5 = r8.filter;
        r3 = globalThis;
        r4 = H.globalValue("Boolean");
        r4 = Reflect.apply(r5, r8, [r4]);
        r1.viewableItems = r4;
        r5 = r7.map;
        r4 = r6._convertViewable;
        r5 = Reflect.apply(r5, r7, [r4, r6]);
        r4 = r5.filter;
        r3 = H.globalValue("Boolean");
        r3 = Reflect.apply(r4, r5, [r3]);
        r1.changed = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19758 · _renderItem
  function make19758(env) {
    return H.capture(function _renderItem(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      return make30547(scope);
    }, env);
  }

  // F19759 · _updatePropsFor
  function make19759(env) {
    return H.capture(function _updatePropsFor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[0];
      r2 = r1._updatePropsMap;
      r1 = arg1;
      r2 = r2[r1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg2;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19760 · _updateHighlightFor
  function make19760(env) {
    return H.capture(function _updateHighlightFor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[0];
      r2 = r1._updateHighlightMap;
      r1 = arg1;
      r2 = r2[r1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg2;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19761 · _setUpdateHighlightFor
  function make19761(env) {
    return H.capture(function _setUpdateHighlightFor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r1 = env;
      r3 = arg1;
      r2 = arg2;
      r0 = null;
      if (!(!(r2 == r0))) {
        r4 = r1[0];
        r4 = r4._updateHighlightMap;
        r0 = delete r4[r3];
      } else {
        r1 = r1[0];
        r1 = r1._updateHighlightMap;
        r1[r3] = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19762 · _setUpdatePropsFor
  function make19762(env) {
    return H.capture(function _setUpdatePropsFor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r1 = env;
      r3 = arg1;
      r2 = arg2;
      r0 = null;
      if (!(!(r2 == r0))) {
        r4 = r1[0];
        r4 = r4._updatePropsMap;
        r0 = delete r4[r3];
      } else {
        r1 = r1[0];
        r1 = r1._updatePropsMap;
        r1[r3] = r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19763 · _captureRef
  function make19763(env) {
    return H.capture(function _captureRef(arg1) {
      "use strict";
      const value = env[0];
      value._listRef = arg1;
      return void 0;
    }, env);
  }

  // F19764 · getItem
  function make19764(env) {
    return H.capture(function getItem(arg1, arg2) {
      "use strict";
      const value = env[1];
      const get__getItem = value._getItem;
      const get_props = value.props;
      return Reflect.apply(get__getItem, value, [get_props, arg1, arg2]);
    }, env);
  }

  // F19765 · getItemCount
  function make19765(env) {
    return H.capture(function getItemCount() {
      "use strict";
      return env[0];
    }, env);
  }

  // F30546
  function make30546(env) {
    return H.capture(function fn30546() {
      const value = env[6];
      const value2 = env[2];
      value(value2, null);
      const value3 = env[4];
      value3(value2, null);
      return void 0;
    }, env);
  }

  // F30547
  function make30547(env) {
    return H.capture(function fn30547(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = arg1;
      r10 = r3.item;
      r11 = r3.index;
      r3 = env.p;
      r4 = r3[0];
      r3 = r4._subExtractor;
      r5 = Reflect.apply(r3, r4, [r11]);
      r3 = null;
      if (!(r5)) {
        return r3;
      }
      r12 = r5.index;
      if (!(r12 == r3)) {
        r6 = r5.section;
        r9 = r6.renderItem;
        if (!(r9)) {
          r6 = r4.props;
          r9 = r6.renderItem;
        }
        r6 = env;
        r7 = r4._getSeparatorComponent;
        r6 = r6[0];
        r13 = Reflect.apply(r7, r4, [r11, r5, r6]);
        r6 = env.p.p;
        r7 = r6[3];
        r8 = r7.default;
        r7 = "no renderItem!";
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r9, r7]);
        r7 = r6[6];
        r8 = r7.jsx;
        r7 = r6[7];
        r6 = {SeparatorComponent: null, LeadingSeparatorComponent: null, cellKey: null, index: null, item: null, leadingItem: null, leadingSection: null, prevCellKey: null, setSelfHighlightCallback: null, setSelfUpdatePropsCallback: null, updateHighlightFor: null, updatePropsFor: null, renderItem: null, section: null, trailingItem: null, trailingSection: null, inverted: null};
        r6.SeparatorComponent = r13;
        r0 = 0;
        r13 = void 0;
        if (!(!(r12 === r0))) {
          r14 = r4.props;
          r13 = r14.SectionSeparatorComponent;
        }
        r6.LeadingSeparatorComponent = r13;
        r13 = r5.key;
        r6.cellKey = r13;
        r6.index = r12;
        r6.item = r10;
        r10 = r5.leadingItem;
        r6.leadingItem = r10;
        r10 = r5.leadingSection;
        r6.leadingSection = r10;
        r10 = r4._subExtractor;
        r0 = 1;
        r0 = r11 - r0;
        r10 = Reflect.apply(r10, r4, [r0]);
        if (!(r10)) {
          r10 = {};
        }
        r10 = r10.key;
        r6.prevCellKey = r10;
        r10 = r4._setUpdateHighlightFor;
        r6.setSelfHighlightCallback = r10;
        r10 = r4._setUpdatePropsFor;
        r6.setSelfUpdatePropsCallback = r10;
        r10 = r4._updateHighlightFor;
        r6.updateHighlightFor = r10;
        r10 = r4._updatePropsFor;
        r6.updatePropsFor = r10;
        r6.renderItem = r9;
        r9 = r5.section;
        r6.section = r9;
        r9 = r5.trailingItem;
        r6.trailingItem = r9;
        r9 = r5.trailingSection;
        r6.trailingSection = r9;
        r9 = r4.props;
        r9 = r9.inverted;
        r2 = !r9;
        r2 = !r2;
        r6.inverted = r2;
        r6 = Reflect.apply(r8, r1, [r7, r6]);
        return r6;
      }
      r6 = r5.section;
      r5 = r5.header;
      r1 = true;
      if (!(r5 === r1)) {
        r5 = r4.props;
        r8 = r5.renderSectionFooter;
        r5 = null;
        if (r8) {
          r7 = {section: null};
          r7.section = r6;
          r1 = void 0;
          r5 = Reflect.apply(r8, r1, [r7]);
        }
        return r5;
      }
      r4 = r4.props;
      r5 = r4.renderSectionHeader;
      r3 = null;
      if (r5) {
        r4 = {section: null};
        r4.section = r6;
        r1 = void 0;
        r3 = Reflect.apply(r5, r1, [r4]);
      }
      return r3;
    }, env);
  }

  return make344(void 0);
};

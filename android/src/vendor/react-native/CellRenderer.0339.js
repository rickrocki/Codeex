// Metro 339 · CellRenderer
module.exports = function(H) {
  // F340
  function make340(env) {
    return H.capture(function module339(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r6 = metroRequire;
      r2[0] = r6;
      r4 = exports;
      r5 = dependencies;
      r2[1] = r5;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r4, r3, r1]);
      r0 = void 0;
      r4.default = r0;
      r1 = r5[0];
      r7 = Reflect.apply(r6, r0, [r1]);
      r3 = r7.default;
      r1 = r5[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r7, [r1]);
      r2[2] = r1;
      r1 = r5[2];
      r7 = Reflect.apply(r6, r0, [r1]);
      r3 = r7.default;
      r1 = r5[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r3 = Reflect.apply(r3, r7, [r1]);
      r2[3] = r3;
      r1 = r5[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r2[4] = r1;
      r5 = r5[5];
      r5 = Reflect.apply(r6, r0, [r5]);
      r2[5] = r5;
      r3 = r3.PureComponent;
      r3 = H.derived(make5217(r2), r3); r5 = r3.prototype;
      r7 = r5;
      r6 = "getDerivedStateFromProps";
      r5 = make5218(r0);
      H.own(r3, r6, r5, false);
      r6 = "updateSeparatorProps";
      r5 = make5219(r0);
      H.own(r7, r6, r5, false);
      r6 = "componentWillUnmount";
      r5 = make5220(r0);
      H.own(r7, r6, r5, false);
      r6 = "_renderElement";
      r5 = make5221(r2);
      H.own(r7, r6, r5, false);
      r6 = "render";
      r5 = make5222(r2);
      H.own(r7, r6, r5, false);
      r2[7] = r3;
      r4.default = r3;
      r4 = r1.StyleSheet;
      r3 = r4.create;
      r1 = {row: null, rowReverse: null, columnReverse: null};
      r5 = {flexDirection: "row"};
      r1.row = r5;
      r5 = {flexDirection: "row-reverse"};
      r1.rowReverse = r5;
      r5 = {flexDirection: "column-reverse"};
      r1.columnReverse = r5;
      r1 = Reflect.apply(r3, r4, [r1]);
      r2[6] = r1;
      return r0;
    }, env);
  }

  // F5217 · CellRenderer
  function make5217(env) {
    return H.capture(function CellRenderer() {
      "use strict";
      const value = env[7];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      const value4 = {separatorProps: null};
      const value5 = {highlighted: false, leadingItem: null};
      const get_props = value3.props;
      const get_item = get_props.item;
      value5.leadingItem = get_item;
      value4.separatorProps = value5;
      H.own(value3, "state", value4);
      const value6 = {highlight: null, unhighlight: null, updateProps: null};
      value6.highlight = make19742(scope);
      value6.unhighlight = make19743(scope);
      value6.updateProps = make19744(scope);
      H.own(value3, "_separators", value6);
      const fn__onLayout = make19745(scope);
      H.own(value3, "_onLayout", fn__onLayout);
      const fn__onCellFocusCapture = make19746(scope);
      H.own(value3, "_onCellFocusCapture", fn__onCellFocusCapture);
      return value3;
    }, env);
  }

  // F5218 · getDerivedStateFromProps
  function make5218(env) {
    return H.capture(function getDerivedStateFromProps(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r4 = arg2;
      r2 = r3.item;
      r1 = r4.separatorProps;
      r1 = r1.leadingItem;
      if (!(!(r2 === r1))) {
        r0 = null;
        return r0;
      }
      r1 = {separatorProps: null};
      r2 = {};
      r5 = r4.separatorProps;
      r6 = r2;
      r4 = H.spread(r6, r5);
      r3 = r3.item;
      H.own(r2, "leadingItem", r3);
      r1.separatorProps = r2;
      return r1;
    }, env);
  }

  // F5219 · updateSeparatorProps
  function make5219(env) {
    return H.capture(function updateSeparatorProps(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_setState = this.setState;
      const value = make19747(scope);
      Reflect.apply(get_setState, this, [value]);
      return void 0;
    }, env);
  }

  // F5220 · componentWillUnmount
  function make5220(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      const get_props = this.props;
      const get_onUnmount = get_props.onUnmount;
      const get_props2 = this.props;
      const get_cellKey = get_props2.cellKey;
      Reflect.apply(get_onUnmount, get_props, [get_cellKey]);
      return void 0;
    }, env);
  }

  // F5221 · _renderElement
  function make5221(env) {
    return H.capture(function _renderElement(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = this;
      r2 = env;
      r4 = arg2;
      r7 = arg3;
      r6 = arg4;
      if (!(r4)) {
        r8 = arg1;
        if (!(r8)) {
          r3 = r2[2];
          r9 = r3.default;
          r3 = "VirtualizedList: Either ListItemComponent or renderItem props are required but none were found.";
          r1 = false;
          r0 = void 0;
          r3 = Reflect.apply(r9, r0, [r1, r3]);
          return r0;
        }
        r3 = {item: null, index: null, separators: null};
        r3.item = r7;
        r3.index = r6;
        r9 = r5._separators;
        r3.separators = r9;
        r0 = void 0;
        r3 = Reflect.apply(r8, r0, [r3]);
        return r3;
      }
      r2 = r2[5];
      r3 = r2.jsx;
      r2 = {item: null, index: null, separators: null};
      r2.item = r7;
      r2.index = r6;
      r5 = r5._separators;
      r2.separators = r5;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r4, r2]);
      return r2;
    }, env);
  }

  // F5222 · render
  function make5222(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r5 = this;
      r1 = env;
      r3 = r5.props;
      r8 = r3.CellRendererComponent;
      r12 = r3.ItemSeparatorComponent;
      r20 = r3.ListItemComponent;
      r15 = r3.cellKey;
      r2 = r3.horizontal;
      r13 = r3.item;
      r14 = r3.index;
      r4 = r3.inversionStyle;
      r9 = r3.onCellLayout;
      r21 = r3.renderItem;
      r3 = r5._renderElement;
      r22 = r5;
      r19 = r13;
      r18 = r14;
      r11 = Reflect.apply(r3, r22, [r21, r20, r19, r18]);
      r3 = r1[3];
      r3 = r3.isValidElement;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r12]);
      r10 = r12;
      if (!(r3)) {
        r3 = r12;
        if (r12) {
          r6 = r1[5];
          r7 = r6.jsx;
          r6 = {};
          r16 = r5.state;
          r20 = r16.separatorProps;
          r21 = r6;
          r16 = H.spread(r21, r20);
          r3 = Reflect.apply(r7, r0, [r12, r6]);
        }
        r10 = r3;
      }
      if (!(r4)) {
        r12 = r4;
        if (r2) {
          r3 = r1[6];
          r6 = r3.row;
          r3 = [];
          r3[0] = r6;
          r3[1] = r4;
          r12 = r3;
        }
      } else {
        r3 = r1[6];
        if (!(r2)) {
          r6 = r3.columnReverse;
          r2 = [];
          r2[0] = r6;
          r2[1] = r4;
        } else {
          r6 = r3.rowReverse;
          r3 = [];
          r3[0] = r6;
          r3[1] = r4;
          r2 = r3;
        }
        r12 = r2;
      }
      r6 = r1[5];
      r7 = r6.jsxs;
      if (!(r8)) {
        r2 = r1[4];
        r3 = r2.View;
        r2 = {style: null, onFocusCapture: null};
        r2.style = r12;
        r4 = r5._onCellFocusCapture;
        r2.onFocusCapture = r4;
        r4 = r9;
        if (r9) {
          r16 = {onLayout: null};
          r17 = r5._onLayout;
          r16.onLayout = r17;
          r4 = r16;
        }
        r21 = r2;
        r20 = r4;
        r4 = H.spread(r21, r20);
        r4 = [];
        r4[0] = r11;
        r4[1] = r10;
        H.own(r2, "children", r4);
        r4 = Reflect.apply(r7, r0, [r3, r2]);
        r2 = r6;
      } else {
        r3 = {cellKey: null, index: null, item: null, style: null, onFocusCapture: null};
        r3.cellKey = r15;
        r3.index = r14;
        r3.item = r13;
        r3.style = r12;
        r12 = r5._onCellFocusCapture;
        r3.onFocusCapture = r12;
        if (r9) {
          r12 = {onLayout: null};
          r13 = r5._onLayout;
          r12.onLayout = r13;
          r9 = r12;
        }
        r21 = r3;
        r20 = r9;
        r9 = H.spread(r21, r20);
        r9 = [];
        r9[0] = r11;
        r9[1] = r10;
        H.own(r3, "children", r9);
        r4 = Reflect.apply(r7, r0, [r8, r3]);
        r2 = r6;
      }
      r3 = r2.jsx;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[6];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.VirtualizedListCellContextProvider;
      r1 = {cellKey: null, children: null};
      r5 = r5.props;
      r5 = r5.cellKey;
      r1.cellKey = r5;
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F19742 · highlight
  function make19742(env) {
    return H.capture(function highlight() {
      "use strict";
      const value = env[0];
      const get_props = value.props;
      const get_cellKey = get_props.cellKey;
      const get_prevCellKey = get_props.prevCellKey;
      const get_props2 = value.props;
      const get_onUpdateSeparators = get_props2.onUpdateSeparators;
      const value2 = [];
      value2[0] = get_cellKey;
      value2[1] = get_prevCellKey;
      const value3 = {highlighted: true};
      Reflect.apply(get_onUpdateSeparators, get_props2, [value2, value3]);
      return void 0;
    }, env);
  }

  // F19743 · unhighlight
  function make19743(env) {
    return H.capture(function unhighlight() {
      "use strict";
      const value = env[0];
      const get_props = value.props;
      const get_cellKey = get_props.cellKey;
      const get_prevCellKey = get_props.prevCellKey;
      const get_props2 = value.props;
      const get_onUpdateSeparators = get_props2.onUpdateSeparators;
      const value2 = [];
      value2[0] = get_cellKey;
      value2[1] = get_prevCellKey;
      const value3 = {highlighted: false};
      Reflect.apply(get_onUpdateSeparators, get_props2, [value2, value3]);
      return void 0;
    }, env);
  }

  // F19744 · updateProps
  function make19744(env) {
    return H.capture(function updateProps(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[0];
      r1 = r2.props;
      r5 = r1.cellKey;
      r1 = r1.prevCellKey;
      r4 = r2.props;
      r3 = r4.onUpdateSeparators;
      r6 = "leading";
      r2 = arg1;
      if (!(!(r2 === r6))) {
        r5 = r1;
      }
      r2 = arg2;
      r1 = [];
      r1[0] = r5;
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19745 · _onLayout
  function make19745(env) {
    return H.capture(function _onLayout(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r1 = r1[0];
      r5 = r1.props;
      r4 = r5.onCellLayout;
      r0 = null;
      if (!(r4 == r0)) {
        r3 = arg1;
        r2 = r1.props;
        r2 = r2.cellKey;
        r1 = r1.props;
        r1 = r1.index;
        r1 = Reflect.apply(r4, r5, [r3, r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19746 · _onCellFocusCapture
  function make19746(env) {
    return H.capture(function _onCellFocusCapture(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[0];
      r3 = r1.props;
      r2 = r3.onCellFocusCapture;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r1.props;
        r1 = r1.cellKey;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19747
  function make19747(env) {
    return H.capture(function fn19747(arg1) {
      "use strict";
      const value = {separatorProps: null};
      const value2 = {};
      const get_separatorProps = arg1.separatorProps;
      H.spread(value2, get_separatorProps);
      const value3 = env[0];
      H.spread(value2, value3);
      value.separatorProps = value2;
      return value;
    }, env);
  }

  return make340(void 0);
};

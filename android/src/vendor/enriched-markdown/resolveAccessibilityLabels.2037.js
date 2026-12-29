// Metro 2037 · resolveAccessibilityLabels
module.exports = function(H) {
  // F2038
  function make2038(env) {
    return H.capture(function module2037(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_ACCESSIBILITY_LABELS = void 0;
      exports.resolveAccessibilityLabels = make14404(scope);
      const value2 = {list: null, blockquote: null, table: null, math: null, codeBlock: null, rotor: null};
      const value3 = {bulletPoint: "Bullet point", nestedBulletPoint: "Nested bullet point", orderedItem: "List item {n}", nestedOrderedItem: "Nested list item {n}"};
      value2.list = value3;
      const value4 = {quote: "Blockquote", nestedQuote: "Nested blockquote"};
      value2.blockquote = value4;
      const value5 = {row: "Row {n}: {content}"};
      value2.table = value5;
      const value6 = {equation: "Math: {speech}"};
      value2.math = value6;
      const value7 = {wrap: "Wrap lines", unwrap: "Disable line wrap"};
      value2.codeBlock = value7;
      const value8 = {headings: "Headings", links: "Links", images: "Images"};
      value2.rotor = value8;
      exports.DEFAULT_ACCESSIBILITY_LABELS = value2;
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F14404 · resolveAccessibilityLabels
  function make14404(env) {
    return H.capture(function resolveAccessibilityLabels(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r7 = arg1;
      r1 = null;
      r2 = r7 == r1;
      r3 = void 0;
      if (!(r2)) {
        r4 = r7.list;
        r2 = r4 == r1;
        r3 = void 0;
        if (!(r2)) {
          r3 = r4.bulletPoint;
        }
      }
      r6 = env;
      if (!(!(r3 == r1))) {
        r4 = r6[0];
        r4 = r4.list;
        r3 = r4.bulletPoint;
      }
      r4 = {bulletPoint: null, nestedBulletPoint: null, orderedItem: null, nestedOrderedItem: null};
      r4.bulletPoint = r3;
      r2 = r7 == r1;
      r3 = void 0;
      if (!(r2)) {
        r5 = r7.list;
        r2 = r5 == r1;
        r3 = void 0;
        if (!(r2)) {
          r3 = r5.nestedBulletPoint;
        }
      }
      if (!(!(r3 == r1))) {
        r5 = r6[0];
        r5 = r5.list;
        r3 = r5.nestedBulletPoint;
      }
      r4.nestedBulletPoint = r3;
      r2 = r7 == r1;
      r3 = void 0;
      if (!(r2)) {
        r5 = r7.list;
        r2 = r5 == r1;
        r3 = void 0;
        if (!(r2)) {
          r3 = r5.orderedItem;
        }
      }
      if (!(!(r3 == r1))) {
        r5 = r6[0];
        r5 = r5.list;
        r3 = r5.orderedItem;
      }
      r4.orderedItem = r3;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r3 = r7.list;
        r2 = r3 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r3.nestedOrderedItem;
        }
      }
      if (!(!(r5 == r1))) {
        r3 = r6[0];
        r3 = r3.list;
        r5 = r3.nestedOrderedItem;
      }
      r3 = {list: null, blockquote: null, table: null, math: null, codeBlock: null, rotor: null};
      r4.nestedOrderedItem = r5;
      r3.list = r4;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r4 = r7.blockquote;
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.quote;
        }
      }
      if (!(!(r5 == r1))) {
        r4 = r6[0];
        r4 = r4.blockquote;
        r5 = r4.quote;
      }
      r4 = {quote: null, nestedQuote: null};
      r4.quote = r5;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r8 = r7.blockquote;
        r2 = r8 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r8.nestedQuote;
        }
      }
      if (!(!(r5 == r1))) {
        r8 = r6[0];
        r8 = r8.blockquote;
        r5 = r8.nestedQuote;
      }
      r4.nestedQuote = r5;
      r3.blockquote = r4;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r4 = r7.table;
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.row;
        }
      }
      if (!(!(r5 == r1))) {
        r4 = r6[0];
        r4 = r4.table;
        r5 = r4.row;
      }
      r4 = {row: null};
      r4.row = r5;
      r3.table = r4;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r4 = r7.math;
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.equation;
        }
      }
      if (!(!(r5 == r1))) {
        r4 = r6[0];
        r4 = r4.math;
        r5 = r4.equation;
      }
      r4 = {equation: null};
      r4.equation = r5;
      r3.math = r4;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r4 = r7.codeBlock;
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.wrap;
        }
      }
      if (!(!(r5 == r1))) {
        r4 = r6[0];
        r4 = r4.codeBlock;
        r5 = r4.wrap;
      }
      r4 = {wrap: null, unwrap: null};
      r4.wrap = r5;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r8 = r7.codeBlock;
        r2 = r8 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r8.unwrap;
        }
      }
      if (!(!(r5 == r1))) {
        r8 = r6[0];
        r8 = r8.codeBlock;
        r5 = r8.unwrap;
      }
      r4.unwrap = r5;
      r3.codeBlock = r4;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r4 = r7.rotor;
        r2 = r4 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r4.headings;
        }
      }
      if (!(!(r5 == r1))) {
        r4 = r6[0];
        r4 = r4.rotor;
        r5 = r4.headings;
      }
      r4 = {headings: null, links: null, images: null};
      r4.headings = r5;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r8 = r7.rotor;
        r2 = r8 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r8.links;
        }
      }
      if (!(!(r5 == r1))) {
        r8 = r6[0];
        r8 = r8.rotor;
        r5 = r8.links;
      }
      r4.links = r5;
      r2 = r7 == r1;
      r5 = void 0;
      if (!(r2)) {
        r7 = r7.rotor;
        r2 = r7 == r1;
        r5 = void 0;
        if (!(r2)) {
          r5 = r7.images;
        }
      }
      if (!(!(r5 == r1))) {
        r6 = r6[0];
        r6 = r6.rotor;
        r5 = r6.images;
      }
      r4.images = r5;
      r3.rotor = r4;
      return r3;
    }, env);
  }

  return make2038(void 0);
};

// Metro 2057 · dispatchLinkContextMenuItem
module.exports = function(H) {
  // F2058
  function make2058(env) {
    return H.capture(function module2057(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dispatchLinkContextMenuItem = make14463(void 0);
      exports.isLinkContextMenuItemsEqual = make14462(void 0);
      exports.normalizeLinkContextMenuItems = make14461(scope);
      return void 0;
    }, env);
  }

  // F14461 · normalizeLinkContextMenuItems
  function make14461(env) {
    return H.capture(function normalizeLinkContextMenuItems(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_normalizeLinkPatternEntries = value4.normalizeLinkPatternEntries;
      const value5 = get_normalizeLinkPatternEntries(arg1, "[EnrichedMarkdownText] linkContextMenuItems");
      const get_flatMap = value5.flatMap;
      const value6 = make25208(void 0);
      return Reflect.apply(get_flatMap, value5, [value6]);
    }, env);
  }

  // F14462 · isLinkContextMenuItemsEqual
  function make14462(env) {
    return H.capture(function isLinkContextMenuItemsEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r3 = arg1;
      r2 = arg2;
      r1[0] = r2;
      if (!(r3 === r2)) {
        r4 = r3.length;
        r2 = r2.length;
        if (!(!(r4 === r2))) {
          r2 = r3.every;
          r1 = make25209(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F14463 · dispatchLinkContextMenuItem
  function make14463(env) {
    return H.capture(function dispatchLinkContextMenuItem(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(env);
            r4 = arg1;
            r3 = arg3;
            r2[0] = r3;
            if (!r4) { block = 63; continue; }
            r3 = arg2;
            r5 = globalThis;
            r5 = H.globalValue("Object");
            r5 = r5.prototype;
            r6 = r5.hasOwnProperty;
            r5 = r6.call;
            if (r5 === Function.prototype.call) { block = 55; continue; }
            r5 = Reflect.apply(r5, r6, [r4, r3]);
            block = 60; continue;
          case 55:
            r5 = Reflect.apply(r6, r4, [r3]);
          case 60:
            if (r5) { block = 67; continue; }
          case 63:
            r0 = void 0;
            return r0;
          case 67:
            r5 = r4[r3];
            r0 = null;
            r1 = r5 == r0;
            r0 = void 0;
            r4 = void 0;
            if (r1) { block = 99; continue; }
            r3 = r5.find;
            r2 = make25210(r2);
            r4 = Reflect.apply(r3, r5, [r2]);
          case 99:
            if (!r4) { block = 144; continue; }
            r2 = r4.visible;
            r1 = false;
            if (r2 === r1) { block = 144; continue; }
            r2 = r4.disabled;
            if (r2) { block = 144; continue; }
            r5 = arg4;
            r3 = r4.onPress;
            r2 = {url: null};
            r2.url = r5;
            r2 = Reflect.apply(r3, r4, [r2]);
          case 144:
            return r0;
        }
      }
    }, env);
  }

  // F25208
  function make25208(env) {
    return H.capture(function fn25208(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r5 = arg1;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r2 = void 0;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r8 = r4;
        r3 = r8 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r5;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r5 = r6.filter;
      r4 = make33050(r2);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.map;
      r4 = make33051(r2);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.length;
      r0 = 0;
      if (!(r4 > r0)) {
        r4 = [];
      } else {
        r6 = {pattern: null, items: null};
        r6.pattern = r7;
        r6.items = r5;
        r5 = [];
        r5[0] = r6;
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F25209
  function make25209(env) {
    return H.capture(function fn25209(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r3 = arg1;
      r1 = env;
      r4 = r1[0];
      r1 = arg2;
      r4 = r4[r1];
      r2[0] = r4;
      r5 = r3.pattern;
      r1 = r4.pattern;
      r1 = r5 === r1;
      if (r1) {
        r5 = r3.items;
        r5 = r5.length;
        r4 = r4.items;
        r4 = r4.length;
        r1 = r5 === r4;
      }
      if (r1) {
        r4 = r3.items;
        r3 = r4.every;
        r2 = make33052(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F25210
  function make25210(env) {
    return H.capture(function fn25210(arg1) {
      "use strict";
      const get_text = arg1.text;
      const value = env[0];
      return get_text === value;
    }, env);
  }

  // F33050
  function make33050(env) {
    return H.capture(function fn33050(arg1) {
      "use strict";
      const get_visible = arg1.visible;
      return get_visible !== false;
    }, env);
  }

  // F33051
  function make33051(env) {
    return H.capture(function fn33051(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = {text: null, icon: null, disabled: null, destructive: null};
      r4 = r3.text;
      r2.text = r4;
      r4 = r3.icon;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r2.icon = r4;
      r4 = r3.disabled;
      if (!(!(r4 == r0))) {
        r4 = false;
      }
      r2.disabled = r4;
      r3 = r3.destructive;
      if (!(!(r3 == r0))) {
        r3 = false;
      }
      r2.destructive = r3;
      return r2;
    }, env);
  }

  // F33052
  function make33052(env) {
    return H.capture(function fn33052(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r4 = r2.items;
      r2 = arg2;
      r2 = r4[r2];
      r5 = r3.text;
      r4 = r2.text;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.icon;
        r4 = r2.icon;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.disabled;
        r4 = r2.disabled;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.destructive;
        r2 = r2.destructive;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2058(void 0);
};

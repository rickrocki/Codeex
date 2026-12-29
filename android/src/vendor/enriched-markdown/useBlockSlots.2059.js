// Metro 2059 · useBlockSlots
module.exports = function(H) {
  // F2060
  function make2060(env) {
    return H.capture(function module2059(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NOT_COLLECTED = void 0;
      exports.useBlockSlots = make14470(scope);
      exports.useCollectedMarkdown = make14469(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_default = imported3.default;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default, imported3, [imported4]);
      scope[3] = value6;
      const value7 = dependencies[2];
      const imported5 = metroRequire(value7);
      const get_default2 = imported5.default;
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default2, imported5, [imported6]);
      scope[4] = value9;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      scope[5] = imported7;
      const value11 = {blocks: null, images: null, links: null};
      const value12 = [];
      value11.blocks = value12;
      const value13 = [];
      value11.images = value13;
      const value14 = [];
      value11.links = value14;
      exports.NOT_COLLECTED = value11;
      scope[6] = value11;
      const get_StyleSheet = imported2.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {slot: null};
      const value16 = {position: "absolute", left: 0, top: 0};
      value15.slot = value16;
      const value17 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[7] = value17;
      return void 0;
    }, env);
  }

  // F14469 · useCollectedMarkdown
  function make14469(env) {
    return H.capture(function useCollectedMarkdown(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = [];
      value2[0] = arg1;
      value2[1] = arg2;
      value2[2] = arg3;
      value2[3] = arg4;
      value2[4] = arg5;
      const value3 = make25214(scope);
      return get_useMemo(value3, value2);
    }, env);
  }

  // F14470 · useBlockSlots
  function make14470(env) {
    return H.capture(function useBlockSlots(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_useRenderedBlocks = value4.useRenderedBlocks;
      const value5 = get_useRenderedBlocks(arg1, arg2);
      scope[0] = value5;
      const value6 = env[2];
      const get_useMemo = value6.useMemo;
      const value7 = [];
      value7[0] = value5;
      const value8 = make25215(scope);
      return get_useMemo(value8, value7);
    }, env);
  }

  // F25214
  function make25214(env) {
    return H.capture(function fn25214() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[3];
      r1 = env.p;
      if (!(r3)) {
        r3 = r1[6];
        return r3;
      }
      r7 = r2[2];
      if (!(r7)) {
        r3 = r1[6];
        return r3;
      }
      r3 = r1[4];
      r4 = r3.default;
      r0 = null;
      if (!(r4 == r0)) {
        r6 = r3.default;
        r5 = r6.collect;
        r11 = r2[0];
        r10 = r2[1];
        r8 = r2[4];
        r12 = r6;
        r9 = r7;
        r3 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
        r2 = {blocks: null, images: null, links: null};
        r6 = r3.slots;
        r5 = r6.map;
        r0 = void 0;
        r4 = make33053(r0);
        r4 = Reflect.apply(r5, r6, [r4]);
        r2.blocks = r4;
        r6 = r3.images;
        r5 = r6.map;
        r4 = make33054(r0);
        r4 = Reflect.apply(r5, r6, [r4]);
        r2.images = r4;
        r3 = r3.links;
        r2.links = r3;
        return r2;
      }
      r1 = r1[6];
      return r1;
    }, env);
  }

  // F25215
  function make25215(env) {
    return H.capture(function fn25215() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r2 = r4.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r3 = r4.map;
        r2 = env.p;
        r2 = make33055(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F33053
  function make33053(env) {
    return H.capture(function fn33053(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2.placement;
      r3 = r2.kind;
      r0 = "video";
      if (!(r0 === r3)) {
        r0 = "link";
        if (!(r0 === r3)) {
          r0 = "code";
          if (!(r0 === r3)) {
            r0 = {kind: "image", id: null, url: null, altText: null, title: null, placement: null, occurrenceId: null};
            r3 = r2.id;
            r0.id = r3;
            r3 = r2.url;
            r0.url = r3;
            r3 = r2.altText;
            r0.altText = r3;
            r3 = r2.title;
            r0.title = r3;
            r0.placement = r1;
            r3 = r2.occurrenceId;
            r0.occurrenceId = r3;
            return r0;
          }
          r0 = {kind: "code", id: null, language: null, code: null, isComplete: null, placement: null};
          r3 = r2.id;
          r0.id = r3;
          r3 = r2.language;
          r0.language = r3;
          r3 = r2.code;
          r0.code = r3;
          r3 = r2.isComplete;
          r0.isComplete = r3;
          r0.placement = r1;
          return r0;
        }
        r0 = {kind: "link", id: null, url: null, label: null, title: null, placement: null};
        r3 = r2.id;
        r0.id = r3;
        r3 = r2.url;
        r0.url = r3;
        r3 = r2.altText;
        r0.label = r3;
        r3 = r2.title;
        r0.title = r3;
        r0.placement = r1;
        return r0;
      }
      r0 = {kind: "video", id: null, url: null, placement: null};
      r3 = r2.id;
      r0.id = r3;
      r2 = r2.url;
      r0.url = r2;
      r0.placement = r1;
      return r0;
    }, env);
  }

  // F33054
  function make33054(env) {
    return H.capture(function fn33054(arg1) {
      "use strict";
      const value = {id: null, url: null, altText: null, title: null, placement: null};
      const get_id = arg1.id;
      value.id = get_id;
      const get_url = arg1.url;
      value.url = get_url;
      const get_altText = arg1.altText;
      value.altText = get_altText;
      const get_title = arg1.title;
      value.title = get_title;
      const get_placement = arg1.placement;
      value.placement = get_placement;
      return value;
    }, env);
  }

  // F33055
  function make33055(env) {
    return H.capture(function fn33055(arg1) {
      "use strict";
      const get_block = arg1.block;
      const get_element = arg1.element;
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[3];
      const get_default = value2.default;
      const value3 = {slotId: null, style: null, children: null};
      const get_id = get_block.id;
      value3.slotId = get_id;
      const value4 = env[7];
      const get_slot = value4.slot;
      value3.style = get_slot;
      value3.children = get_element;
      const get_id2 = get_block.id;
      return get_jsx(get_default, value3, get_id2);
    }, env);
  }

  return make2060(void 0);
};

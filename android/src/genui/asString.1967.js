// Metro 1967 · asString
module.exports = function(H) {
  // F1968
  function make1968(env) {
    return H.capture(function module1967(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make13770(void 0);
      const fn_asString = make13771(void 0);
      scope[6] = fn_asString;
      scope[7] = make13775(scope);
      scope[8] = make13776(void 0);
      scope[9] = make13777(scope);
      scope[10] = make13779(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CONTAINER_TYPES = void 0;
      exports.GENUI_LIMITS = void 0;
      exports.GENUI_TYPES = void 0;
      exports.asArray = make13774(void 0);
      exports.asBool = make13773(void 0);
      exports.asNumber = make13772(void 0);
      exports.asString = fn_asString;
      exports.isGenuiFenceLang = make13768(void 0);
      exports.isSchemaJsonFenceLang = make13769(void 0);
      exports.parseGenuiSpec = make13778(scope);
      const global_Set = H.globalValue("Set");
      const value2 = ["text", "row", "col", "grid", "card", "carousel", "divider", "spacer", "arrow", "hero", "stat", "badge", "progress", "list", "table", "keyvalue", "avatar", "image", "image-group", "compare", "audio", "video", "timeline", "file-tree", "breadcrumb", "diff", "json", "code", "callout", "steps", "icon", "blocks", "grade", "summary", "suggested", "chart", "plot", "echart", "button", "input", "select", "checkbox", "radio", "switch", "slider", "textarea", "editor", "date-picker", "segmented-control", "popover", "tabs", "accordion", "copy", "link", "submit", "choices", "svg", "mermaid", "diagram", "scene3d", "quiz", "entity-card"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.GENUI_TYPES = value4;
      scope[2] = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = ["row", "col", "grid", "card", "carousel", "hero"];
      const value6 = Reflect.construct(global_Set2, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      exports.CONTAINER_TYPES = value7;
      scope[3] = value7;
      const value8 = {maxBytes: 200000, maxNodes: 300, maxDepth: 12, maxItemsPerNode: 60, maxTableRows: 200, maxTableColumns: 24, maxStringLength: 8000};
      exports.GENUI_LIMITS = value8;
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F13768 · isGenuiFenceLang
  function make13768(env) {
    return H.capture(function isGenuiFenceLang(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = r2.toLowerCase;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("[>、。,.;:]+$", "");
      r2 = Reflect.apply(r3, r4, [r1, r2]);
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = "dsh-ui";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F13769 · isSchemaJsonFenceLang
  function make13769(env) {
    return H.capture(function isSchemaJsonFenceLang(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = r2.toLowerCase;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("[>/、。,.;:]+$", "g");
      r2 = Reflect.apply(r3, r4, [r1, r2]);
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = "schemajson";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F13770 · isPlainObject
  function make13770(env) {
    return H.capture(function isPlainObject(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F13771 · asString
  function make13771(env) {
    return H.capture(function asString(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (typeof r1 === "string") { block = 59; continue; }
            if (!(typeof r1 === "number")) { block = 40; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isFinite;
            r3 = Reflect.apply(r3, r4, [r1]);
            if (r3) { block = 44; continue; }
          case 40:
            r0 = void 0;
            return r0;
          case 44:
            r2 = H.globalValue("String");
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            return r2;
          case 59:
            return r1;
        }
      }
    }, env);
  }

  // F13772 · asNumber
  function make13772(env) {
    return H.capture(function asNumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (!(typeof r1 === "number")) { block = 32; continue; }
            r2 = globalThis;
            r3 = H.globalValue("Number");
            r2 = r3.isFinite;
            r2 = Reflect.apply(r2, r3, [r1]);
            if (r2) { block = 118; continue; }
          case 32:
            if (!(typeof r1 === "string")) { block = 112; continue; }
            r3 = globalThis;
            r4 = H.globalValue("Number");
            r2 = r1.trim;
            r7 = Reflect.apply(r2, r1, []);
            r6 = r7.replace;
            r5 = "";
            r2 = new RegExp("%$", "");
            r2 = Reflect.apply(r6, r7, [r2, r5]);
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = H.globalValue("Number");
            r3 = r4.isFinite;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 116; continue; }
          case 112:
            r0 = void 0;
            return r0;
          case 116:
            return r2;
          case 118:
            return r1;
        }
      }
    }, env);
  }

  // F13773 · asBool
  function make13773(env) {
    return H.capture(function asBool(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = void 0;
      if (!(!(typeof r1 === "boolean"))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F13774 · asArray
  function make13774(env) {
    return H.capture(function asArray(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r0]);
      if (!(r1)) {
        r0 = [];
      }
      return r0;
    }, env);
  }

  // F13775 · clampText
  function make13775(env) {
    return H.capture(function clampText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        r2 = env;
        r5 = r1.length;
        r3 = r2[4];
        r4 = r3.maxStringLength;
        r2 = r1;
        if (!(!(r5 > r4))) {
          r4 = r1.slice;
          r3 = r3.maxStringLength;
          r0 = 0;
          r6 = Reflect.apply(r4, r1, [r0, r3]);
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "…";
          r3 = "";
          r2 = Reflect.apply(r5, r3, [r6, r4]);
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F13776 · childArrayOf
  function make13776(env) {
    return H.capture(function childArrayOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r0 = r1.items;
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r3 = Reflect.apply(r3, r4, [r0]);
      if (!(r3)) {
        r1 = r1.children;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r1]);
        if (!(r2)) {
          r1 = [];
        }
        return r1;
      }
      return r0;
    }, env);
  }

  // F13777 · normalizeNode
  function make13777(env) {
    return H.capture(function normalizeNode(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r8 = arg1;
              r2 = arg4;
              r10 = void 0;
              r12 = void 0;
              r11 = void 0;
              r0 = r13[5];
              r0 = Reflect.apply(r0, r10, [r8]);
              if (r0) { block = 50; continue; }
              r1 = r2.dropped;
              r0 = 1;
              r0 = r1 + r0;
              r2.dropped = r0;
              r0 = null;
              return r0;
            case 50:
              handler = -1;
              r1 = r13[6];
              r0 = r8.type;
              r3 = Reflect.apply(r1, r10, [r0]);
              r0 = null;
              r1 = r3 == r0;
              r6 = void 0;
              if (r1) { block = 93; continue; }
              r1 = r3.trim;
              r3 = Reflect.apply(r1, r3, []);
              r1 = r3.toLowerCase;
              r6 = Reflect.apply(r1, r3, []);
            case 93:
              handler = -1;
              if (!r6) { block = 113; continue; }
              r3 = r13[2];
              r1 = r3.has;
              r1 = Reflect.apply(r1, r3, [r6]);
              if (r1) { block = 134; continue; }
            case 113:
              handler = -1;
              r3 = r2.dropped;
              r1 = 1;
              r1 = r3 + r1;
              r2.dropped = r1;
              return r0;
            case 134:
              handler = -1;
              r4 = r2.nodes;
              r1 = r13[4];
              r3 = r1.maxNodes;
              if (r4 >= r3) { block = 584; continue; }
              r17 = arg3;
              r3 = r1.maxDepth;
              if (r17 > r3) { block = 584; continue; }
              r3 = arg2;
              r4 = r2.nodes;
              r16 = 1;
              r4 = r4 + r16;
              r2.nodes = r4;
              r4 = [];
              r7 = r13[3];
              r5 = r7.has;
              r5 = Reflect.apply(r5, r7, [r6]);
              if (!r5) { block = 354; continue; }
              r5 = r13[8];
              r15 = Reflect.apply(r5, r10, [r8]);
              r5 = r15.length;
              r14 = 0;
              if (!(r14 < r5)) { block = 354; continue; }
              r1 = r1.maxItemsPerNode;
              r1 = r14 < r1;
              r9 = globalThis;
              r7 = ".";
              r5 = "";
              r14 = 0;
              if (!r1) { block = 354; continue; }
            case 266:
              handler = -1;
              r20 = r13[9];
              r19 = r15[r14];
              r1 = H.globalValue("HermesInternal");
              r1 = r1.concat;
              r23 = Reflect.apply(r1, r5, [r3, r7, r14]);
              r22 = r17 + r16;
              r25 = void 0;
              r24 = r19;
              r21 = r2;
              r19 = Reflect.apply(r20, r25, [r24, r23, r22, r21]);
              r1 = r14;
              if (!r19) { block = 324; continue; }
              r18 = r4.push;
              r18 = Reflect.apply(r18, r4, [r19]);
            case 324:
              handler = -1;
              r18 = r1 + r16;
              r1 = r15.length;
              if (!(r18 < r1)) { block = 354; continue; }
              r1 = r13[4];
              r1 = r1.maxItemsPerNode;
              r14 = r18;
              if (r14 < r1) { block = 266; continue; }
            case 354:
              handler = -1;
              r5 = {};
              r9 = globalThis;
              r7 = H.globalValue("Object");
              r1 = r7.entries;
              r1 = Reflect.apply(r1, r7, [r8]);
              r8 = r1;
              r7 = H.begin(r8);
              r1 = "type";
            case 384:
              handler = -1;
              r14 = r8;
              step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
              r14 = r7;
              if (r14 === r10) { block = 556; continue; }
              handler = 549;
              r17 = r15;
              r14 = H.begin(r17);
              r15 = r17;
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r15 = r14;
              r15 = r15 === r10;
              r16 = void 0;
              if (r15) { block = 429; continue; }
              r16 = r18;
            case 429:
              handler = 549;
              r12 = r16;
              r16 = void 0;
              if (r15) { block = 462; continue; }
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r17 = r14;
              r17 = r17 === r10;
              r16 = void 0;
              r15 = r17;
              if (r17) { block = 462; continue; }
              r16 = r18;
              r15 = r17;
            case 462:
              handler = 549;
              r11 = r16;
              if (r15) { block = 471; continue; }
              H.close(r14, false);
            case 471:
              handler = 549;
              r14 = r12;
              if (r14 === r1) { block = 544; continue; }
              r15 = r12;
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r14 = r11;
              r14 = Reflect.apply(r16, r17, [r14]);
              if (r14) { block = 532; continue; }
              r16 = r13[5];
              r14 = r11;
              r14 = Reflect.apply(r16, r10, [r14]);
              if (r14) { block = 532; continue; }
              r16 = r13[7];
              r14 = r11;
              r14 = Reflect.apply(r16, r10, [r14]);
              block = 535; continue;
            case 532:
              handler = 549;
              r14 = r11;
            case 535:
              handler = 549;
              r5[r15] = r14;
              block = 384; continue;
            case 544:
              handler = 549;
              block = 384; continue;
            case 549:
              handler = -1;
              r1 = caught;
              H.close(r7, true);
              throw r1;
            case 556:
              handler = -1;
              r1 = {type: null, props: null, items: null, key: null};
              r1.type = r6;
              r1.props = r5;
              r1.items = r4;
              r1.key = r3;
              return r1;
            case 584:
              handler = -1;
              r3 = r2.dropped;
              r1 = 1;
              r1 = r3 + r1;
              r2.dropped = r1;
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

  // F13778 · parseGenuiSpec
  function make13778(env) {
    return H.capture(function parseGenuiSpec(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arguments[1];
            r4 = void 0;
            if (!(r10 === r4)) { block = 11; continue; }
            r10 = {};
          case 11:
            r8 = arg1;
            r7 = r8.trim;
            r9 = Reflect.apply(r7, r8, []);
            if (r9) { block = 38; continue; }
            r7 = {ok: false, reason: "empty"};
            return r7;
          case 38:
            r15 = env;
            r11 = r9.length;
            r7 = r15[4];
            r8 = r7.maxBytes;
            if (r11 > r8) { block = 978; continue; }
            r8 = r15[10];
            r10 = r10.settled;
            r5 = true;
            r5 = r10 === r5;
            r8 = Reflect.apply(r8, r4, [r9, r5]);
            r9 = r8.ok;
            if (r9) { block = 114; continue; }
            r9 = {ok: false, reason: null};
            r10 = r8.reason;
            r9.reason = r10;
            return r9;
          case 114:
            r10 = r8.value;
            r5 = typeof r10 === "object";
            if (!(typeof r10 === "object")) { block = 138; continue; }
            r6 = null;
            r5 = r10 !== r6;
          case 138:
            if (!r5) { block = 162; continue; }
            r9 = globalThis;
            r11 = H.globalValue("Array");
            r9 = r11.isArray;
            r9 = Reflect.apply(r9, r11, [r10]);
            r5 = !r9;
          case 162:
            if (r5) { block = 177; continue; }
            r9 = {ok: false, reason: "invalid-root"};
            return r9;
          case 177:
            r9 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r11 = r10.items;
            r11 = Reflect.apply(r12, r13, [r11]);
            r5 = null;
            r14 = null;
            if (!r11) { block = 212; continue; }
            r14 = r10.items;
          case 212:
            r13 = r10.type;
            r12 = r13;
            if (typeof r12 === "string") { block = 270; continue; }
            r12 = void 0;
            if (!(typeof r13 === "number")) { block = 270; continue; }
            r16 = H.globalValue("Number");
            r11 = r16.isFinite;
            r11 = Reflect.apply(r11, r16, [r13]);
            r12 = void 0;
            if (!r11) { block = 270; continue; }
            r11 = H.globalValue("String");
            r12 = Reflect.apply(r11, r4, [r13]);
          case 270:
            r6 = r12 == r5;
            r16 = void 0;
            if (r6) { block = 297; continue; }
            r11 = r12.trim;
            r12 = Reflect.apply(r11, r12, []);
            r11 = r12.toLowerCase;
            r16 = Reflect.apply(r11, r12, []);
          case 297:
            r11 = {nodes: 0, dropped: 0};
            if (r14) { block = 387; continue; }
            if (!r16) { block = 330; continue; }
            r13 = r15[2];
            r12 = r13.has;
            r12 = Reflect.apply(r12, r13, [r16]);
            if (r12) { block = 338; continue; }
          case 330:
            r12 = {ok: false, reason: "no-items"};
            return r12;
          case 338:
            r13 = r15[9];
            r19 = 0;
            r20 = "0";
            r22 = void 0;
            r21 = r10;
            r18 = r11;
            r16 = Reflect.apply(r13, r22, [r21, r20, r19, r18]);
            if (r16) { block = 371; continue; }
            r12 = [];
            block = 382; continue;
          case 371:
            r13 = [];
            r13[0] = r16;
            r12 = r13;
          case 382:
            block = 511; continue;
          case 387:
            r13 = [];
            r16 = r14.length;
            r2 = 0;
            r12 = r13;
            if (!(r2 < r16)) { block = 511; continue; }
            r7 = r7.maxItemsPerNode;
            r6 = r2 < r7;
            r3 = 1;
            r0 = 0;
            r12 = r13;
            if (!r6) { block = 511; continue; }
          case 426:
            r17 = r15[9];
            r16 = r14[r0];
            r7 = H.globalValue("String");
            r20 = Reflect.apply(r7, r4, [r0]);
            r22 = void 0;
            r21 = r16;
            r19 = 0;
            r18 = r11;
            r16 = Reflect.apply(r17, r22, [r21, r20, r19, r18]);
            r1 = r0;
            if (!r16) { block = 475; continue; }
            r7 = r13.push;
            r7 = Reflect.apply(r7, r13, [r16]);
          case 475:
            r1 = r1 + r3;
            r7 = r14.length;
            r12 = r13;
            if (!(r1 < r7)) { block = 511; continue; }
            r7 = r15[4];
            r7 = r7.maxItemsPerNode;
            r12 = r13;
            r0 = r1;
            if (r0 < r7) { block = 426; continue; }
          case 511:
            r7 = r12.length;
            r0 = 0;
            if (r7 === r0) { block = 966; continue; }
            r15 = r10.gap;
            if (!(typeof r15 === "number")) { block = 560; continue; }
            r13 = H.globalValue("Number");
            r7 = r13.isFinite;
            r7 = Reflect.apply(r7, r13, [r15]);
            r14 = r15;
            if (r7) { block = 643; continue; }
          case 560:
            r14 = void 0;
            if (!(typeof r15 === "string")) { block = 643; continue; }
            r13 = H.globalValue("Number");
            r7 = r15.trim;
            r17 = Reflect.apply(r7, r15, []);
            r16 = r17.replace;
            r15 = "";
            r7 = new RegExp("%$", "");
            r7 = Reflect.apply(r16, r17, [r7, r15]);
            r7 = Reflect.apply(r13, r4, [r7]);
            r15 = H.globalValue("Number");
            r13 = r15.isFinite;
            r13 = Reflect.apply(r13, r15, [r7]);
            r14 = void 0;
            if (!r13) { block = 643; continue; }
            r14 = r7;
          case 643:
            r7 = {ok: true, repaired: null, spec: null};
            r8 = r8.repaired;
            r7.repaired = r8;
            r13 = r10.title;
            r15 = r13;
            if (typeof r15 === "string") { block = 717; continue; }
            r15 = void 0;
            if (!(typeof r13 === "number")) { block = 717; continue; }
            r16 = H.globalValue("Number");
            r8 = r16.isFinite;
            r8 = Reflect.apply(r8, r16, [r13]);
            r15 = void 0;
            if (!r8) { block = 717; continue; }
            r8 = H.globalValue("String");
            r15 = Reflect.apply(r8, r4, [r13]);
          case 717:
            r5 = r15 == r5;
            r13 = void 0;
            if (r5) { block = 735; continue; }
            r8 = r15.trim;
            r13 = Reflect.apply(r8, r15, []);
          case 735:
            if (r13) { block = 740; continue; }
            r13 = void 0;
          case 740:
            r8 = {title: null, gap: null, items: null, dropped: null};
            r8.title = r13;
            r3 = 12;
            r13 = r3;
            if (r14 === r4) { block = 790; continue; }
            r5 = r14 >= r0;
            r13 = r3;
            if (!r5) { block = 790; continue; }
            r2 = 32;
            r5 = r14 <= r2;
            r13 = r3;
            if (!r5) { block = 790; continue; }
            r13 = r14;
          case 790:
            r8.gap = r13;
            r8.items = r12;
            r11 = r11.dropped;
            r8.dropped = r11;
            r14 = r10.computed;
            r12 = H.globalValue("Array");
            r11 = r12.isArray;
            r12 = Reflect.apply(r11, r12, [r14]);
            r11 = void 0;
            if (!r12) { block = 870; continue; }
            r13 = r14.filter;
            r12 = make24618(r4);
            r13 = Reflect.apply(r13, r14, [r12]);
            r12 = r13.length;
            r5 = r12 > r0;
            r12 = void 0;
            if (!r5) { block = 867; continue; }
            r12 = r13;
          case 867:
            r11 = r12;
          case 870:
            if (r11 === r4) { block = 948; continue; }
            r12 = r10.computed;
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r9 = Reflect.apply(r9, r10, [r12]);
            r10 = void 0;
            if (!r9) { block = 936; continue; }
            r11 = r12.filter;
            r9 = make24618(r4);
            r11 = Reflect.apply(r11, r12, [r9]);
            r9 = r11.length;
            r5 = r9 > r0;
            r9 = void 0;
            if (!r5) { block = 933; continue; }
            r9 = r11;
          case 933:
            r10 = r9;
          case 936:
            r9 = {computed: null};
            r9.computed = r10;
            block = 950; continue;
          case 948:
            r9 = {};
          case 950:
            r21 = r8;
            r20 = r9;
            r9 = H.spread(r21, r20);
            r7.spec = r8;
            return r7;
          case 966:
            r7 = {ok: false, reason: "no-renderable-nodes"};
            return r7;
          case 978:
            r7 = {ok: false, reason: "too-large"};
            return r7;
        }
      }
    }, env);
  }

  // F13779 · parseFenceBody
  function make13779(env) {
    return H.capture(function parseFenceBody(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              handler = 37;
              r0 = {ok: true, value: null, repaired: false};
              r1 = globalThis;
              r3 = H.globalValue("JSON");
              r1 = r3.parse;
              r1 = Reflect.apply(r1, r3, [r2]);
              r0.value = r1;
              handler = -1;
              return r0;
            case 37:
              handler = -1;
              r0 = caught;
              r0 = env;
              r3 = r0[0];
              r0 = r0[1];
              r4 = r0[0];
              r1 = void 0;
              r4 = Reflect.apply(r3, r1, [r4]);
              r4 = r4.repairFenceJson;
              r5 = Reflect.apply(r4, r1, [r2]);
              if (!r5) { block = 112; continue; }
              handler = 110;
              r4 = {ok: true, value: null, repaired: true};
              r6 = globalThis;
              r7 = H.globalValue("JSON");
              r6 = r7.parse;
              r5 = r5.text;
              r5 = Reflect.apply(r6, r7, [r5]);
              r4.value = r5;
              handler = -1;
              return r4;
            case 110:
              handler = -1;
              r4 = caught;
            case 112:
              handler = -1;
              r4 = r0[0];
              r4 = Reflect.apply(r3, r1, [r4]);
              r4 = r4.trimToBalancedRoot;
              r7 = Reflect.apply(r4, r1, [r2]);
              r4 = null;
              if (r7 === r4) { block = 170; continue; }
              handler = 168;
              r4 = {ok: true, value: null, repaired: true};
              r5 = globalThis;
              r6 = H.globalValue("JSON");
              r5 = r6.parse;
              r5 = Reflect.apply(r5, r6, [r7]);
              r4.value = r5;
              handler = -1;
              return r4;
            case 168:
              handler = -1;
              r4 = caught;
            case 170:
              handler = -1;
              r4 = arg2;
              if (!r4) { block = 236; continue; }
              r0 = r0[0];
              r0 = Reflect.apply(r3, r1, [r0]);
              r0 = r0.completeFenceJson;
              r1 = Reflect.apply(r0, r1, [r2]);
              if (!r1) { block = 236; continue; }
              handler = 234;
              r0 = {ok: true, value: null, repaired: true};
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = r1.text;
              r1 = Reflect.apply(r2, r3, [r1]);
              r0.value = r1;
              handler = -1;
              return r0;
            case 234:
              handler = -1;
              r0 = caught;
            case 236:
              handler = -1;
              r0 = {ok: false, reason: "invalid-json"};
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

  // F24618
  function make24618(env) {
    return H.capture(function fn24618(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  return make1968(void 0);
};

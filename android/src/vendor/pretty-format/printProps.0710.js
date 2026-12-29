// Metro 710 · printProps
module.exports = function(H) {
  // F711
  function make711(env) {
    return H.capture(function module710(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = exports;
            r1 = globalThis;
            r5 = H.globalValue("Object");
            r4 = r5.defineProperty;
            r3 = "__esModule";
            r1 = {value: true};
            r1 = Reflect.apply(r4, r5, [r2, r3, r1]);
            r0 = void 0;
            r2.printChildren = r0;
            r2.printComment = r0;
            r2.printElement = r0;
            r2.printElementAsLeaf = r0;
            r2.printProps = r0;
            r2.printText = r0;
            r1 = dependencies;
            r3 = r1[0];
            r1 = metroRequire;
            r4 = Reflect.apply(r1, r0, [r3]);
            if (!r4) { block = 105; continue; }
            r1 = r4.__esModule;
            r3 = r4;
            if (r1) { block = 118; continue; }
          case 105:
            r1 = {default: null};
            r1.default = r4;
            r3 = r1;
          case 118:
            r1 = H.scope(env);
            r1[0] = r3;
            r3 = make6542(r0);
            r2.printProps = r3;
            r3 = make6543(r1);
            r2.printChildren = r3;
            r3 = make6544(r1);
            r1[1] = r3;
            r2.printText = r3;
            r1 = make6545(r1);
            r2.printComment = r1;
            r1 = make6546(r0);
            r2.printElement = r1;
            r1 = make6547(r0);
            r2.printElementAsLeaf = r1;
            return r0;
        }
      }
    }, env);
  }

  // F6542 · printProps
  function make6542(env) {
    return H.capture(function printProps(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      scope[2] = arg4;
      scope[3] = arg5;
      scope[4] = arg6;
      scope[5] = arg7;
      const get_indent = arg3.indent;
      const value = arg4 + get_indent;
      scope[6] = value;
      const get_colors = arg3.colors;
      scope[7] = get_colors;
      const get_map = arg1.map;
      const value2 = make20557(scope);
      const value3 = Reflect.apply(get_map, arg1, [value2]);
      const get_join = value3.join;
      return Reflect.apply(get_join, value3, [""]);
    }, env);
  }

  // F6543 · printChildren
  function make6543(env) {
    return H.capture(function printChildren(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      scope[2] = arg4;
      scope[3] = arg5;
      scope[4] = arg6;
      const get_map = arg1.map;
      const value = make20558(scope);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_join = value2.join;
      return Reflect.apply(get_join, value2, [""]);
    }, env);
  }

  // F6544 · printText
  function make6544(env) {
    return H.capture(function printText(arg1, arg2) {
      "use strict";
      const get_colors = arg2.colors;
      const get_content = get_colors.content;
      const get_open = get_content.open;
      const value = env[0];
      const get_default = value.default;
      const value2 = get_default(arg1);
      const value3 = get_open + value2;
      const get_close = get_content.close;
      return value3 + get_close;
    }, env);
  }

  // F6545 · printComment
  function make6545(env) {
    return H.capture(function printComment(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = arg2;
      r1 = r1.colors;
      r1 = r1.comment;
      r7 = r1.open;
      r2 = env;
      r2 = r2[0];
      r3 = r2.default;
      r0 = void 0;
      r2 = arg1;
      r10 = Reflect.apply(r3, r0, [r2]);
      r8 = r1.close;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r9 = "-->";
      r11 = "<!--";
      r13 = "";
      r12 = r7;
      r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
      return r1;
    }, env);
  }

  // F6546 · printElement
  function make6546(env) {
    return H.capture(function printElement(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r2 = arg2;
      r1 = arg4;
      r12 = arg5;
      r0 = r1.colors;
      r0 = r0.tag;
      r8 = r0.open;
      r7 = r2;
      if (r7) {
        r3 = r0.close;
        r4 = r3 + r2;
        r3 = r1.spacingOuter;
        r3 = r4 + r3;
        r4 = r3 + r12;
        r3 = r0.open;
        r7 = r4 + r3;
      }
      r6 = arg1;
      r11 = arg3;
      if (!(r11)) {
        r3 = " ";
        r5 = r3;
        if (r2) {
          r2 = r1.min;
          r5 = r3;
          if (!(r2)) {
            r5 = "";
          }
        }
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = "/";
        r2 = "";
        r5 = Reflect.apply(r4, r2, [r5, r3]);
      } else {
        r19 = r0.close;
        r17 = r1.spacingOuter;
        r15 = r0.open;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r3 = r1.concat;
        r14 = "</";
        r20 = ">";
        r18 = r11;
        r16 = r12;
        r13 = r6;
        r5 = Reflect.apply(r3, r20, [r19, r18, r17, r16, r15, r14, r13]);
      }
      r13 = r0.close;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r3 = r0.concat;
      r14 = ">";
      r18 = "<";
      r20 = "";
      r19 = r8;
      r17 = r6;
      r16 = r7;
      r15 = r5;
      r0 = Reflect.apply(r3, r20, [r19, r18, r17, r16, r15, r14, r13]);
      return r0;
    }, env);
  }

  // F6547 · printElementAsLeaf
  function make6547(env) {
    return H.capture(function printElementAsLeaf(arg1, arg2) {
      "use strict";
      const get_colors = arg2.colors;
      const get_tag = get_colors.tag;
      const get_open = get_tag.open;
      const get_close = get_tag.close;
      const get_open2 = get_tag.open;
      const get_close2 = get_tag.close;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_open, "<", arg1, get_close, " …", get_open2, " />", get_close2]);
    }, env);
  }

  // F20557
  function make20557(env) {
    return H.capture(function fn20557(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r5 = r3[r4];
      r9 = r2[5];
      r3 = r2[1];
      r7 = r2[6];
      r11 = r2[3];
      r10 = r2[4];
      r15 = void 0;
      r14 = r5;
      r13 = r3;
      r12 = r7;
      r6 = Reflect.apply(r9, r15, [r14, r13, r12, r11, r10]);
      r8 = r6;
      if (!(typeof r5 === "string")) {
        r9 = r6.indexOf;
        r5 = "\n";
        r5 = Reflect.apply(r9, r6, [r5]);
        r0 = -1;
        r9 = r6;
        if (!(r5 === r0)) {
          r5 = r3.spacingOuter;
          r5 = r5 + r7;
          r6 = r5 + r6;
          r5 = r3.spacingOuter;
          r6 = r6 + r5;
          r5 = r2[2];
          r9 = r6 + r5;
        }
        r5 = globalThis;
        r5 = H.globalValue("HermesInternal");
        r7 = r5.concat;
        r6 = "}";
        r5 = "{";
        r8 = Reflect.apply(r7, r5, [r9, r6]);
      }
      r5 = r3.spacingInner;
      r3 = r2[2];
      r5 = r5 + r3;
      r2 = r2[7];
      r3 = r2.prop;
      r3 = r3.open;
      r3 = r5 + r3;
      r4 = r3 + r4;
      r3 = r2.prop;
      r3 = r3.close;
      r14 = r4 + r3;
      r3 = r2.value;
      r12 = r3.open;
      r2 = r2.value;
      r10 = r2.close;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r13 = "=";
      r15 = "";
      r11 = r8;
      r2 = Reflect.apply(r4, r15, [r14, r13, r12, r11, r10]);
      return r2;
    }, env);
  }

  // F20558
  function make20558(env) {
    return H.capture(function fn20558(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r6 = arg1;
      r3 = r1[0];
      r2 = r3.spacingOuter;
      r7 = r1[1];
      r2 = r2 + r7;
      if (!(typeof r6 === "string")) {
        r5 = r1[4];
        r9 = r1[2];
        r8 = r1[3];
        r13 = void 0;
        r12 = r6;
        r11 = r3;
        r10 = r7;
        r1 = Reflect.apply(r5, r13, [r12, r11, r10, r9, r8]);
      } else {
        r4 = env.p;
        r5 = r4[1];
        if (!(typeof r5 === "function")) {
          r12 = "Trying to call a non-function";
          r5 = H.invalid(r12);
        }
        r3 = r3.colors;
        r3 = r3.content;
        r5 = r3.open;
        r4 = r4[0];
        r4 = r4.default;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r6]);
        r4 = r5 + r4;
        r3 = r3.close;
        r1 = r4 + r3;
      }
      r1 = r2 + r1;
      return r1;
    }, env);
  }

  return make711(void 0);
};

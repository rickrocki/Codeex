// Metro 709 · test
module.exports = function(H) {
  // F710
  function make710(env) {
    return H.capture(function module709(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      exports.serialize = void 0;
      exports.test = void 0;
      scope[2] = 1;
      scope[3] = 3;
      scope[4] = 8;
      scope[5] = 11;
      const value2 = new RegExp("^((HTML|SVG)\\w*)?Element$", "");
      scope[6] = value2;
      scope[7] = make6538(void 0);
      scope[8] = make6539(scope);
      const fn_test = make6540(scope);
      exports.test = fn_test;
      const fn_serialize = make6541(scope);
      exports.serialize = fn_serialize;
      const value3 = {serialize: null, test: null};
      value3.serialize = fn_serialize;
      value3.test = fn_test;
      exports.default = value3;
      return void 0;
    }, env);
  }

  // F6538 · testHasAttribute
  function make6538(env) {
    return H.capture(function testHasAttribute(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 39;
              r3 = arg1;
              r1 = r3.hasAttribute;
              r0 = typeof r1 === "function";
              if (!(typeof r1 === "function")) { block = 37; continue; }
              r2 = r3.hasAttribute;
              r1 = "is";
              r0 = Reflect.apply(r2, r3, [r1]);
            case 37:
              handler = -1;
              return r0;
            case 39:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F6539 · testNode
  function make6539(env) {
    return H.capture(function testNode(arg1) {
      "use strict";
    }, env);
  }

  // F6540 · test
  function make6540(env) {
    return H.capture(function test(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r9 = arg1;
      r1 = null;
      r3 = r9 == r1;
      r4 = void 0;
      if (!(r3)) {
        r5 = r9.constructor;
        r1 = r5 == r1;
        r4 = void 0;
        if (!(r1)) {
          r4 = r5.name;
        }
      }
      if (r4) {
        r8 = env;
        r5 = r8[8];
        if (!(typeof r5 === "function")) {
          r13 = "Trying to call a non-function";
          r5 = H.invalid(r13);
        }
        r5 = r9.constructor;
        r7 = r5.name;
        r6 = r9.nodeType;
        r12 = r9.tagName;
        r10 = typeof r12 === "string";
        if (!(!(typeof r12 === "string"))) {
          r11 = r12.includes;
          r5 = "-";
          r10 = Reflect.apply(r11, r12, [r5]);
        }
        if (!(r10)) {
          r5 = r8[7];
          r0 = 0;
          r10 = Reflect.apply(r5, r0, [r9]);
        }
        r1 = r8[2];
        r5 = r6 === r1;
        if (r5) {
          r11 = r8[6];
          r9 = r11.test;
          r9 = Reflect.apply(r9, r11, [r7]);
          if (!(r9)) {
            r9 = r10;
          }
          r5 = r9;
        }
        if (!(r5)) {
          r1 = r8[3];
          r1 = r6 === r1;
          if (r1) {
            r9 = "Text";
            r1 = r7 === r9;
          }
          r5 = r1;
        }
        if (!(r5)) {
          r1 = r8[4];
          r1 = r6 === r1;
          if (r1) {
            r9 = "Comment";
            r1 = r7 === r9;
          }
          r5 = r1;
        }
        if (!(r5)) {
          r1 = r8[5];
          r1 = r6 === r1;
          if (r1) {
            r6 = "DocumentFragment";
            r1 = r7 === r6;
          }
          r5 = r1;
        }
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F6541 · serialize
  function make6541(env) {
    return H.capture(function serialize(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r3 = env;
      r2 = arg1;
      r4 = arg2;
      r5 = r2.nodeType;
      r0 = r3[3];
      if (!(r5 === r0)) {
        r5 = r2.nodeType;
        r0 = r3[4];
        if (!(r5 === r0)) {
          r5 = r2.nodeType;
          r1 = r3[5];
          r6 = "DocumentFragment";
          if (!(r5 === r1)) {
            r7 = r2.tagName;
            r5 = r7.toLowerCase;
            r6 = Reflect.apply(r5, r7, []);
          }
          r5 = arg4;
          r14 = H.inc(r5);
          r5 = r4.maxDepth;
          if (!(r14 > r5)) {
            r10 = r3[0];
            r5 = r3[1];
            r7 = r5[0];
            r0 = void 0;
            r7 = Reflect.apply(r10, r0, [r7]);
            r9 = r7.printElement;
            r7 = r5[0];
            r7 = Reflect.apply(r10, r0, [r7]);
            r16 = r7.printProps;
            r7 = r2.nodeType;
            if (!(r7 === r1)) {
              r7 = globalThis;
              r12 = H.globalValue("Array");
              r11 = r12.from;
              r8 = r2.attributes;
              r7 = make20555(r0);
              r8 = Reflect.apply(r11, r12, [r8, r7]);
              r7 = r8.sort;
              r15 = Reflect.apply(r7, r8, []);
            } else {
              r15 = [];
            }
            r7 = r2.nodeType;
            if (!(r7 === r1)) {
              r7 = globalThis;
              r11 = H.globalValue("Array");
              r8 = r11.from;
              r7 = r2.attributes;
              r12 = Reflect.apply(r8, r11, [r7]);
              r11 = r12.reduce;
              r8 = {};
              r7 = make20556(r0);
              r11 = Reflect.apply(r11, r12, [r7, r8]);
            } else {
              r11 = {};
            }
            r8 = arg3;
            r13 = arg5;
            r12 = arg6;
            r7 = r4.indent;
            r20 = r8 + r7;
            r24 = void 0;
            r23 = r15;
            r22 = r11;
            r21 = r4;
            r19 = r14;
            r18 = r13;
            r17 = r12;
            r7 = Reflect.apply(r16, r24, [r23, r22, r21, r20, r19, r18, r17]);
            r5 = r5[0];
            r5 = Reflect.apply(r10, r0, [r5]);
            r11 = r5.printChildren;
            r5 = globalThis;
            r5 = H.globalValue("Array");
            r5 = r5.prototype;
            r15 = r5.slice;
            r10 = r15.call;
            r5 = r2.childNodes;
            if (!(r5)) {
              r5 = r2.children;
            }
            if (!(r10 === Function.prototype.call)) {
              r10 = Reflect.apply(r10, r15, [r5]);
            } else {
              r10 = Reflect.apply(r15, r5, []);
            }
            r5 = r4.indent;
            r21 = r8 + r5;
            r24 = void 0;
            r23 = r10;
            r22 = r4;
            r20 = r14;
            r19 = r13;
            r18 = r12;
            r21 = Reflect.apply(r11, r24, [r23, r22, r21, r20, r19, r18]);
            r23 = r6;
            r22 = r7;
            r20 = r4;
            r19 = r8;
            r5 = Reflect.apply(r9, r24, [r23, r22, r21, r20, r19]);
            return r5;
          }
          r7 = r3[0];
          r5 = r3[1];
          r5 = r5[0];
          r0 = void 0;
          r5 = Reflect.apply(r7, r0, [r5]);
          r5 = r5.printElementAsLeaf;
          r5 = Reflect.apply(r5, r0, [r6, r4]);
          return r5;
        }
        r6 = r3[0];
        r5 = r3[1];
        r5 = r5[0];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.printComment;
        r5 = r2.data;
        r5 = Reflect.apply(r6, r0, [r5, r4]);
        return r5;
      }
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.printText;
      r2 = r2.data;
      r2 = Reflect.apply(r3, r0, [r2, r4]);
      return r2;
    }, env);
  }

  // F20555
  function make20555(env) {
    return H.capture(function fn20555(arg1) {
      "use strict";
      return arg1.name;
    }, env);
  }

  // F20556
  function make20556(env) {
    return H.capture(function fn20556(arg1, arg2) {
      "use strict";
      const get_name = arg2.name;
      const get_value = arg2.value;
      arg1[get_name] = get_value;
      return arg1;
    }, env);
  }

  return make710(void 0);
};

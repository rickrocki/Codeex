// Metro 708 · test
module.exports = function(H) {
  // F709
  function make709(env) {
    return H.capture(function module708(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      scope[2] = " ";
      const value2 = ["DOMStringMap", "NamedNodeMap"];
      scope[3] = value2;
      const value3 = new RegExp("^(HTML\\w*Collection|NodeList)$", "");
      scope[4] = value3;
      scope[5] = make6534(scope);
      const fn_test = make6535(scope);
      exports.test = fn_test;
      scope[6] = make6536(void 0);
      const fn_serialize = make6537(scope);
      exports.serialize = fn_serialize;
      const value4 = {serialize: null, test: null};
      value4.serialize = fn_serialize;
      value4.test = fn_test;
      exports.default = value4;
      return void 0;
    }, env);
  }

  // F6534 · testName
  function make6534(env) {
    return H.capture(function testName(arg1) {
      "use strict";
    }, env);
  }

  // F6535 · test
  function make6535(env) {
    return H.capture(function test(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = r5;
      if (r2) {
        r2 = r5.constructor;
      }
      if (r2) {
        r3 = r5.constructor;
        r3 = r3.name;
        r1 = !r3;
        r2 = !r1;
      }
      if (r2) {
        r4 = env;
        r3 = r4[5];
        r5 = r5.constructor;
        r6 = r5.name;
        if (!(typeof r3 === "function")) {
          r7 = "Trying to call a non-function";
          r3 = H.invalid(r7);
        }
        r5 = r4[3];
        r3 = r5.indexOf;
        r3 = Reflect.apply(r3, r5, [r6]);
        r0 = -1;
        r3 = r3 !== r0;
        if (!(r3)) {
          r5 = r4[4];
          r4 = r5.test;
          r3 = Reflect.apply(r4, r5, [r6]);
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F6536 · isNamedNodeMap
  function make6536(env) {
    return H.capture(function isNamedNodeMap(arg1) {
      "use strict";
    }, env);
  }

  // F6537 · serialize
  function make6537(env) {
    return H.capture(function serialize(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r14 = arg1;
      r11 = arg2;
      r2 = r14.constructor;
      r5 = r2.name;
      r2 = arg4;
      r10 = H.inc(r2);
      r2 = r11.maxDepth;
      if (!(r10 > r2)) {
        r4 = env;
        r2 = r11.min;
        r3 = "";
        if (!(r2)) {
          r2 = r4[2];
          r3 = r5 + r2;
        }
        r9 = arg3;
        r8 = arg5;
        r7 = arg6;
        r6 = r4[3];
        r2 = r6.indexOf;
        r2 = Reflect.apply(r2, r6, [r5]);
        r0 = -1;
        if (!(!(r2 === r0))) {
          r6 = r4[0];
          r2 = r4[1];
          r2 = r2[0];
          r1 = void 0;
          r2 = Reflect.apply(r6, r1, [r2]);
          r12 = r2.printListItems;
          r2 = globalThis;
          r13 = H.globalValue("Array");
          r6 = r13.from;
          r21 = Reflect.apply(r6, r13, [r14]);
          r22 = void 0;
          r20 = r11;
          r19 = r9;
          r18 = r10;
          r17 = r8;
          r16 = r7;
          r13 = Reflect.apply(r12, r22, [r21, r20, r19, r18, r17, r16]);
          r2 = H.globalValue("HermesInternal");
          r12 = r2.concat;
          r6 = "]";
          r2 = "[";
          r2 = Reflect.apply(r12, r2, [r13, r6]);
        } else {
          r12 = r4[0];
          r6 = r4[1];
          r6 = r6[0];
          r1 = void 0;
          r6 = Reflect.apply(r12, r1, [r6]);
          r6 = r6.printObjectProperties;
          r4 = r4[6];
          if (!(typeof r4 === "function")) {
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          }
          r4 = r14.constructor;
          r12 = r4.name;
          r4 = "NamedNodeMap";
          if (!(r12 === r4)) {
            r4 = {};
            r21 = r4;
            r20 = r14;
            r12 = H.spread(r21, r20);
          } else {
            r12 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.from;
            r15 = Reflect.apply(r12, r13, [r14]);
            r14 = r15.reduce;
            r13 = {};
            r12 = make20554(r1);
            r4 = Reflect.apply(r14, r15, [r12, r13]);
          }
          r22 = void 0;
          r21 = r4;
          r20 = r11;
          r19 = r9;
          r18 = r10;
          r17 = r8;
          r16 = r7;
          r8 = Reflect.apply(r6, r22, [r21, r20, r19, r18, r17, r16]);
          r4 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r7 = r4.concat;
          r6 = "}";
          r4 = "{";
          r2 = Reflect.apply(r7, r4, [r8, r6]);
        }
        r2 = r3 + r2;
        return r2;
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "]";
      r2 = "[";
      r2 = Reflect.apply(r4, r2, [r5, r3]);
      return r2;
    }, env);
  }

  // F20554
  function make20554(env) {
    return H.capture(function fn20554(arg1, arg2) {
      "use strict";
      const get_name = arg2.name;
      const get_value = arg2.value;
      arg1[get_name] = get_value;
      return arg1;
    }, env);
  }

  return make709(void 0);
};

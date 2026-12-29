// Metro 299 · AnimatedObject
module.exports = function(H) {
  // F300
  function make300(env) {
    return H.capture(function module299(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = H.scope(env);
      r6 = metroRequire;
      r3 = exports;
      r4 = dependencies;
      r2 = make4868(r5);
      r5[3] = r2;
      r2 = make4869(r5);
      r5[4] = r2;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r8, r9, [r3, r7, r2]);
      r1 = void 0;
      r3.default = r1;
      r2 = make4867(r5);
      r3.isPlainObject = r2;
      r2 = r4[0];
      r8 = Reflect.apply(r6, r1, [r2]);
      r7 = r8.default;
      r2 = r4[1];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = Reflect.apply(r7, r8, [r2]);
      r5[0] = r2;
      r2 = r4[0];
      r8 = Reflect.apply(r6, r1, [r2]);
      r7 = r8.default;
      r2 = r4[2];
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = Reflect.apply(r7, r8, [r2]);
      r4 = r4[3];
      r4 = Reflect.apply(r6, r1, [r4]);
      r5[1] = r4;
      r0 = 5;
      r5[2] = r0;
      r5[5] = r1;
      r2 = r2.default;
      r2 = H.derived(make4870(r5), r2); r4 = r2.prototype;
      r7 = "from";
      r6 = make4871(r5);
      H.own(r2, r7, r6, false);
      r7 = "__getValue";
      r6 = make4872(r5);
      H.own(r4, r7, r6, false);
      r7 = "__getValueWithStaticObject";
      r6 = make4873(r5);
      H.own(r4, r7, r6, false);
      r7 = "__getAnimatedValue";
      r6 = make4874(r5);
      H.own(r4, r7, r6, false);
      r7 = "__attach";
      r6 = make4875(r5);
      H.own(r4, r7, r6, false);
      r7 = "__detach";
      r6 = make4876(r5);
      H.own(r4, r7, r6, false);
      r7 = "__makeNative";
      r6 = make4877(r5);
      H.own(r4, r7, r6, false);
      r7 = "__getNativeConfig";
      r6 = make4878(r5);
      H.own(r4, r7, r6, false);
      r5[5] = r2;
      r5[7] = r2;
      r5[6] = r4;
      r3.default = r2;
      return r1;
    }, env);
  }

  // F4867 · isPlainObject
  function make4867(env) {
    return H.capture(function isPlainObject(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r0 = void 0;
      r1 = null;
      r6 = void 0;
      if (!(r4 === r1)) {
        r6 = void 0;
        if (!(!(typeof r4 === "object"))) {
          r2 = globalThis;
          r3 = H.globalValue("Object");
          r2 = r3.getPrototypeOf;
          r6 = Reflect.apply(r2, r3, [r4]);
        }
      }
      if (!(r6 === r0)) {
        r2 = r6 == r1;
        if (!(r2)) {
          r5 = r6.isPrototypeOf;
          r3 = globalThis;
          r3 = H.globalValue("Object");
          r2 = Reflect.apply(r5, r6, [r3]);
        }
        if (r2) {
          r3 = env;
          r3 = r3[1];
          r3 = r3.isValidElement;
          r3 = Reflect.apply(r3, r0, [r4]);
          r2 = !r3;
        }
        return r2;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F4868 · flatAnimatedNodes
  function make4868(env) {
    return H.capture(function flatAnimatedNodes(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arguments[1];
            r6 = void 0;
            if (!(r8 === r6)) { block = 13; continue; }
            r8 = [];
          case 13:
            r5 = arguments[2];
            if (!(r5 === r6)) { block = 22; continue; }
            r5 = 0;
          case 22:
            r11 = env;
            r7 = r11[2];
            if (r5 >= r7) { block = 305; continue; }
            r10 = arg1;
            r9 = r11[0];
            r9 = r9.default;
            r7 = r10 instanceof r9;
            if (r7) { block = 293; continue; }
            r9 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r10]);
            if (r12) { block = 245; continue; }
            r7 = null;
            r16 = void 0;
            if (r10 === r7) { block = 117; continue; }
            r16 = void 0;
            if (!(typeof r10 === "object")) { block = 117; continue; }
            r13 = H.globalValue("Object");
            r12 = r13.getPrototypeOf;
            r16 = Reflect.apply(r12, r13, [r10]);
          case 117:
            r12 = false;
            if (r16 === r6) { block = 171; continue; }
            r13 = r16 == r7;
            if (r13) { block = 147; continue; }
            r15 = r16.isPrototypeOf;
            r14 = H.globalValue("Object");
            r13 = Reflect.apply(r15, r16, [r14]);
          case 147:
            if (!r13) { block = 168; continue; }
            r14 = r11[1];
            r14 = r14.isValidElement;
            r14 = Reflect.apply(r14, r6, [r10]);
            r13 = !r14;
          case 168:
            r12 = r13;
          case 171:
            if (!r12) { block = 303; continue; }
            r12 = H.globalValue("Object");
            r9 = r12.keys;
            r12 = Reflect.apply(r9, r12, [r10]);
            r9 = r12.length;
            r1 = 0;
            r6 = r1 < r9;
            r2 = 1;
            r3 = r5 + r2;
            r0 = 0;
            if (!r6) { block = 303; continue; }
          case 216:
            r13 = r12[r0];
            r14 = r11[3];
            r13 = r10[r13];
            r13 = Reflect.apply(r14, r1, [r13, r8, r3]);
            r0 = r0 + r2;
            if (r0 < r9) { block = 216; continue; }
            block = 303; continue;
          case 245:
            r9 = r10.length;
            r1 = 0;
            r6 = r1 < r9;
            r2 = 1;
            r3 = r5 + r2;
            r0 = 0;
            if (!r6) { block = 303; continue; }
          case 268:
            r13 = r10[r0];
            r12 = r11[3];
            r12 = Reflect.apply(r12, r1, [r13, r8, r3]);
            r0 = r0 + r2;
            if (r0 < r9) { block = 268; continue; }
            block = 303; continue;
          case 293:
            r9 = r8.push;
            r9 = Reflect.apply(r9, r8, [r10]);
          case 303:
            return r8;
          case 305:
            return r8;
        }
      }
    }, env);
  }

  // F4869 · mapAnimatedNodes
  function make4869(env) {
    return H.capture(function mapAnimatedNodes(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.scope(env);
            r9 = arg2;
            r10[0] = r9;
            r5 = arguments[2];
            r7 = void 0;
            if (!(r5 === r7)) { block = 21; continue; }
            r5 = 0;
          case 21:
            r14 = env;
            r8 = arg1;
            r10[1] = r5;
            r6 = r14[2];
            if (r5 >= r6) { block = 277; continue; }
            r11 = r14[0];
            r11 = r11.default;
            r6 = r8 instanceof r11;
            if (r6) { block = 270; continue; }
            r12 = globalThis;
            r13 = H.globalValue("Array");
            r11 = r13.isArray;
            r11 = Reflect.apply(r11, r13, [r8]);
            if (r11) { block = 253; continue; }
            r6 = null;
            r17 = void 0;
            if (r8 === r6) { block = 120; continue; }
            r17 = void 0;
            if (!(typeof r8 === "object")) { block = 120; continue; }
            r13 = H.globalValue("Object");
            r11 = r13.getPrototypeOf;
            r17 = Reflect.apply(r11, r13, [r8]);
          case 120:
            r11 = false;
            if (r17 === r7) { block = 174; continue; }
            r13 = r17 == r6;
            if (r13) { block = 150; continue; }
            r16 = r17.isPrototypeOf;
            r15 = H.globalValue("Object");
            r13 = Reflect.apply(r16, r17, [r15]);
          case 150:
            if (!r13) { block = 171; continue; }
            r15 = r14[1];
            r15 = r15.isValidElement;
            r15 = Reflect.apply(r15, r7, [r8]);
            r13 = !r15;
          case 171:
            r11 = r13;
          case 174:
            if (r11) { block = 179; continue; }
            return r8;
          case 179:
            r11 = {};
            r13 = H.globalValue("Object");
            r12 = r13.keys;
            r13 = Reflect.apply(r12, r13, [r8]);
            r12 = r13.length;
            r1 = 0;
            r6 = r1 < r12;
            r2 = 1;
            r3 = r5 + r2;
            r0 = 0;
            if (!r6) { block = 251; continue; }
          case 220:
            r16 = r13[r0];
            r17 = r14[4];
            r15 = r8[r16];
            r15 = Reflect.apply(r17, r1, [r15, r9, r3]);
            r11[r16] = r15;
            r0 = r0 + r2;
            if (r0 < r12) { block = 220; continue; }
          case 251:
            return r11;
          case 253:
            r11 = r8.map;
            r10 = make19632(r10);
            r10 = Reflect.apply(r11, r8, [r10]);
            return r10;
          case 270:
            r9 = Reflect.apply(r9, r7, [r8]);
            return r9;
          case 277:
            return r8;
        }
      }
    }, env);
  }

  // F4870 · AnimatedObject
  function make4870(env) {
    return H.capture(function AnimatedObject(arg1, arg2, arg3) {
      "use strict";
      const get_target = new.target;
      const value = env[7];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg3], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4._nodes = arg1;
      value4._value = arg2;
      return value4;
    }, env);
  }

  // F4871 · from
  function make4871(env) {
    return H.capture(function from(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = arg1;
      r4 = r2[3];
      r0 = 0;
      r4 = Reflect.apply(r4, r0, [r3]);
      r5 = r4.length;
      if (!(r5 === r0)) {
        r6 = r2[5];
        r5 = void 0;
        if (!(typeof r6 === "function")) {
          r7 = "Trying to call a non-function";
          r5 = H.invalid(r7);
        }
        r2 = r2[7];
        r2 = H.proto(r2);
        r5 = void 0;
        r7 = void 0;
        r8 = r5;
        r2 = Reflect.construct(r2, [r7], r6);
        r2 = H.isObject(r2) ? r2 : r5;
        r5 = H.EMPTY;
        if (r5 !== H.EMPTY) H.invalid('Repeated super call');
        r2._nodes = r4;
        r2._value = r3;
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F4872 · __getValue
  function make4872(env) {
    return H.capture(function __getValue() {
      "use strict";
      const value = env[4];
      const get__value = this._value;
      const value2 = make19633(void 0);
      return Reflect.apply(value, 0, [get__value, value2]);
    }, env);
  }

  // F4873 · __getValueWithStaticObject
  function make4873(env) {
    return H.capture(function __getValueWithStaticObject(arg1) {
      "use strict";
      const scope = H.scope(null);
      const get__nodes = this._nodes;
      scope[0] = get__nodes;
      scope[1] = 0;
      const value = env[4];
      const value2 = make19634(scope);
      return Reflect.apply(value, 0, [arg1, value2]);
    }, env);
  }

  // F4874 · __getAnimatedValue
  function make4874(env) {
    return H.capture(function __getAnimatedValue() {
      "use strict";
      const value = env[4];
      const get__value = this._value;
      const value2 = make19635(void 0);
      return Reflect.apply(value, 0, [get__value, value2]);
    }, env);
  }

  // F4875 · __attach
  function make4875(env) {
    return H.capture(function __attach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = r5._nodes;
            r4 = r6.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 49; continue; }
          case 26:
            r8 = r6[r0];
            r7 = r8.__addChild;
            r7 = Reflect.apply(r7, r8, [r5]);
            r0 = r0 + r1;
            if (r0 < r4) { block = 26; continue; }
          case 49:
            r4 = env;
            r4 = r4[6];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__attach", r5);
            r4 = Reflect.apply(r4, r5, []);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4876 · __detach
  function make4876(env) {
    return H.capture(function __detach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = r5._nodes;
            r4 = r6.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 49; continue; }
          case 26:
            r8 = r6[r0];
            r7 = r8.__removeChild;
            r7 = Reflect.apply(r7, r8, [r5]);
            r0 = r0 + r1;
            if (r0 < r4) { block = 26; continue; }
          case 49:
            r4 = env;
            r4 = r4[6];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__detach", r5);
            r4 = Reflect.apply(r4, r5, []);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4877 · __makeNative
  function make4877(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r5 = arg1;
            r7 = r6._nodes;
            r4 = r7.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 52; continue; }
          case 29:
            r9 = r7[r0];
            r8 = r9.__makeNative;
            r8 = Reflect.apply(r8, r9, [r5]);
            r0 = r0 + r1;
            if (r0 < r4) { block = 29; continue; }
          case 52:
            r4 = env;
            r4 = r4[6];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__makeNative", r6);
            r4 = Reflect.apply(r4, r6, [r5]);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4878 · __getNativeConfig
  function make4878(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      const value = {type: "object", value: null, debugID: null};
      const value2 = env[4];
      const get__value = this._value;
      const value3 = make19636(void 0);
      const value4 = Reflect.apply(value2, 0, [get__value, value3]);
      value.value = value4;
      const get___getDebugID = this.__getDebugID;
      const value5 = Reflect.apply(get___getDebugID, this, []);
      value.debugID = value5;
      return value;
    }, env);
  }

  // F19632
  function make19632(env) {
    return H.capture(function fn19632(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3 + 1;
      return Reflect.apply(value, 0, [arg1, value2, value4]);
    }, env);
  }

  // F19633
  function make19633(env) {
    return H.capture(function fn19633(arg1) {
      "use strict";
      const get___getValue = arg1.__getValue;
      return Reflect.apply(get___getValue, arg1, []);
    }, env);
  }

  // F19634
  function make19634(env) {
    return H.capture(function fn19634() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = H.numeric(value2);
      const value4 = H.inc(value3);
      env[1] = value4;
      const value5 = value[value3];
      const get___getValue = value5.__getValue;
      return Reflect.apply(get___getValue, value5, []);
    }, env);
  }

  // F19635
  function make19635(env) {
    return H.capture(function fn19635(arg1) {
      "use strict";
      const get___getAnimatedValue = arg1.__getAnimatedValue;
      return Reflect.apply(get___getAnimatedValue, arg1, []);
    }, env);
  }

  // F19636
  function make19636(env) {
    return H.capture(function fn19636(arg1) {
      "use strict";
      const value = {nodeTag: null};
      const get___getNativeTag = arg1.__getNativeTag;
      const value2 = Reflect.apply(get___getNativeTag, arg1, []);
      value.nodeTag = value2;
      return value;
    }, env);
  }

  return make300(void 0);
};

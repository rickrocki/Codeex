// Metro 101 · ReadOnlyCharacterData
module.exports = function(H) {
  // F102
  function make102(env) {
    return H.capture(function module101(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = H.scope(env);
      r7 = metroRequire;
      r2[0] = r7;
      r3 = exports;
      r4 = dependencies;
      r2[1] = r4;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r6 = r8.defineProperty;
      r5 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r6, r8, [r3, r5, r1]);
      r0 = void 0;
      r3.ReadOnlyCharacterData_public = r0;
      r3.default = r0;
      r1 = r4[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r4[1];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r5 = r4[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r4 = r4[2];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[2] = r4;
      r1 = r1.default;
      r1 = H.derived(make3973(r2), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "nextElementSibling";
      r4 = make3974(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "previousElementSibling";
      r4 = make3975(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "data";
      r4 = make3976(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "length";
      r4 = make3977(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "textContent";
      r4 = make3978(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "nodeValue";
      r4 = make3979(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "substringData";
      r4 = make3980(r0);
      H.own(r6, r5, r4, false);
      r2[3] = r1;
      r3.default = r1;
      r2 = make3981(r0);
      r3.ReadOnlyCharacterData_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F3973 · ReadOnlyCharacterData
  function make3973(env) {
    return H.capture(function ReadOnlyCharacterData() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F3974 · get nextElementSibling
  function make3974(env) {
    return H.capture(function fn3974() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_getElementSibling = value4.getElementSibling;
      return get_getElementSibling(this, "next");
    }, env);
  }

  // F3975 · get previousElementSibling
  function make3975(env) {
    return H.capture(function fn3975() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_getElementSibling = value4.getElementSibling;
      return get_getElementSibling(this, "previous");
    }, env);
  }

  // F3976 · get data
  function make3976(env) {
    return H.capture(function fn3976() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[4];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.getNativeTextReference;
      r2 = this;
      r3 = Reflect.apply(r3, r0, [r2]);
      r0 = null;
      if (!(!(r3 == r0))) {
        r2 = "";
        return r2;
      }
      r1 = r1[2];
      r2 = r1.default;
      r1 = r2.getTextContent;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F3977 · get length
  function make3977(env) {
    return H.capture(function fn3977() {
      "use strict";
      const get_data = this.data;
      return get_data.length;
    }, env);
  }

  // F3978 · get textContent
  function make3978(env) {
    return H.capture(function fn3978() {
      "use strict";
      return this.data;
    }, env);
  }

  // F3979 · get nodeValue
  function make3979(env) {
    return H.capture(function fn3979() {
      "use strict";
      return this.data;
    }, env);
  }

  // F3980 · substringData
  function make3980(env) {
    return H.capture(function substringData(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r1 = this;
            r2 = r1.data;
            r0 = 0;
            if (r5 < r0) { block = 130; continue; }
            r1 = r2.length;
            if (r5 > r1) { block = 64; continue; }
            r1 = arg2;
            if (r1 < r0) { block = 42; continue; }
            r3 = r2.length;
            if (!(r1 > r3)) { block = 47; continue; }
          case 42:
            r1 = r2.length;
          case 47:
            r3 = r2.slice;
            r1 = r5 + r1;
            r1 = Reflect.apply(r3, r2, [r5, r1]);
            return r1;
          case 64:
            r1 = globalThis;
            r3 = H.globalValue("TypeError");
            r9 = r2.length;
            r1 = H.globalValue("HermesInternal");
            r6 = r1.concat;
            r8 = ").";
            r10 = " is greater than the node's length (";
            r12 = "Failed to execute 'substringData' on 'CharacterData': The offset ";
            r11 = r5;
            r11 = Reflect.apply(r6, r12, [r11, r10, r9, r8]);
            r2 = void 0;
            r12 = r2;
            r1 = Reflect.construct(r3, [r11]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
          case 130:
            r1 = globalThis;
            r3 = H.globalValue("TypeError");
            r1 = H.globalValue("HermesInternal");
            r4 = r1.concat;
            r2 = " is negative.";
            r1 = "Failed to execute 'substringData' on 'CharacterData': The offset ";
            r11 = Reflect.apply(r4, r1, [r5, r2]);
            r2 = void 0;
            r12 = r2;
            r1 = Reflect.construct(r3, [r11]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F3981 · CharacterData
  function make3981(env) {
    return H.capture(function CharacterData() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'CharacterData': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make102(void 0);
};

// Metro 79 · NodeList
module.exports = function(H) {
  // F80
  function make80(env) {
    return H.capture(function module79(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r6 = H.scope(env);
      r5 = metroRequire;
      r6[0] = r5;
      r4 = exports;
      r3 = dependencies;
      r6[1] = r3;
      r7 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r9, r10, [r4, r8, r2]);
      r1 = void 0;
      r4.NodeList_public = r1;
      r2 = make3784(r6);
      r4.createNodeList = r2;
      r4.default = r1;
      r2 = {value: null, writable: false};
      r8 = {};
      r2.value = r8;
      r6[2] = r2;
      r2 = make3785(r6); r8 = r2.prototype;
      r9 = r8;
      r10 = "length";
      r8 = make3786(r1);
      H.accessors(r9, r10, r8, r1, false);
      r10 = "item";
      r8 = make3787(r1);
      H.own(r9, r10, r8, false);
      r10 = "entries";
      r8 = make3788(r6);
      H.own(r9, r10, r8, false);
      r10 = "forEach";
      r8 = make3789(r1);
      H.own(r9, r10, r8, false);
      r10 = "keys";
      r8 = make3790(r6);
      H.own(r9, r10, r8, false);
      r10 = "values";
      r8 = make3791(r6);
      H.own(r9, r10, r8, false);
      r7 = H.globalValue("Symbol");
      r7 = r7.iterator;
      r8 = H.keyOf(r7);
      r7 = make3792(r6);
      r11 = 0;
      r13 = r7;
      r12 = r8;
      r10 = H.nameFunction(r13, r12, r11);
      H.own(r9, r8, r7, false);
      r6[3] = r2;
      r4.default = r2;
      r3 = r3[1];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.setPlatformObject;
      r3 = Reflect.apply(r3, r1, [r2]);
      r3 = make3793(r1);
      r4.NodeList_public = r3;
      r2 = r2.prototype;
      r3.prototype = r2;
      return r1;
    }, env);
  }

  // F3784 · createNodeList
  function make3784(env) {
    return H.capture(function createNodeList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r4 = r8[3];
            r5 = void 0;
            if (typeof r4 === "function") { block = 29; continue; }
            r13 = "Trying to call a non-function";
            r5 = H.invalid(r13);
          case 29:
            r5 = arg1;
            r4 = r4.prototype;
            r4 = H.objectOf(r4);
            r6 = r5.length;
            r0 = 0;
            r3 = r0 < r6;
            r7 = globalThis;
            r1 = 1;
            if (!r3) { block = 104; continue; }
          case 59:
            r10 = r8[2];
            r6 = r5[r0];
            r10.value = r6;
            r9 = H.globalValue("Object");
            r6 = r9.defineProperty;
            r6 = Reflect.apply(r6, r9, [r4, r0, r10]);
            r0 = r0 + r1;
            r6 = r5.length;
            if (r0 < r6) { block = 59; continue; }
          case 104:
            r5 = r5.length;
            r4._length = r5;
            return r4;
        }
      }
    }, env);
  }

  // F3785 · NodeList
  function make3785(env) {
    return H.capture(function NodeList(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r4 = new.target;
            r4 = r4.prototype;
            r4 = H.objectOf(r4);
            r5 = arg1;
            r6 = r5.length;
            r0 = 0;
            r3 = r0 < r6;
            r7 = globalThis;
            r1 = 1;
            if (!r3) { block = 80; continue; }
          case 35:
            r10 = r8[2];
            r6 = r5[r0];
            r10.value = r6;
            r9 = H.globalValue("Object");
            r6 = r9.defineProperty;
            r6 = Reflect.apply(r6, r9, [r4, r0, r10]);
            r0 = r0 + r1;
            r6 = r5.length;
            if (r0 < r6) { block = 35; continue; }
          case 80:
            r5 = r5.length;
            r4._length = r5;
            return r4;
        }
      }
    }, env);
  }

  // F3786 · get length
  function make3786(env) {
    return H.capture(function fn3786() {
      "use strict";
      return this._length;
    }, env);
  }

  // F3787 · item
  function make3787(env) {
    return H.capture(function item(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r0 = 0;
      if (!(r3 < r0)) {
        r2 = this;
        r4 = r2._length;
        if (!(r3 >= r4)) {
          r2 = r2[r3];
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F3788 · entries
  function make3788(env) {
    return H.capture(function entries() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_createEntriesIterator = value4.createEntriesIterator;
      return get_createEntriesIterator(this);
    }, env);
  }

  // F3789 · forEach
  function make3789(env) {
    return H.capture(function forEach(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = this;
            r7 = arg1;
            r6 = arg2;
            r5 = r8._length;
            r1 = 0;
            r4 = r1 < r5;
            r2 = 1;
            r3 = void 0;
            if (!r4) { block = 104; continue; }
          case 29:
            r0 = r1;
            if (r6 === r3) { block = 79; continue; }
            r9 = r7.call;
            r5 = r8[r0];
            if (r9 === Function.prototype.call) { block = 70; continue; }
            r14 = r7;
            r13 = r6;
            r12 = r5;
            r11 = r0;
            r10 = r8;
            r9 = Reflect.apply(r9, r14, [r13, r12, r11, r10]);
            block = 90; continue;
          case 70:
            r5 = Reflect.apply(r7, r6, [r5, r0, r8]);
            block = 90; continue;
          case 79:
            r5 = r8[r0];
            r5 = Reflect.apply(r7, r3, [r5, r0, r8]);
          case 90:
            r1 = r0 + r2;
            r5 = r8._length;
            if (r1 < r5) { block = 29; continue; }
          case 104:
            return r3;
        }
      }
    }, env);
  }

  // F3790 · keys
  function make3790(env) {
    return H.capture(function keys() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_createKeyIterator = value4.createKeyIterator;
      return get_createKeyIterator(this);
    }, env);
  }

  // F3791 · values
  function make3791(env) {
    return H.capture(function values() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_createValueIterator = value4.createValueIterator;
      return get_createValueIterator(this);
    }, env);
  }

  // F3792
  function make3792(env) {
    return H.capture(function fn3792() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_createValueIterator = value4.createValueIterator;
      return get_createValueIterator(this);
    }, env);
  }

  // F3793 · NodeList
  function make3793(env) {
    return H.capture(function NodeList() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'NodeList': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make80(void 0);
};

// Metro 95 · ReadOnlyElement
module.exports = function(H) {
  // F96
  function make96(env) {
    return H.capture(function module95(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r3.ReadOnlyElement_public = r0;
      r3.default = r0;
      r1 = make3931(r2);
      r3.getBoundingClientRect = r1;
      r1 = r4[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r4[1];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r2[2] = r1;
      r1 = r4[2];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r4[3];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r2[3] = r1;
      r5 = r4[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r4 = r4[4];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[4] = r4;
      r1 = r1.default;
      r1 = H.derived(make3932(r2), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "childElementCount";
      r4 = make3933(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "children";
      r4 = make3934(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "clientHeight";
      r4 = make3935(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "clientLeft";
      r4 = make3936(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "clientTop";
      r4 = make3937(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "clientWidth";
      r4 = make3938(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "firstElementChild";
      r4 = make3939(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "id";
      r4 = make3940(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "lastElementChild";
      r4 = make3941(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "nextElementSibling";
      r4 = make3942(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "nodeName";
      r4 = make3943(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "nodeType";
      r4 = make3944(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "nodeValue";
      r4 = make3945(r0);
      H.accessors(r6, r5, r4, r0, false);
      r4 = make3946(r0);
      H.accessors(r6, r5, r0, r4, false);
      r5 = "previousElementSibling";
      r4 = make3947(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "scrollHeight";
      r4 = make3948(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "scrollLeft";
      r4 = make3949(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "scrollTop";
      r4 = make3950(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "scrollWidth";
      r4 = make3951(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "tagName";
      r4 = make3952(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "textContent";
      r4 = make3953(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "getBoundingClientRect";
      r4 = make3954(r2);
      H.own(r6, r5, r4, false);
      r5 = "hasPointerCapture";
      r4 = make3955(r2);
      H.own(r6, r5, r4, false);
      r5 = "setPointerCapture";
      r4 = make3956(r2);
      H.own(r6, r5, r4, false);
      r5 = "releasePointerCapture";
      r4 = make3957(r2);
      H.own(r6, r5, r4, false);
      r2[5] = r1;
      r3.default = r1;
      r2 = make3958(r0);
      r3.ReadOnlyElement_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F3931 · getBoundingClientRect
  function make3931(env) {
    return H.capture(function getBoundingClientRect(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r2 = arg2;
      r6 = r2.includeTransform;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[6];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r4 = r2.getNativeElementReference;
      r2 = arg1;
      r5 = Reflect.apply(r4, r1, [r2]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r2 = r3[2];
        r2 = r2.default;
        r4 = void 0;
        r12 = r4;
        r11 = 0;
        r10 = 0;
        r9 = 0;
        r8 = 0;
        r2 = Reflect.construct(r2, [r11, r10, r9, r8]);
        r2 = H.isObject(r2) ? r2 : r4;
        return r2;
      }
      r2 = r3[4];
      r4 = r2.default;
      r2 = r4.getBoundingClientRect;
      r2 = Reflect.apply(r2, r4, [r5, r6]);
      r3 = r3[2];
      r7 = r3.default;
      r11 = r2[0];
      r10 = r2[1];
      r9 = r2[2];
      r8 = r2[3];
      r3 = void 0;
      r12 = r3;
      r2 = Reflect.construct(r7, [r11, r10, r9, r8]);
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F3932 · ReadOnlyElement
  function make3932(env) {
    return H.capture(function ReadOnlyElement() {
      "use strict";
      const value = env[5];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F3933 · get childElementCount
  function make3933(env) {
    return H.capture(function fn3933() {
      "use strict";
      const value = env[3];
      const get_getChildNodes = value.getChildNodes;
      const value2 = make19368(env);
      const value3 = get_getChildNodes(this, value2);
      return value3.length;
    }, env);
  }

  // F3934 · get children
  function make3934(env) {
    return H.capture(function fn3934() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_createHTMLCollection = value4.createHTMLCollection;
      const value5 = env[3];
      const get_getChildNodes = value5.getChildNodes;
      const value6 = make19368(env);
      const value7 = get_getChildNodes(this, value6);
      return get_createHTMLCollection(value7);
    }, env);
  }

  // F3935 · get clientHeight
  function make3935(env) {
    return H.capture(function fn3935() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[4];
      r3 = r2.default;
      r2 = r3.getInnerSize;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r2[1];
      return r2;
    }, env);
  }

  // F3936 · get clientLeft
  function make3936(env) {
    return H.capture(function fn3936() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[4];
      r3 = r2.default;
      r2 = r3.getBorderWidth;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r2[3];
      return r2;
    }, env);
  }

  // F3937 · get clientTop
  function make3937(env) {
    return H.capture(function fn3937() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[4];
      r3 = r2.default;
      r2 = r3.getBorderWidth;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r2[0];
      return r2;
    }, env);
  }

  // F3938 · get clientWidth
  function make3938(env) {
    return H.capture(function fn3938() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[4];
      r3 = r2.default;
      r2 = r3.getInnerSize;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r2[0];
      return r2;
    }, env);
  }

  // F3939 · get firstElementChild
  function make3939(env) {
    return H.capture(function fn3939() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[3];
      r4 = r3.getChildNodes;
      r1 = void 0;
      r3 = make19368(r2);
      r2 = this;
      r2 = Reflect.apply(r4, r1, [r2, r3]);
      r3 = r2.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r2 = r2[0];
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F3940 · get id
  function make3940(env) {
    return H.capture(function fn3940() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[6];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.getCurrentProps;
      r1 = this;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.id;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = r1.nativeID;
      }
      r1 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F3941 · get lastElementChild
  function make3941(env) {
    return H.capture(function fn3941() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[3];
      r4 = r3.getChildNodes;
      r1 = void 0;
      r3 = make19368(r2);
      r2 = this;
      r2 = Reflect.apply(r4, r1, [r2, r3]);
      r3 = r2.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = r2.length;
        r0 = 1;
        r0 = r3 - r0;
        r2 = r2[r0];
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F3942 · get nextElementSibling
  function make3942(env) {
    return H.capture(function fn3942() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_getElementSibling = value4.getElementSibling;
      return get_getElementSibling(this, "next");
    }, env);
  }

  // F3943 · get nodeName
  function make3943(env) {
    return H.capture(function fn3943() {
      "use strict";
      return this.tagName;
    }, env);
  }

  // F3944 · get nodeType
  function make3944(env) {
    return H.capture(function fn3944() {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      return get_default.ELEMENT_NODE;
    }, env);
  }

  // F3945 · get nodeValue
  function make3945(env) {
    return H.capture(function fn3945() {
      "use strict";
      return null;
    }, env);
  }

  // F3946 · set nodeValue
  function make3946(env) {
    return H.capture(function fn3946(arg1) {
      "use strict";
      return void 0;
    }, env);
  }

  // F3947 · get previousElementSibling
  function make3947(env) {
    return H.capture(function fn3947() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_getElementSibling = value4.getElementSibling;
      return get_getElementSibling(this, "previous");
    }, env);
  }

  // F3948 · get scrollHeight
  function make3948(env) {
    return H.capture(function fn3948() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[4];
      r3 = r2.default;
      r2 = r3.getScrollSize;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r2[1];
      return r2;
    }, env);
  }

  // F3949 · get scrollLeft
  function make3949(env) {
    return H.capture(function fn3949() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[4];
      r3 = r2.default;
      r2 = r3.getScrollPosition;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r2[0];
      return r2;
    }, env);
  }

  // F3950 · get scrollTop
  function make3950(env) {
    return H.capture(function fn3950() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[4];
      r3 = r2.default;
      r2 = r3.getScrollPosition;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r2[1];
      return r2;
    }, env);
  }

  // F3951 · get scrollWidth
  function make3951(env) {
    return H.capture(function fn3951() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r0 = 0;
        return r0;
      }
      r2 = r2[4];
      r3 = r2.default;
      r2 = r3.getScrollSize;
      r2 = Reflect.apply(r2, r3, [r4]);
      r2 = r2[0];
      return r2;
    }, env);
  }

  // F3952 · get tagName
  function make3952(env) {
    return H.capture(function fn3952() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[6];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.getNativeElementReference;
      r2 = this;
      r3 = Reflect.apply(r3, r0, [r2]);
      r0 = null;
      if (!(!(r3 == r0))) {
        r2 = "";
        return r2;
      }
      r1 = r1[4];
      r2 = r1.default;
      r1 = r2.getTagName;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F3953 · get textContent
  function make3953(env) {
    return H.capture(function fn3953() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[6];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.getNativeElementReference;
      r2 = this;
      r3 = Reflect.apply(r3, r0, [r2]);
      r0 = null;
      if (!(!(r3 == r0))) {
        r2 = "";
        return r2;
      }
      r1 = r1[4];
      r2 = r1.default;
      r1 = r2.getTextContent;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F3954 · getBoundingClientRect
  function make3954(env) {
    return H.capture(function getBoundingClientRect() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r3 = r4[0];
      r2 = r4[1];
      r2 = r2[6];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.getNativeElementReference;
      r2 = this;
      r6 = Reflect.apply(r3, r1, [r2]);
      r1 = null;
      if (!(!(r6 == r1))) {
        r2 = r4[2];
        r2 = r2.default;
        r3 = void 0;
        r13 = r3;
        r12 = 0;
        r11 = 0;
        r10 = 0;
        r9 = 0;
        r2 = Reflect.construct(r2, [r12, r11, r10, r9]);
        r2 = H.isObject(r2) ? r2 : r3;
      } else {
        r3 = r4[4];
        r5 = r3.default;
        r3 = r5.getBoundingClientRect;
        r1 = true;
        r3 = Reflect.apply(r3, r5, [r6, r1]);
        r4 = r4[2];
        r8 = r4.default;
        r12 = r3[0];
        r11 = r3[1];
        r10 = r3[2];
        r9 = r3[3];
        r4 = void 0;
        r13 = r4;
        r3 = Reflect.construct(r8, [r12, r11, r10, r9]);
        r2 = H.isObject(r3) ? r3 : r4;
      }
      return r2;
    }, env);
  }

  // F3955 · hasPointerCapture
  function make3955(env) {
    return H.capture(function hasPointerCapture(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[6];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.getNativeElementReference;
      r2 = this;
      r4 = Reflect.apply(r3, r0, [r2]);
      r0 = null;
      if (!(!(r4 == r0))) {
        r0 = false;
        return r0;
      }
      r3 = arg1;
      r1 = r1[4];
      r2 = r1.default;
      r1 = r2.hasPointerCapture;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      return r1;
    }, env);
  }

  // F3956 · setPointerCapture
  function make3956(env) {
    return H.capture(function setPointerCapture(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r5 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(r5 == r1)) {
        r4 = arg1;
        r2 = r2[4];
        r3 = r2.default;
        r2 = r3.setPointerCapture;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
      }
      return r0;
    }, env);
  }

  // F3957 · releasePointerCapture
  function make3957(env) {
    return H.capture(function releasePointerCapture(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r3 = r3[6];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.getNativeElementReference;
      r3 = this;
      r5 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(r5 == r1)) {
        r4 = arg1;
        r2 = r2[4];
        r3 = r2.default;
        r2 = r3.releasePointerCapture;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
      }
      return r0;
    }, env);
  }

  // F3958 · Element
  function make3958(env) {
    return H.capture(function Element() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'Element': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F19368
  function make19368(env) {
    return H.capture(function fn19368(arg1) {
      const get_nodeType = arg1.nodeType;
      const value = env[3];
      const get_default = value.default;
      const get_ELEMENT_NODE = get_default.ELEMENT_NODE;
      return get_nodeType === get_ELEMENT_NODE;
    }, env);
  }

  return make96(void 0);
};

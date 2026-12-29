// Metro 89 · ReactNativeDocument
module.exports = function(H) {
  // F90
  function make90(env) {
    return H.capture(function module89(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r3.ReactNativeDocument_public = r0;
      r1 = make3889(r2);
      r3.createReactNativeDocument = r1;
      r3.default = r0;
      r1 = r4[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r4[1];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r2[2] = r1;
      r1 = r4[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r4[2];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r2[3] = r1;
      r1 = r4[0];
      r6 = Reflect.apply(r7, r0, [r1]);
      r5 = r6.default;
      r1 = r4[3];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r2[4] = r1;
      r5 = r4[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r4 = r4[4];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[5] = r4;
      r1 = r1.default;
      r1 = H.derived(make3890(r2), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "childElementCount";
      r4 = make3891(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "children";
      r4 = make3892(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "documentElement";
      r4 = make3893(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "firstElementChild";
      r4 = make3894(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "lastElementChild";
      r4 = make3895(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "nodeName";
      r4 = make3896(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "nodeType";
      r4 = make3897(r2);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "nodeValue";
      r4 = make3898(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "textContent";
      r4 = make3899(r0);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "getElementById";
      r4 = make3900(r2);
      H.own(r6, r5, r4, false);
      r2[7] = r1;
      r2[6] = r1;
      r3.default = r1;
      r2 = make3901(r0);
      r3.ReactNativeDocument_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F3889 · createReactNativeDocument
  function make3889(env) {
    return H.capture(function createReactNativeDocument(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = env;
      r9 = arg1;
      r6 = r7[0];
      r4 = r7[1];
      r2 = r4[8];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.createReactNativeDocumentInstanceHandle;
      r8 = Reflect.apply(r2, r0, [r9]);
      r5 = r7[6];
      r2 = void 0;
      if (!(typeof r5 === "function")) {
        r13 = "Trying to call a non-function";
        r2 = H.invalid(r13);
      }
      r2 = r7[7];
      r2 = H.proto(r2);
      r3 = void 0;
      r14 = r3;
      r13 = r8;
      r12 = null;
      r2 = Reflect.construct(r2, [r13, r12], r5);
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r2._rootTag = r9;
      r3 = r4[7];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.createReactNativeDocumentElementInstanceHandle;
      r5 = Reflect.apply(r3, r0, []);
      r3 = r7[2];
      r3 = r3.default;
      r8 = void 0;
      r14 = r8;
      r13 = r9;
      r11 = r5;
      r10 = r2;
      r3 = Reflect.construct(r3, [r13, r12, r11, r10]);
      r3 = H.isObject(r3) ? r3 : r8;
      r7 = r7[5];
      r8 = r7.default;
      r7 = r8.linkRootNode;
      r8 = Reflect.apply(r7, r8, [r9, r5]);
      r7 = r4[7];
      r7 = Reflect.apply(r6, r0, [r7]);
      r7 = r7.setNativeElementReferenceForReactNativeDocumentElementInstanceHandle;
      r7 = Reflect.apply(r7, r0, [r5, r8]);
      r4 = r4[7];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.setPublicInstanceForReactNativeDocumentElementInstanceHandle;
      r4 = Reflect.apply(r4, r0, [r5, r3]);
      r2._documentElement = r3;
      return r2;
    }, env);
  }

  // F3890 · ReactNativeDocument
  function make3890(env) {
    return H.capture(function ReactNativeDocument(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[7];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg2, null], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4._rootTag = arg1;
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[7];
      const value8 = value5(value7);
      const get_createReactNativeDocumentElementInstanceHa = value8.createReactNativeDocumentElementInstanceHandle;
      const value9 = get_createReactNativeDocumentElementInstanceHa();
      const value10 = env[2];
      const get_default = value10.default;
      const value11 = Reflect.construct(get_default, [arg1, null, value9, value4]);
      const value12 = H.isObject(value11) ? value11 : void 0;
      const value13 = env[5];
      const get_default2 = value13.default;
      const get_linkRootNode = get_default2.linkRootNode;
      const value14 = Reflect.apply(get_linkRootNode, get_default2, [arg1, value9]);
      const value15 = value6[7];
      const value16 = value5(value15);
      const get_setNativeElementReferenceForReactNativeDoc = value16.setNativeElementReferenceForReactNativeDocumentElementInstanceHandle;
      get_setNativeElementReferenceForReactNativeDoc(value9, value14);
      const value17 = value6[7];
      const value18 = value5(value17);
      const get_setPublicInstanceForReactNativeDocumentEle = value18.setPublicInstanceForReactNativeDocumentElementInstanceHandle;
      get_setPublicInstanceForReactNativeDocumentEle(value9, value12);
      value4._documentElement = value12;
      return value4;
    }, env);
  }

  // F3891 · get childElementCount
  function make3891(env) {
    return H.capture(function fn3891() {
      "use strict";
      return 1;
    }, env);
  }

  // F3892 · get children
  function make3892(env) {
    return H.capture(function fn3892() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_createHTMLCollection = value4.createHTMLCollection;
      const get_documentElement = this.documentElement;
      const value5 = [];
      value5[0] = get_documentElement;
      return get_createHTMLCollection(value5);
    }, env);
  }

  // F3893 · get documentElement
  function make3893(env) {
    return H.capture(function fn3893() {
      "use strict";
      return this._documentElement;
    }, env);
  }

  // F3894 · get firstElementChild
  function make3894(env) {
    return H.capture(function fn3894() {
      "use strict";
      return this.documentElement;
    }, env);
  }

  // F3895 · get lastElementChild
  function make3895(env) {
    return H.capture(function fn3895() {
      "use strict";
      return this.documentElement;
    }, env);
  }

  // F3896 · get nodeName
  function make3896(env) {
    return H.capture(function fn3896() {
      "use strict";
      return "#document";
    }, env);
  }

  // F3897 · get nodeType
  function make3897(env) {
    return H.capture(function fn3897() {
      "use strict";
      const value = env[4];
      const get_default = value.default;
      return get_default.DOCUMENT_NODE;
    }, env);
  }

  // F3898 · get nodeValue
  function make3898(env) {
    return H.capture(function fn3898() {
      "use strict";
      return null;
    }, env);
  }

  // F3899 · get textContent
  function make3899(env) {
    return H.capture(function fn3899() {
      "use strict";
      return null;
    }, env);
  }

  // F3900 · getElementById
  function make3900(env) {
    return H.capture(function getElementById(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[5];
      r6 = r3.default;
      r5 = r6.getElementById;
      r3 = this;
      r4 = r3._rootTag;
      r3 = arg1;
      r4 = Reflect.apply(r5, r6, [r4, r3]);
      r1 = null;
      if (!(r4 == r1)) {
        r5 = r2[0];
        r3 = r2[1];
        r3 = r3[6];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.getPublicInstanceFromInstanceHandle;
        r3 = Reflect.apply(r3, r0, [r4]);
        r2 = r2[3];
        r2 = r2.default;
        r0 = r3 instanceof r2;
        r2 = null;
        if (r0) {
          r2 = r3;
        }
        return r2;
      }
      return r1;
    }, env);
  }

  // F3901 · Document
  function make3901(env) {
    return H.capture(function Document() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'Document': Nodes cannot be imperatively created in React Native"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make90(void 0);
};

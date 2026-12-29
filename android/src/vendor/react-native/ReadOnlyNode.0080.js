// Metro 80 · ReadOnlyNode
module.exports = function(H) {
  // F81
  function make81(env) {
    return H.capture(function module80(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r10 = H.scope(env);
      r15 = metroRequire;
      r10[0] = r15;
      r9 = exports;
      r12 = dependencies;
      r10[1] = r12;
      r11 = make3794(r10);
      r10[3] = r11;
      r8 = globalThis;
      r17 = H.globalValue("Object");
      r16 = r17.defineProperty;
      r14 = "__esModule";
      r13 = {value: true};
      r13 = Reflect.apply(r16, r17, [r9, r14, r13]);
      r5 = void 0;
      r9.ReadOnlyNode_public = r5;
      r9.default = r5;
      r9.getChildNodes = r11;
      r11 = r12[0];
      r14 = Reflect.apply(r15, r5, [r11]);
      r13 = r14.default;
      r11 = r12[1];
      r11 = Reflect.apply(r15, r5, [r11]);
      r14 = Reflect.apply(r13, r14, [r11]);
      r11 = r12[2];
      r16 = Reflect.apply(r15, r5, [r11]);
      r13 = r16.default;
      r11 = r12[3];
      r11 = Reflect.apply(r15, r5, [r11]);
      r13 = Reflect.apply(r13, r16, [r11]);
      r11 = r12[2];
      r17 = Reflect.apply(r15, r5, [r11]);
      r16 = r17.default;
      r11 = r12[4];
      r11 = Reflect.apply(r15, r5, [r11]);
      r11 = Reflect.apply(r16, r17, [r11]);
      r10[2] = r11;
      r11 = r14.enableNativeEventTargetEventDispatching;
      r11 = Reflect.apply(r11, r14, []);
      if (!(r11)) {
        r11 = H.globalValue("Object");
      } else {
        r11 = r13.default;
      }
      r10[4] = r5;
      r11 = H.derived(make3795(r10), r11); r13 = r11.prototype;
      r16 = r13;
      r14 = "childNodes";
      r13 = make3796(r10);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "firstChild";
      r13 = make3797(r10);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "isConnected";
      r13 = make3798(r10);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "lastChild";
      r13 = make3799(r10);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "nextSibling";
      r13 = make3800(r10);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "nodeName";
      r13 = make3801(r5);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "nodeType";
      r13 = make3802(r5);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "nodeValue";
      r13 = make3803(r5);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "ownerDocument";
      r13 = make3804(r10);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "parentElement";
      r13 = make3805(r10);
      H.accessors(r16, r14, r13, r5, false);
      r17 = "parentNode";
      r13 = make3806(r10);
      H.accessors(r16, r17, r13, r5, false);
      r14 = "previousSibling";
      r13 = make3807(r10);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "textContent";
      r13 = make3808(r5);
      H.accessors(r16, r14, r13, r5, false);
      r14 = "compareDocumentPosition";
      r13 = make3809(r10);
      H.own(r16, r14, r13, false);
      r14 = "contains";
      r13 = make3810(r10);
      H.own(r16, r14, r13, false);
      r14 = "getRootNode";
      r13 = make3811(r5);
      H.own(r16, r14, r13, false);
      r14 = "hasChildNodes";
      r13 = make3812(r10);
      H.own(r16, r14, r13, false);
      r10[4] = r11;
      r10[5] = r11;
      r2 = 1;
      H.own(r11, "ELEMENT_NODE", r2);
      r3 = 2;
      H.own(r11, "ATTRIBUTE_NODE", r3);
      r0 = 3;
      H.own(r11, "TEXT_NODE", r0);
      r4 = 4;
      H.own(r11, "CDATA_SECTION_NODE", r4);
      r0 = 5;
      H.own(r11, "ENTITY_REFERENCE_NODE", r0);
      r0 = 6;
      H.own(r11, "ENTITY_NODE", r0);
      r0 = 7;
      H.own(r11, "PROCESSING_INSTRUCTION_NODE", r0);
      r0 = 8;
      H.own(r11, "COMMENT_NODE", r0);
      r1 = 9;
      H.own(r11, "DOCUMENT_NODE", r1);
      r1 = 10;
      H.own(r11, "DOCUMENT_TYPE_NODE", r1);
      r1 = 11;
      H.own(r11, "DOCUMENT_FRAGMENT_NODE", r1);
      r1 = 12;
      H.own(r11, "NOTATION_NODE", r1);
      H.own(r11, "DOCUMENT_POSITION_DISCONNECTED", r2);
      H.own(r11, "DOCUMENT_POSITION_PRECEDING", r3);
      H.own(r11, "DOCUMENT_POSITION_FOLLOWING", r4);
      H.own(r11, "DOCUMENT_POSITION_CONTAINS", r0);
      r0 = 16;
      H.own(r11, "DOCUMENT_POSITION_CONTAINED_BY", r0);
      r0 = 32;
      H.own(r11, "DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC", r0);
      r13 = r12[7];
      r13 = Reflect.apply(r15, r5, [r13]);
      r13 = r13.setPlatformObject;
      r13 = Reflect.apply(r13, r5, [r11]);
      r16 = H.globalValue("Object");
      r14 = r16.getOwnPropertyDescriptor;
      r13 = r11.prototype;
      r13 = Reflect.apply(r14, r16, [r13, r17]);
      r6 = null;
      r7 = r13 == r6;
      r14 = void 0;
      if (!(r7)) {
        r14 = r13.get;
      }
      if (!(r14 == r6)) {
        r13 = r11.prototype;
        r12 = r12[8];
        r12 = Reflect.apply(r15, r5, [r12]);
        r12 = r12.EVENT_TARGET_GET_THE_PARENT_KEY;
        r13[r12] = r14;
      }
      r10 = make19363(r10);
      r12 = r11.prototype;
      r10.prototype = r12;
      r13 = H.globalValue("Object");
      r12 = r13.assign;
      r12 = Reflect.apply(r12, r13, [r10, r11]);
      r9.default = r10;
      r10 = make3813(r5);
      r9.ReadOnlyNode_public = r10;
      r9 = r11.prototype;
      r10.prototype = r9;
      r9 = H.globalValue("Object");
      r8 = r9.assign;
      r8 = Reflect.apply(r8, r9, [r10, r11]);
      return r5;
    }, env);
  }

  // F3794 · getChildNodes
  function make3794(env) {
    return H.capture(function getChildNodes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r5 = arg2;
              r4 = void 0;
              r6 = void 0;
              r1 = r7[0];
              r0 = r7[1];
              r0 = r0[5];
              r0 = Reflect.apply(r1, r4, [r0]);
              r1 = r0.getNativeNodeReference;
              r0 = arg1;
              r2 = Reflect.apply(r1, r4, [r0]);
              r3 = null;
              if (r2 == r3) { block = 165; continue; }
              r0 = r7[2];
              r1 = r0.default;
              r0 = r1.getChildNodes;
              r8 = Reflect.apply(r0, r1, [r2]);
              r0 = [];
              r1 = r8;
              r2 = H.begin(r1);
            case 77:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 163; continue; }
              handler = 156;
              r10 = r7[0];
              r8 = r7[1];
              r8 = r8[5];
              r8 = Reflect.apply(r10, r4, [r8]);
              r8 = r8.getPublicInstanceFromInstanceHandle;
              r8 = Reflect.apply(r8, r4, [r9]);
              r6 = r8;
              if (r8 == r3) { block = 154; continue; }
              if (r5 == r3) { block = 141; continue; }
              r8 = r6;
              r8 = Reflect.apply(r5, r4, [r8]);
              if (!r8) { block = 154; continue; }
            case 141:
              handler = 156;
              r9 = r0.push;
              r8 = r6;
              r8 = Reflect.apply(r9, r0, [r8]);
            case 154:
              handler = 156;
              block = 77; continue;
            case 156:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 163:
              handler = -1;
              return r0;
            case 165:
              handler = -1;
              r0 = [];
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

  // F3795 · ReadOnlyNode
  function make3795(env) {
    return H.capture(function ReadOnlyNode(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[5];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = env[0];
      const value6 = env[1];
      const value7 = value6[5];
      const value8 = value5(value7);
      const get_setOwnerDocument = value8.setOwnerDocument;
      get_setOwnerDocument(value4, arg2);
      const value9 = value6[5];
      const value10 = value5(value9);
      const get_setInstanceHandle = value10.setInstanceHandle;
      get_setInstanceHandle(value4, arg1);
      return value4;
    }, env);
  }

  // F3796 · get childNodes
  function make3796(env) {
    return H.capture(function fn3796() {
      "use strict";
      const value = env[3];
      const value2 = value(this);
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[6];
      const value6 = value3(value5);
      const get_createNodeList = value6.createNodeList;
      return get_createNodeList(value2);
    }, env);
  }

  // F3797 · get firstChild
  function make3797(env) {
    return H.capture(function fn3797() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[3];
      r1 = void 0;
      r2 = this;
      r2 = Reflect.apply(r3, r1, [r2]);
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

  // F3798 · get isConnected
  function make3798(env) {
    return H.capture(function fn3798() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.getNativeNodeReference;
      r2 = this;
      r3 = Reflect.apply(r3, r0, [r2]);
      r0 = null;
      if (!(r3 == r0)) {
        r1 = r1[2];
        r2 = r1.default;
        r1 = r2.isConnected;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F3799 · get lastChild
  function make3799(env) {
    return H.capture(function fn3799() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[3];
      r1 = void 0;
      r2 = this;
      r2 = Reflect.apply(r3, r1, [r2]);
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

  // F3800 · get nextSibling
  function make3800(env) {
    return H.capture(function fn3800() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = this;
            r8 = r7.parentNode;
            r5 = null;
            if (r8 == r5) { block = 94; continue; }
            r6 = env;
            r6 = r6[3];
            r2 = void 0;
            r9 = Reflect.apply(r6, r2, [r8]);
            r6 = r9.indexOf;
            r8 = Reflect.apply(r6, r9, [r7]);
            r0 = -1;
            if (r8 === r0) { block = 63; continue; }
            r6 = [];
            r6[0] = r9;
            r6[1] = r8;
            block = 119; continue;
          case 63:
            r8 = globalThis;
            r10 = H.globalValue("TypeError");
            r9 = void 0;
            r11 = "Missing node in parent's child node list";
            r12 = r9;
            r8 = Reflect.construct(r10, [r11]);
            r8 = H.isObject(r8) ? r8 : r9;
            throw r8;
          case 94:
            r8 = [];
            r8[0] = r7;
            r7 = [];
            r7[0] = r8;
            r0 = 0;
            r7[1] = r0;
            r6 = r7;
          case 119:
            r9 = r6;
            r8 = H.begin(r9);
            r6 = r9;
            step = H.next(r8); if (step) { r6 = step.value; } else { r8 = r6 = void 0; };
            r7 = r8;
            r3 = void 0;
            r2 = r7 === r3;
            r7 = void 0;
            if (r2) { block = 149; continue; }
            r7 = r6;
          case 149:
            r6 = void 0;
            if (r2) { block = 179; continue; }
            step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
            r10 = r8;
            r4 = r10 === r3;
            r6 = void 0;
            r2 = r4;
            if (r4) { block = 179; continue; }
            r6 = r9;
            r2 = r4;
          case 179:
            if (r2) { block = 185; continue; }
            H.close(r8, false);
          case 185:
            r8 = r7.length;
            r0 = 1;
            r1 = r8 - r0;
            if (r6 === r1) { block = 211; continue; }
            r6 = r6 + r0;
            r6 = r7[r6];
            return r6;
          case 211:
            return r5;
        }
      }
    }, env);
  }

  // F3801 · get nodeName
  function make3801(env) {
    return H.capture(function fn3801() {
      "use strict";
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["`nodeName` is abstract and must be implemented in a subclass of `ReadOnlyNode`"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F3802 · get nodeType
  function make3802(env) {
    return H.capture(function fn3802() {
      "use strict";
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["`nodeType` is abstract and must be implemented in a subclass of `ReadOnlyNode`"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F3803 · get nodeValue
  function make3803(env) {
    return H.capture(function fn3803() {
      "use strict";
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["`nodeValue` is abstract and must be implemented in a subclass of `ReadOnlyNode`"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F3804 · get ownerDocument
  function make3804(env) {
    return H.capture(function fn3804() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_getOwnerDocument = value4.getOwnerDocument;
      return get_getOwnerDocument(this);
    }, env);
  }

  // F3805 · get parentElement
  function make3805(env) {
    return H.capture(function fn3805() {
      "use strict";
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r1 = r1.parentNode;
            r0 = null;
            if (r1 == r0) { block = 38; continue; }
            r2 = env;
            r3 = r1.nodeType;
            r2 = r2[4];
            r2 = r2.ELEMENT_NODE;
            if (r3 === r2) { block = 40; continue; }
          case 38:
            return r0;
          case 40:
            return r1;
        }
      }
    }, env);
  }

  // F3806 · get parentNode
  function make3806(env) {
    return H.capture(function fn3806() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r5 = r2[5];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.getNativeNodeReference;
      r5 = this;
      r6 = Reflect.apply(r6, r0, [r5]);
      r1 = null;
      if (!(r6 == r1)) {
        r3 = r3[2];
        r5 = r3.default;
        r3 = r5.getParentNode;
        r3 = Reflect.apply(r3, r5, [r6]);
        if (!(r3 == r1)) {
          r2 = r2[5];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.getPublicInstanceFromInstanceHandle;
          r2 = Reflect.apply(r2, r0, [r3]);
          if (!(!(r2 == r1))) {
            r2 = null;
          }
          return r2;
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F3807 · get previousSibling
  function make3807(env) {
    return H.capture(function fn3807() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r7 = r6.parentNode;
            r4 = null;
            if (r7 == r4) { block = 94; continue; }
            r5 = env;
            r5 = r5[3];
            r1 = void 0;
            r8 = Reflect.apply(r5, r1, [r7]);
            r5 = r8.indexOf;
            r7 = Reflect.apply(r5, r8, [r6]);
            r0 = -1;
            if (r7 === r0) { block = 63; continue; }
            r5 = [];
            r5[0] = r8;
            r5[1] = r7;
            block = 119; continue;
          case 63:
            r7 = globalThis;
            r9 = H.globalValue("TypeError");
            r8 = void 0;
            r10 = "Missing node in parent's child node list";
            r11 = r8;
            r7 = Reflect.construct(r9, [r10]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 94:
            r7 = [];
            r7[0] = r6;
            r6 = [];
            r6[0] = r7;
            r0 = 0;
            r6[1] = r0;
            r5 = r6;
          case 119:
            r8 = r5;
            r7 = H.begin(r8);
            r5 = r8;
            step = H.next(r7); if (step) { r6 = step.value; } else { r7 = r6 = void 0; };
            r5 = r7;
            r2 = void 0;
            r1 = r5 === r2;
            r5 = void 0;
            if (r1) { block = 149; continue; }
            r5 = r6;
          case 149:
            r6 = void 0;
            if (r1) { block = 179; continue; }
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r9 = r7;
            r3 = r9 === r2;
            r6 = void 0;
            r1 = r3;
            if (r3) { block = 179; continue; }
            r6 = r8;
            r1 = r3;
          case 179:
            if (r1) { block = 185; continue; }
            H.close(r7, false);
          case 185:
            r0 = 0;
            if (r6 === r0) { block = 204; continue; }
            r0 = 1;
            r0 = r6 - r0;
            r5 = r5[r0];
            return r5;
          case 204:
            return r4;
        }
      }
    }, env);
  }

  // F3808 · get textContent
  function make3808(env) {
    return H.capture(function fn3808() {
      "use strict";
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["`textContent` is abstract and must be implemented in a subclass of `ReadOnlyNode`"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F3809 · compareDocumentPosition
  function make3809(env) {
    return H.capture(function compareDocumentPosition(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = this;
      r4 = arg1;
      if (!(r4 === r7)) {
        r2 = env;
        r5 = r2[0];
        r3 = r2[1];
        r6 = r3[5];
        r1 = void 0;
        r6 = Reflect.apply(r5, r1, [r6]);
        r6 = r6.getNativeNodeReference;
        r6 = Reflect.apply(r6, r1, [r7]);
        r3 = r3[5];
        r3 = Reflect.apply(r5, r1, [r3]);
        r3 = r3.getNativeNodeReference;
        r5 = Reflect.apply(r3, r1, [r4]);
        r1 = null;
        if (!(r6 == r1)) {
          if (!(r5 == r1)) {
            r3 = r2[2];
            r4 = r3.default;
            r3 = r4.compareDocumentPosition;
            r3 = Reflect.apply(r3, r4, [r6, r5]);
            return r3;
          }
        }
        r2 = r2[4];
        r2 = r2.DOCUMENT_POSITION_DISCONNECTED;
        return r2;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F3810 · contains
  function make3810(env) {
    return H.capture(function contains(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = this;
      r4 = arg1;
      if (!(r4 === r5)) {
        r2 = env;
        r3 = r5.compareDocumentPosition;
        r3 = Reflect.apply(r3, r5, [r4]);
        r2 = r2[4];
        r2 = r2.DOCUMENT_POSITION_CONTAINED_BY;
        r2 = r3 & r2;
        r0 = 0;
        r1 = r2 !== r0;
        return r1;
      }
      r1 = true;
      return r1;
    }, env);
  }

  // F3811 · getRootNode
  function make3811(env) {
    return H.capture(function getRootNode() {
      "use strict";
      var r0, r1, r2;
      r2 = this;
      r1 = r2.isConnected;
      if (!(r1)) {
        return r2;
      }
      r1 = r2.ownerDocument;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F3812 · hasChildNodes
  function make3812(env) {
    return H.capture(function hasChildNodes() {
      "use strict";
      const value = env[3];
      const value2 = value(this);
      const get_length = value2.length;
      return get_length > 0;
    }, env);
  }

  // F3813 · Node
  function make3813(env) {
    return H.capture(function Node() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'Node': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F19363 · ReadOnlyNode
  function make19363(env) {
    return H.capture(function ReadOnlyNode(arg1, arg2) {
      const value = H.thisArg(this);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[5];
      const value5 = value2(value4);
      const get_setOwnerDocument = value5.setOwnerDocument;
      get_setOwnerDocument(value, arg2);
      const value6 = value3[5];
      const value7 = value2(value6);
      const get_setInstanceHandle = value7.setInstanceHandle;
      get_setInstanceHandle(value, arg1);
      return void 0;
    }, env);
  }

  return make81(void 0);
};

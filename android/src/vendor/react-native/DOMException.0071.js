// Metro 71 · DOMException
module.exports = function(H) {
  // F72
  function make72(env) {
    return H.capture(function module71(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = H.scope(env);
            r3 = exports;
            r9 = globalThis;
            r8 = H.globalValue("Object");
            r7 = r8.defineProperty;
            r5 = "__esModule";
            r4 = {value: true};
            r4 = Reflect.apply(r7, r8, [r3, r5, r4]);
            r2 = void 0;
            r3.default = r2;
            r4 = {IndexSizeError: 1, HierarchyRequestError: 3, WrongDocumentError: 4, InvalidCharacterError: 5, NoModificationAllowedError: 7, NotFoundError: 8, NotSupportedError: 9, InUseAttributeError: 10, InvalidStateError: 11, SyntaxError: 12, InvalidModificationError: 13, NamespaceError: 14, InvalidAccessError: 15, TypeMismatchError: 17, SecurityError: 18, NetworkError: 19, AbortError: 20, URLMismatchError: 21, QuotaExceededError: 22, TimeoutError: 23, InvalidNodeTypeError: 24, DataCloneError: 25};
            r6[0] = r4;
            r8 = {INDEX_SIZE_ERR: 1, DOMSTRING_SIZE_ERR: 2, HIERARCHY_REQUEST_ERR: 3, WRONG_DOCUMENT_ERR: 4, INVALID_CHARACTER_ERR: 5, NO_DATA_ALLOWED_ERR: 6, NO_MODIFICATION_ALLOWED_ERR: 7, NOT_FOUND_ERR: 8, NOT_SUPPORTED_ERR: 9, INUSE_ATTRIBUTE_ERR: 10, INVALID_STATE_ERR: 11, SYNTAX_ERR: 12, INVALID_MODIFICATION_ERR: 13, NAMESPACE_ERR: 14, INVALID_ACCESS_ERR: 15, VALIDATION_ERR: 16, TYPE_MISMATCH_ERR: 17, SECURITY_ERR: 18, NETWORK_ERR: 19, ABORT_ERR: 20, URL_MISMATCH_ERR: 21, QUOTA_EXCEEDED_ERR: 22, TIMEOUT_ERR: 23, INVALID_NODE_TYPE_ERR: 24, DATA_CLONE_ERR: 25};
            r5 = H.globalValue("Error");
            r4 = Symbol("#name");
            r6[2] = r4;
            r4 = Symbol("#code");
            r6[3] = r4;
            r5 = H.derived(make3721(r6), r5); r4 = r5.prototype;
            r10 = r4;
            r7 = "name";
            r4 = make3722(r6);
            H.accessors(r10, r7, r4, r2, false);
            r7 = "code";
            r4 = make3723(r6);
            H.accessors(r10, r7, r4, r2, false);
            r6[4] = r5;
            r6[1] = r5;
            r3.default = r5;
            r4 = r8;
            r7 = H.keys(r4); r0 = 0; r1 = r7 && r7.length;
            if (r7 === void 0) { block = 246; continue; }
          case 163:
            r3 = r7[r0++];
            if (r3 === void 0) { block = 246; continue; }
            r14 = r3;
            r12 = H.globalValue("Object");
            r11 = r12.defineProperty;
            r10 = {enumerable: true, value: null};
            r13 = r8[r14];
            r10.value = r13;
            r10 = Reflect.apply(r11, r12, [r5, r14, r10]);
            r13 = H.globalValue("Object");
            r12 = r13.defineProperty;
            r11 = r5.prototype;
            r10 = {enumerable: true, value: null};
            r15 = r8[r14];
            r10.value = r15;
            r10 = Reflect.apply(r12, r13, [r11, r14, r10]);
            block = 163; continue;
          case 246:
            r4 = metroRequire;
            r3 = dependencies;
            r3 = r3[0];
            r3 = Reflect.apply(r4, r2, [r3]);
            r4 = r3.setPlatformObject;
            r3 = {clone: null};
            r6 = make3724(r6);
            r3.clone = r6;
            r3 = Reflect.apply(r4, r2, [r5, r3]);
            return r2;
        }
      }
    }, env);
  }

  // F3721 · DOMException
  function make3721(env) {
    return H.capture(function DOMException(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r6 = new.target;
      r2 = r4[4];
      r5 = H.proto(r2);
      r3 = void 0;
      r8 = arg1;
      r9 = r3;
      r2 = Reflect.construct(r5, [r8], r6);
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r5 = r4[2];
      r1 = r5 in r2;
      if (!(r1)) {
        r7 = arg2;
        r1 = void 0;
        H.own(r2, r5, r1, false);
        r3 = r4[3];
        H.own(r2, r3, r1, false);
        if (!(typeof r7 === "undefined")) {
          r6 = globalThis;
          r6 = H.globalValue("String");
          r6 = Reflect.apply(r6, r1, [r7]);
          H.setPrivate(r2, r5, r6);
          r6 = r4[0];
          r4 = r2.name;
          r4 = r6[r4];
          r1 = null;
          if (!(!(r4 == r1))) {
            r4 = 0;
          }
          H.setPrivate(r2, r3, r4);
        } else {
          r4 = "Error";
          H.setPrivate(r2, r5, r4);
          r0 = 0;
          H.setPrivate(r2, r3, r0);
        }
        return r2;
      }
      r8 = "Cannot initialize private field twice.";
      r2 = H.invalid(r8);
    }, env);
  }

  // F3722 · get name
  function make3722(env) {
    return H.capture(function fn3722() {
      "use strict";
      const value = env[2];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3723 · get code
  function make3723(env) {
    return H.capture(function fn3723() {
      "use strict";
      const value = env[3];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3724 · clone
  function make3724(env) {
    return H.capture(function clone(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = arg1;
      r6 = r4[1];
      r5 = r2.message;
      r7 = r2.name;
      r2 = void 0;
      if (!(typeof r6 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r2 = r4[4];
      r2 = H.proto(r2);
      r3 = void 0;
      r9 = r3;
      r8 = r5;
      r2 = Reflect.construct(r2, [r8], r6);
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = H.EMPTY;
      if (r3 !== H.EMPTY) H.invalid('Repeated super call');
      r5 = r4[2];
      r1 = r5 in r2;
      if (!(r1)) {
        r1 = void 0;
        H.own(r2, r5, r1, false);
        r3 = r4[3];
        H.own(r2, r3, r1, false);
        if (!(typeof r7 === "undefined")) {
          r6 = globalThis;
          r6 = H.globalValue("String");
          r6 = Reflect.apply(r6, r1, [r7]);
          H.setPrivate(r2, r5, r6);
          r6 = r4[0];
          r4 = r2.name;
          r4 = r6[r4];
          r1 = null;
          if (!(!(r4 == r1))) {
            r4 = 0;
          }
          H.setPrivate(r2, r3, r4);
        } else {
          r4 = "Error";
          H.setPrivate(r2, r5, r4);
          r0 = 0;
          H.setPrivate(r2, r3, r0);
        }
        return r2;
      }
      r8 = "Cannot initialize private field twice.";
      r2 = H.invalid(r8);
    }, env);
  }

  return make72(void 0);
};

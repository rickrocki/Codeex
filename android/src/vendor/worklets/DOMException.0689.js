// Metro 689 · DOMException
module.exports = function(H) {
  // F690
  function make690(env) {
    return H.capture(function module689(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DOMException = void 0;
      const value2 = {IndexSizeError: 1, HierarchyRequestError: 3, WrongDocumentError: 4, InvalidCharacterError: 5, NoModificationAllowedError: 7, NotFoundError: 8, NotSupportedError: 9, InUseAttributeError: 10, InvalidStateError: 11, SyntaxError: 12, InvalidModificationError: 13, NamespaceError: 14, InvalidAccessError: 15, TypeMismatchError: 17, SecurityError: 18, NetworkError: 19, AbortError: 20, URLMismatchError: 21, QuotaExceededError: 22, TimeoutError: 23, InvalidNodeTypeError: 24, DataCloneError: 25};
      scope[0] = value2;
      scope[1] = void 0;
      const global_Error = H.globalValue("Error");
      const value3 = H.derived(make6411(scope), global_Error);
      scope[1] = value3;
      scope[2] = value3;
      exports.DOMException = value3;
      return void 0;
    }, env);
  }

  // F6411 · DOMException
  function make6411(env) {
    return H.capture(function DOMException() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arguments[0];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = "";
      }
      r4 = arguments[1];
      if (!(!(r4 === r1))) {
        r4 = "Error";
      }
      r3 = env;
      r6 = new.target;
      r2 = r3[2];
      r2 = H.proto(r2);
      r5 = void 0;
      r10 = r5;
      r9 = r7;
      r2 = Reflect.construct(r2, [r9], r6);
      r2 = H.isObject(r2) ? r2 : r5;
      r5 = H.EMPTY;
      if (r5 !== H.EMPTY) H.invalid('Repeated super call');
      r5 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.setPrototypeOf;
      r5 = r3[1];
      r5 = r5.prototype;
      r5 = Reflect.apply(r6, r7, [r2, r5]);
      r2.name = r4;
      r3 = r3[0];
      r3 = r3[r4];
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2.code = r3;
      return r2;
    }, env);
  }

  return make690(void 0);
};

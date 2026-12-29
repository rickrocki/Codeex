// Metro 216 · MutationRecord
module.exports = function(H) {
  // F217
  function make217(env) {
    return H.capture(function module216(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = H.scope(env);
      r4 = metroRequire;
      r3 = exports;
      r2 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r3, r6, r1]);
      r0 = void 0;
      r3.MutationRecord_public = r0;
      r1 = make4506(r5);
      r3.createMutationRecord = r1;
      r3.default = r0;
      r1 = r2[0];
      r7 = Reflect.apply(r4, r0, [r1]);
      r6 = r7.default;
      r1 = r2[1];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r5[0] = r1;
      r1 = make4507(r5); r6 = r1.prototype;
      r8 = r6;
      r7 = "addedNodes";
      r6 = make4508(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "attributeName";
      r6 = make4509(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "nextSibling";
      r6 = make4510(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "oldValue";
      r6 = make4511(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "previousSibling";
      r6 = make4512(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "removedNodes";
      r6 = make4513(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "target";
      r6 = make4514(r0);
      H.accessors(r8, r7, r6, r0, false);
      r7 = "type";
      r6 = make4515(r0);
      H.accessors(r8, r7, r6, r0, false);
      r5[1] = r1;
      r3.default = r1;
      r2 = r2[2];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.setPlatformObject;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = make4516(r0);
      r3.MutationRecord_public = r2;
      r1 = r1.prototype;
      r2.prototype = r1;
      return r0;
    }, env);
  }

  // F4506 · createMutationRecord
  function make4506(env) {
    return H.capture(function createMutationRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[1];
      r3 = void 0;
      if (!(typeof r1 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = arg1;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r4 = r3.target;
      r1._target = r4;
      r5 = r3.addedNodes;
      r2 = r2[0];
      r4 = r2.createNodeList;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r5]);
      r1._addedNodes = r4;
      r3 = r3.removedNodes;
      r2 = r2.createNodeList;
      r2 = Reflect.apply(r2, r0, [r3]);
      r1._removedNodes = r2;
      return r1;
    }, env);
  }

  // F4507 · MutationRecord
  function make4507(env) {
    return H.capture(function MutationRecord(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      const get_target2 = arg1.target;
      value._target = get_target2;
      const get_addedNodes = arg1.addedNodes;
      const value2 = env[0];
      const get_createNodeList = value2.createNodeList;
      const value3 = get_createNodeList(get_addedNodes);
      value._addedNodes = value3;
      const get_removedNodes = arg1.removedNodes;
      const get_createNodeList2 = value2.createNodeList;
      const value4 = get_createNodeList2(get_removedNodes);
      value._removedNodes = value4;
      return value;
    }, env);
  }

  // F4508 · get addedNodes
  function make4508(env) {
    return H.capture(function fn4508() {
      "use strict";
      return this._addedNodes;
    }, env);
  }

  // F4509 · get attributeName
  function make4509(env) {
    return H.capture(function fn4509() {
      "use strict";
      return null;
    }, env);
  }

  // F4510 · get nextSibling
  function make4510(env) {
    return H.capture(function fn4510() {
      "use strict";
      return null;
    }, env);
  }

  // F4511 · get oldValue
  function make4511(env) {
    return H.capture(function fn4511() {
      "use strict";
      return null;
    }, env);
  }

  // F4512 · get previousSibling
  function make4512(env) {
    return H.capture(function fn4512() {
      "use strict";
      return null;
    }, env);
  }

  // F4513 · get removedNodes
  function make4513(env) {
    return H.capture(function fn4513() {
      "use strict";
      return this._removedNodes;
    }, env);
  }

  // F4514 · get target
  function make4514(env) {
    return H.capture(function fn4514() {
      "use strict";
      return this._target;
    }, env);
  }

  // F4515 · get type
  function make4515(env) {
    return H.capture(function fn4515() {
      "use strict";
      return "childList";
    }, env);
  }

  // F4516 · MutationRecord
  function make4516(env) {
    return H.capture(function MutationRecord() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'MutationRecord': Illegal constructor"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make217(void 0);
};

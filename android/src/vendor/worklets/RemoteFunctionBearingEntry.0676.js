// Metro 676 · RemoteFunctionBearingEntry
module.exports = function(H) {
  // F677
  function make677(env) {
    return H.capture(function module676(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r2 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r3, r6, r5]);
      r1 = void 0;
      r3.RemoteFunctionBearingEntry = r1;
      r3.RemoteFunctionBearingEntryKind = r1;
      r3.remoteFunctionBearingFlag = r1;
      r5 = H.globalValue("Symbol");
      r2 = "remote-function-bearing serializable flag";
      r2 = Reflect.apply(r5, r1, [r2]);
      r3.remoteFunctionBearingFlag = r2;
      r2 = {};
      r0 = 0;
      r2.Strong = r0;
      r5 = "Strong";
      r2[r0] = r5;
      r0 = 1;
      r2.WeakRef = r0;
      r5 = "WeakRef";
      r2[r0] = r5;
      r0 = 2;
      r2.Marker = r0;
      r5 = "Marker";
      r2[r0] = r5;
      r3.RemoteFunctionBearingEntryKind = r2;
      r4[2] = r2;
      r4[3] = r1;
      r2 = make6368(r1); r5 = r2.prototype;
      r7 = r5;
      r6 = "forClone";
      r5 = make6369(r4);
      H.own(r2, r6, r5, false);
      r6 = "forRemoteFunction";
      r5 = make6370(r4);
      H.own(r2, r6, r5, false);
      r6 = "deref";
      r5 = make6371(r4);
      H.own(r7, r6, r5, false);
      r4[3] = r2;
      r3.RemoteFunctionBearingEntry = r2;
      return r1;
    }, env);
  }

  // F6368 · RemoteFunctionBearingEntry
  function make6368(env) {
    return H.capture(function RemoteFunctionBearingEntry(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({__serializableRef: false, wrapper: void 0}, get_prototype);
      value.ref = arg1;
      value.kind = arg2;
      return value;
    }, env);
  }

  // F6369 · forClone
  function make6369(env) {
    return H.capture(function forClone(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = arg1;
      r1 = r2[3];
      r4 = arg2;
      if (!(r4)) {
        r5 = r2[0];
        r4 = r2[1];
        r4 = r4[0];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.WorkletsModule;
        r4 = r5.makeWeakSerializableRef;
        r6 = Reflect.apply(r4, r5, [r3]);
        r4 = r2[2];
        r5 = r4.Marker;
        r4 = void 0;
        if (!(typeof r1 === "function")) {
          r7 = "Trying to call a non-function";
          r4 = H.invalid(r7);
        }
        r4 = r1.prototype;
        r4 = Object.setPrototypeOf({__serializableRef: false, wrapper: void 0}, r4);
        r4.ref = r6;
        r4.kind = r5;
        r5 = globalThis;
        r6 = H.globalValue("globalThis");
        r6 = r6.WeakRef;
        if (r6) {
          r5 = H.globalValue("WeakRef");
          r6 = void 0;
          r8 = r6;
          r7 = r3;
          r5 = Reflect.construct(r5, [r7]);
          r5 = H.isObject(r5) ? r5 : r6;
          r4.wrapper = r5;
        }
        return r4;
      }
      r2 = r2[2];
      r2 = r2.Strong;
      r4 = void 0;
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({__serializableRef: false, wrapper: void 0}, r1);
      r1.ref = r3;
      r1.kind = r2;
      return r1;
    }, env);
  }

  // F6370 · forRemoteFunction
  function make6370(env) {
    return H.capture(function forRemoteFunction(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[3];
      r2 = globalThis;
      r4 = H.globalValue("WeakRef");
      r3 = void 0;
      r5 = arg1;
      r6 = r3;
      r2 = Reflect.construct(r4, [r5]);
      r1 = r1[2];
      r1 = r1.WeakRef;
      r4 = void 0;
      if (!(typeof r0 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r2 = H.isObject(r2) ? r2 : r3;
      r0 = r0.prototype;
      r0 = Object.setPrototypeOf({__serializableRef: false, wrapper: void 0}, r0);
      r0.ref = r2;
      r0.kind = r1;
      return r0;
    }, env);
  }

  // F6371 · deref
  function make6371(env) {
    return H.capture(function deref(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = this;
      r3 = env;
      r6 = r5.kind;
      r2 = r3[2];
      r4 = r2.Marker;
      if (!(r6 === r4)) {
        r4 = r5.kind;
        r2 = r2.WeakRef;
        if (!(r4 === r2)) {
          r2 = r5.ref;
          return r2;
        }
        r4 = r5.ref;
        r2 = r4.deref;
        r2 = Reflect.apply(r2, r4, []);
        return r2;
      }
      r6 = r5.wrapper;
      r0 = null;
      r1 = r6 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r4 = r6.deref;
        r2 = Reflect.apply(r4, r6, []);
      }
      if (!(!(r2 === r0))) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r3 = Reflect.apply(r4, r0, [r3]);
        r6 = r3.WorkletsModule;
        r4 = r6.derefWeakSerializableRef;
        r3 = r5.ref;
        r3 = Reflect.apply(r4, r6, [r3]);
        if (!(r3 === r0)) {
          r4 = arg1;
          r4 = Reflect.apply(r4, r0, [r3]);
          r4 = globalThis;
          r6 = H.globalValue("globalThis");
          r6 = r6.WeakRef;
          if (r6) {
            r4 = H.globalValue("WeakRef");
            r6 = void 0;
            r8 = r6;
            r7 = r3;
            r4 = Reflect.construct(r4, [r7]);
            r4 = H.isObject(r4) ? r4 : r6;
            r5.wrapper = r4;
          }
        }
        return r3;
      }
      return r2;
    }, env);
  }

  return make677(void 0);
};

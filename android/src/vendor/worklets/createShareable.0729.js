// Metro 729 · createShareable
module.exports = function(H) {
  // F730
  function make730(env) {
    return H.capture(function module729(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createShareable = make6609(scope);
      return void 0;
    }, env);
  }

  // F6609 · createShareable
  function make6609(env) {
    return H.capture(function createShareable(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = arg3;
      if (!(r3)) {
        r3 = {};
      }
      r2 = env;
      r6 = arg1;
      r11 = arg2;
      r10 = r3.hostDecorator;
      r5 = r3.guestDecorator;
      r3 = r3.initSynchronously;
      r9 = r2[0];
      r2 = r2[1];
      r4 = r2[0];
      r0 = void 0;
      r4 = Reflect.apply(r9, r0, [r4]);
      r8 = r4.WorkletsModule;
      r7 = r8.createShareable;
      r4 = r2[1];
      r4 = Reflect.apply(r9, r0, [r4]);
      r4 = r4.createSerializable;
      r15 = Reflect.apply(r4, r0, [r11]);
      r1 = !r3;
      r3 = r2[1];
      r3 = Reflect.apply(r9, r0, [r3]);
      r3 = r3.createSerializable;
      r13 = Reflect.apply(r3, r0, [r10]);
      r2 = r2[1];
      r2 = Reflect.apply(r9, r0, [r2]);
      r2 = r2.createSerializable;
      r12 = Reflect.apply(r2, r0, [r5]);
      r14 = !r1;
      r17 = r8;
      r16 = r6;
      r4 = Reflect.apply(r7, r17, [r16, r15, r14, r13, r12]);
      r2 = globalThis;
      r3 = H.globalValue("globalThis");
      r2 = r3.__shareableGuestUnpacker;
      r2 = Reflect.apply(r2, r3, [r6, r4, r5]);
      return r2;
    }, env);
  }

  return make730(void 0);
};

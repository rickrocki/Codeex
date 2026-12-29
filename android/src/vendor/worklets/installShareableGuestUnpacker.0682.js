// Metro 682 · installShareableGuestUnpacker
module.exports = function(H) {
  // F683
  function make683(env) {
    return H.capture(function module682(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r4 = exports;
      r5 = dependencies;
      r3[1] = r5;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r4, r6, r5]);
      r1 = void 0;
      r4.installShareableGuestUnpacker = r1;
      r7 = [];
      r5 = {code: H.text[5]};
      r7[0] = r5;
      r5 = r7;
      r6 = H.begin(r5);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r7;
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r3 = make20488(r3);
      r0 = 7949757383011.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.installShareableGuestUnpacker = r3;
      return r1;
    }, env);
  }

  // F20488 · installShareableGuestUnpacker
  function make20488(env) {
    return H.capture(function installShareableGuestUnpacker() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.scope(null);
            r2 = globalThis;
            r4 = H.globalValue("globalThis");
            r4 = r4.__RUNTIME_KIND;
            r0 = 1;
            if (r4 === r0) { block = 110; continue; }
            r4 = H.globalValue("globalThis");
            r4 = r4._WORKLETS_BUNDLE_MODE_ENABLED;
            if (r4) { block = 110; continue; }
            r1 = void 0;
            r4 = make30886(r1);
            r3[4] = r4;
            r4 = make30887(r1);
            r3[2] = r4;
            r4 = H.globalValue("globalThis");
            r4 = r4.__workletsModuleProxy;
            r3[5] = r4;
            r4 = make30888(r3);
            r3[0] = r4;
            r4 = make30889(r3);
            r3[3] = r4;
            r4 = make30890(r1);
            r3[1] = r4;
            block = 234; continue;
          case 110:
            r4 = env;
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[0];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.createSerializable;
            r3[4] = r6;
            r6 = r4[1];
            r6 = Reflect.apply(r5, r1, [r6]);
            r8 = r6.serializableMappingCache;
            r7 = r8.set;
            r6 = r7.bind;
            r6 = Reflect.apply(r6, r7, [r8]);
            r3[2] = r6;
            r6 = r4[2];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.runOnRuntimeSyncWithId;
            r3[0] = r6;
            r6 = r4[2];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.runOnRuntimeAsyncWithId;
            r3[1] = r6;
            r4 = r4[2];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.scheduleOnRuntimeWithId;
            r3[3] = r4;
          case 234:
            r3 = make30885(r3);
            r2 = H.globalValue("globalThis");
            r2.__shareableGuestUnpacker = r3;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F30885 · shareableGuestUnpacker
  function make30885(env) {
    return H.capture(function shareableGuestUnpacker(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = H.scope(env);
      r5 = arg1;
      r4[0] = r5;
      r6 = arg2;
      r2 = false;
      r6.isHost = r2;
      r2 = true;
      r6.__shareableRef = r2;
      r8 = [];
      r5 = {code: "(function pnpm_shareableGuestUnpackerNativeTs3(){let[shareableGuest]=this.__closure;return shareableGuest.value;})"};
      r8[0] = r5;
      r8[1] = r6;
      r7 = H.scope(null);
      r2 = void 0;
      r7[0] = r2;
      r9 = r8;
      r5 = H.begin(r9);
      r8 = r9;
      step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
      r8 = r5;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r11 = r5;
        r3 = r11 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r7[0] = r10;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = {code: "(function pnpm_shareableGuestUnpackerNativeTs4(value){let[shareableGuest]=this.__closure;shareableGuest.value=value;})"};
      r7 = make38123(r7);
      r9 = [];
      r9[0] = r10;
      r7.__closure = r9;
      r0 = 4795156542616.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r4[1] = r7;
      r8 = [];
      r8[0] = r5;
      r8[1] = r6;
      r7 = H.scope(null);
      r7[0] = r2;
      r9 = r8;
      r5 = H.begin(r9);
      r8 = r9;
      step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
      r8 = r5;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r11 = r5;
        r3 = r11 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r7[0] = r10;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = {code: "(function pnpm_shareableGuestUnpackerNativeTs5(setter){let[shareableGuest]=this.__closure;const currentValue=shareableGuest.value;const newValue=setter(currentValue);shareableGuest.value=newValue;})"};
      r7 = make38124(r7);
      r9 = [];
      r9[0] = r10;
      r7.__closure = r9;
      r0 = 10449033465416.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r4[2] = r7;
      r8 = [];
      r8[0] = r5;
      r8[1] = r6;
      r7 = H.scope(null);
      r7[0] = r2;
      r9 = r8;
      r5 = H.begin(r9);
      r8 = r9;
      step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
      r8 = r5;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
        r11 = r5;
        r3 = r11 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r7[0] = r10;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg3;
      r7 = make38125(r7);
      r9 = [];
      r9[0] = r10;
      r7.__closure = r9;
      r0 = 3865167524186.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r4[3] = r7;
      r7 = make36059(r4);
      r6.getAsync = r7;
      r7 = make36060(r4);
      r6.getSync = r7;
      r7 = make36061(r4);
      r6.setAsync = r7;
      r4 = make36062(r4);
      r6.setSync = r4;
      r4 = r6;
      if (r5) {
        r4 = Reflect.apply(r5, r2, [r6]);
      }
      r5 = env;
      r5 = r5[2];
      r5 = Reflect.apply(r5, r2, [r4, r6]);
      return r4;
    }, env);
  }

  // F30886 · serializer
  function make30886(env) {
    return H.capture(function serializer(arg1) {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___serializer = global_globalThis.__serializer;
      return Reflect.apply(get___serializer, global_globalThis, [arg1]);
    }, env);
  }

  // F30887 · memoize
  function make30887(env) {
    return H.capture(function memoize() {
      "use strict";
      return void 0;
    }, env);
  }

  // F30888 · runOnRuntimeSyncFromId
  function make30888(env) {
    return H.capture(function runOnRuntimeSyncFromId(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r4 = env;
      r14 = 2;
      r5 = H.rest(arguments, r14);
      r6 = r4[4];
      r8 = [];
      r7 = {code: "(function pnpm_shareableGuestUnpackerNativeTs1(){let[worklet,args]=this.__closure;return globalThis.__serializer(worklet(...args));})"};
      r8[0] = r7;
      r7 = arg2;
      r8[1] = r7;
      r8[2] = r5;
      r5 = H.scope(null);
      r2 = void 0;
      r5[0] = r2;
      r5[1] = r2;
      r9 = r8;
      r7 = H.begin(r9);
      r8 = r9;
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r8 = r7;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r11 = void 0;
      if (!(r1)) {
        r10 = r9;
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r5[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r5[1] = r10;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = arg1;
      r5 = make38126(r5);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r5.__closure = r9;
      r0 = 16626739516666.0;
      r5.__workletHash = r0;
      r5.__initData = r8;
      r6 = Reflect.apply(r6, r2, [r5]);
      r5 = r4[5];
      r4 = r5.runOnRuntimeSyncWithId;
      r4 = Reflect.apply(r4, r5, [r7, r6]);
      return r4;
    }, env);
  }

  // F30889 · scheduleOnRuntimeFromId
  function make30889(env) {
    return H.capture(function scheduleOnRuntimeFromId(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r5 = env;
      r15 = 2;
      r4 = H.rest(arguments, r15);
      r7 = r5[5];
      r6 = r7.scheduleOnRuntimeWithId;
      r8 = r5[4];
      r9 = [];
      r5 = {code: "(function pnpm_shareableGuestUnpackerNativeTs2(){let[worklet,args]=this.__closure;return globalThis.__serializer(worklet(...args));})"};
      r9[0] = r5;
      r5 = arg2;
      r9[1] = r5;
      r9[2] = r4;
      r4 = H.scope(null);
      r2 = void 0;
      r4[0] = r2;
      r4[1] = r2;
      r10 = r9;
      r5 = H.begin(r10);
      r9 = r10;
      step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
      r9 = r5;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r12 = void 0;
      if (!(r1)) {
        r11 = r10;
        step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
        r13 = r5;
        r3 = r13 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
        r13 = r5;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[1] = r11;
      if (!(r1)) {
        H.close(r5, false);
      }
      r5 = arg1;
      r4 = make38127(r4);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r4.__closure = r10;
      r0 = 9536390984793.0;
      r4.__workletHash = r0;
      r4.__initData = r9;
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      return r2;
    }, env);
  }

  // F30890 · runOnRuntimeAsyncFromId
  function make30890(env) {
    return H.capture(function runOnRuntimeAsyncFromId() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Worklets] `Shareable.getAsync` can only be called on the RN Runtime."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F36059
  function make36059(env) {
    return H.capture(function fn36059() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const value3 = env[1];
      return value(value2, value3);
    }, env);
  }

  // F36060
  function make36060(env) {
    return H.capture(function fn36060() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = env[1];
      return value(value2, value3);
    }, env);
  }

  // F36061
  function make36061(env) {
    return H.capture(function fn36061(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      if (!(typeof r4 === "function")) {
        r2 = env.p;
        r5 = r2[3];
        r3 = r1[0];
        r2 = r1[2];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r3, r2, r4]);
      } else {
        r2 = env.p;
        r3 = r2[3];
        r2 = r1[0];
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36062
  function make36062(env) {
    return H.capture(function fn36062(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      if (!(typeof r4 === "function")) {
        r2 = env.p;
        r5 = r2[0];
        r3 = r1[0];
        r2 = r1[2];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r3, r2, r4]);
      } else {
        r2 = env.p;
        r3 = r2[0];
        r2 = r1[0];
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38123 · pnpm_shareableGuestUnpackerNativeTs3
  function make38123(env) {
    return H.capture(function pnpm_shareableGuestUnpackerNativeTs3() {
      "use strict";
      const value = env[0];
      return value.value;
    }, env);
  }

  // F38124 · pnpm_shareableGuestUnpackerNativeTs4
  function make38124(env) {
    return H.capture(function pnpm_shareableGuestUnpackerNativeTs4(arg1) {
      "use strict";
      const value = env[0];
      value.value = arg1;
      return void 0;
    }, env);
  }

  // F38125 · pnpm_shareableGuestUnpackerNativeTs5
  function make38125(env) {
    return H.capture(function pnpm_shareableGuestUnpackerNativeTs5(arg1) {
      "use strict";
      const value = env[0];
      const get_value = value.value;
      const value2 = arg1(get_value);
      value.value = value2;
      return void 0;
    }, env);
  }

  // F38126 · pnpm_shareableGuestUnpackerNativeTs1
  function make38126(env) {
    return H.capture(function pnpm_shareableGuestUnpackerNativeTs1() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___serializer = global_globalThis.__serializer;
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      const value4 = Reflect.apply(value, void 0, value3);
      return Reflect.apply(get___serializer, global_globalThis, [value4]);
    }, env);
  }

  // F38127 · pnpm_shareableGuestUnpackerNativeTs2
  function make38127(env) {
    return H.capture(function pnpm_shareableGuestUnpackerNativeTs2() {
      "use strict";
      const global_globalThis = H.globalValue("globalThis");
      const get___serializer = global_globalThis.__serializer;
      const value = env[0];
      const value2 = env[1];
      const value3 = [];
      H.append(value3, value2, 0);
      const value4 = Reflect.apply(value, void 0, value3);
      return Reflect.apply(get___serializer, global_globalThis, [value4]);
    }, env);
  }

  return make683(void 0);
};

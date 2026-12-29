// Metro 628 · makeMutable
module.exports = function(H) {
  // F629
  function make629(env) {
    return H.capture(function module628(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r8 = exports;
      r4 = dependencies;
      r5[1] = r4;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r8, r9, r6]);
      r6 = make6131(r5);
      r8.makeMutable = r6;
      r6 = [];
      r8 = {code: H.text[3]};
      r6[0] = r8;
      r8 = r4[0];
      r2 = void 0;
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.checkInvalidReadDuringRender;
      r6[1] = r8;
      r8 = r4[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.runOnUISync;
      r6[2] = r8;
      r8 = {code: "(function pnpm_mutablesNativeTs1(sv){sv.setDirtyFlag(false);return sv.value;})"};
      r6[3] = r8;
      r8 = r4[0];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.checkInvalidWriteDuringRender;
      r6[4] = r8;
      r4 = r4[1];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.scheduleOnUI;
      r6[5] = r4;
      r4 = {code: "(function pnpm_mutablesNativeTs2(){let[mutable,newValue]=this.__closure;mutable.value=newValue;})"};
      r6[6] = r4;
      r4 = {code: "(function pnpm_mutablesNativeTs3(){let[mutable,modifier,forceUpdate]=this.__closure;mutable.modify(modifier,forceUpdate);})"};
      r6[7] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r4[5] = r2;
      r4[6] = r2;
      r15 = r6;
      r7 = H.begin(r15);
      r6 = r15;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r14 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r15;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r15 = step.value; } else { r7 = r15 = void 0; };
        r16 = r7;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r15;
          r1 = r3;
        }
      }
      r4[6] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20293(r4);
      r7 = [];
      r7[0] = r14;
      r7[1] = r13;
      r7[2] = r12;
      r7[3] = r11;
      r7[4] = r10;
      r7[5] = r9;
      r7[6] = r8;
      r4.__closure = r7;
      r0 = 14226491221099.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[2] = r4;
      r4 = {code: "(function pnpm_mutablesNativeTs5(shareableHost){let[mutableHostDecorator,dirtyFlag]=this.__closure;return mutableHostDecorator(shareableHost,dirtyFlag);})"};
      r5[3] = r4;
      r4 = {code: "(function pnpm_mutablesNativeTs6(shareableGuest){let[mutableGuestDecorator,initial,dirtyFlag]=this.__closure;return mutableGuestDecorator(initial,shareableGuest,dirtyFlag);})"};
      r5[4] = r4;
      return r2;
    }, env);
  }

  // F6131 · makeMutable
  function make6131(env) {
    return H.capture(function makeMutable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r10 = env;
      r5 = r10[0];
      r4 = r10[1];
      r6 = r4[1];
      r2 = void 0;
      r6 = Reflect.apply(r5, r2, [r6]);
      r7 = r6.createSynchronizable;
      r1 = false;
      r6 = {fixedType: true};
      r8 = Reflect.apply(r7, r2, [r1, r6]);
      r6 = r4[1];
      r6 = Reflect.apply(r5, r2, [r6]);
      r7 = r6.createShareable;
      r6 = r4[1];
      r6 = Reflect.apply(r5, r2, [r6]);
      r6 = r6.UIRuntimeId;
      r9 = r10[3];
      r11 = [];
      r11[0] = r9;
      r4 = r4[0];
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.mutableHostDecorator;
      r11[1] = r4;
      r11[2] = r8;
      r9 = H.scope(null);
      r9[0] = r2;
      r9[1] = r2;
      r5 = r11;
      r4 = H.begin(r5);
      r11 = r5;
      step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
      r11 = r4;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r12;
      }
      r14 = void 0;
      if (!(r1)) {
        r12 = r5;
        step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
        r13 = r4;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r9[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r12 = r4;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r5;
          r1 = r3;
        }
      }
      r9[1] = r13;
      if (!(r1)) {
        H.close(r4, false);
      }
      r5 = arg1;
      r4 = {hostDecorator: null, guestDecorator: null};
      r9 = make30824(r9);
      r12 = [];
      r12[0] = r14;
      r12[1] = r13;
      r9.__closure = r12;
      r0 = 14979779596845.0;
      r9.__workletHash = r0;
      r9.__initData = r11;
      r4.hostDecorator = r9;
      r11 = r10[4];
      r9 = [];
      r9[0] = r11;
      r10 = r10[2];
      r9[1] = r10;
      r9[2] = r5;
      r9[3] = r8;
      r8 = H.scope(null);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r14 = r9;
      r10 = H.begin(r14);
      r9 = r14;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r13 = void 0;
      if (!(r1)) {
        r11 = r14;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r8[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r14;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r8[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r14;
          r1 = r3;
        }
      }
      r8[2] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r8 = make30825(r8);
      r10 = [];
      r10[0] = r13;
      r10[1] = r12;
      r10[2] = r11;
      r8.__closure = r10;
      r0 = 14931621768142.0;
      r8.__workletHash = r0;
      r8.__initData = r9;
      r4.guestDecorator = r8;
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F20293 · mutableGuestDecorator
  function make20293(env) {
    return H.capture(function mutableGuestDecorator(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[1] = arg3;
      scope[2] = arg1;
      const global_Object = H.globalValue("Object");
      const get_defineProperties = global_Object.defineProperties;
      const value = {value: null, get: null, set: null, _value: null, modify: null, addListener: null, removeListener: null, setDirtyFlag: null, _isReanimatedSharedValue: null};
      const value2 = {get: null, set: null, enumerable: true, configurable: true};
      value2.get = make30826(scope);
      value2.set = make30827(scope);
      value.value = value2;
      const value3 = {value: null, configurable: false, enumerable: false};
      value3.value = make30828(scope);
      value.get = value3;
      const value4 = {value: null, configurable: false, enumerable: false};
      value4.value = make30829(scope);
      value.set = value4;
      const value5 = {get: null, set: null};
      value5.get = make30830(void 0);
      value5.set = make30831(void 0);
      value._value = value5;
      const value6 = {value: null, writable: true, enumerable: true, configurable: true};
      value6.value = make30832(scope);
      value.modify = value6;
      const value7 = {value: null, writable: true, enumerable: true, configurable: true};
      value7.value = make30833(void 0);
      value.addListener = value7;
      const value8 = {value: null, writable: true, enumerable: true, configurable: true};
      value8.value = make30834(void 0);
      value.removeListener = value8;
      const value9 = {value: null, writable: true, enumerable: true, configurable: true};
      value9.value = make30835(void 0);
      value.setDirtyFlag = value9;
      const value10 = {value: true, writable: true, enumerable: true, configurable: true};
      value._isReanimatedSharedValue = value10;
      Reflect.apply(get_defineProperties, global_Object, [arg2, value]);
      return arg2;
    }, env);
  }

  // F30824 · pnpm_mutablesNativeTs5
  function make30824(env) {
    return H.capture(function pnpm_mutablesNativeTs5(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      return value(arg1, value2);
    }, env);
  }

  // F30825 · pnpm_mutablesNativeTs6
  function make30825(env) {
    return H.capture(function pnpm_mutablesNativeTs6(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      return value(value2, arg1, value3);
    }, env);
  }

  // F30826 · get
  function make30826(env) {
    return H.capture(function get() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = globalThis;
            r4 = H.globalValue("globalThis");
            r4 = r4.__RUNTIME_KIND;
            r0 = 1;
            if (!(r4 === r0)) { block = 144; continue; }
            r4 = env.p;
            r5 = r4[0];
            r1 = void 0;
            r5 = Reflect.apply(r5, r1, []);
            r6 = r3[1];
            r5 = r6.getDirty;
            r5 = Reflect.apply(r5, r6, []);
            if (!r5) { block = 162; continue; }
            r6 = r3[0];
            r5 = r4[1];
            r4 = r4[2];
            r8 = [];
            r8[0] = r4;
            r7 = r8;
            r4 = H.begin(r7);
            step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
            r7 = r4;
            r2 = r7 === r1;
            r7 = void 0;
            if (r2) { block = 99; continue; }
            r7 = r8;
          case 99:
            if (r2) { block = 105; continue; }
            H.close(r4, false);
          case 105:
            r4 = make38830(r1);
            r0 = 4312510271641.0;
            r4.__workletHash = r0;
            r4.__initData = r7;
            r4 = Reflect.apply(r5, r1, [r4, r6]);
            r3[2] = r4;
            block = 162; continue;
          case 144:
            r5 = r3[0];
            r4 = r5.getSync;
            r4 = Reflect.apply(r4, r5, []);
            r3[2] = r4;
          case 162:
            r3 = r3[2];
            return r3;
        }
      }
    }, env);
  }

  // F30827 · set
  function make30827(env) {
    return H.capture(function set(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r7 = env;
      r4 = arg1;
      r5 = globalThis;
      r5 = H.globalValue("globalThis");
      r5 = r5.__RUNTIME_KIND;
      r0 = 1;
      if (!(r5 === r0)) {
        r6 = r7[0];
        r5 = r6.setAsync;
        r5 = Reflect.apply(r5, r6, [r4]);
      } else {
        r6 = env.p;
        r5 = r6[3];
        r2 = void 0;
        r5 = Reflect.apply(r5, r2, []);
        r5 = r6[4];
        r8 = r6[5];
        r6 = [];
        r6[0] = r8;
        r7 = r7[0];
        r6[1] = r7;
        r6[2] = r4;
        r4 = H.scope(null);
        r4[0] = r2;
        r4[1] = r2;
        r10 = r6;
        r7 = H.begin(r10);
        r6 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r6 = r7;
        r1 = r6 === r2;
        r6 = void 0;
        if (!(r1)) {
          r6 = r8;
        }
        r9 = void 0;
        if (!(r1)) {
          r8 = r10;
          step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
          r11 = r7;
          r3 = r11 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r8;
            r1 = r3;
          }
        }
        r4[0] = r9;
        r8 = void 0;
        if (!(r1)) {
          step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
          r11 = r7;
          r3 = r11 === r2;
          r8 = void 0;
          r1 = r3;
          if (!(r3)) {
            r8 = r10;
            r1 = r3;
          }
        }
        r4[1] = r8;
        if (!(r1)) {
          H.close(r7, false);
        }
        r4 = make38121(r4);
        r7 = [];
        r7[0] = r9;
        r7[1] = r8;
        r4.__closure = r7;
        r0 = 2568080646901.0;
        r4.__workletHash = r0;
        r4.__initData = r6;
        r4 = Reflect.apply(r5, r2, [r4]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F30828 · value
  function make30828(env) {
    return H.capture(function value() {
      "use strict";
      const value = env[0];
      return value.value;
    }, env);
  }

  // F30829 · value
  function make30829(env) {
    return H.capture(function value(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            if (!(typeof r2 === "function")) { block = 47; continue; }
            r3 = r2.__isAnimationDefinition;
            if (r3) { block = 47; continue; }
            r4 = r1[0];
            r3 = r4.value;
            r0 = void 0;
            r3 = Reflect.apply(r2, r0, [r3]);
            r4.value = r3;
            block = 57; continue;
          case 47:
            r1 = r1[0];
            r1.value = r2;
          case 57:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F30830 · get
  function make30830(env) {
    return H.capture(function get() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] Reading from `_value` directly is only possible on the UI runtime. Perhaps you wanted to access `value` instead?"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F30831 · set
  function make30831(env) {
    return H.capture(function set(arg1) {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] Setting `_value` directly is only possible on the UI runtime. Perhaps you wanted to assign to `value` instead?"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F30832 · value
  function make30832(env) {
    return H.capture(function value(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r6 = arguments[1];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = true;
      }
      r8 = env;
      r7 = arg1;
      r4 = env.p;
      r5 = r4[4];
      r9 = r4[6];
      r4 = [];
      r4[0] = r9;
      r8 = r8[0];
      r4[1] = r8;
      r4[2] = r7;
      r4[3] = r6;
      r11 = r4;
      r7 = H.begin(r11);
      r4 = r11;
      step = H.next(r7); if (step) { r4 = step.value; } else { r7 = r4 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r4;
      }
      r10 = void 0;
      if (!(r1)) {
        r4 = r11;
        step = H.next(r7); if (step) { r4 = step.value; } else { r7 = r4 = void 0; };
        r8 = r7;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[1] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r4[2] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make38122(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 14356581210899.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F30833 · value
  function make30833(env) {
    return H.capture(function value() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] Adding listeners is only possible on the UI runtime."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F30834 · value
  function make30834(env) {
    return H.capture(function value() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["[Reanimated] Removing listeners is only possible on the UI runtime."]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F30835 · value
  function make30835(env) {
    return H.capture(function value() {
      "use strict";
      return void 0;
    }, env);
  }

  // F38121 · pnpm_mutablesNativeTs2
  function make38121(env) {
    return H.capture(function pnpm_mutablesNativeTs2() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      value.value = value2;
      return void 0;
    }, env);
  }

  // F38122 · pnpm_mutablesNativeTs3
  function make38122(env) {
    return H.capture(function pnpm_mutablesNativeTs3() {
      "use strict";
      const value = env[0];
      const get_modify = value.modify;
      const value2 = env[1];
      const value3 = env[2];
      Reflect.apply(get_modify, value, [value2, value3]);
      return void 0;
    }, env);
  }

  // F38830 · pnpm_mutablesNativeTs1
  function make38830(env) {
    return H.capture(function pnpm_mutablesNativeTs1(arg1) {
      "use strict";
      const get_setDirtyFlag = arg1.setDirtyFlag;
      Reflect.apply(get_setDirtyFlag, arg1, [false]);
      return arg1.value;
    }, env);
  }

  return make629(void 0);
};

// Metro 2390 · chatIdentity
module.exports = function(H) {
  // F2391
  function make2391(env) {
    return H.capture(function module2390(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.chatIdentity = make16535(void 0);
      exports.closeChatBranch = make16537(void 0);
      exports.openChatParents = make16536(scope);
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value2 = [];
      const value3 = Reflect.apply(get_freeze, global_Object2, [value2]);
      scope[0] = value3;
      return void 0;
    }, env);
  }

  // F16535 · chatIdentity
  function make16535(env) {
    return H.capture(function chatIdentity(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = arg1;
      r4 = r0.deviceId;
      if (!(r4)) {
        r4 = "";
      }
      r3 = r0.chatKey;
      if (!(r3)) {
        r3 = r0.sessionId;
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = "|";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  // F16536 · openChatParents
  function make16536(env) {
    return H.capture(function openChatParents(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg3;
            r8 = r2.deviceId;
            if (r8) { block = 15; continue; }
            r8 = "";
          case 15:
            r7 = r2.chatKey;
            if (r7) { block = 29; continue; }
            r7 = r2.sessionId;
          case 29:
            r2 = env;
            r4 = H.scope(null);
            r5 = arg1;
            r3 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r6 = r6.concat;
            r11 = "|";
            r10 = "";
            r8 = Reflect.apply(r6, r10, [r8, r11, r7]);
            r4[0] = r8;
            r6 = r5.findIndex;
            r4 = make27111(r4);
            r4 = Reflect.apply(r6, r5, [r4]);
            r0 = 0;
            if (r4 === r0) { block = 306; continue; }
            if (r4 > r0) { block = 293; continue; }
            r6 = arg2;
            if (!r6) { block = 163; continue; }
            r12 = r6.deviceId;
            if (r12) { block = 124; continue; }
            r12 = r10;
          case 124:
            r9 = r6.chatKey;
            if (r9) { block = 138; continue; }
            r9 = r6.sessionId;
          case 138:
            r7 = H.globalValue("HermesInternal");
            r7 = r7.concat;
            r7 = Reflect.apply(r7, r10, [r12, r11, r9]);
            if (r7 === r8) { block = 291; continue; }
          case 163:
            if (!r6) { block = 262; continue; }
            r12 = arg4;
            if (!r12) { block = 262; continue; }
            r9 = r6.deviceId;
            if (r9) { block = 183; continue; }
            r9 = r10;
          case 183:
            r8 = r6.chatKey;
            if (r8) { block = 197; continue; }
            r8 = r6.sessionId;
          case 197:
            r7 = H.globalValue("HermesInternal");
            r7 = r7.concat;
            r7 = Reflect.apply(r7, r10, [r9, r11, r8]);
            r9 = r12.deviceId;
            if (r9) { block = 226; continue; }
            r9 = r10;
          case 226:
            r8 = r12.chatKey;
            if (r8) { block = 240; continue; }
            r8 = r12.sessionId;
          case 240:
            r3 = H.globalValue("HermesInternal");
            r3 = r3.concat;
            r3 = Reflect.apply(r3, r10, [r9, r11, r8]);
            if (r7 === r3) { block = 268; continue; }
          case 262:
            r3 = r2[0];
            return r3;
          case 268:
            r3 = [];
            r15 = r3;
            r14 = r5;
            r13 = 0;
            r1 = H.append(r15, r14, r13);
            H.own(r3, r1, r6, true);
            return r3;
          case 291:
            return r5;
          case 293:
            r3 = r5.slice;
            r3 = Reflect.apply(r3, r5, [r0, r4]);
            return r3;
          case 306:
            r2 = r2[0];
            return r2;
        }
      }
    }, env);
  }

  // F16537 · closeChatBranch
  function make16537(env) {
    return H.capture(function closeChatBranch(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = arg1;
      r6 = arg2;
      r9 = r5;
      if (r6) {
        r4 = [];
        r12 = 0;
        r14 = r4;
        r13 = r5;
        r0 = H.append(r14, r13, r12);
        H.own(r4, r0, r6, true);
        r9 = r4;
      }
      r7 = arg3;
      if (!(r7)) {
        r4 = r9.length;
        r0 = 1;
        r11 = r4 - r0;
      } else {
        r4 = r9.findIndex;
        r11 = Reflect.apply(r4, r9, [r7]);
      }
      r0 = 0;
      if (!(r11 < r0)) {
        r1 = 1;
        r2 = r11 - r1;
        r7 = r9[r2];
        r3 = null;
        if (!(!(r7 == r3))) {
          r7 = null;
        }
        r4 = {active: null, parents: null};
        r4.active = r7;
        r8 = r9.slice;
        r7 = globalThis;
        r10 = H.globalValue("Math");
        r7 = r10.max;
        r1 = r11 - r1;
        r7 = Reflect.apply(r7, r10, [r0, r1]);
        r7 = Reflect.apply(r8, r9, [r0, r7]);
        r4.parents = r7;
        return r4;
      }
      r4 = {active: null, parents: null};
      r4.active = r6;
      r4.parents = r5;
      return r4;
    }, env);
  }

  // F27111
  function make27111(env) {
    return H.capture(function fn27111(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      r6 = r1.deviceId;
      if (!(r6)) {
        r6 = "";
      }
      r5 = r1.chatKey;
      if (!(r5)) {
        r5 = r1.sessionId;
      }
      r1 = env;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "|";
      r2 = "";
      r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
      r1 = r1[0];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  return make2391(void 0);
};

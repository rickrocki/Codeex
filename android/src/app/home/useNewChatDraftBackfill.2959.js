// Metro 2959 · useNewChatDraftBackfill
module.exports = function(H) {
  // F2960
  function make2960(env) {
    return H.capture(function module2959(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make19008(scope);
      scope[5] = make19009(scope);
      scope[6] = make19010(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useNewChatDraftBackfill = make19007(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = "new";
      return void 0;
    }, env);
  }

  // F19007 · useNewChatDraftBackfill
  function make19007(env) {
    return H.capture(function useNewChatDraftBackfill() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r4 = r8[0];
      r3 = r8[1];
      r3 = r3[1];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.c;
      r0 = 6;
      r5 = Reflect.apply(r3, r1, [r0]);
      r6 = r5[0];
      r3 = globalThis;
      r7 = H.globalValue("Symbol");
      r4 = r7.for;
      r14 = "react.memo_cache_sentinel";
      r4 = Reflect.apply(r4, r7, [r14]);
      if (!(r6 === r4)) {
        r9 = r5[0];
      } else {
        r4 = H.globalValue("Map");
        r6 = void 0;
        r17 = r6;
        r4 = Reflect.construct(r4, []);
        r4 = H.isObject(r4) ? r4 : r6;
        r0 = 0;
        r5[r0] = r4;
        r9 = r4;
      }
      r4 = H.scope(env);
      r6 = r8[2];
      r7 = r6.useRef;
      r7 = Reflect.apply(r7, r1, [r9]);
      r4[0] = r7;
      r6 = r6.useRef;
      r2 = null;
      r6 = Reflect.apply(r6, r1, [r2]);
      r4[1] = r6;
      r7 = r5[1];
      r9 = H.globalValue("Symbol");
      r6 = r9.for;
      r6 = Reflect.apply(r6, r9, [r14]);
      if (!(r7 === r6)) {
        r12 = r5[1];
      } else {
        r6 = make29905(r4);
        r0 = 1;
        r5[r0] = r6;
        r12 = r6;
      }
      r9 = r8[6];
      r7 = r5[2];
      r10 = H.globalValue("Symbol");
      r6 = r10.for;
      r6 = Reflect.apply(r6, r10, [r14]);
      if (!(r7 === r6)) {
        r6 = r5[2];
      } else {
        r7 = make29906(r4);
        r0 = 2;
        r5[r0] = r7;
        r6 = r7;
      }
      r7 = r8[5];
      r8 = r8[4];
      r11 = r5[3];
      r13 = H.globalValue("Symbol");
      r10 = r13.for;
      r10 = Reflect.apply(r10, r13, [r14]);
      if (!(r11 === r10)) {
        r11 = r5[3];
      } else {
        r10 = make29907(r4);
        r0 = 3;
        r5[r0] = r10;
        r11 = r10;
      }
      r13 = r5[4];
      r15 = H.globalValue("Symbol");
      r10 = r15.for;
      r10 = Reflect.apply(r10, r15, [r14]);
      if (!(r13 === r10)) {
        r10 = r5[4];
      } else {
        r4 = make29908(r4);
        r0 = 4;
        r5[r0] = r4;
        r10 = r4;
      }
      r4 = r5[5];
      r13 = H.globalValue("Symbol");
      r3 = r13.for;
      r3 = Reflect.apply(r3, r13, [r14]);
      if (!(r4 === r3)) {
        r3 = r5[5];
      } else {
        r4 = {remember: null, stash: null, seed: null, slotOf: null, fallback: null, fill: null, forget: null};
        r4.remember = r12;
        r4.stash = r11;
        r4.seed = r10;
        r4.slotOf = r9;
        r4.fallback = r8;
        r4.fill = r7;
        r4.forget = r6;
        r0 = 5;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F19008 · _temp3
  function make19008(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = env;
      r8 = arg1;
      r5 = r8.lastIndexOf;
      r10 = ":";
      r7 = Reflect.apply(r5, r8, [r10]);
      r0 = 0;
      r3 = r7 < r0;
      r5 = null;
      if (!(r3)) {
        r9 = r8.slice;
        r1 = 1;
        r6 = r7 + r1;
        r11 = Reflect.apply(r9, r8, [r6]);
        r9 = r11.startsWith;
        r6 = "pending-";
        r6 = Reflect.apply(r9, r11, [r6]);
        r5 = null;
        if (r6) {
          r6 = r8.slice;
          r9 = Reflect.apply(r6, r8, [r0, r7]);
          r8 = r4[3];
          r6 = globalThis;
          r6 = H.globalValue("HermesInternal");
          r7 = r6.concat;
          r6 = "";
          r5 = Reflect.apply(r7, r6, [r9, r10, r8]);
        }
      }
      r2 = void 0;
      if (!(r5)) {
        return r2;
      }
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[2];
      r4 = Reflect.apply(r6, r2, [r4]);
      r4 = r4.getDrafts;
      r4 = Reflect.apply(r4, r2, []);
      r6 = r4[r5];
      r4 = void 0;
      if (r6) {
        r5 = r6.text;
        r4 = void 0;
        if (r5) {
          r5 = {text: null, attachments: null};
          r6 = r6.text;
          r5.text = r6;
          r6 = [];
          r5.attachments = r6;
          r4 = r5;
        }
      }
      return r4;
    }, env);
  }

  // F19009 · _temp2
  function make19009(env) {
    return H.capture(function _temp2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arg2;
      r2 = null;
      if (!(!(r4 == r2))) {
        r6 = env;
        r9 = arg1;
        r5 = r9.lastIndexOf;
        r11 = ":";
        r8 = Reflect.apply(r5, r9, [r11]);
        r0 = 0;
        r3 = r8 < r0;
        r7 = null;
        if (!(r3)) {
          r10 = r9.slice;
          r1 = 1;
          r5 = r8 + r1;
          r12 = Reflect.apply(r10, r9, [r5]);
          r10 = r12.startsWith;
          r5 = "pending-";
          r5 = Reflect.apply(r10, r12, [r5]);
          r7 = null;
          if (r5) {
            r5 = r9.slice;
            r10 = Reflect.apply(r5, r9, [r0, r8]);
            r9 = r6[3];
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r5 = "";
            r7 = Reflect.apply(r8, r5, [r10, r11, r9]);
          }
        }
        r2 = void 0;
        r5 = void 0;
        if (r7) {
          r8 = r6[0];
          r6 = r6[1];
          r6 = r6[2];
          r6 = Reflect.apply(r8, r2, [r6]);
          r6 = r6.getDrafts;
          r6 = Reflect.apply(r6, r2, []);
          r8 = r6[r7];
          r6 = void 0;
          if (r8) {
            r7 = r8.text;
            r6 = void 0;
            if (r7) {
              r7 = {text: null, attachments: null};
              r8 = r8.text;
              r7.text = r8;
              r8 = [];
              r7.attachments = r8;
              r6 = r7;
            }
          }
          r5 = r6;
        }
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F19010 · _temp
  function make19010(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = arg1;
      r4 = r8.lastIndexOf;
      r9 = ":";
      r7 = Reflect.apply(r4, r8, [r9]);
      r0 = 0;
      r3 = r7 < r0;
      r4 = null;
      if (!(r3)) {
        r6 = r8.slice;
        r1 = 1;
        r5 = r7 + r1;
        r10 = Reflect.apply(r6, r8, [r5]);
        r6 = r10.startsWith;
        r5 = "pending-";
        r5 = Reflect.apply(r6, r10, [r5]);
        r4 = null;
        if (r5) {
          r5 = env;
          r6 = r8.slice;
          r8 = Reflect.apply(r6, r8, [r0, r7]);
          r7 = r5[3];
          r5 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r6 = r5.concat;
          r5 = "";
          r4 = Reflect.apply(r6, r5, [r8, r9, r7]);
        }
      }
      return r4;
    }, env);
  }

  // F29905 · t1
  function make29905(env) {
    return H.capture(function t1(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.startsWith;
            r12 = "pending-";
            r4 = Reflect.apply(r4, r5, [r12]);
            if (r4) { block = 26; continue; }
            r2 = void 0;
            return r2;
          case 26:
            r9 = arg2;
            r4 = arg3;
            r6 = r4.text;
            r5 = r6.trim;
            r5 = Reflect.apply(r5, r6, []);
            r5 = r5.length;
            r0 = 0;
            if (r5 > r0) { block = 72; continue; }
            r5 = r4.attachments;
            r5 = r5.length;
            if (!(r5 > r0)) { block = 95; continue; }
          case 72:
            r5 = env;
            r5 = r5[0];
            r6 = r5.current;
            r5 = r6.set;
            r5 = Reflect.apply(r5, r6, [r9, r4]);
          case 95:
            r5 = env.p;
            r6 = r9.lastIndexOf;
            r11 = ":";
            r8 = Reflect.apply(r6, r9, [r11]);
            r3 = r8 < r0;
            r6 = null;
            if (r3) { block = 193; continue; }
            r10 = r9.slice;
            r1 = 1;
            r7 = r8 + r1;
            r10 = Reflect.apply(r10, r9, [r7]);
            r7 = r10.startsWith;
            r7 = Reflect.apply(r7, r10, [r12]);
            r6 = null;
            if (!r7) { block = 193; continue; }
            r7 = r9.slice;
            r10 = Reflect.apply(r7, r9, [r0, r8]);
            r9 = r5[3];
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r8 = r7.concat;
            r7 = "";
            r6 = Reflect.apply(r8, r7, [r10, r11, r9]);
          case 193:
            if (!r6) { block = 232; continue; }
            r7 = r5[0];
            r5 = r5[1];
            r5 = r5[2];
            r2 = void 0;
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.saveDraftText;
            r4 = r4.text;
            r4 = Reflect.apply(r5, r2, [r6, r4]);
          case 232:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F29906 · t2
  function make29906(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = arg1;
      r4 = env;
      r4 = r4[0];
      r5 = r4.current;
      r4 = r5.delete;
      r4 = Reflect.apply(r4, r5, [r8]);
      r4 = env.p;
      r5 = r8.lastIndexOf;
      r10 = ":";
      r7 = Reflect.apply(r5, r8, [r10]);
      r0 = 0;
      r3 = r7 < r0;
      r6 = null;
      if (!(r3)) {
        r9 = r8.slice;
        r1 = 1;
        r5 = r7 + r1;
        r11 = Reflect.apply(r9, r8, [r5]);
        r9 = r11.startsWith;
        r5 = "pending-";
        r5 = Reflect.apply(r9, r11, [r5]);
        r6 = null;
        if (r5) {
          r5 = r8.slice;
          r9 = Reflect.apply(r5, r8, [r0, r7]);
          r8 = r4[3];
          r5 = globalThis;
          r5 = H.globalValue("HermesInternal");
          r7 = r5.concat;
          r5 = "";
          r6 = Reflect.apply(r7, r5, [r9, r10, r8]);
        }
      }
      if (r6) {
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[2];
        r2 = void 0;
        r4 = Reflect.apply(r5, r2, [r4]);
        r5 = r4.saveDraftText;
        r4 = "";
        r4 = Reflect.apply(r5, r2, [r6, r4]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F29907 · t3
  function make29907(env) {
    return H.capture(function t3(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = env;
      r7 = arg1;
      r3 = r4[0];
      r6 = r3.current;
      r5 = r6.get;
      r5 = Reflect.apply(r5, r6, [r7]);
      r6 = r3.current;
      r3 = r6.delete;
      r3 = Reflect.apply(r3, r6, [r7]);
      r1 = void 0;
      if (!(r5)) {
        return r1;
      }
      r3 = arg2;
      r4 = r4[1];
      r0 = null;
      r2 = r3 == r0;
      r11 = void 0;
      if (!(r2)) {
        r11 = r3.deviceId;
      }
      if (!(r11)) {
        r11 = "";
      }
      r2 = r3 == r0;
      r10 = void 0;
      if (!(r2)) {
        r10 = r3.workspaceId;
      }
      if (!(r10)) {
        r10 = "";
      }
      r0 = r3 == r0;
      r9 = void 0;
      if (!(r0)) {
        r9 = r3.cwd;
      }
      if (!(r9)) {
        r9 = "";
      }
      r3 = {intentKey: null, draft: null};
      r6 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r8 = r6.concat;
      r7 = "|";
      r17 = "";
      r16 = r11;
      r15 = r7;
      r14 = r10;
      r13 = r7;
      r12 = r9;
      r6 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      r3.intentKey = r6;
      r3.draft = r5;
      r4.current = r3;
      return r1;
    }, env);
  }

  // F29908 · t4
  function make29908(env) {
    return H.capture(function t4(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[1];
      r1 = r2.current;
      if (r1) {
        r4 = arg2;
        r3 = r1.intentKey;
        if (!(!(r3 === r4))) {
          r3 = arg1;
          r0 = null;
          r2.current = r0;
          r2 = env.p;
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[3];
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.seedNewChatDraft;
          r1 = r1.draft;
          r1 = Reflect.apply(r2, r0, [r3, r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2960(void 0);
};

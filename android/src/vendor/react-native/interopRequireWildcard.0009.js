// Metro 9 · interopRequireWildcard
module.exports = function(H) {
  // F10
  function make10(env) {
    return H.capture(function module9(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = moduleRecord;
      scope[2] = dependencies;
      moduleRecord.exports = make3170(scope);
      const get_exports = moduleRecord.exports;
      get_exports.__esModule = true;
      const get_exports2 = moduleRecord.exports;
      const get_exports3 = moduleRecord.exports;
      get_exports2.default = get_exports3;
      return void 0;
    }, env);
  }

  // F3170 · _interopRequireWildcard
  function make3170(env) {
    return H.capture(function _interopRequireWildcard(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = H.scope(env);
      r1 = globalThis;
      r2 = r1.WeakMap;
      if (!(!(typeof r2 === "function"))) {
        r2 = H.globalValue("WeakMap");
        r3 = void 0;
        r7 = r3;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r3;
        r4[0] = r2;
        r1 = H.globalValue("WeakMap");
        r2 = void 0;
        r7 = r2;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r2;
        r4[1] = r1;
      }
      r1 = env;
      r3 = arg1;
      r2 = arg2;
      r1 = r1[1];
      r4 = make19238(r4);
      r1.exports = r4;
      r4 = r1.exports;
      r0 = true;
      r4.__esModule = r0;
      r4 = r1.exports;
      r1 = r1.exports;
      r4.default = r1;
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r3, r2]);
      return r1;
    }, env);
  }

  // F19238 · _interopRequireWildcard
  function make19238(env) {
    return H.capture(function _interopRequireWildcard(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = arg2;
            if (r5) { block = 23; continue; }
            if (!r6) { block = 23; continue; }
            r3 = r6.__esModule;
            if (!r3) { block = 23; continue; }
            return r6;
          case 23:
            r2 = null;
            r3 = Object.setPrototypeOf({default: null}, r2);
            r3.default = r6;
            if (r2 === r6) { block = 311; continue; }
            r4 = env.p;
            r7 = r4[0];
            r4 = r4[2];
            r4 = r4[0];
            r2 = void 0;
            r7 = Reflect.apply(r7, r2, [r4]);
            r4 = r7.default;
            r7 = Reflect.apply(r4, r7, [r6]);
            r4 = "object";
            if (r4 == r7) { block = 97; continue; }
            if (!(typeof r6 === "function")) { block = 311; continue; }
          case 97:
            r4 = env;
            if (r5) { block = 109; continue; }
            r5 = r4[0];
            block = 113; continue;
          case 109:
            r5 = r4[1];
          case 113:
            if (!r5) { block = 143; continue; }
            r4 = r5.has;
            r4 = Reflect.apply(r4, r5, [r6]);
            if (r4) { block = 299; continue; }
            r4 = r5.set;
            r4 = Reflect.apply(r4, r5, [r6, r3]);
          case 143:
            r9 = r6;
            r7 = globalThis;
            r4 = "default";
            r10 = H.keys(r9); r0 = 0; r1 = r10 && r10.length;
            if (r10 === void 0) { block = 297; continue; }
          case 163:
            r8 = r10[r0++];
            if (r8 === void 0) { block = 297; continue; }
            r13 = r8;
            r11 = r4 !== r13;
            if (!r11) { block = 218; continue; }
            r12 = {};
            r14 = r12.hasOwnProperty;
            r12 = r14.call;
            if (r12 === Function.prototype.call) { block = 210; continue; }
            r12 = Reflect.apply(r12, r14, [r6, r13]);
            block = 215; continue;
          case 210:
            r12 = Reflect.apply(r14, r6, [r13]);
          case 215:
            r11 = r12;
          case 218:
            if (!r11) { block = 163; continue; }
            r11 = H.globalValue("Object");
            r12 = r11.defineProperty;
            r11 = r12;
            if (!r11) { block = 256; continue; }
            r15 = H.globalValue("Object");
            r14 = r15.getOwnPropertyDescriptor;
            r11 = Reflect.apply(r14, r15, [r6, r13]);
          case 256:
            if (!r11) { block = 275; continue; }
            r14 = r11.get;
            if (r14) { block = 285; continue; }
            r14 = r11.set;
            if (r14) { block = 285; continue; }
          case 275:
            r14 = r6[r13];
            r3[r13] = r14;
            block = 163; continue;
          case 285:
            r11 = Reflect.apply(r12, r2, [r3, r13, r11]);
            block = 163; continue;
          case 297:
            return r3;
          case 299:
            r4 = r5.get;
            r4 = Reflect.apply(r4, r5, [r6]);
            return r4;
          case 311:
            return r3;
        }
      }
    }, env);
  }

  return make10(void 0);
};

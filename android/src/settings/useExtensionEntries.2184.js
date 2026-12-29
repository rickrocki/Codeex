// Metro 2184 · useExtensionEntries
module.exports = function(H) {
  // F2185
  function make2185(env) {
    return H.capture(function module2184(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make15380(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useExtensionEntries = make15381(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F15380 · sortEntries
  function make15380(env) {
    return H.capture(function sortEntries(arg1) {
      const get_sort = arg1.sort;
      const value = make25953(env);
      return Reflect.apply(get_sort, arg1, [value]);
    }, env);
  }

  // F15381 · useExtensionEntries
  function make15381(env) {
    return H.capture(function useExtensionEntries() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[4];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 3;
      r10 = Reflect.apply(r5, r2, [r0]);
      r7 = r10[0];
      r6 = globalThis;
      r8 = H.globalValue("Symbol");
      r5 = r8.for;
      r11 = "react.memo_cache_sentinel";
      r5 = Reflect.apply(r5, r8, [r11]);
      if (!(r7 === r5)) {
        r7 = r10[0];
      } else {
        r5 = [];
        r0 = 0;
        r10[r0] = r5;
        r7 = r5;
      }
      r5 = r4[3];
      r4 = r5.useState;
      r4 = Reflect.apply(r4, r2, [r7]);
      r8 = r4;
      r7 = H.begin(r8);
      r4 = r8;
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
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
      r8 = H.scope(env);
      r8[0] = r9;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r10[1];
      r9 = H.globalValue("Symbol");
      r6 = r9.for;
      r6 = Reflect.apply(r6, r9, [r11]);
      if (!(r7 === r6)) {
        r7 = r10[1];
        r6 = r10[2];
      } else {
        r8 = make25954(r8);
        r9 = [];
        r0 = 1;
        r10[r0] = r8;
        r0 = 2;
        r10[r0] = r9;
        r6 = r9;
        r7 = r8;
      }
      r5 = r5.useEffect;
      r5 = Reflect.apply(r5, r2, [r7, r6]);
      return r4;
    }, env);
  }

  // F25953
  function make25953(env) {
    return H.capture(function fn25953(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = arg2;
      r6 = r2[0];
      r2 = r2[1];
      r5 = r2[3];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r7 = r5.entrySlotRank;
      r5 = r4.entry;
      r5 = r5.slot;
      r5 = Reflect.apply(r7, r1, [r5]);
      r2 = r2[3];
      r2 = Reflect.apply(r6, r1, [r2]);
      r6 = r2.entrySlotRank;
      r2 = r3.entry;
      r2 = r2.slot;
      r2 = Reflect.apply(r6, r1, [r2]);
      r2 = r5 - r2;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r5 = r4.slug;
        r4 = r5.localeCompare;
        r3 = r3.slug;
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F25954 · t1
  function make25954(env) {
    return H.capture(function t1() {
      const scope = H.scope(env);
      scope[0] = false;
      const scope2 = H.scope(scope);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make37259(scope2);
      const value3 = get_default(value2);
      scope2[0] = value3;
      const fn_load = make37260(scope2);
      scope[1] = fn_load;
      fn_load();
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[6];
      const value7 = value4(value6);
      const get_subscribeExtensionsChanged = value7.subscribeExtensionsChanged;
      const value8 = make33468(scope);
      const value9 = get_subscribeExtensionsChanged(value8);
      scope[2] = value9;
      return make33469(scope);
    }, env);
  }

  // F33468
  function make33468(env) {
    return H.capture(function fn33468() {
      const value = env[1];
      value();
      return void 0;
    }, env);
  }

  // F33469
  function make33469(env) {
    return H.capture(function fn33469() {
      env[0] = true;
      const value = env[2];
      value();
      return void 0;
    }, env);
  }

  // F37259
  function make37259(env) {
    return H.capture(function fn37259() {
      const scope = H.scope(env);
      scope[9] = 0;
      scope[10] = 0;
      scope[7] = 0;
      return H.generator(make38518(scope));
    }, env);
  }

  // F37260 · load
  function make37260(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F38518 · ?anon_0_
  function make38518(env) {
    return H.capture(function fn38518() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1049; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = r14.p.p.p;
              r5 = 1;
              r11 = "screen";
              r10 = null;
              r9 = 4;
              r8 = globalThis;
              if (r16 === r7) { block = 1015; continue; }
            case 64:
              handler = 980;
              r2 = r4;
              r1[10] = r4;
              r16 = r1[9];
              if (r15 === r16) { block = 856; continue; }
              if (r5 === r16) { block = 252; continue; }
              if (r4 === r16) { block = 232; continue; }
              if (r7 === r16) { block = 156; continue; }
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 117; continue; }
              r1[6] = r0;
              block = 608; continue;
            case 117:
              handler = 980;
              r1[7] = r15;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 147:
              handler = 980;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 156:
              handler = 980;
              if (r3 === r5) { block = 223; continue; }
              if (r3 === r4) { block = 193; continue; }
              r1[2] = r0;
              if (!(r0 == r10)) { block = 184; continue; }
              r16 = r1[4];
              r16 = r16[2];
              r1[2] = r16;
            case 184:
              handler = 980;
              r17 = r1[2];
              block = 453; continue;
            case 193:
              handler = 980;
              r1[7] = r15;
              r16 = r1[0];
              H.close(r16, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 223:
              handler = 980;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 232:
              handler = 980;
              r16 = r1[8];
              r6 = r16;
              r1[7] = r15;
              r18 = r1[0];
              H.close(r18, true);
              throw r16;
            case 252:
              handler = 980;
              if (r3 === r5) { block = 847; continue; }
              if (r3 === r4) { block = 828; continue; }
              r16 = r1[4];
              r16[0] = r0;
              r18 = [];
              r16[1] = r18;
              r19 = H.globalValue("Object");
              r18 = r19.values;
              r16 = r16[0];
              r16 = Reflect.apply(r18, r19, [r16]);
              r1[1] = r16;
              r18 = r16;
              r16 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r16;
            case 320:
              handler = 980;
              r18 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r1[0] = r16;
              if (r16 === r13) { block = 741; continue; }
              r16 = r1[4];
              r1[7] = r5;
              r16[2] = r18;
              r16 = r16[2];
              r16 = r16.entry;
              if (r16 === r10) { block = 445; continue; }
              r16 = r1[4];
              r18 = r1[5];
              r18 = r18.p.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[5];
              r18 = Reflect.apply(r19, r13, [r18]);
              r18 = r18.reconcileDeclarations;
              r16 = r16[2];
              r16 = r16.slug;
              r18 = Reflect.apply(r18, r13, [r16]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r18;
              return r16;
            case 445:
              handler = 980;
              r16 = r1[4];
              r17 = r16[2];
            case 453:
              handler = 980;
              r16 = r1[4];
              r16[3] = r17;
              r16 = r16[3];
              r16 = r16.entry;
              if (r16 === r10) { block = 732; continue; }
              r16 = r1[4];
              r16 = r16[3];
              r16 = r16.entry;
              r16 = r16.icon;
              if (r16 === r10) { block = 604; continue; }
              r16 = r1[4];
              r17 = r1[5];
              r17 = r17.p.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[5];
              r17 = Reflect.apply(r18, r13, [r17]);
              r19 = r17.extensionAssetPath;
              r17 = r16[3];
              r18 = r17.slug;
              r17 = r16[3];
              r17 = r17.versionName;
              r16 = r16[3];
              r16 = r16.entry;
              r16 = r16.icon;
              r17 = Reflect.apply(r19, r13, [r18, r17, r16]);
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 604:
              handler = 980;
              r1[6] = r10;
            case 608:
              handler = 980;
              r19 = r1[4];
              r16 = r1[6];
              r19[4] = r16;
              r18 = r19[1];
              r17 = r18.push;
              r16 = {slug: null, versionName: null, entry: null, iconUri: null, placement: null};
              r20 = r19[3];
              r20 = r20.slug;
              r16.slug = r20;
              r20 = r19[3];
              r20 = r20.versionName;
              r16.versionName = r20;
              r20 = r19[3];
              r20 = r20.entry;
              r16.entry = r20;
              r20 = r19[4];
              r16.iconUri = r20;
              r19 = r19[3];
              r19 = r19.placement;
              r1[3] = r19;
              if (!(r19 == r10)) { block = 710; continue; }
              r1[3] = r11;
            case 710:
              handler = 980;
              r19 = r1[3];
              r16.placement = r19;
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[7] = r15;
              block = 320; continue;
            case 732:
              handler = 980;
              r1[7] = r15;
              block = 320; continue;
            case 741:
              handler = 980;
              r18 = r1[5];
              r16 = r18.p;
              r16 = r16[0];
              if (r16) { block = 809; continue; }
              r16 = r1[4];
              r17 = r18.p.p;
              r17 = r17[0];
              r18 = r18.p.p.p;
              r18 = r18[4];
              r16 = r16[1];
              r16 = Reflect.apply(r18, r13, [r16]);
              r16 = Reflect.apply(r17, r13, [r16]);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 809:
              handler = 980;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 828:
              handler = 980;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 847:
              handler = 980;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 856:
              handler = 980;
              if (r3 === r5) { block = 971; continue; }
              if (r3 === r4) { block = 952; continue; }
              r1[5] = r14;
              r16 = H.scope(null);
              r1[4] = r16;
              r16[0] = r13;
              r16[1] = r13;
              r16[2] = r13;
              r16[3] = r13;
              r16[4] = r13;
              r17 = r12[0];
              r16 = r12[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r16.readInstalled;
              r17 = Reflect.apply(r16, r13, []);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 952:
              handler = 980;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 971:
              handler = 980;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 980:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[8] = r16;
              r16 = r1[7];
              if (r15 === r16) { block = 1006; continue; }
              r1[9] = r4;
              block = 64; continue;
            case 1006:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1015:
              handler = -1;
              if (r3 === r5) { block = 1047; continue; }
              if (r3 === r4) { block = 1035; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1035:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1047:
              handler = -1;
              throw r0;
            case 1049:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2185(void 0);
};

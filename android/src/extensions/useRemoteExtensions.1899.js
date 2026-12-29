// Metro 1899 · useRemoteExtensions
module.exports = function(H) {
  // F1900
  function make1900(env) {
    return H.capture(function module1899(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make13416(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useRemoteExtensions = make13417(scope);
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

  // F13416 · attemptKey
  function make13416(env) {
    return H.capture(function attemptKey(arg1) {
      const get_slug = arg1.slug;
      const get_versionName = arg1.versionName;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_rowSignature = value4.rowSignature;
      const value5 = get_rowSignature(arg1);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_slug, ":", get_versionName, ":", value5]);
    }, env);
  }

  // F13417 · useRemoteExtensions
  function make13417(env) {
    return H.capture(function useRemoteExtensions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r5 = env;
      r4 = H.scope(env);
      r15 = arg1;
      r4[0] = r15;
      r14 = arg2;
      r4[1] = r14;
      r8 = r5[3];
      r7 = r8.useState;
      r1 = void 0;
      r6 = [];
      r7 = Reflect.apply(r7, r1, [r6]);
      r10 = r7;
      r6 = H.begin(r10);
      r7 = r10;
      step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
      r7 = r6;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
        r11 = r6;
        r3 = r11 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r10;
          r2 = r3;
        }
      }
      r4[2] = r9;
      if (!(r2)) {
        H.close(r6, false);
      }
      r9 = r5[0];
      r6 = r5[1];
      r10 = r6[4];
      r10 = Reflect.apply(r9, r1, [r10]);
      r10 = r10.useDialog;
      r18 = Reflect.apply(r10, r1, []);
      r4[3] = r18;
      r10 = r6[5];
      r10 = Reflect.apply(r9, r1, [r10]);
      r10 = r10.useT;
      r12 = Reflect.apply(r10, r1, []);
      r4[4] = r12;
      r6 = r6[6];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = r6.isDevBuildPackage;
      r16 = Reflect.apply(r6, r1, []);
      r4[5] = r16;
      r9 = r8.useState;
      r6 = make24380(r1);
      r6 = Reflect.apply(r9, r1, [r6]);
      r11 = r6;
      r9 = H.begin(r11);
      r6 = r11;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r6 = r9;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r13 = r9;
        r3 = r13 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r4[6] = r10;
      if (!(r2)) {
        H.close(r9, false);
      }
      r11 = r8.useRef;
      r9 = globalThis;
      r10 = H.globalValue("Set");
      r13 = void 0;
      r22 = r13;
      r10 = Reflect.construct(r10, []);
      r10 = H.isObject(r10) ? r10 : r13;
      r10 = Reflect.apply(r11, r1, [r10]);
      r4[7] = r10;
      r11 = r8.useRef;
      r10 = H.globalValue("Set");
      r13 = void 0;
      r22 = r13;
      r10 = Reflect.construct(r10, []);
      r10 = H.isObject(r10) ? r10 : r13;
      r10 = Reflect.apply(r11, r1, [r10]);
      r4[8] = r10;
      r10 = r8.useRef;
      r9 = H.globalValue("Map");
      r11 = void 0;
      r22 = r11;
      r9 = Reflect.construct(r9, []);
      r9 = H.isObject(r9) ? r9 : r11;
      r9 = Reflect.apply(r10, r1, [r9]);
      r4[9] = r9;
      r10 = r8.useRef;
      r9 = {plugin: null, dev: null};
      r11 = [];
      r9.plugin = r11;
      r11 = [];
      r9.dev = r11;
      r9 = Reflect.apply(r10, r1, [r9]);
      r4[10] = r9;
      r9 = r8.useRef;
      r0 = 0;
      r9 = Reflect.apply(r9, r1, [r0]);
      r4[11] = r9;
      r9 = r8.useRef;
      r2 = true;
      r9 = Reflect.apply(r9, r1, [r2]);
      r4[12] = r9;
      r11 = r8.useMemo;
      r10 = [];
      r10[0] = r15;
      r9 = make24381(r1);
      r13 = Reflect.apply(r11, r1, [r9, r10]);
      r4[13] = r13;
      r11 = r8.useCallback;
      r10 = [];
      r9 = make24382(r4);
      r17 = Reflect.apply(r11, r1, [r9, r10]);
      r4[14] = r17;
      r11 = r8.useCallback;
      r9 = H.scope(r4);
      r9[0] = r1;
      r5 = r5[2];
      r19 = r5.default;
      r10 = make32695(r9);
      r10 = Reflect.apply(r19, r1, [r10]);
      r9[0] = r10;
      r10 = [];
      r10[0] = r15;
      r10[1] = r16;
      r10[2] = r18;
      r10[3] = r17;
      r10[4] = r12;
      r9 = make32696(r9);
      r9 = Reflect.apply(r11, r1, [r9, r10]);
      r4[15] = r9;
      r12 = r8.useCallback;
      r10 = H.scope(r4);
      r10[0] = r1;
      r17 = r5.default;
      r11 = make32697(r10);
      r11 = Reflect.apply(r17, r1, [r11]);
      r10[0] = r11;
      r11 = [];
      r11[0] = r15;
      r11[1] = r16;
      r11[2] = r14;
      r11[3] = r9;
      r10 = make32698(r10);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r4[16] = r10;
      r12 = r8.useEffect;
      r11 = [];
      r11[0] = r15;
      r11[1] = r14;
      r11[2] = r13;
      r11[3] = r10;
      r10 = make24383(r4);
      r10 = Reflect.apply(r12, r1, [r10, r11]);
      r8 = r8.useCallback;
      r4 = H.scope(r4);
      r4[0] = r1;
      r10 = r5.default;
      r5 = make32704(r4);
      r5 = Reflect.apply(r10, r1, [r5]);
      r4[0] = r5;
      r5 = [];
      r5[0] = r9;
      r4 = make32705(r4);
      r5 = Reflect.apply(r8, r1, [r4, r5]);
      r4 = {rows: null, busy: null, install: null};
      r4.rows = r7;
      r4.busy = r6;
      r4.install = r5;
      return r4;
    }, env);
  }

  // F24380
  function make24380(env) {
    return H.capture(function fn24380() {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, []);
      return H.isObject(value) ? value : void 0;
    }, env);
  }

  // F24381
  function make24381(env) {
    return H.capture(function fn24381() {
      return {pending: false, lastAt: 0};
    }, env);
  }

  // F24382
  function make24382(env) {
    return H.capture(function fn24382(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[6];
      const value2 = make32694(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24383
  function make24383(env) {
    return H.capture(function fn24383() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[1];
            if (!r2) { block = 17; continue; }
            r2 = r3[0];
            if (r2) { block = 66; continue; }
          case 17:
            r4 = r3[2];
            r0 = void 0;
            r2 = [];
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r3[10];
            r2 = {plugin: null, dev: null};
            r5 = [];
            r2.plugin = r5;
            r5 = [];
            r2.dev = r5;
            r4.current = r2;
            return r0;
          case 66:
            r2 = H.scope(env);
            r3 = r3[12];
            r0 = true;
            r3.current = r0;
            r0 = false;
            r2[0] = r0;
            r1 = null;
            r2[1] = r1;
            r4 = H.scope(r2);
            r0 = void 0;
            r4[0] = r0;
            r3 = env.p;
            r5 = r3[2];
            r6 = r5.default;
            r5 = make36987(r4);
            r5 = Reflect.apply(r6, r0, [r5]);
            r4[0] = r5;
            r5 = make36988(r4);
            r2[2] = r5;
            r4 = make32699(r2);
            r2[3] = r4;
            r4 = make32700(r2);
            r2[4] = r4;
            r4 = r3[0];
            r3 = r3[1];
            r6 = r3[11];
            r6 = Reflect.apply(r4, r0, [r6]);
            r6 = r6.isAppActive;
            r6 = Reflect.apply(r6, r0, []);
            if (!r6) { block = 239; continue; }
            r5 = Reflect.apply(r5, r0, []);
            r5 = r2[1];
            if (!(r5 === r1)) { block = 239; continue; }
            r5 = globalThis;
            r7 = H.globalValue("setInterval");
            r5 = r3[3];
            r5 = Reflect.apply(r4, r0, [r5]);
            r6 = r5.REMOTE_POLL_MS;
            r5 = make36989(r2);
            r5 = Reflect.apply(r7, r0, [r5, r6]);
            r2[1] = r5;
          case 239:
            r5 = r3[11];
            r5 = Reflect.apply(r4, r0, [r5]);
            r6 = r5.onAppLeave;
            r5 = make32701(r2);
            r5 = Reflect.apply(r6, r0, [r5]);
            r2[5] = r5;
            r3 = r3[11];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.onAppResume;
            r3 = make32702(r2);
            r3 = Reflect.apply(r4, r0, [r3]);
            r2[6] = r3;
            r2 = make32703(r2);
            return r2;
        }
      }
    }, env);
  }

  // F32694
  function make32694(env) {
    return H.capture(function fn32694(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = globalThis;
      r3 = H.globalValue("Set");
      r2 = void 0;
      r4 = arg1;
      r5 = r2;
      r0 = Reflect.construct(r3, [r4]);
      r0 = H.isObject(r0) ? r0 : r2;
      r2 = r1[1];
      if (!(r2)) {
        r3 = r0.delete;
        r2 = r1[0];
        r2 = Reflect.apply(r3, r0, [r2]);
      } else {
        r2 = r0.add;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F32695
  function make32695(env) {
    return H.capture(function fn32695(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make36985(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F32696
  function make32696(env) {
    return H.capture(function fn32696(arg1) {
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

  // F32697
  function make32697(env) {
    return H.capture(function fn32697(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[13] = 0;
      scope[14] = 0;
      scope[12] = 0;
      return H.generator(make36986(scope));
    }, env);
  }

  // F32698
  function make32698(env) {
    return H.capture(function fn32698(arg1) {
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

  // F32699 · start
  function make32699(env) {
    return H.capture(function start() {
    }, env);
  }

  // F32700 · stop
  function make32700(env) {
    return H.capture(function stop() {
    }, env);
  }

  // F32701
  function make32701(env) {
    return H.capture(function fn32701() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = env.p;
      r5 = r4[11];
      r4 = r5.current;
      r0 = 1;
      r4 = r4 + r0;
      r5.current = r4;
      r4 = r3[4];
      if (!(typeof r4 === "function")) {
        r6 = "Trying to call a non-function";
        r4 = H.invalid(r6);
      }
      r4 = r3[1];
      r2 = null;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r5 = H.globalValue("clearInterval");
        r4 = r3[1];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r3[1] = r2;
      r2 = void 0;
      return r2;
    }, env);
  }

  // F32702
  function make32702(env) {
    return H.capture(function fn32702() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[2];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r2 = r3[3];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = r3[1];
      r1 = null;
      if (!(!(r2 === r1))) {
        r2 = globalThis;
        r5 = H.globalValue("setInterval");
        r2 = env.p.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[3];
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.REMOTE_POLL_MS;
        r2 = make36989(r3);
        r2 = Reflect.apply(r5, r0, [r2, r4]);
        r3[1] = r2;
      }
      return r0;
    }, env);
  }

  // F32703
  function make32703(env) {
    return H.capture(function fn32703() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = true;
      r2[0] = r0;
      r3 = env.p;
      r3 = r3[12];
      r0 = false;
      r3.current = r0;
      r3 = r2[4];
      if (!(typeof r3 === "function")) {
        r5 = "Trying to call a non-function";
        r3 = H.invalid(r5);
      }
      r3 = r2[1];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2[1];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2[1] = r0;
      r3 = r2[5];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[6];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F32704
  function make32704(env) {
    return H.capture(function fn32704(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make36990(scope));
    }, env);
  }

  // F32705
  function make32705(env) {
    return H.capture(function fn32705(arg1) {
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

  // F36985 · ?anon_0_
  function make36985(env) {
    return H.capture(function fn36985(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2122; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = void 0;
              r20 = false;
              r19 = env.p;
              r18 = r19.p;
              r17 = 4;
              r16 = 6;
              r15 = true;
              r14 = "plugin";
              r13 = 7;
              r12 = null;
              r11 = "extensions.market.installFailed";
              r10 = globalThis;
              r9 = "extension-install-cancelled";
              r8 = 5;
              if (r23 === r7) { block = 2088; continue; }
            case 87:
              handler = 2040;
              r2 = r4;
              r1[8] = r4;
              r23 = r1[7];
              if (r22 === r23) { block = 1924; continue; }
              if (r5 === r23) { block = 1320; continue; }
              if (r4 === r23) { block = 1248; continue; }
              if (r7 === r23) { block = 953; continue; }
              if (r17 === r23) { block = 661; continue; }
              if (r8 === r23) { block = 345; continue; }
              if (r16 === r23) { block = 246; continue; }
              if (r3 === r5) { block = 237; continue; }
              if (!(r3 === r4)) { block = 1001; continue; }
              r1[6] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 237:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 246:
              handler = 2040;
              if (r3 === r5) { block = 336; continue; }
              if (!(r3 === r4)) { block = 359; continue; }
              r1[6] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 336:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 345:
              handler = 2040;
              if (r3 === r5) { block = 652; continue; }
              if (r3 === r4) { block = 570; continue; }
            case 359:
              handler = 2040;
              r27 = r1[3];
              r28 = r1[4];
              r23 = r28.p;
              r24 = r23[8];
              r26 = r24.current;
              r25 = r26.delete;
              r24 = r27[4];
              r24 = Reflect.apply(r25, r26, [r24]);
              r23 = r23[9];
              r26 = r23.current;
              r25 = r26.set;
              r23 = r27[0];
              r24 = r23.slug;
              r23 = {lastAttemptAt: null, lastFailed: false, lastInstalledSignature: null};
              r30 = H.globalValue("Date");
              r29 = r30.now;
              r29 = Reflect.apply(r29, r30, []);
              r23.lastAttemptAt = r29;
              r28 = r28.p.p;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[3];
              r28 = Reflect.apply(r29, r21, [r28]);
              r28 = r28.rowSignature;
              r27 = r27[0];
              r27 = Reflect.apply(r28, r21, [r27]);
              r23.lastInstalledSignature = r27;
              r23 = Reflect.apply(r25, r26, [r24, r23]);
              r1[6] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: true, done: true};
              return r23;
            case 570:
              handler = 2040;
              r1[6] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 652:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 661:
              handler = 2040;
              if (r3 === r5) { block = 944; continue; }
              if (r3 === r4) { block = 862; continue; }
              r23 = r1[3];
              r23[5] = r0;
              r24 = r23[5];
              if (r24 === r12) { block = 784; continue; }
              r24 = r1[4];
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[7];
              r24 = Reflect.apply(r25, r21, [r24]);
              r27 = r24.installPluginPackage;
              r26 = r23[2];
              r24 = r23[0];
              r25 = r24.plugin;
              r24 = {approved: null};
              r28 = r23[5];
              r24.approved = r28;
              r25 = Reflect.apply(r27, r21, [r26, r25, r24]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 784:
              handler = 2040;
              r1[6] = r22;
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: false, done: true};
              return r23;
            case 862:
              handler = 2040;
              r1[6] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 944:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 953:
              handler = 2040;
              r23 = r1[3];
              r24 = r1[5];
              r6 = r24;
              r1[6] = r5;
              r23[6] = r24;
              r24 = r23[1];
              if (!r24) { block = 1001; continue; }
              r24 = r23[6];
              r25 = r24 == r12;
              r23 = void 0;
              if (r25) { block = 997; continue; }
              r23 = r24.message;
            case 997:
              handler = 2040;
              if (!(r23 === r9)) { block = 1118; continue; }
            case 1001:
              handler = 2040;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r24 = r24[8];
              r25 = r24.current;
              r24 = r25.add;
              r23 = r23[4];
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[6] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: false, done: true};
              return r23;
            case 1118:
              handler = 2040;
              r26 = r1[3];
              r23 = r1[4];
              r27 = r23.p;
              r25 = r27[3];
              r24 = r25.notice;
              r23 = {title: null, message: null};
              r27 = r27[4];
              r27 = Reflect.apply(r27, r21, [r11]);
              r23.title = r27;
              r27 = H.globalValue("String");
              r28 = r26[6];
              r29 = r28 == r12;
              r26 = void 0;
              if (r29) { block = 1183; continue; }
              r26 = r28.message;
            case 1183:
              handler = 2040;
              r1[2] = r26;
              if (!(r26 == r12)) { block = 1203; continue; }
              r26 = r1[3];
              r26 = r26[6];
              r1[2] = r26;
            case 1203:
              handler = 2040;
              r26 = r1[2];
              r26 = Reflect.apply(r27, r21, [r26]);
              r23.message = r26;
              r24 = Reflect.apply(r24, r25, [r23]);
              r1[7] = r13;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1248:
              handler = 2040;
              r24 = r1[3];
              r25 = r1[4];
              r23 = r1[5];
              r6 = r23;
              r1[6] = r22;
              r25 = r25.p;
              r26 = r25[7];
              r28 = r26.current;
              r27 = r28.delete;
              r26 = r24[0];
              r26 = r26.slug;
              r26 = Reflect.apply(r27, r28, [r26]);
              r25 = r25[14];
              r24 = r24[0];
              r24 = r24.slug;
              r24 = Reflect.apply(r25, r21, [r24, r20]);
              throw r23;
            case 1320:
              handler = 2040;
              if (r3 === r5) { block = 1915; continue; }
              if (r3 === r4) { block = 1896; continue; }
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[0];
              r23[2] = r25;
              r25 = r23[2];
              if (!r25) { block = 1877; continue; }
              r25 = r23[1];
              if (r25) { block = 1381; continue; }
              r25 = r24[5];
              if (!r25) { block = 1877; continue; }
            case 1381:
              handler = 2040;
              r24 = r24[7];
              r25 = r24.current;
              r24 = r25.has;
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r25, [r23]);
              if (r23) { block = 1877; continue; }
              r24 = r1[3];
              r23 = r1[4];
              r25 = make38425(r24);
              r25 = Reflect.apply(r25, r21, []);
              r24[3] = r25;
              r25 = r23.p;
              r26 = r25[7];
              r28 = r26.current;
              r27 = r28.add;
              r26 = r24[0];
              r26 = r26.slug;
              r26 = Reflect.apply(r27, r28, [r26]);
              r26 = r25[14];
              r25 = r24[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r21, [r25, r15]);
              r23 = r23.p.p;
              r25 = r23[4];
              r23 = r24[0];
              r23 = Reflect.apply(r25, r21, [r23]);
              r24[4] = r23;
              r23 = r1[3];
              r1[6] = r4;
              r23 = r23[0];
              r23 = r23.origin;
              if (r23 === r14) { block = 1722; continue; }
              r23 = r1[3];
              r23 = r23[0];
              r23 = r23.dev;
              if (r23) { block = 1632; continue; }
              r1[6] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: false, done: true};
              return r23;
            case 1632:
              handler = 2040;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[8];
              r24 = Reflect.apply(r25, r21, [r24]);
              r26 = r24.installDevPackage;
              r35 = r23[2];
              r24 = r23[0];
              r34 = r24.dev;
              r31 = r23[3];
              r36 = void 0;
              r33 = void 0;
              r32 = void 0;
              r24 = Reflect.apply(r26, r36, [r35, r34, r33, r32, r31]);
              r1[7] = r16;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1722:
              handler = 2040;
              r23 = r1[3];
              r23 = r23[0];
              r23 = r23.plugin;
              if (r23) { block = 1821; continue; }
              r1[6] = r22;
              r23 = r1[3];
              r24 = r1[4];
              r24 = r24.p;
              r25 = r24[7];
              r27 = r25.current;
              r26 = r27.delete;
              r25 = r23[0];
              r25 = r25.slug;
              r25 = Reflect.apply(r26, r27, [r25]);
              r24 = r24[14];
              r23 = r23[0];
              r23 = r23.slug;
              r23 = Reflect.apply(r24, r21, [r23, r20]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: false, done: true};
              return r23;
            case 1821:
              handler = 2040;
              r23 = r1[3];
              r24 = r23[3];
              r23 = r23[0];
              r23 = r23.plugin;
              r23 = r23.capabilities;
              r24 = Reflect.apply(r24, r21, [r23]);
              r1[7] = r17;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1877:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: false, done: true};
              return r23;
            case 1896:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1915:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1924:
              handler = 2040;
              if (r3 === r5) { block = 2031; continue; }
              if (r3 === r4) { block = 2012; continue; }
              r1[4] = r19;
              r23 = H.scope(r18);
              r1[3] = r23;
              r23[1] = r21;
              r24 = r1[0];
              r23[0] = r24;
              r24 = r1[1];
              if (!(r24 === r21)) { block = 1969; continue; }
              r24 = false;
            case 1969:
              handler = 2040;
              r23[1] = r24;
              r23[2] = r21;
              r23[3] = r21;
              r23[4] = r21;
              r23[5] = r21;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r23 = {value: void 0, done: false};
              return r23;
            case 2012:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 2031:
              handler = 2040;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 2040:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[5] = r23;
              r23 = r1[6];
              if (r22 === r23) { block = 2079; continue; }
              if (r5 === r23) { block = 2070; continue; }
              r1[7] = r7;
              block = 87; continue;
            case 2070:
              handler = -1;
              r1[7] = r4;
              block = 87; continue;
            case 2079:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 2088:
              handler = -1;
              if (r3 === r5) { block = 2120; continue; }
              if (r3 === r4) { block = 2108; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2108:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2120:
              handler = -1;
              throw r0;
            case 2122:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36986 · ?anon_0_
  function make36986(env) {
    return H.capture(function fn36986(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[14];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2017; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r15 = 4;
              r5 = 1;
              r14 = 0;
              r13 = globalThis;
              r12 = void 0;
              r11 = env.p;
              r10 = r11.p;
              r9 = 5;
              r8 = true;
              if (r16 === r7) { block = 1983; continue; }
            case 63:
              handler = 1935;
              r2 = r4;
              r1[14] = r4;
              r16 = r1[13];
              if (r14 === r16) { block = 1594; continue; }
              if (r5 === r16) { block = 280; continue; }
              if (r4 === r16) { block = 260; continue; }
              if (r7 === r16) { block = 204; continue; }
              if (r15 === r16) { block = 184; continue; }
              if (r3 === r5) { block = 175; continue; }
              if (r3 === r4) { block = 145; continue; }
              r16 = r1[9];
              r16[9] = r0;
              r17 = r16[9];
              if (r17) { block = 136; continue; }
              r16 = r16[7];
              r16.lastFailed = r8;
            case 136:
              handler = 1935;
              r1[12] = r14;
              block = 1017; continue;
            case 145:
              handler = 1935;
              r1[12] = r14;
              r16 = r1[5];
              H.close(r16, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 175:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 184:
              handler = 1935;
              r16 = r1[11];
              r6 = r16;
              r1[12] = r14;
              r17 = r1[5];
              H.close(r17, true);
              throw r16;
            case 204:
              handler = 1935;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 221; continue; }
              r1[12] = r14;
              block = 700; continue;
            case 221:
              handler = 1935;
              r1[12] = r14;
              r16 = r1[3];
              H.close(r16, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 251:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 260:
              handler = 1935;
              r16 = r1[11];
              r6 = r16;
              r1[12] = r14;
              r17 = r1[3];
              H.close(r17, true);
              throw r16;
            case 280:
              handler = 1935;
              if (r3 === r5) { block = 1585; continue; }
              if (r3 === r4) { block = 1566; continue; }
              r1[1] = r0;
              r16 = r0;
              r18 = H.begin(r16);
              r1[1] = r16;
              r1[2] = r12;
              r17 = r18;
              step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
              r19 = r17;
              r17 = r19 === r12;
              if (r17) { block = 333; continue; }
              r1[2] = r16;
            case 333:
              handler = 1935;
              r18 = r1[9];
              r16 = r1[2];
              r18[1] = r16;
              r1[2] = r12;
              r20 = r19;
              if (r17) { block = 389; continue; }
              r18 = r1[1];
              r16 = r19;
              step = H.next(r16); if (step) { r19 = step.value; } else { r16 = r19 = void 0; };
              r18 = r16 === r12;
              r17 = r18;
              r20 = r16;
              if (r18) { block = 389; continue; }
              r1[2] = r19;
              r17 = r18;
              r20 = r16;
            case 389:
              handler = 1935;
              r18 = r1[9];
              r16 = r1[2];
              r18[2] = r16;
              r1[2] = r12;
              r16 = r20;
              if (r17) { block = 445; continue; }
              r19 = r1[1];
              r18 = r20;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18 === r12;
              r17 = r19;
              r16 = r18;
              if (r19) { block = 445; continue; }
              r1[2] = r20;
              r17 = r19;
              r16 = r18;
            case 445:
              handler = 1935;
              r19 = r1[9];
              r18 = r1[2];
              r19[3] = r18;
              if (r17) { block = 463; continue; }
              H.close(r16, false);
            case 463:
              handler = 1935;
              r16 = r1[10];
              r16 = r16.p;
              r16 = r16[12];
              r16 = r16.current;
              if (!r16) { block = 498; continue; }
              r16 = r1[9];
              r16 = r16[0];
              r16 = Reflect.apply(r16, r12, []);
              if (r16) { block = 517; continue; }
            case 498:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 517:
              handler = 1935;
              r17 = r1[9];
              r16 = r1[10];
              r18 = r16.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r12, [r18]);
              r19 = r18.buildRemoteRows;
              r18 = {plugin: null, dev: null, installed: null};
              r20 = r17[1];
              r18.plugin = r20;
              r20 = r17[2];
              r18.dev = r20;
              r20 = r17[3];
              r18.installed = r20;
              r18 = Reflect.apply(r19, r12, [r18]);
              r17[4] = r18;
              r16 = r16.p;
              r18 = r16[2];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r12, [r17]);
              r16 = r16[5];
              if (r16) { block = 638; continue; }
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 638:
              handler = 1935;
              r16 = r1[9];
              r17 = r1[10];
              r17 = r17.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.pendingInstallRows;
              r16 = r16[4];
              r16 = Reflect.apply(r17, r12, [r16]);
              r1[4] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[4] = r17;
              r1[3] = r16;
            case 700:
              handler = 1935;
              r17 = r1[4];
              r16 = r1[3];
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r1[3] = r16;
              if (r16 === r12) { block = 955; continue; }
              r17 = r1[9];
              r16 = r1[10];
              r1[12] = r5;
              r17[5] = r18;
              r16 = r16.p;
              r16 = r16[12];
              r16 = r16.current;
              if (!r16) { block = 770; continue; }
              r16 = r1[9];
              r16 = r16[0];
              r16 = Reflect.apply(r16, r12, []);
              if (r16) { block = 800; continue; }
            case 770:
              handler = 1935;
              r1[12] = r14;
              r16 = r1[3];
              H.close(r16, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 800:
              handler = 1935;
              r16 = r1[9];
              r19 = r1[10];
              r17 = r19.p;
              r17 = r17[8];
              r18 = r17.current;
              r17 = r18.has;
              r19 = r19.p.p;
              r19 = r19[4];
              r16 = r16[5];
              r16 = Reflect.apply(r19, r12, [r16]);
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 946; continue; }
              r16 = r1[9];
              r17 = r1[10];
              r17 = r17.p;
              r17 = r17[7];
              r18 = r17.current;
              r17 = r18.has;
              r16 = r16[5];
              r16 = r16.slug;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 946; continue; }
              r16 = r1[9];
              r17 = r1[10];
              r17 = r17.p;
              r17 = r17[15];
              r16 = r16[5];
              r17 = Reflect.apply(r17, r12, [r16]);
              r1[13] = r7;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 946:
              handler = 1935;
              r1[12] = r14;
              block = 700; continue;
            case 955:
              handler = 1935;
              r16 = r1[9];
              r17 = r1[10];
              r17 = r17.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r12, [r17]);
              r17 = r17.changedRows;
              r16 = r16[4];
              r16 = Reflect.apply(r17, r12, [r16]);
              r1[6] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[6] = r17;
              r1[5] = r16;
            case 1017:
              handler = 1935;
              r17 = r1[6];
              r16 = r1[5];
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r1[5] = r16;
              if (r16 === r12) { block = 1547; continue; }
              r17 = r1[9];
              r16 = r1[10];
              r1[12] = r4;
              r17[6] = r18;
              r16 = r16.p;
              r16 = r16[12];
              r16 = r16.current;
              if (!r16) { block = 1087; continue; }
              r16 = r1[9];
              r16 = r16[0];
              r16 = Reflect.apply(r16, r12, []);
              if (r16) { block = 1117; continue; }
            case 1087:
              handler = 1935;
              r1[12] = r14;
              r16 = r1[5];
              H.close(r16, false);
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1117:
              handler = 1935;
              r16 = r1[9];
              r17 = r1[10];
              r17 = r17.p;
              r17 = r17[9];
              r18 = r17.current;
              r17 = r18.get;
              r16 = r16[6];
              r16 = r16.slug;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[7] = r17;
              r16 = null;
              if (!(r17 == r16)) { block = 1181; continue; }
              r17 = {lastAttemptAt: 0, lastFailed: false, lastInstalledSignature: ""};
              r1[7] = r17;
            case 1181:
              handler = 1935;
              r17 = r1[9];
              r18 = r1[10];
              r19 = r1[7];
              r17[7] = r19;
              r19 = r18.p;
              r19 = r19[9];
              r22 = r19.current;
              r21 = r22.set;
              r19 = r17[6];
              r20 = r19.slug;
              r19 = r17[7];
              r19 = Reflect.apply(r21, r22, [r20, r19]);
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[10];
              r18 = Reflect.apply(r19, r12, [r18]);
              r18 = r18.shouldReloadDev;
              r19 = r17[3];
              r17 = r17[6];
              r17 = r17.slug;
              r19 = r19[r17];
              r20 = r19 == r16;
              r17 = void 0;
              if (r20) { block = 1293; continue; }
              r17 = r19.files;
            case 1293:
              handler = 1935;
              r1[8] = r17;
              if (!(r17 == r16)) { block = 1305; continue; }
              r1[8] = r16;
            case 1305:
              handler = 1935;
              r17 = {installed: null, remote: null, now: null, lastAttemptAt: null, lastFailed: null, lastInstalledSignature: null};
              r16 = r1[9];
              r19 = r1[8];
              r17.installed = r19;
              r19 = r16[6];
              r19 = r19.files;
              r17.remote = r19;
              r20 = H.globalValue("Date");
              r19 = r20.now;
              r19 = Reflect.apply(r19, r20, []);
              r17.now = r19;
              r19 = r16[7];
              r19 = r19.lastAttemptAt;
              r17.lastAttemptAt = r19;
              r19 = r16[7];
              r19 = r19.lastFailed;
              r17.lastFailed = r19;
              r19 = r16[7];
              r19 = r19.lastInstalledSignature;
              r17.lastInstalledSignature = r19;
              r17 = Reflect.apply(r18, r12, [r17]);
              r16[8] = r17;
              r16 = r16[8];
              if (!r16) { block = 1538; continue; }
              r16 = r1[9];
              r17 = r1[10];
              r17 = r17.p;
              r17 = r17[7];
              r18 = r17.current;
              r17 = r18.has;
              r16 = r16[6];
              r16 = r16.slug;
              r16 = Reflect.apply(r17, r18, [r16]);
              if (r16) { block = 1538; continue; }
              r16 = r1[9];
              r17 = r1[10];
              r19 = r16[7];
              r20 = H.globalValue("Date");
              r18 = r20.now;
              r18 = Reflect.apply(r18, r20, []);
              r19.lastAttemptAt = r18;
              r17 = r17.p;
              r17 = r17[15];
              r16 = r16[6];
              r17 = Reflect.apply(r17, r12, [r16]);
              r1[13] = r9;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1538:
              handler = 1935;
              r1[12] = r14;
              block = 1017; continue;
            case 1547:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1566:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1585:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1594:
              handler = 1935;
              if (r3 === r5) { block = 1926; continue; }
              if (r3 === r4) { block = 1907; continue; }
              r1[10] = r11;
              r16 = H.scope(r10);
              r1[9] = r16;
              r17 = r1[0];
              r16[0] = r17;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r16[4] = r12;
              r16[5] = r12;
              r16[6] = r12;
              r16[7] = r12;
              r16[8] = r12;
              r16[9] = r12;
              r21 = r10[0];
              if (!r21) { block = 1681; continue; }
              r16 = r10[1];
              if (r16) { block = 1700; continue; }
            case 1681:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 1700:
              handler = 1935;
              r18 = H.globalValue("Promise");
              r17 = r18.all;
              r19 = r11.p.p;
              r20 = r19[0];
              r16 = r19[1];
              r16 = r16[7];
              r16 = Reflect.apply(r20, r12, [r16]);
              r16 = r16.requestPluginCatalog;
              r22 = Reflect.apply(r16, r12, [r21]);
              r20 = r22.then;
              r16 = make38426(r10);
              r22 = Reflect.apply(r20, r22, [r16]);
              r20 = r22.catch;
              r16 = make38427(r10);
              r20 = Reflect.apply(r20, r22, [r16]);
              r16 = [];
              r16[0] = r20;
              r22 = r19[0];
              r20 = r19[1];
              r20 = r20[8];
              r20 = Reflect.apply(r22, r12, [r20]);
              r20 = r20.requestDevPackages;
              r22 = Reflect.apply(r20, r12, [r21]);
              r21 = r22.then;
              r20 = make38428(r10);
              r22 = Reflect.apply(r21, r22, [r20]);
              r21 = r22.catch;
              r20 = make38429(r10);
              r20 = Reflect.apply(r21, r22, [r20]);
              r16[1] = r20;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[9];
              r19 = Reflect.apply(r20, r12, [r19]);
              r19 = r19.readInstalled;
              r19 = Reflect.apply(r19, r12, []);
              r16[2] = r19;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[13] = r5;
              r2 = r5;
              r1[14] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1907:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1926:
              handler = 1935;
              r2 = r7;
              r1[14] = r7;
              throw r0;
            case 1935:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[11] = r16;
              r16 = r1[12];
              if (r14 === r16) { block = 1974; continue; }
              if (r5 === r16) { block = 1965; continue; }
              r1[13] = r15;
              block = 63; continue;
            case 1965:
              handler = -1;
              r1[13] = r4;
              block = 63; continue;
            case 1974:
              handler = -1;
              r2 = r7;
              r1[14] = r7;
              throw r6;
            case 1983:
              handler = -1;
              if (r3 === r5) { block = 2015; continue; }
              if (r3 === r4) { block = 2003; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2003:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2015:
              handler = -1;
              throw r0;
            case 2017:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[14] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36987
  function make36987(env) {
    return H.capture(function fn36987() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make38430(scope));
    }, env);
  }

  // F36988 · tick
  function make36988(env) {
    return H.capture(function tick() {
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

  // F36989
  function make36989(env) {
    return H.capture(function fn36989() {
      const value = env[2];
      value();
      return void 0;
    }, env);
  }

  // F36990 · ?anon_0_
  function make36990(env) {
    return H.capture(function fn36990(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 285; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 248; continue; }
              handler = 237;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 237;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 237;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 237;
              r5 = 1;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              r8 = env.p;
              r10 = r1[0];
              r7 = r8.p;
              r9 = r7[8];
              r12 = r9.current;
              r11 = r12.delete;
              r8 = r8.p.p;
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, [r10]);
              r8 = Reflect.apply(r11, r12, [r8]);
              r8 = r7[15];
              r7 = true;
              r7 = Reflect.apply(r8, r9, [r10, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 209:
              handler = 237;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 228:
              handler = 237;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 237:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 248:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 271; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 271:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 283:
              handler = -1;
              throw r0;
            case 285:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38425
  function make38425(env) {
    return H.capture(function fn38425() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make38968(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make38969(scope);
    }, env);
  }

  // F38426
  function make38426(env) {
    return H.capture(function fn38426(arg1) {
      const value = env[10];
      const get_current = value.current;
      get_current.plugin = arg1;
      return arg1;
    }, env);
  }

  // F38427
  function make38427(env) {
    return H.capture(function fn38427() {
      const value = env[10];
      const get_current = value.current;
      return get_current.plugin;
    }, env);
  }

  // F38428
  function make38428(env) {
    return H.capture(function fn38428(arg1) {
      const value = env[10];
      const get_current = value.current;
      const get_packages = arg1.packages;
      get_current.dev = get_packages;
      return arg1.packages;
    }, env);
  }

  // F38429
  function make38429(env) {
    return H.capture(function fn38429() {
      const value = env[10];
      const get_current = value.current;
      return get_current.dev;
    }, env);
  }

  // F38430 · ?anon_0_
  function make38430(env) {
    return H.capture(function fn38430() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 596; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = true;
              r12 = globalThis;
              r11 = void 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = false;
              if (r15 === r7) { block = 562; continue; }
            case 59:
              handler = 527;
              r2 = r4;
              r1[4] = r4;
              r15 = r1[1];
              if (r14 === r15) { block = 211; continue; }
              if (r5 === r15) { block = 180; continue; }
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 130; continue; }
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p.p;
              r15 = r15[13];
              r15.pending = r8;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 130:
              handler = 527;
              r1[3] = r14;
              r15 = r1[0];
              r15 = r15.p.p;
              r15 = r15[13];
              r15.pending = r8;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 171:
              handler = 527;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 180:
              handler = 527;
              r16 = r1[0];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r16 = r16.p.p;
              r16 = r16[13];
              r16.pending = r8;
              throw r15;
            case 211:
              handler = 527;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 499; continue; }
              r1[0] = r10;
              r15 = H.scope(r9);
              r15[0] = r11;
              r16 = r9[0];
              if (r16) { block = 480; continue; }
              r16 = r10.p.p.p;
              r19 = r16[0];
              r17 = r16[1];
              r16 = r17[11];
              r16 = Reflect.apply(r19, r11, [r16]);
              r16 = r16.isAppActive;
              r16 = Reflect.apply(r16, r11, []);
              if (!r16) { block = 480; continue; }
              r16 = r10.p.p;
              r18 = r16[13];
              r18 = r18.pending;
              if (r18) { block = 480; continue; }
              r18 = r16[13];
              r18 = r18.lastAt;
              if (!(r18 > r14)) { block = 368; continue; }
              r20 = H.globalValue("Date");
              r18 = r20.now;
              r20 = Reflect.apply(r18, r20, []);
              r18 = r16[13];
              r18 = r18.lastAt;
              r18 = r20 - r18;
              r17 = r17[3];
              r17 = Reflect.apply(r19, r11, [r17]);
              r17 = r17.REMOTE_POLL_MS;
              if (r18 < r17) { block = 461; continue; }
            case 368:
              handler = 527;
              r17 = r16[13];
              r17.pending = r13;
              r18 = r16[13];
              r19 = H.globalValue("Date");
              r17 = r19.now;
              r17 = Reflect.apply(r17, r19, []);
              r18.lastAt = r17;
              r17 = r16[11];
              r17 = r17.current;
              r15[0] = r17;
              r1[3] = r5;
              r16 = r16[16];
              r15 = make38970(r15);
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 461:
              handler = 527;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 480:
              handler = 527;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 499:
              handler = 527;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 518:
              handler = 527;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 527:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 553; continue; }
              r1[1] = r5;
              block = 59; continue;
            case 553:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 562:
              handler = -1;
              if (r3 === r5) { block = 594; continue; }
              if (r3 === r4) { block = 582; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 582:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 594:
              handler = -1;
              throw r0;
            case 596:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38968
  function make38968(env) {
    return H.capture(function fn38968(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make39209(scope));
    }, env);
  }

  // F38969 · approve
  function make38969(env) {
    return H.capture(function approve(arg1, arg2) {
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

  // F38970
  function make38970(env) {
    return H.capture(function fn38970() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r0 = r1[0];
      r1 = !r0;
      if (!(r0)) {
        r2 = env;
        r3 = env.p.p;
        r3 = r3[11];
        r3 = r3.current;
        r2 = r2[0];
        r1 = r3 === r2;
      }
      if (r1) {
        r2 = env.p.p.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[11];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.isAppActive;
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F39209 · ?anon_0_
  function make39209(env) {
    return H.capture(function fn39209(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 596; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 559; continue; }
              handler = 548;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 135; continue; }
              r5 = 1;
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 107; continue; }
              r5 = r1[5];
              r5[0] = r0;
              r5 = r5[0];
              r7 = null;
              if (!r5) { block = 88; continue; }
              r7 = [];
            case 88:
              handler = 548;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 107:
              handler = 548;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 126:
              handler = 548;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 135:
              handler = 548;
              r5 = 1;
              if (r3 === r5) { block = 539; continue; }
              if (r3 === r4) { block = 520; continue; }
              r7 = env.p;
              r9 = H.scope(null);
              r1[5] = r9;
              r8 = r1[0];
              r12 = void 0;
              r9[0] = r12;
              r10 = r7.p;
              r9 = r10[1];
              if (r9) { block = 220; continue; }
              r9 = r7.p.p;
              r9 = r9[5];
              if (!r9) { block = 220; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r11 = [];
              r9 = {value: null, done: true};
              r9.value = r11;
              return r9;
            case 220:
              handler = 548;
              r1[2] = r8;
              r14 = null;
              if (!(r8 == r14)) { block = 244; continue; }
              r8 = r10[0];
              r8 = r8.plugin;
              r1[2] = r8;
            case 244:
              handler = 548;
              r8 = r1[2];
              r1[1] = r8;
              if (!(r8 == r14)) { block = 270; continue; }
              r8 = r10[0];
              r8 = r8.dev;
              r1[1] = r8;
            case 270:
              handler = 548;
              r15 = r1[1];
              r11 = r7.p.p;
              r9 = r11[3];
              r8 = r9.confirm;
              r7 = {title: null, message: null, confirmText: null};
              r11 = r11[4];
              r16 = {name: null};
              r10 = r10[0];
              r13 = r10.name;
              r16.name = r13;
              r13 = "extensionConsent.installTitle";
              r13 = Reflect.apply(r11, r12, [r13, r16]);
              r7.title = r13;
              r19 = r10.origin;
              r16 = r15 == r14;
              r13 = void 0;
              if (r16) { block = 356; continue; }
              r13 = r15.sourcePackage;
            case 356:
              handler = 548;
              r1[3] = r13;
              if (!(r13 == r14)) { block = 373; continue; }
              r10 = r10.slug;
              r1[3] = r10;
            case 373:
              handler = 548;
              r13 = {source: null, purpose: null};
              r18 = r1[3];
              r10 = globalThis;
              r10 = H.globalValue("HermesInternal");
              r17 = r10.concat;
              r16 = ": ";
              r10 = "";
              r10 = Reflect.apply(r17, r10, [r19, r16, r18]);
              r13.source = r10;
              r16 = r15 == r14;
              r10 = void 0;
              if (r16) { block = 432; continue; }
              r10 = r15.purpose;
            case 432:
              handler = 548;
              r1[4] = r10;
              if (!(r10 == r14)) { block = 453; continue; }
              r10 = "extensionConsent.notProvided";
              r10 = Reflect.apply(r11, r12, [r10]);
              r1[4] = r10;
            case 453:
              handler = 548;
              r10 = r1[4];
              r13.purpose = r10;
              r10 = "extensionConsent.installBody";
              r10 = Reflect.apply(r11, r12, [r10, r13]);
              r7.message = r10;
              r10 = "extensions.market.install";
              r10 = Reflect.apply(r11, r12, [r10]);
              r7.confirmText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 520:
              handler = 548;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 539:
              handler = 548;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 548:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 559:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 594; continue; }
              if (r3 === r4) { block = 582; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 582:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 594:
              handler = -1;
              throw r0;
            case 596:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1900(void 0);
};

// Metro 2852 · useComposerAttachments
module.exports = function(H) {
  // F2853
  function make2853(env) {
    return H.capture(function module2852(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerAttachments = make18522(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18522 · useComposerAttachments
  function make18522(env) {
    return H.capture(function useComposerAttachments(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = H.scope(env);
            r3 = arg1;
            r2[0] = r3;
            r6 = r5[0];
            r4 = r5[1];
            r4 = r4[1];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r4[0];
            if (!(r6 === r3)) { block = 59; continue; }
            r8 = r4[1];
            block = 80; continue;
          case 59:
            r6 = make29330(r2);
            r0 = 0;
            r4[r0] = r3;
            r0 = 1;
            r4[r0] = r6;
            r8 = r6;
          case 80:
            r6 = r4[2];
            if (!(r6 === r3)) { block = 98; continue; }
            r7 = r4[3];
            r6 = r4[4];
            block = 135; continue;
          case 98:
            r9 = make29331(r2);
            r10 = make29332(r2);
            r0 = 2;
            r4[r0] = r3;
            r0 = 3;
            r4[r0] = r9;
            r0 = 4;
            r4[r0] = r10;
            r6 = r10;
            r7 = r9;
          case 135:
            r5 = r5[2];
            r5 = r5.useSyncExternalStore;
            r6 = Reflect.apply(r5, r1, [r8, r7, r6]);
            r5 = r4[5];
            if (!(r5 === r3)) { block = 166; continue; }
            r5 = r4[6];
            block = 188; continue;
          case 166:
            r2 = make29333(r2);
            r0 = 5;
            r4[r0] = r3;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 188:
            r2 = r4[7];
            if (!(r2 === r6)) { block = 210; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 210; continue; }
            r2 = r4[9];
            block = 246; continue;
          case 210:
            r3 = [];
            r3[0] = r6;
            r3[1] = r5;
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 246:
            return r2;
        }
      }
    }, env);
  }

  // F29330 · t0
  function make29330(env) {
    return H.capture(function t0(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_subscribeAttachments = value4.subscribeAttachments;
      const value5 = env[0];
      return get_subscribeAttachments(value5, arg1);
    }, env);
  }

  // F29331 · t1
  function make29331(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_attachmentsOf = value4.attachmentsOf;
      const value5 = env[0];
      return get_attachmentsOf(value5);
    }, env);
  }

  // F29332 · t2
  function make29332(env) {
    return H.capture(function t2() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_attachmentsOf = value4.attachmentsOf;
      const value5 = env[0];
      return get_attachmentsOf(value5);
    }, env);
  }

  // F29333 · t3
  function make29333(env) {
    return H.capture(function t3(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_writeAttachments = value4.writeAttachments;
      const value5 = env[0];
      return get_writeAttachments(value5, arg1);
    }, env);
  }

  return make2853(void 0);
};

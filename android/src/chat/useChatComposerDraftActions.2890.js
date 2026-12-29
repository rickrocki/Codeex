// Metro 2890 · useChatComposerDraftActions
module.exports = function(H) {
  // F2891
  function make2891(env) {
    return H.capture(function module2890(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatComposerDraftActions = make18668(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18668 · useChatComposerDraftActions
  function make18668(env) {
    return H.capture(function useChatComposerDraftActions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = arg1;
            r11 = r2[0];
            r3 = r2[1];
            r4 = r3[1];
            r1 = void 0;
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.c;
            r0 = 24;
            r4 = Reflect.apply(r4, r1, [r0]);
            r7 = r6.api;
            r5 = r6.sessionId;
            r6 = r6.draftSessionId;
            r9 = r4[0];
            r8 = r7.session;
            if (!(r9 === r8)) { block = 89; continue; }
            r8 = r4[1];
            if (!(r8 === r6)) { block = 89; continue; }
            r8 = r4[2];
            if (!(r8 === r5)) { block = 89; continue; }
            r8 = r4[3];
            block = 179; continue;
          case 89:
            r9 = r3[2];
            r9 = Reflect.apply(r11, r1, [r9]);
            r12 = r9.draftKeyOf;
            r9 = r3[3];
            r9 = Reflect.apply(r11, r1, [r9]);
            r10 = r9.sessionDeviceId;
            r9 = r7.session;
            r10 = Reflect.apply(r10, r1, [r9]);
            r9 = r6;
            if (r6) { block = 138; continue; }
            r9 = r5;
          case 138:
            r9 = Reflect.apply(r12, r1, [r10, r9]);
            r10 = r7.session;
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r6;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r9;
            r8 = r9;
          case 179:
            r9 = H.scope(env);
            r9[0] = r8;
            r12 = r4[4];
            r10 = r7.session;
            if (!(r12 === r10)) { block = 221; continue; }
            r10 = r4[5];
            if (!(r10 === r6)) { block = 221; continue; }
            r10 = r4[6];
            if (!(r10 === r5)) { block = 221; continue; }
            r10 = r4[7];
            block = 319; continue;
          case 221:
            r12 = r3[2];
            r12 = Reflect.apply(r11, r1, [r12]);
            r12 = r12.draftKeyOf;
            r3 = r3[3];
            r3 = Reflect.apply(r11, r1, [r3]);
            r11 = r3.sessionDeviceId;
            r3 = r7.session;
            r11 = Reflect.apply(r11, r1, [r3]);
            r3 = r5;
            if (r3) { block = 270; continue; }
            r3 = r6;
          case 270:
            if (r3) { block = 277; continue; }
            r3 = "";
          case 277:
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r7 = r7.session;
            r0 = 4;
            r4[r0] = r7;
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r10 = r3;
          case 319:
            r9[1] = r10;
            r3 = r4[8];
            if (!(r3 === r10)) { block = 349; continue; }
            r3 = r4[9];
            if (!(r3 === r8)) { block = 349; continue; }
            r6 = r4[10];
            r5 = r4[11];
            block = 400; continue;
          case 349:
            r3 = make29515(r9);
            r7 = [];
            r7[0] = r10;
            r7[1] = r8;
            r0 = 8;
            r4[r0] = r10;
            r0 = 9;
            r4[r0] = r8;
            r0 = 10;
            r4[r0] = r3;
            r0 = 11;
            r4[r0] = r7;
            r5 = r7;
            r6 = r3;
          case 400:
            r2 = r2[2];
            r3 = r2.useEffect;
            r3 = Reflect.apply(r3, r1, [r6, r5]);
            r3 = r4[12];
            if (!(r3 === r8)) { block = 433; continue; }
            r5 = r4[13];
            r3 = r4[14];
            block = 473; continue;
          case 433:
            r6 = make29516(r9);
            r7 = [];
            r7[0] = r8;
            r0 = 12;
            r4[r0] = r8;
            r0 = 13;
            r4[r0] = r6;
            r0 = 14;
            r4[r0] = r7;
            r3 = r7;
            r5 = r6;
          case 473:
            r2 = r2.useEffect;
            r2 = Reflect.apply(r2, r1, [r5, r3]);
            r2 = r4[15];
            if (!(r2 === r8)) { block = 506; continue; }
            r7 = r4[16];
            r6 = r4[17];
            r5 = r4[18];
            block = 558; continue;
          case 506:
            r2 = make29517(r9);
            r3 = make29518(r9);
            r9 = make29519(r9);
            r0 = 15;
            r4[r0] = r8;
            r0 = 16;
            r4[r0] = r2;
            r0 = 17;
            r4[r0] = r3;
            r0 = 18;
            r4[r0] = r9;
            r5 = r9;
            r6 = r3;
            r7 = r2;
          case 558:
            r2 = r4[19];
            if (!(r2 === r8)) { block = 596; continue; }
            r2 = r4[20];
            if (!(r2 === r7)) { block = 596; continue; }
            r2 = r4[21];
            if (!(r2 === r6)) { block = 596; continue; }
            r2 = r4[22];
            if (!(r2 === r5)) { block = 596; continue; }
            r2 = r4[23];
            block = 660; continue;
          case 596:
            r3 = {draftKey: null, readDraft: null, writeDraft: null, updateDraft: null};
            r3.draftKey = r8;
            r3.readDraft = r7;
            r3.writeDraft = r6;
            r3.updateDraft = r5;
            r0 = 19;
            r4[r0] = r8;
            r0 = 20;
            r4[r0] = r7;
            r0 = 21;
            r4[r0] = r6;
            r0 = 22;
            r4[r0] = r5;
            r0 = 23;
            r4[r0] = r3;
            r2 = r3;
          case 660:
            return r2;
        }
      }
    }, env);
  }

  // F29515 · t3
  function make29515(env) {
    return H.capture(function t3() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_registerDirectoryComposer = value4.registerDirectoryComposer;
      const value5 = env[1];
      const value6 = env[0];
      return get_registerDirectoryComposer(value5, value6);
    }, env);
  }

  // F29516 · t5
  function make29516(env) {
    return H.capture(function t5() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_registerPreviewAnnotationSink = value4.registerPreviewAnnotationSink;
      const value5 = make35338(env);
      return get_registerPreviewAnnotationSink(value5);
    }, env);
  }

  // F29517 · t7
  function make29517(env) {
    return H.capture(function t7() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_draftTextOf = value4.draftTextOf;
      const value5 = env[0];
      return get_draftTextOf(value5);
    }, env);
  }

  // F29518 · t8
  function make29518(env) {
    return H.capture(function t8(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_writeDraft = value4.writeDraft;
      const value5 = env[0];
      return get_writeDraft(value5, arg1);
    }, env);
  }

  // F29519 · t9
  function make29519(env) {
    return H.capture(function t9(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_updateDraft = value4.updateDraft;
      const value5 = env[0];
      return get_updateDraft(value5, arg1);
    }, env);
  }

  // F35338
  function make35338(env) {
    return H.capture(function fn35338(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_updateDraft = value4.updateDraft;
      const value5 = env[0];
      const value6 = make37906(scope);
      get_updateDraft(value5, value6);
      return void 0;
    }, env);
  }

  // F37906
  function make37906(env) {
    return H.capture(function fn37906(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = arg1;
      r0 = r4.trim;
      r0 = Reflect.apply(r0, r4, []);
      if (!(r0)) {
        r0 = r1[0];
      } else {
        r3 = r4.replace;
        r5 = "";
        r2 = new RegExp("\\s+$", "");
        r4 = Reflect.apply(r3, r4, [r2, r5]);
        r3 = r1[0];
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = "\n\n";
        r0 = Reflect.apply(r2, r5, [r4, r1, r3]);
      }
      return r0;
    }, env);
  }

  return make2891(void 0);
};

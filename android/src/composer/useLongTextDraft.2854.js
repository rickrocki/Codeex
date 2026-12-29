// Metro 2854 · useLongTextDraft
module.exports = function(H) {
  // F2855
  function make2855(env) {
    return H.capture(function module2854(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useLongTextDraft = make18524(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F18524 · useLongTextDraft
  function make18524(env) {
    return H.capture(function useLongTextDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r7 = env;
      r8 = H.scope(env);
      r6 = arg1;
      r16 = r6.input;
      r18 = r6.onChangeInput;
      r17 = r6.draftKey;
      r10 = r6.controlled;
      r3 = void 0;
      r8[0] = r3;
      r8[1] = r3;
      r8[2] = r3;
      r8[3] = r3;
      r8[4] = r3;
      r8[5] = r3;
      r8[6] = r3;
      r6 = make29337(r8);
      r8[7] = r6;
      r15 = r7[0];
      r11 = r7[1];
      r6 = r11[1];
      r6 = Reflect.apply(r15, r3, [r6]);
      r6 = r6.useLongTextEditor;
      r6 = Reflect.apply(r6, r3, []);
      r8[0] = r6;
      r14 = "store";
      if (r10) {
        r14 = "controlled";
      }
      r9 = globalThis;
      r9 = H.globalValue("HermesInternal");
      r13 = r9.concat;
      r12 = ":";
      r9 = "";
      r13 = Reflect.apply(r13, r9, [r14, r12, r17]);
      r12 = r7[2];
      r9 = r12.useRef;
      r7 = {scope: null, text: null, span: null, generation: 0};
      r7.scope = r13;
      r7.text = r16;
      r14 = Reflect.apply(r9, r3, [r7]);
      r8[1] = r14;
      r9 = r12.useRef;
      r7 = {input: null, onChangeInput: null, draftKey: null, controlled: null, scope: null};
      r7.input = r16;
      r7.onChangeInput = r18;
      r7.draftKey = r17;
      r7.controlled = r10;
      r7.scope = r13;
      r9 = Reflect.apply(r9, r3, [r7]);
      r8[2] = r9;
      r7 = {input: null, onChangeInput: null, draftKey: null, controlled: null, scope: null};
      r7.input = r16;
      r7.onChangeInput = r18;
      r7.draftKey = r17;
      r7.controlled = r10;
      r7.scope = r13;
      r9.current = r7;
      r7 = r12.useRef;
      r5 = null;
      r7 = Reflect.apply(r7, r3, [r5]);
      r8[3] = r7;
      r7 = r12.useRef;
      r2 = true;
      r7 = Reflect.apply(r7, r3, [r2]);
      r8[4] = r7;
      r7 = r12.useState;
      r1 = 0;
      r9 = Reflect.apply(r7, r3, [r1]);
      r17 = r9;
      r7 = H.begin(r17);
      r9 = r17;
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r9 = r7;
      r2 = r9 === r3;
      r9 = void 0;
      if (!(r2)) {
        r9 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
        r18 = r7;
        r4 = r18 === r3;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r17;
          r2 = r4;
        }
      }
      r8[5] = r10;
      if (!(r2)) {
        H.close(r7, false);
      }
      r7 = r12.useState;
      r7 = Reflect.apply(r7, r3, [r1]);
      r18 = r7;
      r10 = H.begin(r18);
      r7 = r18;
      step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
      r7 = r10;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r17;
      }
      r17 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r18 = step.value; } else { r10 = r18 = void 0; };
        r19 = r10;
        r4 = r19 === r3;
        r17 = void 0;
        r2 = r4;
        if (!(r4)) {
          r17 = r18;
          r2 = r4;
        }
      }
      r8[6] = r17;
      if (!(r2)) {
        H.close(r10, false);
      }
      r10 = r14.current;
      r18 = r10.scope;
      r17 = null;
      if (!(!(r13 === r18))) {
        r17 = null;
        if (r6) {
          r11 = r11[2];
          r11 = Reflect.apply(r15, r3, [r11]);
          r18 = r11.rebaseLongTextSpan;
          r15 = r10.text;
          r11 = r10.span;
          r17 = Reflect.apply(r18, r3, [r15, r16, r11]);
        }
      }
      r11 = r10.generation;
      r10 = r10.span;
      r0 = 0;
      if (r10) {
        r0 = 0;
        if (!(r17)) {
          r0 = 1;
        }
      }
      r10 = make29338(r8);
      r15 = r11 + r0;
      r11 = {scope: null, text: null, span: null, generation: null};
      r11.scope = r13;
      r11.text = r16;
      r11.span = r17;
      r11.generation = r15;
      r14.current = r11;
      r15 = r12.useEffect;
      r14 = [];
      r14[0] = r6;
      r14[1] = r16;
      r14[2] = r13;
      r13 = make29341(r8);
      r13 = Reflect.apply(r15, r3, [r13, r14]);
      r13 = r12.useEffect;
      r12 = [];
      r12[0] = r6;
      r6 = make29342(r8);
      r6 = Reflect.apply(r13, r3, [r6, r12]);
      r6 = {onChangeInput: null, nativeRevision: null, focusRevision: null, longText: null};
      r6.onChangeInput = r10;
      r6.nativeRevision = r9;
      r6.focusRevision = r7;
      r9 = r11.span;
      r7 = void 0;
      if (r9) {
        r10 = make29339(r8);
        r9 = make29340(r8);
        r8 = {span: null, onChangeText: null, onOpen: null};
        r11 = r11.span;
        r8.span = r11;
        r8.onChangeText = r10;
        r8.onOpen = r9;
        r7 = r8;
      }
      r6.longText = r7;
      return r6;
    }, env);
  }

  // F29337 · latest
  function make29337(env) {
    return H.capture(function latest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[2];
            r4 = r4.current;
            r5 = r4.controlled;
            if (r5) { block = 71; continue; }
            r5 = r4.draftKey;
            if (!r5) { block = 71; continue; }
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[3];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r6 = r5.draftTextOf;
            r5 = r4.draftKey;
            r7 = Reflect.apply(r6, r2, [r5]);
            block = 77; continue;
          case 71:
            r7 = r4.input;
          case 77:
            r8 = r4.scope;
            r4 = r3[1];
            r5 = r4.current;
            r9 = r5.scope;
            r6 = null;
            if (!(r8 === r9)) { block = 159; continue; }
            r3 = r3[0];
            r6 = null;
            if (!r3) { block = 159; continue; }
            r3 = env.p;
            r9 = r3[0];
            r3 = r3[1];
            r3 = r3[2];
            r2 = void 0;
            r3 = Reflect.apply(r9, r2, [r3]);
            r10 = r3.rebaseLongTextSpan;
            r9 = r5.text;
            r3 = r5.span;
            r6 = Reflect.apply(r10, r2, [r9, r7, r3]);
          case 159:
            r3 = r5.generation;
            r5 = r5.span;
            r0 = 0;
            if (!r5) { block = 184; continue; }
            r0 = 0;
            if (r6) { block = 184; continue; }
            r0 = 1;
          case 184:
            r5 = r3 + r0;
            r3 = {scope: null, text: null, span: null, generation: null};
            r3.scope = r8;
            r3.text = r7;
            r3.span = r6;
            r3.generation = r5;
            r4.current = r3;
            return r3;
        }
      }
    }, env);
  }

  // F29338 · changeInput
  function make29338(env) {
    return H.capture(function changeInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r6 = arg1;
      r3 = r2[7];
      r1 = void 0;
      r4 = Reflect.apply(r3, r1, []);
      r5 = r2[0];
      r3 = null;
      if (r5) {
        r5 = env.p;
        r7 = r5[0];
        r5 = r5[1];
        r5 = r5[2];
        r5 = Reflect.apply(r7, r1, [r5]);
        r7 = r5.longTextSpanForInsertion;
        r5 = r4.text;
        r3 = Reflect.apply(r7, r1, [r5, r6]);
      }
      r4 = r4.generation;
      r0 = 1;
      r8 = r4 + r0;
      r7 = r2[1];
      r5 = {scope: null, text: null, span: null, generation: null};
      r4 = r2[2];
      r9 = r4.current;
      r9 = r9.scope;
      r5.scope = r9;
      r5.text = r6;
      r5.span = r3;
      r5.generation = r8;
      r7.current = r5;
      r5 = r4.current;
      r4 = r5.onChangeInput;
      r4 = Reflect.apply(r4, r5, [r6]);
      if (r3) {
        r3 = r2[5];
        r2 = make35240(r1);
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F29339 · changeOutside
  function make29339(env) {
    return H.capture(function changeOutside(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = r1[7];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r3 = r2.span;
      if (!(r3)) {
        return r0;
      }
      r6 = arg1;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.replaceLongTextOutside;
      r4 = r2.text;
      r3 = r2.span;
      r4 = Reflect.apply(r5, r0, [r4, r3, r6]);
      r3 = r4.text;
      r6 = r4.span;
      r5 = r2.generation;
      r4 = r1[1];
      r2 = {scope: null, text: null, span: null, generation: null};
      r1 = r1[2];
      r7 = r1.current;
      r7 = r7.scope;
      r2.scope = r7;
      r2.text = r3;
      r2.span = r6;
      r2.generation = r5;
      r4.current = r2;
      r2 = r1.current;
      r1 = r2.onChangeInput;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  // F29340 · openEditor
  function make29340(env) {
    return H.capture(function openEditor() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[7];
            r0 = void 0;
            r6 = Reflect.apply(r2, r0, []);
            r3 = r1[0];
            if (!r3) { block = 29; continue; }
            r2 = r6.span;
            if (r2) { block = 31; continue; }
          case 29:
            return r0;
          case 31:
            r4 = H.scope(env);
            r5 = r6.generation;
            r4[0] = r5;
            r2 = {text: null, onSave: null, onClose: null};
            r9 = r6.text;
            r8 = r9.slice;
            r7 = r6.span;
            r7 = r7.start;
            r6 = r6.span;
            r6 = r6.end;
            r6 = Reflect.apply(r8, r9, [r7, r6]);
            r2.text = r6;
            r6 = make35241(r4);
            r2.onSave = r6;
            r6 = make35242(r4);
            r2.onClose = r6;
            r4[1] = r2;
            r4 = r1[3];
            r1 = {request: null, generation: null};
            r1.request = r2;
            r1.generation = r5;
            r4.current = r1;
            r1 = r3.open;
            r1 = Reflect.apply(r1, r3, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F29341
  function make29341(env) {
    return H.capture(function fn29341() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[3];
            r1 = r1.current;
            if (!r1) { block = 80; continue; }
            r3 = r2[1];
            r4 = r3.current;
            r4 = r4.span;
            if (!r4) { block = 54; continue; }
            r4 = r1.generation;
            r3 = r3.current;
            r3 = r3.generation;
            if (r4 === r3) { block = 80; continue; }
          case 54:
            r3 = r2[0];
            r0 = null;
            if (r3 == r0) { block = 80; continue; }
            r2 = r3.close;
            r1 = r1.request;
            r1 = Reflect.apply(r2, r3, [r1]);
          case 80:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29342
  function make29342(env) {
    return H.capture(function fn29342() {
      const value = env[4];
      value.current = true;
      return make35243(env);
    }, env);
  }

  // F35240
  function make35240(env) {
    return H.capture(function fn35240(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F35241 · onSave
  function make35241(env) {
    return H.capture(function onSave(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env.p;
      r2 = r1[7];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r3 = r2.span;
      if (r3) {
        r3 = env;
        r4 = r2.generation;
        r3 = r3[0];
        if (!(!(r4 === r3))) {
          r6 = arg1;
          r3 = env.p.p;
          r4 = r3[0];
          r3 = r3[1];
          r3 = r3[2];
          r3 = Reflect.apply(r4, r0, [r3]);
          r5 = r3.replaceLongTextBlock;
          r4 = r2.text;
          r3 = r2.span;
          r4 = Reflect.apply(r5, r0, [r4, r3, r6]);
          r3 = r4.text;
          r6 = r4.span;
          r5 = r2.generation;
          r4 = r1[1];
          r2 = {scope: null, text: null, span: null, generation: null};
          r1 = r1[2];
          r7 = r1.current;
          r7 = r7.scope;
          r2.scope = r7;
          r2.text = r3;
          r2.span = r6;
          r2.generation = r5;
          r4.current = r2;
          r2 = r1.current;
          r1 = r2.onChangeInput;
          r1 = Reflect.apply(r1, r2, [r3]);
          return r0;
        }
      }
      return r0;
    }, env);
  }

  // F35242 · onClose
  function make35242(env) {
    return H.capture(function onClose() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = true;
      }
      r3 = env.p;
      r5 = r3[3];
      r6 = r5.current;
      r1 = null;
      r2 = r6 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r6.request;
      }
      r6 = env;
      r6 = r6[1];
      if (!(!(r7 === r6))) {
        r5.current = r1;
        r5 = r3[4];
        r5 = r5.current;
        if (r5) {
          if (r4) {
            r4 = r3[6];
            r3 = make37883(r0);
            r3 = Reflect.apply(r4, r0, [r3]);
          }
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F35243
  function make35243(env) {
    return H.capture(function fn35243() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = r2[4];
      r0 = false;
      r1.current = r0;
      r1 = r2[3];
      r1 = r1.current;
      if (r1) {
        r3 = r2[0];
        r0 = null;
        if (!(r3 == r0)) {
          r2 = r3.close;
          r1 = r1.request;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37883
  function make37883(env) {
    return H.capture(function fn37883(arg1) {
      return arg1 + 1;
    }, env);
  }

  return make2855(void 0);
};

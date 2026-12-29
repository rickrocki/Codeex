// Metro 2894 · useChatDragDrop
module.exports = function(H) {
  // F2895
  function make2895(env) {
    return H.capture(function module2894(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.dragHintStyles = void 0;
      exports.useChatDragDrop = make18694(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const get_StyleSheet = imported2.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value4 = {overlay: null, pill: null, label: null};
      const value5 = {position: "absolute", left: 0, right: 0, alignItems: "center", zIndex: 6};
      value4.overlay = value5;
      const value6 = {paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, borderCurve: "continuous", borderWidth: 1};
      value4.pill = value6;
      const value7 = {fontSize: 13, lineHeight: 18};
      value4.label = value7;
      const value8 = Reflect.apply(get_create, get_StyleSheet, [value4]);
      exports.dragHintStyles = value8;
      return void 0;
    }, env);
  }

  // F18694 · useChatDragDrop
  function make18694(env) {
    return H.capture(function useChatDragDrop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r6 = env;
      r4 = H.scope(env);
      r5 = arg1;
      r16 = r5.enabled;
      r4[0] = r16;
      r13 = r5.onDropLocalFiles;
      r12 = r5.updateDraft;
      r10 = r5.draftKey;
      r4[1] = r10;
      r0 = void 0;
      r4[2] = r0;
      r4[3] = r0;
      r4[4] = r0;
      r4[5] = r0;
      r4[6] = r0;
      r4[7] = r0;
      r8 = r6[0];
      r7 = r6[1];
      r5 = r7[2];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = r5.usePageVisible;
      r15 = Reflect.apply(r5, r0, []);
      r4[2] = r15;
      r1 = !r13;
      r5 = !r1;
      if (r5) {
        r7 = r7[3];
        r7 = Reflect.apply(r8, r0, [r7]);
        r7 = r7.isDragDropSupported;
        r5 = Reflect.apply(r7, r0, []);
      }
      if (r5) {
        r5 = r16;
      }
      if (r5) {
        r5 = r15;
      }
      r4[3] = r5;
      r9 = r6[2];
      r6 = r9.useRef;
      r1 = null;
      r8 = Reflect.apply(r6, r0, [r1]);
      r4[4] = r8;
      r6 = r9.useState;
      r1 = false;
      r7 = Reflect.apply(r6, r0, [r1]);
      r14 = r7;
      r6 = H.begin(r14);
      r7 = r14;
      step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
      r7 = r6;
      r2 = r7 === r0;
      r7 = void 0;
      if (!(r2)) {
        r7 = r11;
      }
      r11 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
        r17 = r6;
        r3 = r17 === r0;
        r11 = void 0;
        r2 = r3;
        if (!(r3)) {
          r11 = r14;
          r2 = r3;
        }
      }
      r4[5] = r11;
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = r9.useState;
      r6 = Reflect.apply(r6, r0, [r1]);
      r17 = r6;
      r11 = H.begin(r17);
      r6 = r17;
      step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
      r6 = r11;
      r1 = r6 === r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r14;
      }
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
        r18 = r11;
        r2 = r18 === r0;
        r14 = void 0;
        r1 = r2;
        if (!(r2)) {
          r14 = r17;
          r1 = r2;
        }
      }
      r4[6] = r14;
      if (!(r1)) {
        H.close(r11, false);
      }
      r14 = r9.useEffect;
      r11 = [];
      r11[0] = r16;
      r11[1] = r15;
      r11[2] = r10;
      r10 = make29533(r4);
      r10 = Reflect.apply(r14, r0, [r10, r11]);
      r11 = r9.useRef;
      r10 = {onDropLocalFiles: null, updateDraft: null};
      r10.onDropLocalFiles = r13;
      r10.updateDraft = r12;
      r11 = Reflect.apply(r11, r0, [r10]);
      r4[7] = r11;
      r10 = {onDropLocalFiles: null, updateDraft: null};
      r10.onDropLocalFiles = r13;
      r10.updateDraft = r12;
      r11.current = r10;
      r10 = r9.useEffect;
      r9 = [];
      r9[0] = r5;
      r4 = make29534(r4);
      r4 = Reflect.apply(r10, r0, [r4, r9]);
      r4 = {dropZoneRef: null, dragOver: null, dragDropEnabled: null};
      r4.dropZoneRef = r8;
      if (!(r7)) {
        r7 = r6;
      }
      r4.dragOver = r7;
      if (!(r5)) {
        r5 = r6;
      }
      r4.dragDropEnabled = r5;
      return r4;
    }, env);
  }

  // F29533
  function make29533(env) {
    return H.capture(function fn29533() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[0];
            if (!r1) { block = 24; continue; }
            r1 = r2[2];
            if (!r1) { block = 24; continue; }
            r4 = r2[1];
            if (r4) { block = 28; continue; }
          case 24:
            r0 = void 0;
            return r0;
          case 28:
            r1 = H.scope(env);
            r3 = env.p;
            r5 = r3[0];
            r3 = r3[1];
            r6 = r3[4];
            r0 = void 0;
            r6 = Reflect.apply(r5, r0, [r6]);
            r7 = r6.registerDirectoryDropTarget;
            r6 = {key: null, measure: null};
            r6.key = r4;
            r8 = make35343(r2);
            r6.measure = r8;
            r6 = Reflect.apply(r7, r0, [r6]);
            r1[0] = r6;
            r3 = r3[4];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.subscribeDirectoryDragOver;
            r2 = r2[6];
            r2 = Reflect.apply(r3, r0, [r4, r2]);
            r1[1] = r2;
            r1 = make35344(r1);
            return r1;
        }
      }
    }, env);
  }

  // F29534
  function make29534(env) {
    return H.capture(function fn29534() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[3];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r1 = H.scope(env);
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[3];
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.attachDropZone;
      r5 = r2[4];
      r5 = r5.current;
      r5 = Reflect.apply(r6, r0, [r5]);
      r1[0] = r5;
      r5 = r3[3];
      r5 = Reflect.apply(r4, r0, [r5]);
      r6 = r5.subscribeDragOver;
      r5 = r2[5];
      r5 = Reflect.apply(r6, r0, [r5]);
      r1[1] = r5;
      r3 = r3[3];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.subscribeDragDrop;
      r2 = make35345(r2);
      r2 = Reflect.apply(r3, r0, [r2]);
      r1[2] = r2;
      r1 = make35346(r1);
      return r1;
    }, env);
  }

  // F35343 · measure
  function make35343(env) {
    return H.capture(function measure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(null);
      r1 = arg1;
      r2[0] = r1;
      r1 = env;
      r1 = r1[4];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = r4.measureInWindow;
        r2 = make37909(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F35344
  function make35344(env) {
    return H.capture(function fn35344() {
      const value = env[0];
      value();
      const value2 = env[1];
      value2();
      const get_p = env.p;
      const value3 = get_p[6];
      value3(false);
      return void 0;
    }, env);
  }

  // F35345
  function make35345(env) {
    return H.capture(function fn35345(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r5 = env.p;
      r3 = H.scope(r5);
      r7 = arg1;
      r3[0] = r7;
      r6 = r5[0];
      r5 = r5[1];
      r5 = r5[3];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.droppedFilesOf;
      r8 = Reflect.apply(r5, r1, [r7]);
      r5 = r8.length;
      r0 = 0;
      if (!(!(r5 > r0))) {
        r5 = r4[7];
        r6 = r5.current;
        r5 = r6.onDropLocalFiles;
        r2 = null;
        if (!(r5 == r2)) {
          r5 = Reflect.apply(r5, r6, [r8]);
        }
      }
      r6 = r7.some;
      r5 = make37910(r1);
      r5 = Reflect.apply(r6, r7, [r5]);
      if (r5) {
        r4 = r4[7];
        r5 = r4.current;
        r4 = r5.updateDraft;
        r3 = make37911(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      return r1;
    }, env);
  }

  // F35346
  function make35346(env) {
    return H.capture(function fn35346() {
      const value = env[2];
      value();
      const value2 = env[1];
      value2();
      const value3 = env[0];
      value3();
      const get_p = env.p;
      const value4 = get_p[5];
      value4(false);
      return void 0;
    }, env);
  }

  // F37909
  function make37909(env) {
    return H.capture(function fn37909(arg1, arg2, arg3, arg4) {
      const value = env[0];
      const value2 = {x: null, y: null, width: null, height: null};
      value2.x = arg1;
      value2.y = arg2;
      value2.width = arg3;
      value2.height = arg4;
      return value(value2);
    }, env);
  }

  // F37910
  function make37910(env) {
    return H.capture(function fn37910(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = arg1;
      r2 = r1.kind;
      r0 = "text";
      r0 = r2 === r0;
      if (r0) {
        r2 = r1.text;
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F37911
  function make37911(env) {
    return H.capture(function fn37911(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_appendDroppedText = value4.appendDroppedText;
      const value5 = env[0];
      return get_appendDroppedText(arg1, value5);
    }, env);
  }

  return make2895(void 0);
};

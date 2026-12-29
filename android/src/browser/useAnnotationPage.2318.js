// Metro 2318 · useAnnotationPage
module.exports = function(H) {
  // F2319
  function make2319(env) {
    return H.capture(function module2318(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.annotationBootScript = make16227(scope);
      exports.consumeAnnotationMessage = make16230(scope);
      exports.restoreAnnotation = make16229(scope);
      exports.useAnnotationPage = make16228(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F16227 · annotationBootScript
  function make16227(env) {
    return H.capture(function annotationBootScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[1];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r4 = r1.isPreviewUrl;
      r1 = arg1;
      r4 = Reflect.apply(r4, r0, [r1]);
      r1 = "";
      if (r4) {
        r2 = r2[2];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.previewAnnotationScript;
        r1 = Reflect.apply(r2, r0, []);
      }
      return r1;
    }, env);
  }

  // F16228 · useAnnotationPage
  function make16228(env) {
    return H.capture(function useAnnotationPage(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = H.scope(env);
            r10 = arg1;
            r6[0] = r10;
            r9 = arg2;
            r6[1] = r9;
            r4 = arg3;
            r6[2] = r4;
            r5 = r3[0];
            r2 = r3[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.c;
            r0 = 14;
            r8 = Reflect.apply(r2, r1, [r0]);
            r2 = r8[0];
            if (!(r2 === r4)) { block = 73; continue; }
            r12 = r8[1];
            block = 94; continue;
          case 73:
            r2 = make26720(r6);
            r0 = 0;
            r8[r0] = r4;
            r0 = 1;
            r8[r0] = r2;
            r12 = r2;
          case 94:
            r6[3] = r12;
            r2 = r8[2];
            if (!(r2 === r9)) { block = 120; continue; }
            r2 = r8[3];
            if (!(r2 === r12)) { block = 120; continue; }
            r2 = r8[4];
            block = 149; continue;
          case 120:
            r4 = make26721(r6);
            r0 = 2;
            r8[r0] = r9;
            r0 = 3;
            r8[r0] = r12;
            r0 = 4;
            r8[r0] = r4;
            r2 = r4;
          case 149:
            r6[4] = r2;
            r4 = r8[5];
            if (!(r4 === r10)) { block = 187; continue; }
            r4 = r8[6];
            if (!(r4 === r12)) { block = 187; continue; }
            r4 = r8[7];
            if (!(r4 === r2)) { block = 187; continue; }
            r7 = r8[8];
            r5 = r8[9];
            block = 249; continue;
          case 187:
            r4 = make26722(r6);
            r11 = [];
            r11[0] = r10;
            r11[1] = r12;
            r11[2] = r2;
            r0 = 5;
            r8[r0] = r10;
            r0 = 6;
            r8[r0] = r12;
            r0 = 7;
            r8[r0] = r2;
            r0 = 8;
            r8[r0] = r4;
            r0 = 9;
            r8[r0] = r11;
            r5 = r11;
            r7 = r4;
          case 249:
            r3 = r3[2];
            r4 = r3.useEffect;
            r4 = Reflect.apply(r4, r1, [r7, r5]);
            r4 = r8[10];
            if (!(r4 === r10)) { block = 290; continue; }
            r4 = r8[11];
            if (!(r4 === r9)) { block = 290; continue; }
            r5 = r8[12];
            r4 = r8[13];
            block = 341; continue;
          case 290:
            r6 = make26723(r6);
            r7 = [];
            r7[0] = r10;
            r7[1] = r9;
            r0 = 10;
            r8[r0] = r10;
            r0 = 11;
            r8[r0] = r9;
            r0 = 12;
            r8[r0] = r6;
            r0 = 13;
            r8[r0] = r7;
            r4 = r7;
            r5 = r6;
          case 341:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r5, r4]);
            return r2;
        }
      }
    }, env);
  }

  // F16229 · restoreAnnotation
  function make16229(env) {
    return H.capture(function restoreAnnotation(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[0];
      r2 = r2[1];
      r3 = r2[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.isPreviewUrl;
      r3 = arg2;
      r3 = Reflect.apply(r5, r0, [r3]);
      if (!(r3)) {
        return r0;
      }
      r3 = arg1;
      r5 = arg3;
      r6 = r2[2];
      r6 = Reflect.apply(r4, r0, [r6]);
      r6 = r6.previewAnnotationScript;
      r6 = Reflect.apply(r6, r0, []);
      r6 = Reflect.apply(r3, r0, [r6]);
      if (r5) {
        r5 = r2[4];
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = r5.getAnnotation;
        r5 = Reflect.apply(r5, r0, []);
        r5 = r5.annotating;
        if (r5) {
          r2 = r2[2];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.previewAnnotateSetOnScript;
          r1 = true;
          r2 = Reflect.apply(r2, r0, [r1]);
          r2 = Reflect.apply(r3, r0, [r2]);
        }
      }
      return r0;
    }, env);
  }

  // F16230 · consumeAnnotationMessage
  function make16230(env) {
    return H.capture(function consumeAnnotationMessage(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg2;
            r4 = r2[0];
            r2 = r2[1];
            r3 = r2[2];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.PREVIEW_ANNOTATE_PICK_KIND;
            if (r5 === r3) { block = 57; continue; }
            r3 = r2[2];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.PREVIEW_ANNOTATE_EXIT_KIND;
            if (!(r5 === r3)) { block = 213; continue; }
          case 57:
            r3 = arg3;
            if (r3) { block = 67; continue; }
            r1 = true;
            return r1;
          case 67:
            r7 = arg4;
            r3 = r2[2];
            r3 = Reflect.apply(r4, r0, [r3]);
            r6 = r3.previewAnnotationMessageAllowed;
            r3 = r2[4];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.getAnnotation;
            r3 = Reflect.apply(r3, r0, []);
            r3 = r3.annotating;
            r3 = Reflect.apply(r6, r0, [r3, r7]);
            if (r3) { block = 123; continue; }
            r1 = true;
            return r1;
          case 123:
            r3 = r2[2];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.PREVIEW_ANNOTATE_PICK_KIND;
            if (r5 === r3) { block = 163; continue; }
            r3 = r2[4];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.cancel;
            r3 = Reflect.apply(r3, r0, []);
            block = 209; continue;
          case 163:
            r5 = arg1;
            r3 = r2[2];
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.previewAnnotationPickOf;
            r3 = Reflect.apply(r3, r0, [r5]);
            if (!r3) { block = 209; continue; }
            r2 = r2[4];
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.selectPick;
            r2 = Reflect.apply(r2, r0, [r3]);
          case 209:
            r0 = true;
            return r0;
          case 213:
            r0 = false;
            return r0;
        }
      }
    }, env);
  }

  // F26720 · t0
  function make26720(env) {
    return H.capture(function t0() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_isPreviewUrl = value4.isPreviewUrl;
      const value5 = env[2];
      const get_current = value5.current;
      return get_isPreviewUrl(get_current);
    }, env);
  }

  // F26721 · t1
  function make26721(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = arg1;
      if (r3) {
        r2 = r1[3];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        if (!(r2)) {
          return r0;
        }
      }
      r2 = r1[1];
      r1 = env.p;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.previewAnnotateSetOnScript;
      r1 = Reflect.apply(r1, r0, [r3]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26722 · t2
  function make26722(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[0];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[4];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.registerAnnotationPage;
      r1 = {isPreview: null, setAnnotating: null};
      r4 = r3[3];
      r1.isPreview = r4;
      r3 = r3[4];
      r1.setAnnotating = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F26723 · t4
  function make26723(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      if (!(r3)) {
        r3 = r2[1];
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.previewAnnotateSetOnScript;
        r1 = false;
        r2 = Reflect.apply(r2, r0, [r1]);
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2319(void 0);
};

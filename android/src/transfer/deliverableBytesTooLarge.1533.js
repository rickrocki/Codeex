// Metro 1533 · deliverableBytesTooLarge
module.exports = function(H) {
  // F1534
  function make1534(env) {
    return H.capture(function module1533(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_DELIVERABLE_BYTES = void 0;
      exports.MAX_OFFICE_PREVIEW_BYTES = void 0;
      exports.PDF_RANGE_MIN_BYTES = void 0;
      exports.TEXT_PREVIEW_RANGE_BYTES = void 0;
      exports.deliverableBytesTooLarge = make11132(scope);
      exports.deliverableOpenPlanOf = make11134(scope);
      exports.officePreviewTooLarge = make11133(scope);
      exports.MAX_DELIVERABLE_BYTES = 209715200;
      scope[0] = 209715200;
      exports.MAX_OFFICE_PREVIEW_BYTES = 20971520;
      scope[1] = 20971520;
      exports.PDF_RANGE_MIN_BYTES = 8388608;
      scope[2] = 8388608;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_TEXT_PREVIEW_MAX_BYTES = imported.TEXT_PREVIEW_MAX_BYTES;
      exports.TEXT_PREVIEW_RANGE_BYTES = get_TEXT_PREVIEW_MAX_BYTES;
      scope[3] = get_TEXT_PREVIEW_MAX_BYTES;
      return void 0;
    }, env);
  }

  // F11132 · deliverableBytesTooLarge
  function make11132(env) {
    return H.capture(function deliverableBytesTooLarge(arg1) {
      const value = env[0];
      return arg1 > value;
    }, env);
  }

  // F11133 · officePreviewTooLarge
  function make11133(env) {
    return H.capture(function officePreviewTooLarge(arg1, arg2) {
      var r0, r1, r2;
      r2 = "pdf";
      r1 = arg2;
      if (!(r1 === r2)) {
        r2 = env;
        r1 = arg1;
        r0 = r2[1];
        r0 = r1 > r0;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F11134 · deliverableOpenPlanOf
  function make11134(env) {
    return H.capture(function deliverableOpenPlanOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = "archive";
            if (r4 === r3) { block = 338; continue; }
            r3 = "other";
            if (r4 === r3) { block = 338; continue; }
            r3 = arg2;
            r6 = typeof r3 === "number";
            if (!(typeof r3 === "number")) { block = 59; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Number");
            r5 = r7.isFinite;
            r6 = Reflect.apply(r5, r7, [r3]);
          case 59:
            if (!r6) { block = 68; continue; }
            r0 = 0;
            r6 = r3 >= r0;
          case 68:
            r5 = env;
            if (!r6) { block = 85; continue; }
            r1 = r5[0];
            if (r3 > r1) { block = 326; continue; }
          case 85:
            if (!r6) { block = 107; continue; }
            r7 = "pdf";
            if (!(r4 === r7)) { block = 107; continue; }
            r1 = r5[2];
            if (r3 > r1) { block = 314; continue; }
          case 107:
            if (!r6) { block = 154; continue; }
            r7 = "docx";
            r1 = r4 === r7;
            if (r1) { block = 129; continue; }
            r7 = "xlsx";
            r1 = r4 === r7;
          case 129:
            if (r1) { block = 140; continue; }
            r7 = "pptx";
            r1 = r4 === r7;
          case 140:
            if (!r1) { block = 154; continue; }
            r1 = r5[1];
            if (r3 > r1) { block = 302; continue; }
          case 154:
            if (!r6) { block = 231; continue; }
            r0 = 0;
            if (r3 === r0) { block = 231; continue; }
            r3 = "video";
            if (r4 === r3) { block = 219; continue; }
            r3 = "audio";
            if (r4 === r3) { block = 219; continue; }
            r3 = "text";
            if (r4 === r3) { block = 199; continue; }
            r3 = {mode: "whole"};
            return r3;
          case 199:
            r3 = {mode: "whole", rangeBytes: null};
            r6 = r5[3];
            r3.rangeBytes = r6;
            return r3;
          case 219:
            r3 = {mode: "stream"};
            return r3;
          case 231:
            r3 = "video";
            if (r4 === r3) { block = 290; continue; }
            r3 = "audio";
            if (r4 === r3) { block = 290; continue; }
            r3 = "text";
            if (r4 === r3) { block = 267; continue; }
            r3 = {mode: "whole"};
            block = 288; continue;
          case 267:
            r4 = {mode: "whole", rangeBytes: null};
            r5 = r5[3];
            r4.rangeBytes = r5;
            r3 = r4;
          case 288:
            block = 300; continue;
          case 290:
            r3 = {mode: "stream"};
          case 300:
            return r3;
          case 302:
            r3 = {mode: "save-only", reason: "office-preview"};
            return r3;
          case 314:
            r3 = {mode: "pdf-range"};
            return r3;
          case 326:
            r3 = {mode: "save-only", reason: "too-large"};
            return r3;
          case 338:
            r3 = {mode: "save-only", reason: "unsupported"};
            return r3;
        }
      }
    }, env);
  }

  return make1534(void 0);
};

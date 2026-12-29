// Metro 2319 · previewAnnotateSetOnScript
module.exports = function(H) {
  // F2320
  function make2320(env) {
    return H.capture(function module2319(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make16235(void 0);
      scope[3] = make16236(void 0);
      scope[4] = make16237(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PREVIEW_ANNOTATE_EXIT_KIND = void 0;
      exports.PREVIEW_ANNOTATE_PICK_KIND = void 0;
      exports.previewAnnotateSetOnScript = make16233(void 0);
      exports.previewAnnotationMessageAllowed = make16231(void 0);
      exports.previewAnnotationPickOf = make16234(scope);
      exports.previewAnnotationScript = make16232(scope);
      exports.PREVIEW_ANNOTATE_PICK_KIND = "preview-annotation-pick";
      scope[0] = "preview-annotation-pick";
      exports.PREVIEW_ANNOTATE_EXIT_KIND = "preview-annotation-exit";
      scope[1] = "preview-annotation-exit";
      return void 0;
    }, env);
  }

  // F16231 · previewAnnotationMessageAllowed
  function make16231(env) {
    return H.capture(function previewAnnotationMessageAllowed(arg1, arg2) {
      var r0, r1, r2;
      r0 = true;
      r2 = arg1;
      r0 = r2 === r0;
      if (r0) {
        r2 = arg2;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F16232 · previewAnnotationScript
  function make16232(env) {
    return H.capture(function previewAnnotationScript() {
      const value = env[0];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value2 = Reflect.apply(get_stringify, global_JSON, [value]);
      const get_replace = value2.replace;
      const value3 = new RegExp("<", "g");
      const value4 = Reflect.apply(get_replace, value2, [value3, "\\u003c"]);
      const get_replace2 = value4.replace;
      const value5 = new RegExp("\\u2028", "g");
      const value6 = Reflect.apply(get_replace2, value4, [value5, "\\u2028"]);
      const get_replace3 = value6.replace;
      const value7 = new RegExp("\\u2029", "g");
      const value8 = Reflect.apply(get_replace3, value6, [value7, "\\u2029"]);
      const value9 = env[1];
      const global_JSON2 = H.globalValue("JSON");
      const get_stringify2 = global_JSON2.stringify;
      const value10 = Reflect.apply(get_stringify2, global_JSON2, [value9]);
      const get_replace4 = value10.replace;
      const value11 = new RegExp("<", "g");
      const value12 = Reflect.apply(get_replace4, value10, [value11, "\\u003c"]);
      const get_replace5 = value12.replace;
      const value13 = new RegExp("\\u2028", "g");
      const value14 = Reflect.apply(get_replace5, value12, [value13, "\\u2028"]);
      const get_replace6 = value14.replace;
      const value15 = new RegExp("\\u2029", "g");
      const value16 = Reflect.apply(get_replace6, value14, [value15, "\\u2029"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value17 = H.text[48];
      return Reflect.apply(get_concat, "(function () {\n  try {\n    if (window.__dshAnnotate) return;\n    var PICK = ", [value8, ";\n    var EXIT = ", value16, value17]);
    }, env);
  }

  // F16233 · previewAnnotateSetOnScript
  function make16233(env) {
    return H.capture(function previewAnnotateSetOnScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = "false";
      r0 = arg1;
      if (r0) {
        r3 = "true";
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ");\n  } catch (e) {}\n})(); true;";
      r0 = "(function () {\n  try {\n    var api = window.__dshAnnotate;\n    if (api && typeof api.setOn === 'function') api.setOn(";
      r0 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F16234 · previewAnnotationPickOf
  function make16234(env) {
    return H.capture(function previewAnnotationPickOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r6 = void 0;
              r4 = void 0;
              r2 = void 0;
              if (!(typeof r7 === "string")) { block = 280; continue; }
              if (!r7) { block = 280; continue; }
              r0 = null;
              r4 = null;
              handler = 276;
              r3 = globalThis;
              r5 = H.globalValue("JSON");
              r1 = r5.parse;
              r5 = Reflect.apply(r1, r5, [r7]);
              r2 = r5;
              r1 = null;
              if (!r5) { block = 93; continue; }
              r5 = r2;
              r1 = null;
              if (!(typeof r5 === "object")) { block = 93; continue; }
              r7 = H.globalValue("Array");
              r5 = r7.isArray;
              r3 = r2;
              r3 = Reflect.apply(r5, r7, [r3]);
              r1 = null;
              if (r3) { block = 93; continue; }
              r1 = r2;
            case 93:
              handler = 276;
              r4 = r1;
              handler = -1;
              r1 = r4;
              if (!r1) { block = 274; continue; }
              r2 = env;
              r1 = r4;
              r3 = r1.kind;
              r1 = r2[0];
              if (!(r3 === r1)) { block = 274; continue; }
              r5 = r2[2];
              r1 = r4;
              r3 = r1.selector;
              r8 = Reflect.apply(r5, r6, [r3]);
              r1 = r1.label;
              r7 = Reflect.apply(r5, r6, [r1]);
              if (!r8) { block = 161; continue; }
              if (r7) { block = 163; continue; }
            case 161:
              handler = -1;
              return r0;
            case 163:
              handler = -1;
              r9 = r2[3];
              r1 = r4;
              r3 = r1.rect;
              r3 = Reflect.apply(r9, r6, [r3]);
              r2 = r2[4];
              r1 = r1.viewport;
              r2 = Reflect.apply(r2, r6, [r1]);
              if (!r3) { block = 222; continue; }
              if (!r2) { block = 222; continue; }
              r1 = r2.width;
              r9 = 0;
              if (!(r1 > r9)) { block = 222; continue; }
              r1 = r2.height;
              if (r1 > r9) { block = 224; continue; }
            case 222:
              handler = -1;
              return r0;
            case 224:
              handler = -1;
              r1 = {selector: null, label: null, text: null, rect: null, viewport: null};
              r1.selector = r8;
              r1.label = r7;
              r4 = r4.text;
              r4 = Reflect.apply(r5, r6, [r4]);
              if (!(r4 == r0)) { block = 260; continue; }
              r4 = "";
            case 260:
              handler = -1;
              r1.text = r4;
              r1.rect = r3;
              r1.viewport = r2;
              return r1;
            case 274:
              handler = -1;
              return r0;
            case 276:
              handler = -1;
              r1 = caught;
              return r0;
            case 280:
              handler = -1;
              r0 = null;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F16235 · textField
  function make16235(env) {
    return H.capture(function textField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r1 = null;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r2 = Reflect.apply(r2, r3, []);
        r1 = null;
        if (r2) {
          r2 = r3.trim;
          r1 = Reflect.apply(r2, r3, []);
        }
      }
      return r1;
    }, env);
  }

  // F16236 · rectOf
  function make16236(env) {
    return H.capture(function rectOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r6 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r1]);
          if (!(r2)) {
            r2 = r1.x;
            r0 = null;
            r5 = null;
            if (!(!(typeof r2 === "number"))) {
              r4 = H.globalValue("Number");
              r3 = r4.isFinite;
              r3 = Reflect.apply(r3, r4, [r2]);
              r5 = null;
              if (r3) {
                r5 = r2;
              }
            }
            r2 = r1.y;
            r4 = null;
            if (!(!(typeof r2 === "number"))) {
              r7 = H.globalValue("Number");
              r3 = r7.isFinite;
              r3 = Reflect.apply(r3, r7, [r2]);
              r4 = null;
              if (r3) {
                r4 = r2;
              }
            }
            r2 = r1.width;
            r3 = null;
            if (!(!(typeof r2 === "number"))) {
              r8 = H.globalValue("Number");
              r7 = r8.isFinite;
              r7 = Reflect.apply(r7, r8, [r2]);
              r3 = null;
              if (r7) {
                r3 = r2;
              }
            }
            r1 = r1.height;
            r2 = null;
            if (!(!(typeof r1 === "number"))) {
              r7 = H.globalValue("Number");
              r6 = r7.isFinite;
              r6 = Reflect.apply(r6, r7, [r1]);
              r2 = null;
              if (r6) {
                r2 = r1;
              }
            }
            if (!(r5 == r0)) {
              if (!(r4 == r0)) {
                if (!(r3 == r0)) {
                  if (!(r2 == r0)) {
                    r1 = {x: null, y: null, width: null, height: null};
                    r1.x = r5;
                    r1.y = r4;
                    r1.width = r3;
                    r1.height = r2;
                    return r1;
                  }
                }
              }
            }
            return r0;
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F16237 · sizeOf
  function make16237(env) {
    return H.capture(function sizeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r4 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r1]);
          if (!(r2)) {
            r2 = r1.width;
            r0 = null;
            r3 = null;
            if (!(!(typeof r2 === "number"))) {
              r6 = H.globalValue("Number");
              r5 = r6.isFinite;
              r5 = Reflect.apply(r5, r6, [r2]);
              r3 = null;
              if (r5) {
                r3 = r2;
              }
            }
            r1 = r1.height;
            r2 = null;
            if (!(!(typeof r1 === "number"))) {
              r5 = H.globalValue("Number");
              r4 = r5.isFinite;
              r4 = Reflect.apply(r4, r5, [r1]);
              r2 = null;
              if (r4) {
                r2 = r1;
              }
            }
            if (!(r3 == r0)) {
              if (!(r2 == r0)) {
                r1 = {width: null, height: null};
                r1.width = r3;
                r1.height = r2;
                return r1;
              }
            }
            return r0;
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  return make2320(void 0);
};

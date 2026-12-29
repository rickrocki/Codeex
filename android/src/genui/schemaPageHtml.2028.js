// Metro 2028 · schemaPageHtml
module.exports = function(H) {
  // F2029
  function make2029(env) {
    return H.capture(function module2028(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.schemaPageHtml = make14355(void 0);
      return void 0;
    }, env);
  }

  // F14355 · schemaPageHtml
  function make14355(env) {
    return H.capture(function schemaPageHtml(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      r2 = arg1;
      r4 = r2.content;
      r1 = r2.generating;
      r0 = r2.tokens;
      r15 = r2.runtime;
      r14 = r0.background;
      r13 = r0.text;
      r5 = r0.mode;
      r0 = globalThis;
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r6 = Reflect.apply(r2, r3, [r5]);
      r3 = r6.replace;
      r5 = "\\u003c";
      r2 = new RegExp("<", "g");
      r12 = Reflect.apply(r3, r6, [r2, r5]);
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r4 = Reflect.apply(r2, r3, [r4]);
      r3 = r4.replace;
      r2 = new RegExp("<", "g");
      r11 = Reflect.apply(r3, r4, [r2, r5]);
      r10 = "false";
      if (r1) {
        r10 = "true";
      }
      r0 = H.globalValue("HermesInternal");
      r9 = r0.concat;
      r16 = ");\n  })();\n</script>\n</body>\n</html>";
      r18 = ", ";
      r20 = ");\n    api.render(";
      r22 = "</script>\n<script>\n  (function () {\n    var api = window.__dshGenui;\n    if (!api) return;\n    api.theme(";
      r23 = H.text[34];
      r24 = "</script>\n<script>";
      r26 = "; }\n  body { -webkit-text-size-adjust: 100%; overflow-x: hidden; }\n  #root { padding: 0; }\n  /* 运行时自己的容器是行内块，给它撑满宽度，卡片才跟气泡同宽。 */\n  dsh-genui-card, .tg-config-provider { display: block; width: 100%; box-sizing: border-box; }\n  * { max-width: 100%; }\n</style>\n</head>\n<body>\n<div id=\"root\"></div>\n<script>";
      r28 = "; color: ";
      r30 = "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no\" />\n<style>\n  html, body { margin: 0; padding: 0; background: ";
      r29 = r14;
      r27 = r13;
      r25 = r15;
      r21 = r12;
      r19 = r11;
      r17 = r10;
      r0 = Reflect.apply(r9, r30, [r29, r28, r27, r26, r25, r24, r23, r22, r21, r20, r19, r18, r17, r16]);
      return r0;
    }, env);
  }

  return make2029(void 0);
};

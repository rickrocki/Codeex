// Metro 2315 · contextMenuOf
module.exports = function(H) {
  // F2316
  function make2316(env) {
    return H.capture(function module2315(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make16220(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CONTEXT_MENU_KIND = void 0;
      exports.contextMenuOf = make16221(scope);
      exports.contextMenuScript = make16222(scope);
      exports.CONTEXT_MENU_KIND = "dsh-context-menu";
      scope[0] = "dsh-context-menu";
      scope[1] = 120;
      const value2 = new RegExp("^https?:\\/\\/", "i");
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F16220 · absoluteHttpUrl
  function make16220(env) {
    return H.capture(function absoluteHttpUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r1 = void 0;
              if (!(typeof r2 === "string")) { block = 122; continue; }
              r0 = r2.trim;
              r0 = Reflect.apply(r0, r2, []);
              if (!r0) { block = 45; continue; }
              r2 = env;
              r3 = r2[2];
              r2 = r3.test;
              r2 = Reflect.apply(r2, r3, [r0]);
              if (r2) { block = 49; continue; }
            case 45:
              handler = -1;
              r2 = null;
              return r2;
            case 49:
              handler = 116;
              r2 = globalThis;
              r2 = H.globalValue("URL");
              r3 = void 0;
              r5 = r3;
              r4 = r0;
              r2 = Reflect.construct(r2, [r4]);
              r2 = H.isObject(r2) ? r2 : r3;
              r1 = r2;
              r3 = r2.protocol;
              r2 = "http:";
              if (r3 === r2) { block = 110; continue; }
              r2 = r1.protocol;
              r1 = "https:";
              if (!(r2 === r1)) { block = 112; continue; }
            case 110:
              handler = -1;
              return r0;
            case 112:
              handler = -1;
              r0 = null;
              return r0;
            case 116:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 122:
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

  // F16221 · contextMenuOf
  function make16221(env) {
    return H.capture(function contextMenuOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r1 = void 0;
              handler = 219;
              r6 = arg1;
              r0 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.parse;
              r2 = H.globalValue("String");
              r2 = Reflect.apply(r2, r3, [r6]);
              r1 = Reflect.apply(r4, r5, [r2]);
              handler = -1;
              r2 = r1;
              if (!r2) { block = 215; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 215; continue; }
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r2 = r1;
              r2 = Reflect.apply(r4, r5, [r2]);
              if (r2) { block = 215; continue; }
              r4 = env;
              r5 = r1.kind;
              r2 = r4[0];
              if (!(r5 === r2)) { block = 211; continue; }
              r2 = r4[3];
              r5 = r1.url;
              r5 = Reflect.apply(r2, r3, [r5]);
              r7 = null;
              if (r5) { block = 118; continue; }
              return r7;
            case 118:
              handler = -1;
              r6 = r1.text;
              r7 = r6 == r7;
              r6 = "";
              if (r7) { block = 150; continue; }
              r7 = H.globalValue("String");
              r0 = r1.text;
              r6 = Reflect.apply(r7, r3, [r0]);
            case 150:
              handler = -1;
              r0 = {url: null, text: null, imageUrl: null};
              r0.url = r5;
              r5 = r6.trim;
              r7 = Reflect.apply(r5, r6, []);
              r6 = r7.slice;
              r5 = r4[1];
              r4 = 0;
              r4 = Reflect.apply(r6, r7, [r4, r5]);
              r0.text = r4;
              r1 = r1.imageUrl;
              r1 = Reflect.apply(r2, r3, [r1]);
              r0.imageUrl = r1;
              return r0;
            case 211:
              handler = -1;
              r0 = null;
              return r0;
            case 215:
              handler = -1;
              r0 = null;
              return r0;
            case 219:
              handler = -1;
              r0 = caught;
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

  // F16222 · contextMenuScript
  function make16222(env) {
    return H.capture(function contextMenuScript() {
      const value = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = H.text[45];
      return Reflect.apply(get_concat, value2, [value, "',\n          url: target.url,\n          text: target.text,\n          imageUrl: target.imageUrl\n        }));\n        return true;\n      } catch (e) {\n        return false;\n      }\n    }\n\n    function cancel() {\n      active = false;\n      if (timer !== null) {\n        clearTimeout(timer);\n        timer = null;\n      }\n    }\n\n    function onTouchStart(event) {\n      cancel();\n      var touch = null;\n      if (event.touches && event.touches.length) touch = event.touches[0];\n      if (!touch) return;\n      if (isEditable(event.target)) return;\n      active = true;\n      startX = touch.clientX;\n      startY = touch.clientY;\n      var x = startX;\n      var y = startY;\n      timer = setTimeout(function () {\n        timer = null;\n        if (!active) return;\n        active = false;\n        var el = null;\n        try {\n          el = document.elementFromPoint(x, y);\n        } catch (e) {\n          el = null;\n        }\n        report(targetOf(el));\n      }, HOLD_MS);\n    }\n\n    function onTouchMove(event) {\n      if (!active) return;\n      var touch = null;\n      if (event.touches && event.touches.length) touch = event.touches[0];\n      if (!touch) return;\n      var dx = touch.clientX - startX;\n      var dy = touch.clientY - startY;\n      if (dx * dx + dy * dy > MOVE_LIMIT * MOVE_LIMIT) cancel();\n    }\n\n    function onContextMenu(event) {\n      var target = targetOf(event.target);\n      if (!target) return;\n      if (event.preventDefault) event.preventDefault();\n    }\n\n    var listenOptions = { capture: true, passive: true };\n    document.addEventListener('touchstart', onTouchStart, listenOptions);\n    document.addEventListener('touchmove', onTouchMove, listenOptions);\n    document.addEventListener('touchend', cancel, listenOptions);\n    document.addEventListener('touchcancel', cancel, listenOptions);\n    document.addEventListener('scroll', cancel, true);\n    document.addEventListener('contextmenu', onContextMenu, true);\n  } catch (e) {}\n})();"]);
    }, env);
  }

  return make2316(void 0);
};

// Metro 2994 · hostWebAppearanceOf
module.exports = function(H) {
  // F2995
  function make2995(env) {
    return H.capture(function module2994(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hostWebAppearanceOf = make19119(void 0);
      exports.hostWebAppearanceScript = make19120(void 0);
      return void 0;
    }, env);
  }

  // F19119 · hostWebAppearanceOf
  function make19119(env) {
    return H.capture(function hostWebAppearanceOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = void 0;
              r1 = void 0;
              handler = 355;
              r4 = arg1;
              r0 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = Reflect.apply(r2, r3, [r4]);
              handler = -1;
              r2 = r1;
              if (!r2) { block = 351; continue; }
              r2 = r1;
              r3 = r2.kind;
              r2 = "dsh-host-web-appearance";
              if (!(r3 === r2)) { block = 351; continue; }
              r2 = r1;
              r2 = r2.color;
              if (!(typeof r2 === "string")) { block = 351; continue; }
              r4 = new RegExp("^rgb\\(\\s*(\\d+),\\s*(\\d+),\\s*(\\d+)\\s*\\)$", "");
              r3 = r4.exec;
              r2 = r1;
              r2 = r2.color;
              r4 = Reflect.apply(r3, r4, [r2]);
              if (r4) { block = 110; continue; }
              r2 = null;
              return r2;
            case 110:
              handler = -1;
              r3 = r4.slice;
              r2 = 1;
              r3 = Reflect.apply(r3, r4, [r2]);
              r2 = r3.map;
              r0 = H.globalValue("Number");
              r2 = Reflect.apply(r2, r3, [r0]);
              r3 = r2.some;
              r0 = make30163(r8);
              r0 = Reflect.apply(r3, r2, [r0]);
              if (r0) { block = 347; continue; }
              r6 = r2;
              r0 = H.begin(r6);
              r2 = r6;
              step = H.next(r0); if (step) { r2 = step.value; } else { r0 = r2 = void 0; };
              r3 = r0;
              r5 = r3 === r8;
              r3 = void 0;
              if (r5) { block = 188; continue; }
              r3 = r2;
            case 188:
              handler = -1;
              r2 = void 0;
              if (r5) { block = 221; continue; }
              r4 = r6;
              step = H.next(r0); if (step) { r7 = step.value; } else { r0 = r7 = void 0; };
              r4 = r0;
              r4 = r4 === r8;
              r2 = void 0;
              r5 = r4;
              if (r4) { block = 221; continue; }
              r2 = r7;
              r5 = r4;
            case 221:
              handler = -1;
              r4 = void 0;
              if (r5) { block = 251; continue; }
              step = H.next(r0); if (step) { r7 = step.value; } else { r0 = r7 = void 0; };
              r6 = r0;
              r6 = r6 === r8;
              r4 = void 0;
              r5 = r6;
              if (r6) { block = 251; continue; }
              r4 = r7;
              r5 = r6;
            case 251:
              handler = -1;
              if (r5) { block = 257; continue; }
              H.close(r0, false);
            case 257:
              handler = -1;
              r0 = {backgroundColor: null, barStyle: null};
              r1 = r1.color;
              r0.backgroundColor = r1;
              r1 = 0.299;
              r3 = r3 * r1;
              r1 = 0.587;
              r1 = r2 * r1;
              r2 = 0.114;
              r2 = r4 * r2;
              r1 = r3 + r1;
              r3 = r1 + r2;
              r2 = 128;
              r1 = "light-content";
              if (!(r2 <= r3)) { block = 341; continue; }
              r1 = "dark-content";
            case 341:
              handler = -1;
              r0.barStyle = r1;
              return r0;
            case 347:
              handler = -1;
              r0 = null;
              return r0;
            case 351:
              handler = -1;
              r0 = null;
              return r0;
            case 355:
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

  // F19120 · hostWebAppearanceScript
  function make19120(env) {
    return H.capture(function hostWebAppearanceScript() {
      var r0;
      r0 = "(function () {\n    if (window.__dshHostWebAppearance) {\n      window.__dshHostWebAppearance();\n      return;\n    }\n    var last = '';\n    var pending = false;\n    var canvas = document.createElement('canvas');\n    canvas.width = canvas.height = 1;\n    var context = canvas.getContext('2d');\n    function report() {\n      pending = false;\n      var bridge = window.ReactNativeWebView;\n      if (!bridge || typeof bridge.postMessage !== 'function') return;\n      var node = document.elementFromPoint(window.innerWidth / 2, 0) || document.body;\n      var color = '';\n      while (node) {\n        context.clearRect(0, 0, 1, 1);\n        context.fillStyle = window.getComputedStyle(node).backgroundColor;\n        context.fillRect(0, 0, 1, 1);\n        var pixel = context.getImageData(0, 0, 1, 1).data;\n        if (pixel[3] === 255) {\n          color = 'rgb(' + pixel[0] + ', ' + pixel[1] + ', ' + pixel[2] + ')';\n          break;\n        }\n        node = node.parentElement;\n      }\n      if (!color) color = 'rgb(255, 255, 255)';\n      if (color === last) return;\n      last = color;\n      bridge.postMessage(JSON.stringify({ kind: 'dsh-host-web-appearance', color: color }));\n    }\n    function schedule() {\n      if (pending) return;\n      pending = true;\n      window.requestAnimationFrame(report);\n    }\n    window.__dshHostWebAppearance = report;\n    new MutationObserver(schedule).observe(document.documentElement, {\n      attributes: true, attributeFilter: ['class', 'style', 'data-theme'], childList: true, subtree: true\n    });\n    window.addEventListener('load', schedule);\n    window.addEventListener('resize', schedule);\n    window.addEventListener('scroll', schedule, true);\n    report();\n  })(); true;";
      return r0;
    }, env);
  }

  // F30163
  function make30163(env) {
    return H.capture(function fn30163(arg1) {
      return arg1 > 255;
    }, env);
  }

  return make2995(void 0);
};

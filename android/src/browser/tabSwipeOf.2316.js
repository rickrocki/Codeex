// Metro 2316 · tabSwipeOf
module.exports = function(H) {
  // F2317
  function make2317(env) {
    return H.capture(function module2316(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TAB_SWIPE_KIND = void 0;
      exports.tabSwipeOf = make16223(scope);
      exports.tabSwipeScript = make16224(scope);
      exports.TAB_SWIPE_KIND = "dsh-tab-swipe";
      scope[0] = "dsh-tab-swipe";
      return void 0;
    }, env);
  }

  // F16223 · tabSwipeOf
  function make16223(env) {
    return H.capture(function tabSwipeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = void 0;
              r1 = void 0;
              handler = 136;
              r5 = arg1;
              r0 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.parse;
              r2 = H.globalValue("String");
              r2 = Reflect.apply(r2, r6, [r5]);
              r1 = Reflect.apply(r3, r4, [r2]);
              handler = -1;
              r2 = r1;
              if (!r2) { block = 132; continue; }
              r2 = r1;
              if (!(typeof r2 === "object")) { block = 132; continue; }
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r0 = r1;
              r0 = Reflect.apply(r2, r3, [r0]);
              if (r0) { block = 132; continue; }
              r0 = env;
              r2 = r1.kind;
              r0 = r0[0];
              if (!(r2 === r0)) { block = 128; continue; }
              r2 = r1.dir;
              r0 = 1;
              if (r2 === r0) { block = 126; continue; }
              r2 = r1.dir;
              r1 = -1;
              if (r2 === r1) { block = 124; continue; }
              r2 = null;
              return r2;
            case 124:
              handler = -1;
              return r1;
            case 126:
              handler = -1;
              return r0;
            case 128:
              handler = -1;
              r0 = null;
              return r0;
            case 132:
              handler = -1;
              r0 = null;
              return r0;
            case 136:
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

  // F16224 · tabSwipeScript
  function make16224(env) {
    return H.capture(function tabSwipeScript() {
      const value = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = H.text[46];
      return Reflect.apply(get_concat, value2, [value, "', dir: dir }));\n        }\n      } catch (e) {}\n    }\n\n    var opts = { capture: true, passive: true };\n    document.addEventListener('touchstart', onStart, opts);\n    document.addEventListener('touchmove', onMove, opts);\n    document.addEventListener('touchend', onEnd, opts);\n    document.addEventListener('touchcancel', reset, opts);\n  } catch (e) {}\n})();"]);
    }, env);
  }

  return make2317(void 0);
};

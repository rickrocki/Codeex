// Metro 1910 · parseToolbar
module.exports = function(H) {
  // F1911
  function make1911(env) {
    return H.capture(function module1910(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[7] = make13520(scope);
      const fn_parseToolbar = make13521(scope);
      scope[8] = fn_parseToolbar;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_TOOLBAR_ICON = void 0;
      exports.MAX_TOOLBAR_ACTIONS = void 0;
      exports.MAX_TOOLBAR_ID = void 0;
      exports.MAX_TOOLBAR_LABEL = void 0;
      exports.TOOLBAR_ICONS = void 0;
      exports.parseToolbar = fn_parseToolbar;
      exports.toolbarOfManifest = make13522(scope);
      exports.toolbarOfRecord = make13523(scope);
      const value2 = ["refresh", "settings", "more", "share", "plus", "check", "edit"];
      exports.TOOLBAR_ICONS = value2;
      scope[0] = value2;
      exports.DEFAULT_TOOLBAR_ICON = "more";
      scope[1] = "more";
      exports.MAX_TOOLBAR_ACTIONS = 4;
      scope[2] = 4;
      exports.MAX_TOOLBAR_ID = 64;
      scope[3] = 64;
      exports.MAX_TOOLBAR_LABEL = 12;
      scope[4] = 12;
      const value3 = new RegExp("^[A-Za-z0-9._-]+$", "");
      scope[5] = value3;
      scope[6] = make13524(void 0);
      return void 0;
    }, env);
  }

  // F13520 · normalizeAction
  function make13520(env) {
    return H.capture(function normalizeAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = r5[6];
            if (typeof r3 === "function") { block = 25; continue; }
            r10 = "Trying to call a non-function";
            r3 = H.invalid(r10);
          case 25:
            r4 = arg1;
            r1 = typeof r4 === "object";
            if (!(typeof r4 === "object")) { block = 47; continue; }
            r2 = null;
            r1 = r4 !== r2;
          case 47:
            if (!r1) { block = 71; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Array");
            r3 = r6.isArray;
            r3 = Reflect.apply(r3, r6, [r4]);
            r1 = !r3;
          case 71:
            if (r1) { block = 78; continue; }
            r1 = null;
            return r1;
          case 78:
            r3 = r4.id;
            r8 = "";
            r7 = r8;
            if (!(typeof r3 === "string")) { block = 112; continue; }
            r6 = r4.id;
            r3 = r6.trim;
            r7 = Reflect.apply(r3, r6, []);
          case 112:
            if (!r7) { block = 271; continue; }
            r3 = r7.length;
            r1 = r5[3];
            if (r3 > r1) { block = 271; continue; }
            r6 = r5[5];
            r3 = r6.test;
            r3 = Reflect.apply(r3, r6, [r7]);
            if (!r3) { block = 271; continue; }
            r3 = r4.label;
            if (!(typeof r3 === "string")) { block = 178; continue; }
            r6 = r4.label;
            r3 = r6.trim;
            r8 = Reflect.apply(r3, r6, []);
          case 178:
            if (r8) { block = 184; continue; }
            r8 = r7;
          case 184:
            r3 = r8.length;
            r1 = r5[4];
            r6 = r8;
            if (!(r3 > r1)) { block = 213; continue; }
            r3 = r8.slice;
            r0 = 0;
            r6 = Reflect.apply(r3, r8, [r0, r1]);
          case 213:
            r3 = {id: null, label: null, icon: null};
            r3.id = r7;
            r3.label = r6;
            r4 = r4.icon;
            if (!(typeof r4 === "string")) { block = 261; continue; }
            r7 = r5[0];
            r6 = r7.includes;
            r6 = Reflect.apply(r6, r7, [r4]);
            if (r6) { block = 265; continue; }
          case 261:
            r4 = r5[1];
          case 265:
            r3.icon = r4;
            return r3;
          case 271:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F13521 · parseToolbar
  function make13521(env) {
    return H.capture(function parseToolbar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r7 = arg1;
              r4 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r7]);
              r0 = [];
              if (r2) { block = 37; continue; }
              return r0;
            case 37:
              handler = -1;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r11 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r1 = r7;
              r2 = H.begin(r1);
            case 64:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 174; continue; }
              handler = 167;
              r7 = r6[7];
              r7 = Reflect.apply(r7, r4, [r8]);
              r5 = r7;
              if (!r7) { block = 165; continue; }
              r8 = r3.has;
              r7 = r5;
              r7 = r7.id;
              r7 = Reflect.apply(r8, r3, [r7]);
              if (r7) { block = 165; continue; }
              r9 = r3.add;
              r8 = r5;
              r7 = r8.id;
              r7 = Reflect.apply(r9, r3, [r7]);
              r7 = r0.push;
              r7 = Reflect.apply(r7, r0, [r8]);
              r8 = r0.length;
              r7 = r6[2];
              if (r8 >= r7) { block = 157; continue; }
              block = 64; continue;
            case 157:
              handler = -1;
              r7 = r2;
              H.close(r7, false);
              block = 174; continue;
            case 165:
              handler = 167;
              block = 64; continue;
            case 167:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 174:
              handler = -1;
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

  // F13522 · toolbarOfManifest
  function make13522(env) {
    return H.capture(function toolbarOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[6];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = arg1;
      r0 = typeof r2 === "object";
      if (!(!(typeof r2 === "object"))) {
        r1 = null;
        r0 = r2 !== r1;
      }
      if (r0) {
        r4 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r4 = Reflect.apply(r4, r5, [r2]);
        r0 = !r4;
      }
      if (!(r0)) {
        r4 = [];
        return r4;
      }
      r3 = r3[8];
      r2 = r2.toolbar;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F13523 · toolbarOfRecord
  function make13523(env) {
    return H.capture(function toolbarOfRecord(arg1) {
      const value = env[8];
      return value(arg1);
    }, env);
  }

  // F13524 · isRecord
  function make13524(env) {
    return H.capture(function isRecord(arg1) {
    }, env);
  }

  return make1911(void 0);
};

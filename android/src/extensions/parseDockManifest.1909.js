// Metro 1909 · parseDockManifest
module.exports = function(H) {
  // F1910
  function make1910(env) {
    return H.capture(function module1909(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[7] = make13511(scope);
      scope[8] = make13512(scope);
      const fn_parseDockManifest = make13513(scope);
      scope[9] = fn_parseDockManifest;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DEFAULT_DOCK_ORDER = void 0;
      exports.DEFAULT_DOCK_SURFACE = void 0;
      exports.DOCK_TONES = void 0;
      exports.MAX_DOCK_ORDER = void 0;
      exports.MAX_DOCK_SEGMENTS = void 0;
      exports.MAX_DOCK_TEXT = void 0;
      exports.dockHasContent = make13517(void 0);
      exports.dockOfManifest = make13514(scope);
      exports.dockOfRecord = make13515(scope);
      exports.normalizeDockContent = make13516(scope);
      exports.orderDockSpecs = make13518(void 0);
      exports.parseDockManifest = fn_parseDockManifest;
      const value2 = ["neutral", "info", "success", "warn", "danger"];
      exports.DOCK_TONES = value2;
      scope[0] = value2;
      exports.DEFAULT_DOCK_SURFACE = "chat";
      scope[1] = "chat";
      exports.MAX_DOCK_SEGMENTS = 3;
      scope[2] = 3;
      exports.MAX_DOCK_TEXT = 120;
      scope[3] = 120;
      exports.DEFAULT_DOCK_ORDER = 100;
      scope[4] = 100;
      exports.MAX_DOCK_ORDER = 10000;
      scope[5] = 10000;
      scope[6] = make13519(void 0);
      return void 0;
    }, env);
  }

  // F13511 · toneOf
  function make13511(env) {
    return H.capture(function toneOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r3 = arg2;
      r0 = r3;
      if (!(!(typeof r1 === "string"))) {
        r2 = env;
        r4 = r2[0];
        r2 = r4.includes;
        r2 = Reflect.apply(r2, r4, [r1]);
        r0 = r3;
        if (r2) {
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  // F13512 · normalizeSegments
  function make13512(env) {
    return H.capture(function normalizeSegments(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r1 = arg1;
              r6 = arg2;
              r5 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 44; continue; }
              return r0;
            case 44:
              handler = -1;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = 0;
              r1 = "";
            case 56:
              handler = -1;
              r11 = r4;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r5) { block = 277; continue; }
              handler = 270;
              r9 = r11;
              r8 = r1;
              r7 = r6;
              if (typeof r11 === "string") { block = 164; continue; }
              r12 = r10[6];
              r11 = r9;
              r11 = Reflect.apply(r12, r5, [r11]);
              if (!r11) { block = 176; continue; }
              r11 = r9;
              r12 = r11.text;
              r11 = r1;
              if (!(typeof r12 === "string")) { block = 141; continue; }
              r12 = r9;
              r13 = r12.text;
              r12 = r13.trim;
              r11 = Reflect.apply(r12, r13, []);
            case 141:
              handler = 270;
              r8 = r11;
              r12 = r10[7];
              r11 = r9;
              r11 = r11.tone;
              r7 = Reflect.apply(r12, r5, [r11, r6]);
              block = 176; continue;
            case 164:
              handler = 270;
              r12 = r9;
              r11 = r12.trim;
              r8 = Reflect.apply(r11, r12, []);
            case 176:
              handler = 270;
              r11 = r8;
              if (r11) { block = 184; continue; }
              block = 56; continue;
            case 184:
              handler = 270;
              r11 = r8;
              r11 = r11.length;
              r13 = r10[3];
              if (!(r11 > r13)) { block = 214; continue; }
              r12 = r8;
              r11 = r12.slice;
              r8 = Reflect.apply(r11, r12, [r3, r13]);
            case 214:
              handler = 270;
              r12 = r0.push;
              r11 = {text: null, tone: null};
              r13 = r8;
              r11.text = r13;
              r13 = r7;
              r11.tone = r13;
              r11 = Reflect.apply(r12, r0, [r11]);
              r12 = r0.length;
              r11 = r10[2];
              if (r12 >= r11) { block = 262; continue; }
              block = 56; continue;
            case 262:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 277; continue;
            case 270:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 277:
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

  // F13513 · parseDockManifest
  function make13513(env) {
    return H.capture(function parseDockManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r6 = arg1;
            r2 = true;
            if (r6 === r2) { block = 306; continue; }
            r4 = r5[6];
            if (typeof r4 === "function") { block = 37; continue; }
            r16 = "Trying to call a non-function";
            r4 = H.invalid(r16);
          case 37:
            r1 = typeof r6 === "object";
            if (!(typeof r6 === "object")) { block = 56; continue; }
            r3 = null;
            r1 = r6 !== r3;
          case 56:
            if (!r1) { block = 80; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Array");
            r4 = r7.isArray;
            r4 = Reflect.apply(r4, r7, [r6]);
            r1 = !r4;
          case 80:
            if (r1) { block = 87; continue; }
            r1 = null;
            return r1;
          case 87:
            r4 = r6.tone;
            r9 = "neutral";
            r8 = r9;
            if (!(typeof r4 === "string")) { block = 132; continue; }
            r10 = r5[0];
            r7 = r10.includes;
            r7 = Reflect.apply(r7, r10, [r4]);
            r8 = r9;
            if (!r7) { block = 132; continue; }
            r8 = r4;
          case 132:
            r4 = r6.surface;
            r7 = "sidebar";
            if (r4 === r7) { block = 149; continue; }
            r7 = r5[1];
          case 149:
            r14 = r6.order;
            if (!(typeof r14 === "number")) { block = 242; continue; }
            r4 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r14]);
            if (!r9) { block = 242; continue; }
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r1 = r5[5];
            r13 = H.globalValue("Math");
            r4 = r13.round;
            r4 = Reflect.apply(r4, r13, [r14]);
            r4 = Reflect.apply(r11, r12, [r1, r4]);
            r0 = 0;
            r9 = Reflect.apply(r9, r10, [r0, r4]);
            block = 246; continue;
          case 242:
            r9 = r5[4];
          case 246:
            r4 = {order: null, tone: null, openOnTap: null, surface: null, segments: null};
            r4.order = r9;
            r4.tone = r8;
            r9 = r6.openOnTap;
            r2 = r9 === r2;
            r4.openOnTap = r2;
            r4.surface = r7;
            r7 = r5[8];
            r6 = r6.segments;
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6, r8]);
            r4.segments = r6;
            return r4;
          case 306:
            r4 = {order: null, tone: "neutral", openOnTap: false, surface: null, segments: null};
            r2 = r5[4];
            r4.order = r2;
            r5 = r5[1];
            r4.surface = r5;
            r5 = [];
            r4.segments = r5;
            return r4;
        }
      }
    }, env);
  }

  // F13514 · dockOfManifest
  function make13514(env) {
    return H.capture(function dockOfManifest(arg1) {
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
        r0 = null;
        return r0;
      }
      r3 = r3[9];
      r2 = r2.dock;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F13515 · dockOfRecord
  function make13515(env) {
    return H.capture(function dockOfRecord(arg1) {
      const value = env[9];
      return value(arg1);
    }, env);
  }

  // F13516 · normalizeDockContent
  function make13516(env) {
    return H.capture(function normalizeDockContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r6 = arg1;
      r3 = globalThis;
      r7 = H.globalValue("Array");
      r5 = r7.isArray;
      r5 = Reflect.apply(r5, r7, [r6]);
      if (!(r5)) {
        r5 = r4[6];
        if (!(typeof r5 === "function")) {
          r11 = "Trying to call a non-function";
          r5 = H.invalid(r11);
        }
        r1 = typeof r6 === "object";
        if (!(!(typeof r6 === "object"))) {
          r2 = null;
          r1 = r6 !== r2;
        }
        if (r1) {
          r7 = H.globalValue("Array");
          r5 = r7.isArray;
          r5 = Reflect.apply(r5, r7, [r6]);
          r1 = !r5;
        }
        if (!(r1)) {
          r5 = {revision: 0, segments: null};
          r7 = [];
          r5.segments = r7;
          return r5;
        }
        r7 = r6.revision;
        r0 = 0;
        r5 = 0;
        if (!(!(typeof r7 === "number"))) {
          r9 = H.globalValue("Number");
          r8 = r9.isFinite;
          r7 = r6.revision;
          r7 = Reflect.apply(r8, r9, [r7]);
          r5 = 0;
          if (r7) {
            r7 = r6.revision;
            r1 = r7 >= r0;
            r5 = 0;
            if (r1) {
              r8 = H.globalValue("Math");
              r7 = r8.floor;
              r3 = r6.revision;
              r5 = Reflect.apply(r7, r8, [r3]);
            }
          }
        }
        r3 = {revision: null, segments: null};
        r3.revision = r5;
        r8 = r4[8];
        r7 = r6.segments;
        r5 = "neutral";
        r1 = void 0;
        r5 = Reflect.apply(r8, r1, [r7, r5]);
        r3.segments = r5;
        return r3;
      }
      r3 = {revision: 0, segments: null};
      r5 = r4[8];
      r4 = "neutral";
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r6, r4]);
      r3.segments = r4;
      return r3;
    }, env);
  }

  // F13517 · dockHasContent
  function make13517(env) {
    return H.capture(function dockHasContent(arg1) {
      const get_segments = arg1.segments;
      const get_length = get_segments.length;
      return get_length > 0;
    }, env);
  }

  // F13518 · orderDockSpecs
  function make13518(env) {
    return H.capture(function orderDockSpecs(arg1) {
      const get_map = arg1.map;
      const value = make24415(void 0);
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_sort = value2.sort;
      const value3 = make24416(void 0);
      const value4 = Reflect.apply(get_sort, value2, [value3]);
      const get_map2 = value4.map;
      const value5 = make24417(void 0);
      return Reflect.apply(get_map2, value4, [value5]);
    }, env);
  }

  // F13519 · isRecord
  function make13519(env) {
    return H.capture(function isRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F24415
  function make24415(env) {
    return H.capture(function fn24415(arg1, arg2) {
      const value = {item: null, index: null};
      value.item = arg1;
      value.index = arg2;
      return value;
    }, env);
  }

  // F24416
  function make24416(env) {
    return H.capture(function fn24416(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = arg2;
      r0 = r2.item;
      r3 = r0.order;
      r0 = r1.item;
      r0 = r0.order;
      r0 = r3 - r0;
      if (!(r0)) {
        r2 = r2.index;
        r1 = r1.index;
        r0 = r2 - r1;
      }
      return r0;
    }, env);
  }

  // F24417
  function make24417(env) {
    return H.capture(function fn24417(arg1) {
      return arg1.item;
    }, env);
  }

  return make1910(void 0);
};

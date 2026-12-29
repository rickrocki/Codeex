// Metro 2523 · matchedQueuedEntry
module.exports = function(H) {
  // F2524
  function make2524(env) {
    return H.capture(function module2523(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make17242(void 0);
      scope[1] = make17244(void 0);
      scope[2] = make17245(scope);
      const fn_matchedQueuedEntry = make17247(scope);
      scope[3] = fn_matchedQueuedEntry;
      scope[4] = make17248(scope);
      scope[5] = make17249(scope);
      scope[6] = make17256(void 0);
      const fn_sameQueueFrames = make17260(void 0);
      scope[7] = fn_sameQueueFrames;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.confirmedQueuedPairs = make17250(scope);
      exports.confirmedSteeringPairs = make17252(scope);
      exports.dropClaimedQueueEntries = make17253(void 0);
      exports.isLocalQueuedItem = make17255(void 0);
      exports.localQueuedRows = make17254(void 0);
      exports.matchedQueuedEntry = fn_matchedQueuedEntry;
      exports.mergeQueueFrame = make17261(scope);
      exports.pendingSendRows = make17243(void 0);
      exports.queueDisplayActive = make17241(void 0);
      exports.queueEntryMatchesRow = make17246(scope);
      exports.queueForDock = make17258(scope);
      exports.queuedFramePairs = make17251(scope);
      exports.sameQueueFrames = fn_sameQueueFrames;
      exports.steeringForFooter = make17259(scope);
      exports.withLocalQueuedItems = make17257(scope);
      return void 0;
    }, env);
  }

  // F17241 · queueDisplayActive
  function make17241(env) {
    return H.capture(function queueDisplayActive(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg2;
      if (!(r1)) {
        r4 = arg1;
        r3 = r4.some;
        r0 = void 0;
        r2 = make27702(r0);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F17242 · comparable
  function make17242(env) {
    return H.capture(function comparable(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\r\\n", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, "\n"]);
      const get_trim = value2.trim;
      return Reflect.apply(get_trim, value2, []);
    }, env);
  }

  // F17243 · pendingSendRows
  function make17243(env) {
    return H.capture(function pendingSendRows(arg1) {
      const get_filter = arg1.filter;
      const value = make27703(void 0);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F17244 · optimisticSends
  function make17244(env) {
    return H.capture(function optimisticSends(arg1) {
      const scope = H.scope(env);
      const value = ["delivered", "confirming"];
      scope[0] = value;
      const get_filter = arg1.filter;
      const value2 = make27703(void 0);
      const value3 = Reflect.apply(get_filter, arg1, [value2]);
      const get_filter2 = value3.filter;
      const value4 = make27704(scope);
      return Reflect.apply(get_filter2, value3, [value4]);
    }, env);
  }

  // F17245 · queuedContent
  function make17245(env) {
    return H.capture(function queuedContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r2 = void 0;
              r1 = void 0;
              r8 = void 0;
              r0 = arg1;
              r5 = r0.message;
              r3 = null;
              r6 = r5 == r3;
              r0 = void 0;
              if (r6) { block = 32; continue; }
              r0 = r5.content;
            case 32:
              handler = -1;
              r5 = globalThis;
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r5 = Reflect.apply(r5, r6, [r0]);
              if (r5) { block = 55; continue; }
              return r3;
            case 55:
              handler = -1;
              r2 = "";
              r1 = 0;
              r7 = r0;
              r3 = H.begin(r7);
              r6 = 1;
              r5 = "image";
              r0 = "text";
            case 78:
              handler = -1;
              r9 = r7;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              if (r10 === r4) { block = 184; continue; }
              handler = 177;
              r8 = r9;
              if (!r9) { block = 175; continue; }
              r9 = r8;
              if (!(typeof r9 === "object")) { block = 175; continue; }
              r9 = r8;
              r9 = r9.type;
              if (!(r9 === r0)) { block = 137; continue; }
              r9 = r8;
              r9 = r9.text;
              if (typeof r9 === "string") { block = 158; continue; }
            case 137:
              handler = 177;
              r9 = r8;
              r9 = r9.type;
              if (!(r9 === r5)) { block = 173; continue; }
              r9 = r1;
              r1 = r9 + r6;
              block = 173; continue;
            case 158:
              handler = 177;
              r10 = r2;
              r9 = r8;
              r9 = r9.text;
              r2 = r10 + r9;
            case 173:
              handler = 177;
              block = 78; continue;
            case 175:
              handler = 177;
              block = 78; continue;
            case 177:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 184:
              handler = -1;
              r3 = env;
              r0 = {text: null, images: null};
              r3 = r3[0];
              r2 = Reflect.apply(r3, r4, [r2]);
              r0.text = r2;
              r0.images = r1;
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

  // F17246 · queueEntryMatchesRow
  function make17246(env) {
    return H.capture(function queueEntryMatchesRow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r6 = r5[2];
      r2 = void 0;
      r5 = arg1;
      r6 = Reflect.apply(r6, r2, [r5]);
      r3 = null;
      if (!(r6 === r3)) {
        r5 = arg2;
        r8 = r6.text;
        r11 = r5.text;
        r10 = r11.replace;
        r9 = "\n";
        r7 = new RegExp("\\r\\n", "g");
        r9 = Reflect.apply(r10, r11, [r7, r9]);
        r7 = r9.trim;
        r7 = Reflect.apply(r7, r9, []);
        r1 = r8 === r7;
        if (r1) {
          r6 = r6.images;
          r7 = r5.images;
          r4 = r7 == r3;
          r5 = void 0;
          if (!(r4)) {
            r5 = r7.length;
          }
          if (!(!(r5 == r3))) {
            r5 = 0;
          }
          r1 = r6 === r5;
        }
        return r1;
      }
      r1 = false;
      return r1;
    }, env);
  }

  // F17247 · matchedQueuedEntry
  function make17247(env) {
    return H.capture(function matchedQueuedEntry(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r5 = H.scope(env);
      r2 = arg3;
      r5[0] = r2;
      r2 = "queued";
      r5[1] = r2;
      r3 = r4.filter;
      r2 = make27705(r5);
      r4 = Reflect.apply(r3, r4, [r2]);
      r5[2] = r4;
      r6 = r4.length;
      r0 = 1;
      r2 = null;
      if (!(!(r6 === r0))) {
        r8 = arg2;
        r7 = r8.filter;
        r1 = void 0;
        r6 = make27703(r1);
        r7 = Reflect.apply(r7, r8, [r6]);
        r6 = r7.filter;
        r5 = make27706(r5);
        r5 = Reflect.apply(r6, r7, [r5]);
        r5 = r5.length;
        r3 = null;
        if (!(!(r5 === r0))) {
          r3 = r4[0];
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F17248 · matchedEntry
  function make17248(env) {
    return H.capture(function matchedEntry(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r5 = arg1;
      r3 = arg3;
      r2[0] = r3;
      r3 = arg4;
      r2[1] = r3;
      r4 = r5.filter;
      r3 = make27705(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2[2] = r3;
      r4 = r3.length;
      r0 = 1;
      if (!(!(r4 === r0))) {
        r6 = arg2;
        r5 = r6.filter;
        r1 = void 0;
        r4 = make27703(r1);
        r5 = Reflect.apply(r5, r6, [r4]);
        r4 = r5.filter;
        r2 = make27706(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r4 = r2.length;
        r2 = null;
        if (!(!(r4 === r0))) {
          r2 = r3[0];
        }
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F17249 · queuedPairsOf
  function make17249(env) {
    return H.capture(function queuedPairsOf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r5 = arg1;
              r4 = arg2;
              r3 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = r5.length;
              r1 = 0;
              if (r0 === r1) { block = 123; continue; }
              r9 = arg3;
              r0 = r9.length;
              if (r0 === r1) { block = 123; continue; }
              r0 = [];
              r1 = r9;
              r2 = H.begin(r1);
            case 48:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r3) { block = 121; continue; }
              handler = 114;
              r7 = r10;
              r9 = r8[3];
              r9 = Reflect.apply(r9, r3, [r5, r4, r10]);
              r6 = r9;
              if (!r9) { block = 112; continue; }
              r10 = r0.push;
              r9 = {entry: null, row: null};
              r11 = r6;
              r9.entry = r11;
              r11 = r7;
              r9.row = r11;
              r9 = Reflect.apply(r10, r0, [r9]);
            case 112:
              handler = 114;
              block = 48; continue;
            case 114:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 121:
              handler = -1;
              return r0;
            case 123:
              handler = -1;
              r0 = [];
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

  // F17250 · confirmedQueuedPairs
  function make17250(env) {
    return H.capture(function confirmedQueuedPairs(arg1, arg2) {
      const value = env[5];
      const scope = H.scope(null);
      const value2 = ["delivered", "confirming"];
      scope[0] = value2;
      const get_filter = arg2.filter;
      const value3 = make27703(void 0);
      const value4 = Reflect.apply(get_filter, arg2, [value3]);
      const get_filter2 = value4.filter;
      const value5 = make27704(scope);
      const value6 = Reflect.apply(get_filter2, value4, [value5]);
      return value(arg1, arg2, value6);
    }, env);
  }

  // F17251 · queuedFramePairs
  function make17251(env) {
    return H.capture(function queuedFramePairs(arg1, arg2) {
      const value = env[5];
      const get_filter = arg2.filter;
      const value2 = make27703(void 0);
      const value3 = Reflect.apply(get_filter, arg2, [value2]);
      return value(arg1, arg2, value3);
    }, env);
  }

  // F17252 · confirmedSteeringPairs
  function make17252(env) {
    return H.capture(function confirmedSteeringPairs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arg1;
              r6 = void 0;
              r9 = void 0;
              r8 = void 0;
              r0 = r7.length;
              r1 = 0;
              if (r0 === r1) { block = 149; continue; }
              r5 = arg2;
              r0 = r5.length;
              if (r0 === r1) { block = 149; continue; }
              r4 = env;
              r0 = [];
              r1 = r4[1];
              r1 = Reflect.apply(r1, r6, [r5]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "steering";
            case 63:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r6) { block = 147; continue; }
              handler = 140;
              r9 = r11;
              r10 = r4[4];
              r17 = void 0;
              r16 = r7;
              r15 = r5;
              r14 = r11;
              r13 = r1;
              r10 = Reflect.apply(r10, r17, [r16, r15, r14, r13]);
              r8 = r10;
              if (!r10) { block = 138; continue; }
              r11 = r0.push;
              r10 = {entry: null, row: null};
              r12 = r8;
              r10.entry = r12;
              r12 = r9;
              r10.row = r12;
              r10 = Reflect.apply(r11, r0, [r10]);
            case 138:
              handler = 140;
              block = 63; continue;
            case 140:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 147:
              handler = -1;
              return r0;
            case 149:
              handler = -1;
              r0 = [];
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

  // F17253 · dropClaimedQueueEntries
  function make17253(env) {
    return H.capture(function dropClaimedQueueEntries(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r3 = r2.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r7 = arg2;
        r3 = r7.length;
        if (!(r3 === r0)) {
          r3 = H.scope(env);
          r4 = globalThis;
          r6 = H.globalValue("Set");
          r5 = r7.filter;
          r1 = void 0;
          r4 = make27707(r1);
          r7 = Reflect.apply(r5, r7, [r4]);
          r5 = r7.map;
          r4 = make27708(r1);
          r8 = Reflect.apply(r5, r7, [r4]);
          r5 = void 0;
          r9 = r5;
          r4 = Reflect.construct(r6, [r8]);
          r4 = H.isObject(r4) ? r4 : r5;
          r3[0] = r4;
          r4 = r4.size;
          if (!(r4 === r0)) {
            r4 = r2.filter;
            r3 = make27709(r3);
            r3 = Reflect.apply(r4, r2, [r3]);
            r5 = r3.length;
            r4 = r2.length;
            if (!(!(r5 === r4))) {
              r3 = r2;
            }
            return r3;
          }
          return r2;
        }
      }
      return r2;
    }, env);
  }

  // F17254 · localQueuedRows
  function make17254(env) {
    return H.capture(function localQueuedRows(arg1) {
      const get_filter = arg1.filter;
      const value = make27710(void 0);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F17255 · isLocalQueuedItem
  function make17255(env) {
    return H.capture(function isLocalQueuedItem(arg1) {
      const get_id = arg1.id;
      const get_startsWith = get_id.startsWith;
      return Reflect.apply(get_startsWith, get_id, ["pending-"]);
    }, env);
  }

  // F17256 · localQueuedItemOf
  function make17256(env) {
    return H.capture(function localQueuedItemOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r2 = r5.text;
      if (!(r2)) {
        r2 = [];
      } else {
        r4 = {type: "text", text: null};
        r3 = r5.text;
        r4.text = r3;
        r3 = [];
        r3[0] = r4;
        r2 = r3;
      }
      r4 = [];
      r7 = 0;
      r9 = r4;
      r8 = r2;
      r0 = H.append(r9, r8, r7);
      r6 = r5.images;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = [];
      }
      r3 = r6.map;
      r1 = void 0;
      r2 = make27711(r1);
      r8 = Reflect.apply(r3, r6, [r2]);
      r9 = r4;
      r7 = r0;
      r0 = H.append(r9, r8, r7);
      r2 = {id: null, placement: "queued", message: null};
      r3 = r5.id;
      r2.id = r3;
      r3 = {id: null, content: null};
      r5 = r5.id;
      r3.id = r5;
      r3.content = r4;
      r2.message = r3;
      return r2;
    }, env);
  }

  // F17257 · withLocalQueuedItems
  function make17257(env) {
    return H.capture(function withLocalQueuedItems(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r6 = arg2;
      r5 = r6.filter;
      r1 = void 0;
      r4 = make27710(r1);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.filter;
      r3 = make27712(r3);
      r6 = Reflect.apply(r4, r5, [r3]);
      r3 = r6.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r4 = env;
        r3 = [];
        r9 = r3;
        r8 = r2;
        r7 = 0;
        r7 = H.append(r9, r8, r7);
        r5 = r6.map;
        r4 = r4[6];
        r8 = Reflect.apply(r5, r6, [r4]);
        r9 = r3;
        r0 = H.append(r9, r8, r7);
        return r3;
      }
      return r2;
    }, env);
  }

  // F17258 · queueForDock
  function make17258(env) {
    return H.capture(function queueForDock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg1;
      r5 = arg2;
      r3 = r4.length;
      r0 = 0;
      r2 = r4;
      if (!(r3 === r0)) {
        r3 = r5.length;
        r2 = r4;
        if (!(r3 === r0)) {
          r3 = H.scope(null);
          r6 = globalThis;
          r8 = H.globalValue("Set");
          r7 = r5.filter;
          r1 = void 0;
          r6 = make27707(r1);
          r9 = Reflect.apply(r7, r5, [r6]);
          r7 = r9.map;
          r6 = make27708(r1);
          r12 = Reflect.apply(r7, r9, [r6]);
          r7 = void 0;
          r13 = r7;
          r6 = Reflect.construct(r8, [r12]);
          r6 = H.isObject(r6) ? r6 : r7;
          r3[0] = r6;
          r6 = r6.size;
          r2 = r4;
          if (!(r6 === r0)) {
            r6 = r4.filter;
            r3 = make27709(r3);
            r3 = Reflect.apply(r6, r4, [r3]);
            r7 = r3.length;
            r6 = r4.length;
            if (!(!(r7 === r6))) {
              r3 = r4;
            }
            r2 = r3;
          }
        }
      }
      r3 = r2.length;
      if (!(r3 === r0)) {
        r3 = r5.length;
        if (!(r3 === r0)) {
          r3 = env;
          r4 = r3[5];
          r3 = H.scope(null);
          r6 = ["delivered", "confirming", "taken"];
          r3[0] = r6;
          r7 = r5.filter;
          r1 = void 0;
          r6 = make27703(r1);
          r7 = Reflect.apply(r7, r5, [r6]);
          r6 = r7.filter;
          r3 = make27704(r3);
          r3 = Reflect.apply(r6, r7, [r3]);
          r7 = Reflect.apply(r4, r1, [r2, r5, r3]);
          r3 = r7.length;
          if (!(r3 === r0)) {
            r3 = H.scope(null);
            r4 = globalThis;
            r6 = H.globalValue("Set");
            r5 = r7.map;
            r4 = make27713(r1);
            r12 = Reflect.apply(r5, r7, [r4]);
            r5 = void 0;
            r13 = r5;
            r4 = Reflect.construct(r6, [r12]);
            r4 = H.isObject(r4) ? r4 : r5;
            r3[0] = r4;
            r4 = r2.filter;
            r3 = make27714(r3);
            r3 = Reflect.apply(r4, r2, [r3]);
            return r3;
          }
          return r2;
        }
      }
      return r2;
    }, env);
  }

  // F17259 · steeringForFooter
  function make17259(env) {
    return H.capture(function steeringForFooter(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r3 = r2.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r6 = arg2;
        r3 = r6.length;
        if (!(r3 === r0)) {
          r4 = r2.some;
          r1 = void 0;
          r3 = make27715(r1);
          r3 = Reflect.apply(r4, r2, [r3]);
          if (!(r3)) {
            return r2;
          }
          r3 = H.scope(env);
          r4 = globalThis;
          r7 = H.globalValue("Set");
          r5 = r6.map;
          r4 = make27716(r1);
          r8 = Reflect.apply(r5, r6, [r4]);
          r5 = void 0;
          r9 = r5;
          r4 = Reflect.construct(r7, [r8]);
          r4 = H.isObject(r4) ? r4 : r5;
          r3[0] = r4;
          r5 = r6.filter;
          r4 = make27703(r1);
          r4 = Reflect.apply(r5, r6, [r4]);
          r3[1] = r4;
          r4 = make27717(r3);
          r3[2] = r4;
          r4 = r2.filter;
          r3 = make27718(r3);
          r3 = Reflect.apply(r4, r2, [r3]);
          return r3;
        }
      }
      return r2;
    }, env);
  }

  // F17260 · sameQueueFrames
  function make17260(env) {
    return H.capture(function sameQueueFrames(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r11 = arg2;
            if (r12 === r11) { block = 350; continue; }
            r10 = r12.length;
            r9 = r11.length;
            if (!(r10 === r9)) { block = 346; continue; }
            r9 = r12.length;
            r4 = 0;
            r6 = r4 < r9;
            r2 = 1;
            r10 = "text";
            r8 = null;
            r3 = 0;
            if (!r6) { block = 342; continue; }
          case 58:
            r13 = r12[r3];
            r9 = r11[r3];
            r5 = r3;
            if (r13 === r9) { block = 326; continue; }
            r15 = r13.id;
            r14 = r9.id;
            if (!(r15 === r14)) { block = 322; continue; }
            r15 = r13.placement;
            r14 = r9.placement;
            if (!(r15 === r14)) { block = 322; continue; }
            r14 = r13.message;
            r6 = r14 == r8;
            r15 = void 0;
            if (r6) { block = 131; continue; }
            r15 = r14.id;
          case 131:
            r16 = r9.message;
            r6 = r16 == r8;
            r14 = void 0;
            if (r6) { block = 150; continue; }
            r14 = r16.id;
          case 150:
            if (!(r15 === r14)) { block = 318; continue; }
            r13 = r13.message;
            r6 = r13 == r8;
            r14 = void 0;
            if (r6) { block = 176; continue; }
            r14 = r13.content;
          case 176:
            if (!(r14 == r8)) { block = 184; continue; }
            r14 = [];
          case 184:
            r9 = r9.message;
            r6 = r9 == r8;
            r13 = void 0;
            if (r6) { block = 203; continue; }
            r13 = r9.content;
          case 203:
            if (!(r13 == r8)) { block = 211; continue; }
            r13 = [];
          case 211:
            r15 = r14.length;
            r9 = r13.length;
            if (!(r15 === r9)) { block = 314; continue; }
            r9 = r14.length;
            r6 = r4 < r9;
            r0 = 0;
            if (!r6) { block = 326; continue; }
          case 239:
            r15 = r14[r0];
            r9 = r13[r0];
            r1 = r0;
            if (r15 === r9) { block = 299; continue; }
            r17 = r15.type;
            r16 = r9.type;
            if (!(r17 === r16)) { block = 295; continue; }
            r16 = r15.type;
            if (!(r16 === r10)) { block = 291; continue; }
            r15 = r15.text;
            r9 = r9.text;
            if (r15 === r9) { block = 299; continue; }
          case 291:
            r6 = false;
            return r6;
          case 295:
            r6 = false;
            return r6;
          case 299:
            r0 = r1 + r2;
            r9 = r14.length;
            if (r0 < r9) { block = 239; continue; }
            block = 326; continue;
          case 314:
            r6 = false;
            return r6;
          case 318:
            r6 = false;
            return r6;
          case 322:
            r6 = false;
            return r6;
          case 326:
            r3 = r5 + r2;
            r9 = r12.length;
            if (r3 < r9) { block = 58; continue; }
          case 342:
            r7 = true;
            return r7;
          case 346:
            r7 = false;
            return r7;
          case 350:
            r7 = true;
            return r7;
        }
      }
    }, env);
  }

  // F17261 · mergeQueueFrame
  function make17261(env) {
    return H.capture(function mergeQueueFrame(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = arg2;
      r3 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r3 = Reflect.apply(r3, r4, [r1]);
      if (!(r3)) {
        return r2;
      }
      r3 = env;
      r3 = r3[7];
      r0 = void 0;
      r0 = Reflect.apply(r3, r0, [r2, r1]);
      if (r0) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F27702
  function make27702(env) {
    return H.capture(function fn27702(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.kind;
      r4 = "compaction";
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.compactionState;
        r4 = "running";
        r0 = r5 === r4;
      }
      if (!(r0)) {
        r5 = r3.kind;
        r4 = "command";
        r1 = r5 === r4;
        if (r1) {
          r5 = r3.commandName;
          r4 = "compact";
          r1 = r5 === r4;
        }
        if (r1) {
          r4 = r3.commandStatus;
          r3 = "running";
          r1 = r4 === r3;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F27703
  function make27703(env) {
    return H.capture(function fn27703(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = r5.pending;
      if (r4) {
        r7 = r5.role;
        r6 = "user";
        r4 = r7 === r6;
      }
      if (r4) {
        r6 = r5.text;
        r6 = r6.length;
        r0 = 0;
        r1 = r6 > r0;
        if (!(r1)) {
          r6 = r5.images;
          r2 = null;
          r3 = r6 == r2;
          r5 = void 0;
          if (!(r3)) {
            r5 = r6.length;
          }
          if (!(!(r5 == r2))) {
            r5 = 0;
          }
          r1 = r5 > r0;
        }
        r4 = r1;
      }
      return r4;
    }, env);
  }

  // F27704
  function make27704(env) {
    return H.capture(function fn27704(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = r1.queued;
      r0 = !r2;
      if (!(r2)) {
        r2 = env;
        r3 = r2[0];
        r2 = r3.includes;
        r1 = r1.pendingState;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F27705
  function make27705(env) {
    return H.capture(function fn27705(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = env;
      r9 = arg1;
      r10 = r9.placement;
      r8 = r7[1];
      r1 = r10 === r8;
      if (r1) {
        r7 = r7[0];
        r8 = env.p;
        r8 = r8[2];
        r4 = void 0;
        r8 = Reflect.apply(r8, r4, [r9]);
        r5 = null;
        r3 = false;
        if (!(r8 === r5)) {
          r10 = r8.text;
          r13 = r7.text;
          r12 = r13.replace;
          r11 = "\n";
          r9 = new RegExp("\\r\\n", "g");
          r11 = Reflect.apply(r12, r13, [r9, r11]);
          r9 = r11.trim;
          r9 = Reflect.apply(r9, r11, []);
          r2 = r10 === r9;
          if (r2) {
            r8 = r8.images;
            r9 = r7.images;
            r6 = r9 == r5;
            r7 = void 0;
            if (!(r6)) {
              r7 = r9.length;
            }
            if (!(!(r7 == r5))) {
              r7 = 0;
            }
            r2 = r8 === r7;
          }
          r3 = r2;
        }
        r1 = r3;
      }
      return r1;
    }, env);
  }

  // F27706
  function make27706(env) {
    return H.capture(function fn27706(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r6 = r6[2];
      r7 = r6[0];
      r6 = env.p;
      r6 = r6[2];
      r3 = void 0;
      r7 = Reflect.apply(r6, r3, [r7]);
      r4 = null;
      r1 = false;
      if (!(r7 === r4)) {
        r6 = arg1;
        r9 = r7.text;
        r12 = r6.text;
        r11 = r12.replace;
        r10 = "\n";
        r8 = new RegExp("\\r\\n", "g");
        r10 = Reflect.apply(r11, r12, [r8, r10]);
        r8 = r10.trim;
        r8 = Reflect.apply(r8, r10, []);
        r2 = r9 === r8;
        if (r2) {
          r7 = r7.images;
          r8 = r6.images;
          r5 = r8 == r4;
          r6 = void 0;
          if (!(r5)) {
            r6 = r8.length;
          }
          if (!(!(r6 == r4))) {
            r6 = 0;
          }
          r2 = r7 === r6;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F27707
  function make27707(env) {
    return H.capture(function fn27707(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.role;
      r3 = "user";
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.pending;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F27708
  function make27708(env) {
    return H.capture(function fn27708(arg1) {
      return arg1.id;
    }, env);
  }

  // F27709
  function make27709(env) {
    return H.capture(function fn27709(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r2 = r3.message;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r2.id;
      }
      r4 = r3.placement;
      r2 = "queued";
      r2 = r4 === r2;
      if (r2) {
        r4 = env;
        r6 = r4[0];
        r4 = r6.has;
        r3 = r3.id;
        r3 = Reflect.apply(r4, r6, [r3]);
        if (!(r3)) {
          r4 = r7 !== r0;
          if (r4) {
            r5 = r6.has;
            r4 = Reflect.apply(r5, r6, [r7]);
          }
          r3 = r4;
        }
        r2 = r3;
      }
      r0 = !r2;
      return r0;
    }, env);
  }

  // F27710
  function make27710(env) {
    return H.capture(function fn27710(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r6 = r5.pending;
      r2 = true;
      r1 = r6 === r2;
      if (r1) {
        r6 = r5.queued;
        r1 = r6 === r2;
      }
      if (r1) {
        r7 = r5.pendingState;
        r6 = "waiting";
        r1 = r7 !== r6;
      }
      if (r1) {
        r7 = r5.pendingState;
        r6 = "failed";
        r1 = r7 !== r6;
      }
      if (r1) {
        r6 = r5.text;
        r6 = r6.length;
        r0 = 0;
        r2 = r6 > r0;
        if (!(r2)) {
          r6 = r5.images;
          r3 = null;
          r4 = r6 == r3;
          r5 = void 0;
          if (!(r4)) {
            r5 = r6.length;
          }
          if (!(!(r5 == r3))) {
            r5 = 0;
          }
          r2 = r5 > r0;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F27711
  function make27711(env) {
    return H.capture(function fn27711(arg1) {
      const value = {type: "image", mediaType: null};
      const get_mediaType = arg1.mediaType;
      value.mediaType = get_mediaType;
      return value;
    }, env);
  }

  // F27712
  function make27712(env) {
    return H.capture(function fn27712(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const value = env[0];
      const get_some = value.some;
      const value2 = make34449(scope);
      const value3 = Reflect.apply(get_some, value, [value2]);
      return !value3;
    }, env);
  }

  // F27713
  function make27713(env) {
    return H.capture(function fn27713(arg1) {
      const get_entry = arg1.entry;
      return get_entry.id;
    }, env);
  }

  // F27714
  function make27714(env) {
    return H.capture(function fn27714(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.placement;
      r1 = "queued";
      r1 = r3 === r1;
      if (r1) {
        r3 = env;
        r4 = r3[0];
        r3 = r4.has;
        r2 = r2.id;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F27715
  function make27715(env) {
    return H.capture(function fn27715(arg1) {
      const get_placement = arg1.placement;
      return get_placement === "steering";
    }, env);
  }

  // F27716
  function make27716(env) {
    return H.capture(function fn27716(arg1) {
      return arg1.id;
    }, env);
  }

  // F27717 · hidden
  function make27717(env) {
    return H.capture(function hidden(arg1) {
    }, env);
  }

  // F27718
  function make27718(env) {
    return H.capture(function fn27718(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r4 = r2.placement;
      r3 = "steering";
      r0 = r4 !== r3;
      if (!(r0)) {
        r4 = env;
        r3 = r4[2];
        if (!(typeof r3 === "function")) {
          r7 = "Trying to call a non-function";
          r3 = H.invalid(r7);
        }
        r3 = env.p;
        r3 = H.scope(r3);
        r3[0] = r2;
        r6 = r4[0];
        r5 = r6.has;
        r2 = r2.id;
        r2 = Reflect.apply(r5, r6, [r2]);
        if (!(r2)) {
          r5 = r4[1];
          r4 = r5.some;
          r3 = make34450(r3);
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F34449
  function make34449(env) {
    return H.capture(function fn34449(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r9 = arg1;
      r8 = r9.placement;
      r7 = "queued";
      r1 = r8 === r7;
      if (r1) {
        r7 = env;
        r7 = r7[0];
        r8 = env.p;
        r8 = r8[2];
        r4 = void 0;
        r8 = Reflect.apply(r8, r4, [r9]);
        r5 = null;
        r3 = false;
        if (!(r8 === r5)) {
          r10 = r8.text;
          r13 = r7.text;
          r12 = r13.replace;
          r11 = "\n";
          r9 = new RegExp("\\r\\n", "g");
          r11 = Reflect.apply(r12, r13, [r9, r11]);
          r9 = r11.trim;
          r9 = Reflect.apply(r9, r11, []);
          r2 = r10 === r9;
          if (r2) {
            r8 = r8.images;
            r9 = r7.images;
            r6 = r9 == r5;
            r7 = void 0;
            if (!(r6)) {
              r7 = r9.length;
            }
            if (!(!(r7 == r5))) {
              r7 = 0;
            }
            r2 = r8 === r7;
          }
          r3 = r2;
        }
        r1 = r3;
      }
      return r1;
    }, env);
  }

  // F34450
  function make34450(env) {
    return H.capture(function fn34450(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = env;
      r7 = r6[0];
      r6 = env.p;
      r6 = r6[2];
      r3 = void 0;
      r7 = Reflect.apply(r6, r3, [r7]);
      r4 = null;
      r1 = false;
      if (!(r7 === r4)) {
        r6 = arg1;
        r9 = r7.text;
        r12 = r6.text;
        r11 = r12.replace;
        r10 = "\n";
        r8 = new RegExp("\\r\\n", "g");
        r10 = Reflect.apply(r11, r12, [r8, r10]);
        r8 = r10.trim;
        r8 = Reflect.apply(r8, r10, []);
        r2 = r9 === r8;
        if (r2) {
          r7 = r7.images;
          r8 = r6.images;
          r5 = r8 == r4;
          r6 = void 0;
          if (!(r5)) {
            r6 = r8.length;
          }
          if (!(!(r6 == r4))) {
            r6 = 0;
          }
          r2 = r7 === r6;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make2524(void 0);
};

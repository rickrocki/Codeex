// Metro 2467 · resolveLiveSlots
module.exports = function(H) {
  // F2468
  function make2468(env) {
    return H.capture(function module2467(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.resolveLiveSlots = make17007(void 0);
      exports.resolveLiveTiles = make17006(void 0);
      return void 0;
    }, env);
  }

  // F17006 · resolveLiveTiles
  function make17006(env) {
    return H.capture(function resolveLiveTiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r1 = [];
      r2 = r4.pendingCount;
      r0 = 0;
      if (!(!(r2 > r0))) {
        r3 = r1.push;
        r2 = {kind: "pending", count: null, label: null};
        r5 = r4.pendingCount;
        r2.count = r5;
        r5 = r4.pendingLabel;
        r2.label = r5;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      r2 = r4.runningCount;
      if (!(!(r2 > r0))) {
        r3 = r1.push;
        r2 = {kind: "running", count: null, label: null};
        r5 = r4.runningCount;
        r2.count = r5;
        r4 = r4.runningLabel;
        r2.label = r4;
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      return r1;
    }, env);
  }

  // F17007 · resolveLiveSlots
  function make17007(env) {
    return H.capture(function resolveLiveSlots(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r5 = r2.runningSession;
            r1 = null;
            if (!r5) { block = 41; continue; }
            r6 = r5.title;
            r4 = r6.trim;
            r6 = Reflect.apply(r4, r6, []);
            r4 = null;
            if (!r6) { block = 38; continue; }
            r4 = r5;
          case 38:
            r1 = r4;
          case 41:
            r4 = r2.pendingSession;
            r6 = null;
            if (!r4) { block = 79; continue; }
            r7 = r4.title;
            r5 = r7.trim;
            r5 = Reflect.apply(r5, r7, []);
            r3 = null;
            if (!r5) { block = 76; continue; }
            r3 = r4;
          case 76:
            r6 = r3;
          case 79:
            r5 = r2.overview;
            r4 = r2.primary;
            r3 = "session";
            if (r3 === r4) { block = 290; continue; }
            r3 = "pendingSession";
            if (r3 === r4) { block = 273; continue; }
            r3 = "deviceSession";
            if (r3 === r4) { block = 175; continue; }
            r3 = "deviceCount";
            if (r3 === r4) { block = 145; continue; }
            r3 = r2.overview;
            r4 = false;
            block = 305; continue;
          case 145:
            r7 = r2.deviceCountLabel;
            r4 = false;
            r3 = r5;
            if (!r7) { block = 305; continue; }
            r3 = r2.deviceCountLabel;
            r4 = false;
            block = 305; continue;
          case 175:
            r8 = r6;
            if (r8) { block = 184; continue; }
            r8 = r1;
          case 184:
            r4 = false;
            r3 = r5;
            if (!r8) { block = 305; continue; }
            r7 = r8.deviceName;
            if (r7) { block = 208; continue; }
            r7 = r8.title;
            block = 247; continue;
          case 208:
            r13 = r8.deviceName;
            r12 = r8.title;
            r9 = globalThis;
            r9 = H.globalValue("HermesInternal");
            r11 = r9.concat;
            r10 = " · ";
            r9 = "";
            r7 = Reflect.apply(r11, r9, [r13, r10, r12]);
          case 247:
            r9 = globalThis;
            r9 = H.globalValue("Boolean");
            r8 = r8.deviceName;
            r0 = void 0;
            r4 = Reflect.apply(r9, r0, [r8]);
            r3 = r7;
            block = 305; continue;
          case 273:
            r4 = false;
            r3 = r5;
            if (!r6) { block = 305; continue; }
            r3 = r6.title;
            r4 = false;
            block = 305; continue;
          case 290:
            r4 = false;
            r3 = r5;
            if (!r1) { block = 305; continue; }
            r3 = r1.title;
            r4 = false;
          case 305:
            if (r3) { block = 314; continue; }
            r3 = r2.overview;
          case 314:
            r1 = {primary: null, device: null, done: null, status: null};
            r1.primary = r3;
            r3 = "";
            if (r4) { block = 341; continue; }
            r3 = r2.deviceName;
          case 341:
            r1.device = r3;
            r3 = r2.doneLabel;
            r1.done = r3;
            r2 = r2.status;
            r1.status = r2;
            return r1;
        }
      }
    }, env);
  }

  return make2468(void 0);
};

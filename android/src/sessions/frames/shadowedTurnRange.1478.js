// Metro 1478 · shadowedTurnRange
module.exports = function(H) {
  // F1479
  function make1479(env) {
    return H.capture(function module1478(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_shadowedTurnRange = make10540(void 0);
      scope[0] = fn_shadowedTurnRange;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.compactionItemFromSummary = make10541(scope);
      exports.shadowedTurnRange = fn_shadowedTurnRange;
      return void 0;
    }, env);
  }

  // F10540 · shadowedTurnRange
  function make10540(env) {
    return H.capture(function shadowedTurnRange(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arg1;
              r6 = void 0;
              r4 = void 0;
              r3 = void 0;
              r2 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = globalThis;
              r5 = H.globalValue("Array");
              r1 = r5.isArray;
              r1 = Reflect.apply(r1, r5, [r9]);
              if (!r1) { block = 315; continue; }
              r5 = r9.length;
              r1 = 0;
              if (r5 === r1) { block = 315; continue; }
              r10 = arg2;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r15 = r1;
              r0 = Reflect.construct(r0, []);
              r5 = H.isObject(r0) ? r0 : r1;
              r0 = r10;
              r1 = H.begin(r0);
            case 83:
              handler = -1;
              r10 = r0;
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r11 = r1;
              if (r11 === r6) { block = 162; continue; }
              handler = 155;
              r4 = r10;
              r10 = r10.seq;
              if (!(typeof r10 === "number")) { block = 153; continue; }
              r10 = r4;
              r10 = r10.turn;
              if (!(typeof r10 === "number")) { block = 153; continue; }
              r12 = r5.set;
              r10 = r4;
              r11 = r10.seq;
              r10 = r10.turn;
              r10 = Reflect.apply(r12, r5, [r11, r10]);
            case 153:
              handler = 155;
              block = 83; continue;
            case 155:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 162:
              handler = -1;
              r4 = null;
              r3 = null;
              r2 = null;
              r0 = r9;
              r1 = H.begin(r0);
            case 174:
              handler = -1;
              r9 = r0;
              step = H.next(r1); if (step) { r10 = step.value; } else { r1 = r10 = void 0; };
              r9 = r1;
              if (r9 === r6) { block = 278; continue; }
              handler = 271;
              r8 = r10;
              r9 = void 0;
              if (!(typeof r10 === "number")) { block = 214; continue; }
              r11 = r5.get;
              r10 = r8;
              r9 = Reflect.apply(r11, r5, [r10]);
            case 214:
              handler = 271;
              r7 = r9;
              if (r9 === r6) { block = 263; continue; }
              r9 = r3;
              if (r9 === r4) { block = 238; continue; }
              r10 = r7;
              r9 = r3;
              if (!(r10 < r9)) { block = 241; continue; }
            case 238:
              handler = 271;
              r3 = r7;
            case 241:
              handler = 271;
              r9 = r2;
              if (r9 === r4) { block = 258; continue; }
              r10 = r7;
              r9 = r2;
              if (!(r10 > r9)) { block = 261; continue; }
            case 258:
              handler = 271;
              r2 = r7;
            case 261:
              handler = 271;
              block = 174; continue;
            case 263:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              return r4;
            case 271:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 278:
              handler = -1;
              r1 = r3;
              r0 = null;
              if (r1 === r4) { block = 313; continue; }
              r1 = r2;
              r0 = null;
              if (r1 === r0) { block = 313; continue; }
              r1 = {from: null, to: null};
              r1.from = r3;
              r1.to = r2;
              r0 = r1;
            case 313:
              handler = -1;
              return r0;
            case 315:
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

  // F10541 · compactionItemFromSummary
  function make10541(env) {
    return H.capture(function compactionItemFromSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arguments[1];
            r1 = void 0;
            if (!(r8 === r1)) { block = 13; continue; }
            r8 = [];
          case 13:
            r4 = arg1;
            r2 = r4.data;
            r0 = null;
            r5 = null;
            if (!r2) { block = 48; continue; }
            r2 = r4.data;
            r5 = null;
            if (!(typeof r2 === "object")) { block = 48; continue; }
            r5 = r4.data;
          case 48:
            r7 = r5;
            if (!r7) { block = 60; continue; }
            r7 = r5.compactionId;
          case 60:
            if (!(typeof r7 === "string")) { block = 439; continue; }
            if (!r7) { block = 439; continue; }
            r9 = r5.summary;
            if (!(typeof r9 === "string")) { block = 107; continue; }
            r2 = r9.trim;
            r6 = Reflect.apply(r2, r9, []);
            r2 = "";
            r3 = r9;
            if (!(r6 === r2)) { block = 195; continue; }
          case 107:
            r2 = globalThis;
            r6 = H.globalValue("Array");
            r2 = r6.isArray;
            r2 = Reflect.apply(r2, r6, [r9]);
            r3 = null;
            if (!r2) { block = 195; continue; }
            r6 = r9.filter;
            r2 = make22688(r1);
            r9 = Reflect.apply(r6, r9, [r2]);
            r6 = r9.map;
            r2 = make22689(r1);
            r6 = Reflect.apply(r6, r9, [r2]);
            r2 = r6.join;
            r10 = "";
            r6 = Reflect.apply(r2, r6, [r10]);
            r2 = r6.trim;
            r9 = Reflect.apply(r2, r6, []);
            r2 = null;
            if (r9 === r10) { block = 192; continue; }
            r2 = r6;
          case 192:
            r3 = r2;
          case 195:
            r2 = env;
            r6 = r2[0];
            r2 = r5.shadowedSeqs;
            r6 = Reflect.apply(r6, r1, [r2, r8]);
            r2 = {id: null, seq: null, time: null, kind: "compaction", compactionState: "done", compactionSummary: null, shadowedItemCount: null, shadowedTokenCount: null};
            r2.id = r7;
            r7 = r4.seq;
            r2.seq = r7;
            r4 = r4.time;
            r2.time = r4;
            r2.compactionSummary = r3;
            r3 = globalThis;
            r7 = H.globalValue("Array");
            r4 = r7.isArray;
            r3 = r5.shadowedSeqs;
            r4 = Reflect.apply(r4, r7, [r3]);
            r3 = null;
            if (!r4) { block = 291; continue; }
            r4 = r5.shadowedSeqs;
            r3 = r4.length;
          case 291:
            r2.shadowedItemCount = r3;
            r4 = r5.shadowedTokenCount;
            r3 = null;
            if (!(typeof r4 === "number")) { block = 317; continue; }
            r3 = r5.shadowedTokenCount;
          case 317:
            r2.shadowedTokenCount = r3;
            if (r6) { block = 328; continue; }
            r3 = {};
            block = 356; continue;
          case 328:
            r4 = {shadowedTurnFrom: null, shadowedTurnTo: null};
            r7 = r6.from;
            r4.shadowedTurnFrom = r7;
            r6 = r6.to;
            r4.shadowedTurnTo = r6;
            r3 = r4;
          case 356:
            r12 = r2;
            r11 = r3;
            r3 = H.spread(r12, r11);
            r3 = r5.sourceCommandId;
            if (!(typeof r3 === "string")) { block = 394; continue; }
            r4 = r5.sourceCommandId;
            r3 = "";
            if (!(r4 === r3)) { block = 398; continue; }
          case 394:
            r3 = {};
            block = 417; continue;
          case 398:
            r4 = {compactionCommandId: null};
            r5 = r5.sourceCommandId;
            r4.compactionCommandId = r5;
            r3 = r4;
          case 417:
            r12 = r2;
            r11 = r3;
            r3 = H.spread(r12, r11);
            r3 = "";
            H.own(r2, "text", r3);
            return r2;
          case 439:
            return r0;
        }
      }
    }, env);
  }

  // F22688
  function make22688(env) {
    return H.capture(function fn22688(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r0 = !r2;
      r0 = !r0;
      if (r0) {
        r0 = typeof r2 === "object";
      }
      if (r0) {
        r4 = r2.type;
        r3 = "text";
        r0 = r4 === r3;
      }
      if (r0) {
        r2 = r2.text;
        r0 = typeof r2 === "string";
      }
      return r0;
    }, env);
  }

  // F22689
  function make22689(env) {
    return H.capture(function fn22689(arg1) {
      return arg1.text;
    }, env);
  }

  return make1479(void 0);
};

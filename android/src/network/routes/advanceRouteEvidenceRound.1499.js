// Metro 1499 · advanceRouteEvidenceRound
module.exports = function(H) {
  // F1500
  function make1500(env) {
    return H.capture(function module1499(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[13] = make10818(scope);
      scope[14] = make10819(void 0);
      scope[15] = make10820(void 0);
      scope[16] = make10822(void 0);
      scope[17] = make10832(void 0);
      scope[18] = make10835(void 0);
      scope[19] = make10836(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.advanceRouteEvidenceRound = make10821(scope);
      exports.forgetRouteFacts = make10834(scope);
      exports.freshRouteLatencyOf = make10831(scope);
      exports.isRouteForeign = make10829(scope);
      exports.noteRouteFailure = make10824(scope);
      exports.noteRouteForeign = make10828(scope);
      exports.noteRouteLatency = make10823(scope);
      exports.noteRouteProven = make10826(scope);
      exports.noteRouteVerified = make10827(scope);
      exports.noteStreamDrop = make10825(scope);
      exports.orderRouteCandidates = make10839(scope);
      exports.routeCostOf = make10833(scope);
      exports.routeLatencyOf = make10830(scope);
      exports.urlsForWrite = make10837(void 0);
      exports.verifiedWriteRoutes = make10838(scope);
      scope[0] = 4;
      const get_5 = 1.5;
      scope[1] = get_5;
      scope[2] = 4;
      scope[3] = 2;
      const get_3333333333333333 = 0.3333333333333333;
      scope[4] = get_3333333333333333;
      scope[5] = 10;
      scope[6] = 4;
      scope[7] = 2;
      scope[8] = 4;
      scope[9] = get_5;
      scope[10] = 3;
      scope[11] = 6;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[12] = value3;
      return void 0;
    }, env);
  }

  // F10818 · factsOf
  function make10818(env) {
    return H.capture(function factsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r0 = env;
      r3 = r0[12];
      r0 = r3.get;
      r0 = Reflect.apply(r0, r3, [r4]);
      if (!(r0)) {
        r1 = {latency: null, samples: null, lossPenalty: null, failurePenalty: null, foreign: null, evidenceAtRound: null, evidenceRound: 0, staleRounds: 2, lastSwitch: null, familyFails: null, streamDrops: null};
        r2 = globalThis;
        r5 = H.globalValue("Map");
        r6 = void 0;
        r9 = r6;
        r5 = Reflect.construct(r5, []);
        r5 = H.isObject(r5) ? r5 : r6;
        r1.latency = r5;
        r5 = H.globalValue("Map");
        r6 = void 0;
        r9 = r6;
        r5 = Reflect.construct(r5, []);
        r5 = H.isObject(r5) ? r5 : r6;
        r1.samples = r5;
        r5 = H.globalValue("Map");
        r6 = void 0;
        r9 = r6;
        r5 = Reflect.construct(r5, []);
        r5 = H.isObject(r5) ? r5 : r6;
        r1.lossPenalty = r5;
        r5 = H.globalValue("Map");
        r6 = void 0;
        r9 = r6;
        r5 = Reflect.construct(r5, []);
        r5 = H.isObject(r5) ? r5 : r6;
        r1.failurePenalty = r5;
        r5 = H.globalValue("Set");
        r6 = void 0;
        r9 = r6;
        r5 = Reflect.construct(r5, []);
        r5 = H.isObject(r5) ? r5 : r6;
        r1.foreign = r5;
        r5 = H.globalValue("Map");
        r6 = void 0;
        r9 = r6;
        r5 = Reflect.construct(r5, []);
        r5 = H.isObject(r5) ? r5 : r6;
        r1.evidenceAtRound = r5;
        r5 = H.globalValue("Map");
        r6 = void 0;
        r9 = r6;
        r5 = Reflect.construct(r5, []);
        r5 = H.isObject(r5) ? r5 : r6;
        r1.familyFails = r5;
        r2 = H.globalValue("Map");
        r5 = void 0;
        r9 = r5;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r5;
        r1.streamDrops = r2;
        r2 = r3.set;
        r2 = Reflect.apply(r2, r3, [r4, r1]);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F10819 · norm
  function make10819(env) {
    return H.capture(function norm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r3, r4, [r1, r2]);
      return r1;
    }, env);
  }

  // F10820 · familyOf
  function make10820(env) {
    return H.capture(function familyOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r3 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/\\[", "i");
      r2 = r3.test;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r1, r0, [r4]);
      r1 = r4.trim;
      r6 = Reflect.apply(r1, r4, []);
      r5 = r6.replace;
      r4 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r5, r6, [r1, r4]);
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = null;
      if (r2) {
        r1 = "ipv6";
      }
      return r1;
    }, env);
  }

  // F10821 · advanceRouteEvidenceRound
  function make10821(env) {
    return H.capture(function advanceRouteEvidenceRound(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arguments[2];
              r0 = void 0;
              if (!(r3 === r0)) { block = 13; continue; }
              r3 = "";
            case 13:
              handler = -1;
              r1 = env;
              r16 = arg1;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r2 = r1[13];
              r2 = Reflect.apply(r2, r0, [r3]);
              r11 = globalThis;
              r4 = H.globalValue("Number");
              r3 = r4.isFinite;
              r3 = Reflect.apply(r3, r4, [r16]);
              r4 = 1;
              r13 = r4;
              if (!r3) { block = 101; continue; }
              r14 = H.globalValue("Math");
              r12 = r14.max;
              r15 = H.globalValue("Math");
              r3 = r15.ceil;
              r3 = Reflect.apply(r3, r15, [r16]);
              r13 = Reflect.apply(r12, r14, [r4, r3]);
            case 101:
              handler = -1;
              r17 = arg2;
              r12 = H.globalValue("Number");
              r3 = r12.isFinite;
              r12 = Reflect.apply(r3, r12, [r17]);
              r3 = r4;
              if (!r12) { block = 159; continue; }
              r15 = H.globalValue("Math");
              r14 = r15.max;
              r16 = H.globalValue("Math");
              r12 = r16.floor;
              r12 = Reflect.apply(r12, r16, [r17]);
              r3 = Reflect.apply(r14, r15, [r4, r12]);
            case 159:
              handler = -1;
              r12 = H.globalValue("Math");
              r11 = r12.ceil;
              r3 = r13 / r3;
              r11 = Reflect.apply(r11, r12, [r3]);
              r3 = 2;
              r3 = r3 * r11;
              r2.staleRounds = r3;
              r3 = r2.evidenceRound;
              r3 = r3 + r4;
              r2.evidenceRound = r3;
              r11 = r2.evidenceAtRound;
              r3 = r11;
              r4 = H.begin(r3);
            case 221:
              handler = -1;
              r11 = r3;
              step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
              r11 = r4;
              if (r11 === r0) { block = 383; continue; }
              handler = 376;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r0;
              r13 = void 0;
              if (r12) { block = 266; continue; }
              r13 = r15;
            case 266:
              handler = 376;
              r10 = r13;
              r13 = void 0;
              if (r12) { block = 299; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r0;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 299; continue; }
              r13 = r15;
              r12 = r14;
            case 299:
              handler = 376;
              r9 = r13;
              if (r12) { block = 308; continue; }
              H.close(r11, false);
            case 308:
              handler = 376;
              r12 = r2.evidenceRound;
              r11 = r9;
              r12 = r12 - r11;
              r11 = r2.staleRounds;
              if (r12 <= r11) { block = 371; continue; }
              r12 = r2.evidenceAtRound;
              r11 = r12.delete;
              r13 = r10;
              r11 = Reflect.apply(r11, r12, [r13]);
              r12 = r2.samples;
              r11 = r12.delete;
              r11 = Reflect.apply(r11, r12, [r13]);
              block = 221; continue;
            case 371:
              handler = 376;
              block = 221; continue;
            case 376:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 383:
              handler = -1;
              r9 = r2.familyFails;
              r3 = r9;
              r4 = H.begin(r3);
            case 395:
              handler = -1;
              r9 = r3;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r9 = r4;
              if (r9 === r0) { block = 540; continue; }
              handler = 533;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 440; continue; }
              r11 = r13;
            case 440:
              handler = 533;
              r8 = r11;
              r11 = void 0;
              if (r10) { block = 473; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 473; continue; }
              r11 = r13;
              r10 = r12;
            case 473:
              handler = 533;
              r7 = r11;
              if (r10) { block = 482; continue; }
              H.close(r9, false);
            case 482:
              handler = 533;
              r10 = r2.evidenceRound;
              r9 = r7;
              r9 = r9.atRound;
              r10 = r10 - r9;
              r9 = r1[8];
              if (!(r10 > r9)) { block = 528; continue; }
              r11 = r2.familyFails;
              r10 = r11.delete;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
            case 528:
              handler = 533;
              block = 395; continue;
            case 533:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 540:
              handler = -1;
              r7 = r2.streamDrops;
              r3 = r7;
              r4 = H.begin(r3);
            case 552:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 697; continue; }
              handler = 690;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r0;
              r9 = void 0;
              if (r8) { block = 597; continue; }
              r9 = r11;
            case 597:
              handler = 690;
              r6 = r9;
              r9 = void 0;
              if (r8) { block = 630; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r0;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 630; continue; }
              r9 = r11;
              r8 = r10;
            case 630:
              handler = 690;
              r5 = r9;
              if (r8) { block = 639; continue; }
              H.close(r7, false);
            case 639:
              handler = 690;
              r8 = r2.evidenceRound;
              r7 = r5;
              r7 = r7.atRound;
              r8 = r8 - r7;
              r7 = r1[11];
              if (!(r8 > r7)) { block = 685; continue; }
              r9 = r2.streamDrops;
              r8 = r9.delete;
              r7 = r6;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 685:
              handler = 690;
              block = 552; continue;
            case 690:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 697:
              handler = -1;
              r3 = r2.lastSwitch;
              if (!r3) { block = 743; continue; }
              r4 = r2.evidenceRound;
              r3 = r2.lastSwitch;
              r3 = r3.round;
              r3 = r4 - r3;
              r1 = r1[6];
              if (!(r3 > r1)) { block = 743; continue; }
              r1 = null;
              r2.lastSwitch = r1;
            case 743:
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

  // F10822 · isFresh
  function make10822(env) {
    return H.capture(function isFresh(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r5 = r2.evidenceAtRound;
      r4 = r5.get;
      r3 = arg2;
      r4 = Reflect.apply(r4, r5, [r3]);
      r0 = void 0;
      r0 = r4 !== r0;
      if (r0) {
        r3 = r2.evidenceRound;
        r3 = r3 - r4;
        r2 = r2.staleRounds;
        r0 = r3 <= r2;
      }
      return r0;
    }, env);
  }

  // F10823 · noteRouteLatency
  function make10823(env) {
    return H.capture(function noteRouteLatency(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arguments[3];
            r3 = void 0;
            if (!(r13 === r3)) { block = 13; continue; }
            r13 = "";
          case 13:
            r6 = arg1;
            r12 = globalThis;
            r5 = H.globalValue("String");
            if (r6) { block = 31; continue; }
            r6 = "";
          case 31:
            r6 = Reflect.apply(r5, r3, [r6]);
            r5 = r6.trim;
            r7 = Reflect.apply(r5, r6, []);
            r6 = r7.replace;
            r14 = "";
            r5 = new RegExp("\\/+$", "");
            r8 = Reflect.apply(r6, r7, [r5, r14]);
            if (!r8) { block = 755; continue; }
            r10 = arg2;
            if (!(typeof r10 === "number")) { block = 755; continue; }
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r10]);
            if (!r5) { block = 755; continue; }
            r0 = 0;
            if (r10 < r0) { block = 755; continue; }
            r6 = env;
            r11 = r6[12];
            r5 = r11.get;
            r5 = Reflect.apply(r5, r11, [r13]);
            if (r5) { block = 369; continue; }
            r7 = {latency: null, samples: null, lossPenalty: null, failurePenalty: null, foreign: null, evidenceAtRound: null, evidenceRound: 0, staleRounds: 2, lastSwitch: null, familyFails: null, streamDrops: null};
            r9 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r15;
            r7.latency = r9;
            r9 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r15;
            r7.samples = r9;
            r9 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r15;
            r7.lossPenalty = r9;
            r9 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r15;
            r7.failurePenalty = r9;
            r9 = H.globalValue("Set");
            r15 = void 0;
            r18 = r15;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r15;
            r7.foreign = r9;
            r9 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r15;
            r7.evidenceAtRound = r9;
            r9 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r15;
            r7.familyFails = r9;
            r9 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r9 = Reflect.construct(r9, []);
            r9 = H.isObject(r9) ? r9 : r15;
            r7.streamDrops = r9;
            r9 = r11.set;
            r9 = Reflect.apply(r9, r11, [r13, r7]);
            r5 = r7;
          case 369:
            r9 = r5.samples;
            r7 = r9.get;
            r13 = Reflect.apply(r7, r9, [r8]);
            r2 = null;
            if (!(r13 == r2)) { block = 395; continue; }
            r13 = [];
          case 395:
            r7 = r13.push;
            r7 = Reflect.apply(r7, r13, [r10]);
            r11 = r5.samples;
            r9 = r11.set;
            r7 = r13.slice;
            r1 = -5;
            r7 = Reflect.apply(r7, r13, [r1]);
            r7 = Reflect.apply(r9, r11, [r8, r7]);
            r9 = r5.latency;
            r7 = r9.set;
            r7 = Reflect.apply(r7, r9, [r8, r10]);
            r10 = r5.evidenceAtRound;
            r9 = r10.set;
            r7 = r5.evidenceRound;
            r7 = Reflect.apply(r9, r10, [r8, r7]);
            r10 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/\\[", "i");
            r9 = r10.test;
            r11 = H.globalValue("String");
            r7 = r8;
            if (r7) { block = 512; continue; }
            r7 = r14;
          case 512:
            r11 = Reflect.apply(r11, r3, [r7]);
            r7 = r11.trim;
            r13 = Reflect.apply(r7, r11, []);
            r11 = r13.replace;
            r7 = new RegExp("\\/+$", "");
            r7 = Reflect.apply(r11, r13, [r7, r14]);
            r7 = Reflect.apply(r9, r10, [r7]);
            r10 = null;
            if (!r7) { block = 565; continue; }
            r10 = "ipv6";
          case 565:
            if (!r10) { block = 584; continue; }
            r9 = r5.familyFails;
            r7 = r9.delete;
            r7 = Reflect.apply(r7, r9, [r10]);
          case 584:
            r9 = arg3;
            r7 = null;
            if (!r9) { block = 732; continue; }
            r11 = H.globalValue("Number");
            r10 = r9.attempts;
            r14 = Reflect.apply(r11, r3, [r10]);
            r10 = H.globalValue("Number");
            r9 = r9.ok;
            r9 = Reflect.apply(r10, r3, [r9]);
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r14]);
            r7 = null;
            if (!r10) { block = 732; continue; }
            r4 = r14 <= r0;
            r7 = null;
            if (r4) { block = 732; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            if (!r10) { block = 728; continue; }
            if (r9 <= r0) { block = 728; continue; }
            r11 = H.globalValue("Math");
            r10 = r11.max;
            r13 = H.globalValue("Math");
            r12 = r13.min;
            r4 = r6[0];
            r9 = r14 / r9;
            r9 = Reflect.apply(r12, r13, [r4, r9]);
            r0 = 1;
            r7 = Reflect.apply(r10, r11, [r0, r9]);
            block = 732; continue;
          case 728:
            r7 = r6[0];
          case 732:
            if (r7 === r2) { block = 753; continue; }
            r6 = r5.lossPenalty;
            r5 = r6.set;
            r5 = Reflect.apply(r5, r6, [r8, r7]);
          case 753:
            return r3;
          case 755:
            return r3;
        }
      }
    }, env);
  }

  // F10824 · noteRouteFailure
  function make10824(env) {
    return H.capture(function noteRouteFailure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r12 = arguments[1];
      r2 = void 0;
      if (!(!(r12 === r2))) {
        r12 = "";
      }
      r6 = arg1;
      r10 = globalThis;
      r5 = H.globalValue("String");
      if (!(r6)) {
        r6 = "";
      }
      r6 = Reflect.apply(r5, r2, [r6]);
      r5 = r6.trim;
      r7 = Reflect.apply(r5, r6, []);
      r6 = r7.replace;
      r14 = "";
      r5 = new RegExp("\\/+$", "");
      r11 = Reflect.apply(r6, r7, [r5, r14]);
      if (!(r11)) {
        return r2;
      }
      r9 = env;
      r8 = r9[12];
      r5 = r8.get;
      r5 = Reflect.apply(r5, r8, [r12]);
      if (!(r5)) {
        r6 = {latency: null, samples: null, lossPenalty: null, failurePenalty: null, foreign: null, evidenceAtRound: null, evidenceRound: 0, staleRounds: 2, lastSwitch: null, familyFails: null, streamDrops: null};
        r7 = H.globalValue("Map");
        r13 = void 0;
        r17 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.latency = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r17 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.samples = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r17 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.lossPenalty = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r17 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.failurePenalty = r7;
        r7 = H.globalValue("Set");
        r13 = void 0;
        r17 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.foreign = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r17 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.evidenceAtRound = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r17 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.familyFails = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r17 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.streamDrops = r7;
        r7 = r8.set;
        r7 = Reflect.apply(r7, r8, [r12, r6]);
        r5 = r6;
      }
      r7 = r5.failurePenalty;
      r6 = r7.get;
      r13 = Reflect.apply(r6, r7, [r11]);
      r1 = null;
      if (!(!(r13 == r1))) {
        r13 = 1;
      }
      r8 = r5.failurePenalty;
      r7 = r8.set;
      r12 = H.globalValue("Math");
      r6 = r12.min;
      r4 = r9[2];
      r3 = r9[1];
      r0 = r13 * r3;
      r6 = Reflect.apply(r6, r12, [r4, r0]);
      r6 = Reflect.apply(r7, r8, [r11, r6]);
      r8 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/\\[", "i");
      r7 = r8.test;
      r12 = H.globalValue("String");
      r6 = r11;
      if (!(r6)) {
        r6 = r14;
      }
      r12 = Reflect.apply(r12, r2, [r6]);
      r6 = r12.trim;
      r13 = Reflect.apply(r6, r12, []);
      r12 = r13.replace;
      r6 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r12, r13, [r6, r14]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r8 = null;
      if (r6) {
        r8 = "ipv6";
      }
      if (r8) {
        r7 = r5.familyFails;
        r6 = r7.get;
        r7 = Reflect.apply(r6, r7, [r8]);
        if (!(!(r7 == r1))) {
          r6 = {urls: null, atRound: null};
          r10 = H.globalValue("Set");
          r12 = void 0;
          r17 = r12;
          r10 = Reflect.construct(r10, []);
          r10 = H.isObject(r10) ? r10 : r12;
          r6.urls = r10;
          r10 = r5.evidenceRound;
          r6.atRound = r10;
          r7 = r6;
        }
        r10 = r7.urls;
        r6 = r10.add;
        r6 = Reflect.apply(r6, r10, [r11]);
        r6 = r7.urls;
        r6 = r6.size;
        r1 = r9[7];
        if (!(!(r6 >= r1))) {
          r6 = r5.evidenceRound;
          r7.atRound = r6;
        }
        r6 = r5.familyFails;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r8, r7]);
      }
      return r2;
    }, env);
  }

  // F10825 · noteStreamDrop
  function make10825(env) {
    return H.capture(function noteStreamDrop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r12 = arguments[1];
      r2 = void 0;
      if (!(!(r12 === r2))) {
        r12 = "";
      }
      r7 = arg1;
      r5 = globalThis;
      r6 = H.globalValue("String");
      if (!(r7)) {
        r7 = "";
      }
      r7 = Reflect.apply(r6, r2, [r7]);
      r6 = r7.trim;
      r9 = Reflect.apply(r6, r7, []);
      r8 = r9.replace;
      r7 = "";
      r6 = new RegExp("\\/+$", "");
      r8 = Reflect.apply(r8, r9, [r6, r7]);
      if (!(r8)) {
        return r2;
      }
      r10 = env;
      r11 = r10[12];
      r6 = r11.get;
      r9 = Reflect.apply(r6, r11, [r12]);
      if (!(r9)) {
        r6 = {latency: null, samples: null, lossPenalty: null, failurePenalty: null, foreign: null, evidenceAtRound: null, evidenceRound: 0, staleRounds: 2, lastSwitch: null, familyFails: null, streamDrops: null};
        r7 = H.globalValue("Map");
        r13 = void 0;
        r16 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.latency = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r16 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.samples = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r16 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.lossPenalty = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r16 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.failurePenalty = r7;
        r7 = H.globalValue("Set");
        r13 = void 0;
        r16 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.foreign = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r16 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.evidenceAtRound = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r16 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.familyFails = r7;
        r7 = H.globalValue("Map");
        r13 = void 0;
        r16 = r13;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r13;
        r6.streamDrops = r7;
        r7 = r11.set;
        r7 = Reflect.apply(r7, r11, [r12, r6]);
        r9 = r6;
      }
      r7 = r9.streamDrops;
      r6 = r7.get;
      r11 = Reflect.apply(r6, r7, [r8]);
      r6 = H.globalValue("Math");
      r5 = r6.min;
      r3 = r10[10];
      r1 = null;
      r4 = r11 == r1;
      r7 = void 0;
      if (!(r4)) {
        r7 = r11.penalty;
      }
      if (!(!(r7 == r1))) {
        r7 = 1;
      }
      r1 = r10[9];
      r0 = r7 * r1;
      r10 = Reflect.apply(r5, r6, [r3, r0]);
      r7 = r9.streamDrops;
      r6 = r7.set;
      r5 = {penalty: null, atRound: null};
      r5.penalty = r10;
      r9 = r9.evidenceRound;
      r5.atRound = r9;
      r5 = Reflect.apply(r6, r7, [r8, r5]);
      return r2;
    }, env);
  }

  // F10826 · noteRouteProven
  function make10826(env) {
    return H.capture(function noteRouteProven(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = "";
      }
      r3 = arg1;
      r6 = globalThis;
      r2 = H.globalValue("String");
      if (!(r3)) {
        r3 = "";
      }
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r4.replace;
      r8 = "";
      r2 = new RegExp("\\/+$", "");
      r3 = Reflect.apply(r3, r4, [r2, r8]);
      if (!(r3)) {
        return r0;
      }
      r2 = env;
      r4 = r2[12];
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r5]);
      r1 = null;
      if (!(r2 == r1)) {
        r5 = r2.failurePenalty;
        r4 = r5.delete;
        r4 = Reflect.apply(r4, r5, [r3]);
      }
      if (!(r2 == r1)) {
        r5 = r2.foreign;
        r4 = r5.delete;
        r4 = Reflect.apply(r4, r5, [r3]);
      }
      r5 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/\\[", "i");
      r4 = r5.test;
      r6 = H.globalValue("String");
      if (!(r3)) {
        r3 = r8;
      }
      r6 = Reflect.apply(r6, r0, [r3]);
      r3 = r6.trim;
      r7 = Reflect.apply(r3, r6, []);
      r6 = r7.replace;
      r3 = new RegExp("\\/+$", "");
      r3 = Reflect.apply(r6, r7, [r3, r8]);
      r3 = Reflect.apply(r4, r5, [r3]);
      r4 = null;
      if (r3) {
        r4 = "ipv6";
      }
      if (r4) {
        if (!(r2 == r1)) {
          r3 = r2.familyFails;
          r2 = r3.delete;
          r2 = Reflect.apply(r2, r3, [r4]);
        }
      }
      return r0;
    }, env);
  }

  // F10827 · noteRouteVerified
  function make10827(env) {
    return H.capture(function noteRouteVerified(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = "";
      }
      r2 = env;
      r3 = r2[12];
      r2 = r3.get;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = null;
      if (!(r2 == r1)) {
        r5 = arg1;
        r4 = r2.foreign;
        r3 = r4.delete;
        r2 = globalThis;
        r2 = H.globalValue("String");
        if (!(r5)) {
          r5 = "";
        }
        r5 = Reflect.apply(r2, r0, [r5]);
        r2 = r5.trim;
        r7 = Reflect.apply(r2, r5, []);
        r6 = r7.replace;
        r5 = "";
        r2 = new RegExp("\\/+$", "");
        r2 = Reflect.apply(r6, r7, [r2, r5]);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r0;
    }, env);
  }

  // F10828 · noteRouteForeign
  function make10828(env) {
    return H.capture(function noteRouteForeign(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = "";
      }
      r2 = arg1;
      r4 = globalThis;
      r1 = H.globalValue("String");
      if (!(r2)) {
        r2 = "";
      }
      r2 = Reflect.apply(r1, r0, [r2]);
      r1 = r2.trim;
      r5 = Reflect.apply(r1, r2, []);
      r3 = r5.replace;
      r2 = "";
      r1 = new RegExp("\\/+$", "");
      r3 = Reflect.apply(r3, r5, [r1, r2]);
      if (r3) {
        r1 = env;
        r5 = r1[12];
        r1 = r5.get;
        r1 = Reflect.apply(r1, r5, [r6]);
        if (!(r1)) {
          r2 = {latency: null, samples: null, lossPenalty: null, failurePenalty: null, foreign: null, evidenceAtRound: null, evidenceRound: 0, staleRounds: 2, lastSwitch: null, familyFails: null, streamDrops: null};
          r7 = H.globalValue("Map");
          r8 = void 0;
          r11 = r8;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r8;
          r2.latency = r7;
          r7 = H.globalValue("Map");
          r8 = void 0;
          r11 = r8;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r8;
          r2.samples = r7;
          r7 = H.globalValue("Map");
          r8 = void 0;
          r11 = r8;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r8;
          r2.lossPenalty = r7;
          r7 = H.globalValue("Map");
          r8 = void 0;
          r11 = r8;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r8;
          r2.failurePenalty = r7;
          r7 = H.globalValue("Set");
          r8 = void 0;
          r11 = r8;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r8;
          r2.foreign = r7;
          r7 = H.globalValue("Map");
          r8 = void 0;
          r11 = r8;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r8;
          r2.evidenceAtRound = r7;
          r7 = H.globalValue("Map");
          r8 = void 0;
          r11 = r8;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r8;
          r2.familyFails = r7;
          r4 = H.globalValue("Map");
          r7 = void 0;
          r11 = r7;
          r4 = Reflect.construct(r4, []);
          r4 = H.isObject(r4) ? r4 : r7;
          r2.streamDrops = r4;
          r4 = r5.set;
          r4 = Reflect.apply(r4, r5, [r6, r2]);
          r1 = r2;
        }
        r2 = r1.foreign;
        r1 = r2.add;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F10829 · isRouteForeign
  function make10829(env) {
    return H.capture(function isRouteForeign(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = "";
      }
      r3 = env;
      r4 = r3[12];
      r3 = r4.get;
      r4 = Reflect.apply(r3, r4, [r5]);
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r7 = arg1;
        r6 = r4.foreign;
        r5 = r6.has;
        r4 = globalThis;
        r4 = H.globalValue("String");
        if (!(r7)) {
          r7 = "";
        }
        r7 = Reflect.apply(r4, r0, [r7]);
        r4 = r7.trim;
        r9 = Reflect.apply(r4, r7, []);
        r8 = r9.replace;
        r7 = "";
        r4 = new RegExp("\\/+$", "");
        r4 = Reflect.apply(r8, r9, [r4, r7]);
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      if (!(!(r3 == r1))) {
        r3 = false;
      }
      return r3;
    }, env);
  }

  // F10830 · routeLatencyOf
  function make10830(env) {
    return H.capture(function routeLatencyOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = "";
      }
      r3 = env;
      r4 = r3[12];
      r3 = r4.get;
      r4 = Reflect.apply(r3, r4, [r5]);
      r1 = null;
      r2 = r4 == r1;
      r3 = void 0;
      if (!(r2)) {
        r7 = arg1;
        r6 = r4.latency;
        r5 = r6.get;
        r4 = globalThis;
        r4 = H.globalValue("String");
        if (!(r7)) {
          r7 = "";
        }
        r7 = Reflect.apply(r4, r0, [r7]);
        r4 = r7.trim;
        r9 = Reflect.apply(r4, r7, []);
        r8 = r9.replace;
        r7 = "";
        r4 = new RegExp("\\/+$", "");
        r4 = Reflect.apply(r8, r9, [r4, r7]);
        r3 = Reflect.apply(r5, r6, [r4]);
      }
      if (!(!(r3 == r1))) {
        r3 = null;
      }
      return r3;
    }, env);
  }

  // F10831 · freshRouteLatencyOf
  function make10831(env) {
    return H.capture(function freshRouteLatencyOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arguments[1];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = "";
      }
      r3 = env;
      r5 = arg1;
      r4 = r3[12];
      r3 = r4.get;
      r4 = Reflect.apply(r3, r4, [r6]);
      r3 = globalThis;
      r3 = H.globalValue("String");
      if (!(r5)) {
        r5 = "";
      }
      r5 = Reflect.apply(r3, r0, [r5]);
      r3 = r5.trim;
      r7 = Reflect.apply(r3, r5, []);
      r6 = r7.replace;
      r5 = "";
      r3 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r6, r7, [r3, r5]);
      r1 = null;
      r3 = null;
      if (r4) {
        r7 = r4.evidenceAtRound;
        r5 = r7.get;
        r7 = Reflect.apply(r5, r7, [r6]);
        r0 = r7 !== r0;
        if (r0) {
          r5 = r4.evidenceRound;
          r7 = r5 - r7;
          r5 = r4.staleRounds;
          r0 = r7 <= r5;
        }
        r3 = null;
        if (r0) {
          r5 = r4.latency;
          r4 = r5.get;
          r4 = Reflect.apply(r4, r5, [r6]);
          if (!(!(r4 == r1))) {
            r4 = null;
          }
          r3 = r4;
        }
      }
      return r3;
    }, env);
  }

  // F10832 · penaltyFor
  function make10832(env) {
    return H.capture(function penaltyFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r6 = arg2;
      r5 = r3.lossPenalty;
      r4 = r5.get;
      r5 = Reflect.apply(r4, r5, [r6]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = 1;
      }
      r7 = r3.failurePenalty;
      r4 = r7.get;
      r4 = Reflect.apply(r4, r7, [r6]);
      if (!(!(r4 == r1))) {
        r4 = 1;
      }
      r4 = r5 * r4;
      r5 = r3.streamDrops;
      r3 = r5.get;
      r5 = Reflect.apply(r3, r5, [r6]);
      r2 = r5 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.penalty;
      }
      if (!(!(r3 == r1))) {
        r3 = 1;
      }
      r3 = r4 * r3;
      return r3;
    }, env);
  }

  // F10833 · routeCostOf
  function make10833(env) {
    return H.capture(function routeCostOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = arguments[1];
      r2 = void 0;
      if (!(!(r7 === r2))) {
        r7 = "";
      }
      r4 = env;
      r6 = arg1;
      r5 = r4[12];
      r4 = r5.get;
      r5 = Reflect.apply(r4, r5, [r7]);
      r4 = globalThis;
      r4 = H.globalValue("String");
      if (!(r6)) {
        r6 = "";
      }
      r6 = Reflect.apply(r4, r2, [r6]);
      r4 = r6.trim;
      r8 = Reflect.apply(r4, r6, []);
      r7 = r8.replace;
      r6 = "";
      r4 = new RegExp("\\/+$", "");
      r9 = Reflect.apply(r7, r8, [r4, r6]);
      r1 = null;
      r3 = r5 == r1;
      r6 = void 0;
      if (!(r3)) {
        r7 = r5.latency;
        r4 = r7.get;
        r6 = Reflect.apply(r4, r7, [r9]);
      }
      r4 = null;
      if (r5) {
        r4 = null;
        if (!(r6 === r2)) {
          r8 = r5.lossPenalty;
          r7 = r8.get;
          r8 = Reflect.apply(r7, r8, [r9]);
          if (!(!(r8 == r1))) {
            r8 = 1;
          }
          r10 = r5.failurePenalty;
          r7 = r10.get;
          r7 = Reflect.apply(r7, r10, [r9]);
          if (!(!(r7 == r1))) {
            r7 = 1;
          }
          r7 = r8 * r7;
          r8 = r5.streamDrops;
          r5 = r8.get;
          r8 = Reflect.apply(r5, r8, [r9]);
          r3 = r8 == r1;
          r5 = void 0;
          if (!(r3)) {
            r5 = r8.penalty;
          }
          if (!(!(r5 == r1))) {
            r5 = 1;
          }
          r5 = r7 * r5;
          r4 = r6 * r5;
        }
      }
      return r4;
    }, env);
  }

  // F10834 · forgetRouteFacts
  function make10834(env) {
    return H.capture(function forgetRouteFacts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arguments[0];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = "";
      }
      r1 = env;
      r2 = r1[12];
      r1 = r2.delete;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r0;
    }, env);
  }

  // F10835 · settledCostOf
  function make10835(env) {
    return H.capture(function settledCostOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = arg1;
      r10 = arg2;
      r5 = r8.samples;
      r4 = r5.get;
      r4 = Reflect.apply(r4, r5, [r10]);
      r2 = null;
      r3 = r4 == r2;
      r7 = void 0;
      r5 = void 0;
      if (!(r3)) {
        r5 = r4.length;
      }
      if (!(r5)) {
        r6 = r8.latency;
        r5 = r6.get;
        r6 = Reflect.apply(r5, r6, [r10]);
      } else {
        r9 = [];
        r12 = 0;
        r14 = r9;
        r13 = r4;
        r1 = H.append(r14, r13, r12);
        r5 = r9.sort;
        r4 = make22800(r7);
        r9 = Reflect.apply(r5, r9, [r4]);
        r4 = globalThis;
        r5 = H.globalValue("Math");
        r4 = r5.floor;
        r11 = r9.length;
        r1 = 2;
        r0 = r11 / r1;
        r5 = Reflect.apply(r4, r5, [r0]);
        r4 = r9.length;
        r0 = r4 % r1;
        if (!(r0)) {
          r0 = 1;
          r0 = r5 - r0;
          r11 = r9[r0];
          r4 = r9[r5];
          r4 = r11 + r4;
          r4 = r4 / r1;
        } else {
          r4 = r9[r5];
        }
        r6 = r4;
      }
      r4 = void 0;
      if (!(r6 === r4)) {
        r9 = r8.lossPenalty;
        r5 = r9.get;
        r9 = Reflect.apply(r5, r9, [r10]);
        if (!(!(r9 == r2))) {
          r9 = 1;
        }
        r11 = r8.failurePenalty;
        r5 = r11.get;
        r5 = Reflect.apply(r5, r11, [r10]);
        if (!(!(r5 == r2))) {
          r5 = 1;
        }
        r5 = r9 * r5;
        r9 = r8.streamDrops;
        r8 = r9.get;
        r8 = Reflect.apply(r8, r9, [r10]);
        r3 = r8 == r2;
        r7 = void 0;
        if (!(r3)) {
          r7 = r8.penalty;
        }
        if (!(!(r7 == r2))) {
          r7 = 1;
        }
        r5 = r5 * r7;
        r4 = r6 * r5;
      }
      return r4;
    }, env);
  }

  // F10836 · noiseCostOf
  function make10836(env) {
    return H.capture(function noiseCostOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r7 = arg1;
      r9 = arg2;
      r6 = r7.samples;
      r5 = r6.get;
      r5 = Reflect.apply(r5, r6, [r9]);
      r4 = null;
      if (!(!(r5 == r4))) {
        r5 = [];
      }
      r8 = env;
      r11 = [];
      r2 = 0;
      r14 = r11;
      r13 = r5;
      r12 = 0;
      r0 = H.append(r14, r13, r12);
      r10 = r11.sort;
      r6 = void 0;
      r5 = make22801(r6);
      r10 = Reflect.apply(r10, r11, [r5]);
      r5 = r10.length;
      r3 = r8[3];
      if (!(r5 < r3)) {
        r8 = r10.length;
        r0 = 4;
        r5 = r10;
        if (!(!(r8 >= r0))) {
          r8 = r10.slice;
          r1 = -1;
          r0 = 1;
          r5 = Reflect.apply(r8, r10, [r0, r1]);
        }
        r8 = r5.length;
        r1 = 1;
        r0 = r8 - r1;
        r8 = r5[r0];
        r5 = r5[0];
        r5 = r8 - r5;
        r0 = 2;
        r0 = r5 / r0;
        r8 = r7.lossPenalty;
        r5 = r8.get;
        r8 = Reflect.apply(r5, r8, [r9]);
        if (!(!(r8 == r4))) {
          r8 = r1;
        }
        r10 = r7.failurePenalty;
        r5 = r10.get;
        r5 = Reflect.apply(r5, r10, [r9]);
        if (!(!(r5 == r4))) {
          r5 = r1;
        }
        r5 = r8 * r5;
        r8 = r7.streamDrops;
        r7 = r8.get;
        r7 = Reflect.apply(r7, r8, [r9]);
        r3 = r7 == r4;
        r6 = void 0;
        if (!(r3)) {
          r6 = r7.penalty;
        }
        if (!(!(r6 == r4))) {
          r6 = r1;
        }
        r5 = r5 * r6;
        r0 = r0 * r5;
        return r0;
      }
      return r2;
    }, env);
  }

  // F10837 · urlsForWrite
  function make10837(env) {
    return H.capture(function urlsForWrite(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.scope(env);
      r4 = arg1;
      r2 = arg3;
      r3[0] = r2;
      r5 = arg2;
      r2 = r4;
      if (r5) {
        r5 = r4.filter;
        r3 = make22802(r3);
        r2 = Reflect.apply(r5, r4, [r3]);
      }
      r3 = r2.length;
      r0 = 0;
      if (!(!(r3 > r0))) {
        r4 = r2;
      }
      r3 = r4.map;
      r1 = void 0;
      r2 = make22803(r1);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F10838 · verifiedWriteRoutes
  function make10838(env) {
    return H.capture(function verifiedWriteRoutes(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = H.scope(null);
      r5 = arg4;
      r4[0] = r5;
      r5 = arg5;
      r4[1] = r5;
      r6 = arguments[5];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = false;
      }
      r5 = arg1;
      r4[2] = r6;
      r4[3] = r2;
      r4[4] = r2;
      r6 = r5.length;
      r0 = 0;
      if (!(r6 === r0)) {
        r9 = arg2;
        r8 = globalThis;
        r7 = H.globalValue("String");
        if (!(r9)) {
          r9 = "";
        }
        r6 = env;
        r10 = arg3;
        r9 = Reflect.apply(r7, r2, [r9]);
        r7 = r9.trim;
        r12 = Reflect.apply(r7, r9, []);
        r11 = r12.replace;
        r9 = "";
        r7 = new RegExp("\\/+$", "");
        r7 = Reflect.apply(r11, r12, [r7, r9]);
        r4[3] = r7;
        r9 = r6[12];
        r6 = r9.get;
        r6 = Reflect.apply(r6, r9, [r10]);
        if (!(r6)) {
          r7 = {latency: null, samples: null, lossPenalty: null, failurePenalty: null, foreign: null, evidenceAtRound: null, evidenceRound: 0, staleRounds: 2, lastSwitch: null, familyFails: null, streamDrops: null};
          r11 = H.globalValue("Map");
          r12 = void 0;
          r16 = r12;
          r11 = Reflect.construct(r11, []);
          r11 = H.isObject(r11) ? r11 : r12;
          r7.latency = r11;
          r11 = H.globalValue("Map");
          r12 = void 0;
          r16 = r12;
          r11 = Reflect.construct(r11, []);
          r11 = H.isObject(r11) ? r11 : r12;
          r7.samples = r11;
          r11 = H.globalValue("Map");
          r12 = void 0;
          r16 = r12;
          r11 = Reflect.construct(r11, []);
          r11 = H.isObject(r11) ? r11 : r12;
          r7.lossPenalty = r11;
          r11 = H.globalValue("Map");
          r12 = void 0;
          r16 = r12;
          r11 = Reflect.construct(r11, []);
          r11 = H.isObject(r11) ? r11 : r12;
          r7.failurePenalty = r11;
          r11 = H.globalValue("Set");
          r12 = void 0;
          r16 = r12;
          r11 = Reflect.construct(r11, []);
          r11 = H.isObject(r11) ? r11 : r12;
          r7.foreign = r11;
          r11 = H.globalValue("Map");
          r12 = void 0;
          r16 = r12;
          r11 = Reflect.construct(r11, []);
          r11 = H.isObject(r11) ? r11 : r12;
          r7.evidenceAtRound = r11;
          r11 = H.globalValue("Map");
          r12 = void 0;
          r16 = r12;
          r11 = Reflect.construct(r11, []);
          r11 = H.isObject(r11) ? r11 : r12;
          r7.familyFails = r11;
          r8 = H.globalValue("Map");
          r11 = void 0;
          r16 = r11;
          r8 = Reflect.construct(r8, []);
          r8 = H.isObject(r8) ? r8 : r11;
          r7.streamDrops = r8;
          r8 = r9.set;
          r8 = Reflect.apply(r8, r9, [r10, r7]);
          r6 = r7;
        }
        r4[4] = r6;
        r6 = r5.filter;
        r4 = make22804(r4);
        r4 = Reflect.apply(r6, r5, [r4]);
        r6 = r4.length;
        if (!(r6 > r0)) {
          r6 = [];
          r15 = r6;
          r14 = r5;
          r13 = 0;
          r1 = H.append(r15, r14, r13);
          r4 = r6;
        }
        return r4;
      }
      r4 = [];
      r15 = r4;
      r14 = r5;
      r13 = 0;
      r0 = H.append(r15, r14, r13);
      return r4;
    }, env);
  }

  // F10839 · orderRouteCandidates
  function make10839(env) {
    return H.capture(function orderRouteCandidates(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arguments[1];
              r7 = void 0;
              if (!(r1 === r7)) { block = 13; continue; }
              r1 = "";
            case 13:
              handler = -1;
              r14 = arguments[2];
              if (!(r14 === r7)) { block = 24; continue; }
              r14 = [];
            case 24:
              handler = -1;
              r3 = arguments[3];
              if (!(r3 === r7)) { block = 35; continue; }
              r3 = "";
            case 35:
              handler = -1;
              r10 = env;
              r2 = H.scope(env);
              r12 = arg1;
              r2[0] = r7;
              r2[1] = r7;
              r15 = void 0;
              r4 = void 0;
              r2[2] = r7;
              r11 = void 0;
              r9 = void 0;
              r2[3] = r7;
              r0 = r10[13];
              r3 = Reflect.apply(r0, r7, [r3]);
              r2[0] = r3;
              r0 = r10[14];
              r6 = Reflect.apply(r0, r7, [r1]);
              r2[1] = r6;
              r1 = r12.filter;
              r0 = make22805(r2);
              r5 = Reflect.apply(r1, r12, [r0]);
              r13 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r24 = r1;
              r0 = Reflect.construct(r0, []);
              r8 = H.isObject(r0) ? r0 : r1;
              r16 = r3.familyFails;
              r0 = r16;
              r1 = H.begin(r0);
            case 144:
              handler = -1;
              r16 = r0;
              step = H.next(r1); if (step) { r17 = step.value; } else { r1 = r17 = void 0; };
              r16 = r1;
              if (r16 === r7) { block = 305; continue; }
              handler = 298;
              r19 = r17;
              r16 = H.begin(r19);
              r17 = r19;
              step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
              r17 = r16;
              r17 = r17 === r7;
              r18 = void 0;
              if (r17) { block = 189; continue; }
              r18 = r20;
            case 189:
              handler = 298;
              r15 = r18;
              r18 = void 0;
              if (r17) { block = 222; continue; }
              step = H.next(r16); if (step) { r20 = step.value; } else { r16 = r20 = void 0; };
              r19 = r16;
              r19 = r19 === r7;
              r18 = void 0;
              r17 = r19;
              if (r19) { block = 222; continue; }
              r18 = r20;
              r17 = r19;
            case 222:
              handler = 298;
              r4 = r18;
              if (r17) { block = 231; continue; }
              H.close(r16, false);
            case 231:
              handler = 298;
              r16 = r4;
              r16 = r16.urls;
              r17 = r16.size;
              r16 = r10[7];
              if (!(r17 >= r16)) { block = 293; continue; }
              r17 = r3.evidenceRound;
              r16 = r4;
              r16 = r16.atRound;
              r17 = r17 - r16;
              r16 = r10[8];
              if (!(r17 <= r16)) { block = 293; continue; }
              r17 = r8.add;
              r16 = r15;
              r16 = Reflect.apply(r17, r8, [r16]);
            case 293:
              handler = 298;
              block = 144; continue;
            case 298:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 305:
              handler = -1;
              r4 = H.globalValue("Set");
              if (r14) { block = 318; continue; }
              r14 = [];
            case 318:
              handler = -1;
              r1 = r14.map;
              r0 = r10[14];
              r14 = Reflect.apply(r1, r14, [r0]);
              r1 = r14.filter;
              r0 = H.globalValue("Boolean");
              r23 = Reflect.apply(r1, r14, [r0]);
              r1 = void 0;
              r24 = r1;
              r0 = Reflect.construct(r4, [r23]);
              r1 = H.isObject(r0) ? r0 : r1;
              r2[2] = r1;
              r0 = r12;
              r4 = H.begin(r0);
            case 373:
              handler = -1;
              r12 = r0;
              step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
              r14 = r4;
              if (r14 === r7) { block = 462; continue; }
              handler = 455;
              r11 = r12;
              r14 = r10[15];
              r12 = r12.url;
              r12 = Reflect.apply(r14, r7, [r12]);
              r9 = r12;
              if (!r12) { block = 453; continue; }
              r14 = r8.has;
              r12 = r9;
              r12 = Reflect.apply(r14, r8, [r12]);
              if (!r12) { block = 453; continue; }
              r14 = r1.add;
              r15 = r10[14];
              r12 = r11;
              r12 = r12.url;
              r12 = Reflect.apply(r15, r7, [r12]);
              r12 = Reflect.apply(r14, r1, [r12]);
            case 453:
              handler = 455;
              block = 373; continue;
            case 455:
              handler = -1;
              r0 = caught;
              H.close(r4, true);
              throw r0;
            case 462:
              handler = -1;
              r0 = r5.length;
              r9 = 0;
              r0 = r0 > r9;
              if (!r0) { block = 492; continue; }
              r8 = r5.every;
              r4 = make22806(r2);
              r0 = Reflect.apply(r8, r5, [r4]);
            case 492:
              handler = -1;
              r4 = r1;
              if (!r0) { block = 519; continue; }
              r0 = H.globalValue("Set");
              r1 = void 0;
              r24 = r1;
              r0 = Reflect.construct(r0, []);
              r4 = H.isObject(r0) ? r0 : r1;
            case 519:
              handler = -1;
              r2[3] = r4;
              r1 = r5.filter;
              r0 = make22807(r2);
              r11 = Reflect.apply(r1, r5, [r0]);
              r1 = r5.filter;
              r0 = make22808(r2);
              r8 = Reflect.apply(r1, r5, [r0]);
              r1 = r11.filter;
              r0 = make22809(r2);
              r5 = Reflect.apply(r1, r11, [r0]);
              r1 = r5.sort;
              r0 = make22810(r2);
              r5 = Reflect.apply(r1, r5, [r0]);
              r1 = r11.filter;
              r0 = make22811(r2);
              r11 = Reflect.apply(r1, r11, [r0]);
              r0 = [];
              r23 = r0;
              r22 = r5;
              r21 = 0;
              r21 = H.append(r23, r22, r21);
              r23 = r0;
              r22 = r11;
              r21 = H.append(r23, r22, r21);
              r23 = r0;
              r22 = r8;
              r1 = H.append(r23, r22, r21);
              r8 = r0.findIndex;
              r1 = make22812(r2);
              r8 = Reflect.apply(r8, r0, [r1]);
              if (r8 <= r9) { block = 1120; continue; }
              r1 = r4.has;
              r1 = Reflect.apply(r1, r4, [r6]);
              if (r1) { block = 1120; continue; }
              r1 = r10[18];
              r14 = Reflect.apply(r1, r7, [r3, r6]);
              if (r14 === r7) { block = 1118; continue; }
              r4 = r5.find;
              r2 = make22813(r2);
              r2 = Reflect.apply(r4, r5, [r2]);
              r5 = "";
              if (!r2) { block = 726; continue; }
              r11 = r10[14];
              r4 = r2.url;
              r5 = Reflect.apply(r11, r7, [r4]);
            case 726:
              handler = -1;
              r4 = void 0;
              if (!r2) { block = 737; continue; }
              r4 = Reflect.apply(r1, r7, [r3, r5]);
            case 737:
              handler = -1;
              r1 = r4 !== r7;
              r11 = 0;
              if (!r1) { block = 750; continue; }
              r11 = r14 - r4;
            case 750:
              handler = -1;
              r4 = r10[19];
              r17 = Reflect.apply(r4, r7, [r3, r6]);
              r12 = Reflect.apply(r4, r7, [r3, r5]);
              r15 = r10[17];
              r16 = Reflect.apply(r15, r7, [r3, r6]);
              r4 = 1;
              r18 = r16 === r4;
              if (!r18) { block = 796; continue; }
              r15 = Reflect.apply(r15, r7, [r3, r5]);
              r18 = r15 === r4;
            case 796:
              handler = -1;
              r16 = H.globalValue("Math");
              r15 = r16.max;
              r13 = r10[4];
              r14 = r14 * r13;
              r13 = 0;
              if (!r18) { block = 824; continue; }
              r13 = r10[5];
            case 824:
              handler = -1;
              r12 = r17 + r12;
              r12 = Reflect.apply(r15, r16, [r12, r14, r13]);
              r10 = r10[16];
              r10 = Reflect.apply(r10, r7, [r3, r6]);
              if (r10) { block = 915; continue; }
              if (!r2) { block = 913; continue; }
              if (!(r11 > r9)) { block = 913; continue; }
              if (!(r11 <= r12)) { block = 913; continue; }
              r9 = r0.splice;
              r13 = Reflect.apply(r9, r0, [r8, r4]);
              r10 = r13;
              r9 = H.begin(r10);
              step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
              r10 = r9;
              r13 = r10 === r7;
              r10 = void 0;
              if (r13) { block = 896; continue; }
              r10 = r14;
            case 896:
              handler = -1;
              if (r13) { block = 902; continue; }
              H.close(r9, false);
            case 902:
              handler = -1;
              r9 = r0.unshift;
              r9 = Reflect.apply(r9, r0, [r10]);
            case 913:
              handler = -1;
              return r0;
            case 915:
              handler = -1;
              r10 = r3.lastSwitch;
              r9 = null;
              r13 = r10 == r9;
              r9 = void 0;
              if (r13) { block = 938; continue; }
              r9 = r10.to;
            case 938:
              handler = -1;
              r10 = r9 === r6;
              if (!r10) { block = 960; continue; }
              r9 = r3.lastSwitch;
              r9 = r9.from;
              r10 = r9 === r5;
            case 960:
              handler = -1;
              if (!r1) { block = 967; continue; }
              r1 = r11 > r12;
            case 967:
              handler = -1;
              r9 = !r10;
              if (!r10) { block = 984; continue; }
              r10 = 2;
              r10 = r12 * r10;
              r9 = r11 > r10;
            case 984:
              handler = -1;
              if (!r2) { block = 993; continue; }
              if (!r9) { block = 993; continue; }
              if (r1) { block = 1049; continue; }
            case 993:
              handler = -1;
              r1 = r0.splice;
              r9 = Reflect.apply(r1, r0, [r8, r4]);
              r8 = r9;
              r1 = H.begin(r8);
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r8 = r1;
              r8 = r8 === r7;
              r7 = void 0;
              if (r8) { block = 1030; continue; }
              r7 = r9;
            case 1030:
              handler = -1;
              if (r8) { block = 1036; continue; }
              H.close(r1, false);
            case 1036:
              handler = -1;
              r1 = r0.unshift;
              r1 = Reflect.apply(r1, r0, [r7]);
              return r0;
            case 1049:
              handler = -1;
              r1 = {from: null, to: null, round: null};
              r1.from = r6;
              r1.to = r5;
              r5 = r3.evidenceRound;
              r1.round = r5;
              r3.lastSwitch = r1;
              r1 = r0.indexOf;
              r3 = Reflect.apply(r1, r0, [r2]);
              r1 = r0.splice;
              r1 = Reflect.apply(r1, r0, [r3, r4]);
              r1 = r0.unshift;
              r1 = Reflect.apply(r1, r0, [r2]);
              return r0;
            case 1118:
              handler = -1;
              return r0;
            case 1120:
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

  // F22800
  function make22800(env) {
    return H.capture(function fn22800(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F22801
  function make22801(env) {
    return H.capture(function fn22801(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F22802
  function make22802(env) {
    return H.capture(function fn22802(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r4 = r2.channel;
      r3 = "lan";
      r0 = r4 !== r3;
      if (r0) {
        r4 = r2.channel;
        r3 = "ipv6";
        r0 = r4 !== r3;
      }
      if (!(r0)) {
        r3 = env;
        r4 = r3[0];
        r3 = r2.channel;
        r2 = r2.url;
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r3, r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F22803
  function make22803(env) {
    return H.capture(function fn22803(arg1) {
      return arg1.url;
    }, env);
  }

  // F22804
  function make22804(env) {
    return H.capture(function fn22804(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r5 = r3.url;
            r2 = globalThis;
            r4 = H.globalValue("String");
            if (r5) { block = 23; continue; }
            r5 = "";
          case 23:
            r2 = env;
            r0 = void 0;
            r5 = Reflect.apply(r4, r0, [r5]);
            r4 = r5.trim;
            r7 = Reflect.apply(r4, r5, []);
            r6 = r7.replace;
            r5 = "";
            r4 = new RegExp("\\/+$", "");
            r5 = Reflect.apply(r6, r7, [r4, r5]);
            r4 = r2[3];
            if (r5 === r4) { block = 280; continue; }
            r6 = r3.channel;
            r4 = "relay";
            if (r6 === r4) { block = 276; continue; }
            r6 = r3.channel;
            r4 = "cloudflare";
            if (r6 === r4) { block = 276; continue; }
            r6 = r3.channel;
            r4 = "custom";
            if (r6 === r4) { block = 276; continue; }
            r4 = r2[0];
            if (!r4) { block = 186; continue; }
            r6 = r3.channel;
            r4 = "lan";
            if (r6 === r4) { block = 163; continue; }
            r6 = r3.channel;
            r4 = "ipv6";
            if (!(r6 === r4)) { block = 186; continue; }
          case 163:
            r7 = r2[1];
            r6 = r3.channel;
            r4 = r3.url;
            r4 = Reflect.apply(r7, r0, [r6, r4]);
            if (r4) { block = 272; continue; }
          case 186:
            r4 = r2[2];
            if (!r4) { block = 219; continue; }
            r6 = r3.channel;
            r4 = "lan";
            if (r6 === r4) { block = 268; continue; }
            r4 = r3.channel;
            r3 = "ipv6";
            if (r4 === r3) { block = 268; continue; }
          case 219:
            r2 = r2[4];
            r4 = r2.evidenceAtRound;
            r3 = r4.get;
            r4 = Reflect.apply(r3, r4, [r5]);
            r0 = r4 !== r0;
            if (!r0) { block = 266; continue; }
            r3 = r2.evidenceRound;
            r3 = r3 - r4;
            r2 = r2.staleRounds;
            r0 = r3 <= r2;
          case 266:
            return r0;
          case 268:
            r0 = true;
            return r0;
          case 272:
            r0 = false;
            return r0;
          case 276:
            r0 = true;
            return r0;
          case 280:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F22805
  function make22805(env) {
    return H.capture(function fn22805(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r1 = r1[0];
      r3 = r1.foreign;
      r2 = r3.has;
      r1 = arg1;
      r4 = r1.url;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r1, r0, [r4]);
      r1 = r4.trim;
      r6 = Reflect.apply(r1, r4, []);
      r5 = r6.replace;
      r4 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r5, r6, [r1, r4]);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = !r1;
      return r0;
    }, env);
  }

  // F22806
  function make22806(env) {
    return H.capture(function fn22806(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = r1[2];
      r2 = r3.has;
      r1 = arg1;
      r4 = r1.url;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r1, r0, [r4]);
      r1 = r4.trim;
      r6 = Reflect.apply(r1, r4, []);
      r5 = r6.replace;
      r4 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r5, r6, [r1, r4]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F22807
  function make22807(env) {
    return H.capture(function fn22807(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = r1[3];
      r2 = r3.has;
      r1 = arg1;
      r4 = r1.url;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r1, r0, [r4]);
      r1 = r4.trim;
      r6 = Reflect.apply(r1, r4, []);
      r5 = r6.replace;
      r4 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r5, r6, [r1, r4]);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = !r1;
      return r0;
    }, env);
  }

  // F22808
  function make22808(env) {
    return H.capture(function fn22808(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = r1[3];
      r2 = r3.has;
      r1 = arg1;
      r4 = r1.url;
      r1 = globalThis;
      r1 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r1, r0, [r4]);
      r1 = r4.trim;
      r6 = Reflect.apply(r1, r4, []);
      r5 = r6.replace;
      r4 = "";
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r5, r6, [r1, r4]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F22809
  function make22809(env) {
    return H.capture(function fn22809(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r2 = r2[0];
      r3 = arg1;
      r4 = r3.url;
      r3 = globalThis;
      r3 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r3 = r4.trim;
      r6 = Reflect.apply(r3, r4, []);
      r5 = r6.replace;
      r4 = "";
      r3 = new RegExp("\\/+$", "");
      r5 = Reflect.apply(r5, r6, [r3, r4]);
      r4 = r2.evidenceAtRound;
      r3 = r4.get;
      r4 = Reflect.apply(r3, r4, [r5]);
      r0 = r4 !== r0;
      if (r0) {
        r3 = r2.evidenceRound;
        r3 = r3 - r4;
        r2 = r2.staleRounds;
        r0 = r3 <= r2;
      }
      return r0;
    }, env);
  }

  // F22810
  function make22810(env) {
    return H.capture(function fn22810(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env.p;
      r4 = r1[18];
      r1 = env;
      r3 = r1[0];
      r1 = arg1;
      r6 = r1.url;
      r1 = globalThis;
      r2 = H.globalValue("String");
      if (!(r6)) {
        r6 = "";
      }
      r5 = arg2;
      r0 = void 0;
      r6 = Reflect.apply(r2, r0, [r6]);
      r2 = r6.trim;
      r8 = Reflect.apply(r2, r6, []);
      r6 = r8.replace;
      r7 = "";
      r2 = new RegExp("\\/+$", "");
      r2 = Reflect.apply(r6, r8, [r2, r7]);
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      r5 = r5.url;
      r1 = H.globalValue("String");
      if (!(r5)) {
        r5 = r7;
      }
      r5 = Reflect.apply(r1, r0, [r5]);
      r1 = r5.trim;
      r6 = Reflect.apply(r1, r5, []);
      r5 = r6.replace;
      r1 = new RegExp("\\/+$", "");
      r1 = Reflect.apply(r5, r6, [r1, r7]);
      r1 = Reflect.apply(r4, r0, [r3, r1]);
      r1 = r2 - r1;
      return r1;
    }, env);
  }

  // F22811
  function make22811(env) {
    return H.capture(function fn22811(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r2 = r2[0];
      r3 = arg1;
      r4 = r3.url;
      r3 = globalThis;
      r3 = H.globalValue("String");
      if (!(r4)) {
        r4 = "";
      }
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r3 = r4.trim;
      r6 = Reflect.apply(r3, r4, []);
      r5 = r6.replace;
      r4 = "";
      r3 = new RegExp("\\/+$", "");
      r5 = Reflect.apply(r5, r6, [r3, r4]);
      r4 = r2.evidenceAtRound;
      r3 = r4.get;
      r4 = Reflect.apply(r3, r4, [r5]);
      r0 = r4 !== r0;
      if (r0) {
        r3 = r2.evidenceRound;
        r3 = r3 - r4;
        r2 = r2.staleRounds;
        r0 = r3 <= r2;
      }
      r0 = !r0;
      return r0;
    }, env);
  }

  // F22812
  function make22812(env) {
    return H.capture(function fn22812(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r3 = r1.url;
      r1 = globalThis;
      r2 = H.globalValue("String");
      if (!(r3)) {
        r3 = "";
      }
      r1 = env;
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r5 = Reflect.apply(r2, r3, []);
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("\\/+$", "");
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      r1 = r1[1];
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F22813
  function make22813(env) {
    return H.capture(function fn22813(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = arg1;
      r9 = r8.url;
      r5 = globalThis;
      r7 = H.globalValue("String");
      if (!(r9)) {
        r9 = "";
      }
      r6 = env;
      r2 = void 0;
      r9 = Reflect.apply(r7, r2, [r9]);
      r7 = r9.trim;
      r11 = Reflect.apply(r7, r9, []);
      r9 = r11.replace;
      r10 = "";
      r7 = new RegExp("\\/+$", "");
      r9 = Reflect.apply(r9, r11, [r7, r10]);
      r7 = r6[1];
      r1 = r9 !== r7;
      if (r1) {
        r6 = r6[0];
        r7 = r6.samples;
        r6 = r7.get;
        r8 = r8.url;
        r5 = H.globalValue("String");
        if (!(r8)) {
          r8 = r10;
        }
        r8 = Reflect.apply(r5, r2, [r8]);
        r5 = r8.trim;
        r9 = Reflect.apply(r5, r8, []);
        r8 = r9.replace;
        r5 = new RegExp("\\/+$", "");
        r5 = Reflect.apply(r8, r9, [r5, r10]);
        r6 = Reflect.apply(r6, r7, [r5]);
        r3 = null;
        r4 = r6 == r3;
        r5 = void 0;
        if (!(r4)) {
          r5 = r6.length;
        }
        if (!(!(r5 == r3))) {
          r5 = 0;
        }
        r6 = env.p;
        r3 = r6[3];
        r1 = r5 >= r3;
      }
      return r1;
    }, env);
  }

  return make1500(void 0);
};

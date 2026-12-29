// Metro 2522 · useQueueFrameState
module.exports = function(H) {
  // F2523
  function make2523(env) {
    return H.capture(function module2522(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make17237(void 0);
      scope[6] = make17238(void 0);
      scope[7] = make17239(void 0);
      scope[8] = make17240(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useQueueFrameState = make17235(scope);
      exports.useQueuedSendState = make17236(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 2000;
      scope[4] = 2000;
      return void 0;
    }, env);
  }

  // F17235 · useQueueFrameState
  function make17235(env) {
    return H.capture(function useQueueFrameState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r4 = env;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 4;
      r6 = Reflect.apply(r5, r2, [r0]);
      r8 = r6[0];
      r5 = globalThis;
      r9 = H.globalValue("Symbol");
      r7 = r9.for;
      r11 = "react.memo_cache_sentinel";
      r7 = Reflect.apply(r7, r9, [r11]);
      if (!(r8 === r7)) {
        r7 = r6[0];
      } else {
        r8 = [];
        r0 = 0;
        r6[r0] = r8;
        r7 = r8;
      }
      r8 = r4[2];
      r4 = r8.useState;
      r7 = Reflect.apply(r4, r2, [r7]);
      r4 = r7;
      r9 = H.begin(r4);
      r7 = r4;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r7 = r9;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r10;
      }
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r4 = step.value; } else { r9 = r4 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r8 = r8.useRef;
      r8 = Reflect.apply(r8, r2, [r7]);
      r4[1] = r8;
      r9 = r6[1];
      r10 = H.globalValue("Symbol");
      r5 = r10.for;
      r5 = Reflect.apply(r5, r10, [r11]);
      if (!(r9 === r5)) {
        r9 = r6[1];
      } else {
        r4 = make27697(r4);
        r0 = 1;
        r6[r0] = r4;
        r9 = r4;
      }
      r4 = r6[2];
      if (!(!(r4 === r7))) {
        r4 = r6[3];
      } else {
        r5 = [];
        r5[0] = r7;
        r5[1] = r9;
        r5[2] = r8;
        r0 = 2;
        r6[r0] = r7;
        r0 = 3;
        r6[r0] = r5;
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F17236 · useQueuedSendState
  function make17236(env) {
    return H.capture(function useQueuedSendState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = H.scope(env);
            r5 = arg1;
            r7 = r3[0];
            r4 = r3[1];
            r8 = r4[1];
            r1 = void 0;
            r8 = Reflect.apply(r7, r1, [r8]);
            r8 = r8.c;
            r0 = 21;
            r8 = Reflect.apply(r8, r1, [r0]);
            r14 = r5.queue;
            r6[0] = r14;
            r12 = r5.messages;
            r6[1] = r12;
            r10 = r5.setMessages;
            r6[2] = r10;
            r9 = r5.stateRevisionRef;
            r6[3] = r9;
            r5 = r5.running;
            r11 = r8[0];
            if (!(r11 === r12)) { block = 107; continue; }
            r11 = r8[1];
            if (!(r11 === r5)) { block = 107; continue; }
            r11 = r8[2];
            block = 151; continue;
          case 107:
            r4 = r4[2];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.queueDisplayActive;
            r4 = Reflect.apply(r4, r1, [r12, r5]);
            r0 = 0;
            r8[r0] = r12;
            r0 = 1;
            r8[r0] = r5;
            r0 = 2;
            r8[r0] = r4;
            r11 = r4;
          case 151:
            r6[4] = r11;
            r7 = r8[3];
            r4 = globalThis;
            r15 = H.globalValue("Symbol");
            r5 = r15.for;
            r13 = "react.memo_cache_sentinel";
            r5 = Reflect.apply(r5, r15, [r13]);
            if (r7 === r5) { block = 191; continue; }
            r7 = r8[3];
            block = 222; continue;
          case 191:
            r5 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r15;
            r0 = 3;
            r8[r0] = r5;
            r7 = r5;
          case 222:
            r3 = r3[2];
            r5 = r3.useRef;
            r5 = Reflect.apply(r5, r1, [r7]);
            r6[5] = r5;
            r7 = r8[4];
            r15 = H.globalValue("Symbol");
            r5 = r15.for;
            r5 = Reflect.apply(r5, r15, [r13]);
            if (r7 === r5) { block = 270; continue; }
            r7 = r8[4];
            block = 301; continue;
          case 270:
            r5 = H.globalValue("Map");
            r15 = void 0;
            r18 = r15;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r15;
            r0 = 4;
            r8[r0] = r5;
            r7 = r5;
          case 301:
            r5 = r3.useRef;
            r5 = Reflect.apply(r5, r1, [r7]);
            r6[6] = r5;
            r7 = r8[5];
            r15 = H.globalValue("Symbol");
            r5 = r15.for;
            r5 = Reflect.apply(r5, r15, [r13]);
            if (r7 === r5) { block = 345; continue; }
            r7 = r8[5];
            block = 376; continue;
          case 345:
            r5 = H.globalValue("Set");
            r15 = void 0;
            r18 = r15;
            r5 = Reflect.construct(r5, []);
            r5 = H.isObject(r5) ? r5 : r15;
            r0 = 5;
            r8[r0] = r5;
            r7 = r5;
          case 376:
            r5 = r3.useRef;
            r5 = Reflect.apply(r5, r1, [r7]);
            r6[7] = r5;
            r5 = r3.useRef;
            r2 = true;
            r5 = Reflect.apply(r5, r1, [r2]);
            r6[8] = r5;
            r5 = r8[6];
            r7 = H.globalValue("Symbol");
            r4 = r7.for;
            r4 = Reflect.apply(r4, r7, [r13]);
            if (r5 === r4) { block = 440; continue; }
            r7 = r8[6];
            r5 = r8[7];
            block = 469; continue;
          case 440:
            r4 = make27698(r6);
            r13 = [];
            r0 = 6;
            r8[r0] = r4;
            r0 = 7;
            r8[r0] = r13;
            r5 = r13;
            r7 = r4;
          case 469:
            r4 = r3.useEffect;
            r4 = Reflect.apply(r4, r1, [r7, r5]);
            r4 = r8[8];
            if (!(r4 === r12)) { block = 530; continue; }
            r4 = r8[9];
            if (!(r4 === r14)) { block = 530; continue; }
            r4 = r8[10];
            if (!(r4 === r11)) { block = 530; continue; }
            r4 = r8[11];
            if (!(r4 === r10)) { block = 530; continue; }
            r4 = r8[12];
            if (!(r4 === r9)) { block = 530; continue; }
            r7 = r8[13];
            r5 = r8[14];
            block = 614; continue;
          case 530:
            r4 = make27699(r6);
            r13 = [];
            r13[0] = r14;
            r13[1] = r12;
            r13[2] = r10;
            r13[3] = r9;
            r13[4] = r11;
            r0 = 8;
            r8[r0] = r12;
            r0 = 9;
            r8[r0] = r14;
            r0 = 10;
            r8[r0] = r11;
            r0 = 11;
            r8[r0] = r10;
            r0 = 12;
            r8[r0] = r9;
            r0 = 13;
            r8[r0] = r4;
            r0 = 14;
            r8[r0] = r13;
            r5 = r13;
            r7 = r4;
          case 614:
            r4 = r3.useEffect;
            r4 = Reflect.apply(r4, r1, [r7, r5]);
            r4 = r8[15];
            if (!(r4 === r12)) { block = 667; continue; }
            r4 = r8[16];
            if (!(r4 === r11)) { block = 667; continue; }
            r4 = r8[17];
            if (!(r4 === r10)) { block = 667; continue; }
            r4 = r8[18];
            if (!(r4 === r9)) { block = 667; continue; }
            r5 = r8[19];
            r4 = r8[20];
            block = 740; continue;
          case 667:
            r7 = make27700(r6);
            r6 = [];
            r6[0] = r11;
            r6[1] = r12;
            r6[2] = r10;
            r6[3] = r9;
            r0 = 15;
            r8[r0] = r12;
            r0 = 16;
            r8[r0] = r11;
            r0 = 17;
            r8[r0] = r10;
            r0 = 18;
            r8[r0] = r9;
            r0 = 19;
            r8[r0] = r6;
            r0 = 20;
            r8[r0] = r7;
            r4 = r7;
            r5 = r6;
          case 740:
            r3 = r3.useEffect;
            r3 = Reflect.apply(r3, r1, [r4, r5]);
            return r1;
        }
      }
    }, env);
  }

  // F17237 · _temp4
  function make17237(env) {
    return H.capture(function _temp4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = H.scope(env);
      r1 = arg1;
      r0 = false;
      r3[0] = r0;
      r4 = r1.map;
      r2 = make27701(r3);
      r2 = Reflect.apply(r4, r1, [r2]);
      r0 = r3[0];
      if (r0) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F17238 · _temp3
  function make17238(env) {
    return H.capture(function _temp3(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.pending;
      r1 = true;
      r0 = r3 === r1;
      if (r0) {
        r2 = r2.queued;
        r0 = r2 === r1;
      }
      return r0;
    }, env);
  }

  // F17239 · _temp2
  function make17239(env) {
    return H.capture(function _temp2(arg1) {
      return arg1.id;
    }, env);
  }

  // F17240 · _temp
  function make17240(env) {
    return H.capture(function _temp(arg1) {
      const get_row = arg1.row;
      return get_row.id;
    }, env);
  }

  // F27697 · t1
  function make27697(env) {
    return H.capture(function t1(arg1) {
      const value = env[1];
      const get_current = value.current;
      const value2 = arg1(get_current);
      value.current = value2;
      const value3 = env[0];
      const get_current2 = value.current;
      value3(get_current2);
      return void 0;
    }, env);
  }

  // F27698 · t5
  function make27698(env) {
    return H.capture(function t5() {
      const scope = H.scope(env);
      const value = env[8];
      value.current = true;
      const value2 = env[5];
      const get_current = value2.current;
      scope[0] = get_current;
      const value3 = env[6];
      const get_current2 = value3.current;
      scope[1] = get_current2;
      return make34445(scope);
    }, env);
  }

  // F27699 · t7
  function make27699(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r6 = void 0;
              r10 = void 0;
              r9 = void 0;
              r7 = void 0;
              r2 = r1[8];
              r2 = r2.current;
              if (r2) { block = 27; continue; }
              return r0;
            case 27:
              handler = -1;
              r2 = r1[4];
              if (r2) { block = 40; continue; }
              r12 = [];
              block = 80; continue;
            case 40:
              handler = -1;
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[2];
              r2 = Reflect.apply(r3, r0, [r2]);
              r4 = r2.confirmedQueuedPairs;
              r3 = r1[0];
              r2 = r1[1];
              r12 = Reflect.apply(r4, r0, [r3, r2]);
            case 80:
              handler = -1;
              r3 = globalThis;
              r8 = H.globalValue("Set");
              r5 = r12.map;
              r2 = env.p;
              r4 = r2[8];
              r18 = Reflect.apply(r5, r12, [r4]);
              r5 = void 0;
              r19 = r5;
              r4 = Reflect.construct(r8, [r18]);
              r8 = H.isObject(r4) ? r4 : r5;
              r11 = make34446(r1);
              r4 = r12;
              r5 = H.begin(r4);
            case 131:
              handler = -1;
              r12 = r4;
              step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
              r13 = r5;
              if (r13 === r0) { block = 169; continue; }
              handler = 162;
              r12 = r12.row;
              r12 = Reflect.apply(r11, r0, [r12]);
              if (r12) { block = 160; continue; }
              block = 131; continue;
            case 160:
              handler = 162;
              block = 131; continue;
            case 162:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 169:
              handler = -1;
              r5 = r2[0];
              r4 = r2[1];
              r4 = r4[2];
              r4 = Reflect.apply(r5, r0, [r4]);
              r11 = r4.queuedFramePairs;
              r5 = r1[0];
              r4 = r1[1];
              r11 = Reflect.apply(r11, r0, [r5, r4]);
              r4 = r11;
              r5 = H.begin(r4);
            case 212:
              handler = -1;
              r11 = r4;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r12 = r5;
              if (r12 === r0) { block = 279; continue; }
              handler = 272;
              r11 = r11.row;
              r6 = r11;
              r11 = r11.queued;
              if (!r11) { block = 270; continue; }
              r11 = r1[7];
              r13 = r11.current;
              r12 = r13.add;
              r11 = r6;
              r11 = r11.id;
              r11 = Reflect.apply(r12, r13, [r11]);
            case 270:
              handler = 272;
              block = 212; continue;
            case 272:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 279:
              handler = -1;
              r4 = r1[5];
              r17 = r4.current;
              r11 = [];
              r6 = 0;
              r18 = r11;
              r16 = 0;
              r4 = H.append(r18, r17, r16);
              r4 = r11;
              r5 = H.begin(r4);
            case 309:
              handler = -1;
              r11 = r4;
              step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
              r11 = r5;
              if (r11 === r0) { block = 465; continue; }
              handler = 458;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r0;
              r13 = void 0;
              if (r12) { block = 354; continue; }
              r13 = r15;
            case 354:
              handler = 458;
              r10 = r13;
              r13 = void 0;
              if (r12) { block = 387; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r0;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 387; continue; }
              r13 = r15;
              r12 = r14;
            case 387:
              handler = 458;
              r9 = r13;
              if (r12) { block = 396; continue; }
              H.close(r11, false);
            case 396:
              handler = 458;
              r12 = r8.has;
              r11 = r10;
              r11 = Reflect.apply(r12, r8, [r11]);
              if (r11) { block = 453; continue; }
              r12 = H.globalValue("clearTimeout");
              r11 = r9;
              r11 = Reflect.apply(r12, r0, [r11]);
              r11 = r1[5];
              r13 = r11.current;
              r12 = r13.delete;
              r11 = r10;
              r11 = Reflect.apply(r12, r13, [r11]);
              block = 309; continue;
            case 453:
              handler = 458;
              block = 309; continue;
            case 458:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 465:
              handler = -1;
              r5 = H.globalValue("Set");
              r4 = r2[0];
              r3 = r2[1];
              r3 = r3[2];
              r3 = Reflect.apply(r4, r0, [r3]);
              r4 = r3.pendingSendRows;
              r3 = r1[1];
              r8 = Reflect.apply(r4, r0, [r3]);
              r4 = r8.map;
              r3 = r2[7];
              r18 = Reflect.apply(r4, r8, [r3]);
              r4 = void 0;
              r19 = r4;
              r3 = Reflect.construct(r5, [r18]);
              r5 = H.isObject(r3) ? r3 : r4;
              r3 = r1[7];
              r17 = r3.current;
              r8 = [];
              r18 = r8;
              r16 = 0;
              r3 = H.append(r18, r17, r16);
              r3 = r8;
              r4 = H.begin(r3);
            case 560:
              handler = -1;
              r8 = r3;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r8 = r4;
              if (r8 === r0) { block = 621; continue; }
              handler = 614;
              r7 = r9;
              r8 = r5.has;
              r8 = Reflect.apply(r8, r5, [r9]);
              if (r8) { block = 612; continue; }
              r8 = r1[7];
              r10 = r8.current;
              r9 = r10.delete;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 612:
              handler = 614;
              block = 560; continue;
            case 614:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 621:
              handler = -1;
              r5 = make34447(r1);
              r4 = r2[0];
              r3 = r2[1];
              r3 = r3[2];
              r3 = Reflect.apply(r4, r0, [r3]);
              r4 = r3.pendingSendRows;
              r3 = r1[1];
              r7 = Reflect.apply(r4, r0, [r3]);
              r3 = r7;
              r4 = H.begin(r3);
            case 664:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
              r8 = r4;
              if (r8 === r0) { block = 698; continue; }
              handler = 691;
              r7 = Reflect.apply(r5, r0, [r7]);
              if (r7 === r6) { block = 689; continue; }
              block = 664; continue;
            case 689:
              handler = 691;
              block = 664; continue;
            case 691:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 698:
              handler = -1;
              r3 = make34448(r1);
              r4 = r2[0];
              r2 = r2[1];
              r2 = r2[2];
              r2 = Reflect.apply(r4, r0, [r2]);
              r4 = r2.confirmedSteeringPairs;
              r2 = r1[0];
              r1 = r1[1];
              r4 = Reflect.apply(r4, r0, [r2, r1]);
              r1 = r4;
              r2 = H.begin(r1);
            case 746:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 784; continue; }
              handler = 777;
              r4 = r4.row;
              r4 = Reflect.apply(r3, r0, [r4]);
              if (r4) { block = 775; continue; }
              block = 746; continue;
            case 775:
              handler = 777;
              block = 746; continue;
            case 777:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 784:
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

  // F27700 · t9
  function make27700(env) {
    return H.capture(function t9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[4];
      if (!(r3)) {
        r6 = r2[1];
        r5 = r6.some;
        r3 = env.p;
        r4 = r3[6];
        r4 = Reflect.apply(r5, r6, [r4]);
        r1 = void 0;
        if (!(r4)) {
          return r1;
        }
        r4 = r2[2];
        r3 = r3[5];
        r3 = Reflect.apply(r4, r1, [r3]);
        r3 = r2[3];
        r2 = r3.current;
        r0 = 1;
        r2 = r2 + r0;
        r3.current = r2;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27701
  function make27701(env) {
    return H.capture(function fn27701(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = r2.pending;
            r0 = true;
            if (!(r1 === r0)) { block = 24; continue; }
            r1 = r2.queued;
            if (r1 === r0) { block = 26; continue; }
          case 24:
            return r2;
          case 26:
            r1 = env;
            r1[0] = r0;
            r1 = {};
            r4 = r1;
            r3 = r2;
            r2 = H.spread(r4, r3);
            r0 = false;
            H.own(r1, "queued", r0);
            return r1;
        }
      }
    }, env);
  }

  // F34445
  function make34445(env) {
    return H.capture(function fn34445() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = env.p;
              r2 = r0[8];
              r0 = false;
              r2.current = r0;
              r2 = r1[0];
              r0 = r2.values;
              r0 = Reflect.apply(r0, r2, []);
              r2 = r0;
              r3 = H.begin(r2);
              r4 = globalThis;
              r0 = void 0;
            case 41:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 75; continue; }
              handler = 68;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 41; continue;
            case 68:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 75:
              handler = -1;
              r3 = r1[0];
              r2 = r3.clear;
              r2 = Reflect.apply(r2, r3, []);
              r3 = r1[1];
              r2 = r3.values;
              r5 = Reflect.apply(r2, r3, []);
              r2 = r5;
              r3 = H.begin(r2);
            case 108:
              handler = -1;
              r5 = r2;
              step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 142; continue; }
              handler = 135;
              r5 = H.globalValue("clearTimeout");
              r5 = Reflect.apply(r5, r0, [r6]);
              block = 108; continue;
            case 135:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 142:
              handler = -1;
              r2 = r1[1];
              r1 = r2.clear;
              r1 = Reflect.apply(r1, r2, []);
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

  // F34446 · _loop
  function make34446(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = H.scope(env);
      r3 = arg1;
      r5[0] = r3;
      r6 = r4[7];
      r8 = r6.current;
      r7 = r8.add;
      r6 = r3.id;
      r6 = Reflect.apply(r7, r8, [r6]);
      r4 = r4[5];
      r8 = r4.current;
      r7 = r8.has;
      r6 = r3.id;
      r6 = Reflect.apply(r7, r8, [r6]);
      if (!(r6)) {
        r6 = globalThis;
        r6 = H.globalValue("setTimeout");
        r7 = env.p;
        r1 = r7[3];
        r2 = void 0;
        r5 = make37604(r5);
        r6 = Reflect.apply(r6, r2, [r5, r1]);
        r5 = r4.current;
        r4 = r5.set;
        r3 = r3.id;
        r3 = Reflect.apply(r4, r5, [r3, r6]);
        return r2;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F34447 · _loop2
  function make34447(env) {
    return H.capture(function _loop2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r3 = arg1;
            r5[0] = r3;
            r4 = r3.queued;
            if (!r4) { block = 49; continue; }
            r7 = env;
            r4 = r7[7];
            r8 = r4.current;
            r6 = r8.has;
            r4 = r3.id;
            r4 = Reflect.apply(r6, r8, [r4]);
            if (r4) { block = 53; continue; }
          case 49:
            r0 = 0;
            return r0;
          case 53:
            r4 = r7[6];
            r9 = r4.current;
            r8 = r9.get;
            r6 = r3.id;
            r6 = Reflect.apply(r8, r9, [r6]);
            r9 = r7[0];
            r8 = r9.some;
            r7 = make37605(r5);
            r7 = Reflect.apply(r8, r9, [r7]);
            if (r7) { block = 157; continue; }
            if (r6) { block = 153; continue; }
            r7 = globalThis;
            r7 = H.globalValue("setTimeout");
            r8 = env.p;
            r2 = r8[4];
            r1 = void 0;
            r5 = make37606(r5);
            r9 = Reflect.apply(r7, r1, [r5, r2]);
            r8 = r4.current;
            r7 = r8.set;
            r5 = r3.id;
            r5 = Reflect.apply(r7, r8, [r5, r9]);
            return r1;
          case 153:
            r0 = 0;
            return r0;
          case 157:
            if (!r6) { block = 195; continue; }
            r5 = globalThis;
            r5 = H.globalValue("clearTimeout");
            r1 = void 0;
            r5 = Reflect.apply(r5, r1, [r6]);
            r5 = r4.current;
            r4 = r5.delete;
            r3 = r3.id;
            r3 = Reflect.apply(r4, r5, [r3]);
          case 195:
            r0 = 0;
            return r0;
        }
      }
    }, env);
  }

  // F34448 · _loop3
  function make34448(env) {
    return H.capture(function _loop3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = H.scope(null);
      r2 = arg1;
      r3[0] = r2;
      r4 = r2.pendingState;
      r2 = "delivered";
      if (!(r4 === r2)) {
        r2 = env;
        r4 = r2[2];
        r1 = void 0;
        r3 = make37607(r3);
        r3 = Reflect.apply(r4, r1, [r3]);
        r3 = r2[3];
        r2 = r3.current;
        r0 = 1;
        r2 = r2 + r0;
        r3.current = r2;
        return r1;
      }
      r0 = 1;
      return r0;
    }, env);
  }

  // F37604
  function make37604(env) {
    return H.capture(function fn37604() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = env.p;
      r4 = r2[5];
      r6 = r4.current;
      r5 = r6.delete;
      r4 = r3[0];
      r4 = r4.id;
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = r2[8];
      r4 = r4.current;
      r1 = void 0;
      if (!(r4)) {
        return r1;
      }
      r4 = r2[2];
      r3 = make38643(r3);
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r2[3];
      r2 = r3.current;
      r0 = 1;
      r2 = r2 + r0;
      r3.current = r2;
      return r1;
    }, env);
  }

  // F37605
  function make37605(env) {
    return H.capture(function fn37605(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = r4.placement;
      r1 = "queued";
      r1 = r2 === r1;
      if (r1) {
        r2 = env;
        r3 = env.p.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[2];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.queueEntryMatchesRow;
        r2 = r2[0];
        r1 = Reflect.apply(r3, r0, [r4, r2]);
      }
      return r1;
    }, env);
  }

  // F37606
  function make37606(env) {
    return H.capture(function fn37606() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = env.p;
      r4 = r2[6];
      r7 = r4.current;
      r6 = r7.delete;
      r4 = r3[0];
      r5 = r4.id;
      r5 = Reflect.apply(r6, r7, [r5]);
      r5 = r2[7];
      r6 = r5.current;
      r5 = r6.delete;
      r4 = r4.id;
      r4 = Reflect.apply(r5, r6, [r4]);
      r4 = r2[8];
      r4 = r4.current;
      r1 = void 0;
      if (!(r4)) {
        return r1;
      }
      r4 = r2[2];
      r3 = make38644(r3);
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r2[3];
      r2 = r3.current;
      r0 = 1;
      r2 = r2 + r0;
      r3.current = r2;
      return r1;
    }, env);
  }

  // F37607
  function make37607(env) {
    return H.capture(function fn37607(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r3 = r1.findIndex;
      r2 = env;
      r2 = make38645(r2);
      r4 = Reflect.apply(r3, r1, [r2]);
      r0 = 0;
      if (!(r4 < r0)) {
        r2 = r1[r4];
        r2 = r2.pendingState;
        r5 = "delivered";
        if (!(r2 === r5)) {
          r2 = r1.slice;
          r2 = Reflect.apply(r2, r1, []);
          r3 = {};
          r7 = r2[r4];
          r8 = r3;
          r6 = H.spread(r8, r7);
          H.own(r3, "pendingState", r5);
          r2[r4] = r3;
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F38643
  function make38643(env) {
    return H.capture(function fn38643(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r4 = r2.findIndex;
      r3 = env;
      r3 = make39098(r3);
      r5 = Reflect.apply(r4, r2, [r3]);
      r0 = 0;
      if (!(r5 < r0)) {
        r3 = r2.slice;
        r3 = Reflect.apply(r3, r2, []);
        r4 = {};
        r7 = r3[r5];
        r8 = r4;
        r6 = H.spread(r8, r7);
        r1 = true;
        H.own(r4, "queued", r1);
        r3[r5] = r4;
        return r3;
      }
      return r2;
    }, env);
  }

  // F38644
  function make38644(env) {
    return H.capture(function fn38644(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = arg1;
      r2 = r3.some;
      r0 = make39099(r1);
      r2 = Reflect.apply(r2, r3, [r0]);
      r0 = r3;
      if (r2) {
        r2 = r3.filter;
        r1 = make39100(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F38645
  function make38645(env) {
    return H.capture(function fn38645(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.id;
      r0 = env;
      r0 = r0[0];
      r0 = r0.id;
      r0 = r2 === r0;
      if (r0) {
        r0 = r1.pending;
      }
      return r0;
    }, env);
  }

  // F39098
  function make39098(env) {
    return H.capture(function fn39098(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r4 = r3.id;
      r2 = env;
      r2 = r2[0];
      r2 = r2.id;
      r2 = r4 === r2;
      if (r2) {
        r2 = r3.pending;
      }
      if (r2) {
        r4 = r3.queued;
        r2 = !r4;
      }
      if (r2) {
        r5 = r3.pendingState;
        r4 = "delivered";
        r0 = r5 === r4;
        if (!(r0)) {
          r4 = r3.pendingState;
          r3 = "confirming";
          r0 = r4 === r3;
        }
        r2 = r0;
      }
      return r2;
    }, env);
  }

  // F39099
  function make39099(env) {
    return H.capture(function fn39099(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.id;
      r0 = env;
      r0 = r0[0];
      r0 = r0.id;
      r0 = r2 === r0;
      if (r0) {
        r0 = r1.pending;
      }
      if (r0) {
        r0 = r1.queued;
      }
      return r0;
    }, env);
  }

  // F39100
  function make39100(env) {
    return H.capture(function fn39100(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id !== get_id2;
    }, env);
  }

  return make2523(void 0);
};

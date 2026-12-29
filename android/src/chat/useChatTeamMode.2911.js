// Metro 2911 · useChatTeamMode
module.exports = function(H) {
  // F2912
  function make2912(env) {
    return H.capture(function module2911(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatTeamMode = make18759(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      return void 0;
    }, env);
  }

  // F18759 · useChatTeamMode
  function make18759(env) {
    return H.capture(function useChatTeamMode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r7 = env;
      r6 = H.scope(env);
      r8 = arg1;
      r16 = r8.api;
      r6[0] = r16;
      r13 = r8.sessionId;
      r6[1] = r13;
      r9 = r8.projection;
      r14 = r8.refreshStats;
      r6[2] = r14;
      r10 = r8.subagentParentId;
      r15 = r8.pageKey;
      r6[3] = r15;
      r2 = void 0;
      r6[4] = r2;
      r6[5] = r2;
      r6[6] = r2;
      r6[7] = r2;
      r6[8] = r2;
      r6[9] = r2;
      r6[10] = r2;
      r6[11] = r2;
      r11 = r7[0];
      r8 = r7[1];
      r12 = r8[3];
      r12 = Reflect.apply(r11, r2, [r12]);
      r12 = r12.useT;
      r12 = Reflect.apply(r12, r2, []);
      r6[4] = r12;
      r8 = r8[4];
      r8 = Reflect.apply(r11, r2, [r8]);
      r8 = r8.readTeamProjection;
      r9 = Reflect.apply(r8, r2, [r9]);
      r4 = null;
      r4 = r9 == r4;
      r8 = void 0;
      if (!(r4)) {
        r8 = r9.enabled;
      }
      r4 = true;
      r5 = r8 === r4;
      r6[5] = r5;
      r4 = !r13;
      r6[6] = r4;
      r7 = r7[3];
      r8 = r7.useState;
      r9 = Reflect.apply(r8, r2, [r5]);
      r17 = r9;
      r8 = H.begin(r17);
      r9 = r17;
      step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
      r9 = r8;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r6[7] = r9;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
        r18 = r8;
        r3 = r18 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r17;
          r1 = r3;
        }
      }
      r6[8] = r11;
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r1 = false;
      r8 = Reflect.apply(r8, r2, [r1]);
      r18 = r8;
      r11 = H.begin(r18);
      r8 = r18;
      step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
      r8 = r11;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r17;
      }
      r6[9] = r8;
      r17 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r18 = step.value; } else { r11 = r18 = void 0; };
        r19 = r11;
        r3 = r19 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r18;
          r1 = r3;
        }
      }
      r6[10] = r17;
      if (!(r1)) {
        H.close(r11, false);
      }
      r11 = r7.useRef;
      r0 = 0;
      r11 = Reflect.apply(r11, r2, [r0]);
      r6[11] = r11;
      r18 = r7.useEffect;
      r17 = [];
      r17[0] = r16;
      r17[1] = r5;
      r17[2] = r4;
      r17[3] = r15;
      r17[4] = r8;
      r11 = make29607(r6);
      r11 = Reflect.apply(r18, r2, [r11, r17]);
      r11 = r7.useCallback;
      r7 = [];
      r7[0] = r16;
      r7[1] = r9;
      r7[2] = r4;
      r7[3] = r15;
      r7[4] = r8;
      r7[5] = r14;
      r7[6] = r13;
      r7[7] = r12;
      r6 = make29608(r6);
      r7 = Reflect.apply(r11, r2, [r6, r7]);
      r6 = {available: null, enabled: null, pending: null, toggle: null};
      r2 = !r10;
      r6.available = r2;
      r6.enabled = r9;
      r6.pending = r8;
      r6.toggle = r7;
      return r6;
    }, env);
  }

  // F29607
  function make29607(env) {
    return H.capture(function fn29607() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[9];
      if (!(r3)) {
        r0 = r2[6];
        if (!(r0)) {
          r3 = r2[8];
          r1 = r2[5];
          r0 = void 0;
          r3 = Reflect.apply(r3, r0, [r1]);
          return r0;
        }
        r6 = r2[3];
        r0 = void 0;
        r3 = void 0;
        if (r6) {
          r4 = env.p;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[5];
          r4 = Reflect.apply(r5, r0, [r4]);
          r5 = r4.peekPendingNewSessionTeam;
          r4 = r2[0];
          r4 = r4.session;
          r3 = Reflect.apply(r5, r0, [r4, r6]);
        }
        r2 = r2[8];
        r1 = true;
        r1 = r3 === r1;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29608
  function make29608(env) {
    return H.capture(function fn29608(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r4 = H.scope(env);
      r6 = arg1;
      r4[0] = r6;
      r5 = r3[9];
      r1 = void 0;
      if (!(r5)) {
        r5 = r3[7];
        r4[1] = r5;
        r5 = r3[8];
        r5 = Reflect.apply(r5, r1, [r6]);
        r2 = r3[6];
        if (!(r2)) {
          r5 = r3[10];
          r2 = true;
          r5 = Reflect.apply(r5, r1, [r2]);
          r7 = r3[11];
          r5 = r7.current;
          r0 = 1;
          r5 = r5 + r0;
          r4[2] = r5;
          r7.current = r5;
          r5 = env.p;
          r5 = r5[2];
          r5 = r5.default;
          r4 = make35393(r4);
          r4 = Reflect.apply(r5, r1, [r4]);
          r4 = Reflect.apply(r4, r1, []);
          return r1;
        }
        r5 = r3[3];
        if (r5) {
          r4 = env.p;
          r7 = r4[0];
          r4 = r4[1];
          r4 = r4[5];
          r4 = Reflect.apply(r7, r1, [r4]);
          r4 = r4.setPendingNewSessionTeam;
          r3 = r3[0];
          r3 = r3.session;
          r3 = Reflect.apply(r4, r1, [r3, r5, r6]);
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F35393
  function make35393(env) {
    return H.capture(function fn35393() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37922(scope));
    }, env);
  }

  // F37922 · ?anon_0_
  function make37922(env) {
    return H.capture(function fn37922() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 825; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = void 0;
              r8 = "models.picker.teamFailed";
              if (r14 === r7) { block = 791; continue; }
            case 59:
              handler = 743;
              r2 = r4;
              r1[5] = r4;
              r14 = r1[4];
              if (r13 === r14) { block = 638; continue; }
              if (r5 === r14) { block = 583; continue; }
              if (r4 === r14) { block = 291; continue; }
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 217; continue; }
              r14 = r1[1];
              r15 = r14.p;
              r15 = r15[11];
              r15 = r15.current;
              r14 = r14[2];
              if (!(r15 === r14)) { block = 152; continue; }
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[2];
              r14 = Reflect.apply(r14, r9, []);
              r1[3] = r5;
              block = 453; continue;
            case 152:
              handler = 743;
              r1[3] = r13;
              r14 = r1[1];
              r15 = r14.p;
              r15 = r15[11];
              r15 = r15.current;
              r14 = r14[2];
              if (!(r15 === r14)) { block = 198; continue; }
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[10];
              r14 = Reflect.apply(r14, r9, [r10]);
            case 198:
              handler = 743;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 217:
              handler = 743;
              r1[3] = r13;
              r14 = r1[1];
              r15 = r14.p;
              r15 = r15[11];
              r15 = r15.current;
              r14 = r14[2];
              if (!(r15 === r14)) { block = 263; continue; }
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[10];
              r14 = Reflect.apply(r14, r9, [r10]);
            case 263:
              handler = 743;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 282:
              handler = 743;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 291:
              handler = 743;
              r16 = r1[0];
              r14 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r5;
              r16[0] = r15;
              r15 = r14.p;
              r15 = r15[11];
              r15 = r15.current;
              r14 = r14[2];
              if (!(r15 === r14)) { block = 518; continue; }
              r18 = r1[0];
              r14 = r1[1];
              r16 = r14.p;
              r17 = r16[8];
              r15 = r14[1];
              r15 = Reflect.apply(r17, r9, [r15]);
              r14 = r14.p.p;
              r20 = r14[0];
              r19 = r14[1];
              r14 = r19[6];
              r14 = Reflect.apply(r20, r9, [r14]);
              r15 = r14.showToast;
              r14 = {text: null, tone: "warn"};
              r17 = r16[4];
              r16 = {message: null};
              r19 = r19[7];
              r19 = Reflect.apply(r20, r9, [r19]);
              r19 = r19.errMsg;
              r18 = r18[0];
              r18 = Reflect.apply(r19, r9, [r18, r17]);
              r16.message = r18;
              r16 = Reflect.apply(r17, r9, [r8, r16]);
              r14.text = r16;
              r14 = Reflect.apply(r15, r9, [r14]);
            case 453:
              handler = 743;
              r1[3] = r13;
              r14 = r1[1];
              r15 = r14.p;
              r15 = r15[11];
              r15 = r15.current;
              r14 = r14[2];
              if (!(r15 === r14)) { block = 499; continue; }
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[10];
              r14 = Reflect.apply(r14, r9, [r10]);
            case 499:
              handler = 743;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 518:
              handler = 743;
              r1[3] = r13;
              r14 = r1[1];
              r15 = r14.p;
              r15 = r15[11];
              r15 = r15.current;
              r14 = r14[2];
              if (!(r15 === r14)) { block = 564; continue; }
              r14 = r1[1];
              r14 = r14.p;
              r14 = r14[10];
              r14 = Reflect.apply(r14, r9, [r10]);
            case 564:
              handler = 743;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 583:
              handler = 743;
              r15 = r1[1];
              r14 = r1[2];
              r6 = r14;
              r1[3] = r13;
              r16 = r15.p;
              r16 = r16[11];
              r16 = r16.current;
              r15 = r15[2];
              if (!(r16 === r15)) { block = 636; continue; }
              r15 = r1[1];
              r15 = r15.p;
              r15 = r15[10];
              r15 = Reflect.apply(r15, r9, [r10]);
            case 636:
              handler = 743;
              throw r14;
            case 638:
              handler = 743;
              if (r3 === r5) { block = 734; continue; }
              if (r3 === r4) { block = 715; continue; }
              r1[1] = r12;
              r14 = H.scope(null);
              r1[0] = r14;
              r1[3] = r4;
              r17 = r11[0];
              r16 = r17.setSessionTeam;
              r15 = r11[1];
              r14 = r12[0];
              r15 = Reflect.apply(r16, r17, [r15, r14]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 715:
              handler = 743;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 734:
              handler = 743;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 743:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[2] = r14;
              r14 = r1[3];
              if (r13 === r14) { block = 782; continue; }
              if (r5 === r14) { block = 773; continue; }
              r1[4] = r4;
              block = 59; continue;
            case 773:
              handler = -1;
              r1[4] = r5;
              block = 59; continue;
            case 782:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 791:
              handler = -1;
              if (r3 === r5) { block = 823; continue; }
              if (r3 === r4) { block = 811; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 811:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 823:
              handler = -1;
              throw r0;
            case 825:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2912(void 0);
};

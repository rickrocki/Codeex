// Metro 230 · processResponderEvent
module.exports = function(H) {
  // F231
  function make231(env) {
    return H.capture(function module230(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make4575(scope);
      scope[6] = make4576(void 0);
      scope[12] = make4578(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.processResponderEvent = make4579(scope);
      exports.rethrowCaughtError = make4577(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      scope[7] = null;
      scope[8] = 0;
      const value11 = ["topTouchStart"];
      const value12 = ["topTouchMove"];
      const value13 = ["topTouchCancel", "topTouchEnd"];
      const value14 = {startShouldSetResponder: null, scrollShouldSetResponder: null, selectionChangeShouldSetResponder: null, moveShouldSetResponder: null, responderStart: null, responderMove: null, responderEnd: null, responderRelease: null, responderTerminationRequest: null, responderGrant: null, responderReject: null, responderTerminate: null};
      const value15 = {phasedRegistrationNames: null, dependencies: null};
      const value16 = {bubbled: "onStartShouldSetResponder", captured: "onStartShouldSetResponderCapture"};
      value15.phasedRegistrationNames = value16;
      value15.dependencies = value11;
      value14.startShouldSetResponder = value15;
      const value17 = {phasedRegistrationNames: null, dependencies: null};
      const value18 = {bubbled: "onScrollShouldSetResponder", captured: "onScrollShouldSetResponderCapture"};
      value17.phasedRegistrationNames = value18;
      const value19 = ["topScroll"];
      value17.dependencies = value19;
      value14.scrollShouldSetResponder = value17;
      const value20 = {phasedRegistrationNames: null, dependencies: null};
      const value21 = {bubbled: "onSelectionChangeShouldSetResponder", captured: "onSelectionChangeShouldSetResponderCapture"};
      value20.phasedRegistrationNames = value21;
      const value22 = ["topSelectionChange"];
      value20.dependencies = value22;
      value14.selectionChangeShouldSetResponder = value20;
      const value23 = {phasedRegistrationNames: null, dependencies: null};
      const value24 = {bubbled: "onMoveShouldSetResponder", captured: "onMoveShouldSetResponderCapture"};
      value23.phasedRegistrationNames = value24;
      value23.dependencies = value12;
      value14.moveShouldSetResponder = value23;
      const value25 = {registrationName: "onResponderStart", dependencies: null};
      value25.dependencies = value11;
      value14.responderStart = value25;
      const value26 = {registrationName: "onResponderMove", dependencies: null};
      value26.dependencies = value12;
      value14.responderMove = value26;
      const value27 = {registrationName: "onResponderEnd", dependencies: null};
      value27.dependencies = value13;
      value14.responderEnd = value27;
      const value28 = {registrationName: "onResponderRelease", dependencies: null};
      value28.dependencies = value13;
      value14.responderRelease = value28;
      const value29 = {registrationName: "onResponderTerminationRequest", dependencies: null};
      const value30 = [];
      value29.dependencies = value30;
      value14.responderTerminationRequest = value29;
      const value31 = {registrationName: "onResponderGrant", dependencies: null};
      const value32 = [];
      value31.dependencies = value32;
      value14.responderGrant = value31;
      const value33 = {registrationName: "onResponderReject", dependencies: null};
      const value34 = [];
      value33.dependencies = value34;
      value14.responderReject = value33;
      const value35 = {registrationName: "onResponderTerminate", dependencies: null};
      const value36 = [];
      value35.dependencies = value36;
      value14.responderTerminate = value35;
      scope[9] = value14;
      scope[10] = null;
      scope[11] = false;
      return void 0;
    }, env);
  }

  // F4575 · getHandler
  function make4575(env) {
    return H.capture(function getHandler(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.getCurrentProps;
      r1 = arg1;
      r2 = Reflect.apply(r2, r0, [r1]);
      r1 = arg2;
      r1 = r2[r1];
      if (!(typeof r1 === "function")) {
        return r0;
      }
      return r1;
    }, env);
  }

  // F4576 · asEventTarget
  function make4576(env) {
    return H.capture(function asEventTarget(arg1) {
      return arg1;
    }, env);
  }

  // F4577 · rethrowCaughtError
  function make4577(env) {
    return H.capture(function rethrowCaughtError() {
      var r0, r1, r2;
      r2 = env;
      r0 = r2[11];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r1 = r2[10];
      r0 = false;
      r2[11] = r0;
      r0 = null;
      r2[10] = r0;
      throw r1;
    }, env);
  }

  // F4578 · dispatchResponderEvent
  function make4578(env) {
    return H.capture(function dispatchResponderEvent(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r13 = arg2;
              r0 = void 0;
              r1 = void 0;
              r2 = r7[9];
              r10 = r2[r13];
              r3 = r10.registrationName;
              r4 = null;
              if (r3 == r4) { block = 245; continue; }
              r9 = arg1;
              r2 = r7[5];
              r6 = Reflect.apply(r2, r0, [r9, r3]);
              if (r6 == r4) { block = 243; continue; }
              r16 = arg3;
              r12 = arg4;
              r2 = r7[3];
              r5 = r2.default;
              r2 = r7[4];
              r2 = r2.default;
              r14 = r2.touchHistory;
              r11 = void 0;
              r17 = {bubbles: false, cancelable: true};
              r19 = r11;
              r18 = r13;
              r15 = r10;
              r3 = Reflect.construct(r5, [r18, r17, r16, r15, r14]);
              r5 = r7[0];
              r2 = r7[1];
              r8 = r2[7];
              r8 = Reflect.apply(r5, r0, [r8]);
              r10 = r8.setTarget;
              r13 = r12 != r4;
              r8 = null;
              if (!r13) { block = 154; continue; }
              r13 = r7[6];
              r13 = Reflect.apply(r13, r0, [r12]);
              r8 = r12;
            case 154:
              handler = -1;
              r3 = H.isObject(r3) ? r3 : r11;
              r8 = Reflect.apply(r10, r0, [r3, r8]);
              r8 = r2[7];
              r8 = Reflect.apply(r5, r0, [r8]);
              r8 = r8.setCurrentTarget;
              r10 = r7[6];
              r10 = Reflect.apply(r10, r0, [r9]);
              r8 = Reflect.apply(r8, r0, [r3, r9]);
              handler = 201;
              r1 = Reflect.apply(r6, r0, [r3]);
              block = 220; continue;
            case 201:
              handler = -1;
              r6 = caught;
              r8 = r7[11];
              if (r8) { block = 220; continue; }
              r8 = true;
              r7[11] = r8;
              r7[10] = r6;
            case 220:
              handler = -1;
              r2 = r2[7];
              r2 = Reflect.apply(r5, r0, [r2]);
              r2 = r2.setCurrentTarget;
              r2 = Reflect.apply(r2, r0, [r3, r4]);
              return r1;
            case 243:
              handler = -1;
              return r0;
            case 245:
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

  // F4579 · processResponderEvent
  function make4579(env) {
    return H.capture(function processResponderEvent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r16 = arg1;
            r11 = r10[7];
            r6 = null;
            if (!(r11 == r6)) { block = 75; continue; }
            r11 = "topTouchStart";
            if (r16 === r11) { block = 66; continue; }
            r11 = "topTouchMove";
            if (r16 === r11) { block = 66; continue; }
            r11 = "topTouchEnd";
            if (r16 === r11) { block = 66; continue; }
            r11 = "topTouchCancel";
            if (r16 === r11) { block = 66; continue; }
            r11 = "topScroll";
            if (r16 === r11) { block = 66; continue; }
            r11 = "topSelectionChange";
            r8 = false;
            if (!(r16 === r11)) { block = 68; continue; }
          case 66:
            r8 = true;
          case 68:
            if (r8) { block = 75; continue; }
            r8 = void 0;
            return r8;
          case 75:
            r11 = "topTouchStart";
            r8 = r16 === r11;
            if (r8) { block = 135; continue; }
            r11 = "topTouchEnd";
            r4 = r16 === r11;
            if (r4) { block = 105; continue; }
            r11 = "topTouchCancel";
            r4 = r16 === r11;
          case 105:
            if (!r4) { block = 150; continue; }
            r4 = r10[8];
            r0 = 0;
            if (r4 >= r0) { block = 122; continue; }
            r5 = void 0;
            return r5;
          case 122:
            r0 = 1;
            r0 = r4 - r0;
            r10[8] = r0;
            block = 150; continue;
          case 135:
            r4 = r10[8];
            r0 = 1;
            r0 = r4 + r0;
            r10[8] = r0;
          case 150:
            r14 = arg3;
            if (r8) { block = 186; continue; }
            r11 = "topTouchMove";
            if (r16 === r11) { block = 186; continue; }
            r11 = "topTouchEnd";
            r4 = r16 === r11;
            if (r4) { block = 183; continue; }
            r11 = "topTouchCancel";
            r4 = r16 === r11;
          case 183:
            if (!r4) { block = 207; continue; }
          case 186:
            r11 = r10[4];
            r12 = r11.default;
            r11 = r12.recordTouchTrack;
            r11 = Reflect.apply(r11, r12, [r16, r14]);
          case 207:
            r11 = arg2;
            r12 = r10[2];
            r13 = r12.default;
            r4 = r11 instanceof r13;
            r13 = null;
            if (!r4) { block = 231; continue; }
            r13 = r11;
          case 231:
            r4 = r13 != r6;
            if (!r4) { block = 308; continue; }
            r11 = "topScroll";
            r5 = r16 === r11;
            if (!r5) { block = 261; continue; }
            r11 = r14.responderIgnoreScroll;
            r7 = true;
            r5 = r11 !== r7;
          case 261:
            if (r5) { block = 288; continue; }
            r7 = r10[8];
            r0 = 0;
            r7 = r7 > r0;
            if (!r7) { block = 285; continue; }
            r11 = "topSelectionChange";
            r7 = r16 === r11;
          case 285:
            r5 = r7;
          case 288:
            if (r5) { block = 294; continue; }
            r5 = r8;
          case 294:
            if (r5) { block = 305; continue; }
            r11 = "topTouchMove";
            r5 = r16 === r11;
          case 305:
            r4 = r5;
          case 308:
            if (!r4) { block = 1572; continue; }
            if (r13 == r6) { block = 1572; continue; }
            r20 = "startShouldSetResponder";
            if (r8) { block = 356; continue; }
            r20 = "moveShouldSetResponder";
            r11 = "topTouchMove";
            if (r16 === r11) { block = 356; continue; }
            r20 = "scrollShouldSetResponder";
            r11 = "topSelectionChange";
            if (!(r16 === r11)) { block = 356; continue; }
            r20 = "selectionChangeShouldSetResponder";
          case 356:
            r11 = r10[7];
            r5 = r11 == r6;
            r9 = false;
            r4 = false;
            r17 = r13;
            if (r5) { block = 588; continue; }
            r18 = r10[7];
            r11 = r18.contains;
            r15 = Reflect.apply(r11, r18, [r13]);
            r11 = r18;
            if (r15) { block = 558; continue; }
            r15 = r13.contains;
            r15 = Reflect.apply(r15, r13, [r18]);
            r11 = r13;
            if (r15) { block = 558; continue; }
            r19 = r10[0];
            r15 = r10[1];
            r15 = r15[5];
            r7 = void 0;
            r15 = Reflect.apply(r19, r7, [r15]);
            r15 = r15.getEventTargetParent;
            r15 = Reflect.apply(r15, r7, [r18]);
            r12 = r12.default;
            r5 = r15 instanceof r12;
            r12 = null;
            if (!r5) { block = 468; continue; }
            r12 = r15;
          case 468:
            r5 = r12 != r6;
            r11 = null;
            if (!r5) { block = 558; continue; }
          case 477:
            r15 = r12.contains;
            r15 = Reflect.apply(r15, r12, [r13]);
            r18 = r12;
            r11 = r18;
            if (r15) { block = 558; continue; }
            r19 = r10[0];
            r15 = r10[1];
            r15 = r15[5];
            r15 = Reflect.apply(r19, r7, [r15]);
            r15 = r15.getEventTargetParent;
            r18 = Reflect.apply(r15, r7, [r18]);
            r15 = r10[2];
            r15 = r15.default;
            r5 = r18 instanceof r15;
            r15 = null;
            if (!r5) { block = 546; continue; }
            r15 = r18;
          case 546:
            r5 = r15 != r6;
            r12 = r15;
            r11 = null;
            if (r5) { block = 477; continue; }
          case 558:
            r5 = r11 == r6;
            r12 = null;
            if (r5) { block = 1178; continue; }
            r15 = r10[7];
            r4 = false;
            r17 = r11;
            if (!(r17 === r15)) { block = 588; continue; }
            r4 = true;
            r17 = r11;
          case 588:
            r11 = r17;
            if (!r4) { block = 648; continue; }
            r18 = r10[0];
            r15 = r10[1];
            r15 = r15[5];
            r4 = void 0;
            r15 = Reflect.apply(r18, r4, [r15]);
            r15 = r15.getEventTargetParent;
            r17 = Reflect.apply(r15, r4, [r17]);
            r15 = r10[2];
            r15 = r15.default;
            r4 = r17 instanceof r15;
            r15 = null;
            if (!r4) { block = 645; continue; }
            r15 = r17;
          case 645:
            r11 = r15;
          case 648:
            r4 = r11 == r6;
            r12 = null;
            if (r4) { block = 1178; continue; }
            r25 = [];
            r4 = void 0;
            if (r11 == r6) { block = 737; continue; }
          case 670:
            r15 = r25.unshift;
            r15 = Reflect.apply(r15, r25, [r11]);
            r17 = r10[0];
            r15 = r10[1];
            r15 = r15[5];
            r15 = Reflect.apply(r17, r4, [r15]);
            r15 = r15.getEventTargetParent;
            r17 = Reflect.apply(r15, r4, [r11]);
            r15 = r10[2];
            r15 = r15.default;
            r5 = r17 instanceof r15;
            r15 = null;
            if (!r5) { block = 730; continue; }
            r15 = r17;
          case 730:
            r11 = r15;
            if (!(r11 == r6)) { block = 670; continue; }
          case 737:
            r11 = r10[9];
            r15 = r11[r20];
            r11 = r10[3];
            r19 = r11.default;
            r11 = r10[4];
            r11 = r11.default;
            r28 = r11.touchHistory;
            r17 = void 0;
            r31 = {bubbles: true, cancelable: true};
            r33 = r17;
            r32 = r20;
            r30 = r14;
            r29 = r15;
            r11 = Reflect.construct(r19, [r32, r31, r30, r29, r28]);
            r17 = H.isObject(r11) ? r11 : r17;
            r11 = r10[0];
            r22 = r10[1];
            r18 = r22[7];
            r18 = Reflect.apply(r11, r4, [r18]);
            r18 = r18.setTarget;
            r18 = Reflect.apply(r18, r4, [r17, r13]);
            r15 = r15.phasedRegistrationNames;
            r5 = r15 == r6;
            r12 = null;
            if (r5) { block = 1178; continue; }
            r24 = r15.bubbled;
            r20 = r15.captured;
            r15 = r25.length;
            r3 = 0;
            r7 = r3 < r15;
            r2 = 1;
            r5 = true;
            r0 = 0;
            r23 = r11;
            if (!r7) { block = 990; continue; }
          case 882:
            r11 = r25[r0];
            r18 = r10[0];
            r15 = r10[1];
            r19 = r15[4];
            r19 = Reflect.apply(r18, r4, [r19]);
            r19 = r19.getCurrentProps;
            r19 = Reflect.apply(r19, r4, [r11]);
            r21 = r19[r20];
            r1 = r0;
            r19 = void 0;
            if (!(typeof r21 === "function")) { block = 934; continue; }
            r19 = r21;
          case 934:
            if (r19 == r6) { block = 971; continue; }
            r21 = r15[7];
            r21 = Reflect.apply(r18, r4, [r21]);
            r21 = r21.setCurrentTarget;
            r21 = Reflect.apply(r21, r4, [r17, r11]);
            r19 = Reflect.apply(r19, r4, [r17]);
            if (r19 === r5) { block = 1154; continue; }
          case 971:
            r0 = r1 + r2;
            r19 = r25.length;
            r22 = r15;
            r23 = r18;
            if (r0 < r19) { block = 882; continue; }
          case 990:
            r19 = r25.length;
            r0 = r19 - r2;
            if (!(r3 <= r0)) { block = 1103; continue; }
          case 1003:
            r19 = r25[r0];
            r21 = r10[0];
            r20 = r10[1];
            r26 = r20[4];
            r26 = Reflect.apply(r21, r4, [r26]);
            r26 = r26.getCurrentProps;
            r26 = Reflect.apply(r26, r4, [r19]);
            r27 = r26[r24];
            r1 = r0;
            r26 = void 0;
            if (!(typeof r27 === "function")) { block = 1055; continue; }
            r26 = r27;
          case 1055:
            if (r26 == r6) { block = 1089; continue; }
            r27 = r20[7];
            r27 = Reflect.apply(r21, r4, [r27]);
            r27 = r27.setCurrentTarget;
            r27 = Reflect.apply(r27, r4, [r17, r19]);
            r26 = Reflect.apply(r26, r4, [r17]);
            if (r26 === r5) { block = 1128; continue; }
          case 1089:
            r0 = r1 - r2;
            r22 = r20;
            r23 = r21;
            if (r3 <= r0) { block = 1003; continue; }
          case 1103:
            r22 = r22[7];
            r22 = Reflect.apply(r23, r4, [r22]);
            r22 = r22.setCurrentTarget;
            r22 = Reflect.apply(r22, r4, [r17, r6]);
            r12 = null;
            block = 1178; continue;
          case 1128:
            r20 = r20[7];
            r20 = Reflect.apply(r21, r4, [r20]);
            r20 = r20.setCurrentTarget;
            r20 = Reflect.apply(r20, r4, [r17, r6]);
            r12 = r19;
            block = 1178; continue;
          case 1154:
            r15 = r15[7];
            r15 = Reflect.apply(r18, r4, [r15]);
            r15 = r15.setCurrentTarget;
            r15 = Reflect.apply(r15, r4, [r17, r6]);
            r12 = r11;
          case 1178:
            if (r12 == r6) { block = 1572; continue; }
            r11 = r10[7];
            if (r12 === r11) { block = 1572; continue; }
            r17 = r10[12];
            r31 = "responderGrant";
            r7 = void 0;
            r33 = void 0;
            r32 = r12;
            r30 = r14;
            r29 = r13;
            r11 = Reflect.apply(r17, r33, [r32, r31, r30, r29]);
            r5 = true;
            r4 = r11 === r5;
            r11 = r10[7];
            if (!(r11 == r6)) { block = 1377; continue; }
            r20 = r10[7];
            r10[7] = r12;
            r15 = r10[0];
            r11 = r10[1];
            r18 = r11[6];
            r18 = Reflect.apply(r15, r7, [r18]);
            r18 = r18.getFabricUIManager;
            r18 = Reflect.apply(r18, r7, []);
            if (r20 == r6) { block = 1318; continue; }
            r19 = r11[4];
            r19 = Reflect.apply(r15, r7, [r19]);
            r19 = r19.getNativeElementReference;
            r20 = Reflect.apply(r19, r7, [r20]);
            if (r20 == r6) { block = 1318; continue; }
            if (r18 == r6) { block = 1318; continue; }
            r19 = r18.setIsJSResponder;
            r19 = Reflect.apply(r19, r18, [r20, r9, r4]);
          case 1318:
            if (r12 == r6) { block = 1572; continue; }
            r11 = r11[4];
            r11 = Reflect.apply(r15, r7, [r11]);
            r11 = r11.getNativeElementReference;
            r15 = Reflect.apply(r11, r7, [r12]);
            if (r15 == r6) { block = 1572; continue; }
            if (r18 == r6) { block = 1572; continue; }
            r11 = r18.setIsJSResponder;
            r11 = Reflect.apply(r11, r18, [r15, r5, r4]);
            block = 1572; continue;
          case 1377:
            r15 = r10[7];
            r31 = "responderTerminationRequest";
            r33 = void 0;
            r32 = r15;
            r30 = r14;
            r29 = r13;
            r11 = Reflect.apply(r17, r33, [r32, r31, r30, r29]);
            if (!(r11 === r9)) { block = 1428; continue; }
            r31 = "responderReject";
            r33 = void 0;
            r32 = r12;
            r30 = r14;
            r29 = r13;
            r11 = Reflect.apply(r17, r33, [r32, r31, r30, r29]);
            block = 1572; continue;
          case 1428:
            r31 = "responderTerminate";
            r33 = void 0;
            r32 = r15;
            r30 = r14;
            r29 = r13;
            r11 = Reflect.apply(r17, r33, [r32, r31, r30, r29]);
            r19 = r10[7];
            r10[7] = r12;
            r17 = r10[0];
            r11 = r10[1];
            r15 = r11[6];
            r15 = Reflect.apply(r17, r7, [r15]);
            r15 = r15.getFabricUIManager;
            r15 = Reflect.apply(r15, r7, []);
            if (r19 == r6) { block = 1527; continue; }
            r18 = r11[4];
            r18 = Reflect.apply(r17, r7, [r18]);
            r18 = r18.getNativeElementReference;
            r19 = Reflect.apply(r18, r7, [r19]);
            if (r19 == r6) { block = 1527; continue; }
            if (r15 == r6) { block = 1527; continue; }
            r18 = r15.setIsJSResponder;
            r18 = Reflect.apply(r18, r15, [r19, r9, r4]);
          case 1527:
            if (r12 == r6) { block = 1572; continue; }
            r11 = r11[4];
            r11 = Reflect.apply(r17, r7, [r11]);
            r11 = r11.getNativeElementReference;
            r12 = Reflect.apply(r11, r7, [r12]);
            if (r12 == r6) { block = 1572; continue; }
            if (r15 == r6) { block = 1572; continue; }
            r11 = r15.setIsJSResponder;
            r11 = Reflect.apply(r11, r15, [r12, r5, r4]);
          case 1572:
            r11 = r10[7];
            if (r11 == r6) { block = 1978; continue; }
            r12 = r10[7];
            if (r8) { block = 1955; continue; }
            r11 = "topTouchMove";
            if (r16 === r11) { block = 1930; continue; }
            r11 = "topTouchEnd";
            r8 = r16 === r11;
            if (r8) { block = 1623; continue; }
            r11 = "topTouchCancel";
            r8 = r16 === r11;
          case 1623:
            if (!r8) { block = 1978; continue; }
            r15 = r10[12];
            r31 = "responderEnd";
            r8 = void 0;
            r33 = void 0;
            r32 = r12;
            r30 = r14;
            r29 = r13;
            r11 = Reflect.apply(r15, r33, [r32, r31, r30, r29]);
            r11 = "topTouchCancel";
            if (r16 === r11) { block = 1827; continue; }
            r11 = r14.touches;
            r16 = globalThis;
            r17 = H.globalValue("Array");
            r16 = r17.isArray;
            r16 = Reflect.apply(r16, r17, [r11]);
            r4 = !r16;
            if (!r16) { block = 1706; continue; }
            r11 = r11.length;
            r0 = 0;
            r4 = r11 === r0;
          case 1706:
            if (!r4) { block = 1978; continue; }
            r31 = "responderRelease";
            r33 = void 0;
            r32 = r12;
            r30 = r14;
            r29 = r13;
            r11 = Reflect.apply(r15, r33, [r32, r31, r30, r29]);
            r16 = r10[7];
            r10[7] = r6;
            r18 = r10[0];
            r11 = r10[1];
            r17 = r11[6];
            r17 = Reflect.apply(r18, r8, [r17]);
            r17 = r17.getFabricUIManager;
            r17 = Reflect.apply(r17, r8, []);
            if (r16 == r6) { block = 1978; continue; }
            r11 = r11[4];
            r11 = Reflect.apply(r18, r8, [r11]);
            r11 = r11.getNativeElementReference;
            r16 = Reflect.apply(r11, r8, [r16]);
            if (r16 == r6) { block = 1978; continue; }
            if (r17 == r6) { block = 1978; continue; }
            r11 = r17.setIsJSResponder;
            r4 = false;
            r11 = Reflect.apply(r11, r17, [r16, r4, r4]);
            block = 1978; continue;
          case 1827:
            r31 = "responderTerminate";
            r33 = void 0;
            r32 = r12;
            r30 = r14;
            r29 = r13;
            r11 = Reflect.apply(r15, r33, [r32, r31, r30, r29]);
            r15 = r10[7];
            r10[7] = r6;
            r17 = r10[0];
            r11 = r10[1];
            r16 = r11[6];
            r16 = Reflect.apply(r17, r8, [r16]);
            r16 = r16.getFabricUIManager;
            r16 = Reflect.apply(r16, r8, []);
            if (r15 == r6) { block = 1978; continue; }
            r11 = r11[4];
            r11 = Reflect.apply(r17, r8, [r11]);
            r11 = r11.getNativeElementReference;
            r15 = Reflect.apply(r11, r8, [r15]);
            if (r15 == r6) { block = 1978; continue; }
            if (r16 == r6) { block = 1978; continue; }
            r11 = r16.setIsJSResponder;
            r6 = false;
            r11 = Reflect.apply(r11, r16, [r15, r6, r6]);
            block = 1978; continue;
          case 1930:
            r15 = r10[12];
            r31 = "responderMove";
            r33 = void 0;
            r32 = r12;
            r30 = r14;
            r29 = r13;
            r11 = Reflect.apply(r15, r33, [r32, r31, r30, r29]);
            block = 1978; continue;
          case 1955:
            r11 = r10[12];
            r31 = "responderStart";
            r33 = void 0;
            r32 = r12;
            r30 = r14;
            r29 = r13;
            r10 = Reflect.apply(r11, r33, [r32, r31, r30, r29]);
          case 1978:
            r6 = void 0;
            return r6;
        }
      }
    }, env);
  }

  return make231(void 0);
};

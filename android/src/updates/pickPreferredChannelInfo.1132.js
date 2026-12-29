// Metro 1132 · pickPreferredChannelInfo
module.exports = function(H) {
  // F1133
  function make1133(env) {
    return H.capture(function module1132(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pickPreferredChannelInfo = make8375(void 0);
      exports.requestedReleaseChannels = make8373(void 0);
      exports.settleStableRelease = make8374(void 0);
      return void 0;
    }, env);
  }

  // F8373 · requestedReleaseChannels
  function make8373(env) {
    return H.capture(function requestedReleaseChannels(arg1) {
      var r0, r1;
      r0 = arg1;
      if (!(r0)) {
        r0 = ["stable"];
      } else {
        r0 = ["stable", "beta"];
      }
      return r0;
    }, env);
  }

  // F8374 · settleStableRelease
  function make8374(env) {
    return H.capture(function settleStableRelease(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg2;
            r4 = globalThis;
            r5 = H.globalValue("Number");
            r4 = r5.isSafeInteger;
            r4 = Reflect.apply(r4, r5, [r6]);
            if (!r4) { block = 75; continue; }
            r0 = 0;
            if (r6 <= r0) { block = 75; continue; }
            r4 = arg1;
            r2 = null;
            r1 = r4 !== r2;
            if (!r1) { block = 47; continue; }
            if (r6 <= r4) { block = 73; continue; }
          case 47:
            r4 = {seen: null, resetBeta: null};
            r4.seen = r6;
            if (r1) { block = 67; continue; }
            r5 = arg3;
            r1 = r6 >= r5;
          case 67:
            r4.resetBeta = r1;
            return r4;
          case 73:
            return r2;
          case 75:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F8375 · pickPreferredChannelInfo
  function make8375(env) {
    return H.capture(function pickPreferredChannelInfo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r0 = null;
              r7 = arg1;
              r2 = H.begin(r7);
              r6 = "stable";
              r5 = "mandatory";
              r4 = true;
              r1 = globalThis;
            case 36:
              handler = -1;
              r14 = r7;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r15 = r2;
              if (r15 === r8) { block = 291; continue; }
              handler = 284;
              r13 = r14;
              if (r14) { block = 61; continue; }
              block = 36; continue;
            case 61:
              handler = 284;
              r14 = r0;
              if (r14) { block = 72; continue; }
              r0 = r13;
              block = 36; continue;
            case 72:
              handler = 284;
              r15 = H.globalValue("Number");
              r14 = r0;
              r14 = r14.buildNumber;
              r14 = Reflect.apply(r15, r8, [r14]);
              if (r14) { block = 97; continue; }
              r14 = 0;
            case 97:
              handler = 284;
              r12 = r14;
              r15 = H.globalValue("Number");
              r14 = r13;
              r14 = r14.buildNumber;
              r15 = Reflect.apply(r15, r8, [r14]);
              if (r15) { block = 125; continue; }
              r15 = 0;
            case 125:
              handler = 284;
              r11 = r15;
              r14 = r12;
              if (!(r15 === r14)) { block = 266; continue; }
              r14 = r0;
              r14 = r14.forceUpdate;
              r14 = r14 === r4;
              if (r14) { block = 167; continue; }
              r15 = r0;
              r15 = r15.updatePolicy;
              r14 = r15 === r5;
            case 167:
              handler = 284;
              r10 = r14;
              r14 = r13;
              r14 = r14.forceUpdate;
              r15 = r14 === r4;
              if (r15) { block = 199; continue; }
              r14 = r13;
              r14 = r14.updatePolicy;
              r15 = r14 === r5;
            case 199:
              handler = 284;
              r9 = r15;
              r14 = r10;
              if (!(r15 === r14)) { block = 252; continue; }
              r14 = r0;
              r15 = r14.releaseChannel;
              r14 = r13;
              r14 = r14.releaseChannel;
              if (r15 === r14) { block = 247; continue; }
              r14 = r13;
              r14 = r14.releaseChannel;
              if (!(r14 === r6)) { block = 247; continue; }
              r0 = r13;
            case 247:
              handler = 284;
              block = 36; continue;
            case 252:
              handler = 284;
              r14 = r9;
              if (!r14) { block = 261; continue; }
              r0 = r13;
            case 261:
              handler = 284;
              block = 36; continue;
            case 266:
              handler = 284;
              r15 = r11;
              r14 = r12;
              if (!(r15 > r14)) { block = 279; continue; }
              r0 = r13;
            case 279:
              handler = 284;
              block = 36; continue;
            case 284:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 291:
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

  return make1133(void 0);
};

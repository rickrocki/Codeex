// Metro 2710 · useDirectoryListing
module.exports = function(H) {
  // F2711
  function make2711(env) {
    return H.capture(function module2710(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make18006(void 0);
      scope[5] = make18007(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useDirectoryListing = make18005(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {listing: null, loading: false, notice: null, reason: null};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F18005 · useDirectoryListing
  function make18005(env) {
    return H.capture(function useDirectoryListing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r4 = H.scope(env);
            r8 = arg1;
            r9 = r7[0];
            r5 = r7[1];
            r6 = r5[1];
            r2 = void 0;
            r6 = Reflect.apply(r9, r2, [r6]);
            r6 = r6.c;
            r0 = 26;
            r6 = Reflect.apply(r6, r2, [r0]);
            r21 = r8.api;
            r4[0] = r21;
            r14 = r8.path;
            r4[1] = r14;
            r13 = r8.sessionId;
            r4[2] = r13;
            r18 = r8.enabled;
            r4[3] = r18;
            r10 = r8.missing;
            r8 = r8.identity;
            r15 = false;
            if (r10 === r2) { block = 98; continue; }
            r15 = r10;
          case 98:
            r4[4] = r15;
            r16 = "";
            if (r8 === r2) { block = 113; continue; }
            r16 = r8;
          case 113:
            r4[5] = r16;
            r8 = r5[2];
            r8 = Reflect.apply(r9, r2, [r8]);
            r8 = r8.useT;
            r12 = Reflect.apply(r8, r2, []);
            r4[6] = r12;
            r8 = r7[2];
            r10 = r8.useState;
            r7 = r7[3];
            r7 = Reflect.apply(r10, r2, [r7]);
            r17 = r7;
            r10 = H.begin(r17);
            r7 = r17;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r7 = r10;
            r1 = r7 === r2;
            r7 = void 0;
            if (r1) { block = 185; continue; }
            r7 = r11;
          case 185:
            r11 = void 0;
            if (r1) { block = 215; continue; }
            step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
            r19 = r10;
            r3 = r19 === r2;
            r11 = void 0;
            r1 = r3;
            if (r3) { block = 215; continue; }
            r11 = r17;
            r1 = r3;
          case 215:
            r4[7] = r11;
            if (r1) { block = 225; continue; }
            H.close(r10, false);
          case 225:
            r5 = r5[3];
            r5 = Reflect.apply(r9, r2, [r5]);
            r5 = r5.useRetryFeedback;
            r9 = Reflect.apply(r5, r2, [r16]);
            r5 = r9.begin;
            r4[8] = r5;
            r17 = r9.finish;
            r4[9] = r17;
            r19 = r9.cancel;
            r4[10] = r19;
            r9 = r8.useState;
            r0 = 0;
            r10 = Reflect.apply(r9, r2, [r0]);
            r11 = r10;
            r9 = H.begin(r11);
            r10 = r11;
            step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
            r20 = r9;
            r1 = r20 === r2;
            r20 = void 0;
            if (r1) { block = 315; continue; }
            r20 = r10;
          case 315:
            r10 = void 0;
            if (r1) { block = 345; continue; }
            step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
            r22 = r9;
            r3 = r22 === r2;
            r10 = void 0;
            r1 = r3;
            if (r3) { block = 345; continue; }
            r10 = r11;
            r1 = r3;
          case 345:
            r4[11] = r10;
            if (r1) { block = 355; continue; }
            H.close(r9, false);
          case 355:
            r9 = r8.useRef;
            r9 = Reflect.apply(r9, r2, [r0]);
            r4[12] = r9;
            r9 = r8.useRef;
            r9 = Reflect.apply(r9, r2, [r16]);
            r4[13] = r9;
            r9 = r6[0];
            if (!(r9 === r21)) { block = 461; continue; }
            r9 = r6[1];
            if (!(r9 === r19)) { block = 461; continue; }
            r9 = r6[2];
            if (!(r9 === r18)) { block = 461; continue; }
            r9 = r6[3];
            if (!(r9 === r17)) { block = 461; continue; }
            r9 = r6[4];
            if (!(r9 === r16)) { block = 461; continue; }
            r9 = r6[5];
            if (!(r9 === r15)) { block = 461; continue; }
            r9 = r6[6];
            if (!(r9 === r14)) { block = 461; continue; }
            r9 = r6[7];
            if (!(r9 === r13)) { block = 461; continue; }
            r9 = r6[8];
            if (!(r9 === r12)) { block = 461; continue; }
            r10 = r6[9];
            block = 536; continue;
          case 461:
            r9 = make28568(r4);
            r6[r0] = r21;
            r0 = 1;
            r6[r0] = r19;
            r0 = 2;
            r6[r0] = r18;
            r0 = 3;
            r6[r0] = r17;
            r0 = 4;
            r6[r0] = r16;
            r0 = 5;
            r6[r0] = r15;
            r0 = 6;
            r6[r0] = r14;
            r0 = 7;
            r6[r0] = r13;
            r0 = 8;
            r6[r0] = r12;
            r0 = 9;
            r6[r0] = r9;
            r10 = r9;
          case 536:
            r9 = r6[10];
            if (!(r9 === r21)) { block = 625; continue; }
            r9 = r6[11];
            if (!(r9 === r20)) { block = 625; continue; }
            r9 = r6[12];
            if (!(r9 === r19)) { block = 625; continue; }
            r9 = r6[13];
            if (!(r9 === r18)) { block = 625; continue; }
            r9 = r6[14];
            if (!(r9 === r17)) { block = 625; continue; }
            r9 = r6[15];
            if (!(r9 === r16)) { block = 625; continue; }
            r9 = r6[16];
            if (!(r9 === r15)) { block = 625; continue; }
            r9 = r6[17];
            if (!(r9 === r14)) { block = 625; continue; }
            r9 = r6[18];
            if (!(r9 === r13)) { block = 625; continue; }
            r9 = r6[19];
            if (!(r9 === r12)) { block = 625; continue; }
            r9 = r6[20];
            block = 749; continue;
          case 625:
            r11 = [];
            r11[0] = r21;
            r11[1] = r14;
            r11[2] = r13;
            r11[3] = r18;
            r11[4] = r15;
            r11[5] = r20;
            r11[6] = r12;
            r11[7] = r16;
            r11[8] = r17;
            r11[9] = r19;
            r0 = 10;
            r6[r0] = r21;
            r0 = 11;
            r6[r0] = r20;
            r0 = 12;
            r6[r0] = r19;
            r0 = 13;
            r6[r0] = r18;
            r0 = 14;
            r6[r0] = r17;
            r0 = 15;
            r6[r0] = r16;
            r0 = 16;
            r6[r0] = r15;
            r0 = 17;
            r6[r0] = r14;
            r0 = 18;
            r6[r0] = r13;
            r0 = 19;
            r6[r0] = r12;
            r0 = 20;
            r6[r0] = r11;
            r9 = r11;
          case 749:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r2, [r10, r9]);
            r8 = r6[21];
            if (!(r8 === r5)) { block = 774; continue; }
            r8 = r6[22];
            block = 796; continue;
          case 774:
            r4 = make28569(r4);
            r0 = 21;
            r6[r0] = r5;
            r0 = 22;
            r6[r0] = r4;
            r8 = r4;
          case 796:
            r4 = r6[23];
            if (!(r4 === r8)) { block = 818; continue; }
            r4 = r6[24];
            if (!(r4 === r7)) { block = 818; continue; }
            r4 = r6[25];
            block = 860; continue;
          case 818:
            r5 = {};
            r24 = r5;
            r23 = r7;
            r9 = H.spread(r24, r23);
            H.own(r5, "reload", r8);
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r7;
            r0 = 25;
            r6[r0] = r5;
            r4 = r5;
          case 860:
            return r4;
        }
      }
    }, env);
  }

  // F18006 · _temp2
  function make18006(env) {
    return H.capture(function _temp2(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F18007 · _temp
  function make18007(env) {
    return H.capture(function _temp(arg1) {
      const value = {};
      H.spread(value, arg1);
      H.own(value, "loading", true);
      return value;
    }, env);
  }

  // F28568 · t3
  function make28568(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r4 = r3[3];
      if (!(r4)) {
        r5 = r3[12];
        r4 = r5.current;
        r0 = 1;
        r4 = r4 + r0;
        r5.current = r4;
        r4 = r3[10];
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, []);
        r5 = r3[7];
        r4 = env.p;
        r4 = r4[3];
        r4 = Reflect.apply(r5, r1, [r4]);
        return r1;
      }
      r4 = r3[4];
      r6 = r3[12];
      r5 = r6.current;
      r0 = 1;
      r5 = r5 + r0;
      r6.current = r5;
      if (!(r4)) {
        r4 = H.scope(env);
        r4[0] = r5;
        r8 = r3[0];
        if (!(r8)) {
          r9 = r3[7];
          r6 = {listing: null, loading: false, notice: "unavailable", reason: null};
          r7 = r3[6];
          r5 = "misc.files.offline";
          r1 = void 0;
          r10 = Reflect.apply(r7, r1, [r5]);
          r6.reason = r10;
          r6 = Reflect.apply(r9, r1, [r6]);
          r6 = r3[9];
          r5 = Reflect.apply(r7, r1, [r5]);
          r2 = false;
          r5 = Reflect.apply(r6, r1, [r2, r5]);
          return r1;
        }
        r6 = r3[13];
        r7 = r6.current;
        r5 = r3[5];
        r1 = r7 === r5;
        r4[1] = r1;
        r6.current = r5;
        r6 = r3[7];
        r1 = void 0;
        r5 = make34860(r4);
        r5 = Reflect.apply(r6, r1, [r5]);
        r1 = true;
        r4[2] = r1;
        r7 = r8.browseDirectory;
        r6 = r3[1];
        r5 = r3[2];
        r8 = Reflect.apply(r7, r8, [r6, r5]);
        r7 = r8.then;
        r6 = make34862(r4);
        r5 = make34861(r4);
        r5 = Reflect.apply(r7, r8, [r5, r6]);
        r4 = make34863(r4);
        return r4;
      }
      r4 = r3[10];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, []);
      r4 = r3[7];
      r3 = {listing: null, loading: false, notice: "noProject", reason: null};
      r3 = Reflect.apply(r4, r1, [r3]);
      return r1;
    }, env);
  }

  // F28569 · t5
  function make28569(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[8];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, []);
      if (!(r1)) {
        return r0;
      }
      r4 = r2[7];
      r1 = env.p;
      r3 = r1[5];
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[11];
      r1 = r1[4];
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F34860
  function make34860(env) {
    return H.capture(function fn34860(arg1) {
      var r0, r1, r2;
      r1 = env;
      r0 = r1[1];
      r2 = null;
      if (r0) {
        r1 = arg1;
        r2 = r1.listing;
      }
      r1 = {listing: null, loading: true, notice: null, reason: null};
      r1.listing = r2;
      return r1;
    }, env);
  }

  // F34861
  function make34861(env) {
    return H.capture(function fn34861(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r0 = r2[2];
      if (r0) {
        r4 = r2[0];
        r2 = env.p;
        r3 = r2[12];
        r3 = r3.current;
        if (!(!(r4 === r3))) {
          r5 = arg1;
          r4 = r2[7];
          r3 = {listing: null, loading: false, notice: null, reason: null};
          r3.listing = r5;
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r3]);
          r2 = r2[9];
          r1 = true;
          r2 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34862
  function make34862(env) {
    return H.capture(function fn34862(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r0 = r2[2];
      if (r0) {
        r4 = r2[0];
        r2 = env.p;
        r3 = r2[12];
        r3 = r3.current;
        if (!(!(r4 === r3))) {
          r6 = arg1;
          r8 = r2[9];
          r3 = env.p.p;
          r7 = r3[0];
          r4 = r3[1];
          r3 = r4[4];
          r0 = void 0;
          r3 = Reflect.apply(r7, r0, [r3]);
          r3 = r3.formatDirectoryError;
          r5 = r2[6];
          r3 = Reflect.apply(r3, r0, [r6, r5]);
          r1 = false;
          r3 = Reflect.apply(r8, r0, [r1, r3]);
          r3 = r2[7];
          r2 = {listing: null, loading: false, notice: "unavailable", reason: null};
          r4 = r4[4];
          r4 = Reflect.apply(r7, r0, [r4]);
          r4 = r4.formatDirectoryError;
          r4 = Reflect.apply(r4, r0, [r6, r5]);
          r2.reason = r4;
          r2 = Reflect.apply(r3, r0, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34863
  function make34863(env) {
    return H.capture(function fn34863() {
      env[2] = false;
      return void 0;
    }, env);
  }

  return make2711(void 0);
};

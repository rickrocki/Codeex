// Metro 1488 · clearSessionReadStateForDevice
module.exports = function(H) {
  // F1489
  function make1489(env) {
    return H.capture(function module1488(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make10681(scope);
      scope[15] = make10684(scope);
      scope[16] = make10685(scope);
      scope[18] = make10688(scope);
      scope[19] = make10693(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearSessionReadStateForDevice = make10692(scope);
      exports.hydrateSessionReadState = make10691(scope);
      exports.markSessionReadLocally = make10689(scope);
      exports.markSessionsReadLocally = make10690(scope);
      exports.sessionReadAt = make10687(scope);
      exports.sessionReadAtMap = make10686(scope);
      exports.sessionReadRevision = make10682(scope);
      exports.subscribeSessionReadRevision = make10683(scope);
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
      scope[4] = "@dsh/session-read/v1";
      scope[5] = 512;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      scope[7] = 0;
      const global_Set = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[8] = value11;
      const global_Map2 = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map2, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[9] = value13;
      const global_Map3 = H.globalValue("Map");
      const value14 = Reflect.construct(global_Map3, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[10] = value15;
      const global_Set2 = H.globalValue("Set");
      const value16 = Reflect.construct(global_Set2, []);
      const value17 = H.isObject(value16) ? value16 : void 0;
      scope[12] = value17;
      const global_Map4 = H.globalValue("Map");
      const value18 = Reflect.construct(global_Map4, []);
      const value19 = H.isObject(value18) ? value18 : void 0;
      scope[13] = value19;
      const global_Set3 = H.globalValue("Set");
      const value20 = Reflect.construct(global_Set3, []);
      const value21 = H.isObject(value20) ? value20 : void 0;
      scope[14] = value21;
      const value22 = {};
      scope[17] = value22;
      return void 0;
    }, env);
  }

  // F10681 · bumpRevision
  function make10681(env) {
    return H.capture(function bumpRevision(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg1;
              r0 = r1[7];
              r6 = 1;
              r0 = r0 + r6;
              r1[7] = r0;
              r5 = r1[9];
              r3 = r5.set;
              r0 = r5.get;
              r0 = Reflect.apply(r0, r5, [r4]);
              r2 = null;
              if (!(r0 == r2)) { block = 48; continue; }
              r0 = 0;
            case 48:
              handler = -1;
              r0 = r0 + r6;
              r0 = Reflect.apply(r3, r5, [r4, r0]);
              r3 = r1[10];
              r0 = r3.get;
              r0 = Reflect.apply(r0, r3, [r4]);
              if (!(r0 == r2)) { block = 80; continue; }
              r0 = [];
            case 80:
              handler = -1;
              r2 = r0;
              r3 = H.begin(r2);
              r0 = void 0;
            case 88:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 115; continue; }
              handler = 108;
              r4 = Reflect.apply(r4, r0, []);
              block = 88; continue;
            case 108:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 115:
              handler = -1;
              r3 = r1[8];
              r1 = r3;
              r2 = H.begin(r1);
            case 125:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 152; continue; }
              handler = 145;
              r3 = Reflect.apply(r3, r0, []);
              block = 125; continue;
            case 145:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 152:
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

  // F10682 · sessionReadRevision
  function make10682(env) {
    return H.capture(function sessionReadRevision(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r6 = arg1;
      if (!(r6)) {
        r2 = r3[7];
      } else {
        r5 = r3[9];
        r4 = r5.get;
        r7 = r3[0];
        r3 = r3[1];
        r3 = r3[3];
        r1 = void 0;
        r3 = Reflect.apply(r7, r1, [r3]);
        r3 = r3.identitySegment;
        r3 = Reflect.apply(r3, r1, [r6]);
        r3 = Reflect.apply(r4, r5, [r3]);
        r1 = null;
        if (!(!(r3 == r1))) {
          r3 = 0;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F10683 · subscribeSessionReadRevision
  function make10683(env) {
    return H.capture(function subscribeSessionReadRevision(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = H.scope(env);
      r4 = arg1;
      r1[0] = r4;
      r5 = arg2;
      if (!(r5)) {
        r6 = r2[8];
        r3 = r6.add;
        r3 = Reflect.apply(r3, r6, [r4]);
        r3 = make22735(r1);
        return r3;
      }
      r6 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.identitySegment;
      r6 = Reflect.apply(r3, r0, [r5]);
      r1[1] = r6;
      r5 = r2[10];
      r2 = r5.get;
      r3 = Reflect.apply(r2, r5, [r6]);
      r0 = null;
      if (!(!(r3 == r0))) {
        r2 = globalThis;
        r2 = H.globalValue("Set");
        r7 = void 0;
        r10 = r7;
        r2 = Reflect.construct(r2, []);
        r3 = H.isObject(r2) ? r2 : r7;
      }
      r1[2] = r3;
      r2 = r5.set;
      r2 = Reflect.apply(r2, r5, [r6, r3]);
      r2 = r3.add;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make22736(r1);
      return r1;
    }, env);
  }

  // F10684 · keyOf
  function make10684(env) {
    return H.capture(function keyOf(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_identitySegment = value4.identitySegment;
      return get_identitySegment(arg1);
    }, env);
  }

  // F10685 · parse
  function make10685(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r6 = arg1;
              r3 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r5 = void 0;
              r4 = void 0;
              r2 = r1[0];
              r0 = r1[1];
              r0 = r0[3];
              r0 = Reflect.apply(r2, r3, [r0]);
              r0 = r0.isRecord;
              r0 = Reflect.apply(r0, r3, [r6]);
              if (r0) { block = 53; continue; }
              r0 = null;
              return r0;
            case 53:
              handler = -1;
              r7 = [];
              r9 = globalThis;
              r2 = H.globalValue("Object");
              r0 = r2.entries;
              r0 = Reflect.apply(r0, r2, [r6]);
              r8 = r0;
              r2 = H.begin(r8);
              r0 = 200;
              r6 = 0;
            case 86:
              handler = -1;
              r13 = r8;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r13 = r2;
              if (r13 === r3) { block = 293; continue; }
              handler = 286;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r3;
              r15 = void 0;
              if (r14) { block = 131; continue; }
              r15 = r17;
            case 131:
              handler = 286;
              r12 = r15;
              r15 = void 0;
              if (r14) { block = 164; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r3;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 164; continue; }
              r15 = r17;
              r14 = r16;
            case 164:
              handler = 286;
              r11 = r15;
              if (r14) { block = 173; continue; }
              H.close(r13, false);
            case 173:
              handler = 286;
              r13 = r11;
              if (!(typeof r13 === "number")) { block = 281; continue; }
              r15 = H.globalValue("Number");
              r14 = r15.isFinite;
              r13 = r11;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (!r13) { block = 281; continue; }
              r13 = r11;
              if (r13 <= r6) { block = 281; continue; }
              r14 = r12;
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              r10 = r13;
              if (!r13) { block = 276; continue; }
              r13 = r10;
              r13 = r13.length;
              if (r13 > r0) { block = 276; continue; }
              r14 = r7.push;
              r15 = r10;
              r13 = [];
              r13[0] = r15;
              r15 = r11;
              r13[1] = r15;
              r13 = Reflect.apply(r14, r7, [r13]);
              block = 86; continue;
            case 276:
              handler = 286;
              block = 86; continue;
            case 281:
              handler = 286;
              block = 86; continue;
            case 286:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 293:
              handler = -1;
              r0 = r7.length;
              if (r0 === r6) { block = 448; continue; }
              r2 = r7.sort;
              r0 = make22737(r3);
              r0 = Reflect.apply(r2, r7, [r0]);
              r0 = {};
              r2 = r7.slice;
              r1 = r1[5];
              r6 = Reflect.apply(r2, r7, [r6, r1]);
              r1 = r6;
              r2 = H.begin(r1);
            case 343:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 446; continue; }
              handler = 439;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r3;
              r8 = void 0;
              if (r7) { block = 385; continue; }
              r8 = r10;
            case 385:
              handler = 439;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 418; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r3;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 418; continue; }
              r8 = r10;
              r7 = r9;
            case 418:
              handler = 439;
              r4 = r8;
              if (r7) { block = 427; continue; }
              H.close(r6, false);
            case 427:
              handler = 439;
              r7 = r5;
              r6 = r4;
              r0[r7] = r6;
              block = 343; continue;
            case 439:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 446:
              handler = -1;
              return r0;
            case 448:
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

  // F10686 · sessionReadAtMap
  function make10686(env) {
    return H.capture(function sessionReadAtMap(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[6];
      r3 = r4.get;
      r5 = r2[0];
      r1 = r2[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r5 = r1.identitySegment;
      r1 = arg1;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r3, r4, [r1]);
      if (!(r1)) {
        r1 = r2[17];
      }
      return r1;
    }, env);
  }

  // F10687 · sessionReadAt
  function make10687(env) {
    return H.capture(function sessionReadAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r5 = r2[6];
      r4 = r5.get;
      r6 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r3]);
      r6 = r3.identitySegment;
      r3 = arg1;
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r3 = r2[17];
      }
      r2 = arg2;
      r3 = r3[r2];
      r2 = 0;
      if (!(!(typeof r3 === "number"))) {
        r4 = globalThis;
        r5 = H.globalValue("Number");
        r4 = r5.isFinite;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = 0;
        if (r4) {
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  // F10688 · persist
  function make10688(env) {
    return H.capture(function persist(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r1 = void 0;
              handler = 108;
              r5 = arg2;
              r2 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r1 = Reflect.apply(r3, r4, [r5]);
              handler = -1;
              r5 = env;
              r6 = arg1;
              r3 = r5[3];
              r4 = r3.default;
              r3 = r4.setItem;
              r8 = r5[4];
              r5 = r5[15];
              r7 = Reflect.apply(r5, r0, [r6]);
              r2 = H.globalValue("HermesInternal");
              r6 = r2.concat;
              r5 = "/";
              r2 = "";
              r2 = Reflect.apply(r6, r2, [r8, r5, r7]);
              r3 = Reflect.apply(r3, r4, [r2, r1]);
              r2 = r3.catch;
              r1 = make22738(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              return r0;
            case 108:
              handler = -1;
              r1 = caught;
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

  // F10689 · markSessionReadLocally
  function make10689(env) {
    return H.capture(function markSessionReadLocally(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = arguments[2];
              r0 = void 0;
              if (!(r7 === r0)) { block = 26; continue; }
              r1 = globalThis;
              r2 = H.globalValue("Date");
              r1 = r2.now;
              r7 = Reflect.apply(r1, r2, []);
            case 26:
              handler = -1;
              r3 = H.scope(null);
              r6 = arg2;
              r3[0] = r0;
              if (r6) { block = 44; continue; }
              return r0;
            case 44:
              handler = -1;
              r1 = env;
              r5 = arg1;
              r2 = r1[15];
              r2 = Reflect.apply(r2, r0, [r5]);
              r8 = r1[6];
              r4 = r8.get;
              r8 = Reflect.apply(r4, r8, [r2]);
              if (r8) { block = 80; continue; }
              r8 = r1[17];
            case 80:
              handler = -1;
              r4 = {};
              r11 = r4;
              r10 = r8;
              r8 = H.spread(r11, r10);
              r3[0] = r4;
              r9 = r4[r6];
              r8 = 0;
              if (!(typeof r9 === "number")) { block = 114; continue; }
              r8 = r4[r6];
            case 114:
              handler = -1;
              if (r8 >= r7) { block = 251; continue; }
              r4[r6] = r7;
              r6 = globalThis;
              r7 = H.globalValue("Object");
              r6 = r7.keys;
              r7 = Reflect.apply(r6, r7, [r4]);
              r8 = r7.length;
              r6 = r1[5];
              if (!(r8 > r6)) { block = 215; continue; }
              r8 = r7.sort;
              r3 = make22739(r3);
              r3 = Reflect.apply(r8, r7, [r3]);
              r3 = r7.slice;
              r7 = Reflect.apply(r3, r7, [r6]);
              r3 = r7;
              r6 = H.begin(r3);
            case 187:
              handler = -1;
              r7 = r3;
              step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
              r8 = r6;
              if (r8 === r0) { block = 215; continue; }
              handler = 208;
              r7 = delete r4[r7];
              block = 187; continue;
            case 208:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 215:
              handler = -1;
              r6 = r1[6];
              r3 = r6.set;
              r3 = Reflect.apply(r3, r6, [r2, r4]);
              r3 = r1[18];
              r3 = Reflect.apply(r3, r0, [r5, r4]);
              r1 = r1[11];
              r1 = Reflect.apply(r1, r0, [r2]);
              return r0;
            case 251:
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

  // F10690 · markSessionsReadLocally
  function make10690(env) {
    return H.capture(function markSessionsReadLocally(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = arguments[2];
              r3 = void 0;
              if (!(r11 === r3)) { block = 26; continue; }
              r0 = globalThis;
              r1 = H.globalValue("Date");
              r0 = r1.now;
              r11 = Reflect.apply(r0, r1, []);
            case 26:
              handler = -1;
              r1 = env;
              r4 = H.scope(null);
              r6 = arg1;
              r4[0] = r3;
              r10 = void 0;
              r0 = r1[15];
              r2 = Reflect.apply(r0, r3, [r6]);
              r5 = r1[6];
              r0 = r5.get;
              r0 = Reflect.apply(r0, r5, [r2]);
              if (r0) { block = 74; continue; }
              r0 = r1[17];
            case 74:
              handler = -1;
              r8 = arg2;
              r5 = {};
              r15 = r5;
              r14 = r0;
              r0 = H.spread(r15, r14);
              r4[0] = r5;
              r0 = [];
              r7 = r8;
              r9 = H.begin(r7);
              r8 = 0;
            case 105:
              handler = -1;
              r12 = r7;
              step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
              r13 = r9;
              if (r13 === r3) { block = 183; continue; }
              handler = 176;
              r10 = r12;
              if (r12) { block = 127; continue; }
              block = 105; continue;
            case 127:
              handler = 176;
              r12 = r10;
              r13 = r5[r12];
              r12 = 0;
              if (!(typeof r13 === "number")) { block = 151; continue; }
              r13 = r10;
              r12 = r5[r13];
            case 151:
              handler = 176;
              if (r12 >= r11) { block = 174; continue; }
              r13 = r10;
              r5[r13] = r11;
              r12 = r0.push;
              r12 = Reflect.apply(r12, r0, [r13]);
              block = 105; continue;
            case 174:
              handler = 176;
              block = 105; continue;
            case 176:
              handler = -1;
              r7 = caught;
              H.close(r9, true);
              throw r7;
            case 183:
              handler = -1;
              r7 = r0.length;
              if (r7 === r8) { block = 321; continue; }
              r7 = globalThis;
              r8 = H.globalValue("Object");
              r7 = r8.keys;
              r8 = Reflect.apply(r7, r8, [r5]);
              r9 = r8.length;
              r7 = r1[5];
              if (!(r9 > r7)) { block = 285; continue; }
              r9 = r8.sort;
              r4 = make22740(r4);
              r4 = Reflect.apply(r9, r8, [r4]);
              r4 = r8.slice;
              r8 = Reflect.apply(r4, r8, [r7]);
              r4 = r8;
              r7 = H.begin(r4);
            case 257:
              handler = -1;
              r8 = r4;
              step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
              r9 = r7;
              if (r9 === r3) { block = 285; continue; }
              handler = 278;
              r8 = delete r5[r8];
              block = 257; continue;
            case 278:
              handler = -1;
              r4 = caught;
              H.close(r7, true);
              throw r4;
            case 285:
              handler = -1;
              r7 = r1[6];
              r4 = r7.set;
              r4 = Reflect.apply(r4, r7, [r2, r5]);
              r4 = r1[18];
              r4 = Reflect.apply(r4, r3, [r6, r5]);
              r1 = r1[11];
              r1 = Reflect.apply(r1, r3, [r2]);
              return r0;
            case 321:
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

  // F10691 · hydrateSessionReadState
  function make10691(env) {
    return H.capture(function hydrateSessionReadState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r5 = r2[0];
      r1 = r2[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = r1.identitySegment;
      r6 = Reflect.apply(r1, r0, [r4]);
      r3[1] = r6;
      r4 = r2[12];
      r1 = r4.has;
      r1 = Reflect.apply(r1, r4, [r6]);
      if (!(r1)) {
        r5 = r2[13];
        r1 = r5.get;
        r1 = Reflect.apply(r1, r5, [r6]);
        if (!(r1)) {
          r2 = r2[2];
          r4 = r2.default;
          r2 = make22741(r3);
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = Reflect.apply(r2, r0, []);
          r3[2] = r2;
          r4 = r5.set;
          r4 = Reflect.apply(r4, r5, [r6, r2]);
          r5 = r2.catch;
          r4 = make22742(r0);
          r5 = Reflect.apply(r5, r2, [r4]);
          r4 = r5.finally;
          r3 = make22743(r3);
          r3 = Reflect.apply(r4, r5, [r3]);
          return r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F10692 · clearSessionReadStateForDevice
  function make10692(env) {
    return H.capture(function clearSessionReadStateForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10693 · _clearSessionReadStateForDevice
  function make10693(env) {
    return H.capture(function _clearSessionReadStateForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22744(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F22735
  function make22735(env) {
    return H.capture(function fn22735() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22736
  function make22736(env) {
    return H.capture(function fn22736() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r5 = r3.delete;
      r4 = r2[0];
      r4 = Reflect.apply(r5, r3, [r4]);
      r3 = r3.size;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = env.p;
        r4 = r3[10];
        r3 = r4.delete;
        r2 = r2[1];
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22737
  function make22737(env) {
    return H.capture(function fn22737(arg1, arg2) {
      const value = arg2[1];
      const value2 = arg1[1];
      return value - value2;
    }, env);
  }

  // F22738
  function make22738(env) {
    return H.capture(function fn22738() {
      return void 0;
    }, env);
  }

  // F22739
  function make22739(env) {
    return H.capture(function fn22739(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      const value3 = value[arg1];
      return value2 - value3;
    }, env);
  }

  // F22740
  function make22740(env) {
    return H.capture(function fn22740(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      const value3 = value[arg1];
      return value2 - value3;
    }, env);
  }

  // F22741
  function make22741(env) {
    return H.capture(function fn22741() {
      const scope = H.scope(env);
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      return H.generator(make31765(scope));
    }, env);
  }

  // F22742
  function make22742(env) {
    return H.capture(function fn22742() {
      return void 0;
    }, env);
  }

  // F22743
  function make22743(env) {
    return H.capture(function fn22743() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[13];
      r4 = r3.get;
      r2 = r1[1];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[2];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22744
  function make22744(env) {
    return H.capture(function fn22744(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make31766(scope));
    }, env);
  }

  // F31765 · ?anon_0_
  function make31765(env) {
    return H.capture(function fn31765() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1133; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = null;
              r14 = r17.p;
              r13 = globalThis;
              r12 = "/";
              r11 = "";
              r10 = false;
              r9 = true;
              r8 = "null";
              if (r19 === r7) { block = 1099; continue; }
            case 75:
              handler = 1051;
              r2 = r4;
              r1[12] = r4;
              r19 = r1[11];
              if (r18 === r19) { block = 863; continue; }
              if (r5 === r19) { block = 206; continue; }
              if (r4 === r19) { block = 121; continue; }
              r19 = r1[10];
              r6 = r19;
              r1[9] = r18;
              r20 = r1[0];
              H.close(r20, true);
              throw r19;
            case 121:
              handler = 1051;
              if (r3 === r5) { block = 197; continue; }
              if (r3 === r4) { block = 174; continue; }
              r23 = r0;
              if (r23) { block = 138; continue; }
              r23 = r8;
            case 138:
              handler = 1051;
              r22 = r1[4];
              r19 = r1[5];
              r21 = r1[6];
              r20 = r1[7];
              r19 = Reflect.apply(r22, r19, [r23]);
              r19 = Reflect.apply(r21, r16, [r19]);
              r20[0] = r19;
              r1[9] = r18;
              block = 210; continue;
            case 174:
              handler = 1051;
              r1[9] = r18;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 197:
              handler = 1051;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 206:
              handler = 1051;
              r1[9] = r18;
            case 210:
              handler = 1051;
              r19 = r1[8];
              r20 = r19.p;
              r21 = r20[14];
              r20 = r21.has;
              r19 = r19[1];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 844; continue; }
              r19 = r1[8];
              r20 = r19.p;
              r23 = r20[12];
              r22 = r23.add;
              r21 = r19[1];
              r21 = Reflect.apply(r22, r23, [r21]);
              r21 = r20[6];
              r20 = r21.get;
              r19 = r19[1];
              r20 = Reflect.apply(r20, r21, [r19]);
              if (r20) { block = 301; continue; }
              r19 = r1[8];
              r19 = r19.p;
              r20 = r19[17];
            case 301:
              handler = 1051;
              r19 = r1[7];
              r19[1] = r20;
              r20 = r19[0];
              if (r20) { block = 395; continue; }
              r20 = r1[8];
              r21 = r20.p;
              r22 = r21[6];
              r21 = r22.has;
              r20 = r20[1];
              r20 = Reflect.apply(r21, r22, [r20]);
              if (r20) { block = 376; continue; }
              r21 = r1[8];
              r20 = r21.p;
              r23 = r20[6];
              r22 = r23.set;
              r21 = r21[1];
              r20 = r20[17];
              r20 = Reflect.apply(r22, r23, [r21, r20]);
            case 376:
              handler = 1051;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 395:
              handler = 1051;
              r19[2] = r10;
              r20 = {};
              r25 = r19[1];
              r26 = r20;
              r21 = H.spread(r26, r25);
              r19[3] = r20;
              r21 = H.globalValue("Object");
              r20 = r21.entries;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              r1[1] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[1] = r20;
              r1[0] = r19;
            case 454:
              handler = 1051;
              r20 = r1[1];
              r19 = r1[0];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[0] = r19;
              if (r19 === r16) { block = 684; continue; }
              r1[9] = r4;
              r1[2] = r20;
              r19 = r20;
              r21 = H.begin(r19);
              r1[2] = r19;
              r1[3] = r16;
              r20 = r21;
              step = H.next(r20); if (step) { r19 = step.value; } else { r20 = r19 = void 0; };
              r23 = r20;
              r20 = r23 === r16;
              if (r20) { block = 520; continue; }
              r1[3] = r19;
            case 520:
              handler = 1051;
              r21 = r1[7];
              r19 = r1[3];
              r21[4] = r19;
              r1[3] = r16;
              r19 = r23;
              if (r20) { block = 576; continue; }
              r22 = r1[2];
              r21 = r23;
              step = H.next(r21); if (step) { r23 = step.value; } else { r21 = r23 = void 0; };
              r22 = r21 === r16;
              r20 = r22;
              r19 = r21;
              if (r22) { block = 576; continue; }
              r1[3] = r23;
              r20 = r22;
              r19 = r21;
            case 576:
              handler = 1051;
              r22 = r1[7];
              r21 = r1[3];
              r22[5] = r21;
              if (r20) { block = 594; continue; }
              H.close(r19, false);
            case 594:
              handler = 1051;
              r19 = r1[7];
              r21 = r19[3];
              r20 = r19[4];
              r20 = r21[r20];
              r19[6] = r20;
              r19 = r19[6];
              if (!(typeof r19 === "number")) { block = 642; continue; }
              r19 = r1[7];
              r20 = r19[6];
              r19 = r19[5];
              if (r20 >= r19) { block = 675; continue; }
            case 642:
              handler = 1051;
              r19 = r1[7];
              r22 = r19[3];
              r21 = r19[4];
              r20 = r19[5];
              r22[r21] = r20;
              r19[2] = r9;
              r1[9] = r18;
              block = 454; continue;
            case 675:
              handler = 1051;
              r1[9] = r18;
              block = 454; continue;
            case 684:
              handler = 1051;
              r19 = r1[7];
              r20 = r19[2];
              if (r20) { block = 714; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 714:
              handler = 1051;
              r20 = r1[8];
              r21 = r20.p;
              r23 = r21[6];
              r22 = r23.set;
              r21 = r20[1];
              r20 = r19[3];
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r21 = H.globalValue("Object");
              r20 = r21.keys;
              r19 = r19[1];
              r19 = Reflect.apply(r20, r21, [r19]);
              r19 = r19.length;
              if (!(r19 > r18)) { block = 804; continue; }
              r19 = r1[7];
              r20 = r1[8];
              r21 = r20.p;
              r21 = r21[18];
              r20 = r20[0];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r16, [r20, r19]);
            case 804:
              handler = 1051;
              r19 = r1[8];
              r20 = r19.p;
              r20 = r20[11];
              r19 = r19[1];
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 844:
              handler = 1051;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 863:
              handler = 1051;
              if (r3 === r5) { block = 1042; continue; }
              if (r3 === r4) { block = 1023; continue; }
              r1[8] = r17;
              r19 = H.scope(null);
              r1[7] = r19;
              r19[1] = r16;
              r19[2] = r16;
              r19[3] = r16;
              r19[4] = r16;
              r19[5] = r16;
              r19[6] = r16;
              r19[0] = r15;
              r1[9] = r5;
              r19 = r14[16];
              r1[6] = r19;
              r19 = H.globalValue("JSON");
              r1[5] = r19;
              r19 = r19.parse;
              r1[4] = r19;
              r19 = r14[3];
              r21 = r19.default;
              r20 = r21.getItem;
              r23 = r14[4];
              r22 = r17[1];
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r19 = Reflect.apply(r19, r11, [r23, r12, r22]);
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1023:
              handler = 1051;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1042:
              handler = 1051;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1051:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[10] = r19;
              r19 = r1[9];
              if (r18 === r19) { block = 1090; continue; }
              if (r5 === r19) { block = 1081; continue; }
              r1[11] = r7;
              block = 75; continue;
            case 1081:
              handler = -1;
              r1[11] = r5;
              block = 75; continue;
            case 1090:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1099:
              handler = -1;
              if (r3 === r5) { block = 1131; continue; }
              if (r3 === r4) { block = 1119; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1119:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1131:
              handler = -1;
              throw r0;
            case 1133:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31766 · ?anon_0_
  function make31766(env) {
    return H.capture(function fn31766(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 369; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 332; continue; }
              handler = 321;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 321;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 321;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 321;
              r5 = 1;
              if (r3 === r5) { block = 312; continue; }
              if (r3 === r4) { block = 293; continue; }
              r8 = env.p;
              r10 = r1[0];
              r9 = r8[15];
              r7 = void 0;
              r13 = Reflect.apply(r9, r7, [r10]);
              r10 = r8[14];
              r9 = r10.add;
              r9 = Reflect.apply(r9, r10, [r13]);
              r10 = r8[12];
              r9 = r10.delete;
              r9 = Reflect.apply(r9, r10, [r13]);
              r10 = r8[6];
              r9 = r10.delete;
              r9 = Reflect.apply(r9, r10, [r13]);
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[3];
              r9 = Reflect.apply(r10, r7, [r9]);
              r9 = r9.removeByKey;
              r12 = r8[4];
              r8 = globalThis;
              r8 = H.globalValue("HermesInternal");
              r11 = r8.concat;
              r10 = "/";
              r8 = "";
              r8 = Reflect.apply(r11, r8, [r12, r10, r13]);
              r9 = Reflect.apply(r9, r7, [r8]);
              r8 = r9.catch;
              r7 = make36553(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 293:
              handler = 321;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 312:
              handler = 321;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 321:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 332:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 367; continue; }
              if (r3 === r4) { block = 355; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 355:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 367:
              handler = -1;
              throw r0;
            case 369:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36553
  function make36553(env) {
    return H.capture(function fn36553() {
      return void 0;
    }, env);
  }

  return make1489(void 0);
};

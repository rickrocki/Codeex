// Metro 1956 · candidateGroupId
module.exports = function(H) {
  // F1957
  function make1957(env) {
    return H.capture(function module1956(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_candidateGroupId = make13730(void 0);
      scope[0] = fn_candidateGroupId;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_CANDIDATE_SELECTION = void 0;
      exports.candidateGroupId = fn_candidateGroupId;
      exports.candidateGroupsOf = make13731(scope);
      exports.collapsedCandidates = make13735(void 0);
      exports.multiCandidateGroupsOf = make13732(scope);
      exports.selectCandidate = make13734(void 0);
      exports.selectedIndexIn = make13733(void 0);
      const value2 = {};
      exports.EMPTY_CANDIDATE_SELECTION = value2;
      return void 0;
    }, env);
  }

  // F13730 · candidateGroupId
  function make13730(env) {
    return H.capture(function candidateGroupId(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r1 = void 0;
      if (!(r4 === r1)) {
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "turn-";
        r6 = Reflect.apply(r3, r2, [r4]);
      } else {
        r4 = arg2;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "slot-";
        r6 = Reflect.apply(r3, r2, [r4]);
      }
      r2 = arg3;
      r3 = r2.length;
      r5 = "all";
      r0 = 0;
      if (!(r3 === r0)) {
        r4 = [];
        r9 = r4;
        r8 = r2;
        r7 = 0;
        r0 = H.append(r9, r8, r7);
        r3 = r4.sort;
        r2 = make24588(r1);
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.join;
        r2 = ",";
        r5 = Reflect.apply(r3, r4, [r2]);
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = ":batch-";
      r2 = "";
      r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
      return r2;
    }, env);
  }

  // F13731 · candidateGroupsOf
  function make13731(env) {
    return H.capture(function candidateGroupsOf(arg1) {
      const scope = H.scope(env);
      const value = [];
      scope[0] = value;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const get_forEach = arg1.forEach;
      const value4 = make24589(scope);
      Reflect.apply(get_forEach, arg1, [value4]);
      return value;
    }, env);
  }

  // F13732 · multiCandidateGroupsOf
  function make13732(env) {
    return H.capture(function multiCandidateGroupsOf(arg1) {
      const scope = H.scope(env);
      const value = [];
      scope[0] = value;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const get_forEach = arg1.forEach;
      const value4 = make24589(scope);
      Reflect.apply(get_forEach, arg1, [value4]);
      const get_filter = value.filter;
      const value5 = make24590(void 0);
      return Reflect.apply(get_filter, value, [value5]);
    }, env);
  }

  // F13733 · selectedIndexIn
  function make13733(env) {
    return H.capture(function selectedIndexIn(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = r5.images;
      r2 = r2.length;
      r1 = 0;
      if (!(r2 === r1)) {
        r3 = arg2;
        r2 = r5.id;
        r6 = r3[r2];
        if (!(!(typeof r6 === "number"))) {
          r2 = globalThis;
          r4 = H.globalValue("Number");
          r3 = r4.isInteger;
          r3 = Reflect.apply(r3, r4, [r6]);
          if (r3) {
            r4 = H.globalValue("Math");
            r3 = r4.min;
            r5 = r5.images;
            r5 = r5.length;
            r0 = 1;
            r0 = r5 - r0;
            r5 = H.globalValue("Math");
            r2 = r5.max;
            r2 = Reflect.apply(r2, r5, [r1, r6]);
            r2 = Reflect.apply(r3, r4, [r0, r2]);
            return r2;
          }
        }
        return r1;
      }
      r1 = -1;
      return r1;
    }, env);
  }

  // F13734 · selectCandidate
  function make13734(env) {
    return H.capture(function selectCandidate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r4 = arg3;
      r2 = globalThis;
      r3 = H.globalValue("Number");
      r2 = r3.isInteger;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (r2) {
        r0 = 0;
        if (!(r4 < r0)) {
          r3 = arg2;
          r2 = r1[r3];
          if (!(r2 === r4)) {
            r2 = {};
            r7 = r2;
            r6 = r1;
            r5 = H.spread(r7, r6);
            H.own(r2, r3, r4, true);
            return r2;
          }
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F13735 · collapsedCandidates
  function make13735(env) {
    return H.capture(function collapsedCandidates(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r3 = r6.images;
      r3 = r3.length;
      r7 = -1;
      r1 = 0;
      if (!(r3 === r1)) {
        r4 = arg2;
        r3 = r6.id;
        r9 = r4[r3];
        r7 = 0;
        if (!(!(typeof r9 === "number"))) {
          r3 = globalThis;
          r5 = H.globalValue("Number");
          r4 = r5.isInteger;
          r4 = Reflect.apply(r4, r5, [r9]);
          r7 = 0;
          if (r4) {
            r5 = H.globalValue("Math");
            r4 = r5.min;
            r8 = r6.images;
            r8 = r8.length;
            r0 = 1;
            r0 = r8 - r0;
            r8 = H.globalValue("Math");
            r3 = r8.max;
            r3 = Reflect.apply(r3, r8, [r1, r9]);
            r7 = Reflect.apply(r4, r5, [r0, r3]);
          }
        }
      }
      r3 = {index: null, selected: null, hidden: null};
      r3.index = r7;
      r2 = r7 < r1;
      r4 = void 0;
      if (!(r2)) {
        r5 = r6.images;
        r4 = r5[r7];
      }
      r3.selected = r4;
      r4 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r6 = r6.images;
      r6 = r6.length;
      r0 = 1;
      r0 = r6 - r0;
      r4 = Reflect.apply(r4, r5, [r1, r0]);
      r3.hidden = r4;
      return r3;
    }, env);
  }

  // F24588
  function make24588(env) {
    return H.capture(function fn24588(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  // F24589
  function make24589(env) {
    return H.capture(function fn24589(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r1 = arg1;
              r7 = arg2;
              r0 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r2 = r1.turn;
              r6 = void 0;
              if (!(typeof r2 === "number")) { block = 39; continue; }
              r6 = r1.turn;
            case 39:
              handler = -1;
              r1 = r1.images;
              r2 = null;
              if (!(r1 == r2)) { block = 55; continue; }
              r1 = [];
            case 55:
              handler = -1;
              r5 = r1;
              r2 = H.begin(r5);
              r4 = 0;
              r3 = env.p;
              r1 = globalThis;
            case 68:
              handler = -1;
              r13 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r0) { block = 363; continue; }
              handler = 356;
              r11 = r13;
              r15 = H.globalValue("Array");
              r14 = r15.isArray;
              r13 = r13.mediaIds;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 119; continue; }
              r13 = [];
              block = 143; continue;
            case 119:
              handler = 356;
              r14 = r11;
              r16 = r14.mediaIds;
              r15 = r16.filter;
              r14 = make32824(r0);
              r13 = Reflect.apply(r15, r16, [r14]);
            case 143:
              handler = 356;
              r10 = r13;
              r13 = r13.length;
              if (r13 === r4) { block = 351; continue; }
              r14 = r3[0];
              r13 = r10;
              r14 = Reflect.apply(r14, r0, [r6, r7, r13]);
              r9 = r14;
              r16 = r12[1];
              r13 = r16.get;
              r13 = Reflect.apply(r13, r16, [r14]);
              r8 = r13;
              if (r13 === r0) { block = 223; continue; }
              r13 = r8;
              r15 = r13.images;
              r14 = r15.push;
              r13 = r11;
              r13 = Reflect.apply(r14, r15, [r13]);
              block = 68; continue;
            case 223:
              handler = 356;
              r15 = {id: null};
              r13 = r9;
              r15.id = r13;
              if (r6 === r0) { block = 252; continue; }
              r13 = {turn: null};
              r13.turn = r6;
              block = 254; continue;
            case 252:
              handler = 356;
              r13 = {};
            case 254:
              handler = 356;
              r20 = r15;
              r19 = r13;
              r13 = H.spread(r20, r19);
              r19 = r10;
              r17 = [];
              r20 = r17;
              r18 = 0;
              r13 = H.append(r20, r19, r18);
              r14 = r17.sort;
              r13 = make32825(r0);
              r13 = Reflect.apply(r14, r17, [r13]);
              H.own(r15, "mediaIds", r13);
              r14 = r11;
              r13 = [];
              r13[0] = r14;
              H.own(r15, "images", r13);
              r14 = r16.set;
              r13 = r9;
              r13 = Reflect.apply(r14, r16, [r13, r15]);
              r14 = r12[0];
              r13 = r14.push;
              r13 = Reflect.apply(r13, r14, [r15]);
              block = 68; continue;
            case 351:
              handler = 356;
              block = 68; continue;
            case 356:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 363:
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

  // F24590
  function make24590(env) {
    return H.capture(function fn24590(arg1) {
      const get_images = arg1.images;
      const get_length = get_images.length;
      return get_length > 1;
    }, env);
  }

  // F32824
  function make32824(env) {
    return H.capture(function fn32824(arg1) {
      return typeof arg1 === "number";
    }, env);
  }

  // F32825
  function make32825(env) {
    return H.capture(function fn32825(arg1, arg2) {
      return arg1 - arg2;
    }, env);
  }

  return make1957(void 0);
};

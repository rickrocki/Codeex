// Metro 2526 · dropApproval
module.exports = function(H) {
  // F2527
  function make2527(env) {
    return H.capture(function module2526(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PENDING_CARD_LIMIT = void 0;
      exports.dropApproval = make17268(void 0);
      exports.dropQuestion = make17270(void 0);
      exports.parseApprovalRequest = make17265(scope);
      exports.queueApproval = make17267(scope);
      exports.queueQuestion = make17269(scope);
      exports.resolvedApprovalId = make17266(scope);
      const global_Set = H.globalValue("Set");
      const value2 = ["approval/requested", "approval/asked"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = ["approval/resolved", "approval/decided"];
      const value6 = Reflect.construct(global_Set2, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[1] = value7;
      exports.PENDING_CARD_LIMIT = 10;
      scope[2] = 10;
      return void 0;
    }, env);
  }

  // F17265 · parseApprovalRequest
  function make17265(env) {
    return H.capture(function parseApprovalRequest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = null;
            r4 = null;
            if (r3 === r2) { block = 24; continue; }
            r4 = null;
            if (!(typeof r3 === "object")) { block = 24; continue; }
            r4 = r3;
          case 24:
            if (r4) { block = 29; continue; }
            return r2;
          case 29:
            r3 = r4.type;
            r7 = void 0;
            if (!(typeof r3 === "string")) { block = 63; continue; }
            r6 = r3.length;
            r0 = 0;
            r1 = r6 > r0;
            r7 = void 0;
            if (!r1) { block = 63; continue; }
            r7 = r3;
          case 63:
            if (!r7) { block = 86; continue; }
            r3 = env;
            r6 = r3[0];
            r3 = r6.has;
            r3 = Reflect.apply(r3, r6, [r7]);
            if (r3) { block = 88; continue; }
          case 86:
            return r2;
          case 88:
            r3 = r4.data;
            r7 = null;
            if (r3 === r2) { block = 112; continue; }
            r7 = null;
            if (!(typeof r3 === "object")) { block = 112; continue; }
            r7 = r3;
          case 112:
            r3 = r4.rpcId;
            r8 = void 0;
            if (!(typeof r3 === "string")) { block = 147; continue; }
            r6 = r3.length;
            r0 = 0;
            r1 = r6 > r0;
            r8 = void 0;
            if (!r1) { block = 147; continue; }
            r8 = r3;
          case 147:
            if (!(r8 == r2)) { block = 198; continue; }
            r1 = r7 == r2;
            r6 = void 0;
            if (r1) { block = 166; continue; }
            r6 = r7.rpcId;
          case 166:
            r3 = void 0;
            if (!(typeof r6 === "string")) { block = 195; continue; }
            r9 = r6.length;
            r0 = 0;
            r1 = r9 > r0;
            r3 = void 0;
            if (!r1) { block = 195; continue; }
            r3 = r6;
          case 195:
            r8 = r3;
          case 198:
            if (r8) { block = 203; continue; }
            return r2;
          case 203:
            r3 = r4.approvalId;
            r6 = void 0;
            if (!(typeof r3 === "string")) { block = 238; continue; }
            r9 = r3.length;
            r0 = 0;
            r1 = r9 > r0;
            r6 = void 0;
            if (!r1) { block = 238; continue; }
            r6 = r3;
          case 238:
            if (!(r6 == r2)) { block = 289; continue; }
            r1 = r7 == r2;
            r9 = void 0;
            if (r1) { block = 257; continue; }
            r9 = r7.approvalId;
          case 257:
            r3 = void 0;
            if (!(typeof r9 === "string")) { block = 286; continue; }
            r10 = r9.length;
            r0 = 0;
            r1 = r10 > r0;
            r3 = void 0;
            if (!r1) { block = 286; continue; }
            r3 = r9;
          case 286:
            r6 = r3;
          case 289:
            if (!(r6 == r2)) { block = 339; continue; }
            r1 = r7 == r2;
            r9 = void 0;
            if (r1) { block = 307; continue; }
            r9 = r7.id;
          case 307:
            r3 = void 0;
            if (!(typeof r9 === "string")) { block = 336; continue; }
            r10 = r9.length;
            r0 = 0;
            r1 = r10 > r0;
            r3 = void 0;
            if (!r1) { block = 336; continue; }
            r3 = r9;
          case 336:
            r6 = r3;
          case 339:
            if (!(r6 == r2)) { block = 380; continue; }
            r9 = r4.id;
            r3 = void 0;
            if (!(typeof r9 === "string")) { block = 377; continue; }
            r10 = r9.length;
            r0 = 0;
            r1 = r10 > r0;
            r3 = void 0;
            if (!r1) { block = 377; continue; }
            r3 = r9;
          case 377:
            r6 = r3;
          case 380:
            if (r6) { block = 385; continue; }
            return r2;
          case 385:
            r3 = r4.key;
            r9 = void 0;
            if (!(typeof r3 === "string")) { block = 419; continue; }
            r10 = r3.length;
            r0 = 0;
            r1 = r10 > r0;
            r9 = void 0;
            if (!r1) { block = 419; continue; }
            r9 = r3;
          case 419:
            if (!(r9 == r2)) { block = 469; continue; }
            r1 = r7 == r2;
            r10 = void 0;
            if (r1) { block = 437; continue; }
            r10 = r7.key;
          case 437:
            r3 = void 0;
            if (!(typeof r10 === "string")) { block = 466; continue; }
            r11 = r10.length;
            r0 = 0;
            r1 = r11 > r0;
            r3 = void 0;
            if (!r1) { block = 466; continue; }
            r3 = r10;
          case 466:
            r9 = r3;
          case 469:
            if (!(r9 == r2)) { block = 476; continue; }
            r9 = r6;
          case 476:
            r3 = {key: null, rpcId: null, approvalId: null, toolName: null, reason: null, command: null, fact: null, factHighlight: null};
            r3.key = r9;
            r3.rpcId = r8;
            r3.approvalId = r6;
            r8 = r4.toolName;
            r6 = void 0;
            if (!(typeof r8 === "string")) { block = 529; continue; }
            r9 = r8.length;
            r0 = 0;
            r1 = r9 > r0;
            r6 = void 0;
            if (!r1) { block = 529; continue; }
            r6 = r8;
          case 529:
            if (!(r6 == r2)) { block = 580; continue; }
            r1 = r7 == r2;
            r9 = void 0;
            if (r1) { block = 548; continue; }
            r9 = r7.toolName;
          case 548:
            r8 = void 0;
            if (!(typeof r9 === "string")) { block = 577; continue; }
            r10 = r9.length;
            r0 = 0;
            r1 = r10 > r0;
            r8 = void 0;
            if (!r1) { block = 577; continue; }
            r8 = r9;
          case 577:
            r6 = r8;
          case 580:
            r3.toolName = r6;
            r8 = r4.reason;
            r6 = void 0;
            if (!(typeof r8 === "string")) { block = 618; continue; }
            r9 = r8.length;
            r0 = 0;
            r1 = r9 > r0;
            r6 = void 0;
            if (!r1) { block = 618; continue; }
            r6 = r8;
          case 618:
            if (!(r6 == r2)) { block = 668; continue; }
            r1 = r7 == r2;
            r9 = void 0;
            if (r1) { block = 636; continue; }
            r9 = r7.reason;
          case 636:
            r8 = void 0;
            if (!(typeof r9 === "string")) { block = 665; continue; }
            r10 = r9.length;
            r0 = 0;
            r1 = r10 > r0;
            r8 = void 0;
            if (!r1) { block = 665; continue; }
            r8 = r9;
          case 665:
            r6 = r8;
          case 668:
            r3.reason = r6;
            r8 = r4.command;
            r6 = void 0;
            if (!(typeof r8 === "string")) { block = 707; continue; }
            r9 = r8.length;
            r0 = 0;
            r1 = r9 > r0;
            r6 = void 0;
            if (!r1) { block = 707; continue; }
            r6 = r8;
          case 707:
            if (!(r6 == r2)) { block = 758; continue; }
            r1 = r7 == r2;
            r9 = void 0;
            if (r1) { block = 726; continue; }
            r9 = r7.command;
          case 726:
            r8 = void 0;
            if (!(typeof r9 === "string")) { block = 755; continue; }
            r10 = r9.length;
            r0 = 0;
            r1 = r10 > r0;
            r8 = void 0;
            if (!r1) { block = 755; continue; }
            r8 = r9;
          case 755:
            r6 = r8;
          case 758:
            r3.command = r6;
            r8 = r4.fact;
            r6 = void 0;
            if (!(typeof r8 === "string")) { block = 797; continue; }
            r9 = r8.length;
            r0 = 0;
            r1 = r9 > r0;
            r6 = void 0;
            if (!r1) { block = 797; continue; }
            r6 = r8;
          case 797:
            if (!(r6 == r2)) { block = 848; continue; }
            r1 = r7 == r2;
            r9 = void 0;
            if (r1) { block = 816; continue; }
            r9 = r7.fact;
          case 816:
            r8 = void 0;
            if (!(typeof r9 === "string")) { block = 845; continue; }
            r10 = r9.length;
            r0 = 0;
            r1 = r10 > r0;
            r8 = void 0;
            if (!r1) { block = 845; continue; }
            r8 = r9;
          case 845:
            r6 = r8;
          case 848:
            r3.fact = r6;
            r6 = r4.factHighlight;
            r4 = void 0;
            if (!(typeof r6 === "boolean")) { block = 871; continue; }
            r4 = r6;
          case 871:
            if (!(r4 == r2)) { block = 906; continue; }
            r2 = r7 == r2;
            r6 = void 0;
            if (r2) { block = 890; continue; }
            r6 = r7.factHighlight;
          case 890:
            r5 = void 0;
            if (!(typeof r6 === "boolean")) { block = 903; continue; }
            r5 = r6;
          case 903:
            r4 = r5;
          case 906:
            r3.factHighlight = r4;
            return r3;
        }
      }
    }, env);
  }

  // F17266 · resolvedApprovalId
  function make17266(env) {
    return H.capture(function resolvedApprovalId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r2 = null;
            r5 = null;
            if (r4 === r2) { block = 24; continue; }
            r5 = null;
            if (!(typeof r4 === "object")) { block = 24; continue; }
            r5 = r4;
          case 24:
            r1 = void 0;
            if (r5) { block = 31; continue; }
            return r1;
          case 31:
            r4 = r5.type;
            r7 = void 0;
            if (!(typeof r4 === "string")) { block = 65; continue; }
            r6 = r4.length;
            r0 = 0;
            r3 = r6 > r0;
            r7 = void 0;
            if (!r3) { block = 65; continue; }
            r7 = r4;
          case 65:
            if (!r7) { block = 88; continue; }
            r4 = env;
            r6 = r4[1];
            r4 = r6.has;
            r4 = Reflect.apply(r4, r6, [r7]);
            if (r4) { block = 90; continue; }
          case 88:
            return r1;
          case 90:
            r4 = r5.data;
            r6 = null;
            if (r4 === r2) { block = 114; continue; }
            r6 = null;
            if (!(typeof r4 === "object")) { block = 114; continue; }
            r6 = r4;
          case 114:
            r7 = r5.approvalId;
            r4 = void 0;
            if (!(typeof r7 === "string")) { block = 149; continue; }
            r8 = r7.length;
            r0 = 0;
            r3 = r8 > r0;
            r4 = void 0;
            if (!r3) { block = 149; continue; }
            r4 = r7;
          case 149:
            if (!(r4 == r2)) { block = 200; continue; }
            r3 = r6 == r2;
            r8 = void 0;
            if (r3) { block = 168; continue; }
            r8 = r6.approvalId;
          case 168:
            r7 = void 0;
            if (!(typeof r8 === "string")) { block = 197; continue; }
            r9 = r8.length;
            r0 = 0;
            r3 = r9 > r0;
            r7 = void 0;
            if (!r3) { block = 197; continue; }
            r7 = r8;
          case 197:
            r4 = r7;
          case 200:
            if (!(r4 == r2)) { block = 250; continue; }
            r3 = r6 == r2;
            r7 = void 0;
            if (r3) { block = 218; continue; }
            r7 = r6.id;
          case 218:
            r6 = void 0;
            if (!(typeof r7 === "string")) { block = 247; continue; }
            r8 = r7.length;
            r0 = 0;
            r3 = r8 > r0;
            r6 = void 0;
            if (!r3) { block = 247; continue; }
            r6 = r7;
          case 247:
            r4 = r6;
          case 250:
            if (!(r4 == r2)) { block = 291; continue; }
            r6 = r5.id;
            r5 = void 0;
            if (!(typeof r6 === "string")) { block = 288; continue; }
            r7 = r6.length;
            r0 = 0;
            r3 = r7 > r0;
            r5 = void 0;
            if (!r3) { block = 288; continue; }
            r5 = r6;
          case 288:
            r4 = r5;
          case 291:
            if (!(r4 == r2)) { block = 297; continue; }
            r4 = null;
          case 297:
            return r4;
        }
      }
    }, env);
  }

  // F17267 · queueApproval
  function make17267(env) {
    return H.capture(function queueApproval(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r5 = arg2;
      r2 = H.scope(null);
      r1 = void 0;
      r3 = make27727(r1);
      r2[0] = r3;
      r3 = r5.approvalId;
      r2[1] = r3;
      r3 = r6.findIndex;
      r2 = make27726(r2);
      r4 = Reflect.apply(r3, r6, [r2]);
      r0 = 0;
      if (!(r4 >= r0)) {
        r2 = env;
        r3 = r6.length;
        r1 = r2[2];
        r2 = r6;
        if (!(r3 >= r1)) {
          r3 = [];
          r9 = r3;
          r8 = r6;
          r7 = 0;
          r0 = H.append(r9, r8, r7);
          H.own(r3, r0, r5, true);
          r2 = r3;
        }
      } else {
        r3 = r6.slice;
        r3 = Reflect.apply(r3, r6, []);
        r3[r4] = r5;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F17268 · dropApproval
  function make17268(env) {
    return H.capture(function dropApproval(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.scope(env);
      r2 = arg1;
      r4 = arg2;
      r3[0] = r4;
      r1 = null;
      if (!(r4 === r1)) {
        r4 = r2.filter;
        r3 = make27728(r3);
        r3 = Reflect.apply(r4, r2, [r3]);
        r5 = r3.length;
        r4 = r2.length;
        if (!(!(r5 === r4))) {
          r3 = r2;
        }
        return r3;
      }
      r3 = r2.length;
      r0 = 0;
      if (!(r3 === r0)) {
        r2 = [];
      }
      return r2;
    }, env);
  }

  // F17269 · queueQuestion
  function make17269(env) {
    return H.capture(function queueQuestion(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = arg1;
      r5 = arg2;
      r2 = H.scope(null);
      r1 = void 0;
      r3 = make27729(r1);
      r2[0] = r3;
      r3 = r5.rpcId;
      r2[1] = r3;
      r3 = r6.findIndex;
      r2 = make27726(r2);
      r4 = Reflect.apply(r3, r6, [r2]);
      r0 = 0;
      if (!(r4 >= r0)) {
        r2 = env;
        r3 = r6.length;
        r1 = r2[2];
        r2 = r6;
        if (!(r3 >= r1)) {
          r3 = [];
          r9 = r3;
          r8 = r6;
          r7 = 0;
          r0 = H.append(r9, r8, r7);
          H.own(r3, r0, r5, true);
          r2 = r3;
        }
      } else {
        r3 = r6.slice;
        r3 = Reflect.apply(r3, r6, []);
        r3[r4] = r5;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F17270 · dropQuestion
  function make17270(env) {
    return H.capture(function dropQuestion(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = H.scope(env);
      r1 = arg1;
      r2 = arg2;
      r0[0] = r2;
      r2 = r1.filter;
      r0 = make27730(r0);
      r0 = Reflect.apply(r2, r1, [r0]);
      r3 = r0.length;
      r2 = r1.length;
      if (!(!(r3 === r2))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F27726
  function make27726(env) {
    return H.capture(function fn27726(arg1) {
      const value = env[0];
      const value2 = value(arg1);
      const value3 = env[1];
      return value2 === value3;
    }, env);
  }

  // F27727
  function make27727(env) {
    return H.capture(function fn27727(arg1) {
      return arg1.approvalId;
    }, env);
  }

  // F27728
  function make27728(env) {
    return H.capture(function fn27728(arg1) {
      const get_approvalId = arg1.approvalId;
      const value = env[0];
      return get_approvalId !== value;
    }, env);
  }

  // F27729
  function make27729(env) {
    return H.capture(function fn27729(arg1) {
      return arg1.rpcId;
    }, env);
  }

  // F27730
  function make27730(env) {
    return H.capture(function fn27730(arg1) {
      const get_rpcId = arg1.rpcId;
      const value = env[0];
      return get_rpcId !== value;
    }, env);
  }

  return make2527(void 0);
};

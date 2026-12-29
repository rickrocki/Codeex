// Metro 2279 · splitSuggestionMatch
module.exports = function(H) {
  // F2280
  function make2280(env) {
    return H.capture(function module2279(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make16045(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_BROWSER_SUGGESTIONS = void 0;
      exports.splitSuggestionMatch = make16044(void 0);
      exports.suggestionsFor = make16046(scope);
      exports.MAX_BROWSER_SUGGESTIONS = 5;
      scope[0] = 5;
      return void 0;
    }, env);
  }

  // F16044 · splitSuggestionMatch
  function make16044(env) {
    return H.capture(function splitSuggestionMatch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r4 = arg2;
      r3 = r4.trim;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r4.toLowerCase;
      r4 = Reflect.apply(r3, r4, []);
      r3 = r2.toLowerCase;
      r5 = Reflect.apply(r3, r2, []);
      r3 = r4.length;
      r7 = -1;
      r0 = 0;
      if (!(r3 === r0)) {
        r3 = r5.indexOf;
        r7 = Reflect.apply(r3, r5, [r4]);
      }
      if (!(r7 < r0)) {
        r3 = {hit: false, text: null};
        r5 = r2.slice;
        r5 = Reflect.apply(r5, r2, [r0, r7]);
        r3.text = r5;
        r5 = [];
        r5[0] = r3;
        r3 = {hit: true, text: null};
        r8 = r2.slice;
        r6 = r4.length;
        r6 = r7 + r6;
        r6 = Reflect.apply(r8, r2, [r7, r6]);
        r3.text = r6;
        r5[1] = r3;
        r3 = {hit: false, text: null};
        r6 = r2.slice;
        r4 = r4.length;
        r4 = r7 + r4;
        r4 = Reflect.apply(r6, r2, [r4]);
        r3.text = r4;
        r5[2] = r3;
        r4 = r5.filter;
        r1 = void 0;
        r3 = make26489(r1);
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      r3 = {hit: false, text: null};
      r3.text = r2;
      r2 = [];
      r2[0] = r3;
      return r2;
    }, env);
  }

  // F16045 · timeOf
  function make16045(env) {
    return H.capture(function timeOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r2 = r1.visitedAt;
      r4 = 0;
      if (!(!(typeof r2 === "number"))) {
        r2 = globalThis;
        r5 = H.globalValue("Number");
        r3 = r5.isFinite;
        r2 = r1.visitedAt;
        r2 = Reflect.apply(r3, r5, [r2]);
        r4 = 0;
        if (r2) {
          r4 = r1.visitedAt;
        }
      }
      r2 = r1.addedAt;
      r3 = 0;
      if (!(!(typeof r2 === "number"))) {
        r2 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isFinite;
        r2 = r1.addedAt;
        r2 = Reflect.apply(r5, r6, [r2]);
        r3 = 0;
        if (r2) {
          r3 = r1.addedAt;
        }
      }
      r1 = globalThis;
      r2 = H.globalValue("Math");
      r1 = r2.max;
      r1 = Reflect.apply(r1, r2, [r4, r3]);
      return r1;
    }, env);
  }

  // F16046 · suggestionsFor
  function make16046(env) {
    return H.capture(function suggestionsFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arguments[1];
              r0 = void 0;
              if (!(r1 === r0)) { block = 13; continue; }
              r1 = [];
            case 13:
              handler = -1;
              r6 = arguments[2];
              if (!(r6 === r0)) { block = 24; continue; }
              r6 = [];
            case 24:
              handler = -1;
              r16 = env;
              r22 = arguments[3];
              if (!(r22 === r0)) { block = 38; continue; }
              r22 = r16[0];
            case 38:
              handler = -1;
              r3 = arg1;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r2 = r3.trim;
              r3 = Reflect.apply(r2, r3, []);
              r2 = r3.toLowerCase;
              r7 = Reflect.apply(r2, r3, []);
              r2 = r7.length;
              r4 = 0;
              if (r2 === r4) { block = 706; continue; }
              r2 = globalThis;
              r17 = H.globalValue("Math");
              r5 = r17.max;
              r20 = H.globalValue("Math");
              r19 = r20.min;
              r18 = r16[0];
              r21 = H.globalValue("Math");
              r3 = r21.floor;
              r3 = Reflect.apply(r3, r21, [r22]);
              r3 = Reflect.apply(r19, r20, [r18, r3]);
              r3 = Reflect.apply(r5, r17, [r4, r3]);
              if (r3 === r4) { block = 700; continue; }
              r2 = H.globalValue("Map");
              r5 = void 0;
              r27 = r5;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r5;
              r5 = {entries: null, kind: "history"};
              r5.entries = r1;
              r1 = [];
              r1[0] = r5;
              r5 = {entries: null, kind: "url"};
              r5.entries = r6;
              r1[1] = r5;
              r6 = r1;
              r5 = H.begin(r6);
              r1 = "search";
            case 223:
              handler = -1;
              r17 = r6;
              step = H.next(r5); if (step) { r17 = step.value; } else { r5 = r17 = void 0; };
              r18 = r5;
              if (r18 === r0) { block = 635; continue; }
              handler = 628;
              r15 = r17;
              r19 = r17.entries;
              r17 = r19;
              r18 = H.begin(r17);
            case 254:
              handler = 628;
              r19 = r17;
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r20 = r18;
              if (r20 === r0) { block = 623; continue; }
              handler = 616;
              r14 = r19;
              r20 = r19.url;
              r19 = r20.trim;
              r19 = Reflect.apply(r19, r20, []);
              r13 = r19;
              r19 = r19.length;
              if (r19 === r4) { block = 611; continue; }
              r19 = r14;
              r20 = r19.title;
              r19 = r20.trim;
              r19 = Reflect.apply(r19, r20, []);
              if (r19) { block = 326; continue; }
              r19 = r13;
            case 326:
              handler = 616;
              r12 = r19;
              r20 = r13;
              r19 = r20.toLowerCase;
              r20 = Reflect.apply(r19, r20, []);
              r11 = r20;
              r19 = r20.includes;
              r19 = Reflect.apply(r19, r20, [r7]);
              if (r19) { block = 384; continue; }
              r20 = r12;
              r19 = r20.toLowerCase;
              r20 = Reflect.apply(r19, r20, []);
              r19 = r20.includes;
              r19 = Reflect.apply(r19, r20, [r7]);
              if (r19) { block = 384; continue; }
              block = 254; continue;
            case 384:
              handler = 616;
              r20 = r11;
              r19 = r20.startsWith;
              r19 = Reflect.apply(r19, r20, [r7]);
              if (r19) { block = 422; continue; }
              r21 = r12;
              r20 = r21.toLowerCase;
              r21 = Reflect.apply(r20, r21, []);
              r20 = r21.startsWith;
              r19 = Reflect.apply(r20, r21, [r7]);
            case 422:
              handler = 616;
              r10 = r19;
              r20 = r16[1];
              r19 = r14;
              r9 = Reflect.apply(r20, r0, [r19]);
              r20 = r2.get;
              r19 = r13;
              r19 = Reflect.apply(r20, r2, [r19]);
              r8 = r19;
              if (!r19) { block = 507; continue; }
              r19 = r8;
              r20 = r19.at;
              r19 = r9;
              if (r20 > r19) { block = 606; continue; }
              r19 = r8;
              r20 = r19.at;
              r19 = r9;
              if (!(r20 === r19)) { block = 507; continue; }
              r19 = r8;
              r19 = r19.prefix;
              if (!r19) { block = 507; continue; }
              r19 = r10;
              if (!r19) { block = 606; continue; }
            case 507:
              handler = 616;
              r21 = new RegExp("[?&]q=|\\/search\\?", "i");
              r20 = r21.test;
              r19 = r13;
              r19 = Reflect.apply(r20, r21, [r19]);
              r22 = r1;
              if (r19) { block = 548; continue; }
              r19 = r15;
              r22 = r19.kind;
            case 548:
              handler = 616;
              r21 = r2.set;
              r20 = r13;
              r19 = {title: null, url: null, at: null, prefix: null, kind: null};
              r23 = r12;
              r19.title = r23;
              r19.url = r20;
              r23 = r9;
              r19.at = r23;
              r23 = r10;
              r19.prefix = r23;
              r19.kind = r22;
              r19 = Reflect.apply(r21, r2, [r20, r19]);
              block = 254; continue;
            case 606:
              handler = 616;
              block = 254; continue;
            case 611:
              handler = 616;
              block = 254; continue;
            case 616:
              handler = 628;
              r17 = caught;
              H.close(r18, true);
              throw r17;
            case 623:
              handler = 628;
              block = 223; continue;
            case 628:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 635:
              handler = -1;
              r1 = r2.values;
              r25 = Reflect.apply(r1, r2, []);
              r5 = [];
              r26 = r5;
              r24 = 0;
              r1 = H.append(r26, r25, r24);
              r2 = r5.sort;
              r1 = make26490(r0);
              r2 = Reflect.apply(r2, r5, [r1]);
              r1 = r2.slice;
              r2 = Reflect.apply(r1, r2, [r4, r3]);
              r1 = r2.map;
              r0 = make26491(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 700:
              handler = -1;
              r0 = [];
              return r0;
            case 706:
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

  // F26489
  function make26489(env) {
    return H.capture(function fn26489(arg1) {
      const get_text = arg1.text;
      const get_length = get_text.length;
      return get_length > 0;
    }, env);
  }

  // F26490
  function make26490(env) {
    return H.capture(function fn26490(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = arg2;
      r5 = r2.prefix;
      r4 = r3.prefix;
      if (!(!(r5 === r4))) {
        r5 = r2.at;
        r4 = r3.at;
        if (!(!(r5 === r4))) {
          r6 = r2.url;
          r5 = r6.localeCompare;
          r4 = r3.url;
          r4 = Reflect.apply(r5, r6, [r4]);
          return r4;
        }
        r4 = r3.at;
        r3 = r2.at;
        r3 = r4 - r3;
        return r3;
      }
      r2 = r2.prefix;
      r0 = 1;
      if (r2) {
        r0 = -1;
      }
      return r0;
    }, env);
  }

  // F26491
  function make26491(env) {
    return H.capture(function fn26491(arg1) {
      const get_title = arg1.title;
      const get_url = arg1.url;
      const get_kind = arg1.kind;
      const value = {title: null, url: null, kind: null};
      value.title = get_title;
      value.url = get_url;
      value.kind = get_kind;
      return value;
    }, env);
  }

  return make2280(void 0);
};

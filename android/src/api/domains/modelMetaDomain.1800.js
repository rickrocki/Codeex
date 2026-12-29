// Metro 1800 · modelMetaDomain
module.exports = function(H) {
  // F1801
  function make1801(env) {
    return H.capture(function module1800(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make12562(void 0);
      scope[4] = make12563(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.modelMetaDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {modelMeta: null, applyModelMeta: null};
      value5.modelMeta = make12564(scope);
      value5.applyModelMeta = make12565(scope);
      exports.modelMetaDomain = value5;
      return void 0;
    }, env);
  }

  // F12562 · normalizeRow
  function make12562(env) {
    return H.capture(function normalizeRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 359; continue; }
            if (!(typeof r4 === "object")) { block = 359; continue; }
            r3 = {};
            r2 = r4.n;
            if (!(typeof r2 === "string")) { block = 72; continue; }
            r5 = r4.n;
            r2 = r5.trim;
            r2 = Reflect.apply(r2, r5, []);
            if (!r2) { block = 72; continue; }
            r5 = r4.n;
            r2 = r5.trim;
            r2 = Reflect.apply(r2, r5, []);
            r3.n = r2;
          case 72:
            r2 = r4.c;
            if (!(typeof r2 === "number")) { block = 150; continue; }
            r2 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r5 = r4.c;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!r5) { block = 150; continue; }
            r5 = r4.c;
            r0 = 0;
            if (!(r5 > r0)) { block = 150; continue; }
            r6 = H.globalValue("Math");
            r5 = r6.trunc;
            r2 = r4.c;
            r2 = Reflect.apply(r5, r6, [r2]);
            r3.c = r2;
          case 150:
            r2 = r4.m;
            if (!(typeof r2 === "number")) { block = 232; continue; }
            r2 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r5 = r4.m;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!r5) { block = 232; continue; }
            r5 = r4.m;
            r0 = 0;
            if (!(r5 > r0)) { block = 232; continue; }
            r6 = H.globalValue("Math");
            r5 = r6.trunc;
            r2 = r4.m;
            r2 = Reflect.apply(r5, r6, [r2]);
            r3.m = r2;
          case 232:
            r2 = r4.i;
            r0 = 1;
            if (r2 === r0) { block = 257; continue; }
            r2 = r4.i;
            r0 = 0;
            if (!(r2 === r0)) { block = 269; continue; }
          case 257:
            r2 = r4.i;
            r3.i = r2;
          case 269:
            r2 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r4.r;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (!r5) { block = 325; continue; }
            r6 = r4.r;
            r5 = r6.filter;
            r1 = void 0;
            r4 = make23790(r1);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3.r = r4;
          case 325:
            r4 = H.globalValue("Object");
            r2 = r4.keys;
            r2 = Reflect.apply(r2, r4, [r3]);
            r4 = r2.length;
            r0 = 0;
            r2 = null;
            if (r4 === r0) { block = 357; continue; }
            r2 = r3;
          case 357:
            return r2;
          case 359:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F12563 · normalizeCapability
  function make12563(env) {
    return H.capture(function normalizeCapability(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      if (r4) {
        if (!(!(typeof r4 === "object"))) {
          r3 = {};
          r2 = r4.protocol;
          if (!(!(typeof r2 === "string"))) {
            r2 = r4.protocol;
            if (r2) {
              r2 = r4.protocol;
              r3.protocol = r2;
            }
          }
          r2 = r4.contextWindow;
          if (!(!(typeof r2 === "number"))) {
            r2 = r4.contextWindow;
            r0 = 0;
            if (!(!(r2 > r0))) {
              r2 = globalThis;
              r6 = H.globalValue("Math");
              r5 = r6.trunc;
              r2 = r4.contextWindow;
              r2 = Reflect.apply(r5, r6, [r2]);
              r3.contextWindow = r2;
            }
          }
          r2 = r4.maxTokens;
          if (!(!(typeof r2 === "number"))) {
            r2 = r4.maxTokens;
            r0 = 0;
            if (!(!(r2 > r0))) {
              r2 = globalThis;
              r6 = H.globalValue("Math");
              r5 = r6.trunc;
              r2 = r4.maxTokens;
              r2 = Reflect.apply(r5, r6, [r2]);
              r3.maxTokens = r2;
            }
          }
          r2 = r4.vision;
          if (!(!(typeof r2 === "boolean"))) {
            r2 = r4.vision;
            r3.vision = r2;
          }
          r2 = globalThis;
          r7 = H.globalValue("Array");
          r6 = r7.isArray;
          r5 = r4.reasoning;
          r5 = Reflect.apply(r6, r7, [r5]);
          if (r5) {
            r6 = r4.reasoning;
            r5 = r6.filter;
            r1 = void 0;
            r4 = make23791(r1);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3.reasoning = r4;
          }
          r4 = H.globalValue("Object");
          r2 = r4.keys;
          r2 = Reflect.apply(r2, r4, [r3]);
          r4 = r2.length;
          r0 = 0;
          r2 = null;
          if (!(r4 === r0)) {
            r2 = r3;
          }
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F12564 · modelMeta
  function make12564(env) {
    return H.capture(function modelMeta(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23792(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12565 · applyModelMeta
  function make12565(env) {
    return H.capture(function applyModelMeta(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23793(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23790
  function make23790(env) {
    return H.capture(function fn23790(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F23791
  function make23791(env) {
    return H.capture(function fn23791(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F23792
  function make23792(env) {
    return H.capture(function fn23792() {
      const scope = H.scope(env);
      scope[14] = 0;
      scope[15] = 0;
      scope[13] = 0;
      return H.generator(make32363(scope));
    }, env);
  }

  // F23793
  function make23793(env) {
    return H.capture(function fn23793() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32364(scope));
    }, env);
  }

  // F32363 · ?anon_0_
  function make32363(env) {
    return H.capture(function fn32363() {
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
              r0 = r1[15];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1824; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r15 = 4;
              r14 = 5;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = "";
              r9 = "?q=";
              r8 = env.p;
              if (r16 === r7) { block = 1790; continue; }
            case 67:
              handler = 1729;
              r2 = r4;
              r1[15] = r4;
              r16 = r1[14];
              if (r13 === r16) { block = 1403; continue; }
              if (r5 === r16) { block = 1310; continue; }
              if (r4 === r16) { block = 164; continue; }
              if (r7 === r16) { block = 144; continue; }
              if (r15 === r16) { block = 124; continue; }
              r16 = r1[12];
              r6 = r16;
              r1[13] = r13;
              r17 = r1[6];
              H.close(r17, true);
              throw r16;
            case 124:
              handler = 1729;
              r16 = r1[12];
              r6 = r16;
              r1[13] = r13;
              r17 = r1[4];
              H.close(r17, true);
              throw r16;
            case 144:
              handler = 1729;
              r16 = r1[12];
              r6 = r16;
              r1[13] = r13;
              r17 = r1[0];
              H.close(r17, true);
              throw r16;
            case 164:
              handler = 1729;
              if (r3 === r5) { block = 1301; continue; }
              if (r3 === r4) { block = 1282; continue; }
              r16 = r1[10];
              r16[1] = r0;
              r17 = {};
              r16[2] = r17;
              r17 = r16[1];
              if (!r17) { block = 493; continue; }
              r16 = r16[1];
              r16 = r16.overrides;
              if (!r16) { block = 493; continue; }
              r16 = r1[10];
              r16 = r16[1];
              r16 = r16.overrides;
              if (!(typeof r16 === "object")) { block = 493; continue; }
              r16 = r1[10];
              r18 = H.globalValue("Object");
              r17 = r18.entries;
              r16 = r16[1];
              r16 = r16.overrides;
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[1] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[1] = r17;
              r1[0] = r16;
            case 288:
              handler = 1729;
              r17 = r1[1];
              r16 = r1[0];
              step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
              r1[0] = r16;
              if (r16 === r12) { block = 493; continue; }
              r1[13] = r5;
              r1[2] = r17;
              r16 = r17;
              r18 = H.begin(r16);
              r1[2] = r16;
              r1[3] = r12;
              r17 = r18;
              step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
              r20 = r17;
              r17 = r20 === r12;
              if (r17) { block = 354; continue; }
              r1[3] = r16;
            case 354:
              handler = 1729;
              r18 = r1[10];
              r16 = r1[3];
              r18[3] = r16;
              r1[3] = r12;
              r16 = r20;
              if (r17) { block = 410; continue; }
              r19 = r1[2];
              r18 = r20;
              step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
              r19 = r18 === r12;
              r17 = r19;
              r16 = r18;
              if (r19) { block = 410; continue; }
              r1[3] = r20;
              r17 = r19;
              r16 = r18;
            case 410:
              handler = 1729;
              r19 = r1[10];
              r18 = r1[3];
              r19[4] = r18;
              if (r17) { block = 428; continue; }
              H.close(r16, false);
            case 428:
              handler = 1729;
              r16 = r1[10];
              r17 = r1[11];
              r17 = r17.p;
              r18 = r17[4];
              r17 = r16[4];
              r17 = Reflect.apply(r18, r12, [r17]);
              r16[5] = r17;
              r16 = r16[5];
              if (!r16) { block = 484; continue; }
              r16 = r1[10];
              r18 = r16[2];
              r17 = r16[3];
              r16 = r16[5];
              r18[r17] = r16;
            case 484:
              handler = 1729;
              r1[13] = r13;
              block = 288; continue;
            case 493:
              handler = 1729;
              r16 = r1[10];
              r18 = r16[1];
              r17 = r10;
              if (!r18) { block = 542; continue; }
              r16 = r16[1];
              r16 = r16.revision;
              r17 = r10;
              if (!(typeof r16 === "string")) { block = 542; continue; }
              r16 = r1[10];
              r16 = r16[1];
              r17 = r16.revision;
            case 542:
              handler = 1729;
              r16 = r1[10];
              r16[6] = r17;
              r17 = r16[1];
              if (!r17) { block = 570; continue; }
              r16 = r16[1];
              r16 = r16.items;
              if (!(r16 === r12)) { block = 574; continue; }
            case 570:
              handler = 1729;
              r17 = {};
              block = 587; continue;
            case 574:
              handler = 1729;
              r16 = r1[10];
              r16 = r16[1];
              r17 = r16.items;
            case 587:
              handler = 1729;
              r16 = r1[10];
              r16[7] = r17;
              r18 = H.globalValue("Array");
              r17 = r18.isArray;
              r16 = r16[7];
              r17 = Reflect.apply(r17, r18, [r16]);
              r16 = r1[10];
              if (r17) { block = 1064; continue; }
              r17 = {};
              r16[11] = r17;
              r17 = r16[7];
              if (!r17) { block = 896; continue; }
              r17 = r16[7];
              if (!(typeof r17 === "object")) { block = 896; continue; }
              r19 = H.globalValue("Object");
              r18 = r19.entries;
              r17 = r16[7];
              r17 = Reflect.apply(r18, r19, [r17]);
              r1[7] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[7] = r18;
              r1[6] = r17;
            case 691:
              handler = 1729;
              r18 = r1[7];
              r17 = r1[6];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[6] = r17;
              if (r17 === r12) { block = 896; continue; }
              r1[13] = r7;
              r1[8] = r18;
              r17 = r18;
              r19 = H.begin(r17);
              r1[8] = r17;
              r1[9] = r12;
              r18 = r19;
              step = H.next(r18); if (step) { r17 = step.value; } else { r18 = r17 = void 0; };
              r21 = r18;
              r18 = r21 === r12;
              if (r18) { block = 757; continue; }
              r1[9] = r17;
            case 757:
              handler = 1729;
              r19 = r1[10];
              r17 = r1[9];
              r19[12] = r17;
              r1[9] = r12;
              r17 = r21;
              if (r18) { block = 813; continue; }
              r20 = r1[8];
              r19 = r21;
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r20 = r19 === r12;
              r18 = r20;
              r17 = r19;
              if (r20) { block = 813; continue; }
              r1[9] = r21;
              r18 = r20;
              r17 = r19;
            case 813:
              handler = 1729;
              r20 = r1[10];
              r19 = r1[9];
              r20[13] = r19;
              if (r18) { block = 831; continue; }
              H.close(r17, false);
            case 831:
              handler = 1729;
              r17 = r1[10];
              r18 = r1[11];
              r18 = r18.p;
              r19 = r18[3];
              r18 = r17[13];
              r18 = Reflect.apply(r19, r12, [r18]);
              r17[14] = r18;
              r17 = r17[14];
              if (!r17) { block = 887; continue; }
              r17 = r1[10];
              r19 = r17[11];
              r18 = r17[12];
              r17 = r17[14];
              r19[r18] = r17;
            case 887:
              handler = 1729;
              r1[13] = r13;
              block = 691; continue;
            case 896:
              handler = 1729;
              r17 = r1[10];
              r20 = H.globalValue("Boolean");
              r19 = r17[1];
              if (!r19) { block = 926; continue; }
              r17 = r1[10];
              r17 = r17[1];
              r19 = r17.ok;
            case 926:
              handler = 1729;
              r18 = {ok: null, revision: null};
              r17 = r1[10];
              r19 = Reflect.apply(r20, r12, [r19]);
              r18.ok = r19;
              r19 = r17[6];
              r18.revision = r19;
              r17 = r17[1];
              if (!r17) { block = 981; continue; }
              r17 = r1[10];
              r17 = r17[1];
              r17 = r17.total;
              if (typeof r17 === "number") { block = 985; continue; }
            case 981:
              handler = 1729;
              r19 = {};
              block = 1011; continue;
            case 985:
              handler = 1729;
              r20 = r1[10];
              r17 = {total: null};
              r20 = r20[1];
              r20 = r20.total;
              r17.total = r20;
              r19 = r17;
            case 1011:
              handler = 1729;
              r17 = r1[10];
              r26 = r18;
              r25 = r19;
              r19 = H.spread(r26, r25);
              r19 = r17[11];
              H.own(r18, "items", r19);
              r17 = r17[2];
              H.own(r18, "overrides", r17);
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r18;
              return r17;
            case 1064:
              handler = 1729;
              r17 = [];
              r16[8] = r17;
              r16 = r16[7];
              r1[5] = r16;
              r17 = r16;
              r16 = H.begin(r17);
              r1[5] = r17;
              r1[4] = r16;
            case 1094:
              handler = 1729;
              r17 = r1[5];
              r16 = r1[4];
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r1[4] = r16;
              if (r16 === r12) { block = 1186; continue; }
              r16 = r1[10];
              r17 = r1[11];
              r1[13] = r4;
              r16[9] = r18;
              r17 = r17.p;
              r18 = r17[3];
              r17 = r16[9];
              r17 = Reflect.apply(r18, r12, [r17]);
              r16[10] = r17;
              r16 = r16[10];
              if (!r16) { block = 1180; continue; }
              r16 = r1[10];
              r18 = r16[8];
              r17 = r18.push;
              r16 = r16[10];
              r16 = Reflect.apply(r17, r18, [r16]);
            case 1180:
              handler = 1729;
              r1[13] = r13;
              block = 1094; continue;
            case 1186:
              handler = 1729;
              r16 = r1[10];
              r19 = H.globalValue("Boolean");
              r18 = r16[1];
              if (!r18) { block = 1216; continue; }
              r16 = r1[10];
              r16 = r16[1];
              r18 = r16.ok;
            case 1216:
              handler = 1729;
              r17 = {ok: null, revision: null, items: null, overrides: null};
              r16 = r1[10];
              r18 = Reflect.apply(r19, r12, [r18]);
              r17.ok = r18;
              r18 = r16[6];
              r17.revision = r18;
              r18 = r16[8];
              r17.items = r18;
              r16 = r16[2];
              r17.overrides = r16;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 1282:
              handler = 1729;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1301:
              handler = 1729;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1310:
              handler = 1729;
              if (r3 === r5) { block = 1394; continue; }
              if (r3 === r4) { block = 1375; continue; }
              r16 = r1[10];
              r17 = r1[11];
              r16[0] = r0;
              r18 = r17[1];
              r17 = r18.unwrap;
              r16 = r16[0];
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[14] = r4;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1375:
              handler = 1729;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1394:
              handler = 1729;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1403:
              handler = 1729;
              if (r3 === r5) { block = 1720; continue; }
              if (r3 === r4) { block = 1701; continue; }
              r1[11] = r8;
              r16 = H.scope(null);
              r1[10] = r16;
              r16[0] = r12;
              r16[1] = r12;
              r16[2] = r12;
              r16[3] = r12;
              r16[4] = r12;
              r16[5] = r12;
              r16[6] = r12;
              r16[7] = r12;
              r16[8] = r12;
              r16[9] = r12;
              r16[10] = r12;
              r16[11] = r12;
              r16[12] = r12;
              r16[13] = r12;
              r16[14] = r12;
              r18 = r8[0];
              r23 = r10;
              if (!(typeof r18 === "string")) { block = 1558; continue; }
              r16 = r18.trim;
              r16 = Reflect.apply(r16, r18, []);
              r23 = r10;
              if (r16 === r23) { block = 1558; continue; }
              r17 = H.globalValue("encodeURIComponent");
              r16 = r18.trim;
              r16 = Reflect.apply(r16, r18, []);
              r17 = Reflect.apply(r17, r12, [r16]);
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r23 = Reflect.apply(r16, r9, [r17]);
            case 1558:
              handler = 1729;
              r19 = r8[1];
              r18 = r19.request;
              r20 = r8[1];
              r17 = r20.base;
              r16 = r8.p;
              r21 = r16[0];
              r16 = r16[1];
              r22 = r16[2];
              r22 = Reflect.apply(r21, r12, [r22]);
              r22 = r22.API_BASE;
              r16 = r16[2];
              r16 = Reflect.apply(r21, r12, [r16]);
              r16 = r16.PATH;
              r21 = r16.modelMeta;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r16 = Reflect.apply(r16, r10, [r22, r21, r23]);
              r17 = Reflect.apply(r17, r20, [r16]);
              r16 = {headers: null};
              r21 = r8[1];
              r20 = r21.headers;
              r20 = Reflect.apply(r20, r21, []);
              r16.headers = r20;
              r17 = Reflect.apply(r18, r19, [r17, r16]);
              r1[14] = r5;
              r2 = r5;
              r1[15] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1701:
              handler = 1729;
              r2 = r7;
              r1[15] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1720:
              handler = 1729;
              r2 = r7;
              r1[15] = r7;
              throw r0;
            case 1729:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[12] = r16;
              r16 = r1[13];
              if (r13 === r16) { block = 1781; continue; }
              if (r5 === r16) { block = 1772; continue; }
              if (r4 === r16) { block = 1763; continue; }
              r1[14] = r14;
              block = 67; continue;
            case 1763:
              handler = -1;
              r1[14] = r15;
              block = 67; continue;
            case 1772:
              handler = -1;
              r1[14] = r7;
              block = 67; continue;
            case 1781:
              handler = -1;
              r2 = r7;
              r1[15] = r7;
              throw r6;
            case 1790:
              handler = -1;
              if (r3 === r5) { block = 1822; continue; }
              if (r3 === r4) { block = 1810; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1810:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1822:
              handler = -1;
              throw r0;
            case 1824:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[15] = r0;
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

  // F32364 · ?anon_0_
  function make32364(env) {
    return H.capture(function fn32364() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 509; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 472; continue; }
              handler = 461;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 461;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 461;
              r5 = 1;
              if (r3 === r5) { block = 452; continue; }
              if (r3 === r4) { block = 433; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r14 = void 0;
              r7[0] = r14;
              r10 = r11[1];
              r9 = r10.request;
              r13 = r11[1];
              r8 = r13.base;
              r7 = r11.p;
              r12 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r12, r14, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r12, r14, [r7]);
              r7 = r7.PATH;
              r15 = r7.modelMetaApply;
              r12 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r14, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r11[1];
              r14 = r15.headers;
              r13 = true;
              r13 = Reflect.apply(r14, r15, [r13]);
              r7.headers = r13;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = r11[0];
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 433:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 452:
              handler = 461;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 461:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 472:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 507; continue; }
              if (r3 === r4) { block = 495; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 495:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 507:
              handler = -1;
              throw r0;
            case 509:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1801(void 0);
};

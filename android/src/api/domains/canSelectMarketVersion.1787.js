// Metro 1787 · canSelectMarketVersion
module.exports = function(H) {
  // F1788
  function make1788(env) {
    return H.capture(function module1787(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make12409(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canSelectMarketVersion = make12401(void 0);
      exports.incompatibilityText = make12402(scope);
      exports.marketUpdateInput = make12404(scope);
      exports.marketUpdateProgressText = make12407(scope);
      exports.marketVersionNote = make12405(scope);
      exports.marketVersionsProblem = make12406(scope);
      exports.normalizeMarketVersions = make12400(scope);
      exports.pinnedGitSpec = make12403(void 0);
      exports.pollMarketUpdate = make12408(scope);
      exports.sourceUpdateText = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const fn_sourceUpdateText = make12410(scope);
      scope[3] = fn_sourceUpdateText;
      exports.sourceUpdateText = fn_sourceUpdateText;
      scope[4] = make12411(void 0);
      return void 0;
    }, env);
  }

  // F12400 · normalizeMarketVersions
  function make12400(env) {
    return H.capture(function normalizeMarketVersions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r1 = arg1;
              r4 = void 0;
              r12 = void 0;
              r11 = void 0;
              r8 = void 0;
              r10 = void 0;
              if (!r1) { block = 27; continue; }
              if (typeof r1 === "object") { block = 29; continue; }
            case 27:
              handler = -1;
              r1 = {};
            case 29:
              handler = -1;
              r5 = [];
              r6 = globalThis;
              r7 = H.globalValue("Array");
              r2 = r7.isArray;
              r0 = r1.versions;
              r0 = Reflect.apply(r2, r7, [r0]);
              if (r0) { block = 66; continue; }
              r0 = [];
              block = 72; continue;
            case 66:
              handler = -1;
              r0 = r1.versions;
            case 72:
              handler = -1;
              r7 = r0;
              r2 = H.begin(r7);
              r0 = true;
            case 80:
              handler = -1;
              r13 = r7;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r4) { block = 359; continue; }
              handler = 352;
              r12 = r13;
              if (!r13) { block = 347; continue; }
              r13 = r12;
              if (!(typeof r13 === "object")) { block = 347; continue; }
              r13 = r12;
              r11 = r13;
              r14 = r9[4];
              r3 = r14;
              r13 = r13.version;
              r13 = Reflect.apply(r14, r4, [r13]);
              r8 = r13;
              if (r13) { block = 148; continue; }
              block = 80; continue;
            case 148:
              handler = 352;
              r14 = r5.push;
              r13 = {version: null, publishedAt: null, tags: null, prerelease: null, bundle: null, deprecated: null, incompatible: null};
              r15 = r8;
              r13.version = r15;
              r17 = r3;
              r15 = r11;
              r16 = r15.publishedAt;
              r16 = Reflect.apply(r17, r4, [r16]);
              r13.publishedAt = r16;
              r17 = H.globalValue("Array");
              r16 = r17.isArray;
              r15 = r15.tags;
              r15 = Reflect.apply(r16, r17, [r15]);
              if (r15) { block = 222; continue; }
              r15 = [];
              block = 246; continue;
            case 222:
              handler = 352;
              r16 = r11;
              r18 = r16.tags;
              r17 = r18.filter;
              r16 = make23704(r4);
              r15 = Reflect.apply(r17, r18, [r16]);
            case 246:
              handler = 352;
              r13.tags = r15;
              r15 = r11;
              r16 = r15.prerelease;
              r16 = r16 === r0;
              r13.prerelease = r16;
              r16 = r15.bundle;
              r16 = r16 === r0;
              r13.bundle = r16;
              r17 = r3;
              r16 = r15.deprecated;
              r16 = Reflect.apply(r17, r4, [r16]);
              r13.deprecated = r16;
              r17 = r9[0];
              r16 = r9[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r4, [r16]);
              r16 = r16.normalizeMarketIncompatibility;
              r15 = r15.incompatible;
              r15 = Reflect.apply(r16, r4, [r15]);
              r13.incompatible = r15;
              r13 = Reflect.apply(r14, r5, [r13]);
              block = 80; continue;
            case 347:
              handler = 352;
              block = 80; continue;
            case 352:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 359:
              handler = -1;
              r7 = [];
              r8 = H.globalValue("Array");
              r2 = r8.isArray;
              r0 = r1.attempts;
              r0 = Reflect.apply(r2, r8, [r0]);
              if (r0) { block = 394; continue; }
              r2 = [];
              block = 400; continue;
            case 394:
              handler = -1;
              r2 = r1.attempts;
            case 400:
              handler = -1;
              r0 = r2;
              r8 = H.begin(r0);
              r2 = "";
            case 410:
              handler = -1;
              r11 = r0;
              step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
              r12 = r8;
              if (r12 === r4) { block = 532; continue; }
              handler = 525;
              r10 = r11;
              if (!r11) { block = 523; continue; }
              r11 = r10;
              if (!(typeof r11 === "object")) { block = 523; continue; }
              r13 = r10;
              r12 = r7.push;
              r11 = {registry: null, problem: null, reason: null};
              r14 = r9[4];
              r3 = r14;
              r15 = r13.registry;
              r15 = Reflect.apply(r14, r4, [r15]);
              r11.registry = r15;
              r15 = r13.problem;
              r15 = Reflect.apply(r14, r4, [r15]);
              r11.problem = r15;
              r13 = r13.reason;
              r13 = Reflect.apply(r14, r4, [r13]);
              if (r13) { block = 512; continue; }
              r13 = r2;
            case 512:
              handler = 525;
              r11.reason = r13;
              r11 = Reflect.apply(r12, r7, [r11]);
              block = 410; continue;
            case 523:
              handler = 525;
              block = 410; continue;
            case 525:
              handler = -1;
              r0 = caught;
              H.close(r8, true);
              throw r0;
            case 532:
              handler = -1;
              r0 = r1.status;
              r10 = "refused";
              r8 = "listed";
              if (!(r0 === r8)) { block = 554; continue; }
              r10 = r8;
            case 554:
              handler = -1;
              r0 = {status: null, installed: null, registry: null, attempts: null, versions: null, omitted: null, problem: null, reason: null};
              r0.status = r10;
              r10 = r9[4];
              r3 = r10;
              r9 = r1.installed;
              r9 = Reflect.apply(r10, r4, [r9]);
              r0.installed = r9;
              r9 = r1.registry;
              r9 = Reflect.apply(r10, r4, [r9]);
              r0.registry = r9;
              r0.attempts = r7;
              r7 = r1.status;
              if (r7 === r8) { block = 618; continue; }
              r5 = [];
            case 618:
              handler = -1;
              r0.versions = r5;
              r8 = H.globalValue("Number");
              r7 = r8.isSafeInteger;
              r5 = r1.omitted;
              r7 = Reflect.apply(r7, r8, [r5]);
              r8 = 0;
              r5 = 0;
              if (!r7) { block = 695; continue; }
              r9 = H.globalValue("Number");
              r7 = r1.omitted;
              r7 = Reflect.apply(r9, r4, [r7]);
              r7 = r7 >= r8;
              r5 = 0;
              if (!r7) { block = 695; continue; }
              r7 = H.globalValue("Number");
              r6 = r1.omitted;
              r5 = Reflect.apply(r7, r4, [r6]);
            case 695:
              handler = -1;
              r0.omitted = r5;
              r5 = r1.problem;
              r5 = Reflect.apply(r3, r4, [r5]);
              r0.problem = r5;
              r1 = r1.reason;
              r1 = Reflect.apply(r3, r4, [r1]);
              if (r1) { block = 730; continue; }
              r1 = r2;
            case 730:
              handler = -1;
              r0.reason = r1;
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

  // F12401 · canSelectMarketVersion
  function make12401(env) {
    return H.capture(function canSelectMarketVersion(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.bundle;
      if (r1) {
        r2 = r2.incompatible;
        r0 = null;
        r1 = r2 === r0;
      }
      return r1;
    }, env);
  }

  // F12402 · incompatibilityText
  function make12402(env) {
    return H.capture(function incompatibilityText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env;
        r4 = r1[3];
      }
      r2 = arg1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.entries;
      r3 = r2.requirements;
      r6 = Reflect.apply(r5, r6, [r3]);
      r5 = r6.map;
      r3 = make23705(r0);
      r6 = Reflect.apply(r5, r6, [r3]);
      r5 = r6.join;
      r3 = " · ";
      r7 = Reflect.apply(r5, r6, [r3]);
      r3 = {runtime: null};
      r2 = r2.runtimeVersion;
      r3.runtime = r2;
      r2 = "pluginMarketUpdate.incompatible";
      r4 = Reflect.apply(r4, r0, [r2, r3]);
      r3 = "";
      r2 = r3;
      if (r7) {
        r5 = H.globalValue("HermesInternal");
        r6 = r5.concat;
        r5 = "\n";
        r2 = Reflect.apply(r6, r5, [r7]);
      }
      r1 = H.globalValue("HermesInternal");
      r1 = r1.concat;
      r1 = Reflect.apply(r1, r3, [r4, r2]);
      return r1;
    }, env);
  }

  // F12403 · pinnedGitSpec
  function make12403(env) {
    return H.capture(function pinnedGitSpec(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r0 = r1.trim;
      r3 = Reflect.apply(r0, r1, []);
      r1 = new RegExp("^(?:git\\+|git:|ssh:|https?:|github:|gitlab:|bitbucket:|git@)", "i");
      r0 = r1.test;
      r0 = Reflect.apply(r0, r1, [r3]);
      if (r0) {
        r2 = new RegExp("#(?:commit=)?[0-9a-f]{40}(?:&path:[^\\s]+)?$", "i");
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F12404 · marketUpdateInput
  function make12404(env) {
    return H.capture(function marketUpdateInput(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arguments[3];
            r0 = void 0;
            if (!(r2 === r0)) { block = 13; continue; }
            r2 = "";
          case 13:
            r3 = arguments[4];
            if (!(r3 === r0)) { block = 24; continue; }
            r3 = "";
          case 24:
            r1 = env;
            r4 = arg1;
            r5 = r1[0];
            r1 = r1[1];
            r1 = r1[5];
            r1 = Reflect.apply(r5, r0, [r1]);
            r1 = r1.canUpdate;
            r1 = Reflect.apply(r1, r0, [r4]);
            if (r1) { block = 65; continue; }
            r0 = null;
            return r0;
          case 65:
            r5 = r4.update;
            r1 = "git";
            if (r5 === r1) { block = 172; continue; }
            r5 = arg2;
            if (!r5) { block = 109; continue; }
            r1 = r5.bundle;
            if (!r1) { block = 106; continue; }
            r6 = r5.incompatible;
            r0 = null;
            r1 = r6 === r0;
          case 106:
            if (r1) { block = 113; continue; }
          case 109:
            r0 = null;
            return r0;
          case 113:
            r7 = arg3;
            r1 = {name: null, version: null};
            r6 = r4.name;
            r1.name = r6;
            r5 = r5.version;
            r1.version = r5;
            if (r7) { block = 147; continue; }
            r5 = {};
            block = 160; continue;
          case 147:
            r6 = {registry: null};
            r6.registry = r7;
            r5 = r6;
          case 160:
            r9 = r1;
            r8 = r5;
            r5 = H.spread(r9, r8);
            return r1;
          case 172:
            r1 = r2.trim;
            r2 = Reflect.apply(r1, r2, []);
            r5 = new RegExp("^\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?(?:\\+[0-9A-Za-z.-]+)?$", "");
            r1 = r5.test;
            r1 = Reflect.apply(r1, r5, [r2]);
            if (!r1) { block = 271; continue; }
            r1 = r3.trim;
            r7 = Reflect.apply(r1, r3, []);
            r5 = new RegExp("^(?:git\\+|git:|ssh:|https?:|github:|gitlab:|bitbucket:|git@)", "i");
            r1 = r5.test;
            r1 = Reflect.apply(r1, r5, [r7]);
            if (!r1) { block = 268; continue; }
            r6 = new RegExp("#(?:commit=)?[0-9a-f]{40}(?:&path:[^\\s]+)?$", "i");
            r5 = r6.test;
            r1 = Reflect.apply(r5, r6, [r7]);
          case 268:
            if (r1) { block = 275; continue; }
          case 271:
            r0 = null;
            return r0;
          case 275:
            r1 = {name: null, version: null, spec: null};
            r4 = r4.name;
            r1.name = r4;
            r1.version = r2;
            r2 = r3.trim;
            r2 = Reflect.apply(r2, r3, []);
            r1.spec = r2;
            return r1;
        }
      }
    }, env);
  }

  // F12405 · marketVersionNote
  function make12405(env) {
    return H.capture(function marketVersionNote(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = r2[3];
      }
      r4 = arg1;
      r3 = r4.tags;
      r1 = r3.join;
      r9 = " · ";
      r1 = Reflect.apply(r1, r3, [r9]);
      r3 = [];
      r3[0] = r1;
      r1 = r4.publishedAt;
      r3[1] = r1;
      r7 = r4.prerelease;
      r6 = "";
      r1 = r6;
      if (r7) {
        r7 = "pluginMarketUpdate.prerelease";
        r1 = Reflect.apply(r5, r0, [r7]);
      }
      r3[2] = r1;
      r7 = r4.bundle;
      r1 = r6;
      if (!(r7)) {
        r7 = "pluginMarketUpdate.notBundle";
        r1 = Reflect.apply(r5, r0, [r7]);
      }
      r3[3] = r1;
      r7 = r4.deprecated;
      r1 = r6;
      if (r7) {
        r8 = {reason: null};
        r7 = r4.deprecated;
        r8.reason = r7;
        r7 = "pluginMarketUpdate.deprecated";
        r1 = Reflect.apply(r5, r0, [r7, r8]);
      }
      r3[4] = r1;
      r7 = r4.incompatible;
      r1 = r6;
      if (r7) {
        r4 = r4.incompatible;
        r7 = r5;
        if (!(!(r7 === r0))) {
          r7 = r2[3];
        }
        r2 = globalThis;
        r10 = H.globalValue("Object");
        r8 = r10.entries;
        r5 = r4.requirements;
        r10 = Reflect.apply(r8, r10, [r5]);
        r8 = r10.map;
        r5 = make23705(r0);
        r8 = Reflect.apply(r8, r10, [r5]);
        r5 = r8.join;
        r9 = Reflect.apply(r5, r8, [r9]);
        r5 = {runtime: null};
        r4 = r4.runtimeVersion;
        r5.runtime = r4;
        r4 = "pluginMarketUpdate.incompatible";
        r5 = Reflect.apply(r7, r0, [r4, r5]);
        r4 = r6;
        if (r9) {
          r7 = H.globalValue("HermesInternal");
          r8 = r7.concat;
          r7 = "\n";
          r4 = Reflect.apply(r8, r7, [r9]);
        }
        r2 = H.globalValue("HermesInternal");
        r2 = r2.concat;
        r1 = Reflect.apply(r2, r6, [r5, r4]);
      }
      r3[5] = r1;
      r2 = r3.filter;
      r1 = globalThis;
      r1 = H.globalValue("Boolean");
      r3 = Reflect.apply(r2, r3, [r1]);
      r2 = r3.join;
      r1 = "\n";
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F12406 · marketVersionsProblem
  function make12406(env) {
    return H.capture(function marketVersionsProblem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r2 = env;
        r4 = r2[3];
      }
      r5 = arg1;
      r7 = r5.problem;
      if (!(r7)) {
        r7 = "unknown";
      }
      r2 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r3 = "pluginMarketUpdate.refused.";
      r3 = Reflect.apply(r6, r3, [r7]);
      r6 = Reflect.apply(r4, r1, [r3]);
      if (!(!(r6 === r3))) {
        r3 = "pluginMarketUpdate.refused.unknown";
        r6 = Reflect.apply(r4, r1, [r3]);
      }
      r7 = r5.attempts;
      r4 = r7.map;
      r3 = make23706(r1);
      r9 = Reflect.apply(r4, r7, [r3]);
      r4 = [];
      r4[0] = r6;
      r5 = r5.reason;
      r4[1] = r5;
      r8 = 2;
      r10 = r4;
      r0 = H.append(r10, r9, r8);
      r3 = r4.filter;
      r2 = H.globalValue("Boolean");
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.join;
      r2 = "\n";
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F12407 · marketUpdateProgressText
  function make12407(env) {
    return H.capture(function marketUpdateProgressText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r6 = arguments[1];
            r2 = void 0;
            if (!(r6 === r2)) { block = 16; continue; }
            r6 = r10[3];
          case 16:
            r7 = H.scope(env);
            r5 = arg1;
            r7[0] = r6;
            r8 = r5.state;
            r9 = "unknown";
            if (r8 === r9) { block = 585; continue; }
            r11 = r5.state;
            r8 = "done";
            if (!(r11 === r8)) { block = 97; continue; }
            r8 = r5.unknown;
            if (r8) { block = 585; continue; }
            r11 = r5.operation;
            r3 = null;
            r3 = r11 == r3;
            r8 = void 0;
            if (r3) { block = 90; continue; }
            r8 = r11.application;
          case 90:
            if (r8 === r9) { block = 585; continue; }
          case 97:
            r11 = r5.state;
            r8 = "running";
            if (r11 === r8) { block = 542; continue; }
            r8 = r5.operation;
            if (r8) { block = 157; continue; }
            r12 = r5.error;
            r3 = null;
            r3 = r12 == r3;
            r11 = void 0;
            if (r3) { block = 143; continue; }
            r11 = r12.message;
          case 143:
            if (r11) { block = 155; continue; }
            r12 = "pluginMarketUpdate.failed";
            r11 = Reflect.apply(r6, r2, [r12]);
          case 155:
            block = 189; continue;
          case 157:
            r12 = arguments[2];
            r13 = r10[0];
            r10 = r10[1];
            r10 = r10[5];
            r10 = Reflect.apply(r13, r2, [r10]);
            r10 = r10.operationText;
            r11 = Reflect.apply(r10, r2, [r8, r12]);
          case 189:
            r3 = null;
            r4 = r8 == r3;
            r10 = void 0;
            if (r4) { block = 221; continue; }
            r12 = r8.incompatible;
            r8 = r12.map;
            r7 = make23707(r7);
            r10 = Reflect.apply(r8, r12, [r7]);
          case 221:
            if (r10) { block = 228; continue; }
            r10 = [];
          case 228:
            r8 = r5.update;
            r4 = r8 == r3;
            r7 = void 0;
            if (r4) { block = 249; continue; }
            r7 = r8.restore;
          case 249:
            if (r7) { block = 307; continue; }
            r13 = [];
            r13[0] = r11;
            r14 = 1;
            r16 = r13;
            r15 = r10;
            r0 = H.append(r16, r15, r14);
            r12 = r13.filter;
            r8 = globalThis;
            r8 = H.globalValue("Boolean");
            r13 = Reflect.apply(r12, r13, [r8]);
            r12 = r13.join;
            r8 = "\n";
            r8 = Reflect.apply(r12, r13, [r8]);
            return r8;
          case 307:
            r12 = r7.application;
            r8 = "applied";
            if (r12 === r8) { block = 396; continue; }
            r12 = r7.application;
            r8 = "overridden";
            if (r12 === r8) { block = 396; continue; }
            r12 = r7.application;
            r8 = "restart-required";
            if (r12 === r8) { block = 385; continue; }
            r8 = r7.application;
            if (r8 === r9) { block = 374; continue; }
            r8 = "pluginMarketUpdate.restoreFailed";
            r8 = Reflect.apply(r6, r2, [r8]);
            block = 451; continue;
          case 374:
            r9 = "pluginMarketUpdate.restoreUnknown";
            r8 = Reflect.apply(r6, r2, [r9]);
            block = 451; continue;
          case 385:
            r9 = "pluginMarketUpdate.restoreRestart";
            r8 = Reflect.apply(r6, r2, [r9]);
            block = 451; continue;
          case 396:
            r12 = r5.update;
            r4 = r12 == r3;
            r9 = void 0;
            if (r4) { block = 416; continue; }
            r9 = r12.from;
          case 416:
            if (r9) { block = 424; continue; }
            r9 = r7.version;
          case 424:
            if (r9) { block = 431; continue; }
            r9 = "";
          case 431:
            r12 = {version: null};
            r12.version = r9;
            r9 = "pluginMarketUpdate.restored";
            r8 = Reflect.apply(r6, r2, [r9, r12]);
          case 451:
            r9 = [];
            r9[0] = r11;
            r1 = 1;
            r16 = r9;
            r15 = r10;
            r14 = r1;
            r0 = H.append(r16, r15, r14);
            H.own(r9, r0, r8, true);
            r8 = r7.error;
            r3 = r8 == r3;
            r7 = void 0;
            if (r3) { block = 499; continue; }
            r7 = r8.message;
          case 499:
            r0 = r0 + r1;
            H.own(r9, r0, r7, true);
            r8 = r9.filter;
            r7 = globalThis;
            r7 = H.globalValue("Boolean");
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.join;
            r7 = "\n";
            r7 = Reflect.apply(r8, r9, [r7]);
            return r7;
          case 542:
            r8 = r5.phase;
            if (r8) { block = 554; continue; }
            r8 = "checking";
          case 554:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "pluginMarketUpdate.phase.";
            r5 = Reflect.apply(r7, r5, [r8]);
            r5 = Reflect.apply(r6, r2, [r5]);
            return r5;
          case 585:
            r5 = "pluginMarketUpdate.unknown";
            r5 = Reflect.apply(r6, r2, [r5]);
            return r5;
        }
      }
    }, env);
  }

  // F12408 · pollMarketUpdate
  function make12408(env) {
    return H.capture(function pollMarketUpdate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F12409 · _pollMarketUpdate
  function make12409(env) {
    return H.capture(function _pollMarketUpdate() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23708(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F12410 · sourceUpdateText
  function make12410(env) {
    return H.capture(function sourceUpdateText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F12411 · text
  function make12411(env) {
    return H.capture(function text(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r1 = null;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r2 = Reflect.apply(r2, r3, []);
        r1 = null;
        if (r2) {
          r2 = r3.trim;
          r1 = Reflect.apply(r2, r3, []);
        }
      }
      return r1;
    }, env);
  }

  // F23704
  function make23704(env) {
    return H.capture(function fn23704(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F23705
  function make23705(env) {
    return H.capture(function fn23705(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r5;
      }
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r5 = r3;
        r2 = r5 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = ": ";
      r3 = "";
      r3 = Reflect.apply(r5, r3, [r7, r4, r6]);
      return r3;
    }, env);
  }

  // F23706
  function make23706(env) {
    return H.capture(function fn23706(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r0 = r1.registry;
      r2 = [];
      r2[0] = r0;
      r0 = r1.reason;
      if (!(r0)) {
        r0 = r1.problem;
      }
      r2[1] = r0;
      r1 = r2.filter;
      r0 = globalThis;
      r0 = H.globalValue("Boolean");
      r2 = Reflect.apply(r1, r2, [r0]);
      r1 = r2.join;
      r0 = ": ";
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F23707
  function make23707(env) {
    return H.capture(function fn23707(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r4 = r1[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r1 = env.p;
        r4 = r1[3];
      }
      r2 = arg1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.entries;
      r3 = r2.requirements;
      r6 = Reflect.apply(r5, r6, [r3]);
      r5 = r6.map;
      r3 = make23705(r0);
      r6 = Reflect.apply(r5, r6, [r3]);
      r5 = r6.join;
      r3 = " · ";
      r7 = Reflect.apply(r5, r6, [r3]);
      r3 = {runtime: null};
      r2 = r2.runtimeVersion;
      r3.runtime = r2;
      r2 = "pluginMarketUpdate.incompatible";
      r4 = Reflect.apply(r4, r0, [r2, r3]);
      r3 = "";
      r2 = r3;
      if (r7) {
        r5 = H.globalValue("HermesInternal");
        r6 = r5.concat;
        r5 = "\n";
        r2 = Reflect.apply(r6, r5, [r7]);
      }
      r1 = H.globalValue("HermesInternal");
      r1 = r1.concat;
      r1 = Reflect.apply(r1, r3, [r4, r2]);
      return r1;
    }, env);
  }

  // F23708
  function make23708(env) {
    return H.capture(function fn23708(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make32287(scope));
    }, env);
  }

  // F32287 · ?anon_0_
  function make32287(env) {
    return H.capture(function fn32287(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 709; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r11 = 0;
              r10 = void 0;
              r5 = 1;
              r9 = "running";
              r8 = 4;
              if (r6 === r7) { block = 675; continue; }
            case 53:
              handler = 647;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 470; continue; }
              if (r5 === r6) { block = 340; continue; }
              if (r4 === r6) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 108; continue; }
              r6 = r1[3];
              r6[5] = r0;
              r6[4] = r11;
              r1[5] = r11;
              block = 216; continue;
            case 108:
              handler = 647;
              r1[5] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 131:
              handler = 647;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 140:
              handler = 647;
              r12 = r1[3];
              r1[5] = r11;
              r13 = r12[2];
              r12 = r13.active;
              r12 = Reflect.apply(r12, r13, []);
              if (r12) { block = 180; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 180:
              handler = 647;
              r12 = r1[3];
              r13 = r12[4];
              r13 = H.inc(r13);
              r12[4] = r13;
              if (r13 < r8) { block = 311; continue; }
              r13 = {state: "unknown"};
              r12[5] = r13;
              r6 = r12;
            case 216:
              handler = 647;
              r12 = r6[2];
              r6 = r12.active;
              r6 = Reflect.apply(r6, r12, []);
              if (r6) { block = 248; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 248:
              handler = 647;
              r6 = r1[3];
              r14 = r6[2];
              r13 = r14.onProgress;
              r12 = r6[5];
              r12 = Reflect.apply(r13, r14, [r12]);
              r6 = r6[5];
              r6 = r6.state;
              if (r6 === r9) { block = 311; continue; }
              r6 = r1[3];
              r12 = r6[5];
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 311:
              handler = 647;
              r6 = r1[3];
              r12 = r6[2];
              r6 = r12.active;
              r6 = Reflect.apply(r6, r12, []);
              if (r6) { block = 580; continue; }
              block = 565; continue;
            case 340:
              handler = 647;
              if (r3 === r5) { block = 461; continue; }
              if (r3 === r4) { block = 442; continue; }
              r6 = r1[3];
              r12 = r6[2];
              r6 = r12.active;
              r6 = Reflect.apply(r6, r12, []);
              if (r6) { block = 384; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 384:
              handler = 647;
              r6 = r1[3];
              r6[5] = r10;
              r1[5] = r5;
              r13 = r6[0];
              r12 = r13.pluginMarketProgress;
              r6 = r6[1];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 442:
              handler = 647;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 461:
              handler = 647;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 470:
              handler = 647;
              if (r3 === r5) { block = 638; continue; }
              if (r3 === r4) { block = 619; continue; }
              r6 = H.scope(null);
              r1[3] = r6;
              r12 = r1[0];
              r6[0] = r12;
              r12 = r1[1];
              r6[1] = r12;
              r12 = r1[2];
              r6[2] = r12;
              r6[3] = r10;
              r6[4] = r10;
              r6[5] = r10;
              r13 = r12.wait;
              if (r13) { block = 544; continue; }
              r13 = make36810(r10);
            case 544:
              handler = 647;
              r6[3] = r13;
              r6[4] = r11;
              r6 = r12.active;
              r6 = Reflect.apply(r6, r12, []);
              if (r6) { block = 580; continue; }
            case 565:
              handler = 647;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 580:
              handler = 647;
              r6 = r1[3];
              r6 = r6[3];
              r12 = Reflect.apply(r6, r10, []);
              r1[4] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 619:
              handler = 647;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 638:
              handler = 647;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 647:
              handler = -1;
              r6 = caught;
              r12 = r1[5];
              if (r11 === r12) { block = 666; continue; }
              r1[4] = r4;
              block = 53; continue;
            case 666:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 675:
              handler = -1;
              if (r3 === r5) { block = 707; continue; }
              if (r3 === r4) { block = 695; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 695:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 707:
              handler = -1;
              throw r0;
            case 709:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36810
  function make36810(env) {
    return H.capture(function fn36810() {
      const global_Promise = H.globalValue("Promise");
      const value = make38347(void 0);
      const value2 = Reflect.construct(global_Promise, [value]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F38347
  function make38347(env) {
    return H.capture(function fn38347(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      return global_setTimeout(arg1, 1500);
    }, env);
  }

  return make1788(void 0);
};

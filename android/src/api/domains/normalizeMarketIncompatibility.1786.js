// Metro 1786 · normalizeMarketIncompatibility
module.exports = function(H) {
  // F1787
  function make1787(env) {
    return H.capture(function module1786(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make12368(void 0);
      const fn_normalizeMarketIncompatibility = make12369(scope);
      scope[6] = fn_normalizeMarketIncompatibility;
      const fn_normalizeMarketBundle = make12370(scope);
      scope[7] = fn_normalizeMarketBundle;
      const fn_normalizeMarketOperation = make12372(scope);
      scope[8] = fn_normalizeMarketOperation;
      const fn_bundleSourceText = make12382(scope);
      scope[9] = fn_bundleSourceText;
      const fn_canInstall = make12387(void 0);
      scope[10] = fn_canInstall;
      const fn_operationErrorText = make12394(scope);
      scope[11] = fn_operationErrorText;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.bundleProblemText = make12391(scope);
      exports.bundleRowSummary = make12392(scope);
      exports.bundleSourceKind = make12381(void 0);
      exports.bundleSourceText = fn_bundleSourceText;
      exports.bundleTitle = make12378(scope);
      exports.bundleVersionText = make12379(scope);
      exports.canInstall = fn_canInstall;
      exports.canRemove = make12385(void 0);
      exports.canToggle = make12383(void 0);
      exports.canUpdate = make12384(void 0);
      exports.filterMarketBundles = make12390(scope);
      exports.inspectAcceptedText = make12396(scope);
      exports.inspectProblemText = make12395(scope);
      exports.installedCountText = make12389(scope);
      exports.marketGroups = make12388(scope);
      exports.normalizeMarketBundle = fn_normalizeMarketBundle;
      exports.normalizeMarketDetail = make12373(void 0);
      exports.normalizeMarketIncompatibility = fn_normalizeMarketIncompatibility;
      exports.normalizeMarketInspect = make12374(void 0);
      exports.normalizeMarketList = make12371(scope);
      exports.normalizeMarketOperation = fn_normalizeMarketOperation;
      exports.normalizeMarketProgress = make12375(scope);
      exports.normalizeMarketRegistries = make12376(void 0);
      exports.operationErrorText = fn_operationErrorText;
      exports.operationText = make12393(scope);
      exports.pendingBuildsOf = make12398(void 0);
      exports.progressText = make12397(scope);
      exports.registryOptions = make12377(scope);
      exports.removeBlockedReason = make12386(scope);
      exports.sourceKindOf = make12380(void 0);
      exports.sourceMarketText = void 0;
      const fn_sourceMarketText = make12399(scope);
      scope[2] = fn_sourceMarketText;
      exports.sourceMarketText = fn_sourceMarketText;
      const value2 = ["applied", "restart-required", "failed", "cancelled", "overridden", "unknown"];
      scope[3] = value2;
      const value3 = ["checking", "removing", "installing", "restoring"];
      scope[4] = value3;
      return void 0;
    }, env);
  }

  // F12368 · textOrNull
  function make12368(env) {
    return H.capture(function textOrNull(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = 400;
      }
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
        r2 = null;
        if (r4) {
          r3 = r4.slice;
          r0 = 0;
          r2 = Reflect.apply(r3, r4, [r0, r5]);
        }
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F12369 · normalizeMarketIncompatibility
  function make12369(env) {
    return H.capture(function normalizeMarketIncompatibility(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (!r0) { block = 286; continue; }
              if (!(typeof r0 === "object")) { block = 286; continue; }
              r1 = env;
              r5 = r1[5];
              r2 = r0.name;
              r1 = 300;
              r4 = Reflect.apply(r5, r6, [r2, r1]);
              r1 = r0.version;
              r2 = 64;
              r3 = Reflect.apply(r5, r6, [r1, r2]);
              r1 = r0.runtimeVersion;
              r2 = Reflect.apply(r5, r6, [r1, r2]);
              if (!r4) { block = 82; continue; }
              if (!r3) { block = 82; continue; }
              if (r2) { block = 86; continue; }
            case 82:
              handler = -1;
              r1 = null;
              return r1;
            case 86:
              handler = -1;
              r1 = {};
              r5 = r0.requirements;
              if (!r5) { block = 258; continue; }
              r5 = r0.requirements;
              if (!(typeof r5 === "object")) { block = 258; continue; }
              r5 = globalThis;
              r9 = H.globalValue("Object");
              r5 = r9.entries;
              r0 = r0.requirements;
              r9 = Reflect.apply(r5, r9, [r0]);
              r0 = r9;
              r5 = H.begin(r0);
            case 144:
              handler = -1;
              r9 = r0;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r9 = r5;
              if (r9 === r6) { block = 258; continue; }
              handler = 251;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r6;
              r11 = void 0;
              if (r10) { block = 186; continue; }
              r11 = r13;
            case 186:
              handler = 251;
              r8 = r11;
              r11 = void 0;
              if (r10) { block = 219; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r6;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 219; continue; }
              r11 = r13;
              r10 = r12;
            case 219:
              handler = 251;
              r7 = r11;
              if (r10) { block = 228; continue; }
              H.close(r9, false);
            case 228:
              handler = 251;
              r9 = r7;
              if (!(typeof r9 === "string")) { block = 249; continue; }
              r10 = r8;
              r9 = r7;
              r1[r10] = r9;
            case 249:
              handler = 251;
              block = 144; continue;
            case 251:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 258:
              handler = -1;
              r0 = {name: null, version: null, runtimeVersion: null, requirements: null};
              r0.name = r4;
              r0.version = r3;
              r0.runtimeVersion = r2;
              r0.requirements = r1;
              return r0;
            case 286:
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

  // F12370 · normalizeMarketBundle
  function make12370(env) {
    return H.capture(function normalizeMarketBundle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r10 = arguments[1];
            r4 = void 0;
            if (!(r10 === r4)) { block = 35; continue; }
            r8 = r9[0];
            r7 = r9[1];
            r7 = r7[2];
            r7 = Reflect.apply(r8, r4, [r7]);
            r10 = r7.SOURCE_LANGUAGE;
          case 35:
            r8 = arg1;
            if (!r8) { block = 1029; continue; }
            if (!(typeof r8 === "object")) { block = 1029; continue; }
            r12 = r8.name;
            r2 = null;
            r11 = null;
            if (!(typeof r12 === "string")) { block = 105; continue; }
            r7 = r12.trim;
            r13 = Reflect.apply(r7, r12, []);
            r7 = null;
            if (!r13) { block = 102; continue; }
            r12 = r13.slice;
            r0 = 300;
            r1 = 0;
            r7 = Reflect.apply(r12, r13, [r1, r0]);
          case 102:
            r11 = r7;
          case 105:
            if (r11) { block = 110; continue; }
            return r2;
          case 110:
            r12 = r8.description;
            r7 = {name: null, version: null, title: null, description: null, source: null, enabled: null, installed: null, update: null, safeUpdate: null, official: null, optional: null, availability: null, installTarget: null, protectedSelf: null, removable: null, icon: null, rowCount: null, error: null};
            r7.name = r11;
            r14 = r8.version;
            r11 = null;
            if (!(typeof r14 === "string")) { block = 177; continue; }
            r13 = r14.trim;
            r15 = Reflect.apply(r13, r14, []);
            r13 = null;
            if (!r15) { block = 174; continue; }
            r14 = r15.slice;
            r0 = 64;
            r1 = 0;
            r13 = Reflect.apply(r14, r15, [r1, r0]);
          case 174:
            r11 = r13;
          case 177:
            r7.version = r11;
            r11 = r9[0];
            r9 = r9[1];
            r13 = r9[3];
            r13 = Reflect.apply(r11, r4, [r13]);
            r14 = r13.pickLocalizedText;
            r13 = r8.title;
            r0 = 400;
            r13 = Reflect.apply(r14, r4, [r13, r10, r0]);
            r7.title = r13;
            if (typeof r12 === "string") { block = 258; continue; }
            r9 = r9[3];
            r9 = Reflect.apply(r11, r4, [r9]);
            r9 = r9.pickLocalizedText;
            r9 = Reflect.apply(r9, r4, [r12, r10, r0]);
            block = 301; continue;
          case 258:
            r10 = null;
            if (!(typeof r12 === "string")) { block = 298; continue; }
            r11 = r12.trim;
            r13 = Reflect.apply(r11, r12, []);
            r11 = null;
            if (!r13) { block = 295; continue; }
            r12 = r13.slice;
            r1 = 0;
            r11 = Reflect.apply(r12, r13, [r1, r0]);
          case 295:
            r10 = r11;
          case 298:
            r9 = r10;
          case 301:
            r7.description = r9;
            r11 = r8.source;
            r9 = null;
            if (!(typeof r11 === "string")) { block = 356; continue; }
            r10 = r11.trim;
            r12 = Reflect.apply(r10, r11, []);
            r10 = null;
            if (!r12) { block = 353; continue; }
            r11 = r12.slice;
            r0 = 300;
            r1 = 0;
            r10 = Reflect.apply(r11, r12, [r1, r0]);
          case 353:
            r9 = r10;
          case 356:
            r7.source = r9;
            r9 = r8.enabled;
            r4 = true;
            r3 = r9 === r4;
            r7.enabled = r3;
            r9 = r8.installed;
            r3 = r9 === r4;
            r7.installed = r3;
            r10 = r8.protectedSelf;
            r9 = null;
            if (r10 === r4) { block = 437; continue; }
            r11 = r8.update;
            r10 = "registry";
            if (r11 === r10) { block = 431; continue; }
            r11 = r8.update;
            r10 = "git";
            r9 = null;
            if (!(r11 === r10)) { block = 437; continue; }
          case 431:
            r9 = r8.update;
          case 437:
            r7.update = r9;
            r9 = r8.protectedSelf;
            r3 = r9 !== r4;
            if (!r3) { block = 464; continue; }
            r9 = r8.safeUpdate;
            r3 = r9 === r4;
          case 464:
            if (!r3) { block = 501; continue; }
            r10 = r8.update;
            r9 = "registry";
            r5 = r10 === r9;
            if (r5) { block = 498; continue; }
            r10 = r8.update;
            r9 = "git";
            r5 = r10 === r9;
          case 498:
            r3 = r5;
          case 501:
            r7.safeUpdate = r3;
            r9 = r8.official;
            r3 = r9 === r4;
            r7.official = r3;
            r9 = r8.optional;
            r3 = r9 === r4;
            r7.optional = r3;
            r11 = r8.availability;
            r9 = null;
            if (!(typeof r11 === "string")) { block = 582; continue; }
            r10 = r11.trim;
            r12 = Reflect.apply(r10, r11, []);
            r10 = null;
            if (!r12) { block = 579; continue; }
            r11 = r12.slice;
            r0 = 16;
            r1 = 0;
            r10 = Reflect.apply(r11, r12, [r1, r0]);
          case 579:
            r9 = r10;
          case 582:
            r7.availability = r9;
            r11 = r8.installTarget;
            r9 = null;
            if (!r11) { block = 732; continue; }
            r9 = null;
            if (!(typeof r11 === "object")) { block = 732; continue; }
            r13 = r11.spec;
            r12 = null;
            if (!(typeof r13 === "string")) { block = 662; continue; }
            r10 = r13.trim;
            r14 = Reflect.apply(r10, r13, []);
            r10 = null;
            if (!r14) { block = 659; continue; }
            r13 = r14.slice;
            r0 = 300;
            r1 = 0;
            r10 = Reflect.apply(r13, r14, [r1, r0]);
          case 659:
            r12 = r10;
          case 662:
            r9 = null;
            if (!r12) { block = 732; continue; }
            r10 = {spec: null, version: null};
            r10.spec = r12;
            r13 = r11.version;
            r11 = null;
            if (!(typeof r13 === "string")) { block = 725; continue; }
            r12 = r13.trim;
            r14 = Reflect.apply(r12, r13, []);
            r12 = null;
            if (!r14) { block = 722; continue; }
            r13 = r14.slice;
            r0 = 64;
            r1 = 0;
            r12 = Reflect.apply(r13, r14, [r1, r0]);
          case 722:
            r11 = r12;
          case 725:
            r10.version = r11;
            r9 = r10;
          case 732:
            r7.installTarget = r9;
            r9 = r8.protectedSelf;
            r3 = r9 === r4;
            r7.protectedSelf = r3;
            r9 = r8.removable;
            r4 = r9 === r4;
            r7.removable = r4;
            r10 = r8.icon;
            r9 = null;
            if (!(typeof r10 === "string")) { block = 818; continue; }
            r12 = new RegExp("^data:image\\/", "");
            r11 = r12.test;
            r10 = r8.icon;
            r10 = Reflect.apply(r11, r12, [r10]);
            r9 = null;
            if (!r10) { block = 818; continue; }
            r9 = r8.icon;
          case 818:
            r7.icon = r9;
            r10 = r8.rowCount;
            r0 = 0;
            r9 = 0;
            if (!(typeof r10 === "number")) { block = 909; continue; }
            r10 = globalThis;
            r13 = H.globalValue("Number");
            r12 = r13.isFinite;
            r11 = r8.rowCount;
            r11 = Reflect.apply(r12, r13, [r11]);
            r9 = 0;
            if (!r11) { block = 909; continue; }
            r12 = H.globalValue("Math");
            r11 = r12.max;
            r14 = H.globalValue("Math");
            r13 = r14.trunc;
            r10 = r8.rowCount;
            r10 = Reflect.apply(r13, r14, [r10]);
            r9 = Reflect.apply(r11, r12, [r0, r10]);
          case 909:
            r7.rowCount = r9;
            r11 = r8.error;
            r8 = null;
            if (!r11) { block = 1023; continue; }
            r8 = null;
            if (!(typeof r11 === "object")) { block = 1023; continue; }
            r12 = r11.code;
            r10 = null;
            if (!(typeof r12 === "string")) { block = 979; continue; }
            r9 = r12.trim;
            r13 = Reflect.apply(r9, r12, []);
            r9 = null;
            if (!r13) { block = 976; continue; }
            r12 = r13.slice;
            r1 = 64;
            r9 = Reflect.apply(r12, r13, [r0, r1]);
          case 976:
            r10 = r9;
          case 979:
            r8 = null;
            if (!r10) { block = 1023; continue; }
            r9 = {code: null, message: null};
            r9.code = r10;
            r12 = r11.message;
            r10 = "";
            if (!(typeof r12 === "string")) { block = 1016; continue; }
            r10 = r11.message;
          case 1016:
            r9.message = r10;
            r8 = r9;
          case 1023:
            r7.error = r8;
            return r7;
          case 1029:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F12371 · normalizeMarketList
  function make12371(env) {
    return H.capture(function normalizeMarketList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r5 = arguments[1];
              r4 = void 0;
              if (!(r5 === r4)) { block = 35; continue; }
              r1 = r6[0];
              r0 = r6[1];
              r0 = r0[2];
              r0 = Reflect.apply(r1, r4, [r0]);
              r5 = r0.SOURCE_LANGUAGE;
            case 35:
              handler = -1;
              r7 = arg1;
              r3 = void 0;
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r1 = Reflect.apply(r0, r1, [r7]);
              r0 = [];
              if (r1) { block = 67; continue; }
              return r0;
            case 67:
              handler = -1;
              r1 = r7;
              r2 = H.begin(r1);
            case 73:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 125; continue; }
              handler = 118;
              r7 = r6[7];
              r7 = Reflect.apply(r7, r4, [r8, r5]);
              r3 = r7;
              if (!r7) { block = 116; continue; }
              r8 = r0.push;
              r7 = r3;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 116:
              handler = 118;
              block = 73; continue;
            case 118:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 125:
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

  // F12372 · normalizeMarketOperation
  function make12372(env) {
    return H.capture(function normalizeMarketOperation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 597; continue; }
            if (!(typeof r5 === "object")) { block = 597; continue; }
            r7 = env;
            r4 = r5.application;
            r8 = "unknown";
            r6 = r8;
            if (!(typeof r4 === "string")) { block = 73; continue; }
            r10 = r7[3];
            r9 = r10.includes;
            r4 = r5.application;
            r4 = Reflect.apply(r9, r10, [r4]);
            r6 = r8;
            if (!r4) { block = 73; continue; }
            r6 = r5.application;
          case 73:
            r4 = {changed: null, application: null, restartReason: null, stage: null, target: null, version: null, pendingBuilds: null, incompatible: null, error: null};
            r8 = r5.changed;
            r2 = true;
            r2 = r8 === r2;
            r4.changed = r2;
            r4.application = r6;
            r9 = r5.restartReason;
            r6 = null;
            if (!(typeof r9 === "string")) { block = 152; continue; }
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            r8 = null;
            if (!r10) { block = 149; continue; }
            r9 = r10.slice;
            r0 = 32;
            r1 = 0;
            r8 = Reflect.apply(r9, r10, [r1, r0]);
          case 149:
            r6 = r8;
          case 152:
            r4.restartReason = r6;
            r9 = r5.stage;
            r6 = null;
            if (!(typeof r9 === "string")) { block = 205; continue; }
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            r8 = null;
            if (!r10) { block = 202; continue; }
            r9 = r10.slice;
            r0 = 16;
            r1 = 0;
            r8 = Reflect.apply(r9, r10, [r1, r0]);
          case 202:
            r6 = r8;
          case 205:
            r4.stage = r6;
            r9 = r5.target;
            r6 = null;
            if (!(typeof r9 === "string")) { block = 260; continue; }
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            r8 = null;
            if (!r10) { block = 257; continue; }
            r9 = r10.slice;
            r0 = 300;
            r1 = 0;
            r8 = Reflect.apply(r9, r10, [r1, r0]);
          case 257:
            r6 = r8;
          case 260:
            r4.target = r6;
            r9 = r5.version;
            r6 = null;
            if (!(typeof r9 === "string")) { block = 312; continue; }
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            r8 = null;
            if (!r10) { block = 309; continue; }
            r9 = r10.slice;
            r0 = 64;
            r1 = 0;
            r8 = Reflect.apply(r9, r10, [r1, r0]);
          case 309:
            r6 = r8;
          case 312:
            r4.version = r6;
            r6 = globalThis;
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r8 = r5.pendingBuilds;
            r8 = Reflect.apply(r9, r10, [r8]);
            if (r8) { block = 349; continue; }
            r8 = [];
            block = 372; continue;
          case 349:
            r11 = r5.pendingBuilds;
            r10 = r11.filter;
            r3 = void 0;
            r9 = make23694(r3);
            r8 = Reflect.apply(r10, r11, [r9]);
          case 372:
            r4.pendingBuilds = r8;
            r8 = r5.error;
            if (!r8) { block = 427; continue; }
            r8 = r5.error;
            if (!(typeof r8 === "object")) { block = 427; continue; }
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r6 = r5.error;
            r6 = r6.incompatible;
            r6 = Reflect.apply(r8, r9, [r6]);
            if (r6) { block = 433; continue; }
          case 427:
            r6 = [];
            block = 475; continue;
          case 433:
            r8 = r5.error;
            r9 = r8.incompatible;
            r8 = r9.map;
            r7 = r7[6];
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.filter;
            r3 = void 0;
            r7 = make23695(r3);
            r6 = Reflect.apply(r8, r9, [r7]);
          case 475:
            r4.incompatible = r6;
            r8 = r5.error;
            r5 = null;
            if (!r8) { block = 591; continue; }
            r5 = null;
            if (!(typeof r8 === "object")) { block = 591; continue; }
            r9 = r8.code;
            r7 = null;
            if (!(typeof r9 === "string")) { block = 547; continue; }
            r6 = r9.trim;
            r10 = Reflect.apply(r6, r9, []);
            r6 = null;
            if (!r10) { block = 544; continue; }
            r9 = r10.slice;
            r0 = 64;
            r1 = 0;
            r6 = Reflect.apply(r9, r10, [r1, r0]);
          case 544:
            r7 = r6;
          case 547:
            r5 = null;
            if (!r7) { block = 591; continue; }
            r6 = {code: null, message: null};
            r6.code = r7;
            r9 = r8.message;
            r7 = "";
            if (!(typeof r9 === "string")) { block = 584; continue; }
            r7 = r8.message;
          case 584:
            r6.message = r7;
            r5 = r6;
          case 591:
            r4.error = r5;
            return r4;
          case 597:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F12373 · normalizeMarketDetail
  function make12373(env) {
    return H.capture(function normalizeMarketDetail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 14; continue; }
            if (typeof r4 === "object") { block = 16; continue; }
          case 14:
            r4 = {};
          case 16:
            r2 = r4.markdown;
            r3 = "";
            if (!(typeof r2 === "string")) { block = 40; continue; }
            r3 = r4.markdown;
          case 40:
            r6 = r4.status;
            r7 = "none";
            r2 = "found";
            r5 = r7;
            if (!(r6 === r2)) { block = 78; continue; }
            r6 = r3.trim;
            r6 = Reflect.apply(r6, r3, []);
            r5 = r7;
            if (!r6) { block = 78; continue; }
            r5 = r2;
          case 78:
            r2 = {status: null, origin: null, path: null, markdown: null};
            r2.status = r5;
            r8 = r4.origin;
            r6 = null;
            if (!(typeof r8 === "string")) { block = 141; continue; }
            r7 = r8.trim;
            r9 = Reflect.apply(r7, r8, []);
            r7 = null;
            if (!r9) { block = 138; continue; }
            r8 = r9.slice;
            r0 = 16;
            r1 = 0;
            r7 = Reflect.apply(r8, r9, [r1, r0]);
          case 138:
            r6 = r7;
          case 141:
            r2.origin = r6;
            r7 = r4.path;
            r4 = null;
            if (!(typeof r7 === "string")) { block = 196; continue; }
            r6 = r7.trim;
            r7 = Reflect.apply(r6, r7, []);
            r5 = null;
            if (!r7) { block = 193; continue; }
            r6 = r7.slice;
            r0 = 300;
            r1 = 0;
            r5 = Reflect.apply(r6, r7, [r1, r0]);
          case 193:
            r4 = r5;
          case 196:
            r2.path = r4;
            r2.markdown = r3;
            return r2;
        }
      }
    }, env);
  }

  // F12374 · normalizeMarketInspect
  function make12374(env) {
    return H.capture(function normalizeMarketInspect(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            if (!r6) { block = 14; continue; }
            if (typeof r6 === "object") { block = 16; continue; }
          case 14:
            r6 = {};
          case 16:
            r4 = {accepted: null, kind: null, name: null, version: null, description: null, bundle: null, problem: null, reason: null, registries: null};
            r5 = r6.accepted;
            r2 = true;
            r3 = r5 === r2;
            r4.accepted = r3;
            r9 = r6.kind;
            r5 = null;
            if (!(typeof r9 === "string")) { block = 90; continue; }
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            r8 = null;
            if (!r10) { block = 87; continue; }
            r9 = r10.slice;
            r0 = 16;
            r1 = 0;
            r8 = Reflect.apply(r9, r10, [r1, r0]);
          case 87:
            r5 = r8;
          case 90:
            r4.kind = r5;
            r9 = r6.name;
            r5 = null;
            if (!(typeof r9 === "string")) { block = 145; continue; }
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            r8 = null;
            if (!r10) { block = 142; continue; }
            r9 = r10.slice;
            r0 = 300;
            r1 = 0;
            r8 = Reflect.apply(r9, r10, [r1, r0]);
          case 142:
            r5 = r8;
          case 145:
            r4.name = r5;
            r9 = r6.version;
            r5 = null;
            if (!(typeof r9 === "string")) { block = 197; continue; }
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            r8 = null;
            if (!r10) { block = 194; continue; }
            r9 = r10.slice;
            r0 = 64;
            r1 = 0;
            r8 = Reflect.apply(r9, r10, [r1, r0]);
          case 194:
            r5 = r8;
          case 197:
            r4.version = r5;
            r9 = r6.description;
            r5 = null;
            if (!(typeof r9 === "string")) { block = 252; continue; }
            r8 = r9.trim;
            r10 = Reflect.apply(r8, r9, []);
            r8 = null;
            if (!r10) { block = 249; continue; }
            r9 = r10.slice;
            r0 = 400;
            r1 = 0;
            r8 = Reflect.apply(r9, r10, [r1, r0]);
          case 249:
            r5 = r8;
          case 252:
            r4.description = r5;
            r5 = r6.bundle;
            r2 = r5 === r2;
            r4.bundle = r2;
            r9 = r6.problem;
            r5 = null;
            if (!(typeof r9 === "string")) { block = 319; continue; }
            r8 = r9.trim;
            r9 = Reflect.apply(r8, r9, []);
            r7 = null;
            if (!r9) { block = 316; continue; }
            r8 = r9.slice;
            r0 = 32;
            r1 = 0;
            r7 = Reflect.apply(r8, r9, [r1, r0]);
          case 316:
            r5 = r7;
          case 319:
            r4.problem = r5;
            r7 = r6.reason;
            r5 = "";
            if (!(typeof r7 === "string")) { block = 345; continue; }
            r5 = r6.reason;
          case 345:
            r4.reason = r5;
            r5 = globalThis;
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r5 = r6.registries;
            r5 = Reflect.apply(r7, r8, [r5]);
            if (r5) { block = 382; continue; }
            r5 = [];
            block = 405; continue;
          case 382:
            r8 = r6.registries;
            r7 = r8.filter;
            r2 = void 0;
            r6 = make23696(r2);
            r5 = Reflect.apply(r7, r8, [r6]);
          case 405:
            r4.registries = r5;
            return r4;
        }
      }
    }, env);
  }

  // F12375 · normalizeMarketProgress
  function make12375(env) {
    return H.capture(function normalizeMarketProgress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 14; continue; }
            if (typeof r4 === "object") { block = 16; continue; }
          case 14:
            r4 = {};
          case 16:
            r5 = env;
            r7 = r4.state;
            r6 = "running";
            if (r7 === r6) { block = 689; continue; }
            r7 = r4.state;
            r6 = "done";
            if (!(r7 === r6)) { block = 677; continue; }
            r6 = r4.result;
            if (!r6) { block = 74; continue; }
            r6 = r4.result;
            if (typeof r6 === "object") { block = 78; continue; }
          case 74:
            r7 = {};
            block = 84; continue;
          case 78:
            r7 = r4.result;
          case 84:
            r6 = r7.update;
            r8 = null;
            if (!r6) { block = 117; continue; }
            r6 = r7.update;
            r8 = null;
            if (!(typeof r6 === "object")) { block = 117; continue; }
            r8 = r7.update;
          case 117:
            r11 = null;
            if (!r8) { block = 139; continue; }
            r9 = r5[8];
            r6 = r8.restore;
            r2 = void 0;
            r11 = Reflect.apply(r9, r2, [r6]);
          case 139:
            r6 = {state: "done", ok: null, operation: null, error: null, spec: null, stage: null};
            r9 = r7.ok;
            r2 = true;
            r3 = r9 === r2;
            r6.ok = r3;
            r12 = r5[8];
            r9 = r7.operation;
            r3 = void 0;
            r9 = Reflect.apply(r12, r3, [r9]);
            r6.operation = r9;
            r14 = r7.error;
            r9 = null;
            if (!r14) { block = 297; continue; }
            r9 = null;
            if (!(typeof r14 === "object")) { block = 297; continue; }
            r15 = r14.code;
            r13 = null;
            if (!(typeof r15 === "string")) { block = 253; continue; }
            r12 = r15.trim;
            r16 = Reflect.apply(r12, r15, []);
            r12 = null;
            if (!r16) { block = 250; continue; }
            r15 = r16.slice;
            r0 = 64;
            r1 = 0;
            r12 = Reflect.apply(r15, r16, [r1, r0]);
          case 250:
            r13 = r12;
          case 253:
            r9 = null;
            if (!r13) { block = 297; continue; }
            r12 = {code: null, message: null};
            r12.code = r13;
            r15 = r14.message;
            r13 = "";
            if (!(typeof r15 === "string")) { block = 290; continue; }
            r13 = r14.message;
          case 290:
            r12.message = r13;
            r9 = r12;
          case 297:
            r6.error = r9;
            r13 = r7.spec;
            r9 = null;
            if (!(typeof r13 === "string")) { block = 353; continue; }
            r12 = r13.trim;
            r14 = Reflect.apply(r12, r13, []);
            r12 = null;
            if (!r14) { block = 350; continue; }
            r13 = r14.slice;
            r0 = 300;
            r1 = 0;
            r12 = Reflect.apply(r13, r14, [r1, r0]);
          case 350:
            r9 = r12;
          case 353:
            r6.spec = r9;
            r13 = r7.stage;
            r9 = null;
            if (!(typeof r13 === "string")) { block = 406; continue; }
            r12 = r13.trim;
            r14 = Reflect.apply(r12, r13, []);
            r12 = null;
            if (!r14) { block = 403; continue; }
            r13 = r14.slice;
            r0 = 16;
            r1 = 0;
            r12 = Reflect.apply(r13, r14, [r1, r0]);
          case 403:
            r9 = r12;
          case 406:
            r6.stage = r9;
            r7 = r7.unknown;
            if (r7 === r2) { block = 424; continue; }
            r7 = {};
            block = 434; continue;
          case 424:
            r7 = {unknown: true};
          case 434:
            r18 = r6;
            r17 = r7;
            r7 = H.spread(r18, r17);
            if (r8) { block = 454; continue; }
            r7 = {};
            block = 665; continue;
          case 454:
            r13 = r8.from;
            r12 = null;
            if (!(typeof r13 === "string")) { block = 502; continue; }
            r9 = r13.trim;
            r14 = Reflect.apply(r9, r13, []);
            r9 = null;
            if (!r14) { block = 499; continue; }
            r13 = r14.slice;
            r0 = 64;
            r1 = 0;
            r9 = Reflect.apply(r13, r14, [r1, r0]);
          case 499:
            r12 = r9;
          case 502:
            r9 = {from: null, to: null, step: null};
            r9.from = r12;
            r14 = r8.to;
            r12 = null;
            if (!(typeof r14 === "string")) { block = 565; continue; }
            r13 = r14.trim;
            r15 = Reflect.apply(r13, r14, []);
            r13 = null;
            if (!r15) { block = 562; continue; }
            r14 = r15.slice;
            r0 = 64;
            r1 = 0;
            r13 = Reflect.apply(r14, r15, [r1, r0]);
          case 562:
            r12 = r13;
          case 565:
            r9.to = r12;
            r13 = r8.step;
            r8 = null;
            if (!(typeof r13 === "string")) { block = 618; continue; }
            r12 = r13.trim;
            r13 = Reflect.apply(r12, r13, []);
            r10 = null;
            if (!r13) { block = 615; continue; }
            r12 = r13.slice;
            r0 = 16;
            r1 = 0;
            r10 = Reflect.apply(r12, r13, [r1, r0]);
          case 615:
            r8 = r10;
          case 618:
            r9.step = r8;
            if (r11) { block = 629; continue; }
            r10 = {};
            block = 642; continue;
          case 629:
            r8 = {restore: null};
            r8.restore = r11;
            r10 = r8;
          case 642:
            r8 = {update: null};
            r18 = r9;
            r17 = r10;
            r10 = H.spread(r18, r17);
            r8.update = r9;
            r7 = r8;
          case 665:
            r18 = r6;
            r17 = r7;
            r7 = H.spread(r18, r17);
            return r6;
          case 677:
            r6 = {state: "unknown"};
            return r6;
          case 689:
            r7 = r4.phase;
            r6 = void 0;
            if (!(typeof r7 === "string")) { block = 733; continue; }
            r8 = r5[4];
            r7 = r8.includes;
            r5 = r4.phase;
            r5 = Reflect.apply(r7, r8, [r5]);
            r6 = void 0;
            if (!r5) { block = 733; continue; }
            r6 = r4.phase;
          case 733:
            if (r6) { block = 748; continue; }
            r4 = {state: "running"};
            block = 765; continue;
          case 748:
            r5 = {state: "running", phase: null};
            r5.phase = r6;
            r4 = r5;
          case 765:
            return r4;
        }
      }
    }, env);
  }

  // F12376 · normalizeMarketRegistries
  function make12376(env) {
    return H.capture(function normalizeMarketRegistries(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 14; continue; }
            if (typeof r5 === "object") { block = 16; continue; }
          case 14:
            r5 = {};
          case 16:
            r3 = globalThis;
            r6 = H.globalValue("Array");
            r4 = r6.isArray;
            r3 = r5.fallbackRegistries;
            r3 = Reflect.apply(r4, r6, [r3]);
            if (r3) { block = 49; continue; }
            r4 = [];
            block = 87; continue;
          case 49:
            r7 = r5.fallbackRegistries;
            r6 = r7.map;
            r2 = void 0;
            r3 = make23697(r2);
            r7 = Reflect.apply(r6, r7, [r3]);
            r6 = r7.filter;
            r3 = make23698(r2);
            r4 = Reflect.apply(r6, r7, [r3]);
          case 87:
            r8 = r5.registry;
            r7 = null;
            if (!(typeof r8 === "string")) { block = 139; continue; }
            r3 = r8.trim;
            r9 = Reflect.apply(r3, r8, []);
            r3 = null;
            if (!r9) { block = 136; continue; }
            r8 = r9.slice;
            r0 = 300;
            r1 = 0;
            r3 = Reflect.apply(r8, r9, [r1, r0]);
          case 136:
            r7 = r3;
          case 139:
            r3 = {registry: null, resolved: null, fallbackRegistries: null};
            r3.registry = r7;
            r8 = r5.resolved;
            r5 = null;
            if (!(typeof r8 === "string")) { block = 205; continue; }
            r7 = r8.trim;
            r8 = Reflect.apply(r7, r8, []);
            r6 = null;
            if (!r8) { block = 202; continue; }
            r7 = r8.slice;
            r0 = 300;
            r1 = 0;
            r6 = Reflect.apply(r7, r8, [r1, r0]);
          case 202:
            r5 = r6;
          case 205:
            r3.resolved = r5;
            r3.fallbackRegistries = r4;
            return r3;
        }
      }
    }, env);
  }

  // F12377 · registryOptions
  function make12377(env) {
    return H.capture(function registryOptions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arguments[1];
              r5 = void 0;
              if (!(r3 === r5)) { block = 16; continue; }
              r0 = env;
              r3 = r0[2];
            case 16:
              handler = -1;
              r1 = arg1;
              r4 = void 0;
              r2 = {value: null, label: null};
              r0 = "devices.market.registryAuto";
              r0 = Reflect.apply(r3, r5, [r0]);
              r2.label = r0;
              r0 = [];
              r0[0] = r2;
              r2 = globalThis;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r12 = r3;
              r2 = Reflect.construct(r2, []);
              r3 = H.isObject(r2) ? r2 : r3;
              r2 = r1.registry;
              r6 = [];
              r6[0] = r2;
              r10 = r1.fallbackRegistries;
              r9 = 1;
              r11 = r6;
              r1 = H.append(r11, r10, r9);
              r1 = r6;
              r2 = H.begin(r1);
            case 107:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r5) { block = 191; continue; }
              handler = 184;
              r4 = r6;
              if (!r6) { block = 182; continue; }
              r7 = r3.has;
              r6 = r4;
              r6 = Reflect.apply(r7, r3, [r6]);
              if (r6) { block = 182; continue; }
              r6 = r3.add;
              r8 = r4;
              r6 = Reflect.apply(r6, r3, [r8]);
              r7 = r0.push;
              r6 = {value: null, label: null};
              r6.value = r8;
              r6.label = r8;
              r6 = Reflect.apply(r7, r0, [r6]);
              block = 107; continue;
            case 182:
              handler = 184;
              block = 107; continue;
            case 184:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 191:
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

  // F12378 · bundleTitle
  function make12378(env) {
    return H.capture(function bundleTitle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = r2.title;
      if (!(r1)) {
        r3 = env;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[4];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r4 = r3.pluginShortName;
        r3 = r2.name;
        r1 = Reflect.apply(r4, r0, [r3]);
      }
      if (!(r1)) {
        r1 = r2.name;
      }
      return r1;
    }, env);
  }

  // F12379 · bundleVersionText
  function make12379(env) {
    return H.capture(function bundleVersionText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[2];
      }
      r1 = arg1;
      r1 = r1.version;
      if (!(r1)) {
        r2 = "devices.market.unknownVersion";
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F12380 · sourceKindOf
  function make12380(env) {
    return H.capture(function sourceKindOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.trim;
      r2 = Reflect.apply(r0, r1, []);
      if (!(r2)) {
        r0 = "installation";
        return r0;
      }
      r1 = new RegExp("^file:", "i");
      r0 = r1.test;
      r0 = Reflect.apply(r0, r1, [r2]);
      if (!(r0)) {
        r1 = new RegExp("^link:", "i");
        r0 = r1.test;
        r0 = Reflect.apply(r0, r1, [r2]);
        if (!(r0)) {
          r1 = new RegExp("^(?:\\.{0,2}\\/|~\\/|[a-zA-Z]:[\\\\/])", "");
          r0 = r1.test;
          r0 = Reflect.apply(r0, r1, [r2]);
          if (!(r0)) {
            r1 = new RegExp("^(?:git\\+|git:|github:|gitlab:|bitbucket:|https?:\\/\\/\\S+\\.git)", "i");
            r0 = r1.test;
            r0 = Reflect.apply(r0, r1, [r2]);
            if (!(r0)) {
              r1 = new RegExp("^[a-z][a-z0-9+.-]*:", "i");
              r0 = r1.test;
              r0 = Reflect.apply(r0, r1, [r2]);
              if (r0) {
                r1 = new RegExp("^npm:", "i");
                r0 = r1.test;
                r0 = Reflect.apply(r0, r1, [r2]);
                if (!(r0)) {
                  r0 = "unknown";
                  return r0;
                }
              }
              r0 = "npm";
              return r0;
            }
            r0 = "git";
            return r0;
          }
        }
        r0 = "path";
        return r0;
      }
      r0 = "tarball";
      return r0;
    }, env);
  }

  // F12381 · bundleSourceKind
  function make12381(env) {
    return H.capture(function bundleSourceKind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = arg1;
      r1 = r0.installed;
      if (!(r1)) {
        r1 = "installation";
        return r1;
      }
      r1 = r0.source;
      if (!(r1)) {
        r1 = "";
      }
      r0 = r1.trim;
      r4 = Reflect.apply(r0, r1, []);
      r0 = "installation";
      if (r4) {
        r2 = new RegExp("^file:", "i");
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r4]);
        r0 = "tarball";
        if (!(r1)) {
          r2 = new RegExp("^link:", "i");
          r1 = r2.test;
          r1 = Reflect.apply(r1, r2, [r4]);
          r2 = "path";
          r0 = r2;
          if (!(r1)) {
            r3 = new RegExp("^(?:\\.{0,2}\\/|~\\/|[a-zA-Z]:[\\\\/])", "");
            r1 = r3.test;
            r1 = Reflect.apply(r1, r3, [r4]);
            r0 = r2;
            if (!(r1)) {
              r2 = new RegExp("^(?:git\\+|git:|github:|gitlab:|bitbucket:|https?:\\/\\/\\S+\\.git)", "i");
              r1 = r2.test;
              r1 = Reflect.apply(r1, r2, [r4]);
              r0 = "git";
              if (!(r1)) {
                r2 = new RegExp("^[a-z][a-z0-9+.-]*:", "i");
                r1 = r2.test;
                r1 = Reflect.apply(r1, r2, [r4]);
                r2 = "npm";
                r0 = r2;
                if (r1) {
                  r3 = new RegExp("^npm:", "i");
                  r1 = r3.test;
                  r1 = Reflect.apply(r1, r3, [r4]);
                  r0 = r2;
                  if (!(r1)) {
                    r0 = "unknown";
                  }
                }
              }
            }
          }
        }
      }
      return r0;
    }, env);
  }

  // F12382 · bundleSourceText
  function make12382(env) {
    return H.capture(function bundleSourceText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r3 = arg1;
      r5 = r3.installed;
      r1 = "installation";
      r4 = r1;
      if (r5) {
        r5 = r3.source;
        if (!(r5)) {
          r5 = "";
        }
        r3 = r5.trim;
        r7 = Reflect.apply(r3, r5, []);
        if (r7) {
          r5 = new RegExp("^file:", "i");
          r3 = r5.test;
          r3 = Reflect.apply(r3, r5, [r7]);
          r1 = "tarball";
          if (!(r3)) {
            r5 = new RegExp("^link:", "i");
            r3 = r5.test;
            r3 = Reflect.apply(r3, r5, [r7]);
            r5 = "path";
            r1 = r5;
            if (!(r3)) {
              r6 = new RegExp("^(?:\\.{0,2}\\/|~\\/|[a-zA-Z]:[\\\\/])", "");
              r3 = r6.test;
              r3 = Reflect.apply(r3, r6, [r7]);
              r1 = r5;
              if (!(r3)) {
                r5 = new RegExp("^(?:git\\+|git:|github:|gitlab:|bitbucket:|https?:\\/\\/\\S+\\.git)", "i");
                r3 = r5.test;
                r3 = Reflect.apply(r3, r5, [r7]);
                r1 = "git";
                if (!(r3)) {
                  r5 = new RegExp("^[a-z][a-z0-9+.-]*:", "i");
                  r3 = r5.test;
                  r3 = Reflect.apply(r3, r5, [r7]);
                  r5 = "npm";
                  r1 = r5;
                  if (r3) {
                    r6 = new RegExp("^npm:", "i");
                    r3 = r6.test;
                    r3 = Reflect.apply(r3, r6, [r7]);
                    r1 = r5;
                    if (!(r3)) {
                      r1 = "unknown";
                    }
                  }
                }
              }
            }
          }
        }
        r4 = r1;
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r1 = "devices.market.source.";
      r1 = Reflect.apply(r3, r1, [r4]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F12383 · canToggle
  function make12383(env) {
    return H.capture(function canToggle(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2.installed;
      if (r1) {
        r2 = r2.protectedSelf;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F12384 · canUpdate
  function make12384(env) {
    return H.capture(function canUpdate(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = r3.installed;
      if (r2) {
        r4 = r3.protectedSelf;
        r2 = !r4;
      }
      if (r2) {
        r4 = r3.safeUpdate;
        r0 = true;
        r2 = r4 === r0;
      }
      if (r2) {
        r5 = r3.update;
        r4 = "registry";
        r0 = r5 === r4;
        if (!(r0)) {
          r4 = r3.update;
          r3 = "git";
          r0 = r4 === r3;
        }
        r2 = r0;
      }
      return r2;
    }, env);
  }

  // F12385 · canRemove
  function make12385(env) {
    return H.capture(function canRemove(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = r2.installed;
      if (r1) {
        r1 = r2.removable;
      }
      if (r1) {
        r2 = r2.protectedSelf;
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F12386 · removeBlockedReason
  function make12386(env) {
    return H.capture(function removeBlockedReason(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r2 = env;
        r3 = r2[2];
      }
      r2 = arg1;
      r4 = r2.installed;
      if (r4) {
        r4 = r2.removable;
      }
      if (r4) {
        r5 = r2.protectedSelf;
        r4 = !r5;
      }
      if (!(r4)) {
        r4 = r2.protectedSelf;
        if (!(r4)) {
          r2 = r2.installed;
          if (!(r2)) {
            r2 = "devices.market.removeBlockedNotInstalled";
            r2 = Reflect.apply(r3, r0, [r2]);
            return r2;
          }
          r2 = "devices.market.removeBlockedBuiltIn";
          r2 = Reflect.apply(r3, r0, [r2]);
          return r2;
        }
        r2 = "devices.market.removeBlockedSelf";
        r2 = Reflect.apply(r3, r0, [r2]);
        return r2;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F12387 · canInstall
  function make12387(env) {
    return H.capture(function canInstall(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = r4.installed;
      r1 = !r2;
      if (!(r2)) {
        r1 = r4.official;
      }
      if (r1) {
        r2 = globalThis;
        r3 = H.globalValue("Boolean");
        r2 = r4.installTarget;
        if (r2) {
          r4 = r4.installTarget;
          r2 = r4.spec;
        }
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  // F12388 · marketGroups
  function make12388(env) {
    return H.capture(function marketGroups(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r5 = void 0;
              r6 = void 0;
              r2 = [];
              r1 = [];
              r0 = arg1;
              r4 = H.begin(r0);
            case 21:
              handler = -1;
              r7 = r0;
              step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
              r8 = r4;
              if (r8 === r5) { block = 99; continue; }
              handler = 92;
              r6 = r7;
              r7 = r7.installed;
              if (r7) { block = 77; continue; }
              r8 = r3[10];
              r7 = r6;
              r7 = Reflect.apply(r8, r5, [r7]);
              if (!r7) { block = 90; continue; }
              r8 = r1.push;
              r7 = r6;
              r7 = Reflect.apply(r8, r1, [r7]);
              block = 90; continue;
            case 77:
              handler = 92;
              r8 = r2.push;
              r7 = r6;
              r7 = Reflect.apply(r8, r2, [r7]);
            case 90:
              handler = 92;
              block = 21; continue;
            case 92:
              handler = -1;
              r0 = caught;
              H.close(r4, true);
              throw r0;
            case 99:
              handler = -1;
              r0 = H.scope(env);
              r3 = make23699(r3);
              r0[0] = r3;
              r4 = r2.sort;
              r3 = make23700(r0);
              r3 = Reflect.apply(r4, r2, [r3]);
              r3 = r1.sort;
              r0 = make23701(r0);
              r0 = Reflect.apply(r3, r1, [r0]);
              r0 = {installed: null, available: null};
              r0.installed = r2;
              r0.available = r1;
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

  // F12389 · installedCountText
  function make12389(env) {
    return H.capture(function installedCountText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env;
        r3 = r1[2];
      }
      r4 = arg1;
      r2 = r4.filter;
      r1 = make23702(r0);
      r1 = Reflect.apply(r2, r4, [r1]);
      r1 = r1.length;
      r2 = {count: null};
      r2.count = r1;
      r1 = "devices.market.installedTitle";
      r1 = Reflect.apply(r3, r0, [r1, r2]);
      return r1;
    }, env);
  }

  // F12390 · filterMarketBundles
  function make12390(env) {
    return H.capture(function filterMarketBundles(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg2;
      r1 = "";
      if (!(!(typeof r2 === "string"))) {
        r0 = r2.trim;
        r2 = Reflect.apply(r0, r2, []);
        r0 = r2.toLowerCase;
        r1 = Reflect.apply(r0, r2, []);
      }
      r0 = H.scope(env);
      r2 = arg1;
      r0[0] = r1;
      if (!(r1)) {
        return r2;
      }
      r1 = r2.filter;
      r0 = make23703(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F12391 · bundleProblemText
  function make12391(env) {
    return H.capture(function bundleProblemText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arguments[1];
            r0 = void 0;
            if (!(r4 === r0)) { block = 16; continue; }
            r1 = env;
            r4 = r1[2];
          case 16:
            r1 = arg1;
            r3 = r1.error;
            if (r3) { block = 33; continue; }
            r1 = "";
            return r1;
          case 33:
            r5 = r3.code;
            if (r5) { block = 45; continue; }
            r5 = "";
          case 45:
            if (!r5) { block = 84; continue; }
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r2 = r1.concat;
            r1 = "devices.market.error.";
            r2 = Reflect.apply(r2, r1, [r5]);
            r1 = Reflect.apply(r4, r0, [r2]);
            if (!r1) { block = 84; continue; }
            if (!(r1 === r2)) { block = 129; continue; }
          case 84:
            r5 = r3.message;
            r2 = "";
            if (!(typeof r5 === "string")) { block = 115; continue; }
            r5 = r3.message;
            r3 = r5.trim;
            r2 = Reflect.apply(r3, r5, []);
          case 115:
            if (r2) { block = 127; continue; }
            r3 = "devices.market.bundleLocked";
            r2 = Reflect.apply(r4, r0, [r3]);
          case 127:
            return r2;
          case 129:
            return r1;
        }
      }
    }, env);
  }

  // F12392 · bundleRowSummary
  function make12392(env) {
    return H.capture(function bundleRowSummary(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arguments[1];
            r0 = void 0;
            if (!(r4 === r0)) { block = 16; continue; }
            r4 = r2[2];
          case 16:
            r1 = arg1;
            r3 = [];
            r5 = r1.installed;
            if (r5) { block = 104; continue; }
            r5 = r1.installTarget;
            if (!r5) { block = 189; continue; }
            r5 = r1.installTarget;
            r5 = r5.version;
            if (!r5) { block = 189; continue; }
            r6 = r3.push;
            r7 = {version: null};
            r5 = r1.installTarget;
            r5 = r5.version;
            r7.version = r5;
            r5 = "devices.market.installTargetVersion";
            r5 = Reflect.apply(r4, r0, [r5, r7]);
            r5 = Reflect.apply(r6, r3, [r5]);
            block = 189; continue;
          case 104:
            r6 = r3.push;
            r8 = r4;
            if (!(r8 === r0)) { block = 120; continue; }
            r8 = r2[2];
          case 120:
            r5 = r1.version;
            if (r5) { block = 137; continue; }
            r7 = "devices.market.unknownVersion";
            r5 = Reflect.apply(r8, r0, [r7]);
          case 137:
            r5 = Reflect.apply(r6, r3, [r5]);
            r5 = r3.push;
            r2 = r2[9];
            r2 = Reflect.apply(r2, r0, [r1, r4]);
            r2 = Reflect.apply(r5, r3, [r2]);
            r1 = r1.enabled;
            if (r1) { block = 189; continue; }
            r2 = r3.push;
            r1 = "devices.market.disabled";
            r1 = Reflect.apply(r4, r0, [r1]);
            r1 = Reflect.apply(r2, r3, [r1]);
          case 189:
            r2 = r3.join;
            r1 = " · ";
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F12393 · operationText
  function make12393(env) {
    return H.capture(function operationText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arguments[1];
            r0 = void 0;
            if (!(r3 === r0)) { block = 16; continue; }
            r3 = r2[2];
          case 16:
            r1 = arg1;
            if (r1) { block = 33; continue; }
            r4 = "devices.market.operationUnknown";
            r4 = Reflect.apply(r3, r0, [r4]);
            return r4;
          case 33:
            r4 = r1.error;
            if (!r4) { block = 54; continue; }
            r4 = r1.error;
            r4 = r4.code;
            if (r4) { block = 170; continue; }
          case 54:
            r5 = r1.application;
            r4 = "applied";
            if (r4 === r5) { block = 159; continue; }
            r4 = "restart-required";
            if (r4 === r5) { block = 148; continue; }
            r4 = "cancelled";
            if (r4 === r5) { block = 137; continue; }
            r4 = "overridden";
            if (r4 === r5) { block = 126; continue; }
            r4 = "unknown";
            if (r4 === r5) { block = 115; continue; }
            r4 = "devices.market.operationFailed";
            r4 = Reflect.apply(r3, r0, [r4]);
            return r4;
          case 115:
            r4 = "devices.market.operationUnknown";
            r4 = Reflect.apply(r3, r0, [r4]);
            return r4;
          case 126:
            r4 = "devices.market.applied";
            r4 = Reflect.apply(r3, r0, [r4]);
            return r4;
          case 137:
            r4 = "devices.market.cancelled";
            r4 = Reflect.apply(r3, r0, [r4]);
            return r4;
          case 148:
            r4 = "devices.market.restartNeeded";
            r4 = Reflect.apply(r3, r0, [r4]);
            return r4;
          case 159:
            r4 = "devices.market.applied";
            r4 = Reflect.apply(r3, r0, [r4]);
            return r4;
          case 170:
            r2 = r2[11];
            r1 = r1.error;
            r1 = Reflect.apply(r2, r0, [r1, r3]);
            return r1;
        }
      }
    }, env);
  }

  // F12394 · operationErrorText
  function make12394(env) {
    return H.capture(function operationErrorText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arguments[1];
              r1 = void 0;
              if (!(r2 === r1)) { block = 16; continue; }
              r0 = env;
              r2 = r0[2];
            case 16:
              handler = -1;
              r3 = arg1;
              r9 = void 0;
              r0 = void 0;
              r5 = "";
              r8 = r5;
              if (!r3) { block = 49; continue; }
              r4 = r3.code;
              r8 = r5;
              if (!r4) { block = 49; continue; }
              r8 = r3.code;
            case 49:
              handler = -1;
              r4 = r5;
              if (!r3) { block = 85; continue; }
              r6 = r3.message;
              r4 = r5;
              if (!(typeof r6 === "string")) { block = 85; continue; }
              r6 = r3.message;
              r3 = r6.trim;
              r4 = Reflect.apply(r3, r6, []);
            case 85:
              handler = -1;
              r3 = "operation-error";
              if (r8 === r3) { block = 274; continue; }
              r3 = globalThis;
              r6 = H.globalValue("HermesInternal");
              r7 = r6.concat;
              r6 = "devices.market.error.";
              r6 = Reflect.apply(r7, r6, [r8]);
              r10 = [];
              r10[0] = r6;
              r6 = H.globalValue("HermesInternal");
              r7 = r6.concat;
              r6 = "devices.market.problem.";
              r6 = Reflect.apply(r7, r6, [r8]);
              r10[1] = r6;
              r7 = r10;
              r6 = H.begin(r7);
            case 162:
              handler = -1;
              r10 = r7;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              if (r11 === r1) { block = 231; continue; }
              handler = 224;
              r9 = r10;
              if (r8) { block = 190; continue; }
              handler = -1;
              r10 = r6;
              H.close(r10, false);
              block = 231; continue;
            case 190:
              handler = 224;
              r10 = r9;
              r10 = Reflect.apply(r2, r1, [r10]);
              r0 = r10;
              if (!r10) { block = 214; continue; }
              r11 = r0;
              r10 = r9;
              if (!(r11 === r10)) { block = 216; continue; }
            case 214:
              handler = 224;
              block = 162; continue;
            case 216:
              handler = -1;
              r7 = r6;
              H.close(r7, false);
              return r0;
            case 224:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 231:
              handler = -1;
              r0 = "devices.market.operationFailed";
              r7 = Reflect.apply(r2, r1, [r0]);
              if (r4) { block = 248; continue; }
              r0 = r7;
              block = 272; continue;
            case 248:
              handler = -1;
              r3 = H.globalValue("HermesInternal");
              r6 = r3.concat;
              r3 = "：";
              r0 = Reflect.apply(r6, r5, [r7, r3, r4]);
            case 272:
              handler = -1;
              return r0;
            case 274:
              handler = -1;
              r0 = "devices.market.error.operation-error";
              r3 = Reflect.apply(r2, r1, [r0]);
              if (r4) { block = 291; continue; }
              r0 = r3;
              block = 317; continue;
            case 291:
              handler = -1;
              r1 = globalThis;
              r1 = H.globalValue("HermesInternal");
              r2 = r1.concat;
              r1 = "：";
              r0 = Reflect.apply(r2, r5, [r3, r1, r4]);
            case 317:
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

  // F12395 · inspectProblemText
  function make12395(env) {
    return H.capture(function inspectProblemText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[1];
            r0 = void 0;
            if (!(r5 === r0)) { block = 16; continue; }
            r1 = env;
            r5 = r1[2];
          case 16:
            r3 = arg1;
            r6 = r3.problem;
            if (r6) { block = 32; continue; }
            r6 = "unknown";
          case 32:
            r2 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r4 = r1.concat;
            r1 = "devices.market.problem.";
            r1 = Reflect.apply(r4, r1, [r6]);
            r7 = Reflect.apply(r5, r0, [r1]);
            if (!r7) { block = 68; continue; }
            if (!(r7 === r1)) { block = 87; continue; }
          case 68:
            r1 = r3.reason;
            if (r1) { block = 85; continue; }
            r4 = "devices.market.problem.unknown";
            r1 = Reflect.apply(r5, r0, [r4]);
          case 85:
            return r1;
          case 87:
            r4 = r3.reason;
            r1 = r7;
            if (!r4) { block = 137; continue; }
            r9 = r3.reason;
            r2 = H.globalValue("HermesInternal");
            r5 = r2.concat;
            r8 = "）";
            r10 = "（";
            r12 = "";
            r11 = r7;
            r1 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
          case 137:
            return r1;
        }
      }
    }, env);
  }

  // F12396 · inspectAcceptedText
  function make12396(env) {
    return H.capture(function inspectAcceptedText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r3 = arg1;
      r5 = r3.name;
      if (!(r5)) {
        r5 = "";
      }
      r1 = r3.version;
      if (!(r1)) {
        r1 = "";
      }
      r4 = {name: null, version: null};
      r4.name = r5;
      r4.version = r1;
      r1 = "devices.market.inspectAccepted";
      r7 = Reflect.apply(r2, r0, [r1, r4]);
      r1 = r3.bundle;
      if (!(r1)) {
        r1 = "devices.market.inspectNotBundle";
        r6 = Reflect.apply(r2, r0, [r1]);
      } else {
        r1 = "devices.market.inspectBundle";
        r6 = Reflect.apply(r2, r0, [r1]);
      }
      r1 = r3.description;
      r2 = globalThis;
      if (!(r1)) {
        r1 = H.globalValue("HermesInternal");
        r5 = r1.concat;
        r4 = "\n";
        r1 = "";
        r1 = Reflect.apply(r5, r1, [r7, r4, r6]);
      } else {
        r10 = r3.description;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r3 = "\n";
        r13 = "";
        r12 = r7;
        r11 = r3;
        r9 = r3;
        r8 = r6;
        r1 = Reflect.apply(r4, r13, [r12, r11, r10, r9, r8]);
      }
      return r1;
    }, env);
  }

  // F12397 · progressText
  function make12397(env) {
    return H.capture(function progressText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r3 = arguments[1];
            r1 = void 0;
            if (!(r3 === r1)) { block = 16; continue; }
            r3 = r6[2];
          case 16:
            r2 = arg1;
            r4 = r2.state;
            r9 = "unknown";
            if (r4 === r9) { block = 448; continue; }
            r5 = r2.state;
            r4 = "running";
            if (r5 === r4) { block = 437; continue; }
            r4 = r2.ok;
            if (!r4) { block = 68; continue; }
            r4 = r2.operation;
            if (r4) { block = 85; continue; }
          case 68:
            r5 = r6[11];
            r4 = r2.error;
            r4 = Reflect.apply(r5, r1, [r4, r3]);
            return r4;
          case 85:
            r4 = r2.operation;
            r4 = r4.pendingBuilds;
            r4 = r4.length;
            r0 = 0;
            if (r4 > r0) { block = 389; continue; }
            r4 = r2.operation;
            r4 = r4.application;
            r10 = "applied";
            if (r4 === r10) { block = 314; continue; }
            r5 = r2.operation;
            r7 = r3;
            if (!(r7 === r1)) { block = 151; continue; }
            r7 = r6[2];
          case 151:
            if (r5) { block = 168; continue; }
            r4 = "devices.market.operationUnknown";
            r4 = Reflect.apply(r7, r1, [r4]);
            block = 312; continue;
          case 168:
            r8 = r5.error;
            if (!r8) { block = 189; continue; }
            r8 = r5.error;
            r8 = r8.code;
            if (r8) { block = 297; continue; }
          case 189:
            r8 = r5.application;
            if (r10 === r8) { block = 286; continue; }
            r10 = "restart-required";
            if (r10 === r8) { block = 275; continue; }
            r10 = "cancelled";
            if (r10 === r8) { block = 264; continue; }
            r10 = "overridden";
            if (r10 === r8) { block = 253; continue; }
            if (r9 === r8) { block = 242; continue; }
            r8 = "devices.market.operationFailed";
            r4 = Reflect.apply(r7, r1, [r8]);
            block = 312; continue;
          case 242:
            r8 = "devices.market.operationUnknown";
            r4 = Reflect.apply(r7, r1, [r8]);
            block = 312; continue;
          case 253:
            r8 = "devices.market.applied";
            r4 = Reflect.apply(r7, r1, [r8]);
            block = 312; continue;
          case 264:
            r8 = "devices.market.cancelled";
            r4 = Reflect.apply(r7, r1, [r8]);
            block = 312; continue;
          case 275:
            r8 = "devices.market.restartNeeded";
            r4 = Reflect.apply(r7, r1, [r8]);
            block = 312; continue;
          case 286:
            r8 = "devices.market.applied";
            r4 = Reflect.apply(r7, r1, [r8]);
            block = 312; continue;
          case 297:
            r6 = r6[11];
            r5 = r5.error;
            r4 = Reflect.apply(r6, r1, [r5, r7]);
          case 312:
            return r4;
          case 314:
            r4 = r2.operation;
            r4 = r4.version;
            if (r4) { block = 339; continue; }
            r4 = "devices.market.applied";
            r4 = Reflect.apply(r3, r1, [r4]);
            block = 387; continue;
          case 339:
            r5 = r2.spec;
            if (r5) { block = 352; continue; }
            r5 = "";
          case 352:
            r6 = {name: null, version: null};
            r6.name = r5;
            r5 = r2.operation;
            r5 = r5.version;
            r6.version = r5;
            r5 = "devices.market.installedOk";
            r4 = Reflect.apply(r3, r1, [r5, r6]);
          case 387:
            return r4;
          case 389:
            r4 = {names: null};
            r2 = r2.operation;
            r6 = r2.pendingBuilds;
            r5 = r6.join;
            r2 = "、";
            r2 = Reflect.apply(r5, r6, [r2]);
            r4.names = r2;
            r2 = "devices.market.buildBlocked";
            r2 = Reflect.apply(r3, r1, [r2, r4]);
            return r2;
          case 437:
            r2 = "devices.market.installing";
            r2 = Reflect.apply(r3, r1, [r2]);
            return r2;
          case 448:
            r2 = "devices.market.progressUnknown";
            r2 = Reflect.apply(r3, r1, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F12398 · pendingBuildsOf
  function make12398(env) {
    return H.capture(function pendingBuildsOf(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.state;
      r1 = "done";
      if (!(!(r2 === r1))) {
        r1 = r0.operation;
        if (r1) {
          r0 = r0.operation;
          r0 = r0.pendingBuilds;
          return r0;
        }
      }
      r0 = [];
      return r0;
    }, env);
  }

  // F12399 · sourceMarketText
  function make12399(env) {
    return H.capture(function sourceMarketText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F23694
  function make23694(env) {
    return H.capture(function fn23694(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F23695
  function make23695(env) {
    return H.capture(function fn23695(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F23696
  function make23696(env) {
    return H.capture(function fn23696(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F23697
  function make23697(env) {
    return H.capture(function fn23697(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = null;
      if (!(!(typeof r5 === "string"))) {
        r4 = r5.trim;
        r5 = Reflect.apply(r4, r5, []);
        r3 = null;
        if (r5) {
          r4 = r5.slice;
          r0 = 300;
          r1 = 0;
          r3 = Reflect.apply(r4, r5, [r1, r0]);
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F23698
  function make23698(env) {
    return H.capture(function fn23698(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F23699 · nameOf
  function make23699(env) {
    return H.capture(function nameOf(arg1) {
    }, env);
  }

  // F23700
  function make23700(env) {
    return H.capture(function fn23700(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r1 = r1[0];
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = arg1;
      r5 = env.p;
      r3 = r2.title;
      if (!(r3)) {
        r6 = r5[0];
        r4 = r5[1];
        r4 = r4[4];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r6 = r4.pluginShortName;
        r4 = r2.name;
        r3 = Reflect.apply(r6, r0, [r4]);
      }
      if (!(r3)) {
        r3 = r2.name;
      }
      r2 = r3.toLowerCase;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.localeCompare;
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r1 = H.invalid(r7);
      }
      r1 = arg2;
      r4 = r1.title;
      if (!(r4)) {
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[4];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.pluginShortName;
        r5 = r1.name;
        r4 = Reflect.apply(r6, r0, [r5]);
      }
      if (!(r4)) {
        r4 = r1.name;
      }
      r1 = r4.toLowerCase;
      r1 = Reflect.apply(r1, r4, []);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F23701
  function make23701(env) {
    return H.capture(function fn23701(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r1 = r1[0];
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r2 = arg1;
      r5 = env.p;
      r3 = r2.title;
      if (!(r3)) {
        r6 = r5[0];
        r4 = r5[1];
        r4 = r4[4];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r6 = r4.pluginShortName;
        r4 = r2.name;
        r3 = Reflect.apply(r6, r0, [r4]);
      }
      if (!(r3)) {
        r3 = r2.name;
      }
      r2 = r3.toLowerCase;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.localeCompare;
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r1 = H.invalid(r7);
      }
      r1 = arg2;
      r4 = r1.title;
      if (!(r4)) {
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[4];
        r0 = void 0;
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.pluginShortName;
        r5 = r1.name;
        r4 = Reflect.apply(r6, r0, [r5]);
      }
      if (!(r4)) {
        r4 = r1.name;
      }
      r1 = r4.toLowerCase;
      r1 = Reflect.apply(r1, r4, []);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F23702
  function make23702(env) {
    return H.capture(function fn23702(arg1) {
      return arg1.installed;
    }, env);
  }

  // F23703
  function make23703(env) {
    return H.capture(function fn23703(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = r2.name;
      r1 = r3.toLowerCase;
      r3 = Reflect.apply(r1, r3, []);
      r1 = r3.includes;
      r4 = env;
      r4 = r4[0];
      r1 = Reflect.apply(r1, r3, [r4]);
      if (!(r1)) {
        r3 = r2.title;
        if (!(r3)) {
          r5 = env.p;
          r6 = r5[0];
          r5 = r5[1];
          r5 = r5[4];
          r0 = void 0;
          r5 = Reflect.apply(r6, r0, [r5]);
          r6 = r5.pluginShortName;
          r5 = r2.name;
          r3 = Reflect.apply(r6, r0, [r5]);
        }
        if (!(r3)) {
          r3 = r2.name;
        }
        r2 = r3.toLowerCase;
        r3 = Reflect.apply(r2, r3, []);
        r2 = r3.includes;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  return make1787(void 0);
};

// Metro 1476 · foldTurnFacts
module.exports = function(H) {
  // F1477
  function make1477(env) {
    return H.capture(function module1476(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make10536(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.foldTurnFacts = make10538(void 0);
      exports.turnFactsOf = make10537(scope);
      return void 0;
    }, env);
  }

  // F10536 · modelOf
  function make10536(env) {
    return H.capture(function modelOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 207; continue; }
            if (!(typeof r4 === "object")) { block = 207; continue; }
            r1 = r4.provider;
            if (!(typeof r1 === "string")) { block = 203; continue; }
            r1 = r4.provider;
            if (!r1) { block = 203; continue; }
            r1 = r4.model;
            if (!(typeof r1 === "string")) { block = 203; continue; }
            r1 = r4.model;
            if (!r1) { block = 203; continue; }
            r1 = {provider: null, model: null};
            r2 = r4.provider;
            r1.provider = r2;
            r2 = r4.model;
            r1.model = r2;
            r2 = r4.providerName;
            if (!(typeof r2 === "string")) { block = 112; continue; }
            r2 = r4.providerName;
            if (r2) { block = 116; continue; }
          case 112:
            r2 = {};
            block = 135; continue;
          case 116:
            r3 = {providerName: null};
            r5 = r4.providerName;
            r3.providerName = r5;
            r2 = r3;
          case 135:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            r2 = r4.modelName;
            if (!(typeof r2 === "string")) { block = 168; continue; }
            r2 = r4.modelName;
            if (r2) { block = 172; continue; }
          case 168:
            r2 = {};
            block = 191; continue;
          case 172:
            r3 = {modelName: null};
            r4 = r4.modelName;
            r3.modelName = r4;
            r2 = r3;
          case 191:
            r7 = r1;
            r6 = r2;
            r2 = H.spread(r7, r6);
            return r1;
          case 203:
            r0 = void 0;
            return r0;
          case 207:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10537 · turnFactsOf
  function make10537(env) {
    return H.capture(function turnFactsOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!r3) { block = 599; continue; }
            if (!(typeof r3 === "object")) { block = 599; continue; }
            r2 = env;
            r7 = r2[0];
            r8 = r3.actualModel;
            r1 = void 0;
            r5 = void 0;
            if (!r8) { block = 245; continue; }
            r5 = void 0;
            if (!(typeof r8 === "object")) { block = 245; continue; }
            r2 = r8.provider;
            r5 = void 0;
            if (!(typeof r2 === "string")) { block = 245; continue; }
            r2 = r8.provider;
            r5 = void 0;
            if (!r2) { block = 245; continue; }
            r2 = r8.model;
            r5 = void 0;
            if (!(typeof r2 === "string")) { block = 245; continue; }
            r2 = r8.model;
            r5 = void 0;
            if (!r2) { block = 245; continue; }
            r2 = {provider: null, model: null};
            r4 = r8.provider;
            r2.provider = r4;
            r4 = r8.model;
            r2.model = r4;
            r4 = r8.providerName;
            if (!(typeof r4 === "string")) { block = 153; continue; }
            r4 = r8.providerName;
            if (r4) { block = 157; continue; }
          case 153:
            r4 = {};
            block = 176; continue;
          case 157:
            r6 = {providerName: null};
            r9 = r8.providerName;
            r6.providerName = r9;
            r4 = r6;
          case 176:
            r13 = r2;
            r12 = r4;
            r4 = H.spread(r13, r12);
            r4 = r8.modelName;
            if (!(typeof r4 === "string")) { block = 209; continue; }
            r4 = r8.modelName;
            if (r4) { block = 213; continue; }
          case 209:
            r4 = {};
            block = 232; continue;
          case 213:
            r6 = {modelName: null};
            r8 = r8.modelName;
            r6.modelName = r8;
            r4 = r6;
          case 232:
            r13 = r2;
            r12 = r4;
            r4 = H.spread(r13, r12);
            r5 = r2;
          case 245:
            r2 = globalThis;
            r8 = H.globalValue("Array");
            r6 = r8.isArray;
            r4 = r3.modelTrail;
            r4 = Reflect.apply(r6, r8, [r4]);
            r8 = void 0;
            if (!r4) { block = 305; continue; }
            r6 = r3.modelTrail;
            r4 = r6.map;
            r7 = Reflect.apply(r4, r6, [r7]);
            r6 = r7.filter;
            r4 = make22685(r1);
            r8 = Reflect.apply(r6, r7, [r4]);
          case 305:
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r4 = r3.producedFiles;
            r4 = Reflect.apply(r6, r7, [r4]);
            r7 = void 0;
            if (!r4) { block = 390; continue; }
            r6 = H.globalValue("Set");
            r10 = r3.producedFiles;
            r9 = r10.filter;
            r4 = make22686(r1);
            r13 = Reflect.apply(r9, r10, [r4]);
            r9 = void 0;
            r14 = r9;
            r6 = Reflect.construct(r6, [r13]);
            r4 = [];
            r11 = 0;
            r12 = H.isObject(r6) ? r6 : r9;
            r13 = r4;
            r0 = H.append(r13, r12, r11);
            r7 = r4;
          case 390:
            r6 = H.globalValue("Array");
            r4 = r6.isArray;
            r2 = r3.fileChanges;
            r2 = Reflect.apply(r4, r6, [r2]);
            r6 = void 0;
            if (!r2) { block = 439; continue; }
            r9 = r3.fileChanges;
            r4 = r9.flatMap;
            r2 = make22687(r1);
            r6 = Reflect.apply(r4, r9, [r2]);
          case 439:
            if (r5) { block = 446; continue; }
            r4 = {};
            block = 459; continue;
          case 446:
            r2 = {actualModel: null};
            r2.actualModel = r5;
            r4 = r2;
          case 459:
            r2 = {};
            r13 = r2;
            r12 = r4;
            r4 = H.spread(r13, r12);
            if (r8) { block = 478; continue; }
            r4 = {};
            block = 491; continue;
          case 478:
            r5 = {modelTrail: null};
            r5.modelTrail = r8;
            r4 = r5;
          case 491:
            r13 = r2;
            r12 = r4;
            r4 = H.spread(r13, r12);
            if (r7) { block = 508; continue; }
            r4 = {};
            block = 521; continue;
          case 508:
            r5 = {producedFiles: null};
            r5.producedFiles = r7;
            r4 = r5;
          case 521:
            r13 = r2;
            r12 = r4;
            r4 = H.spread(r13, r12);
            if (r6) { block = 538; continue; }
            r4 = {};
            block = 551; continue;
          case 538:
            r5 = {fileChanges: null};
            r5.fileChanges = r6;
            r4 = r5;
          case 551:
            r13 = r2;
            r12 = r4;
            r4 = H.spread(r13, r12);
            r3 = r3.changesTruncated;
            r1 = true;
            if (r3 === r1) { block = 577; continue; }
            r3 = {};
            block = 587; continue;
          case 577:
            r3 = {changesTruncated: true};
          case 587:
            r13 = r2;
            r12 = r3;
            r3 = H.spread(r13, r12);
            return r2;
          case 599:
            r2 = {};
            return r2;
        }
      }
    }, env);
  }

  // F10538 · foldTurnFacts
  function make10538(env) {
    return H.capture(function foldTurnFacts(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r5 = arg2;
            r2 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isSafeInteger;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (!r3) { block = 125; continue; }
            r0 = 0;
            if (r5 < r0) { block = 125; continue; }
            r4 = arg3;
            r3 = r1.get;
            r7 = Reflect.apply(r3, r1, [r5]);
            if (!r7) { block = 86; continue; }
            r6 = H.globalValue("JSON");
            r3 = r6.stringify;
            r6 = Reflect.apply(r3, r6, [r7]);
            r7 = H.globalValue("JSON");
            r3 = r7.stringify;
            r3 = Reflect.apply(r3, r7, [r4]);
            if (r6 === r3) { block = 123; continue; }
          case 86:
            r2 = H.globalValue("Map");
            r3 = void 0;
            r10 = r3;
            r9 = r1;
            r2 = Reflect.construct(r2, [r9]);
            r2 = H.isObject(r2) ? r2 : r3;
            r3 = r2.set;
            r3 = Reflect.apply(r3, r2, [r5, r4]);
            return r2;
          case 123:
            return r1;
          case 125:
            return r1;
        }
      }
    }, env);
  }

  // F22685
  function make22685(env) {
    return H.capture(function fn22685(arg1) {
      return arg1 !== void 0;
    }, env);
  }

  // F22686
  function make22686(env) {
    return H.capture(function fn22686(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = typeof r3 === "string";
      if (!(!(typeof r3 === "string"))) {
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F22687
  function make22687(env) {
    return H.capture(function fn22687(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r2 = r5.path;
          if (!(!(typeof r2 === "string"))) {
            r2 = r5.path;
            if (r2) {
              r3 = {path: null};
              r2 = r5.path;
              r3.path = r2;
              r4 = r5.added;
              r2 = typeof r4 === "number";
              if (!(!(typeof r4 === "number"))) {
                r6 = globalThis;
                r7 = H.globalValue("Number");
                r6 = r7.isSafeInteger;
                r2 = Reflect.apply(r6, r7, [r4]);
              }
              if (r2) {
                r0 = 0;
                r2 = r4 >= r0;
              }
              if (!(r2)) {
                r2 = {};
              } else {
                r4 = {added: null};
                r6 = r5.added;
                r4.added = r6;
                r2 = r4;
              }
              r9 = r3;
              r8 = r2;
              r2 = H.spread(r9, r8);
              r4 = r5.removed;
              r2 = typeof r4 === "number";
              if (!(!(typeof r4 === "number"))) {
                r6 = globalThis;
                r7 = H.globalValue("Number");
                r6 = r7.isSafeInteger;
                r2 = Reflect.apply(r6, r7, [r4]);
              }
              if (r2) {
                r0 = 0;
                r2 = r4 >= r0;
              }
              if (!(r2)) {
                r2 = {};
              } else {
                r4 = {removed: null};
                r5 = r5.removed;
                r4.removed = r5;
                r2 = r4;
              }
              r9 = r3;
              r8 = r2;
              r2 = H.spread(r9, r8);
              r2 = [];
              r2[0] = r3;
              return r2;
            }
          }
          r2 = [];
          return r2;
        }
      }
      r2 = [];
      return r2;
    }, env);
  }

  return make1477(void 0);
};

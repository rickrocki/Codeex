// Metro 1669 · containsDuplicates
module.exports = function(H) {
  // F1670
  function make1670(env) {
    return H.capture(function module1669(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.containsDuplicates = make11717(void 0);
      exports.isComposedGesture = make11715(void 0);
      exports.prepareRelations = make11716(void 0);
      return void 0;
    }, env);
  }

  // F11715 · isComposedGesture
  function make11715(env) {
    return H.capture(function isComposedGesture(arg1) {
      return "handlerTags" in arg1;
    }, env);
  }

  // F11716 · prepareRelations
  function make11716(env) {
    return H.capture(function prepareRelations(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r6 = arg2;
            r4 = r2.simultaneousWith;
            r1 = H.scope(env);
            r1[0] = r6;
            if (!r4) { block = 114; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r3 = Reflect.apply(r3, r5, [r4]);
            if (r3) { block = 99; continue; }
            r3 = "handlerTags";
            r0 = r3 in r4;
            if (r0) { block = 68; continue; }
            r3 = r4.gestureRelations;
            r5 = r3.simultaneousHandlers;
            block = 74; continue;
          case 68:
            r5 = r4.externalSimultaneousHandlers;
          case 74:
            r3 = r5.includes;
            r3 = Reflect.apply(r3, r5, [r6]);
            if (r3) { block = 114; continue; }
            r3 = r5.push;
            r3 = Reflect.apply(r3, r5, [r6]);
            block = 114; continue;
          case 99:
            r3 = make23253(r1);
            r1 = r4.forEach;
            r1 = Reflect.apply(r1, r4, [r3]);
          case 114:
            r6 = r2.simultaneousWith;
            if (r6) { block = 129; continue; }
            r3 = [];
            block = 206; continue;
          case 129:
            r1 = globalThis;
            r4 = H.globalValue("Array");
            r1 = r4.isArray;
            r1 = Reflect.apply(r1, r4, [r6]);
            if (r1) { block = 185; continue; }
            r1 = "handlerTags";
            r0 = r1 in r6;
            if (r0) { block = 177; continue; }
            r4 = r6.handlerTag;
            r1 = [];
            r1[0] = r4;
            block = 183; continue;
          case 177:
            r1 = r6.handlerTags;
          case 183:
            block = 203; continue;
          case 185:
            r5 = r6.flatMap;
            r0 = void 0;
            r4 = make23252(r0);
            r1 = Reflect.apply(r5, r6, [r4]);
          case 203:
            r3 = r1;
          case 206:
            r1 = {simultaneousHandlers: null, waitFor: null, blocksHandlers: null};
            r1.simultaneousHandlers = r3;
            r7 = r2.requireToFail;
            if (r7) { block = 235; continue; }
            r3 = [];
            block = 312; continue;
          case 235:
            r4 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r7]);
            if (r4) { block = 291; continue; }
            r4 = "handlerTags";
            r0 = r4 in r7;
            if (r0) { block = 283; continue; }
            r5 = r7.handlerTag;
            r4 = [];
            r4[0] = r5;
            block = 289; continue;
          case 283:
            r4 = r7.handlerTags;
          case 289:
            block = 309; continue;
          case 291:
            r6 = r7.flatMap;
            r0 = void 0;
            r5 = make23252(r0);
            r4 = Reflect.apply(r6, r7, [r5]);
          case 309:
            r3 = r4;
          case 312:
            r1.waitFor = r3;
            r6 = r2.block;
            if (r6) { block = 331; continue; }
            r2 = [];
            block = 408; continue;
          case 331:
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r6]);
            if (r3) { block = 387; continue; }
            r3 = "handlerTags";
            r0 = r3 in r6;
            if (r0) { block = 379; continue; }
            r4 = r6.handlerTag;
            r3 = [];
            r3[0] = r4;
            block = 385; continue;
          case 379:
            r3 = r6.handlerTags;
          case 385:
            block = 405; continue;
          case 387:
            r5 = r6.flatMap;
            r0 = void 0;
            r4 = make23252(r0);
            r3 = Reflect.apply(r5, r6, [r4]);
          case 405:
            r2 = r3;
          case 408:
            r1.blocksHandlers = r2;
            return r1;
        }
      }
    }, env);
  }

  // F11717 · containsDuplicates
  function make11717(env) {
    return H.capture(function containsDuplicates(arg1) {
      const global_Set = H.globalValue("Set");
      const value = Reflect.construct(global_Set, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_size = value2.size;
      const get_length = arg1.length;
      return get_size !== get_length;
    }, env);
  }

  // F23252
  function make23252(env) {
    return H.capture(function fn23252(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r1 = "handlerTags";
      r0 = r1 in r2;
      if (!(r0)) {
        r3 = r2.handlerTag;
        r1 = [];
        r1[0] = r3;
      } else {
        r1 = r2.handlerTags;
      }
      return r1;
    }, env);
  }

  // F23253 · processSingleGesture
  function make23253(env) {
    return H.capture(function processSingleGesture(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = "handlerTags";
      r0 = r2 in r1;
      if (!(r0)) {
        r2 = r1.gestureRelations;
        r2 = r2.simultaneousHandlers;
      } else {
        r2 = r1.externalSimultaneousHandlers;
      }
      r3 = env;
      r1 = r2.includes;
      r3 = r3[0];
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r1 = r2.push;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1670(void 0);
};

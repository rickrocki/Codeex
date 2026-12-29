// Metro 1675 · configureRelations
module.exports = function(H) {
  // F1676
  function make1676(env) {
    return H.capture(function module1675(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EMPTY_SET = void 0;
      exports.configureRelations = make11728(scope);
      exports.ensureNativeDetectorComponent = make11729(scope);
      exports.traverseAndConfigureRelations = void 0;
      const fn_traverseAndConfigureRelations = make11730(scope);
      scope[2] = fn_traverseAndConfigureRelations;
      exports.traverseAndConfigureRelations = fn_traverseAndConfigureRelations;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      exports.EMPTY_SET = value3;
      return void 0;
    }, env);
  }

  // F11728 · configureRelations
  function make11728(env) {
    return H.capture(function configureRelations(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r4 = arg1;
      r3 = globalThis;
      r1 = H.globalValue("Map");
      r5 = void 0;
      r13 = r5;
      r1 = Reflect.construct(r1, []);
      r1 = H.isObject(r1) ? r1 : r5;
      r8 = r2[0];
      r6 = r2[1];
      r5 = r6[0];
      r0 = void 0;
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = r5.isComposedGesture;
      r5 = Reflect.apply(r5, r0, [r4]);
      if (!(r5)) {
        r9 = r1.set;
        r7 = r4.handlerTag;
        r5 = r4.gestureRelations;
        r5 = Reflect.apply(r9, r1, [r7, r5]);
      } else {
        r5 = H.scope(null);
        r9 = H.globalValue("Set");
        r12 = r4.externalSimultaneousHandlers;
        r7 = void 0;
        r13 = r7;
        r3 = Reflect.construct(r9, [r12]);
        r3 = H.isObject(r3) ? r3 : r7;
        r5[0] = r3;
        r7 = r4.type;
        r6 = r6[1];
        r6 = Reflect.apply(r8, r0, [r6]);
        r6 = r6.ComposedGestureName;
        r6 = r6.Simultaneous;
        if (!(!(r7 === r6))) {
          r7 = r4.handlerTags;
          r6 = r7.forEach;
          r5 = make23263(r5);
          r5 = Reflect.apply(r6, r7, [r5]);
        }
        r2 = r2[2];
        r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      }
      return r1;
    }, env);
  }

  // F11729 · ensureNativeDetectorComponent
  function make11729(env) {
    return H.capture(function ensureNativeDetectorComponent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (!(r1)) {
        r1 = env;
        r2 = globalThis;
        r3 = H.globalValue("Error");
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[2];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.tagMessage;
        r1 = "Gesture expects to run on the UI thread, but failed to create the Reanimated NativeDetector.";
        r4 = Reflect.apply(r2, r0, [r1]);
        r2 = void 0;
        r5 = r2;
        r1 = Reflect.construct(r3, [r4]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11730 · traverseAndConfigureRelations
  function make11730(env) {
    return H.capture(function traverseAndConfigureRelations(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r8 = arg2;
      r3[1] = r8;
      r10 = arg3;
      r3[2] = r10;
      r9 = arguments[3];
      r2 = void 0;
      if (!(!(r9 === r2))) {
        r9 = [];
      }
      r5 = env;
      r3[3] = r9;
      r6 = r5[0];
      r5 = r5[1];
      r7 = r5[0];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.isComposedGesture;
      r7 = Reflect.apply(r7, r2, [r4]);
      if (!(r7)) {
        r5 = r5[0];
        r5 = Reflect.apply(r6, r2, [r5]);
        r7 = r5.prepareRelations;
        r6 = r4.config;
        r5 = r4.handlerTag;
        r5 = Reflect.apply(r7, r2, [r6, r5]);
        r4.gestureRelations = r5;
        r5 = r4.gestureRelations;
        r7 = r5.simultaneousHandlers;
        r6 = r7.push;
        r5 = [];
        r13 = r5;
        r12 = r10;
        r11 = 0;
        r1 = H.append(r13, r12, r11);
        r13 = r6;
        r12 = r5;
        r11 = r7;
        r5 = Reflect.apply(r13, r11, r12);
        r5 = r4.gestureRelations;
        r7 = r5.waitFor;
        r6 = r7.push;
        r5 = [];
        r13 = r5;
        r12 = r9;
        r11 = 0;
        r0 = H.append(r13, r12, r11);
        r13 = r6;
        r12 = r5;
        r11 = r7;
        r5 = Reflect.apply(r13, r11, r12);
        r7 = r8.set;
        r6 = r4.handlerTag;
        r5 = {waitFor: null, simultaneousHandlers: null, blocksHandlers: null};
        r9 = r4.gestureRelations;
        r9 = r9.waitFor;
        r5.waitFor = r9;
        r9 = r4.gestureRelations;
        r9 = r9.simultaneousHandlers;
        r5.simultaneousHandlers = r9;
        r9 = r4.gestureRelations;
        r9 = r9.blocksHandlers;
        r5.blocksHandlers = r9;
        r5 = Reflect.apply(r7, r8, [r6, r5]);
        return r2;
      }
      r5 = r4.gestures;
      r4 = r5.forEach;
      r3 = make23264(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r2;
    }, env);
  }

  // F23263
  function make23263(env) {
    return H.capture(function fn23263(arg1) {
      const value = env[0];
      const get_add = value.add;
      return Reflect.apply(get_add, value, [arg1]);
    }, env);
  }

  // F23264
  function make23264(env) {
    return H.capture(function fn23264(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r9 = env.p;
            r6 = r9[0];
            r4 = r9[1];
            r2 = r4[0];
            r0 = void 0;
            r2 = Reflect.apply(r6, r0, [r2]);
            r2 = r2.isComposedGesture;
            r2 = Reflect.apply(r2, r0, [r7]);
            if (r2) { block = 169; continue; }
            r10 = r8[2];
            r3 = r10.delete;
            r2 = r7.handlerTag;
            r2 = Reflect.apply(r3, r10, [r2]);
            r11 = r9[2];
            r14 = r8[1];
            r5 = r8[3];
            r16 = void 0;
            r15 = r7;
            r13 = r10;
            r12 = r5;
            r1 = Reflect.apply(r11, r16, [r15, r14, r13, r12]);
            if (!r2) { block = 111; continue; }
            r3 = r10.add;
            r2 = r7.handlerTag;
            r2 = Reflect.apply(r3, r10, [r2]);
          case 111:
            r2 = r8[0];
            r3 = r2.type;
            r2 = r4[1];
            r2 = Reflect.apply(r6, r0, [r2]);
            r2 = r2.ComposedGestureName;
            r2 = r2.Exclusive;
            if (!(r3 === r2)) { block = 647; continue; }
            r3 = r5.push;
            r2 = r7.handlerTag;
            r2 = Reflect.apply(r3, r5, [r2]);
            block = 647; continue;
          case 169:
            r5 = r8[0];
            r3 = r5.type;
            r2 = r4[1];
            r2 = Reflect.apply(r6, r0, [r2]);
            r2 = r2.ComposedGestureName;
            r2 = r2.Simultaneous;
            if (r3 === r2) { block = 254; continue; }
            r3 = r7.type;
            r2 = r4[1];
            r2 = Reflect.apply(r6, r0, [r2]);
            r2 = r2.ComposedGestureName;
            r2 = r2.Simultaneous;
            if (!(r3 === r2)) { block = 254; continue; }
            r10 = r7.handlerTags;
            r3 = r10.forEach;
            r2 = make32035(r8);
            r2 = Reflect.apply(r3, r10, [r2]);
          case 254:
            r3 = r5.type;
            r2 = r4[1];
            r2 = Reflect.apply(r6, r0, [r2]);
            r2 = r2.ComposedGestureName;
            r2 = r2.Simultaneous;
            if (!(r3 === r2)) { block = 335; continue; }
            r3 = r7.type;
            r2 = r4[1];
            r2 = Reflect.apply(r6, r0, [r2]);
            r2 = r2.ComposedGestureName;
            r2 = r2.Simultaneous;
            if (r3 === r2) { block = 335; continue; }
            r10 = r7.handlerTags;
            r3 = r10.forEach;
            r2 = make32036(r8);
            r2 = Reflect.apply(r3, r10, [r2]);
          case 335:
            r3 = r8[3];
            r2 = r3.length;
            r11 = r9[2];
            r14 = r8[1];
            r13 = r8[2];
            r16 = void 0;
            r15 = r7;
            r12 = r3;
            r1 = Reflect.apply(r11, r16, [r15, r14, r13, r12]);
            r10 = r7.type;
            r9 = r4[1];
            r9 = Reflect.apply(r6, r0, [r9]);
            r9 = r9.ComposedGestureName;
            r9 = r9.Simultaneous;
            if (!(r10 === r9)) { block = 449; continue; }
            r10 = r5.type;
            r9 = r4[1];
            r9 = Reflect.apply(r6, r0, [r9]);
            r9 = r9.ComposedGestureName;
            r9 = r9.Simultaneous;
            if (r10 === r9) { block = 449; continue; }
            r11 = r5.handlerTags;
            r10 = r11.forEach;
            r9 = make32037(r8);
            r9 = Reflect.apply(r10, r11, [r9]);
          case 449:
            r10 = r7.type;
            r9 = r4[1];
            r9 = Reflect.apply(r6, r0, [r9]);
            r9 = r9.ComposedGestureName;
            r9 = r9.Simultaneous;
            if (r10 === r9) { block = 530; continue; }
            r10 = r5.type;
            r9 = r4[1];
            r9 = Reflect.apply(r6, r0, [r9]);
            r9 = r9.ComposedGestureName;
            r9 = r9.Simultaneous;
            if (!(r10 === r9)) { block = 530; continue; }
            r11 = r5.handlerTags;
            r10 = r11.forEach;
            r9 = make32038(r8);
            r9 = Reflect.apply(r10, r11, [r9]);
          case 530:
            r10 = r5.type;
            r9 = r4[1];
            r9 = Reflect.apply(r6, r0, [r9]);
            r9 = r9.ComposedGestureName;
            r9 = r9.Exclusive;
            if (!(r10 === r9)) { block = 581; continue; }
            r10 = r7.handlerTags;
            r9 = r10.forEach;
            r8 = make32039(r8);
            r8 = Reflect.apply(r9, r10, [r8]);
          case 581:
            r8 = r7.type;
            r7 = r4[1];
            r7 = Reflect.apply(r6, r0, [r7]);
            r7 = r7.ComposedGestureName;
            r7 = r7.Exclusive;
            if (!(r8 === r7)) { block = 647; continue; }
            r5 = r5.type;
            r4 = r4[1];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.ComposedGestureName;
            r4 = r4.Exclusive;
            if (r5 === r4) { block = 647; continue; }
            r3.length = r2;
          case 647:
            return r0;
        }
      }
    }, env);
  }

  // F32035
  function make32035(env) {
    return H.capture(function fn32035(arg1) {
      const value = env[2];
      const get_add = value.add;
      return Reflect.apply(get_add, value, [arg1]);
    }, env);
  }

  // F32036
  function make32036(env) {
    return H.capture(function fn32036(arg1) {
      const value = env[2];
      const get_delete = value.delete;
      return Reflect.apply(get_delete, value, [arg1]);
    }, env);
  }

  // F32037
  function make32037(env) {
    return H.capture(function fn32037(arg1) {
      const value = env[2];
      const get_delete = value.delete;
      return Reflect.apply(get_delete, value, [arg1]);
    }, env);
  }

  // F32038
  function make32038(env) {
    return H.capture(function fn32038(arg1) {
      const value = env[2];
      const get_add = value.add;
      return Reflect.apply(get_add, value, [arg1]);
    }, env);
  }

  // F32039
  function make32039(env) {
    return H.capture(function fn32039(arg1) {
      const value = env[3];
      const get_push = value.push;
      return Reflect.apply(get_push, value, [arg1]);
    }, env);
  }

  return make1676(void 0);
};

// Metro 287 · FlatList
module.exports = function(H) {
  // F288
  function make288(env) {
    return H.capture(function module287(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r8 = metroRequire;
      r4[0] = r8;
      r2 = exports;
      r1 = dependencies;
      r4[1] = r1;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = r1[0];
      r6 = Reflect.apply(r8, r0, [r3]);
      r5 = r6.default;
      r3 = r1[1];
      r3 = Reflect.apply(r8, r0, [r3]);
      r5 = Reflect.apply(r5, r6, [r3]);
      r3 = r1[0];
      r7 = Reflect.apply(r8, r0, [r3]);
      r6 = r7.default;
      r3 = r1[2];
      r3 = Reflect.apply(r8, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r6 = r1[0];
      r7 = Reflect.apply(r8, r0, [r6]);
      r6 = r7.default;
      r1 = r1[3];
      r1 = Reflect.apply(r8, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r5 = r5.default;
      r5 = r5.isDisableAnimations;
      if (!(r5)) {
        r3 = r3.default;
      } else {
        r3 = r1.default;
      }
      r1 = {};
      r6 = "FlatList";
      r5 = make4753(r4);
      H.accessors(r1, r6, r5, r0, true);
      r6 = "Image";
      r5 = make4754(r4);
      H.accessors(r1, r6, r5, r0, true);
      r6 = "ScrollView";
      r5 = make4755(r4);
      H.accessors(r1, r6, r5, r0, true);
      r6 = "SectionList";
      r5 = make4756(r4);
      H.accessors(r1, r6, r5, r0, true);
      r6 = "Text";
      r5 = make4757(r4);
      H.accessors(r1, r6, r5, r0, true);
      r5 = "View";
      r4 = make4758(r4);
      H.accessors(r1, r5, r4, r0, true);
      r11 = r1;
      r10 = r3;
      r3 = H.spread(r11, r10);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4753 · get FlatList
  function make4753(env) {
    return H.capture(function fn4753() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4754 · get Image
  function make4754(env) {
    return H.capture(function fn4754() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4755 · get ScrollView
  function make4755(env) {
    return H.capture(function fn4755() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4756 · get SectionList
  function make4756(env) {
    return H.capture(function fn4756() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4757 · get Text
  function make4757(env) {
    return H.capture(function fn4757() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F4758 · get View
  function make4758(env) {
    return H.capture(function fn4758() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  return make288(void 0);
};

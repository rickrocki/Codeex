// Metro 435 · spacerStyle
module.exports = function(H) {
  // F436
  function make436(env) {
    return H.capture(function module435(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {initial: null, next: null};
      const value6 = {itemCount: null, spacerStyle: null};
      const value7 = dependencies[2];
      const imported3 = metroRequire(value7);
      const get_INITIAL_NUM_TO_RENDER = imported3.INITIAL_NUM_TO_RENDER;
      value6.itemCount = get_INITIAL_NUM_TO_RENDER;
      value6.spacerStyle = make5456(scope);
      value5.initial = value6;
      value5.next = make5457(scope);
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F5456 · spacerStyle
  function make5456(env) {
    return H.capture(function spacerStyle(arg1) {
      const value = {height: null};
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_FALLBACK_ESTIMATED_HEIGHT = value5.FALLBACK_ESTIMATED_HEIGHT;
      const value6 = arg1 * get_FALLBACK_ESTIMATED_HEIGHT;
      value.height = value6;
      return value;
    }, env);
  }

  // F5457 · next
  function make5457(env) {
    return H.capture(function next(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r10 = H.scope(null);
            r11 = arg1;
            r13 = r11.target;
            r14 = r11.targetRect;
            r11 = r11.thresholdRect;
            r7 = void 0;
            r10[0] = r7;
            r12 = r9[2];
            r12 = r12.default;
            r6 = r13 instanceof r12;
            r15 = globalThis;
            if (r6) { block = 82; continue; }
            r17 = H.globalValue("Error");
            r16 = void 0;
            r21 = "Expected target to be a ReactNativeElement. VirtualColumn requires DOM APIs to be enabled in React Native.";
            r22 = r16;
            r12 = Reflect.construct(r17, [r21]);
            r12 = H.isObject(r12) ? r12 : r16;
            throw r12;
          case 82:
            r18 = H.globalValue("Math");
            r17 = r18.min;
            r16 = r14.y;
            r12 = r14.height;
            r16 = r16 + r12;
            r19 = r11.y;
            r12 = r11.height;
            r12 = r19 + r12;
            r12 = Reflect.apply(r17, r18, [r16, r12]);
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r14 = r14.y;
            r11 = r11.y;
            r11 = Reflect.apply(r15, r16, [r14, r11]);
            r12 = r12 - r11;
            r16 = r13.previousElementSibling;
            r6 = null;
            r8 = r16 != r6;
            r4 = 0;
            r1 = 0;
            r14 = r13;
            if (!r8) { block = 282; continue; }
            r17 = r16.nodeName;
            r11 = r17.startsWith;
            r15 = "RN:VirtualView";
            r11 = Reflect.apply(r11, r17, [r15]);
            r3 = 1;
            r5 = 3;
            r0 = 0;
            r1 = 0;
            r14 = r13;
            if (!r11) { block = 282; continue; }
          case 218:
            r2 = r0 + r3;
            r18 = r16.previousElementSibling;
            r17 = r16;
            r1 = r2;
            r14 = r17;
            if (!(r2 < r5)) { block = 282; continue; }
            r1 = r2;
            r14 = r17;
            if (r18 == r6) { block = 282; continue; }
            r19 = r18.nodeName;
            r11 = r19.startsWith;
            r11 = Reflect.apply(r11, r19, [r15]);
            r16 = r18;
            r0 = r2;
            r1 = r0;
            r14 = r17;
            if (r11) { block = 218; continue; }
          case 282:
            if (r4 < r1) { block = 311; continue; }
            r11 = r9[0];
            r9 = r9[1];
            r9 = r9[2];
            r9 = Reflect.apply(r11, r7, [r9]);
            r11 = r9.FALLBACK_ESTIMATED_HEIGHT;
            block = 349; continue;
          case 311:
            r9 = r13.getBoundingClientRect;
            r9 = Reflect.apply(r9, r13, []);
            r13 = r9.top;
            r9 = r14.getBoundingClientRect;
            r9 = Reflect.apply(r9, r14, []);
            r9 = r9.top;
            r9 = r13 - r9;
            r11 = r9 / r1;
          case 349:
            r10[0] = r11;
            r9 = {itemCount: null, spacerStyle: null};
            r11 = r12 / r11;
            r9.itemCount = r11;
            r10 = make19902(r10);
            r9.spacerStyle = r10;
            return r9;
        }
      }
    }, env);
  }

  // F19902 · spacerStyle
  function make19902(env) {
    return H.capture(function spacerStyle(arg1) {
      const value = {height: null};
      const value2 = env[0];
      const value3 = arg1 * value2;
      value.height = value3;
      return value;
    }, env);
  }

  return make436(void 0);
};

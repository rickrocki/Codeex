// Metro 2494 · peekPendingAgentPreset
module.exports = function(H) {
  // F2495
  function make2495(env) {
    return H.capture(function module2494(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.peekPendingAgentPreset = make17127(scope);
      exports.setPendingAgentPreset = make17126(scope);
      exports.takePendingAgentPreset = make17128(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F17126 · setPendingAgentPreset
  function make17126(env) {
    return H.capture(function setPendingAgentPreset(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg3;
            r4 = "";
            if (!(typeof r2 === "string")) { block = 24; continue; }
            r1 = r2.trim;
            r4 = Reflect.apply(r1, r2, []);
          case 24:
            if (!r4) { block = 33; continue; }
            r5 = arg2;
            if (r5) { block = 37; continue; }
          case 33:
            r0 = void 0;
            return r0;
          case 37:
            r1 = env;
            r6 = arg1;
            r3 = r1[2];
            r2 = r3.set;
            r7 = r1[0];
            r1 = r1[1];
            r1 = r1[0];
            r0 = void 0;
            r1 = Reflect.apply(r7, r0, [r1]);
            r1 = r1.identitySegment;
            r6 = Reflect.apply(r1, r0, [r6]);
            r1 = "/";
            r1 = r6 + r1;
            r1 = r1 + r5;
            r1 = Reflect.apply(r2, r3, [r1, r4]);
            return r0;
        }
      }
    }, env);
  }

  // F17127 · peekPendingAgentPreset
  function make17127(env) {
    return H.capture(function peekPendingAgentPreset(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg2;
      r0 = void 0;
      r1 = void 0;
      if (r5) {
        r2 = env;
        r6 = arg1;
        r4 = r2[2];
        r3 = r4.get;
        r7 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r2 = Reflect.apply(r7, r0, [r2]);
        r2 = r2.identitySegment;
        r6 = Reflect.apply(r2, r0, [r6]);
        r2 = "/";
        r2 = r6 + r2;
        r2 = r2 + r5;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F17128 · takePendingAgentPreset
  function make17128(env) {
    return H.capture(function takePendingAgentPreset(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.identitySegment;
      r2 = arg1;
      r3 = Reflect.apply(r3, r0, [r2]);
      r2 = "/";
      r3 = r3 + r2;
      r2 = arg2;
      r4 = r3 + r2;
      r3 = r1[2];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (r1) {
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  return make2495(void 0);
};

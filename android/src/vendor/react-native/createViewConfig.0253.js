// Metro 253 · createViewConfig
module.exports = function(H) {
  // F254
  function make254(env) {
    return H.capture(function module253(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createViewConfig = make4651(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F4651 · createViewConfig
  function make4651(env) {
    return H.capture(function createViewConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = {uiViewClassName: null, Commands: null, bubblingEventTypes: null, directEventTypes: null, validAttributes: null};
            r3 = r2.uiViewClassName;
            r1.uiViewClassName = r3;
            r3 = {};
            r1.Commands = r3;
            r3 = env;
            r3 = r3[0];
            r4 = r3.default;
            r5 = r4.bubblingEventTypes;
            r6 = r2.bubblingEventTypes;
            r0 = null;
            if (r5 == r0) { block = 87; continue; }
            if (r6 == r0) { block = 87; continue; }
            r4 = {};
            r9 = r4;
            r8 = r5;
            r7 = H.spread(r9, r8);
            r9 = r4;
            r8 = r6;
            r7 = H.spread(r9, r8);
            block = 103; continue;
          case 87:
            if (!(r5 == r0)) { block = 94; continue; }
            r5 = r6;
          case 94:
            if (!(r5 == r0)) { block = 100; continue; }
            r5 = {};
          case 100:
            r4 = r5;
          case 103:
            r1.bubblingEventTypes = r4;
            r4 = r3.default;
            r5 = r4.directEventTypes;
            r6 = r2.directEventTypes;
            if (r5 == r0) { block = 156; continue; }
            if (r6 == r0) { block = 156; continue; }
            r4 = {};
            r9 = r4;
            r8 = r5;
            r7 = H.spread(r9, r8);
            r9 = r4;
            r8 = r6;
            r7 = H.spread(r9, r8);
            block = 172; continue;
          case 156:
            if (!(r5 == r0)) { block = 163; continue; }
            r5 = r6;
          case 163:
            if (!(r5 == r0)) { block = 169; continue; }
            r5 = {};
          case 169:
            r4 = r5;
          case 172:
            r1.directEventTypes = r4;
            r3 = r3.default;
            r3 = r3.validAttributes;
            r4 = r2.validAttributes;
            if (r3 == r0) { block = 225; continue; }
            if (r4 == r0) { block = 225; continue; }
            r2 = {};
            r9 = r2;
            r8 = r3;
            r5 = H.spread(r9, r8);
            r9 = r2;
            r8 = r4;
            r5 = H.spread(r9, r8);
            block = 241; continue;
          case 225:
            if (!(r3 == r0)) { block = 232; continue; }
            r3 = r4;
          case 232:
            if (!(r3 == r0)) { block = 238; continue; }
            r3 = {};
          case 238:
            r2 = r3;
          case 241:
            r1.validAttributes = r2;
            return r1;
        }
      }
    }, env);
  }

  return make254(void 0);
};

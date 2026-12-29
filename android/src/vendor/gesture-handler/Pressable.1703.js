// Metro 1703 · Pressable
module.exports = function(H) {
  // F1704
  function make1704(env) {
    return H.capture(function module1703(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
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
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[0] = value6;
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[1] = value9;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      scope[2] = imported7;
      exports.default = make11776(scope);
      return void 0;
    }, env);
  }

  // F11776 · Pressable
  function make11776(env) {
    return H.capture(function Pressable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r3 = r7.simultaneousWith;
      r1 = null;
      r0 = r3 != r1;
      if (!(r0)) {
        r3 = r7.requireToFail;
        r0 = r3 != r1;
      }
      if (!(r0)) {
        r3 = r7.block;
        r0 = r3 != r1;
      }
      r4 = env;
      r3 = r4[2];
      r6 = r3.jsx;
      if (!(r0)) {
        r3 = r4[0];
        r5 = r3.default;
        r3 = {};
        r10 = r3;
        r9 = r7;
        r8 = H.spread(r10, r9);
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r5, r3]);
      } else {
        r4 = r4[1];
        r5 = r4.default;
        r4 = {};
        r10 = r4;
        r9 = r7;
        r7 = H.spread(r10, r9);
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r5, r4]);
      }
      return r3;
    }, env);
  }

  return make1704(void 0);
};

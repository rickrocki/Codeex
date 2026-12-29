// Metro 194 · AppContainer
module.exports = function(H) {
  // F195
  function make195(env) {
    return H.capture(function module194(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      const value8 = dependencies[3];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      scope[3] = imported7;
      const get_default4 = value7.default;
      const get_create = get_default4.create;
      const value11 = {root: null};
      const value12 = {flex: 1};
      value11.root = value12;
      const value13 = Reflect.apply(get_create, get_default4, [value11]);
      scope[4] = value13;
      exports.default = make4447(scope);
      return void 0;
    }, env);
  }

  // F4447 · AppContainer
  function make4447(env) {
    return H.capture(function AppContainer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r1 = arg1;
      r5 = r1.children;
      r6 = r1.initialProps;
      r9 = r1.rootTag;
      r3 = r1.WrapperComponent;
      r8 = r1.rootViewStyle;
      r0 = null;
      r7 = r5;
      if (!(r3 == r0)) {
        r1 = r4[3];
        r2 = r1.jsx;
        r1 = {initialProps: null, children: null};
        r1.initialProps = r6;
        r1.children = r5;
        r0 = void 0;
        r7 = Reflect.apply(r2, r0, [r3, r1]);
      }
      r5 = r4[3];
      r3 = r5.jsx;
      r10 = r4[0];
      r6 = r4[1];
      r1 = r6[6];
      r0 = void 0;
      r1 = Reflect.apply(r10, r0, [r1]);
      r1 = r1.RootTagContext;
      r2 = r1.Provider;
      r1 = {value: null, children: null};
      r6 = r6[6];
      r6 = Reflect.apply(r10, r0, [r6]);
      r6 = r6.createRootTag;
      r6 = Reflect.apply(r6, r0, [r9]);
      r1.value = r6;
      r6 = r5.jsx;
      r5 = r4[2];
      r5 = r5.default;
      if (!(r8)) {
        r4 = r4[4];
        r8 = r4.root;
      }
      r4 = {style: null, pointerEvents: "box-none", children: null};
      r4.style = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  return make195(void 0);
};

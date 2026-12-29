// Metro 1636 · GestureHandlerRootView
module.exports = function(H) {
  // F1637
  function make1637(env) {
    return H.capture(function module1636(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11603(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[4];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[2] = value7;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[5];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[3] = value10;
      const value11 = dependencies[6];
      const imported8 = metroRequire(value11);
      scope[4] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {container: null};
      const value13 = {flex: 1};
      value12.container = value13;
      const value14 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[5] = value14;
      return void 0;
    }, env);
  }

  // F11603 · GestureHandlerRootView
  function make11603(env) {
    return H.capture(function GestureHandlerRootView(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r3 = arg1;
      r9 = r3.style;
      r12 = {};
      r0 = null;
      r10 = Object.setPrototypeOf({style: 0}, r0);
      r11 = r3;
      r8 = H.spread(r12, r11, r10);
      r1 = r7[4];
      r3 = r1.jsx;
      r2 = r7[2];
      r2 = r2.default;
      r6 = r1.jsx;
      r1 = r7[3];
      r5 = r1.default;
      if (!(!(r9 == r0))) {
        r1 = r7[5];
        r9 = r1.container;
      }
      r1 = {value: true, children: null};
      r4 = {style: null};
      r4.style = r9;
      r12 = r4;
      r11 = r8;
      r8 = H.spread(r12, r11);
      r8 = r7[0];
      r7 = r7[1];
      r7 = r7[7];
      r0 = void 0;
      r7 = Reflect.apply(r8, r0, [r7]);
      r7 = r7.getModuleId;
      r7 = Reflect.apply(r7, r0, []);
      H.own(r4, "moduleId", r7);
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  return make1637(void 0);
};

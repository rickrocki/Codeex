// Metro 192 · renderApplication
module.exports = function(H) {
  // F193
  function make193(env) {
    return H.capture(function module192(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4446(scope);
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
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      Reflect.apply(get_default3, imported5, [imported6]);
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      const value12 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[4] = value12;
      const value13 = dependencies[0];
      const imported9 = metroRequire(value13);
      const get_default5 = imported9.default;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      const value15 = Reflect.apply(get_default5, imported9, [imported10]);
      scope[5] = value15;
      const value16 = dependencies[4];
      const imported11 = metroRequire(value16);
      const get_default6 = imported11.default;
      const value17 = dependencies[7];
      const imported12 = metroRequire(value17);
      const value18 = Reflect.apply(get_default6, imported11, [imported12]);
      scope[6] = value18;
      const value19 = dependencies[8];
      metroRequire(value19);
      const value20 = dependencies[9];
      const imported13 = metroRequire(value20);
      scope[7] = imported13;
      return void 0;
    }, env);
  }

  // F4446 · renderApplication
  function make4446(env) {
    return H.capture(function renderApplication(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r6 = env;
      r3 = arg1;
      r13 = r3.RootComponent;
      r14 = r3.initialProps;
      r7 = r3.rootTag;
      r15 = r3.WrapperComponent;
      r12 = r3.rootViewStyle;
      r10 = r3.isLogBox;
      r4 = r3.debugName;
      r11 = r3.displayMode;
      r4 = r3.useOffscreen;
      r3 = r6[5];
      r5 = r3.default;
      r3 = "Expect to have a valid rootTag, instead got %s";
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r7, r3, r7]);
      r3 = r6[7];
      r9 = r3.jsx;
      r5 = r6[2];
      r8 = r5.default;
      r5 = {rootTag: null, WrapperComponent: null, rootViewStyle: null, initialProps: null, internal_excludeLogBox: null, children: null};
      r5.rootTag = r7;
      r5.WrapperComponent = r15;
      r5.rootViewStyle = r12;
      r2 = null;
      r12 = r14;
      if (!(!(r12 == r2))) {
        r15 = globalThis;
        r17 = H.globalValue("Object");
        r16 = r17.freeze;
        r15 = {};
        r12 = Reflect.apply(r16, r17, [r15]);
      }
      r5.initialProps = r12;
      r5.internal_excludeLogBox = r10;
      r12 = r3.jsx;
      r10 = {};
      r20 = r10;
      r19 = r14;
      r14 = H.spread(r20, r19);
      H.own(r10, "rootTag", r7);
      r10 = Reflect.apply(r12, r0, [r13, r10]);
      r5.children = r10;
      r9 = Reflect.apply(r9, r0, [r8, r5]);
      r1 = true;
      r8 = r9;
      if (!(!(r4 === r1))) {
        r8 = r9;
        if (!(r11 == r2)) {
          r4 = r6[6];
          r5 = r4.unstable_Activity;
          r4 = r3.jsx;
          r3 = r6[3];
          r3 = r3.default;
          r3 = r3.VISIBLE;
          r10 = "hidden";
          if (!(!(r11 === r3))) {
            r10 = "visible";
          }
          r3 = {mode: null, children: null};
          r3.mode = r10;
          r3.children = r9;
          r8 = Reflect.apply(r4, r0, [r5, r3]);
        }
      }
      r5 = r6[4];
      r4 = r5.renderElement;
      r3 = {element: null, rootTag: null};
      r3.element = r8;
      r8 = r6[0];
      r6 = r6[1];
      r6 = r6[10];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = r6.createRootTag;
      r6 = Reflect.apply(r6, r0, [r7]);
      r3.rootTag = r6;
      r3 = Reflect.apply(r4, r5, [r3]);
      return r0;
    }, env);
  }

  return make193(void 0);
};

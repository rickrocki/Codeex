// Metro 2879 · LocalAgentChatEmptyState
module.exports = function(H) {
  // F2880
  function make2880(env) {
    return H.capture(function module2879(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make18626(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18625(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {body: null, heroSlot: null, hero: null, hintBlock: null, hint: null};
      const value14 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 32, gap: 14};
      value13.body = value14;
      const value15 = {alignSelf: "stretch"};
      value13.heroSlot = value15;
      const value16 = {flexGrow: 0, flexShrink: 0, flexBasis: "auto", alignSelf: "stretch"};
      value13.hero = value16;
      const value17 = {alignItems: "center", gap: 10};
      value13.hintBlock = value17;
      const value18 = {fontSize: 13, lineHeight: 20, textAlign: "center"};
      value13.hint = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[8] = value19;
      return void 0;
    }, env);
  }

  // F18625 · LocalAgentChatEmptyState
  function make18625(env) {
    return H.capture(function LocalAgentChatEmptyState(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      r0 = null;
      return r0;
    }, env);
  }

  // F18626 · _temp
  function make18626(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_ensureLocalAgentConfigLoaded = value4.ensureLocalAgentConfigLoaded;
      get_ensureLocalAgentConfigLoaded();
      return void 0;
    }, env);
  }

  // F29438 · style
  function make29438(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r4 = r1[0];
      r3 = r1[1];
      r1 = r3[14];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.localAgentStyles;
      r5 = r1.outlineButton;
      r1 = [];
      r1[0] = r5;
      r5 = {borderColor: null, backgroundColor: null};
      r6 = env;
      r6 = r6[0];
      r7 = r6.border;
      r5.borderColor = r7;
      r6 = r6.surface;
      r5.backgroundColor = r6;
      r1[1] = r5;
      if (r2) {
        r3 = r3[14];
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  return make2880(void 0);
};

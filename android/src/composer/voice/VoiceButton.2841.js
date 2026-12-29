// Metro 2841 · VoiceButton
module.exports = function(H) {
  // F2842
  function make2842(env) {
    return H.capture(function module2841(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18490(scope);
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
      const value13 = {slot: null};
      const value14 = {position: "relative"};
      value13.slot = value14;
      const value15 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value15;
      return void 0;
    }, env);
  }

  // F18490 · VoiceButton
  function make18490(env) {
    return H.capture(function VoiceButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r0 = null;
      return r0;
    }, env);
  }

  // F29300 · t2
  function make29300(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[1];
      r2 = "transcribe";
      if (!(!(r3 === r2))) {
        r3 = arg1;
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[9];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        if (!(r3)) {
          r3 = r2.endVoiceDictation;
          r3 = Reflect.apply(r3, r0, []);
        } else {
          r2 = r2.beginVoiceDictation;
          r1 = r1[0];
          r1 = Reflect.apply(r2, r0, [r1]);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2842(void 0);
};

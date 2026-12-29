// Metro 2210 · SponsorDialog
module.exports = function(H) {
  // F2211
  function make2211(env) {
    return H.capture(function module2210(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make15608(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15607(scope);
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {page: null, intro: null, freePolicy: null, policy: null, rewardBox: null, rewardWrap: null, cryptoToggle: null, cryptoToggleLabel: null, cryptoBody: null, qrWrap: null, qrBox: null, qr: null, chipRow: null, chip: null, chipText: null, addressBox: null, addressLabel: null, address: null, usdtTitle: null, note: null};
      const value11 = {width: "100%"};
      value10.page = value11;
      const value12 = {fontSize: 14, lineHeight: 21, textAlign: "center"};
      value10.intro = value12;
      const value13 = {fontSize: 13, lineHeight: 20, marginTop: 16};
      value10.freePolicy = value13;
      const value14 = {fontSize: 12, lineHeight: 18, marginTop: 10};
      value10.policy = value14;
      const value15 = {borderWidth: null, borderRadius: 10, borderCurve: "continuous", padding: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderWidth = get_hairlineWidth;
      value10.rewardBox = value15;
      const value16 = {alignSelf: "center", alignItems: "center", justifyContent: "center", marginTop: 12};
      value10.rewardWrap = value16;
      const value17 = {minHeight: 44, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4, marginTop: 24};
      value10.cryptoToggle = value17;
      const value18 = {fontSize: 12, lineHeight: 17};
      value10.cryptoToggleLabel = value18;
      const value19 = {width: "100%"};
      value10.cryptoBody = value19;
      const value20 = {alignItems: "center", marginTop: 16};
      value10.qrWrap = value20;
      const value21 = {width: 176, height: 176, borderRadius: 8, borderCurve: "continuous", padding: 8, alignItems: "center", justifyContent: "center"};
      value10.qrBox = value21;
      const value22 = {width: "100%", height: "100%"};
      value10.qr = value22;
      const value23 = {flexDirection: "row", justifyContent: "center", gap: 8, marginTop: 20};
      value10.chipRow = value23;
      const value24 = {borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3};
      value10.chip = value24;
      const value25 = {fontSize: 12, lineHeight: 17, fontWeight: "500"};
      value10.chipText = value25;
      const value26 = {borderWidth: null, borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10, marginTop: 20};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value26.borderWidth = get_hairlineWidth2;
      value10.addressBox = value26;
      const value27 = {fontSize: 12, lineHeight: 17};
      value10.addressLabel = value27;
      const value28 = {fontSize: 11, lineHeight: 16, marginTop: 2};
      value10.address = value28;
      const value29 = {fontSize: 15, fontWeight: "700", marginTop: 8};
      value10.usdtTitle = value29;
      const value30 = {fontSize: 14, lineHeight: 21, textAlign: "center", marginTop: 28};
      value10.note = value30;
      const value31 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[7] = value31;
      return void 0;
    }, env);
  }

  // F15607 · SponsorDialog
  function make15607(env) {
    return H.capture(function SponsorDialog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49;
      r0 = null;
      return r0;
    }, env);
  }

  // F15608 · _temp
  function make15608(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F26084 · t17
  function make26084(env) {
    return H.capture(function t17() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[6];
      return value(value2);
    }, env);
  }

  return make2211(void 0);
};

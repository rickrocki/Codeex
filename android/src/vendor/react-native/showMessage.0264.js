// Metro 264 · showMessage
module.exports = function(H) {
  // F265
  function make265(env) {
    return H.capture(function module264(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      scope[3] = value7;
      const value8 = {dark: null, default: null};
      const value9 = {load: null, refresh: null, error: null};
      const value10 = {backgroundColor: "#fafafa", textColor: "#242526"};
      value9.load = value10;
      const value11 = {backgroundColor: "#2584e8", textColor: "#ffffff"};
      value9.refresh = value11;
      const value12 = {backgroundColor: "#1065AF", textColor: "#ffffff"};
      value9.error = value12;
      value8.dark = value9;
      const value13 = {load: null, refresh: null, error: null};
      const value14 = {backgroundColor: "#404040", textColor: "#ffffff"};
      value13.load = value14;
      const value15 = {backgroundColor: "#2584e8", textColor: "#ffffff"};
      value13.refresh = value15;
      const value16 = {backgroundColor: "#1065AF", textColor: "#ffffff"};
      value13.error = value16;
      value8.default = value13;
      scope[4] = value8;
      const value17 = {showMessage: null, hide: null};
      value17.showMessage = make4679(scope);
      value17.hide = make4680(scope);
      exports.default = value17;
      return void 0;
    }, env);
  }

  // F4679 · showMessage
  function make4679(env) {
    return H.capture(function showMessage(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r3 = r4[3];
      r2 = r3.default;
      if (r2) {
        r5 = r4[0];
        r2 = r4[1];
        r2 = r2[3];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.getColorScheme;
        r5 = Reflect.apply(r2, r0, []);
        r2 = "dark";
        if (!(r5 === r2)) {
          r2 = r4[4];
          r5 = r2.default;
        } else {
          r2 = r4[4];
          r5 = r2.dark;
        }
        r2 = arg2;
        r5 = r5[r2];
        r8 = void 0;
        r2 = void 0;
        if (r5) {
          r6 = r4[2];
          r7 = r6.default;
          r4 = r5.backgroundColor;
          r2 = Reflect.apply(r7, r0, [r4]);
          r6 = r6.default;
          r5 = r5.textColor;
          r8 = Reflect.apply(r6, r0, [r5]);
        }
        r4 = arg3;
        r7 = null;
        r1 = r4 == r7;
        r6 = void 0;
        if (!(r1)) {
          r6 = r4.dismissButton;
        }
        if (!(!(r6 == r7))) {
          r6 = false;
        }
        r5 = r3.default;
        r4 = r5.showMessage;
        r3 = null;
        if (!(!(typeof r8 === "number"))) {
          r3 = r8;
        }
        r7 = null;
        if (!(!(typeof r2 === "number"))) {
          r7 = r2;
        }
        r12 = arg1;
        r13 = r5;
        r11 = r3;
        r10 = r7;
        r9 = r6;
        r2 = Reflect.apply(r4, r13, [r12, r11, r10, r9]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4680 · hide
  function make4680(env) {
    return H.capture(function hide() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[3];
      r2 = r1.default;
      if (r2) {
        r2 = r1.default;
        r1 = r2.hide;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make265(void 0);
};

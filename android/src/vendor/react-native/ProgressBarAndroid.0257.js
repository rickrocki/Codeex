// Metro 257 · ProgressBarAndroid
module.exports = function(H) {
  // F258
  function make258(env) {
    return H.capture(function module257(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      const value6 = dependencies[3];
      metroRequire(value6);
      exports.default = make4655(scope);
      return void 0;
    }, env);
  }

  // F4655 · ProgressBarAndroid
  function make4655(env) {
    return H.capture(function ProgressBarAndroid(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arg1;
      r5 = r6.ref;
      r9 = r6.styleAttr;
      r1 = void 0;
      if (!(!(r9 === r1))) {
        r9 = "Normal";
      }
      r8 = r6.indeterminate;
      if (!(!(r8 === r1))) {
        r8 = true;
      }
      r7 = r6.animating;
      if (!(!(r7 === r1))) {
        r7 = true;
      }
      r2 = env;
      r12 = {};
      r0 = null;
      r10 = Object.setPrototypeOf({ref: 0, styleAttr: 0, indeterminate: 0, animating: 0}, r0);
      r11 = r6;
      r11 = H.spread(r12, r11, r10);
      r3 = r2[1];
      r4 = r3.jsx;
      r2 = r2[0];
      r3 = r2.default;
      r2 = {styleAttr: null, indeterminate: null, animating: null};
      r2.styleAttr = r9;
      r2.indeterminate = r8;
      r2.animating = r7;
      r12 = r2;
      r6 = H.spread(r12, r11);
      H.own(r2, "ref", r5);
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  return make258(void 0);
};

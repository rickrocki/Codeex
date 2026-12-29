// Metro 1435 · CodeScanner
module.exports = function(H) {
  // F1436
  function make1436(env) {
    return H.capture(function module1435(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CodeScanner = make10025(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      return void 0;
    }, env);
  }

  // F10025 · CodeScanner
  function make10025(env) {
    return H.capture(function CodeScanner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r5 = arg1;
      r8 = r5.isActive;
      r9 = r5.style;
      r12 = {};
      r1 = null;
      r10 = Object.setPrototypeOf({isActive: 0, style: 0}, r1);
      r11 = r5;
      r5 = H.spread(r12, r11, r10);
      r3 = r4[0];
      r2 = r4[1];
      r6 = r2[3];
      r0 = void 0;
      r6 = Reflect.apply(r3, r0, [r6]);
      r7 = r6.useCameraDevice;
      r6 = "back";
      r6 = Reflect.apply(r7, r0, [r6]);
      r7 = r2[4];
      r7 = Reflect.apply(r3, r0, [r7]);
      r7 = r7.useBarcodeScannerOutput;
      r7 = Reflect.apply(r7, r0, [r5]);
      if (!(r6 == r1)) {
        r4 = r4[2];
        r4 = r4.jsx;
        r2 = r2[3];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.Camera;
        r2 = {style: null, isActive: null, device: null, outputs: null, onError: null};
        r2.style = r9;
        r2.isActive = r8;
        r2.device = r6;
        r6 = [];
        r6[0] = r7;
        r2.outputs = r6;
        r5 = r5.onError;
        r2.onError = r5;
        r2 = Reflect.apply(r4, r0, [r3, r2]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r12 = "No Camera device available!";
      r13 = r3;
      r2 = Reflect.construct(r4, [r12]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  return make1436(void 0);
};

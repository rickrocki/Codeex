// Metro 439 · showActionSheetWithOptions
module.exports = function(H) {
  // F440
  function make440(env) {
    return H.capture(function module439(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const value5 = {showActionSheetWithOptions: null, showShareActionSheetWithOptions: null, dismissActionSheet: null};
      value5.showActionSheetWithOptions = make5461(scope);
      value5.showShareActionSheetWithOptions = make5462(scope);
      value5.dismissActionSheet = make5463(scope);
      exports.default = value5;
      return void 0;
    }, env);
  }

  // F5461 · showActionSheetWithOptions
  function make5461(env) {
    return H.capture(function showActionSheetWithOptions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r4 = env;
      r12 = arg1;
      r6 = r4[0];
      r5 = r4[1];
      r7 = r5[2];
      r2 = void 0;
      r9 = Reflect.apply(r6, r2, [r7]);
      r0 = typeof r12 === "object";
      if (!(!(typeof r12 === "object"))) {
        r1 = null;
        r0 = r12 !== r1;
      }
      r7 = arg2;
      r8 = "Options must be a valid object";
      r8 = Reflect.apply(r9, r2, [r0, r8]);
      r8 = r5[2];
      r9 = Reflect.apply(r6, r2, [r8]);
      r8 = "Must provide a valid callback";
      r0 = typeof r7 === "function";
      r8 = Reflect.apply(r9, r2, [r0, r8]);
      r8 = r5[2];
      r10 = Reflect.apply(r6, r2, [r8]);
      r4 = r4[2];
      r9 = r4.default;
      r8 = "ActionSheetManager doesn't exist";
      r8 = Reflect.apply(r10, r2, [r9, r8]);
      r11 = r12.tintColor;
      r13 = r12.cancelButtonTintColor;
      r14 = r12.disabledButtonTintColor;
      r10 = r12.destructiveButtonIndex;
      r17 = {};
      r0 = null;
      r15 = Object.setPrototypeOf({tintColor: 0, cancelButtonTintColor: 0, disabledButtonTintColor: 0, destructiveButtonIndex: 0}, r0);
      r16 = r12;
      r12 = H.spread(r17, r16, r15);
      r8 = globalThis;
      r9 = H.globalValue("Array");
      r8 = r9.isArray;
      r9 = Reflect.apply(r8, r9, [r10]);
      r8 = r10;
      if (!(r9)) {
        r8 = null;
        if (!(!(typeof r10 === "number"))) {
          r9 = [];
          r9[0] = r10;
          r8 = r9;
        }
      }
      r9 = r5[3];
      r10 = Reflect.apply(r6, r2, [r9]);
      r9 = r10.default;
      r11 = Reflect.apply(r9, r10, [r11]);
      r9 = r5[3];
      r10 = Reflect.apply(r6, r2, [r9]);
      r9 = r10.default;
      r10 = Reflect.apply(r9, r10, [r13]);
      r9 = r5[3];
      r13 = Reflect.apply(r6, r2, [r9]);
      r9 = r13.default;
      r9 = Reflect.apply(r9, r13, [r14]);
      r13 = r5[2];
      r14 = Reflect.apply(r6, r2, [r13]);
      r1 = r11 == r0;
      if (!(r1)) {
        r1 = typeof r11 === "number";
      }
      r13 = "Unexpected color given for ActionSheetIOS.showActionSheetWithOptions tintColor";
      r13 = Reflect.apply(r14, r2, [r1, r13]);
      r13 = r5[2];
      r14 = Reflect.apply(r6, r2, [r13]);
      r1 = r10 == r0;
      if (!(r1)) {
        r1 = typeof r10 === "number";
      }
      r13 = "Unexpected color given for ActionSheetIOS.showActionSheetWithOptions cancelButtonTintColor";
      r13 = Reflect.apply(r14, r2, [r1, r13]);
      r5 = r5[2];
      r6 = Reflect.apply(r6, r2, [r5]);
      r0 = r9 == r0;
      if (!(r0)) {
        r0 = typeof r9 === "number";
      }
      r5 = "Unexpected color given for ActionSheetIOS.showActionSheetWithOptions disabledButtonTintColor";
      r5 = Reflect.apply(r6, r2, [r0, r5]);
      r6 = r4.default;
      r5 = r6.showActionSheetWithOptions;
      r4 = {};
      r17 = r4;
      r16 = r12;
      r12 = H.spread(r17, r16);
      H.own(r4, "tintColor", r11);
      H.own(r4, "cancelButtonTintColor", r10);
      H.own(r4, "disabledButtonTintColor", r9);
      H.own(r4, "destructiveButtonIndices", r8);
      r4 = Reflect.apply(r5, r6, [r4, r7]);
      return r2;
    }, env);
  }

  // F5462 · showShareActionSheetWithOptions
  function make5462(env) {
    return H.capture(function showShareActionSheetWithOptions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = env;
      r8 = arg1;
      r10 = r3[0];
      r9 = r3[1];
      r4 = r9[2];
      r1 = void 0;
      r5 = Reflect.apply(r10, r1, [r4]);
      r0 = typeof r8 === "object";
      if (!(!(typeof r8 === "object"))) {
        r2 = null;
        r0 = r8 !== r2;
      }
      r7 = arg2;
      r6 = arg3;
      r4 = "Options must be a valid object";
      r4 = Reflect.apply(r5, r1, [r0, r4]);
      r4 = r9[2];
      r5 = Reflect.apply(r10, r1, [r4]);
      r4 = "Must provide a valid failureCallback";
      r0 = typeof r7 === "function";
      r4 = Reflect.apply(r5, r1, [r0, r4]);
      r4 = r9[2];
      r5 = Reflect.apply(r10, r1, [r4]);
      r4 = "Must provide a valid successCallback";
      r0 = typeof r6 === "function";
      r4 = Reflect.apply(r5, r1, [r0, r4]);
      r4 = r9[2];
      r11 = Reflect.apply(r10, r1, [r4]);
      r3 = r3[2];
      r5 = r3.default;
      r4 = "ActionSheetManager doesn't exist";
      r4 = Reflect.apply(r11, r1, [r5, r4]);
      r5 = r3.default;
      r4 = r5.showShareActionSheetWithOptions;
      r3 = {};
      r14 = r3;
      r13 = r8;
      r11 = H.spread(r14, r13);
      r9 = r9[3];
      r10 = Reflect.apply(r10, r1, [r9]);
      r9 = r10.default;
      r8 = r8.tintColor;
      r8 = Reflect.apply(r9, r10, [r8]);
      H.own(r3, "tintColor", r8);
      r3 = Reflect.apply(r4, r5, [r3, r7, r6]);
      return r1;
    }, env);
  }

  // F5463 · dismissActionSheet
  function make5463(env) {
    return H.capture(function dismissActionSheet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[2];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r2]);
      r1 = r1[2];
      r3 = r1.default;
      r2 = "ActionSheetManager doesn't exist";
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      r2 = r1.default;
      r2 = r2.dismissActionSheet;
      if (!(!(typeof r2 === "function"))) {
        r2 = r1.default;
        r1 = r2.dismissActionSheet;
        r1 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  return make440(void 0);
};

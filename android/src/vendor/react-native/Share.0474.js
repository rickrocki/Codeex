// Metro 474 · Share
module.exports = function(H) {
  // F475
  function make475(env) {
    return H.capture(function module474(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value6 = dependencies[0];
      const imported5 = metroRequire(value6);
      const get_default3 = imported5.default;
      const value7 = dependencies[3];
      const imported6 = metroRequire(value7);
      const value8 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value8;
      const fn_Share = make5550(void 0);
      const fn_share = make5551(scope);
      H.own(fn_Share, "share", fn_share, false);
      H.own(fn_Share, "sharedAction", "sharedAction");
      H.own(fn_Share, "dismissedAction", "dismissedAction");
      exports.default = fn_Share;
      return void 0;
    }, env);
  }

  // F5550 · Share
  function make5550(env) {
    return H.capture(function Share() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F5551 · share
  function make5551(env) {
    return H.capture(function share(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = {};
      }
      r4 = env;
      r7 = arg1;
      r6 = r4[0];
      r5 = r4[1];
      r8 = r5[4];
      r9 = Reflect.apply(r6, r1, [r8]);
      r0 = typeof r7 === "object";
      if (!(!(typeof r7 === "object"))) {
        r2 = null;
        r0 = r7 !== r2;
      }
      r8 = "Content to share must be a valid object";
      r8 = Reflect.apply(r9, r1, [r0, r8]);
      r8 = r5[4];
      r9 = Reflect.apply(r6, r1, [r8]);
      r8 = r7.url;
      r0 = typeof r8 === "string";
      if (!(typeof r8 === "string")) {
        r8 = r7.message;
        r0 = typeof r8 === "string";
      }
      r8 = "At least one of URL or message is required";
      r8 = Reflect.apply(r9, r1, [r0, r8]);
      r8 = r5[4];
      r9 = Reflect.apply(r6, r1, [r8]);
      r0 = typeof r3 === "object";
      if (!(!(typeof r3 === "object"))) {
        r2 = null;
        r0 = r3 !== r2;
      }
      r8 = "Options must be a valid object";
      r8 = Reflect.apply(r9, r1, [r0, r8]);
      r8 = r5[4];
      r10 = Reflect.apply(r6, r1, [r8]);
      r4 = r4[2];
      r9 = r4.default;
      r8 = "ShareModule should be registered on Android.";
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r5 = r5[4];
      r6 = Reflect.apply(r6, r1, [r5]);
      r5 = r7.title;
      r0 = null;
      r0 = r5 == r0;
      if (!(r0)) {
        r5 = r7.title;
        r0 = typeof r5 === "string";
      }
      r5 = "Invalid title: title should be a string.";
      r5 = Reflect.apply(r6, r1, [r0, r5]);
      r6 = {title: null, message: null};
      r5 = r7.title;
      r6.title = r5;
      r8 = r7.message;
      r5 = void 0;
      if (!(!(typeof r8 === "string"))) {
        r5 = r7.message;
      }
      r6.message = r5;
      r5 = r4.default;
      r4 = r5.share;
      r3 = r3.dialogTitle;
      r5 = Reflect.apply(r4, r5, [r6, r3]);
      r4 = r5.then;
      r3 = make19937(r1);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F19937
  function make19937(env) {
    return H.capture(function fn19937(arg1) {
      "use strict";
      const value = {activityType: null};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  return make475(void 0);
};

// Metro 176 · Alert
module.exports = function(H) {
  // F177
  function make177(env) {
    return H.capture(function module176(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const fn_Alert = make4384(void 0);
      const fn_alert = make4385(scope);
      H.own(fn_Alert, "alert", fn_alert, false);
      const fn_prompt = make4386(void 0);
      H.own(fn_Alert, "prompt", fn_prompt, false);
      exports.default = fn_Alert;
      return void 0;
    }, env);
  }

  // F4384 · Alert
  function make4384(env) {
    return H.capture(function Alert() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return H.objectOf(get_prototype);
    }, env);
  }

  // F4385 · alert
  function make4385(env) {
    return H.capture(function alert(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r7 = env;
      r5 = H.scope(null);
      r6 = arg4;
      r5[0] = r6;
      r8 = r7[0];
      r7 = r7[1];
      r7 = r7[2];
      r3 = void 0;
      r7 = Reflect.apply(r8, r3, [r7]);
      r9 = r7.default;
      if (!(r9)) {
        return r3;
      }
      r10 = arg1;
      r7 = r9.getConstants;
      r7 = Reflect.apply(r7, r9, []);
      r5[1] = r7;
      if (!(r10)) {
        r10 = "";
      }
      r7 = arg2;
      r8 = {title: null, message: null, cancelable: false};
      r8.title = r10;
      if (!(r7)) {
        r7 = "";
      }
      r8.message = r7;
      r2 = null;
      if (!(r6 == r2)) {
        r7 = r6.cancelable;
        r4 = true;
        if (!(!(r7 === r4))) {
          r6 = r6.cancelable;
          r8.cancelable = r6;
        }
      }
      r7 = arg3;
      if (!(r7)) {
        r11 = [];
        r6 = {text: "OK"};
        r11[0] = r6;
      } else {
        r6 = r7.slice;
        r0 = 3;
        r1 = 0;
        r11 = Reflect.apply(r6, r7, [r1, r0]);
      }
      r6 = r11.pop;
      r7 = Reflect.apply(r6, r11, []);
      r5[2] = r7;
      r6 = r11.pop;
      r6 = Reflect.apply(r6, r11, []);
      r5[3] = r6;
      r10 = r11.pop;
      r10 = Reflect.apply(r10, r11, []);
      r5[4] = r10;
      if (r10) {
        r10 = r10.text;
        if (!(r10)) {
          r10 = "";
        }
        r8.buttonNeutral = r10;
      }
      if (r6) {
        r6 = r6.text;
        if (!(r6)) {
          r6 = "";
        }
        r8.buttonNegative = r6;
      }
      if (r7) {
        r6 = r7.text;
        r2 = r6 != r2;
        r12 = "OK";
        r6 = r12;
        if (r2) {
          r11 = r7.text;
          r10 = "";
          r6 = r12;
          if (!(r11 === r10)) {
            r6 = r7.text;
          }
        }
        r8.buttonPositive = r6;
      }
      r7 = r9.showAlert;
      r6 = make19514(r3);
      r5 = make19513(r5);
      r5 = Reflect.apply(r7, r9, [r8, r6, r5]);
      return r3;
    }, env);
  }

  // F4386 · prompt
  function make4386(env) {
    return H.capture(function prompt(arg1, arg2, arg3) {
      "use strict";
      return void 0;
    }, env);
  }

  // F19513 · onAction
  function make19513(env) {
    return H.capture(function onAction(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = arg1;
            r2 = r1[1];
            r3 = r2.buttonClicked;
            if (r4 === r3) { block = 66; continue; }
            r3 = r2.dismissed;
            if (!(r4 === r3)) { block = 172; continue; }
            r4 = r1[0];
            r3 = r4;
            if (!r3) { block = 51; continue; }
            r3 = r4.onDismiss;
          case 51:
            if (!r3) { block = 172; continue; }
            r3 = r4.onDismiss;
            r3 = Reflect.apply(r3, r4, []);
            block = 172; continue;
          case 66:
            r3 = arg2;
            r4 = r2.buttonNeutral;
            if (r3 === r4) { block = 149; continue; }
            r4 = r2.buttonNegative;
            if (r3 === r4) { block = 124; continue; }
            r2 = r2.buttonPositive;
            if (!(r3 === r2)) { block = 172; continue; }
            r3 = r1[2];
            r0 = null;
            if (r3 == r0) { block = 172; continue; }
            r2 = r3.onPress;
            if (r2 == r0) { block = 172; continue; }
            r2 = Reflect.apply(r2, r3, []);
            block = 172; continue;
          case 124:
            r3 = r1[3];
            r0 = null;
            if (r3 == r0) { block = 172; continue; }
            r2 = r3.onPress;
            if (r2 == r0) { block = 172; continue; }
            r2 = Reflect.apply(r2, r3, []);
            block = 172; continue;
          case 149:
            r2 = r1[4];
            r0 = null;
            if (r2 == r0) { block = 172; continue; }
            r1 = r2.onPress;
            if (r1 == r0) { block = 172; continue; }
            r1 = Reflect.apply(r1, r2, []);
          case 172:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19514 · onError
  function make19514(env) {
    return H.capture(function onError(arg1) {
      "use strict";
      const global_console = H.globalValue("console");
      const get_warn = global_console.warn;
      return Reflect.apply(get_warn, global_console, [arg1]);
    }, env);
  }

  return make177(void 0);
};

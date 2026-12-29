// Metro 789 · updatePropsJS
module.exports = function(H) {
  // F790
  function make790(env) {
    return H.capture(function module789(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports._updatePropsJS = void 0;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make6947(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "createJSReanimatedModule", value2]);
      exports._updatePropsJS = make6948(scope);
      scope[2] = make6949(void 0);
      scope[3] = make6950(scope);
      scope[4] = "[dir]:not(html):not(body)";
      scope[5] = make6951(scope);
      return void 0;
    }, env);
  }

  // F6947 · get
  function make6947(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.createJSReanimatedModule;
    }, env);
  }

  // F6948 · _updatePropsJS
  function make6948(env) {
    return H.capture(function _updatePropsJS(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = H.scope(null);
            r7 = arg1;
            r9[0] = r7;
            r6 = arg2;
            if (!r6) { block = 998; continue; }
            r5 = r6.getAnimatableRef;
            r13 = r6;
            if (!r5) { block = 44; continue; }
            r5 = r6.getAnimatableRef;
            r13 = Reflect.apply(r5, r6, []);
          case 44:
            r9[1] = r13;
            r12 = globalThis;
            r6 = H.globalValue("Object");
            r5 = r6.keys;
            r8 = Reflect.apply(r5, r6, [r7]);
            r7 = r8.reduce;
            r6 = [];
            r5 = {};
            r6[0] = r5;
            r5 = {};
            r6[1] = r5;
            r5 = make20818(r9);
            r7 = Reflect.apply(r7, r8, [r5, r6]);
            r6 = r7;
            r5 = H.begin(r6);
            step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
            r7 = r5;
            r2 = void 0;
            r3 = r7 === r2;
            r8 = void 0;
            if (r3) { block = 126; continue; }
            r8 = r6;
          case 126:
            r9[2] = r8;
            if (r3) { block = 136; continue; }
            H.close(r5, false);
          case 136:
            r10 = env;
            r7 = arg3;
            r6 = r10[0];
            r5 = r10[1];
            r11 = r5[1];
            r11 = Reflect.apply(r6, r2, [r11]);
            r11 = r11.createReactDOMStyle;
            if (r11 === r2) { block = 192; continue; }
            r11 = "nodeType";
            r3 = r11 in r13;
            if (!r3) { block = 192; continue; }
            r11 = r13.style;
            if (!(r11 === r2)) { block = 499; continue; }
          case 192:
            r11 = r13.setNativeProps;
            if (typeof r11 === "function") { block = 375; continue; }
            r11 = r13.props;
            if (!r11) { block = 246; continue; }
            r15 = H.globalValue("Object");
            r14 = r15.keys;
            r11 = r13.props;
            r11 = Reflect.apply(r14, r15, [r11]);
            r11 = r11.length;
            r0 = 0;
            if (r11 > r0) { block = 334; continue; }
          case 246:
            r11 = "className";
            r3 = r11 in r13;
            r17 = "";
            if (!r3) { block = 281; continue; }
            r3 = null;
            r3 = r13 == r3;
            r11 = void 0;
            if (r3) { block = 278; continue; }
            r11 = r13.className;
          case 278:
            r17 = r11;
          case 281:
            r11 = r5[2];
            r11 = Reflect.apply(r6, r2, [r11]);
            r15 = r11.logger;
            r14 = r15.warn;
            r11 = H.globalValue("HermesInternal");
            r16 = r11.concat;
            r11 = "It's not possible to manipulate the component ";
            r11 = Reflect.apply(r16, r11, [r17]);
            r11 = Reflect.apply(r14, r15, [r11]);
            block = 998; continue;
          case 334:
            r15 = H.globalValue("Object");
            r14 = r15.keys;
            r11 = r13.props;
            r14 = Reflect.apply(r14, r15, [r11]);
            r11 = r14.forEach;
            r9 = make20819(r9);
            r9 = Reflect.apply(r11, r14, [r9]);
            block = 998; continue;
          case 375:
            r9 = r10[2];
            if (typeof r9 === "function") { block = 397; continue; }
            r21 = "Trying to call a non-function";
            r9 = H.invalid(r21);
          case 397:
            if (!r7) { block = 417; continue; }
            r9 = r13.setNativeProps;
            r3 = null;
            if (r9 == r3) { block = 417; continue; }
            r9 = Reflect.apply(r9, r13, [r8]);
          case 417:
            r9 = r13.previousStyle;
            if (r9) { block = 430; continue; }
            r9 = {};
            block = 436; continue;
          case 430:
            r9 = r13.previousStyle;
          case 436:
            r14 = {};
            r21 = r14;
            r20 = r9;
            r9 = H.spread(r21, r20);
            r21 = r14;
            r20 = r8;
            r9 = H.spread(r21, r20);
            r13.previousStyle = r14;
            r11 = r13.setNativeProps;
            r3 = null;
            if (r11 == r3) { block = 998; continue; }
            r9 = {style: null};
            r9.style = r14;
            r9 = Reflect.apply(r11, r13, [r9]);
            block = 998; continue;
          case 499:
            r9 = "children";
            r3 = r9 in r8;
            if (!r3) { block = 526; continue; }
            r11 = r8.children;
            r13.textContent = r11;
            r3 = delete r8[r9];
          case 526:
            r9 = r10[3];
            if (typeof r9 === "function") { block = 548; continue; }
            r21 = "Trying to call a non-function";
            r9 = H.invalid(r21);
          case 548:
            r9 = r13.previousStyle;
            if (r9) { block = 561; continue; }
            r9 = {};
            block = 567; continue;
          case 561:
            r9 = r13.previousStyle;
          case 567:
            r11 = {};
            r21 = r11;
            r20 = r9;
            r9 = H.spread(r21, r20);
            r21 = r11;
            r20 = r8;
            r8 = H.spread(r21, r20);
            r13.previousStyle = r11;
            r8 = r5[1];
            r8 = Reflect.apply(r6, r2, [r8]);
            r8 = r8.createReactDOMStyle;
            r3 = null;
            if (r8 == r3) { block = 998; continue; }
            if (r7) { block = 866; continue; }
            r7 = r11.shadowColor;
            r7 = r11.shadowOpacity;
            r7 = r11.shadowOffset;
            r7 = r11.shadowRadius;
            r21 = {};
            r19 = Object.setPrototypeOf({shadowColor: 0, shadowOpacity: 0, shadowOffset: 0, shadowRadius: 0}, r3);
            r20 = r11;
            r9 = H.spread(r21, r20, r19);
            r7 = r5[1];
            r7 = Reflect.apply(r6, r2, [r7]);
            r8 = r7.createReactDOMStyle;
            r7 = r10[5];
            if (typeof r7 === "function") { block = 706; continue; }
            r21 = "Trying to call a non-function";
            r7 = H.invalid(r21);
          case 706:
            r7 = "closest";
            r4 = r7 in r13;
            r15 = "ltr";
            r7 = r15;
            if (!r4) { block = 816; continue; }
            r14 = r13.getAttribute;
            r17 = "dir";
            r16 = Reflect.apply(r14, r13, [r17]);
            r14 = "auto";
            r18 = r13;
            if (!(r16 === r14)) { block = 758; continue; }
            r18 = r13.parentElement;
          case 758:
            r4 = r18 == r3;
            r14 = void 0;
            if (r4) { block = 802; continue; }
            r16 = r18.closest;
            r10 = r10[4];
            r16 = Reflect.apply(r16, r18, [r10]);
            r4 = r16 == r3;
            r14 = void 0;
            if (r4) { block = 802; continue; }
            r10 = r16.getAttribute;
            r14 = Reflect.apply(r10, r16, [r17]);
          case 802:
            r10 = "rtl";
            r7 = r15;
            if (!(r14 === r10)) { block = 816; continue; }
            r7 = r10;
          case 816:
            r10 = Reflect.apply(r8, r2, [r9, r7]);
            r8 = r10;
            r9 = H.keys(r8); r1 = 0; r0 = r9 && r9.length;
            if (r9 === void 0) { block = 998; continue; }
          case 836:
            r7 = r9[r1++];
            if (r7 === void 0) { block = 998; continue; }
            r16 = r7;
            r15 = r13.style;
            r14 = r10[r16];
            r15[r16] = r14;
            block = 836; continue;
          case 866:
            r5 = r5[1];
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.createReactDOMStyle;
            r10 = Reflect.apply(r5, r2, [r11]);
            r8 = r11;
            r6 = "text";
            r5 = "INPUT";
            r9 = H.keys(r8); r1 = 0; r0 = r9 && r9.length;
            if (r9 === void 0) { block = 998; continue; }
          case 907:
            r7 = r9[r1++];
            if (r7 === void 0) { block = 998; continue; }
            r17 = r7;
            r4 = r17 in r10;
            if (r4) { block = 932; continue; }
            r15 = r11[r17];
            block = 936; continue;
          case 932:
            r15 = r10[r17];
          case 936:
            if (r15 == r3) { block = 907; continue; }
            r14 = r13.nodeName;
            if (!(r14 === r5)) { block = 954; continue; }
            if (r17 === r6) { block = 979; continue; }
          case 954:
            r16 = r13.setAttribute;
            r14 = H.globalValue("String");
            r14 = Reflect.apply(r14, r2, [r15]);
            r14 = Reflect.apply(r16, r13, [r17, r14]);
            block = 907; continue;
          case 979:
            r14 = H.globalValue("String");
            r14 = Reflect.apply(r14, r2, [r15]);
            r13.value = r14;
            block = 907; continue;
          case 998:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F6949 · setNativeProps
  function make6949(env) {
    return H.capture(function setNativeProps(arg1, arg2, arg3) {
      "use strict";
    }, env);
  }

  // F6950 · updatePropsDOM
  function make6950(env) {
    return H.capture(function updatePropsDOM(arg1, arg2, arg3) {
      "use strict";
    }, env);
  }

  // F6951 · getWritingDirection
  function make6951(env) {
    return H.capture(function getWritingDirection(arg1) {
      "use strict";
    }, env);
  }

  // F20818
  function make20818(env) {
    return H.capture(function fn20818(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r5 = arg2;
      r2 = env;
      r2 = r2[0];
      r4 = r2[r5];
      r0 = 0;
      if (!(!(typeof r4 === "function"))) {
        r0 = 1;
      }
      r2 = arg1;
      r3 = r2[r0];
      r3[r5] = r4;
      return r2;
    }, env);
  }

  // F20819
  function make20819(env) {
    return H.capture(function fn20819(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r6 = arg1;
      r2 = r3[2];
      r1 = r6 in r2;
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r7 = r6.replace;
      r5 = make30985(r0);
      r4 = new RegExp("[A-Z]", "g");
      r5 = Reflect.apply(r7, r6, [r4, r5]);
      r3 = r3[1];
      r4 = r3._touchableNode;
      r3 = r4.setAttribute;
      r2 = r2[r6];
      r2 = Reflect.apply(r3, r4, [r5, r2]);
      return r0;
    }, env);
  }

  // F30985
  function make30985(env) {
    return H.capture(function fn30985(arg1) {
      "use strict";
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      return "-" + value;
    }, env);
  }

  return make790(void 0);
};

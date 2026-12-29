// Metro 40 · processTransform
module.exports = function(H) {
  // F41
  function make41(env) {
    return H.capture(function module40(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      scope[0] = make3263(void 0);
      exports.default = make3262(scope);
      return void 0;
    }, env);
  }

  // F3262 · processTransform
  function make3262(env) {
    return H.capture(function processTransform(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r18 = arg1;
            r5 = r18;
            if (!(typeof r5 === "string")) { block = 635; continue; }
            r17 = globalThis;
            r8 = H.globalValue("RegExp");
            r7 = void 0;
            r30 = new RegExp("(\\w+)\\(([^)]+)\\)", "g");
            r31 = r7;
            r6 = Reflect.construct(r8, [r30]);
            r16 = H.isObject(r6) ? r6 : r7;
            r15 = [];
            r6 = r16.exec;
            r6 = Reflect.apply(r6, r16, [r18]);
            r2 = void 0;
            r3 = null;
            r0 = 0;
            r1 = 1;
            r14 = "%";
            r13 = "";
            r12 = "translateY";
            r11 = "translateX";
            r10 = "perspective";
            r9 = "translate3d";
            r8 = "translate";
            r7 = "matrix";
            r5 = r15;
            if (!r6) { block = 635; continue; }
          case 122:
            r20 = r19[0];
            r22 = r6[1];
            r24 = r6[2];
            if (typeof r20 === "function") { block = 152; continue; }
            r30 = "Trying to call a non-function";
            r20 = H.invalid(r30);
          case 152:
            r23 = H.globalValue("RegExp");
            r21 = void 0;
            r30 = new RegExp("([+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+))([a-zA-Z]+|%)?", "g");
            r31 = r21;
            r20 = Reflect.construct(r23, [r30]);
            if (r7 === r22) { block = 518; continue; }
            r25 = H.isObject(r20) ? r20 : r21;
            if (r8 === r22) { block = 392; continue; }
            if (r9 === r22) { block = 392; continue; }
            if (r11 === r22) { block = 267; continue; }
            if (r12 === r22) { block = 267; continue; }
            if (r10 === r22) { block = 267; continue; }
            r20 = {key: null, value: null};
            r20.key = r22;
            r21 = H.globalValue("isNaN");
            r23 = Reflect.apply(r21, r2, [r24]);
            r21 = r24;
            if (r23) { block = 258; continue; }
            r23 = H.globalValue("Number");
            r21 = Reflect.apply(r23, r2, [r24]);
          case 258:
            r20.value = r21;
            block = 585; continue;
          case 267:
            r21 = r25.exec;
            r21 = Reflect.apply(r21, r25, [r24]);
            r4 = r21 == r3;
            r23 = void 0;
            if (r4) { block = 291; continue; }
            r23 = r21.length;
          case 291:
            if (r23) { block = 316; continue; }
            r23 = {key: null, value: void 0};
            r23.key = r22;
            r20 = r23;
            block = 585; continue;
          case 316:
            r26 = H.globalValue("Number");
            r23 = r21[1];
            r27 = Reflect.apply(r26, r2, [r23]);
            r26 = r21[2];
            r21 = {key: null, value: null};
            r21.key = r22;
            r23 = r27;
            if (!(r26 === r14)) { block = 380; continue; }
            if (r22 === r11) { block = 363; continue; }
            r23 = r27;
            if (!(r22 === r12)) { block = 380; continue; }
          case 363:
            r26 = H.globalValue("HermesInternal");
            r26 = r26.concat;
            r23 = Reflect.apply(r26, r13, [r27, r14]);
          case 380:
            r21.value = r23;
            r20 = r21;
            block = 585; continue;
          case 392:
            r23 = [];
            r21 = r25.exec;
            r21 = Reflect.apply(r21, r25, [r24]);
            if (!r21) { block = 484; continue; }
          case 409:
            r27 = H.globalValue("Number");
            r26 = r21[1];
            r28 = Reflect.apply(r27, r2, [r26]);
            r26 = r21[2];
            if (r26 === r14) { block = 444; continue; }
            r26 = r23.push;
            r26 = Reflect.apply(r26, r23, [r28]);
            block = 471; continue;
          case 444:
            r27 = r23.push;
            r26 = H.globalValue("HermesInternal");
            r26 = r26.concat;
            r26 = Reflect.apply(r26, r13, [r28, r14]);
            r26 = Reflect.apply(r27, r23, [r26]);
          case 471:
            r26 = r25.exec;
            r21 = Reflect.apply(r26, r25, [r24]);
            if (r21) { block = 409; continue; }
          case 484:
            r21 = r23.length;
            if (!(r21 === r1)) { block = 503; continue; }
            r21 = r23.push;
            r21 = Reflect.apply(r21, r23, [r0]);
          case 503:
            r21 = {key: "translate", value: null};
            r21.value = r23;
            r20 = r21;
            block = 585; continue;
          case 518:
            r21 = {key: null, value: null};
            r21.key = r22;
            r23 = r24.match;
            r22 = new RegExp("[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)", "g");
            r25 = Reflect.apply(r23, r24, [r22]);
            r4 = r25 == r3;
            r22 = void 0;
            if (r4) { block = 578; continue; }
            r24 = r25.map;
            r23 = H.globalValue("Number");
            r22 = Reflect.apply(r24, r25, [r23]);
          case 578:
            r21.value = r22;
            r20 = r21;
          case 585:
            r23 = r20.key;
            r22 = r20.value;
            if (r22 === r2) { block = 616; continue; }
            r21 = r15.push;
            r20 = {};
            H.own(r20, r23, r22, true);
            r20 = Reflect.apply(r21, r15, [r20]);
          case 616:
            r20 = r16.exec;
            r6 = Reflect.apply(r20, r16, [r18]);
            r5 = r15;
            if (r6) { block = 122; continue; }
          case 635:
            return r5;
        }
      }
    }, env);
  }

  // F3263 · _getKeyAndValueFromCSSTransform
  function make3263(env) {
    return H.capture(function _getKeyAndValueFromCSSTransform(arg1, arg2) {
      "use strict";
    }, env);
  }

  return make41(void 0);
};

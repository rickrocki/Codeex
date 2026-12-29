// Metro 701 · PrettyFormatPluginError
module.exports = function(H) {
  // F702
  function make702(env) {
    return H.capture(function module701(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = H.scope(env);
            r11 = metroRequire;
            r10[0] = r11;
            r2 = exports;
            r4 = dependencies;
            r10[1] = r4;
            r1 = make6505(r10);
            r10[12] = r1;
            r1 = make6506(r10);
            r10[13] = r1;
            r0 = void 0;
            r1 = make6507(r0);
            r10[14] = r1;
            r1 = make6508(r10);
            r10[15] = r1;
            r1 = make6509(r10);
            r10[16] = r1;
            r1 = make6510(r10);
            r10[17] = r1;
            r1 = make6511(r10);
            r3 = globalThis;
            r8 = H.globalValue("Object");
            r7 = r8.defineProperty;
            r6 = "__esModule";
            r5 = {value: true};
            r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
            r2.DEFAULT_OPTIONS = r0;
            r2.default = r0;
            r2.format = r1;
            r2.plugins = r0;
            r5 = r4[0];
            r7 = Reflect.apply(r11, r0, [r5]);
            if (!r7) { block = 163; continue; }
            r6 = r7.__esModule;
            r5 = r7;
            if (r6) { block = 176; continue; }
          case 163:
            r6 = {default: null};
            r6.default = r7;
            r5 = r6;
          case 176:
            r10[2] = r5;
            r5 = r4[1];
            r6 = Reflect.apply(r11, r0, [r5]);
            if (!r6) { block = 204; continue; }
            r5 = r6.__esModule;
            r9 = r6;
            if (r5) { block = 217; continue; }
          case 204:
            r5 = {default: null};
            r5.default = r6;
            r9 = r5;
          case 217:
            r5 = r4[2];
            r6 = Reflect.apply(r11, r0, [r5]);
            if (!r6) { block = 241; continue; }
            r5 = r6.__esModule;
            r8 = r6;
            if (r5) { block = 254; continue; }
          case 241:
            r5 = {default: null};
            r5.default = r6;
            r8 = r5;
          case 254:
            r5 = r4[3];
            r6 = Reflect.apply(r11, r0, [r5]);
            if (!r6) { block = 278; continue; }
            r5 = r6.__esModule;
            r7 = r6;
            if (r5) { block = 291; continue; }
          case 278:
            r5 = {default: null};
            r5.default = r6;
            r7 = r5;
          case 291:
            r5 = r4[4];
            r12 = Reflect.apply(r11, r0, [r5]);
            if (!r12) { block = 315; continue; }
            r5 = r12.__esModule;
            r6 = r12;
            if (r5) { block = 328; continue; }
          case 315:
            r5 = {default: null};
            r5.default = r12;
            r6 = r5;
          case 328:
            r5 = r4[5];
            r13 = Reflect.apply(r11, r0, [r5]);
            if (!r13) { block = 352; continue; }
            r12 = r13.__esModule;
            r5 = r13;
            if (r12) { block = 365; continue; }
          case 352:
            r12 = {default: null};
            r12.default = r13;
            r5 = r12;
          case 365:
            r4 = r4[6];
            r12 = Reflect.apply(r11, r0, [r4]);
            if (!r12) { block = 389; continue; }
            r11 = r12.__esModule;
            r4 = r12;
            if (r11) { block = 402; continue; }
          case 389:
            r11 = {default: null};
            r11.default = r12;
            r4 = r11;
          case 402:
            r11 = H.globalValue("Object");
            r11 = r11.prototype;
            r11 = r11.toString;
            r10[3] = r11;
            r11 = H.globalValue("Date");
            r11 = r11.prototype;
            r11 = r11.toISOString;
            r10[4] = r11;
            r11 = H.globalValue("Error");
            r11 = r11.prototype;
            r11 = r11.toString;
            r10[5] = r11;
            r11 = H.globalValue("RegExp");
            r11 = r11.prototype;
            r11 = r11.toString;
            r10[6] = r11;
            r11 = make6512(r0);
            r10[7] = r11;
            r11 = make6513(r0);
            r10[8] = r11;
            r11 = new RegExp("^Symbol\\((.*)\\)(.*)$", "");
            r10[9] = r11;
            r11 = new RegExp("\\n", "gi");
            r10[10] = r11;
            r12 = H.globalValue("Error");
            r11 = H.derived(make6514(r10), r12);
            r10[27] = r11;
            r10[11] = r11;
            r11 = {comment: "gray", content: "reset", prop: "yellow", tag: "cyan", value: "green"};
            r10[18] = r11;
            r12 = H.globalValue("Object");
            r3 = r12.keys;
            r3 = Reflect.apply(r3, r12, [r11]);
            r10[19] = r3;
            r3 = {callToJSON: true, compareKeys: void 0, escapeRegex: false, escapeString: true, highlight: false, indent: 2, maxDepth: Infinity, maxWidth: Infinity, min: false, plugins: null, printBasicPrototype: true, printFunctionName: true, theme: null};
            r12 = [];
            r3.plugins = r12;
            r3.theme = r11;
            r10[20] = r3;
            r2.DEFAULT_OPTIONS = r3;
            r3 = make6515(r10);
            r10[21] = r3;
            r3 = make6516(r10);
            r10[22] = r3;
            r3 = make6517(r10);
            r10[23] = r3;
            r3 = make6518(r10);
            r10[24] = r3;
            r3 = make6519(r10);
            r10[25] = r3;
            r3 = make6520(r10);
            r10[26] = r3;
            r3 = {AsymmetricMatcher: null, DOMCollection: null, DOMElement: null, Immutable: null, ReactElement: null, ReactTestComponent: null};
            r9 = r9.default;
            r3.AsymmetricMatcher = r9;
            r8 = r8.default;
            r3.DOMCollection = r8;
            r7 = r7.default;
            r3.DOMElement = r7;
            r6 = r6.default;
            r3.Immutable = r6;
            r5 = r5.default;
            r3.ReactElement = r5;
            r4 = r4.default;
            r3.ReactTestComponent = r4;
            r2.plugins = r3;
            r2.default = r1;
            return r0;
        }
      }
    }, env);
  }

  // F6505 · printBasicValue
  function make6505(env) {
    return H.capture(function printBasicValue(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r1 = true;
            if (r6 === r1) { block = 866; continue; }
            r1 = false;
            if (r6 === r1) { block = 866; continue; }
            r1 = void 0;
            if (r6 === r1) { block = 858; continue; }
            r3 = null;
            if (r6 === r3) { block = 850; continue; }
            if (typeof r6 === "number") { block = 798; continue; }
            if (typeof r6 === "bigint") { block = 758; continue; }
            if (typeof r6 === "string") { block = 669; continue; }
            r5 = arg2;
            if (typeof r6 === "function") { block = 613; continue; }
            r4 = env;
            if (typeof r6 === "symbol") { block = 577; continue; }
            r7 = r4[3];
            r8 = r7.call;
            if (r8 === Function.prototype.call) { block = 105; continue; }
            r8 = Reflect.apply(r8, r7, [r6]);
            block = 109; continue;
          case 105:
            r8 = Reflect.apply(r7, r6, []);
          case 109:
            r7 = "[object WeakMap]";
            if (r8 === r7) { block = 569; continue; }
            r7 = "[object WeakSet]";
            if (r8 === r7) { block = 561; continue; }
            r7 = "[object Function]";
            if (r8 === r7) { block = 505; continue; }
            r7 = "[object GeneratorFunction]";
            if (r8 === r7) { block = 505; continue; }
            r7 = "[object Symbol]";
            if (r8 === r7) { block = 469; continue; }
            r7 = "[object Date]";
            if (r8 === r7) { block = 415; continue; }
            r7 = "[object Error]";
            if (r8 === r7) { block = 360; continue; }
            r7 = "[object RegExp]";
            if (r8 === r7) { block = 280; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Error");
            r2 = r6 instanceof r8;
            if (r2) { block = 227; continue; }
            return r3;
          case 227:
            r8 = r4[5];
            r9 = r8.call;
            if (r9 === Function.prototype.call) { block = 247; continue; }
            r10 = Reflect.apply(r9, r8, [r6]);
            block = 251; continue;
          case 247:
            r10 = Reflect.apply(r8, r6, []);
          case 251:
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r8 = "]";
            r7 = "[";
            r7 = Reflect.apply(r9, r7, [r10, r8]);
            return r7;
          case 280:
            r9 = arg3;
            r7 = r4[6];
            r8 = r7.call;
            if (r9) { block = 312; continue; }
            if (r8 === Function.prototype.call) { block = 306; continue; }
            r9 = Reflect.apply(r8, r7, [r6]);
            block = 310; continue;
          case 306:
            r9 = Reflect.apply(r7, r6, []);
          case 310:
            return r9;
          case 312:
            if (r8 === Function.prototype.call) { block = 323; continue; }
            r10 = Reflect.apply(r8, r7, [r6]);
            block = 327; continue;
          case 323:
            r10 = Reflect.apply(r7, r6, []);
          case 327:
            r9 = r10.replace;
            r8 = "\\$&";
            r7 = new RegExp("[\\\\^$*+?.()|[\\]{}]", "g");
            r7 = Reflect.apply(r9, r10, [r7, r8]);
            return r7;
          case 360:
            r7 = r4[5];
            r8 = r7.call;
            if (r8 === Function.prototype.call) { block = 380; continue; }
            r10 = Reflect.apply(r8, r7, [r6]);
            block = 384; continue;
          case 380:
            r10 = Reflect.apply(r7, r6, []);
          case 384:
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r8 = "]";
            r7 = "[";
            r7 = Reflect.apply(r9, r7, [r10, r8]);
            return r7;
          case 415:
            r7 = globalThis;
            r7 = H.globalValue("isNaN");
            r0 = +r6;
            r8 = Reflect.apply(r7, r1, [r0]);
            r7 = "Date { NaN }";
            if (r8) { block = 467; continue; }
            r9 = r4[4];
            r8 = r9.call;
            if (r8 === Function.prototype.call) { block = 460; continue; }
            r8 = Reflect.apply(r8, r9, [r6]);
            block = 464; continue;
          case 460:
            r8 = Reflect.apply(r9, r6, []);
          case 464:
            r7 = r8;
          case 467:
            return r7;
          case 469:
            r7 = globalThis;
            r7 = H.globalValue("String");
            r10 = Reflect.apply(r7, r1, [r6]);
            r9 = r10.replace;
            r8 = r4[9];
            r7 = "Symbol($1)";
            r7 = Reflect.apply(r9, r10, [r8, r7]);
            return r7;
          case 505:
            r7 = "[Function]";
            if (!r5) { block = 559; continue; }
            r11 = r6.name;
            if (r11) { block = 528; continue; }
            r11 = "anonymous";
          case 528:
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r10 = r8.concat;
            r9 = "]";
            r8 = "[Function ";
            r7 = Reflect.apply(r10, r8, [r11, r9]);
          case 559:
            return r7;
          case 561:
            r7 = "WeakSet {}";
            return r7;
          case 569:
            r7 = "WeakMap {}";
            return r7;
          case 577:
            r7 = globalThis;
            r7 = H.globalValue("String");
            r9 = Reflect.apply(r7, r1, [r6]);
            r8 = r9.replace;
            r7 = r4[9];
            r4 = "Symbol($1)";
            r4 = Reflect.apply(r8, r9, [r7, r4]);
            return r4;
          case 613:
            r4 = "[Function]";
            if (!r5) { block = 667; continue; }
            r9 = r6.name;
            if (r9) { block = 636; continue; }
            r9 = "anonymous";
          case 636:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r7 = "]";
            r5 = "[Function ";
            r4 = Reflect.apply(r8, r5, [r9, r7]);
          case 667:
            return r4;
          case 669:
            r5 = arg4;
            r4 = globalThis;
            if (r5) { block = 702; continue; }
            r5 = H.globalValue("HermesInternal");
            r7 = r5.concat;
            r5 = "\"";
            r5 = Reflect.apply(r7, r5, [r6, r5]);
            return r5;
          case 702:
            r8 = r6.replace;
            r7 = "\\$&";
            r5 = new RegExp("\"|\\\\", "g");
            r7 = Reflect.apply(r8, r6, [r5, r7]);
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r4 = "\"";
            r4 = Reflect.apply(r5, r4, [r7, r4]);
            return r4;
          case 758:
            r4 = globalThis;
            r5 = H.globalValue("String");
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r7 = "n";
            r4 = "";
            r4 = Reflect.apply(r8, r4, [r6, r7]);
            r4 = Reflect.apply(r5, r1, [r4]);
            return r4;
          case 798:
            r5 = globalThis;
            r7 = H.globalValue("Object");
            r4 = r7.is;
            r0 = -0.0;
            r7 = Reflect.apply(r4, r7, [r6, r0]);
            r4 = "-0";
            if (r7) { block = 848; continue; }
            r5 = H.globalValue("String");
            r4 = Reflect.apply(r5, r1, [r6]);
          case 848:
            return r4;
          case 850:
            r4 = "null";
            return r4;
          case 858:
            r4 = "undefined";
            return r4;
          case 866:
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r4 = "";
            r4 = Reflect.apply(r5, r4, [r6]);
            return r4;
        }
      }
    }, env);
  }

  // F6506 · printComplexValue
  function make6506(env) {
    return H.capture(function printComplexValue(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = arg1;
            r7 = arg5;
            r4 = r7.indexOf;
            r4 = Reflect.apply(r4, r7, [r12]);
            r0 = -1;
            if (!(r4 === r0)) { block = 1415; continue; }
            r5 = env;
            r11 = arg2;
            r9 = arg3;
            r4 = arg4;
            r6 = r7.slice;
            r8 = Reflect.apply(r6, r7, []);
            r6 = r8.push;
            r6 = Reflect.apply(r6, r8, [r12]);
            r7 = H.inc(r4);
            r4 = r11.maxDepth;
            r2 = r7 > r4;
            r6 = r11.min;
            r4 = r11.callToJSON;
            if (!r4) { block = 259; continue; }
            if (r2) { block = 259; continue; }
            r4 = r12.toJSON;
            if (!r4) { block = 259; continue; }
            r4 = r12.toJSON;
            if (!(typeof r4 === "function")) { block = 259; continue; }
            r4 = arg6;
            if (r4) { block = 259; continue; }
            r4 = r12.toJSON;
            r14 = Reflect.apply(r4, r12, []);
            r10 = r5[16];
            r4 = r11.plugins;
            r0 = 0;
            r13 = Reflect.apply(r10, r0, [r4, r14]);
            r1 = null;
            if (!(r13 === r1)) { block = 229; continue; }
            r16 = r5[12];
            r23 = r11.printFunctionName;
            r22 = r11.escapeRegex;
            r21 = r11.escapeString;
            r25 = 0;
            r24 = r14;
            r4 = Reflect.apply(r16, r25, [r24, r23, r22, r21]);
            if (!(r4 === r1)) { block = 257; continue; }
            r10 = r5[13];
            r19 = true;
            r25 = 0;
            r24 = r14;
            r23 = r11;
            r22 = r9;
            r21 = r7;
            r20 = r8;
            r4 = Reflect.apply(r10, r25, [r24, r23, r22, r21, r20, r19]);
            block = 257; continue;
          case 229:
            r10 = r5[15];
            r25 = 0;
            r24 = r13;
            r23 = r14;
            r22 = r11;
            r21 = r9;
            r20 = r7;
            r19 = r8;
            r4 = Reflect.apply(r10, r25, [r24, r23, r22, r21, r20, r19]);
          case 257:
            return r4;
          case 259:
            r4 = r5[3];
            r10 = r4.call;
            if (r10 === Function.prototype.call) { block = 279; continue; }
            r10 = Reflect.apply(r10, r4, [r12]);
            block = 283; continue;
          case 279:
            r10 = Reflect.apply(r4, r12, []);
          case 283:
            r4 = "[object Arguments]";
            if (r10 === r4) { block = 1307; continue; }
            r4 = "[object Array]";
            r1 = r10 === r4;
            if (r1) { block = 319; continue; }
            r4 = "[object ArrayBuffer]";
            r1 = r10 === r4;
          case 319:
            if (r1) { block = 332; continue; }
            r4 = "[object DataView]";
            r1 = r10 === r4;
          case 332:
            if (r1) { block = 345; continue; }
            r4 = "[object Float32Array]";
            r1 = r10 === r4;
          case 345:
            if (r1) { block = 358; continue; }
            r4 = "[object Float64Array]";
            r1 = r10 === r4;
          case 358:
            if (r1) { block = 371; continue; }
            r4 = "[object Int8Array]";
            r1 = r10 === r4;
          case 371:
            if (r1) { block = 384; continue; }
            r4 = "[object Int16Array]";
            r1 = r10 === r4;
          case 384:
            if (r1) { block = 397; continue; }
            r4 = "[object Int32Array]";
            r1 = r10 === r4;
          case 397:
            if (r1) { block = 410; continue; }
            r4 = "[object Uint8Array]";
            r1 = r10 === r4;
          case 410:
            if (r1) { block = 423; continue; }
            r4 = "[object Uint8ClampedArray]";
            r1 = r10 === r4;
          case 423:
            if (r1) { block = 436; continue; }
            r4 = "[object Uint16Array]";
            r1 = r10 === r4;
          case 436:
            if (r1) { block = 449; continue; }
            r4 = "[object Uint32Array]";
            r1 = r10 === r4;
          case 449:
            if (r1) { block = 1096; continue; }
            r4 = "[object Map]";
            if (r10 === r4) { block = 992; continue; }
            r4 = "[object Set]";
            if (r10 === r4) { block = 894; continue; }
            if (r2) { block = 804; continue; }
            r4 = r5[8];
            if (typeof r4 === "function") { block = 509; continue; }
            r24 = "Trying to call a non-function";
            r4 = H.invalid(r24);
          case 509:
            r4 = globalThis;
            r10 = r4.window;
            r1 = !(typeof r10 === "undefined");
            if (typeof r10 === "undefined") { block = 540; continue; }
            r10 = H.globalValue("window");
            r1 = r12 === r10;
          case 540:
            if (r1) { block = 804; continue; }
            r16 = "";
            r15 = r16;
            if (r6) { block = 721; continue; }
            r10 = r11.printBasicPrototype;
            if (r10) { block = 638; continue; }
            r10 = r5[7];
            if (typeof r10 === "function") { block = 590; continue; }
            r24 = "Trying to call a non-function";
            r10 = H.invalid(r24);
          case 590:
            r10 = r12.constructor;
            r14 = typeof r10 === "function";
            if (!(typeof r10 === "function")) { block = 620; continue; }
            r10 = r12.constructor;
            r14 = r10.name;
          case 620:
            if (r14) { block = 627; continue; }
            r14 = "Object";
          case 627:
            r13 = "Object";
            r10 = r16;
            if (r14 === r13) { block = 718; continue; }
          case 638:
            r13 = r5[7];
            if (typeof r13 === "function") { block = 660; continue; }
            r24 = "Trying to call a non-function";
            r13 = H.invalid(r24);
          case 660:
            r13 = r12.constructor;
            r17 = typeof r13 === "function";
            if (!(typeof r13 === "function")) { block = 690; continue; }
            r13 = r12.constructor;
            r17 = r13.name;
          case 690:
            if (r17) { block = 697; continue; }
            r17 = "Object";
          case 697:
            r13 = H.globalValue("HermesInternal");
            r14 = r13.concat;
            r13 = " ";
            r10 = Reflect.apply(r14, r16, [r17, r13]);
          case 718:
            r15 = r10;
          case 721:
            r13 = r5[0];
            r10 = r5[1];
            r10 = r10[7];
            r1 = void 0;
            r10 = Reflect.apply(r13, r1, [r10]);
            r13 = r10.printObjectProperties;
            r19 = r5[17];
            r25 = void 0;
            r24 = r12;
            r23 = r11;
            r22 = r9;
            r21 = r7;
            r20 = r8;
            r22 = Reflect.apply(r13, r25, [r24, r23, r22, r21, r20, r19]);
            r4 = H.globalValue("HermesInternal");
            r13 = r4.concat;
            r21 = "}";
            r23 = "{";
            r25 = r16;
            r24 = r15;
            r4 = Reflect.apply(r13, r25, [r24, r23, r22, r21]);
            block = 892; continue;
          case 804:
            r10 = r5[7];
            if (typeof r10 === "function") { block = 826; continue; }
            r24 = "Trying to call a non-function";
            r10 = H.invalid(r24);
          case 826:
            r10 = r12.constructor;
            r15 = typeof r10 === "function";
            if (!(typeof r10 === "function")) { block = 856; continue; }
            r10 = r12.constructor;
            r15 = r10.name;
          case 856:
            if (r15) { block = 863; continue; }
            r15 = "Object";
          case 863:
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "]";
            r10 = "[";
            r4 = Reflect.apply(r14, r10, [r15, r13]);
          case 892:
            return r4;
          case 894:
            r4 = "[Set]";
            if (r2) { block = 990; continue; }
            r13 = r5[0];
            r10 = r5[1];
            r10 = r10[7];
            r1 = void 0;
            r10 = Reflect.apply(r13, r1, [r10]);
            r14 = r10.printIteratorValues;
            r10 = r12.values;
            r24 = Reflect.apply(r10, r12, []);
            r19 = r5[17];
            r25 = void 0;
            r23 = r11;
            r22 = r9;
            r21 = r7;
            r20 = r8;
            r15 = Reflect.apply(r14, r25, [r24, r23, r22, r21, r20, r19]);
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "}";
            r10 = "Set {";
            r4 = Reflect.apply(r14, r10, [r15, r13]);
          case 990:
            return r4;
          case 992:
            r4 = "[Map]";
            if (r2) { block = 1094; continue; }
            r13 = r5[0];
            r10 = r5[1];
            r10 = r10[7];
            r1 = void 0;
            r10 = Reflect.apply(r13, r1, [r10]);
            r15 = r10.printIteratorEntries;
            r10 = r12.entries;
            r24 = Reflect.apply(r10, r12, []);
            r19 = r5[17];
            r18 = " => ";
            r25 = void 0;
            r23 = r11;
            r22 = r9;
            r21 = r7;
            r20 = r8;
            r15 = Reflect.apply(r15, r25, [r24, r23, r22, r21, r20, r19, r18]);
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "}";
            r10 = "Map {";
            r4 = Reflect.apply(r14, r10, [r15, r13]);
          case 1094:
            return r4;
          case 1096:
            if (r2) { block = 1265; continue; }
            r16 = "";
            r15 = r16;
            if (r6) { block = 1180; continue; }
            r4 = r11.printBasicPrototype;
            if (r4) { block = 1143; continue; }
            r4 = r12.constructor;
            r13 = r4.name;
            r10 = "Array";
            r4 = r16;
            if (r13 === r10) { block = 1177; continue; }
          case 1143:
            r10 = r12.constructor;
            r14 = r10.name;
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r13 = r10.concat;
            r10 = " ";
            r4 = Reflect.apply(r13, r16, [r14, r10]);
          case 1177:
            r15 = r4;
          case 1180:
            r10 = r5[0];
            r4 = r5[1];
            r4 = r4[7];
            r1 = void 0;
            r4 = Reflect.apply(r10, r1, [r4]);
            r10 = r4.printListItems;
            r19 = r5[17];
            r25 = void 0;
            r24 = r12;
            r23 = r11;
            r22 = r9;
            r21 = r7;
            r20 = r8;
            r22 = Reflect.apply(r10, r25, [r24, r23, r22, r21, r20, r19]);
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r13 = r4.concat;
            r21 = "]";
            r23 = "[";
            r25 = r16;
            r24 = r15;
            r4 = Reflect.apply(r13, r25, [r24, r23, r22, r21]);
            block = 1305; continue;
          case 1265:
            r10 = r12.constructor;
            r15 = r10.name;
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r14 = r10.concat;
            r13 = "]";
            r10 = "[";
            r4 = Reflect.apply(r14, r10, [r15, r13]);
          case 1305:
            return r4;
          case 1307:
            r4 = "[Arguments]";
            if (r2) { block = 1413; continue; }
            r10 = "Arguments ";
            if (!r6) { block = 1329; continue; }
            r10 = "";
          case 1329:
            r13 = r5[0];
            r6 = r5[1];
            r6 = r6[7];
            r2 = void 0;
            r6 = Reflect.apply(r13, r2, [r6]);
            r6 = r6.printListItems;
            r19 = r5[17];
            r25 = void 0;
            r24 = r12;
            r23 = r11;
            r22 = r9;
            r21 = r7;
            r20 = r8;
            r22 = Reflect.apply(r6, r25, [r24, r23, r22, r21, r20, r19]);
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r8 = r5.concat;
            r21 = "]";
            r23 = "[";
            r25 = "";
            r24 = r10;
            r4 = Reflect.apply(r8, r25, [r24, r23, r22, r21]);
          case 1413:
            return r4;
          case 1415:
            r4 = "[Circular]";
            return r4;
        }
      }
    }, env);
  }

  // F6507 · isNewPlugin
  function make6507(env) {
    return H.capture(function isNewPlugin(arg1) {
      "use strict";
      const get_serialize = arg1.serialize;
      return get_serialize != null;
    }, env);
  }

  // F6508 · printPlugin
  function make6508(env) {
    return H.capture(function printPlugin(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = H.scope(env);
              r11 = arg3;
              r2[0] = r11;
              r10 = arg4;
              r2[1] = r10;
              r9 = arg5;
              r2[2] = r9;
              r8 = arg6;
              r2[3] = r8;
              r0 = void 0;
              handler = 239;
              r7 = arg1;
              r6 = arg2;
              r5 = r1[14];
              r4 = 0;
              r4 = Reflect.apply(r5, r4, [r7]);
              if (r4) { block = 131; continue; }
              r13 = r7.print;
              r12 = {edgeSpacing: null, min: null, spacing: null};
              r4 = r11.spacingOuter;
              r12.edgeSpacing = r4;
              r4 = r11.min;
              r12.min = r4;
              r4 = r11.spacingInner;
              r12.spacing = r4;
              r15 = r11.colors;
              r17 = make20539(r2);
              r18 = make20538(r2);
              r20 = r7;
              r19 = r6;
              r16 = r12;
              r2 = Reflect.apply(r13, r20, [r19, r18, r17, r16, r15]);
              block = 163; continue;
            case 131:
              handler = 239;
              r5 = r7.serialize;
              r14 = r1[17];
              r20 = r7;
              r19 = r6;
              r18 = r11;
              r17 = r10;
              r16 = r9;
              r15 = r8;
              r2 = Reflect.apply(r5, r20, [r19, r18, r17, r16, r15, r14]);
            case 163:
              handler = 239;
              r0 = r2;
              handler = -1;
              r2 = r0;
              if (!(typeof r2 === "string")) { block = 182; continue; }
              r2 = r0;
              return r2;
            case 182:
              handler = -1;
              r2 = globalThis;
              r4 = H.globalValue("Error");
              r2 = H.globalValue("HermesInternal");
              r6 = r2.concat;
              r5 = "\".";
              r2 = "pretty-format: Plugin must return type \"string\" but instead returned \"";
              r0 = typeof r0;
              r19 = Reflect.apply(r6, r2, [r0, r5]);
              r2 = void 0;
              r20 = r2;
              r0 = Reflect.construct(r4, [r19]);
              r0 = H.isObject(r0) ? r0 : r2;
              throw r0;
            case 239:
              handler = -1;
              r0 = caught;
              r2 = r1[11];
              r19 = r0.message;
              r18 = r0.stack;
              r4 = void 0;
              r20 = void 0;
              r0 = Reflect.construct(r2, [r19, r18]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F6509 · findPlugin
  function make6509(env) {
    return H.capture(function findPlugin(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = arg2;
              r0 = r1.length;
              r4 = 0;
              r0 = r4 < r0;
              r3 = 1;
              if (!r0) { block = 56; continue; }
            case 23:
              handler = -1;
              r0 = r4;
              handler = 66;
              r6 = r1[r0];
              r2 = r6.test;
              r2 = Reflect.apply(r2, r6, [r5]);
              if (r2) { block = 60; continue; }
              handler = -1;
              r4 = r0 + r3;
              r2 = r1.length;
              if (r4 < r2) { block = 23; continue; }
            case 56:
              handler = -1;
              r2 = null;
              return r2;
            case 60:
              handler = 66;
              r0 = r1[r0];
              handler = -1;
              return r0;
            case 66:
              handler = -1;
              r0 = caught;
              r1 = env;
              r3 = r1[11];
              r8 = r0.message;
              r7 = r0.stack;
              r0 = void 0;
              r9 = void 0;
              r0 = Reflect.construct(r3, [r8, r7]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F6510 · printer
  function make6510(env) {
    return H.capture(function printer(arg1, arg2, arg3, arg4, arg5, arg6) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r2 = env;
      r8 = arg1;
      r7 = arg2;
      r6 = arg3;
      r5 = arg4;
      r4 = arg5;
      r9 = r2[16];
      r3 = r7.plugins;
      r0 = 0;
      r3 = Reflect.apply(r9, r0, [r3, r8]);
      r1 = null;
      if (!(!(r3 === r1))) {
        r12 = r2[12];
        r17 = r7.printFunctionName;
        r16 = r7.escapeRegex;
        r15 = r7.escapeString;
        r19 = 0;
        r18 = r8;
        r9 = Reflect.apply(r12, r19, [r18, r17, r16, r15]);
        if (!(!(r9 === r1))) {
          r13 = arg6;
          r10 = r2[13];
          r19 = 0;
          r18 = r8;
          r17 = r7;
          r16 = r6;
          r15 = r5;
          r14 = r4;
          r10 = Reflect.apply(r10, r19, [r18, r17, r16, r15, r14, r13]);
          return r10;
        }
        return r9;
      }
      r2 = r2[15];
      r19 = 0;
      r18 = r3;
      r17 = r8;
      r16 = r7;
      r15 = r6;
      r14 = r5;
      r13 = r4;
      r2 = Reflect.apply(r2, r19, [r18, r17, r16, r15, r14, r13]);
      return r2;
    }, env);
  }

  // F6511 · format
  function make6511(env) {
    return H.capture(function format(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r11 = arg1;
            r5 = arg2;
            if (!r5) { block = 160; continue; }
            r4 = globalThis;
            r8 = H.globalValue("Object");
            r7 = r8.keys;
            r9 = Reflect.apply(r7, r8, [r5]);
            r8 = r9.forEach;
            r7 = make20540(r6);
            r7 = Reflect.apply(r8, r9, [r7]);
            r7 = r5.min;
            if (!r7) { block = 83; continue; }
            r7 = r5.indent;
            r2 = void 0;
            if (r7 === r2) { block = 83; continue; }
            r7 = r5.indent;
            r0 = 0;
            if (!(r7 === r0)) { block = 506; continue; }
          case 83:
            r7 = r5.theme;
            r2 = void 0;
            if (r7 === r2) { block = 124; continue; }
            r7 = r5.theme;
            r2 = null;
            if (r7 === r2) { block = 477; continue; }
            r7 = r5.theme;
            if (!(typeof r7 === "object")) { block = 416; continue; }
          case 124:
            r7 = r5.plugins;
            if (!r7) { block = 160; continue; }
            r8 = r6[16];
            r7 = r5.plugins;
            r0 = 0;
            r10 = Reflect.apply(r8, r0, [r7, r11]);
            r2 = null;
            if (!(r10 === r2)) { block = 379; continue; }
          case 160:
            r12 = r6[12];
            r7 = r6[23];
            if (typeof r7 === "function") { block = 186; continue; }
            r19 = "Trying to call a non-function";
            r7 = H.invalid(r19);
          case 186:
            r2 = null;
            r3 = r5 == r2;
            r8 = void 0;
            if (r3) { block = 203; continue; }
            r8 = r5.printFunctionName;
          case 203:
            if (!(r8 == r2)) { block = 217; continue; }
            r7 = r6[20];
            r8 = r7.printFunctionName;
          case 217:
            r7 = r6[24];
            if (typeof r7 === "function") { block = 239; continue; }
            r19 = "Trying to call a non-function";
            r7 = H.invalid(r19);
          case 239:
            r3 = r5 == r2;
            r7 = void 0;
            if (r3) { block = 254; continue; }
            r7 = r5.escapeRegex;
          case 254:
            if (!(r7 == r2)) { block = 268; continue; }
            r13 = r6[20];
            r7 = r13.escapeRegex;
          case 268:
            r13 = r6[25];
            if (typeof r13 === "function") { block = 290; continue; }
            r19 = "Trying to call a non-function";
            r13 = H.invalid(r19);
          case 290:
            r3 = r5 == r2;
            r9 = void 0;
            if (r3) { block = 305; continue; }
            r9 = r5.escapeString;
          case 305:
            if (!(r9 == r2)) { block = 319; continue; }
            r13 = r6[20];
            r9 = r13.escapeString;
          case 319:
            r1 = 0;
            r20 = 0;
            r19 = r11;
            r18 = r8;
            r17 = r7;
            r16 = r9;
            r7 = Reflect.apply(r12, r20, [r19, r18, r17, r16]);
            if (!(r7 === r2)) { block = 377; continue; }
            r13 = r6[13];
            r8 = r6[26];
            r18 = Reflect.apply(r8, r1, [r5]);
            r17 = "";
            r15 = [];
            r20 = 0;
            r19 = r11;
            r16 = 0;
            r8 = Reflect.apply(r13, r20, [r19, r18, r17, r16, r15]);
            return r8;
          case 377:
            return r7;
          case 379:
            r9 = r6[15];
            r6 = r6[26];
            r17 = Reflect.apply(r6, r0, [r5]);
            r16 = "";
            r14 = [];
            r20 = 0;
            r19 = r10;
            r18 = r11;
            r15 = 0;
            r6 = Reflect.apply(r9, r20, [r19, r18, r17, r16, r15, r14]);
            return r6;
          case 416:
            r7 = H.globalValue("Error");
            r5 = r5.theme;
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r8 = "\".";
            r6 = "pretty-format: Option \"theme\" must be of type \"object\" but instead received \"";
            r5 = typeof r5;
            r19 = Reflect.apply(r9, r6, [r5, r8]);
            r6 = void 0;
            r20 = r6;
            r5 = Reflect.construct(r7, [r19]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 477:
            r7 = H.globalValue("Error");
            r6 = void 0;
            r19 = "pretty-format: Option \"theme\" must not be null.";
            r20 = r6;
            r5 = Reflect.construct(r7, [r19]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
          case 506:
            r6 = H.globalValue("Error");
            r5 = void 0;
            r19 = "pretty-format: Options \"min\" and \"indent\" cannot be used together.";
            r20 = r5;
            r4 = Reflect.construct(r6, [r19]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
        }
      }
    }, env);
  }

  // F6512 · getConstructorName
  function make6512(env) {
    return H.capture(function getConstructorName(arg1) {
      "use strict";
    }, env);
  }

  // F6513 · isWindow
  function make6513(env) {
    return H.capture(function isWindow(arg1) {
      "use strict";
    }, env);
  }

  // F6514 · PrettyFormatPluginError
  function make6514(env) {
    return H.capture(function PrettyFormatPluginError(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[27];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.stack = arg2;
      const get_constructor = value4.constructor;
      const get_name = get_constructor.name;
      value4.name = get_name;
      return value4;
    }, env);
  }

  // F6515 · getColorsHighlight
  function make6515(env) {
    return H.capture(function getColorsHighlight(arg1) {
      "use strict";
    }, env);
  }

  // F6516 · getColorsEmpty
  function make6516(env) {
    return H.capture(function getColorsEmpty() {
      "use strict";
    }, env);
  }

  // F6517 · getPrintFunctionName
  function make6517(env) {
    return H.capture(function getPrintFunctionName(arg1) {
      "use strict";
    }, env);
  }

  // F6518 · getEscapeRegex
  function make6518(env) {
    return H.capture(function getEscapeRegex(arg1) {
      "use strict";
    }, env);
  }

  // F6519 · getEscapeString
  function make6519(env) {
    return H.capture(function getEscapeString(arg1) {
      "use strict";
    }, env);
  }

  // F6520 · getConfig
  function make6520(env) {
    return H.capture(function getConfig(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r1 = null;
            r2 = r7 == r1;
            r6 = void 0;
            r4 = void 0;
            if (r2) { block = 22; continue; }
            r4 = r7.callToJSON;
          case 22:
            r8 = env;
            if (!(r4 == r1)) { block = 39; continue; }
            r3 = r8[20];
            r4 = r3.callToJSON;
          case 39:
            r3 = {callToJSON: null, colors: null, compareKeys: null, escapeRegex: null, escapeString: null, indent: null, maxDepth: null, maxWidth: null, min: null, plugins: null, printBasicPrototype: null, printFunctionName: null, spacingInner: null, spacingOuter: null};
            r3.callToJSON = r4;
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 68; continue; }
            r4 = r7.highlight;
          case 68:
            if (r4) { block = 134; continue; }
            r4 = r8[22];
            if (typeof r4 === "function") { block = 93; continue; }
            r14 = "Trying to call a non-function";
            r4 = H.invalid(r14);
          case 93:
            r10 = r8[19];
            r9 = r10.reduce;
            r4 = globalThis;
            r5 = H.globalValue("Object");
            r4 = r5.create;
            r5 = Reflect.apply(r4, r5, [r1]);
            r4 = make20542(r6);
            r4 = Reflect.apply(r9, r10, [r4, r5]);
            block = 202; continue;
          case 134:
            r5 = r8[21];
            if (typeof r5 === "function") { block = 156; continue; }
            r14 = "Trying to call a non-function";
            r5 = H.invalid(r14);
          case 156:
            r5 = H.scope(env);
            r5[0] = r7;
            r11 = r8[19];
            r10 = r11.reduce;
            r9 = globalThis;
            r12 = H.globalValue("Object");
            r9 = r12.create;
            r9 = Reflect.apply(r9, r12, [r1]);
            r5 = make20541(r5);
            r4 = Reflect.apply(r10, r11, [r5, r9]);
          case 202:
            r3.colors = r4;
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 221; continue; }
            r4 = r7.compareKeys;
          case 221:
            if (typeof r4 === "function") { block = 260; continue; }
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 244; continue; }
            r4 = r7.compareKeys;
          case 244:
            if (r4 === r1) { block = 260; continue; }
            r4 = r8[20];
            r4 = r4.compareKeys;
            block = 266; continue;
          case 260:
            r4 = r7.compareKeys;
          case 266:
            r3.compareKeys = r4;
            r4 = r8[24];
            if (typeof r4 === "function") { block = 292; continue; }
            r14 = "Trying to call a non-function";
            r4 = H.invalid(r14);
          case 292:
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 307; continue; }
            r4 = r7.escapeRegex;
          case 307:
            if (!(r4 == r1)) { block = 321; continue; }
            r5 = r8[20];
            r4 = r5.escapeRegex;
          case 321:
            r3.escapeRegex = r4;
            r4 = r8[25];
            if (typeof r4 === "function") { block = 347; continue; }
            r14 = "Trying to call a non-function";
            r4 = H.invalid(r14);
          case 347:
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 362; continue; }
            r4 = r7.escapeString;
          case 362:
            if (!(r4 == r1)) { block = 376; continue; }
            r5 = r8[20];
            r4 = r5.escapeString;
          case 376:
            r3.escapeString = r4;
            r2 = r7 == r1;
            r9 = void 0;
            if (r2) { block = 394; continue; }
            r9 = r7.min;
          case 394:
            r5 = "";
            r4 = r5;
            if (r9) { block = 477; continue; }
            r2 = r7 == r1;
            r9 = void 0;
            if (r2) { block = 419; continue; }
            r9 = r7.indent;
          case 419:
            if (!(r9 == r1)) { block = 433; continue; }
            r10 = r8[20];
            r9 = r10.indent;
          case 433:
            r10 = globalThis;
            r11 = H.globalValue("Array");
            r0 = 1;
            r14 = r9 + r0;
            r10 = void 0;
            r15 = r10;
            r9 = Reflect.construct(r11, [r14]);
            r11 = H.isObject(r9) ? r9 : r10;
            r10 = r11.join;
            r9 = " ";
            r4 = Reflect.apply(r10, r11, [r9]);
          case 477:
            r3.indent = r4;
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 496; continue; }
            r4 = r7.maxDepth;
          case 496:
            if (!(r4 == r1)) { block = 510; continue; }
            r9 = r8[20];
            r4 = r9.maxDepth;
          case 510:
            r3.maxDepth = r4;
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 529; continue; }
            r4 = r7.maxWidth;
          case 529:
            if (!(r4 == r1)) { block = 543; continue; }
            r9 = r8[20];
            r4 = r9.maxWidth;
          case 543:
            r3.maxWidth = r4;
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 561; continue; }
            r4 = r7.min;
          case 561:
            if (!(r4 == r1)) { block = 574; continue; }
            r9 = r8[20];
            r4 = r9.min;
          case 574:
            r3.min = r4;
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 593; continue; }
            r4 = r7.plugins;
          case 593:
            if (!(r4 == r1)) { block = 607; continue; }
            r9 = r8[20];
            r4 = r9.plugins;
          case 607:
            r3.plugins = r4;
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 626; continue; }
            r4 = r7.printBasicPrototype;
          case 626:
            if (!(r4 == r1)) { block = 632; continue; }
            r4 = true;
          case 632:
            r3.printBasicPrototype = r4;
            r4 = r8[23];
            if (typeof r4 === "function") { block = 658; continue; }
            r14 = "Trying to call a non-function";
            r4 = H.invalid(r14);
          case 658:
            r2 = r7 == r1;
            r4 = void 0;
            if (r2) { block = 673; continue; }
            r4 = r7.printFunctionName;
          case 673:
            if (!(r4 == r1)) { block = 687; continue; }
            r8 = r8[20];
            r4 = r8.printFunctionName;
          case 687:
            r3.printFunctionName = r4;
            r2 = r7 == r1;
            r9 = void 0;
            if (r2) { block = 705; continue; }
            r9 = r7.min;
          case 705:
            r4 = "\n";
            r8 = r4;
            if (!r9) { block = 719; continue; }
            r8 = " ";
          case 719:
            r3.spacingInner = r8;
            r1 = r7 == r1;
            r6 = void 0;
            if (r1) { block = 737; continue; }
            r6 = r7.min;
          case 737:
            if (!r6) { block = 743; continue; }
            r4 = r5;
          case 743:
            r3.spacingOuter = r4;
            return r3;
        }
      }
    }, env);
  }

  // F20538
  function make20538(env) {
    return H.capture(function fn20538(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r9 = arg1;
            r3 = env.p;
            r8 = r2[0];
            r7 = r2[1];
            r6 = r2[2];
            r5 = r2[3];
            r4 = r3[16];
            r2 = r8.plugins;
            r0 = 0;
            r4 = Reflect.apply(r4, r0, [r2, r9]);
            r1 = null;
            if (!(r4 === r1)) { block = 113; continue; }
            r12 = r3[12];
            r17 = r8.printFunctionName;
            r16 = r8.escapeRegex;
            r15 = r8.escapeString;
            r19 = 0;
            r18 = r9;
            r2 = Reflect.apply(r12, r19, [r18, r17, r16, r15]);
            if (!(r2 === r1)) { block = 141; continue; }
            r10 = r3[13];
            r13 = void 0;
            r19 = 0;
            r18 = r9;
            r17 = r8;
            r16 = r7;
            r15 = r6;
            r14 = r5;
            r2 = Reflect.apply(r10, r19, [r18, r17, r16, r15, r14, r13]);
            block = 141; continue;
          case 113:
            r3 = r3[15];
            r19 = 0;
            r18 = r4;
            r17 = r9;
            r16 = r8;
            r15 = r7;
            r14 = r6;
            r13 = r5;
            r2 = Reflect.apply(r3, r19, [r18, r17, r16, r15, r14, r13]);
          case 141:
            return r2;
        }
      }
    }, env);
  }

  // F20539
  function make20539(env) {
    return H.capture(function fn20539(arg1) {
      "use strict";
      const value = env[1];
      const value2 = env[0];
      const get_indent = value2.indent;
      const value3 = value + get_indent;
      const get_replace = arg1.replace;
      const get_p = env.p;
      const value4 = get_p[10];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "\n", [value3]);
      const value6 = Reflect.apply(get_replace, arg1, [value4, value5]);
      return value3 + value6;
    }, env);
  }

  // F20540
  function make20540(env) {
    return H.capture(function fn20540(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Object");
      r2 = r2.prototype;
      r4 = r2.hasOwnProperty;
      r2 = r4.call;
      r3 = env;
      r3 = r3[20];
      if (!(r2 === Function.prototype.call)) {
        r2 = Reflect.apply(r2, r4, [r3, r5]);
      } else {
        r2 = Reflect.apply(r4, r3, [r5]);
      }
      if (!(r2)) {
        r3 = H.globalValue("Error");
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r2 = "\".";
        r1 = "pretty-format: Unknown option \"";
        r7 = Reflect.apply(r4, r1, [r5, r2]);
        r2 = void 0;
        r8 = r2;
        r1 = Reflect.construct(r3, [r7]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20541
  function make20541(env) {
    return H.capture(function fn20541(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg2;
            r1 = env;
            r1 = r1[0];
            r2 = r1.theme;
            if (!r2) { block = 35; continue; }
            r2 = r1.theme;
            r2 = r2[r3];
            r0 = void 0;
            if (!(r2 === r0)) { block = 48; continue; }
          case 35:
            r2 = env.p;
            r2 = r2[18];
            r8 = r2[r3];
            block = 58; continue;
          case 48:
            r1 = r1.theme;
            r8 = r1[r3];
          case 58:
            r2 = r8;
            if (!r2) { block = 80; continue; }
            r1 = env.p;
            r1 = r1[2];
            r1 = r1.default;
            r2 = r1[r8];
          case 80:
            if (!r2) { block = 111; continue; }
            r1 = r2.close;
            if (!(typeof r1 === "string")) { block = 111; continue; }
            r1 = r2.open;
            if (typeof r1 === "string") { block = 175; continue; }
          case 111:
            r1 = globalThis;
            r5 = H.globalValue("Error");
            r1 = H.globalValue("HermesInternal");
            r7 = r1.concat;
            r9 = "\" is undefined in ansi-styles.";
            r11 = "\" whose value \"";
            r13 = "pretty-format: Option \"theme\" has a key \"";
            r12 = r3;
            r10 = r8;
            r12 = Reflect.apply(r7, r13, [r12, r11, r10, r9]);
            r4 = void 0;
            r13 = r4;
            r1 = Reflect.construct(r5, [r12]);
            r1 = H.isObject(r1) ? r1 : r4;
            throw r1;
          case 175:
            r1 = arg1;
            r1[r3] = r2;
            return r1;
        }
      }
    }, env);
  }

  // F20542
  function make20542(env) {
    return H.capture(function fn20542(arg1, arg2) {
      "use strict";
      const value = {close: "", open: ""};
      arg1[arg2] = value;
      return arg1;
    }, env);
  }

  return make702(void 0);
};

// Metro 288 · maybeVectorAnim
module.exports = function(H) {
  // F289
  function make289(env) {
    return H.capture(function module288(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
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
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[5] = value13;
      const value14 = dependencies[0];
      const imported9 = metroRequire(value14);
      const get_default5 = imported9.default;
      const value15 = dependencies[5];
      const imported10 = metroRequire(value15);
      const value16 = Reflect.apply(get_default5, imported9, [imported10]);
      const value17 = dependencies[0];
      const imported11 = metroRequire(value17);
      const get_default6 = imported11.default;
      const value18 = dependencies[6];
      const imported12 = metroRequire(value18);
      const value19 = Reflect.apply(get_default6, imported11, [imported12]);
      scope[6] = value19;
      const value20 = dependencies[0];
      const imported13 = metroRequire(value20);
      const get_default7 = imported13.default;
      const value21 = dependencies[7];
      const imported14 = metroRequire(value21);
      const value22 = Reflect.apply(get_default7, imported13, [imported14]);
      scope[7] = value22;
      const value23 = dependencies[0];
      const imported15 = metroRequire(value23);
      const get_default8 = imported15.default;
      const value24 = dependencies[8];
      const imported16 = metroRequire(value24);
      const value25 = Reflect.apply(get_default8, imported15, [imported16]);
      scope[8] = value25;
      const value26 = dependencies[0];
      const imported17 = metroRequire(value26);
      const get_default9 = imported17.default;
      const value27 = dependencies[9];
      const imported18 = metroRequire(value27);
      const value28 = Reflect.apply(get_default9, imported17, [imported18]);
      scope[9] = value28;
      const value29 = dependencies[0];
      const imported19 = metroRequire(value29);
      const get_default10 = imported19.default;
      const value30 = dependencies[10];
      const imported20 = metroRequire(value30);
      const value31 = Reflect.apply(get_default10, imported19, [imported20]);
      const value32 = dependencies[0];
      const imported21 = metroRequire(value32);
      const get_default11 = imported21.default;
      const value33 = dependencies[11];
      const imported22 = metroRequire(value33);
      const value34 = Reflect.apply(get_default11, imported21, [imported22]);
      scope[10] = value34;
      const value35 = dependencies[0];
      const imported23 = metroRequire(value35);
      const get_default12 = imported23.default;
      const value36 = dependencies[12];
      const imported24 = metroRequire(value36);
      const value37 = Reflect.apply(get_default12, imported23, [imported24]);
      scope[11] = value37;
      const value38 = dependencies[0];
      const imported25 = metroRequire(value38);
      const get_default13 = imported25.default;
      const value39 = dependencies[13];
      const imported26 = metroRequire(value39);
      const value40 = Reflect.apply(get_default13, imported25, [imported26]);
      scope[12] = value40;
      const value41 = dependencies[0];
      const imported27 = metroRequire(value41);
      const get_default14 = imported27.default;
      const value42 = dependencies[14];
      const imported28 = metroRequire(value42);
      const value43 = Reflect.apply(get_default14, imported27, [imported28]);
      scope[13] = value43;
      const value44 = dependencies[0];
      const imported29 = metroRequire(value44);
      const get_default15 = imported29.default;
      const value45 = dependencies[15];
      const imported30 = metroRequire(value45);
      const value46 = Reflect.apply(get_default15, imported29, [imported30]);
      scope[14] = value46;
      const value47 = dependencies[0];
      const imported31 = metroRequire(value47);
      const get_default16 = imported31.default;
      const value48 = dependencies[16];
      const imported32 = metroRequire(value48);
      const value49 = Reflect.apply(get_default16, imported31, [imported32]);
      scope[15] = value49;
      const value50 = dependencies[0];
      const imported33 = metroRequire(value50);
      const get_default17 = imported33.default;
      const value51 = dependencies[17];
      const imported34 = metroRequire(value51);
      const value52 = Reflect.apply(get_default17, imported33, [imported34]);
      scope[16] = value52;
      scope[17] = make4767(void 0);
      scope[18] = make4768(scope);
      const fn_springImpl = make4769(scope);
      scope[19] = fn_springImpl;
      const fn_timingImpl = make4770(scope);
      scope[20] = fn_timingImpl;
      const fn_decayImpl = make4771(scope);
      scope[21] = fn_decayImpl;
      const fn_sequenceImpl = make4772(void 0);
      scope[22] = fn_sequenceImpl;
      const fn_parallelImpl = make4773(void 0);
      scope[23] = fn_parallelImpl;
      const fn_delayImpl = make4774(scope);
      scope[24] = fn_delayImpl;
      const value53 = {Value: null, ValueXY: null, Color: null, Interpolation: null, Node: null, decay: null, timing: null, spring: null, add: null, subtract: null, divide: null, multiply: null, modulo: null, diffClamp: null, delay: null, sequence: null, parallel: null, stagger: null, loop: null, event: null, createAnimatedComponent: null, attachNativeEvent: null, forkEvent: null, unforkEvent: null, Event: null};
      const get_default18 = value49.default;
      value53.Value = get_default18;
      const get_default19 = value52.default;
      value53.ValueXY = get_default19;
      const get_default20 = value22.default;
      value53.Color = get_default20;
      const get_default21 = value31.default;
      value53.Interpolation = get_default21;
      const get_default22 = value40.default;
      value53.Node = get_default22;
      value53.decay = fn_decayImpl;
      value53.timing = fn_timingImpl;
      value53.spring = fn_springImpl;
      value53.add = make4761(scope);
      value53.subtract = make4762(scope);
      value53.divide = make4763(scope);
      value53.multiply = make4764(scope);
      value53.modulo = make4765(scope);
      value53.diffClamp = make4766(scope);
      value53.delay = fn_delayImpl;
      value53.sequence = fn_sequenceImpl;
      value53.parallel = fn_parallelImpl;
      value53.stagger = make4775(scope);
      value53.loop = make4776(void 0);
      value53.event = make4777(scope);
      const get_default23 = value16.default;
      value53.createAnimatedComponent = get_default23;
      const value54 = dependencies[18];
      const imported35 = metroRequire(value54);
      const get_attachNativeEventImpl = imported35.attachNativeEventImpl;
      value53.attachNativeEvent = get_attachNativeEventImpl;
      value53.forkEvent = make4759(scope);
      value53.unforkEvent = make4760(scope);
      const value55 = dependencies[18];
      const imported36 = metroRequire(value55);
      const get_AnimatedEvent = imported36.AnimatedEvent;
      value53.Event = get_AnimatedEvent;
      exports.default = value53;
      return void 0;
    }, env);
  }

  // F4759 · forkEventImpl
  function make4759(env) {
    return H.capture(function forkEventImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r1 = arg1;
      r2[0] = r1;
      r3 = arg2;
      r2[1] = r3;
      if (!(r1)) {
        return r3;
      }
      r4 = env;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[18];
      r0 = void 0;
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r4.AnimatedEvent;
      r0 = r1 instanceof r4;
      if (!(r0)) {
        r2 = make19590(r2);
        return r2;
      }
      r2 = r1.__addListener;
      r2 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F4760 · unforkEventImpl
  function make4760(env) {
    return H.capture(function unforkEventImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (r3) {
        r1 = env;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[18];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.AnimatedEvent;
        r0 = r3 instanceof r1;
        if (r0) {
          r2 = arg2;
          r1 = r3.__removeListener;
          r1 = Reflect.apply(r1, r3, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4761 · addImpl
  function make4761(env) {
    return H.capture(function addImpl(arg1, arg2) {
      "use strict";
      const value = env[6];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [arg1, arg2]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4762 · subtractImpl
  function make4762(env) {
    return H.capture(function subtractImpl(arg1, arg2) {
      "use strict";
      const value = env[13];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [arg1, arg2]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4763 · divideImpl
  function make4763(env) {
    return H.capture(function divideImpl(arg1, arg2) {
      "use strict";
      const value = env[9];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [arg1, arg2]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4764 · multiplyImpl
  function make4764(env) {
    return H.capture(function multiplyImpl(arg1, arg2) {
      "use strict";
      const value = env[11];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [arg1, arg2]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4765 · moduloImpl
  function make4765(env) {
    return H.capture(function moduloImpl(arg1, arg2) {
      "use strict";
      const value = env[10];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [arg1, arg2]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4766 · diffClampImpl
  function make4766(env) {
    return H.capture(function diffClampImpl(arg1, arg2, arg3) {
      "use strict";
      const value = env[8];
      const get_default = value.default;
      const value2 = Reflect.construct(get_default, [arg1, arg2, arg3]);
      return H.isObject(value2) ? value2 : void 0;
    }, env);
  }

  // F4767 · _combineCallbacks
  function make4767(env) {
    return H.capture(function _combineCallbacks(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F4768 · maybeVectorAnim
  function make4768(env) {
    return H.capture(function maybeVectorAnim(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r12 = arg2;
            r8 = arg3;
            r6 = r4[16];
            r6 = r6.default;
            r2 = r5 instanceof r6;
            if (r2) { block = 388; continue; }
            r6 = r4[7];
            r6 = r6.default;
            r2 = r5 instanceof r6;
            if (r2) { block = 51; continue; }
            r2 = null;
            return r2;
          case 51:
            r11 = {};
            r21 = r11;
            r20 = r12;
            r6 = H.spread(r21, r20);
            r10 = {};
            r21 = r10;
            r20 = r12;
            r6 = H.spread(r21, r20);
            r9 = {};
            r21 = r9;
            r20 = r12;
            r6 = H.spread(r21, r20);
            r7 = {};
            r21 = r7;
            r20 = r12;
            r6 = H.spread(r21, r20);
            r13 = r12;
            r2 = void 0;
            r14 = H.keys(r13); r1 = 0; r0 = r14 && r14.length;
            if (r14 === void 0) { block = 186; continue; }
          case 112:
            r6 = r14[r1++];
            if (r6 === void 0) { block = 186; continue; }
            r16 = r6;
            r15 = r12[r16];
            r19 = r15.r;
            r18 = r15.g;
            r17 = r15.b;
            r15 = r15.a;
            if (r19 === r2) { block = 112; continue; }
            if (r18 === r2) { block = 112; continue; }
            if (r17 === r2) { block = 112; continue; }
            if (r15 === r2) { block = 112; continue; }
            r11[r16] = r19;
            r10[r16] = r18;
            r9[r16] = r17;
            r7[r16] = r15;
            block = 112; continue;
          case 186:
            r6 = r5.r;
            r13 = Reflect.apply(r8, r2, [r6, r11]);
            r6 = r5.g;
            r11 = Reflect.apply(r8, r2, [r6, r10]);
            r6 = r5.b;
            r10 = Reflect.apply(r8, r2, [r6, r9]);
            r6 = r5.a;
            r7 = Reflect.apply(r8, r2, [r6, r7]);
            r6 = r4[23];
            r9 = [];
            r9[0] = r13;
            r9[1] = r11;
            r9[2] = r10;
            r9[3] = r7;
            if (typeof r6 === "function") { block = 276; continue; }
            r21 = "Trying to call a non-function";
            r6 = H.invalid(r21);
          case 276:
            r6 = {stopTogether: false};
            r7 = H.scope(null);
            r7[0] = r9;
            r0 = 0;
            r7[1] = r0;
            r9 = {};
            r7[2] = r9;
            r6 = r6.stopTogether;
            r3 = false;
            r3 = r6 === r3;
            r3 = !r3;
            r7[3] = r3;
            r6 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
            r9 = make19612(r7);
            r6.start = r9;
            r9 = make19613(r7);
            r6.stop = r9;
            r9 = make19614(r7);
            r6.reset = r9;
            r9 = make19615(r2);
            r6._startNativeLoop = r9;
            r9 = make19616(r2);
            r6._isUsingNativeDriver = r9;
            r7[4] = r6;
            return r6;
          case 388:
            r9 = {};
            r21 = r9;
            r20 = r12;
            r6 = H.spread(r21, r20);
            r6 = {};
            r21 = r6;
            r20 = r12;
            r7 = H.spread(r21, r20);
            r10 = r12;
            r2 = void 0;
            r11 = H.keys(r10); r1 = 0; r0 = r11 && r11.length;
            if (r11 === void 0) { block = 469; continue; }
          case 425:
            r7 = r11[r1++];
            if (r7 === void 0) { block = 469; continue; }
            r14 = r7;
            r13 = r12[r14];
            r15 = r13.x;
            r13 = r13.y;
            if (r15 === r2) { block = 425; continue; }
            if (r13 === r2) { block = 425; continue; }
            r9[r14] = r15;
            r6[r14] = r13;
            block = 425; continue;
          case 469:
            r7 = r5.x;
            r7 = Reflect.apply(r8, r2, [r7, r9]);
            r5 = r5.y;
            r5 = Reflect.apply(r8, r2, [r5, r6]);
            r4 = r4[23];
            r6 = [];
            r6[0] = r7;
            r6[1] = r5;
            if (typeof r4 === "function") { block = 525; continue; }
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          case 525:
            r4 = {stopTogether: false};
            r5 = H.scope(null);
            r5[0] = r6;
            r0 = 0;
            r5[1] = r0;
            r6 = {};
            r5[2] = r6;
            r4 = r4.stopTogether;
            r3 = false;
            r3 = r4 === r3;
            r3 = !r3;
            r5[3] = r3;
            r4 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
            r6 = make19612(r5);
            r4.start = r6;
            r6 = make19613(r5);
            r4.stop = r6;
            r6 = make19614(r5);
            r4.reset = r6;
            r6 = make19615(r2);
            r4._startNativeLoop = r6;
            r6 = make19616(r2);
            r4._isUsingNativeDriver = r6;
            r5[4] = r4;
            return r4;
        }
      }
    }, env);
  }

  // F4769 · springImpl
  function make4769(env) {
    return H.capture(function springImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = H.scope(env);
      r5 = arg1;
      r3[0] = r5;
      r4 = arg2;
      r3[1] = r4;
      r2 = r1[18];
      r1 = r1[19];
      r0 = 0;
      r1 = Reflect.apply(r2, r0, [r5, r4, r1]);
      if (!(r1)) {
        r2 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
        r4 = make19592(r3);
        r2.start = r4;
        r4 = make19593(r3);
        r2.stop = r4;
        r4 = make19594(r3);
        r2.reset = r4;
        r4 = make19595(r3);
        r2._startNativeLoop = r4;
        r3 = make19596(r3);
        r2._isUsingNativeDriver = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4770 · timingImpl
  function make4770(env) {
    return H.capture(function timingImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = H.scope(env);
      r5 = arg1;
      r3[0] = r5;
      r4 = arg2;
      r3[1] = r4;
      r2 = r1[18];
      r1 = r1[20];
      r0 = 0;
      r1 = Reflect.apply(r2, r0, [r5, r4, r1]);
      if (!(r1)) {
        r2 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
        r4 = make19597(r3);
        r2.start = r4;
        r4 = make19598(r3);
        r2.stop = r4;
        r4 = make19599(r3);
        r2.reset = r4;
        r4 = make19600(r3);
        r2._startNativeLoop = r4;
        r3 = make19601(r3);
        r2._isUsingNativeDriver = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4771 · decayImpl
  function make4771(env) {
    return H.capture(function decayImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = H.scope(env);
      r5 = arg1;
      r3[0] = r5;
      r4 = arg2;
      r3[1] = r4;
      r2 = r1[18];
      r1 = r1[21];
      r0 = 0;
      r1 = Reflect.apply(r2, r0, [r5, r4, r1]);
      if (!(r1)) {
        r2 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
        r4 = make19602(r3);
        r2.start = r4;
        r4 = make19603(r3);
        r2.stop = r4;
        r4 = make19604(r3);
        r2.reset = r4;
        r4 = make19605(r3);
        r2._startNativeLoop = r4;
        r3 = make19606(r3);
        r2._isUsingNativeDriver = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4772 · sequenceImpl
  function make4772(env) {
    return H.capture(function sequenceImpl(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      const value = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
      value.start = make19607(scope);
      value.stop = make19608(scope);
      value.reset = make19609(scope);
      value._startNativeLoop = make19610(void 0);
      value._isUsingNativeDriver = make19611(void 0);
      return value;
    }, env);
  }

  // F4773 · parallelImpl
  function make4773(env) {
    return H.capture(function parallelImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = H.scope(env);
      r2 = arg1;
      r3[0] = r2;
      r4 = arg2;
      r0 = 0;
      r3[1] = r0;
      r2 = {};
      r3[2] = r2;
      r2 = r4;
      if (r2) {
        r4 = r4.stopTogether;
        r1 = false;
        r2 = r4 === r1;
      }
      r1 = !r2;
      r3[3] = r1;
      r2 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
      r4 = make19612(r3);
      r2.start = r4;
      r4 = make19613(r3);
      r2.stop = r4;
      r4 = make19614(r3);
      r2.reset = r4;
      r1 = void 0;
      r4 = make19615(r1);
      r2._startNativeLoop = r4;
      r4 = make19616(r1);
      r2._isUsingNativeDriver = r4;
      r3[4] = r2;
      return r2;
    }, env);
  }

  // F4774 · delayImpl
  function make4774(env) {
    return H.capture(function delayImpl(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r5 = r1[20];
      r2 = r1[15];
      r2 = r2.default;
      r3 = void 0;
      r0 = 0;
      r10 = r3;
      r9 = 0;
      r2 = Reflect.construct(r2, [r9]);
      r4 = {toValue: 0, delay: null, duration: 0, useNativeDriver: false};
      r6 = arg1;
      r4.delay = r6;
      if (!(typeof r5 === "function")) {
        r9 = "Trying to call a non-function";
        r6 = H.invalid(r9);
      }
      r2 = H.isObject(r2) ? r2 : r3;
      r3 = H.scope(env);
      r3[0] = r2;
      r3[1] = r4;
      r1 = r1[18];
      r1 = Reflect.apply(r1, r0, [r2, r4, r5]);
      if (!(r1)) {
        r2 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
        r4 = make19597(r3);
        r2.start = r4;
        r4 = make19598(r3);
        r2.stop = r4;
        r4 = make19599(r3);
        r2.reset = r4;
        r4 = make19600(r3);
        r2._startNativeLoop = r4;
        r3 = make19601(r3);
        r2._isUsingNativeDriver = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4775 · staggerImpl
  function make4775(env) {
    return H.capture(function staggerImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r5 = arg2;
      r3 = env;
      r3 = r3[23];
      r4 = r5.map;
      r2 = make19617(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      if (!(typeof r3 === "function")) {
        r6 = "Trying to call a non-function";
        r3 = H.invalid(r6);
      }
      r3 = H.scope(null);
      r3[0] = r2;
      r0 = 0;
      r3[1] = r0;
      r2 = {};
      r3[2] = r2;
      r1 = true;
      r3[3] = r1;
      r2 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
      r4 = make19612(r3);
      r2.start = r4;
      r4 = make19613(r3);
      r2.stop = r4;
      r4 = make19614(r3);
      r2.reset = r4;
      r1 = void 0;
      r4 = make19615(r1);
      r2._startNativeLoop = r4;
      r4 = make19616(r1);
      r2._isUsingNativeDriver = r4;
      r3[4] = r2;
      return r2;
    }, env);
  }

  // F4776 · loopImpl
  function make4776(env) {
    return H.capture(function loopImpl(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r4 = H.scope(env);
      r3 = arg1;
      r4[0] = r3;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r3 = {};
      }
      r5 = r3.iterations;
      if (!(!(r5 === r1))) {
        r5 = -1;
      }
      r4[1] = r5;
      r3 = r3.resetBeforeIteration;
      if (!(!(r3 === r1))) {
        r3 = true;
      }
      r4[2] = r3;
      r2 = false;
      r4[3] = r2;
      r0 = 0;
      r4[4] = r0;
      r3 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
      r5 = make19618(r4);
      r3.start = r5;
      r5 = make19619(r4);
      r3.stop = r5;
      r5 = make19620(r4);
      r3.reset = r5;
      r5 = make19621(r1);
      r3._startNativeLoop = r5;
      r4 = make19622(r4);
      r3._isUsingNativeDriver = r4;
      return r3;
    }, env);
  }

  // F4777 · eventImpl
  function make4777(env) {
    return H.capture(function eventImpl(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[18];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r4 = r1.AnimatedEvent;
      r2 = void 0;
      r5 = arg2;
      r6 = arg1;
      r7 = r2;
      r1 = Reflect.construct(r4, [r6, r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      r2 = r1.__isNative;
      if (!(r2)) {
        r2 = r1.__getHandler;
        r2 = Reflect.apply(r2, r1, []);
        return r2;
      }
      return r1;
    }, env);
  }

  // F19590
  function make19590(env) {
    return H.capture(function fn19590() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r9 = 0;
      r5 = H.rest(arguments, r9);
      r6 = r3[0];
      if (!(!(typeof r6 === "function"))) {
        r4 = [];
        r9 = r4;
        r8 = r5;
        r7 = 0;
        r1 = H.append(r9, r8, r7);
        r7 = void 0;
        r9 = r6;
        r8 = r4;
        r4 = Reflect.apply(r9, r7, r8);
      }
      r4 = r3[1];
      r3 = [];
      r9 = r3;
      r8 = r5;
      r7 = 0;
      r0 = H.append(r9, r8, r7);
      r2 = void 0;
      r9 = r4;
      r8 = r3;
      r7 = void 0;
      r3 = Reflect.apply(r9, r7, r8);
      return r2;
    }, env);
  }

  // F19591
  function make19591(env) {
    return H.capture(function fn19591() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r10 = 0;
      r5 = H.rest(arguments, r10);
      r7 = r3[1];
      r4 = r7.onComplete;
      if (r4) {
        r6 = r7.onComplete;
        r4 = [];
        r10 = r4;
        r9 = r5;
        r8 = 0;
        r1 = H.append(r10, r9, r8);
        r10 = r6;
        r9 = r4;
        r8 = r7;
        r4 = Reflect.apply(r10, r8, r9);
      }
      r4 = r3[0];
      if (r4) {
        r3 = [];
        r10 = r3;
        r9 = r5;
        r8 = 0;
        r0 = H.append(r10, r9, r8);
        r8 = void 0;
        r10 = r4;
        r9 = r3;
        r3 = Reflect.apply(r10, r8, r9);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F19592 · start
  function make19592(env) {
    return H.capture(function start(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[0];
            r8 = r1[1];
            r1 = env.p;
            r2 = r1[17];
            if (typeof r2 === "function") { block = 36; continue; }
            r13 = "Trying to call a non-function";
            r2 = H.invalid(r13);
          case 36:
            r7 = arg1;
            r2 = H.scope(null);
            r2[0] = r7;
            r2[1] = r8;
            if (!r7) { block = 65; continue; }
            r4 = r8.onComplete;
            if (r4) { block = 76; continue; }
          case 65:
            if (r7) { block = 74; continue; }
            r7 = r8.onComplete;
          case 74:
            block = 81; continue;
          case 76:
            r7 = make19591(r2);
          case 81:
            r2 = r3.stopTracking;
            r2 = Reflect.apply(r2, r3, []);
            r4 = r8.toValue;
            r2 = r1[12];
            r2 = r2.default;
            r0 = r4 instanceof r2;
            if (r0) { block = 154; continue; }
            r4 = r3.animate;
            r2 = r1[4];
            r2 = r2.default;
            r5 = void 0;
            r14 = r5;
            r13 = r8;
            r2 = Reflect.construct(r2, [r13]);
            r2 = H.isObject(r2) ? r2 : r5;
            r2 = Reflect.apply(r4, r3, [r2, r7]);
            block = 213; continue;
          case 154:
            r2 = r3.track;
            r4 = r1[14];
            r6 = r4.default;
            r12 = r8.toValue;
            r1 = r1[4];
            r11 = r1.default;
            r4 = void 0;
            r14 = r4;
            r13 = r3;
            r10 = r8;
            r9 = r7;
            r1 = Reflect.construct(r6, [r13, r12, r11, r10, r9]);
            r1 = H.isObject(r1) ? r1 : r4;
            r1 = Reflect.apply(r2, r3, [r1]);
          case 213:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19593 · stop
  function make19593(env) {
    return H.capture(function stop() {
      "use strict";
      const value = env[0];
      const get_stopAnimation = value.stopAnimation;
      Reflect.apply(get_stopAnimation, value, []);
      return void 0;
    }, env);
  }

  // F19594 · reset
  function make19594(env) {
    return H.capture(function reset() {
      "use strict";
      const value = env[0];
      const get_resetAnimation = value.resetAnimation;
      Reflect.apply(get_resetAnimation, value, []);
      return void 0;
    }, env);
  }

  // F19595 · _startNativeLoop
  function make19595(env) {
    return H.capture(function _startNativeLoop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = env;
      r8 = {};
      r12 = r1[1];
      r13 = r8;
      r2 = H.spread(r13, r12);
      r2 = arg1;
      H.own(r8, "iterations", r2);
      r3 = r1[0];
      r1 = env.p;
      r2 = r1[17];
      if (!(typeof r2 === "function")) {
        r13 = "Trying to call a non-function";
        r2 = H.invalid(r13);
      }
      r2 = H.scope(null);
      r2[1] = r8;
      r7 = r8.onComplete;
      r2 = r3.stopTracking;
      r2 = Reflect.apply(r2, r3, []);
      r4 = r8.toValue;
      r2 = r1[12];
      r2 = r2.default;
      r0 = r4 instanceof r2;
      if (!(r0)) {
        r4 = r3.animate;
        r2 = r1[4];
        r2 = r2.default;
        r5 = void 0;
        r14 = r5;
        r13 = r8;
        r2 = Reflect.construct(r2, [r13]);
        r2 = H.isObject(r2) ? r2 : r5;
        r2 = Reflect.apply(r4, r3, [r2, r7]);
      } else {
        r2 = r3.track;
        r4 = r1[14];
        r6 = r4.default;
        r12 = r8.toValue;
        r1 = r1[4];
        r11 = r1.default;
        r4 = void 0;
        r14 = r4;
        r13 = r3;
        r10 = r8;
        r9 = r7;
        r1 = Reflect.construct(r6, [r13, r12, r11, r10, r9]);
        r1 = H.isObject(r1) ? r1 : r4;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19596 · _isUsingNativeDriver
  function make19596(env) {
    return H.capture(function _isUsingNativeDriver() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env.p;
      r1 = r1[2];
      r2 = r1.default;
      r1 = r2.isNativeDriverForced;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r2 = env;
        r2 = r2[1];
        r1 = r2.useNativeDriver;
      }
      if (!(r1)) {
        r1 = false;
      }
      return r1;
    }, env);
  }

  // F19597 · start
  function make19597(env) {
    return H.capture(function start(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r3 = r1[0];
            r8 = {};
            r12 = r1[1];
            r13 = r8;
            r1 = H.spread(r13, r12);
            r1 = arg2;
            H.own(r8, "isLooping", r1);
            r1 = env.p;
            r2 = r1[17];
            if (typeof r2 === "function") { block = 54; continue; }
            r13 = "Trying to call a non-function";
            r2 = H.invalid(r13);
          case 54:
            r7 = arg1;
            r2 = H.scope(null);
            r2[0] = r7;
            r2[1] = r8;
            if (!r7) { block = 83; continue; }
            r4 = r8.onComplete;
            if (r4) { block = 94; continue; }
          case 83:
            if (r7) { block = 92; continue; }
            r7 = r8.onComplete;
          case 92:
            block = 99; continue;
          case 94:
            r7 = make19591(r2);
          case 99:
            r2 = r3.stopTracking;
            r2 = Reflect.apply(r2, r3, []);
            r4 = r8.toValue;
            r2 = r1[12];
            r2 = r2.default;
            r0 = r4 instanceof r2;
            if (r0) { block = 172; continue; }
            r4 = r3.animate;
            r2 = r1[5];
            r2 = r2.default;
            r5 = void 0;
            r14 = r5;
            r13 = r8;
            r2 = Reflect.construct(r2, [r13]);
            r2 = H.isObject(r2) ? r2 : r5;
            r2 = Reflect.apply(r4, r3, [r2, r7]);
            block = 231; continue;
          case 172:
            r2 = r3.track;
            r4 = r1[14];
            r6 = r4.default;
            r12 = r8.toValue;
            r1 = r1[5];
            r11 = r1.default;
            r4 = void 0;
            r14 = r4;
            r13 = r3;
            r10 = r8;
            r9 = r7;
            r1 = Reflect.construct(r6, [r13, r12, r11, r10, r9]);
            r1 = H.isObject(r1) ? r1 : r4;
            r1 = Reflect.apply(r2, r3, [r1]);
          case 231:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19598 · stop
  function make19598(env) {
    return H.capture(function stop() {
      "use strict";
      const value = env[0];
      const get_stopAnimation = value.stopAnimation;
      Reflect.apply(get_stopAnimation, value, []);
      return void 0;
    }, env);
  }

  // F19599 · reset
  function make19599(env) {
    return H.capture(function reset() {
      "use strict";
      const value = env[0];
      const get_resetAnimation = value.resetAnimation;
      Reflect.apply(get_resetAnimation, value, []);
      return void 0;
    }, env);
  }

  // F19600 · _startNativeLoop
  function make19600(env) {
    return H.capture(function _startNativeLoop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = env;
      r8 = {};
      r12 = r1[1];
      r13 = r8;
      r2 = H.spread(r13, r12);
      r2 = arg1;
      H.own(r8, "iterations", r2);
      r3 = r1[0];
      r1 = env.p;
      r2 = r1[17];
      if (!(typeof r2 === "function")) {
        r13 = "Trying to call a non-function";
        r2 = H.invalid(r13);
      }
      r2 = H.scope(null);
      r2[1] = r8;
      r7 = r8.onComplete;
      r2 = r3.stopTracking;
      r2 = Reflect.apply(r2, r3, []);
      r4 = r8.toValue;
      r2 = r1[12];
      r2 = r2.default;
      r0 = r4 instanceof r2;
      if (!(r0)) {
        r4 = r3.animate;
        r2 = r1[5];
        r2 = r2.default;
        r5 = void 0;
        r14 = r5;
        r13 = r8;
        r2 = Reflect.construct(r2, [r13]);
        r2 = H.isObject(r2) ? r2 : r5;
        r2 = Reflect.apply(r4, r3, [r2, r7]);
      } else {
        r2 = r3.track;
        r4 = r1[14];
        r6 = r4.default;
        r12 = r8.toValue;
        r1 = r1[5];
        r11 = r1.default;
        r4 = void 0;
        r14 = r4;
        r13 = r3;
        r10 = r8;
        r9 = r7;
        r1 = Reflect.construct(r6, [r13, r12, r11, r10, r9]);
        r1 = H.isObject(r1) ? r1 : r4;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19601 · _isUsingNativeDriver
  function make19601(env) {
    return H.capture(function _isUsingNativeDriver() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env.p;
      r1 = r1[2];
      r2 = r1.default;
      r1 = r2.isNativeDriverForced;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r2 = env;
        r2 = r2[1];
        r1 = r2.useNativeDriver;
      }
      if (!(r1)) {
        r1 = false;
      }
      return r1;
    }, env);
  }

  // F19602 · start
  function make19602(env) {
    return H.capture(function start(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = r1[0];
            r6 = r1[1];
            r1 = env.p;
            r2 = r1[17];
            if (typeof r2 === "function") { block = 36; continue; }
            r8 = "Trying to call a non-function";
            r2 = H.invalid(r8);
          case 36:
            r3 = arg1;
            r2 = H.scope(null);
            r2[0] = r3;
            r2[1] = r6;
            if (!r3) { block = 65; continue; }
            r5 = r6.onComplete;
            if (r5) { block = 76; continue; }
          case 65:
            if (r3) { block = 74; continue; }
            r3 = r6.onComplete;
          case 74:
            block = 81; continue;
          case 76:
            r3 = make19591(r2);
          case 81:
            r2 = r4.stopTracking;
            r2 = Reflect.apply(r2, r4, []);
            r2 = r4.animate;
            r1 = r1[3];
            r1 = r1.default;
            r5 = void 0;
            r9 = r5;
            r8 = r6;
            r1 = Reflect.construct(r1, [r8]);
            r1 = H.isObject(r1) ? r1 : r5;
            r1 = Reflect.apply(r2, r4, [r1, r3]);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F19603 · stop
  function make19603(env) {
    return H.capture(function stop() {
      "use strict";
      const value = env[0];
      const get_stopAnimation = value.stopAnimation;
      Reflect.apply(get_stopAnimation, value, []);
      return void 0;
    }, env);
  }

  // F19604 · reset
  function make19604(env) {
    return H.capture(function reset() {
      "use strict";
      const value = env[0];
      const get_resetAnimation = value.resetAnimation;
      Reflect.apply(get_resetAnimation, value, []);
      return void 0;
    }, env);
  }

  // F19605 · _startNativeLoop
  function make19605(env) {
    return H.capture(function _startNativeLoop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r6 = {};
      r7 = r1[1];
      r8 = r6;
      r2 = H.spread(r8, r7);
      r2 = arg1;
      H.own(r6, "iterations", r2);
      r4 = r1[0];
      r1 = env.p;
      r2 = r1[17];
      if (!(typeof r2 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r2 = H.scope(null);
      r2[1] = r6;
      r3 = r6.onComplete;
      r2 = r4.stopTracking;
      r2 = Reflect.apply(r2, r4, []);
      r2 = r4.animate;
      r1 = r1[3];
      r1 = r1.default;
      r5 = void 0;
      r9 = r5;
      r8 = r6;
      r1 = Reflect.construct(r1, [r8]);
      r1 = H.isObject(r1) ? r1 : r5;
      r1 = Reflect.apply(r2, r4, [r1, r3]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19606 · _isUsingNativeDriver
  function make19606(env) {
    return H.capture(function _isUsingNativeDriver() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env.p;
      r1 = r1[2];
      r2 = r1.default;
      r1 = r2.isNativeDriverForced;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r2 = env;
        r2 = r2[1];
        r1 = r2.useNativeDriver;
      }
      if (!(r1)) {
        r1 = false;
      }
      return r1;
    }, env);
  }

  // F19607 · start
  function make19607(env) {
    return H.capture(function start(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r6 = arg2;
      r2[1] = r6;
      r5 = make30499(r2);
      r2[2] = r5;
      r2 = r4[0];
      r7 = r2.length;
      r0 = 0;
      if (!(r7 === r0)) {
        r0 = r4[1];
        r4 = r2[r0];
        r2 = r4.start;
        r2 = Reflect.apply(r2, r4, [r5, r6]);
      } else {
        if (r3) {
          r1 = void 0;
          r2 = {finished: true};
          r2 = Reflect.apply(r3, r1, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19608 · stop
  function make19608(env) {
    return H.capture(function stop() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r0 = r3[1];
      r2 = r3[0];
      r4 = r2.length;
      if (!(!(r0 < r4))) {
        r0 = r3[1];
        r3 = r2[r0];
        r2 = r3.stop;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19609 · reset
  function make19609(env) {
    return H.capture(function reset() {
      "use strict";
      const value = env[0];
      const get_forEach = value.forEach;
      const value2 = make30500(env);
      Reflect.apply(get_forEach, value, [value2]);
      env[1] = 0;
      return void 0;
    }, env);
  }

  // F19610 · _startNativeLoop
  function make19610(env) {
    return H.capture(function _startNativeLoop() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Loops run using the native driver cannot contain Animated.sequence animations"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F19611 · _isUsingNativeDriver
  function make19611(env) {
    return H.capture(function _isUsingNativeDriver() {
      "use strict";
      return false;
    }, env);
  }

  // F19612 · start
  function make19612(env) {
    return H.capture(function start(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r5 = arg2;
      r2[1] = r5;
      r0 = r4[1];
      r5 = r4[0];
      r4 = r5.length;
      if (!(r0 === r4)) {
        r4 = r5.forEach;
        r2 = make30501(r2);
        r2 = Reflect.apply(r4, r5, [r2]);
        r1 = void 0;
        return r1;
      }
      if (r3) {
        r1 = void 0;
        r2 = {finished: true};
        r2 = Reflect.apply(r3, r1, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19613 · stop
  function make19613(env) {
    return H.capture(function stop() {
      "use strict";
      const value = env[0];
      const get_forEach = value.forEach;
      const value2 = make30502(env);
      Reflect.apply(get_forEach, value, [value2]);
      return void 0;
    }, env);
  }

  // F19614 · reset
  function make19614(env) {
    return H.capture(function reset() {
      "use strict";
      const value = env[0];
      const get_forEach = value.forEach;
      const value2 = make30503(env);
      Reflect.apply(get_forEach, value, [value2]);
      return void 0;
    }, env);
  }

  // F19615 · _startNativeLoop
  function make19615(env) {
    return H.capture(function _startNativeLoop() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Loops run using the native driver cannot contain Animated.parallel animations"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F19616 · _isUsingNativeDriver
  function make19616(env) {
    return H.capture(function _isUsingNativeDriver() {
      "use strict";
      return false;
    }, env);
  }

  // F19617
  function make19617(env) {
    return H.capture(function fn19617(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env.p;
      r3 = r2[22];
      r4 = r2[24];
      r5 = env;
      r6 = r5[0];
      r5 = arg2;
      r8 = r6 * r5;
      if (!(typeof r4 === "function")) {
        r11 = "Trying to call a non-function";
        r4 = H.invalid(r11);
      }
      r7 = r2[20];
      r4 = r2[15];
      r4 = r4.default;
      r5 = void 0;
      r0 = 0;
      r12 = r5;
      r11 = 0;
      r4 = Reflect.construct(r4, [r11]);
      r6 = {toValue: 0, delay: null, duration: 0, useNativeDriver: false};
      r6.delay = r8;
      if (!(typeof r7 === "function")) {
        r11 = "Trying to call a non-function";
        r8 = H.invalid(r11);
      }
      r5 = H.isObject(r4) ? r4 : r5;
      r4 = H.scope(r2);
      r4[0] = r5;
      r4[1] = r6;
      r2 = r2[18];
      r5 = Reflect.apply(r2, r0, [r5, r6, r7]);
      if (!(r5)) {
        r2 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
        r6 = make19597(r4);
        r2.start = r6;
        r6 = make19598(r4);
        r2.stop = r6;
        r6 = make19599(r4);
        r2.reset = r6;
        r6 = make19600(r4);
        r2._startNativeLoop = r6;
        r4 = make19601(r4);
        r2._isUsingNativeDriver = r4;
        r5 = r2;
      }
      r4 = arg1;
      r2 = [];
      r2[0] = r5;
      r2[1] = r4;
      if (!(typeof r3 === "function")) {
        r11 = "Trying to call a non-function";
        r3 = H.invalid(r11);
      }
      r3 = H.scope(null);
      r3[0] = r2;
      r3[1] = r0;
      r2 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
      r4 = make19607(r3);
      r2.start = r4;
      r4 = make19608(r3);
      r2.stop = r4;
      r3 = make19609(r3);
      r2.reset = r3;
      r1 = void 0;
      r3 = make19610(r1);
      r2._startNativeLoop = r3;
      r3 = make19611(r1);
      r2._isUsingNativeDriver = r3;
      return r2;
    }, env);
  }

  // F19618 · start
  function make19618(env) {
    return H.capture(function start(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r3 = H.scope(env);
            r4 = arg1;
            r3[0] = r4;
            r8 = make30504(r3);
            r3[1] = r8;
            r6 = r7[0];
            if (!r6) { block = 175; continue; }
            r5 = r7[1];
            r0 = 0;
            if (r5 === r0) { block = 175; continue; }
            r3 = r6._isUsingNativeDriver;
            r3 = Reflect.apply(r3, r6, []);
            if (r3) { block = 162; continue; }
            r3 = {finished: true};
            r2 = r7[3];
            if (r2) { block = 150; continue; }
            r0 = r7[4];
            if (r0 === r5) { block = 150; continue; }
            r9 = r3.finished;
            r2 = false;
            if (r9 === r2) { block = 150; continue; }
            r1 = r7[4];
            r0 = 1;
            r0 = r1 + r0;
            r7[4] = r0;
            r7 = r7[2];
            if (!r7) { block = 127; continue; }
            r7 = r6.reset;
            r7 = Reflect.apply(r7, r6, []);
          case 127:
            r7 = r6.start;
            r0 = -1;
            r2 = r5 === r0;
            r7 = Reflect.apply(r7, r6, [r8, r2]);
            block = 195; continue;
          case 150:
            if (!r4) { block = 195; continue; }
            r2 = void 0;
            r3 = Reflect.apply(r4, r2, [r3]);
            block = 195; continue;
          case 162:
            r3 = r6._startNativeLoop;
            r3 = Reflect.apply(r3, r6, [r5]);
            block = 195; continue;
          case 175:
            if (!r4) { block = 195; continue; }
            r2 = void 0;
            r3 = {finished: true};
            r3 = Reflect.apply(r4, r2, [r3]);
          case 195:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F19619 · stop
  function make19619(env) {
    return H.capture(function stop() {
      "use strict";
      env[3] = true;
      const value = env[0];
      const get_stop = value.stop;
      Reflect.apply(get_stop, value, []);
      return void 0;
    }, env);
  }

  // F19620 · reset
  function make19620(env) {
    return H.capture(function reset() {
      "use strict";
      env[4] = 0;
      env[3] = false;
      const value = env[0];
      const get_reset = value.reset;
      Reflect.apply(get_reset, value, []);
      return void 0;
    }, env);
  }

  // F19621 · _startNativeLoop
  function make19621(env) {
    return H.capture(function _startNativeLoop() {
      "use strict";
      const global_Error = H.globalValue("Error");
      const value = Reflect.construct(global_Error, ["Loops run using the native driver cannot contain Animated.loop animations"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  // F19622 · _isUsingNativeDriver
  function make19622(env) {
    return H.capture(function _isUsingNativeDriver() {
      "use strict";
      const value = env[0];
      const get__isUsingNativeDriver = value._isUsingNativeDriver;
      return Reflect.apply(get__isUsingNativeDriver, value, []);
    }, env);
  }

  // F30499 · onComplete
  function make30499(env) {
    return H.capture(function onComplete(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = arg1;
      r5 = r4.finished;
      if (!(r5)) {
        r5 = r3[0];
        if (r5) {
          r2 = void 0;
          r5 = Reflect.apply(r5, r2, [r4]);
        }
        r2 = void 0;
        return r2;
      }
      r5 = env.p;
      r1 = r5[1];
      r0 = 1;
      r0 = r1 + r0;
      r5[1] = r0;
      r6 = r5[0];
      r7 = r6.length;
      if (!(r0 === r7)) {
        r0 = r5[1];
        r9 = r6[r0];
        r8 = r9.start;
        r7 = r3[2];
        r6 = r3[1];
        r6 = Reflect.apply(r8, r9, [r7, r6]);
        r2 = void 0;
        return r2;
      }
      r0 = 0;
      r5[1] = r0;
      r3 = r3[0];
      if (r3) {
        r2 = void 0;
        r3 = Reflect.apply(r3, r2, [r4]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F30500
  function make30500(env) {
    return H.capture(function fn30500(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[1];
      r2 = arg2;
      if (!(!(r2 <= r0))) {
        r3 = arg1;
        r2 = r3.reset;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30501
  function make30501(env) {
    return H.capture(function fn30501(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = H.scope(env);
            r6 = arg1;
            r9 = arg2;
            r4[0] = r9;
            if (r6) { block = 124; continue; }
            r7 = {finished: true};
            r5 = env.p;
            r8 = r5[2];
            r2 = true;
            r8[r9] = r2;
            r1 = r5[1];
            r0 = 1;
            r0 = r1 + r0;
            r5[1] = r0;
            r8 = r5[0];
            r8 = r8.length;
            if (r0 === r8) { block = 102; continue; }
            r8 = r7.finished;
            if (r8) { block = 144; continue; }
            r2 = r5[3];
            if (!r2) { block = 144; continue; }
            r9 = r5[4];
            r8 = r9.stop;
            r8 = Reflect.apply(r8, r9, []);
            block = 144; continue;
          case 102:
            r0 = 0;
            r5[1] = r0;
            r5 = r3[0];
            if (!r5) { block = 144; continue; }
            r2 = void 0;
            r5 = Reflect.apply(r5, r2, [r7]);
            block = 144; continue;
          case 124:
            r5 = make35915(r4);
            r4 = r6.start;
            r3 = r3[1];
            r3 = Reflect.apply(r4, r6, [r5, r3]);
          case 144:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F30502
  function make30502(env) {
    return H.capture(function fn30502(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg2;
      r1 = env;
      r1 = r1[2];
      r3 = r1[r2];
      r0 = !r3;
      if (!(r3)) {
        r4 = arg1;
        r3 = r4.stop;
        r3 = Reflect.apply(r3, r4, []);
      }
      r0 = true;
      r1[r2] = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30503
  function make30503(env) {
    return H.capture(function fn30503(arg1, arg2) {
      "use strict";
      const get_reset = arg1.reset;
      Reflect.apply(get_reset, arg1, []);
      const value = env[2];
      value[arg2] = false;
      env[1] = 0;
      return void 0;
    }, env);
  }

  // F30504 · restart
  function make30504(env) {
    return H.capture(function restart() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arguments[0];
            r3 = void 0;
            if (!(r5 === r3)) { block = 19; continue; }
            r5 = {finished: true};
          case 19:
            r4 = env;
            r6 = env.p;
            r2 = r6[3];
            if (r2) { block = 123; continue; }
            r0 = r6[4];
            r9 = r6[1];
            if (r0 === r9) { block = 123; continue; }
            r7 = r5.finished;
            r2 = false;
            if (r7 === r2) { block = 123; continue; }
            r1 = r6[4];
            r0 = 1;
            r0 = r1 + r0;
            r6[4] = r0;
            r7 = r6[2];
            if (!r7) { block = 92; continue; }
            r8 = r6[0];
            r7 = r8.reset;
            r7 = Reflect.apply(r7, r8, []);
          case 92:
            r8 = r6[0];
            r7 = r8.start;
            r6 = r4[1];
            r0 = -1;
            r2 = r9 === r0;
            r6 = Reflect.apply(r7, r8, [r6, r2]);
            block = 135; continue;
          case 123:
            r4 = r4[0];
            if (!r4) { block = 135; continue; }
            r4 = Reflect.apply(r4, r3, [r5]);
          case 135:
            return r3;
        }
      }
    }, env);
  }

  // F35915 · cb
  function make35915(env) {
    return H.capture(function cb(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = env.p.p;
      r6 = r3[2];
      r5 = env;
      r5 = r5[0];
      r2 = true;
      r6[r5] = r2;
      r1 = r3[1];
      r0 = 1;
      r0 = r1 + r0;
      r3[1] = r0;
      r5 = r3[0];
      r5 = r5.length;
      if (!(r0 === r5)) {
        r5 = r4.finished;
        if (!(r5)) {
          r2 = r3[3];
          if (r2) {
            r6 = r3[4];
            r5 = r6.stop;
            r5 = Reflect.apply(r5, r6, []);
          }
        }
        r2 = void 0;
        return r2;
      }
      r0 = 0;
      r3[1] = r0;
      r3 = env.p;
      r3 = r3[0];
      if (r3) {
        r2 = void 0;
        r3 = Reflect.apply(r3, r2, [r4]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  return make289(void 0);
};

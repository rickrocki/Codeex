// Metro 326 · start
module.exports = function(H) {
  // F327
  function make327(env) {
    return H.capture(function module326(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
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
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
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
      const value20 = dependencies[0];
      const imported13 = metroRequire(value20);
      const get_default7 = imported13.default;
      const value21 = dependencies[7];
      const imported14 = metroRequire(value21);
      const value22 = Reflect.apply(get_default7, imported13, [imported14]);
      scope[0] = false;
      const value23 = {start: null, stop: null, reset: null, _startNativeLoop: null, _isUsingNativeDriver: null};
      value23.start = make5073(void 0);
      value23.stop = make5074(void 0);
      value23.reset = make5075(void 0);
      value23._startNativeLoop = make5076(void 0);
      value23._isUsingNativeDriver = make5077(void 0);
      scope[1] = value23;
      scope[2] = make5078(scope);
      const value24 = {Value: null, ValueXY: null, Color: null, Interpolation: null, Node: null, decay: null, timing: null, spring: null, add: null, subtract: null, divide: null, multiply: null, modulo: null, diffClamp: null, delay: null, sequence: null, parallel: null, stagger: null, loop: null, event: null, createAnimatedComponent: null, attachNativeEvent: null, forkEvent: null, unforkEvent: null, Event: null};
      const get_default8 = value19.default;
      value24.Value = get_default8;
      const get_default9 = value22.default;
      value24.ValueXY = get_default9;
      const get_default10 = value10.default;
      value24.Color = get_default10;
      const get_default11 = value13.default;
      value24.Interpolation = get_default11;
      const get_default12 = value16.default;
      value24.Node = get_default12;
      value24.decay = make5081(scope);
      value24.timing = make5080(scope);
      value24.spring = make5079(scope);
      const get_default13 = value4.default;
      const get_add = get_default13.add;
      value24.add = get_add;
      const get_default14 = value4.default;
      const get_subtract = get_default14.subtract;
      value24.subtract = get_subtract;
      const get_default15 = value4.default;
      const get_divide = get_default15.divide;
      value24.divide = get_divide;
      const get_default16 = value4.default;
      const get_multiply = get_default16.multiply;
      value24.multiply = get_multiply;
      const get_default17 = value4.default;
      const get_modulo = get_default17.modulo;
      value24.modulo = get_modulo;
      const get_default18 = value4.default;
      const get_diffClamp = get_default18.diffClamp;
      value24.diffClamp = get_diffClamp;
      value24.delay = make5084(scope);
      value24.sequence = make5082(scope);
      value24.parallel = make5083(scope);
      value24.stagger = make5085(scope);
      value24.loop = make5086(scope);
      const get_default19 = value4.default;
      const get_event = get_default19.event;
      value24.event = get_event;
      const get_default20 = value7.default;
      value24.createAnimatedComponent = get_default20;
      const value25 = dependencies[8];
      const imported15 = metroRequire(value25);
      const get_attachNativeEventImpl = imported15.attachNativeEventImpl;
      value24.attachNativeEvent = get_attachNativeEventImpl;
      const get_default21 = value4.default;
      const get_forkEvent = get_default21.forkEvent;
      value24.forkEvent = get_forkEvent;
      const get_default22 = value4.default;
      const get_unforkEvent = get_default22.unforkEvent;
      value24.unforkEvent = get_unforkEvent;
      const value26 = dependencies[8];
      const imported16 = metroRequire(value26);
      const get_AnimatedEvent = imported16.AnimatedEvent;
      value24.Event = get_AnimatedEvent;
      exports.default = value24;
      return void 0;
    }, env);
  }

  // F5073 · start
  function make5073(env) {
    return H.capture(function start() {
      "use strict";
      return void 0;
    }, env);
  }

  // F5074 · stop
  function make5074(env) {
    return H.capture(function stop() {
      "use strict";
      return void 0;
    }, env);
  }

  // F5075 · reset
  function make5075(env) {
    return H.capture(function reset() {
      "use strict";
      return void 0;
    }, env);
  }

  // F5076 · _startNativeLoop
  function make5076(env) {
    return H.capture(function _startNativeLoop() {
      "use strict";
      return void 0;
    }, env);
  }

  // F5077 · _isUsingNativeDriver
  function make5077(env) {
    return H.capture(function _isUsingNativeDriver() {
      "use strict";
      return false;
    }, env);
  }

  // F5078 · mockCompositeAnimation
  function make5078(env) {
    return H.capture(function mockCompositeAnimation(arg1) {
      "use strict";
    }, env);
  }

  // F5079 · spring
  function make5079(env) {
    return H.capture(function spring(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg2;
      scope[1] = arg1;
      const value = {};
      const value2 = env[1];
      H.spread(value, value2);
      const scope2 = H.scope(env);
      scope2[0] = make19679(scope);
      const value3 = make19677(scope2);
      H.own(value, "start", value3);
      return value;
    }, env);
  }

  // F5080 · timing
  function make5080(env) {
    return H.capture(function timing(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg2;
      scope[1] = arg1;
      const value = {};
      const value2 = env[1];
      H.spread(value, value2);
      const scope2 = H.scope(env);
      scope2[0] = make19680(scope);
      const value3 = make19677(scope2);
      H.own(value, "start", value3);
      return value;
    }, env);
  }

  // F5081 · decay
  function make5081(env) {
    return H.capture(function decay(arg1, arg2) {
      "use strict";
      return env[1];
    }, env);
  }

  // F5082 · sequence
  function make5082(env) {
    return H.capture(function sequence(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[2];
      if (!(typeof r0 === "function")) {
        r4 = "Trying to call a non-function";
        r0 = H.invalid(r4);
      }
      r0 = arg1;
      r2 = H.scope(null);
      r2[0] = r0;
      r0 = {};
      r3 = r1[1];
      r4 = r0;
      r1 = H.spread(r4, r3);
      r1 = H.scope(env);
      r2 = make19678(r2);
      r1[0] = r2;
      r1 = make19677(r1);
      H.own(r0, "start", r1);
      return r0;
    }, env);
  }

  // F5083 · parallel
  function make5083(env) {
    return H.capture(function parallel(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[2];
      if (!(typeof r0 === "function")) {
        r4 = "Trying to call a non-function";
        r0 = H.invalid(r4);
      }
      r0 = arg1;
      r2 = H.scope(null);
      r2[0] = r0;
      r0 = {};
      r3 = r1[1];
      r4 = r0;
      r1 = H.spread(r4, r3);
      r1 = H.scope(env);
      r2 = make19678(r2);
      r1[0] = r2;
      r1 = make19677(r1);
      H.own(r0, "start", r1);
      return r0;
    }, env);
  }

  // F5084 · delay
  function make5084(env) {
    return H.capture(function delay(arg1) {
      "use strict";
      return env[1];
    }, env);
  }

  // F5085 · stagger
  function make5085(env) {
    return H.capture(function stagger(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[2];
      if (!(typeof r0 === "function")) {
        r4 = "Trying to call a non-function";
        r0 = H.invalid(r4);
      }
      r0 = arg2;
      r2 = H.scope(null);
      r2[0] = r0;
      r0 = {};
      r3 = r1[1];
      r4 = r0;
      r1 = H.spread(r4, r3);
      r1 = H.scope(env);
      r2 = make19678(r2);
      r1[0] = r2;
      r1 = make19677(r1);
      H.own(r0, "start", r1);
      return r0;
    }, env);
  }

  // F5086 · loop
  function make5086(env) {
    return H.capture(function loop(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = {};
      }
      r1 = env;
      r2 = r2.iterations;
      r1 = r1[1];
      return r1;
    }, env);
  }

  // F19677
  function make19677(env) {
    return H.capture(function fn19677(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env.p;
      r1 = H.scope(r1);
      r2 = arg1;
      r1[0] = r2;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = make30526(r1);
      }
      r1 = env;
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F19678
  function make19678(env) {
    return H.capture(function fn19678(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = env;
      r5 = r2[0];
      r4 = r5.forEach;
      r0 = void 0;
      r2 = make30527(r0);
      r2 = Reflect.apply(r4, r5, [r2]);
      r1 = null;
      if (!(r3 == r1)) {
        r2 = {finished: true};
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      return r0;
    }, env);
  }

  // F19679
  function make19679(env) {
    return H.capture(function fn19679(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r4 = r1[1];
      r3 = r4.setValue;
      r1 = r1[0];
      r1 = r1.toValue;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(r2 == r0)) {
        r0 = void 0;
        r1 = {finished: true};
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19680
  function make19680(env) {
    return H.capture(function fn19680(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r4 = r1[1];
      r3 = r4.setValue;
      r1 = r1[0];
      r1 = r1.toValue;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(r2 == r0)) {
        r0 = void 0;
        r1 = {finished: true};
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30526
  function make30526(env) {
    return H.capture(function fn30526() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = 0;
              r0 = H.rest(arguments, r7);
              r2 = env.p;
              r1 = r2[0];
              if (r1) { block = 77; continue; }
              r1 = true;
              r2[0] = r1;
              handler = 67;
              r1 = env;
              r3 = r1[0];
              r1 = [];
              r7 = r1;
              r6 = r0;
              r5 = 0;
              r0 = H.append(r7, r6, r5);
              r0 = void 0;
              r7 = r3;
              r6 = r1;
              r5 = void 0;
              r1 = Reflect.apply(r7, r5, r6);
              handler = -1;
              r1 = false;
              r2[0] = r1;
              return r0;
            case 67:
              handler = -1;
              r0 = caught;
              r1 = false;
              r2[0] = r1;
              throw r0;
            case 77:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F30527
  function make30527(env) {
    return H.capture(function fn30527(arg1) {
      "use strict";
      const get_start = arg1.start;
      return Reflect.apply(get_start, arg1, []);
    }, env);
  }

  return make327(void 0);
};

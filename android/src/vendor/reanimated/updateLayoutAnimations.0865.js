// Metro 865 · updateLayoutAnimations
module.exports = function(H) {
  // F866
  function make866(env) {
    return H.capture(function module865(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.updateLayoutAnimations = void 0;
      const scope2 = H.scope(scope);
      const value2 = [];
      scope2[0] = value2;
      const value3 = [];
      scope2[1] = value3;
      const value4 = {update: null, flush: null};
      value4.update = make20903(scope2);
      value4.flush = make20904(scope2);
      scope[2] = value4;
      exports.updateLayoutAnimations = make7329(scope);
      return void 0;
    }, env);
  }

  // F7329 · updateLayoutAnimations
  function make7329(env) {
    return H.capture(function updateLayoutAnimations(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = env;
      r6 = arg3;
      r4 = r7[2];
      r3 = r4.update;
      r2 = {viewTag: null, type: null, config: null, sharedTransitionTag: null, sharedTransitionCallback: null, sharedTransitionContentFade: null, sharedTransitionFollowsTarget: null};
      r1 = arg1;
      r2.viewTag = r1;
      r1 = arg2;
      r2.type = r1;
      r0 = void 0;
      r5 = void 0;
      if (r6) {
        r8 = r7[0];
        r1 = r7[1];
        r1 = r1[2];
        r1 = Reflect.apply(r8, r0, [r1]);
        r1 = r1.createSerializable;
        r5 = Reflect.apply(r1, r0, [r6]);
      }
      r1 = arg5;
      r6 = arg7;
      r2.config = r5;
      r2.sharedTransitionTag = r1;
      r1 = void 0;
      if (r6) {
        r8 = r7[0];
        r5 = r7[1];
        r5 = r5[2];
        r5 = Reflect.apply(r8, r0, [r5]);
        r5 = r5.createSerializable;
        r1 = Reflect.apply(r5, r0, [r6]);
      }
      r5 = arg6;
      r2.sharedTransitionCallback = r1;
      r6 = void 0;
      if (r5) {
        r1 = {fadeIn: null, fadeOutEnd: null};
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[2];
        r7 = Reflect.apply(r8, r0, [r7]);
        r8 = r7.createSerializable;
        r7 = r5.fadeIn;
        r7 = Reflect.apply(r8, r0, [r7]);
        r1.fadeIn = r7;
        r5 = r5.fadeOutEnd;
        r1.fadeOutEnd = r5;
        r6 = r1;
      }
      r1 = arg4;
      r5 = arg8;
      r2.sharedTransitionContentFade = r6;
      r2.sharedTransitionFollowsTarget = r5;
      r1 = Reflect.apply(r3, r4, [r2, r1]);
      return r1;
    }, env);
  }

  // F20903 · update
  function make20903(env) {
    return H.capture(function update(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r5 = arg1;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[0];
      r1 = void 0;
      r3 = Reflect.apply(r4, r1, [r3]);
      r3 = r3.initializeLayoutAnimationsManager;
      r3 = Reflect.apply(r3, r1, []);
      r3 = arg2;
      if (!(r3)) {
        r4 = r2[0];
        r3 = r4.push;
        r3 = Reflect.apply(r3, r4, [r5]);
      } else {
        r4 = r2[1];
        r3 = r4.push;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      r3 = r2[0];
      r3 = r3.length;
      r2 = r2[1];
      r2 = r2.length;
      r2 = r3 + r2;
      r0 = 1;
      if (!(!(r2 === r0))) {
        r3 = this;
        r2 = r3.flush;
        r2 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F20904 · flush
  function make20904(env) {
    return H.capture(function flush() {
      "use strict";
      const value = env[0];
      const get_concat = value.concat;
      const value2 = env[1];
      const value3 = Reflect.apply(get_concat, value, [value2]);
      value.length = 0;
      value2.length = 0;
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[1];
      const value7 = value4(value6);
      const get_configureLayoutAnimationBatch = value7.configureLayoutAnimationBatch;
      get_configureLayoutAnimationBatch(value3);
      return void 0;
    }, env);
  }

  return make866(void 0);
};

// Metro 861 · pnpm_updatePropsNativeTs1
module.exports = function(H) {
  // F862
  function make862(env) {
    return H.capture(function module861(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r4 = H.scope(env);
      r5 = global;
      r4[0] = r5;
      r6 = metroRequire;
      r8 = exports;
      r5 = dependencies;
      r7 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r8, r9, r7]);
      r2 = void 0;
      r8.default = r2;
      r7 = r5[0];
      r10 = Reflect.apply(r6, r2, [r7]);
      r9 = r10.default;
      r7 = r5[1];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = Reflect.apply(r9, r10, [r7]);
      r4[1] = r7;
      r7 = r5[2];
      r7 = Reflect.apply(r6, r2, [r7]);
      r9 = r7.getStaticFeatureFlag;
      r7 = "USE_ANIMATION_BACKEND";
      r9 = Reflect.apply(r9, r2, [r7]);
      r10 = [];
      r7 = {code: "(function pnpm_updatePropsNativeTs1(viewDescriptors,updates,isAnimatedProps=false){let[processColorsInProps,processStylePropInPlace,processTransformOrigin,processTransform,stylePropsBuilder]=this.__closure;if(isAnimatedProps){processColorsInProps(updates);if('transformOrigin'in updates){processStylePropInPlace(updates,'transformOrigin',processTransformOrigin);}if('transform'in updates){processStylePropInPlace(updates,'transform',processTransform);}}global.UpdatePropsManager.update(viewDescriptors,isAnimatedProps?updates:stylePropsBuilder.build(updates),isAnimatedProps);})"};
      r10[0] = r7;
      r7 = r5[3];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.processColorsInProps;
      r10[1] = r7;
      r7 = r5[3];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.processStylePropInPlace;
      r10[2] = r7;
      r7 = r5[3];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.processTransformOrigin;
      r10[3] = r7;
      r7 = r5[3];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.processTransform;
      r10[4] = r7;
      r7 = r5[3];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = r7.stylePropsBuilder;
      r10[5] = r7;
      r7 = H.scope(r4);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r17 = r10;
      r11 = H.begin(r17);
      r10 = r17;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r16 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r12;
          r1 = r3;
        }
      }
      r7[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r12;
          r1 = r3;
        }
      }
      r7[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r7[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r18 = r11;
        r3 = r18 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r7[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
        r18 = r11;
        r3 = r18 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r17;
          r1 = r3;
        }
      }
      r7[4] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r7 = make20895(r7);
      r11 = [];
      r11[0] = r16;
      r11[1] = r15;
      r11[2] = r14;
      r11[3] = r13;
      r11[4] = r12;
      r7.__closure = r11;
      r0 = 2720046174700.0;
      r7.__workletHash = r0;
      r7.__initData = r10;
      r8.default = r7;
      r10 = [];
      r7 = {code: "(function hasAnyProp_Pnpm_updatePropsNativeTs2(object){for(const _ in object){return true;}return false;})"};
      r10[0] = r7;
      r8 = r10;
      r7 = H.begin(r8);
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r8 = r7;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make7312(r4);
      r10 = make20896(r2);
      r0 = 12467844216368.0;
      r10.__workletHash = r0;
      r10.__initData = r8;
      r8 = [];
      r11 = {code: "(function createUpdatePropsManager_Pnpm_updatePropsNativeTs3(){let[hasAnyProp,USE_ANIMATION_BACKEND,requestSettledPropsSync,scheduleOnRN,updateJSProps]=this.__closure;const nativeOperations=[];let jsOperations=[];let flushPending=false;const processViewUpdates=function(tag,updates,isAnimatedProps){const jsPropNames=global._tagToJSPropNamesMapping[tag];if(!jsPropNames){if(!hasAnyProp(updates)){return{};}return{nativePropUpdates:isAnimatedProps&&USE_ANIMATION_BACKEND?{...updates}:updates};}let nativePropUpdates;let jsPropUpdates;for(const propName in updates){if(jsPropNames[propName]){jsPropUpdates??={};jsPropUpdates[propName]=updates[propName];}else{nativePropUpdates??={};nativePropUpdates[propName]=updates[propName];}}return{nativePropUpdates:nativePropUpdates,jsPropUpdates:jsPropUpdates};};return{update:function(viewDescriptors,updates,isAnimatedProps){var _this=this;viewDescriptors.value.forEach(function({tag:tag,shadowNodeWrapper:shadowNodeWrapper}){const viewTag=tag;const{nativePropUpdates:nativePropUpdates,jsPropUpdates:jsPropUpdates}=processViewUpdates(viewTag,updates,isAnimatedProps);if(nativePropUpdates){nativeOperations.push({shadowNodeWrapper:shadowNodeWrapper,updates:nativePropUpdates,isAnimatedProps:isAnimatedProps});}if(jsPropUpdates){jsOperations.push({tag:viewTag,updates:jsPropUpdates});}if(!flushPending&&(nativePropUpdates||jsPropUpdates)){global.__requestMapperRunFinalizer(_this.flush);flushPending=true;}});},flush:function(){if(nativeOperations.length){global._updateProps(nativeOperations);nativeOperations.length=0;requestSettledPropsSync();}if(jsOperations.length){scheduleOnRN(updateJSProps,jsOperations);jsOperations=[];}flushPending=false;if(!USE_ANIMATION_BACKEND){global._maybeFlushUIUpdatesQueue();}}};})"};
      r8[0] = r11;
      r8[1] = r10;
      r8[2] = r9;
      r9 = r5[4];
      r9 = Reflect.apply(r6, r2, [r9]);
      r9 = r9.requestSettledPropsSync;
      r8[3] = r9;
      r9 = r5[5];
      r9 = Reflect.apply(r6, r2, [r9]);
      r9 = r9.scheduleOnRN;
      r8[4] = r9;
      r8[5] = r7;
      r7 = H.scope(r4);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r7[4] = r2;
      r15 = r8;
      r9 = H.begin(r15);
      r8 = r15;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r14 = void 0;
      if (!(r1)) {
        r10 = r15;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r10;
          r1 = r3;
        }
      }
      r7[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r10 = r15;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r10;
          r1 = r3;
        }
      }
      r7[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r10 = r15;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r10;
          r1 = r3;
        }
      }
      r7[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r15;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r16 = r9;
        r3 = r16 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r7[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
        r16 = r9;
        r3 = r16 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r15;
          r1 = r3;
        }
      }
      r7[4] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r7 = make20897(r7);
      r9 = [];
      r9[0] = r14;
      r9[1] = r13;
      r9[2] = r12;
      r9[3] = r11;
      r9[4] = r10;
      r7.__closure = r9;
      r0 = 14973015495404.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r5 = r5[5];
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.scheduleOnUI;
      r6 = [];
      r8 = {code: "(function pnpm_updatePropsNativeTs4(){let[createUpdatePropsManager]=this.__closure;global.UpdatePropsManager=createUpdatePropsManager();})"};
      r6[0] = r8;
      r6[1] = r7;
      r4 = H.scope(r4);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20898(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 1654384514328.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F7312 · updateJSProps
  function make7312(env) {
    return H.capture(function updateJSProps(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const get_updateProps = get_default.updateProps;
      Reflect.apply(get_updateProps, get_default, [arg1]);
      return void 0;
    }, env);
  }

  // F20895 · pnpm_updatePropsNativeTs1
  function make20895(env) {
    return H.capture(function pnpm_updatePropsNativeTs1(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arguments[2];
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r6 = false;
      }
      r2 = env;
      r8 = arg2;
      if (r6) {
        r3 = r2[0];
        r3 = Reflect.apply(r3, r0, [r8]);
        r5 = "transformOrigin";
        r1 = r5 in r8;
        if (r1) {
          r4 = r2[1];
          r3 = r2[2];
          r3 = Reflect.apply(r4, r0, [r8, r5, r3]);
        }
        r5 = "transform";
        r1 = r5 in r8;
        if (r1) {
          r4 = r2[1];
          r3 = r2[3];
          r3 = Reflect.apply(r4, r0, [r8, r5, r3]);
        }
      }
      r3 = env.p;
      r3 = r3[0];
      r5 = r3.UpdatePropsManager;
      r4 = r5.update;
      r3 = r8;
      if (!(r6)) {
        r7 = r2[4];
        r2 = r7.build;
        r3 = Reflect.apply(r2, r7, [r8]);
      }
      r2 = arg1;
      r2 = Reflect.apply(r4, r5, [r2, r3, r6]);
      return r0;
    }, env);
  }

  // F20896 · hasAnyProp
  function make20896(env) {
    return H.capture(function hasAnyProp(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r4 = arg1;
      r5 = H.keys(r4); r0 = 0; r1 = r5 && r5.length;
      if (!(r5 === void 0)) {
        r3 = r5[r0++];
        if (!(r3 === void 0)) {
          r2 = true;
          return r2;
        }
      }
      r2 = false;
      return r2;
    }, env);
  }

  // F20897 · createUpdatePropsManager
  function make20897(env) {
    return H.capture(function createUpdatePropsManager() {
      "use strict";
      const scope = H.scope(env);
      const value = [];
      scope[0] = value;
      const value2 = [];
      scope[1] = value2;
      scope[2] = false;
      const value3 = {update: null, flush: null};
      value3.update = make30997(scope);
      value3.flush = make30998(scope);
      return value3;
    }, env);
  }

  // F20898 · pnpm_updatePropsNativeTs4
  function make20898(env) {
    return H.capture(function pnpm_updatePropsNativeTs4() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = value2();
      value.UpdatePropsManager = value3;
      return void 0;
    }, env);
  }

  // F30997 · update
  function make30997(env) {
    return H.capture(function update(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[2] = this;
      scope[1] = arg2;
      scope[0] = arg3;
      const get_value = arg1.value;
      const get_forEach = get_value.forEach;
      const value = make36194(scope);
      Reflect.apply(get_forEach, get_value, [value]);
      return void 0;
    }, env);
  }

  // F30998 · flush
  function make30998(env) {
    return H.capture(function flush() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[0];
      r4 = r3.length;
      if (r4) {
        r4 = env.p.p;
        r5 = r4[0];
        r4 = r5._updateProps;
        r4 = Reflect.apply(r4, r5, [r3]);
        r0 = 0;
        r3.length = r0;
        r3 = env.p;
        r3 = r3[2];
        r1 = void 0;
        r3 = Reflect.apply(r3, r1, []);
      }
      r3 = r2[1];
      r3 = r3.length;
      if (r3) {
        r3 = env.p;
        r5 = r3[3];
        r4 = r3[4];
        r3 = r2[1];
        r1 = void 0;
        r3 = Reflect.apply(r5, r1, [r4, r3]);
        r3 = [];
        r2[1] = r3;
      }
      r1 = false;
      r2[2] = r1;
      r2 = env.p;
      r2 = r2[1];
      if (!(r2)) {
        r2 = env.p.p;
        r3 = r2[0];
        r2 = r3._maybeFlushUIUpdatesQueue;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36194
  function make36194(env) {
    return H.capture(function fn36194(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = arg1;
            r11 = r4.tag;
            r13 = r4.shadowNodeWrapper;
            r4 = env.p;
            r18 = r5[1];
            r12 = r5[0];
            r6 = r4.p.p;
            r6 = r6[0];
            r6 = r6._tagToJSPropNamesMapping;
            r17 = r6[r11];
            if (r17) { block = 120; continue; }
            r7 = r4.p;
            r6 = r7[0];
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, [r18]);
            if (r6) { block = 74; continue; }
            r6 = {};
            block = 239; continue;
          case 74:
            r8 = r18;
            if (!r12) { block = 105; continue; }
            r7 = r7[1];
            r8 = r18;
            if (!r7) { block = 105; continue; }
            r7 = {};
            r25 = r7;
            r24 = r18;
            r9 = H.spread(r25, r24);
            r8 = r7;
          case 105:
            r7 = {nativePropUpdates: null};
            r7.nativePropUpdates = r8;
            r6 = r7;
            block = 239; continue;
          case 120:
            r15 = r18;
            r10 = void 0;
            r2 = null;
            r7 = void 0;
            r8 = void 0;
            r9 = void 0;
            r16 = H.keys(r15); r0 = 0; r1 = r16 && r16.length;
            if (r16 === void 0) { block = 222; continue; }
          case 141:
            r21 = r10;
            r19 = r7;
            r8 = r21;
            r9 = r19;
            r14 = r16[r0++];
            if (r14 === void 0) { block = 222; continue; }
            r22 = r14;
            r20 = r17[r22];
            if (r20) { block = 197; continue; }
            r20 = r19;
            if (!(r19 == r2)) { block = 181; continue; }
            r20 = {};
          case 181:
            r23 = r18[r22];
            r20[r22] = r23;
            r7 = r20;
            r10 = r21;
            block = 141; continue;
          case 197:
            r20 = r21;
            if (!(r21 == r2)) { block = 206; continue; }
            r20 = {};
          case 206:
            r21 = r18[r22];
            r20[r22] = r21;
            r10 = r20;
            r7 = r19;
            block = 141; continue;
          case 222:
            r7 = {nativePropUpdates: null, jsPropUpdates: null};
            r7.nativePropUpdates = r9;
            r7.jsPropUpdates = r8;
            r6 = r7;
          case 239:
            r7 = r6.nativePropUpdates;
            r6 = r6.jsPropUpdates;
            if (!r7) { block = 290; continue; }
            r10 = r4[0];
            r9 = r10.push;
            r8 = {shadowNodeWrapper: null, updates: null, isAnimatedProps: null};
            r8.shadowNodeWrapper = r13;
            r8.updates = r7;
            r8.isAnimatedProps = r12;
            r8 = Reflect.apply(r9, r10, [r8]);
          case 290:
            if (!r6) { block = 321; continue; }
            r10 = r4[1];
            r9 = r10.push;
            r8 = {tag: null, updates: null};
            r8.tag = r11;
            r8.updates = r6;
            r8 = Reflect.apply(r9, r10, [r8]);
          case 321:
            r2 = r4[2];
            if (r2) { block = 368; continue; }
            if (r7) { block = 334; continue; }
            if (!r6) { block = 368; continue; }
          case 334:
            r6 = env.p.p.p;
            r7 = r6[0];
            r6 = r7.__requestMapperRunFinalizer;
            r5 = r5[2];
            r5 = r5.flush;
            r5 = Reflect.apply(r6, r7, [r5]);
            r2 = true;
            r4[2] = r2;
          case 368:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  return make862(void 0);
};

// Metro 629 · checkInvalidReadDuringRender
module.exports = function(H) {
  // F630
  function make630(env) {
    return H.capture(function module629(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r6 = H.scope(env);
      r7 = metroRequire;
      r6[0] = r7;
      r5 = exports;
      r4 = dependencies;
      r6[1] = r4;
      r8 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r10, r11, [r5, r9, r8]);
      r8 = make6132(r6);
      r5.checkInvalidReadDuringRender = r8;
      r6 = make6133(r6);
      r5.checkInvalidWriteDuringRender = r6;
      r2 = void 0;
      r5.mutableHostDecorator = r2;
      r6 = [];
      r8 = {code: "(function mutableHostDecorator_Pnpm_mutablesCommonTs1(mutable,dirtyFlag){let[valueSetter]=this.__closure;const listeners=new Map();let value=mutable.value;let isDirty=false;const setDirtyFlag=function(dirty){dirtyFlag===null||dirtyFlag===void 0||dirtyFlag.setDirty(dirty);isDirty=dirty;};Object.defineProperties(mutable,{value:{get:function(){return value;},set:function(newValue){valueSetter(mutable,newValue);},enumerable:true,configurable:true},get:{value:function(){return mutable.value;},configurable:false,enumerable:false},set:{value:function(newValue){if(typeof newValue==='function'&&!newValue.__isAnimationDefinition){mutable.value=newValue(mutable.value);}else{mutable.value=newValue;}},configurable:false,enumerable:false},_value:{get:function(){return value;},set:function(newValue){if(!isDirty){setDirtyFlag(true);}value=newValue;listeners.forEach(function(listener){listener(newValue);});}},modify:{value:function(modifier,forceUpdate=true){valueSetter(mutable,modifier!==undefined?modifier(value):value,forceUpdate);},writable:true,enumerable:true,configurable:true},addListener:{value:function(id,listener){listeners.set(id,listener);},writable:true,enumerable:true,configurable:true},removeListener:{value:function(id){listeners.delete(id);},writable:true,enumerable:true,configurable:true},setDirtyFlag:{value:setDirtyFlag,writable:true,enumerable:true,configurable:true},_animation:{value:null,writable:true,enumerable:true,configurable:true},_isReanimatedSharedValue:{value:true,writable:true,enumerable:true,configurable:true}});return mutable;})"};
      r6[0] = r8;
      r4 = r4[1];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.valueSetter;
      r6[1] = r4;
      r4 = H.scope(env);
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
      r4 = make20294(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 3552537380434.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.mutableHostDecorator = r4;
      return r2;
    }, env);
  }

  // F6132 · checkInvalidReadDuringRender
  function make6132(env) {
    return H.capture(function checkInvalidReadDuringRender() {
      "use strict";
      return void 0;
    }, env);
  }

  // F6133 · checkInvalidWriteDuringRender
  function make6133(env) {
    return H.capture(function checkInvalidWriteDuringRender() {
      "use strict";
      return void 0;
    }, env);
  }

  // F20294 · mutableHostDecorator
  function make20294(env) {
    return H.capture(function mutableHostDecorator(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[2] = value2;
      const get_value = arg1.value;
      scope[3] = get_value;
      scope[4] = false;
      const fn_setDirtyFlag = make30836(scope);
      scope[5] = fn_setDirtyFlag;
      const global_Object = H.globalValue("Object");
      const get_defineProperties = global_Object.defineProperties;
      const value3 = {value: null, get: null, set: null, _value: null, modify: null, addListener: null, removeListener: null, setDirtyFlag: null, _animation: null, _isReanimatedSharedValue: null};
      const value4 = {get: null, set: null, enumerable: true, configurable: true};
      value4.get = make30837(scope);
      value4.set = make30838(scope);
      value3.value = value4;
      const value5 = {value: null, configurable: false, enumerable: false};
      value5.value = make30839(scope);
      value3.get = value5;
      const value6 = {value: null, configurable: false, enumerable: false};
      value6.value = make30840(scope);
      value3.set = value6;
      const value7 = {get: null, set: null};
      value7.get = make30841(scope);
      value7.set = make30842(scope);
      value3._value = value7;
      const value8 = {value: null, writable: true, enumerable: true, configurable: true};
      value8.value = make30843(scope);
      value3.modify = value8;
      const value9 = {value: null, writable: true, enumerable: true, configurable: true};
      value9.value = make30844(scope);
      value3.addListener = value9;
      const value10 = {value: null, writable: true, enumerable: true, configurable: true};
      value10.value = make30845(scope);
      value3.removeListener = value10;
      const value11 = {value: null, writable: true, enumerable: true, configurable: true};
      value11.value = fn_setDirtyFlag;
      value3.setDirtyFlag = value11;
      const value12 = {value: null, writable: true, enumerable: true, configurable: true};
      value3._animation = value12;
      const value13 = {value: true, writable: true, enumerable: true, configurable: true};
      value3._isReanimatedSharedValue = value13;
      Reflect.apply(get_defineProperties, global_Object, [arg1, value3]);
      return arg1;
    }, env);
  }

  // F30836 · setDirtyFlag
  function make30836(env) {
    return H.capture(function setDirtyFlag(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = arg1;
      r4 = r2[1];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = r4.setDirty;
        r3 = Reflect.apply(r3, r4, [r1]);
      }
      r2[4] = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30837 · get
  function make30837(env) {
    return H.capture(function get() {
      "use strict";
      return env[3];
    }, env);
  }

  // F30838 · set
  function make30838(env) {
    return H.capture(function set(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      value(value2, arg1);
      return void 0;
    }, env);
  }

  // F30839 · value
  function make30839(env) {
    return H.capture(function value() {
      "use strict";
      const value = env[0];
      return value.value;
    }, env);
  }

  // F30840 · value
  function make30840(env) {
    return H.capture(function value(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = arg1;
            if (!(typeof r2 === "function")) { block = 47; continue; }
            r3 = r2.__isAnimationDefinition;
            if (r3) { block = 47; continue; }
            r4 = r1[0];
            r3 = r4.value;
            r0 = void 0;
            r3 = Reflect.apply(r2, r0, [r3]);
            r4.value = r3;
            block = 57; continue;
          case 47:
            r1 = r1[0];
            r1.value = r2;
          case 57:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F30841 · get
  function make30841(env) {
    return H.capture(function get() {
      "use strict";
      return env[3];
    }, env);
  }

  // F30842 · set
  function make30842(env) {
    return H.capture(function set(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      r4 = r2[4];
      if (!(r4)) {
        r4 = r2[5];
        if (!(typeof r4 === "function")) {
          r6 = "Trying to call a non-function";
          r4 = H.invalid(r6);
        }
        r5 = r2[1];
        r0 = null;
        if (!(r5 == r0)) {
          r4 = r5.setDirty;
          r0 = true;
          r4 = Reflect.apply(r4, r5, [r0]);
        }
        r0 = true;
        r2[4] = r0;
      }
      r2[3] = r3;
      r3 = r2[2];
      r2 = r3.forEach;
      r1 = make36042(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30843 · value
  function make30843(env) {
    return H.capture(function value(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = true;
      }
      r6 = env;
      r7 = arg1;
      r2 = env.p;
      r4 = r2[0];
      r3 = r6[0];
      if (!(!(r7 === r0))) {
        r2 = r6[3];
      } else {
        r6 = r6[3];
        r2 = Reflect.apply(r7, r0, [r6]);
      }
      r2 = Reflect.apply(r4, r0, [r3, r2, r5]);
      return r0;
    }, env);
  }

  // F30844 · value
  function make30844(env) {
    return H.capture(function value(arg1, arg2) {
      "use strict";
      const value = env[2];
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F30845 · value
  function make30845(env) {
    return H.capture(function value(arg1) {
      "use strict";
      const value = env[2];
      const get_delete = value.delete;
      Reflect.apply(get_delete, value, [arg1]);
      return void 0;
    }, env);
  }

  // F36042
  function make36042(env) {
    return H.capture(function fn36042(arg1) {
      "use strict";
      const value = env[0];
      arg1(value);
      return void 0;
    }, env);
  }

  return make630(void 0);
};

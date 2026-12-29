// Metro 859 · makeViewDescriptorsSet
module.exports = function(H) {
  // F860
  function make860(env) {
    return H.capture(function module859(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.makeViewDescriptorsSet = make7310(scope);
      const value2 = {code: "(function pnpm_ViewDescriptorsSetTs1(descriptors){let[item,updater]=this.__closure;var _updater;const index=descriptors.findIndex(function(descriptor){return descriptor.tag===item.tag;});if(index!==-1){descriptors[index]=item;}else{descriptors.push(item);}(_updater=updater)===null||_updater===void 0||_updater(true);return descriptors;})"};
      scope[2] = value2;
      const value3 = {code: "(function pnpm_ViewDescriptorsSetTs2(descriptors){let[viewTag]=this.__closure;const index=descriptors.findIndex(function(descriptor){return descriptor.tag===viewTag;});if(index!==-1){descriptors.splice(index,1);}return descriptors;})"};
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F7310 · makeViewDescriptorsSet
  function make7310(env) {
    return H.capture(function makeViewDescriptorsSet() {
      "use strict";
      const scope = H.scope(env);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_makeMutable = value4.makeMutable;
      const value5 = [];
      const value6 = get_makeMutable(value5);
      scope[0] = value6;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[1] = value8;
      const value9 = {shareableViewDescriptors: null, add: null, remove: null, has: null};
      value9.shareableViewDescriptors = value6;
      value9.add = make20892(scope);
      value9.remove = make20893(scope);
      value9.has = make20894(scope);
      return value9;
    }, env);
  }

  // F20892 · add
  function make20892(env) {
    return H.capture(function add(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = env;
      r6 = arg1;
      r8 = r5[1];
      r7 = r8.add;
      r4 = r6.tag;
      r4 = Reflect.apply(r7, r8, [r4]);
      r4 = r6.shadowNodeWrapper;
      r8 = r6;
      if (r4) {
        r4 = {};
        r14 = r4;
        r13 = r6;
        r7 = H.spread(r14, r13);
        r7 = env.p;
        r9 = r7[0];
        r7 = r7[1];
        r7 = r7[1];
        r2 = void 0;
        r7 = Reflect.apply(r9, r2, [r7]);
        r9 = r7.ReanimatedModule;
        r7 = r9.createDetachedShadowNodeWrapper;
        r6 = r6.shadowNodeWrapper;
        r6 = Reflect.apply(r7, r9, [r6]);
        H.own(r4, "shadowNodeWrapper", r6);
        r8 = r4;
      }
      r6 = arg2;
      r2 = null;
      r1 = r6 == r2;
      r2 = void 0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r6.current;
      }
      r6 = r5[0];
      r5 = r6.modify;
      r7 = env.p;
      r9 = r7[2];
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r7[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r4[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36192(r4);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r4.__closure = r8;
      r0 = 7481939312552.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r1 = false;
      r4 = Reflect.apply(r5, r6, [r4, r1]);
      return r2;
    }, env);
  }

  // F20893 · remove
  function make20893(env) {
    return H.capture(function remove(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r5 = env;
      r4 = arg1;
      r7 = r5[1];
      r6 = r7.delete;
      r6 = Reflect.apply(r6, r7, [r4]);
      r6 = r5[0];
      r5 = r6.modify;
      r7 = env.p;
      r8 = r7[3];
      r7 = [];
      r7[0] = r8;
      r7[1] = r4;
      r4 = H.scope(null);
      r2 = void 0;
      r4[0] = r2;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r4[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make36193(r4);
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 13805714304784.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r1 = false;
      r4 = Reflect.apply(r5, r6, [r4, r1]);
      return r2;
    }, env);
  }

  // F20894 · has
  function make20894(env) {
    return H.capture(function has(arg1) {
      "use strict";
      const value = env[1];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F36192 · pnpm_ViewDescriptorsSetTs1
  function make36192(env) {
    return H.capture(function pnpm_ViewDescriptorsSetTs1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = arg1;
      r6 = r3.findIndex;
      r5 = make38171(r4);
      r6 = Reflect.apply(r6, r3, [r5]);
      r0 = -1;
      if (!(!(r6 === r0))) {
        r7 = r3.push;
        r5 = r4[0];
        r5 = Reflect.apply(r7, r3, [r5]);
      } else {
        r5 = r4[0];
        r3[r6] = r5;
      }
      r4 = r4[1];
      r1 = null;
      if (!(r4 == r1)) {
        r2 = true;
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r2]);
      }
      return r3;
    }, env);
  }

  // F36193 · pnpm_ViewDescriptorsSetTs2
  function make36193(env) {
    return H.capture(function pnpm_ViewDescriptorsSetTs2(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r3 = r1.findIndex;
      r2 = env;
      r2 = make38172(r2);
      r3 = Reflect.apply(r3, r1, [r2]);
      r0 = -1;
      if (!(r3 === r0)) {
        r2 = r1.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r1, [r3, r0]);
      }
      return r1;
    }, env);
  }

  // F38171
  function make38171(env) {
    return H.capture(function fn38171(arg1) {
      "use strict";
      const get_tag = arg1.tag;
      const value = env[0];
      const get_tag2 = value.tag;
      return get_tag === get_tag2;
    }, env);
  }

  // F38172
  function make38172(env) {
    return H.capture(function fn38172(arg1) {
      "use strict";
      const get_tag = arg1.tag;
      const value = env[0];
      return get_tag === value;
    }, env);
  }

  return make860(void 0);
};

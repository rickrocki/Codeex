// Metro 618 · AnimationConfigBuilder
module.exports = function(H) {
  // F619
  function make619(env) {
    return H.capture(function module618(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
      r0 = void 0;
      r2.AnimationConfigBuilder = r0;
      r2.ComplexAnimationBuilder = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.BaseAnimationBuilder;
      r1 = H.derived(make6055(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "easing";
      r4 = make6056(r0);
      H.own(r1, r5, r4, false);
      r4 = make6057(r0);
      H.own(r6, r5, r4, false);
      r5 = "rotate";
      r4 = make6058(r0);
      H.own(r1, r5, r4, false);
      r4 = make6059(r0);
      H.own(r6, r5, r4, false);
      r5 = "springify";
      r4 = make6060(r0);
      H.own(r1, r5, r4, false);
      r4 = make6061(r3);
      H.own(r6, r5, r4, false);
      r5 = "dampingRatio";
      r4 = make6062(r0);
      H.own(r1, r5, r4, false);
      r4 = make6063(r0);
      H.own(r6, r5, r4, false);
      r5 = "damping";
      r4 = make6064(r0);
      H.own(r1, r5, r4, false);
      r4 = make6065(r0);
      H.own(r6, r5, r4, false);
      r5 = "mass";
      r4 = make6066(r0);
      H.own(r1, r5, r4, false);
      r4 = make6067(r0);
      H.own(r6, r5, r4, false);
      r5 = "stiffness";
      r4 = make6068(r0);
      H.own(r1, r5, r4, false);
      r4 = make6069(r0);
      H.own(r6, r5, r4, false);
      r5 = "overshootClamping";
      r4 = make6070(r0);
      H.own(r1, r5, r4, false);
      r4 = make6071(r0);
      H.own(r6, r5, r4, false);
      r5 = "restDisplacementThreshold";
      r4 = make6072(r0);
      H.own(r1, r5, r4, false);
      r4 = make6073(r0);
      H.own(r6, r5, r4, false);
      r5 = "restSpeedThreshold";
      r4 = make6074(r0);
      H.own(r1, r5, r4, false);
      r4 = make6075(r0);
      H.own(r6, r5, r4, false);
      r5 = "energyThreshold";
      r4 = make6076(r0);
      H.own(r1, r5, r4, false);
      r4 = make6077(r0);
      H.own(r6, r5, r4, false);
      r5 = "getAnimationAndConfig";
      r4 = make6078(r3);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r2.AnimationConfigBuilder = r1;
      r1 = H.derived(make6079(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "withInitialValues";
      r4 = make6080(r0);
      H.own(r1, r5, r4, false);
      r4 = make6081(r0);
      H.own(r6, r5, r4, false);
      r5 = "withTargetValues";
      r4 = make6082(r0);
      H.own(r1, r5, r4, false);
      r4 = make6083(r0);
      H.own(r6, r5, r4, false);
      r3[3] = r1;
      r2.ComplexAnimationBuilder = r1;
      return r0;
    }, env);
  }

  // F6055 · AnimationConfigBuilder
  function make6055(env) {
    return H.capture(function AnimationConfigBuilder() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F6056 · easing
  function make6056(env) {
    return H.capture(function easing(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_easing = value.easing;
      return Reflect.apply(get_easing, value, [arg1]);
    }, env);
  }

  // F6057 · easing
  function make6057(env) {
    return H.capture(function easing(arg1) {
      "use strict";
      this.easingV = arg1;
      return this;
    }, env);
  }

  // F6058 · rotate
  function make6058(env) {
    return H.capture(function rotate(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_rotate = value.rotate;
      return Reflect.apply(get_rotate, value, [arg1]);
    }, env);
  }

  // F6059 · rotate
  function make6059(env) {
    return H.capture(function rotate(arg1) {
      "use strict";
      this.rotateV = arg1;
      return this;
    }, env);
  }

  // F6060 · springify
  function make6060(env) {
    return H.capture(function springify(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_springify = value.springify;
      return Reflect.apply(get_springify, value, [arg1]);
    }, env);
  }

  // F6061 · springify
  function make6061(env) {
    return H.capture(function springify(arg1) {
      "use strict";
      this.durationV = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_withSpring = value4.withSpring;
      this.type = get_withSpring;
      return this;
    }, env);
  }

  // F6062 · dampingRatio
  function make6062(env) {
    return H.capture(function dampingRatio(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_dampingRatio = value.dampingRatio;
      return Reflect.apply(get_dampingRatio, value, [arg1]);
    }, env);
  }

  // F6063 · dampingRatio
  function make6063(env) {
    return H.capture(function dampingRatio(arg1) {
      "use strict";
      this.dampingRatioV = arg1;
      return this;
    }, env);
  }

  // F6064 · damping
  function make6064(env) {
    return H.capture(function damping(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_damping = value.damping;
      return Reflect.apply(get_damping, value, [arg1]);
    }, env);
  }

  // F6065 · damping
  function make6065(env) {
    return H.capture(function damping(arg1) {
      "use strict";
      this.dampingV = arg1;
      return this;
    }, env);
  }

  // F6066 · mass
  function make6066(env) {
    return H.capture(function mass(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_mass = value.mass;
      return Reflect.apply(get_mass, value, [arg1]);
    }, env);
  }

  // F6067 · mass
  function make6067(env) {
    return H.capture(function mass(arg1) {
      "use strict";
      this.massV = arg1;
      return this;
    }, env);
  }

  // F6068 · stiffness
  function make6068(env) {
    return H.capture(function stiffness(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_stiffness = value.stiffness;
      return Reflect.apply(get_stiffness, value, [arg1]);
    }, env);
  }

  // F6069 · stiffness
  function make6069(env) {
    return H.capture(function stiffness(arg1) {
      "use strict";
      this.stiffnessV = arg1;
      return this;
    }, env);
  }

  // F6070 · overshootClamping
  function make6070(env) {
    return H.capture(function overshootClamping(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_overshootClamping = value.overshootClamping;
      return Reflect.apply(get_overshootClamping, value, [arg1]);
    }, env);
  }

  // F6071 · overshootClamping
  function make6071(env) {
    return H.capture(function overshootClamping(arg1) {
      "use strict";
      this.overshootClampingV = arg1;
      return this;
    }, env);
  }

  // F6072 · restDisplacementThreshold
  function make6072(env) {
    return H.capture(function restDisplacementThreshold(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      return Reflect.apply(get_createInstance, this, []);
    }, env);
  }

  // F6073 · restDisplacementThreshold
  function make6073(env) {
    return H.capture(function restDisplacementThreshold(arg1) {
      "use strict";
      return this;
    }, env);
  }

  // F6074 · restSpeedThreshold
  function make6074(env) {
    return H.capture(function restSpeedThreshold(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      return Reflect.apply(get_createInstance, this, []);
    }, env);
  }

  // F6075 · restSpeedThreshold
  function make6075(env) {
    return H.capture(function restSpeedThreshold(arg1) {
      "use strict";
      return this;
    }, env);
  }

  // F6076 · energyThreshold
  function make6076(env) {
    return H.capture(function energyThreshold(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_energyThreshold = value.energyThreshold;
      return Reflect.apply(get_energyThreshold, value, [arg1]);
    }, env);
  }

  // F6077 · energyThreshold
  function make6077(env) {
    return H.capture(function energyThreshold(arg1) {
      "use strict";
      this.energyThresholdV = arg1;
      return this;
    }, env);
  }

  // F6078 · getAnimationAndConfig
  function make6078(env) {
    return H.capture(function getAnimationAndConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = this;
      r13 = env;
      r1 = r2.durationV;
      r5 = r2.easingV;
      r7 = r2.rotateV;
      r3 = r2.type;
      if (!(r3)) {
        r4 = r13[0];
        r3 = r13[1];
        r3 = r3[1];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.withTiming;
      } else {
        r3 = r2.type;
      }
      r4 = H.scope(null);
      r6 = r2.dampingV;
      r12 = r2.dampingRatioV;
      r11 = r2.massV;
      r10 = r2.stiffnessV;
      r9 = r2.overshootClampingV;
      r8 = r2.energyThresholdV;
      r2 = {};
      r4[0] = r2;
      r14 = r13[0];
      r13 = r13[1];
      r13 = r13[1];
      r0 = void 0;
      r13 = Reflect.apply(r14, r0, [r13]);
      r13 = r13.withTiming;
      if (!(!(r3 === r13))) {
        if (r5) {
          r2.easing = r5;
        }
      }
      r5 = {variableName: "damping", value: null};
      r5.value = r6;
      r6 = [];
      r6[0] = r5;
      r5 = {variableName: "dampingRatio", value: null};
      r5.value = r12;
      r6[1] = r5;
      r5 = {variableName: "mass", value: null};
      r5.value = r11;
      r6[2] = r5;
      r5 = {variableName: "stiffness", value: null};
      r5.value = r10;
      r6[3] = r5;
      r5 = {variableName: "overshootClamping", value: null};
      r5.value = r9;
      r6[4] = r5;
      r5 = {variableName: "energyThreshold", value: null};
      r5.value = r8;
      r6[5] = r5;
      r5 = {variableName: "rotate", value: null};
      r5.value = r7;
      r6[6] = r5;
      r5 = r6.forEach;
      r4 = make20278(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r1 === r0)) {
        r2.duration = r1;
      }
      r1 = [];
      r1[0] = r3;
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F6079 · ComplexAnimationBuilder
  function make6079(env) {
    return H.capture(function ComplexAnimationBuilder() {
      "use strict";
      const value = env[3];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F6080 · withInitialValues
  function make6080(env) {
    return H.capture(function withInitialValues(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_withInitialValues = value.withInitialValues;
      return Reflect.apply(get_withInitialValues, value, [arg1]);
    }, env);
  }

  // F6081 · withInitialValues
  function make6081(env) {
    return H.capture(function withInitialValues(arg1) {
      "use strict";
      this.initialValues = arg1;
      return this;
    }, env);
  }

  // F6082 · withTargetValues
  function make6082(env) {
    return H.capture(function withTargetValues(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_withTargetValues = value.withTargetValues;
      return Reflect.apply(get_withTargetValues, value, [arg1]);
    }, env);
  }

  // F6083 · withTargetValues
  function make6083(env) {
    return H.capture(function withTargetValues(arg1) {
      "use strict";
      this.targetValues = arg1;
      return this;
    }, env);
  }

  // F20278
  function make20278(env) {
    return H.capture(function fn20278(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = arg1;
      r3 = r1.value;
      r2 = r1.variableName;
      if (r3) {
        r1 = env;
        r1 = r1[0];
        r1[r2] = r3;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make619(void 0);
};

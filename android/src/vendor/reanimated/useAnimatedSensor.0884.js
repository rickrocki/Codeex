// Metro 884 · useAnimatedSensor
module.exports = function(H) {
  // F885
  function make885(env) {
    return H.capture(function module884(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r5 = H.scope(env);
      r9 = metroRequire;
      r5[0] = r9;
      r6 = exports;
      r8 = dependencies;
      r5[1] = r8;
      r4 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r7 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r10, r11, [r6, r7, r4]);
      r4 = make7370(r5);
      r6.useAnimatedSensor = r4;
      r4 = r8[0];
      r2 = void 0;
      r4 = Reflect.apply(r9, r2, [r4]);
      r5[2] = r4;
      r7 = [];
      r4 = {code: "(function eulerToQuaternion_Pnpm_useAnimatedSensorTs1(pitch,roll,yaw){const c1=Math.cos(pitch/2);const s1=Math.sin(pitch/2);const c2=Math.cos(roll/2);const s2=Math.sin(roll/2);const c3=Math.cos(yaw/2);const s3=Math.sin(yaw/2);return[s1*c2*c3-c1*s2*s3,c1*s2*c3+s1*c2*s3,c1*c2*s3+s1*s2*c3,c1*c2*c3-s1*s2*s3];})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20949(r2);
      r0 = 262887109432.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r7 = {code: "(function adjustRotationToInterfaceOrientation_Pnpm_useAnimatedSensorTs2(data){let[InterfaceOrientation,eulerToQuaternion]=this.__closure;const{interfaceOrientation:interfaceOrientation,pitch:pitch,roll:roll,yaw:yaw}=data;if(interfaceOrientation===InterfaceOrientation.ROTATION_90){data.pitch=roll;data.roll=-pitch;data.yaw=yaw-Math.PI/2;}else if(interfaceOrientation===InterfaceOrientation.ROTATION_270){data.pitch=-roll;data.roll=pitch;data.yaw=yaw+Math.PI/2;}else if(interfaceOrientation===InterfaceOrientation.ROTATION_180){data.pitch*=-1;data.roll*=-1;data.yaw*=-1;}const q=eulerToQuaternion(data.pitch,data.roll,data.yaw);data.qx=q[0];data.qy=q[1];data.qz=q[2];data.qw=q[3];return data;})"};
      r6[0] = r7;
      r7 = r8[1];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.InterfaceOrientation;
      r6[1] = r7;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r12 = r6;
      r7 = H.begin(r12);
      r6 = r12;
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r10;
      }
      r11 = void 0;
      if (!(r1)) {
        r10 = r12;
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r13 = r7;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r4[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
        r13 = r7;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r12;
          r1 = r3;
        }
      }
      r4[1] = r10;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20950(r4);
      r7 = [];
      r7[0] = r11;
      r7[1] = r10;
      r4.__closure = r7;
      r0 = 16982514813329.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r7 = {code: "(function adjustVectorToInterfaceOrientation_Pnpm_useAnimatedSensorTs3(data){let[InterfaceOrientation]=this.__closure;const{interfaceOrientation:interfaceOrientation,x:x,y:y}=data;if(interfaceOrientation===InterfaceOrientation.ROTATION_90){data.x=-y;data.y=x;}else if(interfaceOrientation===InterfaceOrientation.ROTATION_270){data.x=y;data.y=-x;}else if(interfaceOrientation===InterfaceOrientation.ROTATION_180){data.x*=-1;data.y*=-1;}return data;})"};
      r6[0] = r7;
      r7 = r8[1];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.InterfaceOrientation;
      r6[1] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r12 = r6;
      r10 = H.begin(r12);
      r6 = r12;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r6 = r10;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r11;
      }
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
        r13 = r10;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r12;
          r1 = r3;
        }
      }
      r7[0] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r7 = make20951(r7);
      r10 = [];
      r10[0] = r11;
      r7.__closure = r10;
      r0 = 4544131326927.0;
      r7.__workletHash = r0;
      r7.__initData = r6;
      r6 = [];
      r10 = {code: "(function adjustDataToInterfaceOrientation_Pnpm_useAnimatedSensorTs4(sensorType,data){let[SensorType,adjustVectorToInterfaceOrientation,adjustRotationToInterfaceOrientation]=this.__closure;switch(sensorType){case SensorType.ACCELEROMETER:case SensorType.GYROSCOPE:case SensorType.GRAVITY:case SensorType.MAGNETIC_FIELD:return adjustVectorToInterfaceOrientation(data);case SensorType.ROTATION:return adjustRotationToInterfaceOrientation(data);}})"};
      r6[0] = r10;
      r8 = r8[1];
      r8 = Reflect.apply(r9, r2, [r8]);
      r8 = r8.SensorType;
      r6[1] = r8;
      r6[2] = r7;
      r6[3] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r11 = r6;
      r7 = H.begin(r11);
      r6 = r11;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r10 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[1] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r4[2] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20952(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 7185976917906.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[3] = r4;
      r4 = make7371(r2);
      r5[4] = r4;
      r4 = make7372(r5);
      r5[5] = r4;
      r4 = make7373(r2);
      r5[6] = r4;
      r4 = {code: "(function pnpm_useAnimatedSensorTs5(data){let[sensor,adjustToInterfaceOrientation,adjustDataToInterfaceOrientation,sensorType]=this.__closure;sensor.value=adjustToInterfaceOrientation?adjustDataToInterfaceOrientation(sensorType,data):data;})"};
      r5[7] = r4;
      return r2;
    }, env);
  }

  // F7370 · useAnimatedSensor
  function make7370(env) {
    return H.capture(function useAnimatedSensor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = H.scope(env);
      r8 = arg1;
      r2[0] = r8;
      r3 = arg2;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = {};
      }
      r9 = r3.interval;
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r9 = "auto";
      }
      r2[1] = r9;
      r4 = r3.adjustToInterfaceOrientation;
      if (!(!(r4 === r0))) {
        r4 = true;
      }
      r11 = env;
      r2[2] = r4;
      r5 = r3.iosReferenceFrame;
      if (!(!(r5 === r0))) {
        r6 = r11[0];
        r3 = r11[1];
        r3 = r3[1];
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.IOSReferenceFrame;
        r5 = r3.Auto;
      }
      r2[3] = r5;
      r3 = r11[2];
      r7 = r3.useMemo;
      r6 = [];
      r6[0] = r9;
      r6[1] = r4;
      r6[2] = r5;
      r5 = make20944(r2);
      r5 = Reflect.apply(r7, r0, [r5, r6]);
      r2[4] = r5;
      r9 = r3.useCallback;
      r7 = [];
      r7[0] = r8;
      r6 = make20945(r2);
      r10 = Reflect.apply(r9, r0, [r6, r7]);
      r9 = r3.useSyncExternalStore;
      r7 = r11[5];
      r6 = r11[6];
      r6 = Reflect.apply(r9, r0, [r7, r10, r6]);
      r2[5] = r6;
      r10 = r3.useMemo;
      r9 = [];
      r9[0] = r8;
      r9[1] = r5;
      r7 = make20946(r2);
      r7 = Reflect.apply(r10, r0, [r7, r9]);
      r2[6] = r7;
      r10 = r3.useRef;
      r9 = {sensorType: null, config: null, unregister: null};
      r9.sensorType = r8;
      r9.config = r5;
      r11 = r11[4];
      r9.unregister = r11;
      r9 = Reflect.apply(r10, r0, [r9]);
      r2[7] = r9;
      r10 = r3.useEffect;
      r9 = [];
      r9[0] = r8;
      r9[1] = r5;
      r9[2] = r7;
      r9[3] = r4;
      r4 = make20947(r2);
      r4 = Reflect.apply(r10, r0, [r4, r9]);
      r4 = r3.useMemo;
      r3 = [];
      r3[0] = r8;
      r3[1] = r7;
      r3[2] = r6;
      r3[3] = r5;
      r2 = make20948(r2);
      r2 = Reflect.apply(r4, r0, [r2, r3]);
      return r2;
    }, env);
  }

  // F7371 · NOOP
  function make7371(env) {
    return H.capture(function NOOP() {
      "use strict";
      return void 0;
    }, env);
  }

  // F7372 · subscribeToSensorAvailability
  function make7372(env) {
    return H.capture(function subscribeToSensorAvailability() {
      "use strict";
      return env[4];
    }, env);
  }

  // F7373 · getServerSensorAvailability
  function make7373(env) {
    return H.capture(function getServerSensorAvailability() {
      "use strict";
      return false;
    }, env);
  }

  // F20944
  function make20944(env) {
    return H.capture(function fn20944() {
      "use strict";
      const value = {interval: null, adjustToInterfaceOrientation: null, iosReferenceFrame: null};
      const value2 = env[1];
      value.interval = value2;
      const value3 = env[2];
      value.adjustToInterfaceOrientation = value3;
      const value4 = env[3];
      value.iosReferenceFrame = value4;
      return value;
    }, env);
  }

  // F20945
  function make20945(env) {
    return H.capture(function fn20945() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_isSensorAvailable = value4.isSensorAvailable;
      const value5 = env[0];
      return get_isSensorAvailable(value5);
    }, env);
  }

  // F20946
  function make20946(env) {
    return H.capture(function fn20946() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_initializeSensor = value4.initializeSensor;
      const value5 = env[0];
      const value6 = env[4];
      return get_initializeSensor(value5, value6);
    }, env);
  }

  // F20947
  function make20947(env) {
    return H.capture(function fn20947() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r5 = env;
      r4 = env.p;
      r7 = r4[0];
      r6 = r4[1];
      r6 = r6[2];
      r2 = void 0;
      r6 = Reflect.apply(r7, r2, [r6]);
      r9 = r6.registerSensor;
      r8 = r5[0];
      r7 = r5[4];
      r6 = r4[7];
      r10 = [];
      r10[0] = r6;
      r6 = r5[6];
      r10[1] = r6;
      r6 = r5[2];
      r10[2] = r6;
      r6 = r4[3];
      r10[3] = r6;
      r10[4] = r8;
      r6 = H.scope(null);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r16 = r10;
      r11 = H.begin(r16);
      r10 = r16;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r15 = void 0;
      if (!(r1)) {
        r12 = r16;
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
      r6[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r12 = r16;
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
      r6[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r16;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r17 = r11;
        r3 = r17 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r6[2] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
        r17 = r11;
        r3 = r17 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r16;
          r1 = r3;
        }
      }
      r6[3] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r4 = H.scope(r4);
      r6 = make36204(r6);
      r11 = [];
      r11[0] = r15;
      r11[1] = r14;
      r11[2] = r13;
      r11[3] = r12;
      r6.__closure = r11;
      r0 = 4029983037524.0;
      r6.__workletHash = r0;
      r6.__initData = r10;
      r6 = Reflect.apply(r9, r2, [r8, r7, r6]);
      r4[0] = r6;
      r0 = -1;
      r2 = r6 !== r0;
      r4[1] = r2;
      r4 = make31034(r4);
      r6 = r5[7];
      r5 = {sensorType: null, config: null, unregister: null};
      r5.sensorType = r8;
      r5.config = r7;
      r5.unregister = r4;
      r6.current = r5;
      return r4;
    }, env);
  }

  // F20948
  function make20948(env) {
    return H.capture(function fn20948() {
      "use strict";
      const value = {sensor: null, isAvailable: null, config: null, unregister: null};
      const value2 = env[6];
      value.sensor = value2;
      const value3 = env[5];
      value.isAvailable = value3;
      const value4 = env[4];
      value.config = value4;
      value.unregister = make31035(env);
      return value;
    }, env);
  }

  // F20949 · eulerToQuaternion
  function make20949(env) {
    return H.capture(function eulerToQuaternion(arg1, arg2, arg3) {
      "use strict";
      const global_Math = H.globalValue("Math");
      const get_cos = global_Math.cos;
      const value = arg1 / 2;
      const value2 = Reflect.apply(get_cos, global_Math, [value]);
      const global_Math2 = H.globalValue("Math");
      const get_sin = global_Math2.sin;
      const value3 = arg1 / 2;
      const value4 = Reflect.apply(get_sin, global_Math2, [value3]);
      const global_Math3 = H.globalValue("Math");
      const get_cos2 = global_Math3.cos;
      const value5 = arg2 / 2;
      const value6 = Reflect.apply(get_cos2, global_Math3, [value5]);
      const global_Math4 = H.globalValue("Math");
      const get_sin2 = global_Math4.sin;
      const value7 = arg2 / 2;
      const value8 = Reflect.apply(get_sin2, global_Math4, [value7]);
      const global_Math5 = H.globalValue("Math");
      const get_cos3 = global_Math5.cos;
      const value9 = arg3 / 2;
      const value10 = Reflect.apply(get_cos3, global_Math5, [value9]);
      const global_Math6 = H.globalValue("Math");
      const get_sin3 = global_Math6.sin;
      const value11 = arg3 / 2;
      const value12 = Reflect.apply(get_sin3, global_Math6, [value11]);
      const value13 = value4 * value6;
      const value14 = value13 * value10;
      const value15 = value2 * value8;
      const value16 = value15 * value12;
      const value17 = value14 - value16;
      const value18 = [];
      value18[0] = value17;
      const value19 = value2 * value8;
      const value20 = value19 * value10;
      const value21 = value4 * value6;
      const value22 = value21 * value12;
      const value23 = value20 + value22;
      value18[1] = value23;
      const value24 = value2 * value6;
      const value25 = value24 * value12;
      const value26 = value4 * value8;
      const value27 = value26 * value10;
      const value28 = value25 + value27;
      value18[2] = value28;
      const value29 = value2 * value6;
      const value30 = value29 * value10;
      const value31 = value4 * value8;
      const value32 = value31 * value12;
      const value33 = value30 - value32;
      value18[3] = value33;
      return value18;
    }, env);
  }

  // F20950 · adjustRotationToInterfaceOrientation
  function make20950(env) {
    return H.capture(function adjustRotationToInterfaceOrientation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r9 = r3.interfaceOrientation;
            r6 = r3.pitch;
            r7 = r3.roll;
            r5 = r3.yaw;
            r8 = r4[0];
            r10 = r8.ROTATION_90;
            if (r9 === r10) { block = 174; continue; }
            r10 = r8.ROTATION_270;
            if (r9 === r10) { block = 126; continue; }
            r8 = r8.ROTATION_180;
            if (!(r9 === r8)) { block = 220; continue; }
            r8 = r3.pitch;
            r0 = -1;
            r1 = r8 * r0;
            r3.pitch = r1;
            r8 = r3.roll;
            r1 = r8 * r0;
            r3.roll = r1;
            r8 = r3.yaw;
            r0 = r8 * r0;
            r3.yaw = r0;
            block = 220; continue;
          case 126:
            r8 = -r7;
            r3.pitch = r8;
            r3.roll = r6;
            r8 = globalThis;
            r8 = H.globalValue("Math");
            r8 = r8.PI;
            r0 = 2;
            r0 = r8 / r0;
            r8 = r5 + r0;
            r3.yaw = r8;
            block = 220; continue;
          case 174:
            r3.pitch = r7;
            r6 = -r6;
            r3.roll = r6;
            r6 = globalThis;
            r6 = H.globalValue("Math");
            r6 = r6.PI;
            r0 = 2;
            r0 = r6 / r0;
            r0 = r5 - r0;
            r3.yaw = r0;
          case 220:
            r7 = r4[1];
            r6 = r3.pitch;
            r5 = r3.roll;
            r4 = r3.yaw;
            r2 = void 0;
            r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
            r5 = r4[0];
            r3.qx = r5;
            r5 = r4[1];
            r3.qy = r5;
            r5 = r4[2];
            r3.qz = r5;
            r4 = r4[3];
            r3.qw = r4;
            return r3;
        }
      }
    }, env);
  }

  // F20951 · adjustVectorToInterfaceOrientation
  function make20951(env) {
    return H.capture(function adjustVectorToInterfaceOrientation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r6 = r2.interfaceOrientation;
            r3 = r2.x;
            r4 = r2.y;
            r5 = env;
            r5 = r5[0];
            r7 = r5.ROTATION_90;
            if (r6 === r7) { block = 111; continue; }
            r7 = r5.ROTATION_270;
            if (r6 === r7) { block = 94; continue; }
            r5 = r5.ROTATION_180;
            if (!(r6 === r5)) { block = 126; continue; }
            r5 = r2.x;
            r0 = -1;
            r1 = r5 * r0;
            r2.x = r1;
            r5 = r2.y;
            r0 = r5 * r0;
            r2.y = r0;
            block = 126; continue;
          case 94:
            r2.x = r4;
            r5 = -r3;
            r2.y = r5;
            block = 126; continue;
          case 111:
            r4 = -r4;
            r2.x = r4;
            r2.y = r3;
          case 126:
            return r2;
        }
      }
    }, env);
  }

  // F20952 · adjustDataToInterfaceOrientation
  function make20952(env) {
    return H.capture(function adjustDataToInterfaceOrientation(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = arg1;
      r2 = arg2;
      r3 = r1[0];
      r5 = r3.ACCELEROMETER;
      if (!(r5 === r4)) {
        r5 = r3.GYROSCOPE;
        if (!(r5 === r4)) {
          r5 = r3.GRAVITY;
          if (!(r5 === r4)) {
            r5 = r3.MAGNETIC_FIELD;
            if (!(r5 === r4)) {
              r3 = r3.ROTATION;
              if (!(r3 === r4)) {
                r0 = void 0;
                return r0;
              }
              r3 = r1[2];
              r0 = void 0;
              r3 = Reflect.apply(r3, r0, [r2]);
              return r3;
            }
          }
        }
      }
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r1;
    }, env);
  }

  // F31034 · unregister
  function make31034(env) {
    return H.capture(function unregister() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[1];
      if (r0) {
        r0 = false;
        r1[1] = r0;
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.unregisterSensor;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31035 · unregister
  function make31035(env) {
    return H.capture(function unregister() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[7];
      r2 = r2.current;
      r4 = r2.sensorType;
      r3 = r1[0];
      if (!(!(r4 === r3))) {
        r3 = r2.config;
        r1 = r1[4];
        if (!(!(r3 === r1))) {
          r1 = r2.unregister;
          r1 = Reflect.apply(r1, r2, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36204 · pnpm_useAnimatedSensorTs5
  function make36204(env) {
    return H.capture(function pnpm_useAnimatedSensorTs5(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = arg1;
      r2 = r3[0];
      r4 = r3[1];
      r1 = r5;
      if (r4) {
        r4 = r3[2];
        r3 = r3[3];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3, r5]);
      }
      r2.value = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  return make885(void 0);
};

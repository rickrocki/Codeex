// Metro 800 · Sensor
module.exports = function(H) {
  // F801
  function make801(env) {
    return H.capture(function module800(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = make7025(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "register";
      r4 = make7026(r3);
      H.own(r5, r6, r4, false);
      r6 = "isRunning";
      r4 = make7027(r0);
      H.own(r5, r6, r4, false);
      r6 = "isAvailable";
      r4 = make7028(r0);
      H.own(r5, r6, r4, false);
      r6 = "getSharedValue";
      r4 = make7029(r0);
      H.own(r5, r6, r4, false);
      r4 = "unregister";
      r3 = make7030(r3);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7025 · Sensor
  function make7025(env) {
    return H.capture(function Sensor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = new.target;
            r1 = r1.prototype;
            r1 = Object.setPrototypeOf({listenersNumber: 0, sensorId: null}, r1);
            r5 = arg1;
            r1.sensorType = r5;
            r3 = arg2;
            r1.config = r3;
            r4 = r2[0];
            r2 = r2[1];
            r3 = r2[1];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.makeMutable;
            r6 = r2[0];
            r6 = Reflect.apply(r4, r0, [r6]);
            r6 = r6.SensorType;
            r6 = r6.ACCELEROMETER;
            if (r6 === r5) { block = 203; continue; }
            r6 = r2[0];
            r6 = Reflect.apply(r4, r0, [r6]);
            r6 = r6.SensorType;
            r6 = r6.GYROSCOPE;
            if (r6 === r5) { block = 203; continue; }
            r6 = r2[0];
            r6 = Reflect.apply(r4, r0, [r6]);
            r6 = r6.SensorType;
            r6 = r6.GRAVITY;
            if (r6 === r5) { block = 203; continue; }
            r6 = r2[0];
            r6 = Reflect.apply(r4, r0, [r6]);
            r6 = r6.SensorType;
            r6 = r6.MAGNETIC_FIELD;
            if (r6 === r5) { block = 203; continue; }
            r2 = r2[0];
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.SensorType;
            r4 = r2.ROTATION;
            r2 = void 0;
            if (!(r4 === r5)) { block = 213; continue; }
            r2 = {qw: 0, qx: 0, qy: 0, qz: 0, yaw: 0, pitch: 0, roll: 0, interfaceOrientation: 0};
            block = 213; continue;
          case 203:
            r2 = {x: 0, y: 0, z: 0, interfaceOrientation: 0};
          case 213:
            r2 = Reflect.apply(r3, r0, [r2]);
            r1.data = r2;
            return r1;
        }
      }
    }, env);
  }

  // F7026 · register
  function make7026(env) {
    return H.capture(function register(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = this;
      r4 = env;
      r3 = r2.config;
      r8 = r2.sensorType;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[2];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r7 = r4.ReanimatedModule;
      r6 = r7.registerSensor;
      r9 = r3.interval;
      r0 = -1;
      r4 = "auto";
      r5 = r0;
      if (!(r9 === r4)) {
        r5 = r3.interval;
      }
      r10 = arg1;
      r11 = r3.iosReferenceFrame;
      r14 = r7;
      r13 = r8;
      r12 = r5;
      r3 = Reflect.apply(r6, r14, [r13, r12, r11, r10]);
      r2.sensorId = r3;
      r2 = r2.sensorId;
      r1 = r2 !== r0;
      return r1;
    }, env);
  }

  // F7027 · isRunning
  function make7027(env) {
    return H.capture(function isRunning() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = this;
      r4 = r3.sensorId;
      r0 = -1;
      r1 = r4 !== r0;
      if (r1) {
        r3 = r3.sensorId;
        r2 = null;
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F7028 · isAvailable
  function make7028(env) {
    return H.capture(function isAvailable() {
      "use strict";
      const get_sensorId = this.sensorId;
      const value = -1;
      return get_sensorId !== value;
    }, env);
  }

  // F7029 · getSharedValue
  function make7029(env) {
    return H.capture(function getSharedValue() {
      "use strict";
      return this.data;
    }, env);
  }

  // F7030 · unregister
  function make7030(env) {
    return H.capture(function unregister() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r4 = r3.sensorId;
      r2 = null;
      if (!(r4 === r2)) {
        r4 = r3.sensorId;
        r0 = -1;
        if (!(r4 === r0)) {
          r4 = env;
          r5 = r4[0];
          r4 = r4[1];
          r4 = r4[2];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r6 = r4.ReanimatedModule;
          r5 = r6.unregisterSensor;
          r4 = r3.sensorId;
          r4 = Reflect.apply(r5, r6, [r4]);
        }
      }
      r3.sensorId = r2;
      r2 = void 0;
      return r2;
    }, env);
  }

  return make801(void 0);
};

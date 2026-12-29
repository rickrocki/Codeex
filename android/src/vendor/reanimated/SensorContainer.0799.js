// Metro 799 · SensorContainer
module.exports = function(H) {
  // F800
  function make800(env) {
    return H.capture(function module799(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.SensorContainer = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[2] = r1;
      r1 = make7019(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "isSensorAvailable";
      r4 = make7020(r3);
      H.own(r5, r6, r4, false);
      r6 = "getSensorId";
      r4 = make7021(r0);
      H.own(r5, r6, r4, false);
      r4 = "initializeSensor";
      r3 = make7022(r3);
      H.own(r5, r4, r3, false);
      r4 = "registerSensor";
      r3 = make7023(r0);
      H.own(r5, r4, r3, false);
      r4 = "unregisterSensor";
      r3 = make7024(r0);
      H.own(r5, r4, r3, false);
      r2.SensorContainer = r1;
      return r0;
    }, env);
  }

  // F7019 · SensorContainer
  function make7019(env) {
    return H.capture(function SensorContainer() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({nativeSensors: null, availability: null}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.nativeSensors = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value.availability = value5;
      return value;
    }, env);
  }

  // F7020 · isSensorAvailable
  function make7020(env) {
    return H.capture(function isSensorAvailable(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r5 = arg1;
      r2 = r3.availability;
      r1 = r2.get;
      r1 = Reflect.apply(r1, r2, [r5]);
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = env;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r4, r0, [r2]);
        r4 = r2.ReanimatedModule;
        r2 = r4.isSensorAvailable;
        r2 = Reflect.apply(r2, r4, [r5]);
        r4 = r3.availability;
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r2]);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F7021 · getSensorId
  function make7021(env) {
    return H.capture(function getSensorId(arg1, arg2) {
      "use strict";
      const value = arg1 * 100;
      const get_iosReferenceFrame = arg2.iosReferenceFrame;
      const value2 = get_iosReferenceFrame * 10;
      const global_Number = H.globalValue("Number");
      const get_adjustToInterfaceOrientation = arg2.adjustToInterfaceOrientation;
      const value3 = global_Number(get_adjustToInterfaceOrientation);
      const value4 = value + value2;
      return value4 + value3;
    }, env);
  }

  // F7022 · initializeSensor
  function make7022(env) {
    return H.capture(function initializeSensor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r0 = this;
      r7 = arg1;
      r6 = arg2;
      r1 = r0.getSensorId;
      r2 = Reflect.apply(r1, r0, [r7, r6]);
      r3 = r0.nativeSensors;
      r1 = r3.has;
      r1 = Reflect.apply(r1, r3, [r2]);
      if (!(r1)) {
        r1 = env;
        r4 = r0.nativeSensors;
        r3 = r4.set;
        r1 = r1[2];
        r1 = r1.default;
        r5 = void 0;
        r10 = r5;
        r9 = r7;
        r8 = r6;
        r1 = Reflect.construct(r1, [r9, r8]);
        r1 = H.isObject(r1) ? r1 : r5;
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r1 = r0.nativeSensors;
      r0 = r1.get;
      r1 = Reflect.apply(r0, r1, [r2]);
      r0 = r1.getSharedValue;
      r0 = Reflect.apply(r0, r1, []);
      return r0;
    }, env);
  }

  // F7023 · registerSensor
  function make7023(env) {
    return H.capture(function registerSensor(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r4 = r2.getSensorId;
            r3 = arg2;
            r1 = arg1;
            r1 = Reflect.apply(r4, r2, [r1, r3]);
            r4 = r2.nativeSensors;
            r3 = r4.has;
            r3 = Reflect.apply(r3, r4, [r1]);
            if (r3) { block = 48; continue; }
            r0 = -1;
            return r0;
          case 48:
            r3 = r2.nativeSensors;
            r2 = r3.get;
            r3 = Reflect.apply(r2, r3, [r1]);
            if (!r3) { block = 110; continue; }
            r2 = r3.isAvailable;
            r2 = Reflect.apply(r2, r3, []);
            if (!r2) { block = 110; continue; }
            r2 = r3.isRunning;
            r2 = Reflect.apply(r2, r3, []);
            if (r2) { block = 118; continue; }
            r4 = arg3;
            r2 = r3.register;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 118; continue; }
          case 110:
            r0 = -1;
            return r0;
          case 118:
            r2 = r3.listenersNumber;
            r2 = H.inc(r2);
            r3.listenersNumber = r2;
            return r1;
        }
      }
    }, env);
  }

  // F7024 · unregisterSensor
  function make7024(env) {
    return H.capture(function unregisterSensor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r4 = arg1;
      r5 = r2.nativeSensors;
      r3 = r5.has;
      r3 = Reflect.apply(r3, r5, [r4]);
      if (r3) {
        r3 = r2.nativeSensors;
        r2 = r3.get;
        r3 = Reflect.apply(r2, r3, [r4]);
        if (r3) {
          r2 = r3.isRunning;
          r2 = Reflect.apply(r2, r3, []);
          if (r2) {
            r2 = r3.listenersNumber;
            r2 = H.dec(r2);
            r3.listenersNumber = r2;
            r2 = r3.listenersNumber;
            r0 = 0;
            if (!(!(r2 === r0))) {
              r2 = r3.unregister;
              r2 = Reflect.apply(r2, r3, []);
            }
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make800(void 0);
};

// Metro 112 · performanceEntryTypeToRaw
module.exports = function(H) {
  // F113
  function make113(env) {
    return H.capture(function module112(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RawPerformanceEntryTypeValues = void 0;
      exports.performanceEntryTypeToRaw = make4043(scope);
      exports.rawToPerformanceEntry = make4041(scope);
      exports.rawToPerformanceEntryType = make4042(scope);
      const value2 = {MARK: 1, MEASURE: 2, EVENT: 3, LONGTASK: 4, RESOURCE: 5};
      exports.RawPerformanceEntryTypeValues = value2;
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F4041 · rawToPerformanceEntry
  function make4041(env) {
    return H.capture(function rawToPerformanceEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = arg1;
      r6 = r3.entryType;
      r4 = r2[2];
      r5 = r4.EVENT;
      if (!(r5 === r6)) {
        r5 = r4.LONGTASK;
        if (!(r5 === r6)) {
          r5 = r4.MARK;
          if (!(r5 === r6)) {
            r5 = r4.MEASURE;
            if (!(r5 === r6)) {
              r5 = r4.RESOURCE;
              if (!(r5 === r6)) {
                r6 = r2[0];
                r5 = r2[1];
                r5 = r5[4];
                r1 = void 0;
                r5 = Reflect.apply(r6, r1, [r5]);
                r7 = r5.PerformanceEntry;
                r9 = r3.entryType;
                r5 = r4.MARK;
                r6 = "mark";
                if (!(r5 === r9)) {
                  r5 = r4.MEASURE;
                  r6 = "measure";
                  if (!(r5 === r9)) {
                    r5 = r4.EVENT;
                    r6 = "event";
                    if (!(r5 === r9)) {
                      r5 = r4.LONGTASK;
                      r6 = "longtask";
                      if (!(r5 === r9)) {
                        r4 = r4.RESOURCE;
                        r6 = "resource";
                        if (!(r4 === r9)) {
                          r4 = globalThis;
                          r8 = H.globalValue("TypeError");
                          r4 = H.globalValue("HermesInternal");
                          r5 = r4.concat;
                          r4 = "rawToPerformanceEntryType: unexpected performance entry type received: ";
                          r11 = Reflect.apply(r5, r4, [r9]);
                          r5 = void 0;
                          r12 = r5;
                          r4 = Reflect.construct(r8, [r11]);
                          r4 = H.isObject(r4) ? r4 : r5;
                          throw r4;
                        }
                      }
                    }
                  }
                }
                r4 = {name: null, startTime: null, duration: null};
                r5 = r3.name;
                r4.name = r5;
                r5 = r3.startTime;
                r4.startTime = r5;
                r5 = r3.duration;
                r4.duration = r5;
                r5 = void 0;
                r12 = r5;
                r11 = r6;
                r10 = r4;
                r4 = Reflect.construct(r7, [r11, r10]);
                r4 = H.isObject(r4) ? r4 : r5;
                return r4;
              }
              r5 = r2[0];
              r4 = r2[1];
              r4 = r4[3];
              r1 = void 0;
              r4 = Reflect.apply(r5, r1, [r4]);
              r6 = r4.PerformanceResourceTiming;
              r4 = {name: null, startTime: null, duration: null, fetchStart: null, requestStart: null, connectStart: null, connectEnd: null, responseStart: null, responseEnd: null, responseStatus: null, contentType: null, encodedBodySize: null, decodedBodySize: null};
              r5 = r3.name;
              r4.name = r5;
              r5 = r3.startTime;
              r4.startTime = r5;
              r5 = r3.duration;
              r4.duration = r5;
              r5 = r3.fetchStart;
              r1 = null;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.fetchStart = r5;
              r5 = r3.requestStart;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.requestStart = r5;
              r5 = r3.connectStart;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.connectStart = r5;
              r5 = r3.connectEnd;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.connectEnd = r5;
              r5 = r3.responseStart;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.responseStart = r5;
              r5 = r3.responseEnd;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.responseEnd = r5;
              r5 = r3.responseStatus;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.responseStatus = r5;
              r5 = r3.contentType;
              if (!(!(r5 == r1))) {
                r5 = "";
              }
              r4.contentType = r5;
              r5 = r3.encodedBodySize;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.encodedBodySize = r5;
              r5 = r3.decodedBodySize;
              if (!(!(r5 == r1))) {
                r5 = 0;
              }
              r4.decodedBodySize = r5;
              r5 = void 0;
              r12 = r5;
              r11 = r4;
              r4 = Reflect.construct(r6, [r11]);
              r4 = H.isObject(r4) ? r4 : r5;
              return r4;
            }
            r5 = r2[0];
            r4 = r2[1];
            r4 = r4[2];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r6 = r4.PerformanceMeasure;
            r4 = {name: null, startTime: null, duration: null};
            r5 = r3.name;
            r4.name = r5;
            r5 = r3.startTime;
            r4.startTime = r5;
            r5 = r3.duration;
            r4.duration = r5;
            r5 = void 0;
            r12 = r5;
            r11 = r4;
            r4 = Reflect.construct(r6, [r11]);
            r4 = H.isObject(r4) ? r4 : r5;
            return r4;
          }
          r5 = r2[0];
          r4 = r2[1];
          r4 = r4[2];
          r1 = void 0;
          r4 = Reflect.apply(r5, r1, [r4]);
          r7 = r4.PerformanceMark;
          r11 = r3.name;
          r4 = {startTime: null};
          r5 = r3.startTime;
          r4.startTime = r5;
          r5 = void 0;
          r12 = r5;
          r10 = r4;
          r4 = Reflect.construct(r7, [r11, r10]);
          r4 = H.isObject(r4) ? r4 : r5;
          return r4;
        }
        r5 = r2[0];
        r4 = r2[1];
        r4 = r4[1];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r6 = r4.PerformanceLongTaskTiming;
        r4 = {name: null, startTime: null, duration: null};
        r5 = r3.name;
        r4.name = r5;
        r5 = r3.startTime;
        r4.startTime = r5;
        r5 = r3.duration;
        r4.duration = r5;
        r5 = void 0;
        r12 = r5;
        r11 = r4;
        r4 = Reflect.construct(r6, [r11]);
        r4 = H.isObject(r4) ? r4 : r5;
        return r4;
      }
      r4 = r2[0];
      r2 = r2[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r4 = r2.PerformanceEventTiming;
      r2 = {name: null, startTime: null, duration: null, processingStart: null, processingEnd: null, interactionId: null};
      r5 = r3.name;
      r2.name = r5;
      r5 = r3.startTime;
      r2.startTime = r5;
      r5 = r3.duration;
      r2.duration = r5;
      r5 = r3.processingStart;
      r2.processingStart = r5;
      r5 = r3.processingEnd;
      r2.processingEnd = r5;
      r3 = r3.interactionId;
      r2.interactionId = r3;
      r3 = void 0;
      r12 = r3;
      r11 = r2;
      r2 = Reflect.construct(r4, [r11]);
      r2 = H.isObject(r2) ? r2 : r3;
      return r2;
    }, env);
  }

  // F4042 · rawToPerformanceEntryType
  function make4042(env) {
    return H.capture(function rawToPerformanceEntryType(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r0 = env;
      r0 = r0[2];
      r1 = r0.MARK;
      if (!(r1 === r3)) {
        r1 = r0.MEASURE;
        if (!(r1 === r3)) {
          r1 = r0.EVENT;
          if (!(r1 === r3)) {
            r1 = r0.LONGTASK;
            if (!(r1 === r3)) {
              r0 = r0.RESOURCE;
              if (!(r0 === r3)) {
                r0 = globalThis;
                r2 = H.globalValue("TypeError");
                r0 = H.globalValue("HermesInternal");
                r1 = r0.concat;
                r0 = "rawToPerformanceEntryType: unexpected performance entry type received: ";
                r4 = Reflect.apply(r1, r0, [r3]);
                r1 = void 0;
                r5 = r1;
                r0 = Reflect.construct(r2, [r4]);
                r0 = H.isObject(r0) ? r0 : r1;
                throw r0;
              }
              r0 = "resource";
              return r0;
            }
            r0 = "longtask";
            return r0;
          }
          r0 = "event";
          return r0;
        }
        r0 = "measure";
        return r0;
      }
      r0 = "mark";
      return r0;
    }, env);
  }

  // F4043 · performanceEntryTypeToRaw
  function make4043(env) {
    return H.capture(function performanceEntryTypeToRaw(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r0 = env;
      r4 = arg1;
      r1 = "mark";
      if (!(r1 === r4)) {
        r1 = "measure";
        if (!(r1 === r4)) {
          r1 = "event";
          if (!(r1 === r4)) {
            r1 = "longtask";
            if (!(r1 === r4)) {
              r1 = "resource";
              if (!(r1 === r4)) {
                r1 = globalThis;
                r3 = H.globalValue("TypeError");
                r1 = H.globalValue("HermesInternal");
                r2 = r1.concat;
                r1 = "performanceEntryTypeToRaw: unexpected performance entry type received: ";
                r5 = Reflect.apply(r2, r1, [r4]);
                r2 = void 0;
                r6 = r2;
                r1 = Reflect.construct(r3, [r5]);
                r1 = H.isObject(r1) ? r1 : r2;
                throw r1;
              }
              r1 = r0[2];
              r1 = r1.RESOURCE;
              return r1;
            }
            r1 = r0[2];
            r1 = r1.LONGTASK;
            return r1;
          }
          r1 = r0[2];
          r1 = r1.EVENT;
          return r1;
        }
        r1 = r0[2];
        r1 = r1.MEASURE;
        return r1;
      }
      r0 = r0[2];
      r0 = r0.MARK;
      return r0;
    }, env);
  }

  return make113(void 0);
};

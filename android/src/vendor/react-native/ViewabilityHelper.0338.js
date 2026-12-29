// Metro 338 · ViewabilityHelper
module.exports = function(H) {
  // F339
  function make339(env) {
    return H.capture(function module338(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.default = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r1 = make5210(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "dispose";
      r4 = make5211(r0);
      H.own(r5, r6, r4, false);
      r4 = "computeViewableItems";
      r3 = make5212(r3);
      H.own(r5, r4, r3, false);
      r4 = "onUpdate";
      r3 = make5213(r0);
      H.own(r5, r4, r3, false);
      r4 = "resetViewableIndices";
      r3 = make5214(r0);
      H.own(r5, r4, r3, false);
      r4 = "recordInteraction";
      r3 = make5215(r0);
      H.own(r5, r4, r3, false);
      r4 = "_onUpdateSync";
      r3 = make5216(r0);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5210 · ViewabilityHelper
  function make5210(env) {
    return H.capture(function ViewabilityHelper() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({_hasInteracted: false, _pendingSuppressedUpdate: false, _timers: null, _updateGeneration: 0, _viewableIndices: null, _viewableItems: null}, r1);
      r2 = globalThis;
      r3 = H.globalValue("Set");
      r4 = void 0;
      r5 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      r1._timers = r3;
      r3 = [];
      r1._viewableIndices = r3;
      r2 = H.globalValue("Map");
      r3 = void 0;
      r5 = r3;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r3;
      r1._viewableItems = r2;
      r2 = arguments[0];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = {viewAreaCoveragePercentThreshold: 0};
      }
      r1._config = r2;
      return r1;
    }, env);
  }

  // F5211 · dispose
  function make5211(env) {
    return H.capture(function dispose() {
      "use strict";
      const get__timers = this._timers;
      const get_forEach = get__timers.forEach;
      const global_clearTimeout = H.globalValue("clearTimeout");
      Reflect.apply(get_forEach, get__timers, [global_clearTimeout]);
      return void 0;
    }, env);
  }

  // F5212 · computeViewableItems
  function make5212(env) {
    return H.capture(function computeViewableItems(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = arg1;
            r16 = arg2;
            r15 = arg3;
            r14 = arg4;
            r9 = r17.getItemCount;
            r8 = r17.data;
            r9 = Reflect.apply(r9, r17, [r8]);
            r8 = this;
            r8 = r8._config;
            r11 = r8.itemVisiblePercentThreshold;
            r8 = r8.viewAreaCoveragePercentThreshold;
            r3 = null;
            r7 = r8 != r3;
            r13 = r11;
            if (!r7) { block = 64; continue; }
            r13 = r8;
          case 64:
            r10 = env;
            r12 = r10[0];
            r10 = r10[1];
            r10 = r10[2];
            r4 = void 0;
            r10 = Reflect.apply(r12, r4, [r10]);
            r5 = r13 != r3;
            if (!r5) { block = 105; continue; }
            r6 = r11 != r3;
            r3 = r8 != r3;
            r5 = r6 !== r3;
          case 105:
            r8 = "Must set exactly one of itemVisiblePercentThreshold or viewAreaCoveragePercentThreshold";
            r8 = Reflect.apply(r10, r4, [r5, r8]);
            r8 = [];
            r0 = 0;
            if (r9 === r0) { block = 444; continue; }
            r10 = arg5;
            if (r10) { block = 160; continue; }
            r11 = {first: 0, last: null};
            r2 = 1;
            r2 = r9 - r2;
            r11.last = r2;
            r10 = r11;
          case 160:
            r12 = r10.first;
            r11 = r10.last;
            if (r11 >= r9) { block = 438; continue; }
            r4 = r12 <= r11;
            r10 = -1;
            r2 = 100;
            r9 = globalThis;
            if (!r4) { block = 436; continue; }
          case 200:
            r18 = r14.getCellMetrics;
            r20 = Reflect.apply(r18, r14, [r12, r17]);
            r18 = r12;
            r21 = r10;
            r19 = r21;
            if (!r20) { block = 423; continue; }
            r24 = H.globalValue("Math");
            r23 = r24.floor;
            r22 = r20.offset;
            r22 = r22 - r16;
            r24 = Reflect.apply(r23, r24, [r22]);
            r25 = H.globalValue("Math");
            r23 = r25.floor;
            r22 = r20.length;
            r22 = r24 + r22;
            r23 = Reflect.apply(r23, r25, [r22]);
            if (!(r24 < r15)) { block = 285; continue; }
            if (r23 > r0) { block = 300; continue; }
          case 285:
            r19 = r21;
            if (r21 >= r0) { block = 436; continue; }
            block = 423; continue;
          case 300:
            r20 = r20.length;
            r3 = r24 >= r0;
            if (!r3) { block = 316; continue; }
            r3 = r23 <= r15;
          case 316:
            if (!r3) { block = 323; continue; }
            r3 = r23 > r24;
          case 323:
            r4 = true;
            if (r3) { block = 404; continue; }
            r22 = H.globalValue("Math");
            r21 = r22.min;
            r22 = Reflect.apply(r21, r22, [r23, r15]);
            r23 = H.globalValue("Math");
            r21 = r23.max;
            r21 = Reflect.apply(r21, r23, [r24, r0]);
            r23 = r22 - r21;
            r22 = H.globalValue("Math");
            r21 = r22.max;
            r21 = Reflect.apply(r21, r22, [r0, r23]);
            if (r7) { block = 392; continue; }
            r20 = r21 / r20;
            block = 396; continue;
          case 392:
            r20 = r21 / r15;
          case 396:
            r1 = r2 * r20;
            r4 = r1 >= r13;
          case 404:
            r19 = r18;
            if (!r4) { block = 423; continue; }
            r20 = r8.push;
            r20 = Reflect.apply(r20, r8, [r18]);
            r19 = r18;
          case 423:
            r12 = H.inc(r18);
            r10 = r19;
            if (r12 <= r11) { block = 200; continue; }
          case 436:
            return r8;
          case 438:
            r9 = [];
            return r9;
          case 444:
            return r8;
        }
      }
    }, env);
  }

  // F5213 · onUpdate
  function make5213(env) {
    return H.capture(function onUpdate(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = H.scope(env);
            r6[6] = r5;
            r12 = arg1;
            r6[1] = r12;
            r11 = arg5;
            r6[2] = r11;
            r10 = arg6;
            r6[3] = r10;
            r7 = arg8;
            r4 = r5._updateGeneration;
            r0 = 1;
            r4 = r4 + r0;
            r6[4] = r4;
            r9 = r12.getItemCount;
            r8 = r12.data;
            r13 = Reflect.apply(r9, r12, [r8]);
            r1 = true;
            r3 = r7 !== r1;
            if (!r3) { block = 130; continue; }
            r8 = r5._config;
            r8 = r8.waitForInteraction;
            if (!r8) { block = 130; continue; }
            r8 = r5._hasInteracted;
            if (r8) { block = 130; continue; }
            r5._updateGeneration = r4;
            r2 = false;
            r5._pendingSuppressedUpdate = r2;
            r8 = [];
            r5._viewableIndices = r8;
            r2 = void 0;
            return r2;
          case 130:
            r16 = arg4;
            if (!r3) { block = 163; continue; }
            r0 = 0;
            if (r13 === r0) { block = 434; continue; }
            r8 = r16.getCellMetrics;
            r8 = Reflect.apply(r8, r16, [r0, r12]);
            if (!r8) { block = 434; continue; }
          case 163:
            r8 = [];
            r6[5] = r8;
            r9 = r8;
            if (!r13) { block = 218; continue; }
            r9 = r8;
            if (!r3) { block = 218; continue; }
            r20 = arg2;
            r19 = arg3;
            r17 = arg7;
            r8 = r5.computeViewableItems;
            r22 = r5;
            r21 = r12;
            r18 = r16;
            r8 = Reflect.apply(r8, r22, [r21, r20, r19, r18, r17]);
            r6[5] = r8;
            r9 = r8;
          case 218:
            r8 = r5._viewableIndices;
            r13 = r8.length;
            r8 = r9.length;
            if (!(r13 === r8)) { block = 301; continue; }
            r14 = r5._viewableIndices;
            r13 = r14.every;
            r8 = make19739(r6);
            r8 = Reflect.apply(r13, r14, [r8]);
            if (!r8) { block = 301; continue; }
            if (r3) { block = 430; continue; }
            r8 = r5._viewableItems;
            r8 = r8.size;
            r0 = 0;
            if (r8 === r0) { block = 430; continue; }
            r8 = r5._pendingSuppressedUpdate;
            if (r8) { block = 430; continue; }
          case 301:
            r5._viewableIndices = r9;
            r5._updateGeneration = r4;
            r8 = r5._config;
            r8 = r8.minimumViewTime;
            if (r8) { block = 363; continue; }
            r3 = false;
            r5._pendingSuppressedUpdate = r3;
            r8 = r5._onUpdateSync;
            r22 = r5;
            r21 = r12;
            r20 = r9;
            r19 = r10;
            r18 = r11;
            r8 = Reflect.apply(r8, r22, [r21, r20, r19, r18]);
            block = 426; continue;
          case 363:
            r1 = r7 === r1;
            r5._pendingSuppressedUpdate = r1;
            r7 = globalThis;
            r9 = H.globalValue("setTimeout");
            r7 = r5._config;
            r8 = r7.minimumViewTime;
            r1 = void 0;
            r7 = make19740(r6);
            r8 = Reflect.apply(r9, r1, [r7, r8]);
            r6[0] = r8;
            r7 = r5._timers;
            r6 = r7.add;
            r6 = Reflect.apply(r6, r7, [r8]);
          case 426:
            r1 = void 0;
            return r1;
          case 430:
            r1 = void 0;
            return r1;
          case 434:
            r5._updateGeneration = r4;
            r1 = false;
            r5._pendingSuppressedUpdate = r1;
            r4 = [];
            r5._viewableIndices = r4;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F5214 · resetViewableIndices
  function make5214(env) {
    return H.capture(function resetViewableIndices() {
      "use strict";
      const value = [];
      this._viewableIndices = value;
      this._pendingSuppressedUpdate = false;
      const get__updateGeneration = this._updateGeneration;
      const value2 = H.inc(get__updateGeneration);
      this._updateGeneration = value2;
      return void 0;
    }, env);
  }

  // F5215 · recordInteraction
  function make5215(env) {
    return H.capture(function recordInteraction() {
      "use strict";
      this._hasInteracted = true;
      return void 0;
    }, env);
  }

  // F5216 · _onUpdateSync
  function make5216(env) {
    return H.capture(function _onUpdateSync(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r2 = H.scope(env);
              r0 = arg1;
              r2[0] = r0;
              r8 = arg2;
              r0 = arg4;
              r2[1] = r0;
              r0 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r7 = void 0;
              r1 = r3._viewableItems;
              r5 = globalThis;
              r6 = H.globalValue("Map");
              r4 = r8.map;
              r2 = make19741(r2);
              r18 = Reflect.apply(r4, r8, [r2]);
              r4 = void 0;
              r19 = r4;
              r2 = Reflect.construct(r6, [r18]);
              r8 = H.isObject(r2) ? r2 : r4;
              r4 = [];
              r2 = r8;
              r6 = H.begin(r2);
            case 87:
              handler = -1;
              r12 = r2;
              step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
              r12 = r6;
              if (r12 === r0) { block = 209; continue; }
              handler = 202;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r0;
              r14 = void 0;
              if (r13) { block = 129; continue; }
              r14 = r16;
            case 129:
              handler = 202;
              r11 = r14;
              r14 = void 0;
              if (r13) { block = 162; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r0;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 162; continue; }
              r14 = r16;
              r13 = r15;
            case 162:
              handler = 202;
              r10 = r14;
              if (r13) { block = 171; continue; }
              H.close(r12, false);
            case 171:
              handler = 202;
              r13 = r1.has;
              r12 = r11;
              r12 = Reflect.apply(r13, r1, [r12]);
              if (r12) { block = 200; continue; }
              r13 = r4.push;
              r12 = r10;
              r12 = Reflect.apply(r13, r4, [r12]);
            case 200:
              handler = 202;
              block = 87; continue;
            case 202:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 209:
              handler = -1;
              r6 = r1;
              r2 = H.begin(r6);
              r1 = false;
            case 217:
              handler = -1;
              r10 = r6;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r0) { block = 360; continue; }
              handler = 353;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r0;
              r12 = void 0;
              if (r11) { block = 262; continue; }
              r12 = r14;
            case 262:
              handler = 353;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 295; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r0;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 295; continue; }
              r12 = r14;
              r11 = r13;
            case 295:
              handler = 353;
              r7 = r12;
              if (r11) { block = 304; continue; }
              H.close(r10, false);
            case 304:
              handler = 353;
              r11 = r8.has;
              r10 = r9;
              r10 = Reflect.apply(r11, r8, [r10]);
              if (r10) { block = 348; continue; }
              r11 = r4.push;
              r10 = {};
              r17 = r7;
              r18 = r10;
              r12 = H.spread(r18, r17);
              H.own(r10, "isViewable", r1);
              r10 = Reflect.apply(r11, r4, [r10]);
            case 348:
              handler = 353;
              block = 217; continue;
            case 353:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 360:
              handler = -1;
              r2 = r4.length;
              r1 = 0;
              if (!(r2 > r1)) { block = 438; continue; }
              r2 = arg3;
              r3._viewableItems = r8;
              r1 = {viewableItems: null, changed: null, viewabilityConfig: null};
              r7 = H.globalValue("Array");
              r6 = r7.from;
              r5 = r8.values;
              r5 = Reflect.apply(r5, r8, []);
              r5 = Reflect.apply(r6, r7, [r5]);
              r1.viewableItems = r5;
              r1.changed = r4;
              r3 = r3._config;
              r1.viewabilityConfig = r3;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 438:
              handler = -1;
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

  // F19739
  function make19739(env) {
    return H.capture(function fn19739(arg1, arg2) {
      "use strict";
      const value = env[5];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F19740
  function make19740(env) {
    return H.capture(function fn19740() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r6 = r1[6];
      r4 = r6._timers;
      r3 = r4.delete;
      r2 = r1[0];
      r2 = Reflect.apply(r3, r4, [r2]);
      r3 = r6._updateGeneration;
      r2 = r1[4];
      if (!(!(r3 === r2))) {
        r0 = false;
        r6._pendingSuppressedUpdate = r0;
        r5 = r6._onUpdateSync;
        r10 = r1[1];
        r9 = r1[5];
        r8 = r1[3];
        r7 = r1[2];
        r11 = r6;
        r1 = Reflect.apply(r5, r11, [r10, r9, r8, r7]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19741
  function make19741(env) {
    return H.capture(function fn19741(arg1) {
      "use strict";
      const value = env[1];
      const value2 = env[0];
      const value3 = value(arg1, true, value2);
      const get_key = value3.key;
      const value4 = [];
      value4[0] = get_key;
      value4[1] = value3;
      return value4;
    }, env);
  }

  return make339(void 0);
};

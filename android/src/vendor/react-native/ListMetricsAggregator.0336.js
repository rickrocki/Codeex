// Metro 336 · ListMetricsAggregator
module.exports = function(H) {
  // F337
  function make337(env) {
    return H.capture(function module336(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r3[2] = r1;
      r1 = make5191(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "notifyCellLayout";
      r4 = make5192(r0);
      H.own(r5, r6, r4, false);
      r6 = "notifyCellUnmounted";
      r4 = make5193(r0);
      H.own(r5, r6, r4, false);
      r6 = "notifyListContentLayout";
      r4 = make5194(r0);
      H.own(r5, r6, r4, false);
      r6 = "getAverageCellLength";
      r4 = make5195(r0);
      H.own(r5, r6, r4, false);
      r6 = "getHighestMeasuredCellIndex";
      r4 = make5196(r0);
      H.own(r5, r6, r4, false);
      r6 = "getCellMetricsApprox";
      r4 = make5197(r3);
      H.own(r5, r6, r4, false);
      r6 = "getCellMetrics";
      r4 = make5198(r3);
      H.own(r5, r6, r4, false);
      r6 = "getCellOffsetApprox";
      r4 = make5199(r0);
      H.own(r5, r6, r4, false);
      r6 = "getContentLength";
      r4 = make5200(r0);
      H.own(r5, r6, r4, false);
      r6 = "hasContentLength";
      r4 = make5201(r0);
      H.own(r5, r6, r4, false);
      r6 = "flowRelativeOffset";
      r4 = make5202(r3);
      H.own(r5, r6, r4, false);
      r4 = "cartesianOffset";
      r3 = make5203(r3);
      H.own(r5, r4, r3, false);
      r4 = "_invalidateIfOrientationChanged";
      r3 = make5204(r0);
      H.own(r5, r4, r3, false);
      r4 = "_selectLength";
      r3 = make5205(r0);
      H.own(r5, r4, r3, false);
      r4 = "_selectOffset";
      r3 = make5206(r0);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5191 · ListMetricsAggregator
  function make5191(env) {
    return H.capture(function ListMetricsAggregator() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({_averageCellLength: 0, _cellMetrics: null, _highestMeasuredCellIndex: 0, _measuredCellsLength: 0, _measuredCellsCount: 0, _orientation: null}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value._cellMetrics = value3;
      const value4 = {horizontal: false, rtl: false};
      value._orientation = value4;
      return value;
    }, env);
  }

  // F5192 · notifyCellLayout
  function make5192(env) {
    return H.capture(function notifyCellLayout(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = this;
      r2 = arg1;
      r6 = r2.cellIndex;
      r7 = r2.cellKey;
      r5 = r2.orientation;
      r4 = r2.layout;
      r2 = r3._invalidateIfOrientationChanged;
      r2 = Reflect.apply(r2, r3, [r5]);
      r5 = {index: null, length: null, isMounted: true, offset: null};
      r5.index = r6;
      r2 = r3._selectLength;
      r2 = Reflect.apply(r2, r3, [r4]);
      r5.length = r2;
      r2 = r3.flowRelativeOffset;
      r2 = Reflect.apply(r2, r3, [r4]);
      r5.offset = r2;
      r4 = r3._cellMetrics;
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r7]);
      if (r2) {
        r8 = r5.offset;
        r4 = r2.offset;
        if (!(!(r8 === r4))) {
          r8 = r5.length;
          r4 = r2.length;
          if (!(!(r8 === r4))) {
            r1 = true;
            r2.isMounted = r1;
            r1 = false;
            return r1;
          }
        }
      }
      if (!(r2)) {
        r8 = r3._measuredCellsLength;
        r4 = r5.length;
        r4 = r8 + r4;
        r3._measuredCellsLength = r4;
        r4 = r3._measuredCellsCount;
        r0 = 1;
        r4 = r4 + r0;
        r3._measuredCellsCount = r4;
      } else {
        r4 = r5.length;
        r2 = r2.length;
        r4 = r4 - r2;
        r2 = r3._measuredCellsLength;
        r2 = r2 + r4;
        r3._measuredCellsLength = r2;
      }
      r2 = r3._measuredCellsCount;
      r0 = 0;
      if (!(r2 > r0)) {
        r3._averageCellLength = r0;
      } else {
        r4 = r3._measuredCellsLength;
        r2 = r3._measuredCellsCount;
        r2 = r4 / r2;
        r3._averageCellLength = r2;
      }
      r4 = r3._cellMetrics;
      r2 = r4.set;
      r2 = Reflect.apply(r2, r4, [r7, r5]);
      r2 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r2 = r3._highestMeasuredCellIndex;
      r2 = Reflect.apply(r4, r5, [r2, r6]);
      r3._highestMeasuredCellIndex = r2;
      r1 = true;
      return r1;
    }, env);
  }

  // F5193 · notifyCellUnmounted
  function make5193(env) {
    return H.capture(function notifyCellUnmounted(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r3 = r1._cellMetrics;
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (r1) {
        r0 = false;
        r1.isMounted = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5194 · notifyListContentLayout
  function make5194(env) {
    return H.capture(function notifyListContentLayout(arg1) {
      "use strict";
      const get_orientation = arg1.orientation;
      const get_layout = arg1.layout;
      const get__invalidateIfOrientationChanged = this._invalidateIfOrientationChanged;
      Reflect.apply(get__invalidateIfOrientationChanged, this, [get_orientation]);
      const get__selectLength = this._selectLength;
      const value = Reflect.apply(get__selectLength, this, [get_layout]);
      this._contentLength = value;
      return void 0;
    }, env);
  }

  // F5195 · getAverageCellLength
  function make5195(env) {
    return H.capture(function getAverageCellLength() {
      "use strict";
      return this._averageCellLength;
    }, env);
  }

  // F5196 · getHighestMeasuredCellIndex
  function make5196(env) {
    return H.capture(function getHighestMeasuredCellIndex() {
      "use strict";
      return this._highestMeasuredCellIndex;
    }, env);
  }

  // F5197 · getCellMetricsApprox
  function make5197(env) {
    return H.capture(function getCellMetricsApprox(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = this;
            r6 = arg1;
            r5 = arg2;
            r4 = r8.getCellMetrics;
            r4 = Reflect.apply(r4, r8, [r6, r5]);
            if (!r4) { block = 36; continue; }
            r7 = r4.index;
            if (r7 === r6) { block = 216; continue; }
          case 36:
            r7 = r8.getHighestMeasuredCellIndex;
            r11 = Reflect.apply(r7, r8, []);
            r1 = r11 < r6;
            r2 = void 0;
            r7 = void 0;
            if (!r1) { block = 113; continue; }
            r9 = r8.getCellMetrics;
            r9 = Reflect.apply(r9, r8, [r11, r5]);
            r7 = void 0;
            if (!r9) { block = 113; continue; }
            r10 = r9.offset;
            r9 = r9.length;
            r9 = r10 + r9;
            r10 = r8._averageCellLength;
            r11 = r6 - r11;
            r0 = 1;
            r0 = r11 - r0;
            r0 = r10 * r0;
            r7 = r9 + r0;
          case 113:
            r1 = null;
            if (!(r7 == r1)) { block = 129; continue; }
            r9 = r8._averageCellLength;
            r7 = r9 * r6;
          case 129:
            r9 = env;
            r10 = r5.data;
            r5 = r5.getItemCount;
            r9 = r9[2];
            r9 = r9.default;
            r0 = 0;
            r1 = r6 >= r0;
            if (!r1) { block = 170; continue; }
            r5 = Reflect.apply(r5, r2, [r10]);
            r1 = r6 < r5;
          case 170:
            r5 = "Tried to get frame for out of range index ";
            r5 = r5 + r6;
            r5 = Reflect.apply(r9, r2, [r1, r5]);
            r5 = {length: null, offset: null, index: null, isMounted: false};
            r8 = r8._averageCellLength;
            r5.length = r8;
            r5.offset = r7;
            r5.index = r6;
            return r5;
          case 216:
            return r4;
        }
      }
    }, env);
  }

  // F5198 · getCellMetrics
  function make5198(env) {
    return H.capture(function getCellMetrics(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r7 = arg1;
            r8 = arg2;
            r5 = r8.data;
            r3 = r8.getItem;
            r9 = r8.getItemCount;
            r4 = r8.getItemLayout;
            r10 = r6[2];
            r10 = r10.default;
            r0 = 0;
            r1 = r7 >= r0;
            if (!r1) { block = 61; continue; }
            r2 = void 0;
            r9 = Reflect.apply(r9, r2, [r5]);
            r1 = r7 < r9;
          case 61:
            r9 = "Tried to get metrics for out of range cell index ";
            r9 = r9 + r7;
            r2 = void 0;
            r9 = Reflect.apply(r10, r2, [r1, r9]);
            r9 = r8.keyExtractor;
            r1 = null;
            if (!(r9 == r1)) { block = 114; continue; }
            r8 = r6[0];
            r6 = r6[1];
            r6 = r6[2];
            r6 = Reflect.apply(r8, r2, [r6]);
            r9 = r6.keyExtractor;
          case 114:
            r6 = this;
            r8 = r6._cellMetrics;
            r6 = r8.get;
            r3 = Reflect.apply(r3, r2, [r5, r7]);
            r3 = Reflect.apply(r9, r2, [r3, r7]);
            r3 = Reflect.apply(r6, r8, [r3]);
            if (!r3) { block = 157; continue; }
            r6 = r3.index;
            if (r6 === r7) { block = 202; continue; }
          case 157:
            if (r4) { block = 162; continue; }
            return r1;
          case 162:
            r4 = Reflect.apply(r4, r2, [r5, r7]);
            r6 = r4.length;
            r5 = r4.offset;
            r4 = {index: null, length: null, offset: null, isMounted: true};
            r4.index = r7;
            r4.length = r6;
            r4.offset = r5;
            return r4;
          case 202:
            return r3;
        }
      }
    }, env);
  }

  // F5199 · getCellOffsetApprox
  function make5199(env) {
    return H.capture(function getCellOffsetApprox(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = this;
      r2 = arg1;
      r1 = arg2;
      r5 = globalThis;
      r4 = H.globalValue("Number");
      r0 = r4.isInteger;
      r4 = Reflect.apply(r0, r4, [r2]);
      r0 = r3.getCellMetricsApprox;
      if (!(r4)) {
        r6 = H.globalValue("Math");
        r4 = r6.floor;
        r4 = Reflect.apply(r4, r6, [r2]);
        r4 = Reflect.apply(r0, r3, [r4, r1]);
        r6 = H.globalValue("Math");
        r5 = r6.floor;
        r5 = Reflect.apply(r5, r6, [r2]);
        r6 = r2 - r5;
        r5 = r4.offset;
        r4 = r4.length;
        r4 = r6 * r4;
        r4 = r5 + r4;
        return r4;
      }
      r0 = Reflect.apply(r0, r3, [r2, r1]);
      r0 = r0.offset;
      return r0;
    }, env);
  }

  // F5200 · getContentLength
  function make5200(env) {
    return H.capture(function getContentLength() {
      "use strict";
      var r0, r1, r2;
      r2 = this;
      r2 = r2._contentLength;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      return r2;
    }, env);
  }

  // F5201 · hasContentLength
  function make5201(env) {
    return H.capture(function hasContentLength() {
      "use strict";
      const get__contentLength = this._contentLength;
      return get__contentLength != null;
    }, env);
  }

  // F5202 · flowRelativeOffset
  function make5202(env) {
    return H.capture(function flowRelativeOffset(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r5 = arg1;
            r2 = r6._orientation;
            r3 = r2.horizontal;
            r2 = r2.rtl;
            if (!r3) { block = 30; continue; }
            if (r2) { block = 43; continue; }
          case 30:
            r2 = r6._selectOffset;
            r2 = Reflect.apply(r2, r6, [r5]);
            return r2;
          case 43:
            r3 = arg2;
            r0 = null;
            if (!(r3 == r0)) { block = 58; continue; }
            r3 = r6._contentLength;
          case 58:
            r2 = env;
            r2 = r2[2];
            r4 = r2.default;
            r1 = r3 != r0;
            r2 = "ListMetricsAggregator must be notified of list content layout before resolving offsets";
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r1, r2]);
            r2 = r6._selectOffset;
            r4 = Reflect.apply(r2, r6, [r5]);
            r2 = r6._selectLength;
            r2 = Reflect.apply(r2, r6, [r5]);
            r2 = r4 + r2;
            r2 = r3 - r2;
            return r2;
        }
      }
    }, env);
  }

  // F5203 · cartesianOffset
  function make5203(env) {
    return H.capture(function cartesianOffset(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r3 = arg1;
            r4 = r2._orientation;
            r5 = r4.horizontal;
            r4 = r4.rtl;
            if (!r5) { block = 30; continue; }
            if (r4) { block = 32; continue; }
          case 30:
            return r3;
          case 32:
            r4 = env;
            r4 = r4[2];
            r5 = r4.default;
            r4 = r2._contentLength;
            r0 = null;
            r1 = r4 != r0;
            r4 = "ListMetricsAggregator must be notified of list content layout before resolving offsets";
            r0 = void 0;
            r4 = Reflect.apply(r5, r0, [r1, r4]);
            r2 = r2._contentLength;
            r2 = r2 - r3;
            return r2;
        }
      }
    }, env);
  }

  // F5204 · _invalidateIfOrientationChanged
  function make5204(env) {
    return H.capture(function _invalidateIfOrientationChanged(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r2 = arg1;
      r5 = r2.rtl;
      r4 = r3._orientation;
      r4 = r4.rtl;
      if (!(r5 === r4)) {
        r5 = r3._cellMetrics;
        r4 = r5.clear;
        r4 = Reflect.apply(r4, r5, []);
      }
      r5 = r2.horizontal;
      r4 = r3._orientation;
      r4 = r4.horizontal;
      if (!(r5 === r4)) {
        r5 = r3._cellMetrics;
        r4 = r5.clear;
        r4 = Reflect.apply(r4, r5, []);
        r0 = 0;
        r3._averageCellLength = r0;
        r1 = null;
        r3._contentLength = r1;
        r3._highestMeasuredCellIndex = r0;
        r3._measuredCellsLength = r0;
        r3._measuredCellsCount = r0;
      }
      r3._orientation = r2;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F5205 · _selectLength
  function make5205(env) {
    return H.capture(function _selectLength(arg1) {
      "use strict";
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.width;
      r0 = r0.height;
      r2 = this;
      r2 = r2._orientation;
      r2 = r2.horizontal;
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F5206 · _selectOffset
  function make5206(env) {
    return H.capture(function _selectOffset(arg1) {
      "use strict";
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.x;
      r0 = r0.y;
      r2 = this;
      r2 = r2._orientation;
      r2 = r2.horizontal;
      if (r2) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make337(void 0);
};

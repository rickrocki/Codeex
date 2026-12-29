// Metro 2397 · canReadFold
module.exports = function(H) {
  // F2398
  function make2398(env) {
    return H.capture(function module2397(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make16582(scope);
      scope[4] = make16585(void 0);
      scope[5] = make16586(scope);
      scope[6] = make16588(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NO_FOLD_GUIDE = void 0;
      exports.canReadFold = make16583(scope);
      exports.foldGeometryForFrame = make16581(scope);
      exports.foldGuide = make16590(scope);
      exports.loadFoldGeometry = make16587(scope);
      exports.subscribeFoldGeometry = make16589(scope);
      exports.verticalBarEdge = make16584(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value6 = {folds: null, occlusions: null};
      const value7 = [];
      value6.folds = value7;
      const value8 = [];
      value6.occlusions = value8;
      const value9 = Reflect.apply(get_freeze, global_Object2, [value6]);
      scope[2] = value9;
      const global_Object3 = H.globalValue("Object");
      const get_freeze2 = global_Object3.freeze;
      const value10 = {vertical: null, horizontal: null};
      const value11 = Reflect.apply(get_freeze2, global_Object3, [value10]);
      exports.NO_FOLD_GUIDE = value11;
      scope[7] = value11;
      return void 0;
    }, env);
  }

  // F16581 · foldGeometryForFrame
  function make16581(env) {
    return H.capture(function foldGeometryForFrame(arg1, arg2, arg3) {
      var r0, r1, r2;
      r0 = arg1;
      if (r0) {
        r2 = arg2;
        r1 = r0.width;
        if (!(!(r1 === r2))) {
          r2 = arg3;
          r1 = r0.height;
          if (!(!(r1 === r2))) {
            return r0;
          }
        }
      }
      r0 = env;
      r0 = r0[2];
      return r0;
    }, env);
  }

  // F16582 · nativeModule
  function make16582(env) {
    return H.capture(function nativeModule() {
      var r0, r1;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r1 = r1.DSHFold;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F16583 · canReadFold
  function make16583(env) {
    return H.capture(function canReadFold() {
      var r0, r1;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r1 = r1.DSHFold;
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F16584 · verticalBarEdge
  function make16584(env) {
    return H.capture(function verticalBarEdge() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r2 = r2[1];
            r2 = r2.NativeModules;
            r5 = r2.DSHVerticalBar;
            r2 = null;
            r1 = r5 == r2;
            r3 = void 0;
            if (r1) { block = 48; continue; }
            r4 = r5.getVerticalBarEdge;
            r1 = r4 == r2;
            r3 = void 0;
            if (r1) { block = 48; continue; }
            r3 = Reflect.apply(r4, r5, []);
          case 48:
            r4 = "leading";
            if (r3 === r4) { block = 66; continue; }
            r4 = "trailing";
            r2 = null;
            if (!(r3 === r4)) { block = 69; continue; }
          case 66:
            r2 = r3;
          case 69:
            return r2;
        }
      }
    }, env);
  }

  // F16585 · normalizeBand
  function make16585(env) {
    return H.capture(function normalizeBand(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (r5) { block = 10; continue; }
            r1 = null;
            return r1;
          case 10:
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r5.x;
            r1 = void 0;
            r9 = Reflect.apply(r7, r1, [r6]);
            r7 = H.globalValue("Number");
            r6 = r5.y;
            r8 = Reflect.apply(r7, r1, [r6]);
            r7 = H.globalValue("Number");
            r6 = r5.width;
            r7 = Reflect.apply(r7, r1, [r6]);
            r10 = H.globalValue("Number");
            r6 = r5.height;
            r6 = Reflect.apply(r10, r1, [r6]);
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r9]);
            if (!r10) { block = 116; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r8]);
            if (r10) { block = 120; continue; }
          case 116:
            r2 = null;
            return r2;
          case 120:
            r0 = 0;
            if (r9 < r0) { block = 339; continue; }
            if (r8 < r0) { block = 339; continue; }
            r11 = H.globalValue("Number");
            r10 = r11.isFinite;
            r10 = Reflect.apply(r10, r11, [r7]);
            if (!r10) { block = 174; continue; }
            r10 = H.globalValue("Number");
            r4 = r10.isFinite;
            r4 = Reflect.apply(r4, r10, [r6]);
            if (r4) { block = 178; continue; }
          case 174:
            r2 = null;
            return r2;
          case 178:
            if (r7 < r0) { block = 335; continue; }
            if (r6 < r0) { block = 335; continue; }
            if (!(r7 === r0)) { block = 203; continue; }
            if (r6 === r0) { block = 331; continue; }
          case 203:
            r4 = {x: null, y: null, width: null, height: null, orientation: null, separating: null, occluding: null};
            r4.x = r9;
            r4.y = r8;
            r4.width = r7;
            r4.height = r6;
            r8 = r5.orientation;
            r7 = "vertical";
            r6 = "horizontal";
            if (!(r8 === r6)) { block = 250; continue; }
            r7 = r6;
          case 250:
            r6 = arg2;
            r4.orientation = r7;
            r7 = r5.separating;
            if (r7 === r1) { block = 281; continue; }
            r7 = r5.separating;
            r2 = false;
            r2 = r7 !== r2;
            block = 289; continue;
          case 281:
            r7 = "folds";
            r2 = r6 === r7;
          case 289:
            r4.separating = r2;
            r7 = r5.occluding;
            if (r7 === r1) { block = 317; continue; }
            r5 = r5.occluding;
            r1 = true;
            r1 = r5 === r1;
            block = 325; continue;
          case 317:
            r5 = "occlusions";
            r1 = r6 === r5;
          case 325:
            r4.occluding = r1;
            return r4;
          case 331:
            r1 = null;
            return r1;
          case 335:
            r1 = null;
            return r1;
          case 339:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F16586 · normalizeGeometry
  function make16586(env) {
    return H.capture(function normalizeGeometry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            if (r3) { block = 15; continue; }
            r4 = r2[2];
            return r4;
          case 15:
            r4 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r3.folds;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (r5) { block = 48; continue; }
            r7 = [];
            block = 54; continue;
          case 48:
            r7 = r3.folds;
          case 54:
            r6 = r7.map;
            r5 = make27145(r2);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.filter;
            r1 = void 0;
            r5 = make27146(r1);
            r5 = Reflect.apply(r6, r7, [r5]);
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r4 = r3.occlusions;
            r4 = Reflect.apply(r6, r7, [r4]);
            if (r4) { block = 117; continue; }
            r6 = [];
            block = 123; continue;
          case 117:
            r6 = r3.occlusions;
          case 123:
            r4 = r6.map;
            r3 = make27147(r2);
            r6 = Reflect.apply(r4, r6, [r3]);
            r4 = r6.filter;
            r3 = make27148(r1);
            r4 = Reflect.apply(r4, r6, [r3]);
            r3 = r5.length;
            r0 = 0;
            if (!(r3 === r0)) { block = 173; continue; }
            r3 = r4.length;
            if (r3 === r0) { block = 189; continue; }
          case 173:
            r3 = {folds: null, occlusions: null};
            r3.folds = r5;
            r3.occlusions = r4;
            return r3;
          case 189:
            r2 = r2[2];
            return r2;
        }
      }
    }, env);
  }

  // F16587 · loadFoldGeometry
  function make16587(env) {
    return H.capture(function loadFoldGeometry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F16588 · _loadFoldGeometry
  function make16588(env) {
    return H.capture(function _loadFoldGeometry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make27149(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F16589 · subscribeFoldGeometry
  function make16589(env) {
    return H.capture(function subscribeFoldGeometry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r2 = r2[1];
      r3 = r2.NativeModules;
      r3 = r3.DSHFold;
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      if (!(r3)) {
        r0 = void 0;
        r3 = make27150(r0);
        return r3;
      }
      r4 = r2.NativeEventEmitter;
      r2 = r2.NativeModules;
      r7 = r2.DSHFold;
      r3 = void 0;
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r5 = H.isObject(r2) ? r2 : r3;
      r4 = r5.addListener;
      r3 = "dsh.fold.regions";
      r2 = make27151(r1);
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      r1[1] = r2;
      r1 = make27152(r1);
      return r1;
    }, env);
  }

  // F16590 · foldGuide
  function make16590(env) {
    return H.capture(function foldGuide(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r3 = null;
              r2 = null;
              r1 = null;
              r0 = arg1;
              r0 = r0.folds;
              r6 = r0;
              r4 = H.begin(r6);
              r5 = globalThis;
              r0 = "vertical";
            case 39:
              handler = -1;
              r13 = r6;
              step = H.next(r4); if (step) { r13 = step.value; } else { r4 = r13 = void 0; };
              r14 = r4;
              if (r14 === r7) { block = 352; continue; }
              handler = 345;
              r12 = r13;
              r13 = r13.separating;
              if (r13) { block = 82; continue; }
              r13 = r12;
              r13 = r13.occluding;
              if (r13) { block = 82; continue; }
              block = 39; continue;
            case 82:
              handler = 345;
              r13 = r12;
              r13 = r13.orientation;
              if (r13 === r0) { block = 220; continue; }
              r13 = r12;
              r9 = r13.y;
              r14 = r13.y;
              r13 = r13.height;
              r8 = r14 + r13;
              r13 = r1;
              r14 = {top: null, bottom: null};
              if (r13) { block = 151; continue; }
              r13 = r9;
              r14.top = r13;
              r13 = r8;
              r14.bottom = r13;
              r13 = r14;
              block = 215; continue;
            case 151:
              handler = 345;
              r19 = H.globalValue("Math");
              r18 = r19.min;
              r15 = r1;
              r17 = r15.top;
              r16 = r9;
              r16 = Reflect.apply(r18, r19, [r17, r16]);
              r14.top = r16;
              r18 = H.globalValue("Math");
              r17 = r18.max;
              r16 = r15.bottom;
              r15 = r8;
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r14.bottom = r15;
              r13 = r14;
            case 215:
              handler = 345;
              r1 = r13;
              block = 340; continue;
            case 220:
              handler = 345;
              r13 = r12;
              r11 = r13.x;
              r14 = r13.x;
              r13 = r13.width;
              r10 = r14 + r13;
              r13 = r2;
              r14 = {left: null, right: null};
              if (r13) { block = 273; continue; }
              r13 = r11;
              r14.left = r13;
              r13 = r10;
              r14.right = r13;
              r13 = r14;
              block = 337; continue;
            case 273:
              handler = 345;
              r19 = H.globalValue("Math");
              r18 = r19.min;
              r15 = r2;
              r17 = r15.left;
              r16 = r11;
              r16 = Reflect.apply(r18, r19, [r17, r16]);
              r14.left = r16;
              r18 = H.globalValue("Math");
              r17 = r18.max;
              r16 = r15.right;
              r15 = r10;
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r14.right = r15;
              r13 = r14;
            case 337:
              handler = 345;
              r2 = r13;
            case 340:
              handler = 345;
              block = 39; continue;
            case 345:
              handler = -1;
              r0 = caught;
              H.close(r4, true);
              throw r0;
            case 352:
              handler = -1;
              r0 = r2;
              if (!(r0 === r3)) { block = 366; continue; }
              r0 = r1;
              if (r0 === r3) { block = 382; continue; }
            case 366:
              handler = -1;
              r0 = {vertical: null, horizontal: null};
              r0.vertical = r2;
              r0.horizontal = r1;
              return r0;
            case 382:
              handler = -1;
              r0 = env;
              r0 = r0[7];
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

  // F27145
  function make27145(env) {
    return H.capture(function fn27145(arg1) {
      const value = env[4];
      return value(arg1, "folds");
    }, env);
  }

  // F27146
  function make27146(env) {
    return H.capture(function fn27146(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F27147
  function make27147(env) {
    return H.capture(function fn27147(arg1) {
      const value = env[4];
      return value(arg1, "occlusions");
    }, env);
  }

  // F27148
  function make27148(env) {
    return H.capture(function fn27148(arg1) {
      return arg1 !== null;
    }, env);
  }

  // F27149
  function make27149(env) {
    return H.capture(function fn27149() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34090(scope));
    }, env);
  }

  // F27150
  function make27150(env) {
    return H.capture(function fn27150() {
      return void 0;
    }, env);
  }

  // F27151
  function make27151(env) {
    return H.capture(function fn27151(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = globalThis;
            r3 = H.globalValue("Array");
            r2 = r3.isArray;
            r2 = Reflect.apply(r2, r3, [r6]);
            r3 = env;
            r3 = r3[0];
            r4 = env.p;
            if (r2) { block = 240; continue; }
            if (r6) { block = 49; continue; }
            r2 = r4[2];
            block = 228; continue;
          case 49:
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r7 = r6.folds;
            r7 = Reflect.apply(r8, r9, [r7]);
            if (r7) { block = 80; continue; }
            r9 = [];
            block = 86; continue;
          case 80:
            r9 = r6.folds;
          case 86:
            r8 = r9.map;
            r7 = make27145(r4);
            r9 = Reflect.apply(r8, r9, [r7]);
            r8 = r9.filter;
            r1 = void 0;
            r7 = make27146(r1);
            r9 = Reflect.apply(r8, r9, [r7]);
            r10 = H.globalValue("Array");
            r8 = r10.isArray;
            r7 = r6.occlusions;
            r7 = Reflect.apply(r8, r10, [r7]);
            if (r7) { block = 149; continue; }
            r10 = [];
            block = 155; continue;
          case 149:
            r10 = r6.occlusions;
          case 155:
            r8 = r10.map;
            r7 = make27147(r4);
            r10 = Reflect.apply(r8, r10, [r7]);
            r8 = r10.filter;
            r7 = make27148(r1);
            r8 = Reflect.apply(r8, r10, [r7]);
            r7 = r9.length;
            r0 = 0;
            if (!(r7 === r0)) { block = 205; continue; }
            r7 = r8.length;
            if (r7 === r0) { block = 224; continue; }
          case 205:
            r7 = {folds: null, occlusions: null};
            r7.folds = r9;
            r7.occlusions = r8;
            r2 = r7;
            block = 228; continue;
          case 224:
            r2 = r4[2];
          case 228:
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            block = 431; continue;
          case 240:
            r2 = {folds: null};
            r2.folds = r6;
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r6 = r2.folds;
            r6 = Reflect.apply(r7, r8, [r6]);
            if (r6) { block = 281; continue; }
            r8 = [];
            block = 287; continue;
          case 281:
            r8 = r2.folds;
          case 287:
            r7 = r8.map;
            r6 = make27145(r4);
            r8 = Reflect.apply(r7, r8, [r6]);
            r7 = r8.filter;
            r1 = void 0;
            r6 = make27146(r1);
            r6 = Reflect.apply(r7, r8, [r6]);
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r5 = r2.occlusions;
            r5 = Reflect.apply(r7, r8, [r5]);
            if (r5) { block = 350; continue; }
            r7 = [];
            block = 356; continue;
          case 350:
            r7 = r2.occlusions;
          case 356:
            r5 = r7.map;
            r2 = make27147(r4);
            r7 = Reflect.apply(r5, r7, [r2]);
            r5 = r7.filter;
            r2 = make27148(r1);
            r5 = Reflect.apply(r5, r7, [r2]);
            r2 = r6.length;
            r0 = 0;
            if (!(r2 === r0)) { block = 406; continue; }
            r2 = r5.length;
            if (r2 === r0) { block = 422; continue; }
          case 406:
            r2 = {folds: null, occlusions: null};
            r2.folds = r6;
            r2.occlusions = r5;
            block = 426; continue;
          case 422:
            r2 = r4[2];
          case 426:
            r2 = Reflect.apply(r3, r1, [r2]);
          case 431:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F27152
  function make27152(env) {
    return H.capture(function fn27152() {
      const value = env[1];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F34090 · ?anon_0_
  function make34090(env) {
    return H.capture(function fn34090() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 583; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 549; continue; }
            case 51:
              handler = 521;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 292; continue; }
              if (r5 === r6) { block = 286; continue; }
              if (r4 === r6) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 182; continue; }
              r6 = r1[1];
              r12 = r1[2];
              r6[0] = r0;
              r12 = r12[5];
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r14, [r6]);
              if (r6) { block = 136; continue; }
              r13 = [];
              block = 144; continue;
            case 136:
              handler = 521;
              r6 = r1[1];
              r13 = r6[0];
            case 144:
              handler = 521;
              r6 = {folds: null};
              r6.folds = r13;
              r12 = Reflect.apply(r12, r9, [r6]);
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 182:
              handler = 521;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 205:
              handler = 521;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 214:
              handler = 521;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 254; continue; }
              r6 = r1[0];
              r12 = Reflect.apply(r6, r9, [r0]);
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 254:
              handler = 521;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 277:
              handler = 521;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 286:
              handler = 521;
              r1[3] = r11;
              block = 384; continue;
            case 292:
              handler = 521;
              if (r3 === r5) { block = 512; continue; }
              if (r3 === r4) { block = 493; continue; }
              r1[2] = r10;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[0] = r9;
              r6 = r10[3];
              r12 = Reflect.apply(r6, r9, []);
              if (r12) { block = 358; continue; }
              r13 = r10[2];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 358:
              handler = 521;
              r1[3] = r5;
              r6 = r12.getRegions;
              if (r6) { block = 448; continue; }
              r6 = r12.getFolds;
              if (r6) { block = 411; continue; }
              r1[3] = r11;
            case 384:
              handler = 521;
              r6 = r1[2];
              r13 = r6[2];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 411:
              handler = 521;
              r6 = r12.getFolds;
              r13 = Reflect.apply(r6, r12, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 448:
              handler = 521;
              r6 = r10[5];
              r1[0] = r6;
              r6 = r12.getRegions;
              r12 = Reflect.apply(r6, r12, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 493:
              handler = 521;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 512:
              handler = 521;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 521:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 540; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 540:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 549:
              handler = -1;
              if (r3 === r5) { block = 581; continue; }
              if (r3 === r4) { block = 569; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 569:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 581:
              handler = -1;
              throw r0;
            case 583:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2398(void 0);
};

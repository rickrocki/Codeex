// Metro 1582 · Tap
module.exports = function(H) {
  // F1583
  function make1583(env) {
    return H.capture(function module1582(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GestureObjects = void 0;
      const value2 = {Tap: null, Pan: null, Pinch: null, Rotation: null, Fling: null, LongPress: null, ForceTouch: null, Native: null, Manual: null, Hover: null, Race: null, Simultaneous: null, Exclusive: null};
      value2.Tap = make11420(scope);
      value2.Pan = make11421(scope);
      value2.Pinch = make11422(scope);
      value2.Rotation = make11423(scope);
      value2.Fling = make11424(scope);
      value2.LongPress = make11425(scope);
      value2.ForceTouch = make11426(scope);
      value2.Native = make11427(scope);
      value2.Manual = make11428(scope);
      value2.Hover = make11429(scope);
      value2.Race = make11430(scope);
      value2.Simultaneous = make11431(scope);
      value2.Exclusive = make11432(scope);
      exports.GestureObjects = value2;
      return void 0;
    }, env);
  }

  // F11420 · Tap
  function make11420(env) {
    return H.capture(function Tap() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_TapGesture = value4.TapGesture;
      const value5 = Reflect.construct(get_TapGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11421 · Pan
  function make11421(env) {
    return H.capture(function Pan() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_PanGesture = value4.PanGesture;
      const value5 = Reflect.construct(get_PanGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11422 · Pinch
  function make11422(env) {
    return H.capture(function Pinch() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_PinchGesture = value4.PinchGesture;
      const value5 = Reflect.construct(get_PinchGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11423 · Rotation
  function make11423(env) {
    return H.capture(function Rotation() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_RotationGesture = value4.RotationGesture;
      const value5 = Reflect.construct(get_RotationGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11424 · Fling
  function make11424(env) {
    return H.capture(function Fling() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_FlingGesture = value4.FlingGesture;
      const value5 = Reflect.construct(get_FlingGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11425 · LongPress
  function make11425(env) {
    return H.capture(function LongPress() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_LongPressGesture = value4.LongPressGesture;
      const value5 = Reflect.construct(get_LongPressGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11426 · ForceTouch
  function make11426(env) {
    return H.capture(function ForceTouch() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_ForceTouchGesture = value4.ForceTouchGesture;
      const value5 = Reflect.construct(get_ForceTouchGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11427 · Native
  function make11427(env) {
    return H.capture(function Native() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_NativeGesture = value4.NativeGesture;
      const value5 = Reflect.construct(get_NativeGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11428 · Manual
  function make11428(env) {
    return H.capture(function Manual() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_ManualGesture = value4.ManualGesture;
      const value5 = Reflect.construct(get_ManualGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11429 · Hover
  function make11429(env) {
    return H.capture(function Hover() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_HoverGesture = value4.HoverGesture;
      const value5 = Reflect.construct(get_HoverGesture, []);
      return H.isObject(value5) ? value5 : void 0;
    }, env);
  }

  // F11430 · Race
  function make11430(env) {
    return H.capture(function Race() {
      const value = H.rest(arguments, 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[10];
      const value5 = value2(value4);
      const get_ComposedGesture = value5.ComposedGesture;
      const value6 = [];
      H.append(value6, value, 0);
      return Reflect.construct(get_ComposedGesture, value6);
    }, env);
  }

  // F11431 · Simultaneous
  function make11431(env) {
    return H.capture(function Simultaneous() {
      const value = H.rest(arguments, 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[10];
      const value5 = value2(value4);
      const get_SimultaneousGesture = value5.SimultaneousGesture;
      const value6 = [];
      H.append(value6, value, 0);
      return Reflect.construct(get_SimultaneousGesture, value6);
    }, env);
  }

  // F11432 · Exclusive
  function make11432(env) {
    return H.capture(function Exclusive() {
      const value = H.rest(arguments, 0);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[10];
      const value5 = value2(value4);
      const get_ExclusiveGesture = value5.ExclusiveGesture;
      const value6 = [];
      H.append(value6, value, 0);
      return Reflect.construct(get_ExclusiveGesture, value6);
    }, env);
  }

  return make1583(void 0);
};

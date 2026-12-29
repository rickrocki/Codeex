// Metro 1603 · LegacyText
module.exports = function(H) {
  // F1604
  function make1604(env) {
    return H.capture(function module1603(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LegacyText = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      exports.LegacyText = make11538(scope);
      return void 0;
    }, env);
  }

  // F11538 · LegacyText
  function make11538(env) {
    return H.capture(function LegacyText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r3 = H.scope(env);
            r5 = arg1;
            r12 = r5.onPress;
            r11 = r5.onLongPress;
            r7 = r5.ref;
            r3[0] = r7;
            r15 = {};
            r1 = null;
            r13 = Object.setPrototypeOf({onPress: 0, onLongPress: 0, ref: 0}, r1);
            r14 = r5;
            r9 = H.spread(r15, r14, r13);
            r2 = r6[2];
            r4 = r2.useRef;
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r1]);
            r3[1] = r4;
            r8 = r2.useMemo;
            r5 = [];
            r4 = make23155(r6);
            r8 = Reflect.apply(r8, r0, [r4, r5]);
            r5 = r2.useMemo;
            r4 = [];
            r4[0] = r7;
            r3 = make23156(r3);
            r10 = Reflect.apply(r5, r0, [r3, r4]);
            r4 = r2.useEffect;
            r3 = [];
            r2 = make23157(r0);
            r2 = Reflect.apply(r4, r0, [r2, r3]);
            if (r12) { block = 188; continue; }
            if (r11) { block = 188; continue; }
            r2 = r6[4];
            r4 = r2.jsx;
            r2 = r6[3];
            r3 = r2.Text;
            r2 = {ref: null};
            r2.ref = r10;
            r15 = r2;
            r14 = r9;
            r5 = H.spread(r15, r14);
            r2 = Reflect.apply(r4, r0, [r3, r2]);
            block = 293; continue;
          case 188:
            r7 = r6[4];
            r5 = r7.jsx;
            r4 = r6[0];
            r3 = r6[1];
            r3 = r3[5];
            r3 = Reflect.apply(r4, r0, [r3]);
            r4 = r3.GestureDetector;
            r3 = {gesture: null, children: null};
            r3.gesture = r8;
            r8 = r7.jsx;
            r6 = r6[3];
            r7 = r6.Text;
            r6 = {onPress: null, onLongPress: null, ref: null};
            r6.onPress = r12;
            r6.onLongPress = r11;
            r6.ref = r10;
            r15 = r6;
            r14 = r9;
            r9 = H.spread(r15, r14);
            r6 = Reflect.apply(r8, r0, [r7, r6]);
            r3.children = r6;
            r2 = Reflect.apply(r5, r0, [r4, r3]);
          case 293:
            return r2;
        }
      }
    }, env);
  }

  // F23155
  function make23155(env) {
    return H.capture(function fn23155() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_GestureObjects = value4.GestureObjects;
      const get_Native = get_GestureObjects.Native;
      const value5 = Reflect.apply(get_Native, get_GestureObjects, []);
      const get_runOnJS = value5.runOnJS;
      return Reflect.apply(get_runOnJS, value5, [true]);
    }, env);
  }

  // F23156
  function make23156(env) {
    return H.capture(function fn23156() {
      const fn_handler = make32018(env);
      fn_handler.rngh = true;
      return fn_handler;
    }, env);
  }

  // F23157
  function make23157(env) {
    return H.capture(function fn23157() {
      return void 0;
    }, env);
  }

  // F32018 · handler
  function make32018(env) {
    return H.capture(function handler(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = arg1;
      r3 = r1[1];
      r3.current = r2;
      r1 = r1[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      if (!(typeof r1 === "function")) {
        r1.current = r2;
      } else {
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1604(void 0);
};

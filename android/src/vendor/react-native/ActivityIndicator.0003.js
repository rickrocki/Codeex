// Metro 3 · ActivityIndicator
module.exports = function(H) {
  // F4
  function make4(env) {
    return H.capture(function module3(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[1] = value9;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      Reflect.apply(get_default4, imported7, [imported8]);
      const value12 = dependencies[6];
      const imported9 = metroRequire(value12);
      scope[2] = imported9;
      const value13 = dependencies[7];
      const imported10 = metroRequire(value13);
      const get_default5 = imported10.default;
      scope[3] = get_default5;
      const fn_ActivityIndicator = make3164(scope);
      fn_ActivityIndicator.displayName = "ActivityIndicator";
      const get_default6 = value4.default;
      const get_create = get_default6.create;
      const value14 = {container: null, sizeSmall: null, sizeLarge: null};
      const value15 = {alignItems: "center", justifyContent: "center"};
      value14.container = value15;
      const value16 = {width: 20, height: 20};
      value14.sizeSmall = value16;
      const value17 = {width: 36, height: 36};
      value14.sizeLarge = value17;
      const value18 = Reflect.apply(get_create, get_default6, [value14]);
      scope[4] = value18;
      exports.default = fn_ActivityIndicator;
      return void 0;
    }, env);
  }

  // F3164 · ActivityIndicator
  function make3164(env) {
    return H.capture(function ActivityIndicator(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r4 = r6.ref;
            r12 = r6.animating;
            r0 = void 0;
            if (!(r12 === r0)) { block = 22; continue; }
            r12 = true;
          case 22:
            r10 = r6.color;
            if (!(r10 === r0)) { block = 33; continue; }
            r10 = null;
          case 33:
            r9 = r6.hidesWhenStopped;
            if (!(r9 === r0)) { block = 45; continue; }
            r9 = true;
          case 45:
            r7 = r6.onLayout;
            r2 = r6.size;
            if (!(r2 === r0)) { block = 63; continue; }
            r2 = "small";
          case 63:
            r11 = r6.style;
            r17 = {};
            r1 = null;
            r15 = Object.setPrototypeOf({ref: 0, animating: 0, color: 0, hidesWhenStopped: 0, onLayout: 0, size: 0, style: 0}, r1);
            r16 = r6;
            r6 = H.spread(r17, r16, r15);
            r5 = env;
            r13 = "small";
            if (r13 === r2) { block = 142; continue; }
            r14 = "large";
            if (r14 === r2) { block = 127; continue; }
            r3 = {height: null, width: null};
            r3.height = r2;
            r3.width = r2;
            r2 = void 0;
            block = 155; continue;
          case 127:
            r8 = r5[4];
            r3 = r8.sizeLarge;
            r2 = r14;
            block = 155; continue;
          case 142:
            r8 = r5[4];
            r3 = r8.sizeSmall;
            r2 = r13;
          case 155:
            r8 = {animating: null, color: null, hidesWhenStopped: null};
            r8.animating = r12;
            r8.color = r10;
            r8.hidesWhenStopped = r9;
            r17 = r8;
            r16 = r6;
            r6 = H.spread(r17, r16);
            H.own(r8, "ref", r4);
            H.own(r8, "style", r3);
            H.own(r8, "size", r2);
            r6 = r5[2];
            r4 = r6.jsx;
            r2 = r5[1];
            r3 = r2.default;
            r2 = {onLayout: null, style: null, children: null};
            r2.onLayout = r7;
            r7 = r5[0];
            r10 = r7.default;
            r9 = r10.compose;
            r7 = r5[4];
            r7 = r7.container;
            r7 = Reflect.apply(r9, r10, [r7, r11]);
            r2.style = r7;
            r7 = r6.jsx;
            r6 = r5[3];
            r5 = {};
            r17 = r5;
            r16 = r8;
            r8 = H.spread(r17, r16);
            r16 = {styleAttr: "Normal", indeterminate: true};
            r17 = r5;
            r8 = H.spread(r17, r16);
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            r2.children = r5;
            r2 = Reflect.apply(r4, r0, [r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  return make4(void 0);
};

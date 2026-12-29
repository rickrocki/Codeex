// Metro 100 · register
module.exports = function(H) {
  // F101
  function make101(env) {
    return H.capture(function module100(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.customBubblingEventTypes = void 0;
      exports.customDirectEventTypes = void 0;
      exports.get = make3972(scope);
      exports.register = make3971(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = {};
      exports.customBubblingEventTypes = value5;
      scope[1] = value5;
      const value6 = {};
      exports.customDirectEventTypes = value6;
      scope[2] = value6;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[3] = value8;
      const global_Map2 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[4] = value10;
      return void 0;
    }, env);
  }

  // F3971 · register
  function make3971(env) {
    return H.capture(function register(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r2 = arg1;
      r5 = arg2;
      r3 = r4[0];
      r7 = r3.default;
      r4 = r4[3];
      r6 = r4.has;
      r6 = Reflect.apply(r6, r4, [r2]);
      r0 = !r6;
      r6 = "Tried to register two views with the same name %s";
      r1 = void 0;
      r6 = Reflect.apply(r7, r1, [r0, r6, r2]);
      r7 = r3.default;
      r6 = "null";
      r0 = null;
      if (!(r5 === r0)) {
        r6 = typeof r5;
      }
      r11 = typeof r5 === "function";
      r10 = "View config getter callback for component `%s` must be a function (received `%s`)";
      r12 = void 0;
      r9 = r2;
      r8 = r6;
      r3 = Reflect.apply(r7, r12, [r11, r10, r9, r8]);
      r3 = r4.set;
      r3 = Reflect.apply(r3, r4, [r2, r5]);
      return r2;
    }, env);
  }

  // F3972 · get
  function make3972(env) {
    return H.capture(function get(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r9 = arg1;
            r10 = r14[4];
            r5 = r10.get;
            r5 = Reflect.apply(r5, r10, [r9]);
            r4 = null;
            if (!(r5 == r4)) { block = 318; continue; }
            r8 = r14[3];
            r6 = r8.get;
            r6 = Reflect.apply(r6, r8, [r9]);
            if (typeof r6 === "function") { block = 155; continue; }
            r7 = r14[0];
            r13 = r7.default;
            r12 = "null";
            if (r6 === r4) { block = 73; continue; }
            r12 = typeof r6;
          case 73:
            r7 = r9[0];
            r15 = "";
            r11 = r15;
            if (!(typeof r7 === "string")) { block = 132; continue; }
            r17 = new RegExp("[a-z]", "");
            r16 = r17.test;
            r7 = r9[0];
            r7 = Reflect.apply(r16, r17, [r7]);
            r11 = r15;
            if (!r7) { block = 132; continue; }
            r11 = " Make sure to start component names with a capital letter.";
          case 132:
            r22 = "View config getter callback for component `%s` must be a function (received `%s`).%s";
            r23 = false;
            r24 = void 0;
            r21 = r9;
            r20 = r12;
            r19 = r11;
            r7 = Reflect.apply(r13, r24, [r23, r22, r21, r20, r19]);
          case 155:
            r2 = void 0;
            r6 = Reflect.apply(r6, r2, []);
            r7 = r14[0];
            r11 = r7.default;
            r7 = "View config not found for component `%s`";
            r7 = Reflect.apply(r11, r2, [r6, r7, r9]);
            r15 = r6.bubblingEventTypes;
            r13 = r6.directEventTypes;
            if (r15 == r4) { block = 244; continue; }
            r11 = r15;
            r12 = H.keys(r11); r0 = 0; r1 = r12 && r12.length;
            if (r12 === void 0) { block = 244; continue; }
          case 210:
            r7 = r12[r0++];
            if (r7 === void 0) { block = 244; continue; }
            r18 = r7;
            r17 = r14[1];
            r16 = r17[r18];
            if (!(r16 == r4)) { block = 210; continue; }
            r16 = r15[r18];
            r17[r18] = r16;
            block = 210; continue;
          case 244:
            if (r13 == r4) { block = 293; continue; }
            r11 = r13;
            r12 = H.keys(r11); r0 = 0; r1 = r12 && r12.length;
            if (r12 === void 0) { block = 293; continue; }
          case 259:
            r7 = r12[r0++];
            if (r7 === void 0) { block = 293; continue; }
            r17 = r7;
            r16 = r14[2];
            r15 = r16[r17];
            if (!(r15 == r4)) { block = 259; continue; }
            r15 = r13[r17];
            r16[r17] = r15;
            block = 259; continue;
          case 293:
            r7 = r10.set;
            r7 = Reflect.apply(r7, r10, [r9, r6]);
            r7 = r8.set;
            r7 = Reflect.apply(r7, r8, [r9, r4]);
            r5 = r6;
          case 318:
            return r5;
        }
      }
    }, env);
  }

  return make101(void 0);
};

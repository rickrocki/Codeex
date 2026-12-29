// Metro 2222 · AboutPage
module.exports = function(H) {
  // F2223
  function make2223(env) {
    return H.capture(function module2222(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15704(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      return void 0;
    }, env);
  }

  // F15704 · AboutPage
  function make15704(env) {
    return H.capture(function AboutPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = env;
      r5 = r3[0];
      r2 = r3[1];
      r4 = r2[4];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.c;
      r0 = 4;
      r4 = Reflect.apply(r4, r1, [r0]);
      r2 = r2[5];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.useT;
      r6 = Reflect.apply(r2, r1, []);
      r2 = r4[0];
      if (!(!(r2 === r6))) {
        r5 = r4[1];
      } else {
        r2 = "about.body";
        r2 = Reflect.apply(r6, r1, [r2]);
        r0 = 0;
        r4[r0] = r6;
        r0 = 1;
        r4[r0] = r2;
        r5 = r2;
      }
      r2 = r4[2];
      if (!(!(r2 === r5))) {
        r2 = r4[3];
      } else {
        r6 = r3[3];
        r7 = r6.jsx;
        r3 = r3[2];
        r6 = r3.default;
        r3 = {size: 15, children: null};
        r3.children = r5;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 2;
        r4[r0] = r5;
        r0 = 3;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  return make2223(void 0);
};

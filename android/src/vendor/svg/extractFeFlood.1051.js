// Metro 1051 · extractFeFlood
module.exports = function(H) {
  // F1052
  function make1052(env) {
    return H.capture(function module1051(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7966(scope);
      exports.extractFeBlend = void 0;
      exports.extractFeColorMatrix = void 0;
      exports.extractFeComposite = void 0;
      exports.extractFeGaussianBlur = void 0;
      exports.extractFeMerge = void 0;
      exports.extractFilter = void 0;
      exports.extractIn = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[1] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[2] = value11;
      const value12 = new RegExp("\\s+", "");
      scope[3] = value12;
      exports.extractFilter = make7967(void 0);
      exports.extractIn = make7968(void 0);
      exports.extractFeBlend = make7969(void 0);
      exports.extractFeColorMatrix = make7970(scope);
      exports.extractFeComposite = make7971(void 0);
      const value13 = {type: 0, payload: null};
      const get_processColor = imported3.processColor;
      const value14 = get_processColor("black");
      value13.payload = value14;
      scope[4] = value13;
      exports.extractFeGaussianBlur = make7972(scope);
      exports.extractFeMerge = make7973(scope);
      return void 0;
    }, env);
  }

  // F7966 · extractFeFlood
  function make7966(env) {
    return H.capture(function extractFeFlood(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r2 = {};
            r7 = r4.floodColor;
            r4 = r4.floodOpacity;
            r0 = null;
            if (!(r7 == r0)) { block = 38; continue; }
            r5 = r3[4];
            r2.floodColor = r5;
            block = 77; continue;
          case 38:
            if (r7) { block = 55; continue; }
            if (typeof r7 === "number") { block = 55; continue; }
            r5 = r3[4];
            block = 71; continue;
          case 55:
            r6 = r3[1];
            r6 = r6.default;
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r7]);
          case 71:
            r2.floodColor = r5;
          case 77:
            if (r4 == r0) { block = 103; continue; }
            r3 = r3[2];
            r3 = r3.default;
            r0 = void 0;
            r3 = Reflect.apply(r3, r0, [r4]);
            r2.floodOpacity = r3;
          case 103:
            return r2;
        }
      }
    }, env);
  }

  // F7967 · extractFilter
  function make7967(env) {
    return H.capture(function extractFilter(arg1) {
      const get_x = arg1.x;
      const get_y = arg1.y;
      const get_width = arg1.width;
      const get_height = arg1.height;
      const get_result = arg1.result;
      const value = {x: null, y: null, width: null, height: null, result: null};
      value.x = get_x;
      value.y = get_y;
      value.width = get_width;
      value.height = get_height;
      value.result = get_result;
      return value;
    }, env);
  }

  // F7968 · extractIn
  function make7968(env) {
    return H.capture(function extractIn(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = r1.in;
      if (!(r0)) {
        r0 = {};
        return r0;
      }
      r0 = {in1: null};
      r1 = r1.in;
      r0.in1 = r1;
      return r0;
    }, env);
  }

  // F7969 · extractFeBlend
  function make7969(env) {
    return H.capture(function extractFeBlend(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = {};
      r2 = r1.in2;
      if (r2) {
        r2 = r1.in2;
        r0.in2 = r2;
      }
      r2 = r1.mode;
      if (r2) {
        r1 = r1.mode;
        r0.mode = r1;
      }
      return r0;
    }, env);
  }

  // F7970 · extractFeColorMatrix
  function make7970(env) {
    return H.capture(function extractFeColorMatrix(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = {};
            r3 = r2.values;
            r0 = void 0;
            if (r3 === r0) { block = 174; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r4 = r2.values;
            r4 = Reflect.apply(r5, r6, [r4]);
            r5 = r2.values;
            if (r4) { block = 153; continue; }
            if (typeof r5 === "number") { block = 132; continue; }
            r4 = r2.values;
            if (!(typeof r4 === "string")) { block = 174; continue; }
            r4 = env;
            r7 = r2.values;
            r6 = r7.split;
            r4 = r4[3];
            r6 = Reflect.apply(r6, r7, [r4]);
            r4 = r6.map;
            r3 = H.globalValue("parseFloat");
            r6 = Reflect.apply(r4, r6, [r3]);
            r4 = r6.filter;
            r3 = make21163(r0);
            r3 = Reflect.apply(r4, r6, [r3]);
            r1.values = r3;
            block = 174; continue;
          case 132:
            r4 = r2.values;
            r3 = [];
            r3[0] = r4;
            r1.values = r3;
            block = 174; continue;
          case 153:
            r4 = r5.map;
            r3 = make21162(r0);
            r3 = Reflect.apply(r4, r5, [r3]);
            r1.values = r3;
          case 174:
            r3 = r2.type;
            if (!r3) { block = 193; continue; }
            r2 = r2.type;
            r1.type = r2;
          case 193:
            return r1;
        }
      }
    }, env);
  }

  // F7971 · extractFeComposite
  function make7971(env) {
    return H.capture(function extractFeComposite(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r3 = r2.in;
      if (!(r3)) {
        r3 = "";
      }
      r0 = {in1: null, in2: null, operator1: null};
      r0.in1 = r3;
      r3 = r2.in2;
      if (!(r3)) {
        r3 = "";
      }
      r0.in2 = r3;
      r2 = r2.operator;
      if (!(r2)) {
        r2 = "over";
      }
      r0.operator1 = r2;
      r1[1] = r0;
      r3 = ["k1", "k2", "k3", "k4"];
      r2 = r3.forEach;
      r1 = make21164(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F7972 · extractFeGaussianBlur
  function make7972(env) {
    return H.capture(function extractFeGaussianBlur(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = {};
            r4 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r5 = r3.stdDeviation;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (r5) { block = 266; continue; }
            r5 = env;
            r6 = r3.stdDeviation;
            if (!(typeof r6 === "string")) { block = 76; continue; }
            r8 = r3.stdDeviation;
            r6 = r8.match;
            r7 = r5[3];
            r6 = Reflect.apply(r6, r8, [r7]);
            if (r6) { block = 194; continue; }
          case 76:
            r6 = r3.stdDeviation;
            if (typeof r6 === "number") { block = 131; continue; }
            r6 = r3.stdDeviation;
            if (!(typeof r6 === "string")) { block = 332; continue; }
            r8 = r3.stdDeviation;
            r6 = r8.match;
            r5 = r5[3];
            r5 = Reflect.apply(r6, r8, [r5]);
            if (r5) { block = 332; continue; }
          case 131:
            r6 = H.globalValue("Number");
            r5 = r3.stdDeviation;
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            if (r5) { block = 155; continue; }
            r5 = 0;
          case 155:
            r2.stdDeviationX = r5;
            r6 = H.globalValue("Number");
            r5 = r3.stdDeviation;
            r5 = Reflect.apply(r6, r1, [r5]);
            if (r5) { block = 183; continue; }
            r5 = 0;
          case 183:
            r2.stdDeviationY = r5;
            block = 332; continue;
          case 194:
            r6 = r3.stdDeviation;
            r5 = r6.split;
            r5 = Reflect.apply(r5, r6, [r7]);
            r7 = H.globalValue("Number");
            r6 = r5[0];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            if (r6) { block = 232; continue; }
            r6 = 0;
          case 232:
            r2.stdDeviationX = r6;
            r6 = H.globalValue("Number");
            r5 = r5[1];
            r5 = Reflect.apply(r6, r1, [r5]);
            if (r5) { block = 258; continue; }
            r5 = 0;
          case 258:
            r2.stdDeviationY = r5;
            block = 332; continue;
          case 266:
            r6 = H.globalValue("Number");
            r5 = r3.stdDeviation;
            r5 = r5[0];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            if (r5) { block = 294; continue; }
            r5 = 0;
          case 294:
            r2.stdDeviationX = r5;
            r5 = H.globalValue("Number");
            r4 = r3.stdDeviation;
            r4 = r4[1];
            r4 = Reflect.apply(r5, r1, [r4]);
            if (r4) { block = 326; continue; }
            r4 = 0;
          case 326:
            r2.stdDeviationY = r4;
          case 332:
            r4 = r3.edgeMode;
            if (!r4) { block = 353; continue; }
            r3 = r3.edgeMode;
            r2.edgeMode = r3;
          case 353:
            return r2;
        }
      }
    }, env);
  }

  // F7973 · extractFeMerge
  function make7973(env) {
    return H.capture(function extractFeMerge(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r5 = arg1;
            r6 = arg2;
            r4[0] = r6;
            r6 = r5.children;
            if (r6) { block = 27; continue; }
            r7 = [];
            block = 66; continue;
          case 27:
            r6 = env;
            r6 = r6[0];
            r6 = r6.default;
            r8 = r6.Children;
            r6 = r8.map;
            r5 = r5.children;
            r4 = make21165(r4);
            r7 = Reflect.apply(r6, r8, [r5, r4]);
          case 66:
            r5 = [];
            r6 = r7.length;
            r0 = 0;
            r3 = r0 < r6;
            r2 = 1;
            r4 = "";
            if (!r3) { block = 133; continue; }
          case 91:
            r8 = r7[r0];
            r8 = r8.props;
            r9 = r8.in;
            r8 = r5.push;
            r1 = r0;
            if (r9) { block = 120; continue; }
            r9 = r4;
          case 120:
            r8 = Reflect.apply(r8, r5, [r9]);
            r0 = r1 + r2;
            if (r0 < r6) { block = 91; continue; }
          case 133:
            r4 = {nodes: null};
            r4.nodes = r5;
            return r4;
        }
      }
    }, env);
  }

  // F21162
  function make21162(env) {
    return H.capture(function fn21162(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3;
      if (!(typeof r1 === "number")) {
        r2 = globalThis;
        r2 = H.globalValue("parseFloat");
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F21163
  function make21163(env) {
    return H.capture(function fn21163(arg1) {
      const global_isNaN = H.globalValue("isNaN");
      const value = global_isNaN(arg1);
      return !value;
    }, env);
  }

  // F21164
  function make21164(env) {
    return H.capture(function fn21164(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = arg1;
      r2 = r3[0];
      r5 = r2[r4];
      r1 = void 0;
      if (!(r5 === r1)) {
        r3 = r3[1];
        r5 = globalThis;
        r5 = H.globalValue("Number");
        r2 = r2[r4];
        r2 = Reflect.apply(r5, r1, [r2]);
        if (!(r2)) {
          r2 = 0;
        }
        r3[r4] = r2;
      }
      return r1;
    }, env);
  }

  // F21165
  function make21165(env) {
    return H.capture(function fn21165(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const get_cloneElement = get_default.cloneElement;
      const value2 = {parent: null};
      const value3 = env[0];
      value2.parent = value3;
      return Reflect.apply(get_cloneElement, get_default, [arg1, value2]);
    }, env);
  }

  return make1052(void 0);
};

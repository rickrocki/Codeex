// Metro 995 · SvgAst
module.exports = function(H) {
  // F996
  function make996(env) {
    return H.capture(function module995(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = H.scope(env);
      r6 = metroRequire;
      r2[0] = r6;
      r3 = exports;
      r5 = dependencies;
      r2[1] = r5;
      r0 = void 0;
      r1 = make7735(r0);
      r2[5] = r1;
      r9 = make7736(r2);
      r2[6] = r9;
      r8 = make7737(r2);
      r2[8] = r8;
      r7 = make7740(r2);
      r2[12] = r7;
      r1 = make7741(r2);
      r2[18] = r1;
      r4 = globalThis;
      r13 = H.globalValue("Object");
      r12 = r13.defineProperty;
      r11 = "__esModule";
      r10 = {value: true};
      r10 = Reflect.apply(r12, r13, [r3, r11, r10]);
      r3.SvgAst = r9;
      r3.SvgFromUri = r0;
      r3.SvgFromXml = r0;
      r9 = make7738(r2);
      r3.SvgUri = r9;
      r3.SvgXml = r8;
      r3.astToReact = r7;
      r3.camelCase = r0;
      r7 = make7739(r2);
      r3.getStyle = r7;
      r3.parse = r1;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = {enumerable: true, get: null};
      r1 = make7742(r2);
      r7.get = r1;
      r1 = "tags";
      r1 = Reflect.apply(r8, r9, [r3, r1, r7]);
      r1 = r5[1];
      r8 = Reflect.apply(r6, r0, [r1]);
      r7 = r8.default;
      r1 = r5[2];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r8, [r1]);
      r2[2] = r1;
      r1 = r5[3];
      r8 = Reflect.apply(r6, r0, [r1]);
      r7 = r8.default;
      r1 = r5[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r8, [r1]);
      r2[3] = r1;
      r5 = r5[5];
      r5 = Reflect.apply(r6, r0, [r5]);
      r2[4] = r5;
      r5 = H.globalValue("console");
      r6 = r5.error;
      r5 = r6.bind;
      r4 = H.globalValue("console");
      r4 = Reflect.apply(r5, r6, [r4]);
      r2[7] = r4;
      r4 = r1.Component;
      r4 = H.derived(make7743(r2), r4); r5 = r4.prototype;
      r9 = r5;
      r8 = "componentDidMount";
      r5 = make7744(r0);
      H.own(r9, r8, r5, false);
      r7 = "componentDidUpdate";
      r5 = make7745(r0);
      H.own(r9, r7, r5, false);
      r6 = "parse";
      r5 = make7746(r2);
      H.own(r9, r6, r5, false);
      r6 = "render";
      r5 = make7747(r2);
      H.own(r9, r6, r5, false);
      r2[19] = r4;
      r2[9] = r4;
      r3.SvgFromXml = r4;
      r1 = r1.Component;
      r1 = H.derived(make7748(r2), r1); r4 = r1.prototype;
      r5 = r4;
      r4 = make7749(r0);
      H.own(r5, r8, r4, false);
      r4 = make7750(r0);
      H.own(r5, r7, r4, false);
      r7 = "fetch";
      r4 = make7751(r2);
      H.own(r5, r7, r4, false);
      r4 = make7752(r2);
      H.own(r5, r6, r4, false);
      r2[20] = r1;
      r3.SvgFromUri = r1;
      r1 = make7753(r0);
      r2[10] = r1;
      r1 = make7754(r2);
      r2[11] = r1;
      r3.camelCase = r1;
      r1 = make7755(r0);
      r2[13] = r1;
      r1 = new RegExp("[a-zA-Z0-9:_-]", "");
      r2[14] = r1;
      r1 = new RegExp("<!--", "");
      r2[15] = r1;
      r1 = new RegExp("[\\s\\t\\r\\n]", "");
      r2[16] = r1;
      r1 = new RegExp("['\"]", "");
      r2[17] = r1;
      return r0;
    }, env);
  }

  // F7735 · missingTag
  function make7735(env) {
    return H.capture(function missingTag() {
      return null;
    }, env);
  }

  // F7736 · SvgAst
  function make7736(env) {
    return H.capture(function SvgAst(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = arg1;
      r2 = r1.ast;
      r5 = r1.override;
      if (!(r2)) {
        r0 = null;
        return r0;
      }
      r1 = env;
      r7 = r2.props;
      r4 = r2.children;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.tags;
      r3 = r2.svg;
      r1 = r1[4];
      r2 = r1.jsx;
      r1 = {};
      r8 = r1;
      r6 = H.spread(r8, r7);
      r8 = r1;
      r7 = r5;
      r5 = H.spread(r8, r7);
      H.own(r1, "children", r4);
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F7737 · SvgXml
  function make7737(env) {
    return H.capture(function SvgXml(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r7 = arg1;
              r3 = r7.onError;
              r2 = void 0;
              if (!(r3 === r2)) { block = 22; continue; }
              r3 = r1[7];
            case 22:
              handler = -1;
              r4 = H.scope(env);
              r9 = r7.xml;
              r4[0] = r9;
              r6 = r7.override;
              r0 = r7.fallback;
              handler = 116;
              r5 = r1[3];
              r8 = r5.useMemo;
              r5 = [];
              r5[0] = r9;
              r4 = make21051(r4);
              r8 = Reflect.apply(r8, r2, [r4, r5]);
              r4 = r1[4];
              r5 = r4.jsx;
              r4 = r1[6];
              r1 = {ast: null, override: null};
              r1.ast = r8;
              if (r6) { block = 104; continue; }
              r6 = r7;
            case 104:
              handler = 116;
              r1.override = r6;
              r1 = Reflect.apply(r5, r2, [r4, r1]);
              handler = -1;
              return r1;
            case 116:
              handler = -1;
              r1 = caught;
              r1 = Reflect.apply(r3, r2, [r1]);
              r1 = null;
              if (!(r0 == r1)) { block = 131; continue; }
              r0 = null;
            case 131:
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

  // F7738 · SvgUri
  function make7738(env) {
    return H.capture(function SvgUri(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r5 = env;
      r8 = arg1;
      r14 = r8.onError;
      r1 = void 0;
      if (!(!(r14 === r1))) {
        r14 = r5[7];
      }
      r7 = H.scope(env);
      r7[0] = r14;
      r13 = r8.uri;
      r7[1] = r13;
      r12 = r8.onLoad;
      r7[2] = r12;
      r4 = r8.fallback;
      r10 = r5[3];
      r6 = r10.useState;
      r3 = null;
      r9 = Reflect.apply(r6, r1, [r3]);
      r15 = r9;
      r6 = H.begin(r15);
      r9 = r15;
      step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
      r9 = r6;
      r0 = r9 === r1;
      r9 = void 0;
      if (!(r0)) {
        r9 = r11;
      }
      r11 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r16 = r6;
        r2 = r16 === r1;
        r11 = void 0;
        r0 = r2;
        if (!(r2)) {
          r11 = r15;
          r0 = r2;
        }
      }
      r7[3] = r11;
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = r10.useState;
      r0 = false;
      r6 = Reflect.apply(r6, r1, [r0]);
      r16 = r6;
      r11 = H.begin(r16);
      r6 = r16;
      step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
      r6 = r11;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r15;
      }
      r7[4] = r6;
      r15 = void 0;
      if (!(r0)) {
        step = H.next(r11); if (step) { r16 = step.value; } else { r11 = r16 = void 0; };
        r17 = r11;
        r2 = r17 === r1;
        r15 = void 0;
        r0 = r2;
        if (!(r2)) {
          r15 = r16;
          r0 = r2;
        }
      }
      r7[5] = r15;
      if (!(r0)) {
        H.close(r11, false);
      }
      r11 = r10.useEffect;
      r10 = [];
      r10[0] = r14;
      r10[1] = r13;
      r10[2] = r12;
      r7 = make21052(r7);
      r7 = Reflect.apply(r11, r1, [r7, r10]);
      if (!(r6)) {
        r6 = r5[4];
        r7 = r6.jsx;
        r6 = r5[8];
        r5 = {xml: null, override: null, fallback: null};
        r5.xml = r9;
        r5.override = r8;
        r5.fallback = r4;
        r5 = Reflect.apply(r7, r1, [r6, r5]);
        return r5;
      }
      if (!(!(r4 == r3))) {
        r4 = null;
      }
      return r4;
    }, env);
  }

  // F7739 · getStyle
  function make7739(env) {
    return H.capture(function getStyle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r8 = arg1;
            r5 = {};
            r7 = r8.split;
            r6 = ";";
            r8 = Reflect.apply(r7, r8, [r6]);
            r7 = r8.filter;
            r4 = void 0;
            r6 = make21053(r4);
            r8 = Reflect.apply(r7, r8, [r6]);
            r7 = r8.length;
            r3 = 0;
            r4 = r3 < r7;
            r2 = 1;
            r6 = ":";
            r0 = 0;
            if (!r4) { block = 179; continue; }
          case 64:
            r11 = r8[r0];
            r10 = r11.length;
            r1 = r0;
            if (r10 === r3) { block = 171; continue; }
            r10 = r11.split;
            r10 = Reflect.apply(r10, r11, [r6]);
            r13 = r10[0];
            r12 = r10[1];
            r10 = r9[11];
            r11 = r13.trim;
            r14 = Reflect.apply(r11, r13, []);
            if (typeof r10 === "function") { block = 129; continue; }
            r16 = "Trying to call a non-function";
            r10 = H.invalid(r16);
          case 129:
            r13 = r14.replace;
            r11 = r9[10];
            r10 = new RegExp("[:-]([a-z])", "g");
            r11 = Reflect.apply(r13, r14, [r10, r11]);
            r10 = r12.trim;
            r10 = Reflect.apply(r10, r12, []);
            r5[r11] = r10;
          case 171:
            r0 = r1 + r2;
            if (r0 < r7) { block = 64; continue; }
          case 179:
            return r5;
        }
      }
    }, env);
  }

  // F7740 · astToReact
  function make7740(env) {
    return H.capture(function astToReact(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arg1;
      if (!(typeof r2 === "object")) {
        return r2;
      }
      r5 = r2.Tag;
      r7 = r2.props;
      r8 = r2.children;
      r0 = null;
      r1 = r7 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r7.class;
      }
      if (r2) {
        r2 = r7.class;
        r7.className = r2;
        r2 = "class";
        r1 = delete r7[r2];
      }
      r6 = env;
      r4 = arg2;
      r2 = r6[4];
      r3 = r2.jsx;
      r2 = {};
      r11 = r2;
      r10 = r7;
      r7 = H.spread(r11, r10);
      r7 = r8.map;
      r6 = r6[12];
      r6 = Reflect.apply(r7, r8, [r6]);
      H.own(r2, "children", r6);
      r2 = Reflect.apply(r3, r0, [r5, r2, r4]);
      return r2;
    }, env);
  }

  // F7741 · parse
  function make7741(env) {
    return H.capture(function parse(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = H.scope(env);
            r8 = arg1;
            r6[0] = r8;
            r5 = make21054(r6);
            r6[6] = r5;
            r4 = make21055(r6);
            r7 = make21056(r6);
            r6[7] = r7;
            r9 = make21057(r6);
            r6[8] = r9;
            r9 = make21058(r6);
            r6[9] = r9;
            r9 = make21059(r6);
            r6[10] = r9;
            r9 = make21060(r6);
            r6[11] = r9;
            r9 = make21061(r6);
            r6[12] = r9;
            r10 = r8.length;
            r6[1] = r10;
            r3 = null;
            r6[2] = r3;
            r6[3] = r3;
            r8 = [];
            r6[5] = r8;
            r1 = 0;
            r6[13] = r1;
            r0 = 1;
            r2 = void 0;
            r9 = r4;
            r4 = r9;
            if (!(r1 < r10)) { block = 166; continue; }
          case 126:
            r8 = r9;
            if (r8) { block = 143; continue; }
            r11 = "Unexpected character";
            r11 = Reflect.apply(r5, r2, [r11]);
          case 143:
            r9 = Reflect.apply(r8, r2, []);
            r8 = r6[13];
            r8 = r8 + r0;
            r6[13] = r8;
            r4 = r9;
            if (r8 < r10) { block = 126; continue; }
          case 166:
            if (!(r4 === r7)) { block = 230; continue; }
            r8 = r6[4];
            if (r8) { block = 179; continue; }
            return r3;
          case 179:
            r7 = arg2;
            r4 = r8;
            if (!r7) { block = 193; continue; }
            r4 = Reflect.apply(r7, r2, [r8]);
          case 193:
            if (r4) { block = 200; continue; }
            r4 = r6[4];
          case 200:
            r6 = env;
            r8 = r4.children;
            r7 = r8.map;
            r6 = r6[12];
            r6 = Reflect.apply(r7, r8, [r6]);
            r4.children = r6;
            return r4;
          case 230:
            r4 = "Unexpected end of input";
            r4 = Reflect.apply(r5, r2, [r4]);
        }
      }
    }, env);
  }

  // F7742 · get
  function make7742(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.tags;
    }, env);
  }

  // F7743 · SvgFromXml
  function make7743(env) {
    return H.capture(function SvgFromXml() {
      "use strict";
      const value = env[19];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const value4 = {ast: null};
      H.own(value3, "state", value4);
      return value3;
    }, env);
  }

  // F7744 · componentDidMount
  function make7744(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      const get_parse = this.parse;
      const get_props = this.props;
      const get_xml = get_props.xml;
      Reflect.apply(get_parse, this, [get_xml]);
      return void 0;
    }, env);
  }

  // F7745 · componentDidUpdate
  function make7745(env) {
    return H.capture(function componentDidUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r1 = r3.props;
      r2 = r1.xml;
      r1 = arg1;
      r1 = r1.xml;
      if (!(r2 === r1)) {
        r1 = r3.parse;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7746 · parse
  function make7746(env) {
    return H.capture(function parse(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = this;
              r1 = env;
              r0 = r4.props;
              r2 = r0.onError;
              r0 = void 0;
              if (!(r2 === r0)) { block = 27; continue; }
              r2 = r1[7];
            case 27:
              handler = 67;
              r6 = arg1;
              r3 = r4.setState;
              r5 = null;
              if (!r6) { block = 50; continue; }
              r1 = r1[18];
              r5 = Reflect.apply(r1, r0, [r6]);
            case 50:
              handler = 67;
              r1 = {ast: null};
              r1.ast = r5;
              r1 = Reflect.apply(r3, r4, [r1]);
              block = 121; continue;
            case 67:
              handler = -1;
              r3 = caught;
              r1 = {};
              r8 = r1;
              r7 = r3;
              r4 = H.spread(r8, r7);
              r5 = r3.message;
              r3 = globalThis;
              r3 = H.globalValue("HermesInternal");
              r4 = r3.concat;
              r3 = "[RNSVG] Couldn't parse SVG, reason: ";
              r3 = Reflect.apply(r4, r3, [r5]);
              H.own(r1, "message", r3);
              r1 = Reflect.apply(r2, r0, [r1]);
            case 121:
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

  // F7747 · render
  function make7747(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r1 = env;
      r5 = r2.props;
      r2 = r2.state;
      r4 = r2.ast;
      r2 = r1[4];
      r3 = r2.jsx;
      r2 = r1[6];
      r1 = {ast: null, override: null};
      r1.ast = r4;
      r4 = r5.override;
      if (!(r4)) {
        r4 = r5;
      }
      r1.override = r4;
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F7748 · SvgFromUri
  function make7748(env) {
    return H.capture(function SvgFromUri() {
      "use strict";
      const value = env[20];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const value4 = {xml: null};
      H.own(value3, "state", value4);
      return value3;
    }, env);
  }

  // F7749 · componentDidMount
  function make7749(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      const get_fetch = this.fetch;
      const get_props = this.props;
      const get_uri = get_props.uri;
      Reflect.apply(get_fetch, this, [get_uri]);
      return void 0;
    }, env);
  }

  // F7750 · componentDidUpdate
  function make7750(env) {
    return H.capture(function componentDidUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = this;
      r1 = r3.props;
      r2 = r1.uri;
      r1 = arg1;
      r1 = r1.uri;
      if (!(r2 === r1)) {
        r1 = r3.fetch;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7751 · fetch
  function make7751(env) {
    return H.capture(function fetch(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make21062(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F7752 · render
  function make7752(env) {
    return H.capture(function render() {
      "use strict";
      const get_props = this.props;
      const get_state = this.state;
      const get_xml = get_state.xml;
      const value = env[4];
      const get_jsx = value.jsx;
      const value2 = env[9];
      const value3 = {xml: null, override: null, onError: null};
      value3.xml = get_xml;
      value3.override = get_props;
      const get_onError = get_props.onError;
      value3.onError = get_onError;
      return get_jsx(value2, value3);
    }, env);
  }

  // F7753 · upperCase
  function make7753(env) {
    return H.capture(function upperCase(arg1, arg2) {
      const get_toUpperCase = arg2.toUpperCase;
      return Reflect.apply(get_toUpperCase, arg2, []);
    }, env);
  }

  // F7754 · camelCase
  function make7754(env) {
    return H.capture(function camelCase(arg1) {
      const get_replace = arg1.replace;
      const value = env[10];
      const value2 = new RegExp("[:-]([a-z])", "g");
      return Reflect.apply(get_replace, arg1, [value2, value]);
    }, env);
  }

  // F7755 · toSpaces
  function make7755(env) {
    return H.capture(function toSpaces(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            r0 = r0.length;
            r1 = H.numeric(r0);
            r4 = H.dec(r1);
            r2 = "";
            r3 = "  ";
            r0 = r2;
            if (!r1) { block = 46; continue; }
          case 30:
            r2 = r2 + r3;
            r1 = H.numeric(r4);
            r4 = H.dec(r1);
            r0 = r2;
            if (r1) { block = 30; continue; }
          case 46:
            return r0;
        }
      }
    }, env);
  }

  // F21051
  function make21051(env) {
    return H.capture(function fn21051() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r1 = null;
      if (!(r3 === r1)) {
        r2 = env.p;
        r2 = r2[18];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F21052
  function make21052(env) {
    return H.capture(function fn21052() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[1];
      if (!(r4)) {
        r3 = r2[3];
        r1 = null;
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r1]);
      } else {
        r3 = env.p;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[6];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.fetchText;
        r5 = Reflect.apply(r3, r0, [r4]);
        r4 = r5.then;
        r3 = make31058(r2);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.catch;
        r2 = make31059(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21053
  function make21053(env) {
    return H.capture(function fn21053(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F21054 · error
  function make21054(env) {
    return H.capture(function error(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = r6[0];
            r7 = r6[13];
            r6 = r8.split;
            r15 = "\n";
            r10 = Reflect.apply(r6, r8, [r15]);
            r9 = r10.length;
            r4 = 0;
            r5 = r4 < r9;
            r3 = 1;
            r0 = 0;
            r6 = r7;
            r2 = 0;
            r14 = r6;
            if (!r5) { block = 95; continue; }
          case 52:
            r11 = r10[r0];
            r12 = r11.length;
            r1 = r0;
            r11 = r6;
            r2 = r1;
            r14 = r11;
            if (!(r14 >= r12)) { block = 95; continue; }
            r6 = r11 - r12;
            r0 = r1 + r3;
            r14 = r6;
            r2 = r0;
            if (r2 < r9) { block = 52; continue; }
          case 95:
            r6 = env.p;
            r9 = r8.slice;
            r11 = Reflect.apply(r9, r8, [r4, r7]);
            r10 = r11.replace;
            r9 = r6[13];
            r6 = new RegExp("^\\t+", "");
            r10 = Reflect.apply(r10, r11, [r6, r9]);
            r9 = new RegExp("(^|\\n).*$", "");
            r6 = r9.exec;
            r6 = Reflect.apply(r6, r9, [r10]);
            r11 = r6;
            if (!r11) { block = 172; continue; }
            r11 = r6[0];
          case 172:
            if (r11) { block = 179; continue; }
            r11 = "";
          case 179:
            r6 = r8.slice;
            r8 = Reflect.apply(r6, r8, [r7]);
            r7 = new RegExp(".*(\\n|$)", "");
            r6 = r7.exec;
            r6 = Reflect.apply(r6, r7, [r8]);
            r10 = r6;
            if (!r10) { block = 223; continue; }
            r10 = r6[0];
          case 223:
            r6 = r11.length;
            r6 = H.numeric(r6);
            r12 = H.dec(r6);
            r13 = "";
            r8 = " ";
            r7 = r13;
            r9 = r7;
            if (!r6) { block = 267; continue; }
          case 251:
            r7 = r7 + r8;
            r6 = H.numeric(r12);
            r12 = H.dec(r6);
            r9 = r7;
            if (r6) { block = 251; continue; }
          case 267:
            r12 = arg1;
            r6 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r8 = r7.concat;
            r20 = "^";
            r25 = r13;
            r24 = r11;
            r23 = r10;
            r22 = r15;
            r21 = r9;
            r18 = Reflect.apply(r8, r25, [r24, r23, r22, r21, r20]);
            r8 = H.globalValue("Error");
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r19 = "). If this is valid SVG, it's probably a bug. Please raise an issue\n\n";
            r21 = ":";
            r23 = " (";
            r24 = r12;
            r22 = r2;
            r20 = r14;
            r24 = Reflect.apply(r10, r25, [r24, r23, r22, r21, r20, r19, r18]);
            r7 = void 0;
            r25 = r7;
            r6 = Reflect.construct(r8, [r24]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
        }
      }
    }, env);
  }

  // F21055 · metadata
  function make21055(env) {
    return H.capture(function metadata() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[13];
            r0 = 1;
            r3 = r3 + r0;
            r7 = r4[1];
            r5 = r7;
            if (!(r3 < r7)) { block = 249; continue; }
            r12 = r4[0];
            r3 = r4[13];
            r3 = r12[r3];
            r6 = "<";
            if (!(r3 === r6)) { block = 130; continue; }
            r3 = env.p;
            r10 = r3[14];
            r9 = r10.test;
            r8 = r4[13];
            r8 = r8 + r0;
            r8 = r12[r8];
            r8 = Reflect.apply(r9, r10, [r8]);
            r5 = r7;
            if (r8) { block = 249; continue; }
            r9 = r3[15];
            r8 = r9.test;
            r11 = r12.slice;
            r10 = r4[13];
            r1 = 4;
            r3 = r10 + r1;
            r3 = Reflect.apply(r11, r12, [r10, r3]);
            r3 = Reflect.apply(r8, r9, [r3]);
            r5 = r7;
            if (r3) { block = 249; continue; }
          case 130:
            r3 = r4[13];
            r3 = H.inc(r3);
            r4[13] = r3;
            r1 = r3 + r0;
            r7 = r4[1];
            r5 = r7;
            if (!(r1 < r7)) { block = 249; continue; }
            r12 = r4[0];
            r3 = r4[13];
            r3 = r12[r3];
            if (!(r3 === r6)) { block = 130; continue; }
            r3 = env.p;
            r10 = r3[14];
            r9 = r10.test;
            r8 = r4[13];
            r8 = r8 + r0;
            r8 = r12[r8];
            r8 = Reflect.apply(r9, r10, [r8]);
            r5 = r7;
            if (r8) { block = 249; continue; }
            r9 = r3[15];
            r8 = r9.test;
            r11 = r12.slice;
            r10 = r4[13];
            r1 = 4;
            r3 = r10 + r1;
            r3 = Reflect.apply(r11, r12, [r10, r3]);
            r3 = Reflect.apply(r8, r9, [r3]);
            r5 = r7;
            if (!r3) { block = 130; continue; }
          case 249:
            r3 = r4[13];
            r2 = r3 < r5;
            r8 = "";
            r5 = r8;
            if (!r2) { block = 344; continue; }
            r6 = r4[0];
            r3 = r4[13];
            r7 = r6[r3];
            r6 = "<";
            r3 = r8;
            r5 = r3;
            if (r7 === r6) { block = 344; continue; }
          case 295:
            r9 = r3 + r7;
            r8 = r4[13];
            r10 = r8 + r0;
            r4[13] = r10;
            r8 = r4[1];
            r5 = r9;
            if (!(r10 < r8)) { block = 344; continue; }
            r10 = r4[0];
            r8 = r4[13];
            r7 = r10[r8];
            r3 = r9;
            r5 = r3;
            if (!(r7 === r6)) { block = 295; continue; }
          case 344:
            r6 = new RegExp("\\S", "");
            r3 = r6.test;
            r3 = Reflect.apply(r3, r6, [r5]);
            r6 = r5;
            if (!r3) { block = 388; continue; }
            r5 = r4[3];
            r3 = r5.push;
            r3 = Reflect.apply(r3, r5, [r6]);
          case 388:
            r5 = r4[0];
            r3 = r4[13];
            r5 = r5[r3];
            r3 = "<";
            if (r5 === r3) { block = 416; continue; }
            r3 = r4[7];
            block = 420; continue;
          case 416:
            r3 = r4[8];
          case 420:
            return r3;
        }
      }
    }, env);
  }

  // F21056 · neutral
  function make21056(env) {
    return H.capture(function neutral() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = r2[13];
            r3 = r2[1];
            r1 = r4 < r3;
            r7 = "";
            r4 = r7;
            if (!r1) { block = 105; continue; }
            r5 = r2[0];
            r3 = r2[13];
            r6 = r5[r3];
            r5 = "<";
            r0 = 1;
            r3 = r7;
            r4 = r3;
            if (r6 === r5) { block = 105; continue; }
          case 56:
            r8 = r3 + r6;
            r7 = r2[13];
            r9 = r7 + r0;
            r2[13] = r9;
            r7 = r2[1];
            r4 = r8;
            if (!(r9 < r7)) { block = 105; continue; }
            r9 = r2[0];
            r7 = r2[13];
            r6 = r9[r7];
            r3 = r8;
            r4 = r3;
            if (!(r6 === r5)) { block = 56; continue; }
          case 105:
            r5 = new RegExp("\\S", "");
            r3 = r5.test;
            r3 = Reflect.apply(r3, r5, [r4]);
            r5 = r4;
            if (!r3) { block = 149; continue; }
            r4 = r2[3];
            r3 = r4.push;
            r3 = Reflect.apply(r3, r4, [r5]);
          case 149:
            r4 = r2[0];
            r3 = r2[13];
            r4 = r4[r3];
            r3 = "<";
            if (r4 === r3) { block = 177; continue; }
            r3 = r2[7];
            return r3;
          case 177:
            r2 = r2[8];
            return r2;
        }
      }
    }, env);
  }

  // F21057 · openingTag
  function make21057(env) {
    return H.capture(function openingTag() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r12 = r8[0];
            r9 = r8[13];
            r9 = r12[r9];
            r10 = "?";
            if (r9 === r10) { block = 1584; continue; }
            r10 = "!";
            if (!(r9 === r10)) { block = 163; continue; }
            r10 = r8[13];
            r0 = 1;
            r15 = r10 + r0;
            r11 = r12.slice;
            r10 = r8[13];
            r0 = 3;
            r10 = r10 + r0;
            r11 = Reflect.apply(r11, r12, [r15, r10]);
            r10 = "--";
            if (r11 === r10) { block = 1578; continue; }
            r10 = r8[13];
            r0 = 8;
            r14 = r10 + r0;
            r10 = r12.slice;
            r11 = Reflect.apply(r10, r12, [r15, r14]);
            r10 = "[CDATA[";
            if (r11 === r10) { block = 1572; continue; }
            r13 = new RegExp("doctype", "i");
            r11 = r13.test;
            r10 = r12.slice;
            r10 = Reflect.apply(r10, r12, [r15, r14]);
            r10 = Reflect.apply(r11, r13, [r10]);
            if (r10) { block = 1566; continue; }
          case 163:
            r13 = "/";
            if (r9 === r13) { block = 1560; continue; }
            r9 = r8[13];
            r17 = r8[1];
            r7 = r9 < r17;
            r22 = "";
            r15 = r17;
            r10 = r22;
            if (!r7) { block = 313; continue; }
            r16 = env.p;
            r14 = r16[14];
            r9 = r14.test;
            r11 = r8[13];
            r11 = r12[r11];
            r9 = Reflect.apply(r9, r14, [r11]);
            r0 = 1;
            r14 = r11;
            r11 = r22;
            r15 = r17;
            r10 = r11;
            if (!r9) { block = 313; continue; }
          case 242:
            r17 = r11 + r14;
            r9 = r8[13];
            r9 = r9 + r0;
            r8[13] = r9;
            r18 = r8[1];
            r15 = r18;
            r10 = r17;
            if (!(r9 < r18)) { block = 313; continue; }
            r20 = r16[14];
            r9 = r20.test;
            r21 = r8[0];
            r19 = r8[13];
            r19 = r21[r19];
            r9 = Reflect.apply(r9, r20, [r19]);
            r14 = r19;
            r11 = r17;
            r15 = r18;
            r10 = r11;
            if (r9) { block = 242; continue; }
          case 313:
            r14 = {};
            r11 = {tag: null, props: null, children: null, parent: null, Tag: null};
            r11.tag = r10;
            r11.props = r14;
            r9 = [];
            r11.children = r9;
            r9 = r8[2];
            r11.parent = r9;
            r18 = env.p;
            r16 = r18[0];
            r9 = r18[1];
            r9 = r9[0];
            r7 = void 0;
            r9 = Reflect.apply(r16, r7, [r9]);
            r9 = r9.tags;
            r9 = r9[r10];
            if (r9) { block = 388; continue; }
            r9 = r18[5];
          case 388:
            r11.Tag = r9;
            r9 = r8[2];
            if (r9) { block = 405; continue; }
            r8[4] = r11;
            block = 419; continue;
          case 405:
            r10 = r8[3];
            r9 = r10.push;
            r9 = Reflect.apply(r9, r10, [r11]);
          case 419:
            r9 = r8[13];
            r21 = globalThis;
            r20 = "id";
            r19 = "\\";
            r0 = 1;
            r10 = ">";
            r17 = " ";
            r16 = "=";
            if (!(r9 < r15)) { block = 1276; continue; }
          case 459:
            r25 = r18[16];
            r23 = r25.test;
            r15 = r8[0];
            r9 = r8[13];
            r9 = r15[r9];
            r9 = Reflect.apply(r23, r25, [r9]);
            if (!r9) { block = 1276; continue; }
            r9 = r8[13];
            r23 = r8[1];
            r27 = r23;
            if (!(r9 < r23)) { block = 585; continue; }
            r24 = r25.test;
            r9 = r8[13];
            r9 = r15[r9];
            r9 = Reflect.apply(r24, r25, [r9]);
            r27 = r23;
            if (!r9) { block = 585; continue; }
          case 530:
            r9 = r8[13];
            r9 = r9 + r0;
            r8[13] = r9;
            r23 = r8[1];
            r27 = r23;
            if (!(r9 < r23)) { block = 585; continue; }
            r25 = r18[16];
            r24 = r25.test;
            r26 = r8[0];
            r9 = r8[13];
            r9 = r26[r9];
            r9 = Reflect.apply(r24, r25, [r9]);
            r27 = r23;
            if (r9) { block = 530; continue; }
          case 585:
            r9 = r8[13];
            r4 = r9 < r27;
            r24 = r27;
            r25 = r22;
            if (!r4) { block = 714; continue; }
            r26 = r18[14];
            r9 = r26.test;
            r28 = r8[0];
            r23 = r8[13];
            r23 = r28[r23];
            r9 = Reflect.apply(r9, r26, [r23]);
            r26 = r23;
            r23 = r22;
            r24 = r27;
            r25 = r23;
            if (!r9) { block = 714; continue; }
          case 643:
            r27 = r23 + r26;
            r9 = r8[13];
            r9 = r9 + r0;
            r8[13] = r9;
            r28 = r8[1];
            r24 = r28;
            r25 = r27;
            if (!(r9 < r28)) { block = 714; continue; }
            r30 = r18[14];
            r9 = r30.test;
            r31 = r8[0];
            r29 = r8[13];
            r29 = r31[r29];
            r9 = Reflect.apply(r9, r30, [r29]);
            r26 = r29;
            r23 = r27;
            r24 = r28;
            r25 = r23;
            if (r9) { block = 643; continue; }
          case 714:
            if (!r25) { block = 1276; continue; }
            r9 = r8[13];
            r23 = r24;
            if (!(r9 < r24)) { block = 818; continue; }
            r27 = r18[16];
            r26 = r27.test;
            r28 = r8[0];
            r9 = r8[13];
            r9 = r28[r9];
            r9 = Reflect.apply(r26, r27, [r9]);
            r23 = r24;
            if (!r9) { block = 818; continue; }
          case 763:
            r9 = r8[13];
            r9 = r9 + r0;
            r8[13] = r9;
            r24 = r8[1];
            r23 = r24;
            if (!(r9 < r24)) { block = 818; continue; }
            r27 = r18[16];
            r26 = r27.test;
            r28 = r8[0];
            r9 = r8[13];
            r9 = r28[r9];
            r9 = Reflect.apply(r26, r27, [r9]);
            r23 = r24;
            if (r9) { block = 763; continue; }
          case 818:
            r9 = r8[13];
            r9 = r15[r9];
            r15 = true;
            if (!(r9 === r16)) { block = 1206; continue; }
            r9 = r8[13];
            r9 = r9 + r0;
            r8[13] = r9;
            r24 = r23;
            if (!(r9 < r23)) { block = 941; continue; }
            r27 = r18[16];
            r26 = r27.test;
            r28 = r8[0];
            r9 = r8[13];
            r9 = r28[r9];
            r9 = Reflect.apply(r26, r27, [r9]);
            r24 = r23;
            if (!r9) { block = 941; continue; }
          case 886:
            r9 = r8[13];
            r9 = r9 + r0;
            r8[13] = r9;
            r23 = r8[1];
            r24 = r23;
            if (!(r9 < r23)) { block = 941; continue; }
            r27 = r18[16];
            r26 = r27.test;
            r28 = r8[0];
            r9 = r8[13];
            r9 = r28[r9];
            r9 = Reflect.apply(r26, r27, [r9]);
            r24 = r23;
            if (r9) { block = 886; continue; }
          case 941:
            r27 = r18[17];
            r23 = r27.test;
            r26 = r8[0];
            r9 = r8[13];
            r9 = r26[r9];
            r9 = Reflect.apply(r23, r27, [r9]);
            r28 = r22;
            if (r9) { block = 1038; continue; }
          case 973:
            r23 = r8[0];
            r9 = r8[13];
            r27 = r23[r9];
            r23 = r28;
            r9 = r23;
            if (r27 === r17) { block = 1036; continue; }
            r9 = r23;
            if (r27 === r10) { block = 1036; continue; }
            r9 = r23;
            if (r27 === r13) { block = 1036; continue; }
            r28 = r23 + r27;
            r23 = r8[13];
            r27 = r23 + r0;
            r8[13] = r27;
            r23 = r8[1];
            r9 = r28;
            if (r27 < r23) { block = 973; continue; }
          case 1036:
            block = 1160; continue;
          case 1038:
            r23 = r8[13];
            r23 = H.numeric(r23);
            r27 = H.inc(r23);
            r8[13] = r27;
            r29 = r26[r23];
            r23 = r8[13];
            r4 = r23 < r24;
            r28 = r22;
            r24 = r28;
            if (!r4) { block = 1154; continue; }
          case 1073:
            r26 = r8[0];
            r23 = r8[13];
            r23 = H.numeric(r23);
            r27 = H.inc(r23);
            r8[13] = r27;
            r31 = r26[r23];
            r27 = r28;
            r23 = r27;
            if (r31 === r29) { block = 1157; continue; }
            r4 = false;
            if (!(r31 === r19)) { block = 1113; continue; }
            r4 = true;
          case 1113:
            r26 = r31;
            if (!r4) { block = 1135; continue; }
            r30 = H.globalValue("HermesInternal");
            r30 = r30.concat;
            r26 = Reflect.apply(r30, r19, [r31]);
          case 1135:
            r28 = r27 + r26;
            r27 = r8[13];
            r26 = r8[1];
            r24 = r28;
            if (r27 < r26) { block = 1073; continue; }
          case 1154:
            r23 = r24;
          case 1157:
            r9 = r23;
          case 1160:
            r15 = r9;
            if (r25 === r20) { block = 1206; continue; }
            r23 = H.globalValue("isNaN");
            r1 = +r9;
            r23 = Reflect.apply(r23, r7, [r1]);
            r15 = r9;
            if (r23) { block = 1206; continue; }
            r23 = r9.trim;
            r23 = Reflect.apply(r23, r9, []);
            r15 = r9;
            if (r23 === r22) { block = 1206; continue; }
            r15 = +r9;
          case 1206:
            r9 = r18[11];
            if (typeof r9 === "function") { block = 1228; continue; }
            r33 = "Trying to call a non-function";
            r9 = H.invalid(r33);
          case 1228:
            r24 = r25.replace;
            r23 = r18[10];
            r9 = new RegExp("[:-]([a-z])", "g");
            r9 = Reflect.apply(r24, r25, [r9, r23]);
            r14[r9] = r15;
            r15 = r8[13];
            r9 = r8[1];
            if (r15 < r9) { block = 459; continue; }
          case 1276:
            r17 = r14.style;
            if (!(typeof r17 === "string")) { block = 1469; continue; }
            r11.styles = r17;
            r9 = {};
            r16 = r17.split;
            r15 = ";";
            r17 = Reflect.apply(r16, r17, [r15]);
            r16 = r17.filter;
            r15 = make21053(r7);
            r17 = Reflect.apply(r16, r17, [r15]);
            r16 = r17.length;
            r3 = 0;
            r4 = r3 < r16;
            r15 = ":";
            r1 = 0;
            if (!r4) { block = 1463; continue; }
          case 1348:
            r20 = r17[r1];
            r19 = r20.length;
            r2 = r1;
            if (r19 === r3) { block = 1455; continue; }
            r19 = r20.split;
            r19 = Reflect.apply(r19, r20, [r15]);
            r22 = r19[0];
            r21 = r19[1];
            r19 = r18[11];
            r20 = r22.trim;
            r23 = Reflect.apply(r20, r22, []);
            if (typeof r19 === "function") { block = 1413; continue; }
            r33 = "Trying to call a non-function";
            r19 = H.invalid(r33);
          case 1413:
            r22 = r23.replace;
            r20 = r18[10];
            r19 = new RegExp("[:-]([a-z])", "g");
            r20 = Reflect.apply(r22, r23, [r19, r20]);
            r19 = r21.trim;
            r19 = Reflect.apply(r19, r21, []);
            r9[r20] = r19;
          case 1455:
            r1 = r2 + r0;
            if (r1 < r16) { block = 1348; continue; }
          case 1463:
            r14.style = r9;
          case 1469:
            r9 = r8[13];
            r9 = r12[r9];
            r6 = false;
            if (!(r9 === r13)) { block = 1497; continue; }
            r9 = r8[13];
            r9 = r9 + r0;
            r8[13] = r9;
            r6 = true;
          case 1497:
            r9 = r8[13];
            r9 = r12[r9];
            if (!(r9 === r10)) { block = 1545; continue; }
            if (r6) { block = 1539; continue; }
            r8[2] = r11;
            r9 = r11.children;
            r8[3] = r9;
            r10 = r8[5];
            r9 = r10.push;
            r9 = Reflect.apply(r9, r10, [r11]);
          case 1539:
            r9 = r8[7];
            return r9;
          case 1545:
            r10 = r8[6];
            r9 = "Expected >";
            r9 = Reflect.apply(r10, r7, [r9]);
          case 1560:
            r9 = r8[12];
            return r9;
          case 1566:
            r9 = r8[11];
            return r9;
          case 1572:
            r9 = r8[10];
            return r9;
          case 1578:
            r9 = r8[9];
            return r9;
          case 1584:
            r8 = r8[7];
            return r8;
        }
      }
    }, env);
  }

  // F21058 · comment
  function make21058(env) {
    return H.capture(function comment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = r2[0];
      r5 = r6.indexOf;
      r4 = r2[13];
      r3 = "-->";
      r3 = Reflect.apply(r5, r6, [r3, r4]);
      r4 = ~r3;
      if (!(r4)) {
        r5 = r2[6];
        r4 = "expected -->";
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r0 = 2;
      r3 = r3 + r0;
      r2[13] = r3;
      r2 = r2[7];
      return r2;
    }, env);
  }

  // F21059 · cdata
  function make21059(env) {
    return H.capture(function cdata() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r8 = r2[0];
      r5 = r8.indexOf;
      r4 = r2[13];
      r3 = "]]>";
      r3 = Reflect.apply(r5, r8, [r3, r4]);
      r4 = ~r3;
      if (!(r4)) {
        r5 = r2[6];
        r4 = "expected ]]>";
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
      }
      r6 = r2[3];
      r5 = r6.push;
      r7 = r8.slice;
      r4 = r2[13];
      r0 = 7;
      r4 = r4 + r0;
      r4 = Reflect.apply(r7, r8, [r4, r3]);
      r4 = Reflect.apply(r5, r6, [r4]);
      r0 = 2;
      r3 = r3 + r0;
      r2[13] = r3;
      r2 = r2[7];
      return r2;
    }, env);
  }

  // F21060 · doctype
  function make21060(env) {
    return H.capture(function doctype() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = r2[0];
      r5 = r6.indexOf;
      r4 = r2[13];
      r3 = ">";
      r3 = Reflect.apply(r5, r6, [r3, r4]);
      r0 = -1;
      if (!(r3 === r0)) {
        r2[13] = r3;
        r3 = r2[7];
        return r3;
      }
      r3 = r2[6];
      r2 = "expected >";
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
    }, env);
  }

  // F21061 · closingTag
  function make21061(env) {
    return H.capture(function closingTag() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[13];
            r10 = r2[1];
            r1 = r3 < r10;
            r9 = "";
            r4 = r10;
            r8 = r9;
            if (!r1) { block = 146; continue; }
            r7 = env.p;
            r6 = r7[14];
            r3 = r6.test;
            r11 = r2[0];
            r5 = r2[13];
            r5 = r11[r5];
            r3 = Reflect.apply(r3, r6, [r5]);
            r0 = 1;
            r6 = r5;
            r5 = r9;
            r4 = r10;
            r8 = r5;
            if (!r3) { block = 146; continue; }
          case 75:
            r9 = r5 + r6;
            r3 = r2[13];
            r3 = r3 + r0;
            r2[13] = r3;
            r10 = r2[1];
            r4 = r10;
            r8 = r9;
            if (!(r3 < r10)) { block = 146; continue; }
            r12 = r7[14];
            r3 = r12.test;
            r13 = r2[0];
            r11 = r2[13];
            r11 = r13[r11];
            r3 = Reflect.apply(r3, r12, [r11]);
            r6 = r11;
            r5 = r9;
            r4 = r10;
            r8 = r5;
            if (r3) { block = 75; continue; }
          case 146:
            if (r8) { block = 166; continue; }
            r5 = r2[6];
            r3 = "Expected tag name";
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
          case 166:
            r3 = r2[2];
            if (!r3) { block = 185; continue; }
            r3 = r3.tag;
            if (!(r8 === r3)) { block = 368; continue; }
          case 185:
            r3 = r2[13];
            if (!(r3 < r4)) { block = 277; continue; }
            r4 = env.p;
            r6 = r4[16];
            r5 = r6.test;
            r7 = r2[0];
            r3 = r2[13];
            r3 = r7[r3];
            r3 = Reflect.apply(r5, r6, [r3]);
            r0 = 1;
            if (!r3) { block = 277; continue; }
          case 228:
            r3 = r2[13];
            r5 = r3 + r0;
            r2[13] = r5;
            r3 = r2[1];
            if (!(r5 < r3)) { block = 277; continue; }
            r6 = r4[16];
            r5 = r6.test;
            r7 = r2[0];
            r3 = r2[13];
            r3 = r7[r3];
            r3 = Reflect.apply(r5, r6, [r3]);
            if (r3) { block = 228; continue; }
          case 277:
            r4 = r2[0];
            r3 = r2[13];
            r4 = r4[r3];
            r3 = ">";
            if (!(r4 === r3)) { block = 351; continue; }
            r3 = r2[5];
            r4 = r3.pop;
            r4 = Reflect.apply(r4, r3, []);
            r4 = r3.length;
            r0 = 1;
            r0 = r4 - r0;
            r3 = r3[r0];
            r2[2] = r3;
            if (!r3) { block = 345; continue; }
            r3 = r3.children;
            r2[3] = r3;
          case 345:
            r3 = r2[7];
            return r3;
          case 351:
            r4 = r2[6];
            r3 = "Expected >";
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
          case 368:
            r3 = r2[6];
            r2 = r2[2];
            r15 = r2.tag;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r14 = ">";
            r16 = "> to match opening tag <";
            r18 = "Expected closing tag </";
            r17 = r8;
            r2 = Reflect.apply(r6, r18, [r17, r16, r15, r14]);
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
        }
      }
    }, env);
  }

  // F21062
  function make21062(env) {
    return H.capture(function fn21062() {
      "use strict";
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[3] = 0;
      return H.generator(make31060(scope));
    }, env);
  }

  // F31058
  function make31058(env) {
    return H.capture(function fn31058(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[3];
      r0 = void 0;
      r3 = arg1;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[4];
      if (r3) {
        r3 = r2[5];
        r1 = false;
        r3 = Reflect.apply(r3, r0, [r1]);
      }
      r2 = r2[2];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F31059
  function make31059(env) {
    return H.capture(function fn31059(arg1) {
      const value = env[0];
      value(arg1);
      const value2 = env[5];
      value2(true);
      return void 0;
    }, env);
  }

  // F31060 · ?anon_0_
  function make31060(env) {
    return H.capture(function fn31060() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 374; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              if (r12 === r7) { block = 340; continue; }
            case 49:
              handler = 305;
              r2 = r4;
              r1[6] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 121; continue; }
              if (r5 === r12) { block = 111; continue; }
              if (r3 === r5) { block = 102; continue; }
              r16 = r0;
              if (!(r3 === r4)) { block = 172; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 102:
              handler = 305;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 111:
              handler = 305;
              r6 = r1[4];
              r1[3] = r11;
              block = 199; continue;
            case 121:
              handler = 305;
              if (r3 === r5) { block = 296; continue; }
              if (r3 === r4) { block = 277; continue; }
              r1[3] = r5;
              r12 = r9[1];
              r1[2] = r12;
              r12 = r12.setState;
              r1[1] = r12;
              r12 = {};
              r1[0] = r12;
              r13 = r9[0];
              r16 = null;
              if (r13) { block = 218; continue; }
            case 172:
              handler = 305;
              r15 = r1[0];
              r14 = r1[1];
              r12 = r1[2];
              H.own(r15, "xml", r16);
              r12 = Reflect.apply(r14, r12, [r15]);
              r1[3] = r11;
            case 199:
              handler = 305;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 218:
              handler = 305;
              r12 = r9.p;
              r14 = r12[0];
              r12 = r12[1];
              r12 = r12[6];
              r12 = Reflect.apply(r14, r10, [r12]);
              r12 = r12.fetchText;
              r13 = Reflect.apply(r12, r10, [r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 277:
              handler = 305;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 296:
              handler = 305;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 305:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 331; continue; }
              r1[5] = r5;
              block = 49; continue;
            case 331:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 340:
              handler = -1;
              if (r3 === r5) { block = 372; continue; }
              if (r3 === r4) { block = 360; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 360:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 372:
              handler = -1;
              throw r0;
            case 374:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make996(void 0);
};

// Metro 1256 · decodeHtmlEntitiesText
module.exports = function(H) {
  // F1257
  function make1257(env) {
    return H.capture(function module1256(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_decodeHtmlEntitiesText = make9638(scope);
      scope[7] = fn_decodeHtmlEntitiesText;
      const fn_parseHtmlTag = make9639(void 0);
      scope[8] = fn_parseHtmlTag;
      const fn_isHtmlDropTag = make9641(scope);
      scope[9] = fn_isHtmlDropTag;
      const fn_isHtmlBlockTag = make9642(scope);
      scope[10] = fn_isHtmlBlockTag;
      scope[11] = make9644(scope);
      scope[12] = make9645(scope);
      scope[13] = make9646(void 0);
      scope[14] = make9647(void 0);
      scope[15] = make9649(scope);
      const fn_findHtmlClose = make9651(scope);
      scope[16] = fn_findHtmlClose;
      scope[17] = make9654(scope);
      scope[18] = make9655(void 0);
      scope[19] = make9656(scope);
      const fn_htmlStyleFromAttrs = make9657(scope);
      scope[20] = fn_htmlStyleFromAttrs;
      const fn_htmlStyleToCss = make9658(void 0);
      scope[21] = fn_htmlStyleToCss;
      scope[22] = make9659(void 0);
      scope[23] = make9660(void 0);
      scope[24] = make9661(void 0);
      scope[25] = make9662(void 0);
      scope[26] = make9663(scope);
      scope[27] = make9664(void 0);
      scope[28] = make9665(scope);
      scope[29] = make9667(scope);
      scope[30] = make9668(scope);
      scope[31] = make9669(scope);
      scope[32] = make9670(scope);
      scope[33] = make9671(scope);
      scope[34] = make9672(scope);
      scope[35] = make9673(void 0);
      scope[36] = make9674(scope);
      scope[37] = make9675(scope);
      scope[38] = make9676(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.consumeHtmlBlock = make9653(scope);
      exports.containsHtml = make9648(scope);
      exports.decodeHtmlEntitiesText = fn_decodeHtmlEntitiesText;
      exports.findHtmlClose = fn_findHtmlClose;
      exports.hasUnclosedHtmlBlock = make9650(scope);
      exports.htmlBlockStart = make9652(scope);
      exports.htmlStyleFromAttrs = fn_htmlStyleFromAttrs;
      exports.htmlStyleToCss = fn_htmlStyleToCss;
      exports.htmlTextContent = make9666(scope);
      exports.isHtmlBlockTag = fn_isHtmlBlockTag;
      exports.isHtmlDropTag = fn_isHtmlDropTag;
      exports.isHtmlTagKnown = make9643(scope);
      exports.isHtmlVoidTag = make9640(scope);
      exports.parseHtmlBlocks = make9677(scope);
      exports.parseHtmlTag = fn_parseHtmlTag;
      const global_Set = H.globalValue("Set");
      const value2 = ["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      const global_Set2 = H.globalValue("Set");
      const value5 = ["script", "style", "iframe", "object", "embed", "svg", "canvas", "video", "audio", "source", "track", "noscript", "template", "head", "meta", "link", "title", "base", "param", "applet", "frame", "frameset"];
      const value6 = Reflect.construct(global_Set2, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[1] = value7;
      const global_Set3 = H.globalValue("Set");
      const value8 = ["html", "body", "div", "p", "section", "article", "main", "header", "footer", "aside", "nav", "center", "blockquote", "ul", "ol", "li", "dl", "dt", "dd", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption", "colgroup", "col", "pre", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "figure", "figcaption", "details", "summary", "form", "fieldset", "legend", "address", "menu", "dir", "dialog", "hgroup", "search", "option", "optgroup"];
      const value9 = Reflect.construct(global_Set3, [value8]);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[2] = value10;
      const global_Set4 = H.globalValue("Set");
      const value11 = ["a", "abbr", "b", "bdi", "bdo", "big", "br", "cite", "code", "data", "del", "dfn", "em", "font", "i", "img", "ins", "kbd", "mark", "q", "rp", "rt", "ruby", "s", "samp", "small", "span", "strike", "strong", "sub", "sup", "time", "tt", "u", "var", "wbr"];
      const value12 = Reflect.construct(global_Set4, [value11]);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[3] = value13;
      const global_Set5 = H.globalValue("Set");
      const value14 = ["html", "body", "div", "section", "article", "main", "header", "footer", "aside", "nav", "center", "address", "form", "fieldset", "legend", "details", "summary", "figure", "figcaption", "dl", "dt", "dd", "dialog", "hgroup", "search", "menu", "dir", "li", "option", "optgroup"];
      const value15 = Reflect.construct(global_Set5, [value14]);
      const value16 = H.isObject(value15) ? value15 : void 0;
      scope[4] = value16;
      const global_Set6 = H.globalValue("Set");
      const value17 = ["transparent", "aliceblue", "antiquewhite", "aqua", "aquamarine", "azure", "beige", "bisque", "black", "blanchedalmond", "blue", "blueviolet", "brown", "burlywood", "cadetblue", "chartreuse", "chocolate", "coral", "cornflowerblue", "cornsilk", "crimson", "cyan", "darkblue", "darkcyan", "darkgoldenrod", "darkgray", "darkgreen", "darkgrey", "darkkhaki", "darkmagenta", "darkolivegreen", "darkorange", "darkorchid", "darkred", "darksalmon", "darkseagreen", "darkslateblue", "darkslategray", "darkslategrey", "darkturquoise", "darkviolet", "deeppink", "deepskyblue", "dimgray", "dimgrey", "dodgerblue", "firebrick", "floralwhite", "forestgreen", "fuchsia", "gainsboro", "ghostwhite", "gold", "goldenrod", "gray", "green", "greenyellow", "grey", "honeydew", "hotpink", "indianred", "indigo", "ivory", "khaki", "lavender", "lavenderblush", "lawngreen", "lemonchiffon", "lightblue", "lightcoral", "lightcyan", "lightgoldenrodyellow", "lightgray", "lightgreen", "lightgrey", "lightpink", "lightsalmon", "lightseagreen", "lightskyblue", "lightslategray", "lightslategrey", "lightsteelblue", "lightyellow", "lime", "limegreen", "linen", "magenta", "maroon", "mediumaquamarine", "mediumblue", "mediumorchid", "mediumpurple", "mediumseagreen", "mediumslateblue", "mediumspringgreen", "mediumturquoise", "mediumvioletred", "midnightblue", "mintcream", "mistyrose", "moccasin", "navajowhite", "navy", "oldlace", "olive", "olivedrab", "orange", "orangered", "orchid", "palegoldenrod", "palegreen", "paleturquoise", "palevioletred", "papayawhip", "peachpuff", "peru", "pink", "plum", "powderblue", "purple", "rebeccapurple", "red", "rosybrown", "royalblue", "saddlebrown", "salmon", "sandybrown", "seagreen", "seashell", "sienna", "silver", "skyblue", "slateblue", "slategray", "slategrey", "snow", "springgreen", "steelblue", "tan", "teal", "thistle", "tomato", "turquoise", "violet", "wheat", "white", "whitesmoke", "yellow", "yellowgreen"];
      const value18 = Reflect.construct(global_Set6, [value17]);
      const value19 = H.isObject(value18) ? value18 : void 0;
      scope[5] = value19;
      const value20 = {amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " ", copy: "©", reg: "®", trade: "™", hellip: "…", mdash: "—", ndash: "–", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", laquo: "«", raquo: "»", middot: "·", bull: "•", deg: "°", plusmn: "±", times: "×", divide: "÷", sup2: "²", sup3: "³", frac12: "½", frac14: "¼", frac34: "¾", euro: "€", pound: "£", yen: "¥", cent: "¢", sect: "§", para: "¶", larr: "←", rarr: "→", uarr: "↑", darr: "↓", harr: "↔", lArr: "⇐", rArr: "⇒", emsp: " ", ensp: " ", thinsp: " ", zwj: "‍", zwnj: "‌", shy: "­"};
      scope[6] = value20;
      return void 0;
    }, env);
  }

  // F9638 · decodeHtmlEntitiesText
  function make9638(env) {
    return H.capture(function decodeHtmlEntitiesText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      if (r1) {
        r3 = r1.indexOf;
        r2 = "&";
        r2 = Reflect.apply(r3, r1, [r2]);
        r0 = 0;
        if (!(r2 < r0)) {
          r2 = env;
          r4 = r1.replace;
          r3 = make22085(r2);
          r2 = new RegExp("&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]+);", "g");
          r2 = Reflect.apply(r4, r1, [r2, r3]);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F9639 · parseHtmlTag
  function make9639(env) {
    return H.capture(function parseHtmlTag(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r12 = r13.trim;
            r14 = Reflect.apply(r12, r13, []);
            r12 = r14.length;
            r6 = 3;
            if (r12 < r6) { block = 1230; continue; }
            r13 = r14[0];
            r12 = "<";
            if (!(r13 === r12)) { block = 1230; continue; }
            r12 = r14.length;
            r5 = 1;
            r6 = r12 - r5;
            r13 = r14[r6];
            r12 = ">";
            if (!(r13 === r12)) { block = 1230; continue; }
            r12 = r14[1];
            r19 = "/";
            r8 = r12 === r19;
            r6 = r5;
            if (!r8) { block = 94; continue; }
            r6 = 2;
          case 94:
            r15 = new RegExp("[a-zA-Z]", "");
            r13 = r15.test;
            r12 = r14[r6];
            r11 = null;
            if (!(r12 == r11)) { block = 127; continue; }
            r12 = "";
          case 127:
            r12 = Reflect.apply(r13, r15, [r12]);
            if (r12) { block = 137; continue; }
            return r11;
          case 137:
            r1 = r6 + r5;
            r12 = r14.length;
            r7 = r1;
            if (!(r1 < r12)) { block = 243; continue; }
            r15 = new RegExp("[a-zA-Z0-9-]", "");
            r13 = r15.test;
            r12 = r14[r1];
            r12 = Reflect.apply(r13, r15, [r12]);
            r0 = r1;
            r7 = r0;
            if (!r12) { block = 243; continue; }
          case 190:
            r1 = r0 + r5;
            r12 = r14.length;
            r7 = r1;
            if (!(r1 < r12)) { block = 243; continue; }
            r15 = new RegExp("[a-zA-Z0-9-]", "");
            r13 = r15.test;
            r12 = r14[r1];
            r12 = Reflect.apply(r13, r15, [r12]);
            r0 = r1;
            r7 = r0;
            if (r12) { block = 190; continue; }
          case 243:
            r12 = r14.slice;
            r13 = Reflect.apply(r12, r14, [r6, r7]);
            r12 = r13.toLowerCase;
            r13 = Reflect.apply(r12, r13, []);
            r12 = r14.slice;
            r15 = r14.length;
            r6 = r15 - r5;
            r14 = Reflect.apply(r12, r14, [r7, r6]);
            if (r8) { block = 1189; continue; }
            r12 = r14.length;
            r7 = 0;
            if (!(r12 > r7)) { block = 337; continue; }
            r15 = new RegExp("^\\s", "");
            r12 = r15.test;
            r12 = Reflect.apply(r12, r15, [r14]);
            if (r12) { block = 337; continue; }
            r12 = r14[0];
            if (r12 === r19) { block = 337; continue; }
            return r11;
          case 337:
            r15 = {};
            r12 = r14.length;
            r10 = r7 < r12;
            r18 = "'";
            r17 = "\"";
            r16 = "";
            r12 = "=";
            r7 = 0;
            r8 = false;
            if (!r10) { block = 1165; continue; }
          case 378:
            r20 = r14.length;
            r1 = r7;
            r6 = r1;
            if (!(r1 < r20)) { block = 483; continue; }
            r22 = new RegExp("\\s", "");
            r21 = r22.test;
            r20 = r14[r1];
            r20 = Reflect.apply(r21, r22, [r20]);
            r0 = r1;
            r6 = r0;
            if (!r20) { block = 483; continue; }
          case 430:
            r1 = r0 + r5;
            r20 = r14.length;
            r6 = r1;
            if (!(r1 < r20)) { block = 483; continue; }
            r22 = new RegExp("\\s", "");
            r21 = r22.test;
            r20 = r14[r1];
            r20 = Reflect.apply(r21, r22, [r20]);
            r0 = r1;
            r6 = r0;
            if (r20) { block = 430; continue; }
          case 483:
            r20 = r14.length;
            r10 = r6 >= r20;
            r8 = false;
            if (r10) { block = 1165; continue; }
            r20 = r14[r6];
            if (r20 === r19) { block = 1120; continue; }
            r20 = r14.length;
            r2 = r6;
            if (!(r6 < r20)) { block = 613; continue; }
            r22 = new RegExp("[\\s=/>]", "");
            r21 = r22.test;
            r20 = r14[r6];
            r20 = Reflect.apply(r21, r22, [r20]);
            r0 = r6;
            r2 = r0;
            if (r20) { block = 613; continue; }
          case 560:
            r1 = r0 + r5;
            r20 = r14.length;
            r2 = r1;
            if (!(r1 < r20)) { block = 613; continue; }
            r22 = new RegExp("[\\s=/>]", "");
            r21 = r22.test;
            r20 = r14[r1];
            r20 = Reflect.apply(r21, r22, [r20]);
            r0 = r1;
            r2 = r0;
            if (!r20) { block = 560; continue; }
          case 613:
            if (r2 === r6) { block = 1118; continue; }
            r20 = r14.slice;
            r21 = Reflect.apply(r20, r14, [r6, r2]);
            r20 = r21.toLowerCase;
            r21 = Reflect.apply(r20, r21, []);
            r20 = r14.length;
            r1 = r2;
            if (!(r2 < r20)) { block = 742; continue; }
            r23 = new RegExp("\\s", "");
            r22 = r23.test;
            r20 = r14[r2];
            r20 = Reflect.apply(r22, r23, [r20]);
            r0 = r2;
            r1 = r0;
            if (!r20) { block = 742; continue; }
          case 689:
            r2 = r0 + r5;
            r20 = r14.length;
            r1 = r2;
            if (!(r2 < r20)) { block = 742; continue; }
            r23 = new RegExp("\\s", "");
            r22 = r23.test;
            r20 = r14[r2];
            r20 = Reflect.apply(r22, r23, [r20]);
            r0 = r2;
            r1 = r0;
            if (r20) { block = 689; continue; }
          case 742:
            r22 = r14[r1];
            r20 = r16;
            r0 = r1;
            if (!(r22 === r12)) { block = 1090; continue; }
            r3 = r1 + r5;
            r22 = r14.length;
            r1 = r3;
            if (!(r3 < r22)) { block = 865; continue; }
            r24 = new RegExp("\\s", "");
            r23 = r24.test;
            r22 = r14[r3];
            r22 = Reflect.apply(r23, r24, [r22]);
            r2 = r3;
            r1 = r2;
            if (!r22) { block = 865; continue; }
          case 812:
            r3 = r2 + r5;
            r22 = r14.length;
            r1 = r3;
            if (!(r3 < r22)) { block = 865; continue; }
            r24 = new RegExp("\\s", "");
            r23 = r24.test;
            r22 = r14[r3];
            r22 = Reflect.apply(r23, r24, [r22]);
            r2 = r3;
            r1 = r2;
            if (r22) { block = 812; continue; }
          case 865:
            r22 = r14[r1];
            if (r22 === r17) { block = 1002; continue; }
            r22 = r14[r1];
            if (r22 === r18) { block = 1002; continue; }
            r22 = r14.length;
            r2 = r1;
            if (!(r1 < r22)) { block = 986; continue; }
            r24 = new RegExp("\\s", "");
            r23 = r24.test;
            r22 = r14[r1];
            r22 = Reflect.apply(r23, r24, [r22]);
            r3 = r1;
            r2 = r3;
            if (r22) { block = 986; continue; }
          case 933:
            r4 = r3 + r5;
            r22 = r14.length;
            r2 = r4;
            if (!(r4 < r22)) { block = 986; continue; }
            r24 = new RegExp("\\s", "");
            r23 = r24.test;
            r22 = r14[r4];
            r22 = Reflect.apply(r23, r24, [r22]);
            r3 = r4;
            r2 = r3;
            if (!r22) { block = 933; continue; }
          case 986:
            r22 = r14.slice;
            r20 = Reflect.apply(r22, r14, [r1, r2]);
            r0 = r2;
            block = 1090; continue;
          case 1002:
            r23 = r14[r1];
            r2 = r1 + r5;
            r22 = r14.length;
            r1 = r2;
            if (!(r2 < r22)) { block = 1066; continue; }
            r22 = r14[r2];
            r3 = r2;
            r1 = r3;
            if (r22 === r23) { block = 1066; continue; }
          case 1036:
            r4 = r3 + r5;
            r22 = r14.length;
            r1 = r4;
            if (!(r4 < r22)) { block = 1066; continue; }
            r22 = r14[r4];
            r3 = r4;
            r1 = r3;
            if (!(r22 === r23)) { block = 1036; continue; }
          case 1066:
            r22 = r14.length;
            if (r1 >= r22) { block = 1116; continue; }
            r22 = r14.slice;
            r20 = Reflect.apply(r22, r14, [r2, r1]);
            r0 = r1 + r5;
          case 1090:
            r15[r21] = r20;
            r20 = r14.length;
            r10 = r0 < r20;
            r7 = r0;
            r8 = false;
            if (r10) { block = 378; continue; }
            block = 1165; continue;
          case 1116:
            return r11;
          case 1118:
            return r11;
          case 1120:
            r17 = new RegExp("^\\s*$", "");
            r16 = r17.test;
            r12 = r14.slice;
            r6 = r6 + r5;
            r12 = Reflect.apply(r12, r14, [r6]);
            r12 = Reflect.apply(r16, r17, [r12]);
            r8 = true;
            if (r12) { block = 1165; continue; }
            return r11;
          case 1165:
            r12 = {name: null, closing: false, selfClosing: null, attrs: null};
            r12.name = r13;
            r12.selfClosing = r8;
            r12.attrs = r15;
            return r12;
          case 1189:
            r12 = r14.trim;
            r14 = Reflect.apply(r12, r14, []);
            r12 = "";
            if (!(r14 === r12)) { block = 1228; continue; }
            r12 = {name: null, closing: true, selfClosing: false, attrs: null};
            r12.name = r13;
            r13 = {};
            r12.attrs = r13;
            return r12;
          case 1228:
            return r11;
          case 1230:
            r11 = null;
            return r11;
        }
      }
    }, env);
  }

  // F9640 · isHtmlVoidTag
  function make9640(env) {
    return H.capture(function isHtmlVoidTag(arg1) {
      const value = env[0];
      const get_has = value.has;
      const get_toLowerCase = arg1.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, arg1, []);
      return Reflect.apply(get_has, value, [value2]);
    }, env);
  }

  // F9641 · isHtmlDropTag
  function make9641(env) {
    return H.capture(function isHtmlDropTag(arg1) {
      const value = env[1];
      const get_has = value.has;
      const get_toLowerCase = arg1.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, arg1, []);
      return Reflect.apply(get_has, value, [value2]);
    }, env);
  }

  // F9642 · isHtmlBlockTag
  function make9642(env) {
    return H.capture(function isHtmlBlockTag(arg1) {
      const value = env[2];
      const get_has = value.has;
      const get_toLowerCase = arg1.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, arg1, []);
      return Reflect.apply(get_has, value, [value2]);
    }, env);
  }

  // F9643 · isHtmlTagKnown
  function make9643(env) {
    return H.capture(function isHtmlTagKnown(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = arg1;
      r0 = r2.toLowerCase;
      r3 = Reflect.apply(r0, r2, []);
      r2 = r1[0];
      r0 = r2.has;
      r0 = Reflect.apply(r0, r2, [r3]);
      if (!(r0)) {
        r4 = r1[1];
        r2 = r4.has;
        r0 = Reflect.apply(r2, r4, [r3]);
      }
      if (!(r0)) {
        r4 = r1[2];
        r2 = r4.has;
        r0 = Reflect.apply(r2, r4, [r3]);
      }
      if (!(r0)) {
        r2 = r1[3];
        r1 = r2.has;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F9644 · isHtmlInlineTag
  function make9644(env) {
    return H.capture(function isHtmlInlineTag(arg1) {
      const value = env[3];
      const get_has = value.has;
      const get_toLowerCase = arg1.toLowerCase;
      const value2 = Reflect.apply(get_toLowerCase, arg1, []);
      return Reflect.apply(get_has, value, [value2]);
    }, env);
  }

  // F9645 · readTagAt
  function make9645(env) {
    return H.capture(function readTagAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = arg2;
            r3 = r7[r6];
            r13 = "<";
            if (!(r3 === r13)) { block = 424; continue; }
            r0 = 1;
            r5 = r6 + r0;
            r8 = r7[r5];
            r4 = "/";
            r3 = r5;
            if (!(r8 === r4)) { block = 49; continue; }
            r3 = r5 + r0;
          case 49:
            r9 = new RegExp("[a-zA-Z]", "");
            r8 = r9.test;
            r5 = r7[r3];
            r2 = null;
            if (!(r5 == r2)) { block = 82; continue; }
            r5 = "";
          case 82:
            r5 = Reflect.apply(r8, r9, [r5]);
            if (r5) { block = 92; continue; }
            return r2;
          case 92:
            r9 = r3 + r0;
            r5 = r7.length;
            r3 = r9;
            if (!(r9 < r5)) { block = 198; continue; }
            r10 = new RegExp("[a-zA-Z0-9-]", "");
            r8 = r10.test;
            r5 = r7[r9];
            r5 = Reflect.apply(r8, r10, [r5]);
            r8 = r9;
            r3 = r8;
            if (!r5) { block = 198; continue; }
          case 145:
            r9 = r8 + r0;
            r5 = r7.length;
            r3 = r9;
            if (!(r9 < r5)) { block = 198; continue; }
            r11 = new RegExp("[a-zA-Z0-9-]", "");
            r10 = r11.test;
            r5 = r7[r9];
            r5 = Reflect.apply(r10, r11, [r5]);
            r8 = r9;
            r3 = r8;
            if (r5) { block = 145; continue; }
          case 198:
            r8 = r7[r3];
            r12 = ">";
            if (r8 === r12) { block = 251; continue; }
            if (r8 === r4) { block = 251; continue; }
            r1 = void 0;
            if (r8 === r1) { block = 249; continue; }
            r5 = new RegExp("\\s", "");
            r4 = r5.test;
            r4 = Reflect.apply(r4, r5, [r8]);
            if (r4) { block = 251; continue; }
          case 249:
            return r2;
          case 251:
            r4 = r7.length;
            r1 = r3 < r4;
            r11 = "";
            r10 = "'";
            r9 = "\"";
            r8 = r3;
            r5 = r11;
            r4 = r8;
            if (!r1) { block = 360; continue; }
          case 288:
            r14 = r7[r8];
            r3 = r8;
            r16 = r5;
            if (r16) { block = 331; continue; }
            r15 = r14;
            if (r14 === r9) { block = 341; continue; }
            r15 = r14;
            if (r15 === r10) { block = 341; continue; }
            r4 = r3;
            if (r14 === r12) { block = 360; continue; }
            r15 = r16;
            if (!(r14 === r13)) { block = 341; continue; }
            return r2;
          case 331:
            r15 = r16;
            if (!(r14 === r15)) { block = 341; continue; }
            r15 = r11;
          case 341:
            r8 = r3 + r0;
            r3 = r7.length;
            r5 = r15;
            r4 = r8;
            if (r4 < r3) { block = 288; continue; }
          case 360:
            r3 = r7.length;
            if (r4 >= r3) { block = 422; continue; }
            r3 = env;
            r5 = r4 + r0;
            r4 = r3[8];
            r3 = r7.slice;
            r3 = Reflect.apply(r3, r7, [r6, r5]);
            r1 = void 0;
            r6 = Reflect.apply(r4, r1, [r3]);
            r3 = null;
            if (!r6) { block = 420; continue; }
            r4 = {tag: null, end: null};
            r4.tag = r6;
            r4.end = r5;
            r3 = r4;
          case 420:
            return r3;
          case 422:
            return r2;
          case 424:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F9646 · looksLikeIncompleteTag
  function make9646(env) {
    return H.capture(function looksLikeIncompleteTag(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r2 = arg2;
            r3 = r10[r2];
            r9 = "<";
            if (!(r3 === r9)) { block = 350; continue; }
            r0 = 1;
            r3 = r2 + r0;
            r5 = r10[r3];
            r4 = "/";
            r2 = r3;
            if (!(r5 === r4)) { block = 49; continue; }
            r2 = r3 + r0;
          case 49:
            r5 = new RegExp("[a-zA-Z]", "");
            r4 = r5.test;
            r3 = r10[r2];
            r1 = null;
            if (!(r3 == r1)) { block = 82; continue; }
            r3 = "";
          case 82:
            r3 = Reflect.apply(r4, r5, [r3]);
            if (r3) { block = 94; continue; }
            r1 = false;
            return r1;
          case 94:
            r4 = r2 + r0;
            r2 = r10.length;
            r8 = r4;
            if (!(r4 < r2)) { block = 200; continue; }
            r5 = new RegExp("[a-zA-Z0-9-]", "");
            r3 = r5.test;
            r2 = r10[r4];
            r2 = Reflect.apply(r3, r5, [r2]);
            r3 = r4;
            r8 = r3;
            if (!r2) { block = 200; continue; }
          case 147:
            r4 = r3 + r0;
            r2 = r10.length;
            r8 = r4;
            if (!(r4 < r2)) { block = 200; continue; }
            r6 = new RegExp("[a-zA-Z0-9-]", "");
            r5 = r6.test;
            r2 = r10[r4];
            r2 = Reflect.apply(r5, r6, [r2]);
            r3 = r4;
            r8 = r3;
            if (r2) { block = 147; continue; }
          case 200:
            r4 = r10[r8];
            r1 = void 0;
            if (r4 === r1) { block = 241; continue; }
            r3 = new RegExp("[\\s/>]", "");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r4]);
            if (r2) { block = 241; continue; }
            r1 = false;
            return r1;
          case 241:
            r2 = r10.length;
            r1 = r8 < r2;
            r7 = "";
            r6 = ">";
            r5 = "'";
            r4 = "\"";
            r3 = r7;
            if (!r1) { block = 346; continue; }
          case 278:
            r11 = r10[r8];
            r2 = r8;
            r13 = r3;
            if (r13) { block = 320; continue; }
            r12 = r11;
            if (r11 === r4) { block = 330; continue; }
            r12 = r11;
            if (r12 === r5) { block = 330; continue; }
            if (r11 === r6) { block = 316; continue; }
            r12 = r13;
            if (!(r11 === r9)) { block = 330; continue; }
          case 316:
            r1 = false;
            return r1;
          case 320:
            r12 = r13;
            if (!(r11 === r12)) { block = 330; continue; }
            r12 = r7;
          case 330:
            r8 = r2 + r0;
            r2 = r10.length;
            r3 = r12;
            if (r8 < r2) { block = 278; continue; }
          case 346:
            r1 = true;
            return r1;
          case 350:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F9647 · stripCode
  function make9647(env) {
    return H.capture(function stripCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              r4 = void 0;
              r10 = void 0;
              r9 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = r2.split;
              r0 = new RegExp("\\r?\\n", "");
              r11 = Reflect.apply(r1, r2, [r0]);
              r3 = [];
              r0 = "";
              r10 = r0;
              r8 = 0;
              r9 = 0;
              r1 = r11;
              r2 = H.begin(r1);
            case 60:
              handler = -1;
              r11 = r1;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r4) { block = 243; continue; }
              handler = 236;
              r7 = r11;
              r11 = r10;
              if (r11) { block = 156; continue; }
              r13 = new RegExp("^\\s{0,3}(`{3,}|~{3,})", "");
              r12 = r13.exec;
              r11 = r7;
              r11 = Reflect.apply(r12, r13, [r11]);
              r5 = r11;
              if (r11) { block = 134; continue; }
              r12 = r3.push;
              r11 = r7;
              r11 = Reflect.apply(r12, r3, [r11]);
              block = 60; continue;
            case 134:
              handler = 236;
              r11 = r5;
              r12 = r11[1];
              r10 = r12[0];
              r11 = r11[1];
              r9 = r11.length;
              block = 60; continue;
            case 156:
              handler = 236;
              r13 = new RegExp("^\\s*(`{3,}|~{3,})\\s*$", "");
              r12 = r13.exec;
              r11 = r7;
              r11 = Reflect.apply(r12, r13, [r11]);
              r6 = r11;
              if (!r11) { block = 231; continue; }
              r11 = r6;
              r11 = r11[1];
              r12 = r11[0];
              r11 = r10;
              if (!(r12 === r11)) { block = 231; continue; }
              r11 = r6;
              r11 = r11[1];
              r12 = r11.length;
              r11 = r9;
              if (!(r12 >= r11)) { block = 231; continue; }
              r10 = r0;
              r9 = 0;
            case 231:
              handler = 236;
              block = 60; continue;
            case 236:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 243:
              handler = -1;
              r2 = r3.join;
              r1 = "\n";
              r7 = Reflect.apply(r2, r3, [r1]);
              r1 = r7.length;
              r1 = r8 < r1;
              r6 = 1;
              r5 = " ";
              r4 = "`";
              r3 = 0;
              r2 = r0;
              r0 = r2;
              if (!r1) { block = 489; continue; }
            case 293:
              handler = -1;
              r1 = r7[r3];
              r11 = r3;
              r12 = r2;
              if (!(r1 === r4)) { block = 456; continue; }
              r1 = r11 + r8;
              r1 = r7[r1];
              r10 = 0;
              r9 = 0;
              if (!(r1 === r4)) { block = 348; continue; }
            case 326:
              handler = -1;
              r13 = r10 + r6;
              r1 = r11 + r13;
              r1 = r7[r1];
              r10 = r13;
              r9 = r10;
              if (r1 === r4) { block = 326; continue; }
            case 348:
              handler = -1;
              r1 = r4.repeat;
              r14 = Reflect.apply(r1, r4, [r9]);
              r1 = r7.indexOf;
              r13 = r11 + r9;
              r10 = Reflect.apply(r1, r7, [r14, r13]);
              r1 = r10;
              if (!(r1 >= r8)) { block = 433; continue; }
            case 381:
              handler = -1;
              r15 = r10 - r6;
              r16 = r7[r15];
              r15 = r10;
              if (r16 === r4) { block = 411; continue; }
              r16 = r15 + r9;
              r16 = r7[r16];
              r1 = r15;
              if (!(r16 === r4)) { block = 433; continue; }
            case 411:
              handler = -1;
              r16 = r7.indexOf;
              r15 = r15 + r6;
              r10 = Reflect.apply(r16, r7, [r14, r15]);
              r1 = r10;
              if (r1 >= r8) { block = 381; continue; }
            case 433:
              handler = -1;
              if (r1 < r8) { block = 447; continue; }
              r10 = r12 + r5;
              r9 = r1 + r9;
              block = 468; continue;
            case 447:
              handler = -1;
              r10 = r12 + r5;
              r9 = r13;
              block = 468; continue;
            case 456:
              handler = -1;
              r1 = r7[r11];
              r10 = r12 + r1;
              r9 = r11 + r6;
            case 468:
              handler = -1;
              r1 = r7.length;
              r3 = r9;
              r2 = r10;
              r0 = r2;
              if (r3 < r1) { block = 293; continue; }
            case 489:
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

  // F9648 · containsHtml
  function make9648(env) {
    return H.capture(function containsHtml(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r12 = r13.includes;
            r19 = "<";
            r12 = Reflect.apply(r12, r13, [r19]);
            if (r12) { block = 26; continue; }
            r8 = false;
            return r8;
          case 26:
            r18 = env;
            r12 = r18[14];
            r9 = void 0;
            r17 = Reflect.apply(r12, r9, [r13]);
            r12 = r17.length;
            r5 = 0;
            r11 = r5 < r12;
            r3 = 1;
            r6 = 12;
            r16 = "<!--";
            r10 = true;
            r7 = 2;
            r8 = false;
            r15 = "\\";
            r14 = "/";
            r13 = 0;
            if (!r11) { block = 452; continue; }
          case 88:
            r12 = r17.indexOf;
            r12 = Reflect.apply(r12, r17, [r19, r13]);
            if (r12 < r5) { block = 454; continue; }
            r20 = r12 + r3;
            r21 = r17[r20];
            r20 = false;
            if (r21 === r14) { block = 256; continue; }
            r0 = r12 - r3;
            r0 = r0 - r5;
            r4 = 0;
            if (!(r5 <= r0)) { block = 198; continue; }
            r0 = r12 - r3;
            r0 = r0 - r5;
            r21 = r17[r0];
            r0 = 0;
            r4 = 0;
            if (!(r21 === r15)) { block = 198; continue; }
          case 157:
            r2 = r0 + r3;
            r1 = r12 - r3;
            r1 = r1 - r2;
            r4 = r2;
            if (!(r5 <= r1)) { block = 198; continue; }
            r1 = r12 - r3;
            r1 = r1 - r2;
            r21 = r17[r1];
            r0 = r2;
            r4 = r0;
            if (r21 === r15) { block = 157; continue; }
          case 198:
            r20 = false;
            if (r4 === r5) { block = 256; continue; }
            r0 = r4 % r7;
            r20 = false;
            if (r0 === r5) { block = 256; continue; }
            r0 = r12 - r3;
            r0 = r0 - r4;
            r20 = true;
            if (r0 < r5) { block = 256; continue; }
            r23 = new RegExp("[\\s>（(【\\[「『\"'“”‘’]", "");
            r22 = r23.test;
            r21 = r17[r0];
            r20 = Reflect.apply(r22, r23, [r21]);
          case 256:
            if (r20) { block = 433; continue; }
            r20 = r17.startsWith;
            r20 = Reflect.apply(r20, r17, [r16, r12]);
            if (r20) { block = 431; continue; }
            r22 = new RegExp("^<!doctype\\b", "i");
            r21 = r22.test;
            r23 = r17.slice;
            r20 = r12 + r6;
            r20 = Reflect.apply(r23, r17, [r12, r20]);
            r20 = Reflect.apply(r21, r22, [r20]);
            if (r20) { block = 429; continue; }
            r20 = r18[12];
            r20 = Reflect.apply(r20, r9, [r17, r12]);
            if (!r20) { block = 421; continue; }
            r20 = r20.tag;
            r21 = r20.name;
            r20 = r21.toLowerCase;
            r23 = Reflect.apply(r20, r21, []);
            r21 = r18[0];
            r20 = r21.has;
            r20 = Reflect.apply(r20, r21, [r23]);
            if (r20) { block = 384; continue; }
            r22 = r18[1];
            r21 = r22.has;
            r20 = Reflect.apply(r21, r22, [r23]);
          case 384:
            if (r20) { block = 401; continue; }
            r22 = r18[2];
            r21 = r22.has;
            r20 = Reflect.apply(r21, r22, [r23]);
          case 401:
            if (r20) { block = 418; continue; }
            r22 = r18[3];
            r21 = r22.has;
            r20 = Reflect.apply(r21, r22, [r23]);
          case 418:
            if (r20) { block = 427; continue; }
          case 421:
            r20 = r12 + r3;
            block = 437; continue;
          case 427:
            return r10;
          case 429:
            return r10;
          case 431:
            return r10;
          case 433:
            r20 = r12 + r3;
          case 437:
            r12 = r17.length;
            r13 = r20;
            if (r13 < r12) { block = 88; continue; }
          case 452:
            return r8;
          case 454:
            return r8;
        }
      }
    }, env);
  }

  // F9649 · autoCloseStack
  function make9649(env) {
    return H.capture(function autoCloseStack(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = env;
            r17 = arg1;
            r16 = arg2;
            r4 = r17.length;
            r2 = 0;
            r15 = "tfoot";
            r14 = "tbody";
            r13 = "thead";
            r12 = "tr";
            r11 = "th";
            r10 = "td";
            r9 = "option";
            r8 = "dd";
            r7 = "dt";
            r6 = "li";
            r1 = 1;
            r5 = "p";
            if (!(r4 > r2)) { block = 333; continue; }
          case 84:
            r4 = r17.length;
            r0 = r4 - r1;
            r4 = r17[r0];
            if (!(r4 === r5)) { block = 130; continue; }
            r21 = r18[2];
            r20 = r21.has;
            r19 = r16.toLowerCase;
            r19 = Reflect.apply(r19, r16, []);
            r19 = Reflect.apply(r20, r21, [r19]);
            if (r19) { block = 311; continue; }
          case 130:
            if (!(r16 === r6)) { block = 141; continue; }
            if (r4 === r6) { block = 299; continue; }
          case 141:
            if (r16 === r7) { block = 149; continue; }
            if (!(r16 === r8)) { block = 163; continue; }
          case 149:
            if (r4 === r7) { block = 287; continue; }
            if (r4 === r8) { block = 287; continue; }
          case 163:
            if (!(r16 === r12)) { block = 179; continue; }
            if (r4 === r10) { block = 275; continue; }
            if (r4 === r11) { block = 275; continue; }
            if (r4 === r12) { block = 275; continue; }
          case 179:
            if (r16 === r10) { block = 187; continue; }
            if (!(r16 === r11)) { block = 195; continue; }
          case 187:
            if (r4 === r10) { block = 263; continue; }
            if (r4 === r11) { block = 263; continue; }
          case 195:
            if (!(r16 === r9)) { block = 203; continue; }
            if (r4 === r9) { block = 251; continue; }
          case 203:
            if (r16 === r13) { block = 215; continue; }
            if (r16 === r14) { block = 215; continue; }
            if (!(r16 === r15)) { block = 333; continue; }
          case 215:
            if (r4 === r10) { block = 239; continue; }
            if (r4 === r11) { block = 239; continue; }
            if (r4 === r12) { block = 239; continue; }
            if (r4 === r13) { block = 239; continue; }
            if (r4 === r14) { block = 239; continue; }
            if (!(r4 === r15)) { block = 333; continue; }
          case 239:
            r4 = r17.pop;
            r4 = Reflect.apply(r4, r17, []);
            block = 321; continue;
          case 251:
            r4 = r17.pop;
            r4 = Reflect.apply(r4, r17, []);
            block = 321; continue;
          case 263:
            r4 = r17.pop;
            r4 = Reflect.apply(r4, r17, []);
            block = 321; continue;
          case 275:
            r4 = r17.pop;
            r4 = Reflect.apply(r4, r17, []);
            block = 321; continue;
          case 287:
            r4 = r17.pop;
            r4 = Reflect.apply(r4, r17, []);
            block = 321; continue;
          case 299:
            r4 = r17.pop;
            r4 = Reflect.apply(r4, r17, []);
            block = 321; continue;
          case 311:
            r4 = r17.pop;
            r4 = Reflect.apply(r4, r17, []);
          case 321:
            r4 = r17.length;
            if (r4 > r2) { block = 84; continue; }
          case 333:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F9650 · hasUnclosedHtmlBlock
  function make9650(env) {
    return H.capture(function hasUnclosedHtmlBlock(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = arg1;
            r15 = r16.includes;
            r27 = "<";
            r15 = Reflect.apply(r15, r16, [r27]);
            if (r15) { block = 26; continue; }
            r11 = false;
            return r11;
          case 26:
            r26 = env;
            r15 = r26[14];
            r10 = void 0;
            r25 = Reflect.apply(r15, r10, [r16]);
            r15 = [];
            r16 = r25.length;
            r5 = 0;
            r12 = r5 < r16;
            r4 = 1;
            r7 = 3;
            r8 = 4;
            r24 = "-->";
            r6 = 2;
            r23 = ">";
            r13 = null;
            r22 = "";
            r21 = "/";
            r9 = 64;
            r20 = "<!";
            r19 = "<!--";
            r14 = true;
            r11 = false;
            r18 = "\\";
            r17 = 0;
            if (!r12) { block = 1069; continue; }
          case 122:
            r28 = r25[r17];
            r16 = r17;
            if (!(r28 === r27)) { block = 292; continue; }
            r28 = r16 + r4;
            r29 = r25[r28];
            r28 = false;
            if (r29 === r21) { block = 286; continue; }
            r0 = r16 - r4;
            r0 = r0 - r5;
            r3 = 0;
            if (!(r5 <= r0)) { block = 228; continue; }
            r0 = r16 - r4;
            r0 = r0 - r5;
            r29 = r25[r0];
            r0 = 0;
            r3 = 0;
            if (!(r29 === r18)) { block = 228; continue; }
          case 187:
            r2 = r0 + r4;
            r1 = r16 - r4;
            r1 = r1 - r2;
            r3 = r2;
            if (!(r5 <= r1)) { block = 228; continue; }
            r1 = r16 - r4;
            r1 = r1 - r2;
            r29 = r25[r1];
            r0 = r2;
            r3 = r0;
            if (r29 === r18) { block = 187; continue; }
          case 228:
            r28 = false;
            if (r3 === r5) { block = 286; continue; }
            r0 = r3 % r6;
            r28 = false;
            if (r0 === r5) { block = 286; continue; }
            r0 = r16 - r4;
            r0 = r0 - r3;
            r28 = true;
            if (r0 < r5) { block = 286; continue; }
            r31 = new RegExp("[\\s>（(【\\[「『\"'“”‘’]", "");
            r30 = r31.test;
            r29 = r25[r0];
            r28 = Reflect.apply(r30, r31, [r29]);
          case 286:
            if (r28) { block = 1050; continue; }
          case 292:
            r28 = r25.startsWith;
            r28 = Reflect.apply(r28, r25, [r19, r16]);
            if (r28) { block = 1023; continue; }
            r28 = r25.startsWith;
            r28 = Reflect.apply(r28, r25, [r20, r16]);
            if (r28) { block = 996; continue; }
            r28 = r25[r16];
            if (r28 === r27) { block = 343; continue; }
            r28 = r16 + r4;
            block = 1054; continue;
          case 343:
            r29 = r26[12];
            r29 = Reflect.apply(r29, r10, [r25, r16]);
            if (r29) { block = 691; continue; }
            r30 = r26[13];
            r12 = Reflect.apply(r30, r10, [r25, r16]);
            if (!r12) { block = 680; continue; }
            r31 = r25.slice;
            r30 = r16 + r9;
            r33 = Reflect.apply(r31, r25, [r16, r30]);
            r30 = r33[0];
            r0 = 0;
            if (!(r30 === r27)) { block = 403; continue; }
            r0 = r4;
          case 403:
            r30 = r33[r0];
            r3 = r0;
            if (!(r30 === r21)) { block = 418; continue; }
            r3 = r0 + r4;
          case 418:
            r32 = new RegExp("[a-zA-Z]", "");
            r31 = r32.test;
            r30 = r33[r3];
            if (!(r30 == r13)) { block = 448; continue; }
            r30 = r22;
          case 448:
            r31 = Reflect.apply(r31, r32, [r30]);
            r30 = null;
            if (!r31) { block = 595; continue; }
            r1 = r3 + r4;
            r31 = r33.length;
            r0 = r1;
            if (!(r1 < r31)) { block = 567; continue; }
            r34 = new RegExp("[a-zA-Z0-9-]", "");
            r32 = r34.test;
            r31 = r33[r1];
            r31 = Reflect.apply(r32, r34, [r31]);
            r2 = r1;
            r0 = r2;
            if (!r31) { block = 567; continue; }
          case 514:
            r1 = r2 + r4;
            r31 = r33.length;
            r0 = r1;
            if (!(r1 < r31)) { block = 567; continue; }
            r34 = new RegExp("[a-zA-Z0-9-]", "");
            r32 = r34.test;
            r31 = r33[r1];
            r31 = Reflect.apply(r32, r34, [r31]);
            r2 = r1;
            r0 = r2;
            if (r31) { block = 514; continue; }
          case 567:
            r31 = {name: null, after: null};
            r32 = r33.slice;
            r32 = Reflect.apply(r32, r33, [r3, r0]);
            r31.name = r32;
            r31.after = r0;
            r30 = r31;
          case 595:
            if (!r30) { block = 680; continue; }
            r31 = r30.name;
            r30 = r31.toLowerCase;
            r33 = Reflect.apply(r30, r31, []);
            r31 = r26[0];
            r30 = r31.has;
            r30 = Reflect.apply(r30, r31, [r33]);
            if (r30) { block = 643; continue; }
            r32 = r26[1];
            r31 = r32.has;
            r30 = Reflect.apply(r31, r32, [r33]);
          case 643:
            if (r30) { block = 660; continue; }
            r32 = r26[2];
            r31 = r32.has;
            r30 = Reflect.apply(r31, r32, [r33]);
          case 660:
            if (r30) { block = 677; continue; }
            r32 = r26[3];
            r31 = r32.has;
            r30 = Reflect.apply(r31, r32, [r33]);
          case 677:
            if (r30) { block = 689; continue; }
          case 680:
            r28 = r16 + r4;
            block = 1054; continue;
          case 689:
            return r14;
          case 691:
            r30 = r29.tag;
            r32 = r30.name;
            r31 = r32.toLowerCase;
            r35 = Reflect.apply(r31, r32, []);
            r33 = r26[0];
            r31 = r33.has;
            r31 = Reflect.apply(r31, r33, [r35]);
            if (r31) { block = 741; continue; }
            r34 = r26[1];
            r32 = r34.has;
            r31 = Reflect.apply(r32, r34, [r35]);
          case 741:
            if (r31) { block = 758; continue; }
            r34 = r26[2];
            r32 = r34.has;
            r31 = Reflect.apply(r32, r34, [r35]);
          case 758:
            if (r31) { block = 775; continue; }
            r34 = r26[3];
            r32 = r34.has;
            r31 = Reflect.apply(r32, r34, [r35]);
          case 775:
            if (r31) { block = 788; continue; }
            r28 = r29.end;
            block = 1054; continue;
          case 788:
            r31 = r30.closing;
            if (r31) { block = 944; continue; }
            r31 = r30.selfClosing;
            if (r31) { block = 876; continue; }
            r35 = r30.name;
            r34 = r26[1];
            r32 = r34.has;
            r31 = r35.toLowerCase;
            r31 = Reflect.apply(r31, r35, []);
            r31 = Reflect.apply(r32, r34, [r31]);
            if (!r31) { block = 876; continue; }
            r34 = r26[16];
            r32 = r29.end;
            r31 = r30.name;
            r31 = Reflect.apply(r34, r10, [r25, r32, r31]);
            if (r31) { block = 866; continue; }
            return r14;
          case 866:
            r28 = r31.end;
            block = 1054; continue;
          case 876:
            r31 = r30.selfClosing;
            if (r31) { block = 989; continue; }
            r34 = r30.name;
            r32 = r33.has;
            r31 = r34.toLowerCase;
            r31 = Reflect.apply(r31, r34, []);
            r31 = Reflect.apply(r32, r33, [r31]);
            if (r31) { block = 989; continue; }
            r32 = r26[15];
            r31 = r30.name;
            r12 = Reflect.apply(r32, r10, [r15, r31]);
            r32 = r15.push;
            r31 = r30.name;
            r31 = Reflect.apply(r32, r15, [r31]);
            block = 989; continue;
          case 944:
            r30 = r30.name;
            r31 = r15.length;
            r3 = r31 - r4;
            if (!(r5 <= r3)) { block = 989; continue; }
          case 962:
            r31 = r15[r3];
            r0 = r3;
            if (r31 === r30) { block = 983; continue; }
            r3 = r0 - r4;
            if (r5 <= r3) { block = 962; continue; }
            block = 989; continue;
          case 983:
            r15.length = r0;
          case 989:
            r28 = r29.end;
            block = 1054; continue;
          case 996:
            r30 = r25.indexOf;
            r29 = r16 + r6;
            r29 = Reflect.apply(r30, r25, [r23, r29]);
            if (r29 < r5) { block = 1021; continue; }
            r28 = r29 + r4;
            block = 1054; continue;
          case 1021:
            return r11;
          case 1023:
            r30 = r25.indexOf;
            r29 = r16 + r8;
            r29 = Reflect.apply(r30, r25, [r24, r29]);
            if (r29 < r5) { block = 1048; continue; }
            r28 = r29 + r7;
            block = 1054; continue;
          case 1048:
            return r14;
          case 1050:
            r28 = r16 + r4;
          case 1054:
            r16 = r25.length;
            r17 = r28;
            if (r17 < r16) { block = 122; continue; }
          case 1069:
            r15 = r15.length;
            r11 = r15 > r5;
            return r11;
        }
      }
    }, env);
  }

  // F9651 · findHtmlClose
  function make9651(env) {
    return H.capture(function findHtmlClose(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r18 = env;
            r17 = arg1;
            r16 = arg2;
            r12 = arg3;
            r11 = r12.toLowerCase;
            r15 = Reflect.apply(r11, r12, []);
            r11 = r17.length;
            r10 = r16 < r11;
            r4 = 1;
            r5 = 3;
            r6 = 4;
            r14 = "-->";
            r7 = 0;
            r9 = void 0;
            r13 = "<";
            r12 = "<!--";
            r3 = r4;
            if (!r10) { block = 390; continue; }
          case 70:
            r11 = r17.startsWith;
            r19 = Reflect.apply(r11, r17, [r12, r16]);
            r11 = r16;
            r2 = r3;
            if (r19) { block = 346; continue; }
            r19 = r17[r11];
            if (!(r19 === r13)) { block = 337; continue; }
            r19 = r18[12];
            r21 = Reflect.apply(r19, r9, [r17, r11]);
            if (r21) { block = 129; continue; }
            r19 = r11 + r4;
            r0 = r2;
            block = 372; continue;
          case 129:
            r20 = r21.tag;
            r22 = r20.name;
            if (r22 === r15) { block = 242; continue; }
            r22 = r20.closing;
            if (r22) { block = 229; continue; }
            r22 = r20.selfClosing;
            if (r22) { block = 229; continue; }
            r25 = r20.name;
            r24 = r18[1];
            r23 = r24.has;
            r22 = r25.toLowerCase;
            r22 = Reflect.apply(r22, r25, []);
            r22 = Reflect.apply(r23, r24, [r22]);
            if (!r22) { block = 229; continue; }
            r24 = r18[16];
            r23 = r21.end;
            r22 = r20.name;
            r22 = Reflect.apply(r24, r9, [r17, r23, r22]);
            if (!r22) { block = 229; continue; }
            r19 = r22.end;
            r0 = r2;
            block = 372; continue;
          case 229:
            r19 = r21.end;
            r0 = r2;
            block = 372; continue;
          case 242:
            r22 = r20.closing;
            if (r22) { block = 298; continue; }
            r20 = r20.selfClosing;
            r1 = r2;
            if (r20) { block = 306; continue; }
            r23 = r18[0];
            r22 = r23.has;
            r20 = r15.toLowerCase;
            r20 = Reflect.apply(r20, r15, []);
            r20 = Reflect.apply(r22, r23, [r20]);
            r1 = r2;
            if (r20) { block = 306; continue; }
            r1 = r2 + r4;
            block = 306; continue;
          case 298:
            r1 = r2 - r4;
            if (r1 === r7) { block = 316; continue; }
          case 306:
            r19 = r21.end;
            r0 = r1;
            block = 372; continue;
          case 316:
            r20 = {start: null, end: null};
            r20.start = r11;
            r21 = r21.end;
            r20.end = r21;
            return r20;
          case 337:
            r19 = r11 + r4;
            r0 = r2;
            block = 372; continue;
          case 346:
            r20 = r17.indexOf;
            r11 = r11 + r6;
            r11 = Reflect.apply(r20, r17, [r14, r11]);
            if (r11 < r7) { block = 394; continue; }
            r19 = r11 + r5;
            r0 = r2;
          case 372:
            r11 = r17.length;
            r16 = r19;
            r3 = r0;
            if (r16 < r11) { block = 70; continue; }
          case 390:
            r9 = null;
            return r9;
          case 394:
            r9 = null;
            return r9;
        }
      }
    }, env);
  }

  // F9652 · htmlBlockStart
  function make9652(env) {
    return H.capture(function htmlBlockStart(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = r7.trimStart;
            r9 = Reflect.apply(r6, r7, []);
            r7 = r9.startsWith;
            r6 = "<!--";
            r6 = Reflect.apply(r7, r9, [r6]);
            if (r6) { block = 506; continue; }
            r7 = new RegExp("^<!doctype\\b", "i");
            r6 = r7.test;
            r6 = Reflect.apply(r6, r7, [r9]);
            if (r6) { block = 502; continue; }
            r7 = r9.startsWith;
            r6 = "<![CDATA[";
            r6 = Reflect.apply(r7, r9, [r6]);
            if (r6) { block = 498; continue; }
            r7 = env;
            r6 = r7[12];
            r2 = 0;
            r5 = void 0;
            r6 = Reflect.apply(r6, r5, [r9, r2]);
            if (r6) { block = 437; continue; }
            r8 = r7[13];
            r5 = Reflect.apply(r8, r5, [r9, r2]);
            if (!r5) { block = 429; continue; }
            r8 = r9.slice;
            r4 = 64;
            r11 = Reflect.apply(r8, r9, [r2, r4]);
            r9 = r11[0];
            r8 = "<";
            r0 = 0;
            if (!(r9 === r8)) { block = 159; continue; }
            r0 = 1;
          case 159:
            r9 = r11[r0];
            r8 = "/";
            r4 = r0;
            if (!(r9 === r8)) { block = 181; continue; }
            r2 = 1;
            r4 = r0 + r2;
          case 181:
            r12 = new RegExp("[a-zA-Z]", "");
            r10 = r12.test;
            r9 = r11[r4];
            r8 = null;
            if (!(r9 == r8)) { block = 214; continue; }
            r9 = "";
          case 214:
            r9 = Reflect.apply(r10, r12, [r9]);
            r8 = null;
            if (!r9) { block = 364; continue; }
            r3 = 1;
            r1 = r4 + r3;
            r9 = r11.length;
            r2 = r1;
            if (!(r1 < r9)) { block = 336; continue; }
            r12 = new RegExp("[a-zA-Z0-9-]", "");
            r10 = r12.test;
            r9 = r11[r1];
            r9 = Reflect.apply(r10, r12, [r9]);
            r0 = r1;
            r2 = r0;
            if (!r9) { block = 336; continue; }
          case 283:
            r1 = r0 + r3;
            r9 = r11.length;
            r2 = r1;
            if (!(r1 < r9)) { block = 336; continue; }
            r12 = new RegExp("[a-zA-Z0-9-]", "");
            r10 = r12.test;
            r9 = r11[r1];
            r9 = Reflect.apply(r10, r12, [r9]);
            r0 = r1;
            r2 = r0;
            if (r9) { block = 283; continue; }
          case 336:
            r9 = {name: null, after: null};
            r10 = r11.slice;
            r10 = Reflect.apply(r10, r11, [r4, r2]);
            r9.name = r10;
            r9.after = r2;
            r8 = r9;
          case 364:
            if (!r8) { block = 429; continue; }
            r12 = r8.name;
            r11 = r7[2];
            r10 = r11.has;
            r9 = r12.toLowerCase;
            r9 = Reflect.apply(r9, r12, []);
            r9 = Reflect.apply(r10, r11, [r9]);
            if (r9) { block = 433; continue; }
            r11 = r8.name;
            r10 = r7[1];
            r9 = r10.has;
            r8 = r11.toLowerCase;
            r8 = Reflect.apply(r8, r11, []);
            r8 = Reflect.apply(r9, r10, [r8]);
            if (r8) { block = 433; continue; }
          case 429:
            r5 = false;
            return r5;
          case 433:
            r5 = true;
            return r5;
          case 437:
            r6 = r6.tag;
            r10 = r6.name;
            r9 = r7[2];
            r8 = r9.has;
            r6 = r10.toLowerCase;
            r6 = Reflect.apply(r6, r10, []);
            r6 = Reflect.apply(r8, r9, [r6]);
            if (r6) { block = 496; continue; }
            r9 = r7[1];
            r8 = r9.has;
            r7 = r10.toLowerCase;
            r7 = Reflect.apply(r7, r10, []);
            r6 = Reflect.apply(r8, r9, [r7]);
          case 496:
            return r6;
          case 498:
            r5 = true;
            return r5;
          case 502:
            r5 = true;
            return r5;
          case 506:
            r5 = true;
            return r5;
        }
      }
    }, env);
  }

  // F9653 · consumeHtmlBlock
  function make9653(env) {
    return H.capture(function consumeHtmlBlock(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r32 = env;
            r23 = arg1;
            r21 = arg2;
            r19 = r23.length;
            r4 = 1;
            r5 = 0;
            r22 = "\n";
            r7 = 3;
            r8 = 4;
            r31 = "-->";
            r6 = 2;
            r30 = ">";
            r13 = void 0;
            r18 = null;
            r29 = "";
            r28 = "/";
            r9 = 64;
            r27 = "<";
            r26 = "<!";
            r25 = "<!--";
            r24 = "\\";
            r20 = r21;
            if (!(r20 < r19)) { block = 1308; continue; }
          case 93:
            r33 = r23.slice;
            r19 = r20 + r4;
            r33 = Reflect.apply(r33, r23, [r21, r19]);
            r19 = r33.join;
            r35 = Reflect.apply(r19, r33, [r22]);
            r36 = [];
            r19 = r35.length;
            r10 = r5 < r19;
            r19 = r20;
            r37 = 0;
            r11 = false;
            r17 = false;
            if (!r10) { block = 1210; continue; }
          case 146:
            r33 = r35[r37];
            r34 = r37;
            r14 = r11;
            if (!(r33 === r27)) { block = 319; continue; }
            r33 = r34 + r4;
            r38 = r35[r33];
            r33 = false;
            if (r38 === r28) { block = 313; continue; }
            r0 = r34 - r4;
            r0 = r0 - r5;
            r3 = 0;
            if (!(r5 <= r0)) { block = 255; continue; }
            r0 = r34 - r4;
            r0 = r0 - r5;
            r38 = r35[r0];
            r0 = 0;
            r3 = 0;
            if (!(r38 === r24)) { block = 255; continue; }
          case 214:
            r2 = r0 + r4;
            r1 = r34 - r4;
            r1 = r1 - r2;
            r3 = r2;
            if (!(r5 <= r1)) { block = 255; continue; }
            r1 = r34 - r4;
            r1 = r1 - r2;
            r38 = r35[r1];
            r0 = r2;
            r3 = r0;
            if (r38 === r24) { block = 214; continue; }
          case 255:
            r33 = false;
            if (r3 === r5) { block = 313; continue; }
            r0 = r3 % r6;
            r33 = false;
            if (r0 === r5) { block = 313; continue; }
            r0 = r34 - r4;
            r0 = r0 - r3;
            r33 = true;
            if (r0 < r5) { block = 313; continue; }
            r40 = new RegExp("[\\s>（(【\\[「『\"'“”‘’]", "");
            r39 = r40.test;
            r38 = r35[r0];
            r33 = Reflect.apply(r39, r40, [r38]);
          case 313:
            if (r33) { block = 1182; continue; }
          case 319:
            r33 = r35.startsWith;
            r33 = Reflect.apply(r33, r35, [r25, r34]);
            if (r33) { block = 1132; continue; }
            r33 = r35.startsWith;
            r33 = Reflect.apply(r33, r35, [r26, r34]);
            if (r33) { block = 1082; continue; }
            r33 = r35[r34];
            if (r33 === r27) { block = 373; continue; }
            r38 = r34 + r4;
            r10 = r14;
            block = 1189; continue;
          case 373:
            r33 = r32[12];
            r39 = Reflect.apply(r33, r13, [r35, r34]);
            if (r39) { block = 745; continue; }
            r33 = r32[13];
            r16 = Reflect.apply(r33, r13, [r35, r34]);
            if (!r16) { block = 710; continue; }
            r40 = r35.slice;
            r33 = r34 + r9;
            r42 = Reflect.apply(r40, r35, [r34, r33]);
            r33 = r42[0];
            r0 = 0;
            if (!(r33 === r27)) { block = 433; continue; }
            r0 = r4;
          case 433:
            r33 = r42[r0];
            r3 = r0;
            if (!(r33 === r28)) { block = 448; continue; }
            r3 = r0 + r4;
          case 448:
            r41 = new RegExp("[a-zA-Z]", "");
            r40 = r41.test;
            r33 = r42[r3];
            if (!(r33 == r18)) { block = 478; continue; }
            r33 = r29;
          case 478:
            r40 = Reflect.apply(r40, r41, [r33]);
            r33 = null;
            if (!r40) { block = 625; continue; }
            r1 = r3 + r4;
            r40 = r42.length;
            r0 = r1;
            if (!(r1 < r40)) { block = 597; continue; }
            r43 = new RegExp("[a-zA-Z0-9-]", "");
            r41 = r43.test;
            r40 = r42[r1];
            r40 = Reflect.apply(r41, r43, [r40]);
            r2 = r1;
            r0 = r2;
            if (!r40) { block = 597; continue; }
          case 544:
            r1 = r2 + r4;
            r40 = r42.length;
            r0 = r1;
            if (!(r1 < r40)) { block = 597; continue; }
            r43 = new RegExp("[a-zA-Z0-9-]", "");
            r41 = r43.test;
            r40 = r42[r1];
            r40 = Reflect.apply(r41, r43, [r40]);
            r2 = r1;
            r0 = r2;
            if (r40) { block = 544; continue; }
          case 597:
            r40 = {name: null, after: null};
            r41 = r42.slice;
            r41 = Reflect.apply(r41, r42, [r3, r0]);
            r40.name = r41;
            r40.after = r0;
            r33 = r40;
          case 625:
            if (!r33) { block = 710; continue; }
            r40 = r33.name;
            r33 = r40.toLowerCase;
            r42 = Reflect.apply(r33, r40, []);
            r40 = r32[0];
            r33 = r40.has;
            r33 = Reflect.apply(r33, r40, [r42]);
            if (r33) { block = 673; continue; }
            r41 = r32[1];
            r40 = r41.has;
            r33 = Reflect.apply(r40, r41, [r42]);
          case 673:
            if (r33) { block = 690; continue; }
            r41 = r32[2];
            r40 = r41.has;
            r33 = Reflect.apply(r40, r41, [r42]);
          case 690:
            if (r33) { block = 707; continue; }
            r41 = r32[3];
            r40 = r41.has;
            r33 = Reflect.apply(r40, r41, [r42]);
          case 707:
            if (r33) { block = 722; continue; }
          case 710:
            r38 = r34 + r4;
            r10 = r14;
            block = 1189; continue;
          case 722:
            r33 = {stack: null, sawTag: null, pending: true};
            r33.stack = r36;
            r33.sawTag = r14;
            block = 1231; continue;
          case 745:
            r40 = r39.tag;
            r42 = r40.name;
            r41 = r42.toLowerCase;
            r45 = Reflect.apply(r41, r42, []);
            r43 = r32[0];
            r41 = r43.has;
            r41 = Reflect.apply(r41, r43, [r45]);
            if (r41) { block = 795; continue; }
            r44 = r32[1];
            r42 = r44.has;
            r41 = Reflect.apply(r42, r44, [r45]);
          case 795:
            if (r41) { block = 812; continue; }
            r44 = r32[2];
            r42 = r44.has;
            r41 = Reflect.apply(r42, r44, [r45]);
          case 812:
            if (r41) { block = 829; continue; }
            r44 = r32[3];
            r42 = r44.has;
            r41 = Reflect.apply(r42, r44, [r45]);
          case 829:
            if (!r41) { block = 1073; continue; }
            r41 = r40.closing;
            if (r41) { block = 1028; continue; }
            r41 = r40.selfClosing;
            if (r41) { block = 960; continue; }
            r45 = r40.name;
            r44 = r32[1];
            r42 = r44.has;
            r41 = r45.toLowerCase;
            r41 = Reflect.apply(r41, r45, []);
            r41 = Reflect.apply(r42, r44, [r41]);
            if (!r41) { block = 960; continue; }
            r44 = r32[16];
            r42 = r39.end;
            r41 = r40.name;
            r41 = Reflect.apply(r44, r13, [r35, r42, r41]);
            if (r41) { block = 948; continue; }
            r44 = r36.push;
            r42 = r40.name;
            r42 = Reflect.apply(r44, r36, [r42]);
            r42 = {stack: null, sawTag: true, pending: true};
            r42.stack = r36;
            r33 = r42;
            block = 1231; continue;
          case 948:
            r38 = r41.end;
            r10 = true;
            block = 1189; continue;
          case 960:
            r41 = r40.selfClosing;
            if (r41) { block = 1073; continue; }
            r44 = r40.name;
            r42 = r43.has;
            r41 = r44.toLowerCase;
            r41 = Reflect.apply(r41, r44, []);
            r41 = Reflect.apply(r42, r43, [r41]);
            if (r41) { block = 1073; continue; }
            r42 = r32[15];
            r41 = r40.name;
            r16 = Reflect.apply(r42, r13, [r36, r41]);
            r42 = r36.push;
            r41 = r40.name;
            r41 = Reflect.apply(r42, r36, [r41]);
            block = 1073; continue;
          case 1028:
            r40 = r40.name;
            r41 = r36.length;
            r3 = r41 - r4;
            if (!(r5 <= r3)) { block = 1073; continue; }
          case 1046:
            r41 = r36[r3];
            r0 = r3;
            if (r41 === r40) { block = 1067; continue; }
            r3 = r0 - r4;
            if (r5 <= r3) { block = 1046; continue; }
            block = 1073; continue;
          case 1067:
            r36.length = r0;
          case 1073:
            r38 = r39.end;
            r10 = true;
            block = 1189; continue;
          case 1082:
            r40 = r35.indexOf;
            r39 = r34 + r6;
            r39 = Reflect.apply(r40, r35, [r30, r39]);
            if (r39 < r5) { block = 1109; continue; }
            r38 = r39 + r4;
            r10 = true;
            block = 1189; continue;
          case 1109:
            r39 = {stack: null, sawTag: null, pending: true};
            r39.stack = r36;
            r39.sawTag = r14;
            r33 = r39;
            block = 1231; continue;
          case 1132:
            r40 = r35.indexOf;
            r39 = r34 + r8;
            r39 = Reflect.apply(r40, r35, [r31, r39]);
            if (r39 < r5) { block = 1159; continue; }
            r38 = r39 + r7;
            r10 = true;
            block = 1189; continue;
          case 1159:
            r39 = {stack: null, sawTag: null, pending: true};
            r39.stack = r36;
            r39.sawTag = r14;
            r33 = r39;
            block = 1231; continue;
          case 1182:
            r38 = r34 + r4;
            r10 = r14;
          case 1189:
            r34 = r35.length;
            r37 = r38;
            r11 = r10;
            r17 = r11;
            if (r37 < r34) { block = 146; continue; }
          case 1210:
            r34 = {stack: null, sawTag: null, pending: false};
            r34.stack = r36;
            r34.sawTag = r17;
            r33 = r34;
          case 1231:
            r34 = r33.pending;
            if (r34) { block = 1289; continue; }
            r34 = r33.sawTag;
            if (!r34) { block = 1263; continue; }
            r33 = r33.stack;
            r33 = r33.length;
            if (r33 === r5) { block = 1269; continue; }
          case 1263:
            r33 = r19 + r4;
            block = 1293; continue;
          case 1269:
            r34 = {end: null, text: null};
            r36 = r19 + r4;
            r34.end = r36;
            r34.text = r35;
            return r34;
          case 1289:
            r33 = r19 + r4;
          case 1293:
            r19 = r23.length;
            r20 = r33;
            if (r20 < r19) { block = 93; continue; }
          case 1308:
            r19 = {end: null, text: null};
            r20 = r23.length;
            r19.end = r20;
            r20 = r23.slice;
            r21 = Reflect.apply(r20, r23, [r21]);
            r20 = r21.join;
            r20 = Reflect.apply(r20, r21, [r22]);
            r19.text = r20;
            return r19;
        }
      }
    }, env);
  }

  // F9654 · normalizeColor
  function make9654(env) {
    return H.capture(function normalizeColor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r3 = arg1;
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      r2 = r3.toLowerCase;
      r3 = Reflect.apply(r2, r3, []);
      if (!(r3)) {
        r1 = null;
        return r1;
      }
      r2 = "transparent";
      if (!(r3 === r2)) {
        r4 = env;
        r5 = r4[5];
        r4 = r5.has;
        r4 = Reflect.apply(r4, r5, [r3]);
        if (!(r4)) {
          r5 = new RegExp("^#[0-9a-f]{3,4}$", "");
          r4 = r5.test;
          r4 = Reflect.apply(r4, r5, [r3]);
          if (!(r4)) {
            r5 = new RegExp("^#[0-9a-f]{6}$", "");
            r4 = r5.test;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (!(r4)) {
              r5 = new RegExp("^#[0-9a-f]{8}$", "");
              r4 = r5.test;
              r4 = Reflect.apply(r4, r5, [r3]);
              if (!(r4)) {
                r5 = new RegExp("^rgb\\(\\s*(\\d{1,3})\\s*,\\s*(\\d{1,3})\\s*,\\s*(\\d{1,3})\\s*\\)$", "");
                r4 = r5.exec;
                r5 = Reflect.apply(r4, r5, [r3]);
                if (!(r5)) {
                  r6 = new RegExp("^rgba\\(\\s*(\\d{1,3})\\s*,\\s*(\\d{1,3})\\s*,\\s*(\\d{1,3})\\s*,\\s*(0|1|0?\\.\\d+)\\s*\\)$", "");
                  r4 = r6.exec;
                  r6 = Reflect.apply(r4, r6, [r3]);
                  if (!(r6)) {
                    r1 = null;
                    return r1;
                  }
                  r4 = globalThis;
                  r8 = H.globalValue("Number");
                  r7 = r6[1];
                  r1 = void 0;
                  r12 = Reflect.apply(r8, r1, [r7]);
                  r8 = H.globalValue("Number");
                  r7 = r6[2];
                  r11 = Reflect.apply(r8, r1, [r7]);
                  r8 = H.globalValue("Number");
                  r7 = r6[3];
                  r10 = Reflect.apply(r8, r1, [r7]);
                  r0 = 255;
                  if (!(r12 > r0)) {
                    if (!(r11 > r0)) {
                      if (!(r10 > r0)) {
                        r14 = r6[4];
                        r4 = H.globalValue("HermesInternal");
                        r8 = r4.concat;
                        r13 = ")";
                        r6 = ", ";
                        r21 = "rgba(";
                        r20 = r12;
                        r19 = r6;
                        r18 = r11;
                        r17 = r6;
                        r16 = r10;
                        r15 = r6;
                        r4 = Reflect.apply(r8, r21, [r20, r19, r18, r17, r16, r15, r14, r13]);
                        return r4;
                      }
                    }
                  }
                  r1 = null;
                  return r1;
                }
                r4 = globalThis;
                r7 = H.globalValue("Number");
                r6 = r5[1];
                r1 = void 0;
                r10 = Reflect.apply(r7, r1, [r6]);
                r7 = H.globalValue("Number");
                r6 = r5[2];
                r9 = Reflect.apply(r7, r1, [r6]);
                r6 = H.globalValue("Number");
                r5 = r5[3];
                r8 = Reflect.apply(r6, r1, [r5]);
                r0 = 255;
                if (!(r10 > r0)) {
                  if (!(r9 > r0)) {
                    if (!(r8 > r0)) {
                      r4 = H.globalValue("HermesInternal");
                      r7 = r4.concat;
                      r15 = ")";
                      r5 = ", ";
                      r21 = "rgb(";
                      r20 = r10;
                      r19 = r5;
                      r18 = r9;
                      r17 = r5;
                      r16 = r8;
                      r4 = Reflect.apply(r7, r21, [r20, r19, r18, r17, r16, r15]);
                      return r4;
                    }
                  }
                }
                r1 = null;
                return r1;
              }
            }
          }
          return r3;
        }
        return r3;
      }
      return r2;
    }, env);
  }

  // F9655 · combineDecoration
  function make9655(env) {
    return H.capture(function combineDecoration(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r4 = "underline";
            r1 = r7 === r4;
            if (r1) { block = 24; continue; }
            r3 = "underline line-through";
            r1 = r7 === r3;
          case 24:
            r5 = arg2;
            if (r1) { block = 34; continue; }
            r1 = r5 === r4;
          case 34:
            r3 = "line-through";
            r0 = r7 === r3;
            if (r0) { block = 57; continue; }
            r6 = "underline line-through";
            r0 = r7 === r6;
          case 57:
            if (r0) { block = 64; continue; }
            r0 = r5 === r3;
          case 64:
            if (!r1) { block = 70; continue; }
            if (r0) { block = 78; continue; }
          case 70:
            if (!r1) { block = 76; continue; }
            r3 = r4;
          case 76:
            return r3;
          case 78:
            r3 = "underline line-through";
            return r3;
        }
      }
    }, env);
  }

  // F9656 · parseStyleAttr
  function make9656(env) {
    return H.capture(function parseStyleAttr(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r65 = env;
              r3 = arg1;
              r47 = void 0;
              r64 = void 0;
              r63 = void 0;
              r62 = void 0;
              r61 = void 0;
              r60 = void 0;
              r59 = void 0;
              r58 = void 0;
              r57 = void 0;
              r56 = void 0;
              r55 = void 0;
              r54 = void 0;
              r53 = void 0;
              r52 = void 0;
              r51 = void 0;
              r50 = void 0;
              r49 = void 0;
              r48 = void 0;
              r0 = {};
              r2 = r3.split;
              r1 = ";";
              r1 = Reflect.apply(r2, r3, [r1]);
              r46 = r1;
              r2 = H.begin(r46);
              r45 = "bold";
              r44 = "normal";
              r43 = globalThis;
              r42 = 600;
              r41 = "lighter";
              r40 = "bolder";
              r39 = "italic";
              r38 = "oblique";
              r37 = "underline line-through";
              r36 = "underline";
              r35 = "line-through";
              r34 = "textDecorationLine";
              r33 = 0.6;
              r32 = 2.4;
              r31 = 0;
              r30 = 16;
              r29 = 12;
              r28 = 100;
              r27 = "rem";
              r26 = "em";
              r25 = "pt";
              r24 = "px";
              r23 = "left";
              r22 = "center";
              r21 = "right";
              r20 = "justify";
              r19 = "end";
              r18 = "start";
              r17 = "sub";
              r16 = "sup";
              r15 = "super";
              r14 = "vertical-align";
              r13 = "text-align";
              r12 = "font-size";
              r11 = "text-decoration-line";
              r10 = "text-decoration";
              r9 = "font-style";
              r8 = "font-weight";
              r7 = "background";
              r6 = "background-color";
              r5 = "color";
              r4 = "";
              r3 = 1;
              r1 = ":";
            case 282:
              handler = -1;
              r66 = r46;
              step = H.next(r2); if (step) { r67 = step.value; } else { r2 = r67 = void 0; };
              r66 = r2;
              if (r66 === r47) { block = 1319; continue; }
              handler = 1312;
              r64 = r67;
              r66 = r67.indexOf;
              r66 = Reflect.apply(r66, r67, [r1]);
              r63 = r66;
              if (r66 < r31) { block = 1307; continue; }
              r68 = r64;
              r67 = r68.slice;
              r66 = r63;
              r69 = Reflect.apply(r67, r68, [r31, r66]);
              r67 = r69.trim;
              r69 = Reflect.apply(r67, r69, []);
              r67 = r69.toLowerCase;
              r62 = Reflect.apply(r67, r69, []);
              r67 = r68.slice;
              r66 = r66 + r3;
              r67 = Reflect.apply(r67, r68, [r66]);
              r66 = r67.trim;
              r66 = Reflect.apply(r66, r67, []);
              r61 = r66;
              if (r66) { block = 388; continue; }
              block = 282; continue;
            case 388:
              handler = 1312;
              r68 = r61;
              r67 = r68.replace;
              r66 = new RegExp("!important\\s*$", "i");
              r67 = Reflect.apply(r67, r68, [r66, r4]);
              r66 = r67.trim;
              r68 = Reflect.apply(r66, r67, []);
              r61 = r68;
              r67 = new RegExp("url\\s*\\(|expression\\s*\\(|javascript\\s*:|@import|behavior\\s*:", "i");
              r66 = r67.test;
              r66 = Reflect.apply(r66, r67, [r68]);
              if (r66) { block = 1302; continue; }
              r66 = r62;
              if (r66 === r5) { block = 1270; continue; }
              r66 = r62;
              if (r66 === r6) { block = 1241; continue; }
              r66 = r62;
              if (r66 === r7) { block = 1241; continue; }
              r66 = r62;
              if (r66 === r8) { block = 1120; continue; }
              r66 = r62;
              if (r66 === r9) { block = 1062; continue; }
              r66 = r62;
              if (r66 === r10) { block = 899; continue; }
              r66 = r62;
              if (r66 === r11) { block = 899; continue; }
              r66 = r62;
              if (r66 === r12) { block = 714; continue; }
              r66 = r62;
              if (r66 === r13) { block = 613; continue; }
              r66 = r62;
              if (!(r66 === r14)) { block = 1297; continue; }
              r67 = r61;
              r66 = r67.toLowerCase;
              r66 = Reflect.apply(r66, r67, []);
              r48 = r66;
              if (r66 === r17) { block = 602; continue; }
              r66 = r48;
              if (r66 === r15) { block = 591; continue; }
              r66 = r48;
              if (!(r66 === r16)) { block = 1297; continue; }
            case 591:
              handler = 1312;
              r0.baseline = r16;
              block = 1297; continue;
            case 602:
              handler = 1312;
              r0.baseline = r17;
              block = 1297; continue;
            case 613:
              handler = 1312;
              r67 = r61;
              r66 = r67.toLowerCase;
              r66 = Reflect.apply(r66, r67, []);
              r49 = r66;
              if (r66 === r23) { block = 703; continue; }
              r66 = r49;
              if (r66 === r18) { block = 703; continue; }
              r66 = r49;
              if (r66 === r22) { block = 692; continue; }
              r66 = r49;
              if (r66 === r21) { block = 681; continue; }
              r66 = r49;
              if (r66 === r19) { block = 681; continue; }
              r66 = r49;
              if (!(r66 === r20)) { block = 1297; continue; }
              r0.align = r20;
              block = 1297; continue;
            case 681:
              handler = 1312;
              r0.align = r21;
              block = 1297; continue;
            case 692:
              handler = 1312;
              r0.align = r22;
              block = 1297; continue;
            case 703:
              handler = 1312;
              r0.align = r23;
              block = 1297; continue;
            case 714:
              handler = 1312;
              r68 = new RegExp("^(\\d+(?:\\.\\d+)?|\\.\\d+)(px|pt|em|rem|%)$", "i");
              r67 = r68.exec;
              r66 = r61;
              r66 = Reflect.apply(r67, r68, [r66]);
              r53 = r66;
              if (!r66) { block = 1297; continue; }
              r68 = H.globalValue("Number");
              r66 = r53;
              r67 = r66[1];
              r52 = Reflect.apply(r68, r47, [r67]);
              r67 = r66[2];
              r66 = r67.toLowerCase;
              r66 = Reflect.apply(r66, r67, []);
              r51 = r66;
              r50 = 0;
              if (r66 === r24) { block = 834; continue; }
              r66 = r51;
              if (r66 === r25) { block = 825; continue; }
              r66 = r51;
              if (r66 === r26) { block = 820; continue; }
              r66 = r51;
              if (r66 === r27) { block = 820; continue; }
              r66 = r52;
              r50 = r66 / r28;
              block = 841; continue;
            case 820:
              handler = 1312;
              r50 = r52;
              block = 841; continue;
            case 825:
              handler = 1312;
              r66 = r52;
              r50 = r66 / r29;
              block = 841; continue;
            case 834:
              handler = 1312;
              r66 = r52;
              r50 = r66 / r30;
            case 841:
              handler = 1312;
              r66 = r50;
              if (!(r66 > r31)) { block = 1297; continue; }
              r68 = H.globalValue("Math");
              r67 = r68.min;
              r70 = H.globalValue("Math");
              r69 = r70.max;
              r66 = r50;
              r66 = Reflect.apply(r69, r70, [r33, r66]);
              r66 = Reflect.apply(r67, r68, [r32, r66]);
              r0.fontScale = r66;
              block = 1297; continue;
            case 899:
              handler = 1312;
              r67 = r61;
              r66 = r67.toLowerCase;
              r69 = Reflect.apply(r66, r67, []);
              r56 = r69;
              r67 = new RegExp("\\bunderline\\b", "");
              r66 = r67.test;
              r66 = Reflect.apply(r66, r67, [r69]);
              r55 = r66;
              r68 = new RegExp("\\bline-through\\b", "");
              r67 = r68.test;
              r54 = Reflect.apply(r67, r68, [r69]);
              if (!r66) { block = 974; continue; }
              r66 = r54;
              if (r66) { block = 1051; continue; }
            case 974:
              handler = 1312;
              r66 = r55;
              if (r66) { block = 1040; continue; }
              r66 = r54;
              if (r66) { block = 1029; continue; }
              r68 = new RegExp("\\bnone\\b", "");
              r67 = r68.test;
              r66 = r56;
              r66 = Reflect.apply(r67, r68, [r66]);
              if (!r66) { block = 1297; continue; }
              r66 = delete r0[r34];
              block = 1297; continue;
            case 1029:
              handler = 1312;
              r0.textDecorationLine = r35;
              block = 1297; continue;
            case 1040:
              handler = 1312;
              r0.textDecorationLine = r36;
              block = 1297; continue;
            case 1051:
              handler = 1312;
              r0.textDecorationLine = r37;
              block = 1297; continue;
            case 1062:
              handler = 1312;
              r67 = r61;
              r66 = r67.toLowerCase;
              r66 = Reflect.apply(r66, r67, []);
              r57 = r66;
              if (r66 === r39) { block = 1109; continue; }
              r66 = r57;
              if (r66 === r38) { block = 1109; continue; }
              r66 = r57;
              if (!(r66 === r44)) { block = 1297; continue; }
              r0.fontStyle = r44;
              block = 1297; continue;
            case 1109:
              handler = 1312;
              r0.fontStyle = r39;
              block = 1297; continue;
            case 1120:
              handler = 1312;
              r67 = r61;
              r66 = r67.toLowerCase;
              r66 = Reflect.apply(r66, r67, []);
              r58 = r66;
              if (r66 === r45) { block = 1233; continue; }
              r66 = r58;
              if (r66 === r40) { block = 1233; continue; }
              r66 = r58;
              if (r66 === r44) { block = 1225; continue; }
              r66 = r58;
              if (r66 === r41) { block = 1225; continue; }
              r68 = new RegExp("^\\d{3}$", "");
              r67 = r68.test;
              r66 = r58;
              r66 = Reflect.apply(r67, r68, [r66]);
              if (!r66) { block = 1297; continue; }
              r67 = H.globalValue("Number");
              r66 = r58;
              r66 = Reflect.apply(r67, r47, [r66]);
              r67 = r66 >= r42;
              r66 = r44;
              if (!r67) { block = 1217; continue; }
              r66 = r45;
            case 1217:
              handler = 1312;
              r0.fontWeight = r66;
              block = 1297; continue;
            case 1225:
              handler = 1312;
              r0.fontWeight = r44;
              block = 1297; continue;
            case 1233:
              handler = 1312;
              r0.fontWeight = r45;
              block = 1297; continue;
            case 1241:
              handler = 1312;
              r67 = r65[17];
              r66 = r61;
              r66 = Reflect.apply(r67, r47, [r66]);
              r59 = r66;
              if (!r66) { block = 1297; continue; }
              r66 = r59;
              r0.backgroundColor = r66;
              block = 1297; continue;
            case 1270:
              handler = 1312;
              r67 = r65[17];
              r66 = r61;
              r66 = Reflect.apply(r67, r47, [r66]);
              r60 = r66;
              if (!r66) { block = 1297; continue; }
              r66 = r60;
              r0.color = r66;
            case 1297:
              handler = 1312;
              block = 282; continue;
            case 1302:
              handler = 1312;
              block = 282; continue;
            case 1307:
              handler = 1312;
              block = 282; continue;
            case 1312:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 1319:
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

  // F9657 · htmlStyleFromAttrs
  function make9657(env) {
    return H.capture(function htmlStyleFromAttrs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = arg1;
              r3 = arg2;
              r4 = void 0;
              r8 = void 0;
              r0 = r2.toLowerCase;
              r2 = Reflect.apply(r0, r2, []);
              r0 = {};
              r5 = r3.style;
              if (!r5) { block = 124; continue; }
              r6 = r1[19];
              r7 = r1[7];
              r5 = r3.style;
              r5 = Reflect.apply(r7, r4, [r5]);
              r7 = Reflect.apply(r6, r4, [r5]);
              r5 = globalThis;
              r6 = H.globalValue("Object");
              r5 = r6.keys;
              r9 = Reflect.apply(r5, r6, [r7]);
              r5 = r9;
              r6 = H.begin(r5);
            case 79:
              handler = -1;
              r9 = r5;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r4) { block = 124; continue; }
              handler = 117;
              r8 = r9;
              r9 = r7[r9];
              if (r9 === r4) { block = 115; continue; }
              r10 = r8;
              r9 = r7[r10];
              r0[r10] = r9;
            case 115:
              handler = 117;
              block = 79; continue;
            case 117:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 124:
              handler = -1;
              r5 = r0.color;
              if (!(r5 === r4)) { block = 173; continue; }
              r5 = r3.color;
              if (!r5) { block = 173; continue; }
              r6 = r1[17];
              r7 = r1[7];
              r5 = r3.color;
              r5 = Reflect.apply(r7, r4, [r5]);
              r5 = Reflect.apply(r6, r4, [r5]);
              if (!r5) { block = 173; continue; }
              r0.color = r5;
            case 173:
              handler = -1;
              r5 = r0.backgroundColor;
              if (!(r5 === r4)) { block = 224; continue; }
              r5 = r3.bgcolor;
              if (!r5) { block = 224; continue; }
              r6 = r1[17];
              r7 = r1[7];
              r5 = r3.bgcolor;
              r5 = Reflect.apply(r7, r4, [r5]);
              r5 = Reflect.apply(r6, r4, [r5]);
              if (!r5) { block = 224; continue; }
              r0.backgroundColor = r5;
            case 224:
              handler = -1;
              r5 = r0.align;
              if (!(r5 === r4)) { block = 354; continue; }
              r5 = r3.align;
              if (!r5) { block = 354; continue; }
              r5 = r1[7];
              r3 = r3.align;
              r5 = Reflect.apply(r5, r4, [r3]);
              r3 = r5.trim;
              r5 = Reflect.apply(r3, r5, []);
              r3 = r5.toLowerCase;
              r8 = Reflect.apply(r3, r5, []);
              r3 = "left";
              if (r8 === r3) { block = 348; continue; }
              r5 = "start";
              if (r8 === r5) { block = 348; continue; }
              r5 = "center";
              if (r8 === r5) { block = 340; continue; }
              r6 = "right";
              if (r8 === r6) { block = 332; continue; }
              r7 = "end";
              if (r8 === r7) { block = 332; continue; }
              r7 = "justify";
              if (!(r8 === r7)) { block = 354; continue; }
              r0.align = r7;
              block = 354; continue;
            case 332:
              handler = -1;
              r0.align = r6;
              block = 354; continue;
            case 340:
              handler = -1;
              r0.align = r5;
              block = 354; continue;
            case 348:
              handler = -1;
              r0.align = r3;
            case 354:
              handler = -1;
              r3 = "b";
              if (r2 === r3) { block = 788; continue; }
              r3 = "strong";
              if (r2 === r3) { block = 788; continue; }
              r3 = "i";
              if (r2 === r3) { block = 764; continue; }
              r3 = "em";
              if (r2 === r3) { block = 764; continue; }
              r3 = "cite";
              if (r2 === r3) { block = 764; continue; }
              r3 = "var";
              if (r2 === r3) { block = 764; continue; }
              r3 = "dfn";
              if (r2 === r3) { block = 764; continue; }
              r3 = "u";
              if (r2 === r3) { block = 736; continue; }
              r3 = "ins";
              if (r2 === r3) { block = 736; continue; }
              r3 = "s";
              if (r2 === r3) { block = 706; continue; }
              r3 = "del";
              if (r2 === r3) { block = 706; continue; }
              r3 = "strike";
              if (r2 === r3) { block = 706; continue; }
              r3 = "mark";
              if (r2 === r3) { block = 696; continue; }
              r3 = "small";
              if (r2 === r3) { block = 666; continue; }
              r3 = "big";
              if (r2 === r3) { block = 633; continue; }
              r3 = "sub";
              if (r2 === r3) { block = 607; continue; }
              r5 = "sup";
              if (r2 === r5) { block = 581; continue; }
              r6 = "center";
              if (!(r2 === r6)) { block = 809; continue; }
              r2 = r0.align;
              r7 = null;
              if (!(r2 == r7)) { block = 570; continue; }
              r2 = r6;
            case 570:
              handler = -1;
              r0.align = r2;
              block = 809; continue;
            case 581:
              handler = -1;
              r2 = r0.baseline;
              r6 = null;
              if (!(r2 == r6)) { block = 596; continue; }
              r2 = r5;
            case 596:
              handler = -1;
              r0.baseline = r2;
              block = 809; continue;
            case 607:
              handler = -1;
              r2 = r0.baseline;
              r5 = null;
              if (!(r2 == r5)) { block = 622; continue; }
              r2 = r3;
            case 622:
              handler = -1;
              r0.baseline = r2;
              block = 809; continue;
            case 633:
              handler = -1;
              r2 = r0.fontScale;
              r3 = null;
              if (!(r2 == r3)) { block = 655; continue; }
              r2 = 1.3;
            case 655:
              handler = -1;
              r0.fontScale = r2;
              block = 809; continue;
            case 666:
              handler = -1;
              r2 = r0.fontScale;
              r3 = null;
              if (!(r2 == r3)) { block = 688; continue; }
              r2 = 0.85;
            case 688:
              handler = -1;
              r0.fontScale = r2;
              block = 809; continue;
            case 696:
              handler = -1;
              r2 = true;
              r0.mark = r2;
              block = 809; continue;
            case 706:
              handler = -1;
              r5 = r1[18];
              r3 = r0.textDecorationLine;
              r2 = "line-through";
              r2 = Reflect.apply(r5, r4, [r3, r2]);
              r0.textDecorationLine = r2;
              block = 809; continue;
            case 736:
              handler = -1;
              r3 = r1[18];
              r2 = r0.textDecorationLine;
              r1 = "underline";
              r1 = Reflect.apply(r3, r4, [r2, r1]);
              r0.textDecorationLine = r1;
              block = 809; continue;
            case 764:
              handler = -1;
              r1 = r0.fontStyle;
              r2 = null;
              if (!(r1 == r2)) { block = 780; continue; }
              r1 = "italic";
            case 780:
              handler = -1;
              r0.fontStyle = r1;
              block = 809; continue;
            case 788:
              handler = -1;
              r1 = r0.fontWeight;
              r2 = null;
              if (!(r1 == r2)) { block = 803; continue; }
              r1 = "bold";
            case 803:
              handler = -1;
              r0.fontWeight = r1;
            case 809:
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

  // F9658 · htmlStyleToCss
  function make9658(env) {
    return H.capture(function htmlStyleToCss(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r5 = [];
      r4 = r3.color;
      if (r4) {
        r6 = r5.push;
        r8 = r3.color;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r4 = "color:";
        r4 = Reflect.apply(r7, r4, [r8]);
        r4 = Reflect.apply(r6, r5, [r4]);
      }
      r4 = r3.backgroundColor;
      if (r4) {
        r6 = r5.push;
        r8 = r3.backgroundColor;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r4 = "background-color:";
        r4 = Reflect.apply(r7, r4, [r8]);
        r4 = Reflect.apply(r6, r5, [r4]);
      }
      r4 = r3.fontWeight;
      if (r4) {
        r6 = r5.push;
        r8 = r3.fontWeight;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r4 = "font-weight:";
        r4 = Reflect.apply(r7, r4, [r8]);
        r4 = Reflect.apply(r6, r5, [r4]);
      }
      r4 = r3.fontStyle;
      if (r4) {
        r6 = r5.push;
        r8 = r3.fontStyle;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r4 = "font-style:";
        r4 = Reflect.apply(r7, r4, [r8]);
        r4 = Reflect.apply(r6, r5, [r4]);
      }
      r4 = r3.textDecorationLine;
      if (r4) {
        r6 = r5.push;
        r8 = r3.textDecorationLine;
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r7 = r4.concat;
        r4 = "text-decoration:";
        r4 = Reflect.apply(r7, r4, [r8]);
        r4 = Reflect.apply(r6, r5, [r4]);
      }
      r4 = r3.fontScale;
      r2 = void 0;
      if (!(r4 === r2)) {
        r4 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.round;
        r8 = r3.fontScale;
        r0 = 16;
        r1 = r8 * r0;
        r0 = 100;
        r1 = r1 * r0;
        r6 = Reflect.apply(r6, r7, [r1]);
        r0 = r6 / r0;
        r6 = r5.push;
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r7 = "px";
        r4 = "font-size:";
        r4 = Reflect.apply(r8, r4, [r0, r7]);
        r4 = Reflect.apply(r6, r5, [r4]);
      }
      r4 = r3.baseline;
      if (r4) {
        r6 = r5.push;
        r8 = r3.baseline;
        r7 = "super";
        r4 = "sub";
        if (!(!(r8 === r4))) {
          r7 = r4;
        }
        r4 = "vertical-align:";
        r4 = r4 + r7;
        r4 = Reflect.apply(r6, r5, [r4]);
      }
      r4 = r3.align;
      if (r4) {
        r4 = r5.push;
        r7 = r3.align;
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r6 = r3.concat;
        r3 = "text-align:";
        r3 = Reflect.apply(r6, r3, [r7]);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r4 = r5.join;
      r3 = ";";
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F9659 · mergeStyle
  function make9659(env) {
    return H.capture(function mergeStyle(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = {};
            if (r3) { block = 13; continue; }
            r1 = r2;
            block = 26; continue;
          case 13:
            r9 = r2;
            r8 = r3;
            r3 = H.spread(r9, r8);
            r1 = r2;
          case 26:
            r2 = arg2;
            r3 = r2.color;
            r0 = void 0;
            if (r3 === r0) { block = 51; continue; }
            r3 = r2.color;
            r1.color = r3;
          case 51:
            r3 = r2.backgroundColor;
            if (r3 === r0) { block = 71; continue; }
            r3 = r2.backgroundColor;
            r1.backgroundColor = r3;
          case 71:
            r3 = r2.fontWeight;
            if (r3 === r0) { block = 91; continue; }
            r3 = r2.fontWeight;
            r1.fontWeight = r3;
          case 91:
            r3 = r2.fontStyle;
            if (r3 === r0) { block = 113; continue; }
            r3 = r2.fontStyle;
            r1.fontStyle = r3;
          case 113:
            r3 = r2.textDecorationLine;
            if (r3 === r0) { block = 328; continue; }
            r3 = r1.textDecorationLine;
            if (!r3) { block = 151; continue; }
            r4 = r1.textDecorationLine;
            r3 = r2.textDecorationLine;
            if (!(r4 === r3)) { block = 168; continue; }
          case 151:
            r3 = r2.textDecorationLine;
            r1.textDecorationLine = r3;
            block = 328; continue;
          case 168:
            r5 = new RegExp("\\bunderline\\b", "");
            r4 = r5.test;
            r3 = r1.textDecorationLine;
            r5 = Reflect.apply(r4, r5, [r3]);
            if (r5) { block = 231; continue; }
            r6 = new RegExp("\\bunderline\\b", "");
            r4 = r6.test;
            r3 = r2.textDecorationLine;
            r5 = Reflect.apply(r4, r6, [r3]);
          case 231:
            r6 = new RegExp("\\bline-through\\b", "");
            r4 = r6.test;
            r3 = r1.textDecorationLine;
            r4 = Reflect.apply(r4, r6, [r3]);
            if (r4) { block = 294; continue; }
            r7 = new RegExp("\\bline-through\\b", "");
            r6 = r7.test;
            r3 = r2.textDecorationLine;
            r4 = Reflect.apply(r6, r7, [r3]);
          case 294:
            if (!r5) { block = 306; continue; }
            r3 = "underline line-through";
            if (r4) { block = 322; continue; }
          case 306:
            r4 = "line-through";
            if (!r5) { block = 319; continue; }
            r4 = "underline";
          case 319:
            r3 = r4;
          case 322:
            r1.textDecorationLine = r3;
          case 328:
            r3 = r2.fontScale;
            if (r3 === r0) { block = 350; continue; }
            r3 = r2.fontScale;
            r1.fontScale = r3;
          case 350:
            r3 = r2.baseline;
            if (r3 === r0) { block = 372; continue; }
            r3 = r2.baseline;
            r1.baseline = r3;
          case 372:
            r3 = r2.mark;
            if (r3 === r0) { block = 394; continue; }
            r3 = r2.mark;
            r1.mark = r3;
          case 394:
            r3 = r2.align;
            if (r3 === r0) { block = 416; continue; }
            r2 = r2.align;
            r1.align = r2;
          case 416:
            return r1;
        }
      }
    }, env);
  }

  // F9660 · stripAlign
  function make9660(env) {
    return H.capture(function stripAlign(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.align;
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = {};
        r5 = r2;
        r4 = r1;
        r3 = H.spread(r5, r4);
        r3 = "align";
        r0 = delete r2[r3];
        return r2;
      }
      return r1;
    }, env);
  }

  // F9661 · escapeHtmlText
  function make9661(env) {
    return H.capture(function escapeHtmlText(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("&", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, "&amp;"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("<", "g");
      const value4 = Reflect.apply(get_replace2, value2, [value3, "&lt;"]);
      const get_replace3 = value4.replace;
      const value5 = new RegExp(">", "g");
      return Reflect.apply(get_replace3, value4, [value5, "&gt;"]);
    }, env);
  }

  // F9662 · escapeAttr
  function make9662(env) {
    return H.capture(function escapeAttr(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("&", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, "&amp;"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("\"", "g");
      const value4 = Reflect.apply(get_replace2, value2, [value3, "&quot;"]);
      const get_replace3 = value4.replace;
      const value5 = new RegExp("<", "g");
      const value6 = Reflect.apply(get_replace3, value4, [value5, "&lt;"]);
      const get_replace4 = value6.replace;
      const value7 = new RegExp(">", "g");
      return Reflect.apply(get_replace4, value6, [value7, "&gt;"]);
    }, env);
  }

  // F9663 · safeUrl
  function make9663(env) {
    return H.capture(function safeUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = r5;
            if (!r5) { block = 67; continue; }
            r3 = r5.indexOf;
            r1 = "&";
            r1 = Reflect.apply(r3, r5, [r1]);
            r0 = 0;
            r2 = r5;
            if (r1 < r0) { block = 67; continue; }
            r1 = env;
            r4 = r5.replace;
            r3 = make22085(r1);
            r1 = new RegExp("&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]+);", "g");
            r2 = Reflect.apply(r4, r5, [r1, r3]);
          case 67:
            r1 = r2.trim;
            r1 = Reflect.apply(r1, r2, []);
            if (r1) { block = 85; continue; }
            r2 = "";
            return r2;
          case 85:
            r3 = new RegExp("[\\u0000-\\u001f]", "");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r1]);
            if (r2) { block = 246; continue; }
            r3 = new RegExp("^([a-zA-Z][a-zA-Z0-9+.-]*):", "");
            r2 = r3.exec;
            r2 = Reflect.apply(r2, r3, [r1]);
            if (r2) { block = 144; continue; }
            return r1;
          case 144:
            r3 = r2[1];
            r2 = r3.toLowerCase;
            r3 = Reflect.apply(r2, r3, []);
            r2 = "http";
            if (r3 === r2) { block = 244; continue; }
            r2 = "https";
            if (r3 === r2) { block = 244; continue; }
            r2 = "mailto";
            if (r3 === r2) { block = 244; continue; }
            r2 = "tel";
            if (r3 === r2) { block = 244; continue; }
            r2 = arg2;
            if (!r2) { block = 236; continue; }
            r2 = "data";
            if (!(r3 === r2)) { block = 236; continue; }
            r3 = new RegExp("^data:image\\/(?:png|jpe?g|gif|webp);base64,", "i");
            r2 = r3.test;
            r2 = Reflect.apply(r2, r3, [r1]);
            if (r2) { block = 242; continue; }
          case 236:
            r2 = "";
            return r2;
          case 242:
            return r1;
          case 244:
            return r1;
          case 246:
            r1 = "";
            return r1;
        }
      }
    }, env);
  }

  // F9664 · makeAcc
  function make9664(env) {
    return H.capture(function makeAcc() {
      const scope = H.scope(env);
      const value = {s: "", hasText: false, lastWasSpace: false, pushText: null, pushRaw: null};
      value.pushText = make22086(scope);
      value.pushRaw = make22087(scope);
      scope[0] = value;
      return value;
    }, env);
  }

  // F9665 · rawText
  function make9665(env) {
    return H.capture(function rawText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r8 = void 0;
              r9 = void 0;
              r0 = "";
              r7 = arg1;
              r2 = H.begin(r7);
              r6 = "\n";
              r5 = "style";
              r4 = "script";
              r3 = "br";
              r1 = "text";
            case 39:
              handler = -1;
              r11 = r7;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r8) { block = 162; continue; }
              handler = 155;
              r9 = r11;
              r11 = r11.kind;
              if (r11 === r1) { block = 138; continue; }
              r11 = r9;
              r11 = r11.name;
              if (r11 === r3) { block = 129; continue; }
              r11 = r9;
              r11 = r11.name;
              if (r11 === r4) { block = 127; continue; }
              r11 = r9;
              r11 = r11.name;
              if (r11 === r5) { block = 127; continue; }
              r12 = r0;
              r13 = r10[28];
              r11 = r9;
              r11 = r11.children;
              r11 = Reflect.apply(r13, r8, [r11]);
              r0 = r12 + r11;
              block = 153; continue;
            case 127:
              handler = 155;
              block = 39; continue;
            case 129:
              handler = 155;
              r11 = r0;
              r0 = r11 + r6;
              block = 153; continue;
            case 138:
              handler = 155;
              r12 = r0;
              r11 = r9;
              r11 = r11.text;
              r0 = r12 + r11;
            case 153:
              handler = 155;
              block = 39; continue;
            case 155:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 162:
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

  // F9666 · htmlTextContent
  function make9666(env) {
    return H.capture(function htmlTextContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r14 = arg1;
            r6 = r14.length;
            r3 = 0;
            r5 = r3 < r6;
            r8 = "";
            r0 = 3;
            r1 = 4;
            r13 = "-->";
            r2 = 1;
            r4 = void 0;
            r12 = "<";
            r11 = "<!--";
            r9 = 0;
            r10 = r8;
            if (!r5) { block = 177; continue; }
          case 58:
            r6 = r14.startsWith;
            r15 = Reflect.apply(r6, r14, [r11, r9]);
            r17 = r9;
            r6 = r8;
            if (r15) { block = 123; continue; }
            r15 = r14[r17];
            if (!(r15 === r12)) { block = 99; continue; }
            r15 = r7[12];
            r18 = Reflect.apply(r15, r4, [r14, r17]);
            if (r18) { block = 113; continue; }
          case 99:
            r15 = r14[r17];
            r16 = r6 + r15;
            r15 = r17 + r2;
            block = 159; continue;
          case 113:
            r15 = r18.end;
            r16 = r6;
            block = 159; continue;
          case 123:
            r18 = r14.indexOf;
            r17 = r17 + r1;
            r17 = Reflect.apply(r18, r14, [r13, r17]);
            if (r17 < r3) { block = 148; continue; }
            r17 = r17 + r0;
            block = 153; continue;
          case 148:
            r17 = r14.length;
          case 153:
            r15 = r17;
            r16 = r6;
          case 159:
            r6 = r14.length;
            r9 = r15;
            r8 = r16;
            r10 = r8;
            if (r9 < r6) { block = 58; continue; }
          case 177:
            r6 = r10;
            if (!r10) { block = 236; continue; }
            r9 = r10.indexOf;
            r8 = "&";
            r8 = Reflect.apply(r9, r10, [r8]);
            r6 = r10;
            if (r8 < r3) { block = 236; continue; }
            r9 = r10.replace;
            r8 = make22085(r7);
            r7 = new RegExp("&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]+);", "g");
            r6 = Reflect.apply(r9, r10, [r7, r8]);
          case 236:
            return r6;
        }
      }
    }, env);
  }

  // F9667 · wrapWithStyle
  function make9667(env) {
    return H.capture(function wrapWithStyle(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r7 = arg1;
      r5 = arg2;
      if (!(r5)) {
        return r7;
      }
      r2 = env;
      r3 = r2[21];
      r4 = r5.align;
      r0 = void 0;
      r2 = r5;
      if (!(r4 === r0)) {
        r4 = {};
        r11 = r4;
        r10 = r5;
        r5 = H.spread(r11, r10);
        r5 = "align";
        r1 = delete r4[r5];
        r2 = r4;
      }
      r5 = Reflect.apply(r3, r0, [r2]);
      if (!(r5)) {
        return r7;
      }
      r4 = r5.replace;
      r3 = "&amp;";
      r2 = new RegExp("&", "g");
      r5 = Reflect.apply(r4, r5, [r2, r3]);
      r4 = r5.replace;
      r3 = "&quot;";
      r2 = new RegExp("\"", "g");
      r5 = Reflect.apply(r4, r5, [r2, r3]);
      r4 = r5.replace;
      r3 = "&lt;";
      r2 = new RegExp("<", "g");
      r5 = Reflect.apply(r4, r5, [r2, r3]);
      r4 = r5.replace;
      r3 = "&gt;";
      r2 = new RegExp(">", "g");
      r11 = Reflect.apply(r4, r5, [r2, r3]);
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r8 = "</span>";
      r10 = "\">";
      r12 = "<span style=\"";
      r9 = r7;
      r2 = Reflect.apply(r5, r12, [r11, r10, r9, r8]);
      return r2;
    }, env);
  }

  // F9668 · renderInlineSeq
  function make9668(env) {
    return H.capture(function renderInlineSeq(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = r4[27];
              r3 = void 0;
              r0 = Reflect.apply(r0, r3, []);
              r1 = arg1;
              r2 = H.begin(r1);
            case 19:
              handler = -1;
              r5 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r5 = r2;
              if (r5 === r3) { block = 52; continue; }
              handler = 45;
              r5 = r4[32];
              r5 = Reflect.apply(r5, r3, [r0, r6]);
              block = 19; continue;
            case 45:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 52:
              handler = -1;
              r0 = r0.s;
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

  // F9669 · imgMarkup
  function make9669(env) {
    return H.capture(function imgMarkup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r8 = r4.src;
      r1 = null;
      if (!(!(r8 == r1))) {
        r8 = "";
      }
      r2 = env;
      r5 = r8;
      if (r8) {
        r6 = r8.indexOf;
        r3 = "&";
        r3 = Reflect.apply(r6, r8, [r3]);
        r0 = 0;
        r5 = r8;
        if (!(r3 < r0)) {
          r7 = r8.replace;
          r6 = make22085(r2);
          r3 = new RegExp("&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]+);", "g");
          r5 = Reflect.apply(r7, r8, [r3, r6]);
        }
      }
      r3 = r5.trim;
      r5 = Reflect.apply(r3, r5, []);
      r3 = "";
      r8 = r3;
      if (r5) {
        r7 = new RegExp("[\\u0000-\\u001f]", "");
        r6 = r7.test;
        r6 = Reflect.apply(r6, r7, [r5]);
        r8 = r3;
        if (!(r6)) {
          r7 = new RegExp("^([a-zA-Z][a-zA-Z0-9+.-]*):", "");
          r6 = r7.exec;
          r6 = Reflect.apply(r6, r7, [r5]);
          r8 = r5;
          if (r6) {
            r7 = r6[1];
            r6 = r7.toLowerCase;
            r7 = Reflect.apply(r6, r7, []);
            r6 = "http";
            r8 = r5;
            if (!(r7 === r6)) {
              r6 = "https";
              r8 = r5;
              if (!(r7 === r6)) {
                r6 = "mailto";
                r8 = r5;
                if (!(r7 === r6)) {
                  r6 = "tel";
                  r8 = r5;
                  if (!(r7 === r6)) {
                    r6 = "data";
                    r8 = r3;
                    if (!(!(r7 === r6))) {
                      r7 = new RegExp("^data:image\\/(?:png|jpe?g|gif|webp);base64,", "i");
                      r6 = r7.test;
                      r6 = Reflect.apply(r6, r7, [r5]);
                      r8 = r3;
                      if (r6) {
                        r8 = r5;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      r5 = r4.alt;
      if (!(!(r5 == r1))) {
        r5 = r3;
      }
      r7 = r5;
      if (r5) {
        r4 = r5.indexOf;
        r3 = "&";
        r3 = Reflect.apply(r4, r5, [r3]);
        r0 = 0;
        r7 = r5;
        if (!(r3 < r0)) {
          r4 = r5.replace;
          r3 = make22085(r2);
          r2 = new RegExp("&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]+);", "g");
          r7 = Reflect.apply(r4, r5, [r2, r3]);
        }
      }
      r3 = "<img";
      r4 = r3;
      if (r8) {
        r6 = r8.replace;
        r5 = "&amp;";
        r2 = new RegExp("&", "g");
        r8 = Reflect.apply(r6, r8, [r2, r5]);
        r6 = r8.replace;
        r5 = "&quot;";
        r2 = new RegExp("\"", "g");
        r8 = Reflect.apply(r6, r8, [r2, r5]);
        r6 = r8.replace;
        r5 = "&lt;";
        r2 = new RegExp("<", "g");
        r8 = Reflect.apply(r6, r8, [r2, r5]);
        r6 = r8.replace;
        r5 = "&gt;";
        r2 = new RegExp(">", "g");
        r8 = Reflect.apply(r6, r8, [r2, r5]);
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = "\"";
        r2 = " src=\"";
        r2 = Reflect.apply(r6, r2, [r8, r5]);
        r4 = r3 + r2;
      }
      r3 = r4;
      if (r7) {
        r6 = r7.replace;
        r5 = "&amp;";
        r2 = new RegExp("&", "g");
        r7 = Reflect.apply(r6, r7, [r2, r5]);
        r6 = r7.replace;
        r5 = "&quot;";
        r2 = new RegExp("\"", "g");
        r7 = Reflect.apply(r6, r7, [r2, r5]);
        r6 = r7.replace;
        r5 = "&lt;";
        r2 = new RegExp("<", "g");
        r7 = Reflect.apply(r6, r7, [r2, r5]);
        r6 = r7.replace;
        r5 = "&gt;";
        r2 = new RegExp(">", "g");
        r7 = Reflect.apply(r6, r7, [r2, r5]);
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r5 = "\"";
        r2 = " alt=\"";
        r2 = Reflect.apply(r6, r2, [r7, r5]);
        r3 = r4 + r2;
      }
      r2 = ">";
      r2 = r3 + r2;
      return r2;
    }, env);
  }

  // F9670 · appendInline
  function make9670(env) {
    return H.capture(function appendInline(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r0 = arg2;
              r4 = r0.kind;
              r2 = "text";
              if (r4 === r2) { block = 767; continue; }
              r4 = r0.name;
              r2 = r4.toLowerCase;
              r9 = Reflect.apply(r2, r4, []);
              r4 = r1[9];
              r2 = void 0;
              r4 = Reflect.apply(r4, r2, [r9]);
              if (r4) { block = 765; continue; }
              r4 = r1[10];
              r4 = Reflect.apply(r4, r2, [r9]);
              if (r4) { block = 719; continue; }
              r4 = r1[11];
              r4 = Reflect.apply(r4, r2, [r9]);
              if (r4) { block = 129; continue; }
              r6 = r0.children;
              r4 = r6;
              r5 = H.begin(r4);
            case 94:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
              r6 = r5;
              if (r6 === r2) { block = 127; continue; }
              handler = 120;
              r6 = r1[32];
              r6 = Reflect.apply(r6, r2, [r3, r7]);
              block = 94; continue;
            case 120:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 127:
              handler = -1;
              return r2;
            case 129:
              handler = -1;
              r4 = "br";
              if (r9 === r4) { block = 692; continue; }
              r4 = "wbr";
              if (r9 === r4) { block = 673; continue; }
              r4 = "img";
              if (r9 === r4) { block = 645; continue; }
              r5 = r1[20];
              r4 = r0.attrs;
              r5 = Reflect.apply(r5, r2, [r9, r4]);
              r4 = r1[21];
              r6 = Reflect.apply(r4, r2, [r5]);
              r4 = "";
              r10 = r4;
              if (!r6) { block = 243; continue; }
              r5 = r1[25];
              r8 = Reflect.apply(r5, r2, [r6]);
              r5 = globalThis;
              r5 = H.globalValue("HermesInternal");
              r7 = r5.concat;
              r6 = "\"";
              r5 = " style=\"";
              r10 = Reflect.apply(r7, r5, [r8, r6]);
            case 243:
              handler = -1;
              r5 = "a";
              if (r9 === r5) { block = 377; continue; }
              r7 = r3.pushRaw;
              r5 = globalThis;
              r6 = H.globalValue("HermesInternal");
              r11 = r6.concat;
              r8 = ">";
              r6 = "<";
              r6 = Reflect.apply(r11, r6, [r9, r10, r8]);
              r6 = Reflect.apply(r7, r3, [r6]);
              r11 = r0.children;
              r6 = r11;
              r7 = H.begin(r6);
            case 308:
              handler = -1;
              r11 = r6;
              step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
              r11 = r7;
              if (r11 === r2) { block = 341; continue; }
              handler = 334;
              r11 = r1[32];
              r11 = Reflect.apply(r11, r2, [r3, r12]);
              block = 308; continue;
            case 334:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 341:
              handler = -1;
              r6 = r3.pushRaw;
              r5 = H.globalValue("HermesInternal");
              r7 = r5.concat;
              r5 = "</";
              r5 = Reflect.apply(r7, r5, [r9, r8]);
              r5 = Reflect.apply(r6, r3, [r5]);
              return r2;
            case 377:
              handler = -1;
              r6 = r1[26];
              r5 = r0.attrs;
              r5 = r5.href;
              r7 = null;
              if (!(r5 == r7)) { block = 402; continue; }
              r5 = r4;
            case 402:
              handler = -1;
              r4 = false;
              r6 = Reflect.apply(r6, r2, [r5, r4]);
              if (r6) { block = 524; continue; }
              if (!r10) { block = 458; continue; }
              r5 = r3.pushRaw;
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r8 = r4.concat;
              r7 = ">";
              r4 = "<span";
              r4 = Reflect.apply(r8, r4, [r10, r7]);
              r4 = Reflect.apply(r5, r3, [r4]);
            case 458:
              handler = -1;
              r7 = r0.children;
              r4 = r7;
              r5 = H.begin(r4);
            case 469:
              handler = -1;
              r7 = r4;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r7 = r5;
              if (r7 === r2) { block = 502; continue; }
              handler = 495;
              r7 = r1[32];
              r7 = Reflect.apply(r7, r2, [r3, r8]);
              block = 469; continue;
            case 495:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 502:
              handler = -1;
              if (!r10) { block = 522; continue; }
              r5 = r3.pushRaw;
              r4 = "</span>";
              r4 = Reflect.apply(r5, r3, [r4]);
            case 522:
              handler = -1;
              return r2;
            case 524:
              handler = -1;
              r5 = r3.pushRaw;
              r4 = r1[25];
              r16 = Reflect.apply(r4, r2, [r6]);
              r4 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r8 = r4.concat;
              r13 = ">";
              r15 = "\"";
              r17 = "<a href=\"";
              r14 = r10;
              r4 = Reflect.apply(r8, r17, [r16, r15, r14, r13]);
              r4 = Reflect.apply(r5, r3, [r4]);
              r6 = r0.children;
              r4 = r6;
              r5 = H.begin(r4);
            case 593:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
              r6 = r5;
              if (r6 === r2) { block = 626; continue; }
              handler = 619;
              r6 = r1[32];
              r6 = Reflect.apply(r6, r2, [r3, r7]);
              block = 593; continue;
            case 619:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 626:
              handler = -1;
              r5 = r3.pushRaw;
              r4 = "</a>";
              r4 = Reflect.apply(r5, r3, [r4]);
              return r2;
            case 645:
              handler = -1;
              r5 = r3.pushRaw;
              r6 = r1[31];
              r4 = r0.attrs;
              r4 = Reflect.apply(r6, r2, [r4]);
              r4 = Reflect.apply(r5, r3, [r4]);
              return r2;
            case 673:
              handler = -1;
              r5 = r3.pushRaw;
              r4 = "<wbr>";
              r4 = Reflect.apply(r5, r3, [r4]);
              return r2;
            case 692:
              handler = -1;
              r5 = r3.pushRaw;
              r4 = "<br>";
              r4 = Reflect.apply(r5, r3, [r4]);
              r4 = true;
              r3.lastWasSpace = r4;
              return r2;
            case 719:
              handler = -1;
              r6 = r0.children;
              r4 = r6;
              r5 = H.begin(r4);
            case 730:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
              r6 = r5;
              if (r6 === r2) { block = 763; continue; }
              handler = 756;
              r6 = r1[32];
              r6 = Reflect.apply(r6, r2, [r3, r7]);
              block = 730; continue;
            case 756:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 763:
              handler = -1;
              return r2;
            case 765:
              handler = -1;
              return r2;
            case 767:
              handler = -1;
              r2 = r3.pushText;
              r4 = r1[24];
              r5 = r1[7];
              r1 = r0.text;
              r0 = void 0;
              r1 = Reflect.apply(r5, r0, [r1]);
              r1 = Reflect.apply(r4, r0, [r1]);
              r1 = Reflect.apply(r2, r3, [r1]);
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

  // F9671 · renderList
  function make9671(env) {
    return H.capture(function renderList(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r17 = env;
              r5 = H.scope(env);
              r1 = arg1;
              r4 = arg2;
              r5[0] = r4;
              r2 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r3 = r1.name;
              r7 = r17[20];
              r6 = r1.name;
              r0 = r1.attrs;
              r7 = Reflect.apply(r7, r2, [r6, r0]);
              r6 = r17[22];
              r0 = r4.style;
              r0 = Reflect.apply(r6, r2, [r0, r7]);
              r5[1] = r0;
              r13 = {style: null, align: null};
              r13.style = r0;
              r0 = r0.align;
              r6 = null;
              if (!(r0 == r6)) { block = 97; continue; }
              r0 = r4.align;
            case 97:
              handler = -1;
              r12 = "ol";
              r4 = r3 === r12;
              r13.align = r0;
              r3 = [];
              r5[2] = r3;
              r0 = void 0;
              if (!r4) { block = 198; continue; }
              r6 = r1.attrs;
              r10 = r6.start;
              r0 = void 0;
              if (!r10) { block = 198; continue; }
              r7 = globalThis;
              r9 = H.globalValue("Number");
              r8 = r9.parseInt;
              r6 = 10;
              r6 = Reflect.apply(r8, r9, [r10, r6]);
              r8 = H.globalValue("Number");
              r7 = r8.isFinite;
              r7 = Reflect.apply(r7, r8, [r6]);
              r0 = void 0;
              if (!r7) { block = 198; continue; }
              r7 = 0;
              r7 = r6 > r7;
              r0 = void 0;
              if (!r7) { block = 198; continue; }
              r0 = r6;
            case 198:
              handler = -1;
              r11 = make22089(r5);
              r1 = r1.children;
              r10 = r1;
              r6 = H.begin(r10);
              r5 = 0;
              r9 = "li";
              r8 = "el";
              r7 = "ul";
              r1 = "text";
            case 238:
              handler = -1;
              r18 = r10;
              step = H.next(r6); if (step) { r18 = step.value; } else { r6 = r18 = void 0; };
              r19 = r6;
              if (r19 === r2) { block = 520; continue; }
              handler = 513;
              r16 = r18;
              r18 = r18.kind;
              if (r18 === r1) { block = 508; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r9) { block = 495; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r7) { block = 404; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r12) { block = 404; continue; }
              r19 = r17[10];
              r18 = r16;
              r18 = r18.name;
              r18 = Reflect.apply(r19, r2, [r18]);
              if (!r18) { block = 503; continue; }
              r18 = r16;
              r20 = r18.children;
              r18 = r20;
              r19 = H.begin(r18);
            case 346:
              handler = 513;
              r20 = r18;
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r21 = r19;
              if (r21 === r2) { block = 503; continue; }
              handler = 397;
              r14 = r20;
              r20 = r20.kind;
              if (!(r20 === r8)) { block = 395; continue; }
              r20 = r14;
              r20 = r20.name;
              if (!(r20 === r9)) { block = 395; continue; }
              r20 = r14;
              r20 = Reflect.apply(r11, r2, [r20]);
            case 395:
              handler = 397;
              block = 346; continue;
            case 397:
              handler = 513;
              r18 = caught;
              H.close(r19, true);
              throw r18;
            case 404:
              handler = 513;
              r19 = r17[33];
              r18 = r16;
              r18 = Reflect.apply(r19, r2, [r18, r13]);
              r15 = r18;
              r18 = r18.length;
              if (!(r18 > r5)) { block = 503; continue; }
              r18 = r15;
              r18 = r18[0];
              r18 = r18.items;
              if (!r18) { block = 503; continue; }
              r18 = r15;
              r18 = r18[0];
              r20 = r18.items;
              r18 = r20;
              r19 = H.begin(r18);
            case 462:
              handler = 513;
              r20 = r18;
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r20 = r19;
              if (r20 === r2) { block = 503; continue; }
              handler = 488;
              r20 = r3.push;
              r20 = Reflect.apply(r20, r3, [r21]);
              block = 462; continue;
            case 488:
              handler = 513;
              r18 = caught;
              H.close(r19, true);
              throw r18;
            case 495:
              handler = 513;
              r18 = r16;
              r18 = Reflect.apply(r11, r2, [r18]);
            case 503:
              handler = 513;
              block = 238; continue;
            case 508:
              handler = 513;
              block = 238; continue;
            case 513:
              handler = -1;
              r1 = caught;
              H.close(r6, true);
              throw r1;
            case 520:
              handler = -1;
              r1 = r3.length;
              if (r1 === r5) { block = 567; continue; }
              r1 = {type: "list", text: "", ordered: null, items: null};
              r1.ordered = r4;
              r1.items = r3;
              if (r0 === r2) { block = 557; continue; }
              r1.start = r0;
            case 557:
              handler = -1;
              r0 = [];
              r0[0] = r1;
              return r0;
            case 567:
              handler = -1;
              r0 = [];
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

  // F9672 · renderTable
  function make9672(env) {
    return H.capture(function renderTable(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = H.scope(env);
              r3 = arg1;
              r6 = void 0;
              r13 = void 0;
              r12 = void 0;
              r5 = r0[20];
              r4 = r3.name;
              r2 = r3.attrs;
              r4 = Reflect.apply(r5, r6, [r4, r2]);
              r2 = r0[22];
              r0 = arg2;
              r0 = r0.style;
              r0 = Reflect.apply(r2, r6, [r0, r4]);
              r1[0] = r0;
              r5 = [];
              r1[1] = r5;
              r8 = "";
              r1[2] = r8;
              r0 = make22090(r1);
              r1[3] = r0;
              r0 = make22091(r1);
              r1[4] = r0;
              r2 = make22092(r1);
              r1[5] = r2;
              r0 = false;
              r0 = Reflect.apply(r2, r6, [r3, r0]);
              r0 = [];
              r2 = r1[2];
              if (!r2) { block = 148; continue; }
              r3 = r0.push;
              r2 = {type: "para", text: null};
              r4 = r1[2];
              r2.text = r4;
              r2 = Reflect.apply(r3, r0, [r2]);
            case 148:
              handler = -1;
              r2 = r5.length;
              r11 = 0;
              if (r2 === r11) { block = 563; continue; }
              r3 = r5.filter;
              r2 = make22093(r6);
              r3 = Reflect.apply(r3, r5, [r2]);
              r1[6] = r11;
              r2 = r3.length;
              r4 = r2 > r11;
              r2 = 0;
              if (!r4) { block = 216; continue; }
              r4 = r5.indexOf;
              r3 = r3[0];
              r3 = Reflect.apply(r4, r5, [r3]);
              r1[6] = r3;
              r2 = r3;
            case 216:
              handler = -1;
              r2 = r5[r2];
              r4 = r5.filter;
              r3 = make22094(r1);
              r3 = Reflect.apply(r4, r5, [r3]);
              r4 = globalThis;
              r9 = H.globalValue("Math");
              r7 = r9.max;
              r5 = r2.cells;
              r10 = r5.length;
              r5 = [];
              r5[0] = r10;
              r14 = r3.map;
              r10 = make22095(r6);
              r17 = Reflect.apply(r14, r3, [r10]);
              r10 = 1;
              r18 = r5;
              r16 = r10;
              r14 = H.append(r18, r17, r16);
              r18 = r7;
              r17 = r5;
              r16 = r9;
              r9 = Reflect.apply(r18, r16, r17);
              r1[7] = r9;
              r5 = make22096(r1);
              r1[8] = r5;
              r4 = H.globalValue("Array");
              r7 = void 0;
              r19 = r7;
              r18 = r9;
              r4 = Reflect.construct(r4, [r18]);
              r7 = H.isObject(r4) ? r4 : r7;
              r4 = r7.fill;
              r4 = Reflect.apply(r4, r7, [r8]);
              r8 = r11 < r9;
              r7 = 0;
              if (!r8) { block = 402; continue; }
            case 364:
              handler = -1;
              r8 = r2.aligns;
              r14 = r8[r7];
              r8 = r7;
              if (!r14) { block = 394; continue; }
              r14 = r2.aligns;
              r14 = r14[r8];
              r4[r8] = r14;
            case 394:
              handler = -1;
              r7 = r8 + r10;
              if (r7 < r9) { block = 364; continue; }
            case 402:
              handler = -1;
              r7 = r3;
              r8 = H.begin(r7);
            case 408:
              handler = -1;
              r14 = r7;
              step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
              r15 = r8;
              if (r15 === r6) { block = 503; continue; }
              handler = 496;
              r13 = r14;
              r12 = 0;
              if (!(r11 < r9)) { block = 494; continue; }
            case 431:
              handler = 496;
              r14 = r12;
              r14 = r4[r14];
              if (r14) { block = 480; continue; }
              r14 = r13;
              r15 = r14.aligns;
              r14 = r12;
              r14 = r15[r14];
              if (!r14) { block = 480; continue; }
              r15 = r12;
              r14 = r13;
              r14 = r14.aligns;
              r14 = r14[r15];
              r4[r15] = r14;
            case 480:
              handler = 496;
              r14 = r12;
              r14 = r14 + r10;
              r12 = r14;
              if (r14 < r9) { block = 431; continue; }
            case 494:
              handler = 496;
              block = 408; continue;
            case 496:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 503:
              handler = -1;
              r2 = r2.cells;
              r5 = Reflect.apply(r5, r6, [r2]);
              r2 = r3.map;
              r1 = make22097(r1);
              r3 = Reflect.apply(r2, r3, [r1]);
              r2 = r0.push;
              r1 = {type: "table", text: "", header: null, align: null, rows: null};
              r1.header = r5;
              r1.align = r4;
              r1.rows = r3;
              r1 = Reflect.apply(r2, r0, [r1]);
              return r0;
            case 563:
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

  // F9673 · protectBlockStarts
  function make9673(env) {
    return H.capture(function protectBlockStarts(arg1) {
      const get_split = arg1.split;
      const value = Reflect.apply(get_split, arg1, ["\n"]);
      const get_map = value.map;
      const value2 = make22099(void 0);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const get_join = value3.join;
      return Reflect.apply(get_join, value3, ["\n"]);
    }, env);
  }

  // F9674 · blocksToMarkdown
  function make9674(env) {
    return H.capture(function blocksToMarkdown(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r2 = [];
              r0[0] = r2;
              r4 = make22100(r0);
              r1 = arg1;
              r3 = H.begin(r1);
              r0 = void 0;
            case 24:
              handler = -1;
              r5 = r1;
              step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
              r6 = r3;
              if (r6 === r0) { block = 52; continue; }
              handler = 45;
              r5 = Reflect.apply(r4, r0, [r5]);
              block = 24; continue;
            case 45:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 52:
              handler = -1;
              r1 = r2.filter;
              r0 = make22101(r0);
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.join;
              r0 = "\n\n";
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F9675 · renderBlockEl
  function make9675(env) {
    return H.capture(function renderBlockEl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = arg1;
            r6 = r3.name;
            r4 = r6.toLowerCase;
            r7 = Reflect.apply(r4, r6, []);
            r8 = r5[1];
            r6 = r8.has;
            r4 = r7.toLowerCase;
            r4 = Reflect.apply(r4, r7, []);
            r4 = Reflect.apply(r6, r8, [r4]);
            if (r4) { block = 1618; continue; }
            r6 = r5[20];
            r4 = r3.attrs;
            r1 = void 0;
            r9 = Reflect.apply(r6, r1, [r7, r4]);
            r4 = "hr";
            if (r7 === r4) { block = 1598; continue; }
            r4 = arg2;
            r8 = new RegExp("^h[1-6]$", "");
            r6 = r8.test;
            r6 = Reflect.apply(r6, r8, [r7]);
            if (r6) { block = 1264; continue; }
            r6 = "p";
            if (r7 === r6) { block = 932; continue; }
            r6 = "blockquote";
            if (r7 === r6) { block = 794; continue; }
            r6 = "ul";
            if (r7 === r6) { block = 782; continue; }
            r6 = "ol";
            if (r7 === r6) { block = 782; continue; }
            r6 = "table";
            if (r7 === r6) { block = 770; continue; }
            r6 = "pre";
            if (r7 === r6) { block = 433; continue; }
            r6 = "tr";
            if (r7 === r6) { block = 369; continue; }
            r6 = "thead";
            if (r7 === r6) { block = 369; continue; }
            r6 = "tbody";
            if (r7 === r6) { block = 369; continue; }
            r6 = "tfoot";
            if (r7 === r6) { block = 369; continue; }
            r6 = "td";
            if (r7 === r6) { block = 369; continue; }
            r6 = "th";
            if (r7 === r6) { block = 369; continue; }
            r8 = r5[4];
            r6 = r8.has;
            r6 = Reflect.apply(r6, r8, [r7]);
            if (r6) { block = 305; continue; }
            r10 = r5[2];
            r8 = r10.has;
            r6 = r7.toLowerCase;
            r6 = Reflect.apply(r6, r7, []);
            r6 = Reflect.apply(r8, r10, [r6]);
            if (r6) { block = 305; continue; }
            r6 = [];
            return r6;
          case 305:
            r8 = r5[22];
            r6 = r4.style;
            r6 = Reflect.apply(r8, r1, [r6, r9]);
            r10 = {style: null, align: null};
            r10.style = r6;
            r6 = r6.align;
            r2 = null;
            if (!(r6 == r2)) { block = 348; continue; }
            r6 = r4.align;
          case 348:
            r10.align = r6;
            r8 = r5[38];
            r6 = r3.children;
            r6 = Reflect.apply(r8, r1, [r6, r10]);
            return r6;
          case 369:
            r8 = r5[22];
            r6 = r4.style;
            r6 = Reflect.apply(r8, r1, [r6, r9]);
            r10 = {style: null, align: null};
            r10.style = r6;
            r6 = r6.align;
            r2 = null;
            if (!(r6 == r2)) { block = 412; continue; }
            r6 = r4.align;
          case 412:
            r10.align = r6;
            r8 = r5[38];
            r6 = r3.children;
            r6 = Reflect.apply(r8, r1, [r6, r10]);
            return r6;
          case 433:
            r8 = H.scope(null);
            r6 = make22098(r8);
            r8[0] = r6;
            r6 = Reflect.apply(r6, r1, [r3]);
            r12 = "";
            r10 = r12;
            if (!r6) { block = 518; continue; }
            r6 = r6.attrs;
            r11 = r6.class;
            r2 = null;
            if (!(r11 == r2)) { block = 484; continue; }
            r11 = r12;
          case 484:
            r8 = new RegExp("(?:^|\\s)(?:language|lang)-([A-Za-z0-9_+#.-]+)", "");
            r6 = r8.exec;
            r6 = Reflect.apply(r6, r8, [r11]);
            r10 = r12;
            if (!r6) { block = 518; continue; }
            r10 = r6[1];
          case 518:
            r6 = r10;
            if (r6) { block = 588; continue; }
            r8 = r3.attrs;
            r8 = r8.class;
            r6 = r10;
            if (!r8) { block = 588; continue; }
            r13 = new RegExp("(?:^|\\s)(?:language|lang)-([A-Za-z0-9_+#.-]+)", "");
            r11 = r13.exec;
            r8 = r3.attrs;
            r8 = r8.class;
            r8 = Reflect.apply(r11, r13, [r8]);
            r6 = r10;
            if (!r8) { block = 588; continue; }
            r6 = r8[1];
          case 588:
            r10 = r5[28];
            r8 = r3.children;
            r14 = Reflect.apply(r10, r1, [r8]);
            r13 = r14;
            if (!r14) { block = 663; continue; }
            r10 = r14.indexOf;
            r8 = "&";
            r8 = Reflect.apply(r10, r14, [r8]);
            r0 = 0;
            r13 = r14;
            if (r8 < r0) { block = 663; continue; }
            r11 = r14.replace;
            r10 = make22085(r5);
            r8 = new RegExp("&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]+);", "g");
            r13 = Reflect.apply(r11, r14, [r8, r10]);
          case 663:
            r11 = r13.replace;
            r10 = "\n";
            r8 = new RegExp("\\r\\n?", "g");
            r11 = Reflect.apply(r11, r13, [r8, r10]);
            r10 = r11.replace;
            r8 = new RegExp("^\\n", "");
            r11 = Reflect.apply(r10, r11, [r8, r12]);
            r10 = r11.replace;
            r8 = new RegExp("\\n$", "");
            r10 = Reflect.apply(r10, r11, [r8, r12]);
            r8 = {type: "code", text: null, lang: null};
            r8.text = r10;
            r8.lang = r6;
            r6 = [];
            r6[0] = r8;
            return r6;
          case 770:
            r6 = r5[34];
            r6 = Reflect.apply(r6, r1, [r3, r4]);
            return r6;
          case 782:
            r6 = r5[33];
            r6 = Reflect.apply(r6, r1, [r3, r4]);
            return r6;
          case 794:
            r8 = r5[22];
            r6 = r4.style;
            r6 = Reflect.apply(r8, r1, [r6, r9]);
            r11 = {style: null, align: null};
            r11.style = r6;
            r8 = r6.align;
            r2 = null;
            if (!(r8 == r2)) { block = 837; continue; }
            r8 = r4.align;
          case 837:
            r11.align = r8;
            r10 = r5[38];
            r8 = r3.children;
            r10 = Reflect.apply(r10, r1, [r8, r11]);
            r8 = r5[36];
            r10 = Reflect.apply(r8, r1, [r10]);
            r8 = r10.trim;
            r8 = Reflect.apply(r8, r10, []);
            if (r8) { block = 883; continue; }
            r8 = [];
            return r8;
          case 883:
            r8 = {type: "quote", text: null};
            r8.text = r10;
            r6 = r6.align;
            if (!(r6 == r2)) { block = 913; continue; }
            r6 = r4.align;
          case 913:
            if (!r6) { block = 922; continue; }
            r8.textAlign = r6;
          case 922:
            r6 = [];
            r6[0] = r8;
            return r6;
          case 932:
            r8 = r5[30];
            r6 = r3.children;
            r8 = Reflect.apply(r8, r1, [r6]);
            r6 = r8.trim;
            r16 = Reflect.apply(r6, r8, []);
            r2 = null;
            r10 = null;
            if (!r16) { block = 1242; continue; }
            r8 = r5[22];
            r6 = r4.style;
            r13 = Reflect.apply(r8, r1, [r6, r9]);
            r8 = r13.align;
            if (!(r8 == r2)) { block = 996; continue; }
            r8 = r4.align;
          case 996:
            r11 = r5[21];
            r12 = r13.align;
            r6 = r13;
            if (r12 === r1) { block = 1037; continue; }
            r12 = {};
            r20 = r12;
            r19 = r13;
            r13 = H.spread(r20, r19);
            r13 = "align";
            r2 = delete r12[r13];
            r6 = r12;
          case 1037:
            r14 = Reflect.apply(r11, r1, [r6]);
            r11 = r16;
            if (!r14) { block = 1213; continue; }
            r13 = r14.replace;
            r12 = "&amp;";
            r6 = new RegExp("&", "g");
            r14 = Reflect.apply(r13, r14, [r6, r12]);
            r13 = r14.replace;
            r12 = "&quot;";
            r6 = new RegExp("\"", "g");
            r14 = Reflect.apply(r13, r14, [r6, r12]);
            r13 = r14.replace;
            r12 = "&lt;";
            r6 = new RegExp("<", "g");
            r14 = Reflect.apply(r13, r14, [r6, r12]);
            r13 = r14.replace;
            r12 = "&gt;";
            r6 = new RegExp(">", "g");
            r20 = Reflect.apply(r13, r14, [r6, r12]);
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r14 = r6.concat;
            r17 = "</span>";
            r19 = "\">";
            r21 = "<span style=\"";
            r18 = r16;
            r11 = Reflect.apply(r14, r21, [r20, r19, r18, r17]);
          case 1213:
            r6 = {type: "para", text: null};
            r6.text = r11;
            r10 = r6;
            if (!r8) { block = 1242; continue; }
            r6.textAlign = r8;
            r10 = r6;
          case 1242:
            if (r10) { block = 1251; continue; }
            r6 = [];
            block = 1262; continue;
          case 1251:
            r8 = [];
            r8[0] = r10;
            r6 = r8;
          case 1262:
            return r6;
          case 1264:
            r8 = r5[22];
            r6 = r4.style;
            r9 = Reflect.apply(r8, r1, [r6, r9]);
            r6 = r5[30];
            r3 = r3.children;
            r6 = Reflect.apply(r6, r1, [r3]);
            r3 = r6.trim;
            r11 = Reflect.apply(r3, r6, []);
            if (r11) { block = 1311; continue; }
            r3 = [];
            return r3;
          case 1311:
            r3 = r9.align;
            r2 = null;
            if (!(r3 == r2)) { block = 1329; continue; }
            r3 = r4.align;
          case 1329:
            r4 = {type: "heading", level: null, text: null};
            r6 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r7[1];
            r7 = Reflect.apply(r8, r1, [r7]);
            r4.level = r7;
            r7 = r5[21];
            r8 = r9.align;
            r5 = r9;
            if (r8 === r1) { block = 1401; continue; }
            r8 = {};
            r20 = r8;
            r19 = r9;
            r9 = H.spread(r20, r19);
            r9 = "align";
            r2 = delete r8[r9];
            r5 = r8;
          case 1401:
            r10 = Reflect.apply(r7, r1, [r5]);
            r5 = r11;
            if (!r10) { block = 1575; continue; }
            r9 = r10.replace;
            r8 = "&amp;";
            r7 = new RegExp("&", "g");
            r10 = Reflect.apply(r9, r10, [r7, r8]);
            r9 = r10.replace;
            r8 = "&quot;";
            r7 = new RegExp("\"", "g");
            r10 = Reflect.apply(r9, r10, [r7, r8]);
            r9 = r10.replace;
            r8 = "&lt;";
            r7 = new RegExp("<", "g");
            r10 = Reflect.apply(r9, r10, [r7, r8]);
            r9 = r10.replace;
            r8 = "&gt;";
            r7 = new RegExp(">", "g");
            r20 = Reflect.apply(r9, r10, [r7, r8]);
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r17 = "</span>";
            r19 = "\">";
            r21 = "<span style=\"";
            r18 = r11;
            r5 = Reflect.apply(r9, r21, [r20, r19, r18, r17]);
          case 1575:
            r4.text = r5;
            if (!r3) { block = 1588; continue; }
            r4.textAlign = r3;
          case 1588:
            r3 = [];
            r3[0] = r4;
            return r3;
          case 1598:
            r3 = [];
            r4 = {type: "hr", text: ""};
            r3[0] = r4;
            return r3;
          case 1618:
            r3 = [];
            return r3;
        }
      }
    }, env);
  }

  // F9676 · renderBlockNodes
  function make9676(env) {
    return H.capture(function renderBlockNodes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r8 = H.scope(env);
              r7 = arg2;
              r8[0] = r7;
              r2 = void 0;
              r10 = void 0;
              r9 = void 0;
              r0 = [];
              r8[1] = r0;
              r1 = r11[27];
              r1 = Reflect.apply(r1, r2, []);
              r8[2] = r1;
              r1 = make22102(r8);
              r6 = arg1;
              r4 = H.begin(r6);
              r3 = "text";
            case 54:
              handler = -1;
              r12 = r6;
              step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
              r13 = r4;
              if (r13 === r2) { block = 263; continue; }
              handler = 256;
              r10 = r12;
              r12 = r12.kind;
              if (r12 === r3) { block = 210; continue; }
              r12 = r10;
              r13 = r12.name;
              r12 = r13.toLowerCase;
              r13 = Reflect.apply(r12, r13, []);
              r9 = r13;
              r12 = r11[9];
              r12 = Reflect.apply(r12, r2, [r13]);
              if (r12) { block = 205; continue; }
              r13 = r11[10];
              r12 = r9;
              r12 = Reflect.apply(r13, r2, [r12]);
              if (r12) { block = 152; continue; }
              r14 = r11[32];
              r13 = r8[2];
              r12 = r10;
              r12 = Reflect.apply(r14, r2, [r13, r12]);
              block = 200; continue;
            case 152:
              handler = 256;
              r12 = Reflect.apply(r1, r2, []);
              r13 = r0.push;
              r14 = r11[37];
              r12 = r10;
              r18 = Reflect.apply(r14, r2, [r12, r7]);
              r12 = [];
              r19 = r12;
              r17 = 0;
              r14 = H.append(r19, r18, r17);
              r19 = r13;
              r18 = r12;
              r17 = r0;
              r12 = Reflect.apply(r19, r17, r18);
            case 200:
              handler = 256;
              block = 54; continue;
            case 205:
              handler = 256;
              block = 54; continue;
            case 210:
              handler = 256;
              r14 = r8[2];
              r13 = r14.pushText;
              r15 = r11[24];
              r16 = r11[7];
              r12 = r10;
              r12 = r12.text;
              r12 = Reflect.apply(r16, r2, [r12]);
              r12 = Reflect.apply(r15, r2, [r12]);
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 54; continue;
            case 256:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 263:
              handler = -1;
              r1 = Reflect.apply(r1, r2, []);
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

  // F9677 · parseHtmlBlocks
  function make9677(env) {
    return H.capture(function parseHtmlBlocks(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r33 = arg1;
            r17 = [];
            if (r33) { block = 12; continue; }
            return r17;
          case 12:
            r15 = env;
            r16 = {kind: "el", name: "#root", attrs: null, children: null};
            r18 = {};
            r16.attrs = r18;
            r16.children = r17;
            r17 = [];
            r17[0] = r16;
            r18 = r33.length;
            r6 = 0;
            r13 = r6 < r18;
            r32 = "";
            r31 = "<";
            r4 = 1;
            r5 = -1;
            r30 = "\\";
            r7 = 3;
            r9 = 4;
            r29 = "-->";
            r10 = 9;
            r28 = "]]>";
            r8 = 2;
            r27 = ">";
            r11 = void 0;
            r26 = "?";
            r25 = "!";
            r24 = "<![CDATA[";
            r23 = "<!--";
            r22 = "/";
            r21 = r32;
            r19 = 0;
            r20 = r21;
            if (!r13) { block = 1238; continue; }
          case 153:
            r34 = r33[r19];
            r38 = r21;
            r18 = r19;
            if (r34 === r31) { block = 184; continue; }
            r34 = r33[r18];
            r35 = r38 + r34;
            r34 = r18 + r4;
            block = 1217; continue;
          case 184:
            r36 = r18 + r4;
            r37 = r33[r36];
            r36 = false;
            if (r37 === r22) { block = 334; continue; }
            r0 = r18 - r4;
            r0 = r0 - r6;
            r1 = 0;
            if (!(r6 <= r0)) { block = 276; continue; }
            r0 = r18 - r4;
            r0 = r0 - r6;
            r37 = r33[r0];
            r0 = 0;
            r1 = 0;
            if (!(r37 === r30)) { block = 276; continue; }
          case 235:
            r2 = r0 + r4;
            r3 = r18 - r4;
            r3 = r3 - r2;
            r1 = r2;
            if (!(r6 <= r3)) { block = 276; continue; }
            r3 = r18 - r4;
            r3 = r3 - r2;
            r37 = r33[r3];
            r0 = r2;
            r1 = r0;
            if (r37 === r30) { block = 235; continue; }
          case 276:
            r36 = false;
            if (r1 === r6) { block = 334; continue; }
            r0 = r1 % r8;
            r36 = false;
            if (r0 === r6) { block = 334; continue; }
            r0 = r18 - r4;
            r0 = r0 - r1;
            r36 = true;
            if (r0 < r6) { block = 334; continue; }
            r40 = new RegExp("[\\s>（(【\\[「『\"'“”‘’]", "");
            r39 = r40.test;
            r37 = r33[r0];
            r36 = Reflect.apply(r39, r40, [r37]);
          case 334:
            if (r36) { block = 1181; continue; }
            r36 = r33.startsWith;
            r36 = Reflect.apply(r36, r33, [r23, r18]);
            if (r36) { block = 1092; continue; }
            r36 = r33.startsWith;
            r36 = Reflect.apply(r36, r33, [r24, r18]);
            if (r36) { block = 1000; continue; }
            r36 = r18 + r4;
            r36 = r33[r36];
            if (r36 === r25) { block = 908; continue; }
            r36 = r18 + r4;
            r36 = r33[r36];
            if (r36 === r26) { block = 908; continue; }
            r36 = r15[12];
            r36 = Reflect.apply(r36, r11, [r33, r18]);
            if (r36) { block = 430; continue; }
            r35 = r38 + r31;
            r34 = r18 + r4;
            block = 1217; continue;
          case 430:
            r37 = r38;
            if (!r38) { block = 481; continue; }
            r39 = r17.length;
            r0 = r39 - r4;
            r39 = r17[r0];
            r41 = r39.children;
            r40 = r41.push;
            r39 = {kind: "text", text: null};
            r39.text = r38;
            r39 = Reflect.apply(r40, r41, [r39]);
            r37 = r32;
          case 481:
            r39 = r36.tag;
            r36 = r36.end;
            r40 = r39.closing;
            if (r40) { block = 827; continue; }
            r43 = r39.name;
            r42 = r15[1];
            r41 = r42.has;
            r40 = r43.toLowerCase;
            r40 = Reflect.apply(r40, r43, []);
            r40 = Reflect.apply(r41, r42, [r40]);
            if (r40) { block = 767; continue; }
            r41 = r17.map;
            r40 = make22088(r11);
            r41 = Reflect.apply(r41, r17, [r40]);
            r40 = r41.slice;
            r41 = Reflect.apply(r40, r41, [r4]);
            r42 = r15[15];
            r40 = r39.name;
            r13 = Reflect.apply(r42, r11, [r41, r40]);
            r40 = r17.length;
            r0 = r40 - r4;
            r40 = r41.length;
            if (!(r0 > r40)) { block = 623; continue; }
          case 595:
            r40 = r17.pop;
            r40 = Reflect.apply(r40, r17, []);
            r40 = r17.length;
            r0 = r40 - r4;
            r40 = r41.length;
            if (r0 > r40) { block = 595; continue; }
          case 623:
            r41 = {kind: "el", name: null, attrs: null, children: null};
            r40 = r39.name;
            r41.name = r40;
            r40 = r39.attrs;
            r41.attrs = r40;
            r40 = [];
            r41.children = r40;
            r40 = r17.length;
            r0 = r40 - r4;
            r40 = r17[r0];
            r42 = r40.children;
            r40 = r42.push;
            r40 = Reflect.apply(r40, r42, [r41]);
            r40 = r39.selfClosing;
            r35 = r37;
            r34 = r36;
            if (r40) { block = 1217; continue; }
            r44 = r39.name;
            r43 = r15[0];
            r42 = r43.has;
            r40 = r44.toLowerCase;
            r40 = Reflect.apply(r40, r44, []);
            r40 = Reflect.apply(r42, r43, [r40]);
            r35 = r37;
            r34 = r36;
            if (r40) { block = 1217; continue; }
            r40 = r17.push;
            r40 = Reflect.apply(r40, r17, [r41]);
            r35 = r37;
            r34 = r36;
            block = 1217; continue;
          case 767:
            r40 = r39.selfClosing;
            r35 = r37;
            r34 = r36;
            if (r40) { block = 1217; continue; }
            r41 = r15[16];
            r40 = r39.name;
            r41 = Reflect.apply(r41, r11, [r33, r36, r40]);
            if (r41) { block = 811; continue; }
            r40 = r33.length;
            block = 816; continue;
          case 811:
            r40 = r41.end;
          case 816:
            r34 = r40;
            r35 = r37;
            block = 1217; continue;
          case 827:
            r40 = r17.length;
            r1 = r40 - r4;
            r0 = r5;
            if (!(r4 <= r1)) { block = 878; continue; }
          case 843:
            r40 = r17[r1];
            r41 = r40.name;
            r40 = r39.name;
            r2 = r1;
            r0 = r2;
            if (r41 === r40) { block = 878; continue; }
            r1 = r2 - r4;
            r0 = r5;
            if (r4 <= r1) { block = 843; continue; }
          case 878:
            r35 = r37;
            r34 = r36;
            if (!(r6 < r0)) { block = 1217; continue; }
            r17.length = r0;
            r35 = r37;
            r34 = r36;
            block = 1217; continue;
          case 908:
            r37 = r38;
            if (!r38) { block = 959; continue; }
            r36 = r17.length;
            r0 = r36 - r4;
            r36 = r17[r0];
            r40 = r36.children;
            r39 = r40.push;
            r36 = {kind: "text", text: null};
            r36.text = r38;
            r36 = Reflect.apply(r39, r40, [r36]);
            r37 = r32;
          case 959:
            r39 = r33.indexOf;
            r36 = r18 + r8;
            r36 = Reflect.apply(r39, r33, [r27, r36]);
            if (r36 < r6) { block = 984; continue; }
            r36 = r36 + r4;
            block = 989; continue;
          case 984:
            r36 = r33.length;
          case 989:
            r34 = r36;
            r35 = r37;
            block = 1217; continue;
          case 1000:
            r37 = r38;
            if (!r38) { block = 1051; continue; }
            r36 = r17.length;
            r0 = r36 - r4;
            r36 = r17[r0];
            r40 = r36.children;
            r39 = r40.push;
            r36 = {kind: "text", text: null};
            r36.text = r38;
            r36 = Reflect.apply(r39, r40, [r36]);
            r37 = r32;
          case 1051:
            r39 = r33.indexOf;
            r36 = r18 + r10;
            r36 = Reflect.apply(r39, r33, [r28, r36]);
            if (r36 < r6) { block = 1076; continue; }
            r36 = r36 + r7;
            block = 1081; continue;
          case 1076:
            r36 = r33.length;
          case 1081:
            r34 = r36;
            r35 = r37;
            block = 1217; continue;
          case 1092:
            r37 = r38;
            if (!r38) { block = 1143; continue; }
            r36 = r17.length;
            r0 = r36 - r4;
            r36 = r17[r0];
            r40 = r36.children;
            r39 = r40.push;
            r36 = {kind: "text", text: null};
            r36.text = r38;
            r36 = Reflect.apply(r39, r40, [r36]);
            r37 = r32;
          case 1143:
            r39 = r33.indexOf;
            r36 = r18 + r9;
            r36 = Reflect.apply(r39, r33, [r29, r36]);
            if (r36 < r6) { block = 1168; continue; }
            r36 = r36 + r7;
            block = 1173; continue;
          case 1168:
            r36 = r33.length;
          case 1173:
            r34 = r36;
            r35 = r37;
            block = 1217; continue;
          case 1181:
            r36 = r38.endsWith;
            r37 = Reflect.apply(r36, r38, [r30]);
            r36 = r38;
            if (!r37) { block = 1209; continue; }
            r37 = r38.slice;
            r36 = Reflect.apply(r37, r38, [r6, r5]);
          case 1209:
            r35 = r36 + r31;
            r34 = r18 + r4;
          case 1217:
            r18 = r33.length;
            r21 = r35;
            r19 = r34;
            r20 = r21;
            if (r19 < r18) { block = 153; continue; }
          case 1238:
            if (!r20) { block = 1283; continue; }
            r18 = r17.length;
            r4 = r18 - r4;
            r17 = r17[r4];
            r19 = r17.children;
            r18 = r19.push;
            r17 = {kind: "text", text: null};
            r17.text = r20;
            r17 = Reflect.apply(r18, r19, [r17]);
          case 1283:
            r17 = r16.children;
            r16 = r15[38];
            r15 = {};
            r15 = Reflect.apply(r16, r11, [r17, r15]);
            return r15;
        }
      }
    }, env);
  }

  // F22085
  function make22085(env) {
    return H.capture(function fn22085(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r7 = arg2;
              r2 = r7[0];
              r1 = "#";
              if (r2 === r1) { block = 59; continue; }
              r1 = env;
              r4 = r1[6];
              r1 = r4[r7];
              r2 = null;
              if (!(r1 == r2)) { block = 50; continue; }
              r3 = r7.toLowerCase;
              r3 = Reflect.apply(r3, r7, []);
              r1 = r4[r3];
            case 50:
              handler = -1;
              if (!(r1 == r2)) { block = 57; continue; }
              r1 = r0;
            case 57:
              handler = -1;
              return r1;
            case 59:
              handler = -1;
              r2 = r7[1];
              r1 = "x";
              r6 = r2 === r1;
              if (r6) { block = 86; continue; }
              r2 = r7[1];
              r1 = "X";
              r6 = r2 === r1;
            case 86:
              handler = -1;
              r1 = globalThis;
              r5 = H.globalValue("Number");
              r4 = r5.parseInt;
              r3 = r7.slice;
              r2 = 1;
              if (!r6) { block = 114; continue; }
              r2 = 2;
            case 114:
              handler = -1;
              r3 = Reflect.apply(r3, r7, [r2]);
              r2 = 10;
              if (!r6) { block = 128; continue; }
              r2 = 16;
            case 128:
              handler = -1;
              r3 = Reflect.apply(r4, r5, [r3, r2]);
              r4 = H.globalValue("Number");
              r2 = r4.isFinite;
              r2 = Reflect.apply(r2, r4, [r3]);
              if (!r2) { block = 214; continue; }
              r2 = 0;
              if (r3 <= r2) { block = 214; continue; }
              r2 = 1114111;
              if (r3 > r2) { block = 214; continue; }
              r2 = 55296;
              if (!(r3 >= r2)) { block = 189; continue; }
              r2 = 57343;
              if (r3 <= r2) { block = 212; continue; }
            case 189:
              handler = 208;
              r2 = H.globalValue("String");
              r1 = r2.fromCodePoint;
              r1 = Reflect.apply(r1, r2, [r3]);
              handler = -1;
              return r1;
            case 208:
              handler = -1;
              r1 = caught;
              return r0;
            case 212:
              handler = -1;
              return r0;
            case 214:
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

  // F22086 · pushText
  function make22086(env) {
    return H.capture(function pushText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.replace;
            r5 = " ";
            r2 = new RegExp("\\s+", "g");
            r6 = Reflect.apply(r3, r4, [r2, r5]);
            if (r6) { block = 39; continue; }
            r1 = void 0;
            return r1;
          case 39:
            r2 = env;
            r3 = r6.startsWith;
            r3 = Reflect.apply(r3, r6, [r5]);
            r4 = r6;
            if (!r3) { block = 96; continue; }
            r3 = r2[0];
            r7 = r3.hasText;
            if (!r7) { block = 83; continue; }
            r3 = r3.lastWasSpace;
            r4 = r6;
            if (!r3) { block = 96; continue; }
          case 83:
            r3 = r6.slice;
            r0 = 1;
            r4 = Reflect.apply(r3, r6, [r0]);
          case 96:
            if (r4) { block = 103; continue; }
            r1 = void 0;
            return r1;
          case 103:
            r3 = r2[0];
            r2 = r3.s;
            r2 = r2 + r4;
            r3.s = r2;
            r1 = true;
            r3.hasText = r1;
            r2 = r4.endsWith;
            r2 = Reflect.apply(r2, r4, [r5]);
            r3.lastWasSpace = r2;
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F22087 · pushRaw
  function make22087(env) {
    return H.capture(function pushRaw(arg1) {
      const value = env[0];
      const get_s = value.s;
      const value2 = get_s + arg1;
      value.s = value2;
      return void 0;
    }, env);
  }

  // F22088
  function make22088(env) {
    return H.capture(function fn22088(arg1) {
      return arg1.name;
    }, env);
  }

  // F22089 · addLi
  function make22089(env) {
    return H.capture(function addLi(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r7 = arg1;
              r0 = void 0;
              r6 = void 0;
              r5 = void 0;
              r4 = void 0;
              r2 = void 0;
              r24 = void 0;
              r23 = void 0;
              r22 = void 0;
              r3 = env.p;
              r10 = r3[22];
              r9 = r1[1];
              r11 = r3[20];
              r8 = r7.attrs;
              r21 = "li";
              r8 = Reflect.apply(r11, r0, [r21, r8]);
              r8 = Reflect.apply(r10, r0, [r9, r8]);
              r20 = {style: null, align: null};
              r20.style = r8;
              r9 = r8.align;
              r10 = null;
              if (!(r9 == r10)) { block = 93; continue; }
              r10 = r1[0];
              r9 = r10.align;
            case 93:
              handler = -1;
              r20.align = r9;
              r9 = r3[27];
              r6 = Reflect.apply(r9, r0, []);
              r10 = [];
              r5 = [];
              r7 = r7.children;
              r19 = r7;
              r11 = H.begin(r19);
              r18 = "list";
              r7 = 0;
              r17 = "code";
              r16 = "heading";
              r15 = "para";
              r14 = "br";
              r13 = "el";
              r12 = "ol";
              r9 = "ul";
            case 168:
              handler = -1;
              r25 = r19;
              step = H.next(r11); if (step) { r25 = step.value; } else { r11 = r25 = void 0; };
              r26 = r11;
              if (r26 === r0) { block = 821; continue; }
              handler = 814;
              r24 = r25;
              r25 = r25.kind;
              if (!(r25 === r13)) { block = 227; continue; }
              r25 = r24;
              r25 = r25.name;
              if (r25 === r9) { block = 644; continue; }
              r25 = r24;
              r25 = r25.name;
              if (r25 === r12) { block = 644; continue; }
            case 227:
              handler = 814;
              r25 = r24;
              r25 = r25.kind;
              if (!(r25 === r13)) { block = 623; continue; }
              r26 = r3[10];
              r25 = r24;
              r25 = r25.name;
              r25 = Reflect.apply(r26, r0, [r25]);
              if (!r25) { block = 623; continue; }
              r26 = r3[9];
              r25 = r24;
              r25 = r25.name;
              r25 = Reflect.apply(r26, r0, [r25]);
              if (r25) { block = 623; continue; }
              r25 = r24;
              r25 = r25.name;
              if (r25 === r21) { block = 623; continue; }
              r25 = r24;
              r25 = r25.name;
              if (r25 === r14) { block = 623; continue; }
              r25 = r6;
              r26 = r25.s;
              r25 = r26.trim;
              r25 = Reflect.apply(r25, r26, []);
              if (!r25) { block = 373; continue; }
              r26 = r10.push;
              r25 = r6;
              r27 = r25.s;
              r25 = r27.trim;
              r25 = Reflect.apply(r25, r27, []);
              r25 = Reflect.apply(r26, r10, [r25]);
              r25 = r3[27];
              r6 = Reflect.apply(r25, r0, []);
            case 373:
              handler = 814;
              r26 = r3[37];
              r25 = r24;
              r27 = Reflect.apply(r26, r0, [r25, r20]);
              r25 = r27;
              r26 = H.begin(r25);
            case 392:
              handler = 814;
              r27 = r25;
              step = H.next(r26); if (step) { r27 = step.value; } else { r26 = r27 = void 0; };
              r28 = r26;
              if (r28 === r0) { block = 809; continue; }
              handler = 616;
              r22 = r27;
              r27 = r27.type;
              if (r27 === r15) { block = 564; continue; }
              r27 = r22;
              r27 = r27.type;
              if (r27 === r16) { block = 564; continue; }
              r27 = r22;
              r27 = r27.type;
              if (r27 === r17) { block = 524; continue; }
              r27 = r22;
              r27 = r27.type;
              if (!(r27 === r18)) { block = 611; continue; }
              r27 = r22;
              r27 = r27.items;
              if (!r27) { block = 611; continue; }
              r29 = r5;
              r28 = r29.concat;
              r27 = r22;
              r27 = r27.items;
              r5 = Reflect.apply(r28, r29, [r27]);
              r27 = r4;
              if (!(r27 === r0)) { block = 611; continue; }
              r27 = r22;
              r4 = r27.ordered;
              r2 = r27.start;
              block = 611; continue;
            case 524:
              handler = 616;
              r27 = r22;
              r27 = r27.text;
              if (!r27) { block = 611; continue; }
              r28 = r10.push;
              r29 = r3[24];
              r27 = r22;
              r27 = r27.text;
              r27 = Reflect.apply(r29, r0, [r27]);
              r27 = Reflect.apply(r28, r10, [r27]);
              block = 611; continue;
            case 564:
              handler = 616;
              r27 = r22;
              r28 = r27.text;
              r27 = r28.trim;
              r27 = Reflect.apply(r27, r28, []);
              if (!r27) { block = 611; continue; }
              r28 = r10.push;
              r27 = r22;
              r29 = r27.text;
              r27 = r29.trim;
              r27 = Reflect.apply(r27, r29, []);
              r27 = Reflect.apply(r28, r10, [r27]);
            case 611:
              handler = 616;
              block = 392; continue;
            case 616:
              handler = 814;
              r25 = caught;
              H.close(r26, true);
              throw r25;
            case 623:
              handler = 814;
              r27 = r3[32];
              r26 = r6;
              r25 = r24;
              r25 = Reflect.apply(r27, r0, [r26, r25]);
              block = 809; continue;
            case 644:
              handler = 814;
              r25 = r6;
              r26 = r25.s;
              r25 = r26.trim;
              r25 = Reflect.apply(r25, r26, []);
              if (!r25) { block = 691; continue; }
              r26 = r10.push;
              r25 = r6;
              r27 = r25.s;
              r25 = r27.trim;
              r25 = Reflect.apply(r25, r27, []);
              r25 = Reflect.apply(r26, r10, [r25]);
            case 691:
              handler = 814;
              r25 = r3[27];
              r6 = Reflect.apply(r25, r0, []);
              r26 = r3[33];
              r25 = r24;
              r25 = Reflect.apply(r26, r0, [r25, r20]);
              r23 = r25;
              r25 = r25.length;
              if (!(r25 > r7)) { block = 809; continue; }
              r25 = r23;
              r25 = r25[0];
              r25 = r25.type;
              if (!(r25 === r18)) { block = 809; continue; }
              r25 = r23;
              r25 = r25[0];
              r25 = r25.items;
              if (!r25) { block = 809; continue; }
              r25 = r23;
              r25 = r25[0];
              r27 = r25.items;
              r26 = r5;
              r25 = r26.concat;
              r5 = Reflect.apply(r25, r26, [r27]);
              r25 = r4;
              if (!(r25 === r0)) { block = 809; continue; }
              r25 = r23;
              r26 = r25[0];
              r4 = r26.ordered;
              r25 = r25[0];
              r2 = r25.start;
            case 809:
              handler = 814;
              block = 168; continue;
            case 814:
              handler = -1;
              r9 = caught;
              H.close(r11, true);
              throw r9;
            case 821:
              handler = -1;
              r9 = r6;
              r11 = r9.s;
              r9 = r11.trim;
              r9 = Reflect.apply(r9, r11, []);
              if (!r9) { block = 865; continue; }
              r9 = r10.push;
              r11 = r6.s;
              r6 = r11.trim;
              r6 = Reflect.apply(r6, r11, []);
              r6 = Reflect.apply(r9, r10, [r6]);
            case 865:
              handler = -1;
              r6 = r3[29];
              r9 = r10.filter;
              r3 = globalThis;
              r3 = H.globalValue("Boolean");
              r10 = Reflect.apply(r9, r10, [r3]);
              r9 = r10.join;
              r3 = " ";
              r3 = Reflect.apply(r9, r10, [r3]);
              r6 = Reflect.apply(r6, r0, [r3, r8]);
              r3 = {text: null};
              r3.text = r6;
              r6 = r5;
              r6 = r6.length;
              if (!(r6 > r7)) { block = 961; continue; }
              r3.children = r5;
              r5 = r4;
              if (r5 === r0) { block = 948; continue; }
              r3.childOrdered = r4;
            case 948:
              handler = -1;
              r4 = r2;
              if (r4 === r0) { block = 961; continue; }
              r3.childStart = r2;
            case 961:
              handler = -1;
              r2 = r1[2];
              r1 = r2.push;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F22090 · cellInfo
  function make22090(env) {
    return H.capture(function cellInfo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r4 = void 0;
              r7 = void 0;
              r1 = env.p;
              r5 = r1[22];
              r0 = env;
              r2 = r0[0];
              r8 = r1[20];
              r6 = r3.name;
              r0 = r3.attrs;
              r0 = Reflect.apply(r8, r4, [r6, r0]);
              r0 = Reflect.apply(r5, r4, [r2, r0]);
              r2 = r1[27];
              r2 = Reflect.apply(r2, r4, []);
              r3 = r3.children;
              r6 = r3;
              r5 = H.begin(r6);
              r3 = "el";
            case 73:
              handler = -1;
              r8 = r6;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r4) { block = 190; continue; }
              handler = 183;
              r7 = r8;
              r8 = r8.kind;
              if (!(r8 === r3)) { block = 119; continue; }
              r9 = r1[10];
              r8 = r7;
              r8 = r8.name;
              r8 = Reflect.apply(r9, r4, [r8]);
              if (r8) { block = 134; continue; }
            case 119:
              handler = 183;
              r9 = r1[32];
              r8 = r7;
              r8 = Reflect.apply(r9, r4, [r2, r8]);
              block = 181; continue;
            case 134:
              handler = 183;
              r8 = r7;
              r10 = r8.children;
              r8 = r10;
              r9 = H.begin(r8);
            case 148:
              handler = 183;
              r10 = r8;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r10 = r9;
              if (r10 === r4) { block = 181; continue; }
              handler = 174;
              r10 = r1[32];
              r10 = Reflect.apply(r10, r4, [r2, r11]);
              block = 148; continue;
            case 174:
              handler = 183;
              r8 = caught;
              H.close(r9, true);
              throw r8;
            case 181:
              handler = 183;
              block = 73; continue;
            case 183:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 190:
              handler = -1;
              r3 = r1[29];
              r5 = r2.s;
              r2 = r5.trim;
              r2 = Reflect.apply(r2, r5, []);
              r1 = r1[23];
              r1 = Reflect.apply(r1, r4, [r0]);
              r2 = Reflect.apply(r3, r4, [r2, r1]);
              r3 = r0.align;
              r1 = "left";
              if (r3 === r1) { block = 272; continue; }
              r3 = r0.align;
              r1 = "center";
              if (r3 === r1) { block = 272; continue; }
              r3 = r0.align;
              r1 = "";
              r0 = "right";
              if (!(r3 === r0)) { block = 272; continue; }
              r1 = r0;
            case 272:
              handler = -1;
              r0 = {text: null, align: null};
              r0.text = r2;
              r0.align = r1;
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

  // F22091 · collectTr
  function make22091(env) {
    return H.capture(function collectTr(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r9 = void 0;
              r6 = [];
              r5 = [];
              r2 = arg1;
              r2 = r2.children;
              r8 = r2;
              r3 = H.begin(r8);
              r7 = "th";
              r4 = "td";
              r2 = "text";
            case 45:
              handler = -1;
              r10 = r8;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r0) { block = 149; continue; }
              handler = 142;
              r9 = r10;
              r10 = r10.kind;
              if (r10 === r2) { block = 140; continue; }
              r10 = r9;
              r10 = r10.name;
              if (r10 === r4) { block = 95; continue; }
              r10 = r9;
              r10 = r10.name;
              if (!(r10 === r7)) { block = 138; continue; }
            case 95:
              handler = 142;
              r11 = r1[3];
              r10 = r9;
              r10 = Reflect.apply(r11, r0, [r10]);
              r12 = r6.push;
              r11 = r10.text;
              r11 = Reflect.apply(r12, r6, [r11]);
              r11 = r5.push;
              r10 = r10.align;
              r10 = Reflect.apply(r11, r5, [r10]);
            case 138:
              handler = 142;
              block = 45; continue;
            case 140:
              handler = 142;
              block = 45; continue;
            case 142:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 149:
              handler = -1;
              r3 = r6.length;
              r2 = 0;
              if (!(r3 > r2)) { block = 199; continue; }
              r4 = arg2;
              r3 = r1[1];
              r2 = r3.push;
              r1 = {cells: null, aligns: null, fromHead: null};
              r1.cells = r6;
              r1.aligns = r5;
              r1.fromHead = r4;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 199:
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

  // F22092 · walk
  function make22092(env) {
    return H.capture(function walk(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r17 = env;
              r14 = arg2;
              r0 = void 0;
              r16 = void 0;
              r15 = void 0;
              r1 = arg1;
              r1 = r1.children;
              r13 = r1;
              r2 = H.begin(r13);
              r12 = env.p;
              r11 = true;
              r10 = false;
              r9 = "th";
              r8 = "td";
              r7 = "tfoot";
              r6 = "tbody";
              r5 = "thead";
              r4 = "tr";
              r3 = "caption";
              r1 = "el";
            case 77:
              handler = -1;
              r18 = r13;
              step = H.next(r2); if (step) { r18 = step.value; } else { r2 = r18 = void 0; };
              r19 = r2;
              if (r19 === r0) { block = 456; continue; }
              handler = 449;
              r16 = r18;
              r18 = r18.kind;
              if (!(r18 === r1)) { block = 444; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r3) { block = 340; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r4) { block = 325; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r5) { block = 310; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r6) { block = 292; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r7) { block = 292; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r8) { block = 246; continue; }
              r18 = r16;
              r18 = r18.name;
              if (r18 === r9) { block = 246; continue; }
              r19 = r12[10];
              r18 = r16;
              r18 = r18.name;
              r18 = Reflect.apply(r19, r0, [r18]);
              if (!r18) { block = 439; continue; }
              r19 = r17[5];
              r18 = r16;
              r18 = Reflect.apply(r19, r0, [r18, r14]);
              block = 439; continue;
            case 246:
              handler = 449;
              r19 = r17[4];
              r18 = {kind: "el", name: "tr", attrs: null, children: null};
              r20 = {};
              r18.attrs = r20;
              r21 = r16;
              r20 = [];
              r20[0] = r21;
              r18.children = r20;
              r18 = Reflect.apply(r19, r0, [r18, r14]);
              block = 439; continue;
            case 292:
              handler = 449;
              r19 = r17[5];
              r18 = r16;
              r18 = Reflect.apply(r19, r0, [r18, r10]);
              block = 439; continue;
            case 310:
              handler = 449;
              r19 = r17[5];
              r18 = r16;
              r18 = Reflect.apply(r19, r0, [r18, r11]);
              block = 439; continue;
            case 325:
              handler = 449;
              r19 = r17[4];
              r18 = r16;
              r18 = Reflect.apply(r19, r0, [r18, r14]);
              block = 439; continue;
            case 340:
              handler = 449;
              r18 = r12[27];
              r15 = Reflect.apply(r18, r0, []);
              r18 = r16;
              r20 = r18.children;
              r18 = r20;
              r19 = H.begin(r18);
            case 362:
              handler = 449;
              r20 = r18;
              step = H.next(r19); if (step) { r22 = step.value; } else { r19 = r22 = void 0; };
              r20 = r19;
              if (r20 === r0) { block = 398; continue; }
              handler = 391;
              r21 = r12[32];
              r20 = r15;
              r20 = Reflect.apply(r21, r0, [r20, r22]);
              block = 362; continue;
            case 391:
              handler = 449;
              r18 = caught;
              H.close(r19, true);
              throw r18;
            case 398:
              handler = 449;
              r18 = r15;
              r19 = r18.s;
              r18 = r19.trim;
              r18 = Reflect.apply(r18, r19, []);
              if (!r18) { block = 439; continue; }
              r18 = r15;
              r19 = r18.s;
              r18 = r19.trim;
              r18 = Reflect.apply(r18, r19, []);
              r17[2] = r18;
            case 439:
              handler = 449;
              block = 77; continue;
            case 444:
              handler = 449;
              block = 77; continue;
            case 449:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 456:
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

  // F22093
  function make22093(env) {
    return H.capture(function fn22093(arg1) {
      return arg1.fromHead;
    }, env);
  }

  // F22094
  function make22094(env) {
    return H.capture(function fn22094(arg1, arg2) {
      const value = env[6];
      return arg2 !== value;
    }, env);
  }

  // F22095
  function make22095(env) {
    return H.capture(function fn22095(arg1) {
      const get_cells = arg1.cells;
      return get_cells.length;
    }, env);
  }

  // F22096 · pad
  function make22096(env) {
    return H.capture(function pad(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = arg1;
            r1 = r2.slice;
            r3 = r5[7];
            r0 = 0;
            r1 = Reflect.apply(r1, r2, [r0, r3]);
            r2 = r1.length;
            r4 = "";
            if (!(r2 < r3)) { block = 59; continue; }
          case 36:
            r2 = r1.push;
            r2 = Reflect.apply(r2, r1, [r4]);
            r3 = r1.length;
            r2 = r5[7];
            if (r3 < r2) { block = 36; continue; }
          case 59:
            return r1;
        }
      }
    }, env);
  }

  // F22097
  function make22097(env) {
    return H.capture(function fn22097(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r1 = r5[8];
            r2 = arg1;
            r2 = r2.cells;
            if (typeof r1 === "function") { block = 34; continue; }
            r7 = "Trying to call a non-function";
            r1 = H.invalid(r7);
          case 34:
            r1 = r2.slice;
            r3 = r5[7];
            r0 = 0;
            r1 = Reflect.apply(r1, r2, [r0, r3]);
            r2 = r1.length;
            r4 = "";
            if (!(r2 < r3)) { block = 87; continue; }
          case 64:
            r2 = r1.push;
            r2 = Reflect.apply(r2, r1, [r4]);
            r3 = r1.length;
            r2 = r5[7];
            if (r3 < r2) { block = 64; continue; }
          case 87:
            return r1;
        }
      }
    }, env);
  }

  // F22098 · findCode
  function make22098(env) {
    return H.capture(function findCode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r0 = arg1;
              r0 = r0.children;
              r3 = r0;
              r1 = H.begin(r3);
              r2 = "code";
              r0 = "el";
            case 33:
              handler = -1;
              r8 = r3;
              step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
              r9 = r1;
              if (r9 === r4) { block = 122; continue; }
              handler = 115;
              r6 = r8;
              r8 = r8.kind;
              if (!(r8 === r0)) { block = 113; continue; }
              r8 = r6;
              r8 = r8.name;
              if (r8 === r2) { block = 102; continue; }
              r9 = r7[0];
              r8 = r6;
              r8 = Reflect.apply(r9, r4, [r8]);
              r5 = r8;
              if (r8) { block = 91; continue; }
              block = 33; continue;
            case 91:
              handler = 115;
              r8 = r5;
              handler = -1;
              r9 = r1;
              H.close(r9, false);
              return r8;
            case 102:
              handler = 115;
              r8 = r6;
              handler = -1;
              r9 = r1;
              H.close(r9, false);
              return r8;
            case 113:
              handler = 115;
              block = 33; continue;
            case 115:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 122:
              handler = -1;
              r0 = null;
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

  // F22099
  function make22099(env) {
    return H.capture(function fn22099(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r7 = new RegExp("^\\s*", "");
            r6 = r7.exec;
            r6 = Reflect.apply(r6, r7, [r5]);
            r3 = null;
            r4 = r6 == r3;
            r9 = void 0;
            if (r4) { block = 42; continue; }
            r9 = r6[0];
          case 42:
            if (!(r9 == r3)) { block = 50; continue; }
            r9 = "";
          case 50:
            r7 = r5.slice;
            r6 = r9.length;
            r11 = Reflect.apply(r7, r5, [r6]);
            if (r11) { block = 70; continue; }
            return r5;
          case 70:
            r7 = new RegExp("^(`{3,}|~{3,})", "");
            r6 = r7.exec;
            r6 = Reflect.apply(r6, r7, [r11]);
            if (r6) { block = 294; continue; }
            r8 = r11.startsWith;
            r7 = "$$";
            r7 = Reflect.apply(r8, r11, [r7]);
            r1 = 2;
            r10 = r1;
            if (r7) { block = 303; continue; }
            r8 = r11.startsWith;
            r7 = "\\[";
            r7 = Reflect.apply(r8, r11, [r7]);
            r10 = r1;
            if (r7) { block = 303; continue; }
            r8 = new RegExp("^#{1,6}\\s", "");
            r7 = r8.test;
            r7 = Reflect.apply(r7, r8, [r11]);
            r1 = 1;
            r10 = r1;
            if (r7) { block = 303; continue; }
            r8 = r11.startsWith;
            r7 = ">";
            r7 = Reflect.apply(r8, r11, [r7]);
            r10 = r1;
            if (r7) { block = 303; continue; }
            r8 = new RegExp("^(?:[-+*]|\\d+[.)])\\s", "");
            r7 = r8.test;
            r7 = Reflect.apply(r7, r8, [r11]);
            r10 = r1;
            if (r7) { block = 303; continue; }
            r8 = new RegExp("^(?:-{3,}|\\*{3,}|_{3,}|=+)\\s*$", "");
            r7 = r8.test;
            r7 = Reflect.apply(r7, r8, [r11]);
            r10 = r1;
            if (r7) { block = 303; continue; }
            r8 = r11.startsWith;
            r7 = "|";
            r7 = Reflect.apply(r8, r11, [r7]);
            r10 = 0;
            if (!r7) { block = 303; continue; }
            r10 = r1;
            block = 303; continue;
          case 294:
            r6 = r6[1];
            r10 = r6.length;
          case 303:
            if (r10) { block = 308; continue; }
            return r5;
          case 308:
            r0 = 0;
            r3 = r0 < r10;
            r8 = "";
            r5 = globalThis;
            r13 = ";";
            r12 = "&#";
            r1 = 1;
            r6 = r8;
            r7 = r6;
            if (!r3) { block = 387; continue; }
          case 344:
            r14 = r11.charCodeAt;
            r15 = Reflect.apply(r14, r11, [r0]);
            r14 = H.globalValue("HermesInternal");
            r14 = r14.concat;
            r14 = Reflect.apply(r14, r12, [r15, r13]);
            r6 = r6 + r14;
            r0 = r0 + r1;
            r7 = r6;
            if (r0 < r10) { block = 344; continue; }
          case 387:
            r6 = r11.slice;
            r6 = Reflect.apply(r6, r11, [r10]);
            r5 = H.globalValue("HermesInternal");
            r5 = r5.concat;
            r5 = Reflect.apply(r5, r8, [r9, r7, r6]);
            return r5;
        }
      }
    }, env);
  }

  // F22100 · _loop
  function make22100(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r2 = H.scope(null);
              r0 = arg1;
              r2[0] = r0;
              r4 = r0.type;
              r3 = "para";
              if (r4 === r3) { block = 731; continue; }
              r4 = r0.type;
              r3 = "heading";
              if (r4 === r3) { block = 650; continue; }
              r4 = r0.type;
              r3 = "code";
              if (r4 === r3) { block = 577; continue; }
              r4 = r0.type;
              r3 = "hr";
              if (r4 === r3) { block = 552; continue; }
              r4 = r0.type;
              r3 = "quote";
              if (r4 === r3) { block = 487; continue; }
              r4 = r0.type;
              r3 = "list";
              if (!(r4 === r3)) { block = 122; continue; }
              r3 = r0.items;
              if (r3) { block = 409; continue; }
            case 122:
              handler = -1;
              r4 = r0.type;
              r3 = "table";
              if (!(r4 === r3)) { block = 764; continue; }
              r13 = r0.header;
              r3 = null;
              if (!(r13 == r3)) { block = 154; continue; }
              r13 = [];
            case 154:
              handler = -1;
              r5 = r13.length;
              r4 = 0;
              if (!(r5 > r4)) { block = 764; continue; }
              r11 = void 0;
              r10 = make31475(r11);
              r4 = r13.map;
              r5 = Reflect.apply(r4, r13, [r10]);
              r4 = r5.join;
              r9 = " | ";
              r7 = Reflect.apply(r4, r5, [r9]);
              r8 = globalThis;
              r4 = H.globalValue("HermesInternal");
              r4 = r4.concat;
              r6 = " |";
              r5 = "| ";
              r4 = Reflect.apply(r4, r5, [r7, r6]);
              r7 = [];
              r7[0] = r4;
              r12 = r13.map;
              r4 = make31476(r11);
              r12 = Reflect.apply(r12, r13, [r4]);
              r4 = r12.join;
              r12 = Reflect.apply(r4, r12, [r9]);
              r4 = H.globalValue("HermesInternal");
              r4 = r4.concat;
              r4 = Reflect.apply(r4, r5, [r12, r6]);
              r7[1] = r4;
              r12 = r0.rows;
              if (!(r12 == r3)) { block = 300; continue; }
              r12 = [];
            case 300:
              handler = -1;
              r3 = r12;
              r4 = H.begin(r3);
            case 306:
              handler = -1;
              r12 = r3;
              step = H.next(r4); if (step) { r14 = step.value; } else { r4 = r14 = void 0; };
              r12 = r4;
              if (r12 === r11) { block = 376; continue; }
              handler = 369;
              r13 = r7.push;
              r12 = r14.map;
              r14 = Reflect.apply(r12, r14, [r10]);
              r12 = r14.join;
              r14 = Reflect.apply(r12, r14, [r9]);
              r12 = H.globalValue("HermesInternal");
              r12 = r12.concat;
              r12 = Reflect.apply(r12, r5, [r14, r6]);
              r12 = Reflect.apply(r13, r7, [r12]);
              block = 306; continue;
            case 369:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 376:
              handler = -1;
              r5 = r1[0];
              r4 = r5.push;
              r6 = r7.join;
              r3 = "\n";
              r3 = Reflect.apply(r6, r7, [r3]);
              r3 = Reflect.apply(r4, r5, [r3]);
              block = 764; continue;
            case 409:
              handler = -1;
              r6 = [];
              r2[1] = r6;
              r7 = make31474(r2);
              r2[2] = r7;
              r5 = r0.items;
              r8 = r0.ordered;
              r4 = 0;
              r3 = void 0;
              r2 = true;
              r2 = r8 === r2;
              r2 = Reflect.apply(r7, r3, [r5, r4, r2]);
              r4 = r1[0];
              r3 = r4.push;
              r5 = r6.join;
              r2 = "\n";
              r2 = Reflect.apply(r5, r6, [r2]);
              r2 = Reflect.apply(r3, r4, [r2]);
              block = 764; continue;
            case 487:
              handler = -1;
              r4 = r1[0];
              r3 = r4.push;
              r5 = r0.text;
              r2 = r5.split;
              r6 = "\n";
              r7 = Reflect.apply(r2, r5, [r6]);
              r5 = r7.map;
              r2 = void 0;
              r2 = make31473(r2);
              r5 = Reflect.apply(r5, r7, [r2]);
              r2 = r5.join;
              r2 = Reflect.apply(r2, r5, [r6]);
              r2 = Reflect.apply(r3, r4, [r2]);
              block = 764; continue;
            case 552:
              handler = -1;
              r4 = r1[0];
              r3 = r4.push;
              r2 = "---";
              r2 = Reflect.apply(r3, r4, [r2]);
              block = 764; continue;
            case 577:
              handler = -1;
              r4 = r1[0];
              r3 = r4.push;
              r9 = r0.lang;
              r2 = null;
              if (!(r9 == r2)) { block = 602; continue; }
              r9 = "";
            case 602:
              handler = -1;
              r16 = r0.text;
              r2 = globalThis;
              r2 = H.globalValue("HermesInternal");
              r7 = r2.concat;
              r15 = "\n```";
              r17 = "\n";
              r19 = "```";
              r18 = r9;
              r2 = Reflect.apply(r7, r19, [r18, r17, r16, r15]);
              r2 = Reflect.apply(r3, r4, [r2]);
              block = 764; continue;
            case 650:
              handler = -1;
              r4 = r1[0];
              r3 = r4.push;
              r6 = "#";
              r5 = r6.repeat;
              r2 = r0.level;
              r7 = null;
              if (!(r2 == r7)) { block = 686; continue; }
              r2 = 1;
            case 686:
              handler = -1;
              r8 = Reflect.apply(r5, r6, [r2]);
              r7 = r0.text;
              r2 = globalThis;
              r2 = H.globalValue("HermesInternal");
              r6 = r2.concat;
              r5 = " ";
              r2 = "";
              r2 = Reflect.apply(r6, r2, [r8, r5, r7]);
              r2 = Reflect.apply(r3, r4, [r2]);
              block = 764; continue;
            case 731:
              handler = -1;
              r2 = r1[0];
              r1 = r2.push;
              r3 = env.p;
              r4 = r3[35];
              r3 = r0.text;
              r0 = void 0;
              r0 = Reflect.apply(r4, r0, [r3]);
              r0 = Reflect.apply(r1, r2, [r0]);
            case 764:
              handler = -1;
              r0 = void 0;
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

  // F22101
  function make22101(env) {
    return H.capture(function fn22101(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F22102 · flush
  function make22102(env) {
    return H.capture(function flush() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r3 = r2[2];
      r4 = r3.s;
      r3 = r4.trim;
      r10 = Reflect.apply(r3, r4, []);
      r4 = H.scope(null);
      r3 = {s: "", hasText: false, lastWasSpace: false, pushText: null, pushRaw: null};
      r5 = make22086(r4);
      r3.pushText = r5;
      r5 = make22087(r4);
      r3.pushRaw = r5;
      r4[0] = r3;
      r2[2] = r3;
      if (!(r10)) {
        r0 = void 0;
        return r0;
      }
      r3 = r2[0];
      r8 = r3.style;
      r5 = r10;
      if (r8) {
        r4 = env.p;
        r6 = r4[21];
        r7 = r8.align;
        r0 = void 0;
        r4 = r8;
        if (!(r7 === r0)) {
          r7 = {};
          r14 = r7;
          r13 = r8;
          r8 = H.spread(r14, r13);
          r8 = "align";
          r1 = delete r7[r8];
          r4 = r7;
        }
        r8 = Reflect.apply(r6, r0, [r4]);
        r5 = r10;
        if (r8) {
          r7 = r8.replace;
          r6 = "&amp;";
          r4 = new RegExp("&", "g");
          r8 = Reflect.apply(r7, r8, [r4, r6]);
          r7 = r8.replace;
          r6 = "&quot;";
          r4 = new RegExp("\"", "g");
          r8 = Reflect.apply(r7, r8, [r4, r6]);
          r7 = r8.replace;
          r6 = "&lt;";
          r4 = new RegExp("<", "g");
          r8 = Reflect.apply(r7, r8, [r4, r6]);
          r7 = r8.replace;
          r6 = "&gt;";
          r4 = new RegExp(">", "g");
          r14 = Reflect.apply(r7, r8, [r4, r6]);
          r4 = globalThis;
          r4 = H.globalValue("HermesInternal");
          r8 = r4.concat;
          r11 = "</span>";
          r13 = "\">";
          r15 = "<span style=\"";
          r12 = r10;
          r5 = Reflect.apply(r8, r15, [r14, r13, r12, r11]);
        }
      }
      r4 = {type: "para", text: null};
      r4.text = r5;
      r5 = r3.align;
      if (r5) {
        r3 = r3.align;
        r4.textAlign = r3;
      }
      r3 = r2[1];
      r2 = r3.push;
      r2 = Reflect.apply(r2, r3, [r4]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31473
  function make31473(env) {
    return H.capture(function fn31473(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "> ", [arg1]);
    }, env);
  }

  // F31474 · walkItems
  function make31474(env) {
    return H.capture(function walkItems(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r17 = env;
              r13 = arg2;
              r12 = arg3;
              r0 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r1 = r17[0];
              r2 = r1.start;
              r11 = null;
              if (!(r2 == r11)) { block = 35; continue; }
              r2 = 1;
            case 35:
              handler = -1;
              r1 = arg1;
              r16 = r2;
              r10 = r1;
              r2 = H.begin(r10);
              r9 = 1;
              r8 = 0;
              r7 = globalThis;
              r6 = " ";
              r5 = "";
              r4 = ".";
              r3 = "  ";
              r1 = "-";
            case 78:
              handler = -1;
              r18 = r10;
              step = H.next(r2); if (step) { r18 = step.value; } else { r2 = r18 = void 0; };
              r19 = r2;
              if (r19 === r0) { block = 264; continue; }
              handler = 257;
              r15 = r18;
              r18 = r3.repeat;
              r14 = Reflect.apply(r18, r3, [r13]);
              r24 = r1;
              if (!r12) { block = 135; continue; }
              r19 = r16;
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r24 = Reflect.apply(r18, r5, [r19, r4]);
            case 135:
              handler = 257;
              r21 = r17[1];
              r20 = r21.push;
              r28 = r14;
              r18 = r15;
              r25 = r18.text;
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r29 = r5;
              r27 = r24;
              r26 = r6;
              r19 = Reflect.apply(r19, r29, [r28, r27, r26, r25]);
              r19 = Reflect.apply(r20, r21, [r19]);
              r19 = r16;
              r16 = r19 + r9;
              r18 = r18.children;
              if (!r18) { block = 252; continue; }
              r18 = r15;
              r18 = r18.children;
              r18 = r18.length;
              if (!(r18 > r8)) { block = 252; continue; }
              r21 = r17[2];
              r18 = r15;
              r20 = r18.children;
              r19 = r13 + r9;
              r18 = r18.childOrdered;
              if (!(r18 == r11)) { block = 245; continue; }
              r18 = r12;
            case 245:
              handler = 257;
              r18 = Reflect.apply(r21, r0, [r20, r19, r18]);
            case 252:
              handler = 257;
              block = 78; continue;
            case 257:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 264:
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

  // F31475 · cell
  function make31475(env) {
    return H.capture(function cell(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("\\|", "g");
      return Reflect.apply(get_replace, arg1, [value, "\\|"]);
    }, env);
  }

  // F31476
  function make31476(env) {
    return H.capture(function fn31476() {
      var r0;
      r0 = "---";
      return r0;
    }, env);
  }

  return make1257(void 0);
};

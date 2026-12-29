// Metro 30 · hslToRgb
module.exports = function(H) {
  // F31
  function make31(env) {
    return H.capture(function module30(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[1] = make3233(void 0);
      scope[2] = make3234(void 0);
      scope[6] = make3235(void 0);
      scope[7] = make3236(void 0);
      scope[8] = make3237(void 0);
      scope[9] = make3238(void 0);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      scope[3] = "[-+]?\\d*\\.?\\d+";
      scope[4] = "[-+]?\\d*\\.?\\d+%";
      scope[5] = "[-+]?\\d*\\.?\\d+%?";
      const fn_normalizeColor = make3232(scope);
      moduleRecord.exports = fn_normalizeColor;
      return void 0;
    }, env);
  }

  // F3232 · normalizeColor
  function make3232(env) {
    return H.capture(function normalizeColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            if (typeof r10 === "number") { block = 4882; continue; }
            if (!(typeof r10 === "string")) { block = 4878; continue; }
            r18 = env;
            r13 = r18[0];
            r11 = r13.has;
            r11 = Reflect.apply(r11, r13, [r10]);
            if (r11) { block = 4845; continue; }
            r19 = r18[10];
            r8 = void 0;
            if (!(r19 === r8)) { block = 594; continue; }
            r15 = r18[6];
            r23 = r18[3];
            r24 = Reflect.apply(r15, r8, [r23, r23, r23]);
            r11 = r18[9];
            r22 = r18[5];
            r31 = void 0;
            r30 = r23;
            r29 = r23;
            r28 = r23;
            r27 = r22;
            r20 = Reflect.apply(r11, r31, [r30, r29, r28, r27]);
            r16 = r18[8];
            r30 = r23;
            r29 = r23;
            r28 = r23;
            r27 = r22;
            r27 = Reflect.apply(r16, r31, [r30, r29, r28, r27]);
            r12 = globalThis;
            r14 = H.globalValue("HermesInternal");
            r14 = r14.concat;
            r21 = "|";
            r31 = r24;
            r30 = r21;
            r29 = r20;
            r28 = r21;
            r26 = Reflect.apply(r14, r31, [r30, r29, r28, r27]);
            r14 = r18[4];
            r20 = Reflect.apply(r15, r8, [r23, r14, r14]);
            r31 = void 0;
            r30 = r23;
            r29 = r14;
            r28 = r14;
            r27 = r22;
            r17 = Reflect.apply(r11, r31, [r30, r29, r28, r27]);
            r30 = r23;
            r29 = r14;
            r28 = r14;
            r27 = r22;
            r27 = Reflect.apply(r16, r31, [r30, r29, r28, r27]);
            r11 = H.globalValue("HermesInternal");
            r11 = r11.concat;
            r31 = r20;
            r30 = r21;
            r29 = r17;
            r28 = r21;
            r25 = Reflect.apply(r11, r31, [r30, r29, r28, r27]);
            r11 = {rgb: null, rgba: null, hsl: null, hsla: null, hwb: null, hex3: null, hex4: null, hex6: null, hex8: null};
            r24 = H.globalValue("RegExp");
            r15 = H.globalValue("HermesInternal");
            r17 = r15.concat;
            r20 = ")$";
            r15 = "^rgb(";
            r30 = Reflect.apply(r17, r15, [r26, r20]);
            r17 = void 0;
            r31 = r17;
            r15 = Reflect.construct(r24, [r30]);
            r15 = H.isObject(r15) ? r15 : r17;
            r11.rgb = r15;
            r24 = H.globalValue("RegExp");
            r15 = H.globalValue("HermesInternal");
            r17 = r15.concat;
            r15 = "^rgba(";
            r30 = Reflect.apply(r17, r15, [r26, r20]);
            r17 = void 0;
            r31 = r17;
            r15 = Reflect.construct(r24, [r30]);
            r15 = H.isObject(r15) ? r15 : r17;
            r11.rgba = r15;
            r24 = H.globalValue("RegExp");
            r15 = H.globalValue("HermesInternal");
            r17 = r15.concat;
            r15 = "^hsl(";
            r30 = Reflect.apply(r17, r15, [r25, r20]);
            r17 = void 0;
            r31 = r17;
            r15 = Reflect.construct(r24, [r30]);
            r15 = H.isObject(r15) ? r15 : r17;
            r11.hsl = r15;
            r24 = H.globalValue("RegExp");
            r15 = H.globalValue("HermesInternal");
            r17 = r15.concat;
            r15 = "^hsla(";
            r30 = Reflect.apply(r17, r15, [r25, r20]);
            r17 = void 0;
            r31 = r17;
            r15 = Reflect.construct(r24, [r30]);
            r15 = H.isObject(r15) ? r15 : r17;
            r11.hsla = r15;
            r15 = H.globalValue("RegExp");
            r17 = r18[7];
            r17 = Reflect.apply(r17, r8, [r23, r14, r14]);
            r31 = void 0;
            r30 = r23;
            r29 = r14;
            r28 = r14;
            r27 = r22;
            r28 = Reflect.apply(r16, r31, [r30, r29, r28, r27]);
            r12 = H.globalValue("HermesInternal");
            r14 = r12.concat;
            r31 = "^hwb(";
            r30 = r17;
            r29 = r21;
            r27 = r20;
            r30 = Reflect.apply(r14, r31, [r30, r29, r28, r27]);
            r14 = void 0;
            r31 = r14;
            r12 = Reflect.construct(r15, [r30]);
            r12 = H.isObject(r12) ? r12 : r14;
            r11.hwb = r12;
            r12 = new RegExp("^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$", "");
            r11.hex3 = r12;
            r12 = new RegExp("^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$", "");
            r11.hex4 = r12;
            r12 = new RegExp("^#([0-9a-fA-F]{6})$", "");
            r11.hex6 = r12;
            r12 = new RegExp("^#([0-9a-fA-F]{8})$", "");
            r11.hex8 = r12;
            r18[10] = r11;
            r19 = r11;
          case 594:
            r12 = r19.hex6;
            r11 = r12.exec;
            r11 = Reflect.apply(r11, r12, [r10]);
            if (r11) { block = 4750; continue; }
            r7 = 2597139199.0;
            switch (r10) {
              case "transparent": block = 2633; break;
              case "aliceblue": block = 2621; break;
              case "antiquewhite": block = 2609; break;
              case "aqua": block = 2601; break;
              case "aquamarine": block = 2593; break;
              case "azure": block = 2581; break;
              case "beige": block = 2569; break;
              case "bisque": block = 2557; break;
              case "black": block = 2552; break;
              case "blanchedalmond": block = 2540; break;
              case "blue": block = 2532; break;
              case "blueviolet": block = 2520; break;
              case "brown": block = 2508; break;
              case "burlywood": block = 2493; break;
              case "burntsienna": block = 2478; break;
              case "cadetblue": block = 2467; break;
              case "chartreuse": block = 2456; break;
              case "chocolate": block = 2441; break;
              case "coral": block = 2426; break;
              case "cornflowerblue": block = 2415; break;
              case "cornsilk": block = 2400; break;
              case "crimson": block = 2385; break;
              case "cyan": block = 2374; break;
              case "darkblue": block = 2363; break;
              case "darkcyan": block = 2352; break;
              case "darkgoldenrod": block = 2337; break;
              case "darkgray": block = 2322; break;
              case "darkgreen": block = 2311; break;
              case "darkgrey": block = 2296; break;
              case "darkkhaki": block = 2281; break;
              case "darkmagenta": block = 2266; break;
              case "darkolivegreen": block = 2255; break;
              case "darkorange": block = 2240; break;
              case "darkorchid": block = 2225; break;
              case "darkred": block = 2210; break;
              case "darksalmon": block = 2195; break;
              case "darkseagreen": block = 2180; break;
              case "darkslateblue": block = 2169; break;
              case "darkslategray": block = 2158; break;
              case "darkslategrey": block = 2147; break;
              case "darkturquoise": block = 2136; break;
              case "darkviolet": block = 2121; break;
              case "deeppink": block = 2106; break;
              case "deepskyblue": block = 2095; break;
              case "dimgray": block = 2084; break;
              case "dimgrey": block = 2073; break;
              case "dodgerblue": block = 2062; break;
              case "firebrick": block = 2047; break;
              case "floralwhite": block = 2032; break;
              case "forestgreen": block = 2021; break;
              case "fuchsia": block = 2006; break;
              case "gainsboro": block = 1991; break;
              case "ghostwhite": block = 1976; break;
              case "gold": block = 1961; break;
              case "goldenrod": block = 1946; break;
              case "gray": block = 1931; break;
              case "green": block = 1920; break;
              case "greenyellow": block = 1905; break;
              case "grey": block = 1890; break;
              case "honeydew": block = 1875; break;
              case "hotpink": block = 1860; break;
              case "indianred": block = 1845; break;
              case "indigo": block = 1834; break;
              case "ivory": block = 1819; break;
              case "khaki": block = 1804; break;
              case "lavender": block = 1789; break;
              case "lavenderblush": block = 1774; break;
              case "lawngreen": block = 1763; break;
              case "lemonchiffon": block = 1748; break;
              case "lightblue": block = 1733; break;
              case "lightcoral": block = 1718; break;
              case "lightcyan": block = 1703; break;
              case "lightgoldenrodyellow": block = 1688; break;
              case "lightgray": block = 1673; break;
              case "lightgreen": block = 1658; break;
              case "lightgrey": block = 1643; break;
              case "lightpink": block = 1628; break;
              case "lightsalmon": block = 1613; break;
              case "lightseagreen": block = 1602; break;
              case "lightskyblue": block = 1587; break;
              case "lightslategray": block = 1576; break;
              case "lightslategrey": block = 1565; break;
              case "lightsteelblue": block = 1550; break;
              case "lightyellow": block = 1535; break;
              case "lime": block = 1524; break;
              case "limegreen": block = 1513; break;
              case "linen": block = 1498; break;
              case "magenta": block = 1483; break;
              case "maroon": block = 1468; break;
              case "mediumaquamarine": block = 1457; break;
              case "mediumblue": block = 1446; break;
              case "mediumorchid": block = 1431; break;
              case "mediumpurple": block = 1416; break;
              case "mediumseagreen": block = 1405; break;
              case "mediumslateblue": block = 1394; break;
              case "mediumspringgreen": block = 1383; break;
              case "mediumturquoise": block = 1372; break;
              case "mediumvioletred": block = 1357; break;
              case "midnightblue": block = 1346; break;
              case "mintcream": block = 1331; break;
              case "mistyrose": block = 1316; break;
              case "moccasin": block = 1301; break;
              case "navajowhite": block = 1286; break;
              case "navy": block = 1275; break;
              case "oldlace": block = 1260; break;
              case "olive": block = 1245; break;
              case "olivedrab": block = 1234; break;
              case "orange": block = 1219; break;
              case "orangered": block = 1204; break;
              case "orchid": block = 1189; break;
              case "palegoldenrod": block = 1174; break;
              case "palegreen": block = 1159; break;
              case "paleturquoise": block = 1144; break;
              case "palevioletred": block = 1129; break;
              case "papayawhip": block = 1114; break;
              case "peachpuff": block = 1099; break;
              case "peru": block = 1084; break;
              case "pink": block = 1069; break;
              case "plum": block = 1054; break;
              case "powderblue": block = 1039; break;
              case "purple": block = 1024; break;
              case "rebeccapurple": block = 1013; break;
              case "red": block = 998; break;
              case "rosybrown": block = 983; break;
              case "royalblue": block = 972; break;
              case "saddlebrown": block = 957; break;
              case "salmon": block = 942; break;
              case "sandybrown": block = 927; break;
              case "seagreen": block = 916; break;
              case "seashell": block = 901; break;
              case "sienna": block = 886; break;
              case "silver": block = 871; break;
              case "skyblue": block = 856; break;
              case "slateblue": block = 845; break;
              case "slategray": block = 834; break;
              case "slategrey": block = 823; break;
              case "snow": block = 808; break;
              case "springgreen": block = 797; break;
              case "steelblue": block = 786; break;
              case "tan": block = 771; break;
              case "teal": block = 760; break;
              case "thistle": block = 745; break;
              case "tomato": block = 730; break;
              case "turquoise": block = 719; break;
              case "violet": block = 704; break;
              case "wheat": block = 689; break;
              case "white": block = 674; break;
              case "whitesmoke": block = 659; break;
              case "yellow": block = 644; break;
              case "yellowgreen": block = 2639; break;
              default: block = 2637;
            }
            continue;
          case 644:
            r7 = 4294902015.0;
            block = 2639; continue;
          case 659:
            r7 = 4126537215.0;
            block = 2639; continue;
          case 674:
            r7 = 4294967295.0;
            block = 2639; continue;
          case 689:
            r7 = 4125012991.0;
            block = 2639; continue;
          case 704:
            r7 = 4001558271.0;
            block = 2639; continue;
          case 719:
            r7 = 1088475391;
            block = 2639; continue;
          case 730:
            r7 = 4284696575.0;
            block = 2639; continue;
          case 745:
            r7 = 3636451583.0;
            block = 2639; continue;
          case 760:
            r7 = 8421631;
            block = 2639; continue;
          case 771:
            r7 = 3535047935.0;
            block = 2639; continue;
          case 786:
            r7 = 1182971135;
            block = 2639; continue;
          case 797:
            r7 = 16744447;
            block = 2639; continue;
          case 808:
            r7 = 4294638335.0;
            block = 2639; continue;
          case 823:
            r7 = 1887473919;
            block = 2639; continue;
          case 834:
            r7 = 1887473919;
            block = 2639; continue;
          case 845:
            r7 = 1784335871;
            block = 2639; continue;
          case 856:
            r7 = 2278484991.0;
            block = 2639; continue;
          case 871:
            r7 = 3233857791.0;
            block = 2639; continue;
          case 886:
            r7 = 2689740287.0;
            block = 2639; continue;
          case 901:
            r7 = 4294307583.0;
            block = 2639; continue;
          case 916:
            r7 = 780883967;
            block = 2639; continue;
          case 927:
            r7 = 4104413439.0;
            block = 2639; continue;
          case 942:
            r7 = 4202722047.0;
            block = 2639; continue;
          case 957:
            r7 = 2336560127.0;
            block = 2639; continue;
          case 972:
            r7 = 1097458175;
            block = 2639; continue;
          case 983:
            r7 = 3163525119.0;
            block = 2639; continue;
          case 998:
            r7 = 4278190335.0;
            block = 2639; continue;
          case 1013:
            r7 = 1714657791;
            block = 2639; continue;
          case 1024:
            r7 = 2147516671.0;
            block = 2639; continue;
          case 1039:
            r7 = 2967529215.0;
            block = 2639; continue;
          case 1054:
            r7 = 3718307327.0;
            block = 2639; continue;
          case 1069:
            r7 = 4290825215.0;
            block = 2639; continue;
          case 1084:
            r7 = 3448061951.0;
            block = 2639; continue;
          case 1099:
            r7 = 4292524543.0;
            block = 2639; continue;
          case 1114:
            r7 = 4293907967.0;
            block = 2639; continue;
          case 1129:
            r7 = 3681588223.0;
            block = 2639; continue;
          case 1144:
            r7 = 2951671551.0;
            block = 2639; continue;
          case 1159:
            r7 = 2566625535.0;
            block = 2639; continue;
          case 1174:
            r7 = 4008225535.0;
            block = 2639; continue;
          case 1189:
            r7 = 3664828159.0;
            block = 2639; continue;
          case 1204:
            r7 = 4282712319.0;
            block = 2639; continue;
          case 1219:
            r7 = 4289003775.0;
            block = 2639; continue;
          case 1234:
            r7 = 1804477439;
            block = 2639; continue;
          case 1245:
            r7 = 2155872511.0;
            block = 2639; continue;
          case 1260:
            r7 = 4260751103.0;
            block = 2639; continue;
          case 1275:
            r7 = 33023;
            block = 2639; continue;
          case 1286:
            r7 = 4292783615.0;
            block = 2639; continue;
          case 1301:
            r7 = 4293178879.0;
            block = 2639; continue;
          case 1316:
            r7 = 4293190143.0;
            block = 2639; continue;
          case 1331:
            r7 = 4127193855.0;
            block = 2639; continue;
          case 1346:
            r7 = 421097727;
            block = 2639; continue;
          case 1357:
            r7 = 3340076543.0;
            block = 2639; continue;
          case 1372:
            r7 = 1221709055;
            block = 2639; continue;
          case 1383:
            r7 = 16423679;
            block = 2639; continue;
          case 1394:
            r7 = 2070474495;
            block = 2639; continue;
          case 1405:
            r7 = 1018393087;
            block = 2639; continue;
          case 1416:
            r7 = 2473647103.0;
            block = 2639; continue;
          case 1431:
            r7 = 3126187007.0;
            block = 2639; continue;
          case 1446:
            r7 = 52735;
            block = 2639; continue;
          case 1457:
            r7 = 1724754687;
            block = 2639; continue;
          case 1468:
            r7 = 2147483903.0;
            block = 2639; continue;
          case 1483:
            r7 = 4278255615.0;
            block = 2639; continue;
          case 1498:
            r7 = 4210091775.0;
            block = 2639; continue;
          case 1513:
            r7 = 852308735;
            block = 2639; continue;
          case 1524:
            r7 = 16711935;
            block = 2639; continue;
          case 1535:
            r7 = 4294959359.0;
            block = 2639; continue;
          case 1550:
            r7 = 2965692159.0;
            block = 2639; continue;
          case 1565:
            r7 = 2005441023;
            block = 2639; continue;
          case 1576:
            r7 = 2005441023;
            block = 2639; continue;
          case 1587:
            r7 = 2278488831.0;
            block = 2639; continue;
          case 1602:
            r7 = 548580095;
            block = 2639; continue;
          case 1613:
            r7 = 4288707327.0;
            block = 2639; continue;
          case 1628:
            r7 = 4290167295.0;
            block = 2639; continue;
          case 1643:
            r7 = 3553874943.0;
            block = 2639; continue;
          case 1658:
            r7 = 2431553791.0;
            block = 2639; continue;
          case 1673:
            r7 = 3553874943.0;
            block = 2639; continue;
          case 1688:
            r7 = 4210742015.0;
            block = 2639; continue;
          case 1703:
            r7 = 3774873599.0;
            block = 2639; continue;
          case 1718:
            r7 = 4034953471.0;
            block = 2639; continue;
          case 1733:
            r7 = 2916673279.0;
            block = 2639; continue;
          case 1748:
            r7 = 4294626815.0;
            block = 2639; continue;
          case 1763:
            r7 = 2096890111;
            block = 2639; continue;
          case 1774:
            r7 = 4293981695.0;
            block = 2639; continue;
          case 1789:
            r7 = 3873897215.0;
            block = 2639; continue;
          case 1804:
            r7 = 4041641215.0;
            block = 2639; continue;
          case 1819:
            r7 = 4294963455.0;
            block = 2639; continue;
          case 1834:
            r7 = 1258324735;
            block = 2639; continue;
          case 1845:
            r7 = 3445382399.0;
            block = 2639; continue;
          case 1860:
            r7 = 4285117695.0;
            block = 2639; continue;
          case 1875:
            r7 = 4043305215.0;
            block = 2639; continue;
          case 1890:
            r7 = 2155905279.0;
            block = 2639; continue;
          case 1905:
            r7 = 2919182335.0;
            block = 2639; continue;
          case 1920:
            r7 = 8388863;
            block = 2639; continue;
          case 1931:
            r7 = 2155905279.0;
            block = 2639; continue;
          case 1946:
            r7 = 3668254975.0;
            block = 2639; continue;
          case 1961:
            r7 = 4292280575.0;
            block = 2639; continue;
          case 1976:
            r7 = 4177068031.0;
            block = 2639; continue;
          case 1991:
            r7 = 3705462015.0;
            block = 2639; continue;
          case 2006:
            r7 = 4278255615.0;
            block = 2639; continue;
          case 2021:
            r7 = 579543807;
            block = 2639; continue;
          case 2032:
            r7 = 4294635775.0;
            block = 2639; continue;
          case 2047:
            r7 = 2988581631.0;
            block = 2639; continue;
          case 2062:
            r7 = 512819199;
            block = 2639; continue;
          case 2073:
            r7 = 1768516095;
            block = 2639; continue;
          case 2084:
            r7 = 1768516095;
            block = 2639; continue;
          case 2095:
            r7 = 12582911;
            block = 2639; continue;
          case 2106:
            r7 = 4279538687.0;
            block = 2639; continue;
          case 2121:
            r7 = 2483082239.0;
            block = 2639; continue;
          case 2136:
            r7 = 13554175;
            block = 2639; continue;
          case 2147:
            r7 = 793726975;
            block = 2639; continue;
          case 2158:
            r7 = 793726975;
            block = 2639; continue;
          case 2169:
            r7 = 1211993087;
            block = 2639; continue;
          case 2180:
            r7 = 2411499519.0;
            block = 2639; continue;
          case 2195:
            r7 = 3918953215.0;
            block = 2639; continue;
          case 2210:
            r7 = 2332033279.0;
            block = 2639; continue;
          case 2225:
            r7 = 2570243327.0;
            block = 2639; continue;
          case 2240:
            r7 = 4287365375.0;
            block = 2639; continue;
          case 2255:
            r7 = 1433087999;
            block = 2639; continue;
          case 2266:
            r7 = 2332068863.0;
            block = 2639; continue;
          case 2281:
            r7 = 3182914559.0;
            block = 2639; continue;
          case 2296:
            r7 = 2846468607.0;
            block = 2639; continue;
          case 2311:
            r7 = 6553855;
            block = 2639; continue;
          case 2322:
            r7 = 2846468607.0;
            block = 2639; continue;
          case 2337:
            r7 = 3095792639.0;
            block = 2639; continue;
          case 2352:
            r7 = 9145343;
            block = 2639; continue;
          case 2363:
            r7 = 35839;
            block = 2639; continue;
          case 2374:
            r7 = 16777215;
            block = 2639; continue;
          case 2385:
            r7 = 3692313855.0;
            block = 2639; continue;
          case 2400:
            r7 = 4294499583.0;
            block = 2639; continue;
          case 2415:
            r7 = 1687547391;
            block = 2639; continue;
          case 2426:
            r7 = 4286533887.0;
            block = 2639; continue;
          case 2441:
            r7 = 3530104575.0;
            block = 2639; continue;
          case 2456:
            r7 = 2147418367;
            block = 2639; continue;
          case 2467:
            r7 = 1604231423;
            block = 2639; continue;
          case 2478:
            r7 = 3934150143.0;
            block = 2639; continue;
          case 2493:
            r7 = 3736635391.0;
            block = 2639; continue;
          case 2508:
            r7 = 2771004159.0;
            block = 2639; continue;
          case 2520:
            r7 = 2318131967.0;
            block = 2639; continue;
          case 2532:
            r7 = 65535;
            block = 2639; continue;
          case 2540:
            r7 = 4293643775.0;
            block = 2639; continue;
          case 2552:
            r7 = 255;
            block = 2639; continue;
          case 2557:
            r7 = 4293182719.0;
            block = 2639; continue;
          case 2569:
            r7 = 4126530815.0;
            block = 2639; continue;
          case 2581:
            r7 = 4043309055.0;
            block = 2639; continue;
          case 2593:
            r7 = 2147472639;
            block = 2639; continue;
          case 2601:
            r7 = 16777215;
            block = 2639; continue;
          case 2609:
            r7 = 4209760255.0;
            block = 2639; continue;
          case 2621:
            r7 = 4042850303.0;
            block = 2639; continue;
          case 2633:
            r7 = 0;
            block = 2639; continue;
          case 2637:
            r7 = null;
          case 2639:
            r9 = null;
            if (!(r7 == r9)) { block = 4784; continue; }
            r14 = r19.rgba;
            r12 = r14.exec;
            r15 = Reflect.apply(r12, r14, [r10]);
            if (r15) { block = 2683; continue; }
            r14 = r19.rgb;
            r12 = r14.exec;
            r15 = Reflect.apply(r12, r14, [r10]);
          case 2683:
            if (r15) { block = 4058; continue; }
            r14 = r19.hex3;
            r12 = r14.exec;
            r12 = Reflect.apply(r12, r14, [r10]);
            if (r12) { block = 3979; continue; }
            r16 = r19.hex8;
            r14 = r16.exec;
            r14 = Reflect.apply(r14, r16, [r10]);
            if (r14) { block = 3950; continue; }
            r17 = r19.hex4;
            r16 = r17.exec;
            r16 = Reflect.apply(r16, r17, [r10]);
            if (r16) { block = 3865; continue; }
            r20 = r19.hsla;
            r17 = r20.exec;
            r17 = Reflect.apply(r17, r20, [r10]);
            if (r17) { block = 2790; continue; }
            r21 = r19.hsl;
            r20 = r21.exec;
            r17 = Reflect.apply(r20, r21, [r10]);
          case 2790:
            if (r17) { block = 3218; continue; }
            r20 = r19.hwb;
            r19 = r20.exec;
            r19 = Reflect.apply(r19, r20, [r10]);
            r7 = null;
            if (!r19) { block = 4784; continue; }
            r20 = r19[5];
            if (!(r20 === r8)) { block = 2980; continue; }
            r20 = r18[2];
            r23 = r19[2];
            r21 = globalThis;
            r22 = H.globalValue("parseFloat");
            r22 = Reflect.apply(r22, r8, [r23]);
            r4 = 360;
            r0 = r22 % r4;
            r23 = r19[3];
            r22 = H.globalValue("parseFloat");
            r22 = Reflect.apply(r22, r8, [r23]);
            r3 = 0;
            r9 = r22 < r3;
            r2 = 0;
            if (r9) { block = 2905; continue; }
            r1 = 100;
            r9 = r22 > r1;
            r2 = 1;
            if (r9) { block = 2905; continue; }
            r2 = r22 / r1;
          case 2905:
            r22 = r19[4];
            r21 = H.globalValue("parseFloat");
            r21 = Reflect.apply(r21, r8, [r22]);
            r9 = r21 < r3;
            r1 = 0;
            if (r9) { block = 2946; continue; }
            r5 = 100;
            r9 = r21 > r5;
            r1 = 1;
            if (r9) { block = 2946; continue; }
            r1 = r21 / r5;
          case 2946:
            r0 = r0 + r4;
            r0 = r0 % r4;
            r0 = r0 / r4;
            r1 = Reflect.apply(r20, r3, [r0, r2, r1]);
            r0 = 255;
            r0 = r1 | r0;
            r7 = r0 >>> 0;
            block = 4784; continue;
          case 2980:
            r21 = r18[2];
            r23 = r19[5];
            r20 = globalThis;
            r22 = H.globalValue("parseFloat");
            r22 = Reflect.apply(r22, r8, [r23]);
            r4 = 360;
            r0 = r22 % r4;
            r23 = r19[6];
            r22 = H.globalValue("parseFloat");
            r22 = Reflect.apply(r22, r8, [r23]);
            r1 = 0;
            r9 = r22 < r1;
            r3 = 0;
            if (r9) { block = 3054; continue; }
            r2 = 100;
            r9 = r22 > r2;
            r3 = 1;
            if (r9) { block = 3054; continue; }
            r3 = r22 / r2;
          case 3054:
            r23 = r19[7];
            r22 = H.globalValue("parseFloat");
            r22 = Reflect.apply(r22, r8, [r23]);
            r9 = r22 < r1;
            r2 = 0;
            if (r9) { block = 3095; continue; }
            r5 = 100;
            r9 = r22 > r5;
            r2 = 1;
            if (r9) { block = 3095; continue; }
            r2 = r22 / r5;
          case 3095:
            r0 = r0 + r4;
            r0 = r0 % r4;
            r0 = r0 / r4;
            r0 = Reflect.apply(r21, r1, [r0, r3, r2]);
            r22 = r19[8];
            r21 = r22.endsWith;
            r19 = "%";
            r21 = Reflect.apply(r21, r22, [r19]);
            r19 = H.globalValue("parseFloat");
            r19 = Reflect.apply(r19, r8, [r22]);
            if (r21) { block = 3154; continue; }
            r22 = r19;
            block = 3161; continue;
          case 3154:
            r2 = 100;
            r22 = r19 / r2;
          case 3161:
            r9 = r22 < r1;
            r19 = 0;
            if (r9) { block = 3206; continue; }
            r1 = 1;
            r9 = r22 > r1;
            r1 = 255;
            r19 = r1;
            if (r9) { block = 3206; continue; }
            r21 = H.globalValue("Math");
            r20 = r21.round;
            r1 = r22 * r1;
            r19 = Reflect.apply(r20, r21, [r1]);
          case 3206:
            r0 = r0 | r19;
            r7 = r0 >>> 0;
            block = 4784; continue;
          case 3218:
            r19 = r17[9];
            if (!(r19 === r8)) { block = 3627; continue; }
            r19 = r17[5];
            if (!(r19 === r8)) { block = 3389; continue; }
            r19 = r18[1];
            r22 = r17[2];
            r20 = globalThis;
            r21 = H.globalValue("parseFloat");
            r21 = Reflect.apply(r21, r8, [r22]);
            r4 = 360;
            r0 = r21 % r4;
            r22 = r17[3];
            r21 = H.globalValue("parseFloat");
            r21 = Reflect.apply(r21, r8, [r22]);
            r3 = 0;
            r9 = r21 < r3;
            r2 = 0;
            if (r9) { block = 3314; continue; }
            r1 = 100;
            r9 = r21 > r1;
            r2 = 1;
            if (r9) { block = 3314; continue; }
            r2 = r21 / r1;
          case 3314:
            r21 = r17[4];
            r20 = H.globalValue("parseFloat");
            r20 = Reflect.apply(r20, r8, [r21]);
            r9 = r20 < r3;
            r1 = 0;
            if (r9) { block = 3355; continue; }
            r5 = 100;
            r9 = r20 > r5;
            r1 = 1;
            if (r9) { block = 3355; continue; }
            r1 = r20 / r5;
          case 3355:
            r0 = r0 + r4;
            r0 = r0 % r4;
            r0 = r0 / r4;
            r1 = Reflect.apply(r19, r3, [r0, r2, r1]);
            r0 = 255;
            r0 = r1 | r0;
            r7 = r0 >>> 0;
            block = 4784; continue;
          case 3389:
            r19 = r18[1];
            r22 = r17[5];
            r20 = globalThis;
            r21 = H.globalValue("parseFloat");
            r21 = Reflect.apply(r21, r8, [r22]);
            r4 = 360;
            r0 = r21 % r4;
            r22 = r17[6];
            r21 = H.globalValue("parseFloat");
            r21 = Reflect.apply(r21, r8, [r22]);
            r1 = 0;
            r9 = r21 < r1;
            r3 = 0;
            if (r9) { block = 3463; continue; }
            r2 = 100;
            r9 = r21 > r2;
            r3 = 1;
            if (r9) { block = 3463; continue; }
            r3 = r21 / r2;
          case 3463:
            r22 = r17[7];
            r21 = H.globalValue("parseFloat");
            r21 = Reflect.apply(r21, r8, [r22]);
            r9 = r21 < r1;
            r2 = 0;
            if (r9) { block = 3504; continue; }
            r5 = 100;
            r9 = r21 > r5;
            r2 = 1;
            if (r9) { block = 3504; continue; }
            r2 = r21 / r5;
          case 3504:
            r0 = r0 + r4;
            r0 = r0 % r4;
            r0 = r0 / r4;
            r0 = Reflect.apply(r19, r1, [r0, r3, r2]);
            r22 = r17[8];
            r21 = r22.endsWith;
            r19 = "%";
            r21 = Reflect.apply(r21, r22, [r19]);
            r19 = H.globalValue("parseFloat");
            r19 = Reflect.apply(r19, r8, [r22]);
            if (r21) { block = 3563; continue; }
            r22 = r19;
            block = 3570; continue;
          case 3563:
            r2 = 100;
            r22 = r19 / r2;
          case 3570:
            r9 = r22 < r1;
            r19 = 0;
            if (r9) { block = 3615; continue; }
            r1 = 1;
            r9 = r22 > r1;
            r1 = 255;
            r19 = r1;
            if (r9) { block = 3615; continue; }
            r21 = H.globalValue("Math");
            r20 = r21.round;
            r1 = r22 * r1;
            r19 = Reflect.apply(r20, r21, [r1]);
          case 3615:
            r0 = r0 | r19;
            r7 = r0 >>> 0;
            block = 4784; continue;
          case 3627:
            r19 = r18[1];
            r21 = r17[9];
            r18 = globalThis;
            r20 = H.globalValue("parseFloat");
            r20 = Reflect.apply(r20, r8, [r21]);
            r4 = 360;
            r0 = r20 % r4;
            r21 = r17[10];
            r20 = H.globalValue("parseFloat");
            r20 = Reflect.apply(r20, r8, [r21]);
            r1 = 0;
            r9 = r20 < r1;
            r3 = 0;
            if (r9) { block = 3701; continue; }
            r2 = 100;
            r9 = r20 > r2;
            r3 = 1;
            if (r9) { block = 3701; continue; }
            r3 = r20 / r2;
          case 3701:
            r21 = r17[11];
            r20 = H.globalValue("parseFloat");
            r20 = Reflect.apply(r20, r8, [r21]);
            r9 = r20 < r1;
            r2 = 0;
            if (r9) { block = 3742; continue; }
            r5 = 100;
            r9 = r20 > r5;
            r2 = 1;
            if (r9) { block = 3742; continue; }
            r2 = r20 / r5;
          case 3742:
            r0 = r0 + r4;
            r0 = r0 % r4;
            r0 = r0 / r4;
            r0 = Reflect.apply(r19, r1, [r0, r3, r2]);
            r20 = r17[12];
            r19 = r20.endsWith;
            r17 = "%";
            r19 = Reflect.apply(r19, r20, [r17]);
            r17 = H.globalValue("parseFloat");
            r17 = Reflect.apply(r17, r8, [r20]);
            if (r19) { block = 3801; continue; }
            r20 = r17;
            block = 3808; continue;
          case 3801:
            r2 = 100;
            r20 = r17 / r2;
          case 3808:
            r9 = r20 < r1;
            r17 = 0;
            if (r9) { block = 3853; continue; }
            r1 = 1;
            r9 = r20 > r1;
            r1 = 255;
            r17 = r1;
            if (r9) { block = 3853; continue; }
            r19 = H.globalValue("Math");
            r18 = r19.round;
            r1 = r20 * r1;
            r17 = Reflect.apply(r18, r19, [r1]);
          case 3853:
            r0 = r0 | r17;
            r7 = r0 >>> 0;
            block = 4784; continue;
          case 3865:
            r17 = globalThis;
            r17 = H.globalValue("parseInt");
            r19 = r16[1];
            r18 = r16[1];
            r19 = r19 + r18;
            r18 = r16[2];
            r19 = r19 + r18;
            r18 = r16[2];
            r19 = r19 + r18;
            r18 = r16[3];
            r19 = r19 + r18;
            r18 = r16[3];
            r19 = r19 + r18;
            r18 = r16[4];
            r18 = r19 + r18;
            r16 = r16[4];
            r16 = r18 + r16;
            r0 = 16;
            r16 = Reflect.apply(r17, r8, [r16, r0]);
            r7 = r16 >>> 0;
            block = 4784; continue;
          case 3950:
            r16 = globalThis;
            r16 = H.globalValue("parseInt");
            r14 = r14[1];
            r0 = 16;
            r14 = Reflect.apply(r16, r8, [r14, r0]);
            r7 = r14 >>> 0;
            block = 4784; continue;
          case 3979:
            r14 = globalThis;
            r14 = H.globalValue("parseInt");
            r17 = r12[1];
            r16 = r12[1];
            r17 = r17 + r16;
            r16 = r12[2];
            r17 = r17 + r16;
            r16 = r12[2];
            r17 = r17 + r16;
            r16 = r12[3];
            r16 = r17 + r16;
            r12 = r12[3];
            r16 = r16 + r12;
            r0 = 16;
            r12 = "ff";
            r12 = r16 + r12;
            r12 = Reflect.apply(r14, r8, [r12, r0]);
            r7 = r12 >>> 0;
            block = 4784; continue;
          case 4058:
            r12 = r15[9];
            if (!(r12 === r8)) { block = 4499; continue; }
            r12 = r15[5];
            if (!(r12 === r8)) { block = 4245; continue; }
            r16 = r15[2];
            r14 = globalThis;
            r12 = H.globalValue("parseInt");
            r2 = 10;
            r17 = Reflect.apply(r12, r8, [r16, r2]);
            r12 = 0;
            r9 = r17 < r12;
            r16 = 0;
            if (r9) { block = 4125; continue; }
            r0 = 255;
            r16 = r17;
            if (!(r16 > r0)) { block = 4125; continue; }
            r16 = r0;
          case 4125:
            r0 = 24;
            r1 = r16 << r0;
            r17 = r15[3];
            r16 = H.globalValue("parseInt");
            r17 = Reflect.apply(r16, r8, [r17, r2]);
            r9 = r17 < r12;
            r16 = 0;
            if (r9) { block = 4170; continue; }
            r0 = 255;
            r16 = r17;
            if (!(r16 > r0)) { block = 4170; continue; }
            r16 = r0;
          case 4170:
            r0 = 16;
            r0 = r16 << r0;
            r16 = r15[4];
            r14 = H.globalValue("parseInt");
            r14 = Reflect.apply(r14, r8, [r16, r2]);
            r9 = r14 < r12;
            r12 = 0;
            if (r9) { block = 4215; continue; }
            r2 = 255;
            r12 = r14;
            if (!(r12 > r2)) { block = 4215; continue; }
            r12 = r2;
          case 4215:
            r2 = r1 | r0;
            r0 = 8;
            r0 = r12 << r0;
            r1 = 255;
            r0 = r2 | r0;
            r0 = r0 | r1;
            r7 = r0 >>> 0;
            block = 4784; continue;
          case 4245:
            r16 = r15[5];
            r14 = globalThis;
            r12 = H.globalValue("parseInt");
            r1 = 10;
            r17 = Reflect.apply(r12, r8, [r16, r1]);
            r12 = 0;
            r9 = r17 < r12;
            r16 = 0;
            if (r9) { block = 4290; continue; }
            r0 = 255;
            r16 = r17;
            if (!(r16 > r0)) { block = 4290; continue; }
            r16 = r0;
          case 4290:
            r0 = 24;
            r2 = r16 << r0;
            r17 = r15[6];
            r16 = H.globalValue("parseInt");
            r17 = Reflect.apply(r16, r8, [r17, r1]);
            r9 = r17 < r12;
            r16 = 0;
            if (r9) { block = 4335; continue; }
            r0 = 255;
            r16 = r17;
            if (!(r16 > r0)) { block = 4335; continue; }
            r16 = r0;
          case 4335:
            r0 = 16;
            r0 = r16 << r0;
            r17 = r15[7];
            r16 = H.globalValue("parseInt");
            r17 = Reflect.apply(r16, r8, [r17, r1]);
            r9 = r17 < r12;
            r16 = 0;
            if (r9) { block = 4380; continue; }
            r1 = 255;
            r16 = r17;
            if (!(r16 > r1)) { block = 4380; continue; }
            r16 = r1;
          case 4380:
            r1 = 8;
            r1 = r16 << r1;
            r18 = r15[8];
            r17 = r18.endsWith;
            r16 = "%";
            r17 = Reflect.apply(r17, r18, [r16]);
            r16 = H.globalValue("parseFloat");
            r16 = Reflect.apply(r16, r8, [r18]);
            if (r17) { block = 4427; continue; }
            r17 = r16;
            block = 4434; continue;
          case 4427:
            r3 = 100;
            r17 = r16 / r3;
          case 4434:
            r9 = r17 < r12;
            r12 = 0;
            if (r9) { block = 4479; continue; }
            r3 = 1;
            r9 = r17 > r3;
            r3 = 255;
            r12 = r3;
            if (r9) { block = 4479; continue; }
            r16 = H.globalValue("Math");
            r14 = r16.round;
            r3 = r17 * r3;
            r12 = Reflect.apply(r14, r16, [r3]);
          case 4479:
            r0 = r2 | r0;
            r0 = r0 | r1;
            r0 = r0 | r12;
            r7 = r0 >>> 0;
            block = 4784; continue;
          case 4499:
            r16 = r15[9];
            r14 = globalThis;
            r12 = H.globalValue("parseInt");
            r1 = 10;
            r17 = Reflect.apply(r12, r8, [r16, r1]);
            r12 = 0;
            r9 = r17 < r12;
            r16 = 0;
            if (r9) { block = 4544; continue; }
            r0 = 255;
            r16 = r17;
            if (!(r16 > r0)) { block = 4544; continue; }
            r16 = r0;
          case 4544:
            r0 = 24;
            r2 = r16 << r0;
            r17 = r15[10];
            r16 = H.globalValue("parseInt");
            r17 = Reflect.apply(r16, r8, [r17, r1]);
            r9 = r17 < r12;
            r16 = 0;
            if (r9) { block = 4589; continue; }
            r0 = 255;
            r16 = r17;
            if (!(r16 > r0)) { block = 4589; continue; }
            r16 = r0;
          case 4589:
            r0 = 16;
            r0 = r16 << r0;
            r17 = r15[11];
            r16 = H.globalValue("parseInt");
            r17 = Reflect.apply(r16, r8, [r17, r1]);
            r9 = r17 < r12;
            r16 = 0;
            if (r9) { block = 4634; continue; }
            r1 = 255;
            r16 = r17;
            if (!(r16 > r1)) { block = 4634; continue; }
            r16 = r1;
          case 4634:
            r1 = 8;
            r1 = r16 << r1;
            r17 = r15[12];
            r16 = r17.endsWith;
            r15 = "%";
            r16 = Reflect.apply(r16, r17, [r15]);
            r15 = H.globalValue("parseFloat");
            r15 = Reflect.apply(r15, r8, [r17]);
            if (r16) { block = 4681; continue; }
            r16 = r15;
            block = 4688; continue;
          case 4681:
            r3 = 100;
            r16 = r15 / r3;
          case 4688:
            r9 = r16 < r12;
            r12 = 0;
            if (r9) { block = 4733; continue; }
            r3 = 1;
            r9 = r16 > r3;
            r3 = 255;
            r12 = r3;
            if (r9) { block = 4733; continue; }
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r3 = r16 * r3;
            r12 = Reflect.apply(r14, r15, [r3]);
          case 4733:
            r0 = r2 | r0;
            r0 = r0 | r1;
            r0 = r0 | r12;
            r7 = r0 >>> 0;
            block = 4784; continue;
          case 4750:
            r12 = globalThis;
            r12 = H.globalValue("parseInt");
            r14 = r11[1];
            r11 = "ff";
            r11 = r14 + r11;
            r0 = 16;
            r11 = Reflect.apply(r12, r8, [r11, r0]);
            r7 = r11 >>> 0;
          case 4784:
            r11 = r13.size;
            r0 = 1024;
            if (!(r11 >= r0)) { block = 4832; continue; }
            r12 = r13.delete;
            r11 = r13.keys;
            r14 = Reflect.apply(r11, r13, []);
            r11 = r14.next;
            r11 = Reflect.apply(r11, r14, []);
            r11 = r11.value;
            r11 = Reflect.apply(r12, r13, [r11]);
          case 4832:
            r11 = r13.set;
            r11 = Reflect.apply(r11, r13, [r10, r7]);
            return r7;
          case 4845:
            r11 = r13.get;
            r11 = Reflect.apply(r11, r13, [r10]);
            r12 = r13.delete;
            r12 = Reflect.apply(r12, r13, [r10]);
            r12 = r13.set;
            r12 = Reflect.apply(r12, r13, [r10, r11]);
            return r11;
          case 4878:
            r7 = null;
            return r7;
          case 4882:
            r0 = r10 >>> 0;
            if (!(r0 === r10)) { block = 4909; continue; }
            r0 = 0;
            if (!(r10 >= r0)) { block = 4909; continue; }
            r0 = 4294967295.0;
            if (r10 <= r0) { block = 4913; continue; }
          case 4909:
            r7 = null;
            return r7;
          case 4913:
            return r10;
        }
      }
    }, env);
  }

  // F3233 · hslToRgb
  function make3233(env) {
    return H.capture(function hslToRgb(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg2;
            r3 = arg3;
            r9 = 0.5;
            if (r3 < r9) { block = 34; continue; }
            r1 = r3 * r5;
            r0 = r3 + r5;
            r1 = r0 - r1;
            block = 45; continue;
          case 34:
            r0 = 1;
            r0 = r0 + r5;
            r1 = r3 * r0;
          case 45:
            r6 = arg1;
            r7 = 0.3333333333333333;
            r4 = r6 + r7;
            r13 = 0;
            r0 = r4;
            if (!(r0 < r13)) { block = 78; continue; }
            r5 = 1;
            r0 = r4 + r5;
          case 78:
            r10 = 1;
            r2 = r0;
            if (!(r10 < r2)) { block = 92; continue; }
            r2 = r0 - r10;
          case 92:
            r0 = 2;
            r0 = r0 * r3;
            r4 = r0 - r1;
            r5 = 0.16666666666666666;
            if (r2 < r5) { block = 166; continue; }
            r3 = r1;
            if (r2 < r9) { block = 185; continue; }
            r0 = 0.6666666666666666;
            r3 = r4;
            if (!(r2 < r0)) { block = 185; continue; }
            r8 = 6;
            r11 = r0 - r2;
            r0 = r1 - r4;
            r0 = r0 * r11;
            r0 = r0 * r8;
            r3 = r4 + r0;
            block = 185; continue;
          case 166:
            r8 = 6;
            r0 = r1 - r4;
            r0 = r0 * r8;
            r0 = r0 * r2;
            r3 = r4 + r0;
          case 185:
            r0 = r6;
            if (!(r0 < r13)) { block = 196; continue; }
            r0 = r6 + r10;
          case 196:
            r8 = r0;
            if (!(r10 < r8)) { block = 207; continue; }
            r8 = r0 - r10;
          case 207:
            if (r8 < r5) { block = 260; continue; }
            r0 = r1;
            if (r8 < r9) { block = 279; continue; }
            r2 = 0.6666666666666666;
            r0 = r4;
            if (!(r8 < r2)) { block = 279; continue; }
            r11 = 6;
            r12 = r2 - r8;
            r2 = r1 - r4;
            r2 = r2 * r12;
            r2 = r2 * r11;
            r0 = r4 + r2;
            block = 279; continue;
          case 260:
            r11 = 6;
            r2 = r1 - r4;
            r2 = r2 * r11;
            r2 = r2 * r8;
            r0 = r4 + r2;
          case 279:
            r7 = r6 - r7;
            r6 = r7;
            if (!(r6 < r13)) { block = 294; continue; }
            r6 = r7 + r10;
          case 294:
            r7 = r6;
            if (!(r10 < r7)) { block = 305; continue; }
            r7 = r6 - r10;
          case 305:
            if (r7 < r5) { block = 358; continue; }
            r5 = r1;
            if (r7 < r9) { block = 377; continue; }
            r9 = 0.6666666666666666;
            r5 = r4;
            if (!(r7 < r9)) { block = 377; continue; }
            r6 = 6;
            r10 = r9 - r7;
            r9 = r1 - r4;
            r9 = r9 * r10;
            r9 = r9 * r6;
            r5 = r4 + r9;
            block = 377; continue;
          case 358:
            r9 = 6;
            r1 = r1 - r4;
            r1 = r1 * r9;
            r1 = r1 * r7;
            r5 = r4 + r1;
          case 377:
            r14 = globalThis;
            r16 = H.globalValue("Math");
            r15 = r16.round;
            r1 = 255;
            r3 = r3 * r1;
            r15 = Reflect.apply(r15, r16, [r3]);
            r3 = 24;
            r3 = r15 << r3;
            r16 = H.globalValue("Math");
            r15 = r16.round;
            r0 = r0 * r1;
            r15 = Reflect.apply(r15, r16, [r0]);
            r0 = 16;
            r0 = r15 << r0;
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r1 = r5 * r1;
            r14 = Reflect.apply(r14, r15, [r1]);
            r1 = 8;
            r1 = r14 << r1;
            r0 = r3 | r0;
            r0 = r0 | r1;
            return r0;
        }
      }
    }, env);
  }

  // F3234 · hwbToRgb
  function make3234(env) {
    return H.capture(function hwbToRgb(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg2;
            r10 = arg3;
            r11 = r9 + r10;
            r1 = 1;
            if (r1 <= r11) { block = 454; continue; }
            r5 = arg1;
            r2 = 0.3333333333333333;
            r3 = r5 + r2;
            r8 = 0;
            r0 = r3;
            if (!(r0 < r8)) { block = 50; continue; }
            r0 = r3 + r1;
          case 50:
            r4 = r0;
            if (!(r1 < r4)) { block = 61; continue; }
            r4 = r0 - r1;
          case 61:
            r7 = 0.16666666666666666;
            if (r4 < r7) { block = 129; continue; }
            r0 = 0.5;
            r3 = r1;
            if (r4 < r0) { block = 140; continue; }
            r0 = 0.6666666666666666;
            r3 = 0;
            if (!(r4 < r0)) { block = 140; continue; }
            r6 = 6;
            r0 = r0 - r4;
            r0 = r1 * r0;
            r0 = r0 * r6;
            r3 = r8 + r0;
            block = 140; continue;
          case 129:
            r0 = 6;
            r0 = r0 * r4;
            r3 = r8 + r0;
          case 140:
            r0 = r5;
            if (!(r0 < r8)) { block = 151; continue; }
            r0 = r5 + r1;
          case 151:
            r6 = r0;
            if (!(r1 < r6)) { block = 162; continue; }
            r6 = r0 - r1;
          case 162:
            if (r6 < r7) { block = 220; continue; }
            r4 = 0.5;
            r0 = r1;
            if (r6 < r4) { block = 231; continue; }
            r4 = 0.6666666666666666;
            r0 = 0;
            if (!(r6 < r4)) { block = 231; continue; }
            r12 = 6;
            r4 = r4 - r6;
            r4 = r1 * r4;
            r4 = r4 * r12;
            r0 = r8 + r4;
            block = 231; continue;
          case 220:
            r4 = 6;
            r4 = r4 * r6;
            r0 = r8 + r4;
          case 231:
            r5 = r5 - r2;
            r2 = r5;
            if (!(r2 < r8)) { block = 246; continue; }
            r2 = r5 + r1;
          case 246:
            r5 = r2;
            if (!(r1 < r5)) { block = 257; continue; }
            r5 = r2 - r1;
          case 257:
            if (r5 < r7) { block = 315; continue; }
            r2 = 0.5;
            r7 = r1;
            if (r5 < r2) { block = 326; continue; }
            r2 = 0.6666666666666666;
            r7 = 0;
            if (!(r5 < r2)) { block = 326; continue; }
            r4 = 6;
            r2 = r2 - r5;
            r2 = r1 * r2;
            r2 = r2 * r4;
            r7 = r8 + r2;
            block = 326; continue;
          case 315:
            r2 = 6;
            r2 = r2 * r5;
            r7 = r8 + r2;
          case 326:
            r1 = r1 - r9;
            r1 = r1 - r10;
            r3 = r3 * r1;
            r3 = r3 + r9;
            r0 = r0 * r1;
            r0 = r0 + r9;
            r13 = globalThis;
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r10 = 255;
            r3 = r3 * r10;
            r14 = Reflect.apply(r14, r15, [r3]);
            r3 = 24;
            r3 = r14 << r3;
            r15 = H.globalValue("Math");
            r14 = r15.round;
            r0 = r0 * r10;
            r14 = Reflect.apply(r14, r15, [r0]);
            r0 = 16;
            r0 = r14 << r0;
            r14 = H.globalValue("Math");
            r13 = r14.round;
            r1 = r7 * r1;
            r1 = r1 + r9;
            r1 = r1 * r10;
            r13 = Reflect.apply(r13, r14, [r1]);
            r1 = 8;
            r1 = r13 << r1;
            r0 = r3 | r0;
            r0 = r0 | r1;
            return r0;
          case 454:
            r13 = globalThis;
            r14 = H.globalValue("Math");
            r13 = r14.round;
            r0 = 255;
            r0 = r9 * r0;
            r0 = r0 / r11;
            r13 = Reflect.apply(r13, r14, [r0]);
            r0 = 24;
            r9 = r13 << r0;
            r0 = 16;
            r0 = r13 << r0;
            r11 = 8;
            r11 = r13 << r11;
            r0 = r9 | r0;
            r0 = r0 | r11;
            return r0;
        }
      }
    }, env);
  }

  // F3235 · call
  function make3235(env) {
    return H.capture(function call() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_join = value.join;
      const value2 = Reflect.apply(get_join, value, [")\\s*,?\\s*("]);
      const value3 = "\\(\\s*(" + value2;
      return value3 + ")\\s*\\)";
    }, env);
  }

  // F3236 · callModern
  function make3236(env) {
    return H.capture(function callModern() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_join = value.join;
      const value2 = Reflect.apply(get_join, value, [")\\s*("]);
      const value3 = "\\(\\s*(" + value2;
      return value3 + ")\\s*\\)";
    }, env);
  }

  // F3237 · callWithSlashSeparator
  function make3237(env) {
    return H.capture(function callWithSlashSeparator() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_slice = value.slice;
      const get_length = value.length;
      const value2 = get_length - 1;
      const value3 = Reflect.apply(get_slice, value, [0, value2]);
      const get_join = value3.join;
      const value4 = Reflect.apply(get_join, value3, [")\\s*,?\\s*("]);
      const value5 = "\\(\\s*(" + value4;
      const get_length2 = value.length;
      const value6 = get_length2 - 1;
      const value7 = value[value6];
      const value8 = value5 + ")\\s*/\\s*(";
      const value9 = value8 + value7;
      return value9 + ")\\s*\\)";
    }, env);
  }

  // F3238 · commaSeparatedCall
  function make3238(env) {
    return H.capture(function commaSeparatedCall() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_join = value.join;
      const value2 = Reflect.apply(get_join, value, [")\\s*,\\s*("]);
      const value3 = "\\(\\s*(" + value2;
      return value3 + ")\\s*\\)";
    }, env);
  }

  return make31(void 0);
};

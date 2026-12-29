// Metro 649 · RGBtoHSV
module.exports = function(H) {
  // F650
  function make650(env) {
    return H.capture(function module649(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      r5 = exports;
      r2 = void 0;
      r8 = make6184(r2);
      r9 = make6185(r2);
      r10 = make6186(r2);
      r7 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r11, r12, [r5, r6, r4]);
      r5.ColorProperties = r2;
      r5.RGBtoHSV = r2;
      r5.blue = r2;
      r5.clampRGBA = r2;
      r5.contrastColor = r2;
      r5.convertToRGBA = r2;
      r5.green = r2;
      r5.hsvToColor = r2;
      r5.isColor = r2;
      r5.normalizeColor = r2;
      r5.opacity = r2;
      r5.processColorInitially = r2;
      r5.red = r2;
      r5.rgbaArrayToRGBAColor = r2;
      r5.rgbaColor = r2;
      r5.toGammaSpace = r2;
      r5.toLinearSpace = r2;
      r12 = {rgb: null, rgba: null, hsl: null, hsla: null, hwb: null, hex3: null, hex4: null, hex6: null, hex8: null};
      r13 = H.globalValue("RegExp");
      r6 = "[-+]?\\d*\\.?\\d+";
      r14 = Reflect.apply(r8, r2, [r6, r6, r6]);
      r11 = void 0;
      r4 = "rgb";
      r21 = r4 + r14;
      r22 = r11;
      r4 = Reflect.construct(r13, [r21]);
      r4 = H.isObject(r4) ? r4 : r11;
      r12.rgb = r4;
      r13 = H.globalValue("RegExp");
      r22 = void 0;
      r21 = r6;
      r20 = r6;
      r19 = r6;
      r18 = r6;
      r17 = Reflect.apply(r10, r22, [r21, r20, r19, r18]);
      r19 = Reflect.apply(r9, r22, [r21, r20, r19, r18]);
      r4 = H.globalValue("HermesInternal");
      r11 = r4.concat;
      r16 = ")";
      r15 = "|";
      r22 = "rgba(";
      r21 = r17;
      r20 = r15;
      r18 = r16;
      r21 = Reflect.apply(r11, r22, [r21, r20, r19, r18]);
      r11 = void 0;
      r22 = r11;
      r4 = Reflect.construct(r13, [r21]);
      r4 = H.isObject(r4) ? r4 : r11;
      r12.rgba = r4;
      r14 = H.globalValue("RegExp");
      r4 = "[-+]?\\d*\\.?\\d+%";
      r17 = Reflect.apply(r8, r2, [r6, r4, r4]);
      r13 = void 0;
      r11 = "hsl";
      r21 = r11 + r17;
      r22 = r13;
      r11 = Reflect.construct(r14, [r21]);
      r11 = H.isObject(r11) ? r11 : r13;
      r12.hsl = r11;
      r11 = H.globalValue("RegExp");
      r22 = void 0;
      r21 = r6;
      r20 = r4;
      r19 = r4;
      r18 = r6;
      r14 = Reflect.apply(r10, r22, [r21, r20, r19, r18]);
      r19 = Reflect.apply(r9, r22, [r21, r20, r19, r18]);
      r9 = H.globalValue("HermesInternal");
      r10 = r9.concat;
      r22 = "hsla(";
      r21 = r14;
      r20 = r15;
      r18 = r16;
      r21 = Reflect.apply(r10, r22, [r21, r20, r19, r18]);
      r10 = void 0;
      r22 = r10;
      r9 = Reflect.construct(r11, [r21]);
      r9 = H.isObject(r9) ? r9 : r10;
      r12.hsla = r9;
      r7 = H.globalValue("RegExp");
      r8 = Reflect.apply(r8, r2, [r6, r4, r4]);
      r6 = void 0;
      r4 = "hwb";
      r21 = r4 + r8;
      r22 = r6;
      r4 = Reflect.construct(r7, [r21]);
      r4 = H.isObject(r4) ? r4 : r6;
      r12.hwb = r4;
      r4 = new RegExp("^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$", "");
      r12.hex3 = r4;
      r4 = new RegExp("^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$", "");
      r12.hex4 = r4;
      r4 = new RegExp("^#([0-9a-fA-F]{6})$", "");
      r12.hex6 = r4;
      r4 = new RegExp("^#([0-9a-fA-F]{8})$", "");
      r12.hex8 = r4;
      r7 = [];
      r4 = {code: "(function hue2rgb_Pnpm_ColorsTs1(p,q,t){if(t<0){t+=1;}if(t>1){t-=1;}if(t<1/6){return p+(q-p)*6*t;}if(t<1/2){return q;}if(t<2/3){return p+(q-p)*(2/3-t)*6;}return p;})"};
      r7[0] = r4;
      r4 = r7;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r7;
      }
      if (!(r1)) {
        H.close(r6, false);
      }
      r6 = make20351(r2);
      r0 = 16254463607644.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r4 = [];
      r7 = {code: "(function hslToRgb_Pnpm_ColorsTs2(h,s,l){let[hue2rgb]=this.__closure;const q=l<0.5?l*(1+s):l+s-l*s;const p=2*l-q;const r=hue2rgb(p,q,h+1/3);const g=hue2rgb(p,q,h);const b=hue2rgb(p,q,h-1/3);return Math.round(r*255)<<24|Math.round(g*255)<<16|Math.round(b*255)<<8;})"};
      r4[0] = r7;
      r4[1] = r6;
      r7 = H.scope(env);
      r7[0] = r2;
      r10 = r4;
      r9 = H.begin(r10);
      r4 = r10;
      step = H.next(r9); if (step) { r8 = step.value; } else { r9 = r8 = void 0; };
      r4 = r9;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r7[0] = r8;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = make20352(r7);
      r7 = [];
      r7[0] = r8;
      r9.__closure = r7;
      r0 = 1377722639110.0;
      r9.__workletHash = r0;
      r9.__initData = r4;
      r4 = [];
      r7 = {code: "(function hwbToRgb_Pnpm_ColorsTs3(h,w,b){let[hue2rgb]=this.__closure;if(w+b>=1){const gray=Math.round(w*255/(w+b));return gray<<24|gray<<16|gray<<8;}const red=hue2rgb(0,1,h+1/3)*(1-w-b)+w;const green=hue2rgb(0,1,h)*(1-w-b)+w;const blue=hue2rgb(0,1,h-1/3)*(1-w-b)+w;return Math.round(red*255)<<24|Math.round(green*255)<<16|Math.round(blue*255)<<8;})"};
      r4[0] = r7;
      r4[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r10 = r4;
      r7 = H.begin(r10);
      r4 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r6[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r6 = make20353(r6);
      r7 = [];
      r7[0] = r8;
      r6.__closure = r7;
      r0 = 9149145136428.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r8 = [];
      r4 = {code: "(function parse255_Pnpm_ColorsTs4(str){const int=Number.parseInt(str,10);if(int<0){return 0;}if(int>255){return 255;}return int;})"};
      r8[0] = r4;
      r4 = r8;
      r7 = H.begin(r4);
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r11 = make20354(r2);
      r0 = 8070531630349.0;
      r11.__workletHash = r0;
      r11.__initData = r4;
      r8 = [];
      r4 = {code: "(function parse360_Pnpm_ColorsTs5(str){const int=Number.parseFloat(str);return(int%360+360)%360/360;})"};
      r8[0] = r4;
      r4 = r8;
      r7 = H.begin(r4);
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r8 = make20355(r2);
      r0 = 13350151787138.0;
      r8.__workletHash = r0;
      r8.__initData = r4;
      r10 = [];
      r4 = {code: "(function parse1_Pnpm_ColorsTs6(str){const num=Number.parseFloat(str);if(num<0){return 0;}if(num>1){return 255;}return Math.round(num*255);})"};
      r10[0] = r4;
      r4 = r10;
      r7 = H.begin(r4);
      step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r10;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r10 = make20356(r2);
      r0 = 14960225290180.0;
      r10.__workletHash = r0;
      r10.__initData = r4;
      r13 = [];
      r4 = {code: "(function parsePercentage_Pnpm_ColorsTs7(str){const int=Number.parseFloat(str);if(int<0){return 0;}if(int>100){return 1;}return int/100;})"};
      r13[0] = r4;
      r4 = r13;
      r7 = H.begin(r4);
      step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r13;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20357(r2);
      r0 = 5602847076180.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r14 = [];
      r4 = {code: "(function clampRGBA_Pnpm_ColorsTs8(RGBA){for(let i=0;i<4;i++){RGBA[i]=Math.max(0,Math.min(RGBA[i],1));}})"};
      r14[0] = r4;
      r13 = r14;
      r4 = H.begin(r13);
      step = H.next(r4); if (step) { r14 = step.value; } else { r4 = r14 = void 0; };
      r13 = r4;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r14;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20358(r2);
      r0 = 14713718353334.0;
      r4.__workletHash = r0;
      r4.__initData = r13;
      r5.clampRGBA = r4;
      r4 = ["backgroundColor", "borderBottomColor", "borderColor", "borderLeftColor", "borderRightColor", "borderTopColor", "borderStartColor", "borderEndColor", "borderBlockColor", "borderBlockEndColor", "borderBlockStartColor", "color", "outlineColor", "placeholderTextColor", "shadowColor", "textDecorationColor", "tintColor", "textShadowColor", "overlayColor", "fill", "floodColor", "lightingColor", "stopColor", "stroke"];
      r5.ColorProperties = r4;
      r4 = [];
      r13 = {code: "(function normalizeColor_Pnpm_ColorsTs9(color){let[MATCHERS,names,parse255,parse1,hslToRgb,parse360,parsePercentage,hwbToRgb]=this.__closure;if(typeof color==='number'){if(color>>>0===color&&color>=0&&color<=0xffffffff){return color;}return null;}if(typeof color!=='string'){return null;}let match;if(match=MATCHERS.hex6.exec(color)){return Number.parseInt(match[1]+'ff',16)>>>0;}if(Object.prototype.hasOwnProperty.call(names,color)){return names[color];}if(match=MATCHERS.rgb.exec(color)){return((parse255(match[1])<<24|parse255(match[2])<<16|parse255(match[3])<<8|0x000000ff)>>>0);}if(match=MATCHERS.rgba.exec(color)){if(match[6]!==undefined){return(parse255(match[6])<<24|parse255(match[7])<<16|parse255(match[8])<<8|parse1(match[9]))>>>0;}return(parse255(match[2])<<24|parse255(match[3])<<16|parse255(match[4])<<8|parse1(match[5]))>>>0;}if(match=MATCHERS.hex3.exec(color)){return Number.parseInt(match[1]+match[1]+match[2]+match[2]+match[3]+match[3]+'ff',16)>>>0;}if(match=MATCHERS.hex8.exec(color)){return Number.parseInt(match[1],16)>>>0;}if(match=MATCHERS.hex4.exec(color)){return Number.parseInt(match[1]+match[1]+match[2]+match[2]+match[3]+match[3]+match[4]+match[4],16)>>>0;}if(match=MATCHERS.hsl.exec(color)){return(hslToRgb(parse360(match[1]),parsePercentage(match[2]),parsePercentage(match[3]))|0x000000ff)>>>0;}if(match=MATCHERS.hsla.exec(color)){if(match[6]!==undefined){return(hslToRgb(parse360(match[6]),parsePercentage(match[7]),parsePercentage(match[8]))|parse1(match[9]))>>>0;}return(hslToRgb(parse360(match[2]),parsePercentage(match[3]),parsePercentage(match[4]))|parse1(match[5]))>>>0;}if(match=MATCHERS.hwb.exec(color)){return(hwbToRgb(parse360(match[1]),parsePercentage(match[2]),parsePercentage(match[3]))|0x000000ff)>>>0;}return null;})"};
      r4[0] = r13;
      r4[1] = r12;
      r12 = {transparent: 0, aliceblue: 4042850303.0, antiquewhite: 4209760255.0, aqua: 16777215, aquamarine: 2147472639, azure: 4043309055.0, beige: 4126530815.0, bisque: 4293182719.0, black: 255, blanchedalmond: 4293643775.0, blue: 65535, blueviolet: 2318131967.0, brown: 2771004159.0, burlywood: 3736635391.0, burntsienna: 3934150143.0, cadetblue: 1604231423, chartreuse: 2147418367, chocolate: 3530104575.0, coral: 4286533887.0, cornflowerblue: 1687547391, cornsilk: 4294499583.0, crimson: 3692313855.0, cyan: 16777215, darkblue: 35839, darkcyan: 9145343, darkgoldenrod: 3095792639.0, darkgray: 2846468607.0, darkgreen: 6553855, darkgrey: 2846468607.0, darkkhaki: 3182914559.0, darkmagenta: 2332068863.0, darkolivegreen: 1433087999, darkorange: 4287365375.0, darkorchid: 2570243327.0, darkred: 2332033279.0, darksalmon: 3918953215.0, darkseagreen: 2411499519.0, darkslateblue: 1211993087, darkslategray: 793726975, darkslategrey: 793726975, darkturquoise: 13554175, darkviolet: 2483082239.0, deeppink: 4279538687.0, deepskyblue: 12582911, dimgray: 1768516095, dimgrey: 1768516095, dodgerblue: 512819199, firebrick: 2988581631.0, floralwhite: 4294635775.0, forestgreen: 579543807, fuchsia: 4278255615.0, gainsboro: 3705462015.0, ghostwhite: 4177068031.0, gold: 4292280575.0, goldenrod: 3668254975.0, gray: 2155905279.0, green: 8388863, greenyellow: 2919182335.0, grey: 2155905279.0, honeydew: 4043305215.0, hotpink: 4285117695.0, indianred: 3445382399.0, indigo: 1258324735, ivory: 4294963455.0, khaki: 4041641215.0, lavender: 3873897215.0, lavenderblush: 4293981695.0, lawngreen: 2096890111, lemonchiffon: 4294626815.0, lightblue: 2916673279.0, lightcoral: 4034953471.0, lightcyan: 3774873599.0, lightgoldenrodyellow: 4210742015.0, lightgray: 3553874943.0, lightgreen: 2431553791.0, lightgrey: 3553874943.0, lightpink: 4290167295.0, lightsalmon: 4288707327.0, lightseagreen: 548580095, lightskyblue: 2278488831.0, lightslategray: 2005441023, lightslategrey: 2005441023, lightsteelblue: 2965692159.0, lightyellow: 4294959359.0, lime: 16711935, limegreen: 852308735, linen: 4210091775.0, magenta: 4278255615.0, maroon: 2147483903.0, mediumaquamarine: 1724754687, mediumblue: 52735, mediumorchid: 3126187007.0, mediumpurple: 2473647103.0, mediumseagreen: 1018393087, mediumslateblue: 2070474495, mediumspringgreen: 16423679, mediumturquoise: 1221709055, mediumvioletred: 3340076543.0, midnightblue: 421097727, mintcream: 4127193855.0, mistyrose: 4293190143.0, moccasin: 4293178879.0, navajowhite: 4292783615.0, navy: 33023, oldlace: 4260751103.0, olive: 2155872511.0, olivedrab: 1804477439, orange: 4289003775.0, orangered: 4282712319.0, orchid: 3664828159.0, palegoldenrod: 4008225535.0, palegreen: 2566625535.0, paleturquoise: 2951671551.0, palevioletred: 3681588223.0, papayawhip: 4293907967.0, peachpuff: 4292524543.0, peru: 3448061951.0, pink: 4290825215.0, plum: 3718307327.0, powderblue: 2967529215.0, purple: 2147516671.0, rebeccapurple: 1714657791, red: 4278190335.0, rosybrown: 3163525119.0, royalblue: 1097458175, saddlebrown: 2336560127.0, salmon: 4202722047.0, sandybrown: 4104413439.0, seagreen: 780883967, seashell: 4294307583.0, sienna: 2689740287.0, silver: 3233857791.0, skyblue: 2278484991.0, slateblue: 1784335871, slategray: 1887473919, slategrey: 1887473919, snow: 4294638335.0, springgreen: 16744447, steelblue: 1182971135, tan: 3535047935.0, teal: 8421631, thistle: 3636451583.0, tomato: 4284696575.0, turquoise: 1088475391, violet: 4001558271.0, wheat: 4125012991.0, white: 4294967295.0, whitesmoke: 4126537215.0, yellow: 4294902015.0, yellowgreen: 2597139199.0};
      r4[2] = r12;
      r4[3] = r11;
      r4[4] = r10;
      r4[5] = r9;
      r4[6] = r8;
      r4[7] = r7;
      r4[8] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r6[4] = r2;
      r6[5] = r2;
      r6[6] = r2;
      r6[7] = r2;
      r16 = r4;
      r7 = H.begin(r16);
      r4 = r16;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      r15 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r8;
          r1 = r3;
        }
      }
      r6[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r8;
          r1 = r3;
        }
      }
      r6[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r8;
          r1 = r3;
        }
      }
      r6[2] = r13;
      r12 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r6[3] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r6[4] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r6[5] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r16;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r17 = r7;
        r3 = r17 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r6[6] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
        r17 = r7;
        r3 = r17 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r16;
          r1 = r3;
        }
      }
      r6[7] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r6 = make20359(r6);
      r7 = [];
      r7[0] = r15;
      r7[1] = r14;
      r7[2] = r13;
      r7[3] = r12;
      r7[4] = r11;
      r7[5] = r10;
      r7[6] = r9;
      r7[7] = r8;
      r6.__closure = r7;
      r0 = 5494639720821.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r5.normalizeColor = r6;
      r8 = [];
      r4 = {code: "(function pnpm_ColorsTs10(c){return(c>>24&255)/255;})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20360(r2);
      r0 = 11505816745320.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.opacity = r4;
      r8 = [];
      r4 = {code: "(function pnpm_ColorsTs11(c){return c>>16&255;})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20361(r2);
      r0 = 8372982820660.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.red = r4;
      r8 = [];
      r4 = {code: "(function pnpm_ColorsTs12(c){return c>>8&255;})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20362(r2);
      r0 = 5136009384232.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.green = r4;
      r8 = [];
      r4 = {code: "(function pnpm_ColorsTs13(c){return c&255;})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20363(r2);
      r0 = 6309177147793.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.blue = r4;
      r8 = [];
      r4 = {code: "(function pnpm_ColorsTs14(r,g,b,alpha=1){const safeAlpha=Math.round(alpha*1000)/1000;return\"rgba(\"+r+\", \"+g+\", \"+b+\", \"+safeAlpha+\")\";})"};
      r8[0] = r4;
      r7 = r8;
      r4 = H.begin(r7);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20364(r2);
      r0 = 11240051737826.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.rgbaColor = r4;
      r9 = [];
      r7 = {code: "(function RGBtoHSV_Pnpm_ColorsTs15(r,g,b){const max=Math.max(r,g,b);const min=Math.min(r,g,b);const d=max-min;const s=max===0?0:d/max;const v=max/255;let h=0;switch(max){case min:break;case r:h=g-b+d*(g<b?6:0);h/=6*d;break;case g:h=b-r+d*2;h/=6*d;break;case b:h=r-g+d*4;h/=6*d;break;}return{h:h,s:s,v:v};})"};
      r9[0] = r7;
      r8 = r9;
      r7 = H.begin(r8);
      step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
      r8 = r7;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r9;
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20365(r2);
      r0 = 11005480239680.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r5.RGBtoHSV = r7;
      r9 = [];
      r7 = {code: "(function HSVtoRGB_Pnpm_ColorsTs16(h,s,v){let r,g,b;const i=Math.floor(h*6);const f=h*6-i;const p=v*(1-s);const q=v*(1-f*s);const t=v*(1-(1-f)*s);switch(i%6){case 0:[r,g,b]=[v,t,p];break;case 1:[r,g,b]=[q,v,p];break;case 2:[r,g,b]=[p,v,t];break;case 3:[r,g,b]=[p,q,v];break;case 4:[r,g,b]=[t,p,v];break;case 5:[r,g,b]=[v,p,q];break;}return{r:Math.round(r*255),g:Math.round(g*255),b:Math.round(b*255)};})"};
      r9[0] = r7;
      r7 = r9;
      r8 = H.begin(r7);
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      if (!(r1)) {
        H.close(r8, false);
      }
      r8 = make20366(r2);
      r0 = 13782310861829.0;
      r8.__workletHash = r0;
      r8.__initData = r7;
      r7 = [];
      r9 = {code: "(function pnpm_ColorsTs17(h,s,v,a){let[HSVtoRGB,rgbaColor]=this.__closure;const{r:r,g:g,b:b}=HSVtoRGB(h,s,v);return rgbaColor(r,g,b,a);})"};
      r7[0] = r9;
      r7[1] = r8;
      r7[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r4[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make20367(r4);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r4.__closure = r8;
      r0 = 5585125910433.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.hsvToColor = r4;
      r4 = [];
      r7 = {code: "(function processColorInitially_Pnpm_ColorsTs18(color){let[normalizeColor]=this.__closure;if(color===null||color===undefined){return null;}let colorNumber;if(typeof color==='number'){colorNumber=color;}else{const normalizedColor=normalizeColor(color);if(typeof normalizedColor!=='number'){return normalizedColor;}colorNumber=normalizedColor;}return(colorNumber<<24|colorNumber>>>8)>>>0;})"};
      r4[0] = r7;
      r4[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r9 = r4;
      r7 = H.begin(r9);
      r4 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r6[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r6 = make20368(r6);
      r7 = [];
      r7[0] = r8;
      r6.__closure = r7;
      r0 = 16584286598390.0;
      r6.__workletHash = r0;
      r6.__initData = r4;
      r5.processColorInitially = r6;
      r7 = [];
      r4 = {code: "(function isColor_Pnpm_ColorsTs19(value){let[processColorInitially]=this.__closure;if(typeof value!=='string'){return false;}const processedColor=processColorInitially(value);return processedColor!==undefined&&processedColor!==null;})"};
      r7[0] = r4;
      r7[1] = r6;
      r4 = H.scope(env);
      r4[0] = r2;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r4[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r4 = make20369(r4);
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 3251291322125.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r5.isColor = r4;
      r4 = [];
      r7 = {code: "(function convertToRGBA_Pnpm_ColorsTs20(color){let[processColorInitially]=this.__closure;const processedColor=processColorInitially(color);const a=(processedColor>>>24)/255;const r=(processedColor<<8>>>24)/255;const g=(processedColor<<16>>>24)/255;const b=(processedColor<<24>>>24)/255;return[r,g,b,a];})"};
      r4[0] = r7;
      r4[1] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r9 = r4;
      r7 = H.begin(r9);
      r4 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r4 = r7;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r6[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = make20370(r6);
      r6 = [];
      r6[0] = r8;
      r7.__closure = r6;
      r0 = 15622154885026.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r5.convertToRGBA = r7;
      r8 = [];
      r4 = {code: "(function rgbaArrayToRGBAColor_Pnpm_ColorsTs21(RGBA){const alpha=RGBA[3]<0.001?0:RGBA[3];return\"rgba(\"+Math.round(RGBA[0]*255)+\", \"+Math.round(RGBA[1]*255)+\", \"+Math.round(RGBA[2]*255)+\", \"+alpha+\")\";})"};
      r8[0] = r4;
      r6 = r8;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20371(r2);
      r0 = 1034819553610.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.rgbaArrayToRGBAColor = r4;
      r8 = [];
      r4 = {code: "(function toLinearSpace_Pnpm_ColorsTs22(RGBA,gamma=2.2){const res=[];for(let i=0;i<3;++i){res.push(Math.pow(RGBA[i],gamma));}res.push(RGBA[3]);return res;})"};
      r8[0] = r4;
      r6 = r8;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20372(r2);
      r0 = 8436632991389.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.toLinearSpace = r4;
      r8 = [];
      r4 = {code: "(function toGammaSpace_Pnpm_ColorsTs23(RGBA,gamma=2.2){const res=[];for(let i=0;i<3;++i){res.push(Math.pow(RGBA[i],1/gamma));}res.push(RGBA[3]);return res;})"};
      r8[0] = r4;
      r6 = r8;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20373(r2);
      r0 = 13620249357912.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.toGammaSpace = r4;
      r8 = [];
      r4 = {code: "(function toLinearChannel_Pnpm_ColorsTs24(c){return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);})"};
      r8[0] = r4;
      r6 = r8;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20374(r2);
      r0 = 17287289703658.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r6 = [];
      r8 = {code: "(function contrastColor_Pnpm_ColorsTs25(color){let[convertToRGBA,toLinearChannel]=this.__closure;const[r,g,b]=convertToRGBA(color);const luminance=0.2126*toLinearChannel(r)+0.7152*toLinearChannel(g)+0.0722*toLinearChannel(b);return 1.05*0.05>=(luminance+0.05)**2?'white':'black';})"};
      r6[0] = r8;
      r6[1] = r7;
      r6[2] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r10 = r6;
      r7 = H.begin(r10);
      r6 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r9 = void 0;
      if (!(r1)) {
        r8 = r10;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[0] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r3 = r11 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r10;
          r1 = r3;
        }
      }
      r4[1] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20375(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 12194788978229.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.contrastColor = r4;
      return r2;
    }, env);
  }

  // F6184 · call
  function make6184(env) {
    return H.capture(function call() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_join = value.join;
      const value2 = Reflect.apply(get_join, value, [")\\s*,?\\s*("]);
      const value3 = "\\(\\s*(" + value2;
      return value3 + ")\\s*\\)";
    }, env);
  }

  // F6185 · callWithSlashSeparator
  function make6185(env) {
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

  // F6186 · commaSeparatedCall
  function make6186(env) {
    return H.capture(function commaSeparatedCall() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_join = value.join;
      const value2 = Reflect.apply(get_join, value, [")\\s*,\\s*("]);
      const value3 = "\\(\\s*(" + value2;
      return value3 + ")\\s*\\)";
    }, env);
  }

  // F20351 · hue2rgb
  function make20351(env) {
    return H.capture(function hue2rgb(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = arg3;
      r0 = 0;
      r2 = r3;
      if (!(!(r2 < r0))) {
        r0 = 1;
        r2 = r3 + r0;
      }
      r0 = 1;
      r3 = r2;
      if (!(!(r3 > r0))) {
        r3 = r2 - r0;
      }
      r2 = arg1;
      r4 = arg2;
      r0 = 0.16666666666666666;
      if (!(r3 < r0)) {
        r0 = 0.5;
        if (!(r3 < r0)) {
          r0 = 0.6666666666666666;
          if (!(r3 < r0)) {
            return r2;
          }
          r5 = r4 - r2;
          r0 = r0 - r3;
          r1 = r5 * r0;
          r0 = 6;
          r0 = r1 * r0;
          r5 = r2 + r0;
          return r5;
        }
        return r4;
      }
      r4 = r4 - r2;
      r0 = 6;
      r0 = r4 * r0;
      r0 = r0 * r3;
      r2 = r2 + r0;
      return r2;
    }, env);
  }

  // F20352 · hslToRgb
  function make20352(env) {
    return H.capture(function hslToRgb(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = arg2;
      r7 = arg3;
      r0 = 0.5;
      if (!(r7 < r0)) {
        r6 = r7 + r4;
        r5 = r7 * r4;
        r5 = r6 - r5;
      } else {
        r0 = 1;
        r4 = r0 + r4;
        r5 = r7 * r4;
      }
      r4 = env;
      r6 = arg1;
      r0 = 2;
      r0 = r0 * r7;
      r1 = r0 - r5;
      r4 = r4[0];
      r0 = 0.3333333333333333;
      r7 = r6 + r0;
      r3 = void 0;
      r9 = Reflect.apply(r4, r3, [r1, r5, r7]);
      r8 = Reflect.apply(r4, r3, [r1, r5, r6]);
      r0 = r6 - r0;
      r6 = Reflect.apply(r4, r3, [r1, r5, r0]);
      r4 = globalThis;
      r7 = H.globalValue("Math");
      r5 = r7.round;
      r1 = 255;
      r0 = r9 * r1;
      r5 = Reflect.apply(r5, r7, [r0]);
      r0 = 24;
      r2 = r5 << r0;
      r7 = H.globalValue("Math");
      r5 = r7.round;
      r0 = r8 * r1;
      r5 = Reflect.apply(r5, r7, [r0]);
      r0 = 16;
      r0 = r5 << r0;
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r1 = r6 * r1;
      r4 = Reflect.apply(r4, r5, [r1]);
      r1 = 8;
      r1 = r4 << r1;
      r0 = r2 | r0;
      r0 = r0 | r1;
      return r0;
    }, env);
  }

  // F20353 · hwbToRgb
  function make20353(env) {
    return H.capture(function hwbToRgb(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r8 = arg2;
      r7 = arg3;
      r5 = r8 + r7;
      r0 = 1;
      if (!(r5 >= r0)) {
        r5 = env;
        r6 = arg1;
        r5 = r5[0];
        r1 = 0.3333333333333333;
        r9 = r6 + r1;
        r3 = 0;
        r4 = void 0;
        r9 = Reflect.apply(r5, r4, [r3, r0, r9]);
        r2 = r0 - r8;
        r2 = r2 - r7;
        r2 = r9 * r2;
        r12 = r2 + r8;
        r9 = Reflect.apply(r5, r4, [r3, r0, r6]);
        r2 = r0 - r8;
        r2 = r2 - r7;
        r2 = r9 * r2;
        r11 = r2 + r8;
        r1 = r6 - r1;
        r5 = Reflect.apply(r5, r4, [r3, r0, r1]);
        r0 = r0 - r8;
        r0 = r0 - r7;
        r0 = r5 * r0;
        r9 = r0 + r8;
        r5 = globalThis;
        r10 = H.globalValue("Math");
        r6 = r10.round;
        r1 = 255;
        r0 = r12 * r1;
        r6 = Reflect.apply(r6, r10, [r0]);
        r0 = 24;
        r3 = r6 << r0;
        r10 = H.globalValue("Math");
        r6 = r10.round;
        r0 = r11 * r1;
        r6 = Reflect.apply(r6, r10, [r0]);
        r0 = 16;
        r0 = r6 << r0;
        r6 = H.globalValue("Math");
        r5 = r6.round;
        r1 = r9 * r1;
        r5 = Reflect.apply(r5, r6, [r1]);
        r1 = 8;
        r1 = r5 << r1;
        r0 = r3 | r0;
        r0 = r0 | r1;
        return r0;
      }
      r5 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.round;
      r0 = 255;
      r0 = r8 * r0;
      r7 = r8 + r7;
      r0 = r0 / r7;
      r5 = Reflect.apply(r5, r6, [r0]);
      r0 = 24;
      r3 = r5 << r0;
      r0 = 16;
      r0 = r5 << r0;
      r1 = 8;
      r1 = r5 << r1;
      r0 = r3 | r0;
      r0 = r0 | r1;
      return r0;
    }, env);
  }

  // F20354 · parse255
  function make20354(env) {
    return H.capture(function parse255(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.parseInt;
      r0 = 10;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2, r0]);
      r0 = 0;
      if (!(r2 < r0)) {
        r1 = 255;
        if (!(r2 > r1)) {
          return r2;
        }
        return r1;
      }
      return r0;
    }, env);
  }

  // F20355 · parse360
  function make20355(env) {
    return H.capture(function parse360(arg1) {
      "use strict";
      const global_Number = H.globalValue("Number");
      const get_parseFloat = global_Number.parseFloat;
      const value = Reflect.apply(get_parseFloat, global_Number, [arg1]);
      const value2 = value % 360;
      const value3 = value2 + 360;
      const value4 = value3 % 360;
      return value4 / 360;
    }, env);
  }

  // F20356 · parse1
  function make20356(env) {
    return H.capture(function parse1(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.parseFloat;
      r3 = arg1;
      r4 = Reflect.apply(r4, r5, [r3]);
      r1 = 0;
      if (!(r4 < r1)) {
        r0 = 1;
        if (!(r4 > r0)) {
          r3 = H.globalValue("Math");
          r2 = r3.round;
          r0 = 255;
          r0 = r4 * r0;
          r2 = Reflect.apply(r2, r3, [r0]);
          return r2;
        }
        r0 = 255;
        return r0;
      }
      return r1;
    }, env);
  }

  // F20357 · parsePercentage
  function make20357(env) {
    return H.capture(function parsePercentage(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.parseFloat;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = 0;
      if (!(r2 < r1)) {
        r0 = 100;
        if (!(r2 > r0)) {
          r0 = r2 / r0;
          return r0;
        }
        r0 = 1;
        return r0;
      }
      return r1;
    }, env);
  }

  // F20358 · clampRGBA
  function make20358(env) {
    return H.capture(function clampRGBA(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r2 = 0;
            r6 = globalThis;
            r1 = 1;
            r3 = 4;
            r0 = 0;
          case 15:
            r10 = H.globalValue("Math");
            r9 = r10.max;
            r12 = H.globalValue("Math");
            r11 = r12.min;
            r8 = r7[r0];
            r8 = Reflect.apply(r11, r12, [r8, r1]);
            r8 = Reflect.apply(r9, r10, [r2, r8]);
            r7[r0] = r8;
            r0 = r0 + r1;
            if (r0 < r3) { block = 15; continue; }
            r5 = void 0;
            return r5;
        }
      }
    }, env);
  }

  // F20359 · normalizeColor
  function make20359(env) {
    return H.capture(function normalizeColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (typeof r5 === "number") { block = 1033; continue; }
            if (!(typeof r5 === "string")) { block = 1029; continue; }
            r10 = env;
            r17 = r10[0];
            r7 = r17.hex6;
            r6 = r7.exec;
            r6 = Reflect.apply(r6, r7, [r5]);
            r7 = globalThis;
            if (r6) { block = 989; continue; }
            r8 = H.globalValue("Object");
            r8 = r8.prototype;
            r11 = r8.hasOwnProperty;
            r9 = r11.call;
            r8 = r10[1];
            if (r9 === Function.prototype.call) { block = 88; continue; }
            r9 = Reflect.apply(r9, r11, [r8, r5]);
            block = 93; continue;
          case 88:
            r9 = Reflect.apply(r11, r8, [r5]);
          case 93:
            if (r9) { block = 983; continue; }
            r11 = r17.rgb;
            r9 = r11.exec;
            r9 = Reflect.apply(r9, r11, [r5]);
            if (r9) { block = 909; continue; }
            r12 = r17.rgba;
            r11 = r12.exec;
            r11 = Reflect.apply(r11, r12, [r5]);
            if (r11) { block = 735; continue; }
            r13 = r17.hex3;
            r12 = r13.exec;
            r12 = Reflect.apply(r12, r13, [r5]);
            if (r12) { block = 655; continue; }
            r14 = r17.hex8;
            r13 = r14.exec;
            r13 = Reflect.apply(r13, r14, [r5]);
            if (r13) { block = 625; continue; }
            r15 = r17.hex4;
            r14 = r15.exec;
            r14 = Reflect.apply(r14, r15, [r5]);
            if (r14) { block = 539; continue; }
            r16 = r17.hsl;
            r15 = r16.exec;
            r15 = Reflect.apply(r15, r16, [r5]);
            if (r15) { block = 479; continue; }
            r18 = r17.hsla;
            r16 = r18.exec;
            r16 = Reflect.apply(r16, r18, [r5]);
            if (r16) { block = 333; continue; }
            r18 = r17.hwb;
            r17 = r18.exec;
            r17 = Reflect.apply(r17, r18, [r5]);
            if (r17) { block = 273; continue; }
            r4 = null;
            return r4;
          case 273:
            r20 = r10[7];
            r19 = r10[5];
            r18 = r17[1];
            r4 = void 0;
            r19 = Reflect.apply(r19, r4, [r18]);
            r21 = r10[6];
            r18 = r17[2];
            r18 = Reflect.apply(r21, r4, [r18]);
            r17 = r17[3];
            r17 = Reflect.apply(r21, r4, [r17]);
            r17 = Reflect.apply(r20, r4, [r19, r18, r17]);
            r0 = 255;
            r0 = r17 | r0;
            r0 = r0 >>> 0;
            return r0;
          case 333:
            r17 = r16[6];
            r4 = void 0;
            if (!(r17 === r4)) { block = 411; continue; }
            r20 = r10[4];
            r18 = r10[5];
            r17 = r16[2];
            r19 = Reflect.apply(r18, r4, [r17]);
            r21 = r10[6];
            r17 = r16[3];
            r18 = Reflect.apply(r21, r4, [r17]);
            r17 = r16[4];
            r17 = Reflect.apply(r21, r4, [r17]);
            r18 = Reflect.apply(r20, r4, [r19, r18, r17]);
            r19 = r10[3];
            r17 = r16[5];
            r17 = Reflect.apply(r19, r4, [r17]);
            r17 = r18 | r17;
            r0 = r17 >>> 0;
            return r0;
          case 411:
            r20 = r10[4];
            r18 = r10[5];
            r17 = r16[6];
            r19 = Reflect.apply(r18, r4, [r17]);
            r21 = r10[6];
            r17 = r16[7];
            r18 = Reflect.apply(r21, r4, [r17]);
            r17 = r16[8];
            r17 = Reflect.apply(r21, r4, [r17]);
            r17 = Reflect.apply(r20, r4, [r19, r18, r17]);
            r18 = r10[3];
            r16 = r16[9];
            r16 = Reflect.apply(r18, r4, [r16]);
            r16 = r17 | r16;
            r0 = r16 >>> 0;
            return r0;
          case 479:
            r18 = r10[4];
            r17 = r10[5];
            r16 = r15[1];
            r4 = void 0;
            r17 = Reflect.apply(r17, r4, [r16]);
            r19 = r10[6];
            r16 = r15[2];
            r16 = Reflect.apply(r19, r4, [r16]);
            r15 = r15[3];
            r15 = Reflect.apply(r19, r4, [r15]);
            r15 = Reflect.apply(r18, r4, [r17, r16, r15]);
            r0 = 255;
            r0 = r15 | r0;
            r0 = r0 >>> 0;
            return r0;
          case 539:
            r16 = H.globalValue("Number");
            r15 = r16.parseInt;
            r18 = r14[1];
            r17 = r14[1];
            r18 = r18 + r17;
            r17 = r14[2];
            r18 = r18 + r17;
            r17 = r14[2];
            r18 = r18 + r17;
            r17 = r14[3];
            r18 = r18 + r17;
            r17 = r14[3];
            r18 = r18 + r17;
            r17 = r14[4];
            r17 = r18 + r17;
            r14 = r14[4];
            r14 = r17 + r14;
            r0 = 16;
            r14 = Reflect.apply(r15, r16, [r14, r0]);
            r0 = r14 >>> 0;
            return r0;
          case 625:
            r15 = H.globalValue("Number");
            r14 = r15.parseInt;
            r13 = r13[1];
            r0 = 16;
            r13 = Reflect.apply(r14, r15, [r13, r0]);
            r0 = r13 >>> 0;
            return r0;
          case 655:
            r14 = H.globalValue("Number");
            r13 = r14.parseInt;
            r16 = r12[1];
            r15 = r12[1];
            r16 = r16 + r15;
            r15 = r12[2];
            r16 = r16 + r15;
            r15 = r12[2];
            r16 = r16 + r15;
            r15 = r12[3];
            r15 = r16 + r15;
            r12 = r12[3];
            r15 = r15 + r12;
            r0 = 16;
            r12 = "ff";
            r12 = r15 + r12;
            r12 = Reflect.apply(r13, r14, [r12, r0]);
            r0 = r12 >>> 0;
            return r0;
          case 735:
            r12 = r11[6];
            r4 = void 0;
            if (!(r12 === r4)) { block = 827; continue; }
            r13 = r10[2];
            r12 = r11[2];
            r12 = Reflect.apply(r13, r4, [r12]);
            r0 = 24;
            r2 = r12 << r0;
            r12 = r11[3];
            r12 = Reflect.apply(r13, r4, [r12]);
            r0 = 16;
            r0 = r12 << r0;
            r12 = r11[4];
            r12 = Reflect.apply(r13, r4, [r12]);
            r1 = 8;
            r1 = r12 << r1;
            r13 = r10[3];
            r12 = r11[5];
            r12 = Reflect.apply(r13, r4, [r12]);
            r0 = r2 | r0;
            r0 = r0 | r1;
            r0 = r0 | r12;
            r0 = r0 >>> 0;
            return r0;
          case 827:
            r13 = r10[2];
            r12 = r11[6];
            r12 = Reflect.apply(r13, r4, [r12]);
            r0 = 24;
            r2 = r12 << r0;
            r12 = r11[7];
            r12 = Reflect.apply(r13, r4, [r12]);
            r0 = 16;
            r0 = r12 << r0;
            r12 = r11[8];
            r12 = Reflect.apply(r13, r4, [r12]);
            r1 = 8;
            r1 = r12 << r1;
            r12 = r10[3];
            r11 = r11[9];
            r11 = Reflect.apply(r12, r4, [r11]);
            r0 = r2 | r0;
            r0 = r0 | r1;
            r0 = r0 | r11;
            r0 = r0 >>> 0;
            return r0;
          case 909:
            r10 = r10[2];
            r11 = r9[1];
            r4 = void 0;
            r11 = Reflect.apply(r10, r4, [r11]);
            r0 = 24;
            r3 = r11 << r0;
            r11 = r9[2];
            r11 = Reflect.apply(r10, r4, [r11]);
            r0 = 16;
            r0 = r11 << r0;
            r9 = r9[3];
            r9 = Reflect.apply(r10, r4, [r9]);
            r1 = 8;
            r2 = r9 << r1;
            r1 = 255;
            r0 = r3 | r0;
            r0 = r0 | r2;
            r0 = r0 | r1;
            r0 = r0 >>> 0;
            return r0;
          case 983:
            r8 = r8[r5];
            return r8;
          case 989:
            r8 = H.globalValue("Number");
            r7 = r8.parseInt;
            r9 = r6[1];
            r6 = "ff";
            r6 = r9 + r6;
            r0 = 16;
            r6 = Reflect.apply(r7, r8, [r6, r0]);
            r0 = r6 >>> 0;
            return r0;
          case 1029:
            r4 = null;
            return r4;
          case 1033:
            r0 = r5 >>> 0;
            if (!(r0 === r5)) { block = 1060; continue; }
            r0 = 0;
            if (!(r5 >= r0)) { block = 1060; continue; }
            r0 = 4294967295.0;
            if (r5 <= r0) { block = 1064; continue; }
          case 1060:
            r4 = null;
            return r4;
          case 1064:
            return r5;
        }
      }
    }, env);
  }

  // F20360 · pnpm_ColorsTs10
  function make20360(env) {
    return H.capture(function pnpm_ColorsTs10(arg1) {
      "use strict";
      const value = arg1 >> 24;
      const value2 = value & 255;
      return value2 / 255;
    }, env);
  }

  // F20361 · pnpm_ColorsTs11
  function make20361(env) {
    return H.capture(function pnpm_ColorsTs11(arg1) {
      "use strict";
      const value = arg1 >> 16;
      return value & 255;
    }, env);
  }

  // F20362 · pnpm_ColorsTs12
  function make20362(env) {
    return H.capture(function pnpm_ColorsTs12(arg1) {
      "use strict";
      const value = arg1 >> 8;
      return value & 255;
    }, env);
  }

  // F20363 · pnpm_ColorsTs13
  function make20363(env) {
    return H.capture(function pnpm_ColorsTs13(arg1) {
      "use strict";
      return arg1 & 255;
    }, env);
  }

  // F20364 · pnpm_ColorsTs14
  function make20364(env) {
    return H.capture(function pnpm_ColorsTs14(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r6 = arguments[3];
      r2 = void 0;
      if (!(!(r6 === r2))) {
        r6 = 1;
      }
      r9 = arg1;
      r15 = arg2;
      r13 = arg3;
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r0 = 1000;
      r1 = r6 * r0;
      r4 = Reflect.apply(r4, r5, [r1]);
      r11 = r4 / r0;
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r10 = ")";
      r4 = ", ";
      r18 = "rgba(";
      r17 = r9;
      r16 = r4;
      r14 = r4;
      r12 = r4;
      r3 = Reflect.apply(r6, r18, [r17, r16, r15, r14, r13, r12, r11, r10]);
      return r3;
    }, env);
  }

  // F20365 · RGBtoHSV
  function make20365(env) {
    return H.capture(function RGBtoHSV(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r10 = arg2;
            r9 = arg3;
            r6 = globalThis;
            r11 = H.globalValue("Math");
            r7 = r11.max;
            r11 = Reflect.apply(r7, r11, [r8, r10, r9]);
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r12 = Reflect.apply(r6, r7, [r8, r10, r9]);
            r6 = r11 - r12;
            r1 = 0;
            r7 = 0;
            if (r11 === r1) { block = 63; continue; }
            r7 = r6 / r11;
          case 63:
            r4 = 255;
            r4 = r11 / r4;
            r2 = 0;
            if (r12 === r11) { block = 181; continue; }
            if (r8 === r11) { block = 146; continue; }
            if (r10 === r11) { block = 118; continue; }
            r2 = 0;
            if (!(r9 === r11)) { block = 181; continue; }
            r11 = r8 - r10;
            r0 = 4;
            r0 = r6 * r0;
            r3 = r11 + r0;
            r0 = 6;
            r0 = r0 * r6;
            r2 = r3 / r0;
            block = 181; continue;
          case 118:
            r8 = r9 - r8;
            r0 = 2;
            r0 = r6 * r0;
            r3 = r8 + r0;
            r0 = 6;
            r0 = r0 * r6;
            r2 = r3 / r0;
            block = 181; continue;
          case 146:
            r8 = r10 - r9;
            r5 = r10 < r9;
            r1 = 0;
            if (!r5) { block = 162; continue; }
            r1 = 6;
          case 162:
            r1 = r6 * r1;
            r0 = r8 + r1;
            r1 = 6;
            r1 = r1 * r6;
            r2 = r0 / r1;
          case 181:
            r6 = {h: null, s: null, v: null};
            r6.h = r2;
            r6.s = r7;
            r6.v = r4;
            return r6;
        }
      }
    }, env);
  }

  // F20366 · HSVtoRGB
  function make20366(env) {
    return H.capture(function HSVtoRGB(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = arg1;
            r12 = arg2;
            r11 = arg3;
            r10 = globalThis;
            r14 = H.globalValue("Math");
            r9 = r14.floor;
            r3 = 6;
            r1 = r13 * r3;
            r9 = Reflect.apply(r9, r14, [r1]);
            r1 = r13 * r3;
            r0 = r1 - r9;
            r2 = 1;
            r1 = r2 - r12;
            r1 = r11 * r1;
            r4 = r0 * r12;
            r4 = r2 - r4;
            r4 = r11 * r4;
            r0 = r2 - r0;
            r0 = r0 * r12;
            r0 = r2 - r0;
            r0 = r11 * r0;
            r3 = r9 % r3;
            r5 = 0;
            if (r5 === r3) { block = 852; continue; }
            if (r2 === r3) { block = 711; continue; }
            r2 = 2;
            if (r2 === r3) { block = 570; continue; }
            r2 = 3;
            if (r2 === r3) { block = 429; continue; }
            r2 = 4;
            if (r2 === r3) { block = 288; continue; }
            r7 = void 0;
            r2 = 5;
            r12 = void 0;
            r14 = void 0;
            r15 = void 0;
            if (!(r2 === r3)) { block = 985; continue; }
            r9 = [];
            r9[0] = r11;
            r9[1] = r1;
            r9[2] = r4;
            r18 = r9;
            r17 = H.begin(r18);
            r9 = r18;
            step = H.next(r17); if (step) { r13 = step.value; } else { r17 = r13 = void 0; };
            r9 = r17;
            r6 = r9 === r7;
            r9 = void 0;
            if (r6) { block = 193; continue; }
            r9 = r13;
          case 193:
            r13 = void 0;
            if (r6) { block = 226; continue; }
            r16 = r18;
            step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r13 = void 0;
            r6 = r8;
            if (r8) { block = 226; continue; }
            r13 = r16;
            r6 = r8;
          case 226:
            r16 = void 0;
            if (r6) { block = 256; continue; }
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r16 = void 0;
            r6 = r8;
            if (r8) { block = 256; continue; }
            r16 = r18;
            r6 = r8;
          case 256:
            r12 = r16;
            r14 = r13;
            r15 = r9;
            if (r6) { block = 985; continue; }
            H.close(r17, false);
            r12 = r16;
            r14 = r13;
            r15 = r9;
            block = 985; continue;
          case 288:
            r9 = [];
            r9[0] = r0;
            r9[1] = r1;
            r9[2] = r11;
            r18 = r9;
            r17 = H.begin(r18);
            r9 = r18;
            step = H.next(r17); if (step) { r13 = step.value; } else { r17 = r13 = void 0; };
            r9 = r17;
            r7 = void 0;
            r6 = r9 === r7;
            r9 = void 0;
            if (r6) { block = 334; continue; }
            r9 = r13;
          case 334:
            r13 = void 0;
            if (r6) { block = 367; continue; }
            r16 = r18;
            step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r13 = void 0;
            r6 = r8;
            if (r8) { block = 367; continue; }
            r13 = r16;
            r6 = r8;
          case 367:
            r16 = void 0;
            if (r6) { block = 397; continue; }
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r16 = void 0;
            r6 = r8;
            if (r8) { block = 397; continue; }
            r16 = r18;
            r6 = r8;
          case 397:
            r12 = r16;
            r14 = r13;
            r15 = r9;
            if (r6) { block = 985; continue; }
            H.close(r17, false);
            r12 = r16;
            r14 = r13;
            r15 = r9;
            block = 985; continue;
          case 429:
            r9 = [];
            r9[0] = r1;
            r9[1] = r4;
            r9[2] = r11;
            r18 = r9;
            r17 = H.begin(r18);
            r9 = r18;
            step = H.next(r17); if (step) { r13 = step.value; } else { r17 = r13 = void 0; };
            r9 = r17;
            r7 = void 0;
            r6 = r9 === r7;
            r9 = void 0;
            if (r6) { block = 475; continue; }
            r9 = r13;
          case 475:
            r13 = void 0;
            if (r6) { block = 508; continue; }
            r16 = r18;
            step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r13 = void 0;
            r6 = r8;
            if (r8) { block = 508; continue; }
            r13 = r16;
            r6 = r8;
          case 508:
            r16 = void 0;
            if (r6) { block = 538; continue; }
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r16 = void 0;
            r6 = r8;
            if (r8) { block = 538; continue; }
            r16 = r18;
            r6 = r8;
          case 538:
            r12 = r16;
            r14 = r13;
            r15 = r9;
            if (r6) { block = 985; continue; }
            H.close(r17, false);
            r12 = r16;
            r14 = r13;
            r15 = r9;
            block = 985; continue;
          case 570:
            r9 = [];
            r9[0] = r1;
            r9[1] = r11;
            r9[2] = r0;
            r18 = r9;
            r17 = H.begin(r18);
            r9 = r18;
            step = H.next(r17); if (step) { r13 = step.value; } else { r17 = r13 = void 0; };
            r9 = r17;
            r7 = void 0;
            r6 = r9 === r7;
            r9 = void 0;
            if (r6) { block = 616; continue; }
            r9 = r13;
          case 616:
            r13 = void 0;
            if (r6) { block = 649; continue; }
            r16 = r18;
            step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r13 = void 0;
            r6 = r8;
            if (r8) { block = 649; continue; }
            r13 = r16;
            r6 = r8;
          case 649:
            r16 = void 0;
            if (r6) { block = 679; continue; }
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r16 = void 0;
            r6 = r8;
            if (r8) { block = 679; continue; }
            r16 = r18;
            r6 = r8;
          case 679:
            r12 = r16;
            r14 = r13;
            r15 = r9;
            if (r6) { block = 985; continue; }
            H.close(r17, false);
            r12 = r16;
            r14 = r13;
            r15 = r9;
            block = 985; continue;
          case 711:
            r9 = [];
            r9[0] = r4;
            r9[1] = r11;
            r9[2] = r1;
            r18 = r9;
            r17 = H.begin(r18);
            r9 = r18;
            step = H.next(r17); if (step) { r13 = step.value; } else { r17 = r13 = void 0; };
            r9 = r17;
            r7 = void 0;
            r6 = r9 === r7;
            r9 = void 0;
            if (r6) { block = 757; continue; }
            r9 = r13;
          case 757:
            r13 = void 0;
            if (r6) { block = 790; continue; }
            r16 = r18;
            step = H.next(r17); if (step) { r16 = step.value; } else { r17 = r16 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r13 = void 0;
            r6 = r8;
            if (r8) { block = 790; continue; }
            r13 = r16;
            r6 = r8;
          case 790:
            r16 = void 0;
            if (r6) { block = 820; continue; }
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r8 = r19 === r7;
            r16 = void 0;
            r6 = r8;
            if (r8) { block = 820; continue; }
            r16 = r18;
            r6 = r8;
          case 820:
            r12 = r16;
            r14 = r13;
            r15 = r9;
            if (r6) { block = 985; continue; }
            H.close(r17, false);
            r12 = r16;
            r14 = r13;
            r15 = r9;
            block = 985; continue;
          case 852:
            r9 = [];
            r9[0] = r11;
            r9[1] = r0;
            r9[2] = r1;
            r17 = r9;
            r16 = H.begin(r17);
            r9 = r17;
            step = H.next(r16); if (step) { r11 = step.value; } else { r16 = r11 = void 0; };
            r9 = r16;
            r7 = void 0;
            r6 = r9 === r7;
            r9 = void 0;
            if (r6) { block = 898; continue; }
            r9 = r11;
          case 898:
            r11 = void 0;
            if (r6) { block = 931; continue; }
            r13 = r17;
            step = H.next(r16); if (step) { r13 = step.value; } else { r16 = r13 = void 0; };
            r18 = r16;
            r8 = r18 === r7;
            r11 = void 0;
            r6 = r8;
            if (r8) { block = 931; continue; }
            r11 = r13;
            r6 = r8;
          case 931:
            r13 = void 0;
            if (r6) { block = 961; continue; }
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r18 = r16;
            r8 = r18 === r7;
            r13 = void 0;
            r6 = r8;
            if (r8) { block = 961; continue; }
            r13 = r17;
            r6 = r8;
          case 961:
            r12 = r13;
            r14 = r11;
            r15 = r9;
            if (r6) { block = 985; continue; }
            H.close(r16, false);
            r12 = r13;
            r14 = r11;
            r15 = r9;
          case 985:
            r9 = {r: null, g: null, b: null};
            r13 = H.globalValue("Math");
            r11 = r13.round;
            r1 = 255;
            r0 = r15 * r1;
            r11 = Reflect.apply(r11, r13, [r0]);
            r9.r = r11;
            r13 = H.globalValue("Math");
            r11 = r13.round;
            r0 = r14 * r1;
            r11 = Reflect.apply(r11, r13, [r0]);
            r9.g = r11;
            r11 = H.globalValue("Math");
            r10 = r11.round;
            r1 = r12 * r1;
            r10 = Reflect.apply(r10, r11, [r1]);
            r9.b = r10;
            return r9;
        }
      }
    }, env);
  }

  // F20367 · pnpm_ColorsTs17
  function make20367(env) {
    return H.capture(function pnpm_ColorsTs17(arg1, arg2, arg3, arg4) {
      "use strict";
      const value = env[0];
      const value2 = value(arg1, arg2, arg3);
      const get_r = value2.r;
      const get_g = value2.g;
      const get_b = value2.b;
      const value3 = env[1];
      return value3(get_r, get_g, get_b, arg4);
    }, env);
  }

  // F20368 · processColorInitially
  function make20368(env) {
    return H.capture(function processColorInitially(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r3 = null;
      if (!(r6 === r3)) {
        r2 = void 0;
        if (!(r6 === r2)) {
          r4 = r6;
          if (!(typeof r4 === "number")) {
            r5 = env;
            r5 = r5[0];
            r5 = Reflect.apply(r5, r2, [r6]);
            r4 = r5;
            if (!(typeof r4 === "number")) {
              return r5;
            }
          }
          r0 = 24;
          r1 = r4 << r0;
          r0 = 8;
          r0 = r4 >>> r0;
          r0 = r1 | r0;
          r0 = r0 >>> 0;
          return r0;
        }
      }
      return r3;
    }, env);
  }

  // F20369 · isColor
  function make20369(env) {
    return H.capture(function isColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r2 = env;
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
        r0 = r2 !== r0;
        if (r0) {
          r1 = null;
          r0 = r2 !== r1;
        }
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F20370 · convertToRGBA
  function make20370(env) {
    return H.capture(function convertToRGBA(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value(arg1);
      const value3 = value2 >>> 24;
      const value4 = value2 << 8;
      const value5 = value2 << 16;
      const value6 = value2 << 24;
      const value7 = [];
      const value8 = value4 >>> 24;
      const value9 = value8 / 255;
      value7[0] = value9;
      const value10 = value5 >>> 24;
      const value11 = value10 / 255;
      value7[1] = value11;
      const value12 = value6 >>> 24;
      const value13 = value12 / 255;
      value7[2] = value13;
      const value14 = value3 / 255;
      value7[3] = value14;
      return value7;
    }, env);
  }

  // F20371 · rgbaArrayToRGBAColor
  function make20371(env) {
    return H.capture(function rgbaArrayToRGBAColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r6 = arg1;
      r3 = r6[3];
      r0 = 0.001;
      r2 = r3 < r0;
      r10 = 0;
      if (!(r2)) {
        r10 = r6[3];
      }
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r7 = r6[0];
      r0 = 255;
      r1 = r7 * r0;
      r9 = Reflect.apply(r4, r5, [r1]);
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r7 = r6[1];
      r1 = r7 * r0;
      r16 = Reflect.apply(r4, r5, [r1]);
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r6 = r6[2];
      r0 = r6 * r0;
      r14 = Reflect.apply(r4, r5, [r0]);
      r3 = H.globalValue("HermesInternal");
      r6 = r3.concat;
      r11 = ")";
      r4 = ", ";
      r19 = "rgba(";
      r18 = r9;
      r17 = r4;
      r15 = r4;
      r13 = r4;
      r12 = r10;
      r3 = Reflect.apply(r6, r19, [r18, r17, r16, r15, r14, r13, r12, r11]);
      return r3;
    }, env);
  }

  // F20372 · toLinearSpace
  function make20372(env) {
    return H.capture(function toLinearSpace(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r8 = arguments[1];
            r4 = void 0;
            if (!(r8 === r4)) { block = 22; continue; }
            r8 = 2.2;
          case 22:
            r5 = [];
            r7 = globalThis;
            r1 = 1;
            r2 = 3;
            r0 = 0;
          case 36:
            r10 = r5.push;
            r12 = H.globalValue("Math");
            r11 = r12.pow;
            r9 = r6[r0];
            r9 = Reflect.apply(r11, r12, [r9, r8]);
            r9 = Reflect.apply(r10, r5, [r9]);
            r0 = r0 + r1;
            if (r0 < r2) { block = 36; continue; }
            r7 = r5.push;
            r6 = r6[3];
            r6 = Reflect.apply(r7, r5, [r6]);
            return r5;
        }
      }
    }, env);
  }

  // F20373 · toGammaSpace
  function make20373(env) {
    return H.capture(function toGammaSpace(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r8 = arguments[1];
            r4 = void 0;
            if (!(r8 === r4)) { block = 22; continue; }
            r8 = 2.2;
          case 22:
            r5 = [];
            r7 = globalThis;
            r1 = 1;
            r3 = 3;
            r0 = 0;
          case 36:
            r10 = r5.push;
            r12 = H.globalValue("Math");
            r11 = r12.pow;
            r9 = r6[r0];
            r2 = r1 / r8;
            r9 = Reflect.apply(r11, r12, [r9, r2]);
            r9 = Reflect.apply(r10, r5, [r9]);
            r0 = r0 + r1;
            if (r0 < r3) { block = 36; continue; }
            r7 = r5.push;
            r6 = r6[3];
            r6 = Reflect.apply(r7, r5, [r6]);
            return r5;
        }
      }
    }, env);
  }

  // F20374 · toLinearChannel
  function make20374(env) {
    return H.capture(function toLinearChannel(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r0 = 0.04045;
      if (!(r3 <= r0)) {
        r2 = globalThis;
        r4 = H.globalValue("Math");
        r2 = r4.pow;
        r0 = 0.055;
        r5 = r3 + r0;
        r1 = 2.4;
        r0 = 1.055;
        r0 = r5 / r0;
        r2 = Reflect.apply(r2, r4, [r0, r1]);
      } else {
        r0 = 12.92;
        r2 = r3 / r0;
      }
      return r2;
    }, env);
  }

  // F20375 · contrastColor
  function make20375(env) {
    return H.capture(function contrastColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r8 = env;
      r10 = r8[0];
      r6 = void 0;
      r9 = arg1;
      r9 = Reflect.apply(r10, r6, [r9]);
      r13 = r9;
      r12 = H.begin(r13);
      r9 = r13;
      step = H.next(r12); if (step) { r9 = step.value; } else { r12 = r9 = void 0; };
      r10 = r12;
      r5 = r10 === r6;
      r11 = void 0;
      if (!(r5)) {
        r11 = r9;
      }
      r10 = void 0;
      if (!(r5)) {
        r9 = r13;
        step = H.next(r12); if (step) { r9 = step.value; } else { r12 = r9 = void 0; };
        r14 = r12;
        r7 = r14 === r6;
        r10 = void 0;
        r5 = r7;
        if (!(r7)) {
          r10 = r9;
          r5 = r7;
        }
      }
      r9 = void 0;
      if (!(r5)) {
        step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
        r14 = r12;
        r7 = r14 === r6;
        r9 = void 0;
        r5 = r7;
        if (!(r7)) {
          r9 = r13;
          r5 = r7;
        }
      }
      if (!(r5)) {
        H.close(r12, false);
      }
      r8 = r8[1];
      r11 = Reflect.apply(r8, r6, [r11]);
      r0 = 0.2126;
      r2 = r0 * r11;
      r10 = Reflect.apply(r8, r6, [r10]);
      r0 = 0.7152;
      r0 = r0 * r10;
      r8 = Reflect.apply(r8, r6, [r9]);
      r1 = 0.0722;
      r3 = r1 * r8;
      r15 = 2;
      r4 = 0.05;
      r0 = r2 + r0;
      r0 = r0 + r3;
      r16 = r0 + r4;
      r1 = r16 ** r15;
      r0 = 0.052500000000000005;
      r8 = "black";
      if (!(!(r1 <= r0))) {
        r8 = "white";
      }
      return r8;
    }, env);
  }

  return make650(void 0);
};

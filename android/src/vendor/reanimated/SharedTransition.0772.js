// Metro 772 · SharedTransition
module.exports = function(H) {
  // F773
  function make773(env) {
    return H.capture(function module772(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      r5 = H.scope(env);
      r9 = metroRequire;
      r5[0] = r9;
      r8 = exports;
      r6 = dependencies;
      r5[1] = r6;
      r4 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r7 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r10, r11, [r8, r7, r4]);
      r2 = void 0;
      r8.SharedTransition = r2;
      r8.SharedTransitionType = r2;
      r0 = 500;
      r5[2] = r0;
      r4 = {};
      r7 = "animation";
      r4.ANIMATION = r7;
      r12 = "progressAnimation";
      r4.PROGRESS_ANIMATION = r12;
      r8.SharedTransitionType = r4;
      r5[3] = r4;
      r4 = ["originX", "originY", "width", "height", "transform", "transformOrigin"];
      r5[4] = r4;
      r10 = [];
      r4 = {code: "(function isEqual_Pnpm_SharedTransitionTs1(a,b){const isEqual_Pnpm_SharedTransitionTs1=this._recur;if(a===b){return true;}if(typeof a!=='object'||typeof b!=='object'||a===null||b===null){return false;}const aRecord=a;const bRecord=b;const keys=Object.keys(aRecord);return keys.length===Object.keys(bRecord).length&&keys.every(function(key){return isEqual_Pnpm_SharedTransitionTs1(aRecord[key],bRecord[key]);});})"};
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
      r10 = make20771(r5);
      r0 = 7012993253036.0;
      r10.__workletHash = r0;
      r10.__initData = r4;
      r4 = [];
      r7 = {code: "(function matchTransparentColor_Pnpm_SharedTransitionTs2(color,otherColor){let[isColor,convertToRGBA,rgbaArrayToRGBAColor]=this.__closure;if(!isColor(color)||!isColor(otherColor)||convertToRGBA(color)[3]!==0){return color;}const[red,green,blue]=convertToRGBA(otherColor);return rgbaArrayToRGBAColor([red,green,blue,0]);})"};
      r4[0] = r7;
      r7 = r6[0];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.isColor;
      r4[1] = r7;
      r7 = r6[0];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.convertToRGBA;
      r4[2] = r7;
      r7 = r6[0];
      r7 = Reflect.apply(r9, r2, [r7]);
      r7 = r7.rgbaArrayToRGBAColor;
      r4[3] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r13 = r4;
      r11 = H.begin(r13);
      r4 = r13;
      step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
      r4 = r11;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r14;
      }
      r16 = void 0;
      if (!(r1)) {
        r14 = r13;
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r15 = r11;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r14;
          r1 = r3;
        }
      }
      r7[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r14 = r13;
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r17 = r11;
        r3 = r17 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r7[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r17 = r11;
        r3 = r17 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r13;
          r1 = r3;
        }
      }
      r7[2] = r14;
      if (!(r1)) {
        H.close(r11, false);
      }
      r11 = ["GlobalOriginX", "GlobalOriginY", "TransformMatrix"];
      r7 = make20772(r7);
      r13 = [];
      r13[0] = r16;
      r13[1] = r15;
      r13[2] = r14;
      r7.__closure = r13;
      r0 = 5581657343717.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r4 = [];
      r13 = {code: "(function getChangedStyles_Pnpm_SharedTransitionTs3(values){let[ALIAS_NAMES,isEqual,matchTransparentColor]=this.__closure;const record=values;const changed=[];for(const currentKey in record){if(!currentKey.startsWith('current')){continue;}const name=currentKey.slice('current'.length);const current=record[currentKey];const target=record['target'+name];if(ALIAS_NAMES.includes(name)||isEqual(current,target)){continue;}const isColorStyle=name.endsWith('Color');changed.push({key:name[0].toLowerCase()+name.slice(1),current:isColorStyle?matchTransparentColor(current,target):current,target:isColorStyle?matchTransparentColor(target,current):target});}return changed;})"};
      r4[0] = r13;
      r4[1] = r11;
      r4[2] = r10;
      r4[3] = r7;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r15 = r4;
      r10 = H.begin(r15);
      r4 = r15;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r4 = r10;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r11;
      }
      r14 = void 0;
      if (!(r1)) {
        r11 = r15;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r13 = r10;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r11;
          r1 = r3;
        }
      }
      r7[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r11 = r15;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r16 = r10;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r7[1] = r13;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
        r16 = r10;
        r3 = r16 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r15;
          r1 = r3;
        }
      }
      r7[2] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r7 = make20773(r7);
      r10 = [];
      r10[0] = r14;
      r10[1] = r13;
      r10[2] = r11;
      r7.__closure = r10;
      r0 = 9526088311565.0;
      r7.__workletHash = r0;
      r7.__initData = r4;
      r5[5] = r7;
      r4 = [];
      r10 = {code: "(function interpolateValue_Pnpm_SharedTransitionTs4(progress,current,target){const interpolateValue_Pnpm_SharedTransitionTs4=this._recur;let[interpolateColor]=this.__closure;if(typeof current==='number'&&typeof target==='number'){return current+progress*(target-current);}if(typeof current==='string'&&typeof target==='string'){if(current.endsWith('%')&&target.endsWith('%')){const from=parseFloat(current);return from+progress*(parseFloat(target)-from)+\"%\";}return interpolateColor(progress,[0,1],[current,target]);}if(Array.isArray(current)&&Array.isArray(target)){return current.map(function(item,index){return interpolateValue_Pnpm_SharedTransitionTs4(progress,item,target[index]);});}if(typeof current==='object'&&typeof target==='object'&&current!==null&&target!==null){const currentRecord=current;const targetRecord=target;const result={};for(const key in currentRecord){result[key]=interpolateValue_Pnpm_SharedTransitionTs4(progress,currentRecord[key],targetRecord[key]);}return result;}return progress<1?current:target;})"};
      r4[0] = r10;
      r10 = r6[1];
      r10 = Reflect.apply(r9, r2, [r10]);
      r10 = r10.interpolateColor;
      r4[1] = r10;
      r11 = H.scope(env);
      r11[0] = r2;
      r14 = r4;
      r10 = H.begin(r14);
      r4 = r14;
      step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
      r4 = r10;
      r1 = r4 === r2;
      r4 = void 0;
      if (!(r1)) {
        r4 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
        r15 = r10;
        r3 = r15 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r14;
          r1 = r3;
        }
      }
      r11[0] = r13;
      if (!(r1)) {
        H.close(r10, false);
      }
      r10 = make20774(r11);
      r11[1] = r10;
      r11 = [];
      r11[0] = r13;
      r10.__closure = r11;
      r0 = 3190033285740.0;
      r10.__workletHash = r0;
      r10.__initData = r4;
      r5[6] = r10;
      r4 = ["clipOriginX", "clipOriginY", "clipWidth", "clipHeight", "clipBorderRadius"];
      r5[7] = r4;
      r11 = "sharedTransitionClipProgress";
      r5[8] = r11;
      r11 = [];
      r13 = {code: "(function defaultProgressAnimation_Pnpm_SharedTransitionTs5(values,progress){let[getChangedStyles,CLIP_KEYS,interpolateMatrix,prepareMatrixInterpolation,interpolateValue]=this.__closure;const style={};for(const{key:key,current:current,target:target}of getChangedStyles(values)){if(CLIP_KEYS.includes(key)){continue;}if(key==='transform'){const matrix=interpolateMatrix(progress,prepareMatrixInterpolation(current.matrix,target.matrix));style.transform=[{matrix:matrix}];}else{style[key]=interpolateValue(progress,current,target);}}return style;})"};
      r11[0] = r13;
      r11[1] = r7;
      r11[2] = r4;
      r13 = r6[2];
      r13 = Reflect.apply(r9, r2, [r13]);
      r13 = r13.interpolateMatrix;
      r11[3] = r13;
      r13 = r6[2];
      r13 = Reflect.apply(r9, r2, [r13]);
      r13 = r13.prepareMatrixInterpolation;
      r11[4] = r13;
      r11[5] = r10;
      r10 = H.scope(env);
      r10[0] = r2;
      r10[1] = r2;
      r10[2] = r2;
      r10[3] = r2;
      r10[4] = r2;
      r19 = r11;
      r13 = H.begin(r19);
      r11 = r19;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r11 = r13;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r14;
      }
      r18 = void 0;
      if (!(r1)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r14;
          r1 = r3;
        }
      }
      r10[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r14;
          r1 = r3;
        }
      }
      r10[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r14;
          r1 = r3;
        }
      }
      r10[2] = r16;
      r15 = void 0;
      if (!(r1)) {
        r14 = r19;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r20 = r13;
        r3 = r20 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r10[3] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r19 = step.value; } else { r13 = r19 = void 0; };
        r20 = r13;
        r3 = r20 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r19;
          r1 = r3;
        }
      }
      r10[4] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r10 = make20775(r10);
      r13 = [];
      r13[0] = r18;
      r13[1] = r17;
      r13[2] = r16;
      r13[3] = r15;
      r13[4] = r14;
      r10.__closure = r13;
      r0 = 4157350916250.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5[9] = r10;
      r13 = [];
      r10 = {code: "(function withTransformMatrixAsTransform_Pnpm_SharedTransitionTs6(style){if(style.transformMatrix===undefined){return style;}const{transformMatrix:transformMatrix,...rest}=style;return{...rest,transform:[{matrix:transformMatrix}]};})"};
      r13[0] = r10;
      r11 = r13;
      r10 = H.begin(r11);
      step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
      r11 = r10;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      if (!(r1)) {
        H.close(r10, false);
      }
      r10 = make20776(r2);
      r0 = 2930010344979.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5[10] = r10;
      r11 = [];
      r10 = {code: "(function withProcessedBoxShadow_Pnpm_SharedTransitionTs7(style){let[processBoxShadow]=this.__closure;if(style.boxShadow===undefined){return style;}const processed={...style};processed.boxShadow=processBoxShadow(style.boxShadow);return processed;})"};
      r11[0] = r10;
      r10 = r6[3];
      r10 = Reflect.apply(r9, r2, [r10]);
      r10 = r10.processBoxShadow;
      r11[1] = r10;
      r10 = H.scope(env);
      r10[0] = r2;
      r15 = r11;
      r13 = H.begin(r15);
      r11 = r15;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r11 = r13;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r14;
      }
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r3 = r16 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r15;
          r1 = r3;
        }
      }
      r10[0] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r10 = make20777(r10);
      r13 = [];
      r13[0] = r14;
      r10.__closure = r13;
      r0 = 13398487718954.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5[11] = r10;
      r13 = [];
      r10 = {code: "(function getContentOpacityChange_Pnpm_SharedTransitionTs8(values){const record=values;const current=record.currentContentOpacity;const target=record.targetContentOpacity;return typeof current==='number'&&typeof target==='number'&&current!==target?{current:current,target:target}:undefined;})"};
      r13[0] = r10;
      r11 = r13;
      r10 = H.begin(r11);
      step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
      r11 = r10;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      if (!(r1)) {
        H.close(r10, false);
      }
      r10 = make20778(r2);
      r0 = 14966045970610.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5[12] = r10;
      r13 = [];
      r10 = {code: "(function getInitialStyle_Pnpm_SharedTransitionTs9(styles){const initialValues={};for(const{key:key,current:current}of styles){initialValues[key]=key==='transform'?[current]:current;}return initialValues;})"};
      r13[0] = r10;
      r11 = r13;
      r10 = H.begin(r11);
      step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
      r11 = r10;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      if (!(r1)) {
        H.close(r10, false);
      }
      r10 = make20779(r2);
      r0 = 15191077177917.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5[13] = r10;
      r14 = [];
      r11 = {code: "(function getSourceValue_Pnpm_SharedTransitionTs10(record,key){const current=record['current'+key[0].toUpperCase()+key.slice(1)];if(current!==undefined||!key.startsWith('border')){return current;}const property=['Radius','Width','Color'].find(function(suffix){return key.endsWith(suffix);});return property?record['currentBorder'+property]:undefined;})"};
      r14[0] = r11;
      r11 = r14;
      r13 = H.begin(r11);
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r11 = r13;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r14;
      }
      if (!(r1)) {
        H.close(r13, false);
      }
      r13 = make20780(r2);
      r0 = 5358763989744.0;
      r13.__workletHash = r0;
      r13.__initData = r11;
      r11 = [];
      r14 = {code: "(function getCustomInitialStyle_Pnpm_SharedTransitionTs11(values,animations){let[getChangedStyles,getSourceValue,getInitialStyle]=this.__closure;const record=values;const styles=getChangedStyles(values);for(const key in animations){const current=getSourceValue(record,key);if(current!==undefined&&!styles.some(function(style){return style.key===key;})){styles.push({key:key,current:current});}}return getInitialStyle(styles);})"};
      r11[0] = r14;
      r11[1] = r7;
      r11[2] = r13;
      r11[3] = r10;
      r10 = H.scope(env);
      r10[0] = r2;
      r10[1] = r2;
      r10[2] = r2;
      r17 = r11;
      r13 = H.begin(r17);
      r11 = r17;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r11 = r13;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r14;
      }
      r16 = void 0;
      if (!(r1)) {
        r14 = r17;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r15 = r13;
        r3 = r15 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r14;
          r1 = r3;
        }
      }
      r10[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r14 = r17;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r18 = r13;
        r3 = r18 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r10[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
        r18 = r13;
        r3 = r18 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r17;
          r1 = r3;
        }
      }
      r10[2] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r10 = make20781(r10);
      r13 = [];
      r13[0] = r16;
      r13[1] = r15;
      r13[2] = r14;
      r10.__closure = r13;
      r0 = 12740186886770.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5[14] = r10;
      r13 = [];
      r10 = {code: "(function mapAnimations_Pnpm_SharedTransitionTs12(value,mapAnimation){const mapAnimations_Pnpm_SharedTransitionTs12=this._recur;if(typeof value==='function'){return mapAnimation(value());}if(Array.isArray(value)){return value.map(function(item){return mapAnimations_Pnpm_SharedTransitionTs12(item,mapAnimation);});}if(typeof value!=='object'||value===null){return value;}if('onFrame'in value){return mapAnimation(value);}const record=value;const result={};for(const key in record){result[key]=mapAnimations_Pnpm_SharedTransitionTs12(record[key],mapAnimation);}return result;})"};
      r13[0] = r10;
      r11 = r13;
      r10 = H.begin(r11);
      step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
      r11 = r10;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      if (!(r1)) {
        H.close(r10, false);
      }
      r13 = H.scope(env);
      r10 = make20782(r13);
      r13[0] = r10;
      r0 = 5688380279664.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5[15] = r10;
      r11 = [];
      r10 = {code: "(function progressDrivenAnimations_Pnpm_SharedTransitionTs14(values,initialStyle,progressAnimation,createDriver){let[defineAnimation,_worklet_15046987708687_init_data]=this.__closure;const frame={timestamp:-1,style:initialStyle};const styleAt=function(timestamp,progress){if(frame.timestamp!==timestamp){frame.timestamp=timestamp;frame.style=progressAnimation(values,progress);}return frame.style;};const animations={};for(const key in initialStyle){animations[key]=defineAnimation(0,function pnpm_SharedTransitionTs13Factory([_worklet_15046987708687_init_data,createDriver,initialStyle,key,styleAt]){const pnpm_SharedTransitionTs13=function(){const driver=createDriver();return{isHigherOrder:true,onStart:function(animation,_value,timestamp){driver.onStart(driver,0,timestamp,undefined);animation.current=initialStyle[key];},onFrame:function(animation,timestamp){const finished=driver.onFrame(driver,timestamp);animation.current=styleAt(timestamp,driver.current)[key];return finished;},current:initialStyle[key]};};pnpm_SharedTransitionTs13.__closure=[createDriver,initialStyle,key,styleAt];pnpm_SharedTransitionTs13.__workletHash=15046987708687;pnpm_SharedTransitionTs13.__initData=_worklet_15046987708687_init_data;return pnpm_SharedTransitionTs13;}([_worklet_15046987708687_init_data,createDriver,initialStyle,key,styleAt]));}return animations;})"};
      r11[0] = r10;
      r10 = r6[4];
      r10 = Reflect.apply(r9, r2, [r10]);
      r10 = r10.defineAnimation;
      r11[1] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs13(){let[createDriver,initialStyle,key,styleAt]=this.__closure;const driver=createDriver();return{isHigherOrder:true,onStart:function(animation,_value,timestamp){driver.onStart(driver,0,timestamp,undefined);animation.current=initialStyle[key];},onFrame:function(animation,timestamp){const finished=driver.onFrame(driver,timestamp);animation.current=styleAt(timestamp,driver.current)[key];return finished;},current:initialStyle[key]};})"};
      r11[2] = r10;
      r10 = H.scope(env);
      r10[0] = r2;
      r10[1] = r2;
      r16 = r11;
      r13 = H.begin(r16);
      r11 = r16;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r11 = r13;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r14;
      }
      r15 = void 0;
      if (!(r1)) {
        r14 = r16;
        step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
        r17 = r13;
        r3 = r17 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r10[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
        r17 = r13;
        r3 = r17 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r16;
          r1 = r3;
        }
      }
      r10[1] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r10 = make20783(r10);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r10.__closure = r13;
      r0 = 5015557057492.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5[16] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs15(values){let[withTiming,config]=this.__closure;const{targetOpacity:targetOpacity}=values;return{initialValues:{opacity:0},animations:{opacity:withTiming(targetOpacity!==null&&targetOpacity!==void 0?targetOpacity:1,config)}};})"};
      r5[17] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs16(target){let[delayFunction,delay,animation,config]=this.__closure;return delayFunction(delay,animation(target,{...config,overshootClamping:true}));})"};
      r5[18] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs17(_values,progress){let[progressAnimation,values,CLIP_PROGRESS_KEY]=this.__closure;const style=progressAnimation(values,progress);return values.currentClipOriginX===undefined?style:{...style,[CLIP_PROGRESS_KEY]:progress};})"};
      r5[19] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs18(layoutAnimationValues){let[_worklet_17034455654973_init_data,progressAnimation,CLIP_PROGRESS_KEY,progressDrivenAnimations,delayFunction,delay,animation,config]=this.__closure;const values=layoutAnimationValues;const timedProgressAnimation=function pnpm_SharedTransitionTs17Factory([_worklet_17034455654973_init_data,progressAnimation,values,CLIP_PROGRESS_KEY]){const pnpm_SharedTransitionTs17=function(_values,progress){const style=progressAnimation(values,progress);return values.currentClipOriginX===undefined?style:{...style,[CLIP_PROGRESS_KEY]:progress};};pnpm_SharedTransitionTs17.__closure=[progressAnimation,values,CLIP_PROGRESS_KEY];pnpm_SharedTransitionTs17.__workletHash=17034455654973;pnpm_SharedTransitionTs17.__initData=_worklet_17034455654973_init_data;return pnpm_SharedTransitionTs17;}([_worklet_17034455654973_init_data,progressAnimation,values,CLIP_PROGRESS_KEY]);const initialValues=timedProgressAnimation(values,0);return{initialValues:initialValues,animations:progressDrivenAnimations(values,initialValues,timedProgressAnimation,function(){return delayFunction(delay,animation(1,config));})};})"};
      r5[20] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs19(_values,progress){let[CLIP_PROGRESS_KEY]=this.__closure;return{[CLIP_PROGRESS_KEY]:progress};})"};
      r5[21] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs20(layoutAnimationValues){let[withTransformMatrixAsTransform,customAnimationFactory,mapAnimations,delayFunction,delay,getContentOpacityChange,fadeContentOpacity,getCustomInitialStyle,changedClipKeysOf,progressDrivenAnimations,CLIP_PROGRESS_KEY,_worklet_10409158840050_init_data,animation,config]=this.__closure;const values=layoutAnimationValues;const animations=withTransformMatrixAsTransform(customAnimationFactory(values));const delayedAnimations=mapAnimations(animations,function(customAnimation){return delayFunction(delay,customAnimation);});const contentOpacity=getContentOpacityChange(values);if(contentOpacity&&animations.contentOpacity===undefined){delayedAnimations.contentOpacity=fadeContentOpacity(contentOpacity.target);}const initialValues=getCustomInitialStyle(values,animations);if(values.currentClipOriginX!==undefined){const clipClock=changedClipKeysOf(values).some(function(key){return delayedAnimations[key]===undefined;});Object.assign(delayedAnimations,clipClock?progressDrivenAnimations(values,{[CLIP_PROGRESS_KEY]:0},function pnpm_SharedTransitionTs19Factory([_worklet_10409158840050_init_data,CLIP_PROGRESS_KEY]){const pnpm_SharedTransitionTs19=function(_values,progress){return{[CLIP_PROGRESS_KEY]:progress};};pnpm_SharedTransitionTs19.__closure=[CLIP_PROGRESS_KEY];pnpm_SharedTransitionTs19.__workletHash=10409158840050;pnpm_SharedTransitionTs19.__initData=_worklet_10409158840050_init_data;return pnpm_SharedTransitionTs19;}([_worklet_10409158840050_init_data,CLIP_PROGRESS_KEY]),function(){return delayFunction(delay,animation(1,config));}):{[CLIP_PROGRESS_KEY]:1});initialValues[CLIP_PROGRESS_KEY]=clipClock?0:1;}return{initialValues:initialValues,animations:delayedAnimations};})"};
      r5[22] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs21(_values,progress){return{sharedTransitionGeometryProgress:progress};})"};
      r5[23] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs22(layoutAnimationValues){let[delayFunction,delay,animation,config,GEOMETRY_KEYS,CLIP_KEYS,getChangedStyles,progressDrivenAnimations,_worklet_6395201146202_init_data,fadeContentOpacity,getInitialStyle]=this.__closure;const values=layoutAnimationValues;const animateValue=function(target){if(Array.isArray(target)){return target.map(animateValue);}if(typeof target==='object'&&target!==null){const targetRecord=target;const result={};for(const key in targetRecord){result[key]=animateValue(targetRecord[key]);}return result;}return delayFunction(delay,animation(target,config));};const isGeometry=function(key){return GEOMETRY_KEYS.includes(key)||CLIP_KEYS.includes(key)||key==='opacity';};const changed=getChangedStyles(values);const nonGeometry=changed.filter(function({key:key}){return!isGeometry(key);});const hasGeometryChanges=changed.some(function({key:key}){return isGeometry(key);});const geometryClock=hasGeometryChanges||delay>0?function(){return delayFunction(delay,animation(1,hasGeometryChanges?config:{...config,overshootClamping:true}));}:undefined;const animations=geometryClock?progressDrivenAnimations(values,{sharedTransitionGeometryProgress:0},function pnpm_SharedTransitionTs21Factory([_worklet_6395201146202_init_data]){const pnpm_SharedTransitionTs21=function(_values,progress){return{sharedTransitionGeometryProgress:progress};};pnpm_SharedTransitionTs21.__workletHash=6395201146202;pnpm_SharedTransitionTs21.__initData=_worklet_6395201146202_init_data;return pnpm_SharedTransitionTs21;}([_worklet_6395201146202_init_data]),geometryClock):{sharedTransitionGeometryProgress:1};for(const{key:key,target:target}of nonGeometry){if(key==='contentOpacity'){animations[key]=fadeContentOpacity(target);continue;}animations[key]=animateValue(target);}return{initialValues:{...getInitialStyle(nonGeometry),sharedTransitionGeometryProgress:geometryClock?0:1},animations:animations};})"};
      r5[24] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs23(values,progress){let[progressAnimation,getContentOpacityChange,interpolateValue,withProcessedBoxShadow,withTransformMatrixAsTransform]=this.__closure;let style=progressAnimation(values,progress);const contentOpacity=getContentOpacityChange(values);if(contentOpacity&&style.contentOpacity===undefined){style={...style,contentOpacity:interpolateValue(progress,contentOpacity.current,contentOpacity.target)};}return withProcessedBoxShadow(withTransformMatrixAsTransform(style));})"};
      r5[25] = r10;
      r10 = {code: "(function pnpm_SharedTransitionTs24(values,progress){let[styleProgressAnimation,processColorsInProps]=this.__closure;const style=styleProgressAnimation(values,progress);processColorsInProps(style);return style;})"};
      r5[26] = r10;
      r5[28] = r2;
      r6 = r6[5];
      r6 = Reflect.apply(r9, r2, [r6]);
      r6 = r6.AnimationConfigBuilder;
      r6 = H.derived(make6868(r5), r6); r9 = r6.prototype;
      r11 = "createInstance";
      r10 = make6869(r5);
      H.own(r6, r11, r10, false);
      r11 = "fadeContent";
      r10 = make6870(r2);
      H.own(r6, r11, r10, false);
      r10 = make6871(r5);
      H.own(r9, r11, r10, false);
      r11 = "buildContentFade";
      r10 = make6872(r5);
      H.own(r9, r11, r10, false);
      r11 = "followsTarget";
      r10 = make6873(r5);
      H.own(r9, r11, r10, false);
      r11 = "buildContentFadeIn";
      r10 = make6874(r5);
      H.own(r9, r11, r10, false);
      r11 = "custom";
      r10 = make6875(r5);
      H.own(r6, r11, r10, false);
      r10 = make6876(r2);
      H.own(r9, r11, r10, false);
      r10 = make6877(r5);
      H.own(r6, r12, r10, false);
      r11 = "defaultTransitionType";
      r10 = make6878(r5);
      H.own(r6, r11, r10, false);
      r10 = make6879(r2);
      H.own(r9, r12, r10, false);
      r10 = make6880(r2);
      H.own(r9, r11, r10, false);
      r11 = "withInitialValues";
      r10 = make6881(r5);
      H.own(r6, r11, r10, false);
      r10 = make6882(r5);
      H.own(r9, r11, r10, false);
      r11 = "withTargetValues";
      r10 = make6883(r5);
      H.own(r6, r11, r10, false);
      r10 = make6884(r5);
      H.own(r9, r11, r10, false);
      r11 = "rotate";
      r10 = make6885(r5);
      H.own(r6, r11, r10, false);
      r10 = make6886(r5);
      H.own(r9, r11, r10, false);
      r11 = "getAnimationAndConfig";
      r10 = make6887(r5);
      H.own(r9, r11, r10, false);
      r11 = "isPhysicsBasedSpring";
      r10 = make6888(r5);
      H.own(r9, r11, r10, false);
      r11 = "getStyleProgressAnimation";
      r10 = make6889(r5);
      H.own(r9, r11, r10, false);
      r11 = "getProgressAnimation";
      r10 = make6890(r5);
      H.own(r9, r11, r10, false);
      r5[28] = r6;
      r5[30] = r6;
      r5[29] = r9;
      r9 = "SharedTransition";
      H.own(r6, "presetName", r9);
      r8.SharedTransition = r6;
      r6 = [];
      r8 = {code: "(function changedClipKeysOf_Pnpm_SharedTransitionTs25(values){let[getChangedStyles,CLIP_KEYS]=this.__closure;return getChangedStyles(values).map(function({key:key}){return key;}).filter(function(key){return CLIP_KEYS.includes(key);});})"};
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
      r4 = make20785(r4);
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r4.__closure = r7;
      r0 = 17574918505424.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[27] = r4;
      return r2;
    }, env);
  }

  // F6868 · SharedTransition
  function make6868(env) {
    return H.capture(function SharedTransition() {
      "use strict";
      const value = env[30];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(env);
      scope[0] = value3;
      const value4 = env[3];
      const get_ANIMATION = value4.ANIMATION;
      H.own(value3, "transitionType", get_ANIMATION);
      const fn_build = make20784(scope);
      H.own(value3, "build", fn_build);
      return value3;
    }, env);
  }

  // F6869 · createInstance
  function make6869(env) {
    return H.capture(function createInstance() {
      "use strict";
      const value = env[28];
      return Reflect.construct(value, []);
    }, env);
  }

  // F6870 · fadeContent
  function make6870(env) {
    return H.capture(function fadeContent(arg1) {
      "use strict";
      const get_createInstance = this.createInstance;
      const value = Reflect.apply(get_createInstance, this, []);
      const get_fadeContent = value.fadeContent;
      return Reflect.apply(get_fadeContent, value, [arg1]);
    }, env);
  }

  // F6871 · fadeContent
  function make6871(env) {
    return H.capture(function fadeContent() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = arguments[0];
            r3 = void 0;
            if (!(r11 === r3)) { block = 11; continue; }
            r11 = {};
          case 11:
            r1 = typeof r11 === "object";
            if (!(typeof r11 === "object")) { block = 30; continue; }
            r2 = null;
            r1 = r11 !== r2;
          case 30:
            if (!r1) { block = 54; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r5 = Reflect.apply(r5, r6, [r11]);
            r1 = !r5;
          case 54:
            r5 = env;
            r6 = r11;
            if (r1) { block = 196; continue; }
            r8 = r5[0];
            r7 = r5[1];
            r7 = r7[3];
            r7 = Reflect.apply(r8, r3, [r7]);
            r9 = r7.logger;
            r8 = r9.warnOnce;
            if (typeof r11 === "string") { block = 137; continue; }
            r7 = globalThis;
            r12 = H.globalValue("Array");
            r10 = r12.isArray;
            r10 = Reflect.apply(r10, r12, [r11]);
            if (r10) { block = 137; continue; }
            r7 = H.globalValue("String");
            r12 = Reflect.apply(r7, r3, [r11]);
            block = 155; continue;
          case 137:
            r7 = globalThis;
            r10 = H.globalValue("JSON");
            r7 = r10.stringify;
            r12 = Reflect.apply(r7, r10, [r11]);
          case 155:
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r11 = r7.concat;
            r10 = ". The defaults are used.";
            r7 = "fadeContent: the config must be an object, got ";
            r7 = Reflect.apply(r11, r7, [r12, r10]);
            r0 = 0;
            r7 = Reflect.apply(r8, r9, [r7, r0]);
            r6 = {};
          case 196:
            r11 = r6.fadeOut;
            r12 = r6.fadeIn;
            r6 = r11;
            if (r11 === r3) { block = 411; continue; }
            r1 = typeof r11 === "object";
            if (!(typeof r11 === "object")) { block = 237; continue; }
            r2 = null;
            r1 = r11 !== r2;
          case 237:
            if (!r1) { block = 261; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Array");
            r7 = r8.isArray;
            r7 = Reflect.apply(r7, r8, [r11]);
            r1 = !r7;
          case 261:
            r6 = r11;
            if (r1) { block = 411; continue; }
            r8 = r5[0];
            r7 = r5[1];
            r7 = r7[3];
            r7 = Reflect.apply(r8, r3, [r7]);
            r9 = r7.logger;
            r8 = r9.warnOnce;
            if (typeof r11 === "string") { block = 341; continue; }
            r7 = globalThis;
            r13 = H.globalValue("Array");
            r10 = r13.isArray;
            r10 = Reflect.apply(r10, r13, [r11]);
            if (r10) { block = 341; continue; }
            r7 = H.globalValue("String");
            r15 = Reflect.apply(r7, r3, [r11]);
            block = 359; continue;
          case 341:
            r7 = globalThis;
            r10 = H.globalValue("JSON");
            r7 = r10.stringify;
            r15 = Reflect.apply(r7, r10, [r11]);
          case 359:
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r14 = r7.concat;
            r16 = ". The defaults are used.";
            r18 = " must be an object, got ";
            r19 = "fadeOut";
            r20 = "fadeContent: ";
            r17 = r15;
            r7 = Reflect.apply(r14, r20, [r19, r18, r17, r16]);
            r0 = 0;
            r7 = Reflect.apply(r8, r9, [r7, r0]);
            r6 = void 0;
          case 411:
            r1 = null;
            r2 = r6 == r1;
            r11 = void 0;
            if (r2) { block = 427; continue; }
            r11 = r6.end;
          case 427:
            r8 = r11;
            if (r11 === r3) { block = 594; continue; }
            if (!(typeof r11 === "number")) { block = 464; continue; }
            r0 = 0;
            if (!(r11 > r0)) { block = 464; continue; }
            r0 = 1;
            r8 = r11;
            if (r8 <= r0) { block = 594; continue; }
          case 464:
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[3];
            r6 = Reflect.apply(r7, r3, [r6]);
            r9 = r6.logger;
            r7 = r9.warnOnce;
            if (typeof r11 === "string") { block = 535; continue; }
            r6 = globalThis;
            r13 = H.globalValue("Array");
            r10 = r13.isArray;
            r10 = Reflect.apply(r10, r13, [r11]);
            if (r10) { block = 535; continue; }
            r6 = H.globalValue("String");
            r13 = Reflect.apply(r6, r3, [r11]);
            block = 553; continue;
          case 535:
            r6 = globalThis;
            r10 = H.globalValue("JSON");
            r6 = r10.stringify;
            r13 = Reflect.apply(r6, r10, [r11]);
          case 553:
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r11 = r6.concat;
            r10 = ". The default 1 is used.";
            r6 = "fadeContent: fadeOut.end must be more than 0 and at most 1, got ";
            r6 = Reflect.apply(r11, r6, [r13, r10]);
            r0 = 0;
            r6 = Reflect.apply(r7, r9, [r6, r0]);
            r8 = void 0;
          case 594:
            r6 = {fadeOut: null, fadeIn: null};
            r7 = {end: null};
            r7.end = r8;
            r6.fadeOut = r7;
            r7 = r12;
            if (r12 === r3) { block = 815; continue; }
            r2 = typeof r12 === "object";
            if (!(typeof r12 === "object")) { block = 641; continue; }
            r2 = r12 !== r1;
          case 641:
            if (!r2) { block = 665; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r12]);
            r2 = !r8;
          case 665:
            r7 = r12;
            if (r2) { block = 815; continue; }
            r9 = r5[0];
            r8 = r5[1];
            r8 = r8[3];
            r8 = Reflect.apply(r9, r3, [r8]);
            r10 = r8.logger;
            r9 = r10.warnOnce;
            if (typeof r12 === "string") { block = 745; continue; }
            r8 = globalThis;
            r13 = H.globalValue("Array");
            r11 = r13.isArray;
            r11 = Reflect.apply(r11, r13, [r12]);
            if (r11) { block = 745; continue; }
            r8 = H.globalValue("String");
            r15 = Reflect.apply(r8, r3, [r12]);
            block = 763; continue;
          case 745:
            r8 = globalThis;
            r11 = H.globalValue("JSON");
            r8 = r11.stringify;
            r15 = Reflect.apply(r8, r11, [r12]);
          case 763:
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r14 = r8.concat;
            r16 = ". The defaults are used.";
            r18 = " must be an object, got ";
            r19 = "fadeIn";
            r20 = "fadeContent: ";
            r17 = r15;
            r8 = Reflect.apply(r14, r20, [r19, r18, r17, r16]);
            r0 = 0;
            r8 = Reflect.apply(r9, r10, [r8, r0]);
            r7 = void 0;
          case 815:
            r1 = r7 == r1;
            r11 = void 0;
            if (r1) { block = 829; continue; }
            r11 = r7.duration;
          case 829:
            r8 = r11;
            if (r11 === r3) { block = 1010; continue; }
            if (!(typeof r11 === "number")) { block = 880; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Number");
            r7 = r9.isFinite;
            r7 = Reflect.apply(r7, r9, [r11]);
            if (!r7) { block = 880; continue; }
            r0 = 0;
            r8 = r11;
            if (r8 >= r0) { block = 1010; continue; }
          case 880:
            r7 = r5[0];
            r5 = r5[1];
            r5 = r5[3];
            r5 = Reflect.apply(r7, r3, [r5]);
            r9 = r5.logger;
            r7 = r9.warnOnce;
            if (typeof r11 === "string") { block = 951; continue; }
            r5 = globalThis;
            r12 = H.globalValue("Array");
            r10 = r12.isArray;
            r10 = Reflect.apply(r10, r12, [r11]);
            if (r10) { block = 951; continue; }
            r5 = H.globalValue("String");
            r12 = Reflect.apply(r5, r3, [r11]);
            block = 969; continue;
          case 951:
            r5 = globalThis;
            r10 = H.globalValue("JSON");
            r5 = r10.stringify;
            r12 = Reflect.apply(r5, r10, [r11]);
          case 969:
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r11 = r5.concat;
            r10 = ". The default is used.";
            r5 = "fadeContent: fadeIn.duration must be a finite number of milliseconds, 0 or more, got ";
            r5 = Reflect.apply(r11, r5, [r12, r10]);
            r0 = 0;
            r5 = Reflect.apply(r7, r9, [r5, r0]);
            r8 = void 0;
          case 1010:
            r5 = this;
            r7 = {duration: null};
            r7.duration = r8;
            r6.fadeIn = r7;
            r5.fadeContentV = r6;
            return r5;
        }
      }
    }, env);
  }

  // F6872 · buildContentFade
  function make6872(env) {
    return H.capture(function buildContentFade() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r8 = this;
      r3 = r8.fadeContentV;
      if (!(r3)) {
        r1 = void 0;
        return r1;
      }
      r3 = r8.fadeContentV;
      r5 = r3.fadeOut;
      r3 = r3.fadeIn;
      r7 = r8.buildContentFadeIn;
      r1 = null;
      r2 = r3 == r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r3.duration;
      }
      if (!(!(r6 == r1))) {
        r3 = r8.durationV;
        if (!(!(r3 == r1))) {
          r9 = env;
          r3 = r9[2];
        }
        r0 = 2;
        r6 = r3 / r0;
      }
      r3 = {fadeIn: null, fadeOutEnd: null};
      r6 = Reflect.apply(r7, r8, [r6]);
      r3.fadeIn = r6;
      r2 = r5 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.end;
      }
      if (!(!(r4 == r1))) {
        r4 = 1;
      }
      r3.fadeOutEnd = r4;
      return r3;
    }, env);
  }

  // F6873 · followsTarget
  function make6873(env) {
    return H.capture(function followsTarget() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r2 = this;
      r4 = r2.transitionType;
      r3 = env;
      r3 = r3[3];
      r3 = r3.PROGRESS_ANIMATION;
      r0 = r4 !== r3;
      if (r0) {
        r2 = r2.customAnimationFactory;
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F6874 · buildContentFadeIn
  function make6874(env) {
    return H.capture(function buildContentFadeIn(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r5 = env;
      r4 = {duration: null, easing: null, reduceMotion: null};
      r6 = arg1;
      r4.duration = r6;
      r7 = r5[0];
      r6 = r5[1];
      r8 = r6[6];
      r2 = void 0;
      r8 = Reflect.apply(r7, r2, [r8]);
      r10 = r8.Easing;
      r9 = r10.out;
      r8 = r6[6];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.Easing;
      r8 = r8.quad;
      r8 = Reflect.apply(r9, r10, [r8]);
      r4.easing = r8;
      r8 = this;
      r8 = r8.reduceMotionV;
      r4.reduceMotion = r8;
      r8 = r5[17];
      r5 = [];
      r5[0] = r8;
      r6 = r6[4];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.withTiming;
      r5[1] = r6;
      r5[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r9 = r5;
      r6 = H.begin(r9);
      r5 = r9;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r8 = void 0;
      if (!(r1)) {
        r7 = r9;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r10 = r6;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[0] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r3 = r10 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r9;
          r1 = r3;
        }
      }
      r4[1] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make30961(r4);
      r6 = [];
      r6[0] = r8;
      r6[1] = r7;
      r4.__closure = r6;
      r0 = 1226629653291.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F6875 · custom
  function make6875(env) {
    return H.capture(function custom(arg1) {
      "use strict";
      const value = env[28];
      const value2 = Reflect.construct(value, []);
      const get_custom = value2.custom;
      return Reflect.apply(get_custom, value2, [arg1]);
    }, env);
  }

  // F6876 · custom
  function make6876(env) {
    return H.capture(function custom(arg1) {
      "use strict";
      this.customAnimationFactory = arg1;
      return this;
    }, env);
  }

  // F6877 · progressAnimation
  function make6877(env) {
    return H.capture(function progressAnimation(arg1) {
      "use strict";
      const value = env[28];
      const value2 = Reflect.construct(value, []);
      const get_progressAnimation = value2.progressAnimation;
      return Reflect.apply(get_progressAnimation, value2, [arg1]);
    }, env);
  }

  // F6878 · defaultTransitionType
  function make6878(env) {
    return H.capture(function defaultTransitionType(arg1) {
      "use strict";
      const value = env[28];
      const value2 = Reflect.construct(value, []);
      const get_defaultTransitionType = value2.defaultTransitionType;
      return Reflect.apply(get_defaultTransitionType, value2, [arg1]);
    }, env);
  }

  // F6879 · progressAnimation
  function make6879(env) {
    return H.capture(function progressAnimation(arg1) {
      "use strict";
      this.progressAnimationFactory = arg1;
      return this;
    }, env);
  }

  // F6880 · defaultTransitionType
  function make6880(env) {
    return H.capture(function defaultTransitionType(arg1) {
      "use strict";
      this.transitionType = arg1;
      return this;
    }, env);
  }

  // F6881 · withInitialValues
  function make6881(env) {
    return H.capture(function withInitialValues(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warnOnce = get_logger.warnOnce;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "SharedTransition: ", ["withInitialValues", "() is not supported and has no effect."]);
      Reflect.apply(get_warnOnce, get_logger, [value5, 0]);
      const get_createInstance = this.createInstance;
      return Reflect.apply(get_createInstance, this, []);
    }, env);
  }

  // F6882 · withInitialValues
  function make6882(env) {
    return H.capture(function withInitialValues(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warnOnce = get_logger.warnOnce;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "SharedTransition: ", ["withInitialValues", "() is not supported and has no effect."]);
      Reflect.apply(get_warnOnce, get_logger, [value5, 0]);
      return this;
    }, env);
  }

  // F6883 · withTargetValues
  function make6883(env) {
    return H.capture(function withTargetValues(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warnOnce = get_logger.warnOnce;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "SharedTransition: ", ["withTargetValues", "() is not supported and has no effect."]);
      Reflect.apply(get_warnOnce, get_logger, [value5, 0]);
      const get_createInstance = this.createInstance;
      return Reflect.apply(get_createInstance, this, []);
    }, env);
  }

  // F6884 · withTargetValues
  function make6884(env) {
    return H.capture(function withTargetValues(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warnOnce = get_logger.warnOnce;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "SharedTransition: ", ["withTargetValues", "() is not supported and has no effect."]);
      Reflect.apply(get_warnOnce, get_logger, [value5, 0]);
      return this;
    }, env);
  }

  // F6885 · rotate
  function make6885(env) {
    return H.capture(function rotate(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warnOnce = get_logger.warnOnce;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "SharedTransition: ", ["rotate", "() is not supported and has no effect."]);
      Reflect.apply(get_warnOnce, get_logger, [value5, 0]);
      const get_createInstance = this.createInstance;
      return Reflect.apply(get_createInstance, this, []);
    }, env);
  }

  // F6886 · rotate
  function make6886(env) {
    return H.capture(function rotate(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warnOnce = get_logger.warnOnce;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value5 = Reflect.apply(get_concat, "SharedTransition: ", ["rotate", "() is not supported and has no effect."]);
      Reflect.apply(get_warnOnce, get_logger, [value5, 0]);
      return this;
    }, env);
  }

  // F6887 · getAnimationAndConfig
  function make6887(env) {
    return H.capture(function getAnimationAndConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r7 = this;
      r3 = env;
      r4 = r3[29];
      r4 = H.proto(r4);
      r4 = Reflect.get(r4, "getAnimationAndConfig", r7);
      r4 = Reflect.apply(r4, r7, []);
      r8 = r4;
      r6 = H.begin(r8);
      r4 = r8;
      step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
      r5 = r6;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r9 = r6;
        r2 = r9 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r8;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = r4.duration;
      if (!(!(r6 === r1))) {
        r6 = r7.isPhysicsBasedSpring;
        r6 = Reflect.apply(r6, r7, []);
        if (!(r6)) {
          r1 = r3[2];
          r4.duration = r1;
        }
      }
      r3 = [];
      r3[0] = r5;
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F6888 · isPhysicsBasedSpring
  function make6888(env) {
    return H.capture(function isPhysicsBasedSpring() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r2 = env;
      r4 = r3.type;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[4];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.withSpring;
      r0 = r4 === r2;
      if (r0) {
        r2 = r3.dampingRatioV;
        r0 = !r2;
      }
      if (r0) {
        r2 = r3.dampingV;
        if (!(r2)) {
          r2 = r3.massV;
        }
        if (!(r2)) {
          r2 = r3.stiffnessV;
        }
        r1 = !r2;
        r0 = !r1;
      }
      return r0;
    }, env);
  }

  // F6889 · getStyleProgressAnimation
  function make6889(env) {
    return H.capture(function getStyleProgressAnimation() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r5 = env;
      r4 = this;
      r6 = r4.progressAnimationFactory;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = r5[9];
      }
      r7 = r5[25];
      r4 = [];
      r4[0] = r7;
      r4[1] = r6;
      r6 = r5[12];
      r4[2] = r6;
      r6 = r5[6];
      r4[3] = r6;
      r6 = r5[11];
      r4[4] = r6;
      r5 = r5[10];
      r4[5] = r5;
      r12 = r4;
      r6 = H.begin(r12);
      r4 = r12;
      step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
      r5 = r6;
      r2 = void 0;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r4;
      }
      r11 = void 0;
      if (!(r1)) {
        r4 = r12;
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r7 = r6;
        r3 = r7 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r12;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r7;
          r1 = r3;
        }
      }
      r4[1] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r12;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r7;
          r1 = r3;
        }
      }
      r4[2] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r12;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r13 = r6;
        r3 = r13 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[3] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
        r13 = r6;
        r3 = r13 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r12;
          r1 = r3;
        }
      }
      r4[4] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make30962(r4);
      r6 = [];
      r6[0] = r11;
      r6[1] = r10;
      r6[2] = r9;
      r6[3] = r8;
      r6[4] = r7;
      r4.__closure = r6;
      r0 = 4804078999168.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F6890 · getProgressAnimation
  function make6890(env) {
    return H.capture(function getProgressAnimation() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r6 = this;
      r4 = env;
      r5 = r6.getStyleProgressAnimation;
      r6 = Reflect.apply(r5, r6, []);
      r7 = r4[26];
      r5 = [];
      r5[0] = r7;
      r5[1] = r6;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[3];
      r2 = void 0;
      r4 = Reflect.apply(r6, r2, [r4]);
      r4 = r4.processColorsInProps;
      r5[2] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r9 = r5;
      r6 = H.begin(r9);
      r5 = r9;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r8 = void 0;
      if (!(r1)) {
        r7 = r9;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r10 = r6;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[0] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r3 = r10 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r9;
          r1 = r3;
        }
      }
      r4[1] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make30963(r4);
      r6 = [];
      r6[0] = r8;
      r6[1] = r7;
      r4.__closure = r6;
      r0 = 13961696768558.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20771 · isEqual
  function make20771(env) {
    return H.capture(function isEqual(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r6 = arg2;
      if (!(r5 === r6)) {
        if (!(!(typeof r5 === "object"))) {
          if (!(!(typeof r6 === "object"))) {
            r0 = null;
            if (!(r5 === r0)) {
              if (!(r6 === r0)) {
                r2 = H.scope(env);
                r2[0] = r5;
                r2[1] = r6;
                r1 = globalThis;
                r4 = H.globalValue("Object");
                r3 = r4.keys;
                r4 = Reflect.apply(r3, r4, [r5]);
                r3 = r4.length;
                r5 = H.globalValue("Object");
                r1 = r5.keys;
                r1 = Reflect.apply(r1, r5, [r6]);
                r1 = r1.length;
                r1 = r3 === r1;
                if (r1) {
                  r3 = r4.every;
                  r2 = make30956(r2);
                  r1 = Reflect.apply(r3, r4, [r2]);
                }
                return r1;
              }
            }
          }
        }
        r0 = false;
        return r0;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F20772 · matchTransparentColor
  function make20772(env) {
    return H.capture(function matchTransparentColor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r5 = env;
      r4 = arg1;
      r6 = r5[0];
      r2 = void 0;
      r7 = Reflect.apply(r6, r2, [r4]);
      if (r7) {
        r7 = arg2;
        r6 = Reflect.apply(r6, r2, [r7]);
        if (r6) {
          r6 = r5[1];
          r8 = Reflect.apply(r6, r2, [r4]);
          r8 = r8[3];
          r0 = 0;
          if (!(!(r8 === r0))) {
            r7 = Reflect.apply(r6, r2, [r7]);
            r10 = r7;
            r6 = H.begin(r10);
            r7 = r10;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r8 = r6;
            r1 = r8 === r2;
            r9 = void 0;
            if (!(r1)) {
              r9 = r7;
            }
            r8 = void 0;
            if (!(r1)) {
              r7 = r10;
              step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
              r11 = r6;
              r3 = r11 === r2;
              r8 = void 0;
              r1 = r3;
              if (!(r3)) {
                r8 = r7;
                r1 = r3;
              }
            }
            r7 = void 0;
            if (!(r1)) {
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r11 = r6;
              r3 = r11 === r2;
              r7 = void 0;
              r1 = r3;
              if (!(r3)) {
                r7 = r10;
                r1 = r3;
              }
            }
            if (!(r1)) {
              H.close(r6, false);
            }
            r6 = r5[2];
            r5 = [];
            r5[0] = r9;
            r5[1] = r8;
            r5[2] = r7;
            r5[3] = r0;
            r5 = Reflect.apply(r6, r2, [r5]);
            return r5;
          }
        }
      }
      return r4;
    }, env);
  }

  // F20773 · getChangedStyles
  function make20773(env) {
    return H.capture(function getChangedStyles(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r11 = arg1;
            r4 = [];
            r9 = r11;
            r3 = void 0;
            r7 = "Color";
            r0 = 1;
            r6 = "current";
            r5 = "target";
            r10 = H.keys(r9); r1 = 0; r2 = r10 && r10.length;
            if (r10 === void 0) { block = 233; continue; }
          case 41:
            r8 = r10[r1++];
            if (r8 === void 0) { block = 233; continue; }
            r13 = r8;
            r14 = r13.startsWith;
            r14 = Reflect.apply(r14, r13, [r6]);
            if (!r14) { block = 41; continue; }
            r15 = r13.slice;
            r14 = r6.length;
            r20 = Reflect.apply(r15, r13, [r14]);
            r18 = r11[r13];
            r13 = r5 + r20;
            r17 = r11[r13];
            r14 = r12[0];
            r13 = r14.includes;
            r13 = Reflect.apply(r13, r14, [r20]);
            if (r13) { block = 41; continue; }
            r13 = r12[1];
            r13 = Reflect.apply(r13, r3, [r18, r17]);
            if (r13) { block = 41; continue; }
            r13 = r20.endsWith;
            r16 = Reflect.apply(r13, r20, [r7]);
            r14 = r4.push;
            r13 = {key: null, current: null, target: null};
            r19 = r20[0];
            r15 = r19.toLowerCase;
            r19 = Reflect.apply(r15, r19, []);
            r15 = r20.slice;
            r15 = Reflect.apply(r15, r20, [r0]);
            r15 = r19 + r15;
            r13.key = r15;
            r15 = r18;
            if (!r16) { block = 199; continue; }
            r19 = r12[2];
            r15 = Reflect.apply(r19, r3, [r18, r17]);
          case 199:
            r13.current = r15;
            r15 = r17;
            if (!r16) { block = 219; continue; }
            r16 = r12[2];
            r15 = Reflect.apply(r16, r3, [r17, r18]);
          case 219:
            r13.target = r15;
            r13 = Reflect.apply(r14, r4, [r13]);
            block = 41; continue;
          case 233:
            return r4;
        }
      }
    }, env);
  }

  // F20774 · interpolateValue
  function make20774(env) {
    return H.capture(function interpolateValue(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r5 = arg1;
            r7[0] = r5;
            r4 = arg2;
            r3 = arg3;
            r7[1] = r3;
            if (!(typeof r4 === "number")) { block = 36; continue; }
            if (typeof r3 === "number") { block = 339; continue; }
          case 36:
            r6 = env;
            if (!(typeof r4 === "string")) { block = 55; continue; }
            if (typeof r3 === "string") { block = 207; continue; }
          case 55:
            r8 = globalThis;
            r10 = H.globalValue("Array");
            r9 = r10.isArray;
            r9 = Reflect.apply(r9, r10, [r4]);
            if (!r9) { block = 95; continue; }
            r9 = H.globalValue("Array");
            r8 = r9.isArray;
            r8 = Reflect.apply(r8, r9, [r3]);
            if (r8) { block = 190; continue; }
          case 95:
            if (!(typeof r4 === "object")) { block = 121; continue; }
            if (!(typeof r3 === "object")) { block = 121; continue; }
            r2 = null;
            if (r4 === r2) { block = 121; continue; }
            if (!(r3 === r2)) { block = 136; continue; }
          case 121:
            r0 = 1;
            r8 = r3;
            if (!(r5 < r0)) { block = 134; continue; }
            r8 = r4;
          case 134:
            return r8;
          case 136:
            r8 = {};
            r10 = r4;
            r2 = void 0;
            r11 = H.keys(r10); r1 = 0; r0 = r11 && r11.length;
            if (r11 === void 0) { block = 188; continue; }
          case 151:
            r9 = r11[r1++];
            if (r9 === void 0) { block = 188; continue; }
            r13 = r9;
            r15 = r6[1];
            r14 = r4[r13];
            r12 = r3[r13];
            r12 = Reflect.apply(r15, r2, [r5, r14, r12]);
            r8[r13] = r12;
            block = 151; continue;
          case 188:
            return r8;
          case 190:
            r8 = r4.map;
            r7 = make30957(r7);
            r7 = Reflect.apply(r8, r4, [r7]);
            return r7;
          case 207:
            r7 = r4.endsWith;
            r9 = "%";
            r7 = Reflect.apply(r7, r4, [r9]);
            if (!r7) { block = 241; continue; }
            r7 = r3.endsWith;
            r7 = Reflect.apply(r7, r3, [r9]);
            if (r7) { block = 278; continue; }
          case 241:
            r8 = r6[0];
            r7 = [];
            r7[0] = r4;
            r7[1] = r3;
            r2 = void 0;
            r6 = [0, 1];
            r6 = Reflect.apply(r8, r2, [r5, r6, r7]);
            return r6;
          case 278:
            r6 = globalThis;
            r7 = H.globalValue("parseFloat");
            r2 = void 0;
            r8 = Reflect.apply(r7, r2, [r4]);
            r7 = H.globalValue("parseFloat");
            r7 = Reflect.apply(r7, r2, [r3]);
            r7 = r7 - r8;
            r7 = r5 * r7;
            r8 = r8 + r7;
            r6 = H.globalValue("HermesInternal");
            r7 = r6.concat;
            r6 = "";
            r6 = Reflect.apply(r7, r6, [r8, r9]);
            return r6;
          case 339:
            r3 = r3 - r4;
            r3 = r5 * r3;
            r3 = r4 + r3;
            return r3;
        }
      }
    }, env);
  }

  // F20775 · defaultProgressAnimation
  function make20775(env) {
    return H.capture(function defaultProgressAnimation(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r5 = arg2;
              r4 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = {};
              r2 = r9[0];
              r1 = arg1;
              r1 = Reflect.apply(r2, r4, [r1]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = "transform";
            case 38:
              handler = -1;
              r10 = r3;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r11 = r2;
              if (r11 === r4) { block = 202; continue; }
              handler = 195;
              r12 = r10.key;
              r8 = r12;
              r7 = r10.current;
              r6 = r10.target;
              r11 = r9[1];
              r10 = r11.includes;
              r10 = Reflect.apply(r10, r11, [r12]);
              if (r10) { block = 190; continue; }
              r10 = r8;
              if (r10 === r1) { block = 123; continue; }
              r11 = r8;
              r13 = r9[4];
              r12 = r7;
              r10 = r6;
              r10 = Reflect.apply(r13, r4, [r5, r12, r10]);
              r0[r11] = r10;
              block = 185; continue;
            case 123:
              handler = 195;
              r11 = r9[2];
              r13 = r9[3];
              r10 = r7;
              r12 = r10.matrix;
              r10 = r6;
              r10 = r10.matrix;
              r10 = Reflect.apply(r13, r4, [r12, r10]);
              r10 = Reflect.apply(r11, r4, [r5, r10]);
              r11 = {matrix: null};
              r11.matrix = r10;
              r10 = [];
              r10[0] = r11;
              r0.transform = r10;
            case 185:
              handler = 195;
              block = 38; continue;
            case 190:
              handler = 195;
              block = 38; continue;
            case 195:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 202:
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

  // F20776 · withTransformMatrixAsTransform
  function make20776(env) {
    return H.capture(function withTransformMatrixAsTransform(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = r1.transformMatrix;
      r0 = void 0;
      if (!(r2 === r0)) {
        r3 = r1.transformMatrix;
        r7 = {};
        r0 = null;
        r5 = Object.setPrototypeOf({transformMatrix: 0}, r0);
        r6 = r1;
        r6 = H.spread(r7, r6, r5);
        r2 = {};
        r7 = r2;
        r4 = H.spread(r7, r6);
        r4 = {matrix: null};
        r4.matrix = r3;
        r3 = [];
        r3[0] = r4;
        H.own(r2, "transform", r3);
        return r2;
      }
      return r1;
    }, env);
  }

  // F20777 · withProcessedBoxShadow
  function make20777(env) {
    return H.capture(function withProcessedBoxShadow(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.boxShadow;
      r0 = void 0;
      if (!(r2 === r0)) {
        r3 = env;
        r2 = {};
        r6 = r2;
        r5 = r1;
        r4 = H.spread(r6, r5);
        r4 = r3[0];
        r3 = r1.boxShadow;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.boxShadow = r3;
        return r2;
      }
      return r1;
    }, env);
  }

  // F20778 · getContentOpacityChange
  function make20778(env) {
    return H.capture(function getContentOpacityChange(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r4 = r1.currentContentOpacity;
      r3 = r1.targetContentOpacity;
      r1 = void 0;
      if (!(!(typeof r4 === "number"))) {
        r1 = void 0;
        if (!(!(typeof r3 === "number"))) {
          r1 = void 0;
          if (!(r4 === r3)) {
            r2 = {current: null, target: null};
            r2.current = r4;
            r2.target = r3;
            r1 = r2;
          }
        }
      }
      return r1;
    }, env);
  }

  // F20779 · getInitialStyle
  function make20779(env) {
    return H.capture(function getInitialStyle(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r5 = void 0;
              r0 = {};
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = "transform";
            case 16:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 76; continue; }
              handler = 69;
              r7 = r6.key;
              r5 = r6.current;
              if (r7 === r1) { block = 49; continue; }
              r6 = r5;
              block = 63; continue;
            case 49:
              handler = 69;
              r9 = r5;
              r8 = [];
              r8[0] = r9;
              r6 = r8;
            case 63:
              handler = 69;
              r0[r7] = r6;
              block = 16; continue;
            case 69:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 76:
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

  // F20780 · getSourceValue
  function make20780(env) {
    return H.capture(function getSourceValue(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = H.scope(env);
      r4 = arg1;
      r7 = arg2;
      r3[0] = r7;
      r2 = r7[0];
      r1 = r2.toUpperCase;
      r2 = Reflect.apply(r1, r2, []);
      r1 = "current";
      r2 = r1 + r2;
      r1 = r7.slice;
      r0 = 1;
      r1 = Reflect.apply(r1, r7, [r0]);
      r1 = r2 + r1;
      r1 = r4[r1];
      r2 = void 0;
      if (!(!(r1 === r2))) {
        r6 = r7.startsWith;
        r5 = "border";
        r5 = Reflect.apply(r6, r7, [r5]);
        if (r5) {
          r6 = ["Radius", "Width", "Color"];
          r5 = r6.find;
          r3 = make30958(r3);
          r5 = Reflect.apply(r5, r6, [r3]);
          r2 = void 0;
          if (r5) {
            r3 = "currentBorder";
            r3 = r3 + r5;
            r2 = r4[r3];
          }
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F20781 · getCustomInitialStyle
  function make20781(env) {
    return H.capture(function getCustomInitialStyle(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r8 = arg1;
            r4 = r3[0];
            r2 = void 0;
            r4 = Reflect.apply(r4, r2, [r8]);
            r6 = arg2;
            r7 = H.keys(r6); r0 = 0; r1 = r7 && r7.length;
            if (r7 === void 0) { block = 108; continue; }
          case 28:
            r5 = r7[r0++];
            if (r5 === void 0) { block = 108; continue; }
            r12 = r5;
            r9 = H.scope(null);
            r9[0] = r12;
            r10 = r3[1];
            r11 = Reflect.apply(r10, r2, [r8, r12]);
            if (r11 === r2) { block = 28; continue; }
            r10 = r4.some;
            r9 = make36178(r9);
            r9 = Reflect.apply(r10, r4, [r9]);
            if (r9) { block = 28; continue; }
            r10 = r4.push;
            r9 = {key: null, current: null};
            r9.key = r12;
            r9.current = r11;
            r9 = Reflect.apply(r10, r4, [r9]);
            block = 28; continue;
          case 108:
            r3 = r3[2];
            r3 = Reflect.apply(r3, r2, [r4]);
            return r3;
        }
      }
    }, env);
  }

  // F20782 · mapAnimations
  function make20782(env) {
    return H.capture(function mapAnimations(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r5 = H.scope(env);
            r3 = arg1;
            r4 = arg2;
            r5[0] = r4;
            if (typeof r3 === "function") { block = 147; continue; }
            r6 = globalThis;
            r7 = H.globalValue("Array");
            r6 = r7.isArray;
            r6 = Reflect.apply(r6, r7, [r3]);
            if (r6) { block = 130; continue; }
            if (!(typeof r3 === "object")) { block = 128; continue; }
            r2 = null;
            if (r3 === r2) { block = 128; continue; }
            r6 = "onFrame";
            r2 = r6 in r3;
            if (r2) { block = 119; continue; }
            r6 = {};
            r8 = r3;
            r2 = void 0;
            r9 = H.keys(r8); r0 = 0; r1 = r9 && r9.length;
            if (r9 === void 0) { block = 117; continue; }
          case 85:
            r7 = r9[r0++];
            if (r7 === void 0) { block = 117; continue; }
            r12 = r7;
            r13 = r10[0];
            r11 = r3[r12];
            r11 = Reflect.apply(r13, r2, [r11, r4]);
            r6[r12] = r11;
            block = 85; continue;
          case 117:
            return r6;
          case 119:
            r2 = void 0;
            r6 = Reflect.apply(r4, r2, [r3]);
            return r6;
          case 128:
            return r3;
          case 130:
            r6 = r3.map;
            r5 = make30959(r5);
            r5 = Reflect.apply(r6, r3, [r5]);
            return r5;
          case 147:
            r2 = void 0;
            r3 = Reflect.apply(r3, r2, []);
            r3 = Reflect.apply(r4, r2, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F20783 · progressDrivenAnimations
  function make20783(env) {
    return H.capture(function progressDrivenAnimations(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r7 = H.scope(null);
            r8 = arg1;
            r7[0] = r8;
            r13 = arg2;
            r8 = arg3;
            r7[1] = r8;
            r12 = arg4;
            r8 = {timestamp: -1, style: null};
            r8.style = r13;
            r7[2] = r8;
            r11 = make30960(r7);
            r7 = {};
            r9 = r13;
            r3 = 15046987708687.0;
            r0 = 0;
            r5 = void 0;
            r10 = H.keys(r9); r1 = 0; r2 = r10 && r10.length;
            if (r10 === void 0) { block = 372; continue; }
          case 82:
            r8 = r10[r1++];
            if (r8 === void 0) { block = 372; continue; }
            r16 = r8;
            r17 = r14[0];
            r18 = r14[1];
            r15 = [];
            r15[0] = r18;
            r15[1] = r12;
            r15[2] = r13;
            r15[3] = r16;
            r15[4] = r11;
            r24 = r15;
            r19 = H.begin(r24);
            r15 = r24;
            step = H.next(r19); if (step) { r15 = step.value; } else { r19 = r15 = void 0; };
            r18 = r19;
            r4 = r18 === r5;
            r18 = void 0;
            if (r4) { block = 157; continue; }
            r18 = r15;
          case 157:
            r23 = void 0;
            if (r4) { block = 190; continue; }
            r15 = r24;
            step = H.next(r19); if (step) { r15 = step.value; } else { r19 = r15 = void 0; };
            r20 = r19;
            r6 = r20 === r5;
            r23 = void 0;
            r4 = r6;
            if (r6) { block = 190; continue; }
            r23 = r15;
            r4 = r6;
          case 190:
            r15 = H.scope(null);
            r15[0] = r23;
            r22 = void 0;
            if (r4) { block = 233; continue; }
            r20 = r24;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r21 = r19;
            r6 = r21 === r5;
            r22 = void 0;
            r4 = r6;
            if (r6) { block = 233; continue; }
            r22 = r20;
            r4 = r6;
          case 233:
            r15[1] = r22;
            r21 = void 0;
            if (r4) { block = 270; continue; }
            r20 = r24;
            step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
            r25 = r19;
            r6 = r25 === r5;
            r21 = void 0;
            r4 = r6;
            if (r6) { block = 270; continue; }
            r21 = r20;
            r4 = r6;
          case 270:
            r15[2] = r21;
            r20 = void 0;
            if (r4) { block = 304; continue; }
            step = H.next(r19); if (step) { r24 = step.value; } else { r19 = r24 = void 0; };
            r25 = r19;
            r6 = r25 === r5;
            r20 = void 0;
            r4 = r6;
            if (r6) { block = 304; continue; }
            r20 = r24;
            r4 = r6;
          case 304:
            r15[3] = r20;
            if (r4) { block = 314; continue; }
            H.close(r19, false);
          case 314:
            r15 = make36179(r15);
            r19 = [];
            r19[0] = r23;
            r19[1] = r22;
            r19[2] = r21;
            r19[3] = r20;
            r15.__closure = r19;
            r15.__workletHash = r3;
            r15.__initData = r18;
            r15 = Reflect.apply(r17, r5, [r0, r15]);
            r7[r16] = r15;
            block = 82; continue;
          case 372:
            return r7;
        }
      }
    }, env);
  }

  // F20784 · build
  function make20784(env) {
    return H.capture(function build() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      r4 = env;
      r4 = r4[0];
      r5 = r4.getDelayFunction;
      r8 = Reflect.apply(r5, r4, []);
      r5 = r4.getAnimationAndConfig;
      r5 = Reflect.apply(r5, r4, []);
      r9 = r5;
      r7 = H.begin(r9);
      r5 = r9;
      step = H.next(r7); if (step) { r5 = step.value; } else { r7 = r5 = void 0; };
      r6 = r7;
      r2 = void 0;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r5 = void 0;
        r1 = r3;
        if (!(r3)) {
          r5 = r9;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r4.getDelay;
      r7 = Reflect.apply(r7, r4, []);
      r12 = r4.customAnimationFactory;
      r9 = r4.getStyleProgressAnimation;
      r10 = Reflect.apply(r9, r4, []);
      r9 = env.p;
      r11 = r9[18];
      r13 = [];
      r13[0] = r11;
      r13[1] = r8;
      r13[2] = r7;
      r13[3] = r6;
      r13[4] = r5;
      r11 = H.scope(null);
      r11[0] = r2;
      r11[1] = r2;
      r11[2] = r2;
      r11[3] = r2;
      r19 = r13;
      r14 = H.begin(r19);
      r13 = r19;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r13 = r14;
      r1 = r13 === r2;
      r13 = void 0;
      if (!(r1)) {
        r13 = r15;
      }
      r18 = void 0;
      if (!(r1)) {
        r15 = r19;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r18 = void 0;
        r1 = r3;
        if (!(r3)) {
          r18 = r15;
          r1 = r3;
        }
      }
      r11[0] = r18;
      r17 = void 0;
      if (!(r1)) {
        r15 = r19;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r16 = r14;
        r3 = r16 === r2;
        r17 = void 0;
        r1 = r3;
        if (!(r3)) {
          r17 = r15;
          r1 = r3;
        }
      }
      r11[1] = r17;
      r16 = void 0;
      if (!(r1)) {
        r15 = r19;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r20 = r14;
        r3 = r20 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r15;
          r1 = r3;
        }
      }
      r11[2] = r16;
      r15 = void 0;
      if (!(r1)) {
        step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
        r20 = r14;
        r3 = r20 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r19;
          r1 = r3;
        }
      }
      r11[3] = r15;
      if (!(r1)) {
        H.close(r14, false);
      }
      r11 = make36180(r11);
      r14 = [];
      r14[0] = r18;
      r14[1] = r17;
      r14[2] = r16;
      r14[3] = r15;
      r11.__closure = r14;
      r0 = 3003629591610.0;
      r11.__workletHash = r0;
      r11.__initData = r13;
      r13 = r4.transitionType;
      r4 = r9[3];
      r4 = r4.PROGRESS_ANIMATION;
      if (!(r13 === r4)) {
        if (!(r12)) {
          r13 = r9[24];
          r4 = [];
          r4[0] = r13;
          r4[1] = r8;
          r4[2] = r7;
          r4[3] = r6;
          r4[4] = r5;
          r13 = r9[4];
          r4[5] = r13;
          r13 = r9[7];
          r4[6] = r13;
          r13 = r9[5];
          r4[7] = r13;
          r13 = r9[16];
          r4[8] = r13;
          r13 = r9[23];
          r4[9] = r13;
          r4[10] = r11;
          r13 = r9[13];
          r4[11] = r13;
          r26 = r4;
          r14 = H.begin(r26);
          r4 = r26;
          step = H.next(r14); if (step) { r4 = step.value; } else { r14 = r4 = void 0; };
          r13 = r14;
          r1 = r13 === r2;
          r13 = void 0;
          if (!(r1)) {
            r13 = r4;
          }
          r25 = void 0;
          if (!(r1)) {
            r4 = r26;
            step = H.next(r14); if (step) { r4 = step.value; } else { r14 = r4 = void 0; };
            r15 = r14;
            r3 = r15 === r2;
            r25 = void 0;
            r1 = r3;
            if (!(r3)) {
              r25 = r4;
              r1 = r3;
            }
          }
          r4 = H.scope(null);
          r4[0] = r25;
          r24 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r3 = r16 === r2;
            r24 = void 0;
            r1 = r3;
            if (!(r3)) {
              r24 = r15;
              r1 = r3;
            }
          }
          r4[1] = r24;
          r23 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r3 = r16 === r2;
            r23 = void 0;
            r1 = r3;
            if (!(r3)) {
              r23 = r15;
              r1 = r3;
            }
          }
          r4[2] = r23;
          r22 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r3 = r16 === r2;
            r22 = void 0;
            r1 = r3;
            if (!(r3)) {
              r22 = r15;
              r1 = r3;
            }
          }
          r4[3] = r22;
          r21 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r3 = r16 === r2;
            r21 = void 0;
            r1 = r3;
            if (!(r3)) {
              r21 = r15;
              r1 = r3;
            }
          }
          r4[4] = r21;
          r20 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r3 = r16 === r2;
            r20 = void 0;
            r1 = r3;
            if (!(r3)) {
              r20 = r15;
              r1 = r3;
            }
          }
          r4[5] = r20;
          r19 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r3 = r16 === r2;
            r19 = void 0;
            r1 = r3;
            if (!(r3)) {
              r19 = r15;
              r1 = r3;
            }
          }
          r4[6] = r19;
          r18 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r3 = r16 === r2;
            r18 = void 0;
            r1 = r3;
            if (!(r3)) {
              r18 = r15;
              r1 = r3;
            }
          }
          r4[7] = r18;
          r17 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r3 = r16 === r2;
            r17 = void 0;
            r1 = r3;
            if (!(r3)) {
              r17 = r15;
              r1 = r3;
            }
          }
          r4[8] = r17;
          r16 = void 0;
          if (!(r1)) {
            r15 = r26;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r27 = r14;
            r3 = r27 === r2;
            r16 = void 0;
            r1 = r3;
            if (!(r3)) {
              r16 = r15;
              r1 = r3;
            }
          }
          r4[9] = r16;
          r15 = void 0;
          if (!(r1)) {
            step = H.next(r14); if (step) { r26 = step.value; } else { r14 = r26 = void 0; };
            r27 = r14;
            r3 = r27 === r2;
            r15 = void 0;
            r1 = r3;
            if (!(r3)) {
              r15 = r26;
              r1 = r3;
            }
          }
          r4[10] = r15;
          if (!(r1)) {
            H.close(r14, false);
          }
          r4 = make36183(r4);
          r14 = [];
          r14[0] = r25;
          r14[1] = r24;
          r14[2] = r23;
          r14[3] = r22;
          r14[4] = r21;
          r14[5] = r20;
          r14[6] = r19;
          r14[7] = r18;
          r14[8] = r17;
          r14[9] = r16;
          r14[10] = r15;
          r4.__closure = r14;
          r0 = 2927045832009.0;
          r4.__workletHash = r0;
          r4.__initData = r13;
          return r4;
        }
        r13 = r9[22];
        r4 = [];
        r4[0] = r13;
        r13 = r9[10];
        r4[1] = r13;
        r4[2] = r12;
        r12 = r9[15];
        r4[3] = r12;
        r4[4] = r8;
        r4[5] = r7;
        r12 = r9[12];
        r4[6] = r12;
        r4[7] = r11;
        r11 = r9[14];
        r4[8] = r11;
        r11 = r9[27];
        r4[9] = r11;
        r11 = r9[16];
        r4[10] = r11;
        r11 = r9[8];
        r4[11] = r11;
        r11 = r9[21];
        r4[12] = r11;
        r4[13] = r6;
        r4[14] = r5;
        r27 = r4;
        r12 = H.begin(r27);
        r4 = r27;
        step = H.next(r12); if (step) { r4 = step.value; } else { r12 = r4 = void 0; };
        r11 = r12;
        r1 = r11 === r2;
        r11 = void 0;
        if (!(r1)) {
          r11 = r4;
        }
        r26 = void 0;
        if (!(r1)) {
          r4 = r27;
          step = H.next(r12); if (step) { r4 = step.value; } else { r12 = r4 = void 0; };
          r13 = r12;
          r3 = r13 === r2;
          r26 = void 0;
          r1 = r3;
          if (!(r3)) {
            r26 = r4;
            r1 = r3;
          }
        }
        r4 = H.scope(null);
        r4[0] = r26;
        r25 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r25 = void 0;
          r1 = r3;
          if (!(r3)) {
            r25 = r13;
            r1 = r3;
          }
        }
        r4[1] = r25;
        r24 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r24 = void 0;
          r1 = r3;
          if (!(r3)) {
            r24 = r13;
            r1 = r3;
          }
        }
        r4[2] = r24;
        r23 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r23 = void 0;
          r1 = r3;
          if (!(r3)) {
            r23 = r13;
            r1 = r3;
          }
        }
        r4[3] = r23;
        r22 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r22 = void 0;
          r1 = r3;
          if (!(r3)) {
            r22 = r13;
            r1 = r3;
          }
        }
        r4[4] = r22;
        r21 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r21 = void 0;
          r1 = r3;
          if (!(r3)) {
            r21 = r13;
            r1 = r3;
          }
        }
        r4[5] = r21;
        r20 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r20 = void 0;
          r1 = r3;
          if (!(r3)) {
            r20 = r13;
            r1 = r3;
          }
        }
        r4[6] = r20;
        r19 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r19 = void 0;
          r1 = r3;
          if (!(r3)) {
            r19 = r13;
            r1 = r3;
          }
        }
        r4[7] = r19;
        r18 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r18 = void 0;
          r1 = r3;
          if (!(r3)) {
            r18 = r13;
            r1 = r3;
          }
        }
        r4[8] = r18;
        r17 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r17 = void 0;
          r1 = r3;
          if (!(r3)) {
            r17 = r13;
            r1 = r3;
          }
        }
        r4[9] = r17;
        r16 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r16 = void 0;
          r1 = r3;
          if (!(r3)) {
            r16 = r13;
            r1 = r3;
          }
        }
        r4[10] = r16;
        r15 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r14 = r12;
          r3 = r14 === r2;
          r15 = void 0;
          r1 = r3;
          if (!(r3)) {
            r15 = r13;
            r1 = r3;
          }
        }
        r4[11] = r15;
        r14 = void 0;
        if (!(r1)) {
          r13 = r27;
          step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
          r28 = r12;
          r3 = r28 === r2;
          r14 = void 0;
          r1 = r3;
          if (!(r3)) {
            r14 = r13;
            r1 = r3;
          }
        }
        r4[12] = r14;
        r13 = void 0;
        if (!(r1)) {
          step = H.next(r12); if (step) { r27 = step.value; } else { r12 = r27 = void 0; };
          r28 = r12;
          r3 = r28 === r2;
          r13 = void 0;
          r1 = r3;
          if (!(r3)) {
            r13 = r27;
            r1 = r3;
          }
        }
        r4[13] = r13;
        if (!(r1)) {
          H.close(r12, false);
        }
        r4 = make36182(r4);
        r12 = [];
        r12[0] = r26;
        r12[1] = r25;
        r12[2] = r24;
        r12[3] = r23;
        r12[4] = r22;
        r12[5] = r21;
        r12[6] = r20;
        r12[7] = r19;
        r12[8] = r18;
        r12[9] = r17;
        r12[10] = r16;
        r12[11] = r15;
        r12[12] = r14;
        r12[13] = r13;
        r4.__closure = r12;
        r0 = 16818423021520.0;
        r4.__workletHash = r0;
        r4.__initData = r11;
        return r4;
      }
      r11 = r9[20];
      r4 = [];
      r4[0] = r11;
      r11 = r9[19];
      r4[1] = r11;
      r4[2] = r10;
      r10 = r9[8];
      r4[3] = r10;
      r9 = r9[16];
      r4[4] = r9;
      r4[5] = r8;
      r4[6] = r7;
      r4[7] = r6;
      r4[8] = r5;
      r15 = r4;
      r6 = H.begin(r15);
      r4 = r15;
      step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
      r5 = r6;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r4;
      }
      r14 = void 0;
      if (!(r1)) {
        r4 = r15;
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r7 = r6;
        r3 = r7 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r4;
          r1 = r3;
        }
      }
      r4 = H.scope(null);
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r7;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r4[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r7;
          r1 = r3;
        }
      }
      r4[3] = r11;
      r10 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r7;
          r1 = r3;
        }
      }
      r4[4] = r10;
      r9 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r7;
          r1 = r3;
        }
      }
      r4[5] = r9;
      r8 = void 0;
      if (!(r1)) {
        r7 = r15;
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r4[6] = r8;
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r15 = step.value; } else { r6 = r15 = void 0; };
        r16 = r6;
        r3 = r16 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r15;
          r1 = r3;
        }
      }
      r4[7] = r7;
      if (!(r1)) {
        H.close(r6, false);
      }
      r4 = make36181(r4);
      r6 = [];
      r6[0] = r14;
      r6[1] = r13;
      r6[2] = r12;
      r6[3] = r11;
      r6[4] = r10;
      r6[5] = r9;
      r6[6] = r8;
      r6[7] = r7;
      r4.__closure = r6;
      r0 = 12014001514992.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F20785 · changedClipKeysOf
  function make20785(env) {
    return H.capture(function changedClipKeysOf(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value(arg1);
      const get_map = value2.map;
      const value3 = make30964(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_filter = value4.filter;
      const value5 = make30965(env);
      return Reflect.apply(get_filter, value4, [value5]);
    }, env);
  }

  // F30956
  function make30956(env) {
    return H.capture(function fn30956(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = arg1;
      r4 = r2[0];
      r7 = r4[r3];
      r2 = r2[1];
      r8 = r2[r3];
      r2 = env.p;
      r4 = H.scope(r2);
      r1 = void 0;
      r4[0] = r1;
      r4[1] = r1;
      r2 = true;
      if (!(r7 === r8)) {
        r2 = false;
        if (!(!(typeof r7 === "object"))) {
          r2 = false;
          if (!(!(typeof r8 === "object"))) {
            r1 = null;
            r2 = false;
            if (!(r7 === r1)) {
              r2 = false;
              if (!(r8 === r1)) {
                r4[0] = r7;
                r4[1] = r8;
                r3 = globalThis;
                r6 = H.globalValue("Object");
                r5 = r6.keys;
                r6 = Reflect.apply(r5, r6, [r7]);
                r5 = r6.length;
                r7 = H.globalValue("Object");
                r3 = r7.keys;
                r3 = Reflect.apply(r3, r7, [r8]);
                r3 = r3.length;
                r3 = r5 === r3;
                if (r3) {
                  r5 = r6.every;
                  r4 = make30956(r4);
                  r3 = Reflect.apply(r5, r6, [r4]);
                }
                r2 = r3;
              }
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F30957
  function make30957(env) {
    return H.capture(function fn30957(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[arg2];
      return value(value2, arg1, value4);
    }, env);
  }

  // F30958
  function make30958(env) {
    return H.capture(function fn30958(arg1) {
      "use strict";
      const value = env[0];
      const get_endsWith = value.endsWith;
      return Reflect.apply(get_endsWith, value, [arg1]);
    }, env);
  }

  // F30959
  function make30959(env) {
    return H.capture(function fn30959(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r17 = env.p;
            r7 = env;
            r9 = r7[0];
            r10 = H.scope(r17);
            r10[0] = r9;
            if (typeof r8 === "function") { block = 318; continue; }
            r16 = globalThis;
            r11 = H.globalValue("Array");
            r7 = r11.isArray;
            r7 = Reflect.apply(r7, r11, [r8]);
            if (r7) { block = 301; continue; }
            r7 = r8;
            if (!(typeof r8 === "object")) { block = 329; continue; }
            r6 = null;
            r7 = r8;
            if (r7 === r6) { block = 329; continue; }
            r15 = "onFrame";
            r4 = r15 in r8;
            if (r4) { block = 292; continue; }
            r14 = {};
            r12 = r8;
            r4 = void 0;
            r7 = r14;
            r13 = H.keys(r12); r2 = 0; r3 = r13 && r13.length;
            if (r13 === void 0) { block = 329; continue; }
          case 114:
            r7 = r14;
            r11 = r13[r2++];
            if (r11 === void 0) { block = 329; continue; }
            r19 = r11;
            r20 = r8[r19];
            r21 = H.scope(r17);
            r21[0] = r9;
            if (typeof r20 === "function") { block = 274; continue; }
            r22 = H.globalValue("Array");
            r18 = r22.isArray;
            r18 = Reflect.apply(r18, r22, [r20]);
            if (r18) { block = 257; continue; }
            r18 = r20;
            if (!(typeof r20 === "object")) { block = 283; continue; }
            r18 = r20;
            if (r18 === r6) { block = 283; continue; }
            r5 = r15 in r20;
            if (r5) { block = 250; continue; }
            r25 = {};
            r23 = r20;
            r18 = r25;
            r24 = H.keys(r23); r0 = 0; r1 = r24 && r24.length;
            if (r24 === void 0) { block = 283; continue; }
          case 215:
            r18 = r25;
            r22 = r24[r0++];
            if (r22 === void 0) { block = 283; continue; }
            r27 = r22;
            r28 = r17[0];
            r26 = r20[r27];
            r26 = Reflect.apply(r28, r4, [r26, r9]);
            r25[r27] = r26;
            block = 215; continue;
          case 250:
            r18 = Reflect.apply(r9, r4, [r20]);
            block = 283; continue;
          case 257:
            r22 = r20.map;
            r21 = make30959(r21);
            r18 = Reflect.apply(r22, r20, [r21]);
            block = 283; continue;
          case 274:
            r20 = Reflect.apply(r20, r4, []);
            r18 = Reflect.apply(r9, r4, [r20]);
          case 283:
            r14[r19] = r18;
            block = 114; continue;
          case 292:
            r4 = void 0;
            r7 = Reflect.apply(r9, r4, [r8]);
            block = 329; continue;
          case 301:
            r11 = r8.map;
            r10 = make30959(r10);
            r7 = Reflect.apply(r11, r8, [r10]);
            block = 329; continue;
          case 318:
            r4 = void 0;
            r8 = Reflect.apply(r8, r4, []);
            r7 = Reflect.apply(r9, r4, [r8]);
          case 329:
            return r7;
        }
      }
    }, env);
  }

  // F30960 · styleAt
  function make30960(env) {
    return H.capture(function styleAt(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r1 = r2[2];
      r4 = r1.timestamp;
      if (!(r4 === r3)) {
        r4 = arg2;
        r1.timestamp = r3;
        r3 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2, r4]);
        r1.style = r2;
      }
      r1 = r1.style;
      return r1;
    }, env);
  }

  // F30961 · pnpm_SharedTransitionTs15
  function make30961(env) {
    return H.capture(function pnpm_SharedTransitionTs15(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = arg1;
      r6 = r2.targetOpacity;
      r2 = {initialValues: null, animations: null};
      r3 = {opacity: 0};
      r2.initialValues = r3;
      r5 = r4[0];
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = 1;
      }
      r3 = {opacity: null};
      r4 = r4[1];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r6, r4]);
      r3.opacity = r4;
      r2.animations = r3;
      return r2;
    }, env);
  }

  // F30962 · pnpm_SharedTransitionTs23
  function make30962(env) {
    return H.capture(function pnpm_SharedTransitionTs23(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r3 = arg1;
      r7 = arg2;
      r2 = r1[0];
      r0 = void 0;
      r5 = Reflect.apply(r2, r0, [r3, r7]);
      r2 = r1[1];
      r4 = Reflect.apply(r2, r0, [r3]);
      r3 = r5;
      if (r4) {
        r2 = r5.contentOpacity;
        r3 = r5;
        if (!(!(r2 === r0))) {
          r2 = {};
          r10 = r2;
          r9 = r5;
          r5 = H.spread(r10, r9);
          r6 = r1[2];
          r5 = r4.current;
          r4 = r4.target;
          r4 = Reflect.apply(r6, r0, [r7, r5, r4]);
          H.own(r2, "contentOpacity", r4);
          r3 = r2;
        }
      }
      r2 = r1[3];
      r1 = r1[4];
      r1 = Reflect.apply(r1, r0, [r3]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F30963 · pnpm_SharedTransitionTs24
  function make30963(env) {
    return H.capture(function pnpm_SharedTransitionTs24(arg1, arg2) {
      "use strict";
      const value = env[0];
      const value2 = value(arg1, arg2);
      const value3 = env[1];
      value3(value2);
      return value2;
    }, env);
  }

  // F30964
  function make30964(env) {
    return H.capture(function fn30964(arg1) {
      "use strict";
      return arg1.key;
    }, env);
  }

  // F30965
  function make30965(env) {
    return H.capture(function fn30965(arg1) {
      "use strict";
      const value = env[1];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F36178
  function make36178(env) {
    return H.capture(function fn36178(arg1) {
      "use strict";
      const get_key = arg1.key;
      const value = env[0];
      return get_key === value;
    }, env);
  }

  // F36179 · pnpm_SharedTransitionTs13
  function make36179(env) {
    return H.capture(function pnpm_SharedTransitionTs13() {
      "use strict";
      const scope = H.scope(env);
      const value = env[0];
      const value2 = value();
      scope[0] = value2;
      const value3 = {isHigherOrder: true, onStart: null, onFrame: null, current: null};
      value3.onStart = make38160(scope);
      value3.onFrame = make38161(scope);
      const value4 = env[1];
      const value5 = env[2];
      const value6 = value4[value5];
      value3.current = value6;
      return value3;
    }, env);
  }

  // F36180 · pnpm_SharedTransitionTs16
  function make36180(env) {
    return H.capture(function pnpm_SharedTransitionTs16(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = env[2];
      const value4 = {};
      const value5 = env[3];
      H.spread(value4, value5);
      H.own(value4, "overshootClamping", true);
      const value6 = value3(arg1, value4);
      return value(value2, value6);
    }, env);
  }

  // F36181 · pnpm_SharedTransitionTs18
  function make36181(env) {
    return H.capture(function pnpm_SharedTransitionTs18(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = env;
      r9 = arg1;
      r6 = r5[0];
      r4 = [];
      r4[0] = r6;
      r6 = r5[1];
      r4[1] = r6;
      r4[2] = r9;
      r6 = r5[2];
      r4[3] = r6;
      r12 = r4;
      r11 = H.begin(r12);
      r4 = r12;
      step = H.next(r11); if (step) { r4 = step.value; } else { r11 = r4 = void 0; };
      r6 = r11;
      r2 = void 0;
      r1 = r6 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r4;
      }
      r7 = void 0;
      if (!(r1)) {
        r4 = r12;
        step = H.next(r11); if (step) { r4 = step.value; } else { r11 = r4 = void 0; };
        r6 = r11;
        r3 = r6 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r4;
          r1 = r3;
        }
      }
      r8 = H.scope(null);
      r8[0] = r7;
      r4 = void 0;
      if (!(r1)) {
        r6 = r12;
        step = H.next(r11); if (step) { r6 = step.value; } else { r11 = r6 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r4 = void 0;
        r1 = r3;
        if (!(r3)) {
          r4 = r6;
          r1 = r3;
        }
      }
      r8[1] = r4;
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r12;
          r1 = r3;
        }
      }
      r8[2] = r6;
      if (!(r1)) {
        H.close(r11, false);
      }
      r8 = make38836(r8);
      r11 = [];
      r11[0] = r7;
      r11[1] = r4;
      r11[2] = r6;
      r8.__closure = r11;
      r0 = 17034455654973.0;
      r8.__workletHash = r0;
      r8.__initData = r10;
      r0 = 0;
      r10 = Reflect.apply(r7, r2, [r4, r0]);
      r4 = r4.currentClipOriginX;
      r7 = r10;
      if (!(r4 === r2)) {
        r4 = {};
        r17 = r4;
        r16 = r10;
        r10 = H.spread(r17, r16);
        H.own(r4, r6, r0, true);
        r7 = r4;
      }
      r4 = {initialValues: null, animations: null};
      r4.initialValues = r7;
      r6 = r5[3];
      r14 = make38162(r5);
      r18 = void 0;
      r17 = r9;
      r16 = r7;
      r15 = r8;
      r5 = Reflect.apply(r6, r18, [r17, r16, r15, r14]);
      r4.animations = r5;
      return r4;
    }, env);
  }

  // F36182 · pnpm_SharedTransitionTs20
  function make36182(env) {
    return H.capture(function pnpm_SharedTransitionTs20(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      r12 = env;
      r5 = H.scope(env);
      r17 = arg1;
      r7 = r12[0];
      r6 = r12[1];
      r2 = void 0;
      r6 = Reflect.apply(r6, r2, [r17]);
      r8 = Reflect.apply(r7, r2, [r6]);
      r7 = r12[2];
      r6 = make38163(r12);
      r6 = Reflect.apply(r7, r2, [r8, r6]);
      r5[0] = r6;
      r7 = r12[5];
      r7 = Reflect.apply(r7, r2, [r17]);
      if (r7) {
        r9 = r8.contentOpacity;
        if (!(!(r9 === r2))) {
          r9 = r12[6];
          r7 = r7.target;
          r7 = Reflect.apply(r9, r2, [r7]);
          r6.contentOpacity = r7;
        }
      }
      r7 = r12[7];
      r7 = Reflect.apply(r7, r2, [r17, r8]);
      r8 = r17.currentClipOriginX;
      if (!(r8 === r2)) {
        r8 = r12[8];
        r9 = Reflect.apply(r8, r2, [r17]);
        r8 = r9.some;
        r5 = make38164(r5);
        r8 = Reflect.apply(r8, r9, [r5]);
        r5 = globalThis;
        r11 = H.globalValue("Object");
        r10 = r11.assign;
        r16 = {};
        if (!(r8)) {
          r5 = r12[10];
          r0 = 1;
          H.own(r16, r5, r0, true);
          r9 = r16;
        } else {
          r15 = r12[9];
          r13 = r12[10];
          r0 = 0;
          H.own(r16, r13, r0, true);
          r14 = r12[11];
          r18 = [];
          r18[0] = r14;
          r18[1] = r13;
          r14 = H.scope(null);
          r14[0] = r2;
          r21 = r18;
          r19 = H.begin(r21);
          r18 = r21;
          step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
          r18 = r19;
          r3 = r18 === r2;
          r18 = void 0;
          if (!(r3)) {
            r18 = r20;
          }
          r20 = void 0;
          if (!(r3)) {
            step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
            r22 = r19;
            r4 = r22 === r2;
            r20 = void 0;
            r3 = r4;
            if (!(r4)) {
              r20 = r21;
              r3 = r4;
            }
          }
          r14[0] = r20;
          if (!(r3)) {
            H.close(r19, false);
          }
          r14 = make38837(r14);
          r19 = [];
          r19[0] = r20;
          r14.__closure = r19;
          r0 = 10409158840050.0;
          r14.__workletHash = r0;
          r14.__initData = r18;
          r23 = make38165(r12);
          r27 = void 0;
          r26 = r17;
          r25 = r16;
          r24 = r14;
          r9 = Reflect.apply(r15, r27, [r26, r25, r24, r23]);
          r5 = r13;
        }
        r9 = Reflect.apply(r10, r11, [r6, r9]);
        r0 = 1;
        if (r8) {
          r0 = 0;
        }
        r7[r5] = r0;
      }
      r5 = {initialValues: null, animations: null};
      r5.initialValues = r7;
      r5.animations = r6;
      return r5;
    }, env);
  }

  // F36183 · pnpm_SharedTransitionTs22
  function make36183(env) {
    return H.capture(function pnpm_SharedTransitionTs22(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = H.scope(env);
              r11 = arg1;
              r5 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = make38166(r1);
              r1[0] = r8;
              r0 = r3[6];
              r6 = Reflect.apply(r0, r5, [r11]);
              r2 = r6.filter;
              r0 = make38167(r3);
              r4 = Reflect.apply(r2, r6, [r0]);
              r2 = r6.some;
              r0 = make38168(r3);
              r0 = Reflect.apply(r2, r6, [r0]);
              r1[1] = r0;
              if (r0) { block = 85; continue; }
              r2 = r3[1];
              r0 = 0;
              r2 = r2 > r0;
              r0 = void 0;
              if (!r2) { block = 90; continue; }
            case 85:
              handler = -1;
              r0 = make38169(r1);
            case 90:
              handler = -1;
              if (r0) { block = 105; continue; }
              r1 = {sharedTransitionGeometryProgress: 1};
              block = 155; continue;
            case 105:
              handler = -1;
              r7 = r3[7];
              r2 = r3[8];
              r12 = [];
              r12[0] = r2;
              r6 = 0;
              r2 = make38170(r5);
              r15 = Reflect.apply(r2, r6, [r12]);
              r16 = {sharedTransitionGeometryProgress: 0};
              r18 = void 0;
              r17 = r11;
              r14 = r0;
              r1 = Reflect.apply(r7, r18, [r17, r16, r15, r14]);
            case 155:
              handler = -1;
              r7 = r4;
              r6 = H.begin(r7);
              r2 = "contentOpacity";
            case 165:
              handler = -1;
              r11 = r7;
              step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
              r11 = r6;
              if (r11 === r5) { block = 241; continue; }
              handler = 234;
              r11 = r12.key;
              r10 = r11;
              r9 = r12.target;
              if (r11 === r2) { block = 213; continue; }
              r12 = r10;
              r11 = r9;
              r11 = Reflect.apply(r8, r5, [r11]);
              r1[r12] = r11;
              block = 165; continue;
            case 213:
              handler = 234;
              r12 = r10;
              r13 = r3[9];
              r11 = r9;
              r11 = Reflect.apply(r13, r5, [r11]);
              r1[r12] = r11;
              block = 165; continue;
            case 234:
              handler = -1;
              r2 = caught;
              H.close(r6, true);
              throw r2;
            case 241:
              handler = -1;
              r2 = {};
              r3 = r3[10];
              r16 = Reflect.apply(r3, r5, [r4]);
              r17 = r2;
              r3 = H.spread(r17, r16);
              r3 = 1;
              if (!r0) { block = 267; continue; }
              r3 = 0;
            case 267:
              handler = -1;
              r0 = {initialValues: null, animations: null};
              H.own(r2, "sharedTransitionGeometryProgress", r3);
              r0.initialValues = r2;
              r0.animations = r1;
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

  // F38160 · onStart
  function make38160(env) {
    return H.capture(function onStart(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const get_onStart = value.onStart;
      Reflect.apply(get_onStart, value, [value, 0, arg3, void 0]);
      const get_p = env.p;
      const value2 = get_p[1];
      const value3 = get_p[2];
      const value4 = value2[value3];
      arg1.current = value4;
      return void 0;
    }, env);
  }

  // F38161 · onFrame
  function make38161(env) {
    return H.capture(function onFrame(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_onFrame = value.onFrame;
      const value2 = Reflect.apply(get_onFrame, value, [value, arg2]);
      const get_p = env.p;
      const value3 = get_p[3];
      const get_current = value.current;
      const value4 = value3(arg2, get_current);
      const value5 = get_p[2];
      const value6 = value4[value5];
      arg1.current = value6;
      return value2;
    }, env);
  }

  // F38162
  function make38162(env) {
    return H.capture(function fn38162() {
      "use strict";
      const value = env[4];
      const value2 = env[5];
      const value3 = env[6];
      const value4 = env[7];
      const value5 = value3(1, value4);
      return value(value2, value5);
    }, env);
  }

  // F38163
  function make38163(env) {
    return H.capture(function fn38163(arg1) {
      "use strict";
      const value = env[3];
      const value2 = env[4];
      return value(value2, arg1);
    }, env);
  }

  // F38164
  function make38164(env) {
    return H.capture(function fn38164(arg1) {
      "use strict";
      const value = env[0];
      const value2 = value[arg1];
      return value2 === void 0;
    }, env);
  }

  // F38165
  function make38165(env) {
    return H.capture(function fn38165() {
      "use strict";
      const value = env[3];
      const value2 = env[4];
      const value3 = env[12];
      const value4 = env[13];
      const value5 = value3(1, value4);
      return value(value2, value5);
    }, env);
  }

  // F38166 · animateValue
  function make38166(env) {
    return H.capture(function animateValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = globalThis;
            r6 = H.globalValue("Array");
            r4 = r6.isArray;
            r4 = Reflect.apply(r4, r6, [r5]);
            if (r4) { block = 124; continue; }
            if (!(typeof r5 === "object")) { block = 41; continue; }
            r2 = null;
            if (!(r5 === r2)) { block = 76; continue; }
          case 41:
            r4 = env.p;
            r7 = r4[0];
            r6 = r4[1];
            r8 = r4[2];
            r4 = r4[3];
            r2 = void 0;
            r4 = Reflect.apply(r8, r2, [r5, r4]);
            r4 = Reflect.apply(r7, r2, [r6, r4]);
            return r4;
          case 76:
            r4 = {};
            r7 = r5;
            r2 = void 0;
            r8 = H.keys(r7); r0 = 0; r1 = r8 && r8.length;
            if (r8 === void 0) { block = 122; continue; }
          case 91:
            r6 = r8[r0++];
            if (r6 === void 0) { block = 122; continue; }
            r10 = r6;
            r11 = r3[0];
            r9 = r5[r10];
            r9 = Reflect.apply(r11, r2, [r9]);
            r4[r10] = r9;
            block = 91; continue;
          case 122:
            return r4;
          case 124:
            r4 = r5.map;
            r3 = r3[0];
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F38167
  function make38167(env) {
    return H.capture(function fn38167(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = arg1;
      r3 = r1.key;
      r4 = r2[4];
      r1 = r4.includes;
      r1 = Reflect.apply(r1, r4, [r3]);
      if (!(r1)) {
        r4 = r2[5];
        r2 = r4.includes;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      if (!(r1)) {
        r2 = "opacity";
        r1 = r3 === r2;
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F38168
  function make38168(env) {
    return H.capture(function fn38168(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = arg1;
      r3 = r1.key;
      r4 = r2[4];
      r1 = r4.includes;
      r1 = Reflect.apply(r1, r4, [r3]);
      if (!(r1)) {
        r4 = r2[5];
        r2 = r4.includes;
        r1 = Reflect.apply(r2, r4, [r3]);
      }
      if (!(r1)) {
        r2 = "opacity";
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F38169
  function make38169(env) {
    return H.capture(function fn38169() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env.p;
      r4 = r6[0];
      r3 = r6[1];
      r5 = r6[2];
      r2 = env;
      r2 = r2[1];
      r6 = r6[3];
      if (!(r2)) {
        r2 = {};
        r9 = r2;
        r8 = r6;
        r7 = H.spread(r9, r8);
        r1 = true;
        H.own(r2, "overshootClamping", r1);
      } else {
        r2 = r6;
      }
      r0 = 1;
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r0, r2]);
      r2 = Reflect.apply(r4, r1, [r3, r2]);
      return r2;
    }, env);
  }

  // F38170 · pnpm_SharedTransitionTs21Factory
  function make38170(env) {
    return H.capture(function pnpm_SharedTransitionTs21Factory(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, step;
      r4 = arg1;
      r3 = H.begin(r4);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r4 = r3;
      r1 = void 0;
      r2 = r4 === r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make38838(r1);
      r0 = 6395201146202.0;
      r3.__workletHash = r0;
      r3.__initData = r4;
      return r3;
    }, env);
  }

  // F38836 · pnpm_SharedTransitionTs17
  function make38836(env) {
    return H.capture(function pnpm_SharedTransitionTs17(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg2;
      r2 = r3[0];
      r1 = r3[1];
      r0 = void 0;
      r5 = Reflect.apply(r2, r0, [r1, r4]);
      r2 = r1.currentClipOriginX;
      r1 = r5;
      if (!(r2 === r0)) {
        r2 = {};
        r7 = r2;
        r6 = r5;
        r5 = H.spread(r7, r6);
        r3 = r3[2];
        H.own(r2, r3, r4, true);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F38837 · pnpm_SharedTransitionTs19
  function make38837(env) {
    return H.capture(function pnpm_SharedTransitionTs19(arg1, arg2) {
      "use strict";
      const value = {};
      const value2 = env[0];
      H.own(value, value2, arg2, true);
      return value;
    }, env);
  }

  // F38838 · pnpm_SharedTransitionTs21
  function make38838(env) {
    return H.capture(function pnpm_SharedTransitionTs21(arg1, arg2) {
      "use strict";
      const value = {sharedTransitionGeometryProgress: null};
      value.sharedTransitionGeometryProgress = arg2;
      return value;
    }, env);
  }

  return make773(void 0);
};

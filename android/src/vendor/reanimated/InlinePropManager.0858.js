// Metro 858 · InlinePropManager
module.exports = function(H) {
  // F859
  function make859(env) {
    return H.capture(function module858(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r6 = H.scope(env);
      r8 = metroRequire;
      r6[0] = r8;
      r5 = exports;
      r4 = dependencies;
      r6[1] = r4;
      r7 = make7303(r6);
      r6[2] = r7;
      r2 = void 0;
      r7 = make7304(r2);
      r6[3] = r7;
      r7 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r7 = {value: true};
      r7 = Reflect.apply(r10, r11, [r5, r9, r7]);
      r5.InlinePropManager = r2;
      r7 = make7306(r6);
      r5.getInlineStyle = r7;
      r7 = make7305(r6);
      r5.hasInlineStyles = r7;
      r7 = [];
      r9 = {code: "(function getInlinePropsUpdate_Pnpm_InlinePropManagerTs1(styleValue){const getInlinePropsUpdate_Pnpm_InlinePropManagerTs1=this._recur;let[isSharedValue]=this.__closure;if(isSharedValue(styleValue)){return styleValue.value;}if(Array.isArray(styleValue)){return styleValue.map(getInlinePropsUpdate_Pnpm_InlinePropManagerTs1);}if(styleValue&&typeof styleValue==='object'){const update={};for(const[key,value]of Object.entries(styleValue)){update[key]=getInlinePropsUpdate_Pnpm_InlinePropManagerTs1(value);}return update;}return styleValue;})"};
      r7[0] = r9;
      r4 = r4[0];
      r4 = Reflect.apply(r8, r2, [r4]);
      r4 = r4.isSharedValue;
      r7[1] = r4;
      r8 = H.scope(env);
      r8[0] = r2;
      r10 = r7;
      r4 = H.begin(r10);
      r7 = r10;
      step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
      r7 = r4;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
        r11 = r4;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r8[0] = r9;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20891(r8);
      r8[1] = r4;
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 10013339811272.0;
      r4.__workletHash = r0;
      r4.__initData = r7;
      r6[4] = r4;
      r4 = {code: "(function pnpm_InlinePropManagerTs2(){let[hasInlineStyleProps,updateProps,shareableViewDescriptors,getInlinePropsUpdate,inlineStyleProps,hasInlineTopLevelProps,inlineTopLevelProps,isText,normalizeTextProp]=this.__closure;if(hasInlineStyleProps){updateProps(shareableViewDescriptors,getInlinePropsUpdate(inlineStyleProps));}if(hasInlineTopLevelProps){const update=getInlinePropsUpdate(inlineTopLevelProps);if(isText&&'children'in update){update.children=normalizeTextProp(update.children);}updateProps(shareableViewDescriptors,update,true);}})"};
      r6[5] = r4;
      r4 = make7307(r2); r7 = r4.prototype;
      r8 = r7;
      r9 = "attachInlineProps";
      r7 = make7308(r6);
      H.own(r8, r9, r7, false);
      r7 = "detachInlineProps";
      r6 = make7309(r6);
      H.own(r8, r7, r6, false);
      r5.InlinePropManager = r4;
      return r2;
    }, env);
  }

  // F7303 · isInlineStyleTransform
  function make7303(env) {
    return H.capture(function isInlineStyleTransform(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = globalThis;
      r2 = H.globalValue("Array");
      r1 = r2.isArray;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r0 = false;
        return r0;
      }
      r1 = env;
      r2 = r3.some;
      r1 = make20888(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F7304 · inlinePropsHasChanged
  function make7304(env) {
    return H.capture(function inlinePropsHasChanged(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = arg2;
              r0 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, [r4]);
              r2 = r1.length;
              r5 = H.globalValue("Object");
              r1 = r5.keys;
              r1 = Reflect.apply(r1, r5, [r3]);
              r1 = r1.length;
              if (!(r2 === r1)) { block = 127; continue; }
              r1 = H.globalValue("Object");
              r0 = r1.keys;
              r0 = Reflect.apply(r0, r1, [r4]);
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 78:
              handler = -1;
              r5 = r2;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r6 = r1;
              if (r6 === r0) { block = 123; continue; }
              handler = 116;
              r6 = r4[r5];
              r5 = r3[r5];
              if (!(r6 === r5)) { block = 106; continue; }
              block = 78; continue;
            case 106:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = true;
              return r0;
            case 116:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 123:
              handler = -1;
              r0 = false;
              return r0;
            case 127:
              handler = -1;
              r0 = true;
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

  // F7305 · hasInlineStyles
  function make7305(env) {
    return H.capture(function hasInlineStyles(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r4 = arg1;
      r1[0] = r4;
      if (!(r4)) {
        r0 = false;
        return r0;
      }
      r2 = globalThis;
      r3 = H.globalValue("Object");
      r2 = r3.keys;
      r3 = Reflect.apply(r2, r3, [r4]);
      r2 = r3.some;
      r1 = make20890(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F7306 · getInlineStyle
  function make7306(env) {
    return H.capture(function getInlineStyle(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = arg1;
              r1 = void 0;
              r9 = void 0;
              r8 = void 0;
              r3 = arg2;
              if (r3) { block = 220; continue; }
              r3 = {};
              r4 = globalThis;
              r5 = H.globalValue("Object");
              r4 = r5.entries;
              r4 = Reflect.apply(r4, r5, [r2]);
              r7 = r4;
              r5 = H.begin(r7);
              r6 = 0;
              r4 = "transform";
            case 53:
              handler = -1;
              r10 = r7;
              step = H.next(r5); if (step) { r11 = step.value; } else { r5 = r11 = void 0; };
              r10 = r5;
              if (r10 === r1) { block = 218; continue; }
              handler = 211;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r1;
              r12 = void 0;
              if (r11) { block = 98; continue; }
              r12 = r14;
            case 98:
              handler = 211;
              r9 = r12;
              r12 = void 0;
              if (r11) { block = 131; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r1;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 131; continue; }
              r12 = r14;
              r11 = r13;
            case 131:
              handler = 211;
              r8 = r12;
              if (r11) { block = 140; continue; }
              H.close(r10, false);
            case 140:
              handler = 211;
              r11 = r0[0];
              r10 = r0[1];
              r10 = r10[0];
              r10 = Reflect.apply(r11, r1, [r10]);
              r11 = r10.isSharedValue;
              r10 = r8;
              r10 = Reflect.apply(r11, r1, [r10]);
              if (r10) { block = 206; continue; }
              r10 = r9;
              if (!(r10 === r4)) { block = 196; continue; }
              r11 = r0[2];
              r10 = r8;
              r10 = Reflect.apply(r11, r6, [r10]);
              if (r10) { block = 206; continue; }
            case 196:
              handler = 211;
              r11 = r9;
              r10 = r8;
              r3[r11] = r10;
            case 206:
              handler = 211;
              block = 53; continue;
            case 211:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 218:
              handler = -1;
              return r3;
            case 220:
              handler = -1;
              r0 = r0[4];
              r0 = Reflect.apply(r0, r1, [r2]);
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

  // F7307 · InlinePropManager
  function make7307(env) {
    return H.capture(function InlinePropManager() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({_inlinePropsViewDescriptors: null, _inlinePropsMapperId: null, _inlineStyleProps: null, _inlineTopLevelProps: null}, get_prototype);
      const value2 = {};
      value._inlineStyleProps = value2;
      const value3 = {};
      value._inlineTopLevelProps = value3;
      return value;
    }, env);
  }

  // F7308 · attachInlineProps
  function make7308(env) {
    return H.capture(function attachInlineProps(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r7 = arg1;
            r16 = r7.props;
            r15 = H.scope(env);
            r12 = {};
            r15[0] = r12;
            r11 = {};
            r13 = r16;
            r3 = void 0;
            r6 = null;
            r8 = "style";
            r14 = H.keys(r13); r1 = 0; r0 = r14 && r14.length;
            if (r14 === void 0) { block = 156; continue; }
          case 41:
            r9 = r14[r1++];
            if (r9 === void 0) { block = 156; continue; }
            r18 = r9;
            r17 = r16[r18];
            if (r18 === r8) { block = 98; continue; }
            r20 = r10[0];
            r19 = r10[1];
            r19 = r19[0];
            r19 = Reflect.apply(r20, r3, [r19]);
            r19 = r19.isSharedValue;
            r19 = Reflect.apply(r19, r3, [r17]);
            if (!r19) { block = 41; continue; }
            r11[r18] = r17;
            block = 41; continue;
          case 98:
            r18 = r10[0];
            r17 = r10[1];
            r17 = r17[1];
            r17 = Reflect.apply(r18, r3, [r17]);
            r18 = r17.flattenArray;
            r17 = r16.style;
            if (!(r17 == r6)) { block = 134; continue; }
            r17 = [];
          case 134:
            r19 = Reflect.apply(r18, r3, [r17]);
            r18 = r19.forEach;
            r17 = make20889(r15);
            r17 = Reflect.apply(r18, r19, [r17]);
            block = 41; continue;
          case 156:
            r8 = this;
            r13 = r10[3];
            r9 = r8._inlineStyleProps;
            r0 = 0;
            r5 = Reflect.apply(r13, r0, [r12, r9]);
            if (r5) { block = 192; continue; }
            r9 = r8._inlineTopLevelProps;
            r5 = Reflect.apply(r13, r0, [r11, r9]);
          case 192:
            if (!r5) { block = 1042; continue; }
            r9 = r8._inlinePropsViewDescriptors;
            if (r9) { block = 285; continue; }
            r9 = arg2;
            r14 = r10[0];
            r13 = r10[1];
            r13 = r13[2];
            r13 = Reflect.apply(r14, r3, [r13]);
            r13 = r13.makeViewDescriptorsSet;
            r13 = Reflect.apply(r13, r3, []);
            r8._inlinePropsViewDescriptors = r13;
            r16 = r9.viewTag;
            r15 = r9.shadowNodeWrapper;
            r14 = r8._inlinePropsViewDescriptors;
            r13 = r14.add;
            r9 = {tag: null, shadowNodeWrapper: null};
            r9.tag = r16;
            r9.shadowNodeWrapper = r15;
            r9 = Reflect.apply(r13, r14, [r9]);
          case 285:
            r9 = r8._inlinePropsViewDescriptors;
            r15 = r9.shareableViewDescriptors;
            r9 = globalThis;
            r14 = H.globalValue("Object");
            r13 = r14.keys;
            r13 = Reflect.apply(r13, r14, [r12]);
            r13 = r13.length;
            r4 = r13 > r0;
            r13 = H.globalValue("Object");
            r9 = r13.keys;
            r9 = Reflect.apply(r9, r13, [r11]);
            r9 = r9.length;
            r2 = r9 > r0;
            r5 = r4;
            if (r5) { block = 358; continue; }
            r5 = r2;
          case 358:
            r7 = r7.ChildComponent;
            r14 = r7.displayName;
            r7 = r10[5];
            r13 = [];
            r13[0] = r7;
            r13[1] = r4;
            r9 = r10[0];
            r7 = r10[1];
            r16 = r7[3];
            r16 = Reflect.apply(r9, r3, [r16]);
            r16 = r16.updateProps;
            r13[2] = r16;
            r13[3] = r15;
            r10 = r10[4];
            r13[4] = r10;
            r13[5] = r12;
            r13[6] = r2;
            r13[7] = r11;
            r10 = "Text";
            r2 = r14 === r10;
            r13[8] = r2;
            r10 = r7[1];
            r10 = Reflect.apply(r9, r3, [r10]);
            r10 = r10.normalizeTextProp;
            r13[9] = r10;
            r10 = H.scope(null);
            r10[0] = r3;
            r10[1] = r3;
            r10[2] = r3;
            r10[3] = r3;
            r10[4] = r3;
            r10[5] = r3;
            r10[6] = r3;
            r10[7] = r3;
            r10[8] = r3;
            r24 = r13;
            r14 = H.begin(r24);
            r13 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r13 = r14;
            r2 = r13 === r3;
            r13 = void 0;
            if (r2) { block = 538; continue; }
            r13 = r15;
          case 538:
            r23 = void 0;
            if (r2) { block = 571; continue; }
            r15 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r4 = r16 === r3;
            r23 = void 0;
            r2 = r4;
            if (r4) { block = 571; continue; }
            r23 = r15;
            r2 = r4;
          case 571:
            r10[0] = r23;
            r22 = void 0;
            if (r2) { block = 608; continue; }
            r15 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r4 = r16 === r3;
            r22 = void 0;
            r2 = r4;
            if (r4) { block = 608; continue; }
            r22 = r15;
            r2 = r4;
          case 608:
            r10[1] = r22;
            r21 = void 0;
            if (r2) { block = 645; continue; }
            r15 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r4 = r16 === r3;
            r21 = void 0;
            r2 = r4;
            if (r4) { block = 645; continue; }
            r21 = r15;
            r2 = r4;
          case 645:
            r10[2] = r21;
            r20 = void 0;
            if (r2) { block = 682; continue; }
            r15 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r4 = r16 === r3;
            r20 = void 0;
            r2 = r4;
            if (r4) { block = 682; continue; }
            r20 = r15;
            r2 = r4;
          case 682:
            r10[3] = r20;
            r19 = void 0;
            if (r2) { block = 719; continue; }
            r15 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r4 = r16 === r3;
            r19 = void 0;
            r2 = r4;
            if (r4) { block = 719; continue; }
            r19 = r15;
            r2 = r4;
          case 719:
            r10[4] = r19;
            r18 = void 0;
            if (r2) { block = 756; continue; }
            r15 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r4 = r16 === r3;
            r18 = void 0;
            r2 = r4;
            if (r4) { block = 756; continue; }
            r18 = r15;
            r2 = r4;
          case 756:
            r10[5] = r18;
            r17 = void 0;
            if (r2) { block = 793; continue; }
            r15 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r16 = r14;
            r4 = r16 === r3;
            r17 = void 0;
            r2 = r4;
            if (r4) { block = 793; continue; }
            r17 = r15;
            r2 = r4;
          case 793:
            r10[6] = r17;
            r16 = void 0;
            if (r2) { block = 830; continue; }
            r15 = r24;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r25 = r14;
            r4 = r25 === r3;
            r16 = void 0;
            r2 = r4;
            if (r4) { block = 830; continue; }
            r16 = r15;
            r2 = r4;
          case 830:
            r10[7] = r16;
            r15 = void 0;
            if (r2) { block = 864; continue; }
            step = H.next(r14); if (step) { r24 = step.value; } else { r14 = r24 = void 0; };
            r25 = r14;
            r4 = r25 === r3;
            r15 = void 0;
            r2 = r4;
            if (r4) { block = 864; continue; }
            r15 = r24;
            r2 = r4;
          case 864:
            r10[8] = r15;
            if (r2) { block = 874; continue; }
            H.close(r14, false);
          case 874:
            r10 = make30996(r10);
            r14 = [];
            r14[0] = r23;
            r14[1] = r22;
            r14[2] = r21;
            r14[3] = r20;
            r14[4] = r19;
            r14[5] = r18;
            r14[6] = r17;
            r14[7] = r16;
            r14[8] = r15;
            r10.__closure = r14;
            r0 = 12839347169519.0;
            r10.__workletHash = r0;
            r10.__initData = r13;
            r8._inlineStyleProps = r12;
            r8._inlineTopLevelProps = r11;
            r13 = r8._inlinePropsMapperId;
            if (!r13) { block = 994; continue; }
            r13 = r7[4];
            r13 = Reflect.apply(r9, r3, [r13]);
            r14 = r13.stopMapper;
            r13 = r8._inlinePropsMapperId;
            r13 = Reflect.apply(r14, r3, [r13]);
          case 994:
            r8._inlinePropsMapperId = r6;
            if (!r5) { block = 1042; continue; }
            r7 = r7[4];
            r7 = Reflect.apply(r9, r3, [r7]);
            r9 = r7.startMapper;
            r7 = [];
            r7[0] = r12;
            r7[1] = r11;
            r7 = Reflect.apply(r9, r3, [r10, r7]);
            r8._inlinePropsMapperId = r7;
          case 1042:
            return r3;
        }
      }
    }, env);
  }

  // F7309 · detachInlineProps
  function make7309(env) {
    return H.capture(function detachInlineProps() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = this;
      r1 = r2._inlinePropsMapperId;
      if (r1) {
        r1 = env;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[4];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r3 = r1.stopMapper;
        r1 = r2._inlinePropsMapperId;
        r1 = Reflect.apply(r3, r0, [r1]);
        r0 = null;
        r2._inlinePropsMapperId = r0;
      }
      r0 = null;
      r2._inlinePropsViewDescriptors = r0;
      r1 = {};
      r2._inlineStyleProps = r1;
      r1 = {};
      r2._inlineTopLevelProps = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20888
  function make20888(env) {
    return H.capture(function fn20888(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = H.scope(env);
      r1[0] = r4;
      r0 = false;
      if (r4) {
        r2 = globalThis;
        r3 = H.globalValue("Object");
        r2 = r3.keys;
        r3 = Reflect.apply(r2, r3, [r4]);
        r2 = r3.some;
        r1 = make20890(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F20889
  function make20889(env) {
    return H.capture(function fn20889(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r3 = arg1;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              if (r3) { block = 17; continue; }
              return r0;
            case 17:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.entries;
              r1 = Reflect.apply(r1, r2, [r3]);
              r5 = r1;
              r2 = H.begin(r5);
              r4 = 0;
              r3 = "transform";
              r1 = env.p;
            case 50:
              handler = -1;
              r9 = r5;
              step = H.next(r2); if (step) { r10 = step.value; } else { r2 = r10 = void 0; };
              r9 = r2;
              if (r9 === r0) { block = 235; continue; }
              handler = 228;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r0;
              r11 = void 0;
              if (r10) { block = 95; continue; }
              r11 = r13;
            case 95:
              handler = 228;
              r7 = r11;
              r11 = void 0;
              if (r10) { block = 128; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r0;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 128; continue; }
              r11 = r13;
              r10 = r12;
            case 128:
              handler = 228;
              r6 = r11;
              if (r10) { block = 137; continue; }
              H.close(r9, false);
            case 137:
              handler = 228;
              r10 = r1[0];
              r9 = r1[1];
              r9 = r9[0];
              r9 = Reflect.apply(r10, r0, [r9]);
              r10 = r9.isSharedValue;
              r9 = r6;
              r9 = Reflect.apply(r10, r0, [r9]);
              if (r9) { block = 209; continue; }
              r9 = r7;
              if (!(r9 === r3)) { block = 223; continue; }
              r10 = r1[2];
              r9 = r6;
              r9 = Reflect.apply(r10, r4, [r9]);
              if (!r9) { block = 223; continue; }
              r11 = r8[0];
              r10 = r7;
              r9 = r6;
              r11[r10] = r9;
              block = 223; continue;
            case 209:
              handler = 228;
              r11 = r8[0];
              r10 = r7;
              r9 = r6;
              r11[r10] = r9;
            case 223:
              handler = 228;
              block = 50; continue;
            case 228:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 235:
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

  // F20890
  function make20890(env) {
    return H.capture(function fn20890(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = env;
      r1 = r1[0];
      r6 = r1[r3];
      r4 = env.p;
      r2 = r4[0];
      r1 = r4[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.isSharedValue;
      r1 = Reflect.apply(r1, r0, [r6]);
      if (!(r1)) {
        r2 = "transform";
        r2 = r3 === r2;
        if (r2) {
          r3 = globalThis;
          r5 = H.globalValue("Array");
          r3 = r5.isArray;
          r5 = Reflect.apply(r3, r5, [r6]);
          r3 = false;
          if (r5) {
            r5 = r6.some;
            r4 = make20888(r4);
            r3 = Reflect.apply(r5, r6, [r4]);
          }
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F20891 · getInlinePropsUpdate
  function make20891(env) {
    return H.capture(function getInlinePropsUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = r1[0];
              r2 = Reflect.apply(r2, r5, [r0]);
              if (r2) { block = 218; continue; }
              r3 = globalThis;
              r4 = H.globalValue("Array");
              r2 = r4.isArray;
              r2 = Reflect.apply(r2, r4, [r0]);
              if (r2) { block = 202; continue; }
              if (!r0) { block = 62; continue; }
              if (typeof r0 === "object") { block = 64; continue; }
            case 62:
              handler = -1;
              return r0;
            case 64:
              handler = -1;
              r2 = {};
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r8 = Reflect.apply(r3, r4, [r0]);
              r3 = r8;
              r4 = H.begin(r3);
            case 88:
              handler = -1;
              r8 = r3;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r8 = r4;
              if (r8 === r5) { block = 200; continue; }
              handler = 193;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r5;
              r10 = void 0;
              if (r9) { block = 130; continue; }
              r10 = r12;
            case 130:
              handler = 193;
              r7 = r10;
              r10 = void 0;
              if (r9) { block = 163; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r5;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 163; continue; }
              r10 = r12;
              r9 = r11;
            case 163:
              handler = 193;
              r6 = r10;
              if (r9) { block = 172; continue; }
              H.close(r8, false);
            case 172:
              handler = 193;
              r9 = r7;
              r10 = r1[1];
              r8 = r6;
              r8 = Reflect.apply(r10, r5, [r8]);
              r2[r9] = r8;
              block = 88; continue;
            case 193:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 200:
              handler = -1;
              return r2;
            case 202:
              handler = -1;
              r2 = r0.map;
              r1 = r1[1];
              r1 = Reflect.apply(r2, r0, [r1]);
              return r1;
            case 218:
              handler = -1;
              r0 = r0.value;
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

  // F30996 · pnpm_InlinePropManagerTs2
  function make30996(env) {
    return H.capture(function pnpm_InlinePropManagerTs2() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = r2[0];
      if (r3) {
        r5 = r2[1];
        r4 = r2[2];
        r6 = r2[3];
        r3 = r2[4];
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = Reflect.apply(r5, r0, [r4, r3]);
      }
      r3 = r2[5];
      if (r3) {
        r4 = r2[3];
        r3 = r2[6];
        r1 = void 0;
        r4 = Reflect.apply(r4, r1, [r3]);
        r3 = r2[7];
        if (r3) {
          r3 = "children";
          r0 = r3 in r4;
          if (r0) {
            r5 = r2[8];
            r3 = r4.children;
            r3 = Reflect.apply(r5, r1, [r3]);
            r4.children = r3;
          }
        }
        r3 = r2[1];
        r2 = r2[2];
        r0 = true;
        r2 = Reflect.apply(r3, r1, [r2, r4, r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make859(void 0);
};

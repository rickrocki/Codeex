// Metro 868 · PerformanceMonitor
module.exports = function(H) {
  // F869
  function make869(env) {
    return H.capture(function module868(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r8 = exports;
      r6 = dependencies;
      r5[1] = r6;
      r4 = make7333(r5);
      r5[10] = r4;
      r4 = make7334(r5);
      r5[13] = r4;
      r4 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r10, r11, [r8, r9, r4]);
      r4 = make7335(r5);
      r8.PerformanceMonitor = r4;
      r4 = r6[0];
      r1 = void 0;
      r4 = Reflect.apply(r7, r1, [r4]);
      r5[2] = r4;
      r4 = r6[1];
      r4 = Reflect.apply(r7, r1, [r4]);
      r5[3] = r4;
      r8 = r6[2];
      r8 = Reflect.apply(r7, r1, [r8]);
      r5[4] = r8;
      r10 = [];
      r8 = {code: "(function createCircularDoublesBuffer_Pnpm_PerformanceMonitorTsx1(size){return{next:0,buffer:new Float32Array(size),size:size,count:0,push:function(value){const oldValue=this.buffer[this.next];const oldCount=this.count;this.buffer[this.next]=value;this.next=(this.next+1)%this.size;this.count=Math.min(this.size,this.count+1);return oldCount===this.size?oldValue:null;},front:function(){const notEmpty=this.count>0;if(notEmpty){const current=this.next-1;const index=current<0?this.size-1:current;return this.buffer[index];}return null;},back:function(){const notEmpty=this.count>0;return notEmpty?this.buffer[this.next]:null;}};})"};
      r10[0] = r8;
      r9 = r10;
      r8 = H.begin(r9);
      step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
      r9 = r8;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r10;
      }
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = make20916(r1);
      r0 = 8460722829114.0;
      r8.__workletHash = r0;
      r8.__initData = r9;
      r5[5] = r8;
      r0 = 20;
      r5[6] = r0;
      r6 = r6[3];
      r6 = Reflect.apply(r7, r1, [r6]);
      r7 = r6.createAnimatedComponent;
      r6 = r4.TextInput;
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[7] = r6;
      r8 = [];
      r6 = {code: "(function getFps_Pnpm_PerformanceMonitorTsx2(renderTimeInMs){return 1000/renderTimeInMs;})"};
      r8[0] = r6;
      r7 = r8;
      r6 = H.begin(r7);
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r7 = r6;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r8;
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r6 = make20917(r1);
      r0 = 4570548508373.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r7 = [];
      r8 = {code: "(function completeBufferRoutine_Pnpm_PerformanceMonitorTsx3(buffer,timestamp){let[getFps]=this.__closure;var _buffer$push;timestamp=Math.round(timestamp);const droppedTimestamp=(_buffer$push=buffer.push(timestamp))!==null&&_buffer$push!==void 0?_buffer$push:timestamp;const measuredRangeDuration=timestamp-droppedTimestamp;return getFps(measuredRangeDuration/buffer.count);})"};
      r7[0] = r8;
      r7[1] = r6;
      r6 = H.scope(env);
      r6[0] = r1;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r10;
          r2 = r3;
        }
      }
      r6[0] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r6 = make20918(r6);
      r8 = [];
      r8[0] = r9;
      r6.__closure = r8;
      r0 = 3986155444362.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5[8] = r6;
      r6 = {code: "(function pnpm_PerformanceMonitorTsx4(){let[jsFps]=this.__closure;var _jsFps$value;const text='JS: '+((_jsFps$value=jsFps.value)!==null&&_jsFps$value!==void 0?_jsFps$value:'N/A')+' ';return{text:text,defaultValue:text};})"};
      r5[9] = r6;
      r6 = {code: "(function pnpm_PerformanceMonitorTsx5({timestamp:timestamp}){let[circularBuffer,createCircularDoublesBuffer,smoothingFrames,completeBufferRoutine,uiFps]=this.__closure;if(circularBuffer.value===null){circularBuffer.value=createCircularDoublesBuffer(smoothingFrames);}timestamp=Math.round(timestamp);const currentFps=completeBufferRoutine(circularBuffer.value,timestamp);uiFps.value=currentFps.toFixed(0);})"};
      r5[11] = r6;
      r6 = {code: "(function pnpm_PerformanceMonitorTsx6(){let[uiFps]=this.__closure;var _uiFps$value;const text='UI: '+((_uiFps$value=uiFps.value)!==null&&_uiFps$value!==void 0?_uiFps$value:'N/A')+' ';return{text:text,defaultValue:text};})"};
      r5[12] = r6;
      r7 = r4.StyleSheet;
      r6 = r7.create;
      r4 = {monitor: null, header: null, text: null, container: null};
      r8 = {flexDirection: "row", position: "absolute", backgroundColor: "#0006", zIndex: 1000};
      r4.monitor = r8;
      r8 = {fontSize: 14, color: "#ffff", paddingHorizontal: 5};
      r4.header = r8;
      r8 = {fontSize: 13, fontVariant: null, color: "#ffff", fontFamily: "monospace", paddingHorizontal: 3};
      r9 = ["tabular-nums"];
      r8.fontVariant = r9;
      r4.text = r8;
      r8 = {alignItems: "center", justifyContent: "center", flexDirection: "row", flexWrap: "wrap"};
      r4.container = r8;
      r4 = Reflect.apply(r6, r7, [r4]);
      r5[14] = r4;
      return r1;
    }, env);
  }

  // F7333 · JsPerformance
  function make7333(env) {
    return H.capture(function JsPerformance(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r7 = env;
      r8 = H.scope(env);
      r4 = arg1;
      r13 = r4.smoothingFrames;
      r1 = void 0;
      r8[0] = r1;
      r8[1] = r1;
      r6 = r7[0];
      r5 = r7[1];
      r4 = r5[4];
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.useSharedValue;
      r2 = null;
      r4 = Reflect.apply(r4, r1, [r2]);
      r8[0] = r4;
      r9 = r5[4];
      r9 = Reflect.apply(r6, r1, [r9]);
      r9 = r9.useSharedValue;
      r0 = 0;
      r11 = Reflect.apply(r9, r1, [r0]);
      r9 = r7[2];
      r12 = r9.useRef;
      r10 = r7[5];
      if (!(typeof r10 === "function")) {
        r17 = "Trying to call a non-function";
        r10 = H.invalid(r17);
      }
      r10 = {next: 0, buffer: null, size: null, count: 0, push: null, front: null, back: null};
      r14 = globalThis;
      r14 = H.globalValue("Float32Array");
      r15 = void 0;
      r18 = r15;
      r17 = r13;
      r14 = Reflect.construct(r14, [r17]);
      r14 = H.isObject(r14) ? r14 : r15;
      r10.buffer = r14;
      r10.size = r13;
      r13 = make31013(r1);
      r10.push = r13;
      r13 = make31014(r1);
      r10.front = r13;
      r13 = make31015(r1);
      r10.back = r13;
      r10 = Reflect.apply(r12, r1, [r10]);
      r8[1] = r10;
      r10 = r9.useEffect;
      r9 = [];
      r9[0] = r4;
      r9[1] = r11;
      r8 = make20915(r8);
      r8 = Reflect.apply(r10, r1, [r8, r9]);
      r5 = r5[4];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.useAnimatedProps;
      r8 = r7[9];
      r6 = [];
      r6[0] = r8;
      r6[1] = r4;
      r4 = H.scope(null);
      r4[0] = r1;
      r10 = r6;
      r8 = H.begin(r10);
      r6 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r6 = r8;
      r2 = r6 === r1;
      r6 = void 0;
      if (!(r2)) {
        r6 = r9;
      }
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r1;
        r9 = void 0;
        r2 = r3;
        if (!(r3)) {
          r9 = r10;
          r2 = r3;
        }
      }
      r4[0] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r4 = make31010(r4);
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 6006834679907.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r10 = Reflect.apply(r5, r1, [r4]);
      r8 = r7[4];
      r6 = r8.jsx;
      r4 = r7[3];
      r5 = r4.View;
      r4 = {style: null, children: null};
      r11 = r7[14];
      r9 = r11.container;
      r4.style = r9;
      r9 = r8.jsx;
      r8 = r7[7];
      r7 = {style: null, animatedProps: null, editable: false};
      r11 = r11.text;
      r7.style = r11;
      r7.animatedProps = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F7334 · UiPerformance
  function make7334(env) {
    return H.capture(function UiPerformance(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r7 = env;
      r4 = arg1;
      r8 = r4.smoothingFrames;
      r6 = r7[0];
      r5 = r7[1];
      r4 = r5[4];
      r2 = void 0;
      r4 = Reflect.apply(r6, r2, [r4]);
      r4 = r4.useSharedValue;
      r1 = null;
      r4 = Reflect.apply(r4, r2, [r1]);
      r9 = r5[4];
      r9 = Reflect.apply(r6, r2, [r9]);
      r9 = r9.useSharedValue;
      r11 = Reflect.apply(r9, r2, [r1]);
      r9 = r5[4];
      r9 = Reflect.apply(r6, r2, [r9]);
      r9 = r9.useFrameCallback;
      r12 = r7[11];
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r11 = r7[5];
      r10[2] = r11;
      r10[3] = r8;
      r8 = r7[8];
      r10[4] = r8;
      r10[5] = r4;
      r8 = H.scope(null);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r8[3] = r2;
      r8[4] = r2;
      r17 = r10;
      r11 = H.begin(r17);
      r10 = r17;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r16 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r16 = void 0;
        r1 = r3;
        if (!(r3)) {
          r16 = r12;
          r1 = r3;
        }
      }
      r8[0] = r16;
      r15 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r12;
          r1 = r3;
        }
      }
      r8[1] = r15;
      r14 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r8[2] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r17;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r18 = r11;
        r3 = r18 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r8[3] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
        r18 = r11;
        r3 = r18 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r17;
          r1 = r3;
        }
      }
      r8[4] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r8 = make31011(r8);
      r11 = [];
      r11[0] = r16;
      r11[1] = r15;
      r11[2] = r14;
      r11[3] = r13;
      r11[4] = r12;
      r8.__closure = r11;
      r0 = 2194415751359.0;
      r8.__workletHash = r0;
      r8.__initData = r10;
      r8 = Reflect.apply(r9, r2, [r8]);
      r5 = r5[4];
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.useAnimatedProps;
      r8 = r7[12];
      r6 = [];
      r6[0] = r8;
      r6[1] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r10 = r6;
      r8 = H.begin(r10);
      r6 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r6 = r8;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r9;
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
      r4 = make31012(r4);
      r8 = [];
      r8[0] = r9;
      r4.__closure = r8;
      r0 = 12499189827236.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r10 = Reflect.apply(r5, r2, [r4]);
      r8 = r7[4];
      r6 = r8.jsx;
      r4 = r7[3];
      r5 = r4.View;
      r4 = {style: null, children: null};
      r11 = r7[14];
      r9 = r11.container;
      r4.style = r9;
      r9 = r8.jsx;
      r8 = r7[7];
      r7 = {style: null, animatedProps: null, editable: false};
      r11 = r11.text;
      r7.style = r11;
      r7.animatedProps = r10;
      r7 = Reflect.apply(r9, r2, [r8, r7]);
      r4.children = r7;
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      return r4;
    }, env);
  }

  // F7335 · PerformanceMonitor
  function make7335(env) {
    return H.capture(function PerformanceMonitor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r2 = arg1;
      r9 = r2.smoothingFrames;
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r9 = r6[6];
      }
      r7 = r6[4];
      r4 = r7.jsxs;
      r2 = r6[3];
      r3 = r2.View;
      r2 = {style: null, children: null};
      r5 = r6[14];
      r5 = r5.monitor;
      r2.style = r5;
      r10 = r7.jsx;
      r8 = r6[10];
      r5 = {smoothingFrames: null};
      r5.smoothingFrames = r9;
      r8 = Reflect.apply(r10, r0, [r8, r5]);
      r5 = [];
      r5[0] = r8;
      r8 = r7.jsx;
      r7 = r6[13];
      r6 = {smoothingFrames: null};
      r6.smoothingFrames = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[1] = r6;
      r2.children = r5;
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  // F20914 · loop
  function make20914(env) {
    return H.capture(function loop() {
      "use strict";
      const global_requestAnimationFrame = H.globalValue("requestAnimationFrame");
      const value = make31008(env);
      global_requestAnimationFrame(value);
      return void 0;
    }, env);
  }

  // F20915
  function make20915(env) {
    return H.capture(function fn20915() {
      "use strict";
      const scope = H.scope(null);
      scope[0] = make31009(env);
      scope[2] = make20914(scope);
      scope[1] = 0;
      const global_requestAnimationFrame = H.globalValue("requestAnimationFrame");
      const value = make31008(scope);
      global_requestAnimationFrame(value);
      return void 0;
    }, env);
  }

  // F20916 · createCircularDoublesBuffer
  function make20916(env) {
    return H.capture(function createCircularDoublesBuffer(arg1) {
      "use strict";
      const value = {next: 0, buffer: null, size: null, count: 0, push: null, front: null, back: null};
      const global_Float32Array = H.globalValue("Float32Array");
      const value2 = Reflect.construct(global_Float32Array, [arg1]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.buffer = value3;
      value.size = arg1;
      value.push = make31013(void 0);
      value.front = make31014(void 0);
      value.back = make31015(void 0);
      return value;
    }, env);
  }

  // F20917 · getFps
  function make20917(env) {
    return H.capture(function getFps(arg1) {
      "use strict";
      return 1000 / arg1;
    }, env);
  }

  // F20918 · completeBufferRoutine
  function make20918(env) {
    return H.capture(function completeBufferRoutine(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Math");
      r3 = r4.round;
      r2 = arg2;
      r4 = Reflect.apply(r3, r4, [r2]);
      r2 = r1.push;
      r3 = Reflect.apply(r2, r1, [r4]);
      r0 = null;
      if (!(!(r3 == r0))) {
        r3 = r4;
      }
      r2 = env;
      r3 = r4 - r3;
      r2 = r2[0];
      r1 = r1.count;
      r1 = r3 / r1;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F31008
  function make31008(env) {
    return H.capture(function fn31008(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = env;
      r4 = arg1;
      r5 = r3[1];
      r1 = 0;
      if (!(!(r5 > r1))) {
        r5 = r3[0];
        r6 = H.enclosing(r5);
        r8 = globalThis;
        r7 = H.globalValue("Math");
        r5 = r7.round;
        r10 = Reflect.apply(r5, r7, [r4]);
        r5 = r6.p;
        r7 = r5[8];
        r5 = r6[1];
        r5 = r5.current;
        if (!(typeof r7 === "function")) {
          r11 = "Trying to call a non-function";
          r9 = H.invalid(r11);
        }
        r9 = H.globalValue("Math");
        r8 = r9.round;
        r9 = Reflect.apply(r8, r9, [r10]);
        r8 = r5.push;
        r8 = Reflect.apply(r8, r5, [r9]);
        r2 = null;
        if (!(!(r8 == r2))) {
          r8 = r9;
        }
        r7 = H.enclosing(r7);
        r8 = r9 - r8;
        r7 = r7[0];
        r5 = r5.count;
        r5 = r8 / r5;
        r2 = void 0;
        r5 = Reflect.apply(r7, r2, [r5]);
        r6 = r6[0];
        r0 = 2;
        r0 = r5 * r0;
        r5 = r0.toFixed;
        r5 = Reflect.apply(r5, r0, [r1]);
        r6.value = r5;
      }
      r3[1] = r4;
      r4 = globalThis;
      r4 = H.globalValue("requestAnimationFrame");
      r3 = r3[2];
      r2 = void 0;
      r3 = Reflect.apply(r4, r2, [r3]);
      return r2;
    }, env);
  }

  // F31009
  function make31009(env) {
    return H.capture(function fn31009(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F31010 · pnpm_PerformanceMonitorTsx4
  function make31010(env) {
    return H.capture(function pnpm_PerformanceMonitorTsx4() {
      "use strict";
      var r0, r1, r2;
      r1 = env;
      r1 = r1[0];
      r2 = r1.value;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "N/A";
      }
      r1 = "JS: ";
      r2 = r1 + r2;
      r1 = " ";
      r2 = r2 + r1;
      r1 = {text: null, defaultValue: null};
      r1.text = r2;
      r1.defaultValue = r2;
      return r1;
    }, env);
  }

  // F31011 · pnpm_PerformanceMonitorTsx5
  function make31011(env) {
    return H.capture(function pnpm_PerformanceMonitorTsx5(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r6 = r3.timestamp;
      r3 = r2[0];
      r4 = r3.value;
      r1 = null;
      if (!(!(r4 === r1))) {
        r5 = r2[1];
        r4 = r2[2];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r3.value = r4;
      }
      r4 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.round;
      r5 = Reflect.apply(r4, r5, [r6]);
      r4 = r2[3];
      r3 = r3.value;
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, [r3, r5]);
      r3 = r2[4];
      r2 = r4.toFixed;
      r0 = 0;
      r2 = Reflect.apply(r2, r4, [r0]);
      r3.value = r2;
      return r1;
    }, env);
  }

  // F31012 · pnpm_PerformanceMonitorTsx6
  function make31012(env) {
    return H.capture(function pnpm_PerformanceMonitorTsx6() {
      "use strict";
      var r0, r1, r2;
      r1 = env;
      r1 = r1[0];
      r2 = r1.value;
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "N/A";
      }
      r1 = "UI: ";
      r2 = r1 + r2;
      r1 = " ";
      r2 = r2 + r1;
      r1 = {text: null, defaultValue: null};
      r1.text = r2;
      r1.defaultValue = r2;
      return r1;
    }, env);
  }

  // F31013 · push
  function make31013(env) {
    return H.capture(function push(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = this;
      r4 = r2.buffer;
      r3 = r2.next;
      r3 = r4[r3];
      r5 = r2.count;
      r7 = r2.buffer;
      r6 = r2.next;
      r4 = arg1;
      r7[r6] = r4;
      r4 = r2.next;
      r0 = 1;
      r6 = r4 + r0;
      r4 = r2.size;
      r1 = r6 % r4;
      r2.next = r1;
      r4 = globalThis;
      r8 = H.globalValue("Math");
      r7 = r8.min;
      r6 = r2.size;
      r4 = r2.count;
      r4 = r4 + r0;
      r4 = Reflect.apply(r7, r8, [r6, r4]);
      r2.count = r4;
      r4 = r2.size;
      r2 = null;
      if (!(!(r5 === r4))) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F31014 · front
  function make31014(env) {
    return H.capture(function front() {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r4 = this;
      r5 = r4.count;
      r2 = 0;
      if (!(r5 > r2)) {
        r3 = null;
        return r3;
      }
      r5 = r4.next;
      r1 = 1;
      r0 = r5 - r1;
      if (!(!(r0 < r2))) {
        r5 = r4.size;
        r0 = r5 - r1;
      }
      r4 = r4.buffer;
      r4 = r4[r0];
      return r4;
    }, env);
  }

  // F31015 · back
  function make31015(env) {
    return H.capture(function back() {
      "use strict";
      var r0, r1, r2, r3, r4;
      r3 = this;
      r2 = r3.count;
      r0 = 0;
      r1 = r2 > r0;
      r2 = null;
      if (r1) {
        r4 = r3.buffer;
        r3 = r3.next;
        r2 = r4[r3];
      }
      return r2;
    }, env);
  }

  return make869(void 0);
};

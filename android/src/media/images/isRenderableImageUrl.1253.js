// Metro 1253 · isRenderableImageUrl
module.exports = function(H) {
  // F1254
  function make1254(env) {
    return H.capture(function module1253(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isRenderableImageUrl = make9623(scope);
      scope[4] = fn_isRenderableImageUrl;
      scope[5] = make9625(scope);
      scope[6] = make9626(scope);
      const fn_collectMarkdownImageUrls = make9627(scope);
      scope[7] = fn_collectMarkdownImageUrls;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.collectMarkdownImageUrls = fn_collectMarkdownImageUrls;
      exports.isRenderableImageUrl = fn_isRenderableImageUrl;
      exports.parseLocalImageUrl = make9624(void 0);
      const global_RegExp = H.globalValue("RegExp");
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_DELIVERABLE_CACHE_DIR_NAME = imported.DELIVERABLE_CACHE_DIR_NAME;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "^file://[^?#]*/", [get_DELIVERABLE_CACHE_DIR_NAME, "/"]);
      const value4 = Reflect.construct(global_RegExp, [value3, "i"]);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[2] = value5;
      const value6 = new RegExp("^file:\\/\\/[^?#]*\\/dsh-bookmarks\\/assets\\/", "i");
      scope[3] = value6;
      return void 0;
    }, env);
  }

  // F9623 · isRenderableImageUrl
  function make9623(env) {
    return H.capture(function isRenderableImageUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = new RegExp("^https?:\\/\\/", "");
      r0 = r1.test;
      r0 = Reflect.apply(r0, r1, [r3]);
      if (!(r0)) {
        r2 = new RegExp("^data:image\\/[a-z0-9.+-]+[;,]", "i");
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      if (!(r0)) {
        r2 = new RegExp("^dsh-local-image:[a-f0-9]+(\\?|$)", "i");
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      r1 = env;
      if (!(r0)) {
        r4 = r1[2];
        r2 = r4.test;
        r0 = Reflect.apply(r2, r4, [r3]);
      }
      if (!(r0)) {
        r2 = r1[3];
        r1 = r2.test;
        r0 = Reflect.apply(r1, r2, [r3]);
      }
      return r0;
    }, env);
  }

  // F9624 · parseLocalImageUrl
  function make9624(env) {
    return H.capture(function parseLocalImageUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = new RegExp("^dsh-local-image:([a-f0-9]+)(?:\\?(.*))?$", "i");
            r4 = r5.exec;
            r3 = arg1;
            r4 = Reflect.apply(r4, r5, [r3]);
            r2 = null;
            if (r4) { block = 34; continue; }
            return r2;
          case 34:
            r5 = globalThis;
            r7 = H.globalValue("URLSearchParams");
            r3 = r4[2];
            if (!(r3 == r2)) { block = 54; continue; }
            r3 = "";
          case 54:
            r6 = void 0;
            r12 = r6;
            r11 = r3;
            r3 = Reflect.construct(r7, [r11]);
            r9 = H.isObject(r3) ? r3 : r6;
            r6 = H.globalValue("Number");
            r7 = r9.get;
            r3 = "w";
            r3 = Reflect.apply(r7, r9, [r3]);
            r1 = void 0;
            r3 = Reflect.apply(r6, r1, [r3]);
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r6 = Reflect.apply(r6, r7, [r3]);
            r7 = void 0;
            if (!r6) { block = 149; continue; }
            r0 = 0;
            r2 = r3 > r0;
            r7 = void 0;
            if (!r2) { block = 149; continue; }
            r0 = 30000;
            r2 = r3 <= r0;
            r7 = void 0;
            if (!r2) { block = 149; continue; }
            r7 = r3;
          case 149:
            r6 = H.globalValue("Number");
            r8 = r9.get;
            r3 = "h";
            r3 = Reflect.apply(r8, r9, [r3]);
            r3 = Reflect.apply(r6, r1, [r3]);
            r6 = H.globalValue("Number");
            r5 = r6.isFinite;
            r5 = Reflect.apply(r5, r6, [r3]);
            r6 = void 0;
            if (!r5) { block = 224; continue; }
            r0 = 0;
            r2 = r3 > r0;
            r6 = void 0;
            if (!r2) { block = 224; continue; }
            r0 = 30000;
            r2 = r3 <= r0;
            r6 = void 0;
            if (!r2) { block = 224; continue; }
            r6 = r3;
          case 224:
            r3 = {id: null};
            r4 = r4[1];
            r3.id = r4;
            if (!r7) { block = 244; continue; }
            if (r6) { block = 248; continue; }
          case 244:
            r4 = {};
            block = 265; continue;
          case 248:
            r5 = {width: null, height: null};
            r5.width = r7;
            r5.height = r6;
            r4 = r5;
          case 265:
            r11 = r3;
            r10 = r4;
            r4 = H.spread(r11, r10);
            return r3;
        }
      }
    }, env);
  }

  // F9625 · inlineImageUrls
  function make9625(env) {
    return H.capture(function inlineImageUrls(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r9 = arg2;
              r0 = void 0;
              r10 = void 0;
              r8 = arg1;
              r2 = H.begin(r8);
              r7 = "styled";
              r6 = "link";
              r5 = "del";
              r4 = "em";
              r3 = "strong";
              r1 = "img";
            case 44:
              handler = -1;
              r12 = r8;
              step = H.next(r2); if (step) { r12 = step.value; } else { r2 = r12 = void 0; };
              r13 = r2;
              if (r13 === r0) { block = 204; continue; }
              handler = 197;
              r10 = r12;
              r12 = r12.t;
              if (r12 === r1) { block = 154; continue; }
              r12 = r10;
              r12 = r12.t;
              if (r12 === r3) { block = 133; continue; }
              r12 = r10;
              r12 = r12.t;
              if (r12 === r4) { block = 133; continue; }
              r12 = r10;
              r12 = r12.t;
              if (r12 === r5) { block = 133; continue; }
              r12 = r10;
              r12 = r12.t;
              if (r12 === r6) { block = 133; continue; }
              r12 = r10;
              r12 = r12.t;
              if (!(r12 === r7)) { block = 152; continue; }
            case 133:
              handler = 197;
              r13 = r11[5];
              r12 = r10;
              r12 = r12.kids;
              r12 = Reflect.apply(r13, r0, [r12, r9]);
            case 152:
              handler = 197;
              block = 44; continue;
            case 154:
              handler = 197;
              r13 = r11[4];
              r12 = r10;
              r12 = r12.url;
              r12 = Reflect.apply(r13, r0, [r12]);
              if (!r12) { block = 192; continue; }
              r13 = r9.push;
              r12 = r10;
              r12 = r12.url;
              r12 = Reflect.apply(r13, r9, [r12]);
            case 192:
              handler = 197;
              block = 44; continue;
            case 197:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 204:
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

  // F9626 · listItemImageUrls
  function make9626(env) {
    return H.capture(function listItemImageUrls(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = arg2;
              r0 = void 0;
              r5 = void 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = 0;
            case 18:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 130; continue; }
              handler = 123;
              r5 = r7;
              r9 = r6[5];
              r10 = r6[0];
              r8 = r6[1];
              r8 = r8[1];
              r8 = Reflect.apply(r10, r0, [r8]);
              r10 = r8.tokenize;
              r8 = r7.text;
              r8 = Reflect.apply(r10, r0, [r8]);
              r8 = Reflect.apply(r9, r0, [r8, r4]);
              r7 = r7.children;
              if (!r7) { block = 121; continue; }
              r7 = r5;
              r7 = r7.children;
              r7 = r7.length;
              if (!(r7 > r1)) { block = 121; continue; }
              r8 = r6[6];
              r7 = r5;
              r7 = r7.children;
              r7 = Reflect.apply(r8, r0, [r7, r4]);
            case 121:
              handler = 123;
              block = 18; continue;
            case 123:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 130:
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

  // F9627 · collectMarkdownImageUrls
  function make9627(env) {
    return H.capture(function collectMarkdownImageUrls(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r8 = void 0;
              r9 = void 0;
              r0 = [];
              r2 = r10[0];
              r1 = r10[1];
              r1 = r1[1];
              r1 = Reflect.apply(r2, r8, [r1]);
              r2 = r1.parseBlocks;
              r1 = arg1;
              r1 = Reflect.apply(r2, r8, [r1]);
              r7 = r1;
              r2 = H.begin(r7);
              r5 = null;
              r4 = "list";
              r3 = "quote";
              r1 = "para";
            case 64:
              handler = -1;
              r11 = r7;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r8) { block = 256; continue; }
              handler = 249;
              r9 = r11;
              r11 = r11.type;
              if (r11 === r1) { block = 198; continue; }
              r11 = r9;
              r11 = r11.type;
              if (r11 === r3) { block = 148; continue; }
              r11 = r9;
              r11 = r11.type;
              if (!(r11 === r4)) { block = 244; continue; }
              r12 = r10[6];
              r11 = r9;
              r11 = r11.items;
              if (!(r11 == r5)) { block = 140; continue; }
              r11 = [];
            case 140:
              handler = 249;
              r11 = Reflect.apply(r12, r8, [r11, r0]);
              block = 244; continue;
            case 148:
              handler = 249;
              r12 = r0.push;
              r13 = r10[7];
              r11 = r9;
              r11 = r11.text;
              r15 = Reflect.apply(r13, r8, [r11]);
              r11 = [];
              r16 = r11;
              r14 = 0;
              r13 = H.append(r16, r15, r14);
              r16 = r12;
              r15 = r11;
              r14 = r0;
              r11 = Reflect.apply(r16, r14, r15);
              block = 244; continue;
            case 198:
              handler = 249;
              r12 = r10[5];
              r13 = r10[0];
              r11 = r10[1];
              r11 = r11[1];
              r11 = Reflect.apply(r13, r8, [r11]);
              r13 = r11.tokenize;
              r11 = r9;
              r11 = r11.text;
              r11 = Reflect.apply(r13, r8, [r11]);
              r11 = Reflect.apply(r12, r8, [r11, r0]);
            case 244:
              handler = 249;
              block = 64; continue;
            case 249:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 256:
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

  return make1254(void 0);
};

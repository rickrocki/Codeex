// Metro 2982 · buildOfficeViewerHtml
module.exports = function(H) {
  // F2983
  function make2983(env) {
    return H.capture(function module2982(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OFFICE_LABEL_KEYS = void 0;
      exports.OFFICE_MESSAGE_KEYS = void 0;
      exports.buildOfficeViewerHtml = make19059(scope);
      const value2 = ["search", "find", "previous", "next", "copy", "copyPage", "selectRange", "moreColumns", "noMatches", "partial", "missingObject", "formulaMissing", "sheetObjects", "selectionLarge", "scanned", "licenses", "close", "page"];
      exports.OFFICE_LABEL_KEYS = value2;
      const value3 = {search: "office.search", find: "office.find", previous: "office.previous", next: "office.next", copy: "office.copy", copyPage: "office.copyPage", selectRange: "office.selectRange", moreColumns: "office.moreColumns", noMatches: "office.noMatches", partial: "office.partial", missingObject: "office.missingObject", formulaMissing: "office.formulaMissing", sheetObjects: "office.sheetObjects", selectionLarge: "office.selectionLarge", scanned: "office.scanned", licenses: "office.licenses", close: "office.close", page: "office.page"};
      exports.OFFICE_MESSAGE_KEYS = value3;
      return void 0;
    }, env);
  }

  // F19059 · buildOfficeViewerHtml
  function make19059(env) {
    return H.capture(function buildOfficeViewerHtml(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r4 = env;
      r12 = arg1;
      r2 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r3 = {kind: null, labels: null};
      r3.kind = r12;
      r7 = arg2;
      r3.labels = r7;
      r7 = Reflect.apply(r5, r6, [r3]);
      r6 = r7.replace;
      r5 = "\\u003c";
      r3 = new RegExp("<", "g");
      r8 = Reflect.apply(r6, r7, [r3, r5]);
      r3 = "docx";
      r0 = r12 === r3;
      if (!(r0)) {
        r3 = "xlsx";
        if (!(r12 === r3)) {
          r3 = "pptx";
          if (!(r12 === r3)) {
            r5 = r4[0];
            r3 = r4[1];
            r6 = r3[0];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.OFFICE_ASSETS;
            r7 = r6.pdf;
            r6 = r5;
          } else {
            r9 = r4[0];
            r10 = r4[1];
            r5 = r10[0];
            r1 = void 0;
            r5 = Reflect.apply(r9, r1, [r5]);
            r5 = r5.OFFICE_ASSETS;
            r7 = r5.slides;
            r3 = r10;
            r6 = r9;
          }
        } else {
          r9 = r4[0];
          r10 = r4[1];
          r5 = r10[0];
          r1 = void 0;
          r5 = Reflect.apply(r9, r1, [r5]);
          r5 = r5.OFFICE_ASSETS;
          r7 = r5.excel;
          r3 = r10;
          r6 = r9;
        }
      } else {
        r5 = r4[0];
        r9 = r4[1];
        r4 = r9[0];
        r1 = void 0;
        r4 = Reflect.apply(r5, r1, [r4]);
        r4 = r4.OFFICE_ASSETS;
        r7 = r4.word;
        r3 = r9;
        r6 = r5;
      }
      if (!(r0)) {
        r4 = "xlsx";
        if (!(r12 === r4)) {
          r4 = "pptx";
          if (!(r12 === r4)) {
            r4 = r3[0];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.OFFICE_ASSETS;
            r5 = r4.pdfRuntime;
            r4 = ";pdfViewer();";
            r5 = r5 + r4;
          } else {
            r4 = r3[0];
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.OFFICE_ASSETS;
            r9 = r4.formats;
            r4 = ";slidesViewer();";
            r5 = r9 + r4;
          }
        } else {
          r4 = r3[0];
          r0 = void 0;
          r4 = Reflect.apply(r6, r0, [r4]);
          r4 = r4.OFFICE_ASSETS;
          r9 = r4.excelRuntime;
          r4 = ";excelViewer();";
          r5 = r9 + r4;
        }
      } else {
        r4 = r3[0];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.OFFICE_ASSETS;
        r9 = r4.formats;
        r4 = ";wordViewer();";
        r5 = r9 + r4;
      }
      r9 = "";
      r4 = "pdf";
      r11 = r9;
      if (!(!(r12 === r4))) {
        r13 = H.globalValue("JSON");
        r10 = r13.stringify;
        r4 = r3[0];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.OFFICE_PDF_RESOURCES;
        r10 = Reflect.apply(r10, r13, [r4]);
        r4 = "window.__officePdfResources=";
        r10 = r4 + r10;
        r4 = ";";
        r11 = r10 + r4;
      }
      r4 = r3[0];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.OFFICE_ASSETS;
      r10 = r4.paperStyle;
      r4 = "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,minimum-scale=0.25,maximum-scale=8,user-scalable=yes\"><meta http-equiv=\"Content-Security-Policy\" content=\"default-src &#39;none&#39;;script-src &#39;unsafe-inline&#39;;style-src &#39;unsafe-inline&#39;;img-src data: blob:;font-src data: blob:;connect-src &#39;none&#39;;worker-src &#39;none&#39;\"><style>";
      r4 = r4 + r10;
      r10 = "pptx";
      if (!(!(r12 === r10))) {
        r10 = r3[0];
        r10 = Reflect.apply(r6, r0, [r10]);
        r10 = r10.OFFICE_ASSETS;
        r9 = r10.slideStyle;
      }
      r9 = r4 + r9;
      r4 = r3[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.OFFICE_STYLE;
      r10 = r9 + r4;
      r4 = "window.__officeConfig=";
      r9 = r4 + r8;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r4 = ";window.__officeLabels=window.__officeConfig.labels;if(!Promise.withResolvers)Promise.withResolvers=function(){var resolve,reject;var promise=new Promise(function(a,b){resolve=a;reject=b;});return{promise:promise,resolve:resolve,reject:reject};};if(!URL.parse)URL.parse=function(value,base){try{return new URL(value,base);}catch(e){return null;}};";
      r9 = Reflect.apply(r8, r9, [r4, r11]);
      r8 = r9.replace;
      r11 = "\\x3c";
      r4 = new RegExp("<(?=!--|\\/?script\\b)", "gi");
      r8 = Reflect.apply(r8, r9, [r4, r11]);
      r4 = "<script>";
      r9 = r4 + r8;
      r3 = r3[0];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.OFFICE_ASSETS;
      r6 = r3.runtime;
      r3 = ";officeRuntime();";
      r8 = r6 + r3;
      r6 = r8.replace;
      r3 = new RegExp("<(?=!--|\\/?script\\b)", "gi");
      r3 = Reflect.apply(r6, r8, [r3, r11]);
      r19 = r4 + r3;
      r6 = r7.replace;
      r3 = new RegExp("<(?=!--|\\/?script\\b)", "gi");
      r3 = Reflect.apply(r6, r7, [r3, r11]);
      r17 = r4 + r3;
      r3 = ";window.__officeApi.report(\"loaded\");";
      r6 = r5 + r3;
      r5 = r6.replace;
      r3 = new RegExp("<(?=!--|\\/?script\\b)", "gi");
      r3 = Reflect.apply(r5, r6, [r3, r11]);
      r15 = r4 + r3;
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r14 = "</script></body></html>";
      r3 = "</script>";
      r22 = "</style></head><body><div id=\"warning\" role=\"status\" hidden></div><div id=\"document-style\"></div><main id=\"host\"></main>";
      r23 = r10;
      r21 = r9;
      r20 = r3;
      r18 = r3;
      r16 = r3;
      r2 = Reflect.apply(r5, r23, [r22, r21, r20, r19, r18, r17, r16, r15, r14]);
      return r2;
    }, env);
  }

  return make2983(void 0);
};

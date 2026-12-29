// Metro 2813 · deviceDiagnosticRows
module.exports = function(H) {
  // F2814
  function make2814(env) {
    return H.capture(function module2813(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.deviceDiagnosticRows = make18398(scope);
      exports.deviceSelfCheckVerdict = make18399(void 0);
      return void 0;
    }, env);
  }

  // F18398 · deviceDiagnosticRows
  function make18398(env) {
    return H.capture(function deviceDiagnosticRows(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = H.scope(env);
              r6 = arg3;
              r2[0] = r6;
              r0 = arg4;
              r2[1] = r0;
              r0 = arg5;
              r2[2] = r0;
              r1 = arguments[5];
              r5 = void 0;
              if (!(r1 === r5)) { block = 35; continue; }
              r1 = false;
            case 35:
              handler = -1;
              r0 = arg2;
              r2[3] = r5;
              r14 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r7 = {id: "stability", label: null, value: null, note: null, bad: null};
              r3 = "netdiag.stability";
              r3 = Reflect.apply(r6, r5, [r3]);
              r7.label = r3;
              r3 = r0.total;
              r4 = 0;
              if (r3 > r4) { block = 95; continue; }
              r3 = "netdiag.noSamples";
              r3 = Reflect.apply(r6, r5, [r3]);
              block = 129; continue;
            case 95:
              handler = -1;
              r9 = {ok: null, total: null};
              r8 = r0.ok;
              r9.ok = r8;
              r8 = r0.total;
              r9.total = r8;
              r8 = "netdiag.samples";
              r3 = Reflect.apply(r6, r5, [r8, r9]);
            case 129:
              handler = -1;
              r7.value = r3;
              r3 = r0.failed;
              r3 = r3 > r4;
              r8 = void 0;
              if (!r3) { block = 157; continue; }
              r3 = "netdiag.stabilityHint";
              r8 = Reflect.apply(r6, r5, [r3]);
            case 157:
              handler = -1;
              r3 = arg1;
              r7.note = r8;
              r0 = r0.failed;
              r0 = r0 > r4;
              r7.bad = r0;
              r0 = [];
              r0[0] = r7;
              r2[3] = r0;
              r2 = make29186(r2);
              if (r3) { block = 685; continue; }
              if (r1) { block = 206; continue; }
              return r0;
            case 206:
              handler = -1;
              r8 = [];
              r1 = ["plugin", "drawer.device.net.diag.plugin"];
              r8[0] = r1;
              r1 = ["host", "netdiag.host"];
              r8[1] = r1;
              r1 = ["sidecar", "drawer.device.net.diag.sidecar"];
              r8[2] = r1;
              r1 = ["mirror", "drawer.device.net.diag.mirror"];
              r8[3] = r1;
              r1 = ["relay", "netdiag.relay"];
              r8[4] = r1;
              r1 = ["tunnel", "drawer.device.net.diag.tunnel"];
              r8[5] = r1;
              r1 = r8;
              r7 = H.begin(r1);
              r10 = globalThis;
              r9 = "pending:";
              r8 = "devices.network.checking";
            case 312:
              handler = -1;
              r15 = r1;
              step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
              r15 = r7;
              if (r15 === r5) { block = 475; continue; }
              handler = 468;
              r18 = r16;
              r15 = H.begin(r18);
              r16 = r18;
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r16 = r15;
              r16 = r16 === r5;
              r17 = void 0;
              if (r16) { block = 357; continue; }
              r17 = r19;
            case 357:
              handler = 468;
              r14 = r17;
              r17 = void 0;
              if (r16) { block = 390; continue; }
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r18 = r15;
              r18 = r18 === r5;
              r17 = void 0;
              r16 = r18;
              if (r18) { block = 390; continue; }
              r17 = r19;
              r16 = r18;
            case 390:
              handler = 468;
              r13 = r17;
              if (r16) { block = 399; continue; }
              H.close(r15, false);
            case 399:
              handler = 468;
              r16 = r0.push;
              r15 = {id: null, label: null, value: null};
              r18 = r14;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r9, [r18]);
              r15.id = r17;
              r17 = r13;
              r17 = Reflect.apply(r6, r5, [r17]);
              r15.label = r17;
              r17 = Reflect.apply(r6, r5, [r8]);
              r15.value = r17;
              r15 = Reflect.apply(r16, r0, [r15]);
              block = 312; continue;
            case 468:
              handler = -1;
              r1 = caught;
              H.close(r7, true);
              throw r1;
            case 475:
              handler = -1;
              r1 = false;
              r1 = Reflect.apply(r2, r5, [r1]);
              r13 = [];
              r1 = ["port", "drawer.device.net.diag.lanPort"];
              r13[0] = r1;
              r1 = ["faults", "netdiag.faults"];
              r13[1] = r1;
              r1 = r13;
              r7 = H.begin(r1);
            case 520:
              handler = -1;
              r13 = r1;
              step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
              r13 = r7;
              if (r13 === r5) { block = 683; continue; }
              handler = 676;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r5;
              r15 = void 0;
              if (r14) { block = 565; continue; }
              r15 = r17;
            case 565:
              handler = 676;
              r12 = r15;
              r15 = void 0;
              if (r14) { block = 598; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r5;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 598; continue; }
              r15 = r17;
              r14 = r16;
            case 598:
              handler = 676;
              r11 = r15;
              if (r14) { block = 607; continue; }
              H.close(r13, false);
            case 607:
              handler = 676;
              r14 = r0.push;
              r13 = {id: null, label: null, value: null};
              r16 = r12;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r9, [r16]);
              r13.id = r15;
              r15 = r11;
              r15 = Reflect.apply(r6, r5, [r15]);
              r13.label = r15;
              r15 = Reflect.apply(r6, r5, [r8]);
              r13.value = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 520; continue;
            case 676:
              handler = -1;
              r1 = caught;
              H.close(r7, true);
              throw r1;
            case 683:
              handler = -1;
              return r0;
            case 685:
              handler = -1;
              r1 = r3.host;
              r1 = r1.plugin;
              if (!r1) { block = 749; continue; }
              r7 = r0.push;
              r1 = {id: "plugin", label: null, value: null};
              r8 = "drawer.device.net.diag.plugin";
              r8 = Reflect.apply(r6, r5, [r8]);
              r1.label = r8;
              r8 = r3.host;
              r8 = r8.plugin;
              r1.value = r8;
              r1 = Reflect.apply(r7, r0, [r1]);
            case 749:
              handler = -1;
              r1 = r3.host;
              r1 = r1.platform;
              r9 = [];
              r9[0] = r1;
              r1 = r3.host;
              r1 = r1.arch;
              r9[1] = r1;
              r1 = r3.host;
              r1 = r1.osVersion;
              r9[2] = r1;
              r7 = r9.filter;
              r8 = globalThis;
              r1 = H.globalValue("Boolean");
              r9 = Reflect.apply(r7, r9, [r1]);
              r7 = r9.join;
              r1 = " · ";
              r9 = Reflect.apply(r7, r9, [r1]);
              if (!r9) { block = 873; continue; }
              r7 = r0.push;
              r1 = {id: "host", label: null, value: null};
              r10 = "netdiag.host";
              r10 = Reflect.apply(r6, r5, [r10]);
              r1.label = r10;
              r1.value = r9;
              r1 = Reflect.apply(r7, r0, [r1]);
            case 873:
              handler = -1;
              r1 = r3.sidecar;
              r1 = r1.state;
              if (r1) { block = 905; continue; }
              r1 = r3.sidecar;
              r1 = r1.restartError;
              if (!r1) { block = 1224; continue; }
            case 905:
              handler = -1;
              r9 = ["healthy", "running"];
              r7 = r9.includes;
              r1 = r3.sidecar;
              r1 = r1.state;
              r11 = Reflect.apply(r7, r9, [r1]);
              if (!r11) { block = 954; continue; }
              r1 = r3.sidecar;
              r1 = r1.restartError;
              r11 = !r1;
            case 954:
              handler = -1;
              r1 = r3.sidecar;
              r7 = r1.state;
              r1 = "starting";
              r10 = r7 === r1;
              if (!r10) { block = 991; continue; }
              r1 = r3.sidecar;
              r1 = r1.restartError;
              r10 = !r1;
            case 991:
              handler = -1;
              r7 = r0.push;
              r1 = {id: "sidecar", label: null, value: null, note: null, bad: null};
              r9 = "drawer.device.net.diag.sidecar";
              r9 = Reflect.apply(r6, r5, [r9]);
              r1.label = r9;
              if (r11) { block = 1047; continue; }
              if (r10) { block = 1036; continue; }
              r9 = "netdiag.serviceStopped";
              r9 = Reflect.apply(r6, r5, [r9]);
              block = 1045; continue;
            case 1036:
              handler = -1;
              r12 = "netdiag.starting";
              r9 = Reflect.apply(r6, r5, [r12]);
            case 1045:
              handler = -1;
              block = 1056; continue;
            case 1047:
              handler = -1;
              r12 = "drawer.device.net.diag.ok";
              r9 = Reflect.apply(r6, r5, [r12]);
            case 1056:
              handler = -1;
              r1.value = r9;
              r12 = r3.sidecar;
              if (r11) { block = 1152; continue; }
              r9 = r12.restartError;
              if (r9) { block = 1099; continue; }
              r13 = "";
              if (r10) { block = 1096; continue; }
              r14 = r3.sidecar;
              r13 = r14.state;
            case 1096:
              handler = -1;
              r9 = r13;
            case 1099:
              handler = -1;
              r14 = [];
              r14[0] = r9;
              r9 = "netdiag.serviceHint";
              r9 = Reflect.apply(r6, r5, [r9]);
              r14[1] = r9;
              r13 = r14.filter;
              r9 = H.globalValue("Boolean");
              r14 = Reflect.apply(r13, r14, [r9]);
              r13 = r14.join;
              r9 = "\n";
              r9 = Reflect.apply(r13, r14, [r9]);
              block = 1202; continue;
            case 1152:
              handler = -1;
              r12 = r12.restarts;
              r13 = r12 > r4;
              r12 = void 0;
              if (!r13) { block = 1199; continue; }
              r14 = {count: null};
              r13 = r3.sidecar;
              r13 = r13.restarts;
              r14.count = r13;
              r13 = "drawer.device.net.diag.restarts";
              r12 = Reflect.apply(r6, r5, [r13, r14]);
            case 1199:
              handler = -1;
              r9 = r12;
            case 1202:
              handler = -1;
              r1.note = r9;
              r9 = !r11;
              if (r11) { block = 1215; continue; }
              r9 = !r10;
            case 1215:
              handler = -1;
              r1.bad = r9;
              r1 = Reflect.apply(r7, r0, [r1]);
            case 1224:
              handler = -1;
              r7 = r0.push;
              r1 = {id: "mirror", label: null, value: null, note: null, bad: null};
              r9 = "drawer.device.net.diag.mirror";
              r9 = Reflect.apply(r6, r5, [r9]);
              r1.label = r9;
              r9 = r3.mirror;
              r9 = r9.ok;
              r10 = false;
              if (r9 === r10) { block = 1308; continue; }
              r9 = r3.mirror;
              r11 = r9.ok;
              r9 = true;
              if (r11 === r9) { block = 1297; continue; }
              r9 = "netdiag.mirrorIdle";
              r9 = Reflect.apply(r6, r5, [r9]);
              block = 1306; continue;
            case 1297:
              handler = -1;
              r11 = "drawer.device.net.diag.ok";
              r9 = Reflect.apply(r6, r5, [r11]);
            case 1306:
              handler = -1;
              block = 1317; continue;
            case 1308:
              handler = -1;
              r11 = "devices.network.unreachable";
              r9 = Reflect.apply(r6, r5, [r11]);
            case 1317:
              handler = -1;
              r1.value = r9;
              r9 = r3.mirror;
              r9 = r9.ok;
              if (r9 === r10) { block = 1366; continue; }
              r9 = r3.mirror;
              r12 = r9.ok;
              r11 = true;
              r9 = void 0;
              if (r12 === r11) { block = 1364; continue; }
              r11 = "netdiag.mirrorIdleHint";
              r9 = Reflect.apply(r6, r5, [r11]);
            case 1364:
              handler = -1;
              block = 1428; continue;
            case 1366:
              handler = -1;
              r11 = r3.mirror;
              r11 = r11.error;
              r13 = [];
              r13[0] = r11;
              r11 = "netdiag.mirrorHint";
              r11 = Reflect.apply(r6, r5, [r11]);
              r13[1] = r11;
              r12 = r13.filter;
              r11 = H.globalValue("Boolean");
              r13 = Reflect.apply(r12, r13, [r11]);
              r12 = r13.join;
              r11 = "\n";
              r9 = Reflect.apply(r12, r13, [r11]);
            case 1428:
              handler = -1;
              r1.note = r9;
              r9 = r3.mirror;
              r9 = r9.ok;
              r9 = r9 === r10;
              r1.bad = r9;
              r1 = Reflect.apply(r7, r0, [r1]);
              r1 = r3.host;
              r1 = r1.plugin;
              if (r1) { block = 1494; continue; }
              r1 = r3.relay;
              r1 = r1.enabled;
              if (r1) { block = 1494; continue; }
              r1 = r3.tunnel;
              if (!r1) { block = 1587; continue; }
            case 1494:
              handler = -1;
              r7 = r0.push;
              r1 = {id: "relay", label: null, value: null, note: null};
              r9 = "netdiag.relay";
              r9 = Reflect.apply(r6, r5, [r9]);
              r1.label = r9;
              r9 = r3.relay;
              r10 = r9.enabled;
              r9 = "netdiag.disabled";
              if (!r10) { block = 1544; continue; }
              r9 = "netdiag.enabled";
            case 1544:
              handler = -1;
              r9 = Reflect.apply(r6, r5, [r9]);
              r1.value = r9;
              r9 = r3.relay;
              r10 = r9.enabled;
              r9 = void 0;
              if (r10) { block = 1578; continue; }
              r10 = "netdiag.disabledHint";
              r9 = Reflect.apply(r6, r5, [r10]);
            case 1578:
              handler = -1;
              r1.note = r9;
              r1 = Reflect.apply(r7, r0, [r1]);
            case 1587:
              handler = -1;
              r1 = r3.relay;
              r1 = r1.enabled;
              if (!r1) { block = 1914; continue; }
              r1 = r3.tunnel;
              r12 = null;
              r9 = r1 == r12;
              r7 = void 0;
              if (r9) { block = 1626; continue; }
              r7 = r1.state;
            case 1626:
              handler = -1;
              r1 = "connected";
              r11 = r7 === r1;
              if (!r11) { block = 1651; continue; }
              r1 = r3.tunnel;
              r1 = r1.error;
              r11 = !r1;
            case 1651:
              handler = -1;
              r1 = r3.tunnel;
              r9 = r1 == r12;
              r7 = void 0;
              if (r9) { block = 1671; continue; }
              r7 = r1.state;
            case 1671:
              handler = -1;
              r1 = "connecting";
              r10 = r7 === r1;
              if (!r10) { block = 1698; continue; }
              r1 = r3.tunnel;
              r1 = r1.error;
              r10 = !r1;
            case 1698:
              handler = -1;
              r7 = r0.push;
              r1 = {id: "tunnel", label: null, value: null, note: null, bad: null};
              r9 = "drawer.device.net.diag.tunnel";
              r9 = Reflect.apply(r6, r5, [r9]);
              r1.label = r9;
              if (r11) { block = 1754; continue; }
              if (r10) { block = 1743; continue; }
              r9 = "drawer.device.net.diag.off";
              r9 = Reflect.apply(r6, r5, [r9]);
              block = 1752; continue;
            case 1743:
              handler = -1;
              r13 = "devices.network.cloudflare.connecting";
              r9 = Reflect.apply(r6, r5, [r13]);
            case 1752:
              handler = -1;
              block = 1763; continue;
            case 1754:
              handler = -1;
              r13 = "drawer.device.net.diag.ok";
              r9 = Reflect.apply(r6, r5, [r13]);
            case 1763:
              handler = -1;
              r1.value = r9;
              r9 = void 0;
              if (r11) { block = 1892; continue; }
              r14 = r3.tunnel;
              r15 = r14 == r12;
              r13 = void 0;
              if (r15) { block = 1792; continue; }
              r13 = r14.state;
            case 1792:
              handler = -1;
              r14 = [];
              r14[0] = r13;
              r15 = r3.tunnel;
              r16 = r15 == r12;
              r13 = void 0;
              if (r16) { block = 1820; continue; }
              r13 = r15.error;
            case 1820:
              handler = -1;
              r14[1] = r13;
              r13 = r3.tunnel;
              r15 = r13 == r12;
              r12 = void 0;
              if (r15) { block = 1845; continue; }
              r12 = r13.admissionHint;
            case 1845:
              handler = -1;
              r14[2] = r12;
              r12 = "netdiag.tunnelHint";
              r12 = Reflect.apply(r6, r5, [r12]);
              r14[3] = r12;
              r13 = r14.filter;
              r12 = H.globalValue("Boolean");
              r14 = Reflect.apply(r13, r14, [r12]);
              r13 = r14.join;
              r12 = "\n";
              r9 = Reflect.apply(r13, r14, [r12]);
            case 1892:
              handler = -1;
              r1.note = r9;
              r9 = !r11;
              if (r11) { block = 1905; continue; }
              r9 = !r10;
            case 1905:
              handler = -1;
              r1.bad = r9;
              r1 = Reflect.apply(r7, r0, [r1]);
            case 1914:
              handler = -1;
              r1 = true;
              r1 = Reflect.apply(r2, r5, [r1]);
              r2 = r0.push;
              r1 = {id: "port", label: null, value: null, note: null};
              r7 = "drawer.device.net.diag.lanPort";
              r7 = Reflect.apply(r6, r5, [r7]);
              r1.label = r7;
              r7 = r3.port;
              r7 = r7.inUse;
              if (r7) { block = 1974; continue; }
              r7 = "drawer.device.net.diag.notListening";
              r7 = Reflect.apply(r6, r5, [r7]);
              block = 1996; continue;
            case 1974:
              handler = -1;
              r9 = H.globalValue("String");
              r8 = r3.port;
              r8 = r8.inUse;
              r7 = Reflect.apply(r9, r5, [r8]);
            case 1996:
              handler = -1;
              r1.value = r7;
              r7 = r3.port;
              r7 = r7.inUse;
              if (r7) { block = 2025; continue; }
              r7 = "netdiag.portHint";
              r7 = Reflect.apply(r6, r5, [r7]);
              block = 2100; continue;
            case 2025:
              handler = -1;
              r8 = r3.port;
              r9 = r8.adjusted;
              r8 = void 0;
              if (!r9) { block = 2097; continue; }
              r9 = r3.port;
              r9 = r9.requested;
              r10 = null;
              if (!(r9 == r10)) { block = 2062; continue; }
              r9 = "—";
            case 2062:
              handler = -1;
              r10 = {requested: null, actual: null};
              r10.requested = r9;
              r9 = r3.port;
              r9 = r9.inUse;
              r10.actual = r9;
              r9 = "netdiag.portAdjusted";
              r8 = Reflect.apply(r6, r5, [r9, r10]);
            case 2097:
              handler = -1;
              r7 = r8;
            case 2100:
              handler = -1;
              r1.note = r7;
              r1 = Reflect.apply(r2, r0, [r1]);
              r1 = r3.faults;
              r1 = r1.installed;
              if (!r1) { block = 2225; continue; }
              r2 = r0.push;
              r1 = {id: "faults", label: null, value: null, note: null};
              r7 = "netdiag.faults";
              r7 = Reflect.apply(r6, r5, [r7]);
              r1.label = r7;
              r8 = {count: null};
              r7 = r3.faults;
              r7 = r7.total;
              r8.count = r7;
              r7 = "drawer.device.net.diag.faults";
              r7 = Reflect.apply(r6, r5, [r7, r8]);
              r1.value = r7;
              r3 = r3.faults;
              r3 = r3.total;
              r4 = r3 > r4;
              r3 = void 0;
              if (!r4) { block = 2216; continue; }
              r4 = "netdiag.faultsHint";
              r3 = Reflect.apply(r6, r5, [r4]);
            case 2216:
              handler = -1;
              r1.note = r3;
              r1 = Reflect.apply(r2, r0, [r1]);
            case 2225:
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

  // F18399 · deviceSelfCheckVerdict
  function make18399(env) {
    return H.capture(function deviceSelfCheckVerdict(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r7 = r5.t;
      r8 = r5.outcome;
      r6 = "direct";
      if (!(r8 === r6)) {
        r8 = r5.outcome;
        r6 = "no-network";
        if (!(r8 === r6)) {
          r8 = r5.outcome;
          r6 = "no-answer";
          if (!(r8 === r6)) {
            r8 = r5.outcome;
            r6 = "no-reply";
            if (!(r8 === r6)) {
              r8 = r5.outcome;
              r6 = "device-offline";
              if (!(r8 === r6)) {
                r8 = r5.outcome;
                r6 = "unreadable";
                if (!(r8 === r6)) {
                  r6 = r5.diagnostics;
                  if (!(r6)) {
                    r8 = {text: null, bad: true};
                    r9 = "netdiag.verdict.unreadable";
                    r1 = void 0;
                    r9 = Reflect.apply(r7, r1, [r9]);
                    r8.text = r9;
                    return r8;
                  }
                  r10 = ["healthy", "running", "starting"];
                  r9 = r10.includes;
                  r8 = r6.sidecar;
                  r8 = r8.state;
                  r8 = Reflect.apply(r9, r10, [r8]);
                  if (r8) {
                    r9 = r6.sidecar;
                    r9 = r9.restartError;
                    r8 = !r9;
                  }
                  if (!(r8)) {
                    r8 = {text: null, bad: true};
                    r9 = "netdiag.verdict.service";
                    r1 = void 0;
                    r9 = Reflect.apply(r7, r1, [r9]);
                    r8.text = r9;
                    return r8;
                  }
                  r8 = r6.tunnel;
                  r2 = null;
                  r3 = r8 == r2;
                  r1 = void 0;
                  r9 = void 0;
                  if (!(r3)) {
                    r9 = r8.state;
                  }
                  r8 = "connected";
                  r3 = r9 === r8;
                  if (r3) {
                    r8 = r6.tunnel;
                    r8 = r8.error;
                    r3 = !r8;
                  }
                  r8 = r6.tunnel;
                  r2 = r8 == r2;
                  r9 = void 0;
                  if (!(r2)) {
                    r9 = r8.state;
                  }
                  r8 = "connecting";
                  r2 = r9 === r8;
                  if (r2) {
                    r8 = r6.tunnel;
                    r8 = r8.error;
                    r2 = !r8;
                  }
                  r8 = r6.relay;
                  r8 = r8.enabled;
                  if (r8) {
                    if (!(r3)) {
                      if (!(r2)) {
                        r8 = {text: null, bad: true};
                        r9 = "netdiag.verdict.relay";
                        r9 = Reflect.apply(r7, r1, [r9]);
                        r8.text = r9;
                        return r8;
                      }
                    }
                  }
                  r6 = r6.port;
                  r6 = r6.inUse;
                  if (!(r6)) {
                    r5 = r5.reported;
                    r0 = 0;
                    if (!(!(r5 === r0))) {
                      r5 = {text: null, bad: true};
                      r6 = "netdiag.verdict.noAddress";
                      r6 = Reflect.apply(r7, r1, [r6]);
                      r5.text = r6;
                      return r5;
                    }
                  }
                  r5 = {text: null, bad: false};
                  r6 = "netdiag.verdict.networkPath";
                  r6 = Reflect.apply(r7, r1, [r6]);
                  r5.text = r6;
                  return r5;
                }
                r5 = {text: null, bad: true};
                r6 = "netdiag.verdict.unreadable";
                r1 = void 0;
                r6 = Reflect.apply(r7, r1, [r6]);
                r5.text = r6;
                return r5;
              }
              r5 = {text: null, bad: true};
              r6 = "netdiag.verdict.deviceOffline";
              r1 = void 0;
              r6 = Reflect.apply(r7, r1, [r6]);
              r5.text = r6;
              return r5;
            }
            r5 = {text: null, bad: true};
            r6 = "netdiag.verdict.noReply";
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r5.text = r6;
            return r5;
          }
          r5 = {text: null, bad: true};
          r6 = "netdiag.verdict.controlUnreachable";
          r1 = void 0;
          r6 = Reflect.apply(r7, r1, [r6]);
          r5.text = r6;
          return r5;
        }
        r5 = {text: null, bad: true};
        r6 = "netdiag.verdict.phoneOffline";
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r5.text = r6;
        return r5;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F29186 · pushLineRows
  function make29186(env) {
    return H.capture(function pushLineRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = r4[1];
              if (!r2) { block = 188; continue; }
              r6 = r2.enabled;
              r1 = env.p;
              r3 = r1[0];
              r1 = r1[1];
              r1 = r1[0];
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = r1.cloudflareLinkStateOf;
              r7 = Reflect.apply(r1, r0, [r2]);
              r3 = r4[3];
              r2 = r3.push;
              r1 = {id: "cloudflare", label: null, value: null};
              r8 = r4[0];
              r5 = "devices.network.cloudflareLabel";
              r5 = Reflect.apply(r8, r0, [r5]);
              r1.label = r5;
              r5 = false;
              if (!(r6 === r5)) { block = 108; continue; }
              r5 = "devices.network.cloudflare.notEnabled";
              r5 = Reflect.apply(r8, r0, [r5]);
              block = 179; continue;
            case 108:
              handler = -1;
              r6 = "online";
              if (r7 === r6) { block = 167; continue; }
              r6 = "error";
              if (r7 === r6) { block = 156; continue; }
              r6 = "connecting";
              if (r7 === r6) { block = 145; continue; }
              r6 = "devices.network.unreachable";
              r6 = Reflect.apply(r8, r0, [r6]);
              block = 154; continue;
            case 145:
              handler = -1;
              r7 = "devices.network.cloudflare.connecting";
              r6 = Reflect.apply(r8, r0, [r7]);
            case 154:
              handler = -1;
              block = 165; continue;
            case 156:
              handler = -1;
              r7 = "devices.network.cloudflare.error";
              r6 = Reflect.apply(r8, r0, [r7]);
            case 165:
              handler = -1;
              block = 176; continue;
            case 167:
              handler = -1;
              r7 = "devices.network.cloudflare.connected";
              r6 = Reflect.apply(r8, r0, [r7]);
            case 176:
              handler = -1;
              r5 = r6;
            case 179:
              handler = -1;
              r1.value = r5;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 188:
              handler = -1;
              r8 = env.p;
              r2 = r8[0];
              r1 = r8[1];
              r1 = r1[1];
              r1 = Reflect.apply(r2, r0, [r1]);
              r2 = r1.visibleCustomRoutes;
              r1 = r4[2];
              r3 = Reflect.apply(r2, r0, [r1]);
              r7 = r3;
              r2 = H.begin(r7);
              r6 = globalThis;
              r5 = "custom:";
              r1 = "";
            case 241:
              handler = -1;
              r11 = r7;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r0) { block = 400; continue; }
              handler = 393;
              r10 = r11;
              r12 = r11.url;
              r11 = r1;
              if (!(typeof r12 === "string")) { block = 294; continue; }
              r12 = r10;
              r13 = r12.url;
              r12 = r13.trim;
              r11 = Reflect.apply(r12, r13, []);
            case 294:
              handler = 393;
              r9 = r11;
              if (r11) { block = 302; continue; }
              block = 241; continue;
            case 302:
              handler = 393;
              r13 = r4[3];
              r12 = r13.push;
              r11 = {id: null, label: null, value: null};
              r14 = r9;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r5, [r14]);
              r11.id = r15;
              r16 = r8[0];
              r15 = r8[1];
              r15 = r15[2];
              r15 = Reflect.apply(r16, r0, [r15]);
              r16 = r15.customRouteLabel;
              r15 = r10;
              r15 = Reflect.apply(r16, r0, [r15]);
              r11.label = r15;
              r11.value = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              block = 241; continue;
            case 393:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 400:
              handler = -1;
              r1 = arg1;
              if (r1) { block = 408; continue; }
              return r0;
            case 408:
              handler = -1;
              r2 = r3.some;
              r1 = make35158(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              r2 = r4[1];
              if (r2) { block = 487; continue; }
              if (r1) { block = 487; continue; }
              r3 = r4[3];
              r2 = r3.push;
              r1 = {id: "lineStateUnknown", label: null, value: null};
              r5 = r4[0];
              r4 = "netdiag.routes";
              r4 = Reflect.apply(r5, r0, [r4]);
              r1.label = r4;
              r4 = "netdiag.lineStateUnknown";
              r4 = Reflect.apply(r5, r0, [r4]);
              r1.value = r4;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 487:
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

  // F35158
  function make35158(env) {
    return H.capture(function fn35158(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r4 = r3.url;
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r4 = r3.url;
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  return make2814(void 0);
};

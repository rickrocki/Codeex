// Metro 2298 · devtoolsScopedScript
module.exports = function(H) {
  // F2299
  function make2299(env) {
    return H.capture(function module2298(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOOPBACK_HOSTS = void 0;
      exports.devtoolsScopedScript = make16160(scope);
      const value2 = ["localhost", "127.0.0.1", "::1", "0.0.0.0"];
      exports.LOOPBACK_HOSTS = value2;
      scope[0] = value2;
      scope[1] = "\\.(local|localhost|lan|internal|home\\.arpa)$";
      return void 0;
    }, env);
  }

  // F16160 · devtoolsScopedScript
  function make16160(env) {
    return H.capture(function devtoolsScopedScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r1 = env;
      r0 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = r1[0];
      r7 = Reflect.apply(r3, r4, [r2]);
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r1 = r1[1];
      r11 = Reflect.apply(r2, r3, [r1]);
      r0 = H.globalValue("HermesInternal");
      r5 = r0.concat;
      r8 = "\n})();";
      r10 = ").test(host);\n  }\n  var here = false;\n  try {\n    here = hostAllowed(String(location.hostname || '').toLowerCase())\n      || String(location.search || '').indexOf('dsh-devtools=1') >= 0;\n  } catch (e) {}\n  if (!here) return;\n";
      r12 = ";\n  function hostAllowed(host) {\n    if (!host) return false;\n    for (var i = 0; i < LOOPBACK.length; i += 1) {\n      if (host === LOOPBACK[i]) return true;\n    }\n    if (/^127\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$/.test(host)) return true;\n    if (host.charAt(0) === '[') return host === '[::1]';\n    var parts = host.split('.');\n    if (parts.length === 4) {\n      var nums = [];\n      for (var p = 0; p < 4; p += 1) {\n        if (!/^\\d{1,3}$/.test(parts[p])) return false;\n        var value = Number(parts[p]);\n        if (value > 255) return false;\n        nums.push(value);\n      }\n      if (nums[0] === 10) return true;\n      if (nums[0] === 172 && nums[1] >= 16 && nums[1] <= 31) return true;\n      if (nums[0] === 192 && nums[1] === 168) return true;\n      if (nums[0] === 100 && nums[1] >= 64 && nums[1] <= 127) return true;\n      return nums[0] === 169 && nums[1] === 254;\n    }\n    return new RegExp(";
      r14 = "(function () {\n  if (!window || window.__DSH_DEVTOOLS__) return;\n  var LOOPBACK = ";
      r9 = arg1;
      r13 = r7;
      r0 = Reflect.apply(r5, r14, [r13, r12, r11, r10, r9, r8]);
      return r0;
    }, env);
  }

  return make2299(void 0);
};

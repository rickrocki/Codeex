// Metro 1459 · ACCESSIBLE
module.exports = function(H) {
  // F1460
  function make1460(env) {
    return H.capture(function module1459(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ACCESSIBLE = void 0;
      exports.ACCESS_CONTROL = void 0;
      exports.AUTHENTICATION_TYPE = void 0;
      exports.BIOMETRY_TYPE = void 0;
      exports.ERROR_CODE = void 0;
      exports.SECURITY_LEVEL = void 0;
      exports.STORAGE_TYPE = void 0;
      const value2 = {};
      value2.WHEN_UNLOCKED = "AccessibleWhenUnlocked";
      value2.AFTER_FIRST_UNLOCK = "AccessibleAfterFirstUnlock";
      value2.ALWAYS = "AccessibleAlways";
      value2.WHEN_PASSCODE_SET_THIS_DEVICE_ONLY = "AccessibleWhenPasscodeSetThisDeviceOnly";
      value2.WHEN_UNLOCKED_THIS_DEVICE_ONLY = "AccessibleWhenUnlockedThisDeviceOnly";
      value2.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY = "AccessibleAfterFirstUnlockThisDeviceOnly";
      exports.ACCESSIBLE = value2;
      const value3 = {};
      value3.USER_PRESENCE = "UserPresence";
      value3.BIOMETRY_ANY = "BiometryAny";
      value3.BIOMETRY_CURRENT_SET = "BiometryCurrentSet";
      value3.DEVICE_PASSCODE = "DevicePasscode";
      value3.APPLICATION_PASSWORD = "ApplicationPassword";
      value3.BIOMETRY_ANY_OR_DEVICE_PASSCODE = "BiometryAnyOrDevicePasscode";
      value3.BIOMETRY_CURRENT_SET_OR_DEVICE_PASSCODE = "BiometryCurrentSetOrDevicePasscode";
      exports.ACCESS_CONTROL = value3;
      const value4 = {};
      value4.DEVICE_PASSCODE_OR_BIOMETRICS = "AuthenticationWithBiometricsDevicePasscode";
      value4.BIOMETRICS = "AuthenticationWithBiometrics";
      exports.AUTHENTICATION_TYPE = value4;
      const value5 = {};
      value5.SECURE_SOFTWARE = "SECURE_SOFTWARE";
      value5.SECURE_HARDWARE = "SECURE_HARDWARE";
      value5.ANY = "ANY";
      exports.SECURITY_LEVEL = value5;
      const value6 = {};
      value6.TOUCH_ID = "TouchID";
      value6.FACE_ID = "FaceID";
      value6.OPTIC_ID = "OpticID";
      value6.FINGERPRINT = "Fingerprint";
      value6.FACE = "Face";
      value6.IRIS = "Iris";
      exports.BIOMETRY_TYPE = value6;
      const value7 = {};
      value7.AES_CBC = "KeystoreAESCBC";
      value7.AES_GCM_NO_AUTH = "KeystoreAESGCM_NoAuth";
      value7.AES_GCM = "KeystoreAESGCM";
      value7.RSA = "KeystoreRSAECB";
      exports.STORAGE_TYPE = value7;
      const value8 = {};
      value8.PASSCODE_NOT_SET = "E_PASSCODE_NOT_SET";
      value8.BIOMETRIC_NOT_ENROLLED = "E_BIOMETRIC_NOT_ENROLLED";
      value8.BIOMETRIC_TIMEOUT = "E_BIOMETRIC_TIMEOUT";
      value8.BIOMETRIC_LOCKOUT = "E_BIOMETRIC_LOCKOUT";
      value8.BIOMETRIC_LOCKOUT_PERMANENT = "E_BIOMETRIC_LOCKOUT_PERMANENT";
      value8.BIOMETRIC_TEMPORARILY_UNAVAILABLE = "E_BIOMETRIC_TEMPORARILY_UNAVAILABLE";
      value8.BIOMETRIC_UNAVAILABLE = "E_BIOMETRIC_UNAVAILABLE";
      value8.BIOMETRIC_VENDOR_ERROR = "E_BIOMETRIC_VENDOR_ERROR";
      value8.AUTH_INTERACTION_NOT_ALLOWED = "E_AUTH_INTERACTION_NOT_ALLOWED";
      value8.AUTH_INVALIDATED = "E_AUTH_INVALIDATED";
      value8.AUTH_CANCELED = "E_AUTH_CANCELED";
      value8.AUTH_ERROR = "E_AUTH_ERROR";
      value8.INVALID_PARAMETERS = "E_INVALID_PARAMETERS";
      value8.STORAGE_ACCESS_ERROR = "E_STORAGE_ACCESS_ERROR";
      value8.INTERNAL_ERROR = "E_INTERNAL_ERROR";
      exports.ERROR_CODE = value8;
      return void 0;
    }, env);
  }

  return make1460(void 0);
};

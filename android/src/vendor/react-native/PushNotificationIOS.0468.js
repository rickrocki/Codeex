// Metro 468 · PushNotificationIOS
module.exports = function(H) {
  // F469
  function make469(env) {
    return H.capture(function module468(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r9 = metroRequire;
      r3 = exports;
      r6 = dependencies;
      r2 = globalThis;
      r10 = H.globalValue("Object");
      r8 = r10.defineProperty;
      r7 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r8, r10, [r3, r7, r5]);
      r0 = void 0;
      r3.default = r0;
      r5 = r6[0];
      r8 = Reflect.apply(r9, r0, [r5]);
      r7 = r8.default;
      r5 = r6[1];
      r5 = Reflect.apply(r9, r0, [r5]);
      r5 = Reflect.apply(r7, r8, [r5]);
      r7 = r6[0];
      r10 = Reflect.apply(r9, r0, [r7]);
      r8 = r10.default;
      r7 = r6[2];
      r7 = Reflect.apply(r9, r0, [r7]);
      r7 = Reflect.apply(r8, r10, [r7]);
      r7 = r6[0];
      r10 = Reflect.apply(r9, r0, [r7]);
      r8 = r10.default;
      r7 = r6[3];
      r7 = Reflect.apply(r9, r0, [r7]);
      r7 = Reflect.apply(r8, r10, [r7]);
      r4[0] = r7;
      r7 = r6[0];
      r8 = Reflect.apply(r9, r0, [r7]);
      r7 = r8.default;
      r6 = r6[4];
      r6 = Reflect.apply(r9, r0, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r4[1] = r6;
      r5 = r5.default;
      r6 = void 0;
      r13 = null;
      r14 = r6;
      r5 = Reflect.construct(r5, [r13]);
      r5 = H.isObject(r5) ? r5 : r6;
      r4[2] = r5;
      r2 = H.globalValue("Map");
      r5 = void 0;
      r14 = r5;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r5;
      r4[3] = r2;
      r2 = "remoteNotificationReceived";
      r4[4] = r2;
      r2 = "remoteNotificationsRegistered";
      r4[5] = r2;
      r2 = "remoteNotificationRegistrationError";
      r4[6] = r2;
      r2 = "localNotificationReceived";
      r4[7] = r2;
      r4[8] = r0;
      r2 = make5516(r0); r5 = r2.prototype;
      r7 = r5;
      r6 = "presentLocalNotification";
      r5 = make5517(r4);
      H.own(r2, r6, r5, false);
      r6 = "scheduleLocalNotification";
      r5 = make5518(r4);
      H.own(r2, r6, r5, false);
      r6 = "cancelAllLocalNotifications";
      r5 = make5519(r4);
      H.own(r2, r6, r5, false);
      r6 = "removeAllDeliveredNotifications";
      r5 = make5520(r4);
      H.own(r2, r6, r5, false);
      r6 = "getDeliveredNotifications";
      r5 = make5521(r4);
      H.own(r2, r6, r5, false);
      r6 = "removeDeliveredNotifications";
      r5 = make5522(r4);
      H.own(r2, r6, r5, false);
      r6 = "setApplicationIconBadgeNumber";
      r5 = make5523(r4);
      H.own(r2, r6, r5, false);
      r6 = "getApplicationIconBadgeNumber";
      r5 = make5524(r4);
      H.own(r2, r6, r5, false);
      r6 = "cancelLocalNotifications";
      r5 = make5525(r4);
      H.own(r2, r6, r5, false);
      r6 = "getScheduledLocalNotifications";
      r5 = make5526(r4);
      H.own(r2, r6, r5, false);
      r6 = "addEventListener";
      r5 = make5527(r4);
      H.own(r2, r6, r5, false);
      r6 = "removeEventListener";
      r5 = make5528(r4);
      H.own(r2, r6, r5, false);
      r6 = "requestPermissions";
      r5 = make5529(r4);
      H.own(r2, r6, r5, false);
      r6 = "abandonPermissions";
      r5 = make5530(r4);
      H.own(r2, r6, r5, false);
      r6 = "checkPermissions";
      r5 = make5531(r4);
      H.own(r2, r6, r5, false);
      r6 = "getInitialNotification";
      r5 = make5532(r4);
      H.own(r2, r6, r5, false);
      r6 = "getAuthorizationStatus";
      r5 = make5533(r4);
      H.own(r2, r6, r5, false);
      r6 = "finish";
      r5 = make5534(r4);
      H.own(r7, r6, r5, false);
      r6 = "getMessage";
      r5 = make5535(r0);
      H.own(r7, r6, r5, false);
      r6 = "getSound";
      r5 = make5536(r0);
      H.own(r7, r6, r5, false);
      r6 = "getCategory";
      r5 = make5537(r0);
      H.own(r7, r6, r5, false);
      r6 = "getAlert";
      r5 = make5538(r0);
      H.own(r7, r6, r5, false);
      r6 = "getContentAvailable";
      r5 = make5539(r0);
      H.own(r7, r6, r5, false);
      r6 = "getBadgeCount";
      r5 = make5540(r0);
      H.own(r7, r6, r5, false);
      r6 = "getData";
      r5 = make5541(r0);
      H.own(r7, r6, r5, false);
      r6 = "getThreadID";
      r5 = make5542(r0);
      H.own(r7, r6, r5, false);
      r4[8] = r2;
      r4 = {NewData: "UIBackgroundFetchResultNewData", NoData: "UIBackgroundFetchResultNoData", ResultFailed: "UIBackgroundFetchResultFailed"};
      H.own(r2, "FetchResult", r4);
      r3.default = r2;
      return r0;
    }, env);
  }

  // F5516 · PushNotificationIOS
  function make5516(env) {
    return H.capture(function PushNotificationIOS(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(env);
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r2[1] = r1;
      r5 = arg1;
      r2[0] = r5;
      r3 = {};
      r1._data = r3;
      r0 = false;
      r1._remoteNotificationCompleteCallbackCalled = r0;
      r3 = r5.remote;
      r1._isRemote = r3;
      r3 = r1._isRemote;
      if (r3) {
        r3 = r5.notificationId;
        r1._notificationId = r3;
      }
      r3 = r5.remote;
      if (!(r3)) {
        r3 = r5.applicationIconBadgeNumber;
        r1._badgeCount = r3;
        r3 = r5.soundName;
        r1._sound = r3;
        r3 = r5.alertBody;
        r1._alert = r3;
        r3 = r5.userInfo;
        r1._data = r3;
        r3 = r5.category;
        r1._category = r3;
      } else {
        r3 = globalThis;
        r4 = H.globalValue("Object");
        r3 = r4.keys;
        r4 = Reflect.apply(r3, r4, [r5]);
        r3 = r4.forEach;
        r2 = make19930(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F5517 · presentLocalNotification
  function make5517(env) {
    return H.capture(function presentLocalNotification(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_presentLocalNotification = get_default3.presentLocalNotification;
      Reflect.apply(get_presentLocalNotification, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5518 · scheduleLocalNotification
  function make5518(env) {
    return H.capture(function scheduleLocalNotification(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_scheduleLocalNotification = get_default3.scheduleLocalNotification;
      Reflect.apply(get_scheduleLocalNotification, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5519 · cancelAllLocalNotifications
  function make5519(env) {
    return H.capture(function cancelAllLocalNotifications() {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_cancelAllLocalNotifications = get_default3.cancelAllLocalNotifications;
      Reflect.apply(get_cancelAllLocalNotifications, get_default3, []);
      return void 0;
    }, env);
  }

  // F5520 · removeAllDeliveredNotifications
  function make5520(env) {
    return H.capture(function removeAllDeliveredNotifications() {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_removeAllDeliveredNotifications = get_default3.removeAllDeliveredNotifications;
      Reflect.apply(get_removeAllDeliveredNotifications, get_default3, []);
      return void 0;
    }, env);
  }

  // F5521 · getDeliveredNotifications
  function make5521(env) {
    return H.capture(function getDeliveredNotifications(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_getDeliveredNotifications = get_default3.getDeliveredNotifications;
      Reflect.apply(get_getDeliveredNotifications, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5522 · removeDeliveredNotifications
  function make5522(env) {
    return H.capture(function removeDeliveredNotifications(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_removeDeliveredNotifications = get_default3.removeDeliveredNotifications;
      Reflect.apply(get_removeDeliveredNotifications, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5523 · setApplicationIconBadgeNumber
  function make5523(env) {
    return H.capture(function setApplicationIconBadgeNumber(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_setApplicationIconBadgeNumber = get_default3.setApplicationIconBadgeNumber;
      Reflect.apply(get_setApplicationIconBadgeNumber, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5524 · getApplicationIconBadgeNumber
  function make5524(env) {
    return H.capture(function getApplicationIconBadgeNumber(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_getApplicationIconBadgeNumber = get_default3.getApplicationIconBadgeNumber;
      Reflect.apply(get_getApplicationIconBadgeNumber, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5525 · cancelLocalNotifications
  function make5525(env) {
    return H.capture(function cancelLocalNotifications(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_cancelLocalNotifications = get_default3.cancelLocalNotifications;
      Reflect.apply(get_cancelLocalNotifications, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5526 · getScheduledLocalNotifications
  function make5526(env) {
    return H.capture(function getScheduledLocalNotifications(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_getScheduledLocalNotifications = get_default3.getScheduledLocalNotifications;
      Reflect.apply(get_getScheduledLocalNotifications, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5527 · addEventListener
  function make5527(env) {
    return H.capture(function addEventListener(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = H.scope(env);
            r6 = arg1;
            r5 = arg2;
            r4[0] = r5;
            r5 = r3[1];
            r7 = r5.default;
            r5 = "notification";
            r2 = r6 === r5;
            r0 = r2;
            if (r0) { block = 47; continue; }
            r5 = "register";
            r0 = r6 === r5;
          case 47:
            if (r0) { block = 60; continue; }
            r5 = "registrationError";
            r0 = r6 === r5;
          case 60:
            if (r0) { block = 73; continue; }
            r5 = "localNotification";
            r0 = r6 === r5;
          case 73:
            r5 = "PushNotificationIOS only supports `notification`, `register`, `registrationError`, and `localNotification` events";
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r0, r5]);
            if (r2) { block = 201; continue; }
            r5 = "localNotification";
            if (r6 === r5) { block = 174; continue; }
            r5 = "register";
            if (r6 === r5) { block = 147; continue; }
            r7 = "registrationError";
            r5 = void 0;
            if (!(r6 === r7)) { block = 226; continue; }
            r10 = r3[2];
            r9 = r10.addListener;
            r8 = r3[6];
            r7 = make19934(r4);
            r5 = Reflect.apply(r9, r10, [r8, r7]);
            block = 226; continue;
          case 147:
            r10 = r3[2];
            r9 = r10.addListener;
            r8 = r3[5];
            r7 = make19933(r4);
            r5 = Reflect.apply(r9, r10, [r8, r7]);
            block = 226; continue;
          case 174:
            r10 = r3[2];
            r9 = r10.addListener;
            r8 = r3[7];
            r7 = make19932(r4);
            r5 = Reflect.apply(r9, r10, [r8, r7]);
            block = 226; continue;
          case 201:
            r9 = r3[2];
            r8 = r9.addListener;
            r7 = r3[4];
            r4 = make19931(r4);
            r5 = Reflect.apply(r8, r9, [r7, r4]);
          case 226:
            r4 = r3[3];
            r3 = r4.set;
            r3 = Reflect.apply(r3, r4, [r6, r5]);
            return r1;
        }
      }
    }, env);
  }

  // F5528 · removeEventListener
  function make5528(env) {
    return H.capture(function removeEventListener(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = arg1;
      r3 = r2[1];
      r5 = r3.default;
      r3 = "notification";
      r0 = r4 === r3;
      if (!(r0)) {
        r3 = "register";
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r3 = "registrationError";
        r0 = r4 === r3;
      }
      if (!(r0)) {
        r3 = "localNotification";
        r0 = r4 === r3;
      }
      r3 = "PushNotificationIOS only supports `notification`, `register`, `registrationError`, and `localNotification` events";
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r0, r3]);
      r3 = r2[3];
      r2 = r3.get;
      r5 = Reflect.apply(r2, r3, [r4]);
      if (!(r5)) {
        return r1;
      }
      r2 = r5.remove;
      r2 = Reflect.apply(r2, r5, []);
      r2 = r3.delete;
      r2 = Reflect.apply(r2, r3, [r4]);
      return r1;
    }, env);
  }

  // F5529 · requestPermissions
  function make5529(env) {
    return H.capture(function requestPermissions(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r3 = {alert: true, badge: true, sound: true};
      if (r2) {
        r1 = {alert: null, badge: null, sound: null};
        r4 = r2.alert;
        r0 = !r4;
        r0 = !r0;
        r1.alert = r0;
        r4 = r2.badge;
        r0 = !r4;
        r0 = !r0;
        r1.badge = r0;
        r2 = r2.sound;
        r0 = !r2;
        r0 = !r0;
        r1.sound = r0;
        r3 = r1;
      }
      r1 = env;
      r2 = r1[1];
      r5 = r2.default;
      r1 = r1[0];
      r4 = r1.default;
      r2 = "PushNotificationManager is not available.";
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r4, r2]);
      r2 = r1.default;
      r1 = r2.requestPermissions;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F5530 · abandonPermissions
  function make5530(env) {
    return H.capture(function abandonPermissions() {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_abandonPermissions = get_default3.abandonPermissions;
      Reflect.apply(get_abandonPermissions, get_default3, []);
      return void 0;
    }, env);
  }

  // F5531 · checkPermissions
  function make5531(env) {
    return H.capture(function checkPermissions(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = typeof arg1 === "function";
      get_default(value2, "Must provide a valid callback");
      const get_default2 = value.default;
      const value3 = env[0];
      const get_default3 = value3.default;
      get_default2(get_default3, "PushNotificationManager is not available.");
      const get_default4 = value3.default;
      const get_checkPermissions = get_default4.checkPermissions;
      Reflect.apply(get_checkPermissions, get_default4, [arg1]);
      return void 0;
    }, env);
  }

  // F5532 · getInitialNotification
  function make5532(env) {
    return H.capture(function getInitialNotification() {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_getInitialNotification = get_default3.getInitialNotification;
      const value3 = Reflect.apply(get_getInitialNotification, get_default3, []);
      const get_then = value3.then;
      const value4 = make19935(env);
      return Reflect.apply(get_then, value3, [value4]);
    }, env);
  }

  // F5533 · getAuthorizationStatus
  function make5533(env) {
    return H.capture(function getAuthorizationStatus(arg1) {
      "use strict";
      const value = env[1];
      const get_default = value.default;
      const value2 = env[0];
      const get_default2 = value2.default;
      get_default(get_default2, "PushNotificationManager is not available.");
      const get_default3 = value2.default;
      const get_getAuthorizationStatus = get_default3.getAuthorizationStatus;
      Reflect.apply(get_getAuthorizationStatus, get_default3, [arg1]);
      return void 0;
    }, env);
  }

  // F5534 · finish
  function make5534(env) {
    return H.capture(function finish(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = this;
      r2 = r1._isRemote;
      if (r2) {
        r2 = r1._notificationId;
        if (r2) {
          r2 = r1._remoteNotificationCompleteCallbackCalled;
          if (!(r2)) {
            r2 = env;
            r4 = arg1;
            r0 = true;
            r1._remoteNotificationCompleteCallbackCalled = r0;
            r3 = r2[1];
            r6 = r3.default;
            r2 = r2[0];
            r5 = r2.default;
            r3 = "PushNotificationManager is not available.";
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r5, r3]);
            r3 = r2.default;
            r2 = r3.onFinishRemoteNotification;
            r1 = r1._notificationId;
            r1 = Reflect.apply(r2, r3, [r1, r4]);
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5535 · getMessage
  function make5535(env) {
    return H.capture(function getMessage() {
      "use strict";
      return this._alert;
    }, env);
  }

  // F5536 · getSound
  function make5536(env) {
    return H.capture(function getSound() {
      "use strict";
      return this._sound;
    }, env);
  }

  // F5537 · getCategory
  function make5537(env) {
    return H.capture(function getCategory() {
      "use strict";
      return this._category;
    }, env);
  }

  // F5538 · getAlert
  function make5538(env) {
    return H.capture(function getAlert() {
      "use strict";
      return this._alert;
    }, env);
  }

  // F5539 · getContentAvailable
  function make5539(env) {
    return H.capture(function getContentAvailable() {
      "use strict";
      return this._contentAvailable;
    }, env);
  }

  // F5540 · getBadgeCount
  function make5540(env) {
    return H.capture(function getBadgeCount() {
      "use strict";
      return this._badgeCount;
    }, env);
  }

  // F5541 · getData
  function make5541(env) {
    return H.capture(function getData() {
      "use strict";
      return this._data;
    }, env);
  }

  // F5542 · getThreadID
  function make5542(env) {
    return H.capture(function getThreadID() {
      "use strict";
      return this._threadID;
    }, env);
  }

  // F19930
  function make19930(env) {
    return H.capture(function fn19930(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r2 = env;
      r4 = arg1;
      r1 = r2[0];
      r1 = r1[r4];
      r3 = "aps";
      if (!(r4 === r3)) {
        r3 = r2[1];
        r3 = r3._data;
        r3[r4] = r1;
      } else {
        r2 = r2[1];
        r3 = r1.alert;
        r2._alert = r3;
        r3 = r1.sound;
        r2._sound = r3;
        r3 = r1.badge;
        r2._badgeCount = r3;
        r3 = r1.category;
        r2._category = r3;
        r3 = r1["content-available"];
        r2._contentAvailable = r3;
        r1 = r1["thread-id"];
        r2._threadID = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19931
  function make19931(env) {
    return H.capture(function fn19931(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[0];
      r1 = env.p;
      r1 = r1[8];
      r3 = void 0;
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r6 = arg1;
      r3 = H.scope(null);
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r3[1] = r1;
      r3[0] = r6;
      r4 = {};
      r1._data = r4;
      r0 = false;
      r1._remoteNotificationCompleteCallbackCalled = r0;
      r4 = r6.remote;
      r1._isRemote = r4;
      r4 = r1._isRemote;
      if (r4) {
        r4 = r6.notificationId;
        r1._notificationId = r4;
      }
      r4 = r6.remote;
      if (!(r4)) {
        r4 = r6.applicationIconBadgeNumber;
        r1._badgeCount = r4;
        r4 = r6.soundName;
        r1._sound = r4;
        r4 = r6.alertBody;
        r1._alert = r4;
        r4 = r6.userInfo;
        r1._data = r4;
        r4 = r6.category;
        r1._category = r4;
      } else {
        r4 = globalThis;
        r5 = H.globalValue("Object");
        r4 = r5.keys;
        r5 = Reflect.apply(r4, r5, [r6]);
        r4 = r5.forEach;
        r3 = make19930(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F19932
  function make19932(env) {
    return H.capture(function fn19932(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[0];
      r1 = env.p;
      r1 = r1[8];
      r3 = void 0;
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r6 = arg1;
      r3 = H.scope(null);
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r3[1] = r1;
      r3[0] = r6;
      r4 = {};
      r1._data = r4;
      r0 = false;
      r1._remoteNotificationCompleteCallbackCalled = r0;
      r4 = r6.remote;
      r1._isRemote = r4;
      r4 = r1._isRemote;
      if (r4) {
        r4 = r6.notificationId;
        r1._notificationId = r4;
      }
      r4 = r6.remote;
      if (!(r4)) {
        r4 = r6.applicationIconBadgeNumber;
        r1._badgeCount = r4;
        r4 = r6.soundName;
        r1._sound = r4;
        r4 = r6.alertBody;
        r1._alert = r4;
        r4 = r6.userInfo;
        r1._data = r4;
        r4 = r6.category;
        r1._category = r4;
      } else {
        r4 = globalThis;
        r5 = H.globalValue("Object");
        r4 = r5.keys;
        r5 = Reflect.apply(r4, r5, [r6]);
        r4 = r5.forEach;
        r3 = make19930(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F19933
  function make19933(env) {
    return H.capture(function fn19933(arg1) {
      "use strict";
      const value = env[0];
      const get_deviceToken = arg1.deviceToken;
      value(get_deviceToken);
      return void 0;
    }, env);
  }

  // F19934
  function make19934(env) {
    return H.capture(function fn19934(arg1) {
      "use strict";
      const value = env[0];
      value(arg1);
      return void 0;
    }, env);
  }

  // F19935
  function make19935(env) {
    return H.capture(function fn19935(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = arg1;
      r1 = r6;
      if (r1) {
        r2 = env;
        r2 = r2[8];
        r3 = void 0;
        if (!(typeof r2 === "function")) {
          r7 = "Trying to call a non-function";
          r3 = H.invalid(r7);
        }
        r3 = H.scope(null);
        r2 = r2.prototype;
        r2 = H.objectOf(r2);
        r3[1] = r2;
        r3[0] = r6;
        r4 = {};
        r2._data = r4;
        r0 = false;
        r2._remoteNotificationCompleteCallbackCalled = r0;
        r4 = r6.remote;
        r2._isRemote = r4;
        r4 = r2._isRemote;
        if (r4) {
          r4 = r6.notificationId;
          r2._notificationId = r4;
        }
        r4 = r6.remote;
        if (!(r4)) {
          r4 = r6.applicationIconBadgeNumber;
          r2._badgeCount = r4;
          r4 = r6.soundName;
          r2._sound = r4;
          r4 = r6.alertBody;
          r2._alert = r4;
          r4 = r6.userInfo;
          r2._data = r4;
          r4 = r6.category;
          r2._category = r4;
          r1 = r2;
        } else {
          r4 = globalThis;
          r5 = H.globalValue("Object");
          r4 = r5.keys;
          r5 = Reflect.apply(r4, r5, [r6]);
          r4 = r5.forEach;
          r3 = make19930(r3);
          r3 = Reflect.apply(r4, r5, [r3]);
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  return make469(void 0);
};

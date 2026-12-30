'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const android = path => readFileSync(join(__dirname, '../android', path), 'utf8');
const host = 'android/app/src/main/';
const service = android(host + 'smali_classes3/com/dsh/mobile/TaskKeepAliveService.smali');
const companion = android(host + 'smali/com/dsh/mobile/TaskKeepAliveService$Companion.smali');

function method(source, signature) {
  const start = source.indexOf('.method ' + signature + '(');
  assert.ok(start >= 0, 'missing ' + signature);
  return source.slice(start, source.indexOf('.end method', start));
}

test('the native monitor stays connected in the foreground and posts through the existing channels', () => {
  const live = method(service, 'private final liveWanted');
  assert.match(live, /->polling:Z/);
  assert.match(live, /->configs:/);
  assert.doesNotMatch(live, /foregroundResting|foregroundState/);

  const deliver = method(service, 'private final deliver');
  assert.match(deliver, /->allows\$[\s\S]*?return-void[\s\S]*?->access\$notifyEvent\(/);
  assert.doesNotMatch(deliver, /playWatchingChime/);
  const post = method(companion, 'private final notifyEvent');
  assert.match(post, /->areNotificationsEnabled\(/);
  assert.match(post, /->getSessionId\([\s\S]*?->getDeviceId\([\s\S]*?->setContentIntent\(/);
  assert.match(post, /NotificationManager;->notify\(/);
});

test('the task overlay and its native view listener are detached from the app', () => {
  assert.doesNotMatch(android('src/app/App.0494.js'), /codeexNoticeHost|codeexNoticeQueue/);
  assert.doesNotMatch(android('src/pilot.js'), /require\('\.\/notices'\)/);
  assert.doesNotMatch(android(host + 'java/com/dsh/mobile/MainActivity.java'), /NoticeGlass/);
});

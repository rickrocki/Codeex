'use strict';

const { test } = require('node:test');
const { execFileSync, spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

test('live tasks prioritize questions, animate once and expire completions independently', t => {
  if (spawnSync('javac', ['-version']).error?.code === 'ENOENT') return t.skip('Requires JDK');
  const dir = mkdtempSync(join(tmpdir(), 'codeex-island-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const files = {
    Build: `package android.os; public class Build {
      public static class VERSION { public static int SDK_INT = 36; }
    }`,
    SystemClock: `package android.os; public class SystemClock {
      public static long now;
      public static long elapsedRealtime() { return now; }
    }`,
    Handler: `package android.os; public class Handler {
      public Runnable action; public long delay;
      public void removeCallbacks(Runnable r) { if (action == r) action = null; }
      public boolean postDelayed(Runnable r, long d) { action = r; delay = d; return true; }
    }`,
    KeyguardManager: `package android.app; public class KeyguardManager {
      public boolean locked;
      public boolean isKeyguardLocked() { return locked; }
    }`,
    ValueAnimator: `package android.animation; public class ValueAnimator {
      public static boolean enabled = true;
      public static boolean areAnimatorsEnabled() { return enabled; }
    }`,
    IslandArt: `package com.dsh.mobile; import android.app.Notification;
      class IslandArt { static void paint(Notification.Builder b, boolean ask, int frame) { b.frame = frame; } }`,
    Notification: `package android.app; public class Notification {
      public static class BigTextStyle {
        String text;
        public BigTextStyle bigText(CharSequence s) { text = s.toString(); return this; }
      }
      public static class Builder {
        public String chip = "old", body = "", text = ""; public int frame = -1;
        public Builder setContentText(CharSequence t) { text = t.toString(); return this; }
        public Builder setStyle(BigTextStyle s) { body = s.text; return this; }
        public Builder setOnlyAlertOnce(boolean once) { assert once; return this; }
        public Builder setShortCriticalText(CharSequence s) { chip = s.toString(); return this; }
      }
    }`,
  };
  const stubs = Object.entries(files).map(([name, source]) => {
    const path = join(dir, name + '.java');
    writeFileSync(path, source);
    return path;
  });
  execFileSync('javac', ['-encoding', 'UTF-8', '--release', '8', '-Xlint:-options', '-d', dir,
    ...stubs, join(__dirname, '../android/src/live/QuestionIsland.java'),
    join(__dirname, '../android/src/live/LiveTasks.java'), join(__dirname, 'fixtures/QuestionIslandTest.java')]);
  execFileSync('java', ['-ea', '-cp', dir, 'com.dsh.mobile.QuestionIslandTest']);
});

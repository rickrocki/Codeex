'use strict';

const { test } = require('node:test');
const { execFileSync, spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

test('Xiaomi live questions pulse twice, stay visible and clear without replay', t => {
  if (spawnSync('javac', ['-version']).error?.code === 'ENOENT') return t.skip('Requires JDK');
  const dir = mkdtempSync(join(tmpdir(), 'codeex-island-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  // Keep the JVM test independent of an Android SDK and phone clock.
  const files = {
    ValueAnimator: `package android.animation;
      public class ValueAnimator {
        public static boolean enabled = true;
        public static boolean areAnimatorsEnabled() { return enabled; }
      }`,
    Build: `package android.os;
      public class Build {
        public static String MANUFACTURER = "Google", BRAND = "Google";
        public static class VERSION { public static int SDK_INT = 36; }
      }`,
    Handler: `package android.os;
      public class Handler {
        public Runnable queued;
        public int calls;
        public void removeCallbacks(Runnable r) { if (queued == r) queued = null; }
        public boolean postDelayed(Runnable r, long ms) {
          assert queued == null && ms >= 1000;
          queued = r; calls++; return true;
        }
        public void tick() { Runnable r = queued; queued = null; r.run(); }
      }`,
    Notification: `package android.app;
      public class Notification {
        public static class Builder {
          public String chip = "old";
          public int color;
          public Builder setColor(int c) { color = c; return this; }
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
    join(__dirname, 'fixtures/QuestionIslandTest.java')]);
  execFileSync('java', ['-ea', '-cp', dir, 'com.dsh.mobile.QuestionIslandTest']);
});

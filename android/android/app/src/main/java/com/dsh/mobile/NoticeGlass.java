package com.dsh.mobile;

import android.app.NotificationManager;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.ColorFilter;
import android.graphics.PixelFormat;
import android.graphics.RenderEffect;
import android.graphics.RenderNode;
import android.graphics.Shader;
import android.graphics.drawable.Drawable;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import android.os.Build;
import android.view.View;
import android.view.ViewTreeObserver;

/** Only reacts to the foreground notification's empty, clipped backing view. */
final class NoticeGlass implements ViewTreeObserver.OnPreDrawListener {
    private final View root;
    private View host, current;
    private Drawable glass;
    private long lastSound;

    NoticeGlass(View root) {
        this.root = root;
        root.getViewTreeObserver().addOnPreDrawListener(this);
    }

    // RN can mount a notice without Android running a global layout pass.
    // Cache its stable host so normal frames never traverse the chat tree.
    @Override public boolean onPreDraw() {
        if (host == null || !host.isAttachedToWindow()) {
            host = root.findViewWithTag("pilot.notices");
        }
        update(host == null ? null : host.findViewWithTag("pilot.notice"));
        return true;
    }

    private void update(View target) {
        if (target == current && (target == null || glass == null ||
                (glass.getBounds().width() == target.getWidth() && glass.getBounds().height() == target.getHeight()))) return;
        if (target != null && (target.getWidth() == 0 || target.getHeight() == 0)) return;
        if (current != null && glass != null) {
            current.getOverlay().remove(glass);
            ((Backdrop)glass).node.discardDisplayList();
        }
        glass = null;
        boolean entering = target != current;
        current = target;
        if (target == null) return;
        long now = android.os.SystemClock.uptimeMillis();
        if (entering && now - lastSound > 450 && root.hasWindowFocus()) {
            lastSound = now;
            pop(root.getContext());
        }
        if (Build.VERSION.SDK_INT < 31 || !target.isHardwareAccelerated()) return;
        View source = root.findViewWithTag("codeex.drawer.content");
        if (source == null || source.getWidth() == 0 || target.getWidth() == 0 || target.getHeight() == 0) return;
        for (View v = target; v != null; v = v.getParent() instanceof View ? (View)v.getParent() : null)
            if (v == source) return;
        try {
            glass = new Backdrop(host, target, source);
            target.getOverlay().add(glass);
        } catch (RuntimeException ignored) {
            // A camera or surface may not be recordable. The RN tint stays readable.
        }
    }

    // Sample only the strip behind the card, downsampled fourfold. No bitmap readback.
    private static final class Backdrop extends Drawable {
        final RenderNode node = new RenderNode("Pilot notice frost");
        Backdrop(View host, View target, View source) {
            int w = target.getWidth(), h = target.getHeight();
            setBounds(0, 0, w, h);
            int[] start = new int[2], origin = new int[2];
            host.getLocationInWindow(start);
            start[0] += (host.getWidth() - w) / 2;
            start[1] += (host.getHeight() - h) / 2;
            source.getLocationInWindow(origin);
            float density = target.getResources().getDisplayMetrics().density;
            int pad = (int)(18 * density);
            node.setPosition(0, 0, (w + 2*pad + 3)/4, (h + 2*pad + 3)/4);
            node.setPivotX(0); node.setPivotY(0);
            node.setScaleX(4); node.setScaleY(4);
            node.setTranslationX(-pad); node.setTranslationY(-pad);
            Canvas c = node.beginRecording();
            try {
                c.scale(.25f, .25f);
                c.translate(pad + origin[0] - start[0], pad + origin[1] - start[1]);
                source.draw(c);
            } finally { node.endRecording(); }
            node.setRenderEffect(RenderEffect.createBlurEffect(3.2f*density, 3.2f*density, Shader.TileMode.CLAMP));
        }
        @Override public void draw(Canvas c) {
            if (!c.isHardwareAccelerated()) return;
            int save = c.save();
            c.clipRect(getBounds());
            c.drawRenderNode(node);
            c.restoreToCount(save);
        }
        @Override public void setAlpha(int value) {}
        @Override public void setColorFilter(ColorFilter filter) {}
        @Override public int getOpacity() { return PixelFormat.TRANSLUCENT; }
    }

    private static void pop(Context context) {
        Context app = context.getApplicationContext();
        new Thread(() -> {
            AudioTrack track = null;
            try {
                AudioManager audio = app.getSystemService(AudioManager.class);
                NotificationManager notifications = app.getSystemService(NotificationManager.class);
                if (audio == null || audio.getRingerMode() != AudioManager.RINGER_MODE_NORMAL ||
                    audio.getStreamVolume(AudioManager.STREAM_NOTIFICATION) == 0 || notifications == null ||
                    notifications.getCurrentInterruptionFilter() != NotificationManager.INTERRUPTION_FILTER_ALL) return;
                int rate = 24000;
                short[] pcm = new short[3360];
                double phase = 0;
                for (int i = 0; i < pcm.length; i++) {
                    double t = (double)i / rate;
                    phase += 2*Math.PI*(470 + 540*(1-Math.exp(-t*44))) / rate;
                    double env = (1-Math.exp(-650*t))*Math.exp(-38*t)*Math.min(1,(pcm.length-i)/240.);
                    pcm[i] = (short)(7800*env*(Math.sin(phase)+.16*Math.sin(2*phase)));
                }
                track = new AudioTrack.Builder().setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ASSISTANCE_SONIFICATION)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build())
                    .setAudioFormat(new AudioFormat.Builder().setSampleRate(rate)
                    .setEncoding(AudioFormat.ENCODING_PCM_16BIT).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                    .setBufferSizeInBytes(pcm.length*2).setTransferMode(AudioTrack.MODE_STATIC).build();
                if (track.write(pcm, 0, pcm.length) == pcm.length) {
                    track.play();
                    Thread.sleep(250);
                }
            } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
              catch (RuntimeException ignored) { /* An unavailable audio route must never block a notification. */ }
            finally { if (track != null) track.release(); }
        }, "Pilot notice").start();
    }
}

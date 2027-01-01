package app.codeex.mobile.notify;

import android.app.Notification;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.PorterDuff;
import android.graphics.PorterDuffXfermode;
import android.graphics.Shader;
import android.graphics.drawable.Icon;

/** Five short, silent keyframes. The status-bar mask remains legible without color. */
final class IslandArt {
    private static final int[] IRIS = {0xFFAE9AFF, 0xFFBDAAFF, 0xFFDACBFF, 0xFFCCBFFF, 0xFFC6B6FF};
    private static final int[] MINT = {0xFF57CCAE, 0xFF73DFC3, 0xFF9FF4D6, 0xFF84EBCF, 0xFF75E3C3};
    private static final float[] SCALE = {.88f, .98f, 1.04f, 1.01f, 1f};
    private static final float[] RING = {45, 51, 56, 60, 52};
    private static final int[] OPACITY = {160, 165, 98, 38, 74};

    static void paint(Notification.Builder builder, boolean ask, int frame) {
        builder.setColor((ask ? IRIS : MINT)[frame]);
        builder.setLargeIcon(draw(ask, frame, false));
        builder.setSmallIcon(Icon.createWithBitmap(draw(ask, frame, true)));
    }

    static Bitmap draw(boolean ask, int frame, boolean mask) {
        int side = mask ? 96 : 192;
        Bitmap image = Bitmap.createBitmap(side, side, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(image);
        canvas.scale(side / 128f, side / 128f);
        canvas.translate(64, 64);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        if (!mask) {
            p.setColor((ask ? IRIS : MINT)[frame]);
            p.setAlpha(OPACITY[frame]);
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(3);
            canvas.drawCircle(0, 0, RING[frame], p);
            p.setStyle(Paint.Style.FILL);
            p.setAlpha(255);
            p.setShader(new LinearGradient(-30, -42, 30, 40, ask ? 0xFFB6A0FF : 0xFF5DE6C1,
                    ask ? 0xFF6550D9 : 0xFF008874, Shader.TileMode.CLAMP));
            canvas.drawCircle(0, 0, 45 * SCALE[frame], p);
            p.setShader(null);
        }
        float scale = SCALE[frame] * (mask ? 1.77f : 1f);
        canvas.scale(scale, scale);
        p.setColor(0xFFFFFFFF);
        if (ask) {
            canvas.drawRoundRect(-28, -21, 28, 17, 15, 15, p);
            Path tail = new Path();
            tail.moveTo(-17, 9);
            tail.lineTo(-17, 25);
            tail.lineTo(3, 12);
            tail.close();
            canvas.drawPath(tail, p);
            if (mask) p.setXfermode(new PorterDuffXfermode(PorterDuff.Mode.CLEAR));
            else p.setColor(0xFF7861E4);
            for (int i = 0; i < 3; i++) {
                boolean raised = frame == i + 1;
                canvas.drawCircle((i - 1) * 13, raised ? -6 : -2, raised ? 5.3f : 4, p);
            }
        } else {
            p.setStyle(Paint.Style.STROKE);
            p.setStrokeWidth(mask ? 9 : 8);
            p.setStrokeCap(Paint.Cap.ROUND);
            p.setStrokeJoin(Paint.Join.ROUND);
            Path tick = new Path();
            tick.moveTo(-22, 0);
            tick.lineTo(-7, 15);
            tick.lineTo(frame == 0 ? 1 : frame == 1 ? 12 : 23, frame == 0 ? 7 : frame == 1 ? -4 : -16);
            canvas.drawPath(tick, p);
            if (!mask && (frame == 2 || frame == 3)) {
                float size = frame == 2 ? 5 : 3;
                p.setStrokeWidth(2.5f);
                canvas.drawLine(-16 - size, -16, -16 + size, -16, p);
                canvas.drawLine(-16, -16 - size, -16, -16 + size, p);
                canvas.drawPoint(18, 16, p);
            }
        }
        return image;
    }
}

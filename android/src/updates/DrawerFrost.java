package app.codeex.mobile.updates;

import android.graphics.Canvas;
import android.graphics.ColorFilter;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.RenderEffect;
import android.graphics.RenderNode;
import android.graphics.Shader;
import android.graphics.drawable.Drawable;
import android.view.View;
import android.view.ViewTreeObserver;

/** API 31+. Follow the original Reanimated gesture including cancelled pans. */
final class DrawerFrost implements ViewTreeObserver.OnPreDrawListener {
    private static final String PAGE = "codeex.drawer.page";
    private static final String CONTENT = "codeex.drawer.content";
    private static final String LIGHT = "codeex.glass.light";
    private static final String DARK = "codeex.glass.dark";
    private static final int STEPS = 32;
    private final View root;
    private final RenderEffect[] effects = new RenderEffect[STEPS + 1];
    private View page, content, pane;
    private Glass glass;
    private boolean useTintOnly;
    private final int[] position = new int[2];
    private int level;

    static void attach(View root) {
        DrawerFrost frost = new DrawerFrost(root);
        root.getViewTreeObserver().addOnGlobalLayoutListener(frost::findPage);
        root.getViewTreeObserver().addOnPreDrawListener(frost);
    }

    private DrawerFrost(View root) {
        this.root = root;
    }

    private void findPage() {
        if (content != null && content.isAttachedToWindow() && CONTENT.equals(content.getTag())
                && PAGE.equals(page.getTag())) return;
        clearGlass();
        if (level != 0) {
            content.setRenderEffect(null);
            page.setTransitionAlpha(1f);
        }
        level = 0;
        page = root.findViewWithTag(PAGE);
        content = page == null ? null : page.findViewWithTag(CONTENT);
    }

    private void clearGlass() {
        if (glass != null) {
            pane.getOverlay().remove(glass);
            pane.setTranslationX(0f);
            pane.setTranslationY(0f);
            glass.node.discardDisplayList();
            glass = null;
        }
        pane = null;
    }

    static int blurLevel(float translation, int width) {
        if (width <= 0 || translation <= 0f) return 0;
        float p = Math.min(1f, translation / (width * 0.8f));
        return Math.round(p * p * (3f - 2f * p) * STEPS);
    }

    @Override public boolean onPreDraw() {
        if (content == null || !content.isHardwareAccelerated()) return true;
        int next = blurLevel(page.getTranslationX(), page.getWidth());
        if (next != level) {
            if (next > 0 && effects[next] == null) {
                float radius = 9f * page.getResources().getDisplayMetrics().density * next / STEPS;
                effects[next] = RenderEffect.createBlurEffect(radius, radius, Shader.TileMode.CLAMP);
            }
            if (next == 0) page.setTransitionAlpha(1f);
            content.setRenderEffect(effects[next]);
            level = next;
        }
        if (level == 0) {
            useTintOnly = false;
            if (pane != null) clearGlass();
            return true;
        }
        if (glass != null && (!pane.isAttachedToWindow() || !glass.matches(pane, content))) clearGlass();
        if (glass == null && !useTintOnly) {
            pane = root.findViewWithTag(LIGHT);
            if (pane == null) pane = root.findViewWithTag(DARK);
            if (pane != null && pane.getWidth() >= content.getWidth() && pane.getHeight() >= content.getHeight()
                    && content.getWidth() > 0 && content.getHeight() > 0) {
                try {
                    glass = new Glass(pane, content);
                    pane.getOverlay().add(glass);
                } catch (RuntimeException unsupportedDrawing) {
                    // A vendor surface may not support recording outside its window.
                    clearGlass();
                    useTintOnly = true;
                }
            }
        }
        if (glass != null) {
            // The pane belongs to the moving drawer. Keep the sampled content
            // fixed to the window even when a pan reverses before release.
            pane.getLocationInWindow(position);
            if (position[0] != 0) pane.setTranslationX(pane.getTranslationX() - position[0]);
            if (position[1] != 0) pane.setTranslationY(pane.getTranslationY() - position[1]);
        }
        // Let the translated page dissolve into one continuous background.
        // Keep the original hit targets and gestures on the page itself.
        float alpha = glass == null ? 1f : Math.min(1f, (STEPS - level) / (STEPS * 0.7f));
        if (page.getTransitionAlpha() != alpha) page.setTransitionAlpha(alpha);
        return true;
    }

    // The real chat slides away from the drawer. Reuse its drawing commands
    // behind the list without capturing the screen or drawing a second chat UI.
    private static final class Glass extends Drawable {
        final RenderNode node = new RenderNode("Pilot glass");
        final Paint tint = new Paint(Paint.ANTI_ALIAS_FLAG);
        final boolean dark;

        Glass(View pane, View source) {
            dark = DARK.equals(pane.getTag());
            int w = source.getWidth(), h = source.getHeight();
            float density = pane.getResources().getDisplayMetrics().density;
            setBounds(0, 0, w, h);
            // The low-frequency layer needs only 1/16 of the full pixel count.
            int nw = (w + 3) / 4, nh = (h + 3) / 4;
            node.setPosition(0, 0, nw, nh);
            node.setPivotX(0);
            node.setPivotY(0);
            node.setScaleX((float) w / nw);
            node.setScaleY((float) h / nh);
            Canvas recording = node.beginRecording();
            try {
                recording.scale((float) nw / w, (float) nh / h);
                source.draw(recording);
            } finally {
                node.endRecording();
            }
            float blur = 2.1f * density;
            node.setRenderEffect(RenderEffect.createBlurEffect(blur, blur, Shader.TileMode.CLAMP));
            tint.setShader(new LinearGradient(0, 0, w, h, dark ?
                    new int[] {0x80335078, 0x38181E27, 0x88413A55} :
                    new int[] {0x86A5CDFE, 0x48E7F2FF, 0x8C9FADDE}, null, Shader.TileMode.CLAMP));
        }

        boolean matches(View view, View source) {
            return (dark ? DARK : LIGHT).equals(view.getTag())
                    && source.getWidth() == getBounds().width() && source.getHeight() == getBounds().height();
        }

        @Override public void draw(Canvas canvas) {
            if (canvas.isHardwareAccelerated()) canvas.drawRenderNode(node);
            canvas.drawRect(getBounds(), tint);
        }
        @Override public void setAlpha(int alpha) {}
        @Override public void setColorFilter(ColorFilter filter) {}
        @Override public int getOpacity() { return PixelFormat.TRANSLUCENT; }
    }
}

package app.codeex.mobile.updates;

import android.app.Activity;
import android.graphics.RenderEffect;
import android.graphics.Shader;
import android.view.View;
import android.view.ViewTreeObserver;
import android.view.WindowManager;
import android.view.inspector.WindowInspector;

/** API 31+. Blur only the host activity of an opted-in RN dialog. Applying an
 * effect to the activity content keeps the dialog crisp even on devices where
 * the compositor ignores FLAG_BLUR_BEHIND during a modal-to-modal transition. */
final class FrostedDialogs {
    private static final String MARKER = "codeex.frosted";
    private static final int STEPS = 48;
    private final Runnable probe = this::apply;
    private int framesLeft;
    private final RenderEffect[] effects = new RenderEffect[STEPS + 1];
    private final View base, content;
    private View active;
    private int level;

    static void attach(Activity host) {
        View decor = host.getWindow().getDecorView();
        View content = decor.findViewById(android.R.id.content);
        if (content == null) return;
        FrostedDialogs dialogs = new FrostedDialogs(decor, content);
        decor.getViewTreeObserver().addOnWindowFocusChangeListener(focused -> {
            if (focused) dialogs.clear();
            else dialogs.discover();
        });
    }

    private FrostedDialogs(View base, View content) {
        this.base = base;
        this.content = content;
    }

    private void clear() {
        base.removeCallbacks(probe);
        active = null;
        setLevel(0);
    }

    private void setLevel(int next) {
        if (level == next) return;
        if (next > 0 && effects[next] == null) {
            float radius = 9f * content.getResources().getDisplayMetrics().density * next / STEPS;
            effects[next] = RenderEffect.createBlurEffect(radius, radius, Shader.TileMode.CLAMP);
        }
        content.setRenderEffect(effects[next]);
        level = next;
    }

    private void discover() {
        // Fabric may finish mounting the marker after the focus event.
        base.removeCallbacks(probe);
        framesLeft = 30;
        base.postOnAnimation(probe);
    }

    private void apply() {
        if (!base.isAttachedToWindow() || base.hasWindowFocus() || !content.isHardwareAccelerated()
                || !(base.getLayoutParams() instanceof WindowManager.LayoutParams)) return;
        WindowManager.LayoutParams owner = (WindowManager.LayoutParams) base.getLayoutParams();
        for (View root : WindowInspector.getGlobalWindowViews()) {
            if (root == base || !root.isAttachedToWindow() || !root.hasWindowFocus()
                    || !(root.getLayoutParams() instanceof WindowManager.LayoutParams)) continue;
            WindowManager.LayoutParams params = (WindowManager.LayoutParams) root.getLayoutParams();
            if (params.type != WindowManager.LayoutParams.TYPE_APPLICATION || params.token != owner.token
                    || root.findViewWithTag(MARKER) == null) continue;
            if (root == active) return;
            active = root;
            // A menu can open a second dialog without returning focus to base.
            root.getViewTreeObserver().addOnWindowFocusChangeListener(focused -> {
                if (!focused) discover();
            });
            root.addOnAttachStateChangeListener(new View.OnAttachStateChangeListener() {
                @Override public void onViewAttachedToWindow(View v) {}
                @Override public void onViewDetachedFromWindow(View v) {
                    v.removeOnAttachStateChangeListener(this);
                    if (active == v) {
                        clear();
                        if (!base.hasWindowFocus()) discover();
                    }
                }
            });
            View panel = root.findViewWithTag("codeex.menu.panel");
            if (panel == null) setLevel(STEPS);
            else followMenu(root, panel);
            return;
        }
        // Retry at frame intervals until Fabric mounts the tagged modal.
        if (--framesLeft > 0) base.postOnAnimation(probe);
    }

    private void followMenu(View root, View panel) {
        ViewTreeObserver tree = root.getViewTreeObserver();
        tree.addOnPreDrawListener(new ViewTreeObserver.OnPreDrawListener() {
            @Override public boolean onPreDraw() {
                if (active != root || !panel.isAttachedToWindow()) {
                    if (tree.isAlive()) tree.removeOnPreDrawListener(this);
                } else {
                    // The native panel opacity already eases in and out. Use it
                    // continuously, including during an interrupted dismissal.
                    float opacity = Math.max(0f, Math.min(1f, panel.getAlpha()));
                    setLevel(Math.round(STEPS * opacity));
                }
                return true;
            }
        });
        root.invalidate();
    }
}

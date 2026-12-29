package com.dsh.mobile;

import android.app.Activity;
import android.text.Editable;
import android.view.View;
import android.view.inputmethod.BaseInputConnection;
import android.widget.EditText;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.UiThreadUtil;


public final class CompositionModule extends ReactContextBaseJavaModule {

    public CompositionModule(ReactApplicationContext context) {
        super(context);
        context.getClass();
    }

    private final boolean composingIn(View view) {
        Editable text;
        if (!(view instanceof EditText) || (text = ((EditText) view).getText()) == null) {
            return false;
        }
        int composingSpanStart = BaseInputConnection.getComposingSpanStart(text);
        int composingSpanEnd = BaseInputConnection.getComposingSpanEnd(text);
        if (composingSpanStart < 0 || composingSpanEnd <= composingSpanStart) {
            return false;
        }
        return isPinyinPending(text.subSequence(composingSpanStart, composingSpanEnd).toString());
    }

    public static final void a(Promise promise, CompositionModule compositionModule, Activity activity) {
        try {
            promise.resolve(Boolean.valueOf(compositionModule.composingIn(activity.getCurrentFocus())));
        } catch (Throwable unused) {
            promise.resolve(Boolean.FALSE);
        }
    }

    private final boolean isPinyinPending(String str) {
        if (str.length() == 0) {
            return false;
        }
        int length = str.length();
        boolean z = false;
        for (int i = 0; i < length; i++) {
            char cCharAt = str.charAt(i);
            if (('a' <= cCharAt && cCharAt < '{') || ('A' <= cCharAt && cCharAt < '[')) {
                z = true;
            } else if (cCharAt != '\'') {
                return false;
            }
        }
        return z;
    }

    @Override
    public String getName() {
        return "DSHComposition";
    }

    @ReactMethod
    public final void isComposing(Promise promise) {
        promise.getClass();
        Activity currentActivity = getReactApplicationContext().getCurrentActivity();
        if (currentActivity == null) {
            promise.resolve(Boolean.FALSE);
        } else {
            UiThreadUtil.runOnUiThread(() -> a(promise, this, currentActivity));
        }
    }
}

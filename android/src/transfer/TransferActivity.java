package app.codeex.mobile.transfer;

import android.app.Activity;
import android.content.*;
import android.content.pm.ProviderInfo;
import android.content.res.Configuration;
import android.database.Cursor;
import android.net.Uri;
import android.os.*;
import android.provider.OpenableColumns;
import android.view.Gravity;
import android.webkit.MimeTypeMap;
import android.widget.*;

import java.io.*;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Runs only while the Android picker and its granted URI are needed. */
public final class TransferActivity extends Activity {
    private static final int DOCUMENT = 1;
    private static final ExecutorService COPY = Executors.newSingleThreadExecutor();
    private TransferProvider.Session session;
    private boolean copying;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final Runnable watch = new Runnable() {
        @Override public void run() {
            if (TransferProvider.pending(session.file.id) != session) finish();
            else main.postDelayed(this, 200);
        }
    };

    @Override protected void onCreate(Bundle saved) {
        boolean dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
                == Configuration.UI_MODE_NIGHT_YES;
        setTheme(dark ? android.R.style.Theme_Material_NoActionBar : android.R.style.Theme_Material_Light_NoActionBar);
        super.onCreate(saved);
        session = TransferProvider.pending(getIntent().getStringExtra("session"));
        if (session == null) { finish(); return; }
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        page.setGravity(Gravity.CENTER);
        page.addView(new ProgressBar(this));
        TextView label = new TextView(this);
        label.setText(session.sending ? "正在准备发送文件…" : "正在保存文件…");
        label.setTextSize(17);
        label.setPadding(0, 24, 0, 24);
        page.addView(label);
        if (session.sending) {
            Button cancel = new Button(this);
            cancel.setText("取消");
            cancel.setOnClickListener(v -> finish());
            page.addView(cancel);
        }
        setContentView(page);
        if (saved != null) {
            copying = saved.getBoolean("copying");
            return;
        }
        Intent action = new Intent(session.sending ? Intent.ACTION_OPEN_DOCUMENT : Intent.ACTION_CREATE_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE);
        if (session.sending) action.setType("*/*");
        else {
            String name = session.file.name;
            int dot = name.lastIndexOf('.');
            String type = dot > 0 ? MimeTypeMap.getSingleton().getMimeTypeFromExtension(
                    name.substring(dot+1).toLowerCase(Locale.ROOT)) : null;
            action.setType(type == null ? "application/octet-stream" : type);
            action.putExtra(Intent.EXTRA_TITLE, name);
        }
        try { startActivityForResult(action, DOCUMENT); }
        catch (RuntimeException failed) { TransferProvider.completed(session, "io"); finish(); }
    }

    @Override protected void onSaveInstanceState(Bundle state) {
        state.putBoolean("copying", copying);
        super.onSaveInstanceState(state);
    }

    @Override protected void onResume() {
        super.onResume();
        if (session != null) main.post(watch);
    }

    @Override protected void onPause() {
        main.removeCallbacks(watch);
        super.onPause();
    }

    @Override protected void onDestroy() {
        // Once the user confirms a destination, let the background writer
        // finish even if the user returns to the conversation.
        if (isFinishing() && session != null && (!copying || session.sending)
                && TransferProvider.pending(session.file.id) == session)
            TransferProvider.completed(session, "cancelled");
        super.onDestroy();
    }

    @Override protected void onActivityResult(int request, int result, Intent intent) {
        super.onActivityResult(request, result, intent);
        if (request != DOCUMENT || session == null || copying) return;
        Uri document = intent == null ? null : intent.getData();
        if (result != RESULT_OK || document == null) {
            TransferProvider.completed(session, "cancelled");
            finish();
            return;
        }
        if (TransferProvider.pending(session.file.id) != session) { finish(); return; }
        copying = true;
        TransferProvider.Session job = session;
        Context app = getApplicationContext();
        COPY.execute(() -> copyDocument(app, job, document));
    }

    private static void copyDocument(Context app, TransferProvider.Session s, Uri uri) {
        String error = null;
        try {
            if (!"content".equals(uri.getScheme()) || uri.getAuthority() == null) throw new IOException();
            ProviderInfo provider = app.getPackageManager().resolveContentProvider(uri.getAuthority(), 0);
            if (provider != null && provider.applicationInfo.uid == android.os.Process.myUid()) throw new IOException();
            ContentResolver resolver = app.getContentResolver();
            if (s.sending) {
                String name = null;
                try (Cursor c = resolver.query(uri, new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE},
                        null, null, null)) {
                    if (c != null && c.moveToFirst()) {
                        int title = c.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                        int size = c.getColumnIndex(OpenableColumns.SIZE);
                        if (title != -1 && !c.isNull(title)) name = c.getString(title);
                        if (size != -1 && !c.isNull(size) && c.getLong(size) > TransferFile.LIMIT)
                            throw new TransferFile.Failure("too-large");
                    }
                }
                try (InputStream in = resolver.openInputStream(uri)) {
                    if (in == null) throw new IOException();
                    s.file.snapshot(in, name);
                }
            } else {
                try (OutputStream out = resolver.openOutputStream(uri, "wt")) {
                    if (out == null) throw new IOException();
                    s.file.save(out);
                }
            }
        } catch (TransferFile.Failure e) { error = e.code; }
        catch (Exception ignored) { error = "io"; }
        TransferProvider.completed(s, error);
    }
}

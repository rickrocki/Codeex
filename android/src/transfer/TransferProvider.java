package app.codeex.mobile.transfer;

import android.content.*;
import android.database.Cursor;
import android.net.Uri;
import android.os.*;
import android.util.Base64;
import org.json.JSONObject;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.List;

/**
 * In-process adapter for the bundled React Native BlobUtil module. Both the
 * provider and the Android picker activity are private to this application.
 * The only file identifiers accepted from JS are issued by this provider.
 */
public final class TransferProvider extends ContentProvider {
    private static final int IDLE = 15 * 60 * 1000;
    private static final Handler MAIN = new Handler(Looper.getMainLooper());
    private static Session current;
    private static final Runnable EXPIRE = () -> {
        synchronized (TransferProvider.class) { clear(); }
    };
    private static boolean cleaned;
    static final class Session {
        final TransferFile file;
        final boolean sending;
        volatile String status, error;
        Session(TransferFile file, boolean sending) {
            this.file = file;
            this.sending = sending;
            status = sending ? "waiting" : "writing";
        }
    }

    @Override public boolean onCreate() { return true; }

    private static void touch() {
        MAIN.removeCallbacks(EXPIRE);
        MAIN.postDelayed(EXPIRE, IDLE);
    }

    private static void clear() {
        MAIN.removeCallbacks(EXPIRE);
        if (current != null) current.file.close();
        current = null;
    }

    static synchronized Session pending(String id) {
        return current != null && current.file.id.equals(id) && "waiting".equals(current.status) ? current : null;
    }

    static synchronized void completed(Session s, String error) {
        if (current != s || s.error != null || !"waiting".equals(s.status)) return;
        s.error = error;
        s.status = s.sending ? "reading" : "done";
        if (!s.sending || error != null) s.file.close();
        touch();
    }

    private static void showPicker(Context context, Session s) {
        s.status = "waiting";
        Intent intent = new Intent(context, TransferActivity.class)
                .putExtra("session", s.file.id).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { context.startActivity(intent); }
        catch (RuntimeException e) { clear(); throw e; }
    }

    private static synchronized JSONObject call(Context app, Uri uri) throws Exception {
        List<String> path = uri.getPathSegments();
        String op = path.get(0);
        JSONObject response = new JSONObject();
        if ("pick".equals(op) || "create".equals(op)) {
            if (current != null) throw new TransferFile.Failure("busy");
            boolean pick = "pick".equals(op);
            File folder = new File(app.getCacheDir(), "codeex-transfer");
            if (!folder.isDirectory() && !folder.mkdir()) throw new IOException();
            if (!cleaned) {
                File[] old = folder.listFiles();
                if (old != null) for (File f : old)
                    if (f.getName().startsWith("transfer-") && f.getName().endsWith(".part")) f.delete();
                cleaned = true;
            }
            TransferFile file = new TransferFile(folder, pick ? null : uri.getQuery(),
                    pick ? 0 : Integer.parseInt(path.get(1)));
            current = new Session(file, pick);
            touch();
            if (pick) showPicker(app, current);
            return response.put("id", file.id);
        }

        if (current == null || !current.file.id.equals(path.get(1)))
            throw new TransferFile.Failure("cancelled");
        Session s = current;
        TransferFile file = s.file;
        touch();
        if ("close".equals(op)) {
            clear();
            return response;
        }
        if (s.error != null) {
            clear();
            throw new TransferFile.Failure(s.error);
        }
        if ("state".equals(op)) {
            if ("reading".equals(s.status)) response.put("id", file.id).put("name", file.name)
                    .put("size", file.size).put("sha256", file.sha256);
            if ("done".equals(s.status)) clear();
            return response.put("status", s.status);
        }
        if ("read".equals(op) && "reading".equals(s.status)) {
            byte[] bytes = file.read(Integer.parseInt(path.get(2)), Integer.parseInt(path.get(3)));
            return response.put("data", Base64.encodeToString(bytes, Base64.NO_WRAP));
        }
        if ("write".equals(op) && "writing".equals(s.status)) {
            String data = uri.getEncodedQuery();
            if (data == null || data.length() > ((TransferFile.CHUNK + 2) / 3) * 4)
                throw new TransferFile.Failure("invalid");
            file.write(Integer.parseInt(path.get(2)), Base64.decode(data, Base64.NO_WRAP));
            return response;
        }
        if ("finish".equals(op) && "writing".equals(s.status)) {
            file.verify(path.get(2));
            showPicker(app, s);
            return response;
        }
        throw new TransferFile.Failure("invalid");
    }

    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        if (!"r".equals(mode) || Binder.getCallingUid() != android.os.Process.myUid())
            throw new FileNotFoundException();
        return openPipeHelper(uri, getType(uri), null, null, (pipe, address, type, opts, arg) -> {
            String reply;
            try { reply = call(getContext(), address).toString(); }
            catch (TransferFile.Failure error) { reply = "{\"error\":\"" + error.code + "\"}"; }
            catch (Exception ignored) { reply = "{\"error\":\"io\"}"; }
            try (OutputStream out = new ParcelFileDescriptor.AutoCloseOutputStream(pipe)) {
                out.write(reply.getBytes(StandardCharsets.UTF_8));
            } catch (IOException ignored) { /* Reader was cancelled. */ }
        });
    }

    @Override public String getType(Uri uri) { return "application/json"; }
    @Override public Cursor query(Uri uri, String[] projection, String selection, String[] args, String order) {
        return null;
    }
    @Override public Uri insert(Uri uri, ContentValues values) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri uri, ContentValues values, String selection, String[] args) { return 0; }
    @Override public int delete(Uri uri, String selection, String[] args) { return 0; }
}

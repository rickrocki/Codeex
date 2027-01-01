package app.codeex.mobile.updates;

import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.Locale;
import javax.net.ssl.HttpsURLConnection;

/** A public Gitee Releases feed. Never uses chat, relay, device or account credentials. */
final class Release {
    static final String PKG = "app.codeex.mobile";
    static final long MAX_APK = 300L * 1024 * 1024;
    final String repo, name, file, sha, notes;
    final int code;
    final long size;

    static final class Problem extends IOException {
        Problem(String message) { super(message); }
    }
    static String repository(String text) throws Problem {
        String value = text.trim().replaceFirst("(?i)^https://gitee\\.com/", "").replaceFirst("/+$", "");
        if (value.endsWith(".git")) value = value.substring(0, value.length()-4);
        if (!value.matches("[A-Za-z0-9][A-Za-z0-9_-]{0,63}/[A-Za-z0-9_.-]{1,100}")
                || value.endsWith("/.") || value.endsWith("/..") || value.split("/")[0].contains("--")) {
            throw new Problem("请填写 Gitee 用户名和仓库名，例如 owner/Pilot。");
        }
        return value;
    }
    Release(String source, String json) throws Problem {
        repo = repository(source);
        try {
            JSONObject data = new JSONObject(json);
            if (data.getInt("schema") != 1 || !PKG.equals(data.getString("packageId"))) throw new IllegalArgumentException();
            code = data.getInt("versionCode");
            name = data.getString("versionName");
            sha = data.getString("sha256").toLowerCase(Locale.ROOT);
            size = data.getLong("size");
            file = data.getString("apk");
            notes = data.optString("notes","").trim();
            if (code <= 0 || code >= 2100000000 || !name.matches("[A-Za-z0-9][A-Za-z0-9.+_-]{0,79}")
                    || !sha.matches("[a-f0-9]{64}") || size < 1 || size > MAX_APK ||
                    !file.matches("(?:Pilot|Codeex)-[a-zA-Z0-9._-]{1,110}\\.apk") || notes.length() > 4096)
                throw new IllegalArgumentException();
        } catch (Exception e) {
            throw new Problem("更新清单不符合 Pilot 格式，请检查发布文件。");
        }
    }
    static String asset(String source, String tag, String item) throws Problem {
        return "https://gitee.com/" + repository(source) + "/releases/download/" + tag + "/" + item;
    }

    static boolean hasFile(JSONArray files, String name) {
        for (int i = 0; i < files.length(); i++) {
            JSONObject file = files.optJSONObject(i);
            if (file != null && name.equals(file.optString("name"))) return true;
        }
        return false;
    }

    // Both platforms share Latest. Compare numeric version parts within Android only.
    static JSONObject select(JSONArray releases) {
        JSONObject best = null;
        int highest = -1;
        for (int i = 0; i < releases.length(); i++) {
            JSONObject row = releases.optJSONObject(i);
            if (row == null || row.optBoolean("prerelease", true) || row.optBoolean("draft")) continue;
            String tag = row.optString("tag_name");
            JSONArray files = row.optJSONArray("assets");
            if (!tag.matches("v[1-9][0-9]{0,3}\\.(0|[1-9][0-9]{0,3})") || files == null
                    || !hasFile(files, "codeex-update.json")) continue;
            int dot = tag.indexOf('.');
            int version = Integer.parseInt(tag.substring(1, dot)) * 10000 + Integer.parseInt(tag.substring(dot+1));
            if (version > highest) {
                highest = version;
                best = row;
            }
        }
        return best;
    }

    static boolean permitted(URL url) {
        String host = url.getHost().toLowerCase(Locale.ROOT);
        return "https".equals(url.getProtocol()) && url.getUserInfo() == null
                && (url.getPort() == -1 || url.getPort() == 443)
                && ("gitee.com".equals(host) || "foruda.gitee.com".equals(host));
    }
    interface Progress { void update(int percent); }
    static void fetch(String link, OutputStream out, long limit, Progress progress) throws IOException {
        URL url = new URL(link);
        for (int hops = 0; hops <= 5; ++hops) {
            if (!permitted(url)) throw new Problem("下载地址不属于 Gitee，已停止。");
            HttpsURLConnection conn = (HttpsURLConnection)url.openConnection();
            conn.setRequestProperty("User-Agent","Pilot-Android-Updates");
            conn.setRequestProperty("Accept-Encoding","identity");
            conn.setInstanceFollowRedirects(false);
            conn.setUseCaches(false);
            conn.setConnectTimeout(12000);
            conn.setReadTimeout(25000);
            try {
                int status = conn.getResponseCode();
                if (status == 301 || status == 302 || status == 303 || status == 307 || status == 308) {
                    String next = conn.getHeaderField("Location");
                    if (next == null) throw new Problem("Gitee 下载链接无效。");
                    url = new URL(url, next);
                    continue;
                }
                if (status == 404) throw new Problem("未找到发布文件。请确认仓库公开，且正式版本已上传更新清单和安装包。");
                if (status == 429 || status == 403) throw new Problem("Gitee 暂时限制了访问，请稍后重试。");
                if (status != 200) throw new Problem("Gitee 暂时不可用，请稍后重试。");
                if (conn.getContentLengthLong() > limit) throw new Problem("文件超过预期大小，已停止。");
                try (InputStream in = conn.getInputStream()) {
                    byte[] buffer = new byte[32768];
                    long total = 0;
                    int last = -1, n;
                    while ((n=in.read(buffer)) != -1) {
                        if (Thread.currentThread().isInterrupted()) throw new InterruptedIOException();
                        if ((total += n) > limit) throw new Problem("文件大小不符，已停止。");
                        out.write(buffer, 0, n);
                        if (progress != null) {
                            int percent = (int)(total * 100 / limit);
                            if (percent != last) progress.update(last = percent);
                        }
                    }
                }
                return;
            } finally { conn.disconnect(); }
        }
        throw new Problem("Gitee 重定向次数过多。");
    }
    static Release check(String repo) throws IOException {
        ByteArrayOutputStream data = new ByteArrayOutputStream();
        try {
            for (int page = 1; page <= 5; page++) {
                data.reset();
                fetch("https://gitee.com/api/v5/repos/" + repository(repo)
                        + "/releases?per_page=100&page=" + page, data, 2097152, null);
                JSONArray rows = new JSONArray(data.toString("UTF-8"));
                JSONObject row = select(rows);
                if (row == null) {
                    if (rows.length() < 100) break;
                    continue;
                }
                String tag = row.getString("tag_name");
                data.reset();
                fetch(asset(repo, tag, "codeex-update.json"), data, 32768, null);
                Release release = new Release(repo, data.toString("UTF-8"));
                if (!tag.equals(release.name) || !hasFile(row.getJSONArray("assets"), release.file))
                    throw new Problem("更新清单与 Gitee 发行版不匹配。");
                return release;
            }
        } catch (org.json.JSONException invalid) {
            throw new Problem("无法读取 Gitee 发行版列表。");
        }
        throw new Problem("未找到安卓正式版。");
    }
    static int flags() { return Build.VERSION.SDK_INT >= 28 ? PackageManager.GET_SIGNING_CERTIFICATES : PackageManager.GET_SIGNATURES; }
    static long version(PackageInfo info) { return Build.VERSION.SDK_INT >= 28 ? info.getLongVersionCode() : info.versionCode; }
    static Signature[] signers(PackageInfo info) {
        return Build.VERSION.SDK_INT >= 28 ? (info.signingInfo == null ? null : info.signingInfo.getApkContentsSigners()) : info.signatures;
    }
    static PackageInfo local(Context ctx) {
        try { return ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), flags()); }
        catch (PackageManager.NameNotFoundException ex) { throw new IllegalStateException(); }
    }
    static File apk(Context ctx) { return new File(ctx.getCacheDir(),"codeex-update.apk"); }

    void verify(Context ctx, File candidate) throws Exception {
        if (candidate.length() != size) throw new Problem("安装包不完整，请重新下载。");
        MessageDigest hash = MessageDigest.getInstance("SHA-256");
        byte[] buf = new byte[65536];
        try (InputStream in = new FileInputStream(candidate)) {
            int n;
            while ((n=in.read(buf)) != -1) hash.update(buf,0,n);
        }
        StringBuilder hex = new StringBuilder();
        for (byte b : hash.digest()) hex.append(String.format(Locale.ROOT,"%02x",b & 255));
        if (!sha.contentEquals(hex)) throw new Problem("文件校验失败，请重新检查版本。");
        PackageInfo current = local(ctx);
        PackageInfo incoming = ctx.getPackageManager().getPackageArchiveInfo(candidate.getAbsolutePath(),flags());
        if (!PKG.equals(current.packageName) || incoming == null || !PKG.equals(incoming.packageName) || version(incoming) != code ||
                !name.equals(incoming.versionName) || version(current) >= code)
            throw new Problem("包名或版本不匹配，无法安装。");
        Signature[] a = signers(current), b = signers(incoming);
        if (a == null || b == null || a.length != 1 || b.length != 1 || !a[0].equals(b[0]))
            throw new Problem("安装包签名与当前 Pilot 不一致，已停止安装。");
    }
    void download(Context ctx, Progress progress) throws Exception {
        File target = apk(ctx);
        if (target.isFile() && target.length() == size) {
            try { verify(ctx,target); return; } catch (Problem ignored) {}
        }
        File temp = File.createTempFile("codeex-", ".apk",ctx.getCacheDir());
        try {
            try (OutputStream out = new BufferedOutputStream(new FileOutputStream(temp))) {
                fetch(asset(repo,name,file),out,size,progress);
            }
            verify(ctx,temp);
            if (!temp.renameTo(target)) throw new Problem("本机空间不足，无法保存安装包。");
        } finally { if (temp.exists()) temp.delete(); }
    }
}

package app.codeex.mobile.transfer;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.UUID;

/** A bounded snapshot. Remote names are display strings and never local paths. */
final class TransferFile implements Closeable {
    static final int LIMIT = 128 * 1024 * 1024, CHUNK = 256 * 1024;
    static final class Failure extends IOException {
        final String code;
        Failure(String code) { this.code = code; }
    }
    final String id = UUID.randomUUID().toString();
    private final File cache;
    private volatile boolean closed;
    private int written;
    int size;
    String name, sha256;

    TransferFile(File folder, String filename, int bytes) throws IOException {
        if (bytes < 0) throw new Failure("invalid");
        if (bytes > LIMIT) throw new Failure("too-large");
        size = bytes;
        name = safeName(filename);
        cache = File.createTempFile("transfer-", ".part", folder);
    }

    private static MessageDigest digest() throws IOException {
        try { return MessageDigest.getInstance("SHA-256"); }
        catch (Exception e) { throw new IOException(); }
    }

    static String safeName(String value) {
        if (value == null) return "文件";
        value = value.replaceAll("[\\\\/:*?\"<>|\\p{Cc}\\p{Cf}]", "_")
                .trim().replaceAll("^[. ]+|[. ]+$", "");
        if (value.isEmpty()) return "文件";
        if (value.getBytes(StandardCharsets.UTF_8).length <= 220) return value;
        int dot = value.lastIndexOf('.');
        String ext = dot > 0 && value.length() - dot <= 16 ? value.substring(dot) : "";
        int chars = Math.min((220 - ext.getBytes(StandardCharsets.UTF_8).length) / 4,
                value.codePointCount(0, value.length() - ext.length()));
        return value.substring(0, value.offsetByCodePoints(0, chars)) + ext;
    }

    private static String hex(byte[] bytes) {
        String digits = "0123456789abcdef";
        StringBuilder result = new StringBuilder(64);
        for (byte b : bytes) result.append(digits.charAt((b & 255) >> 4)).append(digits.charAt(b & 15));
        return result.toString();
    }

    private void check() throws Failure { if (closed) throw new Failure("cancelled"); }

    // Read once, since a document provider need not be seekable or report a size.
    void snapshot(InputStream in, String label) throws IOException {
        check();
        MessageDigest hash = digest();
        byte[] buffer = new byte[64 * 1024];
        try (OutputStream out = new FileOutputStream(cache)) {
            int n;
            while ((n = in.read(buffer)) != -1) {
                check();
                if (n > LIMIT - written) throw new Failure("too-large");
                out.write(buffer, 0, n);
                hash.update(buffer, 0, n);
                written += n;
            }
        } finally { if (closed) cache.delete(); }
        check();
        size = written;
        name = safeName(label);
        sha256 = hex(hash.digest());
    }

    byte[] read(int offset, int count) throws IOException {
        check();
        if (sha256 == null || offset < 0 || count < 0 || count > CHUNK || offset > size - count)
            throw new Failure("invalid");
        byte[] result = new byte[count];
        try (RandomAccessFile in = new RandomAccessFile(cache, "r")) {
            in.seek(offset);
            in.readFully(result);
        }
        return result;
    }

    void write(int offset, byte[] chunk) throws IOException {
        check();
        if (sha256 != null || offset != written || chunk.length == 0 || chunk.length > CHUNK ||
                chunk.length > size - written) throw new Failure("invalid");
        try (RandomAccessFile out = new RandomAccessFile(cache, "rw")) {
            if (out.length() != written) throw new Failure("io");
            out.seek(written);
            out.write(chunk);
        }
        written += chunk.length;
    }

    void verify(String expected) throws IOException {
        check();
        if (sha256 != null || written != size || cache.length() != size) throw new Failure("checksum");
        // Verify the bytes actually present in the temporary file before
        // requesting a user-selected destination.
        MessageDigest hash = digest();
        try (InputStream in = new FileInputStream(cache)) {
            byte[] buffer = new byte[64 * 1024];
            int n;
            while ((n = in.read(buffer)) != -1) hash.update(buffer, 0, n);
        }
        if (!hex(hash.digest()).equals(expected)) throw new Failure("checksum");
        sha256 = expected;
    }

    void save(OutputStream out) throws IOException {
        check();
        if (sha256 == null || cache.length() != size) throw new Failure("invalid");
        try (InputStream in = new FileInputStream(cache)) {
            byte[] buffer = new byte[64 * 1024];
            int n;
            while ((n = in.read(buffer)) != -1) {
                check();
                out.write(buffer, 0, n);
            }
            out.flush();
        }
    }

    @Override public void close() {
        closed = true;
        cache.delete();
    }
}

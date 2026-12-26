package app.codeex.mobile.transfer;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.security.MessageDigest;
import java.util.*;

public final class TransferFileTest {
    interface Action { void run() throws Exception; }

    private static void fails(String code, Action action) throws Exception {
        try {
            action.run();
            throw new AssertionError("Expected " + code);
        } catch (TransferFile.Failure error) {
            assert error.code.equals(code) : error.code;
        }
    }

    private static String digest(byte[] bytes) throws Exception {
        StringBuilder hex = new StringBuilder();
        for (byte b : MessageDigest.getInstance("SHA-256").digest(bytes))
            hex.append(String.format(Locale.ROOT, "%02x", b));
        return hex.toString();
    }

    public static void main(String[] args) throws Exception {
        File dir = new File(args[0]);
        assert dir.mkdir();
        String name = "合同 📎.docx";
        byte[] original = new byte[TransferFile.CHUNK + 19];
        new Random(7).nextBytes(original);
        String expected = digest(original);

        try (TransferFile a = new TransferFile(dir, null, 0);
             TransferFile b = new TransferFile(dir, name, original.length)) {
            assert !a.id.equals(b.id);
            a.snapshot(new ByteArrayInputStream(original), name);
            assert a.name.equals(name) && a.size == original.length && a.sha256.equals(expected);
            fails("invalid", () -> a.read(-1, 1));
            fails("invalid", () -> a.read(0, original.length));
            fails("invalid", () -> a.read(original.length, 1));
            fails("invalid", () -> b.write(2, new byte[]{1}));
            fails("invalid", () -> b.write(0, original));
            b.write(0, a.read(0, TransferFile.CHUNK));
            fails("invalid", () -> b.write(0, new byte[]{1}));
            fails("checksum", () -> b.verify(expected));
            b.write(TransferFile.CHUNK, a.read(TransferFile.CHUNK, 19));
            fails("checksum", () -> b.verify(digest(new byte[0])));
            fails("invalid", () -> b.save(new ByteArrayOutputStream()));
            b.verify(expected);
            ByteArrayOutputStream saved = new ByteArrayOutputStream();
            b.save(saved);
            assert Arrays.equals(original, saved.toByteArray());
            a.close();
            fails("cancelled", () -> a.read(0, 1));
        }
        assert dir.list().length == 0;

        try (TransferFile damaged = new TransferFile(dir, "update.apk", 1)) {
            damaged.write(0, new byte[]{7});
            Files.write(dir.listFiles()[0].toPath(), new byte[]{9});
            fails("checksum", () -> damaged.verify(digest(new byte[]{7})));
        }
        try (TransferFile empty = new TransferFile(dir, "空.pdf", 0)) {
            empty.verify(digest(new byte[0]));
            ByteArrayOutputStream saved = new ByteArrayOutputStream();
            empty.save(saved);
            assert saved.size() == 0;
        }
        fails("too-large", () -> new TransferFile(dir, name, 134217729));
        fails("invalid", () -> new TransferFile(dir, name, -1));
        assert TransferFile.safeName("...").equals("文件");
        assert !TransferFile.safeName("../../a\\b\u202E.txt").matches(".*[/\\\\\u202E].*");
        String longName = TransferFile.safeName(String.join("", Collections.nCopies(90, "📎")) + ".docx");
        assert longName.endsWith(".docx") && longName.getBytes(StandardCharsets.UTF_8).length <= 220;
        assert dir.list().length == 0;
    }
}

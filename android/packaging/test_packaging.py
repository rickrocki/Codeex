"""Pilot package, identity, local signing and native dependency checks."""
import contextlib
import io
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from argparse import Namespace
from unittest.mock import patch
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import build_codeex
import release_feed
from build_codeex import build, signing


class TestPackage(unittest.TestCase):
    def test_unsigned_forbids_signing_options(self):
        for extra in (["--test-key"], ["--init-key"], ["--keystore", "example.p12"]):
            with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
                build_codeex.arguments(["--output", "pilot.apk", "--unsigned", *extra])

    def test_only_release_signatures_are_publishable(self):
        for report in (dict(signed=[], certificateSha256=None, testCertificate=False),
                       dict(signed=["v2", "v3"], certificateSha256="0"*64, testCertificate=True)):
            with self.assertRaises(ValueError):
                release_feed.metadata(None, report, "")

    def test_identity(self):
        self.assertEqual(build.PACKAGE, "app.codeex.mobile")
        for code, version in [(612, "v1.0"), (622, "v1.10"), (623, "v2.0"), (631, "v2.8"), (632, "v2.9")]:
            self.assertEqual(build.version_name(code), version)
        for invalid in (603, 2100000000, "631"):
            with self.assertRaises(ValueError):
                build.version_name(invalid)

    def test_host_metadata_tracks_build_number(self):
        with tempfile.TemporaryDirectory() as temp, patch.object(build.shutil, "copytree") as copy:
            source = Path(temp) / "src"
            def stage_config(folder, dest):
                if folder.name == "smali":
                    config = Path("com/dsh/mobile/BuildConfig.smali")
                    (dest / config).parent.mkdir(parents=True)
                    (dest / config).write_bytes((folder / config).read_bytes())
            copy.side_effect = stage_config
            build.stage_android(source, 632)
            self.assertIn("versionName: v2.9", (source / "apktool.yml").read_text(encoding="utf-8"))
            config = (source / "smali/com/dsh/mobile/BuildConfig.smali").read_text(encoding="utf-8")
            self.assertIn("VERSION_CODE:I = 0x278", config)
            self.assertIn('VERSION_NAME:Ljava/lang/String; = "v2.9"', config)

    def test_native_libraries(self):
        reference = json.loads((build.ROOT / "native-api.json").read_text(encoding="utf-8"))
        libs = build.MAIN / "jniLibs"
        actual = {"lib/" + path.relative_to(libs).as_posix(): build.digest(path) for path in libs.rglob("*.so")}
        self.assertEqual(len(actual), 34)
        self.assertEqual(actual, reference["libraries"])
        self.assertEqual(build.digest(build.TOOLS / "apktool.jar"), build.APKTOOL_SHA256)

    def test_manifest(self):
        tree = ElementTree.parse(build.MAIN / "AndroidManifest.xml")
        self.assertEqual(tree.getroot().attrib["package"], build.PACKAGE)
        names = {node.get("{http://schemas.android.com/apk/res/android}name") for node in tree.iter()}
        self.assertNotIn("android.permission.RECORD_AUDIO", names)
        self.assertIn("app.codeex.mobile.UPDATES", names)
        self.assertIn("com.dsh.mobile.TaskKeepAliveService", names)

    def test_local_pin(self):
        with tempfile.TemporaryDirectory() as temp, patch.object(signing, "SIGNING_DIR", Path(temp)):
            signing.verify_pin("a"*64)
            signing.verify_pin("a"*64)
            with self.assertRaises(ValueError):
                signing.verify_pin("b"*64)

    @unittest.skipUnless(os.name == "nt", "Windows signing store")
    def test_key_reuse(self):
        opts = Namespace(keystore=None, test_key=False, init_key=True)
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            with patch.object(signing, "SIGNING_DIR", folder / "signing"):
                path, pw = signing.signing_key(opts)
                certificate = build.digest(path)
                opts.init_key = False
                reopened, pw2 = signing.signing_key(opts)
                self.assertEqual(certificate, build.digest(reopened))
                self.assertTrue(pw == pw2)
                self.assertFalse(pw.encode() in (folder / "signing" / "password.dpapi").read_bytes())
                signing.run(signing.java_tool("keytool"), "-list", "-alias", signing.ALIAS, "-keystore", reopened,
                          "-storepass:env", signing.PASS_VAR, password=pw2)


if __name__ == "__main__":
    unittest.main()

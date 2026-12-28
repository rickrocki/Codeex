"""Offline tests. The integrated APK test uses CODEEX_TEST_APK if explicitly set."""

import io
import json
import os
import struct
import sys
import tempfile
import unittest
import zipfile
from argparse import Namespace
from pathlib import Path
from unittest.mock import patch

sys.dont_write_bytecode = True
import build
import variant as v
import icons


def dex_classes(data):
    """Read only class definitions. Cross-DEX references are not definitions."""
    strings, types = (struct.unpack_from("<I", data, at)[0] for at in (60, 68))
    count, start = struct.unpack_from("<II", data, 96)
    names = set()
    for index in range(count):
        typ, = struct.unpack_from("<I", data, start + index * 32)
        string, = struct.unpack_from("<I", data, types + typ * 4)
        offset, = struct.unpack_from("<I", data, strings + string * 4)
        while data[offset] & 128:
            offset += 1
        names.add(data[offset + 1:data.index(b"\0", offset + 1)])
    return names


class TestPackage(unittest.TestCase):
    def test_album_rejects_unknown_base_strings(self):
        with tempfile.TemporaryDirectory() as folder:
            apk = Path(folder) / "example.apk"
            with zipfile.ZipFile(apk, "w") as z:
                z.writestr("classes.dex", b"dex\n037\0")
            with self.assertRaisesRegex(ValueError, "album strings"):
                build.album_dex(apk, None, Path(folder))

    def test_unsigned_forbids_signing_options(self):
        for field in ("test_key", "init_key", "keystore"):
            opts = Namespace(unsigned=True, test_key=False, init_key=False, keystore=None)
            setattr(opts, field, True)
            with self.assertRaisesRegex(ValueError, "Unsigned builds"):
                build.build(opts)

    def test_unsigned_not_publishable(self):
        import importlib.util
        spec = importlib.util.spec_from_file_location("release_feed", Path(__file__).resolve().parents[1] / "release_feed.py")
        feed = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(feed)
        with self.assertRaisesRegex(ValueError, "Unsigned builds"):
            feed.metadata(None, {"signed": [], "certificateSha256": None, "testCertificate": False}, "")

    def test_identity(self):
        self.assertNotEqual(v.BASE_PACKAGE, v.PACKAGE)
        self.assertEqual(v.version_name(604), "0.5.183-codeex.1")
        self.assertEqual(v.version_name(611), "0.5.183-codeex.8")
        self.assertEqual(v.version_name(612), "v1.0")
        self.assertEqual(v.version_name(613), "v1.1")
        self.assertEqual(v.version_name(622), "v1.10")
        self.assertEqual(v.version_name(623), "v2.0")
        self.assertEqual(v.version_name(624), "v2.1")
        with self.assertRaises(ValueError):
            v.version_name(v.BASE_BUILD)
        self.assertNotIn(".MainActivity", v.SUFFIXES)
        self.assertNotIn(".MainApplication", v.SUFFIXES)

    def test_icons(self):
        from xml.etree import ElementTree as ET

        namespace = "{http://schemas.android.com/apk/res/android}"
        for density, dim in zip(icons.DENSITIES, (48, 72, 96, 144, 192)):
            raw = (icons.ROOT / ("mipmap-" + density) / "ic_codeex.png").read_bytes()
            self.assertEqual(raw[:8], b"\x89PNG\r\n\x1a\n")
            self.assertEqual(int.from_bytes(raw[16:20], "big"), dim)
            self.assertEqual(int.from_bytes(raw[20:24], "big"), dim)
        foreground = ET.parse(icons.ROOT / "drawable" / "codeex_fg.xml")
        monochrome = ET.parse(icons.ROOT / "drawable" / "codeex_mono.xml")
        paths = lambda image: [p.get(namespace + "pathData") for p in image.findall("group/path")]
        self.assertEqual(paths(foreground), paths(monochrome))
        self.assertEqual(len(paths(foreground)), 2)

    def test_branding(self):
        from PIL import Image, ImageOps

        images = icons.branding_icons()

        def png(name):
            with Image.open(io.BytesIO(images[f"res/{name}.png"])) as image:
                return image.copy()

        self.assertEqual(len(images), 17)
        for idx, scale in enumerate((1, 1.5, 2, 3, 4)):
            day, night = png(icons.SPLASH_DAY[idx]), png(icons.SPLASH_NIGHT[idx])
            self.assertEqual(day.size, (int(288 * scale),) * 2)
            self.assertEqual(day.getchannel("A"), night.getchannel("A"))
            self.assertEqual(ImageOps.invert(day.convert("RGB")), night.convert("RGB"))
            self.assertTrue(all(int(48 * scale) <= p <= int(240 * scale) for p in day.getbbox()))
            status = png(icons.NOTIFICATION[idx])
            self.assertEqual(status.size, (int(24 * scale),) * 2)
            self.assertEqual(status.getextrema(), ((255, 255),) * 3 + ((0, 255),))
        self.assertEqual(png(icons.LOGO[0]).size, (384, 384))
        self.assertEqual(ImageOps.invert(png(icons.LOGO[0])), png(icons.LOGO[1]))

    @unittest.skipUnless(os.name == "nt", "Windows signing store")
    def test_key_reuse(self):
        opts = Namespace(keystore=None, test_key=False, init_key=True)
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            with patch.object(build, "SIGNING_DIR", folder / "signing"):
                path, pw = build.signing_key(opts, folder)
                certificate = v.file_digest(path)
                opts.init_key = False
                reopened, pw2 = build.signing_key(opts, folder)
                self.assertEqual(certificate, v.file_digest(reopened))
                self.assertTrue(pw == pw2)
                self.assertFalse(pw.encode() in (folder / "signing" / "password.dpapi").read_bytes())
                build.run(build.java_tool("keytool"), "-list", "-alias", build.ALIAS, "-keystore", reopened,
                          "-storepass:env", build.PASS_VAR, password=pw2)

    @unittest.skipUnless(os.environ.get("CODEEX_TEST_APK"), "Set CODEEX_TEST_APK to the original base.apk")
    def test_full_package(self):
        base = Path(os.environ["CODEEX_TEST_APK"])
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            bundle = folder / "fixture.hbc"
            with zipfile.ZipFile(base) as source:
                bundle.write_bytes(source.read(v.BUNDLE))
            out = folder / "smoke.apk"
            opts = Namespace(base=base, bundle=bundle, output=out, build=v.V1_BUILD + 1,
                             report=folder / "check.json", test_key=True, keystore=None, alias=build.ALIAS,
                             android_jar=None, build_tools=None, fetch_tools=False, codeex_updates=True)
            result = build.build(opts)
            self.assertEqual(result["bundleSha256"], v.BUNDLE_DIGEST)
            self.assertTrue(result["testCertificate"])
            self.assertEqual(result["signed"], ["v2", "v3"])
            self.assertEqual(result["caseSensitiveEntriesPreserved"], 14)
            with zipfile.ZipFile(out) as signed, zipfile.ZipFile(base) as source:
                self.assertNotIn("res/Pi.gif", signed.namelist())
                for name in source.namelist():
                    if name == "classes.dex":
                        code = signed.read(name)
                        self.assertNotIn(b"AI-HUB", code)
                        self.assertIn("相册/Pilot/".encode(), code)
                        original = dex_classes(source.read(name))
                        primary = dex_classes(code)
                        components = dex_classes(signed.read("classes3.dex"))
                        monitor = b"Lcom/dsh/mobile/TaskKeepAliveService;"
                        self.assertEqual(original - primary, {monitor})
                        self.assertFalse(primary - original)
                        self.assertEqual(original & components, {monitor})
                        self.assertIn(b"Lcom/dsh/mobile/QuestionIsland;", components)
                    elif name.startswith("lib/") or name.endswith(".dex"):
                        self.assertEqual(v.digest(source.read(name)), v.digest(signed.read(name)))
                for density, regular, round_icon in zip(icons.DENSITIES, icons.NORMAL, icons.ROUND):
                    png = (icons.ROOT / ("mipmap-" + density) / "ic_codeex.png").read_bytes()
                    for icon in (regular, round_icon):
                        self.assertEqual(signed.read(f"res/{icon}.png"), png)
                for name, image in icons.branding_icons().items():
                    self.assertNotEqual(source.read(name), image)
                    self.assertEqual(signed.read(name), image)
                meta = json.loads(signed.read(v.METADATA))
                self.assertEqual(meta["nativeBuild"], v.V1_BUILD + 1)
                self.assertEqual(meta["packageId"], v.PACKAGE)
                self.assertEqual(meta["embeddedJsSha256"], v.BUNDLE_DIGEST)
            with self.assertRaises(ValueError):
                build.build(opts)


if __name__ == "__main__":
    unittest.main()

"""Windows signing store and optional SDK provisioning for local Pilot builds."""
import ctypes
import os
import secrets
import shutil
import subprocess
import tempfile
import urllib.request
import zipfile
from pathlib import Path

from build import digest, java_tool, require

SDK_URL = "https://dl.google.com/android/repository/build-tools_r37_windows.zip"
SDK_SHA256 = "68075aa319ed8a01cf1a565ed1e61a3c1a801dd49191c35851248dc293c33b1a"
SDK_VERSION = "37.0.0"
EXE = ".exe" if os.name == "nt" else ""
ALIAS = "codeex"
PASS_VAR = "CODEEX_SIGNING_PASSWORD"
SIGNING_DIR = Path(os.environ.get("LOCALAPPDATA", Path.home() / ".local" / "share")) / "Codeex" / "signing"
BUILD_TOOLS = SIGNING_DIR.parent / "build-tools" / SDK_VERSION


def run(*args, password=None):
    env = os.environ.copy()
    if password is not None:
        env[PASS_VAR] = password
    else:
        env.pop(PASS_VAR, None)
    result = subprocess.run(
        [str(item) for item in args], cwd=None, stdin=subprocess.DEVNULL, capture_output=True,
        encoding="utf-8", errors="replace", timeout=150, env=env,
    )
    if result.returncode != 0:
        name = Path(args[0]).stem
        if password is not None:
            raise RuntimeError(f"{name} could not complete signing. Check the signing directory and JDK.")
        raise RuntimeError(f"{name} exited with code {result.returncode}: {(result.stderr or result.stdout)[-500:]}")
    return result.stdout


def tools_dir(path, fetch):
    if path is not None:
        directory = path.resolve()
    elif os.environ.get("CODEEX_BUILD_TOOLS"):
        directory = Path(os.environ["CODEEX_BUILD_TOOLS"]).resolve()
    else:
        directory = BUILD_TOOLS
        for env in ("ANDROID_SDK_ROOT", "ANDROID_HOME"):
            if os.environ.get(env):
                sdk = Path(os.environ[env]) / "build-tools" / SDK_VERSION
                if sdk.is_dir():
                    directory = sdk
                    break
    if fetch and not directory.is_dir():
        require(os.name == "nt" and directory == BUILD_TOOLS, "Automatic SDK setup targets the Codeex Windows cache only")
        directory.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(prefix="sdk-", dir=directory.parent) as root:
            archive = Path(root) / "tools.zip"
            with urllib.request.urlopen(SDK_URL, timeout=150) as source, archive.open("xb") as f:
                shutil.copyfileobj(source, f)
            require(digest(archive) == SDK_SHA256, "Build Tools checksum mismatch")
            with zipfile.ZipFile(archive) as sdk:
                for filename in ["aapt2.exe", "zipalign.exe", "libwinpthread-1.dll", "lib/apksigner.jar", "lib/d8.jar", "NOTICE.txt",
                                 "source.properties"]:
                    sdk.extract("android-37.0/" + filename, root)
            (Path(root) / "android-37.0").rename(directory)
    tools = (directory / ("aapt2" + EXE), directory / ("zipalign" + EXE), directory / "lib" / "apksigner.jar")
    require(all(p.is_file() for p in tools), "Supply --build-tools <SDK build-tools directory> or --fetch-tools on Windows")
    return tools


def dpapi(data, protect):
    """Bind the generated local signing password to the current Windows account."""
    from ctypes import wintypes

    class Blob(ctypes.Structure):
        _fields_ = [("length", wintypes.DWORD), ("data", ctypes.c_void_p)]

    raw = ctypes.create_string_buffer(data)
    src = Blob(len(data), ctypes.addressof(raw))
    dst = Blob()
    api = ctypes.WinDLL("crypt32", use_last_error=True)
    operation = api.CryptProtectData if protect else api.CryptUnprotectData
    operation.argtypes = [ctypes.POINTER(Blob), ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p,
                          ctypes.c_void_p, wintypes.DWORD, ctypes.POINTER(Blob)]
    operation.restype = wintypes.BOOL
    if not operation(ctypes.byref(src), None, None, None, None, 1, ctypes.byref(dst)):
        raise ctypes.WinError(ctypes.get_last_error())
    try:
        return ctypes.string_at(dst.data, dst.length)
    finally:
        ctypes.memset(dst.data, 0, dst.length)
        free = ctypes.WinDLL("kernel32").LocalFree
        free.argtypes = [ctypes.c_void_p]
        free.restype = ctypes.c_void_p
        free(dst.data)


def generate_key(path, password):
    require(not path.exists(), "Refusing to overwrite a signing key")
    run(java_tool("keytool"), "-genkeypair", "-alias", ALIAS, "-keyalg", "RSA", "-keysize", "3072",
        "-validity", "10000", "-dname", "CN=Codeex Local", "-storetype", "PKCS12", "-keystore", path,
        "-storepass:env", PASS_VAR, "-noprompt", password=password)


def signing_key(options):
    if options.keystore:
        password = os.environ.get(PASS_VAR)
        require(options.keystore.is_file() and password, "Provide an existing keystore and CODEEX_SIGNING_PASSWORD")
        return options.keystore.resolve(), password
    require(os.name == "nt", "Use --keystore on this operating system")
    directory = SIGNING_DIR
    path = directory / "codeex.p12"
    context = directory / "password.dpapi"
    if not directory.exists():
        require(options.init_key, "No local signing key. Restore the original key or use --init-key on the first build.")
        directory.parent.mkdir(exist_ok=True, parents=True)
        with tempfile.TemporaryDirectory(prefix=".new-key-", dir=directory.parent) as root:
            new = Path(root) / "signing"
            new.mkdir()
            password = secrets.token_urlsafe(42)
            (new / context.name).write_bytes(dpapi(password.encode(), True))
            generate_key(new / path.name, password)
            new.rename(directory)
    require(path.is_file() and context.is_file(), "Incomplete signing folder. Restore it before building.")
    return path, dpapi(context.read_bytes(), False).decode()



def sign(options, aligned, signed, signer):
    key, password = signing_key(options)
    run(java_tool("java"), "-jar", signer, "sign", "--ks", key, "--ks-key-alias", options.alias,
        "--ks-pass", "env:" + PASS_VAR, "--key-pass", "env:" + PASS_VAR,
        "--v1-signing-enabled", "false", "--v2-signing-enabled", "true", "--v3-signing-enabled", "true",
        "--v4-signing-enabled", "false", "--out", signed, aligned, password=password)


def verify_pin(certificate):
    pin = SIGNING_DIR / "certificate.sha256"
    if pin.exists():
        require(pin.read_text(encoding="ascii").strip() == certificate,
                "Unexpected Codeex release certificate. Restore the previous signing key.")
    else:
        with pin.open("x", encoding="ascii") as f:
            f.write(certificate + "\n")

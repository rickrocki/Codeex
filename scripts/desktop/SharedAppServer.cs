// Two native app-server clients, one thread writer. Keep the desktop and
// phone on distinct WebSockets so Codex owns subscription and RPC routing.
using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Sockets;
using System.Net.WebSockets;
using System.Runtime.InteropServices;
using System.Security.AccessControl;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;

[assembly: System.Reflection.AssemblyProduct("Pilot Local Session Bridge")]
[assembly: System.Reflection.AssemblyVersion("2.11.0.0")]

internal sealed class SharedAppServer : TextWriter
{
    static readonly Encoding Utf8 = new UTF8Encoding(false, true);
    readonly byte[] buffer = new byte[64 * 1024];
    const int MaxMessage = 128 * 1024 * 1024;
    // Only mobile history reads can be safely retried with fewer items.
    // Never rewrite a mutation, a notification or a Desktop response.
    const int MobilePage = 16 * 1024 * 1024;
    internal bool Mobile;
    readonly ConcurrentDictionary<string,byte> pages = new ConcurrentDictionary<string,byte>();
    static readonly Regex HistoryRead = new Regex(
        @"^\{""id"":([1-9][0-9]{0,15}),""method"":""thread/(?:turns|items)/list""[,}]");
    static readonly Regex ReplyId = new Regex(@"^\{""id"":([1-9][0-9]{0,15}),""(?:result|error)"":");
    WebSocket socket;
    NetworkStream stream;
    IntPtr job;
    public override Encoding Encoding { get { return Utf8; } }

    // .NET Framework 4.8 knows AF_UNIX but has no UnixDomainSocketEndPoint.
    sealed class LocalAddress : EndPoint
    {
        readonly byte[] name;
        public LocalAddress(string path) {
            name = Utf8.GetBytes(path);
            if (name.Length >= 108) throw new PathTooLongException();
        }
        public override AddressFamily AddressFamily { get { return AddressFamily.Unix; } }
        public override EndPoint Create(SocketAddress address) { return this; }
        public override SocketAddress Serialize() {
            var address = new SocketAddress(AddressFamily.Unix, 110);
            for (int i = 0; i < name.Length; i++) address[i + 2] = name[i];
            return address;
        }
    }

    // Each connected launcher holds one non-inheritable handle. Windows reaps
    // only our private server after the last client has gone, even on crashes.
    // Silent breakaway keeps commands launched by Codex out of this job.
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode, SetLastError=true)]
    static extern IntPtr CreateJobObject(IntPtr attributes, string name);
    [DllImport("kernel32.dll", SetLastError=true)]
    static extern bool SetInformationJobObject(IntPtr handle, int kind, ref ExtendedLimits limits, int size);
    [DllImport("kernel32.dll", SetLastError=true)]
    static extern bool AssignProcessToJobObject(IntPtr handle, IntPtr process);
    [DllImport("kernel32.dll")]
    static extern bool CloseHandle(IntPtr handle);
    [StructLayout(LayoutKind.Sequential)]
    struct BasicLimits {
        public long ProcessTime, JobTime;
        public uint Flags;
        public UIntPtr Min, Max;
        public uint Active;
        public UIntPtr Affinity;
        public uint Priority, Scheduling;
    }
    [StructLayout(LayoutKind.Sequential)]
    struct ExtendedLimits {
        public BasicLimits Basic;
        public ulong ReadOps, WriteOps, OtherOps, ReadBytes, WriteBytes, OtherBytes;
        public UIntPtr ProcessMemory, JobMemory, PeakProcess, PeakJob;
    }

    static void EnsurePrivateDirectory(string folder, SecurityIdentifier user)
    {
        var acl = new DirectorySecurity();
        acl.SetAccessRuleProtection(true, false);
        acl.AddAccessRule(new FileSystemAccessRule(user, FileSystemRights.FullControl,
            InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit,
            PropagationFlags.None, AccessControlType.Allow));
        if (!Directory.Exists(folder)) Directory.CreateDirectory(folder, acl);
        var actual = Directory.GetAccessControl(folder);
        if ((File.GetAttributes(folder) & FileAttributes.ReparsePoint) != 0 ||
            !user.Equals(actual.GetOwner(typeof(SecurityIdentifier))) || !actual.AreAccessRulesProtected)
            throw new UnauthorizedAccessException();
        foreach (FileSystemAccessRule rule in actual.GetAccessRules(true, true, typeof(SecurityIdentifier)))
            if (rule.AccessControlType == AccessControlType.Allow && !user.Equals(rule.IdentityReference))
                throw new UnauthorizedAccessException();
    }

    static string[] TransportArgs(string[] original, string path)
    {
        var args = new List<string>();
        for (int i=0; i<original.Length; i++) {
            if (original[i] == "--listen") { i++; continue; }
            if (original[i] == "--stdio" || original[i] == "--listen=stdio://") continue;
            args.Add(original[i]);
        }
        args.Add("--listen");
        args.Add("unix://" + path);
        return args.ToArray();
    }

    public static SharedAppServer Open(string home, Func<string[],ProcessStartInfo> create, string[] args)
    {
        home = Path.GetFullPath(home).TrimEnd(Path.DirectorySeparatorChar);
        if (home.StartsWith(@"\\") || !Path.IsPathRooted(home)) throw new IOException();
        var sid = WindowsIdentity.GetCurrent().User;
        string id;
        using (var sha = SHA256.Create())
            id = BitConverter.ToString(sha.ComputeHash(Utf8.GetBytes(sid.Value + "/" + home.ToUpperInvariant())))
                .Replace("-", "").Substring(0, 32);
        string folder = Path.Combine(home, ".codeex-ipc");
        string leaf = "v1-" + Process.GetCurrentProcess().SessionId;
        if (Utf8.GetByteCount(Path.Combine(folder, leaf)) >= 108)
            folder = Path.Combine(Path.GetTempPath(), "Codeex-" + id);
        var address = new LocalAddress(Path.Combine(folder, leaf));
        var client = new SharedAppServer();
        string key = @"Local\Codeex.Share." + id;
        using (var gate = new Mutex(false, key + ".startup")) {
            bool locked;
            try { locked = gate.WaitOne(12000); } catch (AbandonedMutexException) { locked = true; }
            if (!locked) throw new TimeoutException();
            try {
                EnsurePrivateDirectory(folder, sid);
                client.job = CreateJobObject(IntPtr.Zero, key + ".server");
                bool existing = Marshal.GetLastWin32Error() == 183;
                if (client.job == IntPtr.Zero) throw new IOException();
                if (!existing) {
                    var limits = new ExtendedLimits();
                    limits.Basic.Flags = 0x2000 | 0x1000;
                    if (!SetInformationJobObject(client.job, 9, ref limits, Marshal.SizeOf(limits)))
                        throw new IOException("App-server lifetime unavailable");
                    var info = create(TransportArgs(args, Path.Combine(folder, leaf)));
                    info.RedirectStandardError = true;
                    using (var child = Process.Start(info)) {
                        if (!AssignProcessToJobObject(client.job, child.Handle)) {
                            if (!child.HasExited) child.Kill();
                            throw new IOException("Unable to supervise app-server");
                        }
                        child.StandardInput.Close();
                        child.BeginOutputReadLine();
                        child.BeginErrorReadLine();
                        client.Connect(address, child);
                    }
                } else client.Connect(address, null);
                return client;
            } catch {
                client.Dispose();
                throw;
            } finally { gate.ReleaseMutex(); }
        }
    }

    void Connect(LocalAddress address, Process child)
    {
        var elapsed = Stopwatch.StartNew();
        while (true) {
            var s = new Socket(AddressFamily.Unix, SocketType.Stream, ProtocolType.Unspecified);
            try {
                s.Connect(address);
                stream = new NetworkStream(s, true);
                break;
            } catch (SocketException) {
                s.Dispose();
                if (elapsed.ElapsedMilliseconds > 8000 || (child != null && child.HasExited)) throw;
                Thread.Sleep(60);
            }
        }
        // RFC 6455 handshake on the already connected account-private socket.
        stream.ReadTimeout = stream.WriteTimeout = 5000;
        var nonce = new byte[16];
        using (var rng = RandomNumberGenerator.Create()) rng.GetBytes(nonce);
        string key = Convert.ToBase64String(nonce);
        var header = Encoding.ASCII.GetBytes("GET / HTTP/1.1\r\nHost: localhost\r\nConnection: Upgrade\r\n" +
            "Upgrade: websocket\r\nSec-WebSocket-Key: " + key + "\r\nSec-WebSocket-Version: 13\r\n\r\n");
        stream.Write(header, 0, header.Length);
        string response = "";
        while (!response.EndsWith("\r\n\r\n", StringComparison.Ordinal)) {
            int next = stream.ReadByte();
            if (next < 0 || response.Length >= 4096) throw new IOException();
            response += (char)next;
        }
        string expected;
        using (var sha = SHA1.Create())
            expected = Convert.ToBase64String(sha.ComputeHash(Encoding.ASCII.GetBytes(
                key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")));
        if (!response.StartsWith("HTTP/1.1 101 ", StringComparison.Ordinal) ||
            !response.Split('\n').Any(h => h.StartsWith("Sec-WebSocket-Accept:", StringComparison.OrdinalIgnoreCase)
                && h.Substring(h.IndexOf(':')+1).Trim() == expected)) throw new IOException("Upgrade failed");
        stream.ReadTimeout = stream.WriteTimeout = Timeout.Infinite;
        socket = WebSocket.CreateClientWebSocket(stream, null, 16384, 16384, TimeSpan.FromSeconds(20),
                                                false, WebSocket.CreateClientBuffer(16384, 16384));
    }

    public override void WriteLine(string line)
    {
        if (Mobile && pages.Count < 1024) {
            var read = HistoryRead.Match(line);
            if (read.Success) pages.TryAdd(read.Groups[1].Value, 0);
        }
        try {
            socket.SendAsync(new ArraySegment<byte>(Utf8.GetBytes(line)), WebSocketMessageType.Text,
                true, CancellationToken.None).GetAwaiter().GetResult();
        } catch (WebSocketException e) { throw new IOException("Send failed", e); }
    }

    public string ReadLine()
    {
        using (var message = new MemoryStream()) {
            string pageId = null;
            bool checkedHeader = false, discard = false;
            while (true) {
                var part = socket.ReceiveAsync(new ArraySegment<byte>(buffer), CancellationToken.None).GetAwaiter().GetResult();
                if (part.MessageType == WebSocketMessageType.Close) return null;
                if (part.MessageType != WebSocketMessageType.Text)
                    throw new IOException("Invalid app-server message");
                if (pageId != null && message.Length + part.Count > MobilePage) discard = true;
                if (discard) {
                    // Drain to the WebSocket boundary. Other in-flight requests
                    // on the same connection must still get their original reply.
                    if (!part.EndOfMessage) continue;
                    return "{\"id\":" + pageId +
                        ",\"error\":{\"code\":-32097,\"message\":\"history-page-too-large\"}}";
                }
                if (message.Length + part.Count > MaxMessage)
                    throw new IOException("Invalid app-server message");
                message.Write(buffer, 0, part.Count);
                if (Mobile && !checkedHeader && (message.Length >= 64 || part.EndOfMessage)) {
                    checkedHeader = true;
                    var reply = ReplyId.Match(Encoding.ASCII.GetString(message.GetBuffer(), 0,
                        (int)Math.Min(message.Length, 64)));
                    byte ignored;
                    if (reply.Success && pages.TryRemove(reply.Groups[1].Value, out ignored))
                        pageId = reply.Groups[1].Value;
                }
                if (part.EndOfMessage) return Utf8.GetString(message.GetBuffer(), 0, (int)message.Length);
            }
        }
    }

    protected override void Dispose(bool disposing)
    {
        var handle = Interlocked.Exchange(ref job, IntPtr.Zero);
        if (handle == IntPtr.Zero) return;
        try {
            if (socket != null) socket.Dispose();
            if (stream != null) stream.Dispose();
        } finally { CloseHandle(handle); }
    }
}

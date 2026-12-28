// Windows CLI entry point for Codeex. The original app-server remains the
// only writer. No TCP listeners, persisted prompts or CLI patches.
using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.IO.Pipes;
using System.Linq;
using System.Security.AccessControl;
using System.Security.Principal;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;

internal static class AIHubCodex
{
    const int MaxInput = 16 * 1024 * 1024;
    static readonly Encoding Utf8 = new UTF8Encoding(false);
    static readonly object WriteLock = new object();
    static readonly string RequestPrefix = "aihub-" + Guid.NewGuid().ToString("N") + "-";
    static readonly ConcurrentDictionary<string,string> Turns = new ConcurrentDictionary<string,string>();
    // Only the turn ID is visible to a status probe. Provider diagnostics may
    // contain URLs and request payloads and must stay in the desktop process.
    static readonly ConcurrentDictionary<string,string> Reconnecting = new ConcurrentDictionary<string,string>();
    static readonly Dictionary<string,List<Stage>> Progress = new Dictionary<string,List<Stage>>();
    // Only the latest suggestion for a thread, held in memory. This is never
    // part of status, progress, the transcript or the on-disk pairing state.
    sealed class Prediction { public string Turn, Text, Request; public DateTime Started; }
    static readonly Dictionary<string,Prediction> Predictions = new Dictionary<string,Prediction>();
    static readonly ConcurrentDictionary<string,TaskCompletionSource<Dictionary<string,object>>> Pending =
        new ConcurrentDictionary<string,TaskCompletionSource<Dictionary<string,object>>>();
    static readonly ConcurrentDictionary<string,Viewer> Viewers = new ConcurrentDictionary<string,Viewer>();
    static readonly ConcurrentDictionary<string,long> Writes = new ConcurrentDictionary<string,long>();
    static readonly Dictionary<string,string> Receipts = new Dictionary<string,string>();
    static readonly Queue<string> Recent = new Queue<string>();
    static TextWriter server;

    static JavaScriptSerializer Json()
    {
        return new JavaScriptSerializer { MaxJsonLength = MaxInput, RecursionLimit = 48 };
    }

    static string RealCli()
    {
        string desktop = Codeex.Installation.DesktopCli();
        if (desktop != null) return desktop;
        // The installer records the exact verified CLI as a fallback.
        string pinned = Path.Combine(Path.GetDirectoryName(System.Reflection.Assembly.GetExecutingAssembly().Location), "original-cli.txt");
        if (File.Exists(pinned)) {
            string exe = File.ReadAllText(pinned).Trim();
            if (Path.IsPathRooted(exe) && String.Equals(Path.GetFileName(exe), "codex.exe",
                StringComparison.OrdinalIgnoreCase) && File.Exists(exe)) return exe;
        }
        throw new FileNotFoundException("Codex CLI is not installed.");
    }

    // CommandLineToArgvW escaping. No cmd.exe, interpolated commands or PATH lookup.
    static string Quote(string arg)
    {
        StringBuilder value = new StringBuilder("\"");
        int slashes = 0;
        foreach (char c in arg) {
            if (c == '\\') { slashes++; continue; }
            value.Append('\\', c == '"' ? slashes * 2 + 1 : slashes).Append(c);
            slashes = 0;
        }
        return value.Append('\\', slashes * 2).Append('"').ToString();
    }

    static bool IsDesktopServer(string[] args)
    {
        // Desktop prepends global CLI overrides before the app-server verb.
        int verb = 0;
        while (verb < args.Length) {
            string arg = args[verb];
            if (arg == "-c" || arg == "--config" || arg == "--enable" || arg == "--disable"
                || arg == "--profile" || arg == "-p") { verb += 2; continue; }
            if (arg.StartsWith("--config=") || arg.StartsWith("--enable=") || arg == "--strict-config" || arg == "--no-daemon") { verb++; continue; }
            break;
        }
        if (verb >= args.Length || args[verb] != "app-server") return false;
        for (int i = verb + 1; i < args.Length; i++) {
            if (args[i] == "--listen" && (i + 1 >= args.Length || args[i+1] != "stdio://")) return false;
            if (args[i].StartsWith("--listen=") && args[i] != "--listen=stdio://") return false;
            if (new [] { "daemon", "proxy", "generate-ts", "generate-json-schema", "help",
                         "--help", "-h", "--print-startup-config" }.Contains(args[i])) return false;
        }
        return true;
    }

    // Never merge custom profiles, startup/auth flows, remote transports or
    // caller-specific permission overrides into the standard Desktop session.
    static bool CanShare(string[] args)
    {
        for (int i = 0; i < args.Length; i++) {
            string arg = args[i];
            if (arg == "app-server" || arg == "--analytics-default-enabled" || arg == "--stdio" ||
                arg == "--listen=stdio://") continue;
            if (arg == "--listen" && i + 1 < args.Length && args[++i] == "stdio://") continue;
            // The same approved feature may be expressed as --enable NAME,
            // --enable=NAME or -c features.NAME=true. Normalize only for
            // comparison. Forward the original arguments to the real server.
            if (arg == "--enable" || arg.StartsWith("--enable=", StringComparison.Ordinal)) {
                if (arg == "--enable" && ++i == args.Length) return false;
                string feature = arg == "--enable" ? args[i] : arg.Substring(9);
                arg = "features." + feature + "=true";
            } else if (arg == "-c" || arg == "--config") {
                if (++i == args.Length) return false;
                arg = args[i];
            } else if (arg.StartsWith("--config=", StringComparison.Ordinal)) arg = arg.Substring(9);
            else return false;
            // Current Windows Desktop adds these exact two feature switches.
            // Continue to reject custom profiles, policies and other overrides.
            if (arg != "features.code_mode_host=true" &&
                arg != "features.prefer_mxc=true" && arg != "features.statsig_gates=true" &&
                arg != "plugins.codex-app-tools@openai-bundled.mcp_servers.codex_app.enabled=true" &&
                arg != "analytics.enabled=false" && arg != "feedback.enabled=false") return false;
        }
        return true;
    }

    static void ForwardDesktopInput()
    {
        try {
            using (var reader = new StreamReader(Console.OpenStandardInput(), Utf8, false, 65536)) {
                string line;
                while ((line = reader.ReadLine()) != null) {
                    if (line.Contains("\"thread/sample\"")) TrackPrediction(line);
                    // If Desktop submits while a phone is checking an idle thread,
                    // the phone's old snapshot cannot authorize another start.
                    string thread = null;
                    if (line.Contains("\"turn/start\"") || line.Contains("\"thread/queue/start\"")) {
                        try { thread = Field(Child(Json().DeserializeObject(line) as Dictionary<string,object>, "params"), "threadId"); }
                        catch { }
                    }
                    lock (WriteLock) {
                        if (thread != null) Writes.AddOrUpdate(thread, 1, (k,v) => v+1);
                        server.WriteLine(line);
                    }
                }
            }
        } catch (IOException) { }
        catch (ObjectDisposedException) { }
        catch (InvalidOperationException) { }
        finally { try { lock (WriteLock) server.Close(); } catch (IOException) { } }
    }

    static string Field(Dictionary<string,object> obj, string field)
    {
        object value;
        return obj != null && obj.TryGetValue(field, out value) ? value as string : null;
    }

    static Dictionary<string,object> Child(Dictionary<string,object> obj, string field)
    {
        object value;
        return obj != null && obj.TryGetValue(field, out value) ? value as Dictionary<string,object> : null;
    }

    // The desktop composer currently uses thread/sample. Only correlate its
    // tagged requests, never arbitrary samples, prompts or other RPC results.
    static void TrackPrediction(string line)
    {
        try {
            var frame = Json().DeserializeObject(line) as Dictionary<string,object>;
            var p = Child(frame, "params");
            if (Field(frame, "method") != "thread/sample" || Field(p, "threadSource") != "composer_predictions"
                || Field(p, "turnTrigger") != "composer_predictions") return;
            string id = Convert.ToString(Value(frame, "id")), thread = Field(p, "threadId"), turn = Field(p, "expectedTurnId");
            if (String.IsNullOrEmpty(id) || id.Length > 256 || String.IsNullOrEmpty(thread)
                || String.IsNullOrEmpty(turn) || turn.Length > 128) return;
            lock (Predictions) {
                if (Predictions.Count >= 128) Predictions.Remove(Predictions.Keys.First());
                Predictions[thread] = new Prediction { Turn = turn, Request = id, Started = DateTime.UtcNow };
            }
        } catch { /* A malformed frame still goes to the CLI unchanged. */ }
    }

    static void FinishPrediction(Dictionary<string,object> frame)
    {
        var id = Convert.ToString(Value(frame, "id"));
        if (String.IsNullOrEmpty(id)) return;
        var result = Child(frame, "result");
        lock (Predictions) {
            var entry = Predictions.Values.FirstOrDefault(x => x.Request == id);
            if (entry == null) return;
            entry.Request = null;
            if (Field(result, "sourceTurnId") != entry.Turn) return;
            var raw = Field(result, "text");
            if (String.IsNullOrEmpty(raw) || raw.Length > 8192) return;
            var text = Field(Json().DeserializeObject(raw) as Dictionary<string,object>, "suggestion");
            if (!String.IsNullOrWhiteSpace(text) && text.Length <= 2048) entry.Text = text;
        }
    }

    // This bounded queue only runs during a phone-initiated turn on Desktop.
    // The CLI stdout reader never waits for the phone, even on a slow link.
    sealed class Viewer
    {
        public string Thread, Turn;
        public readonly BlockingCollection<string> Frames = new BlockingCollection<string>(512);
        int queued;
        public void Push(string line) {
            if (Frames.IsAddingCompleted) return;
            if (Interlocked.Add(ref queued, line.Length) > MaxInput || !Frames.TryAdd(line)) Frames.CompleteAdding();
        }
        public void Stream(NamedPipeServerStream pipe, Timer timer) {
            timer.Change(30000, Timeout.Infinite);
            while (!Frames.IsCompleted) {
                string line;
                if (Frames.TryTake(out line, 8000)) Interlocked.Add(ref queued, -line.Length);
                else if (Frames.IsCompleted) return;
                else line = "{}";
                var bytes = Utf8.GetBytes(line + "\n");
                pipe.Write(bytes, 0, bytes.Length);
                timer.Change(30000, Timeout.Infinite);
            }
        }
    }

    // Only typed operation metadata goes through the local progress channel.
    // Never forward command text, arguments, paths, output or reasoning.
    sealed class Stage
    {
        public string turnId, id, type, status, action;
    }

    static readonly HashSet<string> Operations = new HashSet<string> {
        "reasoning", "commandExecution", "fileChange", "imageView", "imageGeneration",
        "webSearch", "contextCompaction", "mcpToolCall", "dynamicToolCall", "collabAgentToolCall"
    };

    static string CommandCategory(string command)
    {
        if (String.IsNullOrEmpty(command)) return null;
        command = command.Substring(0, Math.Min(4096, command.Length));
        if (Regex.IsMatch(command, @"\b(?:node(?:\.exe)?\s+--test|npm\s+test|pytest|cargo\s+test|go\s+test|python\s+-m\s+(?:unittest|pytest))\b", RegexOptions.IgnoreCase)) return "test";
        if (Regex.IsMatch(command, @"\b(?:npm\s+run\s+build|gradlew(?:\.bat)?\s+\w*assemble\w*|cargo\s+build|build_codeex\.py)\b", RegexOptions.IgnoreCase)) return "build";
        if (Regex.IsMatch(command, @"^\s*""?[^""\r\n]*?\b(?:powershell|pwsh)(?:\.exe)?""?(?:\s|$)", RegexOptions.IgnoreCase)) return "powershell";
        return null;
    }

    static Stage UpdateStage(string thread, string method, Dictionary<string,object> p)
    {
        var item = Child(p, "item");
        string type = Field(item, "type"), id = Field(item, "id"), turn;
        // Expose only the final-answer boundary, never unfinished message
        // bodies. Both the passive progress probe and the live viewer use it.
        bool answer = type == "agentMessage" && (Field(item, "phase") == "final_answer" ||
            Field(item, "channel") == "final");
        if ((!answer && !Operations.Contains(type)) || String.IsNullOrEmpty(id) || id.Length > 256 ||
            !Turns.TryGetValue(thread, out turn) || turn != Field(p, "turnId")) return null;
        var stage = new Stage { turnId = turn, type = answer ? "finalAnswer" : type, id = id };
        string status = Field(item, "status");
        if (method == "item/started") stage.status = "inProgress";
        else if (status == "declined" || status == "interrupted" || status == "cancelled") stage.status = status;
        else if (status == "failed" || Object.Equals(Value(item, "success"), false)) stage.status = "failed";
        else stage.status = "completed";
        var actions = Value(item, "commandActions") as object[];
        if (actions != null && actions.Length == 1) {
            string action = Field(actions[0] as Dictionary<string,object>, "type");
            if (action == "read" || action == "listFiles" || action == "search") stage.action = action;
        }
        if (type == "commandExecution" && stage.action == null)
            stage.action = CommandCategory(Field(item, "command"));
        lock (Progress) {
            List<Stage> list;
            if (!Progress.TryGetValue(thread, out list)) list = new List<Stage>();
            list.RemoveAll(x => x.id == id);
            if (method == "item/started") list.Add(stage);
            if (list.Count > 64) list.RemoveAt(0);
            if (list.Count > 0) Progress[thread] = list;
            else Progress.Remove(thread);
        }
        // A completed agentMessage is already sent below, exactly once.
        return answer && method == "item/completed" ? null : stage;
    }

    // Desktop receives every normal reply and notification unchanged. Private
    // replies never reach Desktop. No raw provider errors cross the pipe.
    static bool IsPrivateReply(string line)
    {
        string head = line.Substring(0, Math.Min(180, line.Length));
        bool own = head.IndexOf(RequestPrefix, StringComparison.Ordinal) >= 0;
        bool lifecycle = head.Contains("\"turn/started\"") || head.Contains("\"turn/completed\"")
            || head.Contains("\"thread/prediction/updated\"")
            || head.Contains("\"thread/closed\"") || head.Contains("\"thread/status/changed\"");
        bool visible = ((!Viewers.IsEmpty || !Reconnecting.IsEmpty) && head.Contains("\"item/agentMessage/delta\"")) ||
            (!Turns.IsEmpty && (head.Contains("\"item/started\"") || head.Contains("\"item/completed\"") ||
             head.Contains("\"error\"") || (!Reconnecting.IsEmpty && head.Contains("\"item/reasoning/"))));
        bool sample = line.Length < 65536 && !head.Contains("\"method\"") && line.Contains("\"id\"")
            && (line.Contains("\"sourceTurnId\"") || head.Contains("\"error\""));
        if (!own && !lifecycle && !visible && !sample) return false;
        try {
            var obj = Json().DeserializeObject(line) as Dictionary<string,object>;
            string id = Field(obj, "id");
            if (id != null && id.StartsWith(RequestPrefix, StringComparison.Ordinal)) {
                TaskCompletionSource<Dictionary<string,object>> request;
                if (Pending.TryRemove(id, out request)) request.TrySetResult(Child(obj, "result"));
                return true;
            }
            if (sample && !obj.ContainsKey("method")) { FinishPrediction(obj); return false; }
            var p = Child(obj, "params");
            string threadId = Field(p, "threadId");
            string turnId = Field(Child(p, "turn"), "id");
            if (threadId == null) return false;
            string previous;
            string method = Field(obj, "method");
            Stage stage = null;
            string current;
            bool sameTurn = Turns.TryGetValue(threadId, out current) && current == Field(p, "turnId");
            bool retry = false;
            if (sameTurn && method == "error" && Object.Equals(Value(p, "willRetry"), true)) {
                var error = Child(p, "error");
                var info = Value(error, "codexErrorInfo") as Dictionary<string,object>;
                string reason = Field(error, "message") ?? "";
                retry = (info != null && (info.ContainsKey("responseStreamDisconnected") ||
                    info.ContainsKey("responseStreamConnectionFailed") || info.ContainsKey("httpConnectionFailed"))) ||
                    Regex.IsMatch(reason, @"reconnecting|waiting for (?:the )?network|重新连接|等待网络恢复", RegexOptions.IgnoreCase);
                if (retry) Reconnecting[threadId] = current;
            }
            bool recovered = !retry && sameTurn && (method == "item/started" || method == "item/completed" ||
                method == "item/agentMessage/delta" || method == "error" ||
                (method != null && method.StartsWith("item/reasoning/", StringComparison.Ordinal))) &&
                Reconnecting.TryRemove(threadId, out previous);
            switch (method) {
                case "thread/prediction/updated":
                    string source = Field(p, "sourceTurnId");
                    if (String.IsNullOrEmpty(source) || source.Length > 128 || Turns.ContainsKey(threadId)) return false;
                    var result = Child(p, "result");
                    string text = Field(result, "type") == "completed" ? Field(result, "text") : null;
                    lock (Predictions) {
                        if (Predictions.Count >= 128) Predictions.Remove(Predictions.Keys.First());
                        Predictions[threadId] = new Prediction { Turn = source,
                            Text = text != null && text.Length <= 2048 ? text : null };
                    }
                    return false;
                case "turn/started":
                    lock (Predictions) Predictions.Remove(threadId);
                    lock (Progress) Progress.Remove(threadId);
                    Writes.AddOrUpdate(threadId, 1, (k,v) => v+1);
                    if (!String.IsNullOrEmpty(turnId)) Turns[threadId] = turnId;
                    break;
                case "turn/completed":
                    if (Turns.TryGetValue(threadId, out previous) && previous == turnId)
                        Turns.TryRemove(threadId, out previous);
                    break;
                case "thread/closed":
                    lock (Predictions) Predictions.Remove(threadId);
                    Turns.TryRemove(threadId, out previous);
                    Writes.AddOrUpdate(threadId, 1, (k,v) => v+1);
                    break;
                case "thread/status/changed":
                    if (Field(Child(p, "status"), "type") != "active") Turns.TryRemove(threadId, out previous);
                    break;
                case "item/started":
                case "item/completed":
                    stage = UpdateStage(threadId, method, p);
                    break;
            }
            if (!Turns.ContainsKey(threadId)) lock (Progress) Progress.Remove(threadId);
            if (method == "turn/started" || !Turns.ContainsKey(threadId)) Reconnecting.TryRemove(threadId, out previous);
            Viewer viewer;
            if (Viewers.TryGetValue(threadId, out viewer)) {
                if (retry || recovered) viewer.Push(Json().Serialize(new { method = "pilot/connection",
                    @params = new { threadId = threadId, turnId = current, reconnecting = retry } }));
                if (stage != null) viewer.Push(Json().Serialize(new { method = method, @params = new {
                    threadId = threadId, turnId = stage.turnId, item = stage } }));
                string type = Field(Child(p, "item"), "type");
                if (method == "item/agentMessage/delta" || (method == "item/completed" &&
                    (type == "agentMessage" || type == "userMessage"))) viewer.Push(line);
                if (method == "turn/completed" && (viewer.Turn == null || viewer.Turn == turnId)) {
                    var turn = Child(p, "turn");
                    viewer.Push(Json().Serialize(new { method = method, @params = new { threadId = threadId,
                        turn = new { id = turnId, status = Field(turn, "status"), completedAt = Value(turn, "completedAt") } } }));
                    viewer.Frames.CompleteAdding();
                }
                if (method == "thread/closed") viewer.Frames.CompleteAdding();
            }
        } catch { return own; }
        return false;
    }

    static object Value(Dictionary<string,object> obj, string key)
    {
        object value;
        return obj != null && obj.TryGetValue(key, out value) ? value : null;
    }

    static Dictionary<string,object> Call(string method, object parameters, int timeout, string thread, long generation)
    {
        string id = RequestPrefix + Guid.NewGuid().ToString("N");
        string line = Json().Serialize(new { id = id, method = method, @params = parameters });
        var response = new TaskCompletionSource<Dictionary<string,object>>();
        Pending[id] = response;
        try {
            lock (WriteLock) {
                if (thread != null && (Turns.ContainsKey(thread) || Writes.GetOrAdd(thread, 0) != generation)) return null;
                server.WriteLine(line);
            }
            if (!response.Task.Wait(timeout)) throw new TimeoutException();
            return response.Task.Result;
        } finally {
            TaskCompletionSource<Dictionary<string,object>> removed;
            Pending.TryRemove(id, out removed);
        }
    }

    static bool HasIdleThread(string thread)
    {
        if (Turns.ContainsKey(thread) || Viewers.ContainsKey(thread)) return false;
        var result = Call("thread/read", new { threadId = thread, includeTurns = false }, 2500, null, 0);
        var info = Child(result, "thread");
        return Field(info, "id") == thread && Field(Child(info, "status"), "type") == "idle" &&
            Object.Equals(Value(info, "canAcceptDirectInput"), true) && Value(info, "parentThreadId") == null &&
            !Object.Equals(Value(info, "ephemeral"), true);
    }

    static bool LatestMatches(string thread, string expected)
    {
        var result = Call("thread/turns/list", new { threadId = thread, limit = 1,
            sortDirection = "desc", itemsView = "notLoaded", deferImages = true }, 3500, null, 0);
        var data = Value(result, "data") as object[];
        if (data == null || data.Length != 1) return false;
        var last = data[0] as Dictionary<string,object>;
        string status = Field(last, "status");
        return Field(last, "id") == expected &&
            (status == "completed" || status == "interrupted" || status == "failed");
    }

    static object[] SafeInput(Dictionary<string,object> request)
    {
        object raw;
        if (!request.TryGetValue("input", out raw)) return null;
        object[] input = raw as object[];
        if (input == null || input.Length == 0 || input.Length > 256) return null;
        var safe = new List<object>();
        foreach (object entry in input) {
            var obj = entry as Dictionary<string,object>;
            string type = Field(obj, "type");
            string text = Field(obj, "text");
            string url = Field(obj, "url");
            if (type == "text" && !String.IsNullOrWhiteSpace(text))
                safe.Add(new { type = "text", text = text, text_elements = new object[0] });
            else if (type == "image" && url != null &&
                     Regex.IsMatch(url, @"\Adata:image/(?:png|jpeg|webp|gif);base64,[a-zA-Z0-9+/]+={0,2}\z"))
                safe.Add(new { type = "image", url = url });
            else return null;
        }
        return safe.ToArray();
    }

    // Fixed vocabulary. Accept only built-in preset names for idle threads.
    // Arbitrary policy objects, file roots and approvals are never forwarded.
    static object Dispatch(Dictionary<string,object> message, out Viewer viewer)
    {
        viewer = null;
        string op = Field(message, "op");
        if (op == "status") {
            lock (Progress) return new { ok = true, protocol = 1, resumeIdle = true, shared = server is SharedAppServer,
                turns = new Dictionary<string,string>(Turns),
                reconnecting = new Dictionary<string,string>(Reconnecting),
                progress = Progress.ToDictionary(pair => pair.Key, pair => pair.Value.Last()) };
        }
        string thread = Field(message, "threadId");
        string turn = Field(message, "expectedTurnId");
        string receipt = Field(message, "clientUserMessageId");
        Guid parsed;
        if (!Guid.TryParseExact(thread, "D", out parsed)) return new { ok = false, code = "invalid" };
        if (op == "prediction") {
            Prediction suggestion;
            lock (Predictions) {
                if (Predictions.TryGetValue(thread, out suggestion) && suggestion.Turn == turn && !Turns.ContainsKey(thread))
                    return new { ok = true, sourceTurnId = turn, text = suggestion.Text,
                        pending = suggestion.Request != null && DateTime.UtcNow - suggestion.Started < TimeSpan.FromSeconds(30) };
            }
            return new { ok = false };
        }
        if (op == "probe") return new { ok = true, idle = HasIdleThread(thread), permissionPresets = true };
        if (op == "interrupt") {
            string running;
            // A phone can reconnect to a turn it didn't start. The writer's
            // current turn ID is authoritative, not a transient viewer pipe.
            if (String.IsNullOrEmpty(turn) || !Turns.TryGetValue(thread, out running) || running != turn)
                return new { ok = false, code = "changed" };
            var stopped = Call("turn/interrupt", new { threadId = thread, turnId = turn }, 5000, null, 0);
            return new { ok = stopped != null };
        }
        if (op != "steer" && op != "start") return new { ok = false, code = "unsupported" };
        if (String.IsNullOrEmpty(turn) || String.IsNullOrEmpty(receipt)
                || !receipt.StartsWith("mobile:", StringComparison.Ordinal) || receipt.Length > 512)
            return new { ok = false, code = "invalid" };
        string key = thread + "/" + receipt;
        string current;
        lock (Receipts) {
            if (Receipts.TryGetValue(key, out current)) {
                if (current == null) return new { ok = false, code = "uncertain" };
                return new { ok = true, turnId = current, duplicate = true };
            }
        }
        if (op == "steer" && (!Turns.TryGetValue(thread, out current) || current != turn))
            return new { ok = false, code = "changed" };
        var input = SafeInput(message);
        if (input == null) return new { ok = false, code = "invalid" };
        long generation = Writes.GetOrAdd(thread, 0);
        var args = new Dictionary<string,object> {
            { "threadId", thread }, { "clientUserMessageId", receipt }, { "input", input }
        };
        if (op == "start") {
            if (!HasIdleThread(thread) || !LatestMatches(thread, turn)) return new { ok = false, code = "changed" };
            string permission = Field(message, "permission");
            if (permission != null) {
                if (permission == "read-only") {
                    args["sandboxPolicy"] = new { type = "readOnly", networkAccess = false };
                    args["approvalPolicy"] = "never";
                } else if (permission == "workspace-write") {
                    args["sandboxPolicy"] = new { type = "workspaceWrite", writableRoots = new string[0],
                        networkAccess = false, excludeTmpdirEnvVar = false, excludeSlashTmp = false };
                    args["approvalPolicy"] = "on-request";
                } else if (permission == "danger-full-access") {
                    args["sandboxPolicy"] = new { type = "dangerFullAccess" };
                    args["approvalPolicy"] = "never";
                } else return new { ok = false, code = "invalid" };
                args["approvalsReviewer"] = "user";
            }
            string model = Field(message, "model"), effort = Field(message, "effort");
            if (model != null) {
                if (!Regex.IsMatch(model, @"\A[\w./:+-]{1,200}\z")) return new { ok = false, code = "invalid" };
                args["model"] = model;
                if (effort != null && Regex.IsMatch(effort, @"\A[a-zA-Z0-9_-]{1,40}\z")) args["effort"] = effort;
            }
        } else args["expectedTurnId"] = turn;
        lock (Receipts) {
            if (Receipts.ContainsKey(key)) return new { ok = false, code = "uncertain" };
            if (op == "start") {
                var stream = new Viewer { Thread = thread };
                if (!Viewers.TryAdd(thread, stream)) return new { ok = false, code = "changed" };
                viewer = stream;
            }
            Receipts[key] = null;
            Recent.Enqueue(key);
            while (Recent.Count > 2048) Receipts.Remove(Recent.Dequeue());
        }
        try {
            var result = Call(op == "start" ? "turn/start" : "turn/steer", args, 5000,
                op == "start" ? thread : null, generation);
            var started = Child(result, "turn");
            string accepted = op == "start" ? Field(started, "id") : Field(result, "turnId");
            if (result == null) {
                lock (Receipts) Receipts.Remove(key);
                return new { ok = false, code = "rejected" };
            }
            if (String.IsNullOrEmpty(accepted) || (op == "steer" && accepted != turn))
                return new { ok = false, code = "uncertain" };
            lock (Receipts) Receipts[key] = accepted;
            if (viewer != null) viewer.Turn = accepted;
            return new { ok = true, turnId = accepted, startedAt = Value(started, "startedAt") };
        } catch (TimeoutException) { return new { ok = false, code = "uncertain" }; }
    }

    static void Serve(NamedPipeServerStream pipe)
    {
        using (pipe)
        using (var timer = new Timer(_ => pipe.Dispose(), null, 15000, Timeout.Infinite)) {
            Viewer viewer = null;
            try {
                var json = Json();
                var buffer = new byte[8192];
                using (var data = new MemoryStream()) {
                    int n;
                    while ((n = pipe.Read(buffer, 0, buffer.Length)) > 0) {
                        int end = Array.IndexOf(buffer, (byte)10, 0, n);
                        data.Write(buffer, 0, end < 0 ? n : end);
                        if (data.Length > MaxInput) return;
                        if (end < 0) continue;
                        var message = json.DeserializeObject(Utf8.GetString(data.ToArray())) as Dictionary<string,object>;
                        var answer = Utf8.GetBytes(json.Serialize(Dispatch(message, out viewer)) + "\n");
                        pipe.Write(answer, 0, answer.Length);
                        pipe.Flush();
                        if (viewer != null && viewer.Turn != null) viewer.Stream(pipe, timer);
                        return;
                    }
                }
            } catch { /* A closed client cannot affect Desktop or another request. */ }
            finally {
                if (viewer != null) {
                    Viewer removed;
                    Viewers.TryRemove(viewer.Thread, out removed);
                    viewer.Frames.CompleteAdding();
                }
            }
        }
    }

    static void Listen()
    {
        try {
            string home = Environment.GetEnvironmentVariable("CODEX_HOME");
            if (String.IsNullOrEmpty(home)) home = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile), ".codex");
            string folder = Path.Combine(home, "aihub-local", "active");
            Directory.CreateDirectory(folder);
            string name = "AIHub.Codex.v1." + Guid.NewGuid().ToString("N");
            var acl = new PipeSecurity();
            acl.SetAccessRuleProtection(true, false);
            acl.AddAccessRule(new PipeAccessRule(new SecurityIdentifier(WellKnownSidType.NetworkSid, null),
                PipeAccessRights.FullControl, AccessControlType.Deny));
            acl.AddAccessRule(new PipeAccessRule(WindowsIdentity.GetCurrent().User,
                PipeAccessRights.FullControl, AccessControlType.Allow));
            FileStream marker = null;
            try {
                while (true) {
                    var pipe = new NamedPipeServerStream(name, PipeDirection.InOut, 16, PipeTransmissionMode.Byte,
                        PipeOptions.Asynchronous, 8192, 8192, acl);
                    if (marker == null) marker = new FileStream(Path.Combine(folder, name), FileMode.CreateNew, FileAccess.Write,
                        FileShare.Read | FileShare.Delete, 1, FileOptions.DeleteOnClose);
                    pipe.WaitForConnection();
                    ThreadPool.QueueUserWorkItem(_ => Serve(pipe));
                }
            } finally { if (marker != null) marker.Dispose(); }
        } catch { /* Keep the normal CLI working if local integration is unavailable. */ }
    }

    static ProcessStartInfo ServerInfo(string cli, string[] args, bool redirect)
    {
        var info = new ProcessStartInfo(cli, String.Join(" ", args.Select(Quote))) {
            UseShellExecute = false, CreateNoWindow = redirect, RedirectStandardInput = redirect,
            RedirectStandardOutput = redirect
        };
        info.EnvironmentVariables.Remove("CODEEX_SHARED_CLI");
        if (redirect) {
            info.EnvironmentVariables.Remove("CODEEX_HOME");
            info.EnvironmentVariables.Remove("DEVICE_CREDENTIALS_FILE");
        }
        info.EnvironmentVariables["CODEX_CLI_PATH"] = cli;
        if (info.EnvironmentVariables.ContainsKey("CODEX_APP_RUNTIME_CLI_PATH"))
            info.EnvironmentVariables["CODEX_APP_RUNTIME_CLI_PATH"] = cli;
        return info;
    }

    static int Shared(SharedAppServer shared, bool desktop)
    {
        using (shared) {
            shared.Mobile = !desktop;
            server = shared;
            new Thread(ForwardDesktopInput) { IsBackground = true }.Start();
            if (desktop) new Thread(Listen) { IsBackground = true }.Start();
            var output = new StreamWriter(Console.OpenStandardOutput(), Utf8, 65536) { AutoFlush = true, NewLine = "\n" };
            try {
                string line;
                while ((line = shared.ReadLine()) != null)
                    if (!desktop || !IsPrivateReply(line)) output.WriteLine(line);
            } catch (IOException) { }
            catch (ObjectDisposedException) { }
            catch (System.Net.WebSockets.WebSocketException) { }
            return 0;
        }
    }

    static int Run(string[] args)
    {
        string cli = RealCli();
        bool mobile = args.Length == 1 && args[0] == "--codeex-mobile";
        bool desktop = IsDesktopServer(args);
        if (mobile || (desktop && CanShare(args))) {
            string home = Environment.GetEnvironmentVariable("CODEX_HOME");
            if (String.IsNullOrEmpty(home)) home = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile), ".codex");
            var sharedArgs = mobile ? new[] { "app-server" } : args;
            SharedAppServer connection = null;
            try {
                connection = SharedAppServer.Open(home, a => ServerInfo(cli, a, true), sharedArgs);
            } catch (Exception e) {
                Console.Error.WriteLine("Pilot shared client unavailable: " + e.GetType().Name);
                if (mobile) return 1;
            }
            // Never retry a transport after handing it any client input.
            if (connection != null) return Shared(connection, desktop);
        }
        var info = ServerInfo(cli, args, desktop);
        using (var child = Process.Start(info)) {
            if (desktop) {
                server = new StreamWriter(child.StandardInput.BaseStream, Utf8, 65536) { AutoFlush = true, NewLine = "\n" };
                new Thread(ForwardDesktopInput) { IsBackground = true }.Start();
                new Thread(Listen) { IsBackground = true }.Start();
                try {
                    var input = new StreamReader(child.StandardOutput.BaseStream, Utf8, false, 65536);
                    var output = new StreamWriter(Console.OpenStandardOutput(), Utf8, 65536) { AutoFlush = true, NewLine = "\n" };
                    string line;
                    while ((line = input.ReadLine()) != null) if (!IsPrivateReply(line)) output.WriteLine(line);
                } catch (IOException) { try { server.Close(); } catch { } }
            }
            child.WaitForExit();
            return child.ExitCode;
        }
    }

    public static int Main(string[] args)
    {
        try { return Run(args); }
        catch { Console.Error.WriteLine("AIHub could not launch the installed Codex CLI. Check the local AIHub installation."); return 1; }
    }
}

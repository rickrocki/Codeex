.class public final Lcom/dsh/mobile/DebugProfilerModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/DebugProfilerModule$Companion;
    }
.end annotation


# static fields
.field public static final ACTION:Ljava/lang/String; = "com.dsh.mobile.debug.PROFILE"

.field public static final Companion:Lcom/dsh/mobile/DebugProfilerModule$Companion;

.field private static final ROTATE_FILES:I = 0x6

.field private static final ROTATE_INTERVAL_MS:J = 0xea60L

.field private static final TAG:Ljava/lang/String; = "DSH-Profiler"


# instance fields
.field private dumpSeq:I

.field private final io:Landroid/os/Handler;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private receiver:Landroid/content/BroadcastReceiver;

.field private final rotateTask:Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;

.field private final thread:Landroid/os/HandlerThread;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/DebugProfilerModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/DebugProfilerModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/DebugProfilerModule;->Companion:Lcom/dsh/mobile/DebugProfilerModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/DebugProfilerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance p1, Landroid/os/HandlerThread;

    .line 10
    .line 11
    const-string v0, "dsh-profile-io"

    .line 12
    .line 13
    invoke-direct {p1, v0}, Landroid/os/HandlerThread;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p1}, Ljava/lang/Thread;->start()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/dsh/mobile/DebugProfilerModule;->thread:Landroid/os/HandlerThread;

    .line 20
    .line 21
    new-instance v0, Landroid/os/Handler;

    .line 22
    .line 23
    invoke-virtual {p1}, Landroid/os/HandlerThread;->getLooper()Landroid/os/Looper;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    invoke-direct {v0, p1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 28
    .line 29
    .line 30
    iput-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->io:Landroid/os/Handler;

    .line 31
    .line 32
    new-instance p1, Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;

    .line 33
    .line 34
    invoke-direct {p1, p0}, Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;-><init>(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 35
    .line 36
    .line 37
    iput-object p1, p0, Lcom/dsh/mobile/DebugProfilerModule;->rotateTask:Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;

    .line 38
    .line 39
    const-string p0, "DSH-Profiler"

    .line 40
    .line 41
    const-string p1, "constructed debug=false\uff08\u91c7\u6837\u9ed8\u8ba4\u5173\uff0c\u6309\u9700\u5f00\uff09"

    .line 42
    .line 43
    invoke-static {p0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->dump$lambda$0(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$dumpOnce(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->dumpOnce()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getIo$p(Lcom/dsh/mobile/DebugProfilerModule;)Landroid/os/Handler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule;->io:Landroid/os/Handler;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$safeDumpRotating(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->safeDumpRotating()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$safeStart(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->safeStart()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$safeStop(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->safeStop()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$startRotation(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->startRotation()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->start$lambda$0(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final dump$lambda$0(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->dumpOnce()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final dumpOnce()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->stopRotation()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->safeDump()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final isDebuggable()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    iget p0, p0, Landroid/content/pm/ApplicationInfo;->flags:I

    .line 8
    .line 9
    and-int/lit8 p0, p0, 0x2

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return p0
.end method

.method private final outFile()Ljava/io/File;
    .locals 2

    .line 1
    new-instance v0, Ljava/io/File;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/content/Context;->getFilesDir()Ljava/io/File;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const-string v1, "hermes-profile.cpuprofile"

    .line 10
    .line 11
    invoke-direct {v0, p0, v1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-object v0
.end method

.method private final registerBroadcast()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->receiver:Landroid/content/BroadcastReceiver;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;

    .line 6
    .line 7
    invoke-direct {v0, p0}, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;-><init>(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 8
    .line 9
    .line 10
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/DebugProfilerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 11
    .line 12
    new-instance v2, Landroid/content/IntentFilter;

    .line 13
    .line 14
    const-string v3, "com.dsh.mobile.debug.PROFILE"

    .line 15
    .line 16
    invoke-direct {v2, v3}, Landroid/content/IntentFilter;-><init>(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-static {v1, v0, v2}, Lk90;->d(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;Landroid/content/IntentFilter;)Landroid/content/Intent;

    .line 20
    .line 21
    .line 22
    move-result-object v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    goto :goto_0

    .line 24
    :catchall_0
    move-exception v1

    .line 25
    new-instance v2, Lye2;

    .line 26
    .line 27
    invoke-direct {v2, v1}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 28
    .line 29
    .line 30
    move-object v1, v2

    .line 31
    :goto_0
    instance-of v1, v1, Lye2;

    .line 32
    .line 33
    if-nez v1, :cond_0

    .line 34
    .line 35
    iput-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->receiver:Landroid/content/BroadcastReceiver;

    .line 36
    .line 37
    :cond_0
    return-void
.end method

.method private final safeDump()V
    .locals 5

    .line 1
    const-string v0, "DSH-Profiler"

    .line 2
    .line 3
    const-string v1, "profiler dumped: "

    .line 4
    .line 5
    :try_start_0
    invoke-static {}, Lcom/facebook/hermes/instrumentation/HermesSamplingProfiler;->disable()V

    .line 6
    .line 7
    .line 8
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->outFile()Ljava/io/File;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-static {v2}, Lcom/facebook/hermes/instrumentation/HermesSamplingProfiler;->dumpSampledTraceToFile(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {p0}, Ljava/io/File;->length()J

    .line 27
    .line 28
    .line 29
    move-result-wide v3

    .line 30
    new-instance p0, Ljava/lang/StringBuilder;

    .line 31
    .line 32
    invoke-direct {p0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const-string v1, " size="

    .line 39
    .line 40
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0, v3, v4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :catchall_0
    move-exception p0

    .line 55
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    const-string v1, "profiler dump failed: "

    .line 60
    .line 61
    invoke-static {v1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    return-void
.end method

.method private final safeDumpRotating()V
    .locals 8

    .line 1
    const-string v0, "DSH-Profiler"

    .line 2
    .line 3
    const-string v1, "profiler rotate failed: "

    .line 4
    .line 5
    const-string v2, "profiler rotated: "

    .line 6
    .line 7
    const-string v3, "hermes-profile-"

    .line 8
    .line 9
    :try_start_0
    invoke-static {}, Lcom/facebook/hermes/instrumentation/HermesSamplingProfiler;->disable()V

    .line 10
    .line 11
    .line 12
    new-instance v4, Ljava/io/File;

    .line 13
    .line 14
    iget-object v5, p0, Lcom/dsh/mobile/DebugProfilerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 15
    .line 16
    invoke-virtual {v5}, Landroid/content/Context;->getFilesDir()Ljava/io/File;

    .line 17
    .line 18
    .line 19
    move-result-object v5

    .line 20
    iget v6, p0, Lcom/dsh/mobile/DebugProfilerModule;->dumpSeq:I

    .line 21
    .line 22
    rem-int/lit8 v6, v6, 0x6

    .line 23
    .line 24
    new-instance v7, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    invoke-direct {v7, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string v3, ".cpuprofile"

    .line 33
    .line 34
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    invoke-direct {v4, v5, v3}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    iget v3, p0, Lcom/dsh/mobile/DebugProfilerModule;->dumpSeq:I

    .line 45
    .line 46
    add-int/lit8 v3, v3, 0x1

    .line 47
    .line 48
    iput v3, p0, Lcom/dsh/mobile/DebugProfilerModule;->dumpSeq:I

    .line 49
    .line 50
    invoke-virtual {v4}, Ljava/io/File;->getAbsolutePath()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v3

    .line 54
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    invoke-static {v3}, Lcom/facebook/hermes/instrumentation/HermesSamplingProfiler;->dumpSampledTraceToFile(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {v4}, Ljava/io/File;->getName()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v3

    .line 64
    invoke-virtual {v4}, Ljava/io/File;->length()J

    .line 65
    .line 66
    .line 67
    move-result-wide v4

    .line 68
    new-instance v6, Ljava/lang/StringBuilder;

    .line 69
    .line 70
    invoke-direct {v6, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    const-string v2, " size="

    .line 77
    .line 78
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    invoke-virtual {v6, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v2

    .line 88
    invoke-static {v0, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 89
    .line 90
    .line 91
    goto :goto_0

    .line 92
    :catchall_0
    move-exception v2

    .line 93
    :try_start_1
    invoke-virtual {v2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v2

    .line 97
    new-instance v3, Ljava/lang/StringBuilder;

    .line 98
    .line 99
    invoke-direct {v3, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v1

    .line 109
    invoke-static {v0, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 110
    .line 111
    .line 112
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->safeStart()V

    .line 113
    .line 114
    .line 115
    return-void

    .line 116
    :catchall_1
    move-exception v0

    .line 117
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->safeStart()V

    .line 118
    .line 119
    .line 120
    throw v0
.end method

.method private final safeStart()V
    .locals 2

    .line 1
    const-string p0, "DSH-Profiler"

    .line 2
    .line 3
    :try_start_0
    invoke-static {}, Lcom/facebook/hermes/instrumentation/HermesSamplingProfiler;->enable()V

    .line 4
    .line 5
    .line 6
    const-string v0, "profiler enabled"

    .line 7
    .line 8
    invoke-static {p0, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :catchall_0
    move-exception v0

    .line 13
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const-string v1, "profiler enable failed: "

    .line 18
    .line 19
    invoke-static {v1, v0, p0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method private final safeStop()V
    .locals 2

    .line 1
    const-string v0, "DSH-Profiler"

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->stopRotation()V

    .line 4
    .line 5
    .line 6
    :try_start_0
    invoke-static {}, Lcom/facebook/hermes/instrumentation/HermesSamplingProfiler;->disable()V

    .line 7
    .line 8
    .line 9
    const-string p0, "profiler disabled"

    .line 10
    .line 11
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :catchall_0
    move-exception p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    const-string v1, "profiler disable failed: "

    .line 21
    .line 22
    invoke-static {v1, p0, v0}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method private static final start$lambda$0(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->safeStart()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->startRotation()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final startRotation()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->io:Landroid/os/Handler;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/DebugProfilerModule;->rotateTask:Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->io:Landroid/os/Handler;

    .line 9
    .line 10
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule;->rotateTask:Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;

    .line 11
    .line 12
    const-wide/32 v1, 0xea60

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private final stopRotation()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->io:Landroid/os/Handler;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule;->rotateTask:Lcom/dsh/mobile/DebugProfilerModule$rotateTask$1;

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final dump()V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->io:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lva0;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lva0;-><init>(Lcom/dsh/mobile/DebugProfilerModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DshDebugProfiler"

    .line 2
    .line 3
    return-object p0
.end method

.method public initialize()V
    .locals 0

    .line 1
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->initialize()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public invalidate()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->receiver:Landroid/content/BroadcastReceiver;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/DebugProfilerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Landroid/content/Context;->unregisterReceiver(Landroid/content/BroadcastReceiver;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    .line 9
    .line 10
    :catchall_0
    :cond_0
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->receiver:Landroid/content/BroadcastReceiver;

    .line 12
    .line 13
    invoke-direct {p0}, Lcom/dsh/mobile/DebugProfilerModule;->safeStop()V

    .line 14
    .line 15
    .line 16
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->thread:Landroid/os/HandlerThread;

    .line 17
    .line 18
    invoke-virtual {v0}, Landroid/os/HandlerThread;->quitSafely()Z

    .line 19
    .line 20
    .line 21
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final start()V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DebugProfilerModule;->io:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lva0;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Lva0;-><init>(Lcom/dsh/mobile/DebugProfilerModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method

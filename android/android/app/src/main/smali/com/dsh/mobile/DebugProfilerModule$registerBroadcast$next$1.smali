.class public final Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;
.super Landroid/content/BroadcastReceiver;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/DebugProfilerModule;->registerBroadcast()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/DebugProfilerModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->onReceive$lambda$0(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->onReceive$lambda$2(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/DebugProfilerModule;I)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->onReceive$lambda$3(Lcom/dsh/mobile/DebugProfilerModule;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->onReceive$lambda$1(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic e(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->onReceive$lambda$3$0(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onReceive$lambda$0(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->access$safeStart(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->access$startRotation(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private static final onReceive$lambda$1(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->access$dumpOnce(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onReceive$lambda$2(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->access$safeStop(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onReceive$lambda$3(Lcom/dsh/mobile/DebugProfilerModule;I)V
    .locals 4

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->access$safeStart(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->access$startRotation(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 5
    .line 6
    .line 7
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->access$getIo$p(Lcom/dsh/mobile/DebugProfilerModule;)Landroid/os/Handler;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    new-instance v1, Lva0;

    .line 12
    .line 13
    const/4 v2, 0x2

    .line 14
    invoke-direct {v1, p0, v2}, Lva0;-><init>(Lcom/dsh/mobile/DebugProfilerModule;B)V

    .line 15
    .line 16
    .line 17
    int-to-long p0, p1

    .line 18
    const-wide/16 v2, 0x3e8

    .line 19
    .line 20
    mul-long/2addr p0, v2

    .line 21
    invoke-virtual {v0, v1, p0, p1}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method private static final onReceive$lambda$3$0(Lcom/dsh/mobile/DebugProfilerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/DebugProfilerModule;->access$dumpOnce(Lcom/dsh/mobile/DebugProfilerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .locals 2

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    const-string p1, "action"

    .line 4
    .line 5
    invoke-virtual {p2, p1}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    const-string v0, "broadcast action="

    .line 12
    .line 13
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const-string v1, "DSH-Profiler"

    .line 18
    .line 19
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 20
    .line 21
    .line 22
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    const/4 v1, 0x4

    .line 27
    sparse-switch v0, :sswitch_data_0

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :sswitch_0
    const-string v0, "timed"

    .line 32
    .line 33
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    if-eqz p1, :cond_0

    .line 38
    .line 39
    const-string p1, "seconds"

    .line 40
    .line 41
    const/16 v0, 0x1e

    .line 42
    .line 43
    invoke-virtual {p2, p1, v0}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    const/4 p2, 0x1

    .line 48
    const/16 v0, 0x12c

    .line 49
    .line 50
    invoke-static {p1, p2, v0}, Lhw3;->c(III)I

    .line 51
    .line 52
    .line 53
    move-result p1

    .line 54
    iget-object p2, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 55
    .line 56
    invoke-static {p2}, Lcom/dsh/mobile/DebugProfilerModule;->access$getIo$p(Lcom/dsh/mobile/DebugProfilerModule;)Landroid/os/Handler;

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 61
    .line 62
    new-instance v0, Lk6;

    .line 63
    .line 64
    invoke-direct {v0, p0, p1, v1}, Lk6;-><init>(Ljava/lang/Object;IB)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {p2, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 68
    .line 69
    .line 70
    return-void

    .line 71
    :sswitch_1
    const-string p2, "start"

    .line 72
    .line 73
    invoke-virtual {p1, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    if-eqz p1, :cond_0

    .line 78
    .line 79
    iget-object p1, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 80
    .line 81
    invoke-static {p1}, Lcom/dsh/mobile/DebugProfilerModule;->access$getIo$p(Lcom/dsh/mobile/DebugProfilerModule;)Landroid/os/Handler;

    .line 82
    .line 83
    .line 84
    move-result-object p1

    .line 85
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 86
    .line 87
    new-instance p2, Lva0;

    .line 88
    .line 89
    const/4 v0, 0x3

    .line 90
    invoke-direct {p2, p0, v0}, Lva0;-><init>(Lcom/dsh/mobile/DebugProfilerModule;B)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {p1, p2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 94
    .line 95
    .line 96
    return-void

    .line 97
    :sswitch_2
    const-string p2, "stop"

    .line 98
    .line 99
    invoke-virtual {p1, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result p1

    .line 103
    if-eqz p1, :cond_0

    .line 104
    .line 105
    iget-object p1, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 106
    .line 107
    invoke-static {p1}, Lcom/dsh/mobile/DebugProfilerModule;->access$getIo$p(Lcom/dsh/mobile/DebugProfilerModule;)Landroid/os/Handler;

    .line 108
    .line 109
    .line 110
    move-result-object p1

    .line 111
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 112
    .line 113
    new-instance p2, Lva0;

    .line 114
    .line 115
    const/4 v0, 0x5

    .line 116
    invoke-direct {p2, p0, v0}, Lva0;-><init>(Lcom/dsh/mobile/DebugProfilerModule;B)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {p1, p2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 120
    .line 121
    .line 122
    return-void

    .line 123
    :sswitch_3
    const-string p2, "dump"

    .line 124
    .line 125
    invoke-virtual {p1, p2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result p1

    .line 129
    if-eqz p1, :cond_0

    .line 130
    .line 131
    iget-object p1, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 132
    .line 133
    invoke-static {p1}, Lcom/dsh/mobile/DebugProfilerModule;->access$getIo$p(Lcom/dsh/mobile/DebugProfilerModule;)Landroid/os/Handler;

    .line 134
    .line 135
    .line 136
    move-result-object p1

    .line 137
    iget-object p0, p0, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->this$0:Lcom/dsh/mobile/DebugProfilerModule;

    .line 138
    .line 139
    new-instance p2, Lva0;

    .line 140
    .line 141
    invoke-direct {p2, p0, v1}, Lva0;-><init>(Lcom/dsh/mobile/DebugProfilerModule;B)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {p1, p2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 145
    .line 146
    .line 147
    :cond_0
    :goto_0
    return-void

    .line 148
    nop

    .line 149
    :sswitch_data_0
    .sparse-switch
        0x2f39f4 -> :sswitch_3
        0x360802 -> :sswitch_2
        0x68ac462 -> :sswitch_1
        0x6940737 -> :sswitch_0
    .end sparse-switch
.end method

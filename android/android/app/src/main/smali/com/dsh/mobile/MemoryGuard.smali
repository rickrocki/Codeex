.class public final Lcom/dsh/mobile/MemoryGuard;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/MemoryGuard$Companion;
    }
.end annotation


# static fields
.field private static final ABSOLUTE_RATIO:D = 0.5

.field private static final BASELINE_HEADROOM_KB:J = 0x32000L

.field private static final BASELINE_MIN_SAMPLES:I = 0x1e

.field private static final BASELINE_RATIO:D = 2.2

.field private static final BASELINE_WINDOW_MS:J = 0x493e0L

.field private static final CONFIRM_HITS:I = 0x3

.field private static final CONFIRM_WINDOW:I = 0x5

.field private static final COOLDOWN_MS:J = 0x927c0L

.field public static final Companion:Lcom/dsh/mobile/MemoryGuard$Companion;

.field private static final SAMPLE_INTERVAL_MS:J = 0x3e8L

.field private static final SLOPE_KB:J = 0x25800L

.field private static final SLOPE_WINDOW_MS:J = 0x2710L

.field private static final TAG:Ljava/lang/String; = "DSH-MemGuard"

.field private static final TRIM_BASELINE_RATIO:D = 1.5

.field public static final TRIP_MARKER:Ljava/lang/String; = "mem-guard-tripped"


# instance fields
.field private callbacks:Landroid/content/ComponentCallbacks2;

.field private final context:Landroid/content/Context;

.field private final handler:Landroid/os/Handler;

.field private final hits:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field

.field private lastTripAt:J

.field private final onTrip:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private running:Z

.field private final samples:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field

.field private final thread:Landroid/os/HandlerThread;

.field private final tick:Lcom/dsh/mobile/MemoryGuard$tick$1;

.field private totalKb:J


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/MemoryGuard$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/MemoryGuard$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/MemoryGuard;->Companion:Lcom/dsh/mobile/MemoryGuard$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/dsh/mobile/MemoryGuard;->context:Landroid/content/Context;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/dsh/mobile/MemoryGuard;->onTrip:Lsy0;

    .line 13
    .line 14
    new-instance p1, Landroid/os/HandlerThread;

    .line 15
    .line 16
    const-string p2, "dsh-mem-guard"

    .line 17
    .line 18
    invoke-direct {p1, p2}, Landroid/os/HandlerThread;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p1}, Ljava/lang/Thread;->start()V

    .line 22
    .line 23
    .line 24
    iput-object p1, p0, Lcom/dsh/mobile/MemoryGuard;->thread:Landroid/os/HandlerThread;

    .line 25
    .line 26
    new-instance p2, Landroid/os/Handler;

    .line 27
    .line 28
    invoke-virtual {p1}, Landroid/os/HandlerThread;->getLooper()Landroid/os/Looper;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-direct {p2, p1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 33
    .line 34
    .line 35
    iput-object p2, p0, Lcom/dsh/mobile/MemoryGuard;->handler:Landroid/os/Handler;

    .line 36
    .line 37
    new-instance p1, Lpa;

    .line 38
    .line 39
    invoke-direct {p1}, Lpa;-><init>()V

    .line 40
    .line 41
    .line 42
    iput-object p1, p0, Lcom/dsh/mobile/MemoryGuard;->samples:Lpa;

    .line 43
    .line 44
    new-instance p1, Lpa;

    .line 45
    .line 46
    invoke-direct {p1}, Lpa;-><init>()V

    .line 47
    .line 48
    .line 49
    iput-object p1, p0, Lcom/dsh/mobile/MemoryGuard;->hits:Lpa;

    .line 50
    .line 51
    new-instance p1, Lcom/dsh/mobile/MemoryGuard$tick$1;

    .line 52
    .line 53
    invoke-direct {p1, p0}, Lcom/dsh/mobile/MemoryGuard$tick$1;-><init>(Lcom/dsh/mobile/MemoryGuard;)V

    .line 54
    .line 55
    .line 56
    iput-object p1, p0, Lcom/dsh/mobile/MemoryGuard;->tick:Lcom/dsh/mobile/MemoryGuard$tick$1;

    .line 57
    .line 58
    return-void
.end method

.method public static final synthetic access$baselineKb(Lcom/dsh/mobile/MemoryGuard;)J
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MemoryGuard;->baselineKb()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    return-wide v0
.end method

.method public static final synthetic access$getHandler$p(Lcom/dsh/mobile/MemoryGuard;)Landroid/os/Handler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard;->handler:Landroid/os/Handler;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getHits$p(Lcom/dsh/mobile/MemoryGuard;)Lpa;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard;->hits:Lpa;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getRunning$p(Lcom/dsh/mobile/MemoryGuard;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/MemoryGuard;->running:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getSamples$p(Lcom/dsh/mobile/MemoryGuard;)Lpa;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard;->samples:Lpa;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$overAbsolute(Lcom/dsh/mobile/MemoryGuard;J)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/MemoryGuard;->overAbsolute(J)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$overRelative(Lcom/dsh/mobile/MemoryGuard;JJ)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/MemoryGuard;->overRelative(JJ)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$overSlope(Lcom/dsh/mobile/MemoryGuard;JJ)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/MemoryGuard;->overSlope(JJ)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$prune(Lcom/dsh/mobile/MemoryGuard;J)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/MemoryGuard;->prune(J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$rssKb(Lcom/dsh/mobile/MemoryGuard;)J
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/MemoryGuard;->rssKb()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    return-wide v0
.end method

.method public static final synthetic access$trip(Lcom/dsh/mobile/MemoryGuard;JJ)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/MemoryGuard;->trip(JJ)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final baselineKb()J
    .locals 8

    .line 1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard;->samples:Lpa;

    .line 6
    .line 7
    new-instance v2, Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    if-eqz v3, :cond_1

    .line 21
    .line 22
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    move-object v4, v3

    .line 27
    check-cast v4, Li12;

    .line 28
    .line 29
    iget-object v4, v4, Li12;->W:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast v4, Ljava/lang/Number;

    .line 32
    .line 33
    invoke-virtual {v4}, Ljava/lang/Number;->longValue()J

    .line 34
    .line 35
    .line 36
    move-result-wide v4

    .line 37
    sub-long v4, v0, v4

    .line 38
    .line 39
    const-wide/32 v6, 0x493e0

    .line 40
    .line 41
    .line 42
    cmp-long v4, v4, v6

    .line 43
    .line 44
    if-gtz v4, :cond_0

    .line 45
    .line 46
    invoke-interface {v2, v3}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_1
    new-instance p0, Ljava/util/ArrayList;

    .line 51
    .line 52
    const/16 v0, 0xa

    .line 53
    .line 54
    invoke-static {v2, v0}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    invoke-direct {p0, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    const/4 v1, 0x0

    .line 66
    :goto_1
    if-ge v1, v0, :cond_2

    .line 67
    .line 68
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v3

    .line 72
    add-int/lit8 v1, v1, 0x1

    .line 73
    .line 74
    check-cast v3, Li12;

    .line 75
    .line 76
    iget-object v3, v3, Li12;->X:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast v3, Ljava/lang/Number;

    .line 79
    .line 80
    invoke-virtual {v3}, Ljava/lang/Number;->longValue()J

    .line 81
    .line 82
    .line 83
    move-result-wide v3

    .line 84
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 85
    .line 86
    .line 87
    move-result-object v3

    .line 88
    invoke-interface {p0, v3}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    goto :goto_1

    .line 92
    :cond_2
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    const/16 v1, 0x1e

    .line 97
    .line 98
    if-ge v0, v1, :cond_3

    .line 99
    .line 100
    const-wide/16 v0, 0x0

    .line 101
    .line 102
    return-wide v0

    .line 103
    :cond_3
    invoke-static {p0}, Lp20;->P(Ljava/lang/Iterable;)Ljava/util/List;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 108
    .line 109
    .line 110
    move-result v0

    .line 111
    div-int/lit8 v0, v0, 0x2

    .line 112
    .line 113
    invoke-interface {p0, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    check-cast p0, Ljava/lang/Number;

    .line 118
    .line 119
    invoke-virtual {p0}, Ljava/lang/Number;->longValue()J

    .line 120
    .line 121
    .line 122
    move-result-wide v0

    .line 123
    return-wide v0
.end method

.method private final inCooldown(J)Z
    .locals 5

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    :try_start_0
    new-instance v2, Ljava/io/File;

    .line 4
    .line 5
    iget-object v3, p0, Lcom/dsh/mobile/MemoryGuard;->context:Landroid/content/Context;

    .line 6
    .line 7
    invoke-virtual {v3}, Landroid/content/Context;->getFilesDir()Ljava/io/File;

    .line 8
    .line 9
    .line 10
    move-result-object v3

    .line 11
    const-string v4, "mem-guard-tripped"

    .line 12
    .line 13
    invoke-direct {v2, v3, v4}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    if-nez v3, :cond_0

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    :cond_0
    if-eqz v2, :cond_1

    .line 24
    .line 25
    invoke-static {v2}, Lgs0;->f(Ljava/io/File;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-static {v2}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    if-eqz v2, :cond_1

    .line 38
    .line 39
    invoke-static {v2}, Lyq2;->h(Ljava/lang/String;)Ljava/lang/Long;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    if-eqz v2, :cond_1

    .line 44
    .line 45
    invoke-virtual {v2}, Ljava/lang/Long;->longValue()J

    .line 46
    .line 47
    .line 48
    move-result-wide v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    goto :goto_0

    .line 50
    :catchall_0
    :cond_1
    move-wide v2, v0

    .line 51
    :goto_0
    iput-wide v2, p0, Lcom/dsh/mobile/MemoryGuard;->lastTripAt:J

    .line 52
    .line 53
    cmp-long p0, v2, v0

    .line 54
    .line 55
    if-lez p0, :cond_2

    .line 56
    .line 57
    sub-long/2addr p1, v2

    .line 58
    const-wide/32 v0, 0x927c0

    .line 59
    .line 60
    .line 61
    cmp-long p0, p1, v0

    .line 62
    .line 63
    if-gez p0, :cond_2

    .line 64
    .line 65
    const/4 p0, 0x1

    .line 66
    goto :goto_1

    .line 67
    :cond_2
    const/4 p0, 0x0

    .line 68
    :goto_1
    return p0
.end method

.method private final markTripped()V
    .locals 3

    .line 1
    :try_start_0
    new-instance v0, Ljava/io/File;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard;->context:Landroid/content/Context;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/content/Context;->getFilesDir()Ljava/io/File;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    const-string v1, "mem-guard-tripped"

    .line 10
    .line 11
    invoke-direct {v0, p0, v1}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 15
    .line 16
    .line 17
    move-result-wide v1

    .line 18
    invoke-static {v1, v2}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-static {v0, p0}, Lgs0;->g(Ljava/io/File;Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    .line 24
    .line 25
    :catchall_0
    return-void
.end method

.method private final overAbsolute(J)Z
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/MemoryGuard;->totalKb:J

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long p0, v0, v2

    .line 6
    .line 7
    if-lez p0, :cond_0

    .line 8
    .line 9
    long-to-double v0, v0

    .line 10
    const-wide/high16 v2, 0x3fe0000000000000L    # 0.5

    .line 11
    .line 12
    mul-double/2addr v0, v2

    .line 13
    double-to-long v0, v0

    .line 14
    cmp-long p0, p1, v0

    .line 15
    .line 16
    if-ltz p0, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x1

    .line 19
    return p0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    return p0
.end method

.method private final overRelative(JJ)Z
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long p0, p3, v0

    .line 4
    .line 5
    if-lez p0, :cond_0

    .line 6
    .line 7
    long-to-double p3, p3

    .line 8
    const-wide v0, 0x400199999999999aL    # 2.2

    .line 9
    .line 10
    .line 11
    .line 12
    .line 13
    mul-double/2addr p3, v0

    .line 14
    double-to-long p3, p3

    .line 15
    const-wide/32 v0, 0x32000

    .line 16
    .line 17
    .line 18
    add-long/2addr p3, v0

    .line 19
    cmp-long p0, p1, p3

    .line 20
    .line 21
    if-ltz p0, :cond_0

    .line 22
    .line 23
    const/4 p0, 0x1

    .line 24
    return p0

    .line 25
    :cond_0
    const/4 p0, 0x0

    .line 26
    return p0
.end method

.method private final overSlope(JJ)Z
    .locals 5

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard;->samples:Lpa;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    :cond_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    move-object v1, v0

    .line 18
    check-cast v1, Li12;

    .line 19
    .line 20
    iget-object v1, v1, Li12;->W:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v1, Ljava/lang/Number;

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    .line 25
    .line 26
    .line 27
    move-result-wide v1

    .line 28
    sub-long v1, p1, v1

    .line 29
    .line 30
    const-wide/16 v3, 0x2710

    .line 31
    .line 32
    cmp-long v1, v1, v3

    .line 33
    .line 34
    if-gtz v1, :cond_0

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_1
    const/4 v0, 0x0

    .line 38
    :goto_0
    check-cast v0, Li12;

    .line 39
    .line 40
    const/4 p0, 0x0

    .line 41
    if-nez v0, :cond_2

    .line 42
    .line 43
    return p0

    .line 44
    :cond_2
    iget-object v1, v0, Li12;->W:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast v1, Ljava/lang/Number;

    .line 47
    .line 48
    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    .line 49
    .line 50
    .line 51
    move-result-wide v1

    .line 52
    sub-long/2addr p1, v1

    .line 53
    const-wide/16 v1, 0x1388

    .line 54
    .line 55
    cmp-long p1, p1, v1

    .line 56
    .line 57
    if-gez p1, :cond_3

    .line 58
    .line 59
    return p0

    .line 60
    :cond_3
    iget-object p1, v0, Li12;->X:Ljava/lang/Object;

    .line 61
    .line 62
    check-cast p1, Ljava/lang/Number;

    .line 63
    .line 64
    invoke-virtual {p1}, Ljava/lang/Number;->longValue()J

    .line 65
    .line 66
    .line 67
    move-result-wide p1

    .line 68
    sub-long/2addr p3, p1

    .line 69
    const-wide/32 p1, 0x25800

    .line 70
    .line 71
    .line 72
    cmp-long p1, p3, p1

    .line 73
    .line 74
    if-ltz p1, :cond_4

    .line 75
    .line 76
    const/4 p0, 0x1

    .line 77
    :cond_4
    return p0
.end method

.method private final prune(J)V
    .locals 4

    .line 1
    :goto_0
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->samples:Lpa;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->samples:Lpa;

    .line 10
    .line 11
    invoke-virtual {v0}, Lpa;->first()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    check-cast v0, Li12;

    .line 16
    .line 17
    iget-object v0, v0, Li12;->W:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v0, Ljava/lang/Number;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/Number;->longValue()J

    .line 22
    .line 23
    .line 24
    move-result-wide v0

    .line 25
    sub-long v0, p1, v0

    .line 26
    .line 27
    const-wide/32 v2, 0x493e0

    .line 28
    .line 29
    .line 30
    cmp-long v0, v0, v2

    .line 31
    .line 32
    if-lez v0, :cond_0

    .line 33
    .line 34
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->samples:Lpa;

    .line 35
    .line 36
    invoke-virtual {v0}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    return-void
.end method

.method private final rssKb()J
    .locals 6

    .line 1
    :try_start_0
    new-instance p0, Ljava/io/File;

    .line 2
    .line 3
    const-string v0, "/proc/self/status"

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-static {p0}, Lgs0;->e(Ljava/io/File;)Ljava/util/ArrayList;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v1, 0x0

    .line 17
    move v2, v1

    .line 18
    :cond_0
    if-ge v2, v0, :cond_1

    .line 19
    .line 20
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    add-int/lit8 v2, v2, 0x1

    .line 25
    .line 26
    move-object v4, v3

    .line 27
    check-cast v4, Ljava/lang/String;

    .line 28
    .line 29
    const-string v5, "VmRSS:"

    .line 30
    .line 31
    invoke-static {v4, v5, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 32
    .line 33
    .line 34
    move-result v4

    .line 35
    if-eqz v4, :cond_0

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    const/4 v3, 0x0

    .line 39
    :goto_0
    check-cast v3, Ljava/lang/String;

    .line 40
    .line 41
    if-eqz v3, :cond_3

    .line 42
    .line 43
    const/16 p0, 0x3a

    .line 44
    .line 45
    const/4 v0, 0x6

    .line 46
    invoke-static {v3, p0, v1, v0}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 47
    .line 48
    .line 49
    move-result p0

    .line 50
    const/4 v2, -0x1

    .line 51
    const/4 v4, 0x1

    .line 52
    if-eq p0, v2, :cond_2

    .line 53
    .line 54
    add-int/2addr p0, v4

    .line 55
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    invoke-virtual {v3, p0, v2}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v3

    .line 63
    :cond_2
    invoke-static {v3}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    if-eqz p0, :cond_3

    .line 72
    .line 73
    new-array v2, v4, [C

    .line 74
    .line 75
    const/16 v3, 0x20

    .line 76
    .line 77
    aput-char v3, v2, v1

    .line 78
    .line 79
    invoke-static {p0, v2, v0}, Lrq2;->L(Ljava/lang/String;[CI)Ljava/util/List;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-static {p0}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    check-cast p0, Ljava/lang/String;

    .line 88
    .line 89
    if-eqz p0, :cond_3

    .line 90
    .line 91
    invoke-static {p0}, Lyq2;->h(Ljava/lang/String;)Ljava/lang/Long;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    if-eqz p0, :cond_3

    .line 96
    .line 97
    invoke-virtual {p0}, Ljava/lang/Long;->longValue()J

    .line 98
    .line 99
    .line 100
    move-result-wide v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 101
    return-wide v0

    .line 102
    :catchall_0
    :cond_3
    const-wide/16 v0, 0x0

    .line 103
    .line 104
    return-wide v0
.end method

.method private final trip(JJ)V
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/MemoryGuard;->running:Z

    .line 3
    .line 4
    iget-wide v0, p0, Lcom/dsh/mobile/MemoryGuard;->totalKb:J

    .line 5
    .line 6
    new-instance v2, Ljava/lang/StringBuilder;

    .line 7
    .line 8
    const-string v3, "memory guard trip: rss="

    .line 9
    .line 10
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v2, p1, p2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    const-string p1, "kB baseline="

    .line 17
    .line 18
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v2, p3, p4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const-string p1, "kB total="

    .line 25
    .line 26
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v2, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string p1, "kB"

    .line 33
    .line 34
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    const-string p2, "DSH-MemGuard"

    .line 42
    .line 43
    invoke-static {p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 44
    .line 45
    .line 46
    invoke-direct {p0}, Lcom/dsh/mobile/MemoryGuard;->markTripped()V

    .line 47
    .line 48
    .line 49
    iget-object p1, p0, Lcom/dsh/mobile/MemoryGuard;->handler:Landroid/os/Handler;

    .line 50
    .line 51
    iget-object p2, p0, Lcom/dsh/mobile/MemoryGuard;->tick:Lcom/dsh/mobile/MemoryGuard$tick$1;

    .line 52
    .line 53
    invoke-virtual {p1, p2}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 54
    .line 55
    .line 56
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard;->onTrip:Lsy0;

    .line 57
    .line 58
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    return-void
.end method


# virtual methods
.method public final start()V
    .locals 7

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/MemoryGuard;->running:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/MemoryGuard;->inCooldown(J)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const-string v1, "DSH-MemGuard"

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    const-string p0, "cooldown after last trip, guard stays off"

    .line 19
    .line 20
    invoke-static {v1, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->context:Landroid/content/Context;

    .line 25
    .line 26
    const-string v2, "activity"

    .line 27
    .line 28
    invoke-virtual {v0, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    instance-of v2, v0, Landroid/app/ActivityManager;

    .line 33
    .line 34
    if-eqz v2, :cond_2

    .line 35
    .line 36
    check-cast v0, Landroid/app/ActivityManager;

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_2
    const/4 v0, 0x0

    .line 40
    :goto_0
    new-instance v2, Landroid/app/ActivityManager$MemoryInfo;

    .line 41
    .line 42
    invoke-direct {v2}, Landroid/app/ActivityManager$MemoryInfo;-><init>()V

    .line 43
    .line 44
    .line 45
    const-wide/16 v3, 0x0

    .line 46
    .line 47
    if-eqz v0, :cond_3

    .line 48
    .line 49
    :try_start_0
    invoke-virtual {v0, v2}, Landroid/app/ActivityManager;->getMemoryInfo(Landroid/app/ActivityManager$MemoryInfo;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 50
    .line 51
    .line 52
    goto :goto_1

    .line 53
    :catchall_0
    iput-wide v3, v2, Landroid/app/ActivityManager$MemoryInfo;->totalMem:J

    .line 54
    .line 55
    :cond_3
    :goto_1
    iget-wide v5, v2, Landroid/app/ActivityManager$MemoryInfo;->totalMem:J

    .line 56
    .line 57
    cmp-long v2, v5, v3

    .line 58
    .line 59
    if-lez v2, :cond_4

    .line 60
    .line 61
    const-wide/16 v2, 0x400

    .line 62
    .line 63
    div-long/2addr v5, v2

    .line 64
    goto :goto_3

    .line 65
    :cond_4
    if-eqz v0, :cond_5

    .line 66
    .line 67
    invoke-virtual {v0}, Landroid/app/ActivityManager;->getMemoryClass()I

    .line 68
    .line 69
    .line 70
    move-result v0

    .line 71
    goto :goto_2

    .line 72
    :cond_5
    const/16 v0, 0x400

    .line 73
    .line 74
    :goto_2
    int-to-long v2, v0

    .line 75
    const/16 v0, 0xa

    .line 76
    .line 77
    shl-long v5, v2, v0

    .line 78
    .line 79
    :goto_3
    iput-wide v5, p0, Lcom/dsh/mobile/MemoryGuard;->totalKb:J

    .line 80
    .line 81
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->samples:Lpa;

    .line 82
    .line 83
    invoke-virtual {v0}, Lpa;->clear()V

    .line 84
    .line 85
    .line 86
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->hits:Lpa;

    .line 87
    .line 88
    invoke-virtual {v0}, Lpa;->clear()V

    .line 89
    .line 90
    .line 91
    const/4 v0, 0x1

    .line 92
    iput-boolean v0, p0, Lcom/dsh/mobile/MemoryGuard;->running:Z

    .line 93
    .line 94
    iget-wide v2, p0, Lcom/dsh/mobile/MemoryGuard;->totalKb:J

    .line 95
    .line 96
    new-instance v0, Ljava/lang/StringBuilder;

    .line 97
    .line 98
    const-string v4, "guard start: total="

    .line 99
    .line 100
    invoke-direct {v0, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    const-string v2, "kB"

    .line 107
    .line 108
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    invoke-static {v1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 116
    .line 117
    .line 118
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->callbacks:Landroid/content/ComponentCallbacks2;

    .line 119
    .line 120
    if-nez v0, :cond_6

    .line 121
    .line 122
    new-instance v0, Lcom/dsh/mobile/MemoryGuard$start$listener$1;

    .line 123
    .line 124
    invoke-direct {v0, p0}, Lcom/dsh/mobile/MemoryGuard$start$listener$1;-><init>(Lcom/dsh/mobile/MemoryGuard;)V

    .line 125
    .line 126
    .line 127
    iput-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->callbacks:Landroid/content/ComponentCallbacks2;

    .line 128
    .line 129
    :try_start_1
    iget-object v1, p0, Lcom/dsh/mobile/MemoryGuard;->context:Landroid/content/Context;

    .line 130
    .line 131
    invoke-virtual {v1, v0}, Landroid/content/Context;->registerComponentCallbacks(Landroid/content/ComponentCallbacks;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 132
    .line 133
    .line 134
    :catchall_1
    :cond_6
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->handler:Landroid/os/Handler;

    .line 135
    .line 136
    iget-object p0, p0, Lcom/dsh/mobile/MemoryGuard;->tick:Lcom/dsh/mobile/MemoryGuard$tick$1;

    .line 137
    .line 138
    const-wide/16 v1, 0x3e8

    .line 139
    .line 140
    invoke-virtual {v0, p0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 141
    .line 142
    .line 143
    return-void
.end method

.method public final stop()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/MemoryGuard;->running:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->handler:Landroid/os/Handler;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/dsh/mobile/MemoryGuard;->tick:Lcom/dsh/mobile/MemoryGuard$tick$1;

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->callbacks:Landroid/content/ComponentCallbacks2;

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/MemoryGuard;->context:Landroid/content/Context;

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Landroid/content/Context;->unregisterComponentCallbacks(Landroid/content/ComponentCallbacks;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    .line 20
    :catchall_0
    :cond_0
    const/4 v0, 0x0

    .line 21
    iput-object v0, p0, Lcom/dsh/mobile/MemoryGuard;->callbacks:Landroid/content/ComponentCallbacks2;

    .line 22
    .line 23
    return-void
.end method

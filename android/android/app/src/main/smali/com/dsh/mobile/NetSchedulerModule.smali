.class public final Lcom/dsh/mobile/NetSchedulerModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/NetSchedulerModule$Companion;,
        Lcom/dsh/mobile/NetSchedulerModule$Job;,
        Lcom/dsh/mobile/NetSchedulerModule$Limits;,
        Lcom/dsh/mobile/NetSchedulerModule$Options;,
        Lcom/dsh/mobile/NetSchedulerModule$Permit;,
        Lcom/dsh/mobile/NetSchedulerModule$Pick;,
        Lcom/dsh/mobile/NetSchedulerModule$Policy;,
        Lcom/dsh/mobile/NetSchedulerModule$Priority;,
        Lcom/dsh/mobile/NetSchedulerModule$WhenMappings;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/dsh/mobile/NetSchedulerModule$Companion;

.field public static final DEFAULT_IDLE_STRIDE_MS:J = 0x4b0L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final DEFAULT_MAX_IN_FLIGHT:I = 0x18
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final DEFAULT_MAX_PER_HOST:I = 0x18
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final DEFAULT_MAX_STREAMS:I = 0x0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final DEFAULT_MAX_TRANSFERS:I = 0x4
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final DEFAULT_STRESS_STRIDE_MS:J = 0x12cL
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final ERR_CANCELED:Ljava/lang/String; = "canceled"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final ERR_CONNECT:Ljava/lang/String; = "connect"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final ERR_TIMEOUT:Ljava/lang/String; = "timeout"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final ERR_UNAVAILABLE:Ljava/lang/String; = "unavailable"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final KIND_STREAM:Ljava/lang/String; = "stream"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final KIND_TRANSFER:Ljava/lang/String; = "transfer"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MAX_TIMEOUT_MS:J = 0x927c0L
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final STRESS_DEAD:Ljava/lang/String; = "dead"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final STRESS_GOOD:Ljava/lang/String; = "good"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final STRESS_SHAKY:Ljava/lang/String; = "shaky"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private final client:Loy1;

.field private volatile configured:Z

.field private final grantedPermits:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/NetSchedulerModule$Permit;",
            ">;"
        }
    .end annotation
.end field

.field private final hostInFlight:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private inFlight:I

.field private final inFlightById:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/NetSchedulerModule$Job;",
            ">;"
        }
    .end annotation
.end field

.field private lastStrideAt:J

.field private final lock:Ljava/lang/Object;

.field private volatile options:Lcom/dsh/mobile/NetSchedulerModule$Options;

.field private volatile policy:Lcom/dsh/mobile/NetSchedulerModule$Policy;

.field private final queues:[Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "[",
            "Lpa;"
        }
    .end annotation
.end field

.field private final scheduler:Ljava/util/concurrent/ScheduledExecutorService;

.field private final seqSource:Ljava/util/concurrent/atomic/AtomicLong;

.field private final streamQueues:[Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "[",
            "Lpa;"
        }
    .end annotation
.end field

.field private streams:I

.field private final streamsPerHost:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private final transferQueues:[Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "[",
            "Lpa;"
        }
    .end annotation
.end field

.field private transfersInFlight:I

.field private wakeAt:J

.field private wakeFuture:Ljava/util/concurrent/ScheduledFuture;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;"
        }
    .end annotation
.end field

.field private final workers:Ljava/util/concurrent/ExecutorService;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/NetSchedulerModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/NetSchedulerModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/NetSchedulerModule;->Companion:Lcom/dsh/mobile/NetSchedulerModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance v0, Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 8
    .line 9
    const/16 v9, 0x3f

    .line 10
    .line 11
    const/4 v10, 0x0

    .line 12
    const/4 v1, 0x0

    .line 13
    const/4 v2, 0x0

    .line 14
    const-wide/16 v3, 0x0

    .line 15
    .line 16
    const-wide/16 v5, 0x0

    .line 17
    .line 18
    const/4 v7, 0x0

    .line 19
    const/4 v8, 0x0

    .line 20
    invoke-direct/range {v0 .. v10}, Lcom/dsh/mobile/NetSchedulerModule$Options;-><init>(IIJJIIILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->options:Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 24
    .line 25
    new-instance v1, Lcom/dsh/mobile/NetSchedulerModule$Policy;

    .line 26
    .line 27
    const/16 v6, 0xf

    .line 28
    .line 29
    const/4 v7, 0x0

    .line 30
    const/4 v3, 0x0

    .line 31
    const/4 v4, 0x0

    .line 32
    const/4 v5, 0x0

    .line 33
    invoke-direct/range {v1 .. v7}, Lcom/dsh/mobile/NetSchedulerModule$Policy;-><init>(ZLjava/lang/String;ZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 34
    .line 35
    .line 36
    iput-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->policy:Lcom/dsh/mobile/NetSchedulerModule$Policy;

    .line 37
    .line 38
    new-instance p1, Ljava/lang/Object;

    .line 39
    .line 40
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 44
    .line 45
    new-instance p1, Lpa;

    .line 46
    .line 47
    invoke-direct {p1}, Lpa;-><init>()V

    .line 48
    .line 49
    .line 50
    new-instance v0, Lpa;

    .line 51
    .line 52
    invoke-direct {v0}, Lpa;-><init>()V

    .line 53
    .line 54
    .line 55
    new-instance v1, Lpa;

    .line 56
    .line 57
    invoke-direct {v1}, Lpa;-><init>()V

    .line 58
    .line 59
    .line 60
    filled-new-array {p1, v0, v1}, [Lpa;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 65
    .line 66
    new-instance p1, Ljava/util/HashMap;

    .line 67
    .line 68
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 69
    .line 70
    .line 71
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->hostInFlight:Ljava/util/HashMap;

    .line 72
    .line 73
    new-instance p1, Ljava/util/HashMap;

    .line 74
    .line 75
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 76
    .line 77
    .line 78
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlightById:Ljava/util/HashMap;

    .line 79
    .line 80
    new-instance p1, Ljava/util/concurrent/atomic/AtomicLong;

    .line 81
    .line 82
    const-wide/16 v0, 0x0

    .line 83
    .line 84
    invoke-direct {p1, v0, v1}, Ljava/util/concurrent/atomic/AtomicLong;-><init>(J)V

    .line 85
    .line 86
    .line 87
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->seqSource:Ljava/util/concurrent/atomic/AtomicLong;

    .line 88
    .line 89
    new-instance p1, Ljava/util/HashMap;

    .line 90
    .line 91
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 92
    .line 93
    .line 94
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamsPerHost:Ljava/util/HashMap;

    .line 95
    .line 96
    new-instance p1, Lpa;

    .line 97
    .line 98
    invoke-direct {p1}, Lpa;-><init>()V

    .line 99
    .line 100
    .line 101
    new-instance v0, Lpa;

    .line 102
    .line 103
    invoke-direct {v0}, Lpa;-><init>()V

    .line 104
    .line 105
    .line 106
    new-instance v1, Lpa;

    .line 107
    .line 108
    invoke-direct {v1}, Lpa;-><init>()V

    .line 109
    .line 110
    .line 111
    filled-new-array {p1, v0, v1}, [Lpa;

    .line 112
    .line 113
    .line 114
    move-result-object p1

    .line 115
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->transferQueues:[Lpa;

    .line 116
    .line 117
    new-instance p1, Lpa;

    .line 118
    .line 119
    invoke-direct {p1}, Lpa;-><init>()V

    .line 120
    .line 121
    .line 122
    new-instance v0, Lpa;

    .line 123
    .line 124
    invoke-direct {v0}, Lpa;-><init>()V

    .line 125
    .line 126
    .line 127
    new-instance v1, Lpa;

    .line 128
    .line 129
    invoke-direct {v1}, Lpa;-><init>()V

    .line 130
    .line 131
    .line 132
    filled-new-array {p1, v0, v1}, [Lpa;

    .line 133
    .line 134
    .line 135
    move-result-object p1

    .line 136
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamQueues:[Lpa;

    .line 137
    .line 138
    new-instance p1, Ljava/util/HashMap;

    .line 139
    .line 140
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 141
    .line 142
    .line 143
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->grantedPermits:Ljava/util/HashMap;

    .line 144
    .line 145
    new-instance p1, Ln2;

    .line 146
    .line 147
    const/4 v0, 0x4

    .line 148
    invoke-direct {p1, v0}, Ln2;-><init>(B)V

    .line 149
    .line 150
    .line 151
    invoke-static {p1}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor(Ljava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ScheduledExecutorService;

    .line 152
    .line 153
    .line 154
    move-result-object p1

    .line 155
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 156
    .line 157
    .line 158
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 159
    .line 160
    new-instance p1, Ln2;

    .line 161
    .line 162
    const/4 v0, 0x5

    .line 163
    invoke-direct {p1, v0}, Ln2;-><init>(B)V

    .line 164
    .line 165
    .line 166
    invoke-static {p1}, Ljava/util/concurrent/Executors;->newCachedThreadPool(Ljava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 167
    .line 168
    .line 169
    move-result-object p1

    .line 170
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 171
    .line 172
    .line 173
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->workers:Ljava/util/concurrent/ExecutorService;

    .line 174
    .line 175
    new-instance p1, Lny1;

    .line 176
    .line 177
    invoke-direct {p1}, Lny1;-><init>()V

    .line 178
    .line 179
    .line 180
    const/4 v0, 0x0

    .line 181
    iput-boolean v0, p1, Lny1;->f:Z

    .line 182
    .line 183
    new-instance v0, Loy1;

    .line 184
    .line 185
    invoke-direct {v0, p1}, Loy1;-><init>(Lny1;)V

    .line 186
    .line 187
    .line 188
    iput-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->client:Loy1;

    .line 189
    .line 190
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Permit;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/NetSchedulerModule;->pickTransferLocked$lambda$0(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Permit;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final allowed(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;)Z
    .locals 3

    .line 1
    sget-object p0, Lcom/dsh/mobile/NetSchedulerModule$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    aget p0, p0, v0

    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    if-eq p0, v0, :cond_3

    .line 11
    .line 12
    const/4 v1, 0x2

    .line 13
    const-string v2, "dead"

    .line 14
    .line 15
    if-eq p0, v1, :cond_1

    .line 16
    .line 17
    const/4 v1, 0x3

    .line 18
    if-ne p0, v1, :cond_0

    .line 19
    .line 20
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getForeground()Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p0, :cond_2

    .line 25
    .line 26
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getSaveData()Z

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    if-nez p0, :cond_2

    .line 31
    .line 32
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getStress()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-static {p0, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    if-nez p0, :cond_2

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    const/4 p0, 0x0

    .line 47
    throw p0

    .line 48
    :cond_1
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getStress()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-static {p0, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    if-eqz p0, :cond_3

    .line 57
    .line 58
    :cond_2
    const/4 p0, 0x0

    .line 59
    return p0

    .line 60
    :cond_3
    :goto_0
    return v0
.end method

.method public static synthetic b(Lcom/dsh/mobile/NetSchedulerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/NetSchedulerModule;->scheduleWakeLocked$lambda$0(Lcom/dsh/mobile/NetSchedulerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final buildCall(Lcom/dsh/mobile/NetSchedulerModule$Job;)Lvm;
    .locals 7

    .line 1
    new-instance v0, Led2;

    .line 2
    .line 3
    invoke-direct {v0}, Led2;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getUrl()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v0, v1}, Led2;->g(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getHeaders()Ljava/util/Map;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-interface {v1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    const/4 v2, 0x0

    .line 26
    move-object v3, v2

    .line 27
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    if-eqz v4, :cond_1

    .line 32
    .line 33
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    check-cast v4, Ljava/util/Map$Entry;

    .line 38
    .line 39
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v5

    .line 43
    check-cast v5, Ljava/lang/String;

    .line 44
    .line 45
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    check-cast v4, Ljava/lang/String;

    .line 50
    .line 51
    const-string v6, "content-type"

    .line 52
    .line 53
    invoke-static {v5, v6}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 54
    .line 55
    .line 56
    move-result v6

    .line 57
    if-eqz v6, :cond_0

    .line 58
    .line 59
    move-object v3, v4

    .line 60
    :cond_0
    invoke-virtual {v0, v5, v4}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getBody()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    if-eqz v1, :cond_3

    .line 69
    .line 70
    sget-object v1, Lld2;->Companion:Lkd2;

    .line 71
    .line 72
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getBody()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v4

    .line 76
    if-eqz v3, :cond_2

    .line 77
    .line 78
    sget-object v5, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 79
    .line 80
    :try_start_0
    invoke-static {v3}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 81
    .line 82
    .line 83
    move-result-object v2
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 84
    :catch_0
    :cond_2
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 85
    .line 86
    .line 87
    invoke-static {v4, v2}, Lkd2;->a(Ljava/lang/String;Lhq1;)Ljd2;

    .line 88
    .line 89
    .line 90
    move-result-object v2

    .line 91
    goto :goto_1

    .line 92
    :cond_3
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getMethod()Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v1

    .line 96
    const-string v4, "GET"

    .line 97
    .line 98
    invoke-static {v1, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    if-nez v1, :cond_5

    .line 103
    .line 104
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getMethod()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    const-string v4, "HEAD"

    .line 109
    .line 110
    invoke-static {v1, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 111
    .line 112
    .line 113
    move-result v1

    .line 114
    if-nez v1, :cond_5

    .line 115
    .line 116
    sget-object v1, Lld2;->Companion:Lkd2;

    .line 117
    .line 118
    if-eqz v3, :cond_4

    .line 119
    .line 120
    sget-object v4, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 121
    .line 122
    :try_start_1
    invoke-static {v3}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 123
    .line 124
    .line 125
    move-result-object v2
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 126
    :catch_1
    :cond_4
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 127
    .line 128
    .line 129
    const-string v1, ""

    .line 130
    .line 131
    invoke-static {v1, v2}, Lkd2;->a(Ljava/lang/String;Lhq1;)Ljd2;

    .line 132
    .line 133
    .line 134
    move-result-object v2

    .line 135
    :cond_5
    :goto_1
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getMethod()Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v1

    .line 139
    invoke-virtual {v0, v1, v2}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 140
    .line 141
    .line 142
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule;->client:Loy1;

    .line 143
    .line 144
    invoke-virtual {p0}, Loy1;->a()Lny1;

    .line 145
    .line 146
    .line 147
    move-result-object p0

    .line 148
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getTimeoutMs()J

    .line 149
    .line 150
    .line 151
    move-result-wide v1

    .line 152
    sget-object v3, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 153
    .line 154
    invoke-virtual {p0, v1, v2, v3}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 155
    .line 156
    .line 157
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getTimeoutMs()J

    .line 158
    .line 159
    .line 160
    move-result-wide v1

    .line 161
    invoke-virtual {p0, v1, v2, v3}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 162
    .line 163
    .line 164
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getTimeoutMs()J

    .line 165
    .line 166
    .line 167
    move-result-wide v1

    .line 168
    invoke-virtual {p0, v1, v2, v3}, Lny1;->f(JLjava/util/concurrent/TimeUnit;)V

    .line 169
    .line 170
    .line 171
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getTimeoutMs()J

    .line 172
    .line 173
    .line 174
    move-result-wide v1

    .line 175
    invoke-virtual {p0, v1, v2, v3}, Lny1;->a(JLjava/util/concurrent/TimeUnit;)V

    .line 176
    .line 177
    .line 178
    new-instance p1, Loy1;

    .line 179
    .line 180
    invoke-direct {p1, p0}, Loy1;-><init>(Lny1;)V

    .line 181
    .line 182
    .line 183
    invoke-virtual {v0}, Led2;->b()Lgd2;

    .line 184
    .line 185
    .line 186
    move-result-object p0

    .line 187
    new-instance v0, Ljb2;

    .line 188
    .line 189
    const/4 v1, 0x0

    .line 190
    invoke-direct {v0, p1, p0, v1}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 191
    .line 192
    .line 193
    return-object v0
.end method

.method public static synthetic c(Lcom/dsh/mobile/NetSchedulerModule$Permit;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/NetSchedulerModule;->pickStreamLocked$lambda$0(Lcom/dsh/mobile/NetSchedulerModule$Permit;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final classify(Ljava/io/IOException;)Ljava/lang/String;
    .locals 2

    .line 1
    instance-of p0, p1, Ljava/net/SocketTimeoutException;

    .line 2
    .line 3
    const-string v0, "timeout"

    .line 4
    .line 5
    if-nez p0, :cond_2

    .line 6
    .line 7
    instance-of p0, p1, Ljava/io/InterruptedIOException;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    return-object v0

    .line 12
    :cond_0
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    if-nez p0, :cond_1

    .line 17
    .line 18
    const-string p0, ""

    .line 19
    .line 20
    :cond_1
    sget-object p1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 21
    .line 22
    invoke-virtual {p0, p1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    const/4 p1, 0x0

    .line 30
    invoke-static {p0, v0, p1}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-nez v1, :cond_2

    .line 35
    .line 36
    const-string v1, "timed out"

    .line 37
    .line 38
    invoke-static {p0, v1, p1}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    if-nez p0, :cond_2

    .line 43
    .line 44
    const-string p0, "connect"

    .line 45
    .line 46
    return-object p0

    .line 47
    :cond_2
    return-object v0
.end method

.method public static synthetic d(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/NetSchedulerModule;->scheduler$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/NetSchedulerModule;->pump$lambda$1(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/NetSchedulerModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/NetSchedulerModule;->requestPump$lambda$0(Lcom/dsh/mobile/NetSchedulerModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final finish(Lcom/dsh/mobile/NetSchedulerModule$Job;ILjava/util/Map;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;)V
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/dsh/mobile/NetSchedulerModule$Job;",
            "I",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/Boolean;",
            "Ljava/lang/String;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getSettled()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 15
    .line 16
    monitor-enter v0

    .line 17
    :try_start_0
    iget v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlight:I

    .line 18
    .line 19
    sub-int/2addr v3, v2

    .line 20
    if-gez v3, :cond_1

    .line 21
    .line 22
    move v3, v1

    .line 23
    :cond_1
    iput v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlight:I

    .line 24
    .line 25
    iget-object v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlightById:Ljava/util/HashMap;

    .line 26
    .line 27
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getId()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v4

    .line 31
    invoke-virtual {v3, v4, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    iget-object v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->hostInFlight:Ljava/util/HashMap;

    .line 35
    .line 36
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getHost()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v4

    .line 40
    invoke-virtual {v3, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v3

    .line 44
    check-cast v3, Ljava/lang/Integer;

    .line 45
    .line 46
    if-eqz v3, :cond_2

    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    :cond_2
    sub-int/2addr v1, v2

    .line 53
    iget-object v2, p0, Lcom/dsh/mobile/NetSchedulerModule;->hostInFlight:Ljava/util/HashMap;

    .line 54
    .line 55
    if-gtz v1, :cond_3

    .line 56
    .line 57
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getHost()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    invoke-virtual {v2, v1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_3
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getHost()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 70
    .line 71
    .line 72
    move-result-object v1

    .line 73
    invoke-interface {v2, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 74
    .line 75
    .line 76
    :goto_0
    monitor-exit v0

    .line 77
    if-eqz p7, :cond_4

    .line 78
    .line 79
    invoke-direct {p0, p1, p7}, Lcom/dsh/mobile/NetSchedulerModule;->reject(Lcom/dsh/mobile/NetSchedulerModule$Job;Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    goto :goto_2

    .line 83
    :cond_4
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 84
    .line 85
    .line 86
    move-result-object p7

    .line 87
    if-eqz p3, :cond_5

    .line 88
    .line 89
    invoke-interface {p3}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 90
    .line 91
    .line 92
    move-result-object p3

    .line 93
    invoke-interface {p3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 94
    .line 95
    .line 96
    move-result-object p3

    .line 97
    :goto_1
    invoke-interface {p3}, Ljava/util/Iterator;->hasNext()Z

    .line 98
    .line 99
    .line 100
    move-result v0

    .line 101
    if-eqz v0, :cond_5

    .line 102
    .line 103
    invoke-interface {p3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    check-cast v0, Ljava/util/Map$Entry;

    .line 108
    .line 109
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object v1

    .line 113
    check-cast v1, Ljava/lang/String;

    .line 114
    .line 115
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object v0

    .line 119
    check-cast v0, Ljava/lang/String;

    .line 120
    .line 121
    invoke-interface {p7, v1, v0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    goto :goto_1

    .line 125
    :cond_5
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getPromise()Lcom/facebook/react/bridge/Promise;

    .line 126
    .line 127
    .line 128
    move-result-object p1

    .line 129
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 130
    .line 131
    .line 132
    move-result-object p3

    .line 133
    const-string v0, "status"

    .line 134
    .line 135
    invoke-interface {p3, v0, p2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 136
    .line 137
    .line 138
    const-string p2, "headers"

    .line 139
    .line 140
    invoke-interface {p3, p2, p7}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 141
    .line 142
    .line 143
    const-string p2, "bodyText"

    .line 144
    .line 145
    if-nez p4, :cond_6

    .line 146
    .line 147
    const-string p4, ""

    .line 148
    .line 149
    :cond_6
    invoke-interface {p3, p2, p4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    if-eqz p5, :cond_7

    .line 153
    .line 154
    const-string p2, "finalUrl"

    .line 155
    .line 156
    invoke-interface {p3, p2, p5}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    :cond_7
    if-eqz p6, :cond_8

    .line 160
    .line 161
    invoke-virtual {p6}, Ljava/lang/Boolean;->booleanValue()Z

    .line 162
    .line 163
    .line 164
    move-result p2

    .line 165
    const-string p4, "redirected"

    .line 166
    .line 167
    invoke-interface {p3, p4, p2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 168
    .line 169
    .line 170
    :cond_8
    invoke-interface {p1, p3}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 171
    .line 172
    .line 173
    :goto_2
    invoke-direct {p0}, Lcom/dsh/mobile/NetSchedulerModule;->requestPump()V

    .line 174
    .line 175
    .line 176
    return-void

    .line 177
    :catchall_0
    move-exception p0

    .line 178
    monitor-exit v0

    .line 179
    throw p0
.end method

.method public static synthetic finish$default(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;ILjava/util/Map;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;ILjava/lang/Object;)V
    .locals 7

    .line 1
    and-int/lit8 v0, p8, 0x2

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    move v0, p2

    .line 8
    :goto_0
    and-int/lit8 v1, p8, 0x4

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    move-object v1, v2

    .line 14
    goto :goto_1

    .line 15
    :cond_1
    move-object v1, p3

    .line 16
    :goto_1
    and-int/lit8 v3, p8, 0x8

    .line 17
    .line 18
    if-eqz v3, :cond_2

    .line 19
    .line 20
    move-object v3, v2

    .line 21
    goto :goto_2

    .line 22
    :cond_2
    move-object v3, p4

    .line 23
    :goto_2
    and-int/lit8 v4, p8, 0x10

    .line 24
    .line 25
    if-eqz v4, :cond_3

    .line 26
    .line 27
    move-object v4, v2

    .line 28
    goto :goto_3

    .line 29
    :cond_3
    move-object v4, p5

    .line 30
    :goto_3
    and-int/lit8 v5, p8, 0x20

    .line 31
    .line 32
    if-eqz v5, :cond_4

    .line 33
    .line 34
    move-object v5, v2

    .line 35
    goto :goto_4

    .line 36
    :cond_4
    move-object v5, p6

    .line 37
    :goto_4
    and-int/lit8 v6, p8, 0x40

    .line 38
    .line 39
    if-eqz v6, :cond_5

    .line 40
    .line 41
    move-object/from16 p9, v2

    .line 42
    .line 43
    :goto_5
    move-object p2, p0

    .line 44
    move-object p3, p1

    .line 45
    move p4, v0

    .line 46
    move-object p5, v1

    .line 47
    move-object p6, v3

    .line 48
    move-object p7, v4

    .line 49
    move-object p8, v5

    .line 50
    goto :goto_6

    .line 51
    :cond_5
    move-object/from16 p9, p7

    .line 52
    .line 53
    goto :goto_5

    .line 54
    :goto_6
    invoke-direct/range {p2 .. p9}, Lcom/dsh/mobile/NetSchedulerModule;->finish(Lcom/dsh/mobile/NetSchedulerModule$Job;ILjava/util/Map;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    return-void
.end method

.method public static synthetic g(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/NetSchedulerModule;->workers$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic h(Lqe2;)Lqe2;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/NetSchedulerModule;->run$lambda$0$0(Lqe2;)Lqe2;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final hostHasRoom(Ljava/lang/String;Lcom/dsh/mobile/NetSchedulerModule$Limits;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule;->hostInFlight:Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Integer;

    .line 8
    .line 9
    const/4 p1, 0x0

    .line 10
    if-eqz p0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    move p0, p1

    .line 18
    :goto_0
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Limits;->getMaxPerHost()I

    .line 19
    .line 20
    .line 21
    move-result p2

    .line 22
    if-ge p0, p2, :cond_1

    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    return p0

    .line 26
    :cond_1
    return p1
.end method

.method private final limitsOf(Lcom/dsh/mobile/NetSchedulerModule$Policy;)Lcom/dsh/mobile/NetSchedulerModule$Limits;
    .locals 9

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule;->options:Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getStress()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    const-string v0, "shaky"

    .line 8
    .line 9
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    if-nez p1, :cond_0

    .line 14
    .line 15
    new-instance v0, Lcom/dsh/mobile/NetSchedulerModule$Limits;

    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxInFlight()I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxPerHost()I

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getStressStrideMs()J

    .line 26
    .line 27
    .line 28
    move-result-wide v3

    .line 29
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getIdleStrideMs()J

    .line 30
    .line 31
    .line 32
    move-result-wide v5

    .line 33
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxTransfers()I

    .line 34
    .line 35
    .line 36
    move-result v7

    .line 37
    invoke-direct/range {v0 .. v7}, Lcom/dsh/mobile/NetSchedulerModule$Limits;-><init>(IIJJI)V

    .line 38
    .line 39
    .line 40
    return-object v0

    .line 41
    :cond_0
    new-instance v1, Lcom/dsh/mobile/NetSchedulerModule$Limits;

    .line 42
    .line 43
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxInFlight()I

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    div-int/lit8 p1, p1, 0x2

    .line 48
    .line 49
    const/4 v0, 0x1

    .line 50
    invoke-static {v0, p1}, Ljava/lang/Math;->max(II)I

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxPerHost()I

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    div-int/lit8 p1, p1, 0x2

    .line 59
    .line 60
    invoke-static {v0, p1}, Ljava/lang/Math;->max(II)I

    .line 61
    .line 62
    .line 63
    move-result v3

    .line 64
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getStressStrideMs()J

    .line 65
    .line 66
    .line 67
    move-result-wide v4

    .line 68
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getIdleStrideMs()J

    .line 69
    .line 70
    .line 71
    move-result-wide v6

    .line 72
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxTransfers()I

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    div-int/lit8 p0, p0, 0x2

    .line 77
    .line 78
    invoke-static {v0, p0}, Ljava/lang/Math;->max(II)I

    .line 79
    .line 80
    .line 81
    move-result v8

    .line 82
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/NetSchedulerModule$Limits;-><init>(IIJJI)V

    .line 83
    .line 84
    .line 85
    return-object v1
.end method

.method private final pickLocked(JLcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Limits;)Lcom/dsh/mobile/NetSchedulerModule$Pick;
    .locals 25

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-wide/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v3, p3

    .line 6
    .line 7
    move-object/from16 v4, p4

    .line 8
    .line 9
    iget v5, v0, Lcom/dsh/mobile/NetSchedulerModule;->inFlight:I

    .line 10
    .line 11
    invoke-virtual {v4}, Lcom/dsh/mobile/NetSchedulerModule$Limits;->getMaxInFlight()I

    .line 12
    .line 13
    .line 14
    move-result v6

    .line 15
    const/4 v7, 0x0

    .line 16
    const-wide/16 v8, 0x0

    .line 17
    .line 18
    if-lt v5, v6, :cond_0

    .line 19
    .line 20
    new-instance v0, Lcom/dsh/mobile/NetSchedulerModule$Pick;

    .line 21
    .line 22
    invoke-direct {v0, v7, v8, v9}, Lcom/dsh/mobile/NetSchedulerModule$Pick;-><init>(Lcom/dsh/mobile/NetSchedulerModule$Job;J)V

    .line 23
    .line 24
    .line 25
    return-object v0

    .line 26
    :cond_0
    const v6, 0x7fffffff

    .line 27
    .line 28
    .line 29
    const-wide v10, 0x7fffffffffffffffL

    .line 30
    .line 31
    .line 32
    .line 33
    .line 34
    move-object v13, v7

    .line 35
    move-wide v14, v8

    .line 36
    const/4 v12, 0x0

    .line 37
    :goto_0
    const/4 v5, 0x3

    .line 38
    if-ge v12, v5, :cond_6

    .line 39
    .line 40
    iget-object v5, v0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 41
    .line 42
    aget-object v5, v5, v12

    .line 43
    .line 44
    invoke-virtual {v5}, Lpa;->isEmpty()Z

    .line 45
    .line 46
    .line 47
    move-result v17

    .line 48
    if-nez v17, :cond_4

    .line 49
    .line 50
    invoke-virtual {v5}, Ljava/util/AbstractCollection;->iterator()Ljava/util/Iterator;

    .line 51
    .line 52
    .line 53
    move-result-object v5

    .line 54
    :goto_1
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 55
    .line 56
    .line 57
    move-result v17

    .line 58
    if-eqz v17, :cond_4

    .line 59
    .line 60
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v17

    .line 64
    check-cast v17, Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 65
    .line 66
    move-wide/from16 v18, v8

    .line 67
    .line 68
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getPriority()Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 69
    .line 70
    .line 71
    move-result-object v8

    .line 72
    invoke-direct {v0, v8, v3}, Lcom/dsh/mobile/NetSchedulerModule;->allowed(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;)Z

    .line 73
    .line 74
    .line 75
    move-result v8

    .line 76
    if-eqz v8, :cond_1

    .line 77
    .line 78
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getHost()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v8

    .line 82
    invoke-direct {v0, v8, v4}, Lcom/dsh/mobile/NetSchedulerModule;->hostHasRoom(Ljava/lang/String;Lcom/dsh/mobile/NetSchedulerModule$Limits;)Z

    .line 83
    .line 84
    .line 85
    move-result v8

    .line 86
    if-eqz v8, :cond_1

    .line 87
    .line 88
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getPriority()Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 89
    .line 90
    .line 91
    move-result-object v8

    .line 92
    invoke-direct {v0, v8, v3, v4}, Lcom/dsh/mobile/NetSchedulerModule;->strideFor(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Limits;)J

    .line 93
    .line 94
    .line 95
    move-result-wide v8

    .line 96
    cmp-long v20, v8, v18

    .line 97
    .line 98
    if-lez v20, :cond_2

    .line 99
    .line 100
    move-wide/from16 v21, v8

    .line 101
    .line 102
    iget-wide v7, v0, Lcom/dsh/mobile/NetSchedulerModule;->lastStrideAt:J

    .line 103
    .line 104
    sub-long v23, v1, v7

    .line 105
    .line 106
    cmp-long v9, v23, v21

    .line 107
    .line 108
    if-gez v9, :cond_2

    .line 109
    .line 110
    add-long v7, v7, v21

    .line 111
    .line 112
    invoke-static {v14, v15, v7, v8}, Ljava/lang/Math;->max(JJ)J

    .line 113
    .line 114
    .line 115
    move-result-wide v14

    .line 116
    :cond_1
    move-wide/from16 v8, v18

    .line 117
    .line 118
    goto :goto_1

    .line 119
    :cond_2
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getPriority()Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 120
    .line 121
    .line 122
    move-result-object v5

    .line 123
    invoke-direct {v0, v5, v3}, Lcom/dsh/mobile/NetSchedulerModule;->rankOf(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;)I

    .line 124
    .line 125
    .line 126
    move-result v5

    .line 127
    if-lt v5, v6, :cond_3

    .line 128
    .line 129
    if-ne v5, v6, :cond_5

    .line 130
    .line 131
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getSeq()J

    .line 132
    .line 133
    .line 134
    move-result-wide v7

    .line 135
    cmp-long v7, v7, v10

    .line 136
    .line 137
    if-gez v7, :cond_5

    .line 138
    .line 139
    :cond_3
    invoke-virtual/range {v17 .. v17}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getSeq()J

    .line 140
    .line 141
    .line 142
    move-result-wide v10

    .line 143
    move v6, v5

    .line 144
    move-object/from16 v13, v17

    .line 145
    .line 146
    goto :goto_2

    .line 147
    :cond_4
    move-wide/from16 v18, v8

    .line 148
    .line 149
    :cond_5
    :goto_2
    add-int/lit8 v12, v12, 0x1

    .line 150
    .line 151
    move-wide/from16 v8, v18

    .line 152
    .line 153
    goto :goto_0

    .line 154
    :cond_6
    move-wide/from16 v18, v8

    .line 155
    .line 156
    if-nez v13, :cond_7

    .line 157
    .line 158
    new-instance v0, Lcom/dsh/mobile/NetSchedulerModule$Pick;

    .line 159
    .line 160
    const/4 v1, 0x0

    .line 161
    invoke-direct {v0, v1, v14, v15}, Lcom/dsh/mobile/NetSchedulerModule$Pick;-><init>(Lcom/dsh/mobile/NetSchedulerModule$Job;J)V

    .line 162
    .line 163
    .line 164
    return-object v0

    .line 165
    :cond_7
    iget-object v5, v0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 166
    .line 167
    invoke-virtual {v13}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getPriority()Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 168
    .line 169
    .line 170
    move-result-object v6

    .line 171
    invoke-virtual {v6}, Lcom/dsh/mobile/NetSchedulerModule$Priority;->getLevel()I

    .line 172
    .line 173
    .line 174
    move-result v6

    .line 175
    aget-object v5, v5, v6

    .line 176
    .line 177
    invoke-virtual {v5, v13}, Lpa;->remove(Ljava/lang/Object;)Z

    .line 178
    .line 179
    .line 180
    iget v5, v0, Lcom/dsh/mobile/NetSchedulerModule;->inFlight:I

    .line 181
    .line 182
    add-int/lit8 v5, v5, 0x1

    .line 183
    .line 184
    iput v5, v0, Lcom/dsh/mobile/NetSchedulerModule;->inFlight:I

    .line 185
    .line 186
    iget-object v5, v0, Lcom/dsh/mobile/NetSchedulerModule;->inFlightById:Ljava/util/HashMap;

    .line 187
    .line 188
    invoke-virtual {v13}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getId()Ljava/lang/String;

    .line 189
    .line 190
    .line 191
    move-result-object v6

    .line 192
    invoke-interface {v5, v6, v13}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 193
    .line 194
    .line 195
    iget-object v5, v0, Lcom/dsh/mobile/NetSchedulerModule;->hostInFlight:Ljava/util/HashMap;

    .line 196
    .line 197
    invoke-virtual {v13}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getHost()Ljava/lang/String;

    .line 198
    .line 199
    .line 200
    move-result-object v6

    .line 201
    iget-object v7, v0, Lcom/dsh/mobile/NetSchedulerModule;->hostInFlight:Ljava/util/HashMap;

    .line 202
    .line 203
    invoke-virtual {v13}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getHost()Ljava/lang/String;

    .line 204
    .line 205
    .line 206
    move-result-object v8

    .line 207
    invoke-virtual {v7, v8}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 208
    .line 209
    .line 210
    move-result-object v7

    .line 211
    check-cast v7, Ljava/lang/Integer;

    .line 212
    .line 213
    if-eqz v7, :cond_8

    .line 214
    .line 215
    invoke-virtual {v7}, Ljava/lang/Integer;->intValue()I

    .line 216
    .line 217
    .line 218
    move-result v7

    .line 219
    move/from16 v16, v7

    .line 220
    .line 221
    goto :goto_3

    .line 222
    :cond_8
    const/16 v16, 0x0

    .line 223
    .line 224
    :goto_3
    add-int/lit8 v16, v16, 0x1

    .line 225
    .line 226
    invoke-static/range {v16 .. v16}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 227
    .line 228
    .line 229
    move-result-object v7

    .line 230
    invoke-interface {v5, v6, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    invoke-virtual {v13}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getPriority()Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 234
    .line 235
    .line 236
    move-result-object v5

    .line 237
    invoke-direct {v0, v5, v3, v4}, Lcom/dsh/mobile/NetSchedulerModule;->strideFor(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Limits;)J

    .line 238
    .line 239
    .line 240
    move-result-wide v3

    .line 241
    cmp-long v3, v3, v18

    .line 242
    .line 243
    if-lez v3, :cond_9

    .line 244
    .line 245
    iput-wide v1, v0, Lcom/dsh/mobile/NetSchedulerModule;->lastStrideAt:J

    .line 246
    .line 247
    :cond_9
    new-instance v0, Lcom/dsh/mobile/NetSchedulerModule$Pick;

    .line 248
    .line 249
    move-wide/from16 v1, v18

    .line 250
    .line 251
    invoke-direct {v0, v13, v1, v2}, Lcom/dsh/mobile/NetSchedulerModule$Pick;-><init>(Lcom/dsh/mobile/NetSchedulerModule$Job;J)V

    .line 252
    .line 253
    .line 254
    return-object v0
.end method

.method private final pickStreamLocked()Lcom/dsh/mobile/NetSchedulerModule$Permit;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->options:Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxStreams()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-lez v0, :cond_1

    .line 9
    .line 10
    iget v2, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 11
    .line 12
    if-ge v2, v0, :cond_1

    .line 13
    .line 14
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamQueues:[Lpa;

    .line 15
    .line 16
    new-instance v2, Lcom/dsh/mobile/j;

    .line 17
    .line 18
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 19
    .line 20
    .line 21
    invoke-direct {p0, v0, v2}, Lcom/dsh/mobile/NetSchedulerModule;->takeBestPermit([Lpa;Lkotlin/jvm/functions/Function1;)Lcom/dsh/mobile/NetSchedulerModule$Permit;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    if-eqz v0, :cond_1

    .line 26
    .line 27
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 28
    .line 29
    add-int/lit8 v1, v1, 0x1

    .line 30
    .line 31
    iput v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 32
    .line 33
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamsPerHost:Ljava/util/HashMap;

    .line 34
    .line 35
    invoke-virtual {v0}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getHost()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    iget-object v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamsPerHost:Ljava/util/HashMap;

    .line 40
    .line 41
    invoke-virtual {v0}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getHost()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v4

    .line 45
    invoke-virtual {v3, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    check-cast v3, Ljava/lang/Integer;

    .line 50
    .line 51
    if-eqz v3, :cond_0

    .line 52
    .line 53
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    goto :goto_0

    .line 58
    :cond_0
    const/4 v3, 0x0

    .line 59
    :goto_0
    add-int/lit8 v3, v3, 0x1

    .line 60
    .line 61
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 62
    .line 63
    .line 64
    move-result-object v3

    .line 65
    invoke-interface {v1, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule;->grantedPermits:Ljava/util/HashMap;

    .line 69
    .line 70
    invoke-virtual {v0}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getId()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v1

    .line 74
    invoke-interface {p0, v1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    return-object v0

    .line 78
    :cond_1
    return-object v1
.end method

.method private static final pickStreamLocked$lambda$0(Lcom/dsh/mobile/NetSchedulerModule$Permit;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method private final pickTransferLocked(Lcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Limits;)Lcom/dsh/mobile/NetSchedulerModule$Permit;
    .locals 1

    .line 1
    iget v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 2
    .line 3
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Limits;->getMaxTransfers()I

    .line 4
    .line 5
    .line 6
    move-result p2

    .line 7
    if-ge v0, p2, :cond_0

    .line 8
    .line 9
    iget-object p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->transferQueues:[Lpa;

    .line 10
    .line 11
    new-instance v0, Lcom/dsh/mobile/k;

    .line 12
    .line 13
    invoke-direct {v0, p0, p1}, Lcom/dsh/mobile/k;-><init>(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Policy;)V

    .line 14
    .line 15
    .line 16
    invoke-direct {p0, p2, v0}, Lcom/dsh/mobile/NetSchedulerModule;->takeBestPermit([Lpa;Lkotlin/jvm/functions/Function1;)Lcom/dsh/mobile/NetSchedulerModule$Permit;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    iget p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 23
    .line 24
    add-int/lit8 p2, p2, 0x1

    .line 25
    .line 26
    iput p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 27
    .line 28
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule;->grantedPermits:Ljava/util/HashMap;

    .line 29
    .line 30
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getId()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p2

    .line 34
    invoke-interface {p0, p2, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    return-object p1

    .line 38
    :cond_0
    const/4 p0, 0x0

    .line 39
    return-object p0
.end method

.method private static final pickTransferLocked$lambda$0(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Permit;)Z
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getPriority()Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    invoke-direct {p0, p2, p1}, Lcom/dsh/mobile/NetSchedulerModule;->allowed(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method private final pump()V
    .locals 10

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 9
    .line 10
    .line 11
    iget-object v2, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 12
    .line 13
    monitor-enter v2

    .line 14
    :try_start_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 15
    .line 16
    .line 17
    move-result-wide v3

    .line 18
    iget-object v5, p0, Lcom/dsh/mobile/NetSchedulerModule;->policy:Lcom/dsh/mobile/NetSchedulerModule$Policy;

    .line 19
    .line 20
    invoke-direct {p0, v5}, Lcom/dsh/mobile/NetSchedulerModule;->limitsOf(Lcom/dsh/mobile/NetSchedulerModule$Policy;)Lcom/dsh/mobile/NetSchedulerModule$Limits;

    .line 21
    .line 22
    .line 23
    move-result-object v6

    .line 24
    :goto_0
    invoke-direct {p0, v3, v4, v5, v6}, Lcom/dsh/mobile/NetSchedulerModule;->pickLocked(JLcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Limits;)Lcom/dsh/mobile/NetSchedulerModule$Pick;

    .line 25
    .line 26
    .line 27
    move-result-object v7

    .line 28
    invoke-virtual {v7}, Lcom/dsh/mobile/NetSchedulerModule$Pick;->getJob()Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 29
    .line 30
    .line 31
    move-result-object v8

    .line 32
    if-nez v8, :cond_6

    .line 33
    .line 34
    invoke-virtual {v7}, Lcom/dsh/mobile/NetSchedulerModule$Pick;->getWakeAt()J

    .line 35
    .line 36
    .line 37
    move-result-wide v3

    .line 38
    const-wide/16 v8, 0x0

    .line 39
    .line 40
    cmp-long v3, v3, v8

    .line 41
    .line 42
    if-lez v3, :cond_0

    .line 43
    .line 44
    invoke-virtual {v7}, Lcom/dsh/mobile/NetSchedulerModule$Pick;->getWakeAt()J

    .line 45
    .line 46
    .line 47
    move-result-wide v3

    .line 48
    invoke-direct {p0, v3, v4}, Lcom/dsh/mobile/NetSchedulerModule;->scheduleWakeLocked(J)V

    .line 49
    .line 50
    .line 51
    :cond_0
    :goto_1
    invoke-direct {p0, v5, v6}, Lcom/dsh/mobile/NetSchedulerModule;->pickTransferLocked(Lcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Limits;)Lcom/dsh/mobile/NetSchedulerModule$Permit;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    if-nez v3, :cond_5

    .line 56
    .line 57
    :goto_2
    invoke-direct {p0}, Lcom/dsh/mobile/NetSchedulerModule;->pickStreamLocked()Lcom/dsh/mobile/NetSchedulerModule$Permit;

    .line 58
    .line 59
    .line 60
    move-result-object v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 61
    if-nez v3, :cond_4

    .line 62
    .line 63
    monitor-exit v2

    .line 64
    invoke-virtual {v0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 69
    .line 70
    .line 71
    :goto_3
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 72
    .line 73
    .line 74
    move-result v2

    .line 75
    if-eqz v2, :cond_1

    .line 76
    .line 77
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v2

    .line 81
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    check-cast v2, Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 85
    .line 86
    iget-object v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->workers:Ljava/util/concurrent/ExecutorService;

    .line 87
    .line 88
    new-instance v4, Lcom/dsh/mobile/a;

    .line 89
    .line 90
    const/4 v5, 0x5

    .line 91
    invoke-direct {v4, p0, v2, v5}, Lcom/dsh/mobile/a;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 92
    .line 93
    .line 94
    invoke-interface {v3, v4}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 95
    .line 96
    .line 97
    goto :goto_3

    .line 98
    :cond_1
    invoke-virtual {v1}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 103
    .line 104
    .line 105
    :cond_2
    :goto_4
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 106
    .line 107
    .line 108
    move-result v0

    .line 109
    if-eqz v0, :cond_3

    .line 110
    .line 111
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 116
    .line 117
    .line 118
    check-cast v0, Lcom/dsh/mobile/NetSchedulerModule$Permit;

    .line 119
    .line 120
    invoke-virtual {v0}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getSettled()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 121
    .line 122
    .line 123
    move-result-object v1

    .line 124
    const/4 v2, 0x0

    .line 125
    const/4 v3, 0x1

    .line 126
    invoke-virtual {v1, v2, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 127
    .line 128
    .line 129
    move-result v1

    .line 130
    if-eqz v1, :cond_2

    .line 131
    .line 132
    invoke-virtual {v0}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getPromise()Lcom/facebook/react/bridge/Promise;

    .line 133
    .line 134
    .line 135
    move-result-object v0

    .line 136
    const/4 v1, 0x0

    .line 137
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 138
    .line 139
    .line 140
    goto :goto_4

    .line 141
    :cond_3
    return-void

    .line 142
    :cond_4
    :try_start_1
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 143
    .line 144
    .line 145
    goto :goto_2

    .line 146
    :cond_5
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 147
    .line 148
    .line 149
    goto :goto_1

    .line 150
    :cond_6
    invoke-virtual {v0, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 151
    .line 152
    .line 153
    goto/16 :goto_0

    .line 154
    .line 155
    :catchall_0
    move-exception p0

    .line 156
    monitor-exit v2

    .line 157
    throw p0
.end method

.method private static final pump$lambda$1(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/NetSchedulerModule;->run(Lcom/dsh/mobile/NetSchedulerModule$Job;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final rankOf(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;)I
    .locals 0

    .line 1
    sget-object p0, Lcom/dsh/mobile/NetSchedulerModule$Priority;->SYNC:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 2
    .line 3
    if-ne p1, p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getRunning()Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    sget-object p0, Lcom/dsh/mobile/NetSchedulerModule$Priority;->USER:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/dsh/mobile/NetSchedulerModule$Priority;->getLevel()I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0

    .line 18
    :cond_0
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Priority;->getLevel()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    return p0
.end method

.method private final reject(Lcom/dsh/mobile/NetSchedulerModule$Job;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getPromise()Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0, p2, p2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final requestPump()V
    .locals 3

    .line 1
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 2
    .line 3
    new-instance v1, Lqv1;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Lqv1;-><init>(Lcom/dsh/mobile/NetSchedulerModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 10
    .line 11
    .line 12
    :catch_0
    return-void
.end method

.method private static final requestPump$lambda$0(Lcom/dsh/mobile/NetSchedulerModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/NetSchedulerModule;->pump()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final run(Lcom/dsh/mobile/NetSchedulerModule$Job;)V
    .locals 19

    .line 1
    invoke-virtual/range {p1 .. p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getCanceled()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/16 v9, 0x3e

    .line 8
    .line 9
    const/4 v10, 0x0

    .line 10
    const/4 v3, 0x0

    .line 11
    const/4 v4, 0x0

    .line 12
    const/4 v5, 0x0

    .line 13
    const/4 v6, 0x0

    .line 14
    const/4 v7, 0x0

    .line 15
    const-string v8, "canceled"

    .line 16
    .line 17
    move-object/from16 v1, p0

    .line 18
    .line 19
    move-object/from16 v2, p1

    .line 20
    .line 21
    invoke-static/range {v1 .. v10}, Lcom/dsh/mobile/NetSchedulerModule;->finish$default(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;ILjava/util/Map;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;ILjava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    move-object/from16 v2, p1

    .line 26
    .line 27
    :try_start_0
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/NetSchedulerModule;->buildCall(Lcom/dsh/mobile/NetSchedulerModule$Job;)Lvm;

    .line 28
    .line 29
    .line 30
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 31
    invoke-virtual {v2, v0}, Lcom/dsh/mobile/NetSchedulerModule$Job;->setCall(Lvm;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v2}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getCanceled()Z

    .line 35
    .line 36
    .line 37
    move-result v1

    .line 38
    if-eqz v1, :cond_1

    .line 39
    .line 40
    move-object v1, v0

    .line 41
    check-cast v1, Ljb2;

    .line 42
    .line 43
    invoke-virtual {v1}, Ljb2;->c()V

    .line 44
    .line 45
    .line 46
    :cond_1
    const/4 v11, 0x0

    .line 47
    :try_start_1
    check-cast v0, Ljb2;

    .line 48
    .line 49
    invoke-virtual {v0}, Ljb2;->e()Lqe2;

    .line 50
    .line 51
    .line 52
    move-result-object v12
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 53
    :try_start_2
    iget-object v0, v12, Lqe2;->c0:Lh31;

    .line 54
    .line 55
    iget-object v1, v12, Lqe2;->d0:Lte2;

    .line 56
    .line 57
    const/4 v3, 0x0

    .line 58
    if-eqz v1, :cond_2

    .line 59
    .line 60
    invoke-virtual {v1}, Lte2;->bytes()[B

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    if-nez v1, :cond_3

    .line 65
    .line 66
    :cond_2
    new-array v1, v3, [B

    .line 67
    .line 68
    :cond_3
    invoke-virtual {v2}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getCanceled()Z

    .line 69
    .line 70
    .line 71
    move-result v4

    .line 72
    if-eqz v4, :cond_4

    .line 73
    .line 74
    const-string v8, "canceled"

    .line 75
    .line 76
    const/16 v9, 0x3e

    .line 77
    .line 78
    const/4 v10, 0x0

    .line 79
    const/4 v3, 0x0

    .line 80
    const/4 v4, 0x0

    .line 81
    const/4 v5, 0x0

    .line 82
    const/4 v6, 0x0

    .line 83
    const/4 v7, 0x0

    .line 84
    move-object/from16 v1, p0

    .line 85
    .line 86
    invoke-static/range {v1 .. v10}, Lcom/dsh/mobile/NetSchedulerModule;->finish$default(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;ILjava/util/Map;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;ILjava/lang/Object;)V

    .line 87
    .line 88
    .line 89
    goto/16 :goto_2

    .line 90
    .line 91
    :cond_4
    new-instance v4, Ljava/util/LinkedHashMap;

    .line 92
    .line 93
    invoke-direct {v4}, Ljava/util/LinkedHashMap;-><init>()V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v0}, Lh31;->d()Ljava/util/Set;

    .line 97
    .line 98
    .line 99
    move-result-object v5

    .line 100
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 101
    .line 102
    .line 103
    move-result-object v5

    .line 104
    :goto_0
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 105
    .line 106
    .line 107
    move-result v6

    .line 108
    if-eqz v6, :cond_5

    .line 109
    .line 110
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v6

    .line 114
    check-cast v6, Ljava/lang/String;

    .line 115
    .line 116
    sget-object v7, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 117
    .line 118
    invoke-virtual {v6, v7}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v7

    .line 122
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    .line 124
    .line 125
    invoke-virtual {v0, v6}, Lh31;->g(Ljava/lang/String;)Ljava/util/List;

    .line 126
    .line 127
    .line 128
    move-result-object v13

    .line 129
    const-string v14, ", "

    .line 130
    .line 131
    const/16 v17, 0x0

    .line 132
    .line 133
    const/16 v18, 0x3e

    .line 134
    .line 135
    const/4 v15, 0x0

    .line 136
    const/16 v16, 0x0

    .line 137
    .line 138
    invoke-static/range {v13 .. v18}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v6

    .line 142
    invoke-interface {v4, v7, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 143
    .line 144
    .line 145
    goto :goto_0

    .line 146
    :cond_5
    move v0, v3

    .line 147
    iget v3, v12, Lqe2;->a0:I

    .line 148
    .line 149
    new-instance v5, Ljava/lang/String;

    .line 150
    .line 151
    sget-object v6, Lr00;->a:Ljava/nio/charset/Charset;

    .line 152
    .line 153
    invoke-direct {v5, v1, v6}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 154
    .line 155
    .line 156
    iget-object v1, v12, Lqe2;->X:Lgd2;

    .line 157
    .line 158
    iget-object v1, v1, Lgd2;->b:Ly41;

    .line 159
    .line 160
    iget-object v6, v1, Ly41;->i:Ljava/lang/String;

    .line 161
    .line 162
    iget-object v1, v12, Lqe2;->g0:Lqe2;

    .line 163
    .line 164
    new-instance v7, Lcf1;

    .line 165
    .line 166
    const/16 v8, 0xf

    .line 167
    .line 168
    invoke-direct {v7, v8}, Lcf1;-><init>(B)V

    .line 169
    .line 170
    .line 171
    invoke-static {v7, v1}, Lxj2;->d(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)Luj2;

    .line 172
    .line 173
    .line 174
    move-result-object v1

    .line 175
    invoke-interface {v1}, Luj2;->iterator()Ljava/util/Iterator;

    .line 176
    .line 177
    .line 178
    move-result-object v1

    .line 179
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 180
    .line 181
    .line 182
    move-result v7

    .line 183
    if-eqz v7, :cond_7

    .line 184
    .line 185
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object v7

    .line 189
    check-cast v7, Lqe2;

    .line 190
    .line 191
    iget v7, v7, Lqe2;->a0:I

    .line 192
    .line 193
    const/16 v8, 0x133

    .line 194
    .line 195
    if-eq v7, v8, :cond_6

    .line 196
    .line 197
    const/16 v8, 0x134

    .line 198
    .line 199
    if-eq v7, v8, :cond_6

    .line 200
    .line 201
    packed-switch v7, :pswitch_data_0

    .line 202
    .line 203
    .line 204
    goto :goto_1

    .line 205
    :cond_6
    :pswitch_0
    const/4 v0, 0x1

    .line 206
    :cond_7
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 207
    .line 208
    .line 209
    move-result-object v7

    .line 210
    const/4 v8, 0x0

    .line 211
    move-object/from16 v1, p0

    .line 212
    .line 213
    invoke-direct/range {v1 .. v8}, Lcom/dsh/mobile/NetSchedulerModule;->finish(Lcom/dsh/mobile/NetSchedulerModule$Job;ILjava/util/Map;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 214
    .line 215
    .line 216
    :goto_2
    :try_start_3
    invoke-virtual {v12}, Lqe2;->close()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 217
    .line 218
    .line 219
    goto :goto_5

    .line 220
    :catchall_0
    move-exception v0

    .line 221
    move-object v1, v0

    .line 222
    :try_start_4
    throw v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 223
    :catchall_1
    move-exception v0

    .line 224
    :try_start_5
    invoke-static {v12, v1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 225
    .line 226
    .line 227
    throw v0
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_0
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 228
    :catch_0
    move-exception v0

    .line 229
    :try_start_6
    invoke-virtual {v2}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getCanceled()Z

    .line 230
    .line 231
    .line 232
    move-result v1

    .line 233
    if-eqz v1, :cond_8

    .line 234
    .line 235
    const-string v0, "canceled"

    .line 236
    .line 237
    move-object/from16 v1, p0

    .line 238
    .line 239
    :goto_3
    move-object v8, v0

    .line 240
    goto :goto_4

    .line 241
    :cond_8
    move-object/from16 v1, p0

    .line 242
    .line 243
    invoke-direct {v1, v0}, Lcom/dsh/mobile/NetSchedulerModule;->classify(Ljava/io/IOException;)Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v0

    .line 247
    goto :goto_3

    .line 248
    :goto_4
    const/16 v9, 0x3e

    .line 249
    .line 250
    const/4 v10, 0x0

    .line 251
    const/4 v3, 0x0

    .line 252
    const/4 v4, 0x0

    .line 253
    const/4 v5, 0x0

    .line 254
    const/4 v6, 0x0

    .line 255
    const/4 v7, 0x0

    .line 256
    invoke-static/range {v1 .. v10}, Lcom/dsh/mobile/NetSchedulerModule;->finish$default(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;ILjava/util/Map;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;ILjava/lang/Object;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 257
    .line 258
    .line 259
    :goto_5
    invoke-virtual {v2, v11}, Lcom/dsh/mobile/NetSchedulerModule$Job;->setCall(Lvm;)V

    .line 260
    .line 261
    .line 262
    return-void

    .line 263
    :catchall_2
    move-exception v0

    .line 264
    invoke-virtual {v2, v11}, Lcom/dsh/mobile/NetSchedulerModule$Job;->setCall(Lvm;)V

    .line 265
    .line 266
    .line 267
    throw v0

    .line 268
    :catch_1
    const/16 v9, 0x3e

    .line 269
    .line 270
    const/4 v10, 0x0

    .line 271
    const/4 v3, 0x0

    .line 272
    const/4 v4, 0x0

    .line 273
    const/4 v5, 0x0

    .line 274
    const/4 v6, 0x0

    .line 275
    const/4 v7, 0x0

    .line 276
    const-string v8, "unavailable"

    .line 277
    .line 278
    move-object/from16 v1, p0

    .line 279
    .line 280
    invoke-static/range {v1 .. v10}, Lcom/dsh/mobile/NetSchedulerModule;->finish$default(Lcom/dsh/mobile/NetSchedulerModule;Lcom/dsh/mobile/NetSchedulerModule$Job;ILjava/util/Map;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Boolean;Ljava/lang/String;ILjava/lang/Object;)V

    .line 281
    .line 282
    .line 283
    return-void

    .line 284
    nop

    .line 285
    :pswitch_data_0
    .packed-switch 0x12c
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method private static final run$lambda$0$0(Lqe2;)Lqe2;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lqe2;->g0:Lqe2;

    .line 5
    .line 6
    return-object p0
.end method

.method private final scheduleWakeLocked(J)V
    .locals 5

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeAt:J

    .line 2
    .line 3
    const-wide/16 v2, 0x1

    .line 4
    .line 5
    cmp-long v4, v2, v0

    .line 6
    .line 7
    if-gtz v4, :cond_0

    .line 8
    .line 9
    cmp-long v0, v0, p1

    .line 10
    .line 11
    if-gtz v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeFuture:Ljava/util/concurrent/ScheduledFuture;

    .line 15
    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    invoke-interface {v0, v1}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 20
    .line 21
    .line 22
    :cond_1
    iput-wide p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeAt:J

    .line 23
    .line 24
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 25
    .line 26
    .line 27
    move-result-wide v0

    .line 28
    sub-long/2addr p1, v0

    .line 29
    cmp-long v0, p1, v2

    .line 30
    .line 31
    if-ltz v0, :cond_2

    .line 32
    .line 33
    move-wide v2, p1

    .line 34
    :cond_2
    :try_start_0
    iget-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 35
    .line 36
    new-instance p2, Lqv1;

    .line 37
    .line 38
    const/4 v0, 0x1

    .line 39
    invoke-direct {p2, p0, v0}, Lqv1;-><init>(Lcom/dsh/mobile/NetSchedulerModule;B)V

    .line 40
    .line 41
    .line 42
    sget-object v0, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 43
    .line 44
    invoke-interface {p1, p2, v2, v3, v0}, Ljava/util/concurrent/ScheduledExecutorService;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 45
    .line 46
    .line 47
    move-result-object p1
    :try_end_0
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    goto :goto_0

    .line 49
    :catch_0
    const/4 p1, 0x0

    .line 50
    :goto_0
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeFuture:Ljava/util/concurrent/ScheduledFuture;

    .line 51
    .line 52
    return-void
.end method

.method private static final scheduleWakeLocked$lambda$0(Lcom/dsh/mobile/NetSchedulerModule;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    const-wide/16 v1, 0x0

    .line 5
    .line 6
    :try_start_0
    iput-wide v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeAt:J

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    iput-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeFuture:Ljava/util/concurrent/ScheduledFuture;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    monitor-exit v0

    .line 12
    invoke-direct {p0}, Lcom/dsh/mobile/NetSchedulerModule;->pump()V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :catchall_0
    move-exception p0

    .line 17
    monitor-exit v0

    .line 18
    throw p0
.end method

.method private static final scheduler$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    const-string v1, "dsh-netsched-pump"

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    invoke-virtual {v0, p0}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method private final strideFor(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;Lcom/dsh/mobile/NetSchedulerModule$Limits;)J
    .locals 2

    .line 1
    sget-object p0, Lcom/dsh/mobile/NetSchedulerModule$Priority;->USER:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 2
    .line 3
    const-wide/16 v0, 0x0

    .line 4
    .line 5
    if-ne p1, p0, :cond_0

    .line 6
    .line 7
    return-wide v0

    .line 8
    :cond_0
    sget-object p0, Lcom/dsh/mobile/NetSchedulerModule$Priority;->SYNC:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 9
    .line 10
    if-ne p1, p0, :cond_1

    .line 11
    .line 12
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getRunning()Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    if-eqz p0, :cond_1

    .line 17
    .line 18
    return-wide v0

    .line 19
    :cond_1
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getStress()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    const-string p2, "shaky"

    .line 24
    .line 25
    invoke-static {p0, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    if-eqz p0, :cond_2

    .line 30
    .line 31
    invoke-virtual {p3}, Lcom/dsh/mobile/NetSchedulerModule$Limits;->getStressStrideMs()J

    .line 32
    .line 33
    .line 34
    move-result-wide p0

    .line 35
    return-wide p0

    .line 36
    :cond_2
    sget-object p0, Lcom/dsh/mobile/NetSchedulerModule$Priority;->IDLE:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 37
    .line 38
    if-ne p1, p0, :cond_3

    .line 39
    .line 40
    invoke-virtual {p3}, Lcom/dsh/mobile/NetSchedulerModule$Limits;->getIdleStrideMs()J

    .line 41
    .line 42
    .line 43
    move-result-wide p0

    .line 44
    return-wide p0

    .line 45
    :cond_3
    return-wide v0
.end method

.method private final takeBestPermit([Lpa;Lkotlin/jvm/functions/Function1;)Lcom/dsh/mobile/NetSchedulerModule$Permit;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "([",
            "Lpa;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Lcom/dsh/mobile/NetSchedulerModule$Permit;"
        }
    .end annotation

    .line 1
    const/4 p0, 0x0

    .line 2
    :goto_0
    const/4 v0, 0x3

    .line 3
    const/4 v1, 0x0

    .line 4
    if-ge p0, v0, :cond_3

    .line 5
    .line 6
    aget-object v0, p1, p0

    .line 7
    .line 8
    invoke-virtual {v0}, Lpa;->isEmpty()Z

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    if-nez v2, :cond_2

    .line 13
    .line 14
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    if-eqz v2, :cond_1

    .line 23
    .line 24
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    invoke-interface {p2, v2}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v3

    .line 32
    check-cast v3, Ljava/lang/Boolean;

    .line 33
    .line 34
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 35
    .line 36
    .line 37
    move-result v3

    .line 38
    if-eqz v3, :cond_0

    .line 39
    .line 40
    move-object v1, v2

    .line 41
    :cond_1
    check-cast v1, Lcom/dsh/mobile/NetSchedulerModule$Permit;

    .line 42
    .line 43
    if-eqz v1, :cond_2

    .line 44
    .line 45
    aget-object p0, p1, p0

    .line 46
    .line 47
    invoke-virtual {p0, v1}, Lpa;->remove(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    return-object v1

    .line 51
    :cond_2
    add-int/lit8 p0, p0, 0x1

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_3
    return-object v1
.end method

.method private static final workers$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    const-string v1, "dsh-netsched-io"

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    invoke-virtual {v0, p0}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method


# virtual methods
.method public final acquire(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 10
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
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
    iget-boolean v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->configured:Z

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const-string p0, "unavailable"

    .line 12
    .line 13
    const-string p1, "unavailable"

    .line 14
    .line 15
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    .line 20
    .line 21
    invoke-direct {v0, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    .line 22
    .line 23
    .line 24
    const-string p1, "id"

    .line 25
    .line 26
    const-string v1, ""

    .line 27
    .line 28
    invoke-virtual {v0, p1, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v3

    .line 32
    const-string p1, "kind"

    .line 33
    .line 34
    const-string v1, ""

    .line 35
    .line 36
    invoke-virtual {v0, p1, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v7

    .line 40
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    if-eqz p1, :cond_1

    .line 48
    .line 49
    const-string p1, "transfer"

    .line 50
    .line 51
    invoke-static {v7, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    move-result p1

    .line 55
    if-nez p1, :cond_2

    .line 56
    .line 57
    const-string p1, "stream"

    .line 58
    .line 59
    invoke-static {v7, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    move-result p1

    .line 63
    if-nez p1, :cond_2

    .line 64
    .line 65
    :cond_1
    const-string p0, "unavailable"

    .line 66
    .line 67
    const-string p1, "unavailable"

    .line 68
    .line 69
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    return-void

    .line 73
    :cond_2
    const-string p1, "priority"

    .line 74
    .line 75
    const-string v1, "sync"

    .line 76
    .line 77
    invoke-virtual {v0, p1, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    sget-object v1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 85
    .line 86
    invoke-virtual {p1, v1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object p1

    .line 90
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    const-string v1, "user"

    .line 94
    .line 95
    invoke-virtual {p1, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    move-result v1

    .line 99
    if-eqz v1, :cond_3

    .line 100
    .line 101
    sget-object p1, Lcom/dsh/mobile/NetSchedulerModule$Priority;->USER:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 102
    .line 103
    :goto_0
    move-object v6, p1

    .line 104
    goto :goto_1

    .line 105
    :cond_3
    const-string v1, "idle"

    .line 106
    .line 107
    invoke-virtual {p1, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result p1

    .line 111
    if-eqz p1, :cond_4

    .line 112
    .line 113
    sget-object p1, Lcom/dsh/mobile/NetSchedulerModule$Priority;->IDLE:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 114
    .line 115
    goto :goto_0

    .line 116
    :cond_4
    sget-object p1, Lcom/dsh/mobile/NetSchedulerModule$Priority;->SYNC:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 117
    .line 118
    goto :goto_0

    .line 119
    :goto_1
    new-instance v2, Lcom/dsh/mobile/NetSchedulerModule$Permit;

    .line 120
    .line 121
    iget-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->seqSource:Ljava/util/concurrent/atomic/AtomicLong;

    .line 122
    .line 123
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicLong;->incrementAndGet()J

    .line 124
    .line 125
    .line 126
    move-result-wide v4

    .line 127
    const-string p1, "host"

    .line 128
    .line 129
    const-string v1, ""

    .line 130
    .line 131
    invoke-virtual {v0, p1, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v8

    .line 135
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 136
    .line 137
    .line 138
    move-object v9, p2

    .line 139
    invoke-direct/range {v2 .. v9}, Lcom/dsh/mobile/NetSchedulerModule$Permit;-><init>(Ljava/lang/String;JLcom/dsh/mobile/NetSchedulerModule$Priority;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 140
    .line 141
    .line 142
    iget-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 143
    .line 144
    monitor-enter p1

    .line 145
    :try_start_1
    const-string p2, "transfer"

    .line 146
    .line 147
    invoke-static {v7, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result p2

    .line 151
    const/4 v0, 0x0

    .line 152
    const/4 v1, 0x1

    .line 153
    if-eqz p2, :cond_6

    .line 154
    .line 155
    iget-object p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->policy:Lcom/dsh/mobile/NetSchedulerModule$Policy;

    .line 156
    .line 157
    invoke-direct {p0, v6, p2}, Lcom/dsh/mobile/NetSchedulerModule;->allowed(Lcom/dsh/mobile/NetSchedulerModule$Priority;Lcom/dsh/mobile/NetSchedulerModule$Policy;)Z

    .line 158
    .line 159
    .line 160
    move-result p2

    .line 161
    if-eqz p2, :cond_5

    .line 162
    .line 163
    iget p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 164
    .line 165
    iget-object v4, p0, Lcom/dsh/mobile/NetSchedulerModule;->policy:Lcom/dsh/mobile/NetSchedulerModule$Policy;

    .line 166
    .line 167
    invoke-direct {p0, v4}, Lcom/dsh/mobile/NetSchedulerModule;->limitsOf(Lcom/dsh/mobile/NetSchedulerModule$Policy;)Lcom/dsh/mobile/NetSchedulerModule$Limits;

    .line 168
    .line 169
    .line 170
    move-result-object v4

    .line 171
    invoke-virtual {v4}, Lcom/dsh/mobile/NetSchedulerModule$Limits;->getMaxTransfers()I

    .line 172
    .line 173
    .line 174
    move-result v4

    .line 175
    if-ge p2, v4, :cond_5

    .line 176
    .line 177
    iget p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 178
    .line 179
    add-int/2addr p2, v1

    .line 180
    iput p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 181
    .line 182
    iget-object p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->grantedPermits:Ljava/util/HashMap;

    .line 183
    .line 184
    invoke-interface {p2, v3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 185
    .line 186
    .line 187
    goto :goto_4

    .line 188
    :cond_5
    iget-object p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->transferQueues:[Lpa;

    .line 189
    .line 190
    invoke-virtual {v6}, Lcom/dsh/mobile/NetSchedulerModule$Priority;->getLevel()I

    .line 191
    .line 192
    .line 193
    move-result v3

    .line 194
    aget-object p2, p2, v3

    .line 195
    .line 196
    invoke-virtual {p2, v2}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 197
    .line 198
    .line 199
    goto :goto_2

    .line 200
    :cond_6
    iget-object p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->options:Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 201
    .line 202
    invoke-virtual {p2}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxStreams()I

    .line 203
    .line 204
    .line 205
    move-result p2

    .line 206
    if-lez p2, :cond_7

    .line 207
    .line 208
    iget p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 209
    .line 210
    iget-object v4, p0, Lcom/dsh/mobile/NetSchedulerModule;->options:Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 211
    .line 212
    invoke-virtual {v4}, Lcom/dsh/mobile/NetSchedulerModule$Options;->getMaxStreams()I

    .line 213
    .line 214
    .line 215
    move-result v4

    .line 216
    if-lt p2, v4, :cond_7

    .line 217
    .line 218
    iget-object p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamQueues:[Lpa;

    .line 219
    .line 220
    invoke-virtual {v6}, Lcom/dsh/mobile/NetSchedulerModule$Priority;->getLevel()I

    .line 221
    .line 222
    .line 223
    move-result v3

    .line 224
    aget-object p2, p2, v3

    .line 225
    .line 226
    invoke-virtual {p2, v2}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 227
    .line 228
    .line 229
    :goto_2
    move p2, v0

    .line 230
    goto :goto_5

    .line 231
    :cond_7
    iget p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 232
    .line 233
    add-int/2addr p2, v1

    .line 234
    iput p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 235
    .line 236
    iget-object p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamsPerHost:Ljava/util/HashMap;

    .line 237
    .line 238
    invoke-virtual {v2}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getHost()Ljava/lang/String;

    .line 239
    .line 240
    .line 241
    move-result-object v4

    .line 242
    iget-object v5, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamsPerHost:Ljava/util/HashMap;

    .line 243
    .line 244
    invoke-virtual {v2}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getHost()Ljava/lang/String;

    .line 245
    .line 246
    .line 247
    move-result-object v6

    .line 248
    invoke-virtual {v5, v6}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 249
    .line 250
    .line 251
    move-result-object v5

    .line 252
    check-cast v5, Ljava/lang/Integer;

    .line 253
    .line 254
    if-eqz v5, :cond_8

    .line 255
    .line 256
    invoke-virtual {v5}, Ljava/lang/Integer;->intValue()I

    .line 257
    .line 258
    .line 259
    move-result v5

    .line 260
    goto :goto_3

    .line 261
    :cond_8
    move v5, v0

    .line 262
    :goto_3
    add-int/2addr v5, v1

    .line 263
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 264
    .line 265
    .line 266
    move-result-object v5

    .line 267
    invoke-interface {p2, v4, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 268
    .line 269
    .line 270
    iget-object p2, p0, Lcom/dsh/mobile/NetSchedulerModule;->grantedPermits:Ljava/util/HashMap;

    .line 271
    .line 272
    invoke-interface {p2, v3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 273
    .line 274
    .line 275
    :goto_4
    move p2, v1

    .line 276
    :goto_5
    monitor-exit p1

    .line 277
    if-eqz p2, :cond_a

    .line 278
    .line 279
    invoke-virtual {v2}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getSettled()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 280
    .line 281
    .line 282
    move-result-object p0

    .line 283
    invoke-virtual {p0, v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 284
    .line 285
    .line 286
    move-result p0

    .line 287
    if-eqz p0, :cond_9

    .line 288
    .line 289
    const/4 p0, 0x0

    .line 290
    invoke-interface {v9, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 291
    .line 292
    .line 293
    :cond_9
    return-void

    .line 294
    :cond_a
    invoke-direct {p0}, Lcom/dsh/mobile/NetSchedulerModule;->requestPump()V

    .line 295
    .line 296
    .line 297
    return-void

    .line 298
    :catchall_0
    move-exception v0

    .line 299
    move-object p0, v0

    .line 300
    monitor-exit p1

    .line 301
    throw p0

    .line 302
    :catch_0
    move-object v9, p2

    .line 303
    const-string p0, "unavailable"

    .line 304
    .line 305
    const-string p1, "unavailable"

    .line 306
    .line 307
    invoke-interface {v9, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 308
    .line 309
    .line 310
    return-void
.end method

.method public final cancel(Ljava/lang/String;)V
    .locals 10
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_5

    .line 9
    .line 10
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 11
    .line 12
    monitor-enter v0

    .line 13
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 14
    .line 15
    array-length v2, v1

    .line 16
    const/4 v3, 0x0

    .line 17
    const/4 v4, 0x0

    .line 18
    move v5, v3

    .line 19
    move-object v6, v4

    .line 20
    :goto_0
    if-ge v5, v2, :cond_2

    .line 21
    .line 22
    aget-object v7, v1, v5

    .line 23
    .line 24
    invoke-virtual {v7}, Ljava/util/AbstractCollection;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object v7

    .line 28
    :cond_0
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v8

    .line 32
    if-eqz v8, :cond_1

    .line 33
    .line 34
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v8

    .line 38
    check-cast v8, Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 39
    .line 40
    invoke-virtual {v8}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getId()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v9

    .line 44
    invoke-static {v9, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    move-result v9

    .line 48
    if-eqz v9, :cond_0

    .line 49
    .line 50
    invoke-interface {v7}, Ljava/util/Iterator;->remove()V

    .line 51
    .line 52
    .line 53
    move-object v6, v8

    .line 54
    :cond_1
    if-nez v6, :cond_2

    .line 55
    .line 56
    add-int/lit8 v5, v5, 0x1

    .line 57
    .line 58
    goto :goto_0

    .line 59
    :cond_2
    const/4 v1, 0x1

    .line 60
    if-nez v6, :cond_3

    .line 61
    .line 62
    iget-object v2, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlightById:Ljava/util/HashMap;

    .line 63
    .line 64
    invoke-virtual {v2, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object p1

    .line 68
    check-cast p1, Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 69
    .line 70
    if-eqz p1, :cond_3

    .line 71
    .line 72
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getSettled()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 77
    .line 78
    .line 79
    move-result v2

    .line 80
    if-nez v2, :cond_3

    .line 81
    .line 82
    invoke-virtual {p1, v1}, Lcom/dsh/mobile/NetSchedulerModule$Job;->setCanceled(Z)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 83
    .line 84
    .line 85
    move-object v4, p1

    .line 86
    :cond_3
    monitor-exit v0

    .line 87
    if-eqz v6, :cond_4

    .line 88
    .line 89
    invoke-virtual {v6}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getSettled()Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    invoke-virtual {p1, v3, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 94
    .line 95
    .line 96
    move-result p1

    .line 97
    if-eqz p1, :cond_4

    .line 98
    .line 99
    const-string p1, "canceled"

    .line 100
    .line 101
    invoke-direct {p0, v6, p1}, Lcom/dsh/mobile/NetSchedulerModule;->reject(Lcom/dsh/mobile/NetSchedulerModule$Job;Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    :cond_4
    if-eqz v4, :cond_5

    .line 105
    .line 106
    invoke-virtual {v4}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getCall()Lvm;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    if-eqz p0, :cond_5

    .line 111
    .line 112
    check-cast p0, Ljb2;

    .line 113
    .line 114
    invoke-virtual {p0}, Ljb2;->c()V

    .line 115
    .line 116
    .line 117
    :cond_5
    return-void

    .line 118
    :catchall_0
    move-exception p0

    .line 119
    monitor-exit v0

    .line 120
    throw p0
.end method

.method public final configure(Ljava/lang/String;)V
    .locals 11
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    .line 8
    .line 9
    goto :goto_0

    .line 10
    :catch_0
    new-instance v0, Lorg/json/JSONObject;

    .line 11
    .line 12
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 13
    .line 14
    .line 15
    :goto_0
    new-instance v1, Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 16
    .line 17
    const-string p1, "maxInFlight"

    .line 18
    .line 19
    const/16 v2, 0x18

    .line 20
    .line 21
    invoke-virtual {v0, p1, v2}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    const/4 v10, 0x1

    .line 26
    if-ge p1, v10, :cond_0

    .line 27
    .line 28
    move p1, v10

    .line 29
    :cond_0
    const-string v3, "maxPerHost"

    .line 30
    .line 31
    invoke-virtual {v0, v3, v2}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-ge v2, v10, :cond_1

    .line 36
    .line 37
    move v3, v10

    .line 38
    goto :goto_1

    .line 39
    :cond_1
    move v3, v2

    .line 40
    :goto_1
    const-string v2, "stressStrideMs"

    .line 41
    .line 42
    const-wide/16 v4, 0x12c

    .line 43
    .line 44
    invoke-virtual {v0, v2, v4, v5}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 45
    .line 46
    .line 47
    move-result-wide v4

    .line 48
    const-wide/16 v6, 0x0

    .line 49
    .line 50
    cmp-long v2, v4, v6

    .line 51
    .line 52
    if-gez v2, :cond_2

    .line 53
    .line 54
    move-wide v4, v6

    .line 55
    :cond_2
    const-string v2, "idleStrideMs"

    .line 56
    .line 57
    const-wide/16 v8, 0x4b0

    .line 58
    .line 59
    invoke-virtual {v0, v2, v8, v9}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 60
    .line 61
    .line 62
    move-result-wide v8

    .line 63
    cmp-long v2, v8, v6

    .line 64
    .line 65
    if-ltz v2, :cond_3

    .line 66
    .line 67
    move-wide v6, v8

    .line 68
    :cond_3
    const-string v2, "maxTransfers"

    .line 69
    .line 70
    const/4 v8, 0x4

    .line 71
    invoke-virtual {v0, v2, v8}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 72
    .line 73
    .line 74
    move-result v2

    .line 75
    if-ge v2, v10, :cond_4

    .line 76
    .line 77
    move v8, v10

    .line 78
    goto :goto_2

    .line 79
    :cond_4
    move v8, v2

    .line 80
    :goto_2
    const-string v2, "maxStreams"

    .line 81
    .line 82
    const/4 v9, 0x0

    .line 83
    invoke-virtual {v0, v2, v9}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    if-gez v0, :cond_5

    .line 88
    .line 89
    :goto_3
    move v2, p1

    .line 90
    goto :goto_4

    .line 91
    :cond_5
    move v9, v0

    .line 92
    goto :goto_3

    .line 93
    :goto_4
    invoke-direct/range {v1 .. v9}, Lcom/dsh/mobile/NetSchedulerModule$Options;-><init>(IIJJII)V

    .line 94
    .line 95
    .line 96
    iput-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->options:Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 97
    .line 98
    iput-boolean v10, p0, Lcom/dsh/mobile/NetSchedulerModule;->configured:Z

    .line 99
    .line 100
    invoke-direct {p0}, Lcom/dsh/mobile/NetSchedulerModule;->requestPump()V

    .line 101
    .line 102
    .line 103
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHNetScheduler"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlightById:Ljava/util/HashMap;

    .line 5
    .line 6
    invoke-virtual {v1}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-interface {v1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    :cond_0
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    if-eqz v2, :cond_1

    .line 19
    .line 20
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    check-cast v2, Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 28
    .line 29
    invoke-virtual {v2}, Lcom/dsh/mobile/NetSchedulerModule$Job;->getCall()Lvm;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    if-eqz v2, :cond_0

    .line 34
    .line 35
    check-cast v2, Ljb2;

    .line 36
    .line 37
    invoke-virtual {v2}, Ljb2;->c()V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlightById:Ljava/util/HashMap;

    .line 42
    .line 43
    invoke-virtual {v1}, Ljava/util/HashMap;->clear()V

    .line 44
    .line 45
    .line 46
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->hostInFlight:Ljava/util/HashMap;

    .line 47
    .line 48
    invoke-virtual {v1}, Ljava/util/HashMap;->clear()V

    .line 49
    .line 50
    .line 51
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 52
    .line 53
    array-length v2, v1

    .line 54
    const/4 v3, 0x0

    .line 55
    move v4, v3

    .line 56
    :goto_1
    if-ge v4, v2, :cond_2

    .line 57
    .line 58
    aget-object v5, v1, v4

    .line 59
    .line 60
    invoke-virtual {v5}, Lpa;->clear()V

    .line 61
    .line 62
    .line 63
    add-int/lit8 v4, v4, 0x1

    .line 64
    .line 65
    goto :goto_1

    .line 66
    :cond_2
    iput v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlight:I

    .line 67
    .line 68
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->transferQueues:[Lpa;

    .line 69
    .line 70
    array-length v2, v1

    .line 71
    move v4, v3

    .line 72
    :goto_2
    if-ge v4, v2, :cond_3

    .line 73
    .line 74
    aget-object v5, v1, v4

    .line 75
    .line 76
    invoke-virtual {v5}, Lpa;->clear()V

    .line 77
    .line 78
    .line 79
    add-int/lit8 v4, v4, 0x1

    .line 80
    .line 81
    goto :goto_2

    .line 82
    :cond_3
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamQueues:[Lpa;

    .line 83
    .line 84
    array-length v2, v1

    .line 85
    move v4, v3

    .line 86
    :goto_3
    if-ge v4, v2, :cond_4

    .line 87
    .line 88
    aget-object v5, v1, v4

    .line 89
    .line 90
    invoke-virtual {v5}, Lpa;->clear()V

    .line 91
    .line 92
    .line 93
    add-int/lit8 v4, v4, 0x1

    .line 94
    .line 95
    goto :goto_3

    .line 96
    :cond_4
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->grantedPermits:Ljava/util/HashMap;

    .line 97
    .line 98
    invoke-virtual {v1}, Ljava/util/HashMap;->clear()V

    .line 99
    .line 100
    .line 101
    iput v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 102
    .line 103
    iput v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 104
    .line 105
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamsPerHost:Ljava/util/HashMap;

    .line 106
    .line 107
    invoke-virtual {v1}, Ljava/util/HashMap;->clear()V

    .line 108
    .line 109
    .line 110
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeFuture:Ljava/util/concurrent/ScheduledFuture;

    .line 111
    .line 112
    if-eqz v1, :cond_5

    .line 113
    .line 114
    invoke-interface {v1, v3}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 115
    .line 116
    .line 117
    :cond_5
    const/4 v1, 0x0

    .line 118
    iput-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeFuture:Ljava/util/concurrent/ScheduledFuture;

    .line 119
    .line 120
    const-wide/16 v1, 0x0

    .line 121
    .line 122
    iput-wide v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->wakeAt:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 123
    .line 124
    monitor-exit v0

    .line 125
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 126
    .line 127
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 128
    .line 129
    .line 130
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->workers:Ljava/util/concurrent/ExecutorService;

    .line 131
    .line 132
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 133
    .line 134
    .line 135
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 136
    .line 137
    .line 138
    return-void

    .line 139
    :catchall_0
    move-exception p0

    .line 140
    monitor-exit v0

    .line 141
    throw p0
.end method

.method public final release(Ljava/lang/String;)V
    .locals 5
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_7

    .line 9
    .line 10
    iget-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 11
    .line 12
    monitor-enter v0

    .line 13
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->grantedPermits:Ljava/util/HashMap;

    .line 14
    .line 15
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    check-cast p1, Lcom/dsh/mobile/NetSchedulerModule$Permit;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    if-nez p1, :cond_0

    .line 22
    .line 23
    monitor-exit v0

    .line 24
    return-void

    .line 25
    :cond_0
    :try_start_1
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getKind()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    const-string v2, "transfer"

    .line 30
    .line 31
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    const/4 v3, 0x0

    .line 36
    const/4 v4, 0x1

    .line 37
    if-eqz v2, :cond_2

    .line 38
    .line 39
    iget p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 40
    .line 41
    sub-int/2addr p1, v4

    .line 42
    if-ltz p1, :cond_1

    .line 43
    .line 44
    move v3, p1

    .line 45
    :cond_1
    iput v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_2
    const-string v2, "stream"

    .line 49
    .line 50
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-eqz v1, :cond_6

    .line 55
    .line 56
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 57
    .line 58
    sub-int/2addr v1, v4

    .line 59
    if-gez v1, :cond_3

    .line 60
    .line 61
    move v1, v3

    .line 62
    :cond_3
    iput v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 63
    .line 64
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamsPerHost:Ljava/util/HashMap;

    .line 65
    .line 66
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getHost()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v2

    .line 70
    invoke-virtual {v1, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v1

    .line 74
    check-cast v1, Ljava/lang/Integer;

    .line 75
    .line 76
    if-eqz v1, :cond_4

    .line 77
    .line 78
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 79
    .line 80
    .line 81
    move-result v3

    .line 82
    :cond_4
    sub-int/2addr v3, v4

    .line 83
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->streamsPerHost:Ljava/util/HashMap;

    .line 84
    .line 85
    if-gtz v3, :cond_5

    .line 86
    .line 87
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getHost()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    goto :goto_0

    .line 95
    :cond_5
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Permit;->getHost()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object p1

    .line 99
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    invoke-interface {v1, p1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 104
    .line 105
    .line 106
    :goto_0
    move v3, v4

    .line 107
    :cond_6
    monitor-exit v0

    .line 108
    if-eqz v3, :cond_7

    .line 109
    .line 110
    invoke-direct {p0}, Lcom/dsh/mobile/NetSchedulerModule;->requestPump()V

    .line 111
    .line 112
    .line 113
    :cond_7
    return-void

    .line 114
    :catchall_0
    move-exception p0

    .line 115
    monitor-exit v0

    .line 116
    throw p0
.end method

.method public final request(Ljava/lang/String;DLcom/facebook/react/bridge/Promise;)V
    .locals 21
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v12, p4

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-boolean v1, v0, Lcom/dsh/mobile/NetSchedulerModule;->configured:Z

    .line 12
    .line 13
    if-nez v1, :cond_0

    .line 14
    .line 15
    const-string v0, "unavailable"

    .line 16
    .line 17
    const-string v1, "unavailable"

    .line 18
    .line 19
    invoke-interface {v12, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    :try_start_0
    new-instance v1, Lorg/json/JSONObject;

    .line 24
    .line 25
    move-object/from16 v2, p1

    .line 26
    .line 27
    invoke-direct {v1, v2}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    .line 28
    .line 29
    .line 30
    const-string v2, "id"

    .line 31
    .line 32
    const-string v3, ""

    .line 33
    .line 34
    invoke-virtual {v1, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    const-string v3, "url"

    .line 39
    .line 40
    const-string v4, ""

    .line 41
    .line 42
    invoke-virtual {v1, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v6

    .line 46
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    if-eqz v3, :cond_1

    .line 54
    .line 55
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 59
    .line 60
    .line 61
    move-result v3

    .line 62
    if-nez v3, :cond_2

    .line 63
    .line 64
    :cond_1
    const-string v0, "unavailable"

    .line 65
    .line 66
    const-string v1, "unavailable"

    .line 67
    .line 68
    invoke-interface {v12, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    return-void

    .line 72
    :cond_2
    new-instance v7, Ljava/util/LinkedHashMap;

    .line 73
    .line 74
    invoke-direct {v7}, Ljava/util/LinkedHashMap;-><init>()V

    .line 75
    .line 76
    .line 77
    const-string v3, "headers"

    .line 78
    .line 79
    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 80
    .line 81
    .line 82
    move-result-object v3

    .line 83
    if-eqz v3, :cond_3

    .line 84
    .line 85
    invoke-virtual {v3}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object v4

    .line 89
    :goto_0
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result v5

    .line 93
    if-eqz v5, :cond_3

    .line 94
    .line 95
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v5

    .line 99
    check-cast v5, Ljava/lang/String;

    .line 100
    .line 101
    const-string v8, ""

    .line 102
    .line 103
    invoke-virtual {v3, v5, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object v8

    .line 107
    invoke-interface {v7, v5, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_3
    const-string v3, "body"

    .line 112
    .line 113
    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 114
    .line 115
    .line 116
    move-result v3

    .line 117
    if-eqz v3, :cond_4

    .line 118
    .line 119
    const-string v3, "body"

    .line 120
    .line 121
    invoke-virtual {v1, v3}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    .line 122
    .line 123
    .line 124
    move-result v3

    .line 125
    if-nez v3, :cond_4

    .line 126
    .line 127
    const-string v3, "body"

    .line 128
    .line 129
    const-string v4, ""

    .line 130
    .line 131
    invoke-virtual {v1, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v3

    .line 135
    :goto_1
    move-object v8, v3

    .line 136
    goto :goto_2

    .line 137
    :cond_4
    const/4 v3, 0x0

    .line 138
    goto :goto_1

    .line 139
    :goto_2
    const-string v3, "priority"

    .line 140
    .line 141
    const-string v4, "sync"

    .line 142
    .line 143
    invoke-virtual {v1, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object v3

    .line 147
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 148
    .line 149
    .line 150
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 151
    .line 152
    invoke-virtual {v3, v4}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object v3

    .line 156
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    .line 158
    .line 159
    const-string v5, "user"

    .line 160
    .line 161
    invoke-virtual {v3, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v5

    .line 165
    if-eqz v5, :cond_5

    .line 166
    .line 167
    sget-object v3, Lcom/dsh/mobile/NetSchedulerModule$Priority;->USER:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 168
    .line 169
    :goto_3
    move-object v9, v3

    .line 170
    goto :goto_4

    .line 171
    :cond_5
    const-string v5, "idle"

    .line 172
    .line 173
    invoke-virtual {v3, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 174
    .line 175
    .line 176
    move-result v3

    .line 177
    if-eqz v3, :cond_6

    .line 178
    .line 179
    sget-object v3, Lcom/dsh/mobile/NetSchedulerModule$Priority;->IDLE:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 180
    .line 181
    goto :goto_3

    .line 182
    :cond_6
    sget-object v3, Lcom/dsh/mobile/NetSchedulerModule$Priority;->SYNC:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 183
    .line 184
    goto :goto_3

    .line 185
    :goto_4
    iget-object v3, v0, Lcom/dsh/mobile/NetSchedulerModule;->seqSource:Ljava/util/concurrent/atomic/AtomicLong;

    .line 186
    .line 187
    invoke-virtual {v3}, Ljava/util/concurrent/atomic/AtomicLong;->incrementAndGet()J

    .line 188
    .line 189
    .line 190
    move-result-wide v10

    .line 191
    const-string v3, "method"

    .line 192
    .line 193
    const-string v5, "GET"

    .line 194
    .line 195
    invoke-virtual {v1, v3, v5}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v1

    .line 199
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 200
    .line 201
    .line 202
    move-result v3

    .line 203
    if-nez v3, :cond_7

    .line 204
    .line 205
    const-string v1, "GET"

    .line 206
    .line 207
    :cond_7
    invoke-virtual {v1, v4}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object v5

    .line 211
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 212
    .line 213
    .line 214
    move-wide/from16 v3, p2

    .line 215
    .line 216
    double-to-long v13, v3

    .line 217
    const-wide/16 v15, 0x1

    .line 218
    .line 219
    const-wide/32 v17, 0x927c0

    .line 220
    .line 221
    .line 222
    invoke-static/range {v13 .. v18}, Lhw3;->d(JJJ)J

    .line 223
    .line 224
    .line 225
    move-result-wide v3

    .line 226
    new-instance v1, Lcom/dsh/mobile/NetSchedulerModule$Job;

    .line 227
    .line 228
    move-wide/from16 v19, v10

    .line 229
    .line 230
    move-wide v10, v3

    .line 231
    move-wide/from16 v3, v19

    .line 232
    .line 233
    invoke-direct/range {v1 .. v12}, Lcom/dsh/mobile/NetSchedulerModule$Job;-><init>(Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Lcom/dsh/mobile/NetSchedulerModule$Priority;JLcom/facebook/react/bridge/Promise;)V

    .line 234
    .line 235
    .line 236
    iget-object v2, v0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 237
    .line 238
    monitor-enter v2

    .line 239
    :try_start_1
    iget-object v3, v0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 240
    .line 241
    invoke-virtual {v9}, Lcom/dsh/mobile/NetSchedulerModule$Priority;->getLevel()I

    .line 242
    .line 243
    .line 244
    move-result v4

    .line 245
    aget-object v3, v3, v4

    .line 246
    .line 247
    invoke-virtual {v3, v1}, Lpa;->addLast(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 248
    .line 249
    .line 250
    monitor-exit v2

    .line 251
    invoke-direct {v0}, Lcom/dsh/mobile/NetSchedulerModule;->requestPump()V

    .line 252
    .line 253
    .line 254
    return-void

    .line 255
    :catchall_0
    move-exception v0

    .line 256
    monitor-exit v2

    .line 257
    throw v0

    .line 258
    :catch_0
    const-string v0, "unavailable"

    .line 259
    .line 260
    const-string v1, "unavailable"

    .line 261
    .line 262
    invoke-interface {v12, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 263
    .line 264
    .line 265
    return-void
.end method

.method public final setPolicy(Ljava/lang/String;)V
    .locals 8
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    .line 8
    .line 9
    iget-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule;->policy:Lcom/dsh/mobile/NetSchedulerModule$Policy;

    .line 10
    .line 11
    const-string v1, "stress"

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    if-eqz v2, :cond_1

    .line 18
    .line 19
    const-string v2, "good"

    .line 20
    .line 21
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    sget-object v3, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 29
    .line 30
    invoke-virtual {v1, v3}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    const-string v3, "shaky"

    .line 38
    .line 39
    invoke-virtual {v1, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    if-nez v4, :cond_0

    .line 44
    .line 45
    const-string v3, "dead"

    .line 46
    .line 47
    invoke-virtual {v1, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    if-eqz v1, :cond_2

    .line 52
    .line 53
    :cond_0
    move-object v2, v3

    .line 54
    goto :goto_0

    .line 55
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getStress()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    :cond_2
    :goto_0
    new-instance v1, Lcom/dsh/mobile/NetSchedulerModule$Policy;

    .line 60
    .line 61
    const-string v3, "foreground"

    .line 62
    .line 63
    invoke-virtual {v0, v3}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 64
    .line 65
    .line 66
    move-result v4

    .line 67
    if-eqz v4, :cond_3

    .line 68
    .line 69
    const/4 v4, 0x1

    .line 70
    invoke-virtual {v0, v3, v4}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    goto :goto_1

    .line 75
    :cond_3
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getForeground()Z

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    :goto_1
    const-string v4, "running"

    .line 80
    .line 81
    invoke-virtual {v0, v4}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 82
    .line 83
    .line 84
    move-result v5

    .line 85
    const/4 v6, 0x0

    .line 86
    if-eqz v5, :cond_4

    .line 87
    .line 88
    invoke-virtual {v0, v4, v6}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 89
    .line 90
    .line 91
    move-result v4

    .line 92
    goto :goto_2

    .line 93
    :cond_4
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getRunning()Z

    .line 94
    .line 95
    .line 96
    move-result v4

    .line 97
    :goto_2
    const-string v5, "saveData"

    .line 98
    .line 99
    invoke-virtual {v0, v5}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 100
    .line 101
    .line 102
    move-result v7

    .line 103
    if-eqz v7, :cond_5

    .line 104
    .line 105
    invoke-virtual {v0, v5, v6}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 106
    .line 107
    .line 108
    move-result p1

    .line 109
    goto :goto_3

    .line 110
    :cond_5
    invoke-virtual {p1}, Lcom/dsh/mobile/NetSchedulerModule$Policy;->getSaveData()Z

    .line 111
    .line 112
    .line 113
    move-result p1

    .line 114
    :goto_3
    invoke-direct {v1, v3, v2, v4, p1}, Lcom/dsh/mobile/NetSchedulerModule$Policy;-><init>(ZLjava/lang/String;ZZ)V

    .line 115
    .line 116
    .line 117
    iput-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->policy:Lcom/dsh/mobile/NetSchedulerModule$Policy;

    .line 118
    .line 119
    invoke-direct {p0}, Lcom/dsh/mobile/NetSchedulerModule;->requestPump()V

    .line 120
    .line 121
    .line 122
    :catch_0
    return-void
.end method

.method public final stats(Lcom/facebook/react/bridge/Promise;)V
    .locals 5
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    iget-object v1, p0, Lcom/dsh/mobile/NetSchedulerModule;->lock:Ljava/lang/Object;

    .line 9
    .line 10
    monitor-enter v1

    .line 11
    :try_start_0
    const-string v2, "inFlight"

    .line 12
    .line 13
    iget v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->inFlight:I

    .line 14
    .line 15
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 16
    .line 17
    .line 18
    const-string v2, "queuedUser"

    .line 19
    .line 20
    iget-object v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 21
    .line 22
    const/4 v4, 0x0

    .line 23
    aget-object v3, v3, v4

    .line 24
    .line 25
    invoke-virtual {v3}, Lpa;->b()I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 30
    .line 31
    .line 32
    const-string v2, "queuedSync"

    .line 33
    .line 34
    iget-object v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 35
    .line 36
    const/4 v4, 0x1

    .line 37
    aget-object v3, v3, v4

    .line 38
    .line 39
    invoke-virtual {v3}, Lpa;->b()I

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 44
    .line 45
    .line 46
    const-string v2, "queuedIdle"

    .line 47
    .line 48
    iget-object v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->queues:[Lpa;

    .line 49
    .line 50
    const/4 v4, 0x2

    .line 51
    aget-object v3, v3, v4

    .line 52
    .line 53
    invoke-virtual {v3}, Lpa;->b()I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 58
    .line 59
    .line 60
    const-string v2, "transfers"

    .line 61
    .line 62
    iget v3, p0, Lcom/dsh/mobile/NetSchedulerModule;->transfersInFlight:I

    .line 63
    .line 64
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 65
    .line 66
    .line 67
    const-string v2, "streams"

    .line 68
    .line 69
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule;->streams:I

    .line 70
    .line 71
    invoke-interface {v0, v2, p0}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 72
    .line 73
    .line 74
    monitor-exit v1

    .line 75
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    return-void

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    monitor-exit v1

    .line 81
    throw p0
.end method

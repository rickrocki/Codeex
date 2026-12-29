.class public final Lcom/swmansion/worklets/networking/Networking;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/worklets/networking/Networking$Companion;,
        Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/worklets/networking/Networking$Companion;

.field public static final ERROR_ABORTED:I = 0x2

.field public static final ERROR_NETWORK:I = 0x0

.field public static final ERROR_TIMEOUT:I = 0x1

.field private static final MAX_CLOSE_REASON_BYTES:I = 0x7b

.field private static final METHODS_REQUIRING_BODY:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final PROGRESS_INTERVAL_MS:J = 0x32L

.field private static final READ_BUFFER_SIZE:J = 0x10000L


# instance fields
.field private final mAbortedIds:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private final mCalls:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Long;",
            "Lvm;",
            ">;"
        }
    .end annotation
.end field

.field private final mClient$delegate:Lkotlin/Lazy;

.field private final mCookieHandler$delegate:Lkotlin/Lazy;

.field private final mWebSockets:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Long;",
            "Lcom/swmansion/worklets/networking/WorkletsWebSocket;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/worklets/networking/Networking$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/worklets/networking/Networking$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/worklets/networking/Networking;->Companion:Lcom/swmansion/worklets/networking/Networking$Companion;

    .line 8
    .line 9
    const-string v0, "PUT"

    .line 10
    .line 11
    const-string v1, "PATCH"

    .line 12
    .line 13
    const-string v2, "POST"

    .line 14
    .line 15
    filled-new-array {v2, v0, v1}, [Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-static {v0}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    sput-object v0, Lcom/swmansion/worklets/networking/Networking;->METHODS_REQUIRING_BODY:Ljava/util/Set;

    .line 24
    .line 25
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lji1;

    .line 5
    .line 6
    const/4 v1, 0x5

    .line 7
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 8
    .line 9
    .line 10
    new-instance v1, Lxt2;

    .line 11
    .line 12
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 13
    .line 14
    .line 15
    iput-object v1, p0, Lcom/swmansion/worklets/networking/Networking;->mCookieHandler$delegate:Lkotlin/Lazy;

    .line 16
    .line 17
    new-instance v0, Lia;

    .line 18
    .line 19
    const/16 v1, 0x1b

    .line 20
    .line 21
    invoke-direct {v0, p0, v1}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    new-instance v1, Lxt2;

    .line 25
    .line 26
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 27
    .line 28
    .line 29
    iput-object v1, p0, Lcom/swmansion/worklets/networking/Networking;->mClient$delegate:Lkotlin/Lazy;

    .line 30
    .line 31
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 32
    .line 33
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object v0, p0, Lcom/swmansion/worklets/networking/Networking;->mCalls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 37
    .line 38
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 39
    .line 40
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object v0, p0, Lcom/swmansion/worklets/networking/Networking;->mWebSockets:Ljava/util/concurrent/ConcurrentHashMap;

    .line 44
    .line 45
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 46
    .line 47
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 48
    .line 49
    .line 50
    invoke-static {v0}, Ljava/util/Collections;->newSetFromMap(Ljava/util/Map;)Ljava/util/Set;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    iput-object v0, p0, Lcom/swmansion/worklets/networking/Networking;->mAbortedIds:Ljava/util/Set;

    .line 58
    .line 59
    return-void
.end method

.method public static synthetic a()Lcom/facebook/react/modules/network/ForwardingCookieHandler;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/worklets/networking/Networking;->mCookieHandler_delegate$lambda$0()Lcom/facebook/react/modules/network/ForwardingCookieHandler;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static final synthetic access$cleanup(Lcom/swmansion/worklets/networking/Networking;J)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/worklets/networking/Networking;->cleanup(J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$errorCode(Lcom/swmansion/worklets/networking/Networking;JLvm;Ljava/io/IOException;)I
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/worklets/networking/Networking;->errorCode(JLvm;Ljava/io/IOException;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$handleResponse(Lcom/swmansion/worklets/networking/Networking;Lqe2;Lcom/swmansion/worklets/networking/NetworkRequestListener;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/worklets/networking/Networking;->handleResponse(Lqe2;Lcom/swmansion/worklets/networking/NetworkRequestListener;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/swmansion/worklets/networking/Networking;)Loy1;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/worklets/networking/Networking;->mClient_delegate$lambda$0(Lcom/swmansion/worklets/networking/Networking;)Loy1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final buildCall(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/String;[Ljava/lang/String;[BDZLcom/swmansion/worklets/networking/NetworkRequestListener;)Lvm;
    .locals 13

    .line 1
    move-object/from16 v0, p3

    .line 2
    .line 3
    move-object/from16 v1, p5

    .line 4
    .line 5
    move-wide/from16 v2, p6

    .line 6
    .line 7
    move-object/from16 v4, p9

    .line 8
    .line 9
    new-instance v5, Led2;

    .line 10
    .line 11
    invoke-direct {v5}, Led2;-><init>()V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v5, p2}, Led2;->g(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    array-length v6, v0

    .line 18
    const/4 v7, 0x0

    .line 19
    const/4 v8, 0x0

    .line 20
    move-object v10, v7

    .line 21
    move v9, v8

    .line 22
    :goto_0
    if-ge v9, v6, :cond_1

    .line 23
    .line 24
    aget-object v11, v0, v9

    .line 25
    .line 26
    aget-object v12, p4, v9

    .line 27
    .line 28
    invoke-virtual {v5, v11, v12}, Led2;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    aget-object v11, v0, v9

    .line 32
    .line 33
    const-string v12, "content-type"

    .line 34
    .line 35
    invoke-static {v11, v12}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 36
    .line 37
    .line 38
    move-result v11

    .line 39
    if-eqz v11, :cond_0

    .line 40
    .line 41
    sget-object v10, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 42
    .line 43
    aget-object v10, p4, v9

    .line 44
    .line 45
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    :try_start_0
    invoke-static {v10}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 49
    .line 50
    .line 51
    move-result-object v10
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 52
    goto :goto_1

    .line 53
    :catch_0
    move-object v10, v7

    .line 54
    :cond_0
    :goto_1
    add-int/lit8 v9, v9, 0x1

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_1
    if-eqz v1, :cond_2

    .line 58
    .line 59
    new-instance v7, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;

    .line 60
    .line 61
    invoke-direct {v7, v1, v10, v4}, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;-><init>([BLhq1;Lcom/swmansion/worklets/networking/NetworkRequestListener;)V

    .line 62
    .line 63
    .line 64
    goto :goto_2

    .line 65
    :cond_2
    sget-object v0, Lcom/swmansion/worklets/networking/Networking;->METHODS_REQUIRING_BODY:Ljava/util/Set;

    .line 66
    .line 67
    sget-object v1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 68
    .line 69
    invoke-virtual {p1, v1}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v1

    .line 73
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v0

    .line 80
    if-eqz v0, :cond_3

    .line 81
    .line 82
    new-instance v7, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;

    .line 83
    .line 84
    new-array v0, v8, [B

    .line 85
    .line 86
    invoke-direct {v7, v0, v10, v4}, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;-><init>([BLhq1;Lcom/swmansion/worklets/networking/NetworkRequestListener;)V

    .line 87
    .line 88
    .line 89
    :cond_3
    :goto_2
    invoke-virtual {v5, p1, v7}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 90
    .line 91
    .line 92
    invoke-direct {p0}, Lcom/swmansion/worklets/networking/Networking;->getMClient()Loy1;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    invoke-virtual {p0}, Loy1;->a()Lny1;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    const-wide/16 v0, 0x0

    .line 101
    .line 102
    cmpl-double p1, v2, v0

    .line 103
    .line 104
    if-lez p1, :cond_4

    .line 105
    .line 106
    double-to-long v0, v2

    .line 107
    goto :goto_3

    .line 108
    :cond_4
    const-wide/16 v0, 0x0

    .line 109
    .line 110
    :goto_3
    sget-object p1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 111
    .line 112
    invoke-virtual {p0, v0, v1, p1}, Lny1;->a(JLjava/util/concurrent/TimeUnit;)V

    .line 113
    .line 114
    .line 115
    if-nez p8, :cond_5

    .line 116
    .line 117
    sget-object p1, Lz60;->k:Ljb0;

    .line 118
    .line 119
    iput-object p1, p0, Lny1;->j:Lz60;

    .line 120
    .line 121
    :cond_5
    new-instance p1, Loy1;

    .line 122
    .line 123
    invoke-direct {p1, p0}, Loy1;-><init>(Lny1;)V

    .line 124
    .line 125
    .line 126
    invoke-virtual {v5}, Led2;->b()Lgd2;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    new-instance v0, Ljb2;

    .line 131
    .line 132
    invoke-direct {v0, p1, p0, v8}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 133
    .line 134
    .line 135
    return-object v0
.end method

.method public static synthetic c(Lcom/swmansion/worklets/networking/Networking;J)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/worklets/networking/Networking;->connectWebSocket$lambda$1(Lcom/swmansion/worklets/networking/Networking;J)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final cleanup(J)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/Networking;->mCalls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v0, v1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mAbortedIds:Ljava/util/Set;

    .line 11
    .line 12
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-interface {p0, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method private static final connectWebSocket$lambda$1(Lcom/swmansion/worklets/networking/Networking;J)Ln13;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mWebSockets:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method private final errorCode(JLvm;Ljava/io/IOException;)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mAbortedIds:Ljava/util/Set;

    .line 2
    .line 3
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-interface {p0, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-nez p0, :cond_1

    .line 12
    .line 13
    instance-of p0, p4, Ljava/io/InterruptedIOException;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0

    .line 19
    :cond_0
    check-cast p3, Ljb2;

    .line 20
    .line 21
    iget-boolean p0, p3, Ljb2;->i0:Z

    .line 22
    .line 23
    if-eqz p0, :cond_2

    .line 24
    .line 25
    :cond_1
    const/4 p0, 0x2

    .line 26
    return p0

    .line 27
    :cond_2
    const/4 p0, 0x0

    .line 28
    return p0
.end method

.method private final getMClient()Loy1;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mClient$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Loy1;

    .line 8
    .line 9
    return-object p0
.end method

.method private final getMCookieHandler()Lcom/facebook/react/modules/network/ForwardingCookieHandler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mCookieHandler$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/facebook/react/modules/network/ForwardingCookieHandler;

    .line 8
    .line 9
    return-object p0
.end method

.method private final handleResponse(Lqe2;Lcom/swmansion/worklets/networking/NetworkRequestListener;)V
    .locals 10

    .line 1
    iget-object p0, p1, Lqe2;->c0:Lh31;

    .line 2
    .line 3
    invoke-virtual {p0}, Lh31;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    new-array v4, v0, [Ljava/lang/String;

    .line 8
    .line 9
    const/4 v7, 0x0

    .line 10
    move v1, v7

    .line 11
    :goto_0
    if-ge v1, v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, v1}, Lh31;->c(I)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    aput-object v2, v4, v1

    .line 18
    .line 19
    add-int/lit8 v1, v1, 0x1

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    invoke-virtual {p0}, Lh31;->size()I

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    new-array v5, v0, [Ljava/lang/String;

    .line 27
    .line 28
    move v1, v7

    .line 29
    :goto_1
    if-ge v1, v0, :cond_1

    .line 30
    .line 31
    invoke-virtual {p0, v1}, Lh31;->f(I)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    aput-object v2, v5, v1

    .line 36
    .line 37
    add-int/lit8 v1, v1, 0x1

    .line 38
    .line 39
    goto :goto_1

    .line 40
    :cond_1
    iget v2, p1, Lqe2;->a0:I

    .line 41
    .line 42
    iget-object v3, p1, Lqe2;->Z:Ljava/lang/String;

    .line 43
    .line 44
    iget-object p0, p1, Lqe2;->X:Lgd2;

    .line 45
    .line 46
    iget-object p0, p0, Lgd2;->b:Ly41;

    .line 47
    .line 48
    iget-object v6, p0, Ly41;->i:Ljava/lang/String;

    .line 49
    .line 50
    move-object v1, p2

    .line 51
    invoke-virtual/range {v1 .. v6}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onResponse(ILjava/lang/String;[Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    iget-object p0, p1, Lqe2;->d0:Lte2;

    .line 55
    .line 56
    if-nez p0, :cond_2

    .line 57
    .line 58
    new-array p0, v7, [B

    .line 59
    .line 60
    invoke-virtual {v1, p0}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onComplete([B)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_2
    invoke-virtual {p0}, Lte2;->contentLength()J

    .line 65
    .line 66
    .line 67
    move-result-wide p1

    .line 68
    invoke-virtual {p0}, Lte2;->source()Ltl;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    new-instance v0, Luk;

    .line 73
    .line 74
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 75
    .line 76
    .line 77
    const-wide/16 v2, 0x0

    .line 78
    .line 79
    :cond_3
    :goto_2
    const-wide/32 v4, 0x10000

    .line 80
    .line 81
    .line 82
    invoke-interface {p0, v0, v4, v5}, Lsn2;->read(Luk;J)J

    .line 83
    .line 84
    .line 85
    move-result-wide v4

    .line 86
    const-wide/16 v6, -0x1

    .line 87
    .line 88
    cmp-long v4, v4, v6

    .line 89
    .line 90
    if-nez v4, :cond_4

    .line 91
    .line 92
    iget-wide p0, v0, Luk;->X:J

    .line 93
    .line 94
    invoke-virtual {v0, p0, p1}, Luk;->Y(J)[B

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    invoke-virtual {v1, p0}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onComplete([B)V

    .line 99
    .line 100
    .line 101
    return-void

    .line 102
    :cond_4
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 103
    .line 104
    .line 105
    move-result-wide v4

    .line 106
    sub-long v6, v4, v2

    .line 107
    .line 108
    const-wide/16 v8, 0x32

    .line 109
    .line 110
    cmp-long v6, v6, v8

    .line 111
    .line 112
    if-ltz v6, :cond_3

    .line 113
    .line 114
    iget-wide v2, v0, Luk;->X:J

    .line 115
    .line 116
    invoke-virtual {v1, v2, v3, p1, p2}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onDownloadProgress(JJ)V

    .line 117
    .line 118
    .line 119
    move-wide v2, v4

    .line 120
    goto :goto_2
.end method

.method private static final mClient_delegate$lambda$0(Lcom/swmansion/worklets/networking/Networking;)Loy1;
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/modules/network/OkHttpClientProvider;->createClient()Loy1;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, v0, Loy1;->f0:Lz60;

    .line 6
    .line 7
    instance-of v2, v1, Lcom/facebook/react/modules/network/CookieJarContainer;

    .line 8
    .line 9
    if-eqz v2, :cond_0

    .line 10
    .line 11
    check-cast v1, Lcom/facebook/react/modules/network/CookieJarContainer;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 v1, 0x0

    .line 15
    :goto_0
    if-eqz v1, :cond_1

    .line 16
    .line 17
    new-instance v2, Leo2;

    .line 18
    .line 19
    invoke-direct {p0}, Lcom/swmansion/worklets/networking/Networking;->getMCookieHandler()Lcom/facebook/react/modules/network/ForwardingCookieHandler;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-direct {v2, p0}, Leo2;-><init>(Ljava/net/CookieHandler;)V

    .line 24
    .line 25
    .line 26
    invoke-interface {v1, v2}, Lcom/facebook/react/modules/network/CookieJarContainer;->setCookieJar(Lz60;)V

    .line 27
    .line 28
    .line 29
    :cond_1
    return-object v0
.end method

.method private static final mCookieHandler_delegate$lambda$0()Lcom/facebook/react/modules/network/ForwardingCookieHandler;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/modules/network/ForwardingCookieHandler;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/modules/network/ForwardingCookieHandler;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method


# virtual methods
.method public final abortRequest(D)V
    .locals 2

    .line 1
    double-to-long p1, p1

    .line 2
    iget-object v0, p0, Lcom/swmansion/worklets/networking/Networking;->mAbortedIds:Ljava/util/Set;

    .line 3
    .line 4
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    invoke-interface {v0, v1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mCalls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 12
    .line 13
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    check-cast p0, Lvm;

    .line 22
    .line 23
    if-eqz p0, :cond_0

    .line 24
    .line 25
    check-cast p0, Ljb2;

    .line 26
    .line 27
    invoke-virtual {p0}, Ljb2;->c()V

    .line 28
    .line 29
    .line 30
    :cond_0
    return-void
.end method

.method public final closeWebSocket(DILjava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lr00;->a:Ljava/nio/charset/Charset;

    .line 5
    .line 6
    invoke-virtual {p4, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    array-length v0, v0

    .line 14
    const/16 v1, 0x7b

    .line 15
    .line 16
    if-gt v0, v1, :cond_0

    .line 17
    .line 18
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mWebSockets:Ljava/util/concurrent/ConcurrentHashMap;

    .line 19
    .line 20
    double-to-long p1, p1

    .line 21
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    check-cast p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 30
    .line 31
    if-eqz p0, :cond_0

    .line 32
    .line 33
    invoke-virtual {p0, p3, p4}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->close(ILjava/lang/String;)V

    .line 34
    .line 35
    .line 36
    :cond_0
    return-void
.end method

.method public final connectWebSocket(DLjava/lang/String;[Ljava/lang/String;[Ljava/lang/String;[Ljava/lang/String;Lcom/swmansion/worklets/networking/WebSocketListener;)V
    .locals 7

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    double-to-long p1, p1

    .line 17
    invoke-static {p4}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    new-instance p4, Lof1;

    .line 22
    .line 23
    array-length v0, p5

    .line 24
    const/4 v1, 0x1

    .line 25
    sub-int/2addr v0, v1

    .line 26
    const/4 v3, 0x0

    .line 27
    invoke-direct {p4, v3, v0, v1}, Lmf1;-><init>(III)V

    .line 28
    .line 29
    .line 30
    new-instance v3, Ljava/util/ArrayList;

    .line 31
    .line 32
    const/16 v0, 0xa

    .line 33
    .line 34
    invoke-static {p4, v0}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    invoke-direct {v3, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p4}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 42
    .line 43
    .line 44
    move-result-object p4

    .line 45
    :goto_0
    move-object v0, p4

    .line 46
    check-cast v0, Lnf1;

    .line 47
    .line 48
    iget-boolean v1, v0, Lnf1;->Y:Z

    .line 49
    .line 50
    if-eqz v1, :cond_0

    .line 51
    .line 52
    invoke-virtual {v0}, Lnf1;->nextInt()I

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    aget-object v1, p5, v0

    .line 57
    .line 58
    aget-object v0, p6, v0

    .line 59
    .line 60
    new-instance v4, Li12;

    .line 61
    .line 62
    invoke-direct {v4, v1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/worklets/networking/Networking;->getMCookieHandler()Lcom/facebook/react/modules/network/ForwardingCookieHandler;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    new-instance v6, Ldd1;

    .line 74
    .line 75
    const/4 p4, 0x2

    .line 76
    invoke-direct {v6, p0, p1, p2, p4}, Ldd1;-><init>(Ljava/lang/Object;JB)V

    .line 77
    .line 78
    .line 79
    new-instance v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 80
    .line 81
    move-object v1, p3

    .line 82
    move-object v5, p7

    .line 83
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;-><init>(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Ljava/net/CookieHandler;Lcom/swmansion/worklets/networking/WebSocketListener;Lsy0;)V

    .line 84
    .line 85
    .line 86
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mWebSockets:Ljava/util/concurrent/ConcurrentHashMap;

    .line 87
    .line 88
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 89
    .line 90
    .line 91
    move-result-object p1

    .line 92
    invoke-interface {p0, p1, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    invoke-virtual {v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->connect()V

    .line 96
    .line 97
    .line 98
    return-void
.end method

.method public final decodeText([BLjava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    :try_start_0
    invoke-static {p2}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    new-instance p2, Ljava/lang/String;

    .line 15
    .line 16
    invoke-direct {p2, p1, p0}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 17
    .line 18
    .line 19
    return-object p2

    .line 20
    :catch_0
    const/4 p0, 0x0

    .line 21
    return-object p0
.end method

.method public final sendRequest(DLjava/lang/String;Ljava/lang/String;[Ljava/lang/String;[Ljava/lang/String;[BDZLcom/swmansion/worklets/networking/NetworkRequestListener;)V
    .locals 11

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p11 .. p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    double-to-long p1, p1

    .line 17
    move-object v1, p0

    .line 18
    move-object v2, p3

    .line 19
    move-object v3, p4

    .line 20
    move-object/from16 v4, p5

    .line 21
    .line 22
    move-object/from16 v5, p6

    .line 23
    .line 24
    move-object/from16 v6, p7

    .line 25
    .line 26
    move-wide/from16 v7, p8

    .line 27
    .line 28
    move/from16 v9, p10

    .line 29
    .line 30
    move-object/from16 v10, p11

    .line 31
    .line 32
    :try_start_0
    invoke-direct/range {v1 .. v10}, Lcom/swmansion/worklets/networking/Networking;->buildCall(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/String;[Ljava/lang/String;[BDZLcom/swmansion/worklets/networking/NetworkRequestListener;)Lvm;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    iget-object v2, p0, Lcom/swmansion/worklets/networking/Networking;->mCalls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 37
    .line 38
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    invoke-interface {v2, v3, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    iget-object v2, p0, Lcom/swmansion/worklets/networking/Networking;->mAbortedIds:Ljava/util/Set;

    .line 46
    .line 47
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    invoke-interface {v2, v3}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    if-eqz v2, :cond_0

    .line 56
    .line 57
    move-object v2, v0

    .line 58
    check-cast v2, Ljb2;

    .line 59
    .line 60
    invoke-virtual {v2}, Ljb2;->c()V

    .line 61
    .line 62
    .line 63
    :cond_0
    new-instance v2, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;

    .line 64
    .line 65
    invoke-direct {v2, p0, p1, p2, v10}, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;-><init>(Lcom/swmansion/worklets/networking/Networking;JLcom/swmansion/worklets/networking/NetworkRequestListener;)V

    .line 66
    .line 67
    .line 68
    check-cast v0, Ljb2;

    .line 69
    .line 70
    invoke-virtual {v0, v2}, Ljb2;->d(Lzm;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    :catch_0
    move-exception v0

    .line 75
    invoke-direct {p0, p1, p2}, Lcom/swmansion/worklets/networking/Networking;->cleanup(J)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    if-nez p0, :cond_1

    .line 83
    .line 84
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    invoke-virtual {p0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    :cond_1
    const/4 p1, 0x0

    .line 93
    invoke-virtual {v10, p1, p0}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onError(ILjava/lang/String;)V

    .line 94
    .line 95
    .line 96
    return-void
.end method

.method public final sendWebSocketBinary(D[B)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mWebSockets:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    double-to-long p1, p1

    .line 7
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0, p3}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->sendBinary([B)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method

.method public final sendWebSocketText(D[B)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking;->mWebSockets:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    double-to-long p1, p1

    .line 7
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0, p3}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->sendText([B)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method

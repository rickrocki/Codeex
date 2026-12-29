.class public final Lcom/dsh/mobile/MediaPlayerModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/MediaPlayerModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/MediaPlayerModule$Companion;

.field public static final EVENT_CLOSED:Ljava/lang/String; = "dsh.media.closed"

.field public static final EVENT_NEED:Ljava/lang/String; = "dsh.media.need"


# instance fields
.field private currentUri:Ljava/lang/String;

.field private final events:Lcom/dsh/mobile/MediaPlayerModule$events$1;

.field private final main:Landroid/os/Handler;

.field private pending:Lcom/facebook/react/bridge/Promise;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/MediaPlayerModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/MediaPlayerModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/MediaPlayerModule;->Companion:Lcom/dsh/mobile/MediaPlayerModule$Companion;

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
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance p1, Landroid/os/Handler;

    .line 10
    .line 11
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-direct {p1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 16
    .line 17
    .line 18
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerModule;->main:Landroid/os/Handler;

    .line 19
    .line 20
    new-instance p1, Lcom/dsh/mobile/MediaPlayerModule$events$1;

    .line 21
    .line 22
    invoke-direct {p1, p0}, Lcom/dsh/mobile/MediaPlayerModule$events$1;-><init>(Lcom/dsh/mobile/MediaPlayerModule;)V

    .line 23
    .line 24
    .line 25
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerModule;->events:Lcom/dsh/mobile/MediaPlayerModule$events$1;

    .line 26
    .line 27
    return-void
.end method

.method public static final synthetic access$getCurrentUri$p(Lcom/dsh/mobile/MediaPlayerModule;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerModule;->currentUri:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getMain$p(Lcom/dsh/mobile/MediaPlayerModule;)Landroid/os/Handler;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPending$p(Lcom/dsh/mobile/MediaPlayerModule;)Lcom/facebook/react/bridge/Promise;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getReactApplicationContext(Lcom/dsh/mobile/MediaPlayerModule;)Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$setCurrentUri$p(Lcom/dsh/mobile/MediaPlayerModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerModule;->currentUri:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setPending$p(Lcom/dsh/mobile/MediaPlayerModule;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    return-void
.end method

.method private final captionsJsonOf(Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;
    .locals 10

    .line 1
    const-string v0, "captions"

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    :try_start_0
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 5
    .line 6
    .line 7
    move-result v2

    .line 8
    if-eqz v2, :cond_0

    .line 9
    .line 10
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    if-nez v2, :cond_0

    .line 15
    .line 16
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 17
    .line 18
    .line 19
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 20
    goto :goto_0

    .line 21
    :catch_0
    :cond_0
    move-object p1, v1

    .line 22
    :goto_0
    if-nez p1, :cond_1

    .line 23
    .line 24
    return-object v1

    .line 25
    :cond_1
    new-instance v0, Lorg/json/JSONArray;

    .line 26
    .line 27
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 28
    .line 29
    .line 30
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    const/4 v3, 0x0

    .line 35
    :goto_1
    if-ge v3, v2, :cond_3

    .line 36
    .line 37
    :try_start_1
    invoke-interface {p1, v3}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 38
    .line 39
    .line 40
    move-result-object v4
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 41
    goto :goto_2

    .line 42
    :catch_1
    move-object v4, v1

    .line 43
    :goto_2
    if-eqz v4, :cond_2

    .line 44
    .line 45
    const-string v5, "startMs"

    .line 46
    .line 47
    invoke-direct {p0, v4, v5}, Lcom/dsh/mobile/MediaPlayerModule;->numberOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Double;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    if-eqz v5, :cond_2

    .line 52
    .line 53
    invoke-virtual {v5}, Ljava/lang/Double;->doubleValue()D

    .line 54
    .line 55
    .line 56
    move-result-wide v5

    .line 57
    const-string v7, "endMs"

    .line 58
    .line 59
    invoke-direct {p0, v4, v7}, Lcom/dsh/mobile/MediaPlayerModule;->numberOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Double;

    .line 60
    .line 61
    .line 62
    move-result-object v7

    .line 63
    if-eqz v7, :cond_2

    .line 64
    .line 65
    invoke-virtual {v7}, Ljava/lang/Double;->doubleValue()D

    .line 66
    .line 67
    .line 68
    move-result-wide v7

    .line 69
    const-string v9, "text"

    .line 70
    .line 71
    invoke-direct {p0, v4, v9}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v4

    .line 75
    invoke-static {v4}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v4

    .line 83
    invoke-interface {v4}, Ljava/lang/CharSequence;->length()I

    .line 84
    .line 85
    .line 86
    move-result v9

    .line 87
    if-eqz v9, :cond_2

    .line 88
    .line 89
    cmpg-double v9, v7, v5

    .line 90
    .line 91
    if-lez v9, :cond_2

    .line 92
    .line 93
    new-instance v9, Lorg/json/JSONArray;

    .line 94
    .line 95
    invoke-direct {v9}, Lorg/json/JSONArray;-><init>()V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v9, v5, v6}, Lorg/json/JSONArray;->put(D)Lorg/json/JSONArray;

    .line 99
    .line 100
    .line 101
    move-result-object v5

    .line 102
    invoke-virtual {v5, v7, v8}, Lorg/json/JSONArray;->put(D)Lorg/json/JSONArray;

    .line 103
    .line 104
    .line 105
    move-result-object v5

    .line 106
    invoke-virtual {v5, v4}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 107
    .line 108
    .line 109
    move-result-object v4

    .line 110
    invoke-virtual {v0, v4}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 111
    .line 112
    .line 113
    :cond_2
    add-int/lit8 v3, v3, 0x1

    .line 114
    .line 115
    goto :goto_1

    .line 116
    :cond_3
    invoke-virtual {v0}, Lorg/json/JSONArray;->length()I

    .line 117
    .line 118
    .line 119
    move-result p0

    .line 120
    if-eqz p0, :cond_4

    .line 121
    .line 122
    invoke-virtual {v0}, Lorg/json/JSONArray;->toString()Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v1

    .line 126
    :cond_4
    return-object v1
.end method

.method private final getPageOpen()Z
    .locals 0

    .line 1
    sget-object p0, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->getPageOpen()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method private final labelOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const-string p0, ""

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final localPathOf(Ljava/lang/String;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    const/4 v0, 0x0

    .line 14
    if-eqz p1, :cond_1

    .line 15
    .line 16
    const-string p1, "file://"

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    invoke-static {p0, p1, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    if-eqz p1, :cond_0

    .line 24
    .line 25
    const/4 p1, 0x7

    .line 26
    invoke-virtual {p0, p1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    :cond_0
    const-string p1, "/"

    .line 31
    .line 32
    invoke-static {p0, p1, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    if-nez p1, :cond_2

    .line 37
    .line 38
    :cond_1
    return-object v0

    .line 39
    :cond_2
    :try_start_0
    invoke-static {p0}, Landroid/net/Uri;->decode(Ljava/lang/String;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 43
    return-object p0

    .line 44
    :catch_0
    return-object v0
.end method

.method private final numberOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Double;
    .locals 4

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    :try_start_0
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 17
    .line 18
    .line 19
    move-result-wide p1

    .line 20
    invoke-static {p1, p2}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-virtual {p1}, Ljava/lang/Number;->doubleValue()D

    .line 25
    .line 26
    .line 27
    move-result-wide v0

    .line 28
    invoke-static {v0, v1}, Ljava/lang/Math;->abs(D)D

    .line 29
    .line 30
    .line 31
    move-result-wide v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 32
    const-wide v2, 0x7fefffffffffffffL    # Double.MAX_VALUE

    .line 33
    .line 34
    .line 35
    .line 36
    .line 37
    cmpg-double p2, v0, v2

    .line 38
    .line 39
    if-gtz p2, :cond_0

    .line 40
    .line 41
    return-object p1

    .line 42
    :catch_0
    :cond_0
    return-object p0
.end method

.method private final textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const-string v0, ""

    .line 6
    .line 7
    if-eqz p0, :cond_1

    .line 8
    .line 9
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-nez p0, :cond_1

    .line 14
    .line 15
    :try_start_0
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    return-object v0

    .line 22
    :cond_0
    return-object p0

    .line 23
    :catch_0
    :cond_1
    return-object v0
.end method


# virtual methods
.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final failSource(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 4
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    :try_start_0
    const-string v1, "path"

    .line 8
    .line 9
    invoke-direct {p0, p1, v1}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move-object v1, v0

    .line 15
    :goto_0
    const-string v2, ""

    .line 16
    .line 17
    if-nez v1, :cond_1

    .line 18
    .line 19
    move-object v1, v2

    .line 20
    :cond_1
    if-eqz p1, :cond_2

    .line 21
    .line 22
    :try_start_1
    const-string v3, "code"

    .line 23
    .line 24
    invoke-direct {p0, p1, v3}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    goto :goto_1

    .line 29
    :cond_2
    move-object p0, v0

    .line 30
    :goto_1
    if-eqz p0, :cond_3

    .line 31
    .line 32
    move-object v2, p0

    .line 33
    :cond_3
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    if-nez p0, :cond_4

    .line 38
    .line 39
    const-string p0, "media_bad_path"

    .line 40
    .line 41
    const-string p1, "no media location was given"

    .line 42
    .line 43
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_4
    sget-object p0, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 48
    .line 49
    invoke-virtual {p0, v1, v2}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->failSource(Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :catch_0
    move-exception p0

    .line 57
    const-string p1, "media_open_failed"

    .line 58
    .line 59
    const-string v0, "failSource failed"

    .line 60
    .line 61
    invoke-interface {p2, p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 62
    .line 63
    .line 64
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHMediaPlayer"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 4

    .line 1
    sget-object v0, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->getEvents()Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    iget-object v2, p0, Lcom/dsh/mobile/MediaPlayerModule;->events:Lcom/dsh/mobile/MediaPlayerModule$events$1;

    .line 8
    .line 9
    const/4 v3, 0x0

    .line 10
    if-ne v1, v2, :cond_0

    .line 11
    .line 12
    invoke-virtual {v0, v3}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->setEvents(Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;)V

    .line 13
    .line 14
    .line 15
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 16
    .line 17
    iput-object v3, p0, Lcom/dsh/mobile/MediaPlayerModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 18
    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    const-string v1, "media_open_failed"

    .line 22
    .line 23
    const-string v2, "the react context was torn down"

    .line 24
    .line 25
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    :cond_1
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method public final open(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 26
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v0, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    const-string v3, "stream"

    .line 8
    .line 9
    const-string v4, "strings"

    .line 10
    .line 11
    const-string v5, "backgroundAudio"

    .line 12
    .line 13
    const-string v6, "video"

    .line 14
    .line 15
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget-object v7, v1, Lcom/dsh/mobile/MediaPlayerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 19
    .line 20
    invoke-virtual {v7}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 21
    .line 22
    .line 23
    move-result-object v7

    .line 24
    if-nez v7, :cond_0

    .line 25
    .line 26
    const-string v0, "media_no_activity"

    .line 27
    .line 28
    const-string v1, "no foreground activity to host the player"

    .line 29
    .line 30
    invoke-interface {v2, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_0
    invoke-direct {v1}, Lcom/dsh/mobile/MediaPlayerModule;->getPageOpen()Z

    .line 35
    .line 36
    .line 37
    move-result v8

    .line 38
    if-nez v8, :cond_f

    .line 39
    .line 40
    iget-object v8, v1, Lcom/dsh/mobile/MediaPlayerModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 41
    .line 42
    if-nez v8, :cond_f

    .line 43
    .line 44
    const-string v8, "media_bad_path"

    .line 45
    .line 46
    if-nez v0, :cond_1

    .line 47
    .line 48
    const-string v0, "no media location was given"

    .line 49
    .line 50
    invoke-interface {v2, v8, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :cond_1
    const-string v9, "uri"

    .line 55
    .line 56
    invoke-direct {v1, v0, v9}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v10

    .line 60
    invoke-direct {v1, v10}, Lcom/dsh/mobile/MediaPlayerModule;->localPathOf(Ljava/lang/String;)Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v10

    .line 64
    if-nez v10, :cond_2

    .line 65
    .line 66
    const-string v0, "the media location is not a local file"

    .line 67
    .line 68
    invoke-interface {v2, v8, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    return-void

    .line 72
    :cond_2
    new-instance v11, Ljava/io/File;

    .line 73
    .line 74
    invoke-direct {v11, v10}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {v11}, Ljava/io/File;->isFile()Z

    .line 78
    .line 79
    .line 80
    move-result v12

    .line 81
    if-eqz v12, :cond_e

    .line 82
    .line 83
    invoke-virtual {v11}, Ljava/io/File;->canRead()Z

    .line 84
    .line 85
    .line 86
    move-result v11

    .line 87
    if-eqz v11, :cond_e

    .line 88
    .line 89
    :try_start_0
    invoke-interface {v0, v4}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 90
    .line 91
    .line 92
    move-result v12

    .line 93
    if-eqz v12, :cond_3

    .line 94
    .line 95
    invoke-interface {v0, v4}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 96
    .line 97
    .line 98
    move-result v12

    .line 99
    if-nez v12, :cond_3

    .line 100
    .line 101
    invoke-interface {v0, v4}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 102
    .line 103
    .line 104
    move-result-object v4
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 105
    goto :goto_0

    .line 106
    :catch_0
    :cond_3
    const/4 v4, 0x0

    .line 107
    :goto_0
    :try_start_1
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 108
    .line 109
    .line 110
    move-result v14

    .line 111
    if-eqz v14, :cond_4

    .line 112
    .line 113
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 114
    .line 115
    .line 116
    move-result v14

    .line 117
    if-nez v14, :cond_4

    .line 118
    .line 119
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 120
    .line 121
    .line 122
    move-result v14
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 123
    if-nez v14, :cond_5

    .line 124
    .line 125
    :cond_4
    const/4 v14, 0x0

    .line 126
    goto :goto_1

    .line 127
    :catch_1
    :cond_5
    const/4 v14, 0x1

    .line 128
    :goto_1
    const-string v15, "title"

    .line 129
    .line 130
    invoke-direct {v1, v0, v15}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v12

    .line 134
    const-string v13, "accent"

    .line 135
    .line 136
    invoke-direct {v1, v0, v13}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object v11

    .line 140
    :try_start_2
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 141
    .line 142
    .line 143
    move-result v18

    .line 144
    if-eqz v18, :cond_6

    .line 145
    .line 146
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 147
    .line 148
    .line 149
    move-result v18

    .line 150
    if-nez v18, :cond_6

    .line 151
    .line 152
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 153
    .line 154
    .line 155
    move-result v18
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 156
    if-eqz v18, :cond_6

    .line 157
    .line 158
    const/16 v16, 0x1

    .line 159
    .line 160
    goto :goto_2

    .line 161
    :cond_6
    const/16 v16, 0x0

    .line 162
    .line 163
    :goto_2
    move-object/from16 v17, v7

    .line 164
    .line 165
    move/from16 v7, v16

    .line 166
    .line 167
    goto :goto_3

    .line 168
    :catch_2
    move-object/from16 v17, v7

    .line 169
    .line 170
    const/4 v7, 0x0

    .line 171
    :goto_3
    :try_start_3
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 172
    .line 173
    .line 174
    move-result v16

    .line 175
    if-eqz v16, :cond_7

    .line 176
    .line 177
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 178
    .line 179
    .line 180
    move-result v16

    .line 181
    if-nez v16, :cond_7

    .line 182
    .line 183
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 184
    .line 185
    .line 186
    move-result-object v3
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 187
    :goto_4
    move-object/from16 v16, v4

    .line 188
    .line 189
    goto :goto_5

    .line 190
    :catch_3
    :cond_7
    const/4 v3, 0x0

    .line 191
    goto :goto_4

    .line 192
    :goto_5
    const-string v4, "totalBytes"

    .line 193
    .line 194
    invoke-direct {v1, v3, v4}, Lcom/dsh/mobile/MediaPlayerModule;->numberOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Double;

    .line 195
    .line 196
    .line 197
    move-result-object v4

    .line 198
    const-wide/16 v18, 0x0

    .line 199
    .line 200
    move-object/from16 v20, v3

    .line 201
    .line 202
    if-eqz v4, :cond_8

    .line 203
    .line 204
    invoke-virtual {v4}, Ljava/lang/Double;->doubleValue()D

    .line 205
    .line 206
    .line 207
    move-result-wide v3

    .line 208
    double-to-long v3, v3

    .line 209
    goto :goto_6

    .line 210
    :cond_8
    move-wide/from16 v3, v18

    .line 211
    .line 212
    :goto_6
    if-eqz v20, :cond_9

    .line 213
    .line 214
    cmp-long v20, v3, v18

    .line 215
    .line 216
    if-gtz v20, :cond_9

    .line 217
    .line 218
    const-string v0, "the streaming source has no length"

    .line 219
    .line 220
    invoke-interface {v2, v8, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 221
    .line 222
    .line 223
    return-void

    .line 224
    :cond_9
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/MediaPlayerModule;->captionsJsonOf(Lcom/facebook/react/bridge/ReadableMap;)Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object v8

    .line 228
    move-object/from16 v20, v8

    .line 229
    .line 230
    const-string v8, "startMs"

    .line 231
    .line 232
    invoke-direct {v1, v0, v8}, Lcom/dsh/mobile/MediaPlayerModule;->numberOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Double;

    .line 233
    .line 234
    .line 235
    move-result-object v21

    .line 236
    move-wide/from16 v22, v3

    .line 237
    .line 238
    if-eqz v21, :cond_a

    .line 239
    .line 240
    invoke-virtual/range {v21 .. v21}, Ljava/lang/Double;->doubleValue()D

    .line 241
    .line 242
    .line 243
    move-result-wide v3

    .line 244
    double-to-long v3, v3

    .line 245
    goto :goto_7

    .line 246
    :cond_a
    move-wide/from16 v3, v18

    .line 247
    .line 248
    :goto_7
    iput-object v2, v1, Lcom/dsh/mobile/MediaPlayerModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 249
    .line 250
    invoke-direct {v1, v0, v9}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 251
    .line 252
    .line 253
    move-result-object v2

    .line 254
    iput-object v2, v1, Lcom/dsh/mobile/MediaPlayerModule;->currentUri:Ljava/lang/String;

    .line 255
    .line 256
    sget-object v2, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 257
    .line 258
    move-wide/from16 v24, v3

    .line 259
    .line 260
    iget-object v3, v1, Lcom/dsh/mobile/MediaPlayerModule;->events:Lcom/dsh/mobile/MediaPlayerModule$events$1;

    .line 261
    .line 262
    invoke-virtual {v2, v3}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->setEvents(Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;)V

    .line 263
    .line 264
    .line 265
    new-instance v2, Landroid/content/Intent;

    .line 266
    .line 267
    iget-object v3, v1, Lcom/dsh/mobile/MediaPlayerModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 268
    .line 269
    const-class v4, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 270
    .line 271
    invoke-direct {v2, v3, v4}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 272
    .line 273
    .line 274
    const-string v3, "path"

    .line 275
    .line 276
    invoke-virtual {v2, v3, v10}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 277
    .line 278
    .line 279
    invoke-direct {v1, v0, v9}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 280
    .line 281
    .line 282
    move-result-object v0

    .line 283
    invoke-virtual {v2, v9, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 284
    .line 285
    .line 286
    invoke-virtual {v2, v6, v14}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 287
    .line 288
    .line 289
    invoke-virtual {v2, v5, v7}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Z)Landroid/content/Intent;

    .line 290
    .line 291
    .line 292
    invoke-virtual {v2, v15, v12}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 293
    .line 294
    .line 295
    invoke-virtual {v2, v13, v11}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 296
    .line 297
    .line 298
    const-string v0, "close"

    .line 299
    .line 300
    move-object/from16 v4, v16

    .line 301
    .line 302
    invoke-direct {v1, v4, v0}, Lcom/dsh/mobile/MediaPlayerModule;->labelOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 303
    .line 304
    .line 305
    move-result-object v3

    .line 306
    invoke-virtual {v2, v0, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 307
    .line 308
    .line 309
    const-string v0, "failed"

    .line 310
    .line 311
    invoke-direct {v1, v4, v0}, Lcom/dsh/mobile/MediaPlayerModule;->labelOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 312
    .line 313
    .line 314
    move-result-object v3

    .line 315
    invoke-virtual {v2, v0, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 316
    .line 317
    .line 318
    const-string v0, "retry"

    .line 319
    .line 320
    invoke-direct {v1, v4, v0}, Lcom/dsh/mobile/MediaPlayerModule;->labelOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 321
    .line 322
    .line 323
    move-result-object v3

    .line 324
    invoke-virtual {v2, v0, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 325
    .line 326
    .line 327
    const-string v0, "loading"

    .line 328
    .line 329
    invoke-direct {v1, v4, v0}, Lcom/dsh/mobile/MediaPlayerModule;->labelOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 330
    .line 331
    .line 332
    move-result-object v3

    .line 333
    invoke-virtual {v2, v0, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 334
    .line 335
    .line 336
    const-string v0, "unsupported"

    .line 337
    .line 338
    invoke-direct {v1, v4, v0}, Lcom/dsh/mobile/MediaPlayerModule;->labelOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 339
    .line 340
    .line 341
    move-result-object v3

    .line 342
    invoke-virtual {v2, v0, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 343
    .line 344
    .line 345
    cmp-long v0, v22, v18

    .line 346
    .line 347
    if-lez v0, :cond_b

    .line 348
    .line 349
    const-string v0, "streamTotal"

    .line 350
    .line 351
    move-wide/from16 v3, v22

    .line 352
    .line 353
    invoke-virtual {v2, v0, v3, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;J)Landroid/content/Intent;

    .line 354
    .line 355
    .line 356
    :cond_b
    if-eqz v20, :cond_c

    .line 357
    .line 358
    const-string v0, "captions"

    .line 359
    .line 360
    move-object/from16 v3, v20

    .line 361
    .line 362
    invoke-virtual {v2, v0, v3}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;

    .line 363
    .line 364
    .line 365
    :cond_c
    cmp-long v0, v24, v18

    .line 366
    .line 367
    if-lez v0, :cond_d

    .line 368
    .line 369
    move-wide/from16 v3, v24

    .line 370
    .line 371
    invoke-virtual {v2, v8, v3, v4}, Landroid/content/Intent;->putExtra(Ljava/lang/String;J)Landroid/content/Intent;

    .line 372
    .line 373
    .line 374
    :cond_d
    const/high16 v0, 0x10000

    .line 375
    .line 376
    invoke-virtual {v2, v0}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    .line 377
    .line 378
    .line 379
    move-object/from16 v0, v17

    .line 380
    .line 381
    :try_start_4
    invoke-virtual {v0, v2}, Landroid/app/Activity;->startActivity(Landroid/content/Intent;)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_4

    .line 382
    .line 383
    .line 384
    goto :goto_8

    .line 385
    :catch_4
    move-exception v0

    .line 386
    const/4 v2, 0x0

    .line 387
    iput-object v2, v1, Lcom/dsh/mobile/MediaPlayerModule;->pending:Lcom/facebook/react/bridge/Promise;

    .line 388
    .line 389
    iput-object v2, v1, Lcom/dsh/mobile/MediaPlayerModule;->currentUri:Ljava/lang/String;

    .line 390
    .line 391
    sget-object v1, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 392
    .line 393
    invoke-virtual {v1, v2}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->setEvents(Lcom/dsh/mobile/MediaPlayerActivity$PageEvents;)V

    .line 394
    .line 395
    .line 396
    const-string v1, "media_open_failed"

    .line 397
    .line 398
    const-string v2, "the player page could not start"

    .line 399
    .line 400
    move-object/from16 v3, p2

    .line 401
    .line 402
    invoke-interface {v3, v1, v2, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 403
    .line 404
    .line 405
    :goto_8
    return-void

    .line 406
    :cond_e
    move-object v3, v2

    .line 407
    const-string v0, "the media file is missing"

    .line 408
    .line 409
    invoke-interface {v3, v8, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 410
    .line 411
    .line 412
    return-void

    .line 413
    :cond_f
    move-object v3, v2

    .line 414
    const-string v0, "media_busy"

    .line 415
    .line 416
    const-string v1, "another player page is already open"

    .line 417
    .line 418
    invoke-interface {v3, v0, v1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 419
    .line 420
    .line 421
    return-void
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public final supplyRange(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
    .locals 9
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    :try_start_0
    const-string v1, "path"

    .line 8
    .line 9
    invoke-direct {p0, p1, v1}, Lcom/dsh/mobile/MediaPlayerModule;->textOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move-object v1, v0

    .line 15
    :goto_0
    if-nez v1, :cond_1

    .line 16
    .line 17
    const-string v1, ""

    .line 18
    .line 19
    :cond_1
    move-object v2, v1

    .line 20
    const-string v1, "start"

    .line 21
    .line 22
    invoke-direct {p0, p1, v1}, Lcom/dsh/mobile/MediaPlayerModule;->numberOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Double;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    const-wide/16 v3, 0x0

    .line 27
    .line 28
    if-eqz v1, :cond_2

    .line 29
    .line 30
    invoke-virtual {v1}, Ljava/lang/Double;->doubleValue()D

    .line 31
    .line 32
    .line 33
    move-result-wide v5

    .line 34
    double-to-long v5, v5

    .line 35
    goto :goto_1

    .line 36
    :cond_2
    move-wide v5, v3

    .line 37
    :goto_1
    const-string v1, "end"

    .line 38
    .line 39
    invoke-direct {p0, p1, v1}, Lcom/dsh/mobile/MediaPlayerModule;->numberOf(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Double;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    if-eqz p0, :cond_3

    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/lang/Double;->doubleValue()D

    .line 46
    .line 47
    .line 48
    move-result-wide p0

    .line 49
    double-to-long v3, p0

    .line 50
    :cond_3
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    if-nez p0, :cond_4

    .line 55
    .line 56
    const-string p0, "media_bad_path"

    .line 57
    .line 58
    const-string p1, "no media location was given"

    .line 59
    .line 60
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_4
    sget-object v1, Lcom/dsh/mobile/MediaPlayerActivity;->Companion:Lcom/dsh/mobile/MediaPlayerActivity$Companion;

    .line 65
    .line 66
    move-wide v7, v5

    .line 67
    move-wide v5, v3

    .line 68
    move-wide v3, v7

    .line 69
    invoke-virtual/range {v1 .. v6}, Lcom/dsh/mobile/MediaPlayerActivity$Companion;->supplyRange(Ljava/lang/String;JJ)V

    .line 70
    .line 71
    .line 72
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :catch_0
    move-exception v0

    .line 77
    move-object p0, v0

    .line 78
    const-string p1, "media_open_failed"

    .line 79
    .line 80
    const-string v0, "supplyRange failed"

    .line 81
    .line 82
    invoke-interface {p2, p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 83
    .line 84
    .line 85
    return-void
.end method

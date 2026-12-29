.class public final Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;

.field private static final LOCAL_MAX_DIMENSION:I = 0x200

.field private static final LOCAL_REVALIDATE_MS:J = 0x3e8L

.field private static final REMOTE_MAX_DIMENSION:I = 0x100

.field private static final REMOTE_RETRY_MS:J = 0x7530L

.field private static clock:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private static final images:Landroid/util/LruCache;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroid/util/LruCache<",
            "Ljava/lang/String;",
            "Landroid/graphics/Bitmap;",
            ">;"
        }
    .end annotation
.end field

.field private static remoteLoader:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field private static final sources:Landroid/util/LruCache;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Landroid/util/LruCache<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;

    .line 7
    .line 8
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 9
    .line 10
    const/high16 v1, 0x800000

    .line 11
    .line 12
    const/16 v2, 0x40

    .line 13
    .line 14
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->bitmapLruCache$com_dsh_mobile_react_native_enriched_markdown_release(II)Landroid/util/LruCache;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->images:Landroid/util/LruCache;

    .line 19
    .line 20
    new-instance v0, Landroid/util/LruCache;

    .line 21
    .line 22
    const/16 v1, 0x100

    .line 23
    .line 24
    invoke-direct {v0, v1}, Landroid/util/LruCache;-><init>(I)V

    .line 25
    .line 26
    .line 27
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->sources:Landroid/util/LruCache;

    .line 28
    .line 29
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$remoteLoader$1;

    .line 30
    .line 31
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 32
    .line 33
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$remoteLoader$1;-><init>(Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->remoteLoader:Lhz0;

    .line 37
    .line 38
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$clock$1;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$clock$1;

    .line 39
    .line 40
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->clock:Lsy0;

    .line 41
    .line 42
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Lkotlin/jvm/functions/Function1;Ljava/lang/String;Landroid/graphics/Bitmap;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->loadRemote$lambda$1(Lkotlin/jvm/functions/Function1;Ljava/lang/String;Landroid/graphics/Bitmap;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic getClock$com_dsh_mobile_react_native_enriched_markdown_release$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method public static synthetic getRemoteLoader$com_dsh_mobile_react_native_enriched_markdown_release$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method private static final loadRemote$lambda$1(Lkotlin/jvm/functions/Function1;Ljava/lang/String;Landroid/graphics/Bitmap;)Ln13;
    .locals 11

    .line 1
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;

    .line 2
    .line 3
    monitor-enter v1

    .line 4
    :try_start_0
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->images:Landroid/util/LruCache;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Landroid/util/LruCache;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v2

    .line 10
    check-cast v2, Landroid/graphics/Bitmap;

    .line 11
    .line 12
    if-nez v2, :cond_1

    .line 13
    .line 14
    if-eqz p2, :cond_0

    .line 15
    .line 16
    invoke-direct {v1, p2}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->thumbnail(Landroid/graphics/Bitmap;)Landroid/graphics/Bitmap;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    if-eqz v2, :cond_0

    .line 21
    .line 22
    invoke-virtual {v0, p1, v2}, Landroid/util/LruCache;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 v2, 0x0

    .line 27
    :cond_1
    :goto_0
    sget-object p2, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->sources:Landroid/util/LruCache;

    .line 28
    .line 29
    new-instance v3, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;

    .line 30
    .line 31
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->clock:Lsy0;

    .line 32
    .line 33
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    check-cast v0, Ljava/lang/Number;

    .line 38
    .line 39
    invoke-virtual {v0}, Ljava/lang/Number;->longValue()J

    .line 40
    .line 41
    .line 42
    move-result-wide v5

    .line 43
    if-nez v2, :cond_2

    .line 44
    .line 45
    const/4 v0, 0x1

    .line 46
    :goto_1
    move v7, v0

    .line 47
    goto :goto_2

    .line 48
    :cond_2
    const/4 v0, 0x0

    .line 49
    goto :goto_1

    .line 50
    :goto_2
    const/16 v9, 0x8

    .line 51
    .line 52
    const/4 v10, 0x0

    .line 53
    const/4 v8, 0x0

    .line 54
    move-object v4, p1

    .line 55
    invoke-direct/range {v3 .. v10}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;-><init>(Ljava/lang/String;JZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {p2, v4, v3}, Landroid/util/LruCache;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    .line 60
    .line 61
    monitor-exit v1

    .line 62
    invoke-interface {p0, v2}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    sget-object p0, Ln13;->a:Ln13;

    .line 66
    .line 67
    return-object p0

    .line 68
    :catchall_0
    move-exception v0

    .line 69
    move-object p0, v0

    .line 70
    monitor-exit v1

    .line 71
    throw p0
.end method

.method private final localFile(Ljava/lang/String;)Ljava/io/File;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    if-lez p0, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x0

    .line 11
    invoke-virtual {p1, p0}, Ljava/lang/String;->charAt(I)C

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/16 v1, 0x2f

    .line 16
    .line 17
    invoke-static {v0, v1, p0}, Lcy3;->b(CCZ)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    new-instance p0, Ljava/io/File;

    .line 24
    .line 25
    invoke-direct {p0, p1}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_0
    const-string p0, "file:"

    .line 30
    .line 31
    const/4 v0, 0x1

    .line 32
    invoke-static {p1, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    if-eqz p0, :cond_1

    .line 37
    .line 38
    invoke-static {p1}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Landroid/net/Uri;->getPath()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    if-eqz p0, :cond_1

    .line 47
    .line 48
    new-instance p1, Ljava/io/File;

    .line 49
    .line 50
    invoke-direct {p1, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-object p1

    .line 54
    :cond_1
    const/4 p0, 0x0

    .line 55
    return-object p0
.end method

.method private final localKey(Landroid/content/Context;Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 1
    const-string p0, "data:"

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    invoke-static {p2, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    const-string v0, "|"

    .line 9
    .line 10
    if-eqz p0, :cond_1

    .line 11
    .line 12
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    invoke-virtual {p2}, Ljava/lang/String;->hashCode()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    const/16 v3, 0x20

    .line 25
    .line 26
    if-le v3, v2, :cond_0

    .line 27
    .line 28
    move v3, v2

    .line 29
    :cond_0
    sub-int/2addr v2, v3

    .line 30
    invoke-virtual {p2, v2}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p2

    .line 34
    const-string v2, "data|"

    .line 35
    .line 36
    invoke-static {v2, v0, p0, v1, v0}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p2

    .line 47
    :cond_1
    invoke-virtual {p1}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-static {p0, v0, p2}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method

.method private final remoteKey(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/String;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;)",
            "Ljava/lang/String;"
        }
    .end annotation

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->requestKey(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-string p1, "remote|"

    .line 8
    .line 9
    invoke-static {p1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method private final thumbnail(Landroid/graphics/Bitmap;)Landroid/graphics/Bitmap;
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-static {p0, v0}, Ljava/lang/Math;->max(II)I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    const/16 v0, 0x100

    .line 14
    .line 15
    if-gt p0, v0, :cond_0

    .line 16
    .line 17
    return-object p1

    .line 18
    :cond_0
    const/high16 v0, 0x43800000    # 256.0f

    .line 19
    .line 20
    int-to-float p0, p0

    .line 21
    div-float/2addr v0, p0

    .line 22
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    int-to-float p0, p0

    .line 27
    mul-float/2addr p0, v0

    .line 28
    float-to-int p0, p0

    .line 29
    const/4 v1, 0x1

    .line 30
    if-ge p0, v1, :cond_1

    .line 31
    .line 32
    move p0, v1

    .line 33
    :cond_1
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    int-to-float v2, v2

    .line 38
    mul-float/2addr v2, v0

    .line 39
    float-to-int v0, v2

    .line 40
    if-ge v0, v1, :cond_2

    .line 41
    .line 42
    move v0, v1

    .line 43
    :cond_2
    invoke-static {p1, p0, v0, v1}, Landroid/graphics/Bitmap;->createScaledBitmap(Landroid/graphics/Bitmap;IIZ)Landroid/graphics/Bitmap;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0
.end method


# virtual methods
.method public final getClock$com_dsh_mobile_react_native_enriched_markdown_release()Lsy0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lsy0;"
        }
    .end annotation

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->clock:Lsy0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRemoteLoader$com_dsh_mobile_react_native_enriched_markdown_release()Lhz0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lhz0;"
        }
    .end annotation

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->remoteLoader:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final hasFailedRecently(Ljava/lang/String;Ljava/util/Map;)Z
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;)Z"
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
    monitor-enter p0

    .line 8
    :try_start_0
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->sources:Landroid/util/LruCache;

    .line 9
    .line 10
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;

    .line 11
    .line 12
    invoke-direct {v1, p1, p2}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->remoteKey(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-virtual {v0, p1}, Landroid/util/LruCache;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;

    .line 21
    .line 22
    if-eqz p1, :cond_0

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->getFailed()Z

    .line 25
    .line 26
    .line 27
    move-result p2

    .line 28
    if-eqz p2, :cond_0

    .line 29
    .line 30
    sget-object p2, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->clock:Lsy0;

    .line 31
    .line 32
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    check-cast p2, Ljava/lang/Number;

    .line 37
    .line 38
    invoke-virtual {p2}, Ljava/lang/Number;->longValue()J

    .line 39
    .line 40
    .line 41
    move-result-wide v0

    .line 42
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->getCheckedAt()J

    .line 43
    .line 44
    .line 45
    move-result-wide p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    sub-long/2addr v0, p1

    .line 47
    const-wide/16 p1, 0x7530

    .line 48
    .line 49
    cmp-long p1, v0, p1

    .line 50
    .line 51
    if-gez p1, :cond_0

    .line 52
    .line 53
    const/4 p1, 0x1

    .line 54
    goto :goto_0

    .line 55
    :cond_0
    const/4 p1, 0x0

    .line 56
    :goto_0
    monitor-exit p0

    .line 57
    return p1

    .line 58
    :catchall_0
    move-exception p1

    .line 59
    monitor-exit p0

    .line 60
    throw p1
.end method

.method public final isRemote(Ljava/lang/String;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string p0, "http://"

    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    invoke-static {p1, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    const-string p0, "https://"

    .line 14
    .line 15
    invoke-static {p1, p0, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    const/4 p0, 0x0

    .line 22
    return p0

    .line 23
    :cond_0
    return v0
.end method

.method public final declared-synchronized load(Landroid/content/Context;Ljava/lang/String;)Landroid/graphics/Bitmap;
    .locals 11

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    .line 4
    .line 5
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    const/4 v1, 0x0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->isRemote(Ljava/lang/String;)Z

    .line 16
    .line 17
    .line 18
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    :cond_0
    monitor-exit p0

    .line 22
    return-object v1

    .line 23
    :cond_1
    :try_start_1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->localKey(Landroid/content/Context;Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->clock:Lsy0;

    .line 28
    .line 29
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    check-cast v0, Ljava/lang/Number;

    .line 34
    .line 35
    invoke-virtual {v0}, Ljava/lang/Number;->longValue()J

    .line 36
    .line 37
    .line 38
    move-result-wide v5

    .line 39
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->sources:Landroid/util/LruCache;

    .line 40
    .line 41
    invoke-virtual {v0, v2}, Landroid/util/LruCache;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    check-cast v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;

    .line 46
    .line 47
    if-eqz v0, :cond_5

    .line 48
    .line 49
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->isFile()Z

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    if-nez v3, :cond_2

    .line 54
    .line 55
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->getFailed()Z

    .line 56
    .line 57
    .line 58
    move-result v3

    .line 59
    if-eqz v3, :cond_3

    .line 60
    .line 61
    :cond_2
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->getCheckedAt()J

    .line 62
    .line 63
    .line 64
    move-result-wide v3

    .line 65
    sub-long v3, v5, v3

    .line 66
    .line 67
    const-wide/16 v7, 0x3e8

    .line 68
    .line 69
    cmp-long v3, v3, v7

    .line 70
    .line 71
    if-gez v3, :cond_5

    .line 72
    .line 73
    :cond_3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->getFailed()Z

    .line 74
    .line 75
    .line 76
    move-result v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 77
    if-eqz v3, :cond_4

    .line 78
    .line 79
    monitor-exit p0

    .line 80
    return-object v1

    .line 81
    :cond_4
    :try_start_2
    sget-object v3, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->images:Landroid/util/LruCache;

    .line 82
    .line 83
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->getImageKey()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    invoke-virtual {v3, v0}, Landroid/util/LruCache;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    check-cast v0, Landroid/graphics/Bitmap;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 92
    .line 93
    if-eqz v0, :cond_5

    .line 94
    .line 95
    monitor-exit p0

    .line 96
    return-object v0

    .line 97
    :cond_5
    :try_start_3
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->localFile(Ljava/lang/String;)Ljava/io/File;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    if-eqz v0, :cond_6

    .line 102
    .line 103
    invoke-virtual {v0}, Ljava/io/File;->isFile()Z

    .line 104
    .line 105
    .line 106
    move-result v3

    .line 107
    if-eqz v3, :cond_6

    .line 108
    .line 109
    move-object v3, v0

    .line 110
    goto :goto_0

    .line 111
    :cond_6
    move-object v3, v1

    .line 112
    :goto_0
    if-eqz v3, :cond_7

    .line 113
    .line 114
    invoke-virtual {v3}, Ljava/io/File;->lastModified()J

    .line 115
    .line 116
    .line 117
    move-result-wide v7

    .line 118
    invoke-virtual {v3}, Ljava/io/File;->length()J

    .line 119
    .line 120
    .line 121
    move-result-wide v9

    .line 122
    new-instance v0, Ljava/lang/StringBuilder;

    .line 123
    .line 124
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 125
    .line 126
    .line 127
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    const-string v4, "|"

    .line 131
    .line 132
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    invoke-virtual {v0, v7, v8}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    const-string v4, "|"

    .line 139
    .line 140
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 141
    .line 142
    .line 143
    invoke-virtual {v0, v9, v10}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 144
    .line 145
    .line 146
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 147
    .line 148
    .line 149
    move-result-object v0

    .line 150
    move-object v4, v0

    .line 151
    goto :goto_1

    .line 152
    :cond_7
    move-object v4, v2

    .line 153
    :goto_1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->images:Landroid/util/LruCache;

    .line 154
    .line 155
    invoke-virtual {v0, v4}, Landroid/util/LruCache;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    move-result-object v0

    .line 159
    check-cast v0, Landroid/graphics/Bitmap;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 160
    .line 161
    if-nez v0, :cond_9

    .line 162
    .line 163
    :try_start_4
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/LocalImageLoader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/LocalImageLoader;

    .line 164
    .line 165
    const/16 v7, 0x200

    .line 166
    .line 167
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 168
    .line 169
    .line 170
    move-result-object v7

    .line 171
    invoke-virtual {v0, p1, p2, v7}, Lcom/swmansion/enriched/markdown/utils/text/LocalImageLoader;->load(Landroid/content/Context;Ljava/lang/String;Ljava/lang/Integer;)Landroid/graphics/Bitmap;

    .line 172
    .line 173
    .line 174
    move-result-object p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 175
    goto :goto_2

    .line 176
    :catchall_0
    move-exception v0

    .line 177
    move-object p1, v0

    .line 178
    :try_start_5
    new-instance p2, Lye2;

    .line 179
    .line 180
    invoke-direct {p2, p1}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 181
    .line 182
    .line 183
    move-object p1, p2

    .line 184
    :goto_2
    nop

    .line 185
    instance-of p2, p1, Lye2;

    .line 186
    .line 187
    if-eqz p2, :cond_8

    .line 188
    .line 189
    move-object p1, v1

    .line 190
    :cond_8
    check-cast p1, Landroid/graphics/Bitmap;

    .line 191
    .line 192
    if-eqz p1, :cond_a

    .line 193
    .line 194
    sget-object p2, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->images:Landroid/util/LruCache;

    .line 195
    .line 196
    invoke-virtual {p2, v4, p1}, Landroid/util/LruCache;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 197
    .line 198
    .line 199
    move-object v1, p1

    .line 200
    goto :goto_3

    .line 201
    :cond_9
    move-object v1, v0

    .line 202
    :cond_a
    :goto_3
    sget-object p1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->sources:Landroid/util/LruCache;

    .line 203
    .line 204
    move-object p2, v3

    .line 205
    new-instance v3, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;

    .line 206
    .line 207
    const/4 v0, 0x0

    .line 208
    const/4 v7, 0x1

    .line 209
    move v8, v7

    .line 210
    if-eqz v1, :cond_b

    .line 211
    .line 212
    move v7, v0

    .line 213
    :cond_b
    if-nez p2, :cond_c

    .line 214
    .line 215
    move v8, v0

    .line 216
    :cond_c
    invoke-direct/range {v3 .. v8}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;-><init>(Ljava/lang/String;JZZ)V

    .line 217
    .line 218
    .line 219
    invoke-virtual {p1, v2, v3}, Landroid/util/LruCache;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 220
    .line 221
    .line 222
    monitor-exit p0

    .line 223
    return-object v1

    .line 224
    :goto_4
    :try_start_6
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 225
    throw p1

    .line 226
    :catchall_1
    move-exception v0

    .line 227
    move-object p1, v0

    .line 228
    goto :goto_4
.end method

.method public final loadRemote(Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)Landroid/graphics/Bitmap;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Landroid/graphics/Bitmap;"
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p2, p3}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->remoteKey(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    monitor-enter p0

    .line 18
    :try_start_0
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->images:Landroid/util/LruCache;

    .line 19
    .line 20
    invoke-virtual {v1, v0}, Landroid/util/LruCache;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    check-cast v1, Landroid/graphics/Bitmap;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    .line 26
    if-eqz v1, :cond_0

    .line 27
    .line 28
    monitor-exit p0

    .line 29
    return-object v1

    .line 30
    :cond_0
    :try_start_1
    sget-object v1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->sources:Landroid/util/LruCache;

    .line 31
    .line 32
    invoke-virtual {v1, v0}, Landroid/util/LruCache;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;

    .line 37
    .line 38
    const/4 v2, 0x0

    .line 39
    if-eqz v1, :cond_1

    .line 40
    .line 41
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->getFailed()Z

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    if-eqz v3, :cond_1

    .line 46
    .line 47
    sget-object v3, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->clock:Lsy0;

    .line 48
    .line 49
    invoke-interface {v3}, Lsy0;->invoke()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    check-cast v3, Ljava/lang/Number;

    .line 54
    .line 55
    invoke-virtual {v3}, Ljava/lang/Number;->longValue()J

    .line 56
    .line 57
    .line 58
    move-result-wide v3

    .line 59
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache$Source;->getCheckedAt()J

    .line 60
    .line 61
    .line 62
    move-result-wide v5
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 63
    sub-long/2addr v3, v5

    .line 64
    const-wide/16 v5, 0x7530

    .line 65
    .line 66
    cmp-long v1, v3, v5

    .line 67
    .line 68
    if-gez v1, :cond_1

    .line 69
    .line 70
    monitor-exit p0

    .line 71
    return-object v2

    .line 72
    :cond_1
    monitor-exit p0

    .line 73
    sget-object p0, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->remoteLoader:Lhz0;

    .line 74
    .line 75
    new-instance v1, Lpj;

    .line 76
    .line 77
    const/16 v3, 0xb

    .line 78
    .line 79
    invoke-direct {v1, p4, v0, v3}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 80
    .line 81
    .line 82
    invoke-interface {p0, p1, p2, p3, v1}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    return-object v2

    .line 86
    :catchall_0
    move-exception p1

    .line 87
    monitor-exit p0

    .line 88
    throw p1
.end method

.method public final setClock$com_dsh_mobile_react_native_enriched_markdown_release(Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sput-object p1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->clock:Lsy0;

    .line 5
    .line 6
    return-void
.end method

.method public final setRemoteLoader$com_dsh_mobile_react_native_enriched_markdown_release(Lhz0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lhz0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sput-object p1, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->remoteLoader:Lhz0;

    .line 5
    .line 6
    return-void
.end method

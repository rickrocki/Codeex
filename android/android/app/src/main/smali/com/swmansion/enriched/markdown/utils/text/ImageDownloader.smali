.class public final Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final DISK_CACHE_SIZE:J = 0x6400000L

.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

.field private static final TAG:Ljava/lang/String; = "ImageDownloader"

.field private static final TIMEOUT:J = 0xfL

.field private static volatile client:Loy1;

.field private static volatile headerClient:Loy1;

.field private static final inFlight:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Lkotlin/jvm/functions/Function1;",
            ">;>;"
        }
    .end annotation
.end field

.field private static final mainHandler:Landroid/os/Handler;

.field private static maxTargetWidth:I

.field private static remoteLoader:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 7
    .line 8
    new-instance v1, Landroid/os/Handler;

    .line 9
    .line 10
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    invoke-direct {v1, v2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 15
    .line 16
    .line 17
    sput-object v1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->mainHandler:Landroid/os/Handler;

    .line 18
    .line 19
    new-instance v1, Ljava/util/HashMap;

    .line 20
    .line 21
    invoke-direct {v1}, Ljava/util/HashMap;-><init>()V

    .line 22
    .line 23
    .line 24
    sput-object v1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->inFlight:Ljava/util/HashMap;

    .line 25
    .line 26
    new-instance v1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$remoteLoader$1;

    .line 27
    .line 28
    invoke-direct {v1, v0}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$remoteLoader$1;-><init>(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    sput-object v1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->remoteLoader:Lhz0;

    .line 32
    .line 33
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

.method public static synthetic a(Ljava/util/List;Landroid/graphics/Bitmap;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->dispatchCallbacks$lambda$1(Ljava/util/List;Landroid/graphics/Bitmap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$dispatchCallbacks(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;Ljava/lang/String;Landroid/graphics/Bitmap;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->dispatchCallbacks(Ljava/lang/String;Landroid/graphics/Bitmap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$fetch(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->fetch(Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getMaxTargetWidth$p()I
    .locals 1

    .line 1
    sget v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->maxTargetWidth:I

    .line 2
    .line 3
    return v0
.end method

.method private final buildClient(Landroid/content/Context;)Loy1;
    .locals 3

    .line 1
    new-instance p0, Ljava/io/File;

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p1}, Landroid/content/Context;->getCacheDir()Ljava/io/File;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    const-string v0, "enrm_image_cache"

    .line 12
    .line 13
    invoke-direct {p0, p1, v0}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    new-instance p1, Lny1;

    .line 17
    .line 18
    invoke-direct {p1}, Lny1;-><init>()V

    .line 19
    .line 20
    .line 21
    new-instance v0, Lnm;

    .line 22
    .line 23
    const-wide/32 v1, 0x6400000

    .line 24
    .line 25
    .line 26
    invoke-direct {v0, p0, v1, v2}, Lnm;-><init>(Ljava/io/File;J)V

    .line 27
    .line 28
    .line 29
    iput-object v0, p1, Lny1;->k:Lnm;

    .line 30
    .line 31
    const-wide/16 v0, 0xf

    .line 32
    .line 33
    sget-object p0, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 34
    .line 35
    invoke-virtual {p1, v0, v1, p0}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p1, v0, v1, p0}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 39
    .line 40
    .line 41
    new-instance p0, Loy1;

    .line 42
    .line 43
    invoke-direct {p0, p1}, Loy1;-><init>(Lny1;)V

    .line 44
    .line 45
    .line 46
    return-object p0
.end method

.method private final calculateInSampleSize(II)I
    .locals 0

    .line 1
    if-ltz p1, :cond_0

    .line 2
    .line 3
    if-gt p1, p2, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    div-int/2addr p1, p2

    .line 8
    invoke-static {p1}, Ljava/lang/Integer;->highestOneBit(I)I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public static synthetic decodeBytesDownsampled$default(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;Landroid/content/Context;[BLjava/lang/Integer;ILjava/lang/Object;)Landroid/graphics/Bitmap;
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->decodeBytesDownsampled(Landroid/content/Context;[BLjava/lang/Integer;)Landroid/graphics/Bitmap;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final decodeDownsampled([BILjava/lang/Integer;)Landroid/graphics/Bitmap;
    .locals 8

    .line 1
    new-instance v0, Landroid/graphics/BitmapFactory$Options;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    iput-boolean v1, v0, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 8
    .line 9
    array-length v2, p1

    .line 10
    const/4 v3, 0x0

    .line 11
    invoke-static {p1, v3, v2, v0}, Landroid/graphics/BitmapFactory;->decodeByteArray([BIILandroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 12
    .line 13
    .line 14
    iget v2, v0, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 15
    .line 16
    if-lez v2, :cond_3

    .line 17
    .line 18
    iget v4, v0, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 19
    .line 20
    if-lez v4, :cond_3

    .line 21
    .line 22
    if-nez p3, :cond_0

    .line 23
    .line 24
    invoke-direct {p0, v2, p2}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->calculateInSampleSize(II)I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    goto :goto_1

    .line 29
    :cond_0
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    if-ge p0, v1, :cond_1

    .line 34
    .line 35
    move p0, v1

    .line 36
    :cond_1
    int-to-long p2, p0

    .line 37
    :goto_0
    iget p0, v0, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 38
    .line 39
    iget v2, v0, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 40
    .line 41
    invoke-static {p0, v2}, Ljava/lang/Math;->max(II)I

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    int-to-long v4, p0

    .line 46
    int-to-long v6, v1

    .line 47
    mul-long/2addr v6, p2

    .line 48
    cmp-long p0, v4, v6

    .line 49
    .line 50
    if-lez p0, :cond_2

    .line 51
    .line 52
    shl-int/lit8 v1, v1, 0x1

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_2
    move p0, v1

    .line 56
    :goto_1
    iput p0, v0, Landroid/graphics/BitmapFactory$Options;->inSampleSize:I

    .line 57
    .line 58
    iput-boolean v3, v0, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 59
    .line 60
    array-length p0, p1

    .line 61
    invoke-static {p1, v3, p0, v0}, Landroid/graphics/BitmapFactory;->decodeByteArray([BIILandroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0

    .line 66
    :cond_3
    const/4 p0, 0x0

    .line 67
    return-object p0
.end method

.method public static synthetic decodeDownsampled$default(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;[BILjava/lang/Integer;ILjava/lang/Object;)Landroid/graphics/Bitmap;
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->decodeDownsampled([BILjava/lang/Integer;)Landroid/graphics/Bitmap;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public static synthetic decodeFileDownsampled$default(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;Landroid/content/Context;Ljava/lang/String;Ljava/lang/Integer;ILjava/lang/Object;)Landroid/graphics/Bitmap;
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->decodeFileDownsampled(Landroid/content/Context;Ljava/lang/String;Ljava/lang/Integer;)Landroid/graphics/Bitmap;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final decodeWithSampleSize(Landroid/graphics/BitmapFactory$Options;ILjava/lang/Integer;Lkotlin/jvm/functions/Function1;)Landroid/graphics/Bitmap;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/graphics/BitmapFactory$Options;",
            "I",
            "Ljava/lang/Integer;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Landroid/graphics/Bitmap;"
        }
    .end annotation

    .line 1
    iget v0, p1, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 2
    .line 3
    if-lez v0, :cond_3

    .line 4
    .line 5
    iget v1, p1, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 6
    .line 7
    if-lez v1, :cond_3

    .line 8
    .line 9
    if-nez p3, :cond_0

    .line 10
    .line 11
    invoke-direct {p0, v0, p2}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->calculateInSampleSize(II)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    goto :goto_1

    .line 16
    :cond_0
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    const/4 p2, 0x1

    .line 21
    if-ge p0, p2, :cond_1

    .line 22
    .line 23
    move p0, p2

    .line 24
    :cond_1
    int-to-long v0, p0

    .line 25
    move p0, p2

    .line 26
    :goto_0
    iget p2, p1, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 27
    .line 28
    iget p3, p1, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 29
    .line 30
    invoke-static {p2, p3}, Ljava/lang/Math;->max(II)I

    .line 31
    .line 32
    .line 33
    move-result p2

    .line 34
    int-to-long p2, p2

    .line 35
    int-to-long v2, p0

    .line 36
    mul-long/2addr v2, v0

    .line 37
    cmp-long p2, p2, v2

    .line 38
    .line 39
    if-lez p2, :cond_2

    .line 40
    .line 41
    shl-int/lit8 p0, p0, 0x1

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_2
    :goto_1
    iput p0, p1, Landroid/graphics/BitmapFactory$Options;->inSampleSize:I

    .line 45
    .line 46
    const/4 p0, 0x0

    .line 47
    iput-boolean p0, p1, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 48
    .line 49
    invoke-interface {p4, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    check-cast p0, Landroid/graphics/Bitmap;

    .line 54
    .line 55
    return-object p0

    .line 56
    :cond_3
    const/4 p0, 0x0

    .line 57
    return-object p0
.end method

.method private final dispatchCallbacks(Ljava/lang/String;Landroid/graphics/Bitmap;)V
    .locals 2

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->inFlight:Ljava/util/HashMap;

    .line 2
    .line 3
    monitor-enter p0

    .line 4
    :try_start_0
    invoke-virtual {p0, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    check-cast p1, Ljava/util/List;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    monitor-exit p0

    .line 11
    if-nez p1, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->mainHandler:Landroid/os/Handler;

    .line 15
    .line 16
    new-instance v0, Lpl0;

    .line 17
    .line 18
    const/16 v1, 0xb

    .line 19
    .line 20
    invoke-direct {v0, p1, p2, v1}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :catchall_0
    move-exception p1

    .line 28
    monitor-exit p0

    .line 29
    throw p1
.end method

.method private static final dispatchCallbacks$lambda$1(Ljava/util/List;Landroid/graphics/Bitmap;)V
    .locals 1

    .line 1
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    check-cast v0, Lkotlin/jvm/functions/Function1;

    .line 16
    .line 17
    invoke-interface {v0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    return-void
.end method

.method public static synthetic download$default(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p5, p5, 0x4

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    sget-object p3, Lwk0;->W:Lwk0;

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->download(Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method private final fetch(Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)V
    .locals 21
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
            ")V"
        }
    .end annotation

    .line 1
    move-object/from16 v1, p2

    .line 2
    .line 3
    move-object/from16 v0, p4

    .line 4
    .line 5
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 6
    .line 7
    move-object/from16 v3, p3

    .line 8
    .line 9
    invoke-virtual {v2, v3}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->normalizedHeaders(Ljava/util/Map;)Ljava/util/Map;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    invoke-virtual {v2, v1, v3}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->requestKey(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v4

    .line 17
    invoke-virtual {v2, v4}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->getOriginal(Ljava/lang/String;)Landroid/graphics/Bitmap;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    if-eqz v2, :cond_0

    .line 22
    .line 23
    invoke-interface {v0, v2}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_0
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->inFlight:Ljava/util/HashMap;

    .line 28
    .line 29
    monitor-enter v2

    .line 30
    :try_start_0
    invoke-virtual {v2, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v5

    .line 34
    check-cast v5, Ljava/util/List;

    .line 35
    .line 36
    if-eqz v5, :cond_1

    .line 37
    .line 38
    invoke-interface {v5, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 39
    .line 40
    .line 41
    monitor-exit v2

    .line 42
    return-void

    .line 43
    :cond_1
    const/4 v5, 0x1

    .line 44
    :try_start_1
    new-array v5, v5, [Lkotlin/jvm/functions/Function1;

    .line 45
    .line 46
    const/4 v6, 0x0

    .line 47
    aput-object v0, v5, v6

    .line 48
    .line 49
    invoke-static {v5}, Lq20;->i([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-interface {v2, v4, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 54
    .line 55
    .line 56
    monitor-exit v2

    .line 57
    :try_start_2
    new-instance v0, Led2;

    .line 58
    .line 59
    invoke-direct {v0}, Led2;-><init>()V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v0, v1}, Led2;->g(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    invoke-interface {v3}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 66
    .line 67
    .line 68
    move-result-object v2

    .line 69
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 70
    .line 71
    .line 72
    move-result-object v2

    .line 73
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 74
    .line 75
    .line 76
    move-result v5

    .line 77
    if-eqz v5, :cond_2

    .line 78
    .line 79
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object v5

    .line 83
    check-cast v5, Ljava/util/Map$Entry;

    .line 84
    .line 85
    invoke-interface {v5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object v7

    .line 89
    check-cast v7, Ljava/lang/String;

    .line 90
    .line 91
    invoke-interface {v5}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object v5

    .line 95
    check-cast v5, Ljava/lang/String;

    .line 96
    .line 97
    invoke-virtual {v0, v7, v5}, Led2;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    goto :goto_0

    .line 101
    :cond_2
    invoke-interface {v3}, Ljava/util/Map;->isEmpty()Z

    .line 102
    .line 103
    .line 104
    move-result v2

    .line 105
    if-nez v2, :cond_3

    .line 106
    .line 107
    new-instance v7, Lom;

    .line 108
    .line 109
    const/16 v19, 0x0

    .line 110
    .line 111
    const/16 v20, 0x0

    .line 112
    .line 113
    const/16 v17, 0x0

    .line 114
    .line 115
    const/4 v15, -0x1

    .line 116
    const/4 v8, 0x1

    .line 117
    const/4 v9, 0x1

    .line 118
    const/4 v10, -0x1

    .line 119
    const/4 v11, -0x1

    .line 120
    const/4 v12, 0x0

    .line 121
    const/4 v13, 0x0

    .line 122
    const/4 v14, 0x0

    .line 123
    const/16 v16, -0x1

    .line 124
    .line 125
    const/16 v18, 0x0

    .line 126
    .line 127
    invoke-direct/range {v7 .. v20}, Lom;-><init>(ZZIIZZZIIZZZLjava/lang/String;)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {v0, v7}, Led2;->c(Lom;)V

    .line 131
    .line 132
    .line 133
    :cond_3
    invoke-virtual {v0}, Led2;->b()Lgd2;

    .line 134
    .line 135
    .line 136
    move-result-object v0
    :try_end_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_2 .. :try_end_2} :catch_0

    .line 137
    invoke-interface {v3}, Ljava/util/Map;->isEmpty()Z

    .line 138
    .line 139
    .line 140
    move-result v2

    .line 141
    if-eqz v2, :cond_4

    .line 142
    .line 143
    invoke-direct/range {p0 .. p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->getClient(Landroid/content/Context;)Loy1;

    .line 144
    .line 145
    .line 146
    move-result-object v2

    .line 147
    goto :goto_1

    .line 148
    :cond_4
    invoke-direct/range {p0 .. p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->getHeaderClient(Landroid/content/Context;)Loy1;

    .line 149
    .line 150
    .line 151
    move-result-object v2

    .line 152
    :goto_1
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 153
    .line 154
    .line 155
    new-instance v3, Ljb2;

    .line 156
    .line 157
    invoke-direct {v3, v2, v0, v6}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 158
    .line 159
    .line 160
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;

    .line 161
    .line 162
    invoke-direct {v0, v4, v1}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    invoke-virtual {v3, v0}, Ljb2;->d(Lzm;)V

    .line 166
    .line 167
    .line 168
    return-void

    .line 169
    :catch_0
    move-exception v0

    .line 170
    const-string v2, "ImageDownloader"

    .line 171
    .line 172
    new-instance v3, Ljava/lang/StringBuilder;

    .line 173
    .line 174
    const-string v5, "Invalid image request: "

    .line 175
    .line 176
    invoke-direct {v3, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 180
    .line 181
    .line 182
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v1

    .line 186
    invoke-static {v2, v1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 187
    .line 188
    .line 189
    const/4 v0, 0x0

    .line 190
    move-object/from16 v1, p0

    .line 191
    .line 192
    invoke-direct {v1, v4, v0}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->dispatchCallbacks(Ljava/lang/String;Landroid/graphics/Bitmap;)V

    .line 193
    .line 194
    .line 195
    return-void

    .line 196
    :catchall_0
    move-exception v0

    .line 197
    monitor-exit v2

    .line 198
    throw v0
.end method

.method private final getClient(Landroid/content/Context;)Loy1;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->client:Loy1;

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->client:Loy1;

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 11
    .line 12
    invoke-direct {v0, p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->buildClient(Landroid/content/Context;)Loy1;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->client:Loy1;

    .line 17
    .line 18
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    iget p1, p1, Landroid/util/DisplayMetrics;->widthPixels:I

    .line 31
    .line 32
    sput p1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->maxTargetWidth:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    .line 34
    :cond_0
    monitor-exit p0

    .line 35
    return-object v0

    .line 36
    :catchall_0
    move-exception p1

    .line 37
    monitor-exit p0

    .line 38
    throw p1

    .line 39
    :cond_1
    return-object v0
.end method

.method private final getHeaderClient(Landroid/content/Context;)Loy1;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->headerClient:Loy1;

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->headerClient:Loy1;

    .line 7
    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 11
    .line 12
    invoke-direct {v0, p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->getClient(Landroid/content/Context;)Loy1;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-virtual {p1}, Loy1;->a()Lny1;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    const/4 v0, 0x0

    .line 21
    iput-object v0, p1, Lny1;->k:Lnm;

    .line 22
    .line 23
    new-instance v0, Loy1;

    .line 24
    .line 25
    invoke-direct {v0, p1}, Loy1;-><init>(Lny1;)V

    .line 26
    .line 27
    .line 28
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->headerClient:Loy1;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    .line 30
    :cond_0
    monitor-exit p0

    .line 31
    return-object v0

    .line 32
    :catchall_0
    move-exception p1

    .line 33
    monitor-exit p0

    .line 34
    throw p1

    .line 35
    :cond_1
    return-object v0
.end method

.method public static synthetic getRemoteLoader$com_dsh_mobile_react_native_enriched_markdown_release$annotations()V
    .locals 0

    .line 1
    return-void
.end method


# virtual methods
.method public final decodeBytesDownsampled(Landroid/content/Context;[BLjava/lang/Integer;)Landroid/graphics/Bitmap;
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
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    iget p1, p1, Landroid/util/DisplayMetrics;->widthPixels:I

    .line 16
    .line 17
    invoke-direct {p0, p2, p1, p3}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->decodeDownsampled([BILjava/lang/Integer;)Landroid/graphics/Bitmap;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method public final decodeFileDownsampled(Landroid/content/Context;Ljava/lang/String;Ljava/lang/Integer;)Landroid/graphics/Bitmap;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    iget p1, p1, Landroid/util/DisplayMetrics;->widthPixels:I

    .line 16
    .line 17
    new-instance v0, Landroid/graphics/BitmapFactory$Options;

    .line 18
    .line 19
    invoke-direct {v0}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 20
    .line 21
    .line 22
    const/4 v1, 0x1

    .line 23
    iput-boolean v1, v0, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 24
    .line 25
    invoke-static {p2, v0}, Landroid/graphics/BitmapFactory;->decodeFile(Ljava/lang/String;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 26
    .line 27
    .line 28
    iget v2, v0, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 29
    .line 30
    if-lez v2, :cond_3

    .line 31
    .line 32
    iget v3, v0, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 33
    .line 34
    if-lez v3, :cond_3

    .line 35
    .line 36
    if-nez p3, :cond_0

    .line 37
    .line 38
    invoke-direct {p0, v2, p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->calculateInSampleSize(II)I

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    goto :goto_1

    .line 43
    :cond_0
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    if-ge p0, v1, :cond_1

    .line 48
    .line 49
    move p0, v1

    .line 50
    :cond_1
    int-to-long p0, p0

    .line 51
    :goto_0
    iget p3, v0, Landroid/graphics/BitmapFactory$Options;->outWidth:I

    .line 52
    .line 53
    iget v2, v0, Landroid/graphics/BitmapFactory$Options;->outHeight:I

    .line 54
    .line 55
    invoke-static {p3, v2}, Ljava/lang/Math;->max(II)I

    .line 56
    .line 57
    .line 58
    move-result p3

    .line 59
    int-to-long v2, p3

    .line 60
    int-to-long v4, v1

    .line 61
    mul-long/2addr v4, p0

    .line 62
    cmp-long p3, v2, v4

    .line 63
    .line 64
    if-lez p3, :cond_2

    .line 65
    .line 66
    shl-int/lit8 v1, v1, 0x1

    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_2
    move p0, v1

    .line 70
    :goto_1
    iput p0, v0, Landroid/graphics/BitmapFactory$Options;->inSampleSize:I

    .line 71
    .line 72
    const/4 p0, 0x0

    .line 73
    iput-boolean p0, v0, Landroid/graphics/BitmapFactory$Options;->inJustDecodeBounds:Z

    .line 74
    .line 75
    invoke-static {p2, v0}, Landroid/graphics/BitmapFactory;->decodeFile(Ljava/lang/String;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    return-object p0

    .line 80
    :cond_3
    const/4 p0, 0x0

    .line 81
    return-object p0
.end method

.method public final download(Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)V
    .locals 0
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->remoteLoader:Lhz0;

    .line 14
    .line 15
    invoke-interface {p0, p1, p2, p3, p4}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    return-void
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
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->remoteLoader:Lhz0;

    .line 2
    .line 3
    return-object p0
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
    sput-object p1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->remoteLoader:Lhz0;

    .line 5
    .line 6
    return-void
.end method

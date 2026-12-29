.class public final Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lzm;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->fetch(Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $requestKey:Ljava/lang/String;

.field final synthetic $url:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;->$requestKey:Ljava/lang/String;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;->$url:Ljava/lang/String;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onFailure(Lvm;Ljava/io/IOException;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;->$url:Ljava/lang/String;

    .line 8
    .line 9
    new-instance v0, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v1, "Failed to download image: "

    .line 12
    .line 13
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    const-string v0, "ImageDownloader"

    .line 24
    .line 25
    invoke-static {v0, p1, p2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 26
    .line 27
    .line 28
    sget-object p1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 29
    .line 30
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;->$requestKey:Ljava/lang/String;

    .line 31
    .line 32
    const/4 p2, 0x0

    .line 33
    invoke-static {p1, p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->access$dispatchCallbacks(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;Ljava/lang/String;Landroid/graphics/Bitmap;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method public onResponse(Lvm;Lqe2;)V
    .locals 11

    .line 1
    const-string v1, "ImageDownloader"

    .line 2
    .line 3
    const-string v0, "OOM decoding image: "

    .line 4
    .line 5
    const-string v2, "Failed to decode image: "

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;->$url:Ljava/lang/String;

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    :try_start_0
    iget-object v4, p2, Lqe2;->d0:Lte2;

    .line 17
    .line 18
    if-eqz v4, :cond_0

    .line 19
    .line 20
    invoke-virtual {v4}, Lte2;->bytes()[B

    .line 21
    .line 22
    .line 23
    move-result-object v6

    .line 24
    if-eqz v6, :cond_0

    .line 25
    .line 26
    sget-object v5, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 27
    .line 28
    invoke-static {}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->access$getMaxTargetWidth$p()I

    .line 29
    .line 30
    .line 31
    move-result v7

    .line 32
    const/4 v9, 0x4

    .line 33
    const/4 v10, 0x0

    .line 34
    const/4 v8, 0x0

    .line 35
    invoke-static/range {v5 .. v10}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->decodeDownsampled$default(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;[BILjava/lang/Integer;ILjava/lang/Object;)Landroid/graphics/Bitmap;

    .line 36
    .line 37
    .line 38
    move-result-object v3
    :try_end_0
    .catch Ljava/lang/OutOfMemoryError; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 39
    goto :goto_0

    .line 40
    :catch_0
    move-exception v0

    .line 41
    :try_start_1
    new-instance v4, Ljava/lang/StringBuilder;

    .line 42
    .line 43
    invoke-direct {v4, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    invoke-static {v1, p1, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :catch_1
    new-instance v2, Ljava/lang/StringBuilder;

    .line 58
    .line 59
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    invoke-static {v1, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 70
    .line 71
    .line 72
    :cond_0
    :goto_0
    invoke-interface {p2}, Ljava/io/Closeable;->close()V

    .line 73
    .line 74
    .line 75
    if-eqz v3, :cond_1

    .line 76
    .line 77
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;->$requestKey:Ljava/lang/String;

    .line 78
    .line 79
    sget-object p2, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 80
    .line 81
    invoke-virtual {p2, p1, v3}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->putOriginal(Ljava/lang/String;Landroid/graphics/Bitmap;)V

    .line 82
    .line 83
    .line 84
    :cond_1
    sget-object p1, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 85
    .line 86
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader$fetch$3;->$requestKey:Ljava/lang/String;

    .line 87
    .line 88
    invoke-static {p1, p0, v3}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->access$dispatchCallbacks(Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;Ljava/lang/String;Landroid/graphics/Bitmap;)V

    .line 89
    .line 90
    .line 91
    return-void

    .line 92
    :catchall_0
    move-exception v0

    .line 93
    move-object p0, v0

    .line 94
    :try_start_2
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 95
    :catchall_1
    move-exception v0

    .line 96
    move-object p1, v0

    .line 97
    invoke-static {p2, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 98
    .line 99
    .line 100
    throw p1
.end method

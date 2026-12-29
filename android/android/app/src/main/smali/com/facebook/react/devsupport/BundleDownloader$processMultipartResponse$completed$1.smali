.class public final Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/devsupport/BundleDownloader;->processMultipartResponse(Ljava/lang/String;Lqe2;Ljava/lang/String;Ljava/io/File;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $bundleInfo:Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;

.field final synthetic $callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

.field final synthetic $outputFile:Ljava/io/File;

.field final synthetic $response:Lqe2;

.field final synthetic $url:Ljava/lang/String;

.field final synthetic this$0:Lcom/facebook/react/devsupport/BundleDownloader;


# direct methods
.method public constructor <init>(Lqe2;Lcom/facebook/react/devsupport/BundleDownloader;Ljava/lang/String;Ljava/io/File;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$response:Lqe2;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->this$0:Lcom/facebook/react/devsupport/BundleDownloader;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$url:Ljava/lang/String;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$outputFile:Ljava/io/File;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$bundleInfo:Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;

    .line 10
    .line 11
    iput-object p6, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public onChunkComplete(Ljava/util/Map;Ltl;Z)V
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ltl;",
            "Z)V"
        }
    .end annotation

    .line 1
    const-string v0, "percent"

    .line 2
    .line 3
    const-string v1, "total"

    .line 4
    .line 5
    const-string v2, "done"

    .line 6
    .line 7
    const-string v3, "status"

    .line 8
    .line 9
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    if-eqz p3, :cond_1

    .line 16
    .line 17
    const-string p3, "X-Http-Status"

    .line 18
    .line 19
    invoke-interface {p1, p3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p3

    .line 23
    check-cast p3, Ljava/lang/String;

    .line 24
    .line 25
    if-eqz p3, :cond_0

    .line 26
    .line 27
    invoke-static {p3}, Lyq2;->g(Ljava/lang/String;)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object p3

    .line 31
    if-eqz p3, :cond_0

    .line 32
    .line 33
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 34
    .line 35
    .line 36
    move-result p3

    .line 37
    :goto_0
    move v2, p3

    .line 38
    goto :goto_1

    .line 39
    :cond_0
    iget-object p3, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$response:Lqe2;

    .line 40
    .line 41
    iget p3, p3, Lqe2;->a0:I

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :goto_1
    iget-object v0, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->this$0:Lcom/facebook/react/devsupport/BundleDownloader;

    .line 45
    .line 46
    iget-object v1, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$url:Ljava/lang/String;

    .line 47
    .line 48
    invoke-static {p1}, Lek;->a(Ljava/util/Map;)Lh31;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    iget-object v5, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$outputFile:Ljava/io/File;

    .line 53
    .line 54
    iget-object v6, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$bundleInfo:Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;

    .line 55
    .line 56
    iget-object v7, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 57
    .line 58
    move-object v4, p2

    .line 59
    invoke-static/range {v0 .. v7}, Lcom/facebook/react/devsupport/BundleDownloader;->access$processBundleResult(Lcom/facebook/react/devsupport/BundleDownloader;Ljava/lang/String;ILh31;Ltl;Ljava/io/File;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;)V

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :cond_1
    move-object v4, p2

    .line 64
    const-string p2, "Content-Type"

    .line 65
    .line 66
    invoke-interface {p1, p2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    check-cast p1, Ljava/lang/String;

    .line 71
    .line 72
    if-eqz p1, :cond_2

    .line 73
    .line 74
    sget-object p2, Lcom/facebook/react/devsupport/BundleDownloader;->Companion:Lcom/facebook/react/devsupport/BundleDownloader$Companion;

    .line 75
    .line 76
    invoke-static {p2, p1}, Lcom/facebook/react/devsupport/BundleDownloader$Companion;->access$isJsonContentType(Lcom/facebook/react/devsupport/BundleDownloader$Companion;Ljava/lang/String;)Z

    .line 77
    .line 78
    .line 79
    move-result p1

    .line 80
    if-nez p1, :cond_3

    .line 81
    .line 82
    :cond_2
    return-void

    .line 83
    :cond_3
    :try_start_0
    new-instance p1, Lorg/json/JSONObject;

    .line 84
    .line 85
    invoke-interface {v4}, Ltl;->b0()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p2

    .line 89
    invoke-direct {p1, p2}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {p1, v3}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 93
    .line 94
    .line 95
    move-result p2

    .line 96
    if-eqz p2, :cond_4

    .line 97
    .line 98
    invoke-virtual {p1, v3}, Lorg/json/JSONObject;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p2

    .line 102
    goto :goto_2

    .line 103
    :cond_4
    const-string p2, "Bundling"

    .line 104
    .line 105
    :goto_2
    invoke-virtual {p1, v2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 106
    .line 107
    .line 108
    move-result p3

    .line 109
    const/4 v3, 0x0

    .line 110
    if-eqz p3, :cond_5

    .line 111
    .line 112
    invoke-virtual {p1, v2}, Lorg/json/JSONObject;->getInt(Ljava/lang/String;)I

    .line 113
    .line 114
    .line 115
    move-result p3

    .line 116
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 117
    .line 118
    .line 119
    move-result-object p3

    .line 120
    goto :goto_3

    .line 121
    :cond_5
    move-object p3, v3

    .line 122
    :goto_3
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 123
    .line 124
    .line 125
    move-result v2

    .line 126
    if-eqz v2, :cond_6

    .line 127
    .line 128
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->getInt(Ljava/lang/String;)I

    .line 129
    .line 130
    .line 131
    move-result v1

    .line 132
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 133
    .line 134
    .line 135
    move-result-object v1

    .line 136
    goto :goto_4

    .line 137
    :cond_6
    move-object v1, v3

    .line 138
    :goto_4
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 139
    .line 140
    .line 141
    move-result v2

    .line 142
    if-eqz v2, :cond_7

    .line 143
    .line 144
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->getInt(Ljava/lang/String;)I

    .line 145
    .line 146
    .line 147
    move-result p1

    .line 148
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 149
    .line 150
    .line 151
    move-result-object v3

    .line 152
    :cond_7
    iget-object p0, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 153
    .line 154
    invoke-interface {p0, p2, p3, v1, v3}, Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;->onProgress(Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/Integer;Ljava/lang/Integer;)V
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    .line 155
    .line 156
    .line 157
    return-void

    .line 158
    :catch_0
    move-exception v0

    .line 159
    move-object p0, v0

    .line 160
    const-string p1, "ReactNative"

    .line 161
    .line 162
    const-string p2, "Error parsing progress JSON."

    .line 163
    .line 164
    invoke-static {p1, p2, p0}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 165
    .line 166
    .line 167
    return-void
.end method

.method public onChunkProgress(Ljava/util/Map;JJ)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;JJ)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "Content-Type"

    .line 5
    .line 6
    invoke-interface {p1, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    check-cast p1, Ljava/lang/String;

    .line 11
    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    sget-object v0, Lcom/facebook/react/devsupport/BundleDownloader;->Companion:Lcom/facebook/react/devsupport/BundleDownloader$Companion;

    .line 15
    .line 16
    invoke-static {v0, p1}, Lcom/facebook/react/devsupport/BundleDownloader$Companion;->access$isJavaScriptContentType(Lcom/facebook/react/devsupport/BundleDownloader$Companion;Ljava/lang/String;)Z

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    iget-object p0, p0, Lcom/facebook/react/devsupport/BundleDownloader$processMultipartResponse$completed$1;->$callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 23
    .line 24
    const-wide/16 v0, 0x400

    .line 25
    .line 26
    div-long/2addr p2, v0

    .line 27
    long-to-int p1, p2

    .line 28
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    div-long/2addr p4, v0

    .line 33
    long-to-int p2, p4

    .line 34
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 35
    .line 36
    .line 37
    move-result-object p2

    .line 38
    const/4 p3, 0x0

    .line 39
    const-string p4, "Downloading"

    .line 40
    .line 41
    invoke-interface {p0, p4, p1, p2, p3}, Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;->onProgress(Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/Integer;Ljava/lang/Integer;)V

    .line 42
    .line 43
    .line 44
    :cond_0
    return-void
.end method

.class public final Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lzm;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/devsupport/BundleDownloader;->downloadBundleFromURL(Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;Ljava/io/File;Ljava/lang/String;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;Led2;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $bundleInfo:Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;

.field final synthetic $callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

.field final synthetic $outputFile:Ljava/io/File;

.field final synthetic this$0:Lcom/facebook/react/devsupport/BundleDownloader;


# direct methods
.method public constructor <init>(Lcom/facebook/react/devsupport/BundleDownloader;Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;Ljava/io/File;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->this$0:Lcom/facebook/react/devsupport/BundleDownloader;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->$callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->$outputFile:Ljava/io/File;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->$bundleInfo:Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public onFailure(Lvm;Ljava/io/IOException;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->this$0:Lcom/facebook/react/devsupport/BundleDownloader;

    .line 8
    .line 9
    invoke-static {v0}, Lcom/facebook/react/devsupport/BundleDownloader;->access$getDownloadBundleFromURLCall$p(Lcom/facebook/react/devsupport/BundleDownloader;)Lvm;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const/4 v1, 0x0

    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    iget-object v0, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->this$0:Lcom/facebook/react/devsupport/BundleDownloader;

    .line 17
    .line 18
    invoke-static {v0}, Lcom/facebook/react/devsupport/BundleDownloader;->access$getDownloadBundleFromURLCall$p(Lcom/facebook/react/devsupport/BundleDownloader;)Lvm;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    check-cast v0, Ljb2;

    .line 25
    .line 26
    iget-boolean v0, v0, Ljb2;->i0:Z

    .line 27
    .line 28
    const/4 v2, 0x1

    .line 29
    if-eq v0, v2, :cond_1

    .line 30
    .line 31
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->this$0:Lcom/facebook/react/devsupport/BundleDownloader;

    .line 32
    .line 33
    invoke-static {v0, v1}, Lcom/facebook/react/devsupport/BundleDownloader;->access$setDownloadBundleFromURLCall$p(Lcom/facebook/react/devsupport/BundleDownloader;Lvm;)V

    .line 34
    .line 35
    .line 36
    check-cast p1, Ljb2;

    .line 37
    .line 38
    iget-object p1, p1, Ljb2;->m0:Lgd2;

    .line 39
    .line 40
    iget-object p1, p1, Lgd2;->b:Ly41;

    .line 41
    .line 42
    iget-object p1, p1, Ly41;->i:Ljava/lang/String;

    .line 43
    .line 44
    iget-object p0, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->$callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 45
    .line 46
    sget-object v0, Lcom/facebook/react/common/DebugServerException;->Companion:Lcom/facebook/react/common/DebugServerException$Companion;

    .line 47
    .line 48
    const-string v1, "URL: "

    .line 49
    .line 50
    invoke-virtual {v1, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    const-string v2, "Could not connect to development server."

    .line 55
    .line 56
    invoke-virtual {v0, p1, v2, v1, p2}, Lcom/facebook/react/common/DebugServerException$Companion;->makeGeneric(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)Lcom/facebook/react/common/DebugServerException;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-interface {p0, p1}, Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;->onFailure(Ljava/lang/Exception;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_1
    iget-object p0, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->this$0:Lcom/facebook/react/devsupport/BundleDownloader;

    .line 65
    .line 66
    invoke-static {p0, v1}, Lcom/facebook/react/devsupport/BundleDownloader;->access$setDownloadBundleFromURLCall$p(Lcom/facebook/react/devsupport/BundleDownloader;Lvm;)V

    .line 67
    .line 68
    .line 69
    return-void
.end method

.method public onResponse(Lvm;Lqe2;)V
    .locals 9

    .line 1
    const-string v0, "URL: "

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    iget-object v1, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->this$0:Lcom/facebook/react/devsupport/BundleDownloader;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->$outputFile:Ljava/io/File;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->$bundleInfo:Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;

    .line 14
    .line 15
    iget-object v7, p0, Lcom/facebook/react/devsupport/BundleDownloader$downloadBundleFromURL$1;->$callback:Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;

    .line 16
    .line 17
    :try_start_0
    invoke-static {v1}, Lcom/facebook/react/devsupport/BundleDownloader;->access$getDownloadBundleFromURLCall$p(Lcom/facebook/react/devsupport/BundleDownloader;)Lvm;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    const/4 p1, 0x0

    .line 22
    if-eqz p0, :cond_5

    .line 23
    .line 24
    invoke-static {v1}, Lcom/facebook/react/devsupport/BundleDownloader;->access$getDownloadBundleFromURLCall$p(Lcom/facebook/react/devsupport/BundleDownloader;)Lvm;

    .line 25
    .line 26
    .line 27
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_5

    .line 28
    const/4 v2, 0x1

    .line 29
    if-eqz p0, :cond_0

    .line 30
    .line 31
    :try_start_1
    check-cast p0, Ljb2;

    .line 32
    .line 33
    iget-boolean p0, p0, Ljb2;->i0:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 34
    .line 35
    if-ne p0, v2, :cond_0

    .line 36
    .line 37
    goto/16 :goto_3

    .line 38
    .line 39
    :goto_0
    move-object p1, p0

    .line 40
    move-object p0, p2

    .line 41
    goto/16 :goto_5

    .line 42
    .line 43
    :cond_0
    :try_start_2
    invoke-static {v1, p1}, Lcom/facebook/react/devsupport/BundleDownloader;->access$setDownloadBundleFromURLCall$p(Lcom/facebook/react/devsupport/BundleDownloader;Lvm;)V

    .line 44
    .line 45
    .line 46
    iget-object p0, p2, Lqe2;->X:Lgd2;

    .line 47
    .line 48
    iget-object p0, p0, Lgd2;->b:Ly41;

    .line 49
    .line 50
    iget-object p0, p0, Ly41;->i:Ljava/lang/String;

    .line 51
    .line 52
    const-string v3, "content-type"

    .line 53
    .line 54
    iget-object v4, p2, Lqe2;->c0:Lh31;

    .line 55
    .line 56
    invoke-virtual {v4, v3}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_5

    .line 60
    if-nez v3, :cond_1

    .line 61
    .line 62
    move-object v3, p1

    .line 63
    :cond_1
    if-nez v3, :cond_2

    .line 64
    .line 65
    :try_start_3
    const-string v3, ""
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 66
    .line 67
    goto :goto_1

    .line 68
    :catchall_0
    move-exception v0

    .line 69
    move-object p0, v0

    .line 70
    goto :goto_0

    .line 71
    :cond_2
    :goto_1
    :try_start_4
    const-string v4, "multipart/mixed;.*boundary=\"([^\"]+)\""

    .line 72
    .line 73
    invoke-static {v4}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 74
    .line 75
    .line 76
    move-result-object v4

    .line 77
    invoke-virtual {v4, v3}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 78
    .line 79
    .line 80
    move-result-object v4

    .line 81
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 82
    .line 83
    .line 84
    move-result v3

    .line 85
    if-lez v3, :cond_3

    .line 86
    .line 87
    invoke-virtual {v4}, Ljava/util/regex/Matcher;->find()Z

    .line 88
    .line 89
    .line 90
    move-result v3

    .line 91
    if-eqz v3, :cond_3

    .line 92
    .line 93
    invoke-virtual {v4, v2}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v4

    .line 97
    invoke-static {v4}, Ldv3;->c(Ljava/lang/Object;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_5

    .line 98
    .line 99
    .line 100
    move-object v2, p0

    .line 101
    move-object v3, p2

    .line 102
    :try_start_5
    invoke-static/range {v1 .. v7}, Lcom/facebook/react/devsupport/BundleDownloader;->access$processMultipartResponse(Lcom/facebook/react/devsupport/BundleDownloader;Ljava/lang/String;Lqe2;Ljava/lang/String;Ljava/io/File;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 103
    .line 104
    .line 105
    move-object p0, v3

    .line 106
    goto :goto_4

    .line 107
    :catchall_1
    move-exception v0

    .line 108
    move-object p0, v3

    .line 109
    :goto_2
    move-object p1, v0

    .line 110
    goto :goto_5

    .line 111
    :cond_3
    move-object v2, p0

    .line 112
    move-object p0, p2

    .line 113
    :try_start_6
    iget-object p2, p0, Lqe2;->d0:Lte2;
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 114
    .line 115
    if-eqz p2, :cond_4

    .line 116
    .line 117
    :try_start_7
    iget v3, p0, Lqe2;->a0:I

    .line 118
    .line 119
    iget-object v4, p0, Lqe2;->c0:Lh31;

    .line 120
    .line 121
    move-object v8, v7

    .line 122
    move-object v7, v6

    .line 123
    move-object v6, v5

    .line 124
    invoke-virtual {p2}, Lte2;->source()Ltl;

    .line 125
    .line 126
    .line 127
    move-result-object v5

    .line 128
    invoke-static/range {v1 .. v8}, Lcom/facebook/react/devsupport/BundleDownloader;->access$processBundleResult(Lcom/facebook/react/devsupport/BundleDownloader;Ljava/lang/String;ILh31;Ltl;Ljava/io/File;Lcom/facebook/react/devsupport/BundleDownloader$BundleInfo;Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 129
    .line 130
    .line 131
    :try_start_8
    invoke-interface {p2}, Ljava/io/Closeable;->close()V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 132
    .line 133
    .line 134
    goto :goto_4

    .line 135
    :catchall_2
    move-exception v0

    .line 136
    move-object p1, v0

    .line 137
    :try_start_9
    throw p1
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 138
    :catchall_3
    move-exception v0

    .line 139
    :try_start_a
    invoke-static {p2, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 140
    .line 141
    .line 142
    throw v0

    .line 143
    :cond_4
    sget-object p2, Lcom/facebook/react/common/DebugServerException;->Companion:Lcom/facebook/react/common/DebugServerException$Companion;

    .line 144
    .line 145
    const-string v1, "Development server response body was empty."

    .line 146
    .line 147
    invoke-virtual {v0, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v0

    .line 151
    invoke-virtual {p2, v2, v1, v0, p1}, Lcom/facebook/react/common/DebugServerException$Companion;->makeGeneric(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)Lcom/facebook/react/common/DebugServerException;

    .line 152
    .line 153
    .line 154
    move-result-object p1

    .line 155
    invoke-interface {v7, p1}, Lcom/facebook/react/devsupport/interfaces/DevBundleDownloadListener;->onFailure(Ljava/lang/Exception;)V

    .line 156
    .line 157
    .line 158
    goto :goto_4

    .line 159
    :cond_5
    :goto_3
    move-object p0, p2

    .line 160
    invoke-static {v1, p1}, Lcom/facebook/react/devsupport/BundleDownloader;->access$setDownloadBundleFromURLCall$p(Lcom/facebook/react/devsupport/BundleDownloader;Lvm;)V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_4

    .line 161
    .line 162
    .line 163
    :goto_4
    invoke-virtual {p0}, Lqe2;->close()V

    .line 164
    .line 165
    .line 166
    return-void

    .line 167
    :catchall_4
    move-exception v0

    .line 168
    goto :goto_2

    .line 169
    :catchall_5
    move-exception v0

    .line 170
    move-object p0, p2

    .line 171
    goto :goto_2

    .line 172
    :goto_5
    :try_start_b
    throw p1
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_6

    .line 173
    :catchall_6
    move-exception v0

    .line 174
    move-object p2, v0

    .line 175
    invoke-static {p0, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 176
    .line 177
    .line 178
    throw p2
.end method

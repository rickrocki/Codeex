.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lzm;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->run()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;


# direct methods
.method public constructor <init>(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onFailure(Lvm;Ljava/io/IOException;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 8
    .line 9
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 10
    .line 11
    invoke-static {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getTaskId$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {p1, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->cancelTask(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 19
    .line 20
    invoke-static {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getRespInfo$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Lcom/facebook/react/bridge/WritableMap;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    if-nez p1, :cond_0

    .line 25
    .line 26
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 27
    .line 28
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-static {p1, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$setRespInfo$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lcom/facebook/react/bridge/WritableMap;)V

    .line 33
    .line 34
    .line 35
    :cond_0
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    const-class v0, Ljava/net/SocketTimeoutException;

    .line 40
    .line 41
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result p1

    .line 45
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 46
    .line 47
    if-eqz p1, :cond_1

    .line 48
    .line 49
    invoke-static {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getRespInfo$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Lcom/facebook/react/bridge/WritableMap;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    const-string p2, "timeout"

    .line 57
    .line 58
    const/4 v0, 0x1

    .line 59
    invoke-interface {p1, p2, v0}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 60
    .line 61
    .line 62
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 63
    .line 64
    const-string p2, "ETIMEDOUT"

    .line 65
    .line 66
    const-string v0, "The request timed out."

    .line 67
    .line 68
    invoke-static {p1, p2, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$fail(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_1
    invoke-static {v0, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$codeFor(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Ljava/io/IOException;)Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    invoke-virtual {p2}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p2

    .line 80
    invoke-static {v0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$fail(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Ljava/lang/String;Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    :goto_0
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 84
    .line 85
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$releaseTaskResource(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V

    .line 86
    .line 87
    .line 88
    return-void
.end method

.method public onResponse(Lvm;Lqe2;)V
    .locals 17

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 10
    .line 11
    invoke-static {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getOptions$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilConfig;->getAddAndroidDownloads()Lcom/facebook/react/bridge/ReadableMap;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    if-eqz v0, :cond_5

    .line 20
    .line 21
    const-string v2, "title"

    .line 22
    .line 23
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    const-string v4, ""

    .line 28
    .line 29
    if-eqz v3, :cond_0

    .line 30
    .line 31
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    goto :goto_0

    .line 36
    :cond_0
    move-object v2, v4

    .line 37
    :goto_0
    const-string v3, "description"

    .line 38
    .line 39
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 40
    .line 41
    .line 42
    move-result v5

    .line 43
    if-eqz v5, :cond_1

    .line 44
    .line 45
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    :cond_1
    const-string v3, "mime"

    .line 50
    .line 51
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    if-eqz v5, :cond_2

    .line 56
    .line 57
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    goto :goto_1

    .line 62
    :cond_2
    const-string v3, "text/plain"

    .line 63
    .line 64
    :goto_1
    const-string v5, "mediaScannable"

    .line 65
    .line 66
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 67
    .line 68
    .line 69
    move-result v6

    .line 70
    const/4 v7, 0x0

    .line 71
    if-eqz v6, :cond_3

    .line 72
    .line 73
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 74
    .line 75
    .line 76
    move-result v5

    .line 77
    move v11, v5

    .line 78
    goto :goto_2

    .line 79
    :cond_3
    move v11, v7

    .line 80
    :goto_2
    const-string v5, "notification"

    .line 81
    .line 82
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 83
    .line 84
    .line 85
    move-result v6

    .line 86
    if-eqz v6, :cond_4

    .line 87
    .line 88
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 89
    .line 90
    .line 91
    move-result v7

    .line 92
    :cond_4
    move/from16 v16, v7

    .line 93
    .line 94
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 95
    .line 96
    iget-object v5, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 97
    .line 98
    invoke-static {v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getDestPath$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object v5

    .line 102
    invoke-virtual {v0, v2, v4, v3, v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->completedDownload$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    if-eqz v0, :cond_5

    .line 107
    .line 108
    :try_start_0
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 109
    .line 110
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 111
    .line 112
    .line 113
    move-result-object v2

    .line 114
    const-string v3, "download"

    .line 115
    .line 116
    invoke-virtual {v2, v3}, Lcom/facebook/react/bridge/ReactContext;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 121
    .line 122
    .line 123
    move-object v8, v2

    .line 124
    check-cast v8, Landroid/app/DownloadManager;

    .line 125
    .line 126
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;->getTitle()Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object v9

    .line 130
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;->getDescription()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v10

    .line 134
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;->getMime()Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object v12

    .line 138
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion$CompletedDownload;->getPath()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v13

    .line 142
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 143
    .line 144
    invoke-static {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$getContentLength$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)J

    .line 145
    .line 146
    .line 147
    move-result-wide v14

    .line 148
    invoke-virtual/range {v8 .. v16}, Landroid/app/DownloadManager;->addCompletedDownload(Ljava/lang/String;Ljava/lang/String;ZLjava/lang/String;Ljava/lang/String;JZ)J
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 149
    .line 150
    .line 151
    goto :goto_3

    .line 152
    :catch_0
    move-exception v0

    .line 153
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 154
    .line 155
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object v0

    .line 159
    new-instance v3, Ljava/lang/StringBuilder;

    .line 160
    .line 161
    const-string v4, "ReactNativeBlobUtil could not add the download to the Downloads app: "

    .line 162
    .line 163
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 167
    .line 168
    .line 169
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object v0

    .line 173
    invoke-virtual {v2, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    :cond_5
    :goto_3
    iget-object v0, v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$run$4;->this$0:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 177
    .line 178
    move-object/from16 v1, p2

    .line 179
    .line 180
    invoke-static {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->access$done(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lqe2;)V

    .line 181
    .line 182
    .line 183
    return-void
.end method

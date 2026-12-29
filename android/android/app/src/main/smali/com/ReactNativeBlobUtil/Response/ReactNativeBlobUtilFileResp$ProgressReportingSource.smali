.class final Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsn2;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "ProgressReportingSource"
.end annotation


# instance fields
.field final synthetic this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;


# direct methods
.method public constructor <init>(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final reportProgress(Ljava/lang/String;JJ)V
    .locals 6

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;

    .line 2
    .line 3
    move-object v1, p1

    .line 4
    move-wide v2, p2

    .line 5
    move-wide v4, p4

    .line 6
    invoke-virtual/range {v0 .. v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->values(Ljava/lang/String;JJ)Ljava/util/LinkedHashMap;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {v0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->toWritableMap(Ljava/util/Map;)Lcom/facebook/react/bridge/WritableMap;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 15
    .line 16
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getRctContext$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    const-class p2, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 24
    .line 25
    invoke-virtual {p0, p2}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 30
    .line 31
    const-string p2, "ReactNativeBlobUtilProgress"

    .line 32
    .line 33
    invoke-interface {p0, p2, p1}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method


# virtual methods
.method public close()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getDiscard$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 10
    .line 11
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getOfStream$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Ljava/io/FileOutputStream;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/io/FileOutputStream;->close()V

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void
.end method

.method public read(Luk;J)J
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    move-wide/from16 v1, p2

    .line 7
    .line 8
    long-to-int v1, v1

    .line 9
    :try_start_0
    new-array v2, v1, [B

    .line 10
    .line 11
    iget-object v3, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 12
    .line 13
    invoke-static {v3}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getOriginalBody$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Lte2;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    invoke-virtual {v3}, Lte2;->byteStream()Ljava/io/InputStream;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    const/4 v4, 0x0

    .line 22
    invoke-virtual {v3, v2, v4, v1}, Ljava/io/InputStream;->read([BII)I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    int-to-long v6, v1

    .line 27
    iget-object v1, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 28
    .line 29
    invoke-static {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getBytesDownloaded$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)J

    .line 30
    .line 31
    .line 32
    move-result-wide v8

    .line 33
    const-wide/16 v10, 0x0

    .line 34
    .line 35
    cmp-long v3, v6, v10

    .line 36
    .line 37
    if-lez v3, :cond_0

    .line 38
    .line 39
    move-wide v12, v6

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    move-wide v12, v10

    .line 42
    :goto_0
    add-long/2addr v8, v12

    .line 43
    invoke-static {v1, v8, v9}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$setBytesDownloaded$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;J)V

    .line 44
    .line 45
    .line 46
    iget-object v1, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 47
    .line 48
    const-wide/16 v8, -0x1

    .line 49
    .line 50
    if-lez v3, :cond_2

    .line 51
    .line 52
    invoke-static {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getDiscard$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Z

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    if-nez v1, :cond_1

    .line 57
    .line 58
    iget-object v1, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 59
    .line 60
    invoke-static {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getOfStream$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Ljava/io/FileOutputStream;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    long-to-int v3, v6

    .line 68
    invoke-virtual {v1, v2, v4, v3}, Ljava/io/FileOutputStream;->write([BII)V

    .line 69
    .line 70
    .line 71
    :cond_1
    long-to-int v1, v6

    .line 72
    move-object/from16 v3, p1

    .line 73
    .line 74
    invoke-virtual {v3, v2, v4, v1}, Luk;->write([BII)V

    .line 75
    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_2
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->contentLength()J

    .line 79
    .line 80
    .line 81
    move-result-wide v1

    .line 82
    cmp-long v1, v1, v8

    .line 83
    .line 84
    if-nez v1, :cond_3

    .line 85
    .line 86
    cmp-long v1, v6, v8

    .line 87
    .line 88
    if-nez v1, :cond_3

    .line 89
    .line 90
    iget-object v1, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 91
    .line 92
    const/4 v2, 0x1

    .line 93
    invoke-static {v1, v2}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$setEndMarkerReceived$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;Z)V

    .line 94
    .line 95
    .line 96
    :cond_3
    :goto_1
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 97
    .line 98
    iget-object v2, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 99
    .line 100
    invoke-static {v2}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getMTaskId$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v2

    .line 104
    invoke-virtual {v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getReportProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    iget-object v2, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 109
    .line 110
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->contentLength()J

    .line 111
    .line 112
    .line 113
    move-result-wide v2

    .line 114
    cmp-long v2, v2, v10

    .line 115
    .line 116
    if-eqz v2, :cond_7

    .line 117
    .line 118
    iget-object v2, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 119
    .line 120
    invoke-virtual {v2}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->contentLength()J

    .line 121
    .line 122
    .line 123
    move-result-wide v2

    .line 124
    cmp-long v2, v2, v8

    .line 125
    .line 126
    iget-object v3, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 127
    .line 128
    if-eqz v2, :cond_4

    .line 129
    .line 130
    invoke-static {v3}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getBytesDownloaded$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)J

    .line 131
    .line 132
    .line 133
    move-result-wide v2

    .line 134
    long-to-float v2, v2

    .line 135
    iget-object v3, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 136
    .line 137
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->contentLength()J

    .line 138
    .line 139
    .line 140
    move-result-wide v3

    .line 141
    long-to-float v3, v3

    .line 142
    div-float/2addr v2, v3

    .line 143
    goto :goto_2

    .line 144
    :cond_4
    invoke-static {v3}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$isEndMarkerReceived$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Z

    .line 145
    .line 146
    .line 147
    move-result v2

    .line 148
    if-eqz v2, :cond_5

    .line 149
    .line 150
    const/high16 v2, 0x3f800000    # 1.0f

    .line 151
    .line 152
    goto :goto_2

    .line 153
    :cond_5
    const/4 v2, 0x0

    .line 154
    :goto_2
    if-eqz v1, :cond_7

    .line 155
    .line 156
    invoke-virtual {v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->shouldReport(F)Z

    .line 157
    .line 158
    .line 159
    move-result v1

    .line 160
    if-eqz v1, :cond_7

    .line 161
    .line 162
    sget-object v12, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->Companion:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

    .line 163
    .line 164
    iget-object v1, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 165
    .line 166
    invoke-static {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getBytesDownloaded$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)J

    .line 167
    .line 168
    .line 169
    move-result-wide v13

    .line 170
    iget-object v1, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 171
    .line 172
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->contentLength()J

    .line 173
    .line 174
    .line 175
    move-result-wide v15

    .line 176
    iget-object v1, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 177
    .line 178
    invoke-static {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$isEndMarkerReceived$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Z

    .line 179
    .line 180
    .line 181
    move-result v17

    .line 182
    invoke-virtual/range {v12 .. v17}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;->progressValues(JJZ)Li12;

    .line 183
    .line 184
    .line 185
    move-result-object v1

    .line 186
    iget-object v2, v1, Li12;->W:Ljava/lang/Object;

    .line 187
    .line 188
    check-cast v2, Ljava/lang/Number;

    .line 189
    .line 190
    invoke-virtual {v2}, Ljava/lang/Number;->longValue()J

    .line 191
    .line 192
    .line 193
    move-result-wide v2

    .line 194
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 195
    .line 196
    check-cast v1, Ljava/lang/Number;

    .line 197
    .line 198
    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    .line 199
    .line 200
    .line 201
    move-result-wide v4

    .line 202
    iget-object v1, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 203
    .line 204
    invoke-static {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getMTaskId$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)Ljava/lang/String;

    .line 205
    .line 206
    .line 207
    move-result-object v1

    .line 208
    iget-object v8, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 209
    .line 210
    invoke-static {v8}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getProgressOffset$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)J

    .line 211
    .line 212
    .line 213
    move-result-wide v8

    .line 214
    add-long/2addr v2, v8

    .line 215
    cmp-long v8, v4, v10

    .line 216
    .line 217
    if-ltz v8, :cond_6

    .line 218
    .line 219
    iget-object v8, v0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;

    .line 220
    .line 221
    invoke-static {v8}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->access$getProgressOffset$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;)J

    .line 222
    .line 223
    .line 224
    move-result-wide v8

    .line 225
    add-long/2addr v4, v8

    .line 226
    :cond_6
    invoke-direct/range {v0 .. v5}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$ProgressReportingSource;->reportProgress(Ljava/lang/String;JJ)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 227
    .line 228
    .line 229
    :cond_7
    return-wide v6

    .line 230
    :catch_0
    move-exception v0

    .line 231
    new-instance v1, Ljava/io/IOException;

    .line 232
    .line 233
    invoke-direct {v1, v0}, Ljava/io/IOException;-><init>(Ljava/lang/Throwable;)V

    .line 234
    .line 235
    .line 236
    throw v1

    .line 237
    :catch_1
    move-exception v0

    .line 238
    throw v0
.end method

.method public timeout()Llx2;
    .locals 0

    .line 1
    sget-object p0, Llx2;->d:Lkx2;

    .line 2
    .line 3
    return-object p0
.end method

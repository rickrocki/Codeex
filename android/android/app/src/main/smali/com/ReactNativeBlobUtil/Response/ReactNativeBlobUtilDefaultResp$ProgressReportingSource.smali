.class final Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsn2;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "ProgressReportingSource"
.end annotation


# instance fields
.field private bytesRead:J

.field private final mOriginalSource:Ltl;

.field final synthetic this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;


# direct methods
.method public constructor <init>(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;Ltl;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;

    .line 5
    .line 6
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->mOriginalSource:Ltl;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public close()V
    .locals 0

    .line 1
    return-void
.end method

.method public final getBytesRead()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->bytesRead:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public read(Luk;J)J
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->mOriginalSource:Ltl;

    .line 5
    .line 6
    invoke-interface {v0, p1, p2, p3}, Lsn2;->read(Luk;J)J

    .line 7
    .line 8
    .line 9
    move-result-wide p2

    .line 10
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->bytesRead:J

    .line 11
    .line 12
    const-wide/16 v2, 0x0

    .line 13
    .line 14
    cmp-long v4, p2, v2

    .line 15
    .line 16
    if-lez v4, :cond_0

    .line 17
    .line 18
    move-wide v4, p2

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    move-wide v4, v2

    .line 21
    :goto_0
    add-long/2addr v0, v4

    .line 22
    iput-wide v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->bytesRead:J

    .line 23
    .line 24
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 25
    .line 26
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;

    .line 27
    .line 28
    invoke-static {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->access$getMTaskId$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-virtual {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getReportProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;

    .line 37
    .line 38
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->contentLength()J

    .line 39
    .line 40
    .line 41
    move-result-wide v7

    .line 42
    const-wide/16 v4, -0x1

    .line 43
    .line 44
    cmp-long v1, p2, v4

    .line 45
    .line 46
    if-nez v1, :cond_1

    .line 47
    .line 48
    const/4 v1, 0x1

    .line 49
    :goto_1
    move v9, v1

    .line 50
    goto :goto_2

    .line 51
    :cond_1
    const/4 v1, 0x0

    .line 52
    goto :goto_1

    .line 53
    :goto_2
    cmp-long v1, v7, v2

    .line 54
    .line 55
    if-lez v1, :cond_2

    .line 56
    .line 57
    iget-wide v2, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->bytesRead:J

    .line 58
    .line 59
    long-to-float v2, v2

    .line 60
    long-to-float v3, v7

    .line 61
    div-float/2addr v2, v3

    .line 62
    goto :goto_3

    .line 63
    :cond_2
    if-eqz v9, :cond_3

    .line 64
    .line 65
    const/high16 v2, 0x3f800000    # 1.0f

    .line 66
    .line 67
    goto :goto_3

    .line 68
    :cond_3
    const/4 v2, 0x0

    .line 69
    :goto_3
    if-eqz v0, :cond_5

    .line 70
    .line 71
    if-eqz v1, :cond_5

    .line 72
    .line 73
    invoke-virtual {v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->shouldReport(F)Z

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    if-eqz v0, :cond_5

    .line 78
    .line 79
    sget-object v4, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp;->Companion:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;

    .line 80
    .line 81
    iget-wide v5, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->bytesRead:J

    .line 82
    .line 83
    invoke-virtual/range {v4 .. v9}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilFileResp$Companion;->progressValues(JJZ)Li12;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    iget-object v1, v0, Li12;->W:Ljava/lang/Object;

    .line 88
    .line 89
    check-cast v1, Ljava/lang/Number;

    .line 90
    .line 91
    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    .line 92
    .line 93
    .line 94
    move-result-wide v4

    .line 95
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 96
    .line 97
    check-cast v0, Ljava/lang/Number;

    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/Number;->longValue()J

    .line 100
    .line 101
    .line 102
    move-result-wide v6

    .line 103
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;

    .line 104
    .line 105
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;

    .line 106
    .line 107
    invoke-static {v0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->access$getMTaskId$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v3

    .line 111
    invoke-virtual/range {v2 .. v7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->values(Ljava/lang/String;JJ)Ljava/util/LinkedHashMap;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;

    .line 116
    .line 117
    invoke-static {v1}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->access$isIncrement$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;)Z

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    const-string v3, "chunk"

    .line 122
    .line 123
    if-eqz v1, :cond_4

    .line 124
    .line 125
    invoke-static {}, Ljava/nio/charset/Charset;->defaultCharset()Ljava/nio/charset/Charset;

    .line 126
    .line 127
    .line 128
    move-result-object v1

    .line 129
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 130
    .line 131
    .line 132
    iget-wide v4, p1, Luk;->X:J

    .line 133
    .line 134
    invoke-virtual {p1, v4, v5, v1}, Luk;->K(JLjava/nio/charset/Charset;)Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object p1

    .line 138
    invoke-interface {v0, v3, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    goto :goto_4

    .line 142
    :cond_4
    const-string p1, ""

    .line 143
    .line 144
    invoke-interface {v0, v3, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    :goto_4
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->this$0:Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;

    .line 148
    .line 149
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;->access$getRctContext$p(Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp;)Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 150
    .line 151
    .line 152
    move-result-object p0

    .line 153
    const-class p1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 154
    .line 155
    invoke-virtual {p0, p1}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 156
    .line 157
    .line 158
    move-result-object p0

    .line 159
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 160
    .line 161
    const-string p1, "ReactNativeBlobUtilProgress"

    .line 162
    .line 163
    invoke-virtual {v2, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->toWritableMap(Ljava/util/Map;)Lcom/facebook/react/bridge/WritableMap;

    .line 164
    .line 165
    .line 166
    move-result-object v0

    .line 167
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 168
    .line 169
    .line 170
    :cond_5
    return-wide p2
.end method

.method public final setBytesRead(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/ReactNativeBlobUtil/Response/ReactNativeBlobUtilDefaultResp$ProgressReportingSource;->bytesRead:J

    .line 2
    .line 3
    return-void
.end method

.method public timeout()Llx2;
    .locals 0

    .line 1
    sget-object p0, Llx2;->d:Lkx2;

    .line 2
    .line 3
    return-object p0
.end method

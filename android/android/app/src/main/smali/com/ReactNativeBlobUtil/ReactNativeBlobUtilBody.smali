.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;
.super Lld2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;


# instance fields
.field private bodyCache:Ljava/io/File;

.field private bodyType:Ljava/lang/String;

.field private buildError:Li12;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Li12;"
        }
    .end annotation
.end field

.field private chunkedEncoding:Z

.field private contentLength:J

.field private form:Lcom/facebook/react/bridge/ReadableArray;

.field private final mTaskId:Ljava/lang/String;

.field private mime:Lhq1;

.field private rawBody:Ljava/lang/String;

.field private requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->mTaskId:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method

.method private final createMultipartBodyCache()Ljava/io/File;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->mTaskId:Ljava/lang/String;

    .line 2
    .line 3
    const-string v1, "ReactNativeBlobUtil-"

    .line 4
    .line 5
    invoke-static {v1, v0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 10
    .line 11
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual {v1}, Landroid/content/Context;->getCacheDir()Ljava/io/File;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    const-string v2, "rnfb-form-tmp"

    .line 20
    .line 21
    const-string v3, ""

    .line 22
    .line 23
    invoke-static {v2, v3, v1}, Ljava/io/File;->createTempFile(Ljava/lang/String;Ljava/lang/String;Ljava/io/File;)Ljava/io/File;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    :try_start_0
    new-instance v2, Ljava/io/FileOutputStream;

    .line 28
    .line 29
    invoke-direct {v2, v1}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 30
    .line 31
    .line 32
    :try_start_1
    invoke-direct {p0, v2, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->writeForm(Ljava/io/FileOutputStream;Ljava/lang/String;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 33
    .line 34
    .line 35
    :try_start_2
    invoke-interface {v2}, Ljava/io/Closeable;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 36
    .line 37
    .line 38
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    return-object v1

    .line 42
    :catchall_0
    move-exception p0

    .line 43
    :try_start_3
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 44
    :catchall_1
    move-exception v0

    .line 45
    :try_start_4
    invoke-static {v2, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 46
    .line 47
    .line 48
    throw v0
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 49
    :catch_0
    move-exception p0

    .line 50
    invoke-virtual {v1}, Ljava/io/File;->delete()Z

    .line 51
    .line 52
    .line 53
    throw p0
.end method

.method private final emitUploadProgress(J)V
    .locals 7

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->mTaskId:Ljava/lang/String;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$Companion;->getReportUploadProgress(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget-wide v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->contentLength:J

    .line 12
    .line 13
    const-wide/16 v3, 0x0

    .line 14
    .line 15
    cmp-long v3, v1, v3

    .line 16
    .line 17
    if-eqz v3, :cond_0

    .line 18
    .line 19
    long-to-float v3, p1

    .line 20
    long-to-float v1, v1

    .line 21
    div-float/2addr v3, v1

    .line 22
    invoke-virtual {v0, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->shouldReport(F)Z

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    if-eqz v0, :cond_0

    .line 27
    .line 28
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;

    .line 29
    .line 30
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->mTaskId:Ljava/lang/String;

    .line 31
    .line 32
    iget-wide v5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->contentLength:J

    .line 33
    .line 34
    move-wide v3, p1

    .line 35
    invoke-virtual/range {v1 .. v6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->values(Ljava/lang/String;JJ)Ljava/util/LinkedHashMap;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-virtual {v1, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressEvent;->toWritableMap(Ljava/util/Map;)Lcom/facebook/react/bridge/WritableMap;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 44
    .line 45
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    const-class p2, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 50
    .line 51
    invoke-virtual {p1, p2}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    check-cast p1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 56
    .line 57
    const-string p2, "ReactNativeBlobUtilProgress-upload"

    .line 58
    .line 59
    invoke-interface {p1, p2, p0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    :cond_0
    return-void
.end method

.method public static final fileSourceError(Ljava/io/File;)Li12;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/io/File;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->fileSourceError(Ljava/io/File;)Li12;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final formFields()Ljava/util/ArrayList;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/ArrayList<",
            "Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->form:Lcom/facebook/react/bridge/ReadableArray;

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    const/4 v2, 0x0

    .line 16
    :goto_0
    if-ge v2, v1, :cond_1

    .line 17
    .line 18
    new-instance v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;

    .line 19
    .line 20
    invoke-interface {p0, v2}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 21
    .line 22
    .line 23
    move-result-object v4

    .line 24
    invoke-direct {v3, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;-><init>(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->getData()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    if-nez v4, :cond_0

    .line 35
    .line 36
    sget-object v4, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 37
    .line 38
    invoke-virtual {v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->getName()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    new-instance v5, Ljava/lang/StringBuilder;

    .line 43
    .line 44
    const-string v6, "ReactNativeBlobUtil multipart request builder has found a field without `data` property, the field `"

    .line 45
    .line 46
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    const-string v3, "` will be removed implicitly."

    .line 53
    .line 54
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    invoke-virtual {v4, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_1
    return-object v0
.end method

.method private final getRequestStream()Ljava/io/InputStream;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->rawBody:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 7
    .line 8
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->bodyType:Ljava/lang/String;

    .line 9
    .line 10
    invoke-virtual {v1, p0, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->namesASource(Ljava/lang/String;Ljava/lang/String;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    const-string v1, "error when getting request stream: "

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    if-nez p0, :cond_0

    .line 18
    .line 19
    :try_start_0
    new-instance p0, Ljava/io/ByteArrayInputStream;

    .line 20
    .line 21
    invoke-static {v0, v2}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-direct {p0, v0}, Ljava/io/ByteArrayInputStream;-><init>([B)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 26
    .line 27
    .line 28
    return-object p0

    .line 29
    :catch_0
    move-exception p0

    .line 30
    new-instance v0, Ljava/lang/Exception;

    .line 31
    .line 32
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-static {v1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-direct {v0, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    throw v0

    .line 44
    :cond_0
    const-string p0, "ReactNativeBlobUtil-file://"

    .line 45
    .line 46
    invoke-static {v0, p0, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 47
    .line 48
    .line 49
    move-result p0

    .line 50
    if-eqz p0, :cond_3

    .line 51
    .line 52
    const/16 p0, 0x1b

    .line 53
    .line 54
    invoke-virtual {v0, p0}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;

    .line 59
    .line 60
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->isContent(Ljava/lang/String;)Z

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    if-eqz v2, :cond_1

    .line 65
    .line 66
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->openInput(Ljava/lang/String;)Ljava/io/InputStream;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    return-object p0

    .line 71
    :cond_1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 72
    .line 73
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->normalizePath(Ljava/lang/String;)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isAsset(Ljava/lang/String;)Z

    .line 78
    .line 79
    .line 80
    move-result v2

    .line 81
    if-eqz v2, :cond_2

    .line 82
    .line 83
    :try_start_1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    const-string v0, "bundle-assets://"

    .line 87
    .line 88
    const-string v1, ""

    .line 89
    .line 90
    invoke-static {p0, v0, v1}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 95
    .line 96
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    invoke-virtual {v0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 101
    .line 102
    .line 103
    move-result-object v0

    .line 104
    invoke-virtual {v0, p0}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    .line 105
    .line 106
    .line 107
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 108
    return-object p0

    .line 109
    :catch_1
    move-exception p0

    .line 110
    new-instance v0, Ljava/lang/Exception;

    .line 111
    .line 112
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    const-string v1, "error when getting request stream from asset : "

    .line 117
    .line 118
    invoke-static {v1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    invoke-direct {v0, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    throw v0

    .line 126
    :cond_2
    new-instance v2, Ljava/io/File;

    .line 127
    .line 128
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->normalizePath(Ljava/lang/String;)Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    invoke-direct {v2, p0}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 133
    .line 134
    .line 135
    :try_start_2
    new-instance p0, Ljava/io/FileInputStream;

    .line 136
    .line 137
    invoke-direct {p0, v2}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 138
    .line 139
    .line 140
    return-object p0

    .line 141
    :catch_2
    move-exception p0

    .line 142
    new-instance v0, Ljava/lang/Exception;

    .line 143
    .line 144
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object p0

    .line 148
    invoke-static {v1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object p0

    .line 152
    invoke-direct {v0, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 153
    .line 154
    .line 155
    throw v0

    .line 156
    :cond_3
    const/16 p0, 0x1e

    .line 157
    .line 158
    invoke-virtual {v0, p0}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object p0

    .line 162
    :try_start_3
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 163
    .line 164
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 165
    .line 166
    .line 167
    move-result-object v0

    .line 168
    invoke-virtual {v0}, Landroid/content/Context;->getContentResolver()Landroid/content/ContentResolver;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    invoke-static {p0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 173
    .line 174
    .line 175
    move-result-object v1

    .line 176
    invoke-virtual {v0, v1}, Landroid/content/ContentResolver;->openInputStream(Landroid/net/Uri;)Ljava/io/InputStream;

    .line 177
    .line 178
    .line 179
    move-result-object p0
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_3

    .line 180
    return-object p0

    .line 181
    :catch_3
    move-exception v0

    .line 182
    new-instance v1, Ljava/lang/Exception;

    .line 183
    .line 184
    const-string v2, "error when getting request stream for content URI: "

    .line 185
    .line 186
    invoke-virtual {v2, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object p0

    .line 190
    invoke-direct {v1, p0, v0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 191
    .line 192
    .line 193
    throw v1
.end method

.method public static final namesASource(Ljava/lang/String;Ljava/lang/String;)Z
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->namesASource(Ljava/lang/String;Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public static final sourceError(Ljava/lang/Throwable;Ljava/lang/String;)Li12;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Throwable;",
            "Ljava/lang/String;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->sourceError(Ljava/lang/Throwable;Ljava/lang/String;)Li12;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final writeFileContent(Ljava/lang/String;Ljava/io/FileOutputStream;)V
    .locals 5

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    const-string v2, "ReactNativeBlobUtil-content://"

    .line 9
    .line 10
    invoke-static {p1, v2, v1}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    const/16 v1, 0x1e

    .line 17
    .line 18
    invoke-virtual {p1, v1}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    const-string v1, "ReactNativeBlobUtil-file://"

    .line 24
    .line 25
    invoke-static {p1, v1}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    :goto_0
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->INSTANCE:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;

    .line 30
    .line 31
    invoke-virtual {v1, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->isContent(Ljava/lang/String;)Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-eqz v2, :cond_1

    .line 36
    .line 37
    const/4 v2, 0x0

    .line 38
    goto :goto_1

    .line 39
    :cond_1
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 40
    .line 41
    invoke-virtual {v2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->normalizePath(Ljava/lang/String;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    :goto_1
    if-eqz v2, :cond_2

    .line 46
    .line 47
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 48
    .line 49
    invoke-virtual {v3, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isAsset(Ljava/lang/String;)Z

    .line 50
    .line 51
    .line 52
    move-result v4

    .line 53
    if-nez v4, :cond_2

    .line 54
    .line 55
    invoke-virtual {v3, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isResource(Ljava/lang/String;)Z

    .line 56
    .line 57
    .line 58
    move-result v3

    .line 59
    if-nez v3, :cond_2

    .line 60
    .line 61
    sget-object v3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 62
    .line 63
    new-instance v4, Ljava/io/File;

    .line 64
    .line 65
    invoke-direct {v4, v2}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v3, v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->fileSourceError(Ljava/io/File;)Li12;

    .line 69
    .line 70
    .line 71
    move-result-object v3

    .line 72
    if-eqz v3, :cond_2

    .line 73
    .line 74
    new-instance p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;

    .line 75
    .line 76
    iget-object p1, v3, Li12;->W:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast p1, Ljava/lang/String;

    .line 79
    .line 80
    iget-object p2, v3, Li12;->X:Ljava/lang/Object;

    .line 81
    .line 82
    check-cast p2, Ljava/lang/String;

    .line 83
    .line 84
    invoke-direct {p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    throw p0

    .line 88
    :cond_2
    :try_start_0
    invoke-virtual {v1, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->isContent(Ljava/lang/String;)Z

    .line 89
    .line 90
    .line 91
    move-result v3

    .line 92
    if-eqz v3, :cond_3

    .line 93
    .line 94
    invoke-virtual {v1, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilContent;->openInput(Ljava/lang/String;)Ljava/io/InputStream;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    goto :goto_2

    .line 99
    :cond_3
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 100
    .line 101
    invoke-virtual {v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->isAsset(Ljava/lang/String;)Z

    .line 102
    .line 103
    .line 104
    move-result v1

    .line 105
    if-eqz v1, :cond_4

    .line 106
    .line 107
    invoke-virtual {v0}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 112
    .line 113
    .line 114
    const-string v1, "bundle-assets://"

    .line 115
    .line 116
    const-string v3, ""

    .line 117
    .line 118
    invoke-static {v2, v1, v3}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v1

    .line 122
    invoke-virtual {v0, v1}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    goto :goto_2

    .line 127
    :cond_4
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;

    .line 128
    .line 129
    if-nez v2, :cond_5

    .line 130
    .line 131
    move-object v2, p1

    .line 132
    :cond_5
    invoke-virtual {v0, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->inputStreamFromPath$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/io/InputStream;

    .line 133
    .line 134
    .line 135
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 136
    :goto_2
    if-eqz v0, :cond_6

    .line 137
    .line 138
    :try_start_1
    invoke-virtual {p0, v0, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->pipeStreamToFileStream$com_dsh_mobile_react_native_blob_util_release(Ljava/io/InputStream;Ljava/io/FileOutputStream;)V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 139
    .line 140
    .line 141
    return-void

    .line 142
    :catch_0
    move-exception p0

    .line 143
    new-instance p2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;

    .line 144
    .line 145
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object p0

    .line 149
    const-string v0, "Could not read \'"

    .line 150
    .line 151
    const-string v1, "\': "

    .line 152
    .line 153
    invoke-static {v0, p1, v1, p0}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object p0

    .line 157
    const-string p1, "EUNSPECIFIED"

    .line 158
    .line 159
    invoke-direct {p2, p1, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    throw p2

    .line 163
    :cond_6
    new-instance p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;

    .line 164
    .line 165
    const-string p2, "No such file \'"

    .line 166
    .line 167
    const-string v0, "\'"

    .line 168
    .line 169
    invoke-static {p2, p1, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object p1

    .line 173
    const-string p2, "ENOENT"

    .line 174
    .line 175
    invoke-direct {p0, p2, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 176
    .line 177
    .line 178
    throw p0

    .line 179
    :catch_1
    move-exception p0

    .line 180
    sget-object p2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 181
    .line 182
    invoke-virtual {p2, p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->sourceError(Ljava/lang/Throwable;Ljava/lang/String;)Li12;

    .line 183
    .line 184
    .line 185
    move-result-object p0

    .line 186
    iget-object p1, p0, Li12;->W:Ljava/lang/Object;

    .line 187
    .line 188
    check-cast p1, Ljava/lang/String;

    .line 189
    .line 190
    iget-object p0, p0, Li12;->X:Ljava/lang/Object;

    .line 191
    .line 192
    check-cast p0, Ljava/lang/String;

    .line 193
    .line 194
    new-instance p2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;

    .line 195
    .line 196
    invoke-direct {p2, p1, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 197
    .line 198
    .line 199
    throw p2
.end method

.method private final writeForm(Ljava/io/FileOutputStream;Ljava/lang/String;)V
    .locals 10

    .line 1
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->formFields()Ljava/util/ArrayList;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    const-string v2, "--"

    .line 17
    .line 18
    if-eqz v1, :cond_4

    .line 19
    .line 20
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    check-cast v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;

    .line 28
    .line 29
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->getData()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->getName()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    if-eqz v4, :cond_0

    .line 38
    .line 39
    if-eqz v3, :cond_0

    .line 40
    .line 41
    const-string v5, "\r\n"

    .line 42
    .line 43
    invoke-static {v2, p2, v5}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->getFilename()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v6

    .line 51
    const-string v7, "\"\r\n"

    .line 52
    .line 53
    const-string v8, "Content-Disposition: form-data; name=\""

    .line 54
    .line 55
    if-eqz v6, :cond_1

    .line 56
    .line 57
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->getFilename()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v6

    .line 61
    const-string v9, "\"; filename=\""

    .line 62
    .line 63
    invoke-static {v8, v4, v9, v6, v7}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v6

    .line 67
    goto :goto_1

    .line 68
    :cond_1
    invoke-static {v8, v4, v7}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v6

    .line 72
    :goto_1
    invoke-virtual {v2, v6}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->getMime()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object v6

    .line 80
    const-string v7, "Content-Type: "

    .line 81
    .line 82
    const-string v8, "\r\n\r\n"

    .line 83
    .line 84
    invoke-static {v2, v7, v6, v8}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v2

    .line 88
    sget-object v6, Lr00;->a:Ljava/nio/charset/Charset;

    .line 89
    .line 90
    invoke-virtual {v2, v6}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 95
    .line 96
    .line 97
    invoke-virtual {p1, v2}, Ljava/io/FileOutputStream;->write([B)V

    .line 98
    .line 99
    .line 100
    invoke-virtual {v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$FormField;->getKind()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    const-string v2, "file"

    .line 105
    .line 106
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 107
    .line 108
    .line 109
    move-result v2

    .line 110
    if-eqz v2, :cond_2

    .line 111
    .line 112
    invoke-direct {p0, v3, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->writeFileContent(Ljava/lang/String;Ljava/io/FileOutputStream;)V

    .line 113
    .line 114
    .line 115
    goto :goto_2

    .line 116
    :cond_2
    const-string v2, "base64"

    .line 117
    .line 118
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 119
    .line 120
    .line 121
    move-result v1

    .line 122
    if-eqz v1, :cond_3

    .line 123
    .line 124
    const/4 v1, 0x0

    .line 125
    :try_start_0
    invoke-static {v3, v1}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 126
    .line 127
    .line 128
    move-result-object v1

    .line 129
    invoke-virtual {p1, v1}, Ljava/io/FileOutputStream;->write([B)V
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 130
    .line 131
    .line 132
    goto :goto_2

    .line 133
    :catch_0
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 134
    .line 135
    new-instance v2, Ljava/lang/StringBuilder;

    .line 136
    .line 137
    const-string v3, "Failed to create form data from base64 for field `"

    .line 138
    .line 139
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 140
    .line 141
    .line 142
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 143
    .line 144
    .line 145
    const-string v3, "`, the content is not valid base64 and will be empty."

    .line 146
    .line 147
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 148
    .line 149
    .line 150
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 151
    .line 152
    .line 153
    move-result-object v2

    .line 154
    invoke-virtual {v1, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    goto :goto_2

    .line 158
    :cond_3
    invoke-virtual {v3, v6}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 159
    .line 160
    .line 161
    move-result-object v1

    .line 162
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 163
    .line 164
    .line 165
    invoke-virtual {p1, v1}, Ljava/io/FileOutputStream;->write([B)V

    .line 166
    .line 167
    .line 168
    :goto_2
    sget-object v1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 169
    .line 170
    invoke-virtual {v5, v1}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 171
    .line 172
    .line 173
    move-result-object v1

    .line 174
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 175
    .line 176
    .line 177
    invoke-virtual {p1, v1}, Ljava/io/FileOutputStream;->write([B)V

    .line 178
    .line 179
    .line 180
    goto/16 :goto_0

    .line 181
    .line 182
    :cond_4
    const-string p0, "--\r\n"

    .line 183
    .line 184
    invoke-static {v2, p2, p0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object p0

    .line 188
    sget-object p2, Lr00;->a:Ljava/nio/charset/Charset;

    .line 189
    .line 190
    invoke-virtual {p0, p2}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 195
    .line 196
    .line 197
    invoke-virtual {p1, p0}, Ljava/io/FileOutputStream;->write([B)V

    .line 198
    .line 199
    .line 200
    invoke-virtual {p1}, Ljava/io/OutputStream;->flush()V

    .line 201
    .line 202
    .line 203
    return-void
.end method


# virtual methods
.method public final chunkedEncoding(Z)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->chunkedEncoding:Z

    .line 2
    .line 3
    return-object p0
.end method

.method public final clearRequestBody()Z
    .locals 1

    .line 1
    :try_start_0
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->bodyCache:Ljava/io/File;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/io/File;->exists()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/io/File;->delete()Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    .line 13
    .line 14
    :cond_0
    const/4 p0, 0x1

    .line 15
    return p0

    .line 16
    :catch_0
    move-exception p0

    .line 17
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {v0, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return p0
.end method

.method public contentLength()J
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->chunkedEncoding:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const-wide/16 v0, -0x1

    .line 6
    .line 7
    return-wide v0

    .line 8
    :cond_0
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->contentLength:J

    .line 9
    .line 10
    return-wide v0
.end method

.method public contentType()Lhq1;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->mime:Lhq1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBuildError()Li12;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Li12;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->buildError:Li12;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getInputStreamForRequestBody()Ljava/io/InputStream;
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->form:Lcom/facebook/react/bridge/ReadableArray;

    .line 3
    .line 4
    if-eqz v1, :cond_0

    .line 5
    .line 6
    new-instance v1, Ljava/io/FileInputStream;

    .line 7
    .line 8
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->bodyCache:Ljava/io/File;

    .line 9
    .line 10
    invoke-direct {v1, p0}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    .line 11
    .line 12
    .line 13
    return-object v1

    .line 14
    :cond_0
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 15
    .line 16
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    sget-object v2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    aget v2, v2, v3

    .line 26
    .line 27
    const/4 v3, 0x1

    .line 28
    if-eq v2, v3, :cond_4

    .line 29
    .line 30
    const/4 v3, 0x2

    .line 31
    if-eq v2, v3, :cond_3

    .line 32
    .line 33
    const/4 p0, 0x3

    .line 34
    if-eq v2, p0, :cond_2

    .line 35
    .line 36
    const/4 p0, 0x4

    .line 37
    if-eq v2, p0, :cond_1

    .line 38
    .line 39
    const/4 p0, 0x5

    .line 40
    if-eq v2, p0, :cond_1

    .line 41
    .line 42
    invoke-static {v1}, Loy3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    throw v0

    .line 46
    :cond_1
    return-object v0

    .line 47
    :cond_2
    sget-object p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 48
    .line 49
    const-string v1, "ReactNativeBlobUtil could not create input stream for request type others"

    .line 50
    .line 51
    invoke-virtual {p0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    return-object v0

    .line 55
    :cond_3
    new-instance v1, Ljava/io/ByteArrayInputStream;

    .line 56
    .line 57
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->rawBody:Ljava/lang/String;

    .line 58
    .line 59
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    sget-object v2, Lr00;->a:Ljava/nio/charset/Charset;

    .line 63
    .line 64
    invoke-virtual {p0, v2}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 69
    .line 70
    .line 71
    invoke-direct {v1, p0}, Ljava/io/ByteArrayInputStream;-><init>([B)V

    .line 72
    .line 73
    .line 74
    return-object v1

    .line 75
    :cond_4
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->getRequestStream()Ljava/io/InputStream;

    .line 76
    .line 77
    .line 78
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 79
    return-object p0

    .line 80
    :catch_0
    move-exception p0

    .line 81
    invoke-virtual {p0}, Ljava/lang/Throwable;->printStackTrace()V

    .line 82
    .line 83
    .line 84
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 85
    .line 86
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    new-instance v2, Ljava/lang/StringBuilder;

    .line 91
    .line 92
    const-string v3, "ReactNativeBlobUtil failed to create input stream for request:"

    .line 93
    .line 94
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    invoke-virtual {v1, p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    return-object v0
.end method

.method public final pipeStreamToFileStream$com_dsh_mobile_react_native_blob_util_release(Ljava/io/InputStream;Ljava/io/FileOutputStream;)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/16 p0, 0x2800

    .line 8
    .line 9
    :try_start_0
    new-array p0, p0, [B

    .line 10
    .line 11
    :goto_0
    invoke-virtual {p1, p0}, Ljava/io/InputStream;->read([B)I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-lez v0, :cond_0

    .line 16
    .line 17
    const/4 v1, 0x0

    .line 18
    invoke-virtual {p2, p0, v1, v0}, Ljava/io/FileOutputStream;->write([BII)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    invoke-interface {p1}, Ljava/io/Closeable;->close()V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    :try_start_1
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 28
    :catchall_1
    move-exception p2

    .line 29
    invoke-static {p1, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 30
    .line 31
    .line 32
    throw p2
.end method

.method public final pipeStreamToSink$com_dsh_mobile_react_native_blob_util_release(Ljava/io/InputStream;Lsl;)V
    .locals 6

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/16 v0, 0x2800

    .line 8
    .line 9
    :try_start_0
    new-array v1, v0, [B

    .line 10
    .line 11
    const-wide/16 v2, 0x0

    .line 12
    .line 13
    :goto_0
    const/4 v4, 0x0

    .line 14
    invoke-virtual {p1, v1, v4, v0}, Ljava/io/InputStream;->read([BII)I

    .line 15
    .line 16
    .line 17
    move-result v5

    .line 18
    if-lez v5, :cond_0

    .line 19
    .line 20
    invoke-interface {p2, v1, v4, v5}, Lsl;->write([BII)Lsl;

    .line 21
    .line 22
    .line 23
    int-to-long v4, v5

    .line 24
    add-long/2addr v2, v4

    .line 25
    invoke-direct {p0, v2, v3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->emitUploadProgress(J)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    invoke-interface {p1}, Ljava/io/Closeable;->close()V

    .line 30
    .line 31
    .line 32
    return-void

    .line 33
    :catchall_0
    move-exception p0

    .line 34
    :try_start_1
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 35
    :catchall_1
    move-exception p2

    .line 36
    invoke-static {p1, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 37
    .line 38
    .line 39
    throw p2
.end method

.method public final setBody(Lcom/facebook/react/bridge/ReadableArray;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;
    .locals 3

    .line 134
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->form:Lcom/facebook/react/bridge/ReadableArray;

    .line 135
    :try_start_0
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->createMultipartBodyCache()Ljava/io/File;

    move-result-object p1

    .line 136
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->bodyCache:Ljava/io/File;

    .line 137
    invoke-virtual {p1}, Ljava/io/File;->length()J

    move-result-wide v0

    iput-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->contentLength:J
    :try_end_0
    .catch Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p0

    :catch_0
    move-exception p1

    .line 138
    invoke-virtual {p1}, Ljava/lang/Throwable;->printStackTrace()V

    .line 139
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    invoke-virtual {p1}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    move-result-object p1

    new-instance v1, Ljava/lang/StringBuilder;

    const-string v2, "ReactNativeBlobUtil failed to create request multipart body :"

    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-virtual {v0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    goto :goto_0

    :catch_1
    move-exception p1

    .line 140
    invoke-virtual {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$UnreadableSource;->getCode()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    move-result-object p1

    if-nez p1, :cond_0

    const-string p1, ""

    .line 141
    :cond_0
    new-instance v1, Li12;

    invoke-direct {v1, v0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 142
    iput-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->buildError:Li12;

    :goto_0
    return-object p0
.end method

.method public final setBody(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;
    .locals 3

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->rawBody:Ljava/lang/String;

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    const-string p1, ""

    .line 6
    .line 7
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->rawBody:Ljava/lang/String;

    .line 8
    .line 9
    sget-object p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;->AsIs:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 10
    .line 11
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 12
    .line 13
    :cond_0
    :try_start_0
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 19
    .line 20
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    aget v0, v0, v1

    .line 25
    .line 26
    const/4 v1, 0x1

    .line 27
    if-eq v0, v1, :cond_3

    .line 28
    .line 29
    const/4 v1, 0x2

    .line 30
    if-eq v0, v1, :cond_2

    .line 31
    .line 32
    const/4 v1, 0x3

    .line 33
    if-eq v0, v1, :cond_1

    .line 34
    .line 35
    const/4 v1, 0x4

    .line 36
    if-eq v0, v1, :cond_1

    .line 37
    .line 38
    const/4 v1, 0x5

    .line 39
    if-eq v0, v1, :cond_1

    .line 40
    .line 41
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    const/4 p1, 0x0

    .line 45
    throw p1

    .line 46
    :cond_1
    return-object p0

    .line 47
    :cond_2
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->rawBody:Ljava/lang/String;

    .line 48
    .line 49
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    sget-object v0, Lr00;->a:Ljava/nio/charset/Charset;

    .line 53
    .line 54
    invoke-virtual {p1, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    array-length p1, p1

    .line 62
    int-to-long v0, p1

    .line 63
    iput-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->contentLength:J
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 64
    .line 65
    return-object p0

    .line 66
    :cond_3
    :try_start_1
    invoke-direct {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->getRequestStream()Ljava/io/InputStream;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 71
    .line 72
    .line 73
    invoke-virtual {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->sourceLength$com_dsh_mobile_react_native_blob_util_release(Ljava/io/InputStream;)J

    .line 74
    .line 75
    .line 76
    move-result-wide v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 77
    :try_start_2
    iput-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->contentLength:J

    .line 78
    .line 79
    return-object p0

    .line 80
    :catch_0
    move-exception p1

    .line 81
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;

    .line 82
    .line 83
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->rawBody:Ljava/lang/String;

    .line 84
    .line 85
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    const-string v2, "ReactNativeBlobUtil-file://"

    .line 89
    .line 90
    invoke-static {v1, v2}, Lrq2;->E(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v1

    .line 94
    invoke-virtual {v0, p1, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody$Companion;->sourceError(Ljava/lang/Throwable;Ljava/lang/String;)Li12;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    iput-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->buildError:Li12;

    .line 99
    .line 100
    throw p1
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 101
    :catch_1
    move-exception p1

    .line 102
    invoke-virtual {p1}, Ljava/lang/Throwable;->printStackTrace()V

    .line 103
    .line 104
    .line 105
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 106
    .line 107
    invoke-virtual {p1}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object p1

    .line 111
    new-instance v1, Ljava/lang/StringBuilder;

    .line 112
    .line 113
    const-string v2, "ReactNativeBlobUtil failed to create single content request body :"

    .line 114
    .line 115
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    const-string p1, "\r\n"

    .line 122
    .line 123
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 124
    .line 125
    .line 126
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object p1

    .line 130
    invoke-virtual {v0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->emitWarningEvent(Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    return-object p0
.end method

.method public final setBodyType(Ljava/lang/String;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->bodyType:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setMIME(Lhq1;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->mime:Lhq1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setRequestType(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->requestType:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq$RequestType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final sourceLength$com_dsh_mobile_react_native_blob_util_release(Ljava/io/InputStream;)J
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    instance-of p0, p1, Ljava/io/FileInputStream;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    move-object p0, p1

    .line 10
    check-cast p0, Ljava/io/FileInputStream;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object p0, v0

    .line 14
    :goto_0
    if-eqz p0, :cond_2

    .line 15
    .line 16
    :try_start_1
    invoke-virtual {p0}, Ljava/io/FileInputStream;->getChannel()Ljava/nio/channels/FileChannel;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {v1}, Ljava/nio/channels/FileChannel;->size()J

    .line 21
    .line 22
    .line 23
    move-result-wide v1

    .line 24
    invoke-virtual {p0}, Ljava/io/FileInputStream;->getChannel()Ljava/nio/channels/FileChannel;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0}, Ljava/nio/channels/FileChannel;->position()J

    .line 29
    .line 30
    .line 31
    move-result-wide v3

    .line 32
    sub-long/2addr v1, v3

    .line 33
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 34
    .line 35
    .line 36
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 37
    goto :goto_1

    .line 38
    :catchall_0
    move-exception p0

    .line 39
    :try_start_2
    new-instance v1, Lye2;

    .line 40
    .line 41
    invoke-direct {v1, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 42
    .line 43
    .line 44
    move-object p0, v1

    .line 45
    :goto_1
    nop

    .line 46
    instance-of v1, p0, Lye2;

    .line 47
    .line 48
    if-nez v1, :cond_1

    .line 49
    .line 50
    move-object v0, p0

    .line 51
    :cond_1
    check-cast v0, Ljava/lang/Long;

    .line 52
    .line 53
    :cond_2
    if-eqz v0, :cond_3

    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 56
    .line 57
    .line 58
    move-result-wide v1

    .line 59
    const-wide/16 v3, 0x0

    .line 60
    .line 61
    cmp-long p0, v1, v3

    .line 62
    .line 63
    if-lez p0, :cond_3

    .line 64
    .line 65
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 66
    .line 67
    .line 68
    move-result-wide v0

    .line 69
    goto :goto_2

    .line 70
    :cond_3
    invoke-virtual {p1}, Ljava/io/InputStream;->available()I

    .line 71
    .line 72
    .line 73
    move-result p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 74
    int-to-long v0, p0

    .line 75
    :goto_2
    invoke-interface {p1}, Ljava/io/Closeable;->close()V

    .line 76
    .line 77
    .line 78
    return-wide v0

    .line 79
    :catchall_1
    move-exception p0

    .line 80
    :try_start_3
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 81
    :catchall_2
    move-exception v0

    .line 82
    invoke-static {p1, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 83
    .line 84
    .line 85
    throw v0
.end method

.method public writeTo(Lsl;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    invoke-virtual {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->getInputStreamForRequestBody()Ljava/io/InputStream;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {p0, v0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBody;->pipeStreamToSink$com_dsh_mobile_react_native_blob_util_release(Ljava/io/InputStream;Lsl;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :catch_0
    move-exception p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Throwable;->printStackTrace()V

    .line 14
    .line 15
    .line 16
    instance-of p1, p0, Ljava/io/IOException;

    .line 17
    .line 18
    if-eqz p1, :cond_0

    .line 19
    .line 20
    move-object p1, p0

    .line 21
    check-cast p1, Ljava/io/IOException;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const/4 p1, 0x0

    .line 25
    :goto_0
    if-nez p1, :cond_2

    .line 26
    .line 27
    new-instance p1, Ljava/io/IOException;

    .line 28
    .line 29
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    if-nez v0, :cond_1

    .line 34
    .line 35
    const-string v0, "ReactNativeBlobUtil could not read the request body"

    .line 36
    .line 37
    :cond_1
    invoke-direct {p1, v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 38
    .line 39
    .line 40
    :cond_2
    throw p1
.end method

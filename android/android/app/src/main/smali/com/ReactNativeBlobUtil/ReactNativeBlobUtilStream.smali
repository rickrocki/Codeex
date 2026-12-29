.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;,
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$OpenStreamException;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;

.field private static final fileStreams:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field private final emitter:Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

.field private encoding:Ljava/lang/String;

.field private writeStreamInstance:Ljava/io/OutputStream;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;

    .line 8
    .line 9
    new-instance v0, Ljava/util/HashMap;

    .line 10
    .line 11
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->fileStreams:Ljava/util/HashMap;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 8
    .line 9
    invoke-virtual {p1, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    check-cast p1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 17
    .line 18
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitter:Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 19
    .line 20
    const-string p1, "base64"

    .line 21
    .line 22
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->encoding:Ljava/lang/String;

    .line 23
    .line 24
    return-void
.end method

.method public static final synthetic access$getEncoding$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->encoding:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getFileStreams$cp()Ljava/util/HashMap;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->fileStreams:Ljava/util/HashMap;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getWriteStreamInstance$p(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;)Ljava/io/OutputStream;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->writeStreamInstance:Ljava/io/OutputStream;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final closeStream(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;->closeStream(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/WritableArray;)V
    .locals 2

    .line 33
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    move-result-object v0

    .line 34
    const-string v1, "event"

    invoke-interface {v0, v1, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 35
    const-string p2, "detail"

    invoke-interface {v0, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 36
    const-string p2, "streamId"

    invoke-interface {v0, p2, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 37
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitter:Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    const-string p1, "ReactNativeBlobUtilFilesystem"

    invoke-interface {p0, p1, v0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method private final emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    .line 38
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    move-result-object v0

    .line 39
    const-string v1, "event"

    invoke-interface {v0, v1, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 40
    const-string p2, "detail"

    invoke-interface {v0, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 41
    const-string p2, "streamId"

    invoke-interface {v0, p2, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 42
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitter:Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    const-string p1, "ReactNativeBlobUtilFilesystem"

    invoke-interface {p0, p1, v0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    return-void
.end method

.method private final emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "event"

    .line 6
    .line 7
    invoke-interface {v0, v1, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    const-string p2, "code"

    .line 11
    .line 12
    invoke-interface {v0, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    const-string p2, "detail"

    .line 16
    .line 17
    invoke-interface {v0, p2, p4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    const-string p2, "streamId"

    .line 21
    .line 22
    invoke-interface {v0, p2, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitter:Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 26
    .line 27
    const-string p1, "ReactNativeBlobUtilFilesystem"

    .line 28
    .line 29
    invoke-interface {p0, p1, v0}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public static final writeArrayChunk(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;->writeArrayChunk(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static final writeChunk(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;->writeChunk(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static final writeChunkTo$com_dsh_mobile_react_native_blob_util_release(Ljava/io/OutputStream;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 6

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;

    .line 2
    .line 3
    move-object v1, p0

    .line 4
    move-object v2, p1

    .line 5
    move-object v3, p2

    .line 6
    move-object v4, p3

    .line 7
    move-object v5, p4

    .line 8
    invoke-virtual/range {v0 .. v5}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;->writeChunkTo$com_dsh_mobile_react_native_blob_util_release(Ljava/io/OutputStream;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final readStream(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 16

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p2

    .line 4
    .line 5
    move/from16 v0, p4

    .line 6
    .line 7
    move-object/from16 v3, p5

    .line 8
    .line 9
    const-string v4, "bundle-assets://"

    .line 10
    .line 11
    const-string v5, "\'"

    .line 12
    .line 13
    const-string v6, "base64"

    .line 14
    .line 15
    const-string v7, "error"

    .line 16
    .line 17
    const-string v8, "Unrecognized encoding `"

    .line 18
    .line 19
    sget-object v9, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 20
    .line 21
    move-object/from16 v10, p1

    .line 22
    .line 23
    invoke-virtual {v9, v10}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->normalizePath(Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v9

    .line 27
    if-eqz v9, :cond_0

    .line 28
    .line 29
    move-object v10, v9

    .line 30
    :cond_0
    :try_start_0
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v2, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 34
    .line 35
    .line 36
    move-result v11
    :try_end_0
    .catch Ljava/io/FileNotFoundException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/SecurityException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 37
    if-eqz v11, :cond_1

    .line 38
    .line 39
    const/16 v11, 0xfff

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_1
    const/16 v11, 0x1000

    .line 43
    .line 44
    :goto_0
    if-lez p3, :cond_2

    .line 45
    .line 46
    move/from16 v11, p3

    .line 47
    .line 48
    :cond_2
    const-string v12, ""

    .line 49
    .line 50
    const/4 v13, 0x0

    .line 51
    if-eqz v9, :cond_5

    .line 52
    .line 53
    :try_start_1
    invoke-static {v9, v4, v13}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 54
    .line 55
    .line 56
    move-result v14

    .line 57
    if-eqz v14, :cond_3

    .line 58
    .line 59
    sget-object v14, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 60
    .line 61
    invoke-virtual {v14}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 62
    .line 63
    .line 64
    move-result-object v14

    .line 65
    invoke-virtual {v14}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 66
    .line 67
    .line 68
    move-result-object v14

    .line 69
    invoke-static {v9, v4, v12}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    invoke-virtual {v14, v4}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    .line 74
    .line 75
    .line 76
    move-result-object v4

    .line 77
    goto :goto_1

    .line 78
    :cond_3
    sget-object v4, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;

    .line 79
    .line 80
    invoke-virtual {v4, v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->isResource(Ljava/lang/String;)Z

    .line 81
    .line 82
    .line 83
    move-result v14

    .line 84
    if-eqz v14, :cond_4

    .line 85
    .line 86
    invoke-virtual {v4, v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilFS$Companion;->inputStreamFromPath$com_dsh_mobile_react_native_blob_util_release(Ljava/lang/String;)Ljava/io/InputStream;

    .line 87
    .line 88
    .line 89
    move-result-object v4

    .line 90
    goto :goto_1

    .line 91
    :cond_4
    new-instance v4, Ljava/io/FileInputStream;

    .line 92
    .line 93
    new-instance v14, Ljava/io/File;

    .line 94
    .line 95
    invoke-direct {v14, v9}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    invoke-direct {v4, v14}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    .line 99
    .line 100
    .line 101
    goto :goto_1

    .line 102
    :cond_5
    sget-object v4, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 103
    .line 104
    invoke-virtual {v4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 105
    .line 106
    .line 107
    move-result-object v4

    .line 108
    invoke-virtual {v4}, Landroid/content/Context;->getContentResolver()Landroid/content/ContentResolver;

    .line 109
    .line 110
    .line 111
    move-result-object v4

    .line 112
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    invoke-static {v10}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 116
    .line 117
    .line 118
    move-result-object v9

    .line 119
    invoke-virtual {v4, v9}, Landroid/content/ContentResolver;->openInputStream(Landroid/net/Uri;)Ljava/io/InputStream;

    .line 120
    .line 121
    .line 122
    move-result-object v4

    .line 123
    :goto_1
    const-string v9, "utf8"

    .line 124
    .line 125
    invoke-virtual {v2, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 126
    .line 127
    .line 128
    move-result v9
    :try_end_1
    .catch Ljava/io/FileNotFoundException; {:try_start_1 .. :try_end_1} :catch_2
    .catch Ljava/lang/SecurityException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 129
    const/4 v14, -0x1

    .line 130
    const-string v15, "data"

    .line 131
    .line 132
    if-eqz v9, :cond_8

    .line 133
    .line 134
    :try_start_2
    new-instance v6, Ljava/io/InputStreamReader;

    .line 135
    .line 136
    const-string v8, "UTF-8"

    .line 137
    .line 138
    invoke-static {v8}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 139
    .line 140
    .line 141
    move-result-object v8

    .line 142
    invoke-direct {v6, v4, v8}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    .line 143
    .line 144
    .line 145
    new-instance v8, Ljava/io/BufferedReader;

    .line 146
    .line 147
    invoke-direct {v8, v6, v11}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V

    .line 148
    .line 149
    .line 150
    new-array v9, v11, [C

    .line 151
    .line 152
    move-object/from16 p1, v6

    .line 153
    .line 154
    :goto_2
    invoke-virtual {v8, v9, v13, v11}, Ljava/io/BufferedReader;->read([CII)I

    .line 155
    .line 156
    .line 157
    move-result v6

    .line 158
    if-eq v6, v14, :cond_7

    .line 159
    .line 160
    new-instance v14, Ljava/lang/String;

    .line 161
    .line 162
    invoke-direct {v14, v9, v13, v6}, Ljava/lang/String;-><init>([CII)V

    .line 163
    .line 164
    .line 165
    invoke-direct {v1, v3, v15, v14}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    if-lez v0, :cond_6

    .line 169
    .line 170
    int-to-long v13, v0

    .line 171
    invoke-static {v13, v14}, Landroid/os/SystemClock;->sleep(J)V

    .line 172
    .line 173
    .line 174
    const/4 v13, 0x0

    .line 175
    :cond_6
    const/4 v14, -0x1

    .line 176
    goto :goto_2

    .line 177
    :cond_7
    invoke-virtual {v8}, Ljava/io/BufferedReader;->close()V

    .line 178
    .line 179
    .line 180
    invoke-virtual/range {p1 .. p1}, Ljava/io/InputStreamReader;->close()V

    .line 181
    .line 182
    .line 183
    goto :goto_7

    .line 184
    :cond_8
    const-string v9, "ascii"

    .line 185
    .line 186
    invoke-virtual {v2, v9}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 187
    .line 188
    .line 189
    move-result v9

    .line 190
    if-eqz v9, :cond_b

    .line 191
    .line 192
    new-array v6, v11, [B

    .line 193
    .line 194
    :cond_9
    :goto_3
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 195
    .line 196
    .line 197
    invoke-virtual {v4, v6}, Ljava/io/InputStream;->read([B)I

    .line 198
    .line 199
    .line 200
    move-result v8

    .line 201
    const/4 v9, -0x1

    .line 202
    if-eq v8, v9, :cond_e

    .line 203
    .line 204
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 205
    .line 206
    .line 207
    move-result-object v9

    .line 208
    const/4 v11, 0x0

    .line 209
    :goto_4
    if-ge v11, v8, :cond_a

    .line 210
    .line 211
    aget-byte v13, v6, v11

    .line 212
    .line 213
    invoke-interface {v9, v13}, Lcom/facebook/react/bridge/WritableArray;->pushInt(I)V

    .line 214
    .line 215
    .line 216
    add-int/lit8 v11, v11, 0x1

    .line 217
    .line 218
    goto :goto_4

    .line 219
    :cond_a
    invoke-direct {v1, v3, v15, v9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/WritableArray;)V

    .line 220
    .line 221
    .line 222
    if-lez v0, :cond_9

    .line 223
    .line 224
    int-to-long v8, v0

    .line 225
    invoke-static {v8, v9}, Landroid/os/SystemClock;->sleep(J)V

    .line 226
    .line 227
    .line 228
    goto :goto_3

    .line 229
    :cond_b
    invoke-virtual {v2, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 230
    .line 231
    .line 232
    move-result v6

    .line 233
    if-eqz v6, :cond_f

    .line 234
    .line 235
    new-array v6, v11, [B

    .line 236
    .line 237
    :cond_c
    :goto_5
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 238
    .line 239
    .line 240
    invoke-virtual {v4, v6}, Ljava/io/InputStream;->read([B)I

    .line 241
    .line 242
    .line 243
    move-result v8

    .line 244
    const/4 v9, -0x1

    .line 245
    if-eq v8, v9, :cond_e

    .line 246
    .line 247
    const/4 v13, 0x2

    .line 248
    if-ge v8, v11, :cond_d

    .line 249
    .line 250
    new-array v14, v8, [B

    .line 251
    .line 252
    const/4 v9, 0x0

    .line 253
    invoke-static {v6, v9, v14, v9, v8}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 254
    .line 255
    .line 256
    invoke-static {v14, v13}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 257
    .line 258
    .line 259
    move-result-object v8

    .line 260
    invoke-direct {v1, v3, v15, v8}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 261
    .line 262
    .line 263
    goto :goto_6

    .line 264
    :cond_d
    invoke-static {v6, v13}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 265
    .line 266
    .line 267
    move-result-object v8

    .line 268
    invoke-direct {v1, v3, v15, v8}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 269
    .line 270
    .line 271
    :goto_6
    if-lez v0, :cond_c

    .line 272
    .line 273
    int-to-long v13, v0

    .line 274
    invoke-static {v13, v14}, Landroid/os/SystemClock;->sleep(J)V

    .line 275
    .line 276
    .line 277
    goto :goto_5

    .line 278
    :cond_e
    :goto_7
    const-string v0, "end"

    .line 279
    .line 280
    invoke-direct {v1, v3, v0, v12}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 281
    .line 282
    .line 283
    goto :goto_8

    .line 284
    :cond_f
    const-string v0, "EINVAL"

    .line 285
    .line 286
    new-instance v6, Ljava/lang/StringBuilder;

    .line 287
    .line 288
    invoke-direct {v6, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 289
    .line 290
    .line 291
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 292
    .line 293
    .line 294
    const-string v8, "`, should be one of `base64`, `utf8`, `ascii`"

    .line 295
    .line 296
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 297
    .line 298
    .line 299
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 300
    .line 301
    .line 302
    move-result-object v6

    .line 303
    invoke-direct {v1, v3, v7, v0, v6}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 304
    .line 305
    .line 306
    :goto_8
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 307
    .line 308
    .line 309
    invoke-virtual {v4}, Ljava/io/InputStream;->close()V
    :try_end_2
    .catch Ljava/io/FileNotFoundException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/SecurityException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 310
    .line 311
    .line 312
    return-void

    .line 313
    :catch_0
    move-exception v0

    .line 314
    const-string v4, "Failed to convert data to "

    .line 315
    .line 316
    const-string v5, " encoded string. This might be because this encoding cannot be used for this data."

    .line 317
    .line 318
    invoke-static {v4, v2, v5}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 319
    .line 320
    .line 321
    move-result-object v2

    .line 322
    const-string v4, "EUNSPECIFIED"

    .line 323
    .line 324
    invoke-direct {v1, v3, v7, v4, v2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 325
    .line 326
    .line 327
    invoke-virtual {v0}, Ljava/lang/Throwable;->printStackTrace()V

    .line 328
    .line 329
    .line 330
    goto :goto_9

    .line 331
    :catch_1
    const-string v0, "Not allowed to read \'"

    .line 332
    .line 333
    invoke-static {v0, v10, v5}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 334
    .line 335
    .line 336
    move-result-object v0

    .line 337
    const-string v2, "EACCES"

    .line 338
    .line 339
    invoke-direct {v1, v3, v7, v2, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 340
    .line 341
    .line 342
    goto :goto_9

    .line 343
    :catch_2
    const-string v0, "No such file \'"

    .line 344
    .line 345
    invoke-static {v0, v10, v5}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 346
    .line 347
    .line 348
    move-result-object v0

    .line 349
    const-string v2, "ENOENT"

    .line 350
    .line 351
    invoke-direct {v1, v3, v7, v2, v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->emitStreamEvent(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 352
    .line 353
    .line 354
    :goto_9
    return-void
.end method

.method public final writeStream(Ljava/lang/String;Ljava/lang/String;ZLcom/facebook/react/bridge/Promise;)V
    .locals 3

    .line 1
    const-string v0, "bundle-assets://"

    .line 2
    .line 3
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;

    .line 7
    .line 8
    invoke-virtual {v1, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->normalizePath(Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    move-object p1, v1

    .line 15
    :cond_0
    if-eqz v1, :cond_2

    .line 16
    .line 17
    const/4 v2, 0x0

    .line 18
    :try_start_0
    invoke-static {v1, v0, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    if-eqz v2, :cond_1

    .line 23
    .line 24
    sget-object p3, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 25
    .line 26
    invoke-virtual {p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 27
    .line 28
    .line 29
    move-result-object p3

    .line 30
    invoke-virtual {p3}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 31
    .line 32
    .line 33
    move-result-object p3

    .line 34
    const-string v2, ""

    .line 35
    .line 36
    invoke-static {v1, v0, v2}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    invoke-virtual {p3, v0}, Landroid/content/res/AssetManager;->openFd(Ljava/lang/String;)Landroid/content/res/AssetFileDescriptor;

    .line 41
    .line 42
    .line 43
    move-result-object p3

    .line 44
    invoke-virtual {p3}, Landroid/content/res/AssetFileDescriptor;->createOutputStream()Ljava/io/FileOutputStream;

    .line 45
    .line 46
    .line 47
    move-result-object p3

    .line 48
    goto :goto_1

    .line 49
    :cond_1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;

    .line 50
    .line 51
    invoke-static {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;->access$prepareOutputFile(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$Companion;Ljava/lang/String;)Ljava/io/File;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    new-instance v1, Ljava/io/FileOutputStream;

    .line 56
    .line 57
    invoke-direct {v1, v0, p3}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;Z)V

    .line 58
    .line 59
    .line 60
    move-object p3, v1

    .line 61
    goto :goto_1

    .line 62
    :cond_2
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;

    .line 63
    .line 64
    invoke-virtual {v0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilImpl$Companion;->getRCTContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    invoke-virtual {v0}, Landroid/content/Context;->getContentResolver()Landroid/content/ContentResolver;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    invoke-static {p1}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 76
    .line 77
    .line 78
    move-result-object v1

    .line 79
    if-eqz p3, :cond_3

    .line 80
    .line 81
    const-string p3, "wa"

    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_3
    const-string p3, "wt"

    .line 85
    .line 86
    :goto_0
    invoke-virtual {v0, v1, p3}, Landroid/content/ContentResolver;->openOutputStream(Landroid/net/Uri;Ljava/lang/String;)Ljava/io/OutputStream;

    .line 87
    .line 88
    .line 89
    move-result-object p3

    .line 90
    :goto_1
    iput-object p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->encoding:Ljava/lang/String;

    .line 91
    .line 92
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 93
    .line 94
    .line 95
    move-result-object p2

    .line 96
    invoke-virtual {p2}, Ljava/util/UUID;->toString()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object p2

    .line 100
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->fileStreams:Ljava/util/HashMap;

    .line 104
    .line 105
    invoke-interface {v0, p2, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    iput-object p3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream;->writeStreamInstance:Ljava/io/OutputStream;

    .line 109
    .line 110
    invoke-interface {p4, p2}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 111
    .line 112
    .line 113
    return-void

    .line 114
    :catch_0
    move-exception p0

    .line 115
    instance-of p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$OpenStreamException;

    .line 116
    .line 117
    if-eqz p2, :cond_4

    .line 118
    .line 119
    move-object p2, p0

    .line 120
    check-cast p2, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$OpenStreamException;

    .line 121
    .line 122
    goto :goto_2

    .line 123
    :cond_4
    const/4 p2, 0x0

    .line 124
    :goto_2
    if-eqz p2, :cond_5

    .line 125
    .line 126
    invoke-virtual {p2}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilStream$OpenStreamException;->getCode()Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object p2

    .line 130
    if-nez p2, :cond_6

    .line 131
    .line 132
    :cond_5
    const-string p2, "EUNSPECIFIED"

    .line 133
    .line 134
    :cond_6
    invoke-virtual {p0}, Ljava/lang/Throwable;->getLocalizedMessage()Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    const-string p3, "Failed to create write stream at path `"

    .line 139
    .line 140
    const-string v0, "`; "

    .line 141
    .line 142
    invoke-static {p3, p1, v0, p0}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    invoke-interface {p4, p2, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 147
    .line 148
    .line 149
    return-void
.end method

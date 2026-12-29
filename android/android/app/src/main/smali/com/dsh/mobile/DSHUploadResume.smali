.class public final Lcom/dsh/mobile/DSHUploadResume;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/DSHUploadResume$Record;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

.field private static final MAX_ENTRIES:I = 0x20

.field private static final PREFS_NAME:Ljava/lang/String; = "dsh-upload-resume"

.field private static final TABLE_KEY:Ljava/lang/String; = "table"

.field private static final TTL_MS:J = 0x23d59580L

.field public static final WIRE_BIN:Ljava/lang/String; = "bin"

.field public static final WIRE_JSON:Ljava/lang/String; = "json"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/DSHUploadResume;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/DSHUploadResume;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/dsh/mobile/DSHUploadResume;->INSTANCE:Lcom/dsh/mobile/DSHUploadResume;

    .line 7
    .line 8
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

.method private final parse(Lorg/json/JSONObject;)Lcom/dsh/mobile/DSHUploadResume$Record;
    .locals 27

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    return-object v1

    .line 7
    :cond_0
    const-string v2, "uploadId"

    .line 8
    .line 9
    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v4

    .line 13
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-interface {v4}, Ljava/lang/CharSequence;->length()I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-nez v2, :cond_1

    .line 21
    .line 22
    return-object v1

    .line 23
    :cond_1
    const-string v2, "wire"

    .line 24
    .line 25
    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    const-string v3, "bin"

    .line 30
    .line 31
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-eqz v2, :cond_2

    .line 36
    .line 37
    move-object v2, v3

    .line 38
    goto :goto_0

    .line 39
    :cond_2
    const-string v2, "json"

    .line 40
    .line 41
    :goto_0
    const-string v5, "received"

    .line 42
    .line 43
    const/4 v6, -0x1

    .line 44
    invoke-virtual {v0, v5, v6}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 45
    .line 46
    .line 47
    move-result v5

    .line 48
    const-string v6, "sentBytes"

    .line 49
    .line 50
    const-wide/16 v7, -0x1

    .line 51
    .line 52
    invoke-virtual {v0, v6, v7, v8}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 53
    .line 54
    .line 55
    move-result-wide v9

    .line 56
    const-string v6, "total"

    .line 57
    .line 58
    invoke-virtual {v0, v6, v7, v8}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 59
    .line 60
    .line 61
    move-result-wide v6

    .line 62
    const-string v8, "at"

    .line 63
    .line 64
    const-wide/16 v11, 0x0

    .line 65
    .line 66
    invoke-virtual {v0, v8, v11, v12}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 67
    .line 68
    .line 69
    move-result-wide v13

    .line 70
    cmp-long v8, v9, v11

    .line 71
    .line 72
    if-ltz v8, :cond_8

    .line 73
    .line 74
    cmp-long v8, v6, v11

    .line 75
    .line 76
    if-ltz v8, :cond_8

    .line 77
    .line 78
    cmp-long v8, v13, v11

    .line 79
    .line 80
    if-lez v8, :cond_8

    .line 81
    .line 82
    const-string v8, "completedPath"

    .line 83
    .line 84
    invoke-virtual {v0, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v8

    .line 88
    invoke-interface {v8}, Ljava/lang/CharSequence;->length()I

    .line 89
    .line 90
    .line 91
    move-result v15

    .line 92
    if-nez v15, :cond_3

    .line 93
    .line 94
    move-object/from16 v17, v1

    .line 95
    .line 96
    goto :goto_1

    .line 97
    :cond_3
    move-object/from16 v17, v8

    .line 98
    .line 99
    :goto_1
    const-string v8, "completedName"

    .line 100
    .line 101
    invoke-virtual {v0, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v8

    .line 105
    invoke-interface {v8}, Ljava/lang/CharSequence;->length()I

    .line 106
    .line 107
    .line 108
    move-result v15

    .line 109
    if-nez v15, :cond_4

    .line 110
    .line 111
    move-object/from16 v18, v1

    .line 112
    .line 113
    goto :goto_2

    .line 114
    :cond_4
    move-object/from16 v18, v8

    .line 115
    .line 116
    :goto_2
    const-string v8, "completedBytes"

    .line 117
    .line 118
    invoke-virtual {v0, v8, v11, v12}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 119
    .line 120
    .line 121
    move-result-wide v19

    .line 122
    invoke-virtual {v2, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 123
    .line 124
    .line 125
    move-result v2

    .line 126
    const-string v3, "chunkSize"

    .line 127
    .line 128
    const/4 v8, 0x0

    .line 129
    if-eqz v2, :cond_5

    .line 130
    .line 131
    new-instance v1, Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 132
    .line 133
    move-wide v14, v13

    .line 134
    invoke-virtual {v0, v3, v8}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 135
    .line 136
    .line 137
    move-result v13

    .line 138
    const-string v2, "pipeline"

    .line 139
    .line 140
    invoke-virtual {v0, v2, v8}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 141
    .line 142
    .line 143
    move-result v2

    .line 144
    const-string v3, "windowBytes"

    .line 145
    .line 146
    invoke-virtual {v0, v3, v11, v12}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 147
    .line 148
    .line 149
    move-result-wide v11

    .line 150
    const/16 v23, 0x3000

    .line 151
    .line 152
    const/16 v24, 0x0

    .line 153
    .line 154
    const/4 v5, 0x0

    .line 155
    move-wide/from16 v25, v9

    .line 156
    .line 157
    move-wide v8, v6

    .line 158
    move-wide/from16 v6, v25

    .line 159
    .line 160
    move-wide/from16 v25, v14

    .line 161
    .line 162
    move-wide v15, v11

    .line 163
    move-wide/from16 v10, v25

    .line 164
    .line 165
    const-string v12, "bin"

    .line 166
    .line 167
    const/16 v21, 0x0

    .line 168
    .line 169
    const/16 v22, 0x0

    .line 170
    .line 171
    move-object v3, v1

    .line 172
    move v14, v2

    .line 173
    invoke-direct/range {v3 .. v24}, Lcom/dsh/mobile/DSHUploadResume$Record;-><init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 174
    .line 175
    .line 176
    return-object v3

    .line 177
    :cond_5
    move-wide/from16 v25, v9

    .line 178
    .line 179
    move-wide v9, v6

    .line 180
    move-wide/from16 v6, v25

    .line 181
    .line 182
    move-wide v14, v13

    .line 183
    if-gez v5, :cond_6

    .line 184
    .line 185
    return-object v1

    .line 186
    :cond_6
    new-instance v1, Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 187
    .line 188
    const-string v2, "pendingBytes"

    .line 189
    .line 190
    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 191
    .line 192
    .line 193
    move-result v11

    .line 194
    if-eqz v11, :cond_7

    .line 195
    .line 196
    invoke-virtual {v0, v3, v8}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 197
    .line 198
    .line 199
    move-result v3

    .line 200
    move v13, v3

    .line 201
    goto :goto_3

    .line 202
    :cond_7
    move v13, v8

    .line 203
    :goto_3
    invoke-virtual {v0, v2, v8}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 204
    .line 205
    .line 206
    move-result v21

    .line 207
    const-string v2, "byteAck"

    .line 208
    .line 209
    invoke-virtual {v0, v2, v8}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 210
    .line 211
    .line 212
    move-result v22

    .line 213
    const/16 v23, 0x180

    .line 214
    .line 215
    const/16 v24, 0x0

    .line 216
    .line 217
    const-string v12, "json"

    .line 218
    .line 219
    move-wide v8, v9

    .line 220
    move-wide v10, v14

    .line 221
    const/4 v14, 0x0

    .line 222
    const-wide/16 v15, 0x0

    .line 223
    .line 224
    move-object v3, v1

    .line 225
    invoke-direct/range {v3 .. v24}, Lcom/dsh/mobile/DSHUploadResume$Record;-><init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 226
    .line 227
    .line 228
    return-object v3

    .line 229
    :cond_8
    return-object v1
.end method

.method private final prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string p1, "dsh-upload-resume"

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-virtual {p0, p1, v0}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method private final table(Landroid/content/Context;)Lorg/json/JSONObject;
    .locals 1

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string p1, "table"

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-interface {p0, p1, v0}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    if-nez p0, :cond_0

    .line 13
    .line 14
    new-instance p0, Lorg/json/JSONObject;

    .line 15
    .line 16
    invoke-direct {p0}, Lorg/json/JSONObject;-><init>()V

    .line 17
    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    :try_start_0
    new-instance p1, Lorg/json/JSONObject;

    .line 21
    .line 22
    invoke-direct {p1, p0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 23
    .line 24
    .line 25
    return-object p1

    .line 26
    :catch_0
    new-instance p0, Lorg/json/JSONObject;

    .line 27
    .line 28
    invoke-direct {p0}, Lorg/json/JSONObject;-><init>()V

    .line 29
    .line 30
    .line 31
    return-object p0
.end method

.method private final toJson(Lcom/dsh/mobile/DSHUploadResume$Record;)Lorg/json/JSONObject;
    .locals 3

    .line 1
    new-instance p0, Lorg/json/JSONObject;

    .line 2
    .line 3
    invoke-direct {p0}, Lorg/json/JSONObject;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v0, "uploadId"

    .line 7
    .line 8
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getUploadId()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 13
    .line 14
    .line 15
    const-string v0, "received"

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getReceived()I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 22
    .line 23
    .line 24
    const-string v0, "sentBytes"

    .line 25
    .line 26
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 27
    .line 28
    .line 29
    move-result-wide v1

    .line 30
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 31
    .line 32
    .line 33
    const-string v0, "total"

    .line 34
    .line 35
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getTotal()J

    .line 36
    .line 37
    .line 38
    move-result-wide v1

    .line 39
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 40
    .line 41
    .line 42
    const-string v0, "at"

    .line 43
    .line 44
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getAt()J

    .line 45
    .line 46
    .line 47
    move-result-wide v1

    .line 48
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 49
    .line 50
    .line 51
    const-string v0, "chunkSize"

    .line 52
    .line 53
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getChunkSize()I

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 58
    .line 59
    .line 60
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getWire()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    const-string v1, "json"

    .line 65
    .line 66
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    if-nez v0, :cond_0

    .line 71
    .line 72
    const-string v0, "wire"

    .line 73
    .line 74
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getWire()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 79
    .line 80
    .line 81
    const-string v0, "pipeline"

    .line 82
    .line 83
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getPipeline()I

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 88
    .line 89
    .line 90
    const-string v0, "windowBytes"

    .line 91
    .line 92
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getWindowBytes()J

    .line 93
    .line 94
    .line 95
    move-result-wide v1

    .line 96
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 97
    .line 98
    .line 99
    goto :goto_0

    .line 100
    :cond_0
    const-string v0, "pendingBytes"

    .line 101
    .line 102
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getPendingBytes()I

    .line 103
    .line 104
    .line 105
    move-result v1

    .line 106
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;I)Lorg/json/JSONObject;

    .line 107
    .line 108
    .line 109
    const-string v0, "byteAck"

    .line 110
    .line 111
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getByteAck()Z

    .line 112
    .line 113
    .line 114
    move-result v1

    .line 115
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 116
    .line 117
    .line 118
    :goto_0
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getCompletedPath()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v0

    .line 122
    if-eqz v0, :cond_2

    .line 123
    .line 124
    const-string v0, "completedPath"

    .line 125
    .line 126
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getCompletedPath()Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 131
    .line 132
    .line 133
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getCompletedName()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v0

    .line 137
    if-nez v0, :cond_1

    .line 138
    .line 139
    const-string v0, ""

    .line 140
    .line 141
    :cond_1
    const-string v1, "completedName"

    .line 142
    .line 143
    invoke-virtual {p0, v1, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 144
    .line 145
    .line 146
    const-string v0, "completedBytes"

    .line 147
    .line 148
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getCompletedBytes()J

    .line 149
    .line 150
    .line 151
    move-result-wide v1

    .line 152
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 153
    .line 154
    .line 155
    :cond_2
    return-object p0
.end method

.method private final usable(Lcom/dsh/mobile/DSHUploadResume$Record;JJ)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getTotal()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    cmp-long p0, v0, p2

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    return v0

    .line 11
    :cond_0
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 12
    .line 13
    .line 14
    move-result-wide v1

    .line 15
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getTotal()J

    .line 16
    .line 17
    .line 18
    move-result-wide v3

    .line 19
    cmp-long p0, v1, v3

    .line 20
    .line 21
    if-lez p0, :cond_1

    .line 22
    .line 23
    return v0

    .line 24
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getAt()J

    .line 25
    .line 26
    .line 27
    move-result-wide v1

    .line 28
    sub-long/2addr p4, v1

    .line 29
    const-wide/32 v1, 0x23d59580

    .line 30
    .line 31
    .line 32
    cmp-long p0, p4, v1

    .line 33
    .line 34
    if-ltz p0, :cond_2

    .line 35
    .line 36
    return v0

    .line 37
    :cond_2
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getWire()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    const-string p4, "bin"

    .line 42
    .line 43
    invoke-static {p0, p4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    const/4 p4, 0x1

    .line 48
    if-eqz p0, :cond_3

    .line 49
    .line 50
    return p4

    .line 51
    :cond_3
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getPendingBytes()I

    .line 52
    .line 53
    .line 54
    move-result p0

    .line 55
    if-ltz p0, :cond_7

    .line 56
    .line 57
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getPendingBytes()I

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    int-to-long v1, p0

    .line 62
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 63
    .line 64
    .line 65
    move-result-wide v3

    .line 66
    sub-long/2addr p2, v3

    .line 67
    cmp-long p0, v1, p2

    .line 68
    .line 69
    if-gtz p0, :cond_7

    .line 70
    .line 71
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 72
    .line 73
    .line 74
    move-result-wide p2

    .line 75
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getTotal()J

    .line 76
    .line 77
    .line 78
    move-result-wide v1

    .line 79
    cmp-long p0, p2, v1

    .line 80
    .line 81
    const-wide/16 p2, 0x0

    .line 82
    .line 83
    if-eqz p0, :cond_4

    .line 84
    .line 85
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 86
    .line 87
    .line 88
    move-result-wide v1

    .line 89
    const-wide/16 v3, 0x3

    .line 90
    .line 91
    rem-long/2addr v1, v3

    .line 92
    cmp-long p0, v1, p2

    .line 93
    .line 94
    if-eqz p0, :cond_4

    .line 95
    .line 96
    return v0

    .line 97
    :cond_4
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getReceived()I

    .line 98
    .line 99
    .line 100
    move-result p0

    .line 101
    if-nez p0, :cond_5

    .line 102
    .line 103
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 104
    .line 105
    .line 106
    move-result-wide v1

    .line 107
    cmp-long p0, v1, p2

    .line 108
    .line 109
    if-eqz p0, :cond_5

    .line 110
    .line 111
    return v0

    .line 112
    :cond_5
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getReceived()I

    .line 113
    .line 114
    .line 115
    move-result p0

    .line 116
    if-lez p0, :cond_6

    .line 117
    .line 118
    invoke-virtual {p1}, Lcom/dsh/mobile/DSHUploadResume$Record;->getSentBytes()J

    .line 119
    .line 120
    .line 121
    move-result-wide p0

    .line 122
    cmp-long p0, p0, p2

    .line 123
    .line 124
    if-nez p0, :cond_6

    .line 125
    .line 126
    return v0

    .line 127
    :cond_6
    return p4

    .line 128
    :cond_7
    return v0
.end method


# virtual methods
.method public final declared-synchronized forget(Landroid/content/Context;Ljava/lang/String;)V
    .locals 2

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
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    monitor-exit p0

    .line 15
    return-void

    .line 16
    :cond_0
    :try_start_1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->table(Landroid/content/Context;)Lorg/json/JSONObject;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {v0, p2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 21
    .line 22
    .line 23
    move-result v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 24
    if-nez v1, :cond_1

    .line 25
    .line 26
    monitor-exit p0

    .line 27
    return-void

    .line 28
    :cond_1
    :try_start_2
    invoke-virtual {v0, p2}, Lorg/json/JSONObject;->remove(Ljava/lang/String;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    invoke-interface {p1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    const-string p2, "table"

    .line 40
    .line 41
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    invoke-interface {p1, p2, v0}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->commit()Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 50
    .line 51
    .line 52
    monitor-exit p0

    .line 53
    return-void

    .line 54
    :goto_0
    :try_start_3
    monitor-exit p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 55
    throw p1

    .line 56
    :catchall_0
    move-exception p1

    .line 57
    goto :goto_0
.end method

.method public final declared-synchronized load(Landroid/content/Context;Ljava/lang/String;JJ)Lcom/dsh/mobile/DSHUploadResume$Record;
    .locals 8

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
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    const/4 v1, 0x0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    monitor-exit p0

    .line 16
    return-object v1

    .line 17
    :cond_0
    :try_start_1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->table(Landroid/content/Context;)Lorg/json/JSONObject;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1, p2}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->parse(Lorg/json/JSONObject;)Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 26
    .line 27
    .line 28
    move-result-object v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 29
    if-nez v3, :cond_1

    .line 30
    .line 31
    monitor-exit p0

    .line 32
    return-object v1

    .line 33
    :cond_1
    move-object v2, p0

    .line 34
    move-wide v4, p3

    .line 35
    move-wide v6, p5

    .line 36
    :try_start_2
    invoke-direct/range {v2 .. v7}, Lcom/dsh/mobile/DSHUploadResume;->usable(Lcom/dsh/mobile/DSHUploadResume$Record;JJ)Z

    .line 37
    .line 38
    .line 39
    move-result p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 40
    if-eqz p0, :cond_2

    .line 41
    .line 42
    move-object v1, v3

    .line 43
    :cond_2
    monitor-exit v2

    .line 44
    return-object v1

    .line 45
    :catchall_0
    move-exception v0

    .line 46
    move-object v2, p0

    .line 47
    :goto_0
    move-object p0, v0

    .line 48
    :try_start_3
    monitor-exit v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 49
    throw p0

    .line 50
    :catchall_1
    move-exception v0

    .line 51
    goto :goto_0
.end method

.method public final declared-synchronized query(Landroid/content/Context;Ljava/lang/String;)Lcom/dsh/mobile/DSHUploadResume$Record;
    .locals 8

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
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    const/4 v1, 0x0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    monitor-exit p0

    .line 16
    return-object v1

    .line 17
    :cond_0
    :try_start_1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->table(Landroid/content/Context;)Lorg/json/JSONObject;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1, p2}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->parse(Lorg/json/JSONObject;)Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 26
    .line 27
    .line 28
    move-result-object v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 29
    if-nez v3, :cond_1

    .line 30
    .line 31
    monitor-exit p0

    .line 32
    return-object v1

    .line 33
    :cond_1
    :try_start_2
    invoke-virtual {v3}, Lcom/dsh/mobile/DSHUploadResume$Record;->getTotal()J

    .line 34
    .line 35
    .line 36
    move-result-wide v4

    .line 37
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 38
    .line 39
    .line 40
    move-result-wide v6
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 41
    move-object v2, p0

    .line 42
    :try_start_3
    invoke-direct/range {v2 .. v7}, Lcom/dsh/mobile/DSHUploadResume;->usable(Lcom/dsh/mobile/DSHUploadResume$Record;JJ)Z

    .line 43
    .line 44
    .line 45
    move-result p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 46
    if-eqz p0, :cond_2

    .line 47
    .line 48
    move-object v1, v3

    .line 49
    :cond_2
    monitor-exit v2

    .line 50
    return-object v1

    .line 51
    :catchall_0
    move-exception v0

    .line 52
    move-object v2, p0

    .line 53
    :goto_0
    move-object p0, v0

    .line 54
    :try_start_4
    monitor-exit v2
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 55
    throw p0

    .line 56
    :catchall_1
    move-exception v0

    .line 57
    goto :goto_0
.end method

.method public final declared-synchronized save(Landroid/content/Context;Ljava/lang/String;Lcom/dsh/mobile/DSHUploadResume$Record;)V
    .locals 9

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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 12
    .line 13
    .line 14
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    monitor-exit p0

    .line 18
    return-void

    .line 19
    :cond_0
    :try_start_1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 20
    .line 21
    .line 22
    move-result-wide v0

    .line 23
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->table(Landroid/content/Context;)Lorg/json/JSONObject;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    invoke-virtual {v2}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-static {v3}, Lxj2;->c(Ljava/util/Iterator;)Luj2;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    invoke-static {v3}, Lxj2;->g(Luj2;)Ljava/util/List;

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    invoke-interface {v3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    :cond_1
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result v4

    .line 50
    if-eqz v4, :cond_3

    .line 51
    .line 52
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v4

    .line 56
    check-cast v4, Ljava/lang/String;

    .line 57
    .line 58
    invoke-virtual {v2, v4}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 59
    .line 60
    .line 61
    move-result-object v5

    .line 62
    invoke-direct {p0, v5}, Lcom/dsh/mobile/DSHUploadResume;->parse(Lorg/json/JSONObject;)Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 63
    .line 64
    .line 65
    move-result-object v5

    .line 66
    if-eqz v5, :cond_2

    .line 67
    .line 68
    invoke-virtual {v5}, Lcom/dsh/mobile/DSHUploadResume$Record;->getAt()J

    .line 69
    .line 70
    .line 71
    move-result-wide v5

    .line 72
    sub-long v5, v0, v5

    .line 73
    .line 74
    const-wide/32 v7, 0x23d59580

    .line 75
    .line 76
    .line 77
    cmp-long v5, v5, v7

    .line 78
    .line 79
    if-ltz v5, :cond_1

    .line 80
    .line 81
    :cond_2
    invoke-virtual {v2, v4}, Lorg/json/JSONObject;->remove(Ljava/lang/String;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_3
    invoke-direct {p0, p3}, Lcom/dsh/mobile/DSHUploadResume;->toJson(Lcom/dsh/mobile/DSHUploadResume$Record;)Lorg/json/JSONObject;

    .line 86
    .line 87
    .line 88
    move-result-object p3

    .line 89
    invoke-virtual {v2, p2, p3}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 90
    .line 91
    .line 92
    invoke-virtual {v2}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    .line 93
    .line 94
    .line 95
    move-result-object p2

    .line 96
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 97
    .line 98
    .line 99
    invoke-static {p2}, Lxj2;->c(Ljava/util/Iterator;)Luj2;

    .line 100
    .line 101
    .line 102
    move-result-object p2

    .line 103
    invoke-static {p2}, Lxj2;->g(Luj2;)Ljava/util/List;

    .line 104
    .line 105
    .line 106
    move-result-object p2

    .line 107
    invoke-interface {p2}, Ljava/util/List;->size()I

    .line 108
    .line 109
    .line 110
    move-result p3

    .line 111
    const/16 v0, 0x20

    .line 112
    .line 113
    if-le p3, v0, :cond_4

    .line 114
    .line 115
    new-instance p3, Lcom/dsh/mobile/DSHUploadResume$save$$inlined$sortedBy$1;

    .line 116
    .line 117
    invoke-direct {p3, v2}, Lcom/dsh/mobile/DSHUploadResume$save$$inlined$sortedBy$1;-><init>(Lorg/json/JSONObject;)V

    .line 118
    .line 119
    .line 120
    invoke-static {p2, p3}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 121
    .line 122
    .line 123
    move-result-object p3

    .line 124
    invoke-interface {p2}, Ljava/util/List;->size()I

    .line 125
    .line 126
    .line 127
    move-result p2

    .line 128
    sub-int/2addr p2, v0

    .line 129
    invoke-static {p2, p3}, Lp20;->S(ILjava/util/List;)Ljava/util/List;

    .line 130
    .line 131
    .line 132
    move-result-object p2

    .line 133
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 134
    .line 135
    .line 136
    move-result-object p2

    .line 137
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 138
    .line 139
    .line 140
    move-result p3

    .line 141
    if-eqz p3, :cond_4

    .line 142
    .line 143
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object p3

    .line 147
    check-cast p3, Ljava/lang/String;

    .line 148
    .line 149
    invoke-virtual {v2, p3}, Lorg/json/JSONObject;->remove(Ljava/lang/String;)Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    goto :goto_1

    .line 153
    :cond_4
    invoke-direct {p0, p1}, Lcom/dsh/mobile/DSHUploadResume;->prefs(Landroid/content/Context;)Landroid/content/SharedPreferences;

    .line 154
    .line 155
    .line 156
    move-result-object p1

    .line 157
    invoke-interface {p1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 158
    .line 159
    .line 160
    move-result-object p1

    .line 161
    const-string p2, "table"

    .line 162
    .line 163
    invoke-virtual {v2}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object p3

    .line 167
    invoke-interface {p1, p2, p3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 168
    .line 169
    .line 170
    move-result-object p1

    .line 171
    invoke-interface {p1}, Landroid/content/SharedPreferences$Editor;->commit()Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 172
    .line 173
    .line 174
    monitor-exit p0

    .line 175
    return-void

    .line 176
    :goto_2
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 177
    throw p1

    .line 178
    :catchall_0
    move-exception p1

    .line 179
    goto :goto_2
.end method

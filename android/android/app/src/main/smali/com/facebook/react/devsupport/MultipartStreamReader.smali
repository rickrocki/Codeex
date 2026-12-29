.class public final Lcom/facebook/react/devsupport/MultipartStreamReader;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;,
        Lcom/facebook/react/devsupport/MultipartStreamReader$Companion;,
        Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;
    }
.end annotation


# static fields
.field private static final CRLF:Ljava/lang/String; = "\r\n"

.field public static final Companion:Lcom/facebook/react/devsupport/MultipartStreamReader$Companion;


# instance fields
.field private final boundary:Ljava/lang/String;

.field private lastProgressEvent:J

.field private final source:Ltl;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/devsupport/MultipartStreamReader$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/devsupport/MultipartStreamReader$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/devsupport/MultipartStreamReader;->Companion:Lcom/facebook/react/devsupport/MultipartStreamReader$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ltl;Ljava/lang/String;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/devsupport/MultipartStreamReader;->source:Ltl;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/devsupport/MultipartStreamReader;->boundary:Ljava/lang/String;

    .line 13
    .line 14
    return-void
.end method

.method private final drainFully(Ltl;)V
    .locals 4

    .line 1
    new-instance p0, Luk;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    :goto_0
    const-wide/16 v0, 0x2000

    .line 7
    .line 8
    :try_start_0
    invoke-interface {p1, p0, v0, v1}, Lsn2;->read(Luk;J)J

    .line 9
    .line 10
    .line 11
    move-result-wide v0

    .line 12
    const-wide/16 v2, -0x1

    .line 13
    .line 14
    cmp-long v0, v0, v2

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0}, Luk;->d()V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :catch_0
    :cond_0
    return-void
.end method

.method private final emitChunk(Luk;JZLcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;)V
    .locals 6

    .line 1
    sget-object v0, Lfm;->Z:Lfm;

    .line 2
    .line 3
    const-string v0, "\r\n\r\n"

    .line 4
    .line 5
    invoke-static {v0}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    iget-object v1, v0, Lfm;->W:[B

    .line 10
    .line 11
    const-wide/16 v2, 0x0

    .line 12
    .line 13
    invoke-virtual {p1, v0, v2, v3}, Luk;->s(Lfm;J)J

    .line 14
    .line 15
    .line 16
    move-result-wide v2

    .line 17
    const-wide/16 v4, -0x1

    .line 18
    .line 19
    cmp-long v0, v2, v4

    .line 20
    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    cmp-long v0, v2, p2

    .line 24
    .line 25
    if-gez v0, :cond_0

    .line 26
    .line 27
    new-instance v0, Luk;

    .line 28
    .line 29
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p1, v0, v2, v3}, Luk;->read(Luk;J)J

    .line 33
    .line 34
    .line 35
    array-length v4, v1

    .line 36
    int-to-long v4, v4

    .line 37
    invoke-virtual {p1, v4, v5}, Luk;->M(J)V

    .line 38
    .line 39
    .line 40
    invoke-direct {p0, v0}, Lcom/facebook/react/devsupport/MultipartStreamReader;->parseHeaders(Luk;)Ljava/util/Map;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    sub-long/2addr p2, v2

    .line 45
    array-length v1, v1

    .line 46
    int-to-long v1, v1

    .line 47
    sub-long/2addr p2, v1

    .line 48
    new-instance v1, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;

    .line 49
    .line 50
    invoke-direct {v1, p1, p2, p3}, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;-><init>(Luk;J)V

    .line 51
    .line 52
    .line 53
    new-instance p1, Lfb2;

    .line 54
    .line 55
    invoke-direct {p1, v1}, Lfb2;-><init>(Lsn2;)V

    .line 56
    .line 57
    .line 58
    :try_start_0
    invoke-interface {p5, v0, p1, p4}, Lcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;->onChunkComplete(Ljava/util/Map;Ltl;Z)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    .line 60
    .line 61
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/MultipartStreamReader;->drainFully(Ltl;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :catchall_0
    move-exception p2

    .line 66
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/MultipartStreamReader;->drainFully(Ltl;)V

    .line 67
    .line 68
    .line 69
    throw p2

    .line 70
    :cond_0
    new-instance v0, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;

    .line 71
    .line 72
    invoke-direct {v0, p1, p2, p3}, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;-><init>(Luk;J)V

    .line 73
    .line 74
    .line 75
    new-instance p1, Lfb2;

    .line 76
    .line 77
    invoke-direct {p1, v0}, Lfb2;-><init>(Lsn2;)V

    .line 78
    .line 79
    .line 80
    :try_start_1
    sget-object p2, Lwk0;->W:Lwk0;

    .line 81
    .line 82
    invoke-interface {p5, p2, p1, p4}, Lcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;->onChunkComplete(Ljava/util/Map;Ltl;Z)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 83
    .line 84
    .line 85
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/MultipartStreamReader;->drainFully(Ltl;)V

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :catchall_1
    move-exception p2

    .line 90
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/MultipartStreamReader;->drainFully(Ltl;)V

    .line 91
    .line 92
    .line 93
    throw p2
.end method

.method private final emitProgress(Ljava/util/Map;JZLcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;JZ",
            "Lcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;",
            ")V"
        }
    .end annotation

    .line 1
    if-eqz p5, :cond_1

    .line 2
    .line 3
    if-eqz p1, :cond_1

    .line 4
    .line 5
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 6
    .line 7
    .line 8
    move-result-wide v0

    .line 9
    iget-wide v2, p0, Lcom/facebook/react/devsupport/MultipartStreamReader;->lastProgressEvent:J

    .line 10
    .line 11
    sub-long v2, v0, v2

    .line 12
    .line 13
    const-wide/16 v4, 0x10

    .line 14
    .line 15
    cmp-long v2, v2, v4

    .line 16
    .line 17
    if-gtz v2, :cond_0

    .line 18
    .line 19
    if-eqz p4, :cond_1

    .line 20
    .line 21
    :cond_0
    iput-wide v0, p0, Lcom/facebook/react/devsupport/MultipartStreamReader;->lastProgressEvent:J

    .line 22
    .line 23
    const-string p0, "Content-Length"

    .line 24
    .line 25
    const-string p4, "0"

    .line 26
    .line 27
    invoke-interface {p1, p0, p4}, Ljava/util/Map;->getOrDefault(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Ljava/lang/String;

    .line 32
    .line 33
    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 34
    .line 35
    .line 36
    move-result-wide v4

    .line 37
    move-object v1, p1

    .line 38
    move-wide v2, p2

    .line 39
    move-object v0, p5

    .line 40
    invoke-interface/range {v0 .. v5}, Lcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;->onChunkProgress(Ljava/util/Map;JJ)V

    .line 41
    .line 42
    .line 43
    :cond_1
    return-void
.end method

.method private final parseHeaders(Luk;)Ljava/util/Map;
    .locals 12
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Luk;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance p0, Ljava/util/TreeMap;

    .line 2
    .line 3
    sget-object v0, Ljava/lang/String;->CASE_INSENSITIVE_ORDER:Ljava/util/Comparator;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-direct {p0, v0}, Ljava/util/TreeMap;-><init>(Ljava/util/Comparator;)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p1}, Luk;->b0()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    const-string v0, "\r\n"

    .line 16
    .line 17
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    const/4 v1, 0x0

    .line 25
    invoke-static {v1}, Lrq2;->H(I)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0, p1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {v0}, Ljava/util/regex/Matcher;->find()Z

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-nez v2, :cond_0

    .line 37
    .line 38
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    invoke-static {p1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    goto :goto_0

    .line 47
    :cond_0
    new-instance v2, Ljava/util/ArrayList;

    .line 48
    .line 49
    const/16 v3, 0xa

    .line 50
    .line 51
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 52
    .line 53
    .line 54
    move v3, v1

    .line 55
    :cond_1
    invoke-virtual {v0}, Ljava/util/regex/Matcher;->start()I

    .line 56
    .line 57
    .line 58
    move-result v4

    .line 59
    invoke-virtual {p1, v3, v4}, Ljava/lang/String;->subSequence(II)Ljava/lang/CharSequence;

    .line 60
    .line 61
    .line 62
    move-result-object v3

    .line 63
    invoke-virtual {v3}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v3

    .line 67
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    invoke-virtual {v0}, Ljava/util/regex/Matcher;->end()I

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    invoke-virtual {v0}, Ljava/util/regex/Matcher;->find()Z

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    if-nez v4, :cond_1

    .line 79
    .line 80
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 81
    .line 82
    .line 83
    move-result v0

    .line 84
    invoke-virtual {p1, v3, v0}, Ljava/lang/String;->subSequence(II)Ljava/lang/CharSequence;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p1

    .line 92
    invoke-virtual {v2, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-object p1, v2

    .line 96
    :goto_0
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    const/4 v2, 0x1

    .line 101
    if-nez v0, :cond_3

    .line 102
    .line 103
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    invoke-interface {p1, v0}, Ljava/util/List;->listIterator(I)Ljava/util/ListIterator;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    :cond_2
    invoke-interface {v0}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 112
    .line 113
    .line 114
    move-result v3

    .line 115
    if-eqz v3, :cond_3

    .line 116
    .line 117
    invoke-interface {v0}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object v3

    .line 121
    check-cast v3, Ljava/lang/String;

    .line 122
    .line 123
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 124
    .line 125
    .line 126
    move-result v3

    .line 127
    if-eqz v3, :cond_2

    .line 128
    .line 129
    invoke-interface {v0}, Ljava/util/ListIterator;->nextIndex()I

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    add-int/2addr v0, v2

    .line 134
    invoke-static {v0, p1}, Lp20;->S(ILjava/util/List;)Ljava/util/List;

    .line 135
    .line 136
    .line 137
    move-result-object p1

    .line 138
    goto :goto_1

    .line 139
    :cond_3
    sget-object p1, Lvk0;->W:Lvk0;

    .line 140
    .line 141
    :goto_1
    new-array v0, v1, [Ljava/lang/String;

    .line 142
    .line 143
    invoke-interface {p1, v0}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object p1

    .line 147
    check-cast p1, [Ljava/lang/String;

    .line 148
    .line 149
    array-length v0, p1

    .line 150
    move v3, v1

    .line 151
    :goto_2
    if-ge v3, v0, :cond_f

    .line 152
    .line 153
    aget-object v4, p1, v3

    .line 154
    .line 155
    const-string v5, ":"

    .line 156
    .line 157
    const/4 v6, 0x6

    .line 158
    invoke-static {v4, v5, v1, v1, v6}, Lrq2;->v(Ljava/lang/CharSequence;Ljava/lang/String;IZI)I

    .line 159
    .line 160
    .line 161
    move-result v5

    .line 162
    const/4 v6, -0x1

    .line 163
    if-eq v5, v6, :cond_e

    .line 164
    .line 165
    invoke-virtual {v4, v1, v5}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v6

    .line 169
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 170
    .line 171
    .line 172
    move-result v7

    .line 173
    sub-int/2addr v7, v2

    .line 174
    move v8, v1

    .line 175
    move v9, v8

    .line 176
    :goto_3
    const/16 v10, 0x20

    .line 177
    .line 178
    if-gt v8, v7, :cond_8

    .line 179
    .line 180
    if-nez v9, :cond_4

    .line 181
    .line 182
    move v11, v8

    .line 183
    goto :goto_4

    .line 184
    :cond_4
    move v11, v7

    .line 185
    :goto_4
    invoke-virtual {v6, v11}, Ljava/lang/String;->charAt(I)C

    .line 186
    .line 187
    .line 188
    move-result v11

    .line 189
    invoke-static {v11, v10}, Lag1;->g(II)I

    .line 190
    .line 191
    .line 192
    move-result v11

    .line 193
    if-gtz v11, :cond_5

    .line 194
    .line 195
    move v11, v2

    .line 196
    goto :goto_5

    .line 197
    :cond_5
    move v11, v1

    .line 198
    :goto_5
    if-nez v9, :cond_7

    .line 199
    .line 200
    if-nez v11, :cond_6

    .line 201
    .line 202
    move v9, v2

    .line 203
    goto :goto_3

    .line 204
    :cond_6
    add-int/lit8 v8, v8, 0x1

    .line 205
    .line 206
    goto :goto_3

    .line 207
    :cond_7
    if-eqz v11, :cond_8

    .line 208
    .line 209
    add-int/lit8 v7, v7, -0x1

    .line 210
    .line 211
    goto :goto_3

    .line 212
    :cond_8
    add-int/lit8 v7, v7, 0x1

    .line 213
    .line 214
    invoke-virtual {v6, v8, v7}, Ljava/lang/String;->subSequence(II)Ljava/lang/CharSequence;

    .line 215
    .line 216
    .line 217
    move-result-object v6

    .line 218
    invoke-virtual {v6}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 219
    .line 220
    .line 221
    move-result-object v6

    .line 222
    add-int/lit8 v5, v5, 0x1

    .line 223
    .line 224
    invoke-virtual {v4, v5}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object v4

    .line 228
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 229
    .line 230
    .line 231
    move-result v5

    .line 232
    sub-int/2addr v5, v2

    .line 233
    move v7, v1

    .line 234
    move v8, v7

    .line 235
    :goto_6
    if-gt v7, v5, :cond_d

    .line 236
    .line 237
    if-nez v8, :cond_9

    .line 238
    .line 239
    move v9, v7

    .line 240
    goto :goto_7

    .line 241
    :cond_9
    move v9, v5

    .line 242
    :goto_7
    invoke-virtual {v4, v9}, Ljava/lang/String;->charAt(I)C

    .line 243
    .line 244
    .line 245
    move-result v9

    .line 246
    invoke-static {v9, v10}, Lag1;->g(II)I

    .line 247
    .line 248
    .line 249
    move-result v9

    .line 250
    if-gtz v9, :cond_a

    .line 251
    .line 252
    move v9, v2

    .line 253
    goto :goto_8

    .line 254
    :cond_a
    move v9, v1

    .line 255
    :goto_8
    if-nez v8, :cond_c

    .line 256
    .line 257
    if-nez v9, :cond_b

    .line 258
    .line 259
    move v8, v2

    .line 260
    goto :goto_6

    .line 261
    :cond_b
    add-int/lit8 v7, v7, 0x1

    .line 262
    .line 263
    goto :goto_6

    .line 264
    :cond_c
    if-eqz v9, :cond_d

    .line 265
    .line 266
    add-int/lit8 v5, v5, -0x1

    .line 267
    .line 268
    goto :goto_6

    .line 269
    :cond_d
    add-int/lit8 v5, v5, 0x1

    .line 270
    .line 271
    invoke-virtual {v4, v7, v5}, Ljava/lang/String;->subSequence(II)Ljava/lang/CharSequence;

    .line 272
    .line 273
    .line 274
    move-result-object v4

    .line 275
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 276
    .line 277
    .line 278
    move-result-object v4

    .line 279
    invoke-virtual {p0, v6, v4}, Ljava/util/TreeMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 280
    .line 281
    .line 282
    :cond_e
    add-int/lit8 v3, v3, 0x1

    .line 283
    .line 284
    goto/16 :goto_2

    .line 285
    .line 286
    :cond_f
    return-object p0
.end method


# virtual methods
.method public final readAllParts(Lcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;)Z
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v1, Lfm;->Z:Lfm;

    .line 7
    .line 8
    iget-object v1, v0, Lcom/facebook/react/devsupport/MultipartStreamReader;->boundary:Ljava/lang/String;

    .line 9
    .line 10
    new-instance v2, Ljava/lang/StringBuilder;

    .line 11
    .line 12
    const-string v3, "\r\n--"

    .line 13
    .line 14
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string v1, "\r\n"

    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-static {v1}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 30
    .line 31
    .line 32
    move-result-object v6

    .line 33
    iget-object v1, v0, Lcom/facebook/react/devsupport/MultipartStreamReader;->boundary:Ljava/lang/String;

    .line 34
    .line 35
    new-instance v2, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v1, "--\r\n"

    .line 44
    .line 45
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    invoke-static {v1}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 53
    .line 54
    .line 55
    move-result-object v7

    .line 56
    const-string v1, "\r\n\r\n"

    .line 57
    .line 58
    invoke-static {v1}, Lfw1;->g(Ljava/lang/String;)Lfm;

    .line 59
    .line 60
    .line 61
    move-result-object v8

    .line 62
    new-instance v1, Luk;

    .line 63
    .line 64
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 65
    .line 66
    .line 67
    const/4 v15, 0x0

    .line 68
    const-wide/16 v16, -0x1

    .line 69
    .line 70
    move-object v11, v15

    .line 71
    move-wide/from16 v12, v16

    .line 72
    .line 73
    const-wide/16 v4, 0x0

    .line 74
    .line 75
    const-wide/16 v9, 0x0

    .line 76
    .line 77
    :goto_0
    iget-object v14, v7, Lfm;->W:[B

    .line 78
    .line 79
    array-length v14, v14

    .line 80
    const-wide/16 v18, 0x0

    .line 81
    .line 82
    int-to-long v2, v14

    .line 83
    sub-long/2addr v4, v2

    .line 84
    long-to-double v2, v4

    .line 85
    long-to-double v4, v9

    .line 86
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->max(DD)D

    .line 87
    .line 88
    .line 89
    move-result-wide v2

    .line 90
    double-to-long v2, v2

    .line 91
    invoke-virtual {v1, v6, v2, v3}, Luk;->s(Lfm;J)J

    .line 92
    .line 93
    .line 94
    move-result-wide v4

    .line 95
    cmp-long v14, v4, v16

    .line 96
    .line 97
    const/16 v20, 0x1

    .line 98
    .line 99
    const/16 v21, 0x0

    .line 100
    .line 101
    if-nez v14, :cond_0

    .line 102
    .line 103
    invoke-virtual {v1, v7, v2, v3}, Luk;->s(Lfm;J)J

    .line 104
    .line 105
    .line 106
    move-result-wide v4

    .line 107
    move/from16 v14, v20

    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_0
    move/from16 v14, v21

    .line 111
    .line 112
    :goto_1
    cmp-long v22, v4, v16

    .line 113
    .line 114
    if-nez v22, :cond_4

    .line 115
    .line 116
    iget-wide v4, v1, Luk;->X:J

    .line 117
    .line 118
    if-nez v11, :cond_2

    .line 119
    .line 120
    invoke-virtual {v1, v8, v2, v3}, Luk;->s(Lfm;J)J

    .line 121
    .line 122
    .line 123
    move-result-wide v22

    .line 124
    cmp-long v14, v22, v18

    .line 125
    .line 126
    move-wide/from16 v24, v9

    .line 127
    .line 128
    if-ltz v14, :cond_1

    .line 129
    .line 130
    new-instance v10, Luk;

    .line 131
    .line 132
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 133
    .line 134
    .line 135
    sub-long v13, v22, v2

    .line 136
    .line 137
    move-object v9, v1

    .line 138
    move-wide v11, v2

    .line 139
    invoke-virtual/range {v9 .. v14}, Luk;->h(Luk;JJ)V

    .line 140
    .line 141
    .line 142
    invoke-direct {v0, v10}, Lcom/facebook/react/devsupport/MultipartStreamReader;->parseHeaders(Luk;)Ljava/util/Map;

    .line 143
    .line 144
    .line 145
    move-result-object v11

    .line 146
    iget-object v1, v8, Lfm;->W:[B

    .line 147
    .line 148
    array-length v1, v1

    .line 149
    int-to-long v1, v1

    .line 150
    add-long v12, v22, v1

    .line 151
    .line 152
    :goto_2
    move-wide/from16 v22, v4

    .line 153
    .line 154
    move-object v1, v11

    .line 155
    move-wide/from16 v10, v24

    .line 156
    .line 157
    move-wide/from16 v26, v18

    .line 158
    .line 159
    move-object/from16 v18, v7

    .line 160
    .line 161
    move-object/from16 v19, v8

    .line 162
    .line 163
    move-wide/from16 v7, v26

    .line 164
    .line 165
    goto :goto_3

    .line 166
    :cond_1
    move-object v9, v1

    .line 167
    goto :goto_2

    .line 168
    :cond_2
    move-wide/from16 v24, v9

    .line 169
    .line 170
    move-object v9, v1

    .line 171
    sub-long v1, v4, v12

    .line 172
    .line 173
    move-wide/from16 v22, v4

    .line 174
    .line 175
    move-wide/from16 v3, v18

    .line 176
    .line 177
    invoke-static {v3, v4, v1, v2}, Ljava/lang/Math;->max(JJ)J

    .line 178
    .line 179
    .line 180
    move-result-wide v1

    .line 181
    const/4 v4, 0x0

    .line 182
    move-object/from16 v5, p1

    .line 183
    .line 184
    move-wide v2, v1

    .line 185
    move-object v1, v11

    .line 186
    move-wide/from16 v10, v24

    .line 187
    .line 188
    move-wide/from16 v26, v18

    .line 189
    .line 190
    move-object/from16 v18, v7

    .line 191
    .line 192
    move-object/from16 v19, v8

    .line 193
    .line 194
    move-wide/from16 v7, v26

    .line 195
    .line 196
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/devsupport/MultipartStreamReader;->emitProgress(Ljava/util/Map;JZLcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;)V

    .line 197
    .line 198
    .line 199
    :goto_3
    iget-object v2, v0, Lcom/facebook/react/devsupport/MultipartStreamReader;->source:Ltl;

    .line 200
    .line 201
    const-wide/16 v3, 0x4000

    .line 202
    .line 203
    invoke-interface {v2, v9, v3, v4}, Lsn2;->read(Luk;J)J

    .line 204
    .line 205
    .line 206
    move-result-wide v2

    .line 207
    cmp-long v2, v2, v7

    .line 208
    .line 209
    if-gtz v2, :cond_3

    .line 210
    .line 211
    return v21

    .line 212
    :cond_3
    move-wide v4, v10

    .line 213
    move-object v11, v1

    .line 214
    move-object v1, v9

    .line 215
    move-wide v9, v4

    .line 216
    move-object/from16 v7, v18

    .line 217
    .line 218
    move-object/from16 v8, v19

    .line 219
    .line 220
    move-wide/from16 v4, v22

    .line 221
    .line 222
    goto/16 :goto_0

    .line 223
    .line 224
    :cond_4
    move-wide/from16 v26, v9

    .line 225
    .line 226
    move-object v9, v1

    .line 227
    move-object v1, v11

    .line 228
    move-wide/from16 v10, v26

    .line 229
    .line 230
    move-wide/from16 v26, v18

    .line 231
    .line 232
    move-object/from16 v18, v7

    .line 233
    .line 234
    move-object/from16 v19, v8

    .line 235
    .line 236
    move-wide/from16 v7, v26

    .line 237
    .line 238
    sub-long v21, v4, v10

    .line 239
    .line 240
    cmp-long v2, v10, v7

    .line 241
    .line 242
    if-lez v2, :cond_6

    .line 243
    .line 244
    if-eqz v1, :cond_5

    .line 245
    .line 246
    cmp-long v2, v12, v7

    .line 247
    .line 248
    if-ltz v2, :cond_5

    .line 249
    .line 250
    sub-long/2addr v4, v12

    .line 251
    invoke-static {v7, v8, v4, v5}, Ljava/lang/Math;->max(JJ)J

    .line 252
    .line 253
    .line 254
    move-result-wide v2

    .line 255
    const/4 v4, 0x1

    .line 256
    move-object/from16 v5, p1

    .line 257
    .line 258
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/devsupport/MultipartStreamReader;->emitProgress(Ljava/util/Map;JZLcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;)V

    .line 259
    .line 260
    .line 261
    :cond_5
    invoke-virtual {v9, v10, v11}, Luk;->M(J)V

    .line 262
    .line 263
    .line 264
    move-object/from16 v0, p0

    .line 265
    .line 266
    move-object/from16 v5, p1

    .line 267
    .line 268
    move-object v1, v9

    .line 269
    move v4, v14

    .line 270
    move-wide/from16 v2, v21

    .line 271
    .line 272
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/devsupport/MultipartStreamReader;->emitChunk(Luk;JZLcom/facebook/react/devsupport/MultipartStreamReader$ChunkListener;)V

    .line 273
    .line 274
    .line 275
    move/from16 v21, v4

    .line 276
    .line 277
    move-object v11, v15

    .line 278
    move-wide/from16 v12, v16

    .line 279
    .line 280
    goto :goto_4

    .line 281
    :cond_6
    move/from16 v21, v14

    .line 282
    .line 283
    invoke-virtual {v9, v4, v5}, Luk;->M(J)V

    .line 284
    .line 285
    .line 286
    move-object v11, v1

    .line 287
    :goto_4
    if-eqz v21, :cond_7

    .line 288
    .line 289
    return v20

    .line 290
    :cond_7
    iget-object v0, v6, Lfm;->W:[B

    .line 291
    .line 292
    array-length v0, v0

    .line 293
    int-to-long v0, v0

    .line 294
    move-wide v4, v0

    .line 295
    move-object/from16 v7, v18

    .line 296
    .line 297
    move-object/from16 v8, v19

    .line 298
    .line 299
    move-object/from16 v0, p0

    .line 300
    .line 301
    move-object v1, v9

    .line 302
    move-wide v9, v4

    .line 303
    goto/16 :goto_0
.end method

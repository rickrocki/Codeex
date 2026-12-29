.class public final Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/fabric/mounting/mountitems/BatchMountItem;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem$Companion;

.field public static final INSTRUCTION_CREATE:I = 0x2

.field public static final INSTRUCTION_DELETE:I = 0x4

.field public static final INSTRUCTION_FLAG_MULTIPLE:I = 0x1

.field public static final INSTRUCTION_INSERT:I = 0x8

.field public static final INSTRUCTION_REMOVE:I = 0x10

.field public static final INSTRUCTION_UPDATE_EVENT_EMITTER:I = 0x100

.field public static final INSTRUCTION_UPDATE_LAYOUT:I = 0x80

.field public static final INSTRUCTION_UPDATE_OVERFLOW_INSET:I = 0x400

.field public static final INSTRUCTION_UPDATE_PADDING:I = 0x200

.field public static final INSTRUCTION_UPDATE_PROPS:I = 0x20

.field public static final INSTRUCTION_UPDATE_STATE:I = 0x40


# instance fields
.field private final commitNumber:I

.field private final intBuffer:[I

.field private final intBufferLen:I

.field private final objBuffer:[Ljava/lang/Object;

.field private final objBufferLen:I

.field private final surfaceId:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->Companion:Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(I[I[Ljava/lang/Object;I)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput p1, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->surfaceId:I

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 13
    .line 14
    iput-object p3, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 15
    .line 16
    iput p4, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->commitNumber:I

    .line 17
    .line 18
    array-length p1, p2

    .line 19
    iput p1, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBufferLen:I

    .line 20
    .line 21
    array-length p1, p3

    .line 22
    iput p1, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBufferLen:I

    .line 23
    .line 24
    return-void
.end method

.method private final beginMarkers(Ljava/lang/String;)V
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "IntBufferBatchMountItem::"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-static {p1}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-static {p1}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    iget p0, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->commitNumber:I

    .line 23
    .line 24
    if-lez p0, :cond_0

    .line 25
    .line 26
    sget-object p1, Lcom/facebook/react/bridge/ReactMarkerConstants;->FABRIC_BATCH_EXECUTION_START:Lcom/facebook/react/bridge/ReactMarkerConstants;

    .line 27
    .line 28
    const/4 v0, 0x0

    .line 29
    invoke-static {p1, v0, p0}, Lcom/facebook/react/bridge/ReactMarker;->logFabricMarker(Lcom/facebook/react/bridge/ReactMarkerConstants;Ljava/lang/String;I)V

    .line 30
    .line 31
    .line 32
    :cond_0
    return-void
.end method

.method private final endMarkers()V
    .locals 2

    .line 1
    iget p0, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->commitNumber:I

    .line 2
    .line 3
    if-lez p0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lcom/facebook/react/bridge/ReactMarkerConstants;->FABRIC_BATCH_EXECUTION_END:Lcom/facebook/react/bridge/ReactMarkerConstants;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-static {v0, v1, p0}, Lcom/facebook/react/bridge/ReactMarker;->logFabricMarker(Lcom/facebook/react/bridge/ReactMarkerConstants;Ljava/lang/String;I)V

    .line 9
    .line 10
    .line 11
    :cond_0
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public execute(Lcom/facebook/react/fabric/mounting/MountingManager;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget v1, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->surfaceId:I

    .line 7
    .line 8
    move-object/from16 v2, p1

    .line 9
    .line 10
    invoke-virtual {v2, v1}, Lcom/facebook/react/fabric/mounting/MountingManager;->getSurfaceManager(I)Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    const-string v1, "IntBufferBatchMountItem"

    .line 15
    .line 16
    if-nez v2, :cond_0

    .line 17
    .line 18
    iget v0, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->surfaceId:I

    .line 19
    .line 20
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    const-string v2, "Skipping batch of MountItems; no SurfaceMountingManager found for [%d]."

    .line 29
    .line 30
    invoke-static {v1, v2, v0}, Lgq0;->i(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_0
    invoke-virtual {v2}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->isStopped()Z

    .line 35
    .line 36
    .line 37
    move-result v3

    .line 38
    if-eqz v3, :cond_1

    .line 39
    .line 40
    iget v0, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->surfaceId:I

    .line 41
    .line 42
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    const-string v2, "Skipping batch of MountItems; was stopped [%d]."

    .line 51
    .line 52
    invoke-static {v1, v2, v0}, Lgq0;->i(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :cond_1
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableFabricLogs()Z

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    if-eqz v3, :cond_2

    .line 61
    .line 62
    iget v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->surfaceId:I

    .line 63
    .line 64
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    const-string v4, "Executing IntBufferBatchMountItem on surface [%d]"

    .line 69
    .line 70
    invoke-static {v1, v4, v3}, Lgq0;->b(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Object;)V

    .line 71
    .line 72
    .line 73
    :cond_2
    const-string v1, "mountViews"

    .line 74
    .line 75
    invoke-direct {v0, v1}, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->beginMarkers(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    const/4 v1, 0x0

    .line 79
    move v3, v1

    .line 80
    move v4, v3

    .line 81
    :goto_0
    iget v5, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBufferLen:I

    .line 82
    .line 83
    if-ge v3, v5, :cond_12

    .line 84
    .line 85
    iget-object v5, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 86
    .line 87
    add-int/lit8 v6, v3, 0x1

    .line 88
    .line 89
    aget v7, v5, v3

    .line 90
    .line 91
    and-int/lit8 v11, v7, -0x2

    .line 92
    .line 93
    const/4 v12, 0x1

    .line 94
    and-int/2addr v7, v12

    .line 95
    if-eqz v7, :cond_3

    .line 96
    .line 97
    add-int/lit8 v3, v3, 0x2

    .line 98
    .line 99
    aget v5, v5, v6

    .line 100
    .line 101
    move v6, v3

    .line 102
    move v13, v5

    .line 103
    goto :goto_1

    .line 104
    :cond_3
    move v13, v12

    .line 105
    :goto_1
    const-string v3, "numInstructions"

    .line 106
    .line 107
    invoke-static {v13}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v5

    .line 111
    filled-new-array {v3, v5}, [Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v3

    .line 115
    sget-object v5, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->Companion:Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem$Companion;

    .line 116
    .line 117
    invoke-static {v5, v11}, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem$Companion;->access$nameForInstructionString(Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem$Companion;I)Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v5

    .line 121
    const-string v7, "IntBufferBatchMountItem::mountInstructions::"

    .line 122
    .line 123
    invoke-static {v7, v5}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 124
    .line 125
    .line 126
    move-result-object v5

    .line 127
    new-instance v7, Ljava/lang/StringBuilder;

    .line 128
    .line 129
    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    .line 130
    .line 131
    .line 132
    aget-object v8, v3, v1

    .line 133
    .line 134
    aget-object v3, v3, v12

    .line 135
    .line 136
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 137
    .line 138
    .line 139
    const/16 v8, 0x3d

    .line 140
    .line 141
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 145
    .line 146
    .line 147
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v3

    .line 151
    new-instance v7, Ljava/lang/StringBuilder;

    .line 152
    .line 153
    invoke-direct {v7, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    const-string v5, "|"

    .line 157
    .line 158
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 159
    .line 160
    .line 161
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 162
    .line 163
    .line 164
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object v3

    .line 168
    invoke-static {v3}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object v3

    .line 172
    invoke-static {v3}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    move v15, v1

    .line 176
    move v14, v4

    .line 177
    move v3, v6

    .line 178
    :goto_2
    if-ge v15, v13, :cond_11

    .line 179
    .line 180
    const/4 v4, 0x2

    .line 181
    if-eq v11, v4, :cond_e

    .line 182
    .line 183
    const/4 v4, 0x4

    .line 184
    if-eq v11, v4, :cond_d

    .line 185
    .line 186
    const/16 v4, 0x8

    .line 187
    .line 188
    if-eq v11, v4, :cond_c

    .line 189
    .line 190
    const/16 v4, 0x10

    .line 191
    .line 192
    if-eq v11, v4, :cond_b

    .line 193
    .line 194
    const/16 v4, 0x20

    .line 195
    .line 196
    if-eq v11, v4, :cond_a

    .line 197
    .line 198
    const/16 v4, 0x40

    .line 199
    .line 200
    if-eq v11, v4, :cond_9

    .line 201
    .line 202
    const/16 v4, 0x80

    .line 203
    .line 204
    if-eq v11, v4, :cond_8

    .line 205
    .line 206
    const/16 v4, 0x100

    .line 207
    .line 208
    if-eq v11, v4, :cond_6

    .line 209
    .line 210
    const/16 v4, 0x200

    .line 211
    .line 212
    if-eq v11, v4, :cond_5

    .line 213
    .line 214
    const/16 v4, 0x400

    .line 215
    .line 216
    if-ne v11, v4, :cond_4

    .line 217
    .line 218
    iget-object v4, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 219
    .line 220
    add-int/lit8 v5, v3, 0x1

    .line 221
    .line 222
    move v6, v3

    .line 223
    aget v3, v4, v6

    .line 224
    .line 225
    add-int/lit8 v7, v6, 0x2

    .line 226
    .line 227
    aget v5, v4, v5

    .line 228
    .line 229
    add-int/lit8 v8, v6, 0x3

    .line 230
    .line 231
    aget v7, v4, v7

    .line 232
    .line 233
    add-int/lit8 v9, v6, 0x4

    .line 234
    .line 235
    aget v8, v4, v8

    .line 236
    .line 237
    add-int/lit8 v10, v6, 0x5

    .line 238
    .line 239
    aget v4, v4, v9

    .line 240
    .line 241
    move v6, v7

    .line 242
    move v7, v4

    .line 243
    move v4, v5

    .line 244
    move v5, v6

    .line 245
    move v6, v8

    .line 246
    invoke-virtual/range {v2 .. v7}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->updateOverflowInset(IIIII)V

    .line 247
    .line 248
    .line 249
    :goto_3
    move v3, v10

    .line 250
    goto/16 :goto_8

    .line 251
    .line 252
    :cond_4
    move v6, v3

    .line 253
    const-string v0, "Invalid type argument to IntBufferBatchMountItem: "

    .line 254
    .line 255
    const-string v1, " at index: "

    .line 256
    .line 257
    invoke-static {v11, v6, v0, v1}, Lc70;->g(IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 258
    .line 259
    .line 260
    move-result-object v0

    .line 261
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 262
    .line 263
    .line 264
    return-void

    .line 265
    :cond_5
    move v6, v3

    .line 266
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 267
    .line 268
    add-int/lit8 v4, v6, 0x1

    .line 269
    .line 270
    move-object v5, v3

    .line 271
    aget v3, v5, v6

    .line 272
    .line 273
    add-int/lit8 v7, v6, 0x2

    .line 274
    .line 275
    aget v4, v5, v4

    .line 276
    .line 277
    add-int/lit8 v8, v6, 0x3

    .line 278
    .line 279
    aget v7, v5, v7

    .line 280
    .line 281
    add-int/lit8 v9, v6, 0x4

    .line 282
    .line 283
    aget v8, v5, v8

    .line 284
    .line 285
    add-int/lit8 v10, v6, 0x5

    .line 286
    .line 287
    aget v5, v5, v9

    .line 288
    .line 289
    move v6, v7

    .line 290
    move v7, v5

    .line 291
    move v5, v6

    .line 292
    move v6, v8

    .line 293
    invoke-virtual/range {v2 .. v7}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->updatePadding(IIIII)V

    .line 294
    .line 295
    .line 296
    goto :goto_3

    .line 297
    :cond_6
    move v6, v3

    .line 298
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 299
    .line 300
    add-int/lit8 v4, v14, 0x1

    .line 301
    .line 302
    aget-object v3, v3, v14

    .line 303
    .line 304
    check-cast v3, Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 305
    .line 306
    if-eqz v3, :cond_7

    .line 307
    .line 308
    iget-object v5, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 309
    .line 310
    add-int/lit8 v7, v6, 0x1

    .line 311
    .line 312
    aget v5, v5, v6

    .line 313
    .line 314
    invoke-virtual {v2, v5, v3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->updateEventEmitter$ReactAndroid(ILcom/facebook/react/fabric/events/EventEmitterWrapper;)V

    .line 315
    .line 316
    .line 317
    move v14, v4

    .line 318
    move v3, v7

    .line 319
    goto/16 :goto_8

    .line 320
    .line 321
    :cond_7
    move v14, v4

    .line 322
    :goto_4
    move v3, v6

    .line 323
    goto/16 :goto_8

    .line 324
    .line 325
    :cond_8
    move v6, v3

    .line 326
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 327
    .line 328
    add-int/lit8 v4, v6, 0x1

    .line 329
    .line 330
    move-object v5, v3

    .line 331
    aget v3, v5, v6

    .line 332
    .line 333
    add-int/lit8 v7, v6, 0x2

    .line 334
    .line 335
    aget v4, v5, v4

    .line 336
    .line 337
    add-int/lit8 v8, v6, 0x3

    .line 338
    .line 339
    aget v7, v5, v7

    .line 340
    .line 341
    add-int/lit8 v9, v6, 0x4

    .line 342
    .line 343
    aget v8, v5, v8

    .line 344
    .line 345
    add-int/lit8 v10, v6, 0x5

    .line 346
    .line 347
    aget v9, v5, v9

    .line 348
    .line 349
    add-int/lit8 v16, v6, 0x6

    .line 350
    .line 351
    aget v10, v5, v10

    .line 352
    .line 353
    add-int/lit8 v17, v6, 0x7

    .line 354
    .line 355
    aget v16, v5, v16

    .line 356
    .line 357
    add-int/lit8 v18, v6, 0x8

    .line 358
    .line 359
    aget v5, v5, v17

    .line 360
    .line 361
    move v6, v8

    .line 362
    move v8, v10

    .line 363
    move v10, v5

    .line 364
    move v5, v7

    .line 365
    move v7, v9

    .line 366
    move/from16 v9, v16

    .line 367
    .line 368
    invoke-virtual/range {v2 .. v10}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->updateLayout(IIIIIIII)V

    .line 369
    .line 370
    .line 371
    move/from16 v3, v18

    .line 372
    .line 373
    goto/16 :goto_8

    .line 374
    .line 375
    :cond_9
    move v6, v3

    .line 376
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 377
    .line 378
    add-int/lit8 v4, v6, 0x1

    .line 379
    .line 380
    aget v3, v3, v6

    .line 381
    .line 382
    iget-object v5, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 383
    .line 384
    add-int/lit8 v6, v14, 0x1

    .line 385
    .line 386
    aget-object v5, v5, v14

    .line 387
    .line 388
    check-cast v5, Lcom/facebook/react/uimanager/StateWrapper;

    .line 389
    .line 390
    invoke-virtual {v2, v3, v5}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->updateState(ILcom/facebook/react/uimanager/StateWrapper;)V

    .line 391
    .line 392
    .line 393
    :goto_5
    move v3, v4

    .line 394
    move v14, v6

    .line 395
    goto/16 :goto_8

    .line 396
    .line 397
    :cond_a
    move v6, v3

    .line 398
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 399
    .line 400
    add-int/lit8 v4, v6, 0x1

    .line 401
    .line 402
    aget v3, v3, v6

    .line 403
    .line 404
    iget-object v5, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 405
    .line 406
    add-int/lit8 v6, v14, 0x1

    .line 407
    .line 408
    aget-object v5, v5, v14

    .line 409
    .line 410
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 411
    .line 412
    .line 413
    check-cast v5, Lcom/facebook/react/bridge/ReadableMap;

    .line 414
    .line 415
    invoke-virtual {v2, v3, v5}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->updateProps(ILcom/facebook/react/bridge/ReadableMap;)V

    .line 416
    .line 417
    .line 418
    goto :goto_5

    .line 419
    :cond_b
    move v6, v3

    .line 420
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 421
    .line 422
    add-int/lit8 v4, v6, 0x1

    .line 423
    .line 424
    aget v5, v3, v6

    .line 425
    .line 426
    add-int/lit8 v7, v6, 0x2

    .line 427
    .line 428
    aget v4, v3, v4

    .line 429
    .line 430
    add-int/lit8 v6, v6, 0x3

    .line 431
    .line 432
    aget v3, v3, v7

    .line 433
    .line 434
    invoke-virtual {v2, v5, v4, v3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->removeViewAt(III)V

    .line 435
    .line 436
    .line 437
    goto :goto_4

    .line 438
    :cond_c
    move v6, v3

    .line 439
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 440
    .line 441
    add-int/lit8 v4, v6, 0x1

    .line 442
    .line 443
    aget v5, v3, v6

    .line 444
    .line 445
    add-int/lit8 v7, v6, 0x2

    .line 446
    .line 447
    aget v4, v3, v4

    .line 448
    .line 449
    add-int/lit8 v6, v6, 0x3

    .line 450
    .line 451
    aget v3, v3, v7

    .line 452
    .line 453
    invoke-virtual {v2, v4, v5, v3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->addViewAt(III)V

    .line 454
    .line 455
    .line 456
    goto/16 :goto_4

    .line 457
    .line 458
    :cond_d
    move v6, v3

    .line 459
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 460
    .line 461
    add-int/lit8 v4, v6, 0x1

    .line 462
    .line 463
    aget v3, v3, v6

    .line 464
    .line 465
    invoke-virtual {v2, v3}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->deleteView(I)V

    .line 466
    .line 467
    .line 468
    move v3, v4

    .line 469
    goto :goto_8

    .line 470
    :cond_e
    move v6, v3

    .line 471
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 472
    .line 473
    add-int/lit8 v4, v14, 0x1

    .line 474
    .line 475
    aget-object v3, v3, v14

    .line 476
    .line 477
    check-cast v3, Ljava/lang/String;

    .line 478
    .line 479
    if-nez v3, :cond_f

    .line 480
    .line 481
    const-string v3, ""

    .line 482
    .line 483
    :cond_f
    invoke-static {v3}, Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;->getFabricComponentName(Ljava/lang/String;)Ljava/lang/String;

    .line 484
    .line 485
    .line 486
    move-result-object v3

    .line 487
    iget-object v5, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 488
    .line 489
    add-int/lit8 v7, v6, 0x1

    .line 490
    .line 491
    aget v5, v5, v6

    .line 492
    .line 493
    iget-object v8, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 494
    .line 495
    add-int/lit8 v9, v14, 0x2

    .line 496
    .line 497
    aget-object v4, v8, v4

    .line 498
    .line 499
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 500
    .line 501
    .line 502
    check-cast v4, Lcom/facebook/react/bridge/ReadableMap;

    .line 503
    .line 504
    iget-object v8, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 505
    .line 506
    add-int/lit8 v10, v14, 0x3

    .line 507
    .line 508
    aget-object v9, v8, v9

    .line 509
    .line 510
    check-cast v9, Lcom/facebook/react/uimanager/StateWrapper;

    .line 511
    .line 512
    add-int/lit8 v14, v14, 0x4

    .line 513
    .line 514
    aget-object v8, v8, v10

    .line 515
    .line 516
    check-cast v8, Lcom/facebook/react/fabric/events/EventEmitterWrapper;

    .line 517
    .line 518
    iget-object v10, v0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 519
    .line 520
    add-int/lit8 v16, v6, 0x2

    .line 521
    .line 522
    aget v6, v10, v7

    .line 523
    .line 524
    move-object v7, v8

    .line 525
    if-ne v6, v12, :cond_10

    .line 526
    .line 527
    move v8, v12

    .line 528
    :goto_6
    move v6, v5

    .line 529
    move-object v5, v4

    .line 530
    move v4, v6

    .line 531
    move-object v6, v9

    .line 532
    goto :goto_7

    .line 533
    :cond_10
    move v8, v1

    .line 534
    goto :goto_6

    .line 535
    :goto_7
    invoke-virtual/range {v2 .. v8}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->createView$ReactAndroid(Ljava/lang/String;ILcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/uimanager/StateWrapper;Lcom/facebook/react/fabric/events/EventEmitterWrapper;Z)V

    .line 536
    .line 537
    .line 538
    move/from16 v3, v16

    .line 539
    .line 540
    :goto_8
    add-int/lit8 v15, v15, 0x1

    .line 541
    .line 542
    goto/16 :goto_2

    .line 543
    .line 544
    :cond_11
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 545
    .line 546
    .line 547
    move v4, v14

    .line 548
    goto/16 :goto_0

    .line 549
    .line 550
    :cond_12
    invoke-direct {v0}, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->endMarkers()V

    .line 551
    .line 552
    .line 553
    return-void
.end method

.method public getSurfaceId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->surfaceId:I

    .line 2
    .line 3
    return p0
.end method

.method public isBatchEmpty()Z
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBufferLen:I

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 25

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    const-string v2, ""

    .line 4
    .line 5
    const-string v3, "IntBufferBatchMountItem"

    .line 6
    .line 7
    :try_start_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 10
    .line 11
    .line 12
    sget-object v5, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 13
    .line 14
    const-string v6, "IntBufferBatchMountItem [surface:%d]:\n"

    .line 15
    .line 16
    iget v7, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->surfaceId:I

    .line 17
    .line 18
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object v7

    .line 22
    filled-new-array {v7}, [Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v7

    .line 26
    const/4 v8, 0x1

    .line 27
    invoke-static {v7, v8}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v7

    .line 31
    invoke-static {v5, v6, v7}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v5

    .line 35
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const/4 v5, 0x0

    .line 39
    const/4 v6, 0x0

    .line 40
    :cond_0
    iget v7, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBufferLen:I

    .line 41
    .line 42
    if-ge v5, v7, :cond_11

    .line 43
    .line 44
    iget-object v7, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 45
    .line 46
    add-int/lit8 v9, v5, 0x1

    .line 47
    .line 48
    aget v10, v7, v5

    .line 49
    .line 50
    and-int/lit8 v11, v10, -0x2

    .line 51
    .line 52
    and-int/2addr v10, v8

    .line 53
    if-eqz v10, :cond_1

    .line 54
    .line 55
    add-int/lit8 v5, v5, 0x2

    .line 56
    .line 57
    aget v7, v7, v9
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 58
    .line 59
    move v9, v5

    .line 60
    goto :goto_0

    .line 61
    :cond_1
    move v7, v8

    .line 62
    :goto_0
    move v5, v9

    .line 63
    const/4 v9, 0x0

    .line 64
    :goto_1
    if-ge v9, v7, :cond_0

    .line 65
    .line 66
    const/4 v10, 0x3

    .line 67
    const/4 v12, 0x2

    .line 68
    if-eq v11, v12, :cond_f

    .line 69
    .line 70
    const/4 v13, 0x4

    .line 71
    if-eq v11, v13, :cond_e

    .line 72
    .line 73
    const/16 v13, 0x8

    .line 74
    .line 75
    if-eq v11, v13, :cond_d

    .line 76
    .line 77
    const/16 v14, 0x10

    .line 78
    .line 79
    if-eq v11, v14, :cond_c

    .line 80
    .line 81
    const/16 v10, 0x20

    .line 82
    .line 83
    const-string v14, "<hidden>"

    .line 84
    .line 85
    const-string v15, "<null>"

    .line 86
    .line 87
    if-eq v11, v10, :cond_9

    .line 88
    .line 89
    const/16 v10, 0x40

    .line 90
    .line 91
    if-eq v11, v10, :cond_6

    .line 92
    .line 93
    const/16 v10, 0x80

    .line 94
    .line 95
    if-eq v11, v10, :cond_5

    .line 96
    .line 97
    const/16 v10, 0x100

    .line 98
    .line 99
    if-eq v11, v10, :cond_4

    .line 100
    .line 101
    const/16 v10, 0x200

    .line 102
    .line 103
    if-eq v11, v10, :cond_3

    .line 104
    .line 105
    const/16 v10, 0x400

    .line 106
    .line 107
    if-ne v11, v10, :cond_2

    .line 108
    .line 109
    :try_start_1
    sget-object v10, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 110
    .line 111
    const-string v13, "UPDATE OVERFLOWINSET [%d]: left:%d top:%d right:%d bottom:%d\n"

    .line 112
    .line 113
    iget-object v14, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 114
    .line 115
    add-int/lit8 v15, v5, 0x1

    .line 116
    .line 117
    aget v14, v14, v5

    .line 118
    .line 119
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 120
    .line 121
    .line 122
    move-result-object v14

    .line 123
    iget-object v4, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 124
    .line 125
    add-int/lit8 v16, v5, 0x2

    .line 126
    .line 127
    aget v4, v4, v15

    .line 128
    .line 129
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 130
    .line 131
    .line 132
    move-result-object v4

    .line 133
    iget-object v15, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 134
    .line 135
    add-int/lit8 v17, v5, 0x3

    .line 136
    .line 137
    aget v15, v15, v16

    .line 138
    .line 139
    invoke-static {v15}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 140
    .line 141
    .line 142
    move-result-object v15

    .line 143
    iget-object v8, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 144
    .line 145
    add-int/lit8 v18, v5, 0x4

    .line 146
    .line 147
    aget v8, v8, v17

    .line 148
    .line 149
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 150
    .line 151
    .line 152
    move-result-object v8

    .line 153
    iget-object v12, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 154
    .line 155
    add-int/lit8 v5, v5, 0x5

    .line 156
    .line 157
    aget v12, v12, v18

    .line 158
    .line 159
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 160
    .line 161
    .line 162
    move-result-object v12

    .line 163
    filled-new-array {v14, v4, v15, v8, v12}, [Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object v4

    .line 167
    const/4 v8, 0x5

    .line 168
    invoke-static {v4, v8}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object v4

    .line 172
    invoke-static {v10, v13, v4}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object v4

    .line 176
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 177
    .line 178
    .line 179
    goto/16 :goto_4

    .line 180
    .line 181
    :cond_2
    new-instance v4, Ljava/lang/StringBuilder;

    .line 182
    .line 183
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 184
    .line 185
    .line 186
    const-string v6, "String so far: "

    .line 187
    .line 188
    invoke-virtual {v4, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 189
    .line 190
    .line 191
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 192
    .line 193
    .line 194
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 195
    .line 196
    .line 197
    move-result-object v0

    .line 198
    invoke-static {v3, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 199
    .line 200
    .line 201
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 202
    .line 203
    new-instance v4, Ljava/lang/StringBuilder;

    .line 204
    .line 205
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 206
    .line 207
    .line 208
    const-string v6, "Invalid type argument to IntBufferBatchMountItem: "

    .line 209
    .line 210
    invoke-virtual {v4, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 211
    .line 212
    .line 213
    invoke-virtual {v4, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 214
    .line 215
    .line 216
    const-string v6, " at index: "

    .line 217
    .line 218
    invoke-virtual {v4, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 219
    .line 220
    .line 221
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 222
    .line 223
    .line 224
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object v4

    .line 228
    invoke-direct {v0, v4}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 229
    .line 230
    .line 231
    throw v0

    .line 232
    :cond_3
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 233
    .line 234
    const-string v8, "UPDATE PADDING [%d]: top:%d right:%d bottom:%d left:%d\n"

    .line 235
    .line 236
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 237
    .line 238
    add-int/lit8 v12, v5, 0x1

    .line 239
    .line 240
    aget v10, v10, v5

    .line 241
    .line 242
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 243
    .line 244
    .line 245
    move-result-object v10

    .line 246
    iget-object v13, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 247
    .line 248
    add-int/lit8 v14, v5, 0x2

    .line 249
    .line 250
    aget v12, v13, v12

    .line 251
    .line 252
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 253
    .line 254
    .line 255
    move-result-object v12

    .line 256
    iget-object v13, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 257
    .line 258
    add-int/lit8 v15, v5, 0x3

    .line 259
    .line 260
    aget v13, v13, v14

    .line 261
    .line 262
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 263
    .line 264
    .line 265
    move-result-object v13

    .line 266
    iget-object v14, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 267
    .line 268
    add-int/lit8 v18, v5, 0x4

    .line 269
    .line 270
    aget v14, v14, v15

    .line 271
    .line 272
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 273
    .line 274
    .line 275
    move-result-object v14

    .line 276
    iget-object v15, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 277
    .line 278
    add-int/lit8 v5, v5, 0x5

    .line 279
    .line 280
    aget v15, v15, v18

    .line 281
    .line 282
    invoke-static {v15}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 283
    .line 284
    .line 285
    move-result-object v15

    .line 286
    filled-new-array {v10, v12, v13, v14, v15}, [Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    move-result-object v10

    .line 290
    const/4 v12, 0x5

    .line 291
    invoke-static {v10, v12}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 292
    .line 293
    .line 294
    move-result-object v10

    .line 295
    invoke-static {v4, v8, v10}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 296
    .line 297
    .line 298
    move-result-object v4

    .line 299
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 300
    .line 301
    .line 302
    goto/16 :goto_4

    .line 303
    .line 304
    :cond_4
    add-int/lit8 v6, v6, 0x1

    .line 305
    .line 306
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 307
    .line 308
    const-string v8, "UPDATE EVENTEMITTER [%d]\n"

    .line 309
    .line 310
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 311
    .line 312
    add-int/lit8 v12, v5, 0x1

    .line 313
    .line 314
    aget v5, v10, v5

    .line 315
    .line 316
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 317
    .line 318
    .line 319
    move-result-object v5

    .line 320
    filled-new-array {v5}, [Ljava/lang/Object;

    .line 321
    .line 322
    .line 323
    move-result-object v5

    .line 324
    const/4 v10, 0x1

    .line 325
    invoke-static {v5, v10}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 326
    .line 327
    .line 328
    move-result-object v5

    .line 329
    invoke-static {v4, v8, v5}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 330
    .line 331
    .line 332
    move-result-object v4

    .line 333
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 334
    .line 335
    .line 336
    goto/16 :goto_3

    .line 337
    .line 338
    :cond_5
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 339
    .line 340
    const-string v8, "UPDATE LAYOUT [%d]->[%d]: x:%d y:%d w:%d h:%d displayType:%d layoutDirection:%d\n"

    .line 341
    .line 342
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 343
    .line 344
    add-int/lit8 v12, v5, 0x1

    .line 345
    .line 346
    aget v10, v10, v5

    .line 347
    .line 348
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 349
    .line 350
    .line 351
    move-result-object v17

    .line 352
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 353
    .line 354
    add-int/lit8 v14, v5, 0x2

    .line 355
    .line 356
    aget v10, v10, v12

    .line 357
    .line 358
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 359
    .line 360
    .line 361
    move-result-object v18

    .line 362
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 363
    .line 364
    add-int/lit8 v12, v5, 0x3

    .line 365
    .line 366
    aget v10, v10, v14

    .line 367
    .line 368
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 369
    .line 370
    .line 371
    move-result-object v19

    .line 372
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 373
    .line 374
    add-int/lit8 v14, v5, 0x4

    .line 375
    .line 376
    aget v10, v10, v12

    .line 377
    .line 378
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 379
    .line 380
    .line 381
    move-result-object v20

    .line 382
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 383
    .line 384
    add-int/lit8 v12, v5, 0x5

    .line 385
    .line 386
    aget v10, v10, v14

    .line 387
    .line 388
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 389
    .line 390
    .line 391
    move-result-object v21

    .line 392
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 393
    .line 394
    add-int/lit8 v14, v5, 0x6

    .line 395
    .line 396
    aget v10, v10, v12

    .line 397
    .line 398
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 399
    .line 400
    .line 401
    move-result-object v22

    .line 402
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 403
    .line 404
    add-int/lit8 v12, v5, 0x7

    .line 405
    .line 406
    aget v10, v10, v14

    .line 407
    .line 408
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 409
    .line 410
    .line 411
    move-result-object v23

    .line 412
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 413
    .line 414
    add-int/lit8 v5, v5, 0x8

    .line 415
    .line 416
    aget v10, v10, v12

    .line 417
    .line 418
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 419
    .line 420
    .line 421
    move-result-object v24

    .line 422
    filled-new-array/range {v17 .. v24}, [Ljava/lang/Object;

    .line 423
    .line 424
    .line 425
    move-result-object v10

    .line 426
    invoke-static {v10, v13}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 427
    .line 428
    .line 429
    move-result-object v10

    .line 430
    invoke-static {v4, v8, v10}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 431
    .line 432
    .line 433
    move-result-object v4

    .line 434
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 435
    .line 436
    .line 437
    goto/16 :goto_4

    .line 438
    .line 439
    :cond_6
    iget-object v4, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 440
    .line 441
    add-int/lit8 v8, v6, 0x1

    .line 442
    .line 443
    aget-object v4, v4, v6

    .line 444
    .line 445
    check-cast v4, Lcom/facebook/react/uimanager/StateWrapper;

    .line 446
    .line 447
    sget-boolean v6, Lcom/facebook/react/fabric/FabricUIManager;->IS_DEVELOPMENT_ENVIRONMENT:Z

    .line 448
    .line 449
    if-eqz v6, :cond_8

    .line 450
    .line 451
    if-eqz v4, :cond_7

    .line 452
    .line 453
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 454
    .line 455
    .line 456
    move-result-object v14

    .line 457
    if-nez v14, :cond_8

    .line 458
    .line 459
    :cond_7
    move-object v14, v15

    .line 460
    :cond_8
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 461
    .line 462
    const-string v6, "UPDATE STATE [%d]: %s\n"

    .line 463
    .line 464
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 465
    .line 466
    add-int/lit8 v13, v5, 0x1

    .line 467
    .line 468
    aget v5, v10, v5

    .line 469
    .line 470
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 471
    .line 472
    .line 473
    move-result-object v5

    .line 474
    filled-new-array {v5, v14}, [Ljava/lang/Object;

    .line 475
    .line 476
    .line 477
    move-result-object v5

    .line 478
    invoke-static {v5, v12}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 479
    .line 480
    .line 481
    move-result-object v5

    .line 482
    invoke-static {v4, v6, v5}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 483
    .line 484
    .line 485
    move-result-object v4

    .line 486
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 487
    .line 488
    .line 489
    goto :goto_2

    .line 490
    :cond_9
    iget-object v4, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 491
    .line 492
    add-int/lit8 v8, v6, 0x1

    .line 493
    .line 494
    aget-object v4, v4, v6

    .line 495
    .line 496
    sget-boolean v6, Lcom/facebook/react/fabric/FabricUIManager;->IS_DEVELOPMENT_ENVIRONMENT:Z

    .line 497
    .line 498
    if-eqz v6, :cond_b

    .line 499
    .line 500
    if-eqz v4, :cond_a

    .line 501
    .line 502
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 503
    .line 504
    .line 505
    move-result-object v14

    .line 506
    if-nez v14, :cond_b

    .line 507
    .line 508
    :cond_a
    move-object v14, v15

    .line 509
    :cond_b
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 510
    .line 511
    const-string v6, "UPDATE PROPS [%d]: %s\n"

    .line 512
    .line 513
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 514
    .line 515
    add-int/lit8 v13, v5, 0x1

    .line 516
    .line 517
    aget v5, v10, v5

    .line 518
    .line 519
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 520
    .line 521
    .line 522
    move-result-object v5

    .line 523
    filled-new-array {v5, v14}, [Ljava/lang/Object;

    .line 524
    .line 525
    .line 526
    move-result-object v5

    .line 527
    invoke-static {v5, v12}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 528
    .line 529
    .line 530
    move-result-object v5

    .line 531
    invoke-static {v4, v6, v5}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 532
    .line 533
    .line 534
    move-result-object v4

    .line 535
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 536
    .line 537
    .line 538
    :goto_2
    move v6, v8

    .line 539
    move v5, v13

    .line 540
    goto/16 :goto_4

    .line 541
    .line 542
    :cond_c
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 543
    .line 544
    const-string v8, "REMOVE [%d]->[%d] @%d\n"

    .line 545
    .line 546
    iget-object v12, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 547
    .line 548
    add-int/lit8 v13, v5, 0x1

    .line 549
    .line 550
    aget v12, v12, v5

    .line 551
    .line 552
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 553
    .line 554
    .line 555
    move-result-object v12

    .line 556
    iget-object v14, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 557
    .line 558
    add-int/lit8 v15, v5, 0x2

    .line 559
    .line 560
    aget v13, v14, v13

    .line 561
    .line 562
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 563
    .line 564
    .line 565
    move-result-object v13

    .line 566
    iget-object v14, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 567
    .line 568
    add-int/lit8 v5, v5, 0x3

    .line 569
    .line 570
    aget v14, v14, v15

    .line 571
    .line 572
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 573
    .line 574
    .line 575
    move-result-object v14

    .line 576
    filled-new-array {v12, v13, v14}, [Ljava/lang/Object;

    .line 577
    .line 578
    .line 579
    move-result-object v12

    .line 580
    invoke-static {v12, v10}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 581
    .line 582
    .line 583
    move-result-object v10

    .line 584
    invoke-static {v4, v8, v10}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 585
    .line 586
    .line 587
    move-result-object v4

    .line 588
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 589
    .line 590
    .line 591
    goto/16 :goto_4

    .line 592
    .line 593
    :cond_d
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 594
    .line 595
    const-string v8, "INSERT [%d]->[%d] @%d\n"

    .line 596
    .line 597
    iget-object v12, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 598
    .line 599
    add-int/lit8 v13, v5, 0x1

    .line 600
    .line 601
    aget v12, v12, v5

    .line 602
    .line 603
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 604
    .line 605
    .line 606
    move-result-object v12

    .line 607
    iget-object v14, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 608
    .line 609
    add-int/lit8 v15, v5, 0x2

    .line 610
    .line 611
    aget v13, v14, v13

    .line 612
    .line 613
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 614
    .line 615
    .line 616
    move-result-object v13

    .line 617
    iget-object v14, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 618
    .line 619
    add-int/lit8 v5, v5, 0x3

    .line 620
    .line 621
    aget v14, v14, v15

    .line 622
    .line 623
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 624
    .line 625
    .line 626
    move-result-object v14

    .line 627
    filled-new-array {v12, v13, v14}, [Ljava/lang/Object;

    .line 628
    .line 629
    .line 630
    move-result-object v12

    .line 631
    invoke-static {v12, v10}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 632
    .line 633
    .line 634
    move-result-object v10

    .line 635
    invoke-static {v4, v8, v10}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 636
    .line 637
    .line 638
    move-result-object v4

    .line 639
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 640
    .line 641
    .line 642
    goto :goto_4

    .line 643
    :cond_e
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 644
    .line 645
    const-string v8, "DELETE [%d]\n"

    .line 646
    .line 647
    iget-object v10, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 648
    .line 649
    add-int/lit8 v12, v5, 0x1

    .line 650
    .line 651
    aget v5, v10, v5

    .line 652
    .line 653
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 654
    .line 655
    .line 656
    move-result-object v5

    .line 657
    filled-new-array {v5}, [Ljava/lang/Object;

    .line 658
    .line 659
    .line 660
    move-result-object v5

    .line 661
    const/4 v13, 0x1

    .line 662
    invoke-static {v5, v13}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 663
    .line 664
    .line 665
    move-result-object v5

    .line 666
    invoke-static {v4, v8, v5}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 667
    .line 668
    .line 669
    move-result-object v4

    .line 670
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 671
    .line 672
    .line 673
    :goto_3
    move v5, v12

    .line 674
    goto :goto_4

    .line 675
    :cond_f
    iget-object v4, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 676
    .line 677
    aget-object v4, v4, v6

    .line 678
    .line 679
    check-cast v4, Ljava/lang/String;

    .line 680
    .line 681
    if-nez v4, :cond_10

    .line 682
    .line 683
    move-object v4, v2

    .line 684
    :cond_10
    invoke-static {v4}, Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;->getFabricComponentName(Ljava/lang/String;)Ljava/lang/String;

    .line 685
    .line 686
    .line 687
    move-result-object v4

    .line 688
    add-int/lit8 v6, v6, 0x4

    .line 689
    .line 690
    sget-object v8, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 691
    .line 692
    const-string v12, "CREATE [%d] - layoutable:%d - %s\n"

    .line 693
    .line 694
    iget-object v14, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 695
    .line 696
    add-int/lit8 v15, v5, 0x1

    .line 697
    .line 698
    aget v14, v14, v5

    .line 699
    .line 700
    invoke-static {v14}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 701
    .line 702
    .line 703
    move-result-object v14

    .line 704
    iget-object v13, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 705
    .line 706
    add-int/lit8 v5, v5, 0x2

    .line 707
    .line 708
    aget v13, v13, v15

    .line 709
    .line 710
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 711
    .line 712
    .line 713
    move-result-object v13

    .line 714
    filled-new-array {v14, v13, v4}, [Ljava/lang/Object;

    .line 715
    .line 716
    .line 717
    move-result-object v4

    .line 718
    invoke-static {v4, v10}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 719
    .line 720
    .line 721
    move-result-object v4

    .line 722
    invoke-static {v8, v12, v4}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 723
    .line 724
    .line 725
    move-result-object v4

    .line 726
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 727
    .line 728
    .line 729
    :goto_4
    add-int/lit8 v9, v9, 0x1

    .line 730
    .line 731
    const/4 v8, 0x1

    .line 732
    goto/16 :goto_1

    .line 733
    .line 734
    :cond_11
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 735
    .line 736
    .line 737
    move-result-object v0
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 738
    return-object v0

    .line 739
    :catch_0
    move-exception v0

    .line 740
    const-string v4, "Caught exception trying to print"

    .line 741
    .line 742
    invoke-static {v3, v4, v0}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 743
    .line 744
    .line 745
    new-instance v0, Ljava/lang/StringBuilder;

    .line 746
    .line 747
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 748
    .line 749
    .line 750
    const/4 v4, 0x0

    .line 751
    :goto_5
    iget v5, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBufferLen:I

    .line 752
    .line 753
    if-ge v4, v5, :cond_12

    .line 754
    .line 755
    iget-object v5, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->intBuffer:[I

    .line 756
    .line 757
    aget v5, v5, v4

    .line 758
    .line 759
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 760
    .line 761
    .line 762
    const-string v5, ", "

    .line 763
    .line 764
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 765
    .line 766
    .line 767
    add-int/lit8 v4, v4, 0x1

    .line 768
    .line 769
    goto :goto_5

    .line 770
    :cond_12
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 771
    .line 772
    .line 773
    move-result-object v0

    .line 774
    invoke-static {v3, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 775
    .line 776
    .line 777
    const/4 v4, 0x0

    .line 778
    :goto_6
    iget v0, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBufferLen:I

    .line 779
    .line 780
    if-ge v4, v0, :cond_14

    .line 781
    .line 782
    iget-object v0, v1, Lcom/facebook/react/fabric/mounting/mountitems/IntBufferBatchMountItem;->objBuffer:[Ljava/lang/Object;

    .line 783
    .line 784
    aget-object v0, v0, v4

    .line 785
    .line 786
    if-eqz v0, :cond_13

    .line 787
    .line 788
    invoke-static {v0}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 789
    .line 790
    .line 791
    move-result-object v0

    .line 792
    goto :goto_7

    .line 793
    :cond_13
    const-string v0, "null"

    .line 794
    .line 795
    :goto_7
    invoke-static {v3, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 796
    .line 797
    .line 798
    add-int/lit8 v4, v4, 0x1

    .line 799
    .line 800
    goto :goto_6

    .line 801
    :cond_14
    return-object v2
.end method

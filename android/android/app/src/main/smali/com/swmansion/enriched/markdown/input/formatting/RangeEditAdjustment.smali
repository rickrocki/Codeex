.class public final Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;,
        Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$WhenMappings;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;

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

.method public static synthetic a(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->adjustForEdit$lambda$0(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic adjustForEdit$default(Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;Ljava/util/List;IIILkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)V
    .locals 7

    .line 1
    and-int/lit8 p8, p7, 0x10

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    new-instance p5, Lcf1;

    .line 6
    .line 7
    const/16 p8, 0x15

    .line 8
    .line 9
    invoke-direct {p5, p8}, Lcf1;-><init>(B)V

    .line 10
    .line 11
    .line 12
    :cond_0
    move-object v5, p5

    .line 13
    and-int/lit8 p7, p7, 0x20

    .line 14
    .line 15
    if-eqz p7, :cond_1

    .line 16
    .line 17
    new-instance p6, Lcf1;

    .line 18
    .line 19
    const/16 p5, 0x16

    .line 20
    .line 21
    invoke-direct {p6, p5}, Lcf1;-><init>(B)V

    .line 22
    .line 23
    .line 24
    :cond_1
    move-object v0, p0

    .line 25
    move-object v1, p1

    .line 26
    move v2, p2

    .line 27
    move v3, p3

    .line 28
    move v4, p4

    .line 29
    move-object v6, p6

    .line 30
    invoke-virtual/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->adjustForEdit(Ljava/util/List;IIILkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method private static final adjustForEdit$lambda$0(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    return p0
.end method

.method private static final adjustForEdit$lambda$1(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    return p0
.end method

.method private static final adjustForEdit$lambda$2(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-interface {p0}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    sub-int/2addr v0, p0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    return p0

    .line 17
    :cond_0
    const/4 p0, 0x0

    .line 18
    return p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->adjustForEdit$lambda$2(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->adjustForEdit$lambda$1(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final classifyOverlap(IIII)Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;
    .locals 0

    .line 1
    if-gt p2, p3, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;->BEFORE_EDIT:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    if-lt p1, p4, :cond_1

    .line 7
    .line 8
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;->AFTER_EDIT:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;

    .line 9
    .line 10
    return-object p0

    .line 11
    :cond_1
    if-lt p1, p3, :cond_3

    .line 12
    .line 13
    if-gt p2, p4, :cond_2

    .line 14
    .line 15
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;->FULLY_DELETED:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;

    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_2
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;->CLIPPED_START:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_3
    if-le p2, p4, :cond_4

    .line 22
    .line 23
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;->DELETED_INSIDE:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;

    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_4
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;->CLIPPED_END:Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;

    .line 27
    .line 28
    return-object p0
.end method


# virtual methods
.method public final adjustForEdit(Ljava/util/List;IIILkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    .locals 13
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T::",
            "Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;",
            ">(",
            "Ljava/util/List<",
            "TT;>;III",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    if-nez p3, :cond_0

    .line 11
    .line 12
    if-nez p4, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    add-int v1, p2, p3

    .line 16
    .line 17
    new-instance v2, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    const/4 v4, 0x0

    .line 27
    move v5, v4

    .line 28
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v6

    .line 32
    if-eqz v6, :cond_9

    .line 33
    .line 34
    add-int/lit8 v6, v5, 0x1

    .line 35
    .line 36
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v7

    .line 40
    check-cast v7, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;

    .line 41
    .line 42
    if-lez p3, :cond_5

    .line 43
    .line 44
    if-lez p4, :cond_1

    .line 45
    .line 46
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 47
    .line 48
    .line 49
    move-result v8

    .line 50
    if-ne v8, p2, :cond_1

    .line 51
    .line 52
    move-object/from16 v8, p5

    .line 53
    .line 54
    invoke-interface {v8, v7}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v9

    .line 58
    check-cast v9, Ljava/lang/Boolean;

    .line 59
    .line 60
    invoke-virtual {v9}, Ljava/lang/Boolean;->booleanValue()Z

    .line 61
    .line 62
    .line 63
    move-result v9

    .line 64
    if-eqz v9, :cond_1

    .line 65
    .line 66
    const/4 v9, 0x1

    .line 67
    goto :goto_1

    .line 68
    :cond_1
    move v9, v4

    .line 69
    :goto_1
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 70
    .line 71
    .line 72
    move-result v10

    .line 73
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 74
    .line 75
    .line 76
    move-result v11

    .line 77
    invoke-direct {p0, v10, v11, p2, v1}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->classifyOverlap(IIII)Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$EditOverlap;

    .line 78
    .line 79
    .line 80
    move-result-object v10

    .line 81
    sget-object v11, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 82
    .line 83
    invoke-virtual {v10}, Ljava/lang/Enum;->ordinal()I

    .line 84
    .line 85
    .line 86
    move-result v12

    .line 87
    aget v11, v11, v12

    .line 88
    .line 89
    packed-switch v11, :pswitch_data_0

    .line 90
    .line 91
    .line 92
    invoke-static {v10}, Loy3;->c(Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    const/4 p0, 0x0

    .line 96
    throw p0

    .line 97
    :pswitch_0
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 98
    .line 99
    .line 100
    move-result v10

    .line 101
    sub-int v10, v1, v10

    .line 102
    .line 103
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 104
    .line 105
    .line 106
    move-result v11

    .line 107
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 108
    .line 109
    .line 110
    move-result v12

    .line 111
    sub-int/2addr v11, v12

    .line 112
    sub-int/2addr v11, v10

    .line 113
    if-eqz v9, :cond_2

    .line 114
    .line 115
    invoke-interface {v7, p2}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setStart(I)V

    .line 116
    .line 117
    .line 118
    add-int v5, p2, p4

    .line 119
    .line 120
    add-int/2addr v5, v11

    .line 121
    invoke-interface {v7, v5}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 122
    .line 123
    .line 124
    goto/16 :goto_3

    .line 125
    .line 126
    :cond_2
    add-int v9, p2, p4

    .line 127
    .line 128
    invoke-interface {v7, v9}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setStart(I)V

    .line 129
    .line 130
    .line 131
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 132
    .line 133
    .line 134
    move-result v9

    .line 135
    add-int/2addr v9, v11

    .line 136
    invoke-interface {v7, v9}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 137
    .line 138
    .line 139
    if-nez v11, :cond_8

    .line 140
    .line 141
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 142
    .line 143
    .line 144
    move-result-object v5

    .line 145
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    goto/16 :goto_3

    .line 149
    .line 150
    :pswitch_1
    add-int v9, p2, p4

    .line 151
    .line 152
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 153
    .line 154
    .line 155
    move-result v10

    .line 156
    if-le v9, v10, :cond_3

    .line 157
    .line 158
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 159
    .line 160
    .line 161
    move-result v10

    .line 162
    sub-int/2addr v9, v10

    .line 163
    goto :goto_2

    .line 164
    :cond_3
    move v9, v4

    .line 165
    :goto_2
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 166
    .line 167
    .line 168
    move-result v10

    .line 169
    add-int/2addr v10, v9

    .line 170
    invoke-interface {v7, v10}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 171
    .line 172
    .line 173
    if-nez v9, :cond_8

    .line 174
    .line 175
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 176
    .line 177
    .line 178
    move-result-object v5

    .line 179
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 180
    .line 181
    .line 182
    goto/16 :goto_3

    .line 183
    .line 184
    :pswitch_2
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 185
    .line 186
    .line 187
    move-result v5

    .line 188
    sub-int v5, v5, p3

    .line 189
    .line 190
    add-int v5, v5, p4

    .line 191
    .line 192
    invoke-interface {v7, v5}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 193
    .line 194
    .line 195
    goto/16 :goto_3

    .line 196
    .line 197
    :pswitch_3
    if-eqz v9, :cond_4

    .line 198
    .line 199
    invoke-interface {v7, p2}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setStart(I)V

    .line 200
    .line 201
    .line 202
    add-int v5, p2, p4

    .line 203
    .line 204
    invoke-interface {v7, v5}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 205
    .line 206
    .line 207
    goto :goto_3

    .line 208
    :cond_4
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 209
    .line 210
    .line 211
    move-result-object v5

    .line 212
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 213
    .line 214
    .line 215
    goto :goto_3

    .line 216
    :pswitch_4
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 217
    .line 218
    .line 219
    move-result v5

    .line 220
    sub-int v5, v5, p3

    .line 221
    .line 222
    add-int v5, v5, p4

    .line 223
    .line 224
    invoke-interface {v7, v5}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setStart(I)V

    .line 225
    .line 226
    .line 227
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 228
    .line 229
    .line 230
    move-result v5

    .line 231
    sub-int v5, v5, p3

    .line 232
    .line 233
    add-int v5, v5, p4

    .line 234
    .line 235
    invoke-interface {v7, v5}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 236
    .line 237
    .line 238
    goto :goto_3

    .line 239
    :cond_5
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 240
    .line 241
    .line 242
    move-result v5

    .line 243
    if-ne v5, p2, :cond_6

    .line 244
    .line 245
    move-object/from16 v5, p6

    .line 246
    .line 247
    invoke-interface {v5, v7}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 248
    .line 249
    .line 250
    move-result-object v9

    .line 251
    check-cast v9, Ljava/lang/Boolean;

    .line 252
    .line 253
    invoke-virtual {v9}, Ljava/lang/Boolean;->booleanValue()Z

    .line 254
    .line 255
    .line 256
    move-result v9

    .line 257
    if-eqz v9, :cond_6

    .line 258
    .line 259
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 260
    .line 261
    .line 262
    move-result v9

    .line 263
    add-int v9, v9, p4

    .line 264
    .line 265
    invoke-interface {v7, v9}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 266
    .line 267
    .line 268
    goto :goto_3

    .line 269
    :cond_6
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 270
    .line 271
    .line 272
    move-result v9

    .line 273
    if-lt v9, p2, :cond_7

    .line 274
    .line 275
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 276
    .line 277
    .line 278
    move-result v9

    .line 279
    add-int v9, v9, p4

    .line 280
    .line 281
    invoke-interface {v7, v9}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setStart(I)V

    .line 282
    .line 283
    .line 284
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 285
    .line 286
    .line 287
    move-result v9

    .line 288
    add-int v9, v9, p4

    .line 289
    .line 290
    invoke-interface {v7, v9}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 291
    .line 292
    .line 293
    goto :goto_3

    .line 294
    :cond_7
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getStart()I

    .line 295
    .line 296
    .line 297
    move-result v9

    .line 298
    if-le p2, v9, :cond_8

    .line 299
    .line 300
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 301
    .line 302
    .line 303
    move-result v9

    .line 304
    if-ge p2, v9, :cond_8

    .line 305
    .line 306
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->getEnd()I

    .line 307
    .line 308
    .line 309
    move-result v9

    .line 310
    add-int v9, v9, p4

    .line 311
    .line 312
    invoke-interface {v7, v9}, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;->setEnd(I)V

    .line 313
    .line 314
    .line 315
    :cond_8
    :goto_3
    :pswitch_5
    move v5, v6

    .line 316
    goto/16 :goto_0

    .line 317
    .line 318
    :cond_9
    invoke-static {v2}, Lp20;->N(Ljava/lang/Iterable;)Ljava/util/List;

    .line 319
    .line 320
    .line 321
    move-result-object p0

    .line 322
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 323
    .line 324
    .line 325
    move-result-object p0

    .line 326
    :goto_4
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 327
    .line 328
    .line 329
    move-result v0

    .line 330
    if-eqz v0, :cond_a

    .line 331
    .line 332
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 333
    .line 334
    .line 335
    move-result-object v0

    .line 336
    check-cast v0, Ljava/lang/Number;

    .line 337
    .line 338
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 339
    .line 340
    .line 341
    move-result v0

    .line 342
    invoke-interface {p1, v0}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 343
    .line 344
    .line 345
    goto :goto_4

    .line 346
    :cond_a
    new-instance p0, Lcf1;

    .line 347
    .line 348
    const/16 v0, 0x17

    .line 349
    .line 350
    invoke-direct {p0, v0}, Lcf1;-><init>(B)V

    .line 351
    .line 352
    .line 353
    invoke-static {p1, p0}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 354
    .line 355
    .line 356
    return-void

    .line 357
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

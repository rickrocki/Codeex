.class public final Lcom/dsh/mobile/ScrollAnchorModuleKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final SKIP_READING_FRAME_MS:J = 0x258L


# direct methods
.method public static final readingDelta(Ljava/util/List;Ljava/util/List;DDDZ)D
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/ReadingPoint;",
            ">;",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/ReadingPoint;",
            ">;DDDZ)D"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-wide/16 v0, 0x0

    .line 8
    .line 9
    if-eqz p8, :cond_0

    .line 10
    .line 11
    cmpg-double p6, p2, p6

    .line 12
    .line 13
    if-gtz p6, :cond_0

    .line 14
    .line 15
    return-wide v0

    .line 16
    :cond_0
    const-wide/high16 p6, 0x4000000000000000L    # 2.0

    .line 17
    .line 18
    div-double/2addr p4, p6

    .line 19
    add-double/2addr p4, p2

    .line 20
    new-instance p2, Ljava/util/ArrayList;

    .line 21
    .line 22
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 23
    .line 24
    .line 25
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    :cond_1
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 30
    .line 31
    .line 32
    move-result p3

    .line 33
    if-eqz p3, :cond_2

    .line 34
    .line 35
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p3

    .line 39
    move-object p6, p3

    .line 40
    check-cast p6, Lcom/dsh/mobile/ReadingPoint;

    .line 41
    .line 42
    invoke-virtual {p6}, Lcom/dsh/mobile/ReadingPoint;->getFooter()Z

    .line 43
    .line 44
    .line 45
    move-result p6

    .line 46
    if-nez p6, :cond_1

    .line 47
    .line 48
    invoke-interface {p2, p3}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_2
    new-instance p0, Ljava/util/ArrayList;

    .line 53
    .line 54
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 55
    .line 56
    .line 57
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 58
    .line 59
    .line 60
    move-result p3

    .line 61
    const/4 p6, 0x0

    .line 62
    :cond_3
    :goto_1
    const/4 p7, 0x0

    .line 63
    if-ge p6, p3, :cond_7

    .line 64
    .line 65
    invoke-virtual {p2, p6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object p8

    .line 69
    add-int/lit8 p6, p6, 0x1

    .line 70
    .line 71
    check-cast p8, Lcom/dsh/mobile/ReadingPoint;

    .line 72
    .line 73
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 74
    .line 75
    .line 76
    move-result-object v2

    .line 77
    :cond_4
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 78
    .line 79
    .line 80
    move-result v3

    .line 81
    if-eqz v3, :cond_5

    .line 82
    .line 83
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v3

    .line 87
    move-object v4, v3

    .line 88
    check-cast v4, Lcom/dsh/mobile/ReadingPoint;

    .line 89
    .line 90
    invoke-virtual {v4}, Lcom/dsh/mobile/ReadingPoint;->getFooter()Z

    .line 91
    .line 92
    .line 93
    move-result v5

    .line 94
    if-nez v5, :cond_4

    .line 95
    .line 96
    invoke-virtual {v4}, Lcom/dsh/mobile/ReadingPoint;->getKey()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v4

    .line 100
    invoke-virtual {p8}, Lcom/dsh/mobile/ReadingPoint;->getKey()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v5

    .line 104
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    move-result v4

    .line 108
    if-eqz v4, :cond_4

    .line 109
    .line 110
    goto :goto_2

    .line 111
    :cond_5
    move-object v3, p7

    .line 112
    :goto_2
    check-cast v3, Lcom/dsh/mobile/ReadingPoint;

    .line 113
    .line 114
    if-eqz v3, :cond_6

    .line 115
    .line 116
    new-instance p7, Li12;

    .line 117
    .line 118
    invoke-direct {p7, p8, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    :cond_6
    if-eqz p7, :cond_3

    .line 122
    .line 123
    invoke-interface {p0, p7}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 124
    .line 125
    .line 126
    goto :goto_1

    .line 127
    :cond_7
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 132
    .line 133
    .line 134
    move-result p1

    .line 135
    if-eqz p1, :cond_a

    .line 136
    .line 137
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object p7

    .line 141
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 142
    .line 143
    .line 144
    move-result p1

    .line 145
    if-eqz p1, :cond_a

    .line 146
    .line 147
    move-object p1, p7

    .line 148
    check-cast p1, Li12;

    .line 149
    .line 150
    iget-object p1, p1, Li12;->W:Ljava/lang/Object;

    .line 151
    .line 152
    check-cast p1, Lcom/dsh/mobile/ReadingPoint;

    .line 153
    .line 154
    invoke-virtual {p1}, Lcom/dsh/mobile/ReadingPoint;->getNear()D

    .line 155
    .line 156
    .line 157
    move-result-wide p2

    .line 158
    sub-double/2addr p2, p4

    .line 159
    invoke-virtual {p1}, Lcom/dsh/mobile/ReadingPoint;->getFar()D

    .line 160
    .line 161
    .line 162
    move-result-wide v2

    .line 163
    sub-double v2, p4, v2

    .line 164
    .line 165
    invoke-static {v2, v3, v0, v1}, Ljava/lang/Math;->max(DD)D

    .line 166
    .line 167
    .line 168
    move-result-wide v2

    .line 169
    invoke-static {p2, p3, v2, v3}, Ljava/lang/Math;->max(DD)D

    .line 170
    .line 171
    .line 172
    move-result-wide p1

    .line 173
    :cond_8
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 174
    .line 175
    .line 176
    move-result-object p3

    .line 177
    move-object p6, p3

    .line 178
    check-cast p6, Li12;

    .line 179
    .line 180
    iget-object p6, p6, Li12;->W:Ljava/lang/Object;

    .line 181
    .line 182
    check-cast p6, Lcom/dsh/mobile/ReadingPoint;

    .line 183
    .line 184
    invoke-virtual {p6}, Lcom/dsh/mobile/ReadingPoint;->getNear()D

    .line 185
    .line 186
    .line 187
    move-result-wide v2

    .line 188
    sub-double/2addr v2, p4

    .line 189
    invoke-virtual {p6}, Lcom/dsh/mobile/ReadingPoint;->getFar()D

    .line 190
    .line 191
    .line 192
    move-result-wide v4

    .line 193
    sub-double v4, p4, v4

    .line 194
    .line 195
    invoke-static {v4, v5, v0, v1}, Ljava/lang/Math;->max(DD)D

    .line 196
    .line 197
    .line 198
    move-result-wide v4

    .line 199
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->max(DD)D

    .line 200
    .line 201
    .line 202
    move-result-wide v2

    .line 203
    invoke-static {p1, p2, v2, v3}, Ljava/lang/Double;->compare(DD)I

    .line 204
    .line 205
    .line 206
    move-result p6

    .line 207
    if-lez p6, :cond_9

    .line 208
    .line 209
    move-object p7, p3

    .line 210
    move-wide p1, v2

    .line 211
    :cond_9
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 212
    .line 213
    .line 214
    move-result p3

    .line 215
    if-nez p3, :cond_8

    .line 216
    .line 217
    :cond_a
    check-cast p7, Li12;

    .line 218
    .line 219
    if-eqz p7, :cond_b

    .line 220
    .line 221
    iget-object p0, p7, Li12;->W:Ljava/lang/Object;

    .line 222
    .line 223
    check-cast p0, Lcom/dsh/mobile/ReadingPoint;

    .line 224
    .line 225
    iget-object p1, p7, Li12;->X:Ljava/lang/Object;

    .line 226
    .line 227
    check-cast p1, Lcom/dsh/mobile/ReadingPoint;

    .line 228
    .line 229
    invoke-virtual {p1}, Lcom/dsh/mobile/ReadingPoint;->getFar()D

    .line 230
    .line 231
    .line 232
    move-result-wide p1

    .line 233
    invoke-virtual {p0}, Lcom/dsh/mobile/ReadingPoint;->getFar()D

    .line 234
    .line 235
    .line 236
    move-result-wide p3

    .line 237
    sub-double/2addr p1, p3

    .line 238
    return-wide p1

    .line 239
    :cond_b
    return-wide v0
.end method

.method public static synthetic readingDelta$default(Ljava/util/List;Ljava/util/List;DDDZILjava/lang/Object;)D
    .locals 10

    .line 1
    and-int/lit8 v0, p9, 0x20

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    move v9, v0

    .line 7
    :goto_0
    move-object v1, p0

    .line 8
    move-object v2, p1

    .line 9
    move-wide v3, p2

    .line 10
    move-wide v5, p4

    .line 11
    move-wide/from16 v7, p6

    .line 12
    .line 13
    goto :goto_1

    .line 14
    :cond_0
    move/from16 v9, p8

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :goto_1
    invoke-static/range {v1 .. v9}, Lcom/dsh/mobile/ScrollAnchorModuleKt;->readingDelta(Ljava/util/List;Ljava/util/List;DDDZ)D

    .line 18
    .line 19
    .line 20
    move-result-wide p0

    .line 21
    return-wide p0
.end method

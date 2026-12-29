.class public final Log;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldm0;


# instance fields
.field public final synthetic c:B

.field public final d:Ljava/util/HashMap;

.field public final e:Ldm0;


# direct methods
.method public constructor <init>(Ldt;Ldm0;Lf82;)V
    .locals 5

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Log;->c:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p2, p0, Log;->e:Ldm0;

    .line 8
    .line 9
    const-class v1, Landroidx/camera/video/internal/compat/quirk/ExtraSupportedQualityQuirk;

    .line 10
    .line 11
    invoke-virtual {p3, v1}, Lf82;->c(Ljava/lang/Class;)Ljava/util/ArrayList;

    .line 12
    .line 13
    .line 14
    move-result-object p3

    .line 15
    invoke-virtual {p3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-nez v1, :cond_5

    .line 20
    .line 21
    invoke-virtual {p3}, Ljava/util/ArrayList;->size()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    const/4 v2, 0x0

    .line 26
    if-ne v1, v0, :cond_0

    .line 27
    .line 28
    move v1, v0

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    move v1, v2

    .line 31
    :goto_0
    const/4 v3, 0x0

    .line 32
    invoke-static {v3, v1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p3

    .line 39
    check-cast p3, Landroidx/camera/video/internal/compat/quirk/ExtraSupportedQualityQuirk;

    .line 40
    .line 41
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    const-string p3, "motorola"

    .line 45
    .line 46
    sget-object v1, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 47
    .line 48
    invoke-virtual {p3, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 49
    .line 50
    .line 51
    move-result p3

    .line 52
    if-eqz p3, :cond_3

    .line 53
    .line 54
    const-string p3, "moto c"

    .line 55
    .line 56
    sget-object v1, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 57
    .line 58
    invoke-virtual {p3, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 59
    .line 60
    .line 61
    move-result p3

    .line 62
    if-eqz p3, :cond_3

    .line 63
    .line 64
    const-string p3, "1"

    .line 65
    .line 66
    invoke-interface {p1}, Ldt;->r()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-virtual {p3, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    move-result p1

    .line 74
    if-eqz p1, :cond_4

    .line 75
    .line 76
    const/4 p1, 0x4

    .line 77
    invoke-interface {p2, p1}, Ldm0;->a(I)Z

    .line 78
    .line 79
    .line 80
    move-result p3

    .line 81
    if-nez p3, :cond_4

    .line 82
    .line 83
    invoke-interface {p2, v0}, Ldm0;->b(I)Lfm0;

    .line 84
    .line 85
    .line 86
    move-result-object p2

    .line 87
    if-eqz p2, :cond_1

    .line 88
    .line 89
    invoke-interface {p2}, Lfm0;->d()Ljava/util/List;

    .line 90
    .line 91
    .line 92
    move-result-object p3

    .line 93
    if-eqz p3, :cond_1

    .line 94
    .line 95
    invoke-static {p3}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object p3

    .line 99
    check-cast p3, Lje;

    .line 100
    .line 101
    goto :goto_1

    .line 102
    :cond_1
    move-object p3, v3

    .line 103
    :goto_1
    if-eqz p3, :cond_4

    .line 104
    .line 105
    iget-object v1, p3, Lje;->b:Ljava/lang/String;

    .line 106
    .line 107
    invoke-static {v1}, Lq53;->a(Ljava/lang/String;)Lq62;

    .line 108
    .line 109
    .line 110
    move-result-object v1

    .line 111
    if-eqz v1, :cond_2

    .line 112
    .line 113
    iget-object v1, v1, Lq62;->a:Lr53;

    .line 114
    .line 115
    invoke-virtual {v1}, Lr53;->d()Landroid/util/Range;

    .line 116
    .line 117
    .line 118
    move-result-object v1

    .line 119
    goto :goto_2

    .line 120
    :cond_2
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 121
    .line 122
    .line 123
    move-result-object v1

    .line 124
    const v2, 0x7fffffff

    .line 125
    .line 126
    .line 127
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 128
    .line 129
    .line 130
    move-result-object v2

    .line 131
    invoke-static {v1, v2}, Landroid/util/Range;->create(Ljava/lang/Comparable;Ljava/lang/Comparable;)Landroid/util/Range;

    .line 132
    .line 133
    .line 134
    move-result-object v1

    .line 135
    :goto_2
    sget-object v2, Ldn2;->d:Landroid/util/Size;

    .line 136
    .line 137
    invoke-static {p3, v2, v1}, Ld04;->a(Lje;Landroid/util/Size;Landroid/util/Range;)Lje;

    .line 138
    .line 139
    .line 140
    move-result-object v1

    .line 141
    invoke-interface {p2}, Lfm0;->a()I

    .line 142
    .line 143
    .line 144
    move-result v3

    .line 145
    invoke-interface {p2}, Lfm0;->b()I

    .line 146
    .line 147
    .line 148
    move-result v4

    .line 149
    invoke-interface {p2}, Lfm0;->c()Ljava/util/List;

    .line 150
    .line 151
    .line 152
    move-result-object p2

    .line 153
    invoke-static {v1}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 154
    .line 155
    .line 156
    move-result-object v1

    .line 157
    invoke-static {v3, v4, p2, v1}, Lie;->f(IILjava/util/List;Ljava/util/List;)Lie;

    .line 158
    .line 159
    .line 160
    move-result-object p2

    .line 161
    new-instance v3, Ljava/util/HashMap;

    .line 162
    .line 163
    invoke-direct {v3}, Ljava/util/HashMap;-><init>()V

    .line 164
    .line 165
    .line 166
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 167
    .line 168
    .line 169
    move-result-object p1

    .line 170
    invoke-virtual {v3, p1, p2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    invoke-virtual {p3}, Lje;->a()Landroid/util/Size;

    .line 174
    .line 175
    .line 176
    move-result-object p1

    .line 177
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 178
    .line 179
    .line 180
    move-result p3

    .line 181
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 182
    .line 183
    .line 184
    move-result v1

    .line 185
    mul-int/2addr v1, p3

    .line 186
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 187
    .line 188
    .line 189
    move-result p3

    .line 190
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 191
    .line 192
    .line 193
    move-result p1

    .line 194
    mul-int/2addr p1, p3

    .line 195
    if-le v1, p1, :cond_4

    .line 196
    .line 197
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 198
    .line 199
    .line 200
    move-result-object p1

    .line 201
    invoke-virtual {v3, p1, p2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    goto :goto_3

    .line 205
    :cond_3
    sget-object v3, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 206
    .line 207
    :cond_4
    :goto_3
    if-eqz v3, :cond_5

    .line 208
    .line 209
    new-instance p1, Ljava/util/HashMap;

    .line 210
    .line 211
    invoke-direct {p1, v3}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 212
    .line 213
    .line 214
    iput-object p1, p0, Log;->d:Ljava/util/HashMap;

    .line 215
    .line 216
    :cond_5
    return-void
.end method

.method public constructor <init>(Lej0;Lq53;)V
    .locals 0

    const/4 p2, 0x0

    iput-byte p2, p0, Log;->c:B

    .line 217
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 218
    new-instance p2, Ljava/util/HashMap;

    invoke-direct {p2}, Ljava/util/HashMap;-><init>()V

    iput-object p2, p0, Log;->d:Ljava/util/HashMap;

    .line 219
    iput-object p1, p0, Log;->e:Ldm0;

    return-void
.end method


# virtual methods
.method public final a(I)Z
    .locals 3

    .line 1
    iget-byte v0, p0, Log;->c:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0, p1}, Log;->d(I)Lfm0;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    if-eqz p0, :cond_0

    .line 13
    .line 14
    move v1, v2

    .line 15
    :cond_0
    return v1

    .line 16
    :pswitch_0
    iget-object v0, p0, Log;->e:Ldm0;

    .line 17
    .line 18
    check-cast v0, Lej0;

    .line 19
    .line 20
    invoke-virtual {v0, p1}, Lej0;->a(I)Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-eqz v0, :cond_1

    .line 25
    .line 26
    invoke-virtual {p0, p1}, Log;->c(I)Lfm0;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    if-eqz p0, :cond_1

    .line 31
    .line 32
    move v1, v2

    .line 33
    :cond_1
    return v1

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final b(I)Lfm0;
    .locals 1

    .line 1
    iget-byte v0, p0, Log;->c:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, p1}, Log;->d(I)Lfm0;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    invoke-virtual {p0, p1}, Log;->c(I)Lfm0;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    nop

    .line 17
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final c(I)Lfm0;
    .locals 22

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Log;->e:Ldm0;

    .line 6
    .line 7
    check-cast v2, Lej0;

    .line 8
    .line 9
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    iget-object v0, v0, Log;->d:Ljava/util/HashMap;

    .line 14
    .line 15
    invoke-virtual {v0, v3}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    if-eqz v3, :cond_0

    .line 20
    .line 21
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    check-cast v0, Lfm0;

    .line 30
    .line 31
    return-object v0

    .line 32
    :cond_0
    invoke-virtual {v2, v1}, Lej0;->a(I)Z

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    const/4 v4, 0x0

    .line 37
    if-eqz v3, :cond_b

    .line 38
    .line 39
    invoke-virtual {v2, v1}, Lej0;->d(I)Lfm0;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    if-eqz v2, :cond_a

    .line 44
    .line 45
    new-instance v3, Ljava/util/ArrayList;

    .line 46
    .line 47
    invoke-interface {v2}, Lfm0;->d()Ljava/util/List;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    invoke-direct {v3, v5}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 52
    .line 53
    .line 54
    invoke-interface {v2}, Lfm0;->d()Ljava/util/List;

    .line 55
    .line 56
    .line 57
    move-result-object v5

    .line 58
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 59
    .line 60
    .line 61
    move-result-object v5

    .line 62
    :cond_1
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 63
    .line 64
    .line 65
    move-result v6

    .line 66
    if-eqz v6, :cond_2

    .line 67
    .line 68
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v6

    .line 72
    check-cast v6, Lje;

    .line 73
    .line 74
    iget v7, v6, Lje;->j:I

    .line 75
    .line 76
    if-nez v7, :cond_1

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_2
    move-object v6, v4

    .line 80
    :goto_0
    if-nez v6, :cond_3

    .line 81
    .line 82
    move-object v10, v4

    .line 83
    goto :goto_2

    .line 84
    :cond_3
    iget v5, v6, Lje;->a:I

    .line 85
    .line 86
    iget-object v7, v6, Lje;->b:Ljava/lang/String;

    .line 87
    .line 88
    iget v8, v6, Lje;->g:I

    .line 89
    .line 90
    iget v9, v6, Lje;->j:I

    .line 91
    .line 92
    const/4 v10, 0x1

    .line 93
    if-eq v10, v9, :cond_4

    .line 94
    .line 95
    const/4 v5, 0x5

    .line 96
    invoke-static {v5}, Lfm0;->e(I)Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v7

    .line 100
    const/4 v8, 0x2

    .line 101
    :cond_4
    move v11, v5

    .line 102
    move-object v12, v7

    .line 103
    move/from16 v17, v8

    .line 104
    .line 105
    iget v5, v6, Lje;->c:I

    .line 106
    .line 107
    iget v7, v6, Lje;->h:I

    .line 108
    .line 109
    const/16 v8, 0xa

    .line 110
    .line 111
    if-ne v8, v7, :cond_5

    .line 112
    .line 113
    move v13, v5

    .line 114
    goto :goto_1

    .line 115
    :cond_5
    new-instance v9, Landroid/util/Rational;

    .line 116
    .line 117
    invoke-direct {v9, v8, v7}, Landroid/util/Rational;-><init>(II)V

    .line 118
    .line 119
    .line 120
    int-to-double v13, v5

    .line 121
    invoke-virtual {v9}, Landroid/util/Rational;->doubleValue()D

    .line 122
    .line 123
    .line 124
    move-result-wide v15

    .line 125
    mul-double/2addr v13, v15

    .line 126
    double-to-int v9, v13

    .line 127
    const-string v13, "BackupHdrProfileEncoderProfilesProvider"

    .line 128
    .line 129
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 130
    .line 131
    .line 132
    move-result v14

    .line 133
    if-eqz v14, :cond_6

    .line 134
    .line 135
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 136
    .line 137
    .line 138
    move-result-object v5

    .line 139
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 140
    .line 141
    .line 142
    move-result-object v14

    .line 143
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 144
    .line 145
    .line 146
    move-result-object v7

    .line 147
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 148
    .line 149
    .line 150
    move-result-object v15

    .line 151
    filled-new-array {v5, v14, v7, v15}, [Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object v5

    .line 155
    const-string v7, "Base Bitrate(%dbps) * Bit Depth Ratio (%d / %d) = %d"

    .line 156
    .line 157
    invoke-static {v7, v5}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v5

    .line 161
    invoke-static {v13, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 162
    .line 163
    .line 164
    :cond_6
    move v13, v9

    .line 165
    :goto_1
    iget v14, v6, Lje;->d:I

    .line 166
    .line 167
    iget v15, v6, Lje;->e:I

    .line 168
    .line 169
    iget v5, v6, Lje;->f:I

    .line 170
    .line 171
    iget v6, v6, Lje;->i:I

    .line 172
    .line 173
    move/from16 v20, v10

    .line 174
    .line 175
    new-instance v10, Lje;

    .line 176
    .line 177
    move/from16 v16, v5

    .line 178
    .line 179
    move/from16 v19, v6

    .line 180
    .line 181
    move/from16 v18, v8

    .line 182
    .line 183
    invoke-direct/range {v10 .. v20}, Lje;-><init>(ILjava/lang/String;IIIIIIII)V

    .line 184
    .line 185
    .line 186
    :goto_2
    if-eqz v10, :cond_7

    .line 187
    .line 188
    iget-object v5, v10, Lje;->b:Ljava/lang/String;

    .line 189
    .line 190
    invoke-static {v5}, Lq53;->a(Ljava/lang/String;)Lq62;

    .line 191
    .line 192
    .line 193
    move-result-object v5

    .line 194
    if-eqz v5, :cond_7

    .line 195
    .line 196
    iget v6, v10, Lje;->e:I

    .line 197
    .line 198
    iget v7, v10, Lje;->f:I

    .line 199
    .line 200
    invoke-interface {v5, v6, v7}, Lp53;->a(II)Z

    .line 201
    .line 202
    .line 203
    move-result v6

    .line 204
    if-eqz v6, :cond_7

    .line 205
    .line 206
    iget v6, v10, Lje;->c:I

    .line 207
    .line 208
    iget-object v5, v5, Lq62;->a:Lr53;

    .line 209
    .line 210
    invoke-virtual {v5}, Lr53;->d()Landroid/util/Range;

    .line 211
    .line 212
    .line 213
    move-result-object v5

    .line 214
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 215
    .line 216
    .line 217
    move-result-object v7

    .line 218
    invoke-virtual {v5, v7}, Landroid/util/Range;->clamp(Ljava/lang/Comparable;)Ljava/lang/Comparable;

    .line 219
    .line 220
    .line 221
    move-result-object v5

    .line 222
    check-cast v5, Ljava/lang/Integer;

    .line 223
    .line 224
    invoke-virtual {v5}, Ljava/lang/Integer;->intValue()I

    .line 225
    .line 226
    .line 227
    move-result v14

    .line 228
    if-eq v14, v6, :cond_8

    .line 229
    .line 230
    iget v12, v10, Lje;->a:I

    .line 231
    .line 232
    iget-object v13, v10, Lje;->b:Ljava/lang/String;

    .line 233
    .line 234
    iget v15, v10, Lje;->d:I

    .line 235
    .line 236
    iget v5, v10, Lje;->e:I

    .line 237
    .line 238
    iget v6, v10, Lje;->f:I

    .line 239
    .line 240
    iget v7, v10, Lje;->g:I

    .line 241
    .line 242
    iget v8, v10, Lje;->h:I

    .line 243
    .line 244
    iget v9, v10, Lje;->i:I

    .line 245
    .line 246
    iget v10, v10, Lje;->j:I

    .line 247
    .line 248
    new-instance v11, Lje;

    .line 249
    .line 250
    move/from16 v16, v5

    .line 251
    .line 252
    move/from16 v17, v6

    .line 253
    .line 254
    move/from16 v18, v7

    .line 255
    .line 256
    move/from16 v19, v8

    .line 257
    .line 258
    move/from16 v20, v9

    .line 259
    .line 260
    move/from16 v21, v10

    .line 261
    .line 262
    invoke-direct/range {v11 .. v21}, Lje;-><init>(ILjava/lang/String;IIIIIIII)V

    .line 263
    .line 264
    .line 265
    move-object v10, v11

    .line 266
    goto :goto_3

    .line 267
    :cond_7
    move-object v10, v4

    .line 268
    :cond_8
    :goto_3
    if-eqz v10, :cond_9

    .line 269
    .line 270
    invoke-virtual {v3, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 271
    .line 272
    .line 273
    :cond_9
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 274
    .line 275
    .line 276
    move-result v5

    .line 277
    if-nez v5, :cond_a

    .line 278
    .line 279
    invoke-interface {v2}, Lfm0;->a()I

    .line 280
    .line 281
    .line 282
    move-result v4

    .line 283
    invoke-interface {v2}, Lfm0;->b()I

    .line 284
    .line 285
    .line 286
    move-result v5

    .line 287
    invoke-interface {v2}, Lfm0;->c()Ljava/util/List;

    .line 288
    .line 289
    .line 290
    move-result-object v2

    .line 291
    invoke-static {v4, v5, v2, v3}, Lie;->f(IILjava/util/List;Ljava/util/List;)Lie;

    .line 292
    .line 293
    .line 294
    move-result-object v4

    .line 295
    :cond_a
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 296
    .line 297
    .line 298
    move-result-object v1

    .line 299
    invoke-virtual {v0, v1, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 300
    .line 301
    .line 302
    :cond_b
    return-object v4
.end method

.method public final d(I)Lfm0;
    .locals 2

    .line 1
    iget-object v0, p0, Log;->d:Ljava/util/HashMap;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {v0, p0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    check-cast p0, Lfm0;

    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_0
    iget-object p0, p0, Log;->e:Ldm0;

    .line 27
    .line 28
    invoke-interface {p0, p1}, Ldm0;->b(I)Lfm0;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method

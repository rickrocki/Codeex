.class public final Ln21;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lyb;


# direct methods
.method public constructor <init>()V
    .locals 12

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lno2;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    const/4 v2, 0x0

    .line 8
    const/4 v3, 0x0

    .line 9
    const/4 v4, 0x0

    .line 10
    const/4 v5, 0x0

    .line 11
    const/4 v6, 0x0

    .line 12
    const/4 v7, 0x0

    .line 13
    const/4 v8, 0x0

    .line 14
    const/4 v9, 0x0

    .line 15
    const/4 v10, 0x0

    .line 16
    const/4 v11, 0x0

    .line 17
    invoke-direct/range {v0 .. v11}, Lno2;-><init>(Lb4;Lc4;Ljg;Lny3;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;)V

    .line 18
    .line 19
    .line 20
    invoke-static {v0}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    iput-object v0, p0, Ln21;->a:Lyb;

    .line 25
    .line 26
    return-void
.end method

.method public static c(Ln21;Lb4;Lc4;Ljg;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;I)V
    .locals 21

    .line 1
    move/from16 v0, p11

    .line 2
    .line 3
    and-int/lit8 v1, v0, 0x1

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move-object/from16 v1, p1

    .line 10
    .line 11
    :goto_0
    and-int/lit8 v3, v0, 0x2

    .line 12
    .line 13
    if-eqz v3, :cond_1

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    goto :goto_1

    .line 17
    :cond_1
    move-object/from16 v3, p2

    .line 18
    .line 19
    :goto_1
    and-int/lit8 v4, v0, 0x4

    .line 20
    .line 21
    if-eqz v4, :cond_2

    .line 22
    .line 23
    const/4 v4, 0x0

    .line 24
    goto :goto_2

    .line 25
    :cond_2
    move-object/from16 v4, p3

    .line 26
    .line 27
    :goto_2
    and-int/lit8 v5, v0, 0x10

    .line 28
    .line 29
    if-eqz v5, :cond_3

    .line 30
    .line 31
    const/4 v5, 0x0

    .line 32
    goto :goto_3

    .line 33
    :cond_3
    move-object/from16 v5, p4

    .line 34
    .line 35
    :goto_3
    and-int/lit8 v6, v0, 0x20

    .line 36
    .line 37
    if-eqz v6, :cond_4

    .line 38
    .line 39
    const/4 v6, 0x0

    .line 40
    goto :goto_4

    .line 41
    :cond_4
    move-object/from16 v6, p5

    .line 42
    .line 43
    :goto_4
    and-int/lit8 v7, v0, 0x40

    .line 44
    .line 45
    if-eqz v7, :cond_5

    .line 46
    .line 47
    const/4 v7, 0x0

    .line 48
    goto :goto_5

    .line 49
    :cond_5
    move-object/from16 v7, p6

    .line 50
    .line 51
    :goto_5
    and-int/lit16 v8, v0, 0x80

    .line 52
    .line 53
    if-eqz v8, :cond_6

    .line 54
    .line 55
    const/4 v8, 0x0

    .line 56
    goto :goto_6

    .line 57
    :cond_6
    move-object/from16 v8, p7

    .line 58
    .line 59
    :goto_6
    and-int/lit16 v9, v0, 0x100

    .line 60
    .line 61
    if-eqz v9, :cond_7

    .line 62
    .line 63
    const/4 v9, 0x0

    .line 64
    goto :goto_7

    .line 65
    :cond_7
    move-object/from16 v9, p8

    .line 66
    .line 67
    :goto_7
    and-int/lit16 v10, v0, 0x200

    .line 68
    .line 69
    if-eqz v10, :cond_8

    .line 70
    .line 71
    const/4 v10, 0x0

    .line 72
    goto :goto_8

    .line 73
    :cond_8
    move-object/from16 v10, p9

    .line 74
    .line 75
    :goto_8
    and-int/lit16 v0, v0, 0x400

    .line 76
    .line 77
    if-eqz v0, :cond_9

    .line 78
    .line 79
    const/4 v0, 0x0

    .line 80
    :goto_9
    move-object/from16 v11, p0

    .line 81
    .line 82
    goto :goto_a

    .line 83
    :cond_9
    move-object/from16 v0, p10

    .line 84
    .line 85
    goto :goto_9

    .line 86
    :goto_a
    iget-object v11, v11, Ln21;->a:Lyb;

    .line 87
    .line 88
    :goto_b
    iget-object v12, v11, Lyb;->a:Ljava/lang/Object;

    .line 89
    .line 90
    move-object v13, v12

    .line 91
    check-cast v13, Lno2;

    .line 92
    .line 93
    if-nez v1, :cond_a

    .line 94
    .line 95
    iget-object v14, v13, Lno2;->a:Lb4;

    .line 96
    .line 97
    goto :goto_c

    .line 98
    :cond_a
    move-object v14, v1

    .line 99
    :goto_c
    if-nez v3, :cond_b

    .line 100
    .line 101
    iget-object v15, v13, Lno2;->b:Lc4;

    .line 102
    .line 103
    goto :goto_d

    .line 104
    :cond_b
    move-object v15, v3

    .line 105
    :goto_d
    if-nez v4, :cond_c

    .line 106
    .line 107
    iget-object v2, v13, Lno2;->c:Ljg;

    .line 108
    .line 109
    goto :goto_e

    .line 110
    :cond_c
    move-object v2, v4

    .line 111
    :goto_e
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 112
    .line 113
    .line 114
    move-object/from16 v16, v0

    .line 115
    .line 116
    if-nez v5, :cond_d

    .line 117
    .line 118
    iget-object v0, v13, Lno2;->d:Lbt0;

    .line 119
    .line 120
    goto :goto_f

    .line 121
    :cond_d
    move-object v0, v5

    .line 122
    :goto_f
    if-eqz v6, :cond_f

    .line 123
    .line 124
    invoke-interface {v6}, Ljava/util/Collection;->isEmpty()Z

    .line 125
    .line 126
    .line 127
    move-result v17

    .line 128
    if-eqz v17, :cond_e

    .line 129
    .line 130
    const/16 v17, 0x0

    .line 131
    .line 132
    goto :goto_10

    .line 133
    :cond_e
    move-object/from16 v17, v6

    .line 134
    .line 135
    :goto_10
    if-eqz v17, :cond_f

    .line 136
    .line 137
    move-object/from16 p5, v0

    .line 138
    .line 139
    goto :goto_11

    .line 140
    :cond_f
    move-object/from16 p5, v0

    .line 141
    .line 142
    iget-object v0, v13, Lno2;->e:Ljava/util/List;

    .line 143
    .line 144
    move-object/from16 v17, v0

    .line 145
    .line 146
    :goto_11
    if-eqz v7, :cond_11

    .line 147
    .line 148
    invoke-interface {v7}, Ljava/util/Collection;->isEmpty()Z

    .line 149
    .line 150
    .line 151
    move-result v0

    .line 152
    if-eqz v0, :cond_10

    .line 153
    .line 154
    const/4 v0, 0x0

    .line 155
    goto :goto_12

    .line 156
    :cond_10
    move-object v0, v7

    .line 157
    :goto_12
    if-nez v0, :cond_12

    .line 158
    .line 159
    :cond_11
    iget-object v0, v13, Lno2;->f:Ljava/util/List;

    .line 160
    .line 161
    :cond_12
    if-eqz v8, :cond_14

    .line 162
    .line 163
    invoke-interface {v8}, Ljava/util/Collection;->isEmpty()Z

    .line 164
    .line 165
    .line 166
    move-result v18

    .line 167
    if-eqz v18, :cond_13

    .line 168
    .line 169
    const/16 v18, 0x0

    .line 170
    .line 171
    goto :goto_13

    .line 172
    :cond_13
    move-object/from16 v18, v8

    .line 173
    .line 174
    :goto_13
    if-eqz v18, :cond_14

    .line 175
    .line 176
    move-object/from16 p7, v0

    .line 177
    .line 178
    goto :goto_14

    .line 179
    :cond_14
    move-object/from16 p7, v0

    .line 180
    .line 181
    iget-object v0, v13, Lno2;->g:Ljava/util/List;

    .line 182
    .line 183
    move-object/from16 v18, v0

    .line 184
    .line 185
    :goto_14
    if-nez v9, :cond_15

    .line 186
    .line 187
    iget-object v0, v13, Lno2;->h:Ljava/lang/Boolean;

    .line 188
    .line 189
    goto :goto_15

    .line 190
    :cond_15
    move-object v0, v9

    .line 191
    :goto_15
    move-object/from16 p9, v0

    .line 192
    .line 193
    if-nez v10, :cond_16

    .line 194
    .line 195
    iget-object v0, v13, Lno2;->i:Ljava/lang/Boolean;

    .line 196
    .line 197
    goto :goto_16

    .line 198
    :cond_16
    move-object v0, v10

    .line 199
    :goto_16
    if-nez v16, :cond_17

    .line 200
    .line 201
    iget-object v13, v13, Lno2;->j:Ljava/lang/Boolean;

    .line 202
    .line 203
    goto :goto_17

    .line 204
    :cond_17
    move-object/from16 v13, v16

    .line 205
    .line 206
    :goto_17
    new-instance v19, Lno2;

    .line 207
    .line 208
    const/16 v20, 0x0

    .line 209
    .line 210
    move-object/from16 p10, v0

    .line 211
    .line 212
    move-object/from16 p3, v2

    .line 213
    .line 214
    move-object/from16 p11, v13

    .line 215
    .line 216
    move-object/from16 p1, v14

    .line 217
    .line 218
    move-object/from16 p2, v15

    .line 219
    .line 220
    move-object/from16 p6, v17

    .line 221
    .line 222
    move-object/from16 p8, v18

    .line 223
    .line 224
    move-object/from16 p0, v19

    .line 225
    .line 226
    move-object/from16 p4, v20

    .line 227
    .line 228
    invoke-direct/range {p0 .. p11}, Lno2;-><init>(Lb4;Lc4;Ljg;Lny3;Lbt0;Ljava/util/List;Ljava/util/List;Ljava/util/List;Ljava/lang/Boolean;Ljava/lang/Boolean;Ljava/lang/Boolean;)V

    .line 229
    .line 230
    .line 231
    move-object/from16 v0, p0

    .line 232
    .line 233
    invoke-virtual {v11, v12, v0}, Lyb;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 234
    .line 235
    .line 236
    move-result v0

    .line 237
    if-eqz v0, :cond_18

    .line 238
    .line 239
    return-void

    .line 240
    :cond_18
    move-object/from16 v0, v16

    .line 241
    .line 242
    goto/16 :goto_b
.end method


# virtual methods
.method public final a()Lno2;
    .locals 0

    .line 1
    iget-object p0, p0, Ln21;->a:Lyb;

    .line 2
    .line 3
    iget-object p0, p0, Lyb;->a:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p0, Lno2;

    .line 6
    .line 7
    return-object p0
.end method

.method public final b()Ljava/util/LinkedHashMap;
    .locals 5

    .line 1
    invoke-virtual {p0}, Ln21;->a()Lno2;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 11
    .line 12
    .line 13
    iget-object v1, p0, Lno2;->a:Lb4;

    .line 14
    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    iget-byte v1, v1, Lb4;->a:B

    .line 18
    .line 19
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-interface {v0, v2, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    :cond_0
    iget-object v1, p0, Lno2;->b:Lc4;

    .line 32
    .line 33
    if-eqz v1, :cond_1

    .line 34
    .line 35
    iget-byte v1, v1, Lc4;->a:B

    .line 36
    .line 37
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AF_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 38
    .line 39
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    invoke-interface {v0, v2, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    :cond_1
    iget-object v1, p0, Lno2;->c:Ljg;

    .line 50
    .line 51
    if-eqz v1, :cond_2

    .line 52
    .line 53
    iget-byte v1, v1, Ljg;->a:B

    .line 54
    .line 55
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AWB_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 56
    .line 57
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    invoke-interface {v0, v2, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    :cond_2
    iget-object v1, p0, Lno2;->d:Lbt0;

    .line 68
    .line 69
    if-eqz v1, :cond_3

    .line 70
    .line 71
    iget-byte v1, v1, Lbt0;->a:B

    .line 72
    .line 73
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->FLASH_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 74
    .line 75
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 79
    .line 80
    .line 81
    move-result-object v1

    .line 82
    invoke-interface {v0, v2, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    :cond_3
    iget-object v1, p0, Lno2;->e:Ljava/util/List;

    .line 86
    .line 87
    const/4 v2, 0x0

    .line 88
    if-eqz v1, :cond_4

    .line 89
    .line 90
    sget-object v3, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_REGIONS:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 91
    .line 92
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 93
    .line 94
    .line 95
    new-array v4, v2, [Landroid/hardware/camera2/params/MeteringRectangle;

    .line 96
    .line 97
    invoke-interface {v1, v4}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object v1

    .line 101
    invoke-interface {v0, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    :cond_4
    iget-object v1, p0, Lno2;->f:Ljava/util/List;

    .line 105
    .line 106
    if-eqz v1, :cond_5

    .line 107
    .line 108
    sget-object v3, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AF_REGIONS:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 109
    .line 110
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    new-array v4, v2, [Landroid/hardware/camera2/params/MeteringRectangle;

    .line 114
    .line 115
    invoke-interface {v1, v4}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object v1

    .line 119
    invoke-interface {v0, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    :cond_5
    iget-object v1, p0, Lno2;->g:Ljava/util/List;

    .line 123
    .line 124
    if-eqz v1, :cond_6

    .line 125
    .line 126
    sget-object v3, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AWB_REGIONS:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 127
    .line 128
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 129
    .line 130
    .line 131
    new-array v2, v2, [Landroid/hardware/camera2/params/MeteringRectangle;

    .line 132
    .line 133
    invoke-interface {v1, v2}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object v1

    .line 137
    invoke-interface {v0, v3, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    :cond_6
    iget-object v1, p0, Lno2;->h:Ljava/lang/Boolean;

    .line 141
    .line 142
    if-eqz v1, :cond_7

    .line 143
    .line 144
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_LOCK:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 145
    .line 146
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 147
    .line 148
    .line 149
    invoke-interface {v0, v2, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    :cond_7
    iget-object p0, p0, Lno2;->j:Ljava/lang/Boolean;

    .line 153
    .line 154
    if-eqz p0, :cond_8

    .line 155
    .line 156
    sget-object v1, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AWB_LOCK:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 157
    .line 158
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 159
    .line 160
    .line 161
    invoke-interface {v0, v1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 162
    .line 163
    .line 164
    :cond_8
    return-object v0
.end method

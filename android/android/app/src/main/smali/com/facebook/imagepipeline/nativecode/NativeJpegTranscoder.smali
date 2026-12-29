.class public Lcom/facebook/imagepipeline/nativecode/NativeJpegTranscoder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lnd1;


# instance fields
.field public W:Z

.field public X:I

.field public Y:Z


# direct methods
.method private static native nativeTranscodeJpeg(Ljava/io/InputStream;Ljava/io/OutputStream;III)V
.end method

.method private static native nativeTranscodeJpegWithExifOrientation(Ljava/io/InputStream;Ljava/io/OutputStream;III)V
.end method


# virtual methods
.method public final a()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "NativeJpegTranscoder"

    .line 2
    .line 3
    return-object p0
.end method

.method public final b(Ldl0;Lqq1;Leg2;Lce2;Landroid/graphics/ColorSpace;)Lg90;
    .locals 9

    .line 1
    const/16 p5, 0x55

    .line 2
    .line 3
    invoke-static {p5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p5

    .line 7
    if-nez p3, :cond_0

    .line 8
    .line 9
    sget-object p3, Leg2;->b:Leg2;

    .line 10
    .line 11
    :cond_0
    iget v0, p0, Lcom/facebook/imagepipeline/nativecode/NativeJpegTranscoder;->X:I

    .line 12
    .line 13
    invoke-static {p3, p4, p1, v0}, Lpz3;->a(Leg2;Lce2;Ldl0;I)I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    const/4 v1, 0x0

    .line 18
    :try_start_0
    iget-boolean v2, p0, Lcom/facebook/imagepipeline/nativecode/NativeJpegTranscoder;->W:Z

    .line 19
    .line 20
    invoke-static {p3, p4, p1, v2}, Lph1;->c(Leg2;Lce2;Ldl0;Z)I

    .line 21
    .line 22
    .line 23
    move-result p4

    .line 24
    const/16 v2, 0x8

    .line 25
    .line 26
    div-int v3, v2, v0

    .line 27
    .line 28
    const/4 v4, 0x1

    .line 29
    invoke-static {v4, v3}, Ljava/lang/Math;->max(II)I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    iget-boolean p0, p0, Lcom/facebook/imagepipeline/nativecode/NativeJpegTranscoder;->Y:Z

    .line 34
    .line 35
    if-eqz p0, :cond_1

    .line 36
    .line 37
    move p4, v3

    .line 38
    :cond_1
    invoke-virtual {p1}, Ldl0;->o()Ljava/io/InputStream;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    sget-object p0, Lph1;->a:Lae1;

    .line 43
    .line 44
    invoke-virtual {p1}, Ldl0;->z()V

    .line 45
    .line 46
    .line 47
    iget v3, p1, Ldl0;->Z:I

    .line 48
    .line 49
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    invoke-virtual {p0, v3}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 57
    const-string v3, "no transformation requested"

    .line 58
    .line 59
    const/16 v5, 0x64

    .line 60
    .line 61
    const/16 v6, 0x10

    .line 62
    .line 63
    const/4 v7, 0x0

    .line 64
    const-string v8, "Cannot transcode from null input stream!"

    .line 65
    .line 66
    if-eqz p0, :cond_c

    .line 67
    .line 68
    :try_start_1
    invoke-static {p3, p1}, Lph1;->a(Leg2;Ldl0;)I

    .line 69
    .line 70
    .line 71
    move-result p0

    .line 72
    invoke-static {v1, v8}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {p5}, Ljava/lang/Integer;->intValue()I

    .line 76
    .line 77
    .line 78
    move-result p1

    .line 79
    invoke-static {}, Lyu1;->a()V

    .line 80
    .line 81
    .line 82
    if-lt p4, v4, :cond_2

    .line 83
    .line 84
    move p3, v4

    .line 85
    goto :goto_0

    .line 86
    :cond_2
    move p3, v7

    .line 87
    :goto_0
    if-eqz p3, :cond_b

    .line 88
    .line 89
    if-gt p4, v6, :cond_3

    .line 90
    .line 91
    move p3, v4

    .line 92
    goto :goto_1

    .line 93
    :cond_3
    move p3, v7

    .line 94
    :goto_1
    if-eqz p3, :cond_a

    .line 95
    .line 96
    if-ltz p1, :cond_4

    .line 97
    .line 98
    move p3, v4

    .line 99
    goto :goto_2

    .line 100
    :cond_4
    move p3, v7

    .line 101
    :goto_2
    if-eqz p3, :cond_9

    .line 102
    .line 103
    if-gt p1, v5, :cond_5

    .line 104
    .line 105
    move p3, v4

    .line 106
    goto :goto_3

    .line 107
    :cond_5
    move p3, v7

    .line 108
    :goto_3
    if-eqz p3, :cond_8

    .line 109
    .line 110
    sget-object p3, Lph1;->a:Lae1;

    .line 111
    .line 112
    packed-switch p0, :pswitch_data_0

    .line 113
    .line 114
    .line 115
    move p3, v7

    .line 116
    goto :goto_4

    .line 117
    :pswitch_0
    move p3, v4

    .line 118
    :goto_4
    if-eqz p3, :cond_7

    .line 119
    .line 120
    if-ne p4, v2, :cond_6

    .line 121
    .line 122
    if-ne p0, v4, :cond_6

    .line 123
    .line 124
    move p3, v7

    .line 125
    goto :goto_5

    .line 126
    :cond_6
    move p3, v4

    .line 127
    :goto_5
    invoke-static {v3, p3}, Llv3;->c(Ljava/lang/String;Z)V

    .line 128
    .line 129
    .line 130
    invoke-static {v1, p2, p0, p4, p1}, Lcom/facebook/imagepipeline/nativecode/NativeJpegTranscoder;->nativeTranscodeJpegWithExifOrientation(Ljava/io/InputStream;Ljava/io/OutputStream;III)V

    .line 131
    .line 132
    .line 133
    goto/16 :goto_c

    .line 134
    .line 135
    :cond_7
    invoke-static {}, Lp42;->a()V

    .line 136
    .line 137
    .line 138
    goto/16 :goto_c

    .line 139
    .line 140
    :cond_8
    invoke-static {}, Lp42;->a()V

    .line 141
    .line 142
    .line 143
    goto/16 :goto_c

    .line 144
    .line 145
    :cond_9
    invoke-static {}, Lp42;->a()V

    .line 146
    .line 147
    .line 148
    goto/16 :goto_c

    .line 149
    .line 150
    :cond_a
    invoke-static {}, Lp42;->a()V

    .line 151
    .line 152
    .line 153
    goto/16 :goto_c

    .line 154
    .line 155
    :cond_b
    invoke-static {}, Lp42;->a()V

    .line 156
    .line 157
    .line 158
    goto/16 :goto_c

    .line 159
    .line 160
    :cond_c
    invoke-static {p3, p1}, Lph1;->b(Leg2;Ldl0;)I

    .line 161
    .line 162
    .line 163
    move-result p0

    .line 164
    invoke-static {v1, v8}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {p5}, Ljava/lang/Integer;->intValue()I

    .line 168
    .line 169
    .line 170
    move-result p1

    .line 171
    invoke-static {}, Lyu1;->a()V

    .line 172
    .line 173
    .line 174
    if-lt p4, v4, :cond_d

    .line 175
    .line 176
    move p3, v4

    .line 177
    goto :goto_6

    .line 178
    :cond_d
    move p3, v7

    .line 179
    :goto_6
    if-eqz p3, :cond_17

    .line 180
    .line 181
    if-gt p4, v6, :cond_e

    .line 182
    .line 183
    move p3, v4

    .line 184
    goto :goto_7

    .line 185
    :cond_e
    move p3, v7

    .line 186
    :goto_7
    if-eqz p3, :cond_16

    .line 187
    .line 188
    if-ltz p1, :cond_f

    .line 189
    .line 190
    move p3, v4

    .line 191
    goto :goto_8

    .line 192
    :cond_f
    move p3, v7

    .line 193
    :goto_8
    if-eqz p3, :cond_15

    .line 194
    .line 195
    if-gt p1, v5, :cond_10

    .line 196
    .line 197
    move p3, v4

    .line 198
    goto :goto_9

    .line 199
    :cond_10
    move p3, v7

    .line 200
    :goto_9
    if-eqz p3, :cond_14

    .line 201
    .line 202
    sget-object p3, Lph1;->a:Lae1;

    .line 203
    .line 204
    if-ltz p0, :cond_11

    .line 205
    .line 206
    const/16 p3, 0x10e

    .line 207
    .line 208
    if-gt p0, p3, :cond_11

    .line 209
    .line 210
    rem-int/lit8 p3, p0, 0x5a

    .line 211
    .line 212
    if-nez p3, :cond_11

    .line 213
    .line 214
    move p3, v4

    .line 215
    goto :goto_a

    .line 216
    :cond_11
    move p3, v7

    .line 217
    :goto_a
    if-eqz p3, :cond_13

    .line 218
    .line 219
    if-ne p4, v2, :cond_12

    .line 220
    .line 221
    if-nez p0, :cond_12

    .line 222
    .line 223
    move p3, v7

    .line 224
    goto :goto_b

    .line 225
    :cond_12
    move p3, v4

    .line 226
    :goto_b
    invoke-static {v3, p3}, Llv3;->c(Ljava/lang/String;Z)V

    .line 227
    .line 228
    .line 229
    invoke-static {v1, p2, p0, p4, p1}, Lcom/facebook/imagepipeline/nativecode/NativeJpegTranscoder;->nativeTranscodeJpeg(Ljava/io/InputStream;Ljava/io/OutputStream;III)V

    .line 230
    .line 231
    .line 232
    goto :goto_c

    .line 233
    :cond_13
    invoke-static {}, Lp42;->a()V

    .line 234
    .line 235
    .line 236
    goto :goto_c

    .line 237
    :cond_14
    invoke-static {}, Lp42;->a()V

    .line 238
    .line 239
    .line 240
    goto :goto_c

    .line 241
    :cond_15
    invoke-static {}, Lp42;->a()V

    .line 242
    .line 243
    .line 244
    goto :goto_c

    .line 245
    :cond_16
    invoke-static {}, Lp42;->a()V

    .line 246
    .line 247
    .line 248
    goto :goto_c

    .line 249
    :cond_17
    invoke-static {}, Lp42;->a()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 250
    .line 251
    .line 252
    :goto_c
    invoke-static {v1}, Ly10;->a(Ljava/io/InputStream;)V

    .line 253
    .line 254
    .line 255
    new-instance p0, Lg90;

    .line 256
    .line 257
    if-eq v0, v4, :cond_18

    .line 258
    .line 259
    move v4, v7

    .line 260
    :cond_18
    sget-object p1, Lzb0;->a:Ljc1;

    .line 261
    .line 262
    invoke-direct {p0, v4, p1}, Lg90;-><init>(ILjc1;)V

    .line 263
    .line 264
    .line 265
    return-object p0

    .line 266
    :catchall_0
    move-exception p0

    .line 267
    invoke-static {v1}, Ly10;->a(Ljava/io/InputStream;)V

    .line 268
    .line 269
    .line 270
    throw p0

    .line 271
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final c(Ljc1;)Z
    .locals 0

    .line 1
    sget-object p0, Lzb0;->a:Ljc1;

    .line 2
    .line 3
    if-ne p1, p0, :cond_0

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

.method public final d(Ldl0;Leg2;Lce2;)Z
    .locals 0

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    sget-object p2, Leg2;->b:Leg2;

    .line 4
    .line 5
    :cond_0
    iget-boolean p0, p0, Lcom/facebook/imagepipeline/nativecode/NativeJpegTranscoder;->W:Z

    .line 6
    .line 7
    invoke-static {p2, p3, p1, p0}, Lph1;->c(Leg2;Lce2;Ldl0;Z)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const/16 p1, 0x8

    .line 12
    .line 13
    if-ge p0, p1, :cond_1

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    return p0

    .line 17
    :cond_1
    const/4 p0, 0x0

    .line 18
    return p0
.end method

.method public final e(Ljc1;)V
    .locals 0

    .line 1
    return-void
.end method

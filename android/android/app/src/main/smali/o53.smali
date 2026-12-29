.class public final Lo53;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkr2;


# static fields
.field public static final c0:Ln53;

.field public static final d0:Ln53;


# instance fields
.field public final W:Ljava/lang/String;

.field public final X:Ljx2;

.field public final Y:Ld63;

.field public final Z:Landroid/util/Size;

.field public final a0:Lzi0;

.field public final b0:Landroid/util/Range;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ln53;

    .line 2
    .line 3
    const v1, 0x3d0900

    .line 4
    .line 5
    .line 6
    invoke-direct {v0, v1}, Ln53;-><init>(I)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lo53;->c0:Ln53;

    .line 10
    .line 11
    new-instance v0, Ln53;

    .line 12
    .line 13
    const v1, 0x7a1200

    .line 14
    .line 15
    .line 16
    invoke-direct {v0, v1}, Ln53;-><init>(I)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lo53;->d0:Ln53;

    .line 20
    .line 21
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljx2;Ld63;Landroid/util/Size;Lzi0;Landroid/util/Range;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lo53;->W:Ljava/lang/String;

    .line 23
    .line 24
    iput-object p2, p0, Lo53;->X:Ljx2;

    .line 25
    .line 26
    iput-object p3, p0, Lo53;->Y:Ld63;

    .line 27
    .line 28
    iput-object p4, p0, Lo53;->Z:Landroid/util/Size;

    .line 29
    .line 30
    iput-object p5, p0, Lo53;->a0:Lzi0;

    .line 31
    .line 32
    iput-object p6, p0, Lo53;->b0:Landroid/util/Range;

    .line 33
    .line 34
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lm53;->a:Ljava/util/LinkedHashMap;

    .line 4
    .line 5
    iget-object v1, v0, Lo53;->b0:Landroid/util/Range;

    .line 6
    .line 7
    iget-object v2, v0, Lo53;->Y:Ld63;

    .line 8
    .line 9
    invoke-static {v2, v1}, Lm53;->b(Ld63;Landroid/util/Range;)Llx;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    iget v3, v1, Llx;->a:I

    .line 14
    .line 15
    iget v4, v1, Llx;->b:I

    .line 16
    .line 17
    const-string v5, "fps. Encode frame rate = "

    .line 18
    .line 19
    const-string v6, "fps."

    .line 20
    .line 21
    const-string v7, "Resolved VIDEO frame rates: Capture frame rate = "

    .line 22
    .line 23
    invoke-static {v7, v5, v3, v4, v6}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v5

    .line 27
    const-string v6, "VidEncCfgDefaultRslvr"

    .line 28
    .line 29
    invoke-static {v6, v5}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    iget v2, v2, Ld63;->b:I

    .line 33
    .line 34
    iget-object v5, v0, Lo53;->a0:Lzi0;

    .line 35
    .line 36
    iget-object v7, v0, Lo53;->Z:Landroid/util/Size;

    .line 37
    .line 38
    iget-object v8, v0, Lo53;->W:Ljava/lang/String;

    .line 39
    .line 40
    if-nez v2, :cond_1

    .line 41
    .line 42
    const-string v2, "Using fallback VIDEO bitrate"

    .line 43
    .line 44
    invoke-static {v6, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v8}, Ljava/lang/String;->hashCode()I

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    sparse-switch v2, :sswitch_data_0

    .line 52
    .line 53
    .line 54
    goto :goto_1

    .line 55
    :sswitch_0
    const-string v2, "video/x-vnd.on2.vp9"

    .line 56
    .line 57
    :goto_0
    invoke-virtual {v8, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    goto :goto_1

    .line 61
    :sswitch_1
    const-string v2, "video/x-vnd.on2.vp8"

    .line 62
    .line 63
    goto :goto_0

    .line 64
    :sswitch_2
    const-string v2, "video/avc"

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :sswitch_3
    const-string v2, "video/mp4v-es"

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :sswitch_4
    const-string v2, "video/hevc"

    .line 71
    .line 72
    goto :goto_0

    .line 73
    :sswitch_5
    const-string v2, "video/av01"

    .line 74
    .line 75
    invoke-virtual {v8, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result v2

    .line 79
    if-eqz v2, :cond_0

    .line 80
    .line 81
    sget-object v2, Lo53;->d0:Ln53;

    .line 82
    .line 83
    goto :goto_2

    .line 84
    :sswitch_6
    const-string v2, "video/3gpp"

    .line 85
    .line 86
    goto :goto_0

    .line 87
    :cond_0
    :goto_1
    sget-object v2, Lo53;->c0:Ln53;

    .line 88
    .line 89
    :goto_2
    iget v12, v1, Llx;->b:I

    .line 90
    .line 91
    iget v10, v5, Lzi0;->b:I

    .line 92
    .line 93
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 97
    .line 98
    .line 99
    iget v9, v2, Ln53;->a:I

    .line 100
    .line 101
    invoke-virtual {v7}, Landroid/util/Size;->getWidth()I

    .line 102
    .line 103
    .line 104
    move-result v14

    .line 105
    iget-object v1, v2, Ln53;->b:Landroid/util/Size;

    .line 106
    .line 107
    invoke-virtual {v1}, Landroid/util/Size;->getWidth()I

    .line 108
    .line 109
    .line 110
    move-result v15

    .line 111
    invoke-virtual {v7}, Landroid/util/Size;->getHeight()I

    .line 112
    .line 113
    .line 114
    move-result v16

    .line 115
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 116
    .line 117
    .line 118
    move-result v17

    .line 119
    const/16 v11, 0x8

    .line 120
    .line 121
    const/16 v13, 0x1e

    .line 122
    .line 123
    invoke-static/range {v9 .. v17}, Lm53;->c(IIIIIIIII)I

    .line 124
    .line 125
    .line 126
    move-result v2

    .line 127
    :cond_1
    sget-object v1, Lij0;->e:Ljava/util/HashMap;

    .line 128
    .line 129
    invoke-virtual {v1, v8}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object v1

    .line 133
    check-cast v1, Ljava/util/Map;

    .line 134
    .line 135
    if-eqz v1, :cond_2

    .line 136
    .line 137
    invoke-interface {v1, v5}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object v1

    .line 141
    check-cast v1, Ljava/lang/Integer;

    .line 142
    .line 143
    if-eqz v1, :cond_2

    .line 144
    .line 145
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 146
    .line 147
    .line 148
    move-result v1

    .line 149
    goto :goto_3

    .line 150
    :cond_2
    const/4 v1, -0x1

    .line 151
    :goto_3
    invoke-static {v1, v8}, Lm53;->a(ILjava/lang/String;)Lcg;

    .line 152
    .line 153
    .line 154
    move-result-object v5

    .line 155
    invoke-static {}, Lbg;->d()Lag;

    .line 156
    .line 157
    .line 158
    move-result-object v6

    .line 159
    iput-object v8, v6, Lag;->a:Ljava/lang/Object;

    .line 160
    .line 161
    const/4 v8, 0x0

    .line 162
    iget-object v0, v0, Lo53;->X:Ljx2;

    .line 163
    .line 164
    if-eqz v0, :cond_4

    .line 165
    .line 166
    iput-object v0, v6, Lag;->h:Ljava/lang/Object;

    .line 167
    .line 168
    if-eqz v7, :cond_3

    .line 169
    .line 170
    iput-object v7, v6, Lag;->i:Ljava/lang/Object;

    .line 171
    .line 172
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    iput-object v0, v6, Lag;->g:Ljava/lang/Object;

    .line 177
    .line 178
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    iput-object v0, v6, Lag;->d:Ljava/lang/Object;

    .line 183
    .line 184
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    iput-object v0, v6, Lag;->e:Ljava/lang/Object;

    .line 189
    .line 190
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    iput-object v0, v6, Lag;->b:Ljava/lang/Object;

    .line 195
    .line 196
    iput-object v5, v6, Lag;->j:Ljava/lang/Object;

    .line 197
    .line 198
    invoke-virtual {v6}, Lag;->a()Lbg;

    .line 199
    .line 200
    .line 201
    move-result-object v0

    .line 202
    return-object v0

    .line 203
    :cond_3
    const-string v0, "Null resolution"

    .line 204
    .line 205
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 206
    .line 207
    .line 208
    return-object v8

    .line 209
    :cond_4
    const-string v0, "Null inputTimebase"

    .line 210
    .line 211
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 212
    .line 213
    .line 214
    return-object v8

    .line 215
    :sswitch_data_0
    .sparse-switch
        -0x63306f58 -> :sswitch_6
        -0x631b55f6 -> :sswitch_5
        -0x63185e82 -> :sswitch_4
        0x46cdc642 -> :sswitch_3
        0x4f62373a -> :sswitch_2
        0x5f50bed8 -> :sswitch_1
        0x5f50bed9 -> :sswitch_0
    .end sparse-switch
.end method

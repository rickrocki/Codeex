.class public final Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;

.field private static final PATHS$delegate:Lkotlin/Lazy;

.field private static final PATH_DATA:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final TITLES:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private static final TYPES:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field public static final VIEWBOX:F = 16.0f


# direct methods
.method static constructor <clinit>()V
    .locals 11

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;

    .line 7
    .line 8
    new-instance v0, Li12;

    .line 9
    .line 10
    const-string v1, "note"

    .line 11
    .line 12
    const-string v2, "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"

    .line 13
    .line 14
    invoke-direct {v0, v1, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    new-instance v2, Li12;

    .line 18
    .line 19
    const-string v3, "tip"

    .line 20
    .line 21
    const-string v4, "M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z"

    .line 22
    .line 23
    invoke-direct {v2, v3, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    new-instance v4, Li12;

    .line 27
    .line 28
    const-string v5, "important"

    .line 29
    .line 30
    const-string v6, "M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v9.5A1.75 1.75 0 0 1 14.25 13H8.06l-2.573 2.573A1.458 1.458 0 0 1 3 14.543V13H1.75A1.75 1.75 0 0 1 0 11.25Zm1.75-.25a.25.25 0 0 0-.25.25v9.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h6.5a.25.25 0 0 0 .25-.25v-9.5a.25.25 0 0 0-.25-.25Zm7 2.25v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"

    .line 31
    .line 32
    invoke-direct {v4, v5, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    new-instance v6, Li12;

    .line 36
    .line 37
    const-string v7, "warning"

    .line 38
    .line 39
    const-string v8, "M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"

    .line 40
    .line 41
    invoke-direct {v6, v7, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    new-instance v8, Li12;

    .line 45
    .line 46
    const-string v9, "caution"

    .line 47
    .line 48
    const-string v10, "M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"

    .line 49
    .line 50
    invoke-direct {v8, v9, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    filled-new-array {v0, v2, v4, v6, v8}, [Li12;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->PATH_DATA:Ljava/util/Map;

    .line 62
    .line 63
    new-instance v2, Li12;

    .line 64
    .line 65
    const-string v4, "Note"

    .line 66
    .line 67
    invoke-direct {v2, v1, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 68
    .line 69
    .line 70
    new-instance v1, Li12;

    .line 71
    .line 72
    const-string v4, "Tip"

    .line 73
    .line 74
    invoke-direct {v1, v3, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    new-instance v3, Li12;

    .line 78
    .line 79
    const-string v4, "Important"

    .line 80
    .line 81
    invoke-direct {v3, v5, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 82
    .line 83
    .line 84
    new-instance v4, Li12;

    .line 85
    .line 86
    const-string v5, "Warning"

    .line 87
    .line 88
    invoke-direct {v4, v7, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    new-instance v5, Li12;

    .line 92
    .line 93
    const-string v6, "Caution"

    .line 94
    .line 95
    invoke-direct {v5, v9, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 96
    .line 97
    .line 98
    filled-new-array {v2, v1, v3, v4, v5}, [Li12;

    .line 99
    .line 100
    .line 101
    move-result-object v1

    .line 102
    invoke-static {v1}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 103
    .line 104
    .line 105
    move-result-object v1

    .line 106
    sput-object v1, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->TITLES:Ljava/util/Map;

    .line 107
    .line 108
    invoke-interface {v0}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->TYPES:Ljava/util/Set;

    .line 113
    .line 114
    new-instance v0, Lz3;

    .line 115
    .line 116
    const/4 v1, 0x0

    .line 117
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 118
    .line 119
    .line 120
    new-instance v1, Lxt2;

    .line 121
    .line 122
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 123
    .line 124
    .line 125
    sput-object v1, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->PATHS$delegate:Lkotlin/Lazy;

    .line 126
    .line 127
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

.method private static final PATHS_delegate$lambda$0()Ljava/util/Map;
    .locals 22

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->PATH_DATA:Ljava/util/Map;

    .line 2
    .line 3
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 4
    .line 5
    invoke-interface {v0}, Ljava/util/Map;->size()I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    invoke-static {v2}, Lfp1;->d(I)I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    invoke-direct {v1, v2}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 14
    .line 15
    .line 16
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    if-eqz v2, :cond_12

    .line 29
    .line 30
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    check-cast v2, Ljava/util/Map$Entry;

    .line 35
    .line 36
    invoke-interface {v2}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    invoke-interface {v2}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    check-cast v2, Ljava/lang/String;

    .line 45
    .line 46
    new-instance v4, Landroid/graphics/Path;

    .line 47
    .line 48
    invoke-direct {v4}, Landroid/graphics/Path;-><init>()V

    .line 49
    .line 50
    .line 51
    new-instance v5, Ljava/util/ArrayList;

    .line 52
    .line 53
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 54
    .line 55
    .line 56
    const/4 v6, 0x0

    .line 57
    move v9, v6

    .line 58
    const/4 v8, 0x1

    .line 59
    :goto_1
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 60
    .line 61
    .line 62
    move-result v10

    .line 63
    if-ge v8, v10, :cond_10

    .line 64
    .line 65
    :goto_2
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 66
    .line 67
    .line 68
    move-result v10

    .line 69
    const/16 v12, 0x45

    .line 70
    .line 71
    const/16 v13, 0x65

    .line 72
    .line 73
    if-ge v8, v10, :cond_2

    .line 74
    .line 75
    invoke-virtual {v2, v8}, Ljava/lang/String;->charAt(I)C

    .line 76
    .line 77
    .line 78
    move-result v10

    .line 79
    add-int/lit8 v14, v10, -0x41

    .line 80
    .line 81
    add-int/lit8 v15, v10, -0x5a

    .line 82
    .line 83
    mul-int/2addr v15, v14

    .line 84
    if-lez v15, :cond_0

    .line 85
    .line 86
    add-int/lit8 v14, v10, -0x61

    .line 87
    .line 88
    add-int/lit8 v15, v10, -0x7a

    .line 89
    .line 90
    mul-int/2addr v15, v14

    .line 91
    if-gtz v15, :cond_1

    .line 92
    .line 93
    :cond_0
    if-eq v10, v13, :cond_1

    .line 94
    .line 95
    if-ne v10, v12, :cond_2

    .line 96
    .line 97
    :cond_1
    add-int/lit8 v8, v8, 0x1

    .line 98
    .line 99
    goto :goto_2

    .line 100
    :cond_2
    invoke-virtual {v2, v9, v8}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v9

    .line 104
    invoke-virtual {v9}, Ljava/lang/String;->trim()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object v9

    .line 108
    invoke-virtual {v9}, Ljava/lang/String;->isEmpty()Z

    .line 109
    .line 110
    .line 111
    move-result v10

    .line 112
    if-nez v10, :cond_f

    .line 113
    .line 114
    invoke-virtual {v9, v6}, Ljava/lang/String;->charAt(I)C

    .line 115
    .line 116
    .line 117
    move-result v10

    .line 118
    const/16 v14, 0x7a

    .line 119
    .line 120
    if-eq v10, v14, :cond_e

    .line 121
    .line 122
    invoke-virtual {v9, v6}, Ljava/lang/String;->charAt(I)C

    .line 123
    .line 124
    .line 125
    move-result v10

    .line 126
    const/16 v14, 0x5a

    .line 127
    .line 128
    if-eq v10, v14, :cond_e

    .line 129
    .line 130
    :try_start_0
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 131
    .line 132
    .line 133
    move-result v10

    .line 134
    new-array v14, v10, [F

    .line 135
    .line 136
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 137
    .line 138
    .line 139
    move-result v15
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_1

    .line 140
    move v7, v6

    .line 141
    const/4 v11, 0x1

    .line 142
    const/16 v16, 0x0

    .line 143
    .line 144
    :goto_3
    if-ge v11, v15, :cond_b

    .line 145
    .line 146
    move/from16 v17, v6

    .line 147
    .line 148
    move/from16 v18, v17

    .line 149
    .line 150
    move/from16 v19, v18

    .line 151
    .line 152
    move/from16 v20, v19

    .line 153
    .line 154
    move v6, v11

    .line 155
    :goto_4
    :try_start_1
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 156
    .line 157
    .line 158
    move-result v13

    .line 159
    if-ge v6, v13, :cond_7

    .line 160
    .line 161
    invoke-virtual {v9, v6}, Ljava/lang/String;->charAt(I)C

    .line 162
    .line 163
    .line 164
    move-result v13

    .line 165
    move-object/from16 v21, v0

    .line 166
    .line 167
    const/16 v0, 0x20

    .line 168
    .line 169
    if-eq v13, v0, :cond_6

    .line 170
    .line 171
    if-eq v13, v12, :cond_5

    .line 172
    .line 173
    const/16 v0, 0x65

    .line 174
    .line 175
    if-eq v13, v0, :cond_5

    .line 176
    .line 177
    packed-switch v13, :pswitch_data_0

    .line 178
    .line 179
    .line 180
    goto :goto_5

    .line 181
    :pswitch_0
    if-nez v18, :cond_3

    .line 182
    .line 183
    const/16 v17, 0x0

    .line 184
    .line 185
    const/16 v18, 0x1

    .line 186
    .line 187
    goto :goto_6

    .line 188
    :pswitch_1
    if-eq v6, v11, :cond_4

    .line 189
    .line 190
    if-nez v17, :cond_4

    .line 191
    .line 192
    :cond_3
    const/16 v17, 0x0

    .line 193
    .line 194
    const/16 v19, 0x1

    .line 195
    .line 196
    const/16 v20, 0x1

    .line 197
    .line 198
    goto :goto_6

    .line 199
    :cond_4
    :goto_5
    const/16 v17, 0x0

    .line 200
    .line 201
    goto :goto_6

    .line 202
    :cond_5
    const/16 v17, 0x1

    .line 203
    .line 204
    goto :goto_6

    .line 205
    :cond_6
    :pswitch_2
    const/16 v17, 0x0

    .line 206
    .line 207
    const/16 v19, 0x1

    .line 208
    .line 209
    :goto_6
    if-nez v19, :cond_8

    .line 210
    .line 211
    add-int/lit8 v6, v6, 0x1

    .line 212
    .line 213
    move-object/from16 v0, v21

    .line 214
    .line 215
    goto :goto_4

    .line 216
    :cond_7
    move-object/from16 v21, v0

    .line 217
    .line 218
    :cond_8
    if-ge v11, v6, :cond_9

    .line 219
    .line 220
    add-int/lit8 v13, v7, 0x1

    .line 221
    .line 222
    invoke-virtual {v9, v11, v6}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 223
    .line 224
    .line 225
    move-result-object v11

    .line 226
    invoke-static {v11}, Ljava/lang/Float;->parseFloat(Ljava/lang/String;)F

    .line 227
    .line 228
    .line 229
    move-result v11

    .line 230
    aput v11, v14, v7

    .line 231
    .line 232
    move v7, v13

    .line 233
    :cond_9
    if-eqz v20, :cond_a

    .line 234
    .line 235
    move v11, v6

    .line 236
    :goto_7
    move-object/from16 v0, v21

    .line 237
    .line 238
    const/4 v6, 0x0

    .line 239
    goto :goto_3

    .line 240
    :cond_a
    add-int/lit8 v11, v6, 0x1

    .line 241
    .line 242
    goto :goto_7

    .line 243
    :cond_b
    move-object/from16 v21, v0

    .line 244
    .line 245
    if-ltz v7, :cond_d

    .line 246
    .line 247
    if-ltz v10, :cond_c

    .line 248
    .line 249
    invoke-static {v7, v10}, Ljava/lang/Math;->min(II)I

    .line 250
    .line 251
    .line 252
    move-result v0

    .line 253
    new-array v6, v7, [F

    .line 254
    .line 255
    const/4 v7, 0x0

    .line 256
    invoke-static {v14, v7, v6, v7, v0}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 257
    .line 258
    .line 259
    const/4 v7, 0x0

    .line 260
    goto :goto_9

    .line 261
    :cond_c
    new-instance v0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 262
    .line 263
    invoke-direct {v0}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>()V

    .line 264
    .line 265
    .line 266
    throw v0

    .line 267
    :cond_d
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 268
    .line 269
    invoke-direct {v0}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 270
    .line 271
    .line 272
    throw v0
    :try_end_1
    .catch Ljava/lang/NumberFormatException; {:try_start_1 .. :try_end_1} :catch_0

    .line 273
    :catch_0
    move-exception v0

    .line 274
    goto :goto_8

    .line 275
    :catch_1
    move-exception v0

    .line 276
    const/16 v16, 0x0

    .line 277
    .line 278
    :goto_8
    const-string v1, "error in parsing \""

    .line 279
    .line 280
    const-string v2, "\""

    .line 281
    .line 282
    invoke-static {v1, v9, v2}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 283
    .line 284
    .line 285
    move-result-object v1

    .line 286
    invoke-static {v1, v0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 287
    .line 288
    .line 289
    return-object v16

    .line 290
    :cond_e
    move-object/from16 v21, v0

    .line 291
    .line 292
    move v7, v6

    .line 293
    new-array v6, v7, [F

    .line 294
    .line 295
    :goto_9
    invoke-virtual {v9, v7}, Ljava/lang/String;->charAt(I)C

    .line 296
    .line 297
    .line 298
    move-result v0

    .line 299
    new-instance v7, Lt12;

    .line 300
    .line 301
    invoke-direct {v7, v0, v6}, Lt12;-><init>(C[F)V

    .line 302
    .line 303
    .line 304
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 305
    .line 306
    .line 307
    goto :goto_a

    .line 308
    :cond_f
    move-object/from16 v21, v0

    .line 309
    .line 310
    :goto_a
    add-int/lit8 v0, v8, 0x1

    .line 311
    .line 312
    move v9, v8

    .line 313
    const/4 v6, 0x0

    .line 314
    move v8, v0

    .line 315
    move-object/from16 v0, v21

    .line 316
    .line 317
    goto/16 :goto_1

    .line 318
    .line 319
    :cond_10
    move-object/from16 v21, v0

    .line 320
    .line 321
    const/16 v16, 0x0

    .line 322
    .line 323
    sub-int/2addr v8, v9

    .line 324
    const/4 v0, 0x1

    .line 325
    if-ne v8, v0, :cond_11

    .line 326
    .line 327
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 328
    .line 329
    .line 330
    move-result v0

    .line 331
    if-ge v9, v0, :cond_11

    .line 332
    .line 333
    invoke-virtual {v2, v9}, Ljava/lang/String;->charAt(I)C

    .line 334
    .line 335
    .line 336
    move-result v0

    .line 337
    const/4 v7, 0x0

    .line 338
    new-array v6, v7, [F

    .line 339
    .line 340
    new-instance v8, Lt12;

    .line 341
    .line 342
    invoke-direct {v8, v0, v6}, Lt12;-><init>(C[F)V

    .line 343
    .line 344
    .line 345
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 346
    .line 347
    .line 348
    goto :goto_b

    .line 349
    :cond_11
    const/4 v7, 0x0

    .line 350
    :goto_b
    new-array v0, v7, [Lt12;

    .line 351
    .line 352
    invoke-virtual {v5, v0}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 353
    .line 354
    .line 355
    move-result-object v0

    .line 356
    check-cast v0, [Lt12;

    .line 357
    .line 358
    :try_start_2
    invoke-static {v0, v4}, Lbv3;->b([Lt12;Landroid/graphics/Path;)V
    :try_end_2
    .catch Ljava/lang/RuntimeException; {:try_start_2 .. :try_end_2} :catch_2

    .line 359
    .line 360
    .line 361
    invoke-interface {v1, v3, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 362
    .line 363
    .line 364
    move-object/from16 v0, v21

    .line 365
    .line 366
    goto/16 :goto_0

    .line 367
    .line 368
    :catch_2
    move-exception v0

    .line 369
    const-string v1, "Error in parsing "

    .line 370
    .line 371
    invoke-virtual {v1, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 372
    .line 373
    .line 374
    move-result-object v1

    .line 375
    invoke-static {v1, v0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 376
    .line 377
    .line 378
    return-object v16

    .line 379
    :cond_12
    return-object v1

    .line 380
    nop

    .line 381
    :pswitch_data_0
    .packed-switch 0x2c
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static synthetic a()Ljava/util/Map;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->PATHS_delegate$lambda$0()Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final getPATHS()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Landroid/graphics/Path;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->PATHS$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/util/Map;

    .line 8
    .line 9
    return-object p0
.end method


# virtual methods
.method public final getTYPES()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->TYPES:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final path(Ljava/lang/String;)Landroid/graphics/Path;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->getPATHS()Ljava/util/Map;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Landroid/graphics/Path;

    .line 13
    .line 14
    return-object p0
.end method

.method public final title(Ljava/lang/String;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->TITLES:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    check-cast p0, Ljava/lang/String;

    .line 11
    .line 12
    if-nez p0, :cond_1

    .line 13
    .line 14
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    if-lez p0, :cond_0

    .line 19
    .line 20
    new-instance p0, Ljava/lang/StringBuilder;

    .line 21
    .line 22
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 23
    .line 24
    .line 25
    const/4 v0, 0x0

    .line 26
    invoke-virtual {p1, v0}, Ljava/lang/String;->charAt(I)C

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    invoke-static {v0}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    sget-object v1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 38
    .line 39
    invoke-virtual {v0, v1}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const/4 v0, 0x1

    .line 50
    invoke-virtual {p1, v0}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    return-object p0

    .line 62
    :cond_0
    return-object p1

    .line 63
    :cond_1
    return-object p0
.end method

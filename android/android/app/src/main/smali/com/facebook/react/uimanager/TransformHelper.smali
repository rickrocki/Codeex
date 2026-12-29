.class public final Lcom/facebook/react/uimanager/TransformHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/TransformHelper$WhenMappings;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

.field private static final helperMatrix:Ljava/lang/ThreadLocal;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ThreadLocal<",
            "[D>;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/TransformHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/TransformHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 7
    .line 8
    invoke-static {}, Lcom/facebook/react/bridge/ReactNativeJNISoLoader;->staticInit()V

    .line 9
    .line 10
    .line 11
    new-instance v0, Lcom/facebook/react/uimanager/TransformHelper$helperMatrix$1;

    .line 12
    .line 13
    invoke-direct {v0}, Lcom/facebook/react/uimanager/TransformHelper$helperMatrix$1;-><init>()V

    .line 14
    .line 15
    .line 16
    sput-object v0, Lcom/facebook/react/uimanager/TransformHelper;->helperMatrix:Ljava/lang/ThreadLocal;

    .line 17
    .line 18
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

.method private final getTranslateForTransformOrigin(FFLcom/facebook/react/bridge/ReadableArray;)[D
    .locals 18

    .line 1
    move/from16 v0, p1

    .line 2
    .line 3
    move/from16 v1, p2

    .line 4
    .line 5
    move-object/from16 v2, p3

    .line 6
    .line 7
    if-eqz v2, :cond_5

    .line 8
    .line 9
    const/4 v3, 0x0

    .line 10
    cmpg-float v4, v1, v3

    .line 11
    .line 12
    if-nez v4, :cond_0

    .line 13
    .line 14
    cmpg-float v3, v0, v3

    .line 15
    .line 16
    if-eqz v3, :cond_5

    .line 17
    .line 18
    :cond_0
    float-to-double v3, v0

    .line 19
    const-wide/high16 v5, 0x4000000000000000L    # 2.0

    .line 20
    .line 21
    div-double/2addr v3, v5

    .line 22
    float-to-double v7, v1

    .line 23
    div-double/2addr v7, v5

    .line 24
    const/4 v5, 0x3

    .line 25
    new-array v6, v5, [D

    .line 26
    .line 27
    const/4 v9, 0x0

    .line 28
    aput-wide v3, v6, v9

    .line 29
    .line 30
    const/4 v10, 0x1

    .line 31
    aput-wide v7, v6, v10

    .line 32
    .line 33
    const-wide/16 v11, 0x0

    .line 34
    .line 35
    const/4 v13, 0x2

    .line 36
    aput-wide v11, v6, v13

    .line 37
    .line 38
    invoke-interface {v2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 39
    .line 40
    .line 41
    move-result v11

    .line 42
    invoke-static {v11, v5}, Ljava/lang/Math;->min(II)I

    .line 43
    .line 44
    .line 45
    move-result v11

    .line 46
    move v12, v9

    .line 47
    :goto_0
    if-ge v12, v11, :cond_4

    .line 48
    .line 49
    invoke-interface {v2, v12}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 50
    .line 51
    .line 52
    move-result-object v14

    .line 53
    sget-object v15, Lcom/facebook/react/uimanager/TransformHelper$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 54
    .line 55
    invoke-virtual {v14}, Ljava/lang/Enum;->ordinal()I

    .line 56
    .line 57
    .line 58
    move-result v14

    .line 59
    aget v14, v15, v14

    .line 60
    .line 61
    if-eq v14, v10, :cond_3

    .line 62
    .line 63
    if-ne v14, v13, :cond_2

    .line 64
    .line 65
    invoke-interface {v2, v12}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v14

    .line 69
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 70
    .line 71
    .line 72
    const-string v15, "%"

    .line 73
    .line 74
    invoke-static {v14, v15, v9}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 75
    .line 76
    .line 77
    move-result v15

    .line 78
    if-eqz v15, :cond_2

    .line 79
    .line 80
    invoke-static {v10, v14}, Lrq2;->r(ILjava/lang/String;)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v14

    .line 84
    invoke-static {v14}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 85
    .line 86
    .line 87
    move-result-wide v14

    .line 88
    move/from16 p0, v9

    .line 89
    .line 90
    if-nez v12, :cond_1

    .line 91
    .line 92
    move v9, v0

    .line 93
    :goto_1
    move/from16 v16, v10

    .line 94
    .line 95
    move/from16 v17, v11

    .line 96
    .line 97
    goto :goto_2

    .line 98
    :cond_1
    move v9, v1

    .line 99
    goto :goto_1

    .line 100
    :goto_2
    float-to-double v10, v9

    .line 101
    mul-double/2addr v10, v14

    .line 102
    const-wide/high16 v14, 0x4059000000000000L    # 100.0

    .line 103
    .line 104
    div-double/2addr v10, v14

    .line 105
    aput-wide v10, v6, v12

    .line 106
    .line 107
    goto :goto_3

    .line 108
    :cond_2
    move/from16 p0, v9

    .line 109
    .line 110
    move/from16 v16, v10

    .line 111
    .line 112
    move/from16 v17, v11

    .line 113
    .line 114
    goto :goto_3

    .line 115
    :cond_3
    move/from16 p0, v9

    .line 116
    .line 117
    move/from16 v16, v10

    .line 118
    .line 119
    move/from16 v17, v11

    .line 120
    .line 121
    invoke-interface {v2, v12}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 122
    .line 123
    .line 124
    move-result-wide v9

    .line 125
    aput-wide v9, v6, v12

    .line 126
    .line 127
    :goto_3
    add-int/lit8 v12, v12, 0x1

    .line 128
    .line 129
    move/from16 v9, p0

    .line 130
    .line 131
    move/from16 v10, v16

    .line 132
    .line 133
    move/from16 v11, v17

    .line 134
    .line 135
    goto :goto_0

    .line 136
    :cond_4
    move/from16 p0, v9

    .line 137
    .line 138
    move/from16 v16, v10

    .line 139
    .line 140
    neg-double v0, v3

    .line 141
    aget-wide v2, v6, p0

    .line 142
    .line 143
    add-double/2addr v0, v2

    .line 144
    neg-double v2, v7

    .line 145
    aget-wide v7, v6, v16

    .line 146
    .line 147
    add-double/2addr v2, v7

    .line 148
    aget-wide v7, v6, v13

    .line 149
    .line 150
    new-array v4, v5, [D

    .line 151
    .line 152
    aput-wide v0, v4, p0

    .line 153
    .line 154
    aput-wide v2, v4, v16

    .line 155
    .line 156
    aput-wide v7, v4, v13

    .line 157
    .line 158
    return-object v4

    .line 159
    :cond_5
    const/4 v0, 0x0

    .line 160
    return-object v0
.end method

.method private static final native nativeProcessTransform(Lcom/facebook/react/bridge/NativeArray;[DFFLcom/facebook/react/bridge/NativeArray;)V
.end method

.method public static final processTransform(Lcom/facebook/react/bridge/ReadableArray;[D)V
    .locals 2

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    const/4 v1, 0x0

    .line 648
    invoke-static {p0, p1, v0, v0, v1}, Lcom/facebook/react/uimanager/TransformHelper;->processTransform(Lcom/facebook/react/bridge/ReadableArray;[DFFLcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public static final processTransform(Lcom/facebook/react/bridge/ReadableArray;[DFFLcom/facebook/react/bridge/ReadableArray;)V
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    move/from16 v3, p3

    .line 8
    .line 9
    move-object/from16 v4, p4

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    instance-of v5, v0, Lcom/facebook/react/bridge/NativeArray;

    .line 18
    .line 19
    const/4 v6, 0x1

    .line 20
    if-eqz v5, :cond_1

    .line 21
    .line 22
    if-nez v4, :cond_0

    .line 23
    .line 24
    move v5, v6

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    instance-of v5, v4, Lcom/facebook/react/bridge/NativeArray;

    .line 27
    .line 28
    :goto_0
    if-eqz v5, :cond_1

    .line 29
    .line 30
    check-cast v0, Lcom/facebook/react/bridge/NativeArray;

    .line 31
    .line 32
    check-cast v4, Lcom/facebook/react/bridge/NativeArray;

    .line 33
    .line 34
    invoke-static {v0, v1, v2, v3, v4}, Lcom/facebook/react/uimanager/TransformHelper;->nativeProcessTransform(Lcom/facebook/react/bridge/NativeArray;[DFFLcom/facebook/react/bridge/NativeArray;)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :cond_1
    sget-object v5, Lcom/facebook/react/uimanager/TransformHelper;->helperMatrix:Ljava/lang/ThreadLocal;

    .line 39
    .line 40
    invoke-virtual {v5}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v5

    .line 44
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    move-object v7, v5

    .line 48
    check-cast v7, [D

    .line 49
    .line 50
    invoke-static {v1}, Lcom/facebook/react/uimanager/MatrixMathHelper;->resetIdentityMatrix([D)V

    .line 51
    .line 52
    .line 53
    sget-object v5, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 54
    .line 55
    invoke-direct {v5, v2, v3, v4}, Lcom/facebook/react/uimanager/TransformHelper;->getTranslateForTransformOrigin(FFLcom/facebook/react/bridge/ReadableArray;)[D

    .line 56
    .line 57
    .line 58
    move-result-object v4

    .line 59
    const/4 v5, 0x2

    .line 60
    const/4 v14, 0x0

    .line 61
    if-eqz v4, :cond_2

    .line 62
    .line 63
    invoke-static {v7}, Lcom/facebook/react/uimanager/MatrixMathHelper;->resetIdentityMatrix([D)V

    .line 64
    .line 65
    .line 66
    aget-wide v8, v4, v14

    .line 67
    .line 68
    aget-wide v10, v4, v6

    .line 69
    .line 70
    aget-wide v12, v4, v5

    .line 71
    .line 72
    invoke-static/range {v7 .. v13}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyTranslate3D([DDDD)V

    .line 73
    .line 74
    .line 75
    invoke-static {v1, v1, v7}, Lcom/facebook/react/uimanager/MatrixMathHelper;->multiplyInto([D[D[D)V

    .line 76
    .line 77
    .line 78
    :cond_2
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 79
    .line 80
    .line 81
    move-result v8

    .line 82
    const/16 v15, 0x10

    .line 83
    .line 84
    if-ne v8, v15, :cond_5

    .line 85
    .line 86
    invoke-interface {v0, v14}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 87
    .line 88
    .line 89
    move-result-object v8

    .line 90
    sget-object v9, Lcom/facebook/react/bridge/ReadableType;->Number:Lcom/facebook/react/bridge/ReadableType;

    .line 91
    .line 92
    if-ne v8, v9, :cond_5

    .line 93
    .line 94
    invoke-static {v7}, Lcom/facebook/react/uimanager/MatrixMathHelper;->resetIdentityMatrix([D)V

    .line 95
    .line 96
    .line 97
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 98
    .line 99
    .line 100
    move-result v2

    .line 101
    move v3, v14

    .line 102
    :goto_1
    if-ge v3, v2, :cond_3

    .line 103
    .line 104
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 105
    .line 106
    .line 107
    move-result-wide v8

    .line 108
    aput-wide v8, v7, v3

    .line 109
    .line 110
    add-int/lit8 v3, v3, 0x1

    .line 111
    .line 112
    goto :goto_1

    .line 113
    :cond_3
    invoke-static {v1, v1, v7}, Lcom/facebook/react/uimanager/MatrixMathHelper;->multiplyInto([D[D[D)V

    .line 114
    .line 115
    .line 116
    :cond_4
    move/from16 v17, v14

    .line 117
    .line 118
    goto/16 :goto_12

    .line 119
    .line 120
    :cond_5
    invoke-interface {v0}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 121
    .line 122
    .line 123
    move-result v8

    .line 124
    move v9, v14

    .line 125
    :goto_2
    if-ge v9, v8, :cond_4

    .line 126
    .line 127
    invoke-interface {v0, v9}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 128
    .line 129
    .line 130
    move-result-object v10

    .line 131
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 132
    .line 133
    .line 134
    invoke-interface {v10}, Lcom/facebook/react/bridge/ReadableMap;->keySetIterator()Lcom/facebook/react/bridge/ReadableMapKeySetIterator;

    .line 135
    .line 136
    .line 137
    move-result-object v11

    .line 138
    invoke-interface {v11}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->nextKey()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v11

    .line 142
    invoke-static {v7}, Lcom/facebook/react/uimanager/MatrixMathHelper;->resetIdentityMatrix([D)V

    .line 143
    .line 144
    .line 145
    invoke-virtual {v11}, Ljava/lang/String;->hashCode()I

    .line 146
    .line 147
    .line 148
    move-result v12

    .line 149
    sparse-switch v12, :sswitch_data_0

    .line 150
    .line 151
    .line 152
    goto :goto_4

    .line 153
    :sswitch_0
    const-string v5, "rotateZ"

    .line 154
    .line 155
    invoke-virtual {v11, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 156
    .line 157
    .line 158
    move-result v5

    .line 159
    if-eqz v5, :cond_6

    .line 160
    .line 161
    move v5, v8

    .line 162
    move/from16 v17, v14

    .line 163
    .line 164
    move v14, v9

    .line 165
    goto/16 :goto_a

    .line 166
    .line 167
    :sswitch_1
    const-string v5, "rotateY"

    .line 168
    .line 169
    invoke-virtual {v11, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 170
    .line 171
    .line 172
    move-result v5

    .line 173
    if-eqz v5, :cond_6

    .line 174
    .line 175
    sget-object v5, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 176
    .line 177
    invoke-virtual {v5, v10, v11}, Lcom/facebook/react/uimanager/TransformHelper;->convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 178
    .line 179
    .line 180
    move-result-wide v5

    .line 181
    invoke-static {v7, v5, v6}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyRotateY([DD)V

    .line 182
    .line 183
    .line 184
    :goto_3
    move v5, v8

    .line 185
    move/from16 v17, v14

    .line 186
    .line 187
    move v14, v9

    .line 188
    goto/16 :goto_11

    .line 189
    .line 190
    :sswitch_2
    const-string v5, "rotateX"

    .line 191
    .line 192
    invoke-virtual {v11, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 193
    .line 194
    .line 195
    move-result v5

    .line 196
    if-eqz v5, :cond_6

    .line 197
    .line 198
    sget-object v5, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 199
    .line 200
    invoke-virtual {v5, v10, v11}, Lcom/facebook/react/uimanager/TransformHelper;->convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 201
    .line 202
    .line 203
    move-result-wide v5

    .line 204
    invoke-static {v7, v5, v6}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyRotateX([DD)V

    .line 205
    .line 206
    .line 207
    goto :goto_3

    .line 208
    :sswitch_3
    const-string v12, "translate"

    .line 209
    .line 210
    invoke-virtual {v11, v12}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 211
    .line 212
    .line 213
    move-result v12

    .line 214
    if-nez v12, :cond_7

    .line 215
    .line 216
    :cond_6
    :goto_4
    move v5, v8

    .line 217
    move/from16 v17, v14

    .line 218
    .line 219
    move v14, v9

    .line 220
    goto/16 :goto_e

    .line 221
    .line 222
    :cond_7
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 223
    .line 224
    .line 225
    move-result-object v10

    .line 226
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 227
    .line 228
    .line 229
    invoke-interface {v10, v14}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 230
    .line 231
    .line 232
    move-result-object v11

    .line 233
    sget-object v12, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    .line 234
    .line 235
    if-ne v11, v12, :cond_8

    .line 236
    .line 237
    sget-object v11, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 238
    .line 239
    invoke-interface {v10, v14}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 240
    .line 241
    .line 242
    move-result-object v13

    .line 243
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 244
    .line 245
    .line 246
    float-to-double v5, v2

    .line 247
    invoke-virtual {v11, v13, v5, v6}, Lcom/facebook/react/uimanager/TransformHelper;->parseTranslateValue$ReactAndroid(Ljava/lang/String;D)D

    .line 248
    .line 249
    .line 250
    move-result-wide v5

    .line 251
    :goto_5
    const/4 v11, 0x1

    .line 252
    goto :goto_6

    .line 253
    :cond_8
    invoke-interface {v10, v14}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 254
    .line 255
    .line 256
    move-result-wide v5

    .line 257
    goto :goto_5

    .line 258
    :goto_6
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableArray;->getType(I)Lcom/facebook/react/bridge/ReadableType;

    .line 259
    .line 260
    .line 261
    move-result-object v13

    .line 262
    if-ne v13, v12, :cond_9

    .line 263
    .line 264
    sget-object v12, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 265
    .line 266
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 267
    .line 268
    .line 269
    move-result-object v13

    .line 270
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 271
    .line 272
    .line 273
    move/from16 v17, v14

    .line 274
    .line 275
    float-to-double v14, v3

    .line 276
    invoke-virtual {v12, v13, v14, v15}, Lcom/facebook/react/uimanager/TransformHelper;->parseTranslateValue$ReactAndroid(Ljava/lang/String;D)D

    .line 277
    .line 278
    .line 279
    move-result-wide v12

    .line 280
    goto :goto_7

    .line 281
    :cond_9
    move/from16 v17, v14

    .line 282
    .line 283
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 284
    .line 285
    .line 286
    move-result-wide v12

    .line 287
    :goto_7
    invoke-interface {v10}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 288
    .line 289
    .line 290
    move-result v11

    .line 291
    const/4 v14, 0x2

    .line 292
    if-le v11, v14, :cond_a

    .line 293
    .line 294
    invoke-interface {v10, v14}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 295
    .line 296
    .line 297
    move-result-wide v10

    .line 298
    move-wide/from16 v18, v12

    .line 299
    .line 300
    move-wide v12, v10

    .line 301
    move-wide/from16 v10, v18

    .line 302
    .line 303
    :goto_8
    move v14, v9

    .line 304
    move-wide/from16 v18, v5

    .line 305
    .line 306
    move v5, v8

    .line 307
    move-wide/from16 v8, v18

    .line 308
    .line 309
    goto :goto_9

    .line 310
    :cond_a
    move-wide v10, v12

    .line 311
    const-wide/16 v12, 0x0

    .line 312
    .line 313
    goto :goto_8

    .line 314
    :goto_9
    invoke-static/range {v7 .. v13}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyTranslate3D([DDDD)V

    .line 315
    .line 316
    .line 317
    goto/16 :goto_11

    .line 318
    .line 319
    :sswitch_4
    move v5, v8

    .line 320
    move/from16 v17, v14

    .line 321
    .line 322
    move v14, v9

    .line 323
    const-string v6, "perspective"

    .line 324
    .line 325
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 326
    .line 327
    .line 328
    move-result v6

    .line 329
    if-eqz v6, :cond_c

    .line 330
    .line 331
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 332
    .line 333
    .line 334
    move-result-wide v8

    .line 335
    invoke-static {v7, v8, v9}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyPerspective([DD)V

    .line 336
    .line 337
    .line 338
    goto/16 :goto_11

    .line 339
    .line 340
    :sswitch_5
    move v5, v8

    .line 341
    move/from16 v17, v14

    .line 342
    .line 343
    move v14, v9

    .line 344
    const-string v6, "skewY"

    .line 345
    .line 346
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 347
    .line 348
    .line 349
    move-result v6

    .line 350
    if-eqz v6, :cond_c

    .line 351
    .line 352
    sget-object v6, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 353
    .line 354
    invoke-virtual {v6, v10, v11}, Lcom/facebook/react/uimanager/TransformHelper;->convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 355
    .line 356
    .line 357
    move-result-wide v8

    .line 358
    invoke-static {v7, v8, v9}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applySkewY([DD)V

    .line 359
    .line 360
    .line 361
    goto/16 :goto_11

    .line 362
    .line 363
    :sswitch_6
    move v5, v8

    .line 364
    move/from16 v17, v14

    .line 365
    .line 366
    move v14, v9

    .line 367
    const-string v6, "skewX"

    .line 368
    .line 369
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 370
    .line 371
    .line 372
    move-result v6

    .line 373
    if-eqz v6, :cond_c

    .line 374
    .line 375
    sget-object v6, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 376
    .line 377
    invoke-virtual {v6, v10, v11}, Lcom/facebook/react/uimanager/TransformHelper;->convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 378
    .line 379
    .line 380
    move-result-wide v8

    .line 381
    invoke-static {v7, v8, v9}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applySkewX([DD)V

    .line 382
    .line 383
    .line 384
    goto/16 :goto_11

    .line 385
    .line 386
    :sswitch_7
    move v5, v8

    .line 387
    move/from16 v17, v14

    .line 388
    .line 389
    move v14, v9

    .line 390
    const-string v6, "scale"

    .line 391
    .line 392
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 393
    .line 394
    .line 395
    move-result v6

    .line 396
    if-eqz v6, :cond_c

    .line 397
    .line 398
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 399
    .line 400
    .line 401
    move-result-wide v8

    .line 402
    invoke-static {v7, v8, v9}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyScaleX([DD)V

    .line 403
    .line 404
    .line 405
    invoke-static {v7, v8, v9}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyScaleY([DD)V

    .line 406
    .line 407
    .line 408
    goto/16 :goto_11

    .line 409
    .line 410
    :sswitch_8
    move v5, v8

    .line 411
    move/from16 v17, v14

    .line 412
    .line 413
    move v14, v9

    .line 414
    const-string v6, "scaleY"

    .line 415
    .line 416
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 417
    .line 418
    .line 419
    move-result v6

    .line 420
    if-eqz v6, :cond_c

    .line 421
    .line 422
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 423
    .line 424
    .line 425
    move-result-wide v8

    .line 426
    invoke-static {v7, v8, v9}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyScaleY([DD)V

    .line 427
    .line 428
    .line 429
    goto/16 :goto_11

    .line 430
    .line 431
    :sswitch_9
    move v5, v8

    .line 432
    move/from16 v17, v14

    .line 433
    .line 434
    move v14, v9

    .line 435
    const-string v6, "scaleX"

    .line 436
    .line 437
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 438
    .line 439
    .line 440
    move-result v6

    .line 441
    if-eqz v6, :cond_c

    .line 442
    .line 443
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 444
    .line 445
    .line 446
    move-result-wide v8

    .line 447
    invoke-static {v7, v8, v9}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyScaleX([DD)V

    .line 448
    .line 449
    .line 450
    goto/16 :goto_11

    .line 451
    .line 452
    :sswitch_a
    move v5, v8

    .line 453
    move/from16 v17, v14

    .line 454
    .line 455
    move v14, v9

    .line 456
    const-string v6, "rotate"

    .line 457
    .line 458
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 459
    .line 460
    .line 461
    move-result v6

    .line 462
    if-eqz v6, :cond_c

    .line 463
    .line 464
    :goto_a
    sget-object v6, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 465
    .line 466
    invoke-virtual {v6, v10, v11}, Lcom/facebook/react/uimanager/TransformHelper;->convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 467
    .line 468
    .line 469
    move-result-wide v8

    .line 470
    invoke-static {v7, v8, v9}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyRotateZ([DD)V

    .line 471
    .line 472
    .line 473
    goto/16 :goto_11

    .line 474
    .line 475
    :sswitch_b
    move v5, v8

    .line 476
    move/from16 v17, v14

    .line 477
    .line 478
    move v14, v9

    .line 479
    const-string v6, "matrix"

    .line 480
    .line 481
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 482
    .line 483
    .line 484
    move-result v6

    .line 485
    if-eqz v6, :cond_c

    .line 486
    .line 487
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 488
    .line 489
    .line 490
    move-result-object v6

    .line 491
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 492
    .line 493
    .line 494
    move/from16 v8, v17

    .line 495
    .line 496
    const/16 v9, 0x10

    .line 497
    .line 498
    :goto_b
    if-ge v8, v9, :cond_f

    .line 499
    .line 500
    invoke-interface {v6, v8}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 501
    .line 502
    .line 503
    move-result-wide v10

    .line 504
    aput-wide v10, v7, v8

    .line 505
    .line 506
    add-int/lit8 v8, v8, 0x1

    .line 507
    .line 508
    goto :goto_b

    .line 509
    :sswitch_c
    move v5, v8

    .line 510
    move/from16 v17, v14

    .line 511
    .line 512
    move v14, v9

    .line 513
    const-string v6, "translateY"

    .line 514
    .line 515
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 516
    .line 517
    .line 518
    move-result v6

    .line 519
    if-eqz v6, :cond_c

    .line 520
    .line 521
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    .line 522
    .line 523
    .line 524
    move-result-object v6

    .line 525
    sget-object v8, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    .line 526
    .line 527
    if-ne v6, v8, :cond_b

    .line 528
    .line 529
    sget-object v6, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 530
    .line 531
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 532
    .line 533
    .line 534
    move-result-object v8

    .line 535
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 536
    .line 537
    .line 538
    float-to-double v10, v3

    .line 539
    invoke-virtual {v6, v8, v10, v11}, Lcom/facebook/react/uimanager/TransformHelper;->parseTranslateValue$ReactAndroid(Ljava/lang/String;D)D

    .line 540
    .line 541
    .line 542
    move-result-wide v10

    .line 543
    :goto_c
    const-wide/16 v12, 0x0

    .line 544
    .line 545
    goto :goto_d

    .line 546
    :cond_b
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 547
    .line 548
    .line 549
    move-result-wide v10

    .line 550
    goto :goto_c

    .line 551
    :goto_d
    invoke-static {v7, v12, v13, v10, v11}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyTranslate2D([DDD)V

    .line 552
    .line 553
    .line 554
    goto :goto_11

    .line 555
    :sswitch_d
    move v5, v8

    .line 556
    move/from16 v17, v14

    .line 557
    .line 558
    move v14, v9

    .line 559
    const-string v6, "translateX"

    .line 560
    .line 561
    invoke-virtual {v11, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 562
    .line 563
    .line 564
    move-result v6

    .line 565
    if-nez v6, :cond_d

    .line 566
    .line 567
    :cond_c
    :goto_e
    const-string v6, "Unsupported transform type: "

    .line 568
    .line 569
    invoke-virtual {v6, v11}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 570
    .line 571
    .line 572
    move-result-object v6

    .line 573
    const-string v8, "ReactNative"

    .line 574
    .line 575
    invoke-static {v8, v6}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 576
    .line 577
    .line 578
    goto :goto_11

    .line 579
    :cond_d
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    .line 580
    .line 581
    .line 582
    move-result-object v6

    .line 583
    sget-object v8, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    .line 584
    .line 585
    if-ne v6, v8, :cond_e

    .line 586
    .line 587
    sget-object v6, Lcom/facebook/react/uimanager/TransformHelper;->INSTANCE:Lcom/facebook/react/uimanager/TransformHelper;

    .line 588
    .line 589
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 590
    .line 591
    .line 592
    move-result-object v8

    .line 593
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 594
    .line 595
    .line 596
    float-to-double v10, v2

    .line 597
    invoke-virtual {v6, v8, v10, v11}, Lcom/facebook/react/uimanager/TransformHelper;->parseTranslateValue$ReactAndroid(Ljava/lang/String;D)D

    .line 598
    .line 599
    .line 600
    move-result-wide v10

    .line 601
    :goto_f
    const-wide/16 v12, 0x0

    .line 602
    .line 603
    goto :goto_10

    .line 604
    :cond_e
    invoke-interface {v10, v11}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 605
    .line 606
    .line 607
    move-result-wide v10

    .line 608
    goto :goto_f

    .line 609
    :goto_10
    invoke-static {v7, v10, v11, v12, v13}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyTranslate2D([DDD)V

    .line 610
    .line 611
    .line 612
    :cond_f
    :goto_11
    invoke-static {v1, v1, v7}, Lcom/facebook/react/uimanager/MatrixMathHelper;->multiplyInto([D[D[D)V

    .line 613
    .line 614
    .line 615
    add-int/lit8 v6, v14, 0x1

    .line 616
    .line 617
    move v8, v5

    .line 618
    move/from16 v14, v17

    .line 619
    .line 620
    move v9, v6

    .line 621
    goto/16 :goto_2

    .line 622
    .line 623
    :goto_12
    if-eqz v4, :cond_10

    .line 624
    .line 625
    invoke-static {v7}, Lcom/facebook/react/uimanager/MatrixMathHelper;->resetIdentityMatrix([D)V

    .line 626
    .line 627
    .line 628
    aget-wide v2, v4, v17

    .line 629
    .line 630
    neg-double v8, v2

    .line 631
    const/16 v16, 0x1

    .line 632
    .line 633
    aget-wide v2, v4, v16

    .line 634
    .line 635
    neg-double v10, v2

    .line 636
    const/4 v14, 0x2

    .line 637
    aget-wide v2, v4, v14

    .line 638
    .line 639
    neg-double v12, v2

    .line 640
    invoke-static/range {v7 .. v13}, Lcom/facebook/react/uimanager/MatrixMathHelper;->applyTranslate3D([DDDD)V

    .line 641
    .line 642
    .line 643
    invoke-static {v1, v1, v7}, Lcom/facebook/react/uimanager/MatrixMathHelper;->multiplyInto([D[D[D)V

    .line 644
    .line 645
    .line 646
    :cond_10
    return-void

    .line 647
    :sswitch_data_0
    .sparse-switch
        -0x66a2c736 -> :sswitch_d
        -0x66a2c735 -> :sswitch_c
        -0x4072683f -> :sswitch_b
        -0x372522a5 -> :sswitch_a
        -0x3621dfb2 -> :sswitch_9
        -0x3621dfb1 -> :sswitch_8
        0x683094a -> :sswitch_7
        0x686bc8e -> :sswitch_6
        0x686bc8f -> :sswitch_5
        0xc653a3c -> :sswitch_4
        0x3ec0f14e -> :sswitch_3
        0x5280ce5d -> :sswitch_2
        0x5280ce5e -> :sswitch_1
        0x5280ce5f -> :sswitch_0
    .end sparse-switch
.end method

.method public static final processTransform(Lcom/facebook/react/bridge/ReadableArray;[DFFLcom/facebook/react/bridge/ReadableArray;Z)V
    .locals 0

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 647
    invoke-static {p0, p1, p2, p3, p4}, Lcom/facebook/react/uimanager/TransformHelper;->processTransform(Lcom/facebook/react/bridge/ReadableArray;[DFFLcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method


# virtual methods
.method public final convertToRadians$ReactAndroid(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getType(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    sget-object v0, Lcom/facebook/react/bridge/ReadableType;->String:Lcom/facebook/react/bridge/ReadableType;

    .line 12
    .line 13
    const/4 v1, 0x1

    .line 14
    if-ne p0, v0, :cond_2

    .line 15
    .line 16
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    const-string p1, "rad"

    .line 24
    .line 25
    const/4 p2, 0x0

    .line 26
    invoke-static {p0, p1, p2}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    const/4 v0, 0x3

    .line 31
    if-eqz p1, :cond_0

    .line 32
    .line 33
    invoke-static {v0, p0}, Lrq2;->r(ILjava/lang/String;)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    goto :goto_0

    .line 38
    :cond_0
    const-string p1, "deg"

    .line 39
    .line 40
    invoke-static {p0, p1, p2}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    if-eqz p1, :cond_1

    .line 45
    .line 46
    invoke-static {v0, p0}, Lrq2;->r(ILjava/lang/String;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    move v1, p2

    .line 51
    :cond_1
    :goto_0
    invoke-static {p0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 52
    .line 53
    .line 54
    move-result-wide p0

    .line 55
    goto :goto_1

    .line 56
    :cond_2
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 57
    .line 58
    .line 59
    move-result-wide p0

    .line 60
    :goto_1
    if-eqz v1, :cond_3

    .line 61
    .line 62
    return-wide p0

    .line 63
    :cond_3
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/MatrixMathHelper;->degreesToRadians(D)D

    .line 64
    .line 65
    .line 66
    move-result-wide p0

    .line 67
    return-wide p0
.end method

.method public final parseTranslateValue$ReactAndroid(Ljava/lang/String;D)D
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    const-string p0, "%"

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-static {p1, p0, v0}, Lzq2;->i(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    invoke-static {p0, p1}, Lrq2;->r(ILjava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-static {p0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 19
    .line 20
    .line 21
    move-result-wide p0

    .line 22
    mul-double/2addr p0, p2

    .line 23
    const-wide/high16 p2, 0x4059000000000000L    # 100.0

    .line 24
    .line 25
    div-double/2addr p0, p2

    .line 26
    return-wide p0

    .line 27
    :cond_0
    invoke-static {p1}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 28
    .line 29
    .line 30
    move-result-wide p0
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 31
    return-wide p0

    .line 32
    :catch_0
    const-string p0, "Invalid translate value: "

    .line 33
    .line 34
    invoke-virtual {p0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    const-string p1, "ReactNative"

    .line 39
    .line 40
    invoke-static {p1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    const-wide/16 p0, 0x0

    .line 44
    .line 45
    return-wide p0
.end method

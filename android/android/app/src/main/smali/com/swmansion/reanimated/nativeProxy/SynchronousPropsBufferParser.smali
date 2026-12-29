.class public final Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final CMD_BACKGROUND_COLOR:I = 0xf

.field private static final CMD_BORDER_BLOCK_COLOR:I = 0x2f

.field private static final CMD_BORDER_BLOCK_END_COLOR:I = 0x31

.field private static final CMD_BORDER_BLOCK_START_COLOR:I = 0x30

.field private static final CMD_BORDER_BOTTOM_COLOR:I = 0x2a

.field private static final CMD_BORDER_BOTTOM_END_RADIUS:I = 0x1c

.field private static final CMD_BORDER_BOTTOM_LEFT_RADIUS:I = 0x19

.field private static final CMD_BORDER_BOTTOM_RIGHT_RADIUS:I = 0x1a

.field private static final CMD_BORDER_BOTTOM_START_RADIUS:I = 0x1b

.field private static final CMD_BORDER_COLOR:I = 0x28

.field private static final CMD_BORDER_END_COLOR:I = 0x2e

.field private static final CMD_BORDER_END_END_RADIUS:I = 0x20

.field private static final CMD_BORDER_END_START_RADIUS:I = 0x1f

.field private static final CMD_BORDER_LEFT_COLOR:I = 0x2b

.field private static final CMD_BORDER_RADIUS:I = 0x14

.field private static final CMD_BORDER_RIGHT_COLOR:I = 0x2c

.field private static final CMD_BORDER_START_COLOR:I = 0x2d

.field private static final CMD_BORDER_START_END_RADIUS:I = 0x1e

.field private static final CMD_BORDER_START_START_RADIUS:I = 0x1d

.field private static final CMD_BORDER_TOP_COLOR:I = 0x29

.field private static final CMD_BORDER_TOP_END_RADIUS:I = 0x18

.field private static final CMD_BORDER_TOP_LEFT_RADIUS:I = 0x15

.field private static final CMD_BORDER_TOP_RIGHT_RADIUS:I = 0x16

.field private static final CMD_BORDER_TOP_START_RADIUS:I = 0x17

.field private static final CMD_ELEVATION:I = 0xb

.field private static final CMD_END_OF_TRANSFORM:I = 0x3

.field private static final CMD_END_OF_VIEW:I = 0x4

.field private static final CMD_OPACITY:I = 0xa

.field private static final CMD_OUTLINE_COLOR:I = 0x32

.field private static final CMD_OUTLINE_OFFSET:I = 0x33

.field private static final CMD_OUTLINE_WIDTH:I = 0x34

.field private static final CMD_PLACEHOLDER_TEXT_COLOR:I = 0x12

.field private static final CMD_SHADOW_COLOR:I = 0x13

.field private static final CMD_START_OF_TRANSFORM:I = 0x2

.field private static final CMD_START_OF_VIEW:I = 0x1

.field private static final CMD_TINT_COLOR:I = 0x11

.field private static final CMD_TRANSFORM_MATRIX:I = 0x6f

.field private static final CMD_TRANSFORM_PERSPECTIVE:I = 0x70

.field private static final CMD_TRANSFORM_ROTATE:I = 0x69

.field private static final CMD_TRANSFORM_ROTATE_X:I = 0x6a

.field private static final CMD_TRANSFORM_ROTATE_Y:I = 0x6b

.field private static final CMD_TRANSFORM_ROTATE_Z:I = 0x6c

.field private static final CMD_TRANSFORM_SCALE:I = 0x66

.field private static final CMD_TRANSFORM_SCALE_X:I = 0x67

.field private static final CMD_TRANSFORM_SCALE_Y:I = 0x68

.field private static final CMD_TRANSFORM_SKEW_X:I = 0x6d

.field private static final CMD_TRANSFORM_SKEW_Y:I = 0x6e

.field private static final CMD_TRANSFORM_TRANSLATE_X:I = 0x64

.field private static final CMD_TRANSFORM_TRANSLATE_Y:I = 0x65

.field private static final CMD_UNIT_DEG:I = 0xc8

.field private static final CMD_UNIT_PERCENT:I = 0xcb

.field private static final CMD_UNIT_PX:I = 0xca

.field private static final CMD_UNIT_RAD:I = 0xc9

.field public static final INSTANCE:Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;->INSTANCE:Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;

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

.method private final commandToString(I)Ljava/lang/String;
    .locals 0

    .line 1
    const/16 p0, 0xa

    .line 2
    .line 3
    if-eq p1, p0, :cond_2

    .line 4
    .line 5
    const/16 p0, 0xb

    .line 6
    .line 7
    if-eq p1, p0, :cond_1

    .line 8
    .line 9
    const/16 p0, 0xf

    .line 10
    .line 11
    if-eq p1, p0, :cond_0

    .line 12
    .line 13
    packed-switch p1, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    packed-switch p1, :pswitch_data_1

    .line 17
    .line 18
    .line 19
    const-string p0, "Unknown command: "

    .line 20
    .line 21
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    return-object p0

    .line 30
    :pswitch_0
    const-string p0, "outlineWidth"

    .line 31
    .line 32
    return-object p0

    .line 33
    :pswitch_1
    const-string p0, "outlineOffset"

    .line 34
    .line 35
    return-object p0

    .line 36
    :pswitch_2
    const-string p0, "outlineColor"

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_3
    const-string p0, "borderBlockEndColor"

    .line 40
    .line 41
    return-object p0

    .line 42
    :pswitch_4
    const-string p0, "borderBlockStartColor"

    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_5
    const-string p0, "borderBlockColor"

    .line 46
    .line 47
    return-object p0

    .line 48
    :pswitch_6
    const-string p0, "borderEndColor"

    .line 49
    .line 50
    return-object p0

    .line 51
    :pswitch_7
    const-string p0, "borderStartColor"

    .line 52
    .line 53
    return-object p0

    .line 54
    :pswitch_8
    const-string p0, "borderRightColor"

    .line 55
    .line 56
    return-object p0

    .line 57
    :pswitch_9
    const-string p0, "borderLeftColor"

    .line 58
    .line 59
    return-object p0

    .line 60
    :pswitch_a
    const-string p0, "borderBottomColor"

    .line 61
    .line 62
    return-object p0

    .line 63
    :pswitch_b
    const-string p0, "borderTopColor"

    .line 64
    .line 65
    return-object p0

    .line 66
    :pswitch_c
    const-string p0, "borderColor"

    .line 67
    .line 68
    return-object p0

    .line 69
    :pswitch_d
    const-string p0, "borderEndEndRadius"

    .line 70
    .line 71
    return-object p0

    .line 72
    :pswitch_e
    const-string p0, "borderEndStartRadius"

    .line 73
    .line 74
    return-object p0

    .line 75
    :pswitch_f
    const-string p0, "borderStartEndRadius"

    .line 76
    .line 77
    return-object p0

    .line 78
    :pswitch_10
    const-string p0, "borderStartStartRadius"

    .line 79
    .line 80
    return-object p0

    .line 81
    :pswitch_11
    const-string p0, "borderBottomEndRadius"

    .line 82
    .line 83
    return-object p0

    .line 84
    :pswitch_12
    const-string p0, "borderBottomStartRadius"

    .line 85
    .line 86
    return-object p0

    .line 87
    :pswitch_13
    const-string p0, "borderBottomRightRadius"

    .line 88
    .line 89
    return-object p0

    .line 90
    :pswitch_14
    const-string p0, "borderBottomLeftRadius"

    .line 91
    .line 92
    return-object p0

    .line 93
    :pswitch_15
    const-string p0, "borderTopEndRadius"

    .line 94
    .line 95
    return-object p0

    .line 96
    :pswitch_16
    const-string p0, "borderTopStartRadius"

    .line 97
    .line 98
    return-object p0

    .line 99
    :pswitch_17
    const-string p0, "borderTopRightRadius"

    .line 100
    .line 101
    return-object p0

    .line 102
    :pswitch_18
    const-string p0, "borderTopLeftRadius"

    .line 103
    .line 104
    return-object p0

    .line 105
    :pswitch_19
    const-string p0, "borderRadius"

    .line 106
    .line 107
    return-object p0

    .line 108
    :pswitch_1a
    const-string p0, "shadowColor"

    .line 109
    .line 110
    return-object p0

    .line 111
    :pswitch_1b
    const-string p0, "placeholderTextColor"

    .line 112
    .line 113
    return-object p0

    .line 114
    :pswitch_1c
    const-string p0, "tintColor"

    .line 115
    .line 116
    return-object p0

    .line 117
    :cond_0
    const-string p0, "backgroundColor"

    .line 118
    .line 119
    return-object p0

    .line 120
    :cond_1
    const-string p0, "elevation"

    .line 121
    .line 122
    return-object p0

    .line 123
    :cond_2
    const-string p0, "opacity"

    .line 124
    .line 125
    return-object p0

    .line 126
    nop

    .line 127
    :pswitch_data_0
    .packed-switch 0x11
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
    .end packed-switch

    .line 128
    .line 129
    .line 130
    .line 131
    .line 132
    .line 133
    .line 134
    .line 135
    .line 136
    .line 137
    .line 138
    .line 139
    .line 140
    .line 141
    .line 142
    .line 143
    .line 144
    .line 145
    .line 146
    .line 147
    .line 148
    .line 149
    .line 150
    .line 151
    .line 152
    .line 153
    .line 154
    .line 155
    .line 156
    .line 157
    .line 158
    .line 159
    .line 160
    .line 161
    .line 162
    .line 163
    :pswitch_data_1
    .packed-switch 0x28
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private final transformCommandToString(I)Ljava/lang/String;
    .locals 0

    .line 1
    packed-switch p1, :pswitch_data_0

    .line 2
    .line 3
    .line 4
    const-string p0, "Unknown transform command: "

    .line 5
    .line 6
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-static {p0}, Lp42;->m(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    const-string p0, "perspective"

    .line 16
    .line 17
    return-object p0

    .line 18
    :pswitch_1
    const-string p0, "matrix"

    .line 19
    .line 20
    return-object p0

    .line 21
    :pswitch_2
    const-string p0, "skewY"

    .line 22
    .line 23
    return-object p0

    .line 24
    :pswitch_3
    const-string p0, "skewX"

    .line 25
    .line 26
    return-object p0

    .line 27
    :pswitch_4
    const-string p0, "rotateZ"

    .line 28
    .line 29
    return-object p0

    .line 30
    :pswitch_5
    const-string p0, "rotateY"

    .line 31
    .line 32
    return-object p0

    .line 33
    :pswitch_6
    const-string p0, "rotateX"

    .line 34
    .line 35
    return-object p0

    .line 36
    :pswitch_7
    const-string p0, "rotate"

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_8
    const-string p0, "scaleY"

    .line 40
    .line 41
    return-object p0

    .line 42
    :pswitch_9
    const-string p0, "scaleX"

    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_a
    const-string p0, "scale"

    .line 46
    .line 47
    return-object p0

    .line 48
    :pswitch_b
    const-string p0, "translateY"

    .line 49
    .line 50
    return-object p0

    .line 51
    :pswitch_c
    const-string p0, "translateX"

    .line 52
    .line 53
    return-object p0

    .line 54
    nop

    .line 55
    :pswitch_data_0
    .packed-switch 0x64
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method


# virtual methods
.method public final parse([I[DLkotlin/jvm/functions/Function2;)V
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "([I[D",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static/range {p1 .. p1}, Ljava/util/Arrays;->stream([I)Ljava/util/stream/IntStream;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-interface {v1}, Ljava/util/stream/IntStream;->iterator()Ljava/util/PrimitiveIterator$OfInt;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-static/range {p2 .. p2}, Ljava/util/Arrays;->stream([D)Ljava/util/stream/DoubleStream;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-interface {v2}, Ljava/util/stream/DoubleStream;->iterator()Ljava/util/PrimitiveIterator$OfDouble;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    new-instance v3, Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 29
    .line 30
    invoke-direct {v3}, Lcom/facebook/react/bridge/JavaOnlyMap;-><init>()V

    .line 31
    .line 32
    .line 33
    const/4 v4, -0x1

    .line 34
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    if-eqz v5, :cond_d

    .line 39
    .line 40
    invoke-interface {v1}, Ljava/util/PrimitiveIterator$OfInt;->nextInt()I

    .line 41
    .line 42
    .line 43
    move-result v5

    .line 44
    const/4 v6, 0x1

    .line 45
    if-eq v5, v6, :cond_c

    .line 46
    .line 47
    const/4 v6, 0x2

    .line 48
    const-string v7, "%"

    .line 49
    .line 50
    const/16 v8, 0xcb

    .line 51
    .line 52
    const/16 v9, 0xca

    .line 53
    .line 54
    const-string v10, "Unknown unit command"

    .line 55
    .line 56
    if-eq v5, v6, :cond_5

    .line 57
    .line 58
    const/4 v6, 0x4

    .line 59
    if-eq v5, v6, :cond_4

    .line 60
    .line 61
    const/16 v6, 0xf

    .line 62
    .line 63
    if-eq v5, v6, :cond_3

    .line 64
    .line 65
    const/16 v6, 0xa

    .line 66
    .line 67
    if-eq v5, v6, :cond_2

    .line 68
    .line 69
    const/16 v6, 0xb

    .line 70
    .line 71
    if-eq v5, v6, :cond_2

    .line 72
    .line 73
    packed-switch v5, :pswitch_data_0

    .line 74
    .line 75
    .line 76
    packed-switch v5, :pswitch_data_1

    .line 77
    .line 78
    .line 79
    const-string v0, "Unexpected command: "

    .line 80
    .line 81
    invoke-static {v5, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    invoke-static {v0}, Lp42;->m(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :pswitch_0
    invoke-direct {v0, v5}, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;->commandToString(I)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v5

    .line 93
    invoke-interface {v2}, Ljava/util/PrimitiveIterator$OfDouble;->nextDouble()D

    .line 94
    .line 95
    .line 96
    move-result-wide v11

    .line 97
    invoke-interface {v1}, Ljava/util/PrimitiveIterator$OfInt;->nextInt()I

    .line 98
    .line 99
    .line 100
    move-result v6

    .line 101
    if-eq v6, v9, :cond_1

    .line 102
    .line 103
    if-ne v6, v8, :cond_0

    .line 104
    .line 105
    new-instance v6, Ljava/lang/StringBuilder;

    .line 106
    .line 107
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 108
    .line 109
    .line 110
    invoke-virtual {v6, v11, v12}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v6

    .line 120
    invoke-virtual {v3, v5, v6}, Lcom/facebook/react/bridge/JavaOnlyMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_0
    invoke-static {v10}, Lp42;->m(Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    return-void

    .line 128
    :cond_1
    invoke-virtual {v3, v5, v11, v12}, Lcom/facebook/react/bridge/JavaOnlyMap;->putDouble(Ljava/lang/String;D)V

    .line 129
    .line 130
    .line 131
    goto :goto_0

    .line 132
    :cond_2
    :pswitch_1
    invoke-direct {v0, v5}, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;->commandToString(I)Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v5

    .line 136
    invoke-interface {v2}, Ljava/util/PrimitiveIterator$OfDouble;->nextDouble()D

    .line 137
    .line 138
    .line 139
    move-result-wide v6

    .line 140
    invoke-virtual {v3, v5, v6, v7}, Lcom/facebook/react/bridge/JavaOnlyMap;->putDouble(Ljava/lang/String;D)V

    .line 141
    .line 142
    .line 143
    goto :goto_0

    .line 144
    :cond_3
    :pswitch_2
    invoke-direct {v0, v5}, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;->commandToString(I)Ljava/lang/String;

    .line 145
    .line 146
    .line 147
    move-result-object v5

    .line 148
    invoke-interface {v1}, Ljava/util/PrimitiveIterator$OfInt;->nextInt()I

    .line 149
    .line 150
    .line 151
    move-result v6

    .line 152
    invoke-virtual {v3, v5, v6}, Lcom/facebook/react/bridge/JavaOnlyMap;->putInt(Ljava/lang/String;I)V

    .line 153
    .line 154
    .line 155
    goto :goto_0

    .line 156
    :cond_4
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 157
    .line 158
    .line 159
    move-result-object v5

    .line 160
    move-object/from16 v6, p3

    .line 161
    .line 162
    invoke-interface {v6, v5, v3}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 163
    .line 164
    .line 165
    goto/16 :goto_0

    .line 166
    .line 167
    :cond_5
    new-instance v5, Lcom/facebook/react/bridge/JavaOnlyArray;

    .line 168
    .line 169
    invoke-direct {v5}, Lcom/facebook/react/bridge/JavaOnlyArray;-><init>()V

    .line 170
    .line 171
    .line 172
    :goto_1
    invoke-interface {v1}, Ljava/util/PrimitiveIterator$OfInt;->nextInt()I

    .line 173
    .line 174
    .line 175
    move-result v11

    .line 176
    const/4 v12, 0x3

    .line 177
    if-ne v11, v12, :cond_6

    .line 178
    .line 179
    const-string v7, "transform"

    .line 180
    .line 181
    invoke-virtual {v3, v7, v5}, Lcom/facebook/react/bridge/JavaOnlyMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 182
    .line 183
    .line 184
    goto/16 :goto_0

    .line 185
    .line 186
    :cond_6
    invoke-direct {v0, v11}, Lcom/swmansion/reanimated/nativeProxy/SynchronousPropsBufferParser;->transformCommandToString(I)Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v12

    .line 190
    packed-switch v11, :pswitch_data_2

    .line 191
    .line 192
    .line 193
    const-string v0, "Unknown transform type: "

    .line 194
    .line 195
    invoke-static {v11, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v0

    .line 199
    invoke-static {v0}, Lp42;->m(Ljava/lang/String;)V

    .line 200
    .line 201
    .line 202
    return-void

    .line 203
    :pswitch_3
    invoke-interface {v1}, Ljava/util/PrimitiveIterator$OfInt;->nextInt()I

    .line 204
    .line 205
    .line 206
    move-result v11

    .line 207
    new-instance v13, Lcom/facebook/react/bridge/JavaOnlyArray;

    .line 208
    .line 209
    invoke-direct {v13}, Lcom/facebook/react/bridge/JavaOnlyArray;-><init>()V

    .line 210
    .line 211
    .line 212
    const/4 v14, 0x0

    .line 213
    :goto_2
    if-ge v14, v11, :cond_7

    .line 214
    .line 215
    invoke-interface {v2}, Ljava/util/PrimitiveIterator$OfDouble;->nextDouble()D

    .line 216
    .line 217
    .line 218
    move-result-wide v8

    .line 219
    invoke-virtual {v13, v8, v9}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushDouble(D)V

    .line 220
    .line 221
    .line 222
    add-int/lit8 v14, v14, 0x1

    .line 223
    .line 224
    goto :goto_2

    .line 225
    :cond_7
    sget-object v8, Lcom/facebook/react/bridge/JavaOnlyMap;->Companion:Lcom/facebook/react/bridge/JavaOnlyMap$Companion;

    .line 226
    .line 227
    filled-new-array {v12, v13}, [Ljava/lang/Object;

    .line 228
    .line 229
    .line 230
    move-result-object v9

    .line 231
    invoke-virtual {v8, v9}, Lcom/facebook/react/bridge/JavaOnlyMap$Companion;->of([Ljava/lang/Object;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 232
    .line 233
    .line 234
    move-result-object v8

    .line 235
    invoke-virtual {v5, v8}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 236
    .line 237
    .line 238
    goto :goto_1

    .line 239
    :pswitch_4
    invoke-interface {v2}, Ljava/util/PrimitiveIterator$OfDouble;->nextDouble()D

    .line 240
    .line 241
    .line 242
    move-result-wide v8

    .line 243
    invoke-interface {v1}, Ljava/util/PrimitiveIterator$OfInt;->nextInt()I

    .line 244
    .line 245
    .line 246
    move-result v11

    .line 247
    const/16 v13, 0xc8

    .line 248
    .line 249
    if-eq v11, v13, :cond_9

    .line 250
    .line 251
    const/16 v13, 0xc9

    .line 252
    .line 253
    if-ne v11, v13, :cond_8

    .line 254
    .line 255
    const-string v11, "rad"

    .line 256
    .line 257
    goto :goto_3

    .line 258
    :cond_8
    invoke-static {v10}, Lp42;->m(Ljava/lang/String;)V

    .line 259
    .line 260
    .line 261
    return-void

    .line 262
    :cond_9
    const-string v11, "deg"

    .line 263
    .line 264
    :goto_3
    sget-object v13, Lcom/facebook/react/bridge/JavaOnlyMap;->Companion:Lcom/facebook/react/bridge/JavaOnlyMap$Companion;

    .line 265
    .line 266
    new-instance v14, Ljava/lang/StringBuilder;

    .line 267
    .line 268
    invoke-direct {v14}, Ljava/lang/StringBuilder;-><init>()V

    .line 269
    .line 270
    .line 271
    invoke-virtual {v14, v8, v9}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 272
    .line 273
    .line 274
    invoke-virtual {v14, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 275
    .line 276
    .line 277
    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 278
    .line 279
    .line 280
    move-result-object v8

    .line 281
    filled-new-array {v12, v8}, [Ljava/lang/Object;

    .line 282
    .line 283
    .line 284
    move-result-object v8

    .line 285
    invoke-virtual {v13, v8}, Lcom/facebook/react/bridge/JavaOnlyMap$Companion;->of([Ljava/lang/Object;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 286
    .line 287
    .line 288
    move-result-object v8

    .line 289
    invoke-virtual {v5, v8}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 290
    .line 291
    .line 292
    goto :goto_1

    .line 293
    :pswitch_5
    invoke-interface {v2}, Ljava/util/PrimitiveIterator$OfDouble;->nextDouble()D

    .line 294
    .line 295
    .line 296
    move-result-wide v8

    .line 297
    sget-object v11, Lcom/facebook/react/bridge/JavaOnlyMap;->Companion:Lcom/facebook/react/bridge/JavaOnlyMap$Companion;

    .line 298
    .line 299
    invoke-static {v8, v9}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 300
    .line 301
    .line 302
    move-result-object v8

    .line 303
    filled-new-array {v12, v8}, [Ljava/lang/Object;

    .line 304
    .line 305
    .line 306
    move-result-object v8

    .line 307
    invoke-virtual {v11, v8}, Lcom/facebook/react/bridge/JavaOnlyMap$Companion;->of([Ljava/lang/Object;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 308
    .line 309
    .line 310
    move-result-object v8

    .line 311
    invoke-virtual {v5, v8}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 312
    .line 313
    .line 314
    goto/16 :goto_1

    .line 315
    .line 316
    :pswitch_6
    invoke-interface {v2}, Ljava/util/PrimitiveIterator$OfDouble;->nextDouble()D

    .line 317
    .line 318
    .line 319
    move-result-wide v8

    .line 320
    invoke-interface {v1}, Ljava/util/PrimitiveIterator$OfInt;->nextInt()I

    .line 321
    .line 322
    .line 323
    move-result v11

    .line 324
    const/16 v13, 0xca

    .line 325
    .line 326
    if-eq v11, v13, :cond_b

    .line 327
    .line 328
    const/16 v14, 0xcb

    .line 329
    .line 330
    if-ne v11, v14, :cond_a

    .line 331
    .line 332
    sget-object v11, Lcom/facebook/react/bridge/JavaOnlyMap;->Companion:Lcom/facebook/react/bridge/JavaOnlyMap$Companion;

    .line 333
    .line 334
    new-instance v15, Ljava/lang/StringBuilder;

    .line 335
    .line 336
    invoke-direct {v15}, Ljava/lang/StringBuilder;-><init>()V

    .line 337
    .line 338
    .line 339
    invoke-virtual {v15, v8, v9}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 340
    .line 341
    .line 342
    invoke-virtual {v15, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 343
    .line 344
    .line 345
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 346
    .line 347
    .line 348
    move-result-object v8

    .line 349
    filled-new-array {v12, v8}, [Ljava/lang/Object;

    .line 350
    .line 351
    .line 352
    move-result-object v8

    .line 353
    invoke-virtual {v11, v8}, Lcom/facebook/react/bridge/JavaOnlyMap$Companion;->of([Ljava/lang/Object;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 354
    .line 355
    .line 356
    move-result-object v8

    .line 357
    invoke-virtual {v5, v8}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 358
    .line 359
    .line 360
    goto/16 :goto_1

    .line 361
    .line 362
    :cond_a
    invoke-static {v10}, Lp42;->m(Ljava/lang/String;)V

    .line 363
    .line 364
    .line 365
    return-void

    .line 366
    :cond_b
    sget-object v11, Lcom/facebook/react/bridge/JavaOnlyMap;->Companion:Lcom/facebook/react/bridge/JavaOnlyMap$Companion;

    .line 367
    .line 368
    invoke-static {v8, v9}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 369
    .line 370
    .line 371
    move-result-object v8

    .line 372
    filled-new-array {v12, v8}, [Ljava/lang/Object;

    .line 373
    .line 374
    .line 375
    move-result-object v8

    .line 376
    invoke-virtual {v11, v8}, Lcom/facebook/react/bridge/JavaOnlyMap$Companion;->of([Ljava/lang/Object;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 377
    .line 378
    .line 379
    move-result-object v8

    .line 380
    invoke-virtual {v5, v8}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 381
    .line 382
    .line 383
    goto/16 :goto_1

    .line 384
    .line 385
    :cond_c
    invoke-interface {v1}, Ljava/util/PrimitiveIterator$OfInt;->nextInt()I

    .line 386
    .line 387
    .line 388
    move-result v4

    .line 389
    new-instance v3, Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 390
    .line 391
    invoke-direct {v3}, Lcom/facebook/react/bridge/JavaOnlyMap;-><init>()V

    .line 392
    .line 393
    .line 394
    goto/16 :goto_0

    .line 395
    .line 396
    :cond_d
    return-void

    .line 397
    :pswitch_data_0
    .packed-switch 0x11
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch

    .line 398
    .line 399
    .line 400
    .line 401
    .line 402
    .line 403
    .line 404
    .line 405
    .line 406
    .line 407
    .line 408
    .line 409
    .line 410
    .line 411
    .line 412
    .line 413
    .line 414
    .line 415
    .line 416
    .line 417
    .line 418
    .line 419
    .line 420
    .line 421
    .line 422
    .line 423
    .line 424
    .line 425
    .line 426
    .line 427
    .line 428
    .line 429
    .line 430
    .line 431
    .line 432
    .line 433
    :pswitch_data_1
    .packed-switch 0x28
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_1
    .end packed-switch

    .line 434
    .line 435
    .line 436
    .line 437
    .line 438
    .line 439
    .line 440
    .line 441
    .line 442
    .line 443
    .line 444
    .line 445
    .line 446
    .line 447
    .line 448
    .line 449
    .line 450
    .line 451
    .line 452
    .line 453
    .line 454
    .line 455
    .line 456
    .line 457
    .line 458
    .line 459
    .line 460
    .line 461
    .line 462
    .line 463
    :pswitch_data_2
    .packed-switch 0x64
        :pswitch_6
        :pswitch_6
        :pswitch_5
        :pswitch_5
        :pswitch_5
        :pswitch_4
        :pswitch_4
        :pswitch_4
        :pswitch_4
        :pswitch_4
        :pswitch_4
        :pswitch_3
        :pswitch_5
    .end packed-switch
.end method

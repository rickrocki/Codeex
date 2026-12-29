.class public final Lcom/swmansion/gesturehandler/core/StylusData$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/gesturehandler/core/StylusData;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/gesturehandler/core/StylusData$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final spherical2tilt(DD)Li12;
    .locals 21
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD)",
            "Li12;"
        }
    .end annotation

    .line 1
    const-wide v0, 0x3e112e0be826d695L    # 1.0E-9

    .line 2
    .line 3
    .line 4
    .line 5
    .line 6
    cmpg-double v2, p1, v0

    .line 7
    .line 8
    if-gez v2, :cond_8

    .line 9
    .line 10
    cmpg-double v2, p3, v0

    .line 11
    .line 12
    const-wide v3, 0x401921fb54442d18L    # 6.283185307179586

    .line 13
    .line 14
    .line 15
    .line 16
    .line 17
    const-wide v5, 0x3ff921fb54442d18L    # 1.5707963267948966

    .line 18
    .line 19
    .line 20
    .line 21
    .line 22
    const-wide/16 v7, 0x0

    .line 23
    .line 24
    if-ltz v2, :cond_0

    .line 25
    .line 26
    sub-double v9, p3, v3

    .line 27
    .line 28
    invoke-static {v9, v10}, Ljava/lang/Math;->abs(D)D

    .line 29
    .line 30
    .line 31
    move-result-wide v9

    .line 32
    cmpg-double v2, v9, v0

    .line 33
    .line 34
    if-ltz v2, :cond_0

    .line 35
    .line 36
    move-wide v9, v7

    .line 37
    goto :goto_0

    .line 38
    :cond_0
    move-wide v9, v5

    .line 39
    :goto_0
    sub-double v11, p3, v5

    .line 40
    .line 41
    invoke-static {v11, v12}, Ljava/lang/Math;->abs(D)D

    .line 42
    .line 43
    .line 44
    move-result-wide v13

    .line 45
    cmpg-double v2, v13, v0

    .line 46
    .line 47
    if-gez v2, :cond_1

    .line 48
    .line 49
    move-wide v7, v5

    .line 50
    :cond_1
    const-wide v13, 0x400921fb54442d18L    # Math.PI

    .line 51
    .line 52
    .line 53
    .line 54
    .line 55
    sub-double v13, p3, v13

    .line 56
    .line 57
    invoke-static {v13, v14}, Ljava/lang/Math;->abs(D)D

    .line 58
    .line 59
    .line 60
    move-result-wide v15

    .line 61
    cmpg-double v2, v15, v0

    .line 62
    .line 63
    const-wide v15, -0x4006de04abbbd2e8L    # -1.5707963267948966

    .line 64
    .line 65
    .line 66
    .line 67
    .line 68
    if-gez v2, :cond_2

    .line 69
    .line 70
    move-wide v9, v15

    .line 71
    :cond_2
    const-wide v17, 0x4012d97c7f3321d2L    # 4.71238898038469

    .line 72
    .line 73
    .line 74
    .line 75
    .line 76
    sub-double v17, p3, v17

    .line 77
    .line 78
    invoke-static/range {v17 .. v18}, Ljava/lang/Math;->abs(D)D

    .line 79
    .line 80
    .line 81
    move-result-wide v19

    .line 82
    cmpg-double v2, v19, v0

    .line 83
    .line 84
    if-gez v2, :cond_3

    .line 85
    .line 86
    move-wide v7, v15

    .line 87
    :cond_3
    cmpl-double v2, p3, v0

    .line 88
    .line 89
    if-lez v2, :cond_4

    .line 90
    .line 91
    invoke-static {v11, v12}, Ljava/lang/Math;->abs(D)D

    .line 92
    .line 93
    .line 94
    move-result-wide v19

    .line 95
    cmpg-double v2, v19, v0

    .line 96
    .line 97
    if-gez v2, :cond_4

    .line 98
    .line 99
    move-wide v7, v5

    .line 100
    move-wide v9, v7

    .line 101
    :cond_4
    invoke-static {v11, v12}, Ljava/lang/Math;->abs(D)D

    .line 102
    .line 103
    .line 104
    move-result-wide v11

    .line 105
    cmpl-double v2, v11, v0

    .line 106
    .line 107
    if-lez v2, :cond_5

    .line 108
    .line 109
    invoke-static {v13, v14}, Ljava/lang/Math;->abs(D)D

    .line 110
    .line 111
    .line 112
    move-result-wide v11

    .line 113
    cmpg-double v2, v11, v0

    .line 114
    .line 115
    if-gez v2, :cond_5

    .line 116
    .line 117
    move-wide v7, v5

    .line 118
    move-wide v9, v15

    .line 119
    :cond_5
    invoke-static {v13, v14}, Ljava/lang/Math;->abs(D)D

    .line 120
    .line 121
    .line 122
    move-result-wide v11

    .line 123
    cmpl-double v2, v11, v0

    .line 124
    .line 125
    if-lez v2, :cond_6

    .line 126
    .line 127
    invoke-static/range {v17 .. v18}, Ljava/lang/Math;->abs(D)D

    .line 128
    .line 129
    .line 130
    move-result-wide v11

    .line 131
    cmpg-double v2, v11, v0

    .line 132
    .line 133
    if-gez v2, :cond_6

    .line 134
    .line 135
    move-wide v7, v15

    .line 136
    move-wide v9, v7

    .line 137
    :cond_6
    invoke-static/range {v17 .. v18}, Ljava/lang/Math;->abs(D)D

    .line 138
    .line 139
    .line 140
    move-result-wide v11

    .line 141
    cmpl-double v2, v11, v0

    .line 142
    .line 143
    if-lez v2, :cond_7

    .line 144
    .line 145
    sub-double v2, p3, v3

    .line 146
    .line 147
    invoke-static {v2, v3}, Ljava/lang/Math;->abs(D)D

    .line 148
    .line 149
    .line 150
    move-result-wide v2

    .line 151
    cmpg-double v0, v2, v0

    .line 152
    .line 153
    if-ltz v0, :cond_9

    .line 154
    .line 155
    :cond_7
    move-wide v15, v7

    .line 156
    move-wide v5, v9

    .line 157
    goto :goto_1

    .line 158
    :cond_8
    invoke-static/range {p1 .. p2}, Ljava/lang/Math;->tan(D)D

    .line 159
    .line 160
    .line 161
    move-result-wide v0

    .line 162
    invoke-static/range {p3 .. p4}, Ljava/lang/Math;->cos(D)D

    .line 163
    .line 164
    .line 165
    move-result-wide v2

    .line 166
    div-double/2addr v2, v0

    .line 167
    invoke-static {v2, v3}, Ljava/lang/Math;->atan(D)D

    .line 168
    .line 169
    .line 170
    move-result-wide v5

    .line 171
    invoke-static/range {p3 .. p4}, Ljava/lang/Math;->sin(D)D

    .line 172
    .line 173
    .line 174
    move-result-wide v2

    .line 175
    div-double/2addr v2, v0

    .line 176
    invoke-static {v2, v3}, Ljava/lang/Math;->atan(D)D

    .line 177
    .line 178
    .line 179
    move-result-wide v15

    .line 180
    :cond_9
    :goto_1
    const-wide v0, 0x404ca5dc1a63c1f8L    # 57.29577951308232

    .line 181
    .line 182
    .line 183
    .line 184
    .line 185
    mul-double/2addr v5, v0

    .line 186
    invoke-static {v5, v6}, Ljava/lang/Math;->rint(D)D

    .line 187
    .line 188
    .line 189
    move-result-wide v2

    .line 190
    mul-double/2addr v15, v0

    .line 191
    invoke-static/range {v15 .. v16}, Ljava/lang/Math;->rint(D)D

    .line 192
    .line 193
    .line 194
    move-result-wide v0

    .line 195
    new-instance v4, Li12;

    .line 196
    .line 197
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 198
    .line 199
    .line 200
    move-result-object v2

    .line 201
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 202
    .line 203
    .line 204
    move-result-object v0

    .line 205
    invoke-direct {v4, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 206
    .line 207
    .line 208
    return-object v4
.end method


# virtual methods
.method public final fromEvent(Landroid/view/MotionEvent;)Lcom/swmansion/gesturehandler/core/StylusData;
    .locals 16

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/16 v1, 0x19

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Landroid/view/MotionEvent;->getAxisValue(I)F

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    float-to-double v1, v1

    .line 13
    const-wide v3, 0x3ff921fb54442d18L    # 1.5707963267948966

    .line 14
    .line 15
    .line 16
    .line 17
    .line 18
    sub-double v10, v3, v1

    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    invoke-virtual {v0, v1}, Landroid/view/MotionEvent;->getPressure(I)F

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    float-to-double v14, v2

    .line 26
    invoke-virtual {v0, v1}, Landroid/view/MotionEvent;->getOrientation(I)F

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    float-to-double v0, v0

    .line 31
    add-double/2addr v0, v3

    .line 32
    const-wide v2, 0x401921fb54442d18L    # 6.283185307179586

    .line 33
    .line 34
    .line 35
    .line 36
    .line 37
    rem-double/2addr v0, v2

    .line 38
    const-wide/16 v4, 0x0

    .line 39
    .line 40
    cmpg-double v4, v0, v4

    .line 41
    .line 42
    if-eqz v4, :cond_0

    .line 43
    .line 44
    invoke-static {v0, v1}, Ljava/lang/Math;->signum(D)D

    .line 45
    .line 46
    .line 47
    move-result-wide v4

    .line 48
    const-wide/high16 v6, 0x3ff0000000000000L    # 1.0

    .line 49
    .line 50
    cmpg-double v4, v4, v6

    .line 51
    .line 52
    if-eqz v4, :cond_0

    .line 53
    .line 54
    add-double/2addr v0, v2

    .line 55
    :cond_0
    move-wide v12, v0

    .line 56
    move-object/from16 v0, p0

    .line 57
    .line 58
    invoke-direct {v0, v10, v11, v12, v13}, Lcom/swmansion/gesturehandler/core/StylusData$Companion;->spherical2tilt(DD)Li12;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    new-instance v5, Lcom/swmansion/gesturehandler/core/StylusData;

    .line 63
    .line 64
    iget-object v1, v0, Li12;->W:Ljava/lang/Object;

    .line 65
    .line 66
    check-cast v1, Ljava/lang/Number;

    .line 67
    .line 68
    invoke-virtual {v1}, Ljava/lang/Number;->doubleValue()D

    .line 69
    .line 70
    .line 71
    move-result-wide v6

    .line 72
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast v0, Ljava/lang/Number;

    .line 75
    .line 76
    invoke-virtual {v0}, Ljava/lang/Number;->doubleValue()D

    .line 77
    .line 78
    .line 79
    move-result-wide v8

    .line 80
    invoke-direct/range {v5 .. v15}, Lcom/swmansion/gesturehandler/core/StylusData;-><init>(DDDDD)V

    .line 81
    .line 82
    .line 83
    return-object v5
.end method

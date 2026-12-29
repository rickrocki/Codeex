.class public final Lcom/facebook/react/uimanager/style/LinearGradient;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/style/Gradient;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/LinearGradient$Companion;,
        Lcom/facebook/react/uimanager/style/LinearGradient$Direction;,
        Lcom/facebook/react/uimanager/style/LinearGradient$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/uimanager/style/LinearGradient$Companion;


# instance fields
.field private final colorStops:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/ColorStop;",
            ">;"
        }
    .end annotation
.end field

.field private final direction:Lcom/facebook/react/uimanager/style/LinearGradient$Direction;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/LinearGradient$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/style/LinearGradient$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/style/LinearGradient;->Companion:Lcom/facebook/react/uimanager/style/LinearGradient$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/uimanager/style/LinearGradient$Direction;Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/uimanager/style/LinearGradient$Direction;",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/ColorStop;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/LinearGradient;->direction:Lcom/facebook/react/uimanager/style/LinearGradient$Direction;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/LinearGradient;->colorStops:Ljava/util/List;

    .line 13
    .line 14
    return-void
.end method

.method private final endPointsFromAngle(DFF)Li12;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DFF)",
            "Li12;"
        }
    .end annotation

    .line 1
    const-wide v0, 0x4076800000000000L    # 360.0

    .line 2
    .line 3
    .line 4
    .line 5
    .line 6
    rem-double/2addr p1, v0

    .line 7
    const-wide/16 v2, 0x0

    .line 8
    .line 9
    cmpg-double p0, p1, v2

    .line 10
    .line 11
    if-gez p0, :cond_0

    .line 12
    .line 13
    add-double/2addr p1, v0

    .line 14
    :cond_0
    cmpg-double p0, p1, v2

    .line 15
    .line 16
    const/4 v0, 0x2

    .line 17
    const/4 v1, 0x1

    .line 18
    const/4 v2, 0x0

    .line 19
    const/4 v3, 0x0

    .line 20
    if-nez p0, :cond_1

    .line 21
    .line 22
    new-instance p0, Li12;

    .line 23
    .line 24
    new-array p1, v0, [F

    .line 25
    .line 26
    aput v3, p1, v2

    .line 27
    .line 28
    aput p3, p1, v1

    .line 29
    .line 30
    new-array p2, v0, [F

    .line 31
    .line 32
    fill-array-data p2, :array_0

    .line 33
    .line 34
    .line 35
    invoke-direct {p0, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    return-object p0

    .line 39
    :cond_1
    const-wide v4, 0x4056800000000000L    # 90.0

    .line 40
    .line 41
    .line 42
    .line 43
    .line 44
    cmpg-double p0, p1, v4

    .line 45
    .line 46
    if-nez p0, :cond_2

    .line 47
    .line 48
    new-instance p0, Li12;

    .line 49
    .line 50
    new-array p1, v0, [F

    .line 51
    .line 52
    fill-array-data p1, :array_1

    .line 53
    .line 54
    .line 55
    new-array p2, v0, [F

    .line 56
    .line 57
    aput p4, p2, v2

    .line 58
    .line 59
    aput v3, p2, v1

    .line 60
    .line 61
    invoke-direct {p0, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    return-object p0

    .line 65
    :cond_2
    const-wide v6, 0x4066800000000000L    # 180.0

    .line 66
    .line 67
    .line 68
    .line 69
    .line 70
    cmpg-double v6, p1, v6

    .line 71
    .line 72
    if-nez v6, :cond_3

    .line 73
    .line 74
    new-instance p0, Li12;

    .line 75
    .line 76
    new-array p1, v0, [F

    .line 77
    .line 78
    fill-array-data p1, :array_2

    .line 79
    .line 80
    .line 81
    new-array p2, v0, [F

    .line 82
    .line 83
    aput v3, p2, v2

    .line 84
    .line 85
    aput p3, p2, v1

    .line 86
    .line 87
    invoke-direct {p0, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    return-object p0

    .line 91
    :cond_3
    const-wide v7, 0x4070e00000000000L    # 270.0

    .line 92
    .line 93
    .line 94
    .line 95
    .line 96
    cmpg-double v7, p1, v7

    .line 97
    .line 98
    if-nez v7, :cond_4

    .line 99
    .line 100
    new-instance p0, Li12;

    .line 101
    .line 102
    new-array p1, v0, [F

    .line 103
    .line 104
    aput p4, p1, v2

    .line 105
    .line 106
    aput v3, p1, v1

    .line 107
    .line 108
    new-array p2, v0, [F

    .line 109
    .line 110
    fill-array-data p2, :array_3

    .line 111
    .line 112
    .line 113
    invoke-direct {p0, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 114
    .line 115
    .line 116
    return-object p0

    .line 117
    :cond_4
    sub-double/2addr v4, p1

    .line 118
    invoke-static {v4, v5}, Ljava/lang/Math;->toRadians(D)D

    .line 119
    .line 120
    .line 121
    move-result-wide p1

    .line 122
    invoke-static {p1, p2}, Ljava/lang/Math;->tan(D)D

    .line 123
    .line 124
    .line 125
    move-result-wide p1

    .line 126
    double-to-float p1, p1

    .line 127
    const/high16 p2, -0x40800000    # -1.0f

    .line 128
    .line 129
    div-float/2addr p2, p1

    .line 130
    const/high16 v3, 0x40000000    # 2.0f

    .line 131
    .line 132
    div-float/2addr p3, v3

    .line 133
    div-float/2addr p4, v3

    .line 134
    if-gez p0, :cond_5

    .line 135
    .line 136
    new-array p0, v0, [F

    .line 137
    .line 138
    aput p4, p0, v2

    .line 139
    .line 140
    aput p3, p0, v1

    .line 141
    .line 142
    goto :goto_0

    .line 143
    :cond_5
    if-gez v6, :cond_6

    .line 144
    .line 145
    new-array p0, v0, [F

    .line 146
    .line 147
    aput p4, p0, v2

    .line 148
    .line 149
    neg-float v3, p3

    .line 150
    aput v3, p0, v1

    .line 151
    .line 152
    goto :goto_0

    .line 153
    :cond_6
    if-gez v7, :cond_7

    .line 154
    .line 155
    new-array p0, v0, [F

    .line 156
    .line 157
    neg-float v3, p4

    .line 158
    aput v3, p0, v2

    .line 159
    .line 160
    neg-float v3, p3

    .line 161
    aput v3, p0, v1

    .line 162
    .line 163
    goto :goto_0

    .line 164
    :cond_7
    new-array p0, v0, [F

    .line 165
    .line 166
    neg-float v3, p4

    .line 167
    aput v3, p0, v2

    .line 168
    .line 169
    aput p3, p0, v1

    .line 170
    .line 171
    :goto_0
    aget v3, p0, v1

    .line 172
    .line 173
    aget p0, p0, v2

    .line 174
    .line 175
    mul-float/2addr p0, p2

    .line 176
    sub-float/2addr v3, p0

    .line 177
    sub-float/2addr p1, p2

    .line 178
    div-float p0, v3, p1

    .line 179
    .line 180
    mul-float/2addr p2, p0

    .line 181
    add-float/2addr p2, v3

    .line 182
    add-float p1, p4, p0

    .line 183
    .line 184
    sub-float v3, p3, p2

    .line 185
    .line 186
    new-array v4, v0, [F

    .line 187
    .line 188
    aput p1, v4, v2

    .line 189
    .line 190
    aput v3, v4, v1

    .line 191
    .line 192
    sub-float/2addr p4, p0

    .line 193
    add-float/2addr p3, p2

    .line 194
    new-array p0, v0, [F

    .line 195
    .line 196
    aput p4, p0, v2

    .line 197
    .line 198
    aput p3, p0, v1

    .line 199
    .line 200
    new-instance p1, Li12;

    .line 201
    .line 202
    invoke-direct {p1, p0, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 203
    .line 204
    .line 205
    return-object p1

    .line 206
    nop

    .line 207
    :array_0
    .array-data 4
        0x0
        0x0
    .end array-data

    .line 208
    .line 209
    .line 210
    .line 211
    .line 212
    .line 213
    .line 214
    .line 215
    :array_1
    .array-data 4
        0x0
        0x0
    .end array-data

    .line 216
    .line 217
    .line 218
    .line 219
    .line 220
    .line 221
    .line 222
    .line 223
    :array_2
    .array-data 4
        0x0
        0x0
    .end array-data

    .line 224
    .line 225
    .line 226
    .line 227
    .line 228
    .line 229
    .line 230
    .line 231
    :array_3
    .array-data 4
        0x0
        0x0
    .end array-data
.end method

.method private final getAngleForKeyword(Lcom/facebook/react/uimanager/style/LinearGradient$Direction$KeywordType;DD)D
    .locals 2

    .line 1
    sget-object p0, Lcom/facebook/react/uimanager/style/LinearGradient$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    aget p0, p0, p1

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    const-wide v0, 0x4056800000000000L    # 90.0

    .line 11
    .line 12
    .line 13
    .line 14
    .line 15
    if-eq p0, p1, :cond_3

    .line 16
    .line 17
    const/4 p1, 0x2

    .line 18
    if-eq p0, p1, :cond_2

    .line 19
    .line 20
    const/4 p1, 0x3

    .line 21
    if-eq p0, p1, :cond_1

    .line 22
    .line 23
    const/4 p1, 0x4

    .line 24
    if-ne p0, p1, :cond_0

    .line 25
    .line 26
    div-double/2addr p4, p2

    .line 27
    invoke-static {p4, p5}, Ljava/lang/Math;->atan(D)D

    .line 28
    .line 29
    .line 30
    move-result-wide p0

    .line 31
    invoke-static {p0, p1}, Ljava/lang/Math;->toDegrees(D)D

    .line 32
    .line 33
    .line 34
    move-result-wide p0

    .line 35
    const-wide p2, 0x4066800000000000L    # 180.0

    .line 36
    .line 37
    .line 38
    .line 39
    .line 40
    add-double/2addr p0, p2

    .line 41
    return-wide p0

    .line 42
    :cond_0
    invoke-static {}, Lw41;->a()V

    .line 43
    .line 44
    .line 45
    const-wide/16 p0, 0x0

    .line 46
    .line 47
    return-wide p0

    .line 48
    :cond_1
    div-double/2addr p2, p4

    .line 49
    invoke-static {p2, p3}, Ljava/lang/Math;->atan(D)D

    .line 50
    .line 51
    .line 52
    move-result-wide p0

    .line 53
    invoke-static {p0, p1}, Ljava/lang/Math;->toDegrees(D)D

    .line 54
    .line 55
    .line 56
    move-result-wide p0

    .line 57
    const-wide p2, 0x4070e00000000000L    # 270.0

    .line 58
    .line 59
    .line 60
    .line 61
    .line 62
    add-double/2addr p0, p2

    .line 63
    return-wide p0

    .line 64
    :cond_2
    div-double/2addr p2, p4

    .line 65
    invoke-static {p2, p3}, Ljava/lang/Math;->atan(D)D

    .line 66
    .line 67
    .line 68
    move-result-wide p0

    .line 69
    invoke-static {p0, p1}, Ljava/lang/Math;->toDegrees(D)D

    .line 70
    .line 71
    .line 72
    move-result-wide p0

    .line 73
    add-double/2addr p0, v0

    .line 74
    return-wide p0

    .line 75
    :cond_3
    div-double/2addr p2, p4

    .line 76
    invoke-static {p2, p3}, Ljava/lang/Math;->atan(D)D

    .line 77
    .line 78
    .line 79
    move-result-wide p0

    .line 80
    invoke-static {p0, p1}, Ljava/lang/Math;->toDegrees(D)D

    .line 81
    .line 82
    .line 83
    move-result-wide p0

    .line 84
    sub-double/2addr v0, p0

    .line 85
    return-wide v0
.end method


# virtual methods
.method public final getColorStops()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/ColorStop;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/LinearGradient;->colorStops:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDirection()Lcom/facebook/react/uimanager/style/LinearGradient$Direction;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/LinearGradient;->direction:Lcom/facebook/react/uimanager/style/LinearGradient$Direction;

    .line 2
    .line 3
    return-object p0
.end method

.method public getShader(FF)Landroid/graphics/Shader;
    .locals 12

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/LinearGradient;->direction:Lcom/facebook/react/uimanager/style/LinearGradient$Direction;

    .line 2
    .line 3
    instance-of v1, v0, Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Angle;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    check-cast v0, Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Angle;

    .line 9
    .line 10
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Angle;->getAngle()D

    .line 11
    .line 12
    .line 13
    move-result-wide v0

    .line 14
    move-object v3, p0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    instance-of v1, v0, Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Keyword;

    .line 17
    .line 18
    if-eqz v1, :cond_4

    .line 19
    .line 20
    check-cast v0, Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Keyword;

    .line 21
    .line 22
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/LinearGradient$Direction$Keyword;->getKeyword()Lcom/facebook/react/uimanager/style/LinearGradient$Direction$KeywordType;

    .line 23
    .line 24
    .line 25
    move-result-object v4

    .line 26
    float-to-double v5, p1

    .line 27
    float-to-double v7, p2

    .line 28
    move-object v3, p0

    .line 29
    invoke-direct/range {v3 .. v8}, Lcom/facebook/react/uimanager/style/LinearGradient;->getAngleForKeyword(Lcom/facebook/react/uimanager/style/LinearGradient$Direction$KeywordType;DD)D

    .line 30
    .line 31
    .line 32
    move-result-wide v0

    .line 33
    :goto_0
    invoke-direct {v3, v0, v1, p2, p1}, Lcom/facebook/react/uimanager/style/LinearGradient;->endPointsFromAngle(DFF)Li12;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    iget-object p1, p0, Li12;->W:Ljava/lang/Object;

    .line 38
    .line 39
    check-cast p1, [F

    .line 40
    .line 41
    iget-object p0, p0, Li12;->X:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast p0, [F

    .line 44
    .line 45
    const/4 p2, 0x0

    .line 46
    aget v0, p0, p2

    .line 47
    .line 48
    aget v1, p1, p2

    .line 49
    .line 50
    sub-float/2addr v0, v1

    .line 51
    const/4 v1, 0x1

    .line 52
    aget v4, p0, v1

    .line 53
    .line 54
    aget v5, p1, v1

    .line 55
    .line 56
    sub-float/2addr v4, v5

    .line 57
    mul-float/2addr v0, v0

    .line 58
    mul-float/2addr v4, v4

    .line 59
    add-float/2addr v4, v0

    .line 60
    float-to-double v4, v4

    .line 61
    invoke-static {v4, v5}, Ljava/lang/Math;->sqrt(D)D

    .line 62
    .line 63
    .line 64
    move-result-wide v4

    .line 65
    double-to-float v0, v4

    .line 66
    sget-object v4, Lcom/facebook/react/uimanager/style/ColorStopUtils;->INSTANCE:Lcom/facebook/react/uimanager/style/ColorStopUtils;

    .line 67
    .line 68
    iget-object v3, v3, Lcom/facebook/react/uimanager/style/LinearGradient;->colorStops:Ljava/util/List;

    .line 69
    .line 70
    invoke-virtual {v4, v3, v0}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->getFixedColorStops(Ljava/util/List;F)Ljava/util/List;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    const/4 v3, 0x0

    .line 75
    const/4 v5, 0x2

    .line 76
    invoke-static {v4, v0, v3, v5, v2}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->clipColorStops$default(Lcom/facebook/react/uimanager/style/ColorStopUtils;Ljava/util/List;FILjava/lang/Object;)Ljava/util/List;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 81
    .line 82
    .line 83
    move-result v3

    .line 84
    new-array v9, v3, [I

    .line 85
    .line 86
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 87
    .line 88
    .line 89
    move-result v3

    .line 90
    new-array v10, v3, [F

    .line 91
    .line 92
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 93
    .line 94
    .line 95
    move-result-object v0

    .line 96
    move v3, p2

    .line 97
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 98
    .line 99
    .line 100
    move-result v4

    .line 101
    if-eqz v4, :cond_3

    .line 102
    .line 103
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v4

    .line 107
    add-int/lit8 v5, v3, 0x1

    .line 108
    .line 109
    if-ltz v3, :cond_2

    .line 110
    .line 111
    check-cast v4, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 112
    .line 113
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 114
    .line 115
    .line 116
    move-result-object v6

    .line 117
    if-eqz v6, :cond_1

    .line 118
    .line 119
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 120
    .line 121
    .line 122
    move-result-object v7

    .line 123
    if-eqz v7, :cond_1

    .line 124
    .line 125
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 126
    .line 127
    .line 128
    move-result v6

    .line 129
    aput v6, v9, v3

    .line 130
    .line 131
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 132
    .line 133
    .line 134
    move-result-object v4

    .line 135
    invoke-virtual {v4}, Ljava/lang/Float;->floatValue()F

    .line 136
    .line 137
    .line 138
    move-result v4

    .line 139
    aput v4, v10, v3

    .line 140
    .line 141
    :cond_1
    move v3, v5

    .line 142
    goto :goto_1

    .line 143
    :cond_2
    invoke-static {}, Lq20;->l()V

    .line 144
    .line 145
    .line 146
    throw v2

    .line 147
    :cond_3
    new-instance v4, Landroid/graphics/LinearGradient;

    .line 148
    .line 149
    aget v5, p1, p2

    .line 150
    .line 151
    aget v6, p1, v1

    .line 152
    .line 153
    aget v7, p0, p2

    .line 154
    .line 155
    aget v8, p0, v1

    .line 156
    .line 157
    sget-object v11, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    .line 158
    .line 159
    invoke-direct/range {v4 .. v11}, Landroid/graphics/LinearGradient;-><init>(FFFF[I[FLandroid/graphics/Shader$TileMode;)V

    .line 160
    .line 161
    .line 162
    return-object v4

    .line 163
    :cond_4
    invoke-static {}, Lw41;->a()V

    .line 164
    .line 165
    .line 166
    return-object v2
.end method

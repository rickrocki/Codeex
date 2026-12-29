.class public final Lcom/facebook/react/uimanager/style/RadialGradient;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/style/Gradient;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/RadialGradient$Companion;,
        Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;,
        Lcom/facebook/react/uimanager/style/RadialGradient$Position;,
        Lcom/facebook/react/uimanager/style/RadialGradient$Shape;,
        Lcom/facebook/react/uimanager/style/RadialGradient$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/uimanager/style/RadialGradient$Companion;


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

.field private final position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

.field private final shape:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

.field private final size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/RadialGradient$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/uimanager/style/RadialGradient$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/uimanager/style/RadialGradient;->Companion:Lcom/facebook/react/uimanager/style/RadialGradient$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/uimanager/style/RadialGradient$Shape;Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;Lcom/facebook/react/uimanager/style/RadialGradient$Position;Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/uimanager/style/RadialGradient$Shape;",
            "Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;",
            "Lcom/facebook/react/uimanager/style/RadialGradient$Position;",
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->shape:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 17
    .line 18
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 21
    .line 22
    iput-object p4, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->colorStops:Ljava/util/List;

    .line 23
    .line 24
    return-void
.end method

.method private final calculateEllipseRadius(FFF)Li12;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(FFF)",
            "Li12;"
        }
    .end annotation

    .line 1
    const/4 p0, 0x0

    .line 2
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    cmpg-float p0, p3, p0

    .line 7
    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-static {p3}, Ljava/lang/Math;->abs(F)F

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    const v1, 0x7f7fffff    # Float.MAX_VALUE

    .line 15
    .line 16
    .line 17
    cmpg-float p0, p0, v1

    .line 18
    .line 19
    if-gtz p0, :cond_0

    .line 20
    .line 21
    mul-float/2addr p1, p1

    .line 22
    mul-float/2addr p2, p2

    .line 23
    mul-float/2addr p2, p3

    .line 24
    mul-float/2addr p2, p3

    .line 25
    add-float/2addr p2, p1

    .line 26
    float-to-double p0, p2

    .line 27
    invoke-static {p0, p1}, Ljava/lang/Math;->sqrt(D)D

    .line 28
    .line 29
    .line 30
    move-result-wide p0

    .line 31
    double-to-float p0, p0

    .line 32
    new-instance p1, Li12;

    .line 33
    .line 34
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 35
    .line 36
    .line 37
    move-result-object p2

    .line 38
    div-float/2addr p0, p3

    .line 39
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-direct {p1, p2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    return-object p1

    .line 47
    :cond_0
    new-instance p0, Li12;

    .line 48
    .line 49
    invoke-direct {p0, v0, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    return-object p0
.end method

.method private final calculateRadius(FFFF)Li12;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(FFFF)",
            "Li12;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;

    .line 2
    .line 3
    instance-of v1, v0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Keyword;

    .line 4
    .line 5
    if-eqz v1, :cond_2

    .line 6
    .line 7
    check-cast v0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Keyword;

    .line 8
    .line 9
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Keyword;->getKeyword()Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;

    .line 10
    .line 11
    .line 12
    move-result-object v6

    .line 13
    sget-object v0, Lcom/facebook/react/uimanager/style/RadialGradient$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 14
    .line 15
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    aget v0, v0, v1

    .line 20
    .line 21
    const/4 v1, 0x1

    .line 22
    if-eq v0, v1, :cond_1

    .line 23
    .line 24
    const/4 v1, 0x2

    .line 25
    if-eq v0, v1, :cond_1

    .line 26
    .line 27
    const/4 v1, 0x3

    .line 28
    if-eq v0, v1, :cond_0

    .line 29
    .line 30
    const/4 v1, 0x4

    .line 31
    if-eq v0, v1, :cond_0

    .line 32
    .line 33
    invoke-static {}, Lw41;->a()V

    .line 34
    .line 35
    .line 36
    const/4 p0, 0x0

    .line 37
    return-object p0

    .line 38
    :cond_0
    move-object v1, p0

    .line 39
    move v2, p1

    .line 40
    move v3, p2

    .line 41
    move v4, p3

    .line 42
    move v5, p4

    .line 43
    invoke-direct/range {v1 .. v6}, Lcom/facebook/react/uimanager/style/RadialGradient;->radiusToCorner(FFFFLcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;)Li12;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0

    .line 48
    :cond_1
    move-object v1, p0

    .line 49
    move v2, p1

    .line 50
    move v3, p2

    .line 51
    move v4, p3

    .line 52
    move v5, p4

    .line 53
    invoke-direct/range {v1 .. v6}, Lcom/facebook/react/uimanager/style/RadialGradient;->radiusToSide(FFFFLcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;)Li12;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0

    .line 58
    :cond_2
    move-object v1, p0

    .line 59
    move v2, p1

    .line 60
    move v3, p2

    .line 61
    move v4, p3

    .line 62
    move v5, p4

    .line 63
    instance-of p0, v0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;

    .line 64
    .line 65
    if-eqz p0, :cond_6

    .line 66
    .line 67
    check-cast v0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;

    .line 68
    .line 69
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->getX()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/LengthPercentage;->getType()Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    sget-object p1, Lcom/facebook/react/uimanager/LengthPercentageType;->PERCENT:Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 78
    .line 79
    if-ne p0, p1, :cond_3

    .line 80
    .line 81
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/RadialGradient;->size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;

    .line 82
    .line 83
    check-cast p0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;

    .line 84
    .line 85
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->getX()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    invoke-virtual {p0, v4}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    goto :goto_0

    .line 94
    :cond_3
    sget-object p0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 95
    .line 96
    iget-object p2, v1, Lcom/facebook/react/uimanager/style/RadialGradient;->size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;

    .line 97
    .line 98
    check-cast p2, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;

    .line 99
    .line 100
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->getX()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 101
    .line 102
    .line 103
    move-result-object p2

    .line 104
    invoke-virtual {p2, v4}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 105
    .line 106
    .line 107
    move-result p2

    .line 108
    invoke-virtual {p0, p2}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 109
    .line 110
    .line 111
    move-result p0

    .line 112
    :goto_0
    iget-object p2, v1, Lcom/facebook/react/uimanager/style/RadialGradient;->size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;

    .line 113
    .line 114
    check-cast p2, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;

    .line 115
    .line 116
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->getY()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 117
    .line 118
    .line 119
    move-result-object p2

    .line 120
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/LengthPercentage;->getType()Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 121
    .line 122
    .line 123
    move-result-object p2

    .line 124
    if-ne p2, p1, :cond_4

    .line 125
    .line 126
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/RadialGradient;->size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;

    .line 127
    .line 128
    check-cast p1, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;

    .line 129
    .line 130
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->getY()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 131
    .line 132
    .line 133
    move-result-object p1

    .line 134
    invoke-virtual {p1, v5}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 135
    .line 136
    .line 137
    move-result p1

    .line 138
    goto :goto_1

    .line 139
    :cond_4
    sget-object p1, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 140
    .line 141
    iget-object p2, v1, Lcom/facebook/react/uimanager/style/RadialGradient;->size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;

    .line 142
    .line 143
    check-cast p2, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;

    .line 144
    .line 145
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$Dimensions;->getY()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 146
    .line 147
    .line 148
    move-result-object p2

    .line 149
    invoke-virtual {p2, v5}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 150
    .line 151
    .line 152
    move-result p2

    .line 153
    invoke-virtual {p1, p2}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 154
    .line 155
    .line 156
    move-result p1

    .line 157
    :goto_1
    iget-object p2, v1, Lcom/facebook/react/uimanager/style/RadialGradient;->shape:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 158
    .line 159
    sget-object p3, Lcom/facebook/react/uimanager/style/RadialGradient$Shape;->CIRCLE:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 160
    .line 161
    if-ne p2, p3, :cond_5

    .line 162
    .line 163
    invoke-static {p0, p1}, Ljava/lang/Math;->max(FF)F

    .line 164
    .line 165
    .line 166
    move-result p0

    .line 167
    new-instance p1, Li12;

    .line 168
    .line 169
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 170
    .line 171
    .line 172
    move-result-object p2

    .line 173
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 174
    .line 175
    .line 176
    move-result-object p0

    .line 177
    invoke-direct {p1, p2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 178
    .line 179
    .line 180
    return-object p1

    .line 181
    :cond_5
    new-instance p2, Li12;

    .line 182
    .line 183
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 184
    .line 185
    .line 186
    move-result-object p0

    .line 187
    invoke-static {p1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 188
    .line 189
    .line 190
    move-result-object p1

    .line 191
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 192
    .line 193
    .line 194
    return-object p2

    .line 195
    :cond_6
    move-object v0, v1

    .line 196
    move v1, v2

    .line 197
    move v2, v3

    .line 198
    move v3, v4

    .line 199
    move v4, v5

    .line 200
    sget-object v5, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;->FARTHEST_CORNER:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;

    .line 201
    .line 202
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/uimanager/style/RadialGradient;->radiusToCorner(FFFFLcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;)Li12;

    .line 203
    .line 204
    .line 205
    move-result-object p0

    .line 206
    return-object p0
.end method

.method private final radiusToCorner(FFFFLcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;)Li12;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(FFFF",
            "Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    new-instance v0, Li12;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    invoke-direct {v0, v1, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    new-instance v2, Li12;

    .line 12
    .line 13
    invoke-static {p3}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    invoke-direct {v2, v3, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    new-instance v3, Li12;

    .line 21
    .line 22
    invoke-static {p3}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 23
    .line 24
    .line 25
    move-result-object v4

    .line 26
    invoke-static {p4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 27
    .line 28
    .line 29
    move-result-object v5

    .line 30
    invoke-direct {v3, v4, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    new-instance v4, Li12;

    .line 34
    .line 35
    invoke-static {p4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 36
    .line 37
    .line 38
    move-result-object v5

    .line 39
    invoke-direct {v4, v1, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    filled-new-array {v0, v2, v3, v4}, [Li12;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    const/4 v1, 0x0

    .line 47
    aget-object v2, v0, v1

    .line 48
    .line 49
    iget-object v2, v2, Li12;->W:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast v2, Ljava/lang/Number;

    .line 52
    .line 53
    invoke-virtual {v2}, Ljava/lang/Number;->floatValue()F

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    sub-float v2, p1, v2

    .line 58
    .line 59
    float-to-double v2, v2

    .line 60
    const-wide/high16 v4, 0x4000000000000000L    # 2.0

    .line 61
    .line 62
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->pow(DD)D

    .line 63
    .line 64
    .line 65
    move-result-wide v2

    .line 66
    double-to-float v2, v2

    .line 67
    aget-object v3, v0, v1

    .line 68
    .line 69
    iget-object v3, v3, Li12;->X:Ljava/lang/Object;

    .line 70
    .line 71
    check-cast v3, Ljava/lang/Number;

    .line 72
    .line 73
    invoke-virtual {v3}, Ljava/lang/Number;->floatValue()F

    .line 74
    .line 75
    .line 76
    move-result v3

    .line 77
    sub-float v3, p2, v3

    .line 78
    .line 79
    float-to-double v6, v3

    .line 80
    invoke-static {v6, v7, v4, v5}, Ljava/lang/Math;->pow(DD)D

    .line 81
    .line 82
    .line 83
    move-result-wide v6

    .line 84
    double-to-float v3, v6

    .line 85
    add-float/2addr v2, v3

    .line 86
    float-to-double v2, v2

    .line 87
    invoke-static {v2, v3}, Ljava/lang/Math;->sqrt(D)D

    .line 88
    .line 89
    .line 90
    move-result-wide v2

    .line 91
    double-to-float v2, v2

    .line 92
    sget-object v3, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;->CLOSEST_CORNER:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;

    .line 93
    .line 94
    const/4 v6, 0x1

    .line 95
    if-ne p5, v3, :cond_0

    .line 96
    .line 97
    move p5, v6

    .line 98
    goto :goto_0

    .line 99
    :cond_0
    move p5, v1

    .line 100
    :goto_0
    const/4 v3, 0x4

    .line 101
    if-ge v6, v3, :cond_3

    .line 102
    .line 103
    aget-object v3, v0, v6

    .line 104
    .line 105
    iget-object v3, v3, Li12;->W:Ljava/lang/Object;

    .line 106
    .line 107
    check-cast v3, Ljava/lang/Number;

    .line 108
    .line 109
    invoke-virtual {v3}, Ljava/lang/Number;->floatValue()F

    .line 110
    .line 111
    .line 112
    move-result v3

    .line 113
    sub-float v3, p1, v3

    .line 114
    .line 115
    float-to-double v7, v3

    .line 116
    invoke-static {v7, v8, v4, v5}, Ljava/lang/Math;->pow(DD)D

    .line 117
    .line 118
    .line 119
    move-result-wide v7

    .line 120
    double-to-float v3, v7

    .line 121
    aget-object v7, v0, v6

    .line 122
    .line 123
    iget-object v7, v7, Li12;->X:Ljava/lang/Object;

    .line 124
    .line 125
    check-cast v7, Ljava/lang/Number;

    .line 126
    .line 127
    invoke-virtual {v7}, Ljava/lang/Number;->floatValue()F

    .line 128
    .line 129
    .line 130
    move-result v7

    .line 131
    sub-float v7, p2, v7

    .line 132
    .line 133
    float-to-double v7, v7

    .line 134
    invoke-static {v7, v8, v4, v5}, Ljava/lang/Math;->pow(DD)D

    .line 135
    .line 136
    .line 137
    move-result-wide v7

    .line 138
    double-to-float v7, v7

    .line 139
    add-float/2addr v3, v7

    .line 140
    float-to-double v7, v3

    .line 141
    invoke-static {v7, v8}, Ljava/lang/Math;->sqrt(D)D

    .line 142
    .line 143
    .line 144
    move-result-wide v7

    .line 145
    double-to-float v3, v7

    .line 146
    if-eqz p5, :cond_1

    .line 147
    .line 148
    cmpg-float v7, v3, v2

    .line 149
    .line 150
    if-gez v7, :cond_2

    .line 151
    .line 152
    goto :goto_1

    .line 153
    :cond_1
    cmpl-float v7, v3, v2

    .line 154
    .line 155
    if-lez v7, :cond_2

    .line 156
    .line 157
    :goto_1
    move v2, v3

    .line 158
    move v1, v6

    .line 159
    :cond_2
    add-int/lit8 v6, v6, 0x1

    .line 160
    .line 161
    goto :goto_0

    .line 162
    :cond_3
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->shape:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 163
    .line 164
    sget-object v4, Lcom/facebook/react/uimanager/style/RadialGradient$Shape;->CIRCLE:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 165
    .line 166
    if-ne v3, v4, :cond_4

    .line 167
    .line 168
    new-instance p0, Li12;

    .line 169
    .line 170
    invoke-static {v2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 171
    .line 172
    .line 173
    move-result-object p1

    .line 174
    invoke-static {v2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 175
    .line 176
    .line 177
    move-result-object p2

    .line 178
    invoke-direct {p0, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 179
    .line 180
    .line 181
    return-object p0

    .line 182
    :cond_4
    if-eqz p5, :cond_5

    .line 183
    .line 184
    sget-object p5, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;->CLOSEST_SIDE:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;

    .line 185
    .line 186
    :goto_2
    move-object v2, p0

    .line 187
    move v3, p1

    .line 188
    move v4, p2

    .line 189
    move v5, p3

    .line 190
    move v6, p4

    .line 191
    move-object v7, p5

    .line 192
    goto :goto_3

    .line 193
    :cond_5
    sget-object p5, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;->FARTHEST_SIDE:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;

    .line 194
    .line 195
    goto :goto_2

    .line 196
    :goto_3
    invoke-direct/range {v2 .. v7}, Lcom/facebook/react/uimanager/style/RadialGradient;->radiusToSide(FFFFLcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;)Li12;

    .line 197
    .line 198
    .line 199
    move-result-object p0

    .line 200
    aget-object p1, v0, v1

    .line 201
    .line 202
    iget-object p1, p1, Li12;->W:Ljava/lang/Object;

    .line 203
    .line 204
    check-cast p1, Ljava/lang/Number;

    .line 205
    .line 206
    invoke-virtual {p1}, Ljava/lang/Number;->floatValue()F

    .line 207
    .line 208
    .line 209
    move-result p1

    .line 210
    sub-float/2addr p1, v3

    .line 211
    aget-object p2, v0, v1

    .line 212
    .line 213
    iget-object p2, p2, Li12;->X:Ljava/lang/Object;

    .line 214
    .line 215
    check-cast p2, Ljava/lang/Number;

    .line 216
    .line 217
    invoke-virtual {p2}, Ljava/lang/Number;->floatValue()F

    .line 218
    .line 219
    .line 220
    move-result p2

    .line 221
    sub-float/2addr p2, v4

    .line 222
    iget-object p3, p0, Li12;->W:Ljava/lang/Object;

    .line 223
    .line 224
    check-cast p3, Ljava/lang/Number;

    .line 225
    .line 226
    invoke-virtual {p3}, Ljava/lang/Number;->floatValue()F

    .line 227
    .line 228
    .line 229
    move-result p3

    .line 230
    iget-object p0, p0, Li12;->X:Ljava/lang/Object;

    .line 231
    .line 232
    check-cast p0, Ljava/lang/Number;

    .line 233
    .line 234
    invoke-virtual {p0}, Ljava/lang/Number;->floatValue()F

    .line 235
    .line 236
    .line 237
    move-result p0

    .line 238
    div-float/2addr p3, p0

    .line 239
    invoke-direct {v2, p1, p2, p3}, Lcom/facebook/react/uimanager/style/RadialGradient;->calculateEllipseRadius(FFF)Li12;

    .line 240
    .line 241
    .line 242
    move-result-object p0

    .line 243
    return-object p0
.end method

.method private final radiusToSide(FFFFLcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;)Li12;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(FFFF",
            "Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    sub-float/2addr p3, p1

    .line 2
    sub-float/2addr p4, p2

    .line 3
    sget-object v0, Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;->CLOSEST_SIDE:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize$KeywordType;

    .line 4
    .line 5
    if-ne p5, v0, :cond_0

    .line 6
    .line 7
    invoke-static {p1, p3}, Ljava/lang/Math;->min(FF)F

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    invoke-static {p2, p4}, Ljava/lang/Math;->min(FF)F

    .line 12
    .line 13
    .line 14
    move-result p2

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    invoke-static {p1, p3}, Ljava/lang/Math;->max(FF)F

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    invoke-static {p2, p4}, Ljava/lang/Math;->max(FF)F

    .line 21
    .line 22
    .line 23
    move-result p2

    .line 24
    :goto_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->shape:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 25
    .line 26
    sget-object p3, Lcom/facebook/react/uimanager/style/RadialGradient$Shape;->CIRCLE:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 27
    .line 28
    if-ne p0, p3, :cond_2

    .line 29
    .line 30
    if-ne p5, v0, :cond_1

    .line 31
    .line 32
    invoke-static {p1, p2}, Ljava/lang/Math;->min(FF)F

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    goto :goto_1

    .line 37
    :cond_1
    invoke-static {p1, p2}, Ljava/lang/Math;->max(FF)F

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    :goto_1
    new-instance p1, Li12;

    .line 42
    .line 43
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 44
    .line 45
    .line 46
    move-result-object p2

    .line 47
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-direct {p1, p2, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    return-object p1

    .line 55
    :cond_2
    new-instance p0, Li12;

    .line 56
    .line 57
    invoke-static {p1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    invoke-static {p2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 62
    .line 63
    .line 64
    move-result-object p2

    .line 65
    invoke-direct {p0, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    return-object p0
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
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->colorStops:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPosition()Lcom/facebook/react/uimanager/style/RadialGradient$Position;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 2
    .line 3
    return-object p0
.end method

.method public getShader(FF)Landroid/graphics/Shader;
    .locals 12

    .line 1
    const/high16 v0, 0x40000000    # 2.0f

    .line 2
    .line 3
    div-float v1, p1, v0

    .line 4
    .line 5
    div-float v0, p2, v0

    .line 6
    .line 7
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 8
    .line 9
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getTop()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 14
    .line 15
    if-eqz v2, :cond_1

    .line 16
    .line 17
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getTop()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/LengthPercentage;->getType()Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    sget-object v2, Lcom/facebook/react/uimanager/LengthPercentageType;->PERCENT:Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 26
    .line 27
    if-ne v0, v2, :cond_0

    .line 28
    .line 29
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 30
    .line 31
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getTop()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {v0, p2}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    goto :goto_1

    .line 40
    :cond_0
    sget-object v0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 41
    .line 42
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 43
    .line 44
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getTop()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-virtual {v2, p2}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    invoke-virtual {v0, v2}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    goto :goto_1

    .line 57
    :cond_1
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getBottom()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    if-eqz v2, :cond_3

    .line 62
    .line 63
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 64
    .line 65
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getBottom()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/LengthPercentage;->getType()Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    sget-object v2, Lcom/facebook/react/uimanager/LengthPercentageType;->PERCENT:Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 74
    .line 75
    if-ne v0, v2, :cond_2

    .line 76
    .line 77
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 78
    .line 79
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getBottom()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    invoke-virtual {v0, p2}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    :goto_0
    sub-float v0, p2, v0

    .line 88
    .line 89
    goto :goto_1

    .line 90
    :cond_2
    sget-object v0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 91
    .line 92
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 93
    .line 94
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getBottom()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 95
    .line 96
    .line 97
    move-result-object v2

    .line 98
    invoke-virtual {v2, p2}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 99
    .line 100
    .line 101
    move-result v2

    .line 102
    invoke-virtual {v0, v2}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    goto :goto_0

    .line 107
    :cond_3
    :goto_1
    move v4, v0

    .line 108
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 109
    .line 110
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getLeft()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 115
    .line 116
    if-eqz v0, :cond_5

    .line 117
    .line 118
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getLeft()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 119
    .line 120
    .line 121
    move-result-object v0

    .line 122
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/LengthPercentage;->getType()Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    sget-object v1, Lcom/facebook/react/uimanager/LengthPercentageType;->PERCENT:Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 127
    .line 128
    if-ne v0, v1, :cond_4

    .line 129
    .line 130
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 131
    .line 132
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getLeft()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 133
    .line 134
    .line 135
    move-result-object v0

    .line 136
    invoke-virtual {v0, p1}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 137
    .line 138
    .line 139
    move-result v0

    .line 140
    goto :goto_3

    .line 141
    :cond_4
    sget-object v0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 142
    .line 143
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 144
    .line 145
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getLeft()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 146
    .line 147
    .line 148
    move-result-object v1

    .line 149
    invoke-virtual {v1, p1}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 150
    .line 151
    .line 152
    move-result v1

    .line 153
    invoke-virtual {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 154
    .line 155
    .line 156
    move-result v0

    .line 157
    goto :goto_3

    .line 158
    :cond_5
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getRight()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 159
    .line 160
    .line 161
    move-result-object v0

    .line 162
    if-eqz v0, :cond_7

    .line 163
    .line 164
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 165
    .line 166
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getRight()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 167
    .line 168
    .line 169
    move-result-object v0

    .line 170
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/LengthPercentage;->getType()Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 171
    .line 172
    .line 173
    move-result-object v0

    .line 174
    sget-object v1, Lcom/facebook/react/uimanager/LengthPercentageType;->PERCENT:Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 175
    .line 176
    if-ne v0, v1, :cond_6

    .line 177
    .line 178
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 179
    .line 180
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getRight()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    invoke-virtual {v0, p1}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 185
    .line 186
    .line 187
    move-result v0

    .line 188
    :goto_2
    sub-float v0, p1, v0

    .line 189
    .line 190
    :goto_3
    move v1, v0

    .line 191
    goto :goto_4

    .line 192
    :cond_6
    sget-object v0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 193
    .line 194
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->position:Lcom/facebook/react/uimanager/style/RadialGradient$Position;

    .line 195
    .line 196
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/RadialGradient$Position;->getRight()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 197
    .line 198
    .line 199
    move-result-object v1

    .line 200
    invoke-virtual {v1, p1}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 201
    .line 202
    .line 203
    move-result v1

    .line 204
    invoke-virtual {v0, v1}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(F)F

    .line 205
    .line 206
    .line 207
    move-result v0

    .line 208
    goto :goto_2

    .line 209
    :cond_7
    :goto_4
    move v3, v1

    .line 210
    invoke-direct {p0, v3, v4, p1, p2}, Lcom/facebook/react/uimanager/style/RadialGradient;->calculateRadius(FFFF)Li12;

    .line 211
    .line 212
    .line 213
    move-result-object p1

    .line 214
    iget-object p2, p1, Li12;->W:Ljava/lang/Object;

    .line 215
    .line 216
    check-cast p2, Ljava/lang/Number;

    .line 217
    .line 218
    invoke-virtual {p2}, Ljava/lang/Number;->floatValue()F

    .line 219
    .line 220
    .line 221
    move-result p2

    .line 222
    iget-object p1, p1, Li12;->X:Ljava/lang/Object;

    .line 223
    .line 224
    check-cast p1, Ljava/lang/Number;

    .line 225
    .line 226
    invoke-virtual {p1}, Ljava/lang/Number;->floatValue()F

    .line 227
    .line 228
    .line 229
    move-result p1

    .line 230
    sget-object v0, Lcom/facebook/react/uimanager/style/ColorStopUtils;->INSTANCE:Lcom/facebook/react/uimanager/style/ColorStopUtils;

    .line 231
    .line 232
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->colorStops:Ljava/util/List;

    .line 233
    .line 234
    invoke-virtual {v0, v1, p2}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->getFixedColorStops(Ljava/util/List;F)Ljava/util/List;

    .line 235
    .line 236
    .line 237
    move-result-object v1

    .line 238
    invoke-static {v1}, Lp20;->H(Ljava/util/List;)Ljava/lang/Object;

    .line 239
    .line 240
    .line 241
    move-result-object v2

    .line 242
    check-cast v2, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 243
    .line 244
    const/high16 v9, 0x3f800000    # 1.0f

    .line 245
    .line 246
    if-eqz v2, :cond_8

    .line 247
    .line 248
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 249
    .line 250
    .line 251
    move-result-object v2

    .line 252
    if-eqz v2, :cond_8

    .line 253
    .line 254
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 255
    .line 256
    .line 257
    move-result v2

    .line 258
    goto :goto_5

    .line 259
    :cond_8
    move v2, v9

    .line 260
    :goto_5
    invoke-static {v2, v9}, Ljava/lang/Math;->max(FF)F

    .line 261
    .line 262
    .line 263
    move-result v2

    .line 264
    invoke-virtual {v0, v1, v2}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->clipColorStops(Ljava/util/List;F)Ljava/util/List;

    .line 265
    .line 266
    .line 267
    move-result-object v0

    .line 268
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 269
    .line 270
    .line 271
    move-result v1

    .line 272
    new-array v6, v1, [I

    .line 273
    .line 274
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 275
    .line 276
    .line 277
    move-result v1

    .line 278
    new-array v7, v1, [F

    .line 279
    .line 280
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 281
    .line 282
    .line 283
    move-result-object v0

    .line 284
    const/4 v1, 0x0

    .line 285
    :goto_6
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 286
    .line 287
    .line 288
    move-result v5

    .line 289
    if-eqz v5, :cond_b

    .line 290
    .line 291
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 292
    .line 293
    .line 294
    move-result-object v5

    .line 295
    add-int/lit8 v8, v1, 0x1

    .line 296
    .line 297
    if-ltz v1, :cond_a

    .line 298
    .line 299
    check-cast v5, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 300
    .line 301
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 302
    .line 303
    .line 304
    move-result-object v10

    .line 305
    if-eqz v10, :cond_9

    .line 306
    .line 307
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 308
    .line 309
    .line 310
    move-result-object v11

    .line 311
    if-eqz v11, :cond_9

    .line 312
    .line 313
    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    .line 314
    .line 315
    .line 316
    move-result v10

    .line 317
    aput v10, v6, v1

    .line 318
    .line 319
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 320
    .line 321
    .line 322
    move-result-object v5

    .line 323
    invoke-virtual {v5}, Ljava/lang/Float;->floatValue()F

    .line 324
    .line 325
    .line 326
    move-result v5

    .line 327
    div-float/2addr v5, v2

    .line 328
    aput v5, v7, v1

    .line 329
    .line 330
    :cond_9
    move v1, v8

    .line 331
    goto :goto_6

    .line 332
    :cond_a
    invoke-static {}, Lq20;->l()V

    .line 333
    .line 334
    .line 335
    const/4 p0, 0x0

    .line 336
    throw p0

    .line 337
    :cond_b
    mul-float/2addr v2, p2

    .line 338
    const v0, 0x3727c5ac    # 1.0E-5f

    .line 339
    .line 340
    .line 341
    invoke-static {v2, v0}, Ljava/lang/Math;->max(FF)F

    .line 342
    .line 343
    .line 344
    move-result v5

    .line 345
    new-instance v2, Landroid/graphics/RadialGradient;

    .line 346
    .line 347
    sget-object v8, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    .line 348
    .line 349
    invoke-direct/range {v2 .. v8}, Landroid/graphics/RadialGradient;-><init>(FFF[I[FLandroid/graphics/Shader$TileMode;)V

    .line 350
    .line 351
    .line 352
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->shape:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 353
    .line 354
    sget-object v0, Lcom/facebook/react/uimanager/style/RadialGradient$Shape;->CIRCLE:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 355
    .line 356
    if-ne p0, v0, :cond_c

    .line 357
    .line 358
    return-object v2

    .line 359
    :cond_c
    invoke-static {p2, p1}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 360
    .line 361
    .line 362
    move-result p0

    .line 363
    if-nez p0, :cond_d

    .line 364
    .line 365
    new-instance p0, Landroid/graphics/Matrix;

    .line 366
    .line 367
    invoke-direct {p0}, Landroid/graphics/Matrix;-><init>()V

    .line 368
    .line 369
    .line 370
    div-float/2addr p1, p2

    .line 371
    invoke-virtual {p0, v9, p1, v3, v4}, Landroid/graphics/Matrix;->setScale(FFFF)V

    .line 372
    .line 373
    .line 374
    invoke-virtual {v2, p0}, Landroid/graphics/Shader;->setLocalMatrix(Landroid/graphics/Matrix;)V

    .line 375
    .line 376
    .line 377
    :cond_d
    return-object v2
.end method

.method public final getShape()Lcom/facebook/react/uimanager/style/RadialGradient$Shape;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->shape:Lcom/facebook/react/uimanager/style/RadialGradient$Shape;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSize()Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/RadialGradient;->size:Lcom/facebook/react/uimanager/style/RadialGradient$GradientSize;

    .line 2
    .line 3
    return-object p0
.end method
